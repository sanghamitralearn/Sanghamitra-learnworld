// Angles, Symmetry and Position — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch10-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch10AnglesSymmetryPositionL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-10-angles-symmetry-position";
const CHAPTER_NAME = "Angles, Symmetry and Position";
const LEVEL = 4;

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
    "tier": "S",
    "question": "Half of a right angle is \\(45\\) degrees. Vihaan opens the flap of his school bag to an angle that is \\(20\\) degrees smaller than half of a right angle. How many degrees is the angle of the flap?",
    "options": [
      {
        "text": "The flap is at \\(25\\) degrees.",
        "correct": true,
        "feedback": "Correct. \\(45\\) degrees take away \\(20\\) degrees leaves \\(25\\) degrees."
      },
      {
        "text": "The flap is at \\(30\\) degrees.",
        "correct": false,
        "feedback": "Chose \\(30\\) degrees for the flap. Counted back only \\(15\\) of the \\(20\\) degrees and stopped there. Another \\(5\\) degrees still has to be counted back.",
        "misconceptionId": "G4-ANGLESIZE:w1-B"
      },
      {
        "text": "The flap is at \\(20\\) degrees.",
        "correct": false,
        "feedback": "Chose \\(20\\) degrees for the flap. Wrote down the \\(20\\) degrees that has to come off instead of what is left once it has come off. The flap angle is \\(45\\) degrees take away \\(20\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:w1-C"
      },
      {
        "text": "The flap is at \\(65\\) degrees.",
        "correct": false,
        "feedback": "Chose \\(65\\) degrees for the flap. Added the \\(20\\) degrees on to the \\(45\\) degrees instead of taking it away. \"Smaller than\" puts the flap angle below \\(45\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:w1-D"
      }
    ],
    "retryHint": "Start at half of a right angle and count back the \\(20\\) degrees in one step.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:w1-B",
        "description": "Chose The flap is at \\(30\\) degrees.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Counted back only \\(15\\) of the \\(20\\) degrees and stopped there.",
        "remediation": "Another \\(5\\) degrees still has to be counted back."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:w1-C",
        "description": "Chose The flap is at \\(20\\) degrees.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Wrote down the \\(20\\) degrees that has to come off instead of what is left once it has come off.",
        "remediation": "The flap angle is \\(45\\) degrees take away \\(20\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:w1-D",
        "description": "Chose The flap is at \\(65\\) degrees.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Added the \\(20\\) degrees on to the \\(45\\) degrees instead of taking it away.",
        "remediation": "\"Smaller than\" puts the flap angle below \\(45\\) degrees."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "tier": "S",
    "question": "Vihaan cuts a regular paper shape with five sides from a sheet of coloured paper. A regular shape has as many lines of symmetry as it has sides. How many lines of symmetry has his shape?",
    "options": [
      {
        "text": "A regular pentagon has \\(1\\) line of symmetry.",
        "correct": false,
        "feedback": "Chose \\(1\\) line of symmetry. Looked for fold lines running from one corner to the corner opposite it, found that no corner of a five-sided shape faces another corner, and kept only the upright line down the middle.",
        "misconceptionId": "G4-SYMLINE:w2-A"
      },
      {
        "text": "A regular pentagon has \\(5\\) lines of symmetry.",
        "correct": true,
        "feedback": "Correct. Five equal sides give the shape one fold line for each side, so it has \\(5\\) lines of symmetry."
      },
      {
        "text": "A regular pentagon has \\(6\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(6\\) lines of symmetry. Counted the shape's five corners and then the side it stands on as well, making six, and gave it one fold line for each of those six.",
        "misconceptionId": "G4-SYMLINE:w2-C"
      },
      {
        "text": "A regular pentagon has \\(10\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(10\\) lines of symmetry. Counted each fold line a second time, once where it meets a corner and once where it meets the middle of the side facing that corner, so five lines were written down as ten.",
        "misconceptionId": "G4-SYMLINE:w2-D"
      }
    ],
    "retryHint": "Count how many equal sides the shape has, and then match each of those sides with one fold line.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:w2-A",
        "description": "Chose A regular pentagon has \\(1\\) line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Looked for fold lines running from one corner to the corner opposite it, found that no corner of a five-sided shape faces another corner, and kept only the upright line down the middle.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:w2-C",
        "description": "Chose A regular pentagon has \\(6\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted the shape's five corners and then the side it stands on as well, making six, and gave it one fold line for each of those six.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:w2-D",
        "description": "Chose A regular pentagon has \\(10\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted each fold line a second time, once where it meets a corner and once where it meets the middle of the side facing that corner, so five lines were written down as ten.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "tier": "S",
    "question": "Ishaan measures the angle between the two covers of a book opened out on a desk, with the outer scale counting \\(0\\) to \\(180\\) from the left and the inner scale counting \\(0\\) to \\(180\\) from the right. The lower cover lies along the \\(0\\) mark of the outer scale, and the upper cover passes the \\(150\\) mark of the outer scale. Which of these is true about the angle between the covers?",
    "options": [
      {
        "text": "It is \\(75\\) degrees, half of the outer reading.",
        "correct": false,
        "feedback": "Chose \\(75\\) degrees. Halved the outer reading, treating each small space on the scale as two degrees. A small space counts one degree, so the reading stands at \\(150\\) degrees.",
        "misconceptionId": "G4-PROTRACTOR:w3-A"
      },
      {
        "text": "It is \\(30\\) degrees, read on the inner scale instead.",
        "correct": false,
        "feedback": "Chose \\(30\\) degrees. Read the inner scale at the upper cover, taking \\(150\\) from \\(180\\), although the \\(0\\) mark in use belongs to the outer scale. The scale to read is the one whose zero an arm lies on.",
        "misconceptionId": "G4-ANGLELINE:w3-B"
      },
      {
        "text": "It is \\(150\\) degrees, read on the outer scale, the scale that carries the \\(0\\) mark in use.",
        "correct": true,
        "feedback": "Correct. The cover on the \\(0\\) mark lies on the outer scale, so the outer scale is the one to read, and the other cover is at \\(150\\), giving \\(150\\) degrees."
      },
      {
        "text": "It is \\(155\\) degrees, read at the next mark along.",
        "correct": false,
        "feedback": "Chose \\(155\\) degrees. Counted on to the mark after the one the cover passes, the marks being \\(5\\) degrees apart. The cover passes the \\(150\\) mark itself.",
        "misconceptionId": "G4-ANGLESIZE:w3-D"
      }
    ],
    "retryHint": "Check which scale carries the \\(0\\) mark that an arm lies along, then read that same scale where the other arm crosses it.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PROTRACTOR:w3-A",
        "description": "Chose It is \\(75\\) degrees, half of the outer reading.",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Halved the outer reading, treating each small space on the scale as two degrees.",
        "remediation": "A small space counts one degree, so the reading stands at \\(150\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:w3-B",
        "description": "Chose It is \\(30\\) degrees, read on the inner scale instead.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Read the inner scale at the upper cover, taking \\(150\\) from \\(180\\), although the \\(0\\) mark in use belongs to the outer scale.",
        "remediation": "The scale to read is the one whose zero an arm lies on."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:w3-D",
        "description": "Chose It is \\(155\\) degrees, read at the next mark along.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Counted on to the mark after the one the cover passes, the marks being \\(5\\) degrees apart.",
        "remediation": "The cover passes the \\(150\\) mark itself."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "tier": "S",
    "question": "On a school ground map the corner of the field is at the bottom left of the grid. The gate is at (\\(6\\), \\(1\\)). The first number says how far across and the second how far up. How far up from the bottom line of the grid is the gate?",
    "options": [
      {
        "text": "\\(6\\) steps up",
        "correct": false,
        "feedback": "Chose \\(6\\) steps up. Read the first number of the pair as the up measurement, when the first number is the across measurement.",
        "misconceptionId": "G4-COORD:w4-A"
      },
      {
        "text": "\\(7\\) steps up",
        "correct": false,
        "feedback": "Chose \\(7\\) steps up. Added the two numbers of the pair, \\(6 + 1 = 7\\), as though the pair gave a total rather than two separate measurements.",
        "misconceptionId": "G4-COORD:w4-B"
      },
      {
        "text": "\\(5\\) steps up",
        "correct": false,
        "feedback": "Chose \\(5\\) steps up. Took the smaller number of the pair from the bigger, \\(6 − 1 = 5\\), which answers no question the pair is asking.",
        "misconceptionId": "G4-COORD:w4-C"
      },
      {
        "text": "\\(1\\) step up",
        "correct": true,
        "feedback": "Correct. The second number of a pair says how far up, and the second number here is \\(1\\), so the gate is \\(1\\) step up."
      }
    ],
    "retryHint": "Say out loud which of the two numbers means across and which means up, then point at the one you need.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:w4-A",
        "description": "Chose \\(6\\) steps up",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Read the first number of the pair as the up measurement, when the first number is the across measurement.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:w4-B",
        "description": "Chose \\(7\\) steps up",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the two numbers of the pair, \\(6 + 1 = 7\\), as though the pair gave a total rather than two separate measurements.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:w4-C",
        "description": "Chose \\(5\\) steps up",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Took the smaller number of the pair from the bigger, \\(6 − 1 = 5\\), which answers no question the pair is asking.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "tier": "S",
    "question": "A window grille holds two panes: one pane is a square and the other is a rectangle which is not a square. A square has \\(4\\) lines of symmetry and a rectangle which is not a square has \\(2\\). How many more lines of symmetry has the square pane than the rectangle pane?",
    "options": [
      {
        "text": "The square pane has \\(4\\) more lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(4\\) more lines. Reported the square pane's own count of folds as the difference, with the rectangle pane's \\(2\\) never taken off.",
        "misconceptionId": "G4-SYMLINE:w5-A"
      },
      {
        "text": "The square pane has \\(6\\) more lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(6\\) more lines. Added the two counts together instead of taking the smaller one away from the larger to find how many more.",
        "misconceptionId": "G4-WRONGOP:w5-B"
      },
      {
        "text": "The square pane has \\(3\\) more lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(3\\) more lines. Allowed the rectangle pane just one fold, the line through the middles of its longer sides, and took that single line away from the square's \\(4\\).",
        "misconceptionId": "G4-SYMLINE:w5-C"
      },
      {
        "text": "The square pane has \\(2\\) more lines of symmetry.",
        "correct": true,
        "feedback": "Correct. The square has \\(4\\) folds and the rectangle has \\(2\\), and \\(4\\) take away \\(2\\) leaves \\(2\\) more for the square pane."
      }
    ],
    "retryHint": "Write down the number of lines of symmetry of each pane, then find the difference between the two numbers.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:w5-A",
        "description": "Chose The square pane has \\(4\\) more lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Reported the square pane's own count of folds as the difference, with the rectangle pane's \\(2\\) never taken off.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-WRONGOP:w5-B",
        "description": "Chose The square pane has \\(6\\) more lines of symmetry.",
        "rootCause": "Wrong Operation Substituted — Added the two counts together instead of taking the smaller one away from the larger to find how many more.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-SYMLINE:w5-C",
        "description": "Chose The square pane has \\(3\\) more lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Allowed the rectangle pane just one fold, the line through the middles of its longer sides, and took that single line away from the square's \\(4\\).",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "tier": "S",
    "question": "A hedge on a village map runs along a vertical grid line, and the two points A and B shown in the picture are reflections of each other in that hedge, on a grid that runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(8\\) up. The first number says how far across and the second how far up. How far across is the hedge?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 292\" width=\"391\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 8; point A at (2, 4); point B at (8, 4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 8; point A at (2, 4); point B at (8, 4).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"326\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,258 323,253 323,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"258\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) steps across",
        "correct": false,
        "feedback": "Chose \\(3\\) steps across. Halved the gap of \\(6\\) between A and B to get \\(3\\) and stopped there, offering the half itself instead of counting those \\(3\\) steps on from A's line at \\(2\\).",
        "misconceptionId": "G4-STOPPED:w6-A"
      },
      {
        "text": "\\(5\\) steps across",
        "correct": true,
        "feedback": "Correct. A and B are \\(8 − 2 = 6\\) steps apart along the row, so the hedge is half of \\(6\\), that is \\(3\\) steps, from each of them: \\(2 + 3 = 5\\) steps across."
      },
      {
        "text": "\\(4\\) steps across",
        "correct": false,
        "feedback": "Chose \\(4\\) steps across. Read the up number \\(4\\) that both points share and gave that as the answer, but that number says how high the row is, not where the hedge crosses it.",
        "misconceptionId": "G4-COORD:w6-C"
      },
      {
        "text": "\\(10\\) steps across",
        "correct": false,
        "feedback": "Chose \\(10\\) steps across. Added the two across numbers, \\(2 + 8\\), which puts the hedge at the very edge of the map with both points on the same side of it.",
        "misconceptionId": "G4-COORD:w6-D"
      }
    ],
    "retryHint": "Count the steps from A to B along their row, then count half of that number on from A to find the grid line that lies exactly between them.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w6-A",
        "description": "Chose \\(3\\) steps across",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Halved the gap of \\(6\\) between A and B to get \\(3\\) and stopped there, offering the half itself instead of counting those \\(3\\) steps on from A's line at \\(2\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-COORD:w6-C",
        "description": "Chose \\(4\\) steps across",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Read the up number \\(4\\) that both points share and gave that as the answer, but that number says how high the row is, not where the hedge crosses it.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:w6-D",
        "description": "Chose \\(10\\) steps across",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the two across numbers, \\(2 + 8\\), which puts the hedge at the very edge of the map with both points on the same side of it.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "tier": "S",
    "question": "Aarav checks the square corner of his set-square and finds that it is \\(90\\) degrees. An acute angle is smaller than \\(90\\) degrees, and an obtuse angle is bigger than \\(90\\) degrees. Is the corner of the set-square acute, obtuse, or neither?",
    "options": [
      {
        "text": "It is neither, because \\(90\\) degrees is exactly a right angle",
        "correct": true,
        "feedback": "Correct. Acute is under \\(90\\) degrees and obtuse is over \\(90\\) degrees, so \\(90\\) degrees itself is neither: it is a right angle."
      },
      {
        "text": "It is obtuse, because \\(90\\) degrees is not a small angle",
        "correct": false,
        "feedback": "Chose obtuse. Started the obtuse group at \\(90\\) degrees rather than above it, so the right angle was pulled in. Obtuse angles begin past \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:w7-B"
      },
      {
        "text": "It is both acute and obtuse, because \\(90\\) degrees sits at the edge of each of them",
        "correct": false,
        "feedback": "Chose both. Put the angle into both groups because it sits on the line between them. The two groups both leave \\(90\\) degrees out, and that size has its own name.",
        "misconceptionId": "G4-ANGLESIZE:w7-C"
      },
      {
        "text": "It is acute, because \\(90\\) degrees is not a big angle",
        "correct": false,
        "feedback": "Chose acute. Swept every angle up to and including \\(90\\) degrees into the acute group. Acute stops below \\(90\\) degrees and does not reach it.",
        "misconceptionId": "G4-ANGLESIZE:w7-D"
      }
    ],
    "retryHint": "Check whether \\(90\\) degrees is under \\(90\\) degrees or over \\(90\\) degrees before putting it in a group.",
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:w7-B",
        "description": "Chose It is obtuse, because \\(90\\) degrees is not a small angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Started the obtuse group at \\(90\\) degrees rather than above it, so the right angle was pulled in.",
        "remediation": "Obtuse angles begin past \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:w7-C",
        "description": "Chose It is both acute and obtuse, because \\(90\\) degrees sits at the edge of each of them",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Put the angle into both groups because it sits on the line between them.",
        "remediation": "The two groups both leave \\(90\\) degrees out, and that size has its own name."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:w7-D",
        "description": "Chose It is acute, because \\(90\\) degrees is not a big angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Swept every angle up to and including \\(90\\) degrees into the acute group.",
        "remediation": "Acute stops below \\(90\\) degrees and does not reach it."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "tier": "S",
    "question": "Rohan pins a paper star at the point S on the notice board grid shown in the picture, which runs from \\(0\\) to \\(8\\) across and \\(0\\) to \\(10\\) up. The board folds along the horizontal mirror line shown, the grid line \\(6\\) steps up. The first number says how far across and the second how far up. The lower part of the board is folded upwards over that line. Which pair tells where the star comes to rest?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 348\" width=\"335\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 10; point S at (4, 2); a broken straight line labelled mirror line passes through (0, 6) and (8, 6).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 10; point S at (4, 2); a broken straight line labelled mirror line passes through (0, 6) and (8, 6).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"270\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,314 267,309 267,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"252\" y=\"140\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"146\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(4\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(6\\)). Carried the star up as far as the fold line and let it settle there, using the \\(4\\) steps to the line once when the fold lifts it those \\(4\\) steps beyond the line as well.",
        "misconceptionId": "G4-SYMLINE:w8-A"
      },
      {
        "text": "(\\(8\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(2\\)). Put the \\(4\\) steps on to the across number and left the up number at \\(2\\), but folding along a line that lies flat moves a point up the board and never along a row.",
        "misconceptionId": "G4-COORD:w8-B"
      },
      {
        "text": "(\\(4\\), \\(10\\))",
        "correct": true,
        "feedback": "Correct. S is \\(6 − 2 = 4\\) steps below the fold line, so it comes to rest \\(4\\) steps above it: \\(6 + 4 = 10\\) up, with the across number still \\(4\\), that is (\\(4\\), \\(10\\))."
      },
      {
        "text": "(\\(4\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(9\\)). Counted the fold line itself as the first of the \\(4\\) steps beyond it, which leaves the star one grid line below where it belongs.",
        "misconceptionId": "G4-GRIDCOUNT:w8-D"
      }
    ],
    "retryHint": "Count the steps from the star up to the fold line, then count that same number of steps on above the line, leaving the across number alone.",
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:w8-A",
        "description": "Chose (\\(4\\), \\(6\\))",
        "rootCause": "Lines of Symmetry Miscounted — Carried the star up as far as the fold line and let it settle there, using the \\(4\\) steps to the line once when the fold lifts it those \\(4\\) steps beyond the line as well.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-COORD:w8-B",
        "description": "Chose (\\(8\\), \\(2\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Put the \\(4\\) steps on to the across number and left the up number at \\(2\\), but folding along a line that lies flat moves a point up the board and never along a row.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:w8-D",
        "description": "Chose (\\(4\\), \\(9\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the fold line itself as the first of the \\(4\\) steps beyond it, which leaves the star one grid line below where it belongs.",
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
    "tier": "S",
    "question": "Arjun leans a ladder against the wall of his house. The angle between the ladder and the ground is \\(15\\) degrees smaller than a right angle of \\(90\\) degrees. How many degrees is the angle between the ladder and the ground?",
    "options": [
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Copied the right angle straight down without taking the \\(15\\) degrees off it. The ladder's angle is \\(15\\) degrees less than a right angle.",
        "misconceptionId": "G4-ANGLESIZE:d1-A"
      },
      {
        "text": "\\(105\\) degrees",
        "correct": false,
        "feedback": "Chose \\(105\\) degrees. Added the \\(15\\) degrees to the right angle instead of taking it away, which makes the ladder's angle more than \\(90\\) degrees. A ladder leaning on a wall makes less than a right angle with the ground.",
        "misconceptionId": "G4-ANGLESIZE:d1-B"
      },
      {
        "text": "\\(60\\) degrees",
        "correct": false,
        "feedback": "Chose \\(60\\) degrees. Took \\(30\\) degrees off the right angle by counting back the \\(15\\) degrees twice over. Only one lot of \\(15\\) degrees comes off.",
        "misconceptionId": "G4-ANGLESIZE:d1-C"
      },
      {
        "text": "\\(75\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(90\\) degrees take away \\(15\\) degrees leaves \\(75\\) degrees."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d1-A",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Copied the right angle straight down without taking the \\(15\\) degrees off it.",
        "remediation": "The ladder's angle is \\(15\\) degrees less than a right angle."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d1-B",
        "description": "Chose \\(105\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Added the \\(15\\) degrees to the right angle instead of taking it away, which makes the ladder's angle more than \\(90\\) degrees.",
        "remediation": "A ladder leaning on a wall makes less than a right angle with the ground."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d1-C",
        "description": "Chose \\(60\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Took \\(30\\) degrees off the right angle by counting back the \\(15\\) degrees twice over.",
        "remediation": "Only one lot of \\(15\\) degrees comes off."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "tier": "C",
    "question": "A stop sign fits onto its own outline in \\(8\\) positions in one full turn, counting the position it starts in, and a full turn is \\(360\\) degrees. A wheel with equal spokes needs a smallest turn \\(45\\) degrees bigger than the smallest turn of the stop sign. What is the smallest turn that fits the wheel onto its own outline?",
    "options": [
      {
        "text": "\\(90\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(360\\) degrees shared by the sign's \\(8\\) positions gives \\(45\\) degrees, and \\(45\\) degrees added to \\(45\\) degrees gives the wheel a smallest turn of \\(90\\) degrees."
      },
      {
        "text": "\\(85\\) degrees",
        "correct": false,
        "feedback": "Chose \\(85\\) degrees. Counted nine positions for the sign by adding the position it starts in to the eight turns that move it, shared \\(360\\) degrees by \\(9\\) to get \\(40\\) degrees, and added \\(45\\) degrees to that.",
        "misconceptionId": "G4-ROTSYM:d2-B"
      },
      {
        "text": "\\(45\\) degrees",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Shared \\(360\\) degrees by the sign's \\(8\\) positions and gave that as the wheel's turn, leaving out the \\(45\\) degrees by which the wheel's turn is the bigger one.",
        "misconceptionId": "G4-ROTSYM:d2-C"
      },
      {
        "text": "\\(135\\) degrees",
        "correct": false,
        "feedback": "Chose \\(135\\) degrees. Added the \\(45\\) degrees twice over, once to the sign's own turn of \\(45\\) degrees and once more to the total that came out.",
        "misconceptionId": "G4-ROTSYM:d2-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d2-B",
        "description": "Chose \\(85\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted nine positions for the sign by adding the position it starts in to the eight turns that move it, shared \\(360\\) degrees by \\(9\\) to get \\(40\\) degrees, and added \\(45\\) degrees to that.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d2-C",
        "description": "Chose \\(45\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Shared \\(360\\) degrees by the sign's \\(8\\) positions and gave that as the wheel's turn, leaving out the \\(45\\) degrees by which the wheel's turn is the bigger one.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d2-D",
        "description": "Chose \\(135\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Added the \\(45\\) degrees twice over, once to the sign's own turn of \\(45\\) degrees and once more to the total that came out.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "tier": "T",
    "question": "Meera's classroom door is open just a crack, and she measures the angle between the door and the wall. On her protractor the outer scale's numbers climb from \\(0\\) to \\(180\\) from the left, while the inner scale's climb from \\(0\\) to \\(180\\) from the right. The wall's edge lies along the \\(0\\) mark of the outer scale. Where the door's edge crosses the scales, the outer scale shows \\(5\\) and the inner scale shows \\(175\\). How big is the angle?",
    "options": [
      {
        "text": "\\(175\\) degrees",
        "correct": false,
        "feedback": "Chose \\(175\\) degrees. Picked the bigger of the two numbers at the door's edge, as though a protractor reading is always the larger one. The \\(0\\) mark in use is on the outer scale, so the outer number is the angle.",
        "misconceptionId": "G4-PROTRACTOR:d3-A"
      },
      {
        "text": "\\(5\\) degrees",
        "correct": true,
        "feedback": "Correct. The wall's edge lies on the outer scale's \\(0\\) mark, so the outer scale is the one to read, and the door's edge is at \\(5\\), giving \\(5\\) degrees."
      },
      {
        "text": "\\(170\\) degrees",
        "correct": false,
        "feedback": "Chose \\(170\\) degrees. Took one scale's number away from the other's, working \\(175\\) take away \\(5\\), instead of deciding which scale to read. Those two numbers always make \\(180\\) together, and the one to use here is \\(5\\).",
        "misconceptionId": "G4-PROTRACTOR:d3-C"
      },
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Shared \\(180\\) degrees between the two scales because both of them show a number at that arm. A protractor gives the same angle twice over, and the scale with the zero gives \\(5\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d3-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PROTRACTOR:d3-A",
        "description": "Chose \\(175\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Picked the bigger of the two numbers at the door's edge, as though a protractor reading is always the larger one.",
        "remediation": "The \\(0\\) mark in use is on the outer scale, so the outer number is the angle."
      },
      {
        "misconceptionId": "G4-PROTRACTOR:d3-C",
        "description": "Chose \\(170\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Took one scale's number away from the other's, working \\(175\\) take away \\(5\\), instead of deciding which scale to read.",
        "remediation": "Those two numbers always make \\(180\\) together, and the one to use here is \\(5\\)."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d3-D",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared \\(180\\) degrees between the two scales because both of them show a number at that arm.",
        "remediation": "A protractor gives the same angle twice over, and the scale with the zero gives \\(5\\) degrees."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "tier": "H",
    "question": "The picture shows a treasure hunt grid. The first clue is at point F. The second clue is \\(3\\) steps across to the right of the first clue, in the same row. The third clue is \\(3\\) steps up from the second clue, in the same column. The first number says how far across and the second how far up. Which pair names the third clue?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 404\" width=\"391\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 12; point F is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 12; point F is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"326\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,370 323,365 323,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-F\" cx=\"90\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"222\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">F</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(8\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(5\\)). Followed both moves and then set down the third clue's up number before its across number, so the pair reads back to front.",
        "misconceptionId": "G4-COORD:d4-A"
      },
      {
        "text": "(\\(5\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(5\\)). Made the move to the right and then stopped, so the second clue was handed in as though it were the third.",
        "misconceptionId": "G4-STOPPED:d4-B"
      },
      {
        "text": "(\\(5\\), \\(8\\))",
        "correct": true,
        "feedback": "Correct. The first clue is at \\(2\\) across and \\(5\\) up, \\(3\\) steps right gives \\(5\\) across, and \\(3\\) steps up gives \\(5 + 3 = 8\\) up, so the third clue is at (\\(5\\), \\(8\\))."
      },
      {
        "text": "(\\(2\\), \\(11\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(11\\)). Counted both journeys of \\(3\\) steps as upward journeys, \\(5 + 3 + 3 = 11\\), leaving the across number where it started.",
        "misconceptionId": "G4-COORD:d4-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d4-A",
        "description": "Chose (\\(8\\), \\(5\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Followed both moves and then set down the third clue's up number before its across number, so the pair reads back to front.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-STOPPED:d4-B",
        "description": "Chose (\\(5\\), \\(5\\))",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Made the move to the right and then stopped, so the second clue was handed in as though it were the third.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-COORD:d4-D",
        "description": "Chose (\\(2\\), \\(11\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Counted both journeys of \\(3\\) steps as upward journeys, \\(5 + 3 + 3 = 11\\), leaving the across number where it started.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "tier": "C",
    "question": "Sneha writes the two block capital letters H and T on the school board in a plain font. Taking the two letters together, how many lines of symmetry do they have altogether?",
    "options": [
      {
        "text": "The two letters have \\(2\\) lines of symmetry altogether.",
        "correct": false,
        "feedback": "Chose \\(2\\) lines. Gave each letter the single upright fold down its middle and so missed the second fold of H, the one across the middle of its crossbar.",
        "misconceptionId": "G4-SYMLINE:d5-A"
      },
      {
        "text": "The two letters have \\(3\\) lines of symmetry altogether.",
        "correct": true,
        "feedback": "Correct. H folds down the middle and across the middle, which is \\(2\\), and T folds down the middle only, which is \\(1\\), so \\(2\\) and \\(1\\) make \\(3\\) altogether."
      },
      {
        "text": "The two letters have \\(1\\) line of symmetry altogether.",
        "correct": false,
        "feedback": "Chose \\(1\\) line. Counted only the one fold the two letters share, the upright line down the middle, rather than adding up the folds of each letter.",
        "misconceptionId": "G4-SYMLINE:d5-C"
      },
      {
        "text": "The two letters have \\(4\\) lines of symmetry altogether.",
        "correct": false,
        "feedback": "Chose \\(4\\) lines. Gave T a fold across its crossbar as well as the upright one, matching it to H, but a fold across T lays its crossbar onto nothing.",
        "misconceptionId": "G4-SYMLINE:d5-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d5-A",
        "description": "Chose The two letters have \\(2\\) lines of symmetry altogether.",
        "rootCause": "Lines of Symmetry Miscounted — Gave each letter the single upright fold down its middle and so missed the second fold of H, the one across the middle of its crossbar.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d5-C",
        "description": "Chose The two letters have \\(1\\) line of symmetry altogether.",
        "rootCause": "Lines of Symmetry Miscounted — Counted only the one fold the two letters share, the upright line down the middle, rather than adding up the folds of each letter.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d5-D",
        "description": "Chose The two letters have \\(4\\) lines of symmetry altogether.",
        "rootCause": "Lines of Symmetry Miscounted — Gave T a fold across its crossbar as well as the upright one, matching it to H, but a fold across T lays its crossbar onto nothing.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "tier": "T",
    "question": "Four kolam dots P, Q, R and S are shown in the picture on a dot grid that runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(8\\) up, together with the vertical mirror line \\(6\\) steps across. The first number says how far across and the second how far up. When the kolam is reflected in that mirror line, exactly one of the four dots stays in the very same place. Which of these pairs is that dot?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 292\" width=\"391\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 8; point P at (6, 2); point Q at (2, 6); point R at (5, 7); point S at (3, 3); a broken straight line labelled mirror line passes through (6, 0) and (6, 8).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 8; point P at (6, 2); point Q at (2, 6); point R at (5, 7); point S at (3, 3); a broken straight line labelled mirror line passes through (6, 0) and (6, 8).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"326\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,258 323,253 323,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"202\" y1=\"258\" x2=\"202\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"208\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"202\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"174\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"118\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"192\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(3\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(3\\)). Picked the dot whose two numbers are the same, which stays put only when the mirror line is the diagonal through the corner of the grid, not when it is a vertical line.",
        "misconceptionId": "G4-REFLECT:d6-A"
      },
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(6\\)). Matched the \\(6\\) of the mirror line against the up number, as though the line were a horizontal one \\(6\\) steps up, but this line is vertical and it is the across number that must be \\(6\\).",
        "misconceptionId": "G4-REFLECT:d6-B"
      },
      {
        "text": "(\\(5\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(7\\)). Picked the dot nearest the mirror line, \\(1\\) step away, thinking a dot so close to the line hardly shifts, yet it still crosses to \\(7\\) steps across.",
        "misconceptionId": "G4-REFLECT:d6-C"
      },
      {
        "text": "(\\(6\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. A dot stays where it is only when it lies on the mirror line, and the mirror line is made of the points whose across number is \\(6\\), so the dot at (\\(6\\), \\(2\\)) does not move."
      }
    ],
    "backward": "Perpendicular and parallel lines, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d6-A",
        "description": "Chose (\\(3\\), \\(3\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Picked the dot whose two numbers are the same, which stays put only when the mirror line is the diagonal through the corner of the grid, not when it is a vertical line.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d6-B",
        "description": "Chose (\\(2\\), \\(6\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Matched the \\(6\\) of the mirror line against the up number, as though the line were a horizontal one \\(6\\) steps up, but this line is vertical and it is the across number that must be \\(6\\).",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d6-C",
        "description": "Chose (\\(5\\), \\(7\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Picked the dot nearest the mirror line, \\(1\\) step away, thinking a dot so close to the line hardly shifts, yet it still crosses to \\(7\\) steps across.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "tier": "S",
    "question": "A pair of scissors on Kabir's desk lies open at an angle that is \\(10\\) degrees bigger than half of a right angle, and half of a right angle is \\(45\\) degrees. What type of angle is between the two blades, and why?",
    "options": [
      {
        "text": "Acute, because the angle comes to \\(55\\) degrees, which is still under \\(90\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(45\\) degrees and \\(10\\) degrees make \\(55\\) degrees, and \\(55\\) degrees is below the \\(90\\) degrees of a right angle, so the angle is acute."
      },
      {
        "text": "Obtuse, because the angle is bigger than the \\(45\\) degrees of half a right angle",
        "correct": false,
        "feedback": "Chose obtuse. Compared the angle with half of a right angle instead of with a whole right angle, and named it obtuse for being the bigger of those two. Obtuse means bigger than \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d7-B"
      },
      {
        "text": "A right angle, because the two blades are joined at a corner and one of them lies flat along the desk",
        "correct": false,
        "feedback": "Chose a right angle. Named the angle from the corner where the blades are joined and from one blade resting flat on the desk, rather than working its size out. A right angle is exactly \\(90\\) degrees.",
        "misconceptionId": "G4-WRONGQ:d7-C"
      },
      {
        "text": "Obtuse, because the blades are open more than halfway towards a right angle",
        "correct": false,
        "feedback": "Chose obtuse. Judged the angle by how far open the blades look instead of adding \\(45\\) degrees and \\(10\\) degrees to get \\(55\\) degrees. Any angle under \\(90\\) degrees is acute, however wide it looks.",
        "misconceptionId": "G4-ANGLESIZE:d7-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d7-B",
        "description": "Chose Obtuse, because the angle is bigger than the \\(45\\) degrees of half a right angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Compared the angle with half of a right angle instead of with a whole right angle, and named it obtuse for being the bigger of those two.",
        "remediation": "Obtuse means bigger than \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-WRONGQ:d7-C",
        "description": "Chose A right angle, because the two blades are joined at a corner and one of them lies flat along the desk",
        "rootCause": "Wrong Value Reported — Named the angle from the corner where the blades are joined and from one blade resting flat on the desk, rather than working its size out.",
        "remediation": "A right angle is exactly \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d7-D",
        "description": "Chose Obtuse, because the blades are open more than halfway towards a right angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Judged the angle by how far open the blades look instead of adding \\(45\\) degrees and \\(10\\) degrees to get \\(55\\) degrees.",
        "remediation": "Any angle under \\(90\\) degrees is acute, however wide it looks."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "tier": "C",
    "question": "The picture shows a tile with every side the same length, a dot at its centre and dashed lines from the dot to two corners next to each other. A stop sign has \\(8\\) lines of symmetry, and a regular shape has as many lines of symmetry as it has sides. How many more lines of symmetry has the stop sign than the shape shown?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.785 305.385\" width=\"305.785\" height=\"305.385\" role=\"img\" aria-label=\"A polygon ABCD with four sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked 90.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCD with four sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked 90.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"74.892,230.692 230.892,230.692 230.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"152.892\" y1=\"152.692\" x2=\"74.892\" y2=\"230.692\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"152.892\" y1=\"152.692\" x2=\"230.892\" y2=\"230.692\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 141.862 163.723 A 15.6 15.6 0 0 0 163.923 163.723\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2.4\"/>\n<circle class=\"rot-centre\" cx=\"152.892\" cy=\"152.692\" r=\"3.5\" fill=\"#1d2a3a\"/>\n<text class=\"rot-label\" x=\"152.892\" y=\"180.792\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">90</text>\n<text class=\"vertex\" x=\"152.892\" y=\"139.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"65.7\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.085\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"240.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) more lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(3\\) more lines of symmetry. Added the dashed line from the dot to a corner to the tile's four fold lines, making five, and took five away from the sign's \\(8\\) lines of symmetry.",
        "misconceptionId": "G4-SYMLINE:d8-A"
      },
      {
        "text": "\\(6\\) more lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(6\\) more lines of symmetry. Counted only the two fold lines through the middles of the tile's opposite sides, left out the two through its opposite corners, and took that two away from \\(8\\).",
        "misconceptionId": "G4-SYMLINE:d8-B"
      },
      {
        "text": "\\(4\\) more lines of symmetry",
        "correct": true,
        "feedback": "Correct. The tile shown has four equal sides and so \\(4\\) lines of symmetry, and \\(8\\) take away \\(4\\) leaves \\(4\\) more lines of symmetry for the stop sign."
      },
      {
        "text": "\\(12\\) more lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(12\\) more lines of symmetry. Added the tile's \\(4\\) lines of symmetry to the sign's \\(8\\) instead of taking the smaller count away from the bigger one.",
        "misconceptionId": "G4-SYMLINE:d8-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d8-A",
        "description": "Chose \\(3\\) more lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted — Added the dashed line from the dot to a corner to the tile's four fold lines, making five, and took five away from the sign's \\(8\\) lines of symmetry.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d8-B",
        "description": "Chose \\(6\\) more lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted — Counted only the two fold lines through the middles of the tile's opposite sides, left out the two through its opposite corners, and took that two away from \\(8\\).",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d8-D",
        "description": "Chose \\(12\\) more lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted — Added the tile's \\(4\\) lines of symmetry to the sign's \\(8\\) instead of taking the smaller count away from the bigger one.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "tier": "S",
    "question": "Kavya's door is open so that the angle between the door and the straight wall on one side of the hinge is \\(150\\) degrees. Angles that lie together on a straight line add up to \\(180\\) degrees. Which angle exactly fills the rest of the wall beside those \\(150\\) degrees, and why?",
    "options": [
      {
        "text": "\\(90\\) degrees, because two angles on a straight line always share it equally.",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Shared the wall into two equal angles whatever the first angle is, so the \\(150\\) degrees was never used. Equal angles fill a line only when both are right angles, and \\(180\\) take away \\(150\\) leaves \\(30\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d9-A"
      },
      {
        "text": "\\(30\\) degrees, because \\(150\\) degrees and \\(30\\) degrees make \\(180\\) degrees.",
        "correct": true,
        "feedback": "Correct. \\(180\\) take away \\(150\\) leaves \\(30\\), and \\(150\\) and \\(30\\) together make the straight wall of \\(180\\) degrees."
      },
      {
        "text": "\\(35\\) degrees, because counting on from \\(150\\) degrees to \\(180\\) degrees in fives gives seven fives.",
        "correct": false,
        "feedback": "Chose \\(35\\) degrees. Counted on from \\(150\\) in fives and counted one five too many; \\(155\\), \\(160\\), \\(165\\), \\(170\\), \\(175\\), \\(180\\) is six fives, which comes to \\(30\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d9-C"
      },
      {
        "text": "\\(130\\) degrees, because \\(180\\) degrees take away \\(50\\) degrees leaves \\(130\\) degrees.",
        "correct": false,
        "feedback": "Chose \\(130\\) degrees. Dropped the hundred from the door's angle and took \\(50\\) away from \\(180\\) instead. The door makes \\(150\\) degrees, so only \\(30\\) degrees of the wall is left.",
        "misconceptionId": "G4-ANGLELINE:d9-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d9-A",
        "description": "Chose \\(90\\) degrees, because two angles on a straight line always share it equally.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Shared the wall into two equal angles whatever the first angle is, so the \\(150\\) degrees was never used.",
        "remediation": "Equal angles fill a line only when both are right angles, and \\(180\\) take away \\(150\\) leaves \\(30\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d9-C",
        "description": "Chose \\(35\\) degrees, because counting on from \\(150\\) degrees to \\(180\\) degrees in fives gives seven fives.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Counted on from \\(150\\) in fives and counted one five too many; \\(155\\), \\(160\\), \\(165\\), \\(170\\), \\(175\\), \\(180\\) is six fives, which comes to \\(30\\) degrees.",
        "remediation": "Angles together on a straight line add up to 180 degrees: take the angles you know away from 180."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d9-D",
        "description": "Chose \\(130\\) degrees, because \\(180\\) degrees take away \\(50\\) degrees leaves \\(130\\) degrees.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Dropped the hundred from the door's angle and took \\(50\\) away from \\(180\\) instead.",
        "remediation": "The door makes \\(150\\) degrees, so only \\(30\\) degrees of the wall is left."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "tier": "T",
    "question": "The picture shows a village map on a grid, with the start corner at the bottom left. The bus stop is at point S, which stands on the bottom line of the grid. The first number says how far across and the second how far up. At which pair is the bus stop?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 419 348\" width=\"419\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 11 and up from 0 to 10; point S is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 11 and up from 0 to 10; point S is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"354\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,314 351,309 351,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"286\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"306\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(9\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. The bus stop is \\(9\\) steps across from the start corner and has gone no steps up at all, so the up number is \\(0\\) and the pair is (\\(9\\), \\(0\\))."
      },
      {
        "text": "(\\(0\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(9\\)). Wrote the up measurement first, so the \\(9\\) steps across became \\(9\\) steps up and the \\(0\\) moved to the front.",
        "misconceptionId": "G4-COORD:d10-B"
      },
      {
        "text": "(\\(9\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(1\\)). Counted the bottom line itself as one step up, as though a point could not have \\(0\\) in a pair at all.",
        "misconceptionId": "G4-COORD:d10-C"
      },
      {
        "text": "(\\(8\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(0\\)). Counted the grid lines lying between the start corner and the bus stop and left out the line the bus stop stands on, so the across number fell one short.",
        "misconceptionId": "G4-GRIDCOUNT:d10-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d10-B",
        "description": "Chose (\\(0\\), \\(9\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Wrote the up measurement first, so the \\(9\\) steps across became \\(9\\) steps up and the \\(0\\) moved to the front.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d10-C",
        "description": "Chose (\\(9\\), \\(1\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Counted the bottom line itself as one step up, as though a point could not have \\(0\\) in a pair at all.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d10-D",
        "description": "Chose (\\(8\\), \\(0\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines lying between the start corner and the bus stop and left out the line the bus stop stands on, so the across number fell one short.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "tier": "C",
    "question": "A rangoli is laid out so that it has \\(3\\) more lines of symmetry than an isosceles triangle with exactly two equal sides. How many lines of symmetry does the rangoli have?",
    "options": [
      {
        "text": "The rangoli has \\(1\\) line of symmetry.",
        "correct": false,
        "feedback": "Chose \\(1\\) line. Answered with the isosceles triangle's own single fold and never added on the \\(3\\) more that the rangoli is said to have.",
        "misconceptionId": "G4-SYMLINE:d11-A"
      },
      {
        "text": "The rangoli has \\(3\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(3\\) lines. Gave the isosceles triangle no fold at all and so handed back the \\(3\\) from the question as the rangoli's own count.",
        "misconceptionId": "G4-SYMLINE:d11-B"
      },
      {
        "text": "The rangoli has \\(5\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(5\\) lines. Gave the isosceles triangle one fold for each of its two equal sides, making \\(2\\), and added the \\(3\\) more to that.",
        "misconceptionId": "G4-SYMLINE:d11-C"
      },
      {
        "text": "The rangoli has \\(4\\) lines of symmetry.",
        "correct": true,
        "feedback": "Correct. An isosceles triangle with exactly two equal sides folds in one way only, and \\(1\\) and \\(3\\) more make \\(4\\) lines of symmetry for the rangoli."
      }
    ],
    "backward": "Naming triangles, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d11-A",
        "description": "Chose The rangoli has \\(1\\) line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Answered with the isosceles triangle's own single fold and never added on the \\(3\\) more that the rangoli is said to have.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d11-B",
        "description": "Chose The rangoli has \\(3\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Gave the isosceles triangle no fold at all and so handed back the \\(3\\) from the question as the rangoli's own count.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d11-C",
        "description": "Chose The rangoli has \\(5\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Gave the isosceles triangle one fold for each of its two equal sides, making \\(2\\), and added the \\(3\\) more to that.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "tier": "H",
    "question": "In a dance studio the marks P and Q shown in the picture are reflections of each other in the studio mirror, which stands along a vertical grid line, on a floor grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(10\\) up. The first number says how far across and the second how far up. A third mark T is shown as well. Which pair names the place of T's reflection in the same mirror?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 348\" width=\"447\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 10; point P at (2, 5); point Q at (8, 5); point T at (3, 7).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 10; point P at (2, 5); point Q at (8, 5); point T at (3, 7).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"382\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,314 379,309 379,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"258\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-T\" cx=\"118\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(9\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(7\\)). Used the gap of \\(6\\) between P and Q as the mirror's own number and reflected T in a line \\(6\\) steps across, giving \\(6\\) and \\(3\\) more, when the mirror lies halfway between the two marks.",
        "misconceptionId": "G4-REFLECT:d12-A"
      },
      {
        "text": "(\\(5\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(7\\)). Found the mirror correctly but moved T only as far as it, counting the \\(2\\) steps between them once instead of twice.",
        "misconceptionId": "G4-REFLECT:d12-B"
      },
      {
        "text": "(\\(7\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. P and Q are \\(8 − 2 = 6\\) steps apart, so the mirror is \\(3\\) steps from each, at \\(2 + 3 = 5\\) across; T is \\(5 − 3 = 2\\) steps from it, so its reflection is at \\(5 + 2 = 7\\) across and \\(7\\) up, that is (\\(7\\), \\(7\\))."
      },
      {
        "text": "(\\(3\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(3\\)). Changed how far up T is rather than how far across, as a horizontal mirror line \\(5\\) steps up would do, while this mirror stands upright and changes the across number.",
        "misconceptionId": "G4-REFLECT:d12-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d12-A",
        "description": "Chose (\\(9\\), \\(7\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Used the gap of \\(6\\) between P and Q as the mirror's own number and reflected T in a line \\(6\\) steps across, giving \\(6\\) and \\(3\\) more, when the mirror lies halfway between the two marks.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d12-B",
        "description": "Chose (\\(5\\), \\(7\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Found the mirror correctly but moved T only as far as it, counting the \\(2\\) steps between them once instead of twice.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d12-D",
        "description": "Chose (\\(3\\), \\(3\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Changed how far up T is rather than how far across, as a horizontal mirror line \\(5\\) steps up would do, while this mirror stands upright and changes the across number.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "tier": "H",
    "question": "On Tara's desk an open book makes an angle at its spine that is \\(35\\) degrees smaller than a straight line of \\(180\\) degrees. Beside the desk a window is pushed open, so that the angle between the window and the wall is \\(35\\) degrees bigger than a right angle of \\(90\\) degrees. Which of the two angles is bigger, and by how much?",
    "options": [
      {
        "text": "The book's angle is bigger, by \\(70\\) degrees",
        "correct": false,
        "feedback": "Chose the book by \\(70\\) degrees. Put the two 35s together as though the two gaps from the benchmarks made up the gap between the angles themselves. The angles are \\(145\\) degrees and \\(125\\) degrees, which differ by \\(20\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d13-A"
      },
      {
        "text": "The window's angle is bigger, by \\(20\\) degrees",
        "correct": false,
        "feedback": "Chose the window by \\(20\\) degrees. Worked the difference of \\(20\\) degrees out correctly but named the window as the bigger angle, when its \\(125\\) degrees is the smaller of the two. The book's \\(145\\) degrees is the bigger one.",
        "misconceptionId": "G4-ANGLESIZE:d13-B"
      },
      {
        "text": "The book's angle is bigger, by \\(20\\) degrees",
        "correct": true,
        "feedback": "Correct. The book's angle is \\(180\\) degrees take away \\(35\\) degrees, so \\(145\\) degrees, and the window's is \\(90\\) degrees and \\(35\\) degrees, so \\(125\\) degrees; \\(145\\) degrees take away \\(125\\) degrees leaves \\(20\\) degrees."
      },
      {
        "text": "The book's angle is bigger, by \\(35\\) degrees",
        "correct": false,
        "feedback": "Chose the book by \\(35\\) degrees. Read the \\(35\\) degrees that moves each angle away from its own benchmark as the gap between the two angles. One angle rises \\(35\\) degrees from \\(90\\) degrees while the other drops \\(35\\) degrees from \\(180\\) degrees, so the gap comes from \\(145\\) degrees and \\(125\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d13-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d13-A",
        "description": "Chose The book's angle is bigger, by \\(70\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Put the two 35s together as though the two gaps from the benchmarks made up the gap between the angles themselves.",
        "remediation": "The angles are \\(145\\) degrees and \\(125\\) degrees, which differ by \\(20\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d13-B",
        "description": "Chose The window's angle is bigger, by \\(20\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Worked the difference of \\(20\\) degrees out correctly but named the window as the bigger angle, when its \\(125\\) degrees is the smaller of the two.",
        "remediation": "The book's \\(145\\) degrees is the bigger one."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d13-D",
        "description": "Chose The book's angle is bigger, by \\(35\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Read the \\(35\\) degrees that moves each angle away from its own benchmark as the gap between the two angles.",
        "remediation": "One angle rises \\(35\\) degrees from \\(90\\) degrees while the other drops \\(35\\) degrees from \\(180\\) degrees, so the gap comes from \\(145\\) degrees and \\(125\\) degrees."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "tier": "T",
    "question": "A rectangular name board that is not a square is turned a quarter turn at a time, starting from the position it hangs in. After how many quarter turns does the board first fit exactly onto its own outline again?",
    "options": [
      {
        "text": "\\(2\\) quarter turns, because the long sides lie along the long sides again only after a half turn.",
        "correct": true,
        "feedback": "Correct. Two quarter turns make a half turn, which lays each long side back along a long side and each short side back along a short side, and that is the first match."
      },
      {
        "text": "\\(1\\) quarter turn, because a quarter turn carries each corner of the board to the corner next to it.",
        "correct": false,
        "feedback": "Chose \\(1\\) quarter turn. Carried each corner to the corner next to it and took that for a match, but after one quarter turn the long side of the board stands where a short side was, so the outline does not match.",
        "misconceptionId": "G4-ROTSYM:d14-B"
      },
      {
        "text": "\\(3\\) quarter turns, because the board stands tall again only after three turns.",
        "correct": false,
        "feedback": "Chose \\(3\\) quarter turns. Counted the position the board hangs in as the first quarter turn, so the half turn that really matches came out as the third turn in the count.",
        "misconceptionId": "G4-ROTSYM:d14-C"
      },
      {
        "text": "\\(4\\) quarter turns, because the sides of the board are not all the same length, so only a full turn matches.",
        "correct": false,
        "feedback": "Chose \\(4\\) quarter turns. Ruled out every turn before the full turn because the board's sides are not all equal, but a half turn still lays each side on a side of its own length.",
        "misconceptionId": "G4-ROTSYM:d14-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d14-B",
        "description": "Chose \\(1\\) quarter turn, because a quarter turn carries each corner of the board to the corner next to it.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Carried each corner to the corner next to it and took that for a match, but after one quarter turn the long side of the board stands where a short side was, so the outline does not match.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d14-C",
        "description": "Chose \\(3\\) quarter turns, because the board stands tall again only after three turns.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the position the board hangs in as the first quarter turn, so the half turn that really matches came out as the third turn in the count.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d14-D",
        "description": "Chose \\(4\\) quarter turns, because the sides of the board are not all the same length, so only a full turn matches.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Ruled out every turn before the full turn because the board's sides are not all equal, but a half turn still lays each side on a side of its own length.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "tier": "C",
    "question": "A folding chair's seat bar is straight, and the chair's back and an armrest strut are fixed on it at the same place, on the same side, so three angles lie together on the bar and add up to \\(180\\) degrees. Taken in order from the bar, the angle between the bar and the back is \\(70\\) degrees, the angle between the back and the strut is \\(65\\) degrees, and the angle between the strut and the bar on the far side is called \\(x\\). Vihaan says the angle \\(x\\) is \\(110\\) degrees. Is Vihaan right, and why?",
    "options": [
      {
        "text": "Yes. A straight line is \\(180\\) degrees, and \\(180\\) take away \\(70\\) leaves \\(110\\) degrees.",
        "correct": false,
        "feedback": "Chose yes, with \\(110\\) degrees. Took only the \\(70\\) degrees off the bar and left the \\(65\\) degrees out, which is exactly how Vihaan got his answer. All three angles share the bar, so both given angles come off the \\(180\\).",
        "misconceptionId": "G4-ANGLESIZE:d15-A"
      },
      {
        "text": "No. The three angles must be equal, so each one is \\(60\\) degrees.",
        "correct": false,
        "feedback": "Chose no, with \\(60\\) degrees. Shared the \\(180\\) degrees equally between the three angles although two of them are already fixed at \\(70\\) and \\(65\\). Using those two leaves \\(180\\) take away \\(135\\), which is \\(45\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d15-B"
      },
      {
        "text": "No. The two given angles add up to \\(135\\) degrees, and that total is the angle that is left.",
        "correct": false,
        "feedback": "Chose no, with \\(135\\) degrees. Added the two given angles and offered their total as the third angle. That total is what the bar loses, so \\(45\\) degrees is what remains.",
        "misconceptionId": "G4-ANGLESIZE:d15-C"
      },
      {
        "text": "No. The two given angles add up to \\(135\\) degrees, and \\(180\\) take away \\(135\\) leaves \\(45\\) degrees.",
        "correct": true,
        "feedback": "Correct. \\(70\\) and \\(65\\) make \\(135\\), and \\(180\\) take away \\(135\\) leaves \\(45\\) degrees, so Vihaan's \\(110\\) degrees is far too big."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d15-A",
        "description": "Chose Yes. A straight line is \\(180\\) degrees, and \\(180\\) take away \\(70\\) leaves \\(110\\) degrees.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — With \\(110\\) degrees.",
        "remediation": "Took only the \\(70\\) degrees off the bar and left the \\(65\\) degrees out, which is exactly how Vihaan got his answer. All three angles share the bar, so both given angles come off the \\(180\\)."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d15-B",
        "description": "Chose No. The three angles must be equal, so each one is \\(60\\) degrees.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — With \\(60\\) degrees.",
        "remediation": "Shared the \\(180\\) degrees equally between the three angles although two of them are already fixed at \\(70\\) and \\(65\\). Using those two leaves \\(180\\) take away \\(135\\), which is \\(45\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d15-C",
        "description": "Chose No. The two given angles add up to \\(135\\) degrees, and that total is the angle that is left.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — With \\(135\\) degrees.",
        "remediation": "Added the two given angles and offered their total as the third angle. That total is what the bar loses, so \\(45\\) degrees is what remains."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "tier": "S",
    "question": "On a library shelf grid the corner of the room is at the bottom left. A poster is at (\\(3\\), \\(7\\)). The first number says how far across and the second how far up. Which of these points is in the same row as the poster?",
    "options": [
      {
        "text": "(\\(3\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(2\\)). Matched the across number \\(3\\) instead of the up number, which picks out a point in the poster's column and not its row.",
        "misconceptionId": "G4-COORD:d16-A"
      },
      {
        "text": "(\\(8\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. Points in one row share the up number, the poster's up number is \\(7\\), and this is the only point whose second number is \\(7\\)."
      },
      {
        "text": "(\\(7\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(9\\)). Looked for the \\(7\\) in the first place of the pair rather than the second, so this point is \\(7\\) steps across and not \\(7\\) steps up.",
        "misconceptionId": "G4-COORD:d16-C"
      },
      {
        "text": "(\\(7\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(3\\)). Turned the poster's own pair round and hunted for that, so the point found shares no row with the poster at all.",
        "misconceptionId": "G4-COORD:d16-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d16-A",
        "description": "Chose (\\(3\\), \\(2\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Matched the across number \\(3\\) instead of the up number, which picks out a point in the poster's column and not its row.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d16-C",
        "description": "Chose (\\(7\\), \\(9\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Looked for the \\(7\\) in the first place of the pair rather than the second, so this point is \\(7\\) steps across and not \\(7\\) steps up.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d16-D",
        "description": "Chose (\\(7\\), \\(3\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Turned the poster's own pair round and hunted for that, so the point found shares no row with the poster at all.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "tier": "H",
    "question": "Ishaan folds a square paper napkin in half once, so there are two layers. He cuts out three small triangles: two of them from the middle of the folded napkin, away from every fold, and one with a side of it along the folded edge. He opens the napkin flat. How many holes are in it?",
    "options": [
      {
        "text": "The napkin has \\(5\\) holes when opened.",
        "correct": true,
        "feedback": "Correct. Each of the two triangles away from the fold leaves \\(2\\) holes, and the one on the folded edge opens out as \\(1\\) hole across the fold, so \\(2\\) and \\(2\\) and \\(1\\) make \\(5\\)."
      },
      {
        "text": "The napkin has \\(6\\) holes when opened.",
        "correct": false,
        "feedback": "Chose \\(6\\) holes. Gave all three triangles a hole in each of the two layers, counting the one on the folded edge twice when its two halves join up into a single hole.",
        "misconceptionId": "G4-SYMLINE:d17-B"
      },
      {
        "text": "The napkin has \\(3\\) holes when opened.",
        "correct": false,
        "feedback": "Chose \\(3\\) holes. Gave one hole to each of the three triangles and left the second layer of the folded napkin out of the count altogether.",
        "misconceptionId": "G4-SYMLINE:d17-C"
      },
      {
        "text": "The napkin has \\(4\\) holes when opened.",
        "correct": false,
        "feedback": "Chose \\(4\\) holes. Doubled the two triangles away from the fold and left the one on the folded edge out, as though a cut along a fold took nothing away.",
        "misconceptionId": "G4-SYMLINE:d17-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d17-B",
        "description": "Chose The napkin has \\(6\\) holes when opened.",
        "rootCause": "Lines of Symmetry Miscounted — Gave all three triangles a hole in each of the two layers, counting the one on the folded edge twice when its two halves join up into a single hole.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d17-C",
        "description": "Chose The napkin has \\(3\\) holes when opened.",
        "rootCause": "Lines of Symmetry Miscounted — Gave one hole to each of the three triangles and left the second layer of the folded napkin out of the count altogether.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d17-D",
        "description": "Chose The napkin has \\(4\\) holes when opened.",
        "rootCause": "Lines of Symmetry Miscounted — Doubled the two triangles away from the fold and left the one on the folded edge out, as though a cut along a fold took nothing away.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "tier": "H",
    "question": "On a dot grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(9\\) up, the mirror line shown in the picture passes through every point whose two numbers are the same, such as (\\(1\\), \\(1\\)) and (\\(5\\), \\(5\\)), and reflecting a dot in it swaps the dot's two numbers over. A kolam dot sits at the point K. The first number says how far across and the second how far up. The dot is reflected in that mirror line, and the reflection is then slid \\(3\\) steps up. Which of these pairs is the place where it ends?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 320\" width=\"447\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 9; point K at (3, 8); a broken straight line labelled mirror line passes through (0, 0) and (9, 9).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 9; point K at (3, 8); a broken straight line labelled mirror line passes through (0, 0) and (9, 9).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"382\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,286 379,281 379,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"296\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"29\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"292\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-K\" cx=\"118\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">K</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(8\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(5\\)). Swapped the two numbers correctly but counted the grid line the reflection already stands on as the first of the \\(3\\) steps up, so it climbed only \\(2\\) steps.",
        "misconceptionId": "G4-GRIDCOUNT:d18-A"
      },
      {
        "text": "(\\(11\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(11\\), \\(3\\)). Swapped the two numbers and then added the \\(3\\) steps to the across number instead of the up number, sliding the dot to the right rather than upwards.",
        "misconceptionId": "G4-REFLECT:d18-B"
      },
      {
        "text": "(\\(8\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. Reflecting K at (\\(3\\), \\(8\\)) swaps its numbers to give \\(8\\) across and \\(3\\) up; sliding that \\(3\\) steps up makes the up number \\(3 + 3 = 6\\), so the dot ends at (\\(8\\), \\(6\\))."
      },
      {
        "text": "(\\(8\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(3\\)). Swapped the two numbers correctly and then stopped, leaving out the slide of \\(3\\) steps up that follows the reflection.",
        "misconceptionId": "G4-REFLECT:d18-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:d18-A",
        "description": "Chose (\\(8\\), \\(5\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Swapped the two numbers correctly but counted the grid line the reflection already stands on as the first of the \\(3\\) steps up, so it climbed only \\(2\\) steps.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-REFLECT:d18-B",
        "description": "Chose (\\(11\\), \\(3\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Swapped the two numbers and then added the \\(3\\) steps to the across number instead of the up number, sliding the dot to the right rather than upwards.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d18-D",
        "description": "Chose (\\(8\\), \\(3\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Swapped the two numbers correctly and then stopped, leaving out the slide of \\(3\\) steps up that follows the reflection.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "tier": "S",
    "question": "Dev marks three angles that meet at one place on a straight line in his notebook, and he makes the three angles equal. The three angles lie together on the line, so they add up to \\(180\\) degrees. How big is each angle?",
    "options": [
      {
        "text": "Each angle is \\(30\\) degrees, because \\(90\\) degrees shared into three equal angles gives \\(30\\) degrees.",
        "correct": false,
        "feedback": "Chose \\(30\\) degrees. Shared a right angle of \\(90\\) degrees into three instead of sharing the whole straight line. The line holds \\(180\\) degrees, which gives \\(60\\) degrees each.",
        "misconceptionId": "G4-ANGLELINE:d19-A"
      },
      {
        "text": "Each angle is \\(90\\) degrees, because a straight line is made of two right angles.",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Shared the straight line between two angles rather than the three Dev marked. Three equal shares of \\(180\\) degrees are \\(60\\) degrees each.",
        "misconceptionId": "G4-ANGLELINE:d19-B"
      },
      {
        "text": "Each angle is \\(120\\) degrees, because a full turn of \\(360\\) degrees shared into three gives \\(120\\) degrees.",
        "correct": false,
        "feedback": "Chose \\(120\\) degrees. Shared a full turn of \\(360\\) degrees instead of the \\(180\\) degrees of a straight line. A straight line is a half turn, so each of the three angles is \\(60\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d19-C"
      },
      {
        "text": "Each angle is \\(60\\) degrees, because \\(180\\) degrees shared into three equal angles gives \\(60\\) degrees.",
        "correct": true,
        "feedback": "Correct. \\(180\\) degrees shared into three equal angles gives \\(60\\) degrees each, and \\(60\\) and \\(60\\) and \\(60\\) make \\(180\\)."
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d19-A",
        "description": "Chose Each angle is \\(30\\) degrees, because \\(90\\) degrees shared into three equal angles gives \\(30\\) degrees.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared a right angle of \\(90\\) degrees into three instead of sharing the whole straight line.",
        "remediation": "The line holds \\(180\\) degrees, which gives \\(60\\) degrees each."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d19-B",
        "description": "Chose Each angle is \\(90\\) degrees, because a straight line is made of two right angles.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared the straight line between two angles rather than the three Dev marked.",
        "remediation": "Three equal shares of \\(180\\) degrees are \\(60\\) degrees each."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d19-C",
        "description": "Chose Each angle is \\(120\\) degrees, because a full turn of \\(360\\) degrees shared into three gives \\(120\\) degrees.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared a full turn of \\(360\\) degrees instead of the \\(180\\) degrees of a straight line.",
        "remediation": "A straight line is a half turn, so each of the three angles is \\(60\\) degrees."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "tier": "H",
    "question": "The picture shows a kolam dot grid, with the corner dot at the bottom left. Kabir slides his counter \\(3\\) steps across to the right and then \\(2\\) steps up, and it finishes at point F. The first number says how far across and the second how far up. Which pair gives the dot he started from?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 320\" width=\"447\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 9; point F is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 9; point F is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"382\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,286 379,281 379,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"296\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"29\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-F\" cx=\"258\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">F</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(11\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(11\\), \\(8\\)). Added the two slides on to the finishing dot, \\(8 + 3\\) and \\(6 + 2\\), instead of taking them off to work backwards.",
        "misconceptionId": "G4-REFLECT:d20-A"
      },
      {
        "text": "(\\(5\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. Working backwards from \\(8\\) across and \\(6\\) up, \\(8 − 3 = 5\\) across and \\(6 − 2 = 4\\) up, so he started at (\\(5\\), \\(4\\))."
      },
      {
        "text": "(\\(4\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(5\\)). Took both slides off correctly and then wrote the up number in the across place, turning the starting pair round.",
        "misconceptionId": "G4-REFLECT:d20-C"
      },
      {
        "text": "(\\(8\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(4\\)). Took the \\(2\\) steps up off the up number but left the across number at \\(8\\), so the slide to the right was never undone.",
        "misconceptionId": "G4-REFLECT:d20-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d20-A",
        "description": "Chose (\\(11\\), \\(8\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Added the two slides on to the finishing dot, \\(8 + 3\\) and \\(6 + 2\\), instead of taking them off to work backwards.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d20-C",
        "description": "Chose (\\(4\\), \\(5\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Took both slides off correctly and then wrote the up number in the across place, turning the starting pair round.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d20-D",
        "description": "Chose (\\(8\\), \\(4\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Took the \\(2\\) steps up off the up number but left the across number at \\(8\\), so the slide to the right was never undone.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Dev folds a rectangular sheet of paper in half once to make a Diwali decoration, so there are two layers. He cuts out four small shapes: three from the middle of the folded sheet, away from every fold, and one with a side of it along the folded edge. He opens the sheet flat. How many holes are in it?",
    "options": [
      {
        "text": "The sheet has \\(8\\) holes when opened.",
        "correct": false,
        "feedback": "Chose \\(8\\) holes. Gave every one of the four shapes a hole in both layers, including the shape on the folded edge, whose two halves meet up as one hole.",
        "misconceptionId": "G4-SYMLINE:r1-A"
      },
      {
        "text": "The sheet has \\(5\\) holes when opened.",
        "correct": false,
        "feedback": "Chose \\(5\\) holes. Doubled only the shape on the folded edge, giving it \\(2\\) holes, and allowed the other three shapes a single hole apiece.",
        "misconceptionId": "G4-SYMLINE:r1-B"
      },
      {
        "text": "The sheet has \\(7\\) holes when opened.",
        "correct": true,
        "feedback": "Correct. The three shapes away from the fold leave \\(2\\) holes each, which is \\(6\\), and the shape on the folded edge opens as \\(1\\) hole, so there are \\(7\\) holes in all."
      },
      {
        "text": "The sheet has \\(4\\) holes when opened.",
        "correct": false,
        "feedback": "Chose \\(4\\) holes. Counted the cut-out shapes rather than the holes they leave behind, so each shape stood for one hole however many layers it went through.",
        "misconceptionId": "G4-SYMLINE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the holes in an opened paper when one of the cuts lies along the folded edge.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:r1-A",
        "description": "Chose The sheet has \\(8\\) holes when opened.",
        "rootCause": "Lines of Symmetry Miscounted — Gave every one of the four shapes a hole in both layers, including the shape on the folded edge, whose two halves meet up as one hole.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r1-B",
        "description": "Chose The sheet has \\(5\\) holes when opened.",
        "rootCause": "Lines of Symmetry Miscounted — Doubled only the shape on the folded edge, giving it \\(2\\) holes, and allowed the other three shapes a single hole apiece.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r1-D",
        "description": "Chose The sheet has \\(4\\) holes when opened.",
        "rootCause": "Lines of Symmetry Miscounted — Counted the cut-out shapes rather than the holes they leave behind, so each shape stood for one hole however many layers it went through.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A village map grid runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(12\\) up. The straight canal shown in the picture is the mirror line through every point whose two numbers are the same, such as (\\(2\\), \\(2\\)) and (\\(7\\), \\(7\\)), and a reflection in it swaps a point's two numbers over. A hut stands at the point H. The first number says how far across and the second how far up. The hut's reflection in the canal is marked, and from that mark a path runs \\(2\\) steps to the left. What is the pair for the end of the path?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 404\" width=\"391\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 12; point H at (4, 10); a broken straight line labelled mirror line passes through (0, 0) and (10, 10).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 12; point H at (4, 10); a broken straight line labelled mirror line passes through (0, 0) and (10, 10).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"326\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,370 323,365 323,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"90\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"308\" y=\"84\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-H\" cx=\"146\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">H</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(2\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(10\\)). Walked the \\(2\\) steps to the left straight from the hut itself and never swapped its two numbers, so the crossing of the canal was left out of the journey.",
        "misconceptionId": "G4-INCOMPLETE:r2-A"
      },
      {
        "text": "(\\(10\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(10\\), \\(2\\)). Swapped the hut's numbers and then took the \\(2\\) steps off the up number instead of the across number, which walks the path down the map rather than across it.",
        "misconceptionId": "G4-COORD:r2-B"
      },
      {
        "text": "(\\(10\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(10\\), \\(4\\)). Swapped the two numbers to find the mark and then stopped there, leaving the \\(2\\) steps of the path untravelled.",
        "misconceptionId": "G4-STOPPED:r2-C"
      },
      {
        "text": "(\\(8\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. Reflecting H at (\\(4\\), \\(10\\)) swaps its numbers to give the mark at \\(10\\) across and \\(4\\) up; a path of \\(2\\) steps to the left gives \\(10 − 2 = 8\\) across, so it ends at (\\(8\\), \\(4\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflecting a point in the diagonal mirror line and then sliding the reflection.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r2-A",
        "description": "Chose (\\(2\\), \\(10\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Walked the \\(2\\) steps to the left straight from the hut itself and never swapped its two numbers, so the crossing of the canal was left out of the journey.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-COORD:r2-B",
        "description": "Chose (\\(10\\), \\(2\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Swapped the hut's numbers and then took the \\(2\\) steps off the up number instead of the across number, which walks the path down the map rather than across it.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-STOPPED:r2-C",
        "description": "Chose (\\(10\\), \\(4\\))",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Swapped the two numbers to find the mark and then stopped there, leaving the \\(2\\) steps of the path untravelled.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A main road runs straight. Three paths leave it at the same place on the same side, cutting that side of the road into four angles, and all four are equal. The four angles lie together on the road, so they add up to \\(180\\) degrees. How big is each angle?",
    "options": [
      {
        "text": "Each angle is \\(45\\) degrees, because \\(180\\) degrees shared into four equal angles gives \\(45\\) degrees.",
        "correct": true,
        "feedback": "Correct. The road's side is filled by four equal angles, and \\(180\\) degrees shared into four gives \\(45\\) degrees, since \\(45\\) and \\(45\\) and \\(45\\) and \\(45\\) make \\(180\\)."
      },
      {
        "text": "Each angle is \\(60\\) degrees, because the three paths share the \\(180\\) degrees between them.",
        "correct": false,
        "feedback": "Chose \\(60\\) degrees. Counted the three paths and shared the \\(180\\) degrees between three angles, but three paths cut that side of the road into four angles. Sharing \\(180\\) into four gives \\(45\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:r3-B"
      },
      {
        "text": "Each angle is \\(135\\) degrees, because \\(180\\) degrees take away one angle leaves \\(135\\) degrees.",
        "correct": false,
        "feedback": "Chose \\(135\\) degrees. Took one of the four angles off the \\(180\\) degrees and gave what the other three make together. A single angle is \\(45\\) degrees, and three of them make \\(135\\).",
        "misconceptionId": "G4-ANGLELINE:r3-C"
      },
      {
        "text": "Each angle is \\(90\\) degrees, because a straight line is a half turn cut into two equal parts.",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Halved the straight line as though only two angles met the road there. Four equal angles fill it, so each one is \\(45\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the size of each of several equal angles that fill one straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:r3-B",
        "description": "Chose Each angle is \\(60\\) degrees, because the three paths share the \\(180\\) degrees between them.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Counted the three paths and shared the \\(180\\) degrees between three angles, but three paths cut that side of the road into four angles.",
        "remediation": "Sharing \\(180\\) into four gives \\(45\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r3-C",
        "description": "Chose Each angle is \\(135\\) degrees, because \\(180\\) degrees take away one angle leaves \\(135\\) degrees.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took one of the four angles off the \\(180\\) degrees and gave what the other three make together.",
        "remediation": "A single angle is \\(45\\) degrees, and three of them make \\(135\\)."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r3-D",
        "description": "Chose Each angle is \\(90\\) degrees, because a straight line is a half turn cut into two equal parts.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Halved the straight line as though only two angles met the road there.",
        "remediation": "Four equal angles fill it, so each one is \\(45\\) degrees."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Zoya measures the angle between a ladder and the wall it leans on. Her protractor's outer scale runs \\(0\\) to \\(180\\) from the left and its inner scale runs \\(0\\) to \\(180\\) from the right. The wall's edge lies along the \\(0\\) mark of the inner scale. Where the ladder's edge crosses the scales, the inner scale shows \\(30\\) and the outer scale shows \\(150\\). How big is the angle?",
    "options": [
      {
        "text": "\\(150\\) degrees",
        "correct": false,
        "feedback": "Chose \\(150\\) degrees. Read the scale that does not carry the \\(0\\) mark the wall lies along, so the wrong row of numbers was used. The wall sits on the inner scale's zero, which makes the inner number the angle.",
        "misconceptionId": "G4-PROTRACTOR:r4-A"
      },
      {
        "text": "\\(30\\) degrees",
        "correct": true,
        "feedback": "Correct. The wall's edge lies on the inner scale's \\(0\\) mark, so the inner scale is the one to read, and the ladder's edge is at \\(30\\), giving \\(30\\) degrees."
      },
      {
        "text": "\\(60\\) degrees",
        "correct": false,
        "feedback": "Chose \\(60\\) degrees. Took the inner number away from \\(90\\) degrees, measuring out from a right angle instead of reading the scale with the zero on it. That scale gives \\(30\\) degrees straight off.",
        "misconceptionId": "G4-PROTRACTOR:r4-C"
      },
      {
        "text": "\\(35\\) degrees",
        "correct": false,
        "feedback": "Chose \\(35\\) degrees. Slid one mark too far along the inner scale, the marks there being \\(5\\) degrees apart. The ladder's edge crosses at the \\(30\\) mark itself.",
        "misconceptionId": "G4-PROTRACTOR:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing which of a protractor's two scales to read when both scales show a number at the same arm.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PROTRACTOR:r4-A",
        "description": "Chose \\(150\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Read the scale that does not carry the \\(0\\) mark the wall lies along, so the wrong row of numbers was used.",
        "remediation": "The wall sits on the inner scale's zero, which makes the inner number the angle."
      },
      {
        "misconceptionId": "G4-PROTRACTOR:r4-C",
        "description": "Chose \\(60\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Took the inner number away from \\(90\\) degrees, measuring out from a right angle instead of reading the scale with the zero on it.",
        "remediation": "That scale gives \\(30\\) degrees straight off."
      },
      {
        "misconceptionId": "G4-PROTRACTOR:r4-D",
        "description": "Chose \\(35\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Slid one mark too far along the inner scale, the marks there being \\(5\\) degrees apart.",
        "remediation": "The ladder's edge crosses at the \\(30\\) mark itself."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a park map on a grid, with the gate corner at the bottom left. Sneha's ball starts at point S. She rolls it \\(5\\) steps across to the right, in the same row, and then \\(2\\) steps up, in the same column. The first number says how far across and the second how far up. Which of these pairs is the place where the ball stops?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 320\" width=\"447\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 9; point S is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 9; point S is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"382\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,286 379,281 379,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"296\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"29\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"90\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(6\\)). Carried out the upward roll only and let the sideways roll go, so the across number never moved from where the ball began.",
        "misconceptionId": "G4-COORD:r5-A"
      },
      {
        "text": "(\\(9\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(4\\)). Treated the \\(2\\) steps up as \\(2\\) more steps to the right, \\(2 + 5 + 2 = 9\\) across, which leaves the up number unchanged.",
        "misconceptionId": "G4-COORD:r5-B"
      },
      {
        "text": "(\\(6\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(7\\)). Followed both rolls and then recorded the up number in front of the across number, so the finishing pair reads the wrong way round.",
        "misconceptionId": "G4-COORD:r5-C"
      },
      {
        "text": "(\\(7\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. The ball starts at \\(2\\) across and \\(4\\) up, \\(5\\) steps right gives \\(2 + 5 = 7\\) across, and \\(2\\) steps up gives \\(6\\), so it stops at (\\(7\\), \\(6\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the pair a point reaches after one move across and then one move up.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:r5-A",
        "description": "Chose (\\(2\\), \\(6\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Carried out the upward roll only and let the sideways roll go, so the across number never moved from where the ball began.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:r5-B",
        "description": "Chose (\\(9\\), \\(4\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Treated the \\(2\\) steps up as \\(2\\) more steps to the right, \\(2 + 5 + 2 = 9\\) across, which leaves the up number unchanged.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:r5-C",
        "description": "Chose (\\(6\\), \\(7\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Followed both rolls and then recorded the up number in front of the across number, so the finishing pair reads the wrong way round.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "Four pins A, B, C and D are shown in the picture on a notice board grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(8\\) up, together with the horizontal mirror line \\(3\\) steps up. The first number says how far across and the second how far up. When the pattern on the board is reflected in that mirror line, exactly one pin stays in the very same place. Which pair tells where that pin is?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 292\" width=\"447\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 8; point A at (9, 3); point B at (3, 8); point C at (4, 6); point D at (10, 0); a broken straight line labelled mirror line passes through (0, 3) and (12, 3).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 8; point A at (9, 3); point B at (3, 8); point C at (4, 6); point D at (10, 0); a broken straight line labelled mirror line passes through (0, 3) and (12, 3).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"364\" y=\"188\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"286\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"118\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"26\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"146\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"314\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(4\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(6\\)). Doubled the mirror line's number \\(3\\) to make \\(6\\) and hunted for that among the up numbers, instead of looking for the pins that sit on the line itself.",
        "misconceptionId": "G4-REFLECT:r6-A"
      },
      {
        "text": "(\\(9\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. A pin stays put only when it lies on the mirror line, and that line is made of the points whose up number is \\(3\\), so the pin at (\\(9\\), \\(3\\)) does not move."
      },
      {
        "text": "(\\(3\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(8\\)). Looked for the \\(3\\) of the mirror line among the across numbers, which would be right for an upright line, but this line is horizontal and the up number is the one that must be \\(3\\).",
        "misconceptionId": "G4-REFLECT:r6-C"
      },
      {
        "text": "(\\(10\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(10\\), \\(0\\)). Took the pin on the bottom edge of the board, as though a pin on an outside grid line could not be carried anywhere, yet reflecting it lifts it to \\(6\\) steps up.",
        "misconceptionId": "G4-GRIDCOUNT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking out the one point that does not move when a shape is reflected.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:r6-A",
        "description": "Chose (\\(4\\), \\(6\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Doubled the mirror line's number \\(3\\) to make \\(6\\) and hunted for that among the up numbers, instead of looking for the pins that sit on the line itself.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:r6-C",
        "description": "Chose (\\(3\\), \\(8\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Looked for the \\(3\\) of the mirror line among the across numbers, which would be right for an upright line, but this line is horizontal and the up number is the one that must be \\(3\\).",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:r6-D",
        "description": "Chose (\\(10\\), \\(0\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Took the pin on the bottom edge of the board, as though a pin on an outside grid line could not be carried anywhere, yet reflecting it lifts it to \\(6\\) steps up.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A folding chair's seat bar is straight, and the chair's back is fixed on the bar so that it makes an angle of \\(115\\) degrees with the bar on one side. Angles that lie together on a straight line add up to \\(180\\) degrees. Which angle exactly fills the rest of the bar beside those \\(115\\) degrees, and why?",
    "options": [
      {
        "text": "\\(65\\) degrees, because \\(115\\) degrees and \\(65\\) degrees make \\(180\\) degrees.",
        "correct": true,
        "feedback": "Correct. \\(180\\) take away \\(115\\) leaves \\(65\\), and \\(115\\) and \\(65\\) together make the straight bar of \\(180\\) degrees."
      },
      {
        "text": "\\(165\\) degrees, because \\(180\\) degrees take away \\(15\\) degrees leaves \\(165\\) degrees.",
        "correct": false,
        "feedback": "Chose \\(165\\) degrees. Dropped the hundred from the back's angle and took only \\(15\\) away from the \\(180\\) degrees. The back makes \\(115\\) degrees, which leaves \\(65\\) degrees of the bar.",
        "misconceptionId": "G4-ANGLELINE:r7-B"
      },
      {
        "text": "\\(25\\) degrees, because \\(115\\) degrees is \\(25\\) degrees more than a right angle.",
        "correct": false,
        "feedback": "Chose \\(25\\) degrees. Measured how far the chair's back passes a right angle, \\(115\\) take away \\(90\\), instead of filling the rest of the bar. The bar holds \\(180\\) degrees, so \\(65\\) degrees is left.",
        "misconceptionId": "G4-ANGLESIZE:r7-C"
      },
      {
        "text": "\\(60\\) degrees, because counting on from \\(115\\) degrees to \\(180\\) degrees in tens gives six tens.",
        "correct": false,
        "feedback": "Chose \\(60\\) degrees. Counted on from \\(115\\) in tens and stopped at \\(175\\), so six tens were counted when \\(65\\) degrees is needed. Counting on to \\(180\\) takes six tens and a five.",
        "misconceptionId": "G4-ANGLESIZE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the angle that exactly fills a straight line beside one given angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:r7-B",
        "description": "Chose \\(165\\) degrees, because \\(180\\) degrees take away \\(15\\) degrees leaves \\(165\\) degrees.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Dropped the hundred from the back's angle and took only \\(15\\) away from the \\(180\\) degrees.",
        "remediation": "The back makes \\(115\\) degrees, which leaves \\(65\\) degrees of the bar."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r7-C",
        "description": "Chose \\(25\\) degrees, because \\(115\\) degrees is \\(25\\) degrees more than a right angle.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Measured how far the chair's back passes a right angle, \\(115\\) take away \\(90\\), instead of filling the rest of the bar.",
        "remediation": "The bar holds \\(180\\) degrees, so \\(65\\) degrees is left."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r7-D",
        "description": "Chose \\(60\\) degrees, because counting on from \\(115\\) degrees to \\(180\\) degrees in tens gives six tens.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Counted on from \\(115\\) in tens and stopped at \\(175\\), so six tens were counted when \\(65\\) degrees is needed.",
        "remediation": "Counting on to \\(180\\) takes six tens and a five."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a classroom seating plan on a grid, with the door corner at the bottom left. The cupboard is at point C, which stands on the left-hand line of the grid. The first number says how far across and the second how far up. What is the pair for the cupboard?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 348\" width=\"335\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 10; point C is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 10; point C is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"270\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,314 267,309 267,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"34\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"41\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(7\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(0\\)). Set the up measurement down first, so the \\(7\\) steps up were written as \\(7\\) steps across and the \\(0\\) slid to the second place.",
        "misconceptionId": "G4-REFLECT:r8-A"
      },
      {
        "text": "(\\(0\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(8\\)). Counted the grid lines from the door corner up to the cupboard with the corner's own line counted in, which gives one more than the number of steps.",
        "misconceptionId": "G4-GRIDCOUNT:r8-B"
      },
      {
        "text": "(\\(0\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. The cupboard has gone no steps across from the door corner and \\(7\\) steps up, so the across number is \\(0\\) and the pair is (\\(0\\), \\(7\\))."
      },
      {
        "text": "(\\(7\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(7\\)). Wrote the \\(7\\) in both places of the pair, because only one count could be seen and the other was taken to be the same.",
        "misconceptionId": "G4-COORD:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for giving the pair of a point that stands on one of the grid's own starting lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:r8-A",
        "description": "Chose (\\(7\\), \\(0\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Set the up measurement down first, so the \\(7\\) steps up were written as \\(7\\) steps across and the \\(0\\) slid to the second place.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:r8-B",
        "description": "Chose (\\(0\\), \\(8\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines from the door corner up to the cupboard with the corner's own line counted in, which gives one more than the number of steps.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-COORD:r8-D",
        "description": "Chose (\\(7\\), \\(7\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Wrote the \\(7\\) in both places of the pair, because only one count could be seen and the other was taken to be the same.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "The angle between the park slide and the ground is \\(10\\) degrees smaller than half of a right angle, which is \\(45\\) degrees. The two arms of the signpost at the park gate make an angle \\(20\\) degrees bigger than a right angle of \\(90\\) degrees. Which of the two angles is bigger, and by how much?",
    "options": [
      {
        "text": "The signpost's angle is bigger, by \\(30\\) degrees",
        "correct": false,
        "feedback": "Chose the signpost by \\(30\\) degrees. Added the two amounts named in the question, \\(10\\) degrees and \\(20\\) degrees, instead of comparing the two angles those amounts lead to. The angles themselves are \\(35\\) degrees and \\(110\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:r9-A"
      },
      {
        "text": "The signpost's angle is bigger, by \\(75\\) degrees",
        "correct": true,
        "feedback": "Correct. The slide's angle is \\(45\\) degrees take away \\(10\\) degrees, so \\(35\\) degrees, and the signpost's is \\(90\\) degrees and \\(20\\) degrees, so \\(110\\) degrees; \\(110\\) degrees take away \\(35\\) degrees leaves \\(75\\) degrees."
      },
      {
        "text": "The slide's angle is bigger, by \\(75\\) degrees",
        "correct": false,
        "feedback": "Chose the slide by \\(75\\) degrees. Took the object named first in the question to be the one with the bigger angle, after a correct difference of \\(75\\) degrees. A slide at \\(35\\) degrees is far below the signpost's \\(110\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:r9-C"
      },
      {
        "text": "The signpost's angle is bigger, by \\(65\\) degrees",
        "correct": false,
        "feedback": "Chose the signpost by \\(65\\) degrees. Compared the signpost's \\(110\\) degrees with half of a right angle, \\(45\\) degrees, instead of with the slide's own angle of \\(35\\) degrees. The slide's angle is \\(10\\) degrees below that \\(45\\) degrees.",
        "misconceptionId": "G4-REFLECT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out two angles from comparisons with a right angle and then finding which is bigger and by how much.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:r9-A",
        "description": "Chose The signpost's angle is bigger, by \\(30\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Added the two amounts named in the question, \\(10\\) degrees and \\(20\\) degrees, instead of comparing the two angles those amounts lead to.",
        "remediation": "The angles themselves are \\(35\\) degrees and \\(110\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r9-C",
        "description": "Chose The slide's angle is bigger, by \\(75\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Took the object named first in the question to be the one with the bigger angle, after a correct difference of \\(75\\) degrees.",
        "remediation": "A slide at \\(35\\) degrees is far below the signpost's \\(110\\) degrees."
      },
      {
        "misconceptionId": "G4-REFLECT:r9-D",
        "description": "Chose The signpost's angle is bigger, by \\(65\\) degrees",
        "rootCause": "Reflection or Translation Moved Wrongly — Compared the signpost's \\(110\\) degrees with half of a right angle, \\(45\\) degrees, instead of with the slide's own angle of \\(35\\) degrees.",
        "remediation": "The slide's angle is \\(10\\) degrees below that \\(45\\) degrees."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "A regular rangoli tile with eight sides is turned a quarter turn at a time, starting from the position it is laid in. After how many quarter turns does the tile first fit exactly onto its own outline again?",
    "options": [
      {
        "text": "\\(2\\) quarter turns, because the tile matches again only once it has been turned upside down.",
        "correct": false,
        "feedback": "Chose \\(2\\) quarter turns. Gave the tile the half turn that a shape with two pairs of equal sides needs and never tested the quarter turn before it; one quarter turn already carries each corner of this tile two places round and the outline matches there.",
        "misconceptionId": "G4-ROTSYM:r10-A"
      },
      {
        "text": "\\(4\\) quarter turns, because the tile matches only when every corner is back in its own place.",
        "correct": false,
        "feedback": "Chose \\(4\\) quarter turns. Counted the four quarter turns of a whole turn and took the tile to match only at the end of them, as though equal sides made no difference to the turns along the way.",
        "misconceptionId": "G4-ROTSYM:r10-B"
      },
      {
        "text": "\\(1\\) quarter turn, because the tile's eight equal sides bring a side to the place of a side with every quarter turn.",
        "correct": true,
        "feedback": "Correct. All eight sides of the tile are the same length, so one quarter turn carries each corner two places round and lays every side where another side lay, and the outline matches at that first quarter turn."
      },
      {
        "text": "\\(8\\) quarter turns, because the tile has eight equal sides, so one quarter turn is needed for each of them.",
        "correct": false,
        "feedback": "Chose \\(8\\) quarter turns. Counted one quarter turn for each of the tile's eight sides, as though one side came round with each quarter turn; a quarter turn of this tile moves two sides on at once.",
        "misconceptionId": "G4-ROTSYM:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the quarter turns a shape needs before it first fits exactly onto its own outline again.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:r10-A",
        "description": "Chose \\(2\\) quarter turns, because the tile matches again only once it has been turned upside down.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Gave the tile the half turn that a shape with two pairs of equal sides needs and never tested the quarter turn before it; one quarter turn already carries each corner of this tile two places round and the outline matches there.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r10-B",
        "description": "Chose \\(4\\) quarter turns, because the tile matches only when every corner is back in its own place.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the four quarter turns of a whole turn and took the tile to match only at the end of them, as though equal sides made no difference to the turns along the way.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r10-D",
        "description": "Chose \\(8\\) quarter turns, because the tile has eight equal sides, so one quarter turn is needed for each of them.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted one quarter turn for each of the tile's eight sides, as though one side came round with each quarter turn; a quarter turn of this tile moves two sides on at once.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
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
  title: "Angles, Symmetry and Position — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every angles, symmetry and position cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
