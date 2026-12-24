// Angles, Symmetry and Position — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch10-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch10AnglesSymmetryPositionL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-10-angles-symmetry-position";
const CHAPTER_NAME = "Angles, Symmetry and Position";
const LEVEL = 1;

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
    "question": "Diya opens her pair of scissors a little, and the angle between the two blades is marked in the picture. An angle smaller than a right angle of \\(90\\) degrees is acute, and an angle bigger than \\(90\\) degrees but smaller than a straight line of \\(180\\) degrees is obtuse. What type of angle is marked in the picture, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200.6 160.3\" width=\"200.6\" height=\"160.3\" role=\"img\" aria-label=\"2 rays from one point, drawn in order round the point; marked: 30 between the first and second rays.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 rays from one point, drawn in order round the point; marked: 30 between the first and second rays.</title>\n<line class=\"ray\" x1=\"60\" y1=\"100.3\" x2=\"140.6\" y2=\"100.3\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"100.3\" x2=\"129.802\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 100.3 A 27.3 27.3 0 0 0 83.642 86.65\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"103.743\" y=\"88.579\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\">30</text>\n</svg></div>",
    "options": [
      {
        "text": "Obtuse, because the marked angle is bigger than a right angle of \\(90\\) degrees",
        "correct": false,
        "feedback": "Chose obtuse. Compared the marked \\(30\\) degrees with the right angle the wrong way round, treating the smaller opening as the bigger one. \\(30\\) degrees is under \\(90\\) degrees, so the angle is acute.",
        "misconceptionId": "G4-ANGLESIZE:w1-A"
      },
      {
        "text": "A right angle, because the two blades cross and make a corner where they are joined",
        "correct": false,
        "feedback": "Chose a right angle. Named the joint where the blades cross a right angle because two lines meet there, without using the \\(30\\) degrees marked. A right angle is a quarter turn of exactly \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:w1-B"
      },
      {
        "text": "Acute, because the marked angle of \\(30\\) degrees is smaller than a right angle of \\(90\\) degrees",
        "correct": true,
        "feedback": "Correct. The marked size is \\(30\\) degrees, and \\(30\\) degrees is less than the \\(90\\) degrees of a right angle, so the angle is acute."
      },
      {
        "text": "Obtuse, because the marked angle of \\(30\\) degrees is smaller than a straight line of \\(180\\) degrees",
        "correct": false,
        "feedback": "Chose obtuse. Used the top limit of \\(180\\) degrees on its own and called every angle under a straight line obtuse. An obtuse angle must also be more than \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:w1-D"
      }
    ],
    "retryHint": "Compare the size marked in the picture with \\(90\\) degrees, the size of a right angle, before naming the type.",
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:w1-A",
        "description": "Chose Obtuse, because the marked angle is bigger than a right angle of \\(90\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Compared the marked \\(30\\) degrees with the right angle the wrong way round, treating the smaller opening as the bigger one.",
        "remediation": "\\(30\\) degrees is under \\(90\\) degrees, so the angle is acute."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:w1-B",
        "description": "Chose A right angle, because the two blades cross and make a corner where they are joined",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Named the joint where the blades cross a right angle because two lines meet there, without using the \\(30\\) degrees marked.",
        "remediation": "A right angle is a quarter turn of exactly \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:w1-D",
        "description": "Chose Obtuse, because the marked angle of \\(30\\) degrees is smaller than a straight line of \\(180\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Used the top limit of \\(180\\) degrees on its own and called every angle under a straight line obtuse.",
        "remediation": "An obtuse angle must also be more than \\(90\\) degrees."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "A hexagonal nut has six equal sides. A regular shape has as many lines of symmetry as it has sides. How many lines of symmetry has the nut?",
    "options": [
      {
        "text": "A regular hexagon has \\(3\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(3\\) lines of symmetry. Counted only the three fold lines that join opposite corners of the nut and left out the three that join the middles of opposite sides. Six equal sides give six fold lines.",
        "misconceptionId": "G4-SYMLINE:w2-A"
      },
      {
        "text": "A regular hexagon has \\(6\\) lines of symmetry.",
        "correct": true,
        "feedback": "Correct. The nut has six equal sides, and a regular shape has one line of symmetry for each side, so it has \\(6\\) lines of symmetry."
      },
      {
        "text": "A regular hexagon has \\(12\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(12\\) lines of symmetry. Counted one fold line through every corner and a second through every side, which gives twice as many lines as the nut has sides. Each fold line of the nut passes through two corners or two sides at once, so six lines cover them all.",
        "misconceptionId": "G4-SYMLINE:w2-C"
      },
      {
        "text": "A regular hexagon has \\(2\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(2\\) lines of symmetry. Counted the one line across the nut and the one down it, as a rectangle has, because the nut also fits onto itself after a half turn. A rectangle has two pairs of equal sides, while the nut has six equal sides and so six fold lines.",
        "misconceptionId": "G4-ROTSYM:w2-D"
      }
    ],
    "retryHint": "Count the sides of the nut, then give the nut one fold line for each side.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:w2-A",
        "description": "Chose A regular hexagon has \\(3\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted only the three fold lines that join opposite corners of the nut and left out the three that join the middles of opposite sides.",
        "remediation": "Six equal sides give six fold lines."
      },
      {
        "misconceptionId": "G4-SYMLINE:w2-C",
        "description": "Chose A regular hexagon has \\(12\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted one fold line through every corner and a second through every side, which gives twice as many lines as the nut has sides.",
        "remediation": "Each fold line of the nut passes through two corners or two sides at once, so six lines cover them all."
      },
      {
        "misconceptionId": "G4-ROTSYM:w2-D",
        "description": "Chose A regular hexagon has \\(2\\) lines of symmetry.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the one line across the nut and the one down it, as a rectangle has, because the nut also fits onto itself after a half turn.",
        "remediation": "A rectangle has two pairs of equal sides, while the nut has six equal sides and so six fold lines."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Aarav leaves the protractor in his geometry box and judges the angle shown in the picture by eye. A right angle is \\(90\\) degrees, the size of the square corner of his set square, and the angle shown is smaller than a right angle. Which of these is the best estimate of the angle shown?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200.6 199.376\" width=\"200.6\" height=\"199.376\" role=\"img\" aria-label=\"2 rays from one point, drawn in order round the point; no angle is marked.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 rays from one point, drawn in order round the point; no angle is marked.</title>\n<line class=\"ray\" x1=\"60\" y1=\"139.376\" x2=\"140.6\" y2=\"139.376\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"139.376\" x2=\"73.996\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(80\\) degrees",
        "correct": true,
        "feedback": "Correct. The angle shown opens to a little less than the square corner of a right angle, and of these four sizes \\(80\\) degrees is the one just under \\(90\\) degrees."
      },
      {
        "text": "\\(45\\) degrees",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Judged the angle to be about half a square corner, so the \\(90\\) degrees of a right angle was cut into two. The angle shown opens almost as wide as the square corner, so \\(80\\) degrees is the best of these estimates.",
        "misconceptionId": "G4-SYMLINE:w3-B"
      },
      {
        "text": "\\(10\\) degrees",
        "correct": false,
        "feedback": "Chose \\(10\\) degrees. Gave the narrow gap left between the angle shown and the square corner, \\(90\\) take away \\(80\\), rather than the angle itself. The angle is what the question asks for, and that is \\(80\\) degrees.",
        "misconceptionId": "G4-WRONGQ:w3-C"
      },
      {
        "text": "\\(100\\) degrees",
        "correct": false,
        "feedback": "Chose \\(100\\) degrees. Put the angle on the far side of the square corner and so added \\(10\\) degrees to the \\(90\\), although the angle shown is the smaller of the two. An estimate under \\(90\\) degrees is wanted here, and \\(80\\) degrees is the nearest one offered.",
        "misconceptionId": "G4-ANGLESIZE:w3-D"
      }
    ],
    "retryHint": "Hold the square corner of your set square against the angle shown and see how much of that corner the angle fills, then choose the size closest to what you see.",
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:w3-B",
        "description": "Chose \\(45\\) degrees",
        "rootCause": "Lines of Symmetry Miscounted — Judged the angle to be about half a square corner, so the \\(90\\) degrees of a right angle was cut into two.",
        "remediation": "The angle shown opens almost as wide as the square corner, so \\(80\\) degrees is the best of these estimates."
      },
      {
        "misconceptionId": "G4-WRONGQ:w3-C",
        "description": "Chose \\(10\\) degrees",
        "rootCause": "Wrong Value Reported — Gave the narrow gap left between the angle shown and the square corner, \\(90\\) take away \\(80\\), rather than the angle itself.",
        "remediation": "The angle is what the question asks for, and that is \\(80\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:w3-D",
        "description": "Chose \\(100\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Put the angle on the far side of the square corner and so added \\(10\\) degrees to the \\(90\\), although the angle shown is the smaller of the two.",
        "remediation": "An estimate under \\(90\\) degrees is wanted here, and \\(80\\) degrees is the nearest one offered."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a park map on a grid, with the gate corner at the bottom left. The swing is at point P. The first number says how far across and the second how far up. Which pair gives the swing?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 348\" width=\"391\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 10; point P is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 10; point P is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"326\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,314 323,309 323,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"118\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"194\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(3\\)). Read the up number first and the across number second, giving the two numbers of the swing the other way round. The across count comes first, so the pair is (\\(3\\), \\(4\\)).",
        "misconceptionId": "G4-COORD:w4-A"
      },
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(6\\)). Counted the grid lines downwards from the top line of the grid instead of upwards from the bottom line, which turned \\(4\\) up into \\(6\\). Counting up from the bottom line gives \\(4\\).",
        "misconceptionId": "G4-GRIDCOUNT:w4-B"
      },
      {
        "text": "(\\(4\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(5\\)). Counted the grid line at the gate corner itself as the first step in each direction, so both numbers came out one too big. The corner is \\(0\\), and the first step past it is \\(1\\).",
        "misconceptionId": "G4-GRIDCOUNT:w4-C"
      },
      {
        "text": "(\\(3\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. The swing stands \\(3\\) grid lines across from the gate corner and \\(4\\) grid lines up, so the pair is (\\(3\\), \\(4\\))."
      }
    ],
    "retryHint": "Put your finger on the gate corner, slide it along the bottom line to the swing's line and count the steps, then slide it up and count again.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:w4-A",
        "description": "Chose (\\(4\\), \\(3\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Read the up number first and the across number second, giving the two numbers of the swing the other way round.",
        "remediation": "The across count comes first, so the pair is (\\(3\\), \\(4\\))."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:w4-B",
        "description": "Chose (\\(3\\), \\(6\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines downwards from the top line of the grid instead of upwards from the bottom line, which turned \\(4\\) up into \\(6\\).",
        "remediation": "Counting up from the bottom line gives \\(4\\)."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:w4-C",
        "description": "Chose (\\(4\\), \\(5\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid line at the gate corner itself as the first step in each direction, so both numbers came out one too big.",
        "remediation": "The corner is \\(0\\), and the first step past it is \\(1\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Sneha writes the block capital letters S, N, Z and H on the school board in a plain font. A line of symmetry is a line along which a shape folds with its two halves landing exactly on each other. Which one of these four letters has a line of symmetry?",
    "options": [
      {
        "text": "The letter S has a line of symmetry.",
        "correct": false,
        "feedback": "Chose the letter S. Turned the letter upside down, found it looked the same that way, and took that for symmetry, but turning is not folding and no fold makes the two curves of S fit.",
        "misconceptionId": "G4-SYMLINE:w5-A"
      },
      {
        "text": "The letter H has a line of symmetry.",
        "correct": true,
        "feedback": "Correct. A fold down the middle of H lays its left upright exactly on its right upright, with the crossbar folding onto itself."
      },
      {
        "text": "The letter Z has a line of symmetry.",
        "correct": false,
        "feedback": "Chose the letter Z. Matched the top bar of Z to the bottom bar, but the two bars point opposite ways, so a fold across the middle lays each bar outside the other.",
        "misconceptionId": "G4-SYMLINE:w5-C"
      },
      {
        "text": "The letter N has a line of symmetry.",
        "correct": false,
        "feedback": "Chose the letter N. Took the slanting stroke of N for a fold line, but a fold along it carries the two upright strokes off the letter instead of onto each other.",
        "misconceptionId": "G4-SYMLINE:w5-D"
      }
    ],
    "retryHint": "Take each letter in turn and ask whether some straight line folds it into two halves that fit exactly on top of each other.",
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:w5-A",
        "description": "Chose The letter S has a line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Turned the letter upside down, found it looked the same that way, and took that for symmetry, but turning is not folding and no fold makes the two curves of S fit.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:w5-C",
        "description": "Chose The letter Z has a line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Matched the top bar of Z to the bottom bar, but the two bars point opposite ways, so a fold across the middle lays each bar outside the other.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:w5-D",
        "description": "Chose The letter N has a line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Took the slanting stroke of N for a fold line, but a fold along it carries the two upright strokes off the letter instead of onto each other.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "Zoya's robot toy stands at the point R, shown in the picture on a floor grid that runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(8\\) up. The first number says how far across and the second how far up. The robot slides \\(4\\) steps to the right along the row it is standing on. Which pair gives the robot's new place?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 292\" width=\"391\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 8; point R at (2, 4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 8; point R at (2, 4).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"326\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,258 323,253 323,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(5\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(4\\)). Counted the grid line the robot is already standing on as the first of the \\(4\\) steps, so only \\(3\\) steps were taken and the robot stops one grid line too soon.",
        "misconceptionId": "G4-GRIDCOUNT:w6-A"
      },
      {
        "text": "(\\(2\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(8\\)). Added the \\(4\\) steps to the up number and left the across number alone, which carries the robot up its column instead of along its row; a slide to the right changes only the first number.",
        "misconceptionId": "G4-REFLECT:w6-B"
      },
      {
        "text": "(\\(6\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. R stands at (\\(2\\), \\(4\\)), and \\(4\\) steps to the right make the across number \\(2 + 4 = 6\\) while the up number stays at \\(4\\), so the robot stops at (\\(6\\), \\(4\\))."
      },
      {
        "text": "(\\(6\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(8\\)). Added \\(4\\) to both numbers at once, moving the robot right and up together, but one slide travels in one direction only.",
        "misconceptionId": "G4-REFLECT:w6-D"
      }
    ],
    "retryHint": "Put your finger on R, count the grid lines to the right one at a time, and keep the up number exactly as it is.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:w6-A",
        "description": "Chose (\\(5\\), \\(4\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid line the robot is already standing on as the first of the \\(4\\) steps, so only \\(3\\) steps were taken and the robot stops one grid line too soon.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-REFLECT:w6-B",
        "description": "Chose (\\(2\\), \\(8\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Added the \\(4\\) steps to the up number and left the across number alone, which carries the robot up its column instead of along its row; a slide to the right changes only the first number.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:w6-D",
        "description": "Chose (\\(6\\), \\(8\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Added \\(4\\) to both numbers at once, moving the robot right and up together, but one slide travels in one direction only.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "A quarter turn is a right angle of \\(90\\) degrees. At the crossroads the arrow on the signpost is turned from pointing east round to pointing west, and that is a half turn. How many right angles are there in a half turn?",
    "options": [
      {
        "text": "\\(1\\) right angle",
        "correct": false,
        "feedback": "Chose \\(1\\) right angle. Gave the one right angle of a quarter turn instead of counting the quarter turns inside a half turn. A half turn is made of two quarter turns.",
        "misconceptionId": "G4-ROTSYM:w7-A"
      },
      {
        "text": "\\(4\\) right angles",
        "correct": false,
        "feedback": "Chose \\(4\\) right angles. Counted the right angles in a full turn of \\(360\\) degrees instead of the ones in a half turn. A full turn is twice as much turning as a half turn.",
        "misconceptionId": "G4-ROTSYM:w7-B"
      },
      {
        "text": "\\(3\\) right angles",
        "correct": false,
        "feedback": "Chose \\(3\\) right angles. Counted the starting direction as one right angle and then added the two quarter turns of the half turn. Only the turns are counted, and there are two of them.",
        "misconceptionId": "G4-ROTSYM:w7-C"
      },
      {
        "text": "\\(2\\) right angles",
        "correct": true,
        "feedback": "Correct. A half turn is \\(180\\) degrees, a right angle is \\(90\\) degrees, and \\(90\\) degrees and \\(90\\) degrees make \\(180\\) degrees, so a half turn is \\(2\\) right angles."
      }
    ],
    "retryHint": "Work out how many quarter turns the arrow makes before it points the opposite way.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:w7-A",
        "description": "Chose \\(1\\) right angle",
        "rootCause": "Order of Rotational Symmetry Miscounted — Gave the one right angle of a quarter turn instead of counting the quarter turns inside a half turn.",
        "remediation": "A half turn is made of two quarter turns."
      },
      {
        "misconceptionId": "G4-ROTSYM:w7-B",
        "description": "Chose \\(4\\) right angles",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the right angles in a full turn of \\(360\\) degrees instead of the ones in a half turn.",
        "remediation": "A full turn is twice as much turning as a half turn."
      },
      {
        "misconceptionId": "G4-ROTSYM:w7-C",
        "description": "Chose \\(3\\) right angles",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the starting direction as one right angle and then added the two quarter turns of the half turn.",
        "remediation": "Only the turns are counted, and there are two of them."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Zoya turns a square floor tile a quarter turn at a time through one full turn. Counting the position it starts in, in how many positions does the tile fit exactly onto its own outline?",
    "options": [
      {
        "text": "A square fits onto itself in \\(4\\) positions.",
        "correct": true,
        "feedback": "Correct. The quarter turn, the half turn and the three-quarter turn each fit the tile onto its outline, and with the starting position that makes \\(4\\) positions."
      },
      {
        "text": "A square fits onto itself in \\(3\\) positions.",
        "correct": false,
        "feedback": "Chose \\(3\\) positions. Counted the quarter turn, the half turn and the three-quarter turn but left the position the tile starts in out of the count, and that position is counted as well.",
        "misconceptionId": "G4-ROTSYM:w8-B"
      },
      {
        "text": "A square fits onto itself in \\(2\\) positions.",
        "correct": false,
        "feedback": "Chose \\(2\\) positions. Counted the starting position and the half turn only, as a rectangle that is not a square does, and left out the two quarter turns. A square has four equal sides, so a quarter turn already lays each side where the side before it was.",
        "misconceptionId": "G4-ROTSYM:w8-C"
      },
      {
        "text": "A square fits onto itself in \\(8\\) positions.",
        "correct": false,
        "feedback": "Chose \\(8\\) positions. Ticked the tile once each time a corner reached the top and once more each time a side lay along the top, so every position went into the count twice over.",
        "misconceptionId": "G4-ROTSYM:w8-D"
      }
    ],
    "retryHint": "Turn the tile one quarter at a time and tick each position where the outline matches, beginning with the position the tile starts in.",
    "backward": "Left and right turns, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:w8-B",
        "description": "Chose A square fits onto itself in \\(3\\) positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the quarter turn, the half turn and the three-quarter turn but left the position the tile starts in out of the count, and that position is counted as well.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:w8-C",
        "description": "Chose A square fits onto itself in \\(2\\) positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the starting position and the half turn only, as a rectangle that is not a square does, and left out the two quarter turns.",
        "remediation": "A square has four equal sides, so a quarter turn already lays each side where the side before it was."
      },
      {
        "misconceptionId": "G4-ROTSYM:w8-D",
        "description": "Chose A square fits onto itself in \\(8\\) positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Ticked the tile once each time a corner reached the top and once more each time a side lay along the top, so every position went into the count twice over.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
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
    "question": "Ishaan opens his story book on the desk until it lies almost flat, and the angle at its spine is marked in the picture. A right angle is \\(90\\) degrees, a straight line is \\(180\\) degrees, and an obtuse angle is bigger than a right angle and smaller than a straight line. What type of angle does the picture show, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 278.454 166.744\" width=\"278.454\" height=\"166.744\" role=\"img\" aria-label=\"2 rays from one point, drawn in order round the point; marked: 165 between the first and second rays.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 rays from one point, drawn in order round the point; marked: 165 between the first and second rays.</title>\n<line class=\"ray\" x1=\"137.854\" y1=\"106.744\" x2=\"218.454\" y2=\"106.744\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.854\" y1=\"106.744\" x2=\"60\" y2=\"85.883\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 165.154 106.744 A 27.3 27.3 0 0 0 111.484 99.678\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"143.284\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\">165</text>\n</svg></div>",
    "options": [
      {
        "text": "A straight line, because the two pages are so nearly flat that they lie along one line",
        "correct": false,
        "feedback": "Chose a straight line. Read the two pages as one flat line and set aside the \\(165\\) degrees marked at the spine. A straight line is exactly \\(180\\) degrees, and \\(165\\) degrees is \\(15\\) degrees short of that.",
        "misconceptionId": "G4-ANGLESIZE:d1-A"
      },
      {
        "text": "Obtuse, because the marked angle of \\(165\\) degrees is bigger than \\(90\\) degrees and smaller than \\(180\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(165\\) degrees is more than the \\(90\\) degrees of a right angle and less than the \\(180\\) degrees of a straight line, so the angle is obtuse."
      },
      {
        "text": "Acute, because the marked angle of \\(165\\) degrees is smaller than the \\(180\\) degrees of a straight line",
        "correct": false,
        "feedback": "Chose acute. Checked only that \\(165\\) degrees is under \\(180\\) degrees and called everything under a straight line acute. An acute angle has to be under \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d1-C"
      },
      {
        "text": "A right angle, because the pages turn about the spine in the way a door turns about its hinge",
        "correct": false,
        "feedback": "Chose a right angle. Matched the spine to a door hinge and named the angle from the way it opens rather than from the \\(165\\) degrees marked. A right angle is a quarter turn of \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d1-D"
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d1-A",
        "description": "Chose A straight line, because the two pages are so nearly flat that they lie along one line",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Read the two pages as one flat line and set aside the \\(165\\) degrees marked at the spine.",
        "remediation": "A straight line is exactly \\(180\\) degrees, and \\(165\\) degrees is \\(15\\) degrees short of that."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d1-C",
        "description": "Chose Acute, because the marked angle of \\(165\\) degrees is smaller than the \\(180\\) degrees of a straight line",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Checked only that \\(165\\) degrees is under \\(180\\) degrees and called everything under a straight line acute.",
        "remediation": "An acute angle has to be under \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d1-D",
        "description": "Chose A right angle, because the pages turn about the spine in the way a door turns about its hinge",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Matched the spine to a door hinge and named the angle from the way it opens rather than from the \\(165\\) degrees marked.",
        "remediation": "A right angle is a quarter turn of \\(90\\) degrees."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Kabir sticks a rectangular sticker that is not a square on his notebook and turns it. Which statement about the sticker is true?",
    "options": [
      {
        "text": "The rectangle fits onto itself after neither a quarter turn nor a half turn.",
        "correct": false,
        "feedback": "Chose neither turn. Ruled out every turn smaller than a full turn because the sticker's sides are not all the same length, but a half turn still lays each side on a side of the same length.",
        "misconceptionId": "G4-ROTSYM:d2-A"
      },
      {
        "text": "The rectangle fits onto itself after a quarter turn but not after a half turn.",
        "correct": false,
        "feedback": "Chose the quarter turn only. Allowed the quarter turn because the sticker has four corners, and ruled out the half turn because it brings the sticker upside down; upside down, the long sides still lie along the long sides.",
        "misconceptionId": "G4-ROTSYM:d2-B"
      },
      {
        "text": "The rectangle fits onto itself after both a quarter turn and a half turn.",
        "correct": false,
        "feedback": "Chose both turns. Counted every turn that carries a corner to another corner as a fit, so the quarter turn was allowed as well; after a quarter turn the long side stands where the short side was and the outline does not match.",
        "misconceptionId": "G4-ROTSYM:d2-C"
      },
      {
        "text": "The rectangle fits onto itself after a half turn but not after a quarter turn.",
        "correct": true,
        "feedback": "Correct. A half turn lays each long side back along a long side and each short side back along a short side, while a quarter turn stands a long side where a short side was."
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d2-A",
        "description": "Chose The rectangle fits onto itself after neither a quarter turn nor a half turn.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Ruled out every turn smaller than a full turn because the sticker's sides are not all the same length, but a half turn still lays each side on a side of the same length.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d2-B",
        "description": "Chose The rectangle fits onto itself after a quarter turn but not after a half turn.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Allowed the quarter turn because the sticker has four corners, and ruled out the half turn because it brings the sticker upside down; upside down, the long sides still lie along the long sides.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d2-C",
        "description": "Chose The rectangle fits onto itself after both a quarter turn and a half turn.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted every turn that carries a corner to another corner as a fit, so the quarter turn was allowed as well; after a quarter turn the long side stands where the short side was and the outline does not match.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Diya measures the angle between a laptop screen and its keyboard. On her protractor the outer scale counts from \\(0\\) to \\(180\\) starting at the left end, and the inner scale counts from \\(0\\) to \\(180\\) starting at the right end. The keyboard's edge lies along the \\(0\\) mark of the inner scale. The screen's edge passes the \\(125\\) mark on the inner scale. How big is the angle?",
    "options": [
      {
        "text": "\\(55\\) degrees",
        "correct": false,
        "feedback": "Chose \\(55\\) degrees. Read the outer scale at the screen's edge, where the numbers run the opposite way, giving \\(180\\) take away \\(125\\). The keyboard sits on the inner scale's zero, so the inner number is the one that counts.",
        "misconceptionId": "G4-ANGLELINE:d3-A"
      },
      {
        "text": "\\(120\\) degrees",
        "correct": false,
        "feedback": "Chose \\(120\\) degrees. Slipped back to the mark before the one named, the marks being \\(5\\) degrees apart. The screen's edge passes the \\(125\\) mark, so the reading is \\(125\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d3-B"
      },
      {
        "text": "\\(125\\) degrees",
        "correct": true,
        "feedback": "Correct. The keyboard's edge is on the inner scale's \\(0\\) mark, so the inner scale is read, and the screen's edge is at \\(125\\), giving \\(125\\) degrees."
      },
      {
        "text": "\\(35\\) degrees",
        "correct": false,
        "feedback": "Chose \\(35\\) degrees. Worked out how far past a right angle the angle reaches, \\(125\\) take away \\(90\\), which answers a different question. The reading itself was what the question asked for.",
        "misconceptionId": "G4-ANGLESIZE:d3-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d3-A",
        "description": "Chose \\(55\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Read the outer scale at the screen's edge, where the numbers run the opposite way, giving \\(180\\) take away \\(125\\).",
        "remediation": "The keyboard sits on the inner scale's zero, so the inner number is the one that counts."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d3-B",
        "description": "Chose \\(120\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Slipped back to the mark before the one named, the marks being \\(5\\) degrees apart.",
        "remediation": "The screen's edge passes the \\(125\\) mark, so the reading is \\(125\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d3-D",
        "description": "Chose \\(35\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Worked out how far past a right angle the angle reaches, \\(125\\) take away \\(90\\), which answers a different question.",
        "remediation": "The reading itself was what the question asked for."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "Sneha starts at the corner dot of a kolam dot grid, which is \\(0\\) steps across and \\(0\\) steps up. She counts \\(7\\) dots across along the bottom line, then counts \\(2\\) dots up from there. The first number says how far across and the second how far up. What is the pair for Sneha's dot?",
    "options": [
      {
        "text": "(\\(7\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. Sneha is \\(7\\) dots across and then \\(2\\) dots up from the corner, so her dot is (\\(7\\), \\(2\\))."
      },
      {
        "text": "(\\(8\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(3\\)). Counted the corner dot itself as the first dot in each direction, which adds one to each count. The corner dot is \\(0\\), so \\(7\\) across and \\(2\\) up stay \\(7\\) and \\(2\\).",
        "misconceptionId": "G4-WRONGOP:d4-B"
      },
      {
        "text": "(\\(2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(7\\)). Put the up count in front of the across count, so the two numbers of the dot sit the wrong way round. Sneha went \\(7\\) across first, so \\(7\\) is the first number.",
        "misconceptionId": "G4-COORD:d4-C"
      },
      {
        "text": "(\\(7\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(9\\)). Carried on counting from \\(7\\) while going up, so the up count finished at \\(7 + 2 = 9\\) instead of starting again at the dot she had reached. The up count starts from that dot, giving \\(2\\).",
        "misconceptionId": "G4-WRONGOP:d4-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d4-B",
        "description": "Chose (\\(8\\), \\(3\\))",
        "rootCause": "Wrong Operation Substituted — Counted the corner dot itself as the first dot in each direction, which adds one to each count.",
        "remediation": "The corner dot is \\(0\\), so \\(7\\) across and \\(2\\) up stay \\(7\\) and \\(2\\)."
      },
      {
        "misconceptionId": "G4-COORD:d4-C",
        "description": "Chose (\\(2\\), \\(7\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Put the up count in front of the across count, so the two numbers of the dot sit the wrong way round.",
        "remediation": "Sneha went \\(7\\) across first, so \\(7\\) is the first number."
      },
      {
        "misconceptionId": "G4-WRONGOP:d4-D",
        "description": "Chose (\\(7\\), \\(9\\))",
        "rootCause": "Wrong Operation Substituted — Carried on counting from \\(7\\) while going up, so the up count finished at \\(7 + 2 = 9\\) instead of starting again at the dot she had reached.",
        "remediation": "The up count starts from that dot, giving \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A window grille is made in the shape of the rectangle ABCD, which is not a square. Its corners are named in order round the edge. The picture shows two dashed lines on the grille. Along which dashed line does the grille fold into two halves which fit exactly?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 315.686 264.3\" width=\"315.686\" height=\"264.3\" role=\"img\" aria-label=\"A rectangle ABCD with four sides; a dashed line through the midpoint of AB and the midpoint of CD; a second dashed line through A and C.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangle ABCD with four sides; a dashed line through the midpoint of AB and the midpoint of CD; a second dashed line through A and C.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"79.843,180.9 235.843,180.9 235.843,83.4 79.843,83.4\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"157.843\" y1=\"204.3\" x2=\"157.843\" y2=\"60\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mirror\" x1=\"60\" y1=\"193.302\" x2=\"255.686\" y2=\"70.998\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"70.651\" y=\"190.092\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"245.036\" y=\"190.092\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"245.036\" y=\"74.208\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"70.651\" y=\"74.208\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "The grille folds along the dashed line through A and C.",
        "correct": false,
        "feedback": "Chose the dashed line through A and C. Took the line joining two opposite corners for a fold line, but that fold lays a long side of the rectangle onto a short side, so the two halves do not fit.",
        "misconceptionId": "G4-SYMLINE:d5-A"
      },
      {
        "text": "The grille folds along neither of the dashed lines.",
        "correct": false,
        "feedback": "Chose neither of the dashed lines. Looked only for a fold running corner to corner, rejected that one, and never tested the line joining the two midpoints.",
        "misconceptionId": "G4-SYMLINE:d5-B"
      },
      {
        "text": "The grille folds along both of the dashed lines.",
        "correct": false,
        "feedback": "Chose both of the dashed lines. Accepted every line that cuts the rectangle into two parts of equal size, but equal size is not enough, since the two parts must also fit when folded.",
        "misconceptionId": "G4-SYMLINE:d5-C"
      },
      {
        "text": "The grille folds along the dashed line through the midpoint of AB and the midpoint of CD.",
        "correct": true,
        "feedback": "Correct. A fold along the line joining the middle of AB to the middle of CD lays one half of the rectangle exactly on the other half."
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d5-A",
        "description": "Chose The grille folds along the dashed line through A and C.",
        "rootCause": "Lines of Symmetry Miscounted — Took the line joining two opposite corners for a fold line, but that fold lays a long side of the rectangle onto a short side, so the two halves do not fit.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d5-B",
        "description": "Chose The grille folds along neither of the dashed lines.",
        "rootCause": "Lines of Symmetry Miscounted — Looked only for a fold running corner to corner, rejected that one, and never tested the line joining the two midpoints.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d5-C",
        "description": "Chose The grille folds along both of the dashed lines.",
        "rootCause": "Lines of Symmetry Miscounted — Accepted every line that cuts the rectangle into two parts of equal size, but equal size is not enough, since the two parts must also fit when folded.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A paper star is pinned at the point S on the notice board grid shown in the picture, which runs from \\(0\\) to \\(8\\) across and \\(0\\) to \\(10\\) up. The first number says how far across and the second how far up. Ananya moves the star \\(5\\) steps up, keeping it in the same column. What is the pair for the star's new place?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 348\" width=\"335\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 10; point S at (3, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 10; point S at (3, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"270\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,314 267,309 267,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"118\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"250\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(8\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(2\\)). Moved the star \\(5\\) steps to the right instead of \\(5\\) steps up, changing the across number when a slide up changes the up number and leaves the across number at \\(3\\).",
        "misconceptionId": "G4-REFLECT:d6-A"
      },
      {
        "text": "(\\(3\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. S is pinned at (\\(3\\), \\(2\\)), and \\(5\\) steps up make the up number \\(2 + 5 = 7\\) with the across number still \\(3\\), so the star reaches (\\(3\\), \\(7\\))."
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(5\\)). Counted the \\(5\\) steps up from the bottom line of the board instead of from the star itself, which lands on the grid line numbered \\(5\\) rather than \\(5\\) steps above the star.",
        "misconceptionId": "G4-GRIDCOUNT:d6-C"
      },
      {
        "text": "(\\(7\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(3\\)). Wrote the two numbers the other way round after the move, putting the across number second, but the pair always names how far across first.",
        "misconceptionId": "G4-COORD:d6-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d6-A",
        "description": "Chose (\\(8\\), \\(2\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Moved the star \\(5\\) steps to the right instead of \\(5\\) steps up, changing the across number when a slide up changes the up number and leaves the across number at \\(3\\).",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d6-C",
        "description": "Chose (\\(3\\), \\(5\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the \\(5\\) steps up from the bottom line of the board instead of from the star itself, which lands on the grid line numbered \\(5\\) rather than \\(5\\) steps above the star.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-COORD:d6-D",
        "description": "Chose (\\(7\\), \\(3\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Wrote the two numbers the other way round after the move, putting the across number second, but the pair always names how far across first.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Kavya holds the square corner of her set-square against one corner of the classroom window frame, and the two edges of the frame fit the set-square corner exactly, with no gap and no overlap. What type of angle is that corner of the window frame?",
    "options": [
      {
        "text": "The corner of the window frame is a right angle",
        "correct": true,
        "feedback": "Correct. The square corner of a set-square is a quarter turn of \\(90\\) degrees, and the frame corner fits it exactly, so the frame corner is a right angle too."
      },
      {
        "text": "The corner of the window frame is an acute angle",
        "correct": false,
        "feedback": "Chose an acute angle. Called the corner acute because two edges meeting at a corner look sharp, instead of using the exact fit with the set-square. An acute angle is under \\(90\\) degrees and would leave a gap at the set-square corner.",
        "misconceptionId": "G4-ANGLESIZE:d7-B"
      },
      {
        "text": "The corner of the window frame is an obtuse angle",
        "correct": false,
        "feedback": "Chose an obtuse angle. Judged the corner to be wider than the set-square corner by eye, although the question says the two fit each other exactly. An obtuse angle would let the set-square corner sit inside it.",
        "misconceptionId": "G4-ANGLESIZE:d7-C"
      },
      {
        "text": "The corner of the window frame is a straight line",
        "correct": false,
        "feedback": "Chose a straight line. Followed one long edge of the frame straight past the corner and read the two edges as making \\(180\\) degrees. The edges change direction at the corner, so they are not along one line.",
        "misconceptionId": "G4-ANGLELINE:d7-D"
      }
    ],
    "backward": "Perpendicular and parallel lines, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d7-B",
        "description": "Chose The corner of the window frame is an acute angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Called the corner acute because two edges meeting at a corner look sharp, instead of using the exact fit with the set-square.",
        "remediation": "An acute angle is under \\(90\\) degrees and would leave a gap at the set-square corner."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d7-C",
        "description": "Chose The corner of the window frame is an obtuse angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Judged the corner to be wider than the set-square corner by eye, although the question says the two fit each other exactly.",
        "remediation": "An obtuse angle would let the set-square corner sit inside it."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d7-D",
        "description": "Chose The corner of the window frame is a straight line",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Followed one long edge of the frame straight past the corner and read the two edges as making \\(180\\) degrees.",
        "remediation": "The edges change direction at the corner, so they are not along one line."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "The picture shows a table mat with every side the same length. A dot marks the centre of the mat, and the dashed lines go from the dot to one corner and to the next corner round. A regular shape has as many lines of symmetry as it has sides. How many lines of symmetry has the shape shown?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 285.134 284.734\" width=\"285.134\" height=\"284.734\" role=\"img\" aria-label=\"A polygon ABCDEFGH with eight sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked 45.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCDEFGH with eight sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked 45.</title>\n<polygon class=\"shape\" data-names=\"ABCDEFGH\" points=\"115.702,207.223 169.431,207.223 207.423,169.231 207.423,115.502 169.431,77.51 115.702,77.51 77.71,115.502 77.71,169.231\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"142.567\" y1=\"142.367\" x2=\"115.702\" y2=\"207.223\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"142.567\" y1=\"142.367\" x2=\"169.431\" y2=\"207.223\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 136.597 156.779 A 15.6 15.6 0 0 0 148.537 156.779\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2.4\"/>\n<circle class=\"rot-centre\" cx=\"142.567\" cy=\"142.367\" r=\"3.5\" fill=\"#1d2a3a\"/>\n<text class=\"rot-label\" x=\"142.567\" y=\"170.467\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">45</text>\n<text class=\"vertex\" x=\"142.567\" y=\"129.367\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"110.728\" y=\"219.234\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"174.406\" y=\"219.234\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"219.434\" y=\"174.206\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"219.434\" y=\"110.528\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n<text class=\"vertex\" x=\"174.406\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n<text class=\"vertex\" x=\"110.728\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">F</text>\n<text class=\"vertex\" x=\"65.7\" y=\"110.528\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">G</text>\n<text class=\"vertex\" x=\"65.7\" y=\"174.206\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">H</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(7\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(7\\) lines of symmetry. Counted round the mat one fold line at a time and treated the first line and the last line as one and the same, giving one fewer line than the mat has sides.",
        "misconceptionId": "G4-SYMLINE:d8-A"
      },
      {
        "text": "\\(4\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(4\\) lines of symmetry. Counted one fold line for each pair of opposite sides, giving four, and left out the four lines that run from a corner to the corner opposite it.",
        "misconceptionId": "G4-COORD:d8-B"
      },
      {
        "text": "\\(8\\) lines of symmetry",
        "correct": true,
        "feedback": "Correct. The mat has eight equal sides, and a regular shape folds along one line for each side, so it has \\(8\\) lines of symmetry."
      },
      {
        "text": "\\(10\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(10\\) lines of symmetry. Added the two dashed lines to the mat's eight fold lines, but a dashed line to a corner marks a turn and is not a line the mat folds along.",
        "misconceptionId": "G4-ROTSYM:d8-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d8-A",
        "description": "Chose \\(7\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted — Counted round the mat one fold line at a time and treated the first line and the last line as one and the same, giving one fewer line than the mat has sides.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-COORD:d8-B",
        "description": "Chose \\(4\\) lines of symmetry",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Counted one fold line for each pair of opposite sides, giving four, and left out the four lines that run from a corner to the corner opposite it.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-ROTSYM:d8-D",
        "description": "Chose \\(10\\) lines of symmetry",
        "rootCause": "Order of Rotational Symmetry Miscounted — Added the two dashed lines to the mat's eight fold lines, but a dashed line to a corner marks a turn and is not a line the mat folds along.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Kavya's door is hung on a hinge fixed to a straight wall, so the wall runs straight away from the hinge on both sides. On one side of the hinge the open door makes a right angle of \\(90\\) degrees with the wall, and the angle between the door and the wall on the far side of the hinge is called \\(x\\). Angles that lie together on a straight line add up to \\(180\\) degrees. Which of these is true about the angle \\(x\\)?",
    "options": [
      {
        "text": "It is \\(120\\) degrees, bigger than a right angle.",
        "correct": false,
        "feedback": "Chose \\(120\\) degrees. Treated the door's angle as the \\(60\\) degree corner of a set square rather than a right angle, so \\(180\\) take away \\(60\\) was worked out. The door makes \\(90\\) degrees with the wall, which leaves \\(90\\).",
        "misconceptionId": "G4-ANGLELINE:d9-A"
      },
      {
        "text": "It is \\(45\\) degrees, half of a right angle.",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Halved the right angle instead of taking it away from the straight line, so \\(90\\) was shared into two. The wall holds \\(180\\) degrees, and \\(180\\) take away \\(90\\) is \\(90\\).",
        "misconceptionId": "G4-ANGLELINE:d9-B"
      },
      {
        "text": "It is \\(90\\) degrees, a right angle as well.",
        "correct": true,
        "feedback": "Correct. The door makes a right angle of \\(90\\) degrees with the wall on one side, and \\(180\\) take away \\(90\\) leaves \\(90\\), so \\(x\\) is a right angle too."
      },
      {
        "text": "It is \\(180\\) degrees, the whole straight wall.",
        "correct": false,
        "feedback": "Chose \\(180\\) degrees. Gave the whole straight wall to \\(x\\) without taking the door's own angle off it first. The two angles share those \\(180\\) degrees, so each of them is \\(90\\) degrees.",
        "misconceptionId": "G4-INCOMPLETE:d9-D"
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d9-A",
        "description": "Chose It is \\(120\\) degrees, bigger than a right angle.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Treated the door's angle as the \\(60\\) degree corner of a set square rather than a right angle, so \\(180\\) take away \\(60\\) was worked out.",
        "remediation": "The door makes \\(90\\) degrees with the wall, which leaves \\(90\\)."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d9-B",
        "description": "Chose It is \\(45\\) degrees, half of a right angle.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Halved the right angle instead of taking it away from the straight line, so \\(90\\) was shared into two.",
        "remediation": "The wall holds \\(180\\) degrees, and \\(180\\) take away \\(90\\) is \\(90\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d9-D",
        "description": "Chose It is \\(180\\) degrees, the whole straight wall.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the whole straight wall to \\(x\\) without taking the door's own angle off it first.",
        "remediation": "The two angles share those \\(180\\) degrees, so each of them is \\(90\\) degrees."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a village map on a grid. The well is at point A and the hand pump is at point B, and the two are in the same row. The first number says how far across and the second how far up. How many steps is it along the grid line from the well to the hand pump?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 348\" width=\"391\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 10; point A at (2, 7); point B at (8, 7).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 10; point A at (2, 7); point B at (8, 7).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"326\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,314 323,309 323,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"258\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) steps across",
        "correct": false,
        "feedback": "Chose \\(10\\) steps across. Added the two across numbers, \\(2 + 8 = 10\\), instead of taking the smaller from the bigger. Adding gives a distance far wider than the grid row.",
        "misconceptionId": "G4-COORD:d10-A"
      },
      {
        "text": "\\(7\\) steps across",
        "correct": false,
        "feedback": "Chose \\(7\\) steps across. Counted the grid lines standing on the row from the well to the hand pump, which is \\(7\\) lines, instead of the \\(6\\) steps between them. Steps are the gaps, so there is one fewer step than lines.",
        "misconceptionId": "G4-GRIDCOUNT:d10-B"
      },
      {
        "text": "\\(2\\) steps across",
        "correct": false,
        "feedback": "Chose \\(2\\) steps across. Read off the well's own across number and offered that as the distance. The distance needs the two across numbers taken away from each other, \\(8 − 2\\).",
        "misconceptionId": "G4-COORD:d10-C"
      },
      {
        "text": "\\(6\\) steps across",
        "correct": true,
        "feedback": "Correct. Both are \\(7\\) up, so only the across numbers matter: \\(8 − 2 = 6\\) steps across."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d10-A",
        "description": "Chose \\(10\\) steps across",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the two across numbers, \\(2 + 8 = 10\\), instead of taking the smaller from the bigger.",
        "remediation": "Adding gives a distance far wider than the grid row."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d10-B",
        "description": "Chose \\(7\\) steps across",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines standing on the row from the well to the hand pump, which is \\(7\\) lines, instead of the \\(6\\) steps between them.",
        "remediation": "Steps are the gaps, so there is one fewer step than lines."
      },
      {
        "misconceptionId": "G4-COORD:d10-C",
        "description": "Chose \\(2\\) steps across",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Read off the well's own across number and offered that as the distance.",
        "remediation": "The distance needs the two across numbers taken away from each other, \\(8 − 2\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Kavya watches a butterfly whose two wings are identical. A straight line runs down the middle of its body, between the two wings. How many lines of symmetry does the butterfly have?",
    "options": [
      {
        "text": "The butterfly has \\(2\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(2\\) lines. Added a second fold across the body as well as the one along it, but the head end and the tail end are not identical, so the across fold does not match.",
        "misconceptionId": "G4-SYMLINE:d11-A"
      },
      {
        "text": "The butterfly has \\(1\\) line of symmetry.",
        "correct": true,
        "feedback": "Correct. The line down the middle of the body folds one identical wing exactly onto the other, and no other line of the butterfly does."
      },
      {
        "text": "The butterfly has \\(4\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(4\\) lines. Gave the butterfly the four folds of a square, one down, one across and two corner to corner, without checking that only the fold down the body matches the wings.",
        "misconceptionId": "G4-SYMLINE:d11-C"
      },
      {
        "text": "The butterfly has no line of symmetry.",
        "correct": false,
        "feedback": "Chose no line. Decided that a living thing is never symmetric, and so set aside the two identical wings that the question describes.",
        "misconceptionId": "G4-OTHER:d11-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d11-A",
        "description": "Chose The butterfly has \\(2\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Added a second fold across the body as well as the one along it, but the head end and the tail end are not identical, so the across fold does not match.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d11-C",
        "description": "Chose The butterfly has \\(4\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Gave the butterfly the four folds of a square, one down, one across and two corner to corner, without checking that only the fold down the body matches the wings.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-OTHER:d11-D",
        "description": "Chose The butterfly has no line of symmetry.",
        "rootCause": "Not Yet Grouped (Grade 4) — Decided that a living thing is never symmetric, and so set aside the two identical wings that the question describes.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A dance studio has a long mirror standing along the vertical mirror line shown in the picture, which is the grid line \\(7\\) steps across. Kavya stands at the point A on a floor grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(10\\) up. The first number says how far across and the second how far up. At which pair does Kavya's reflection stand?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 348\" width=\"447\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 10; point A at (3, 5); a broken straight line labelled mirror line passes through (7, 0) and (7, 10).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 10; point A at (3, 5); a broken straight line labelled mirror line passes through (7, 0) and (7, 10).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"382\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,314 379,309 379,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"230\" y1=\"314\" x2=\"230\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"236\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(11\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. A is \\(7 − 3 = 4\\) steps from the mirror, so the reflection is \\(4\\) steps past it: \\(7 + 4 = 11\\) across, with the up number still \\(5\\), giving (\\(11\\), \\(5\\))."
      },
      {
        "text": "(\\(3\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(9\\)). Added the \\(4\\) steps to the up number and kept the across number at \\(3\\), but a vertical mirror line changes how far across a point is and leaves how far up it is alone.",
        "misconceptionId": "G4-REFLECT:d12-B"
      },
      {
        "text": "(\\(7\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(5\\)). Counted the \\(4\\) steps from Kavya to the mirror once and stopped there, leaving the reflection standing on the mirror itself instead of carrying it the same \\(4\\) steps beyond.",
        "misconceptionId": "G4-REFLECT:d12-C"
      },
      {
        "text": "(\\(12\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(12\\), \\(5\\)). Counted the squares from A up to and including the one the mirror runs along as \\(5\\), then measured \\(5\\) past the mirror, which is one grid line further than Kavya really is from it.",
        "misconceptionId": "G4-GRIDCOUNT:d12-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d12-B",
        "description": "Chose (\\(3\\), \\(9\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Added the \\(4\\) steps to the up number and kept the across number at \\(3\\), but a vertical mirror line changes how far across a point is and leaves how far up it is alone.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d12-C",
        "description": "Chose (\\(7\\), \\(5\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Counted the \\(4\\) steps from Kavya to the mirror once and stopped there, leaving the reflection standing on the mirror itself instead of carrying it the same \\(4\\) steps beyond.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d12-D",
        "description": "Chose (\\(12\\), \\(5\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the squares from A up to and including the one the mirror runs along as \\(5\\), then measured \\(5\\) past the mirror, which is one grid line further than Kavya really is from it.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Dev pushes his cupboard door back further than a quarter turn, but it stops before it reaches the wall, so it is still short of a half turn. A quarter turn is a right angle of \\(90\\) degrees, and a half turn is a straight line of \\(180\\) degrees. What type of angle is there now between the door and the door frame?",
    "options": [
      {
        "text": "The angle between the door and the frame is acute",
        "correct": false,
        "feedback": "Chose acute. Sized up the part of the turn still to come before the door lies flat, instead of the angle the door has already opened through. The part still to come is small, but the angle itself is large.",
        "misconceptionId": "G4-ROTSYM:d13-A"
      },
      {
        "text": "The angle between the door and the frame is a right angle",
        "correct": false,
        "feedback": "Chose a right angle. Stopped at the quarter turn named in the question and took the door to be standing square to the frame. The door went on past the quarter turn, so the angle is more than \\(90\\) degrees.",
        "misconceptionId": "G4-ROTSYM:d13-B"
      },
      {
        "text": "The angle between the door and the frame is a straight line",
        "correct": false,
        "feedback": "Chose a straight line. Treated \"pushed back\" as pushed the whole way flat against the wall, which the question rules out. A straight line needs the full half turn of \\(180\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d13-C"
      },
      {
        "text": "The angle between the door and the frame is obtuse",
        "correct": true,
        "feedback": "Correct. The door has turned past the \\(90\\) degrees of a quarter turn and has not reached the \\(180\\) degrees of a half turn, and that is what obtuse means."
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d13-A",
        "description": "Chose The angle between the door and the frame is acute",
        "rootCause": "Order of Rotational Symmetry Miscounted — Sized up the part of the turn still to come before the door lies flat, instead of the angle the door has already opened through.",
        "remediation": "The part still to come is small, but the angle itself is large."
      },
      {
        "misconceptionId": "G4-ROTSYM:d13-B",
        "description": "Chose The angle between the door and the frame is a right angle",
        "rootCause": "Order of Rotational Symmetry Miscounted — Stopped at the quarter turn named in the question and took the door to be standing square to the frame.",
        "remediation": "The door went on past the quarter turn, so the angle is more than \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d13-C",
        "description": "Chose The angle between the door and the frame is a straight line",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Treated \"pushed back\" as pushed the whole way flat against the wall, which the question rules out.",
        "remediation": "A straight line needs the full half turn of \\(180\\) degrees."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Tara prints the block capital letter T on a card. Which statement about the letter T is true?",
    "options": [
      {
        "text": "The letter T has \\(1\\) line of symmetry and fits onto itself after a half turn.",
        "correct": false,
        "feedback": "Chose \\(1\\) line of symmetry with a half turn. Treated the upright stroke as a turn line as well as a fold line, so a half turn was allowed; a half turn brings the bar to the bottom, where the T has nothing to match it.",
        "misconceptionId": "G4-ROTSYM:d14-A"
      },
      {
        "text": "The letter T has \\(1\\) line of symmetry and does not fit onto itself after any turn smaller than a full turn.",
        "correct": true,
        "feedback": "Correct. Folding the T along its upright stroke lays its left half exactly on its right half, and every turn smaller than a full turn carries the bar away from the top."
      },
      {
        "text": "The letter T has \\(2\\) lines of symmetry and does not fit onto itself after any turn smaller than a full turn.",
        "correct": false,
        "feedback": "Chose \\(2\\) lines of symmetry. Counted the bar across the top as a second fold line; folding along that bar puts the upright stroke above the bar, where there is nothing for it to lie on.",
        "misconceptionId": "G4-SYMLINE:d14-C"
      },
      {
        "text": "The letter T has no line of symmetry and fits onto itself after a quarter turn.",
        "correct": false,
        "feedback": "Chose no line of symmetry with a quarter turn. Read the T as having no fold line because its two halves are different heights, and then allowed a quarter turn; a quarter turn lays the bar on its side.",
        "misconceptionId": "G4-ROTSYM:d14-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d14-A",
        "description": "Chose The letter T has \\(1\\) line of symmetry and fits onto itself after a half turn.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Treated the upright stroke as a turn line as well as a fold line, so a half turn was allowed; a half turn brings the bar to the bottom, where the T has nothing to match it.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-SYMLINE:d14-C",
        "description": "Chose The letter T has \\(2\\) lines of symmetry and does not fit onto itself after any turn smaller than a full turn.",
        "rootCause": "Lines of Symmetry Miscounted — Counted the bar across the top as a second fold line; folding along that bar puts the upright stroke above the bar, where there is nothing for it to lie on.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-ROTSYM:d14-D",
        "description": "Chose The letter T has no line of symmetry and fits onto itself after a quarter turn.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Read the T as having no fold line because its two halves are different heights, and then allowed a quarter turn; a quarter turn lays the bar on its side.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A narrow lane joins a straight main road, so two angles lie together on the road where the lane meets it. On one side of the lane the angle between the lane and the road is \\(155\\) degrees, and the angle on the other side of the lane is called \\(x\\). Angles that lie together on a straight line add up to \\(180\\) degrees. How big is the angle \\(x\\)?",
    "options": [
      {
        "text": "\\(25\\) degrees",
        "correct": true,
        "feedback": "Correct. The two angles make \\(180\\) degrees together, so \\(x\\) is \\(180\\) take away \\(155\\), which leaves \\(25\\) degrees."
      },
      {
        "text": "\\(65\\) degrees",
        "correct": false,
        "feedback": "Chose \\(65\\) degrees. Measured how far the \\(155\\) degrees passes a right angle, \\(155\\) take away \\(90\\), instead of filling up the rest of the road. The road holds \\(180\\) degrees, so the working is \\(180\\) take away \\(155\\).",
        "misconceptionId": "G4-ANGLESIZE:d15-B"
      },
      {
        "text": "\\(35\\) degrees",
        "correct": false,
        "feedback": "Chose \\(35\\) degrees. Subtracted the ones the wrong way round, writing \\(5\\) take away \\(0\\) in the ones column and \\(8\\) take away \\(5\\) in the tens. Exchanging a ten gives \\(10\\) take away \\(5\\) in the ones, so the answer is \\(25\\).",
        "misconceptionId": "G4-ANGLESIZE:d15-C"
      },
      {
        "text": "\\(30\\) degrees",
        "correct": false,
        "feedback": "Chose \\(30\\) degrees. Rounded the lane's \\(155\\) degrees down to \\(150\\) before subtracting, so \\(180\\) take away \\(150\\) was worked out. The given angle is \\(155\\), and \\(180\\) take away \\(155\\) leaves \\(25\\).",
        "misconceptionId": "G4-ANGLELINE:d15-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d15-B",
        "description": "Chose \\(65\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Measured how far the \\(155\\) degrees passes a right angle, \\(155\\) take away \\(90\\), instead of filling up the rest of the road.",
        "remediation": "The road holds \\(180\\) degrees, so the working is \\(180\\) take away \\(155\\)."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d15-C",
        "description": "Chose \\(35\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Subtracted the ones the wrong way round, writing \\(5\\) take away \\(0\\) in the ones column and \\(8\\) take away \\(5\\) in the tens.",
        "remediation": "Exchanging a ten gives \\(10\\) take away \\(5\\) in the ones, so the answer is \\(25\\)."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d15-D",
        "description": "Chose \\(30\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Rounded the lane's \\(155\\) degrees down to \\(150\\) before subtracting, so \\(180\\) take away \\(150\\) was worked out.",
        "remediation": "The given angle is \\(155\\), and \\(180\\) take away \\(155\\) leaves \\(25\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a library shelf grid, with the corner of the room at the bottom left. The story shelf is at S, the dictionary shelf is at D, the atlas shelf is at A and the poetry shelf is at P. The first number says how far across and the second how far up. Which shelf stands at (\\(5\\), \\(2\\))?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 292\" width=\"335\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 8; point S is plotted at a grid point, for its coordinates to be read from the picture; point D is plotted at a grid point, for its coordinates to be read from the picture; point A is plotted at a grid point, for its coordinates to be read from the picture; point P is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 8; point S is plotted at a grid point, for its coordinates to be read from the picture; point D is plotted at a grid point, for its coordinates to be read from the picture; point A is plotted at a grid point, for its coordinates to be read from the picture; point P is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"174\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"146\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"220\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "The story shelf",
        "correct": false,
        "feedback": "Chose the story shelf. Read the up number before the across number, which lands on the shelf that is \\(2\\) across and \\(5\\) up, the two numbers of the pair asked for the wrong way round.",
        "misconceptionId": "G4-COORD:d16-A"
      },
      {
        "text": "The atlas shelf",
        "correct": false,
        "feedback": "Chose the atlas shelf. Began the upward count on the first line above the room corner rather than on the corner line itself, so a shelf \\(3\\) up was taken for one \\(2\\) up.",
        "misconceptionId": "G4-WRONGQ:d16-B"
      },
      {
        "text": "The dictionary shelf",
        "correct": true,
        "feedback": "Correct. Counting from the room corner, this shelf stands \\(5\\) grid lines across and \\(2\\) grid lines up, which is the pair asked for."
      },
      {
        "text": "The poetry shelf",
        "correct": false,
        "feedback": "Chose the poetry shelf. Counted the corner line itself as the first step across, so every shelf was given one more than its real across number and the shelf that truly stands \\(4\\) across was taken for one standing \\(5\\) across.",
        "misconceptionId": "G4-GRIDCOUNT:d16-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d16-A",
        "description": "Chose The story shelf",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Read the up number before the across number, which lands on the shelf that is \\(2\\) across and \\(5\\) up, the two numbers of the pair asked for the wrong way round.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-WRONGQ:d16-B",
        "description": "Chose The atlas shelf",
        "rootCause": "Wrong Value Reported — Began the upward count on the first line above the room corner rather than on the corner line itself, so a shelf \\(3\\) up was taken for one \\(2\\) up.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d16-D",
        "description": "Chose The poetry shelf",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the corner line itself as the first step across, so every shelf was given one more than its real across number and the shelf that truly stands \\(4\\) across was taken for one standing \\(5\\) across.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A paper-cut Diwali decoration is the equilateral triangle ABC, with all three sides the same length and its corners named in order round the edge. The one dashed line shown on it in the picture is a line of symmetry. How many more lines of symmetry does the decoration have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 278.813 255.8\" width=\"278.813\" height=\"255.8\" role=\"img\" aria-label=\"A regular triangle ABC with three sides; a dashed line through A and the midpoint of BC.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A regular triangle ABC with three sides; a dashed line through A and the midpoint of BC.</title>\n<polygon class=\"shape\" data-names=\"ABC\" points=\"80.265,183.8 201.855,183.8 141.06,78.5\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"60\" y1=\"195.5\" x2=\"191.722\" y2=\"119.45\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"69.007\" y=\"190.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"213.113\" y=\"190.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"141.06\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "The decoration has \\(1\\) more line of symmetry.",
        "correct": false,
        "feedback": "Chose \\(1\\) more line. Allowed one further fold, from the corner opposite the dashed line, and never tested the fold from the third corner of the triangle.",
        "misconceptionId": "G4-SYMLINE:d17-A"
      },
      {
        "text": "The decoration has \\(3\\) more lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(3\\) more lines. Counted all three folds of an equilateral triangle and did not take away the one the decoration already carries.",
        "misconceptionId": "G4-SYMLINE:d17-B"
      },
      {
        "text": "The decoration has no more lines of symmetry.",
        "correct": false,
        "feedback": "Chose no more lines. Treated the single dashed line as the triangle's only fold, since a fold along it already makes the two halves fit.",
        "misconceptionId": "G4-SYMLINE:d17-C"
      },
      {
        "text": "The decoration has \\(2\\) more lines of symmetry.",
        "correct": true,
        "feedback": "Correct. An equilateral triangle folds along a line from each of its three corners, and one of the three is already on the decoration, so \\(3 − 1 = 2\\) are left."
      }
    ],
    "backward": "Naming triangles, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d17-A",
        "description": "Chose The decoration has \\(1\\) more line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Allowed one further fold, from the corner opposite the dashed line, and never tested the fold from the third corner of the triangle.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d17-B",
        "description": "Chose The decoration has \\(3\\) more lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted all three folds of an equilateral triangle and did not take away the one the decoration already carries.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d17-C",
        "description": "Chose The decoration has no more lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Treated the single dashed line as the triangle's only fold, since a fold along it already makes the two halves fit.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "On the village map grid shown in the picture the well is at the point W, and the grid runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(10\\) up. The first number says how far across and the second how far up. A straight pipe runs from the well \\(7\\) steps to the right, along the same row, to a water tank. Which pair names the water tank's place?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 348\" width=\"447\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 10; point W at (1, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 10; point W at (1, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"382\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,314 379,309 379,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-W\" cx=\"62\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"250\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">W</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(1\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(9\\)). Added the \\(7\\) steps of the pipe to the up number, which sends the tank up the column; a pipe running to the right keeps the up number at \\(2\\) and changes only the across number.",
        "misconceptionId": "G4-COORD:d18-A"
      },
      {
        "text": "(\\(7\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(2\\)). Took the \\(7\\) steps as the finishing grid line and read the tank straight off the across scale, instead of counting \\(7\\) steps on from the well's own line.",
        "misconceptionId": "G4-GRIDCOUNT:d18-B"
      },
      {
        "text": "(\\(8\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. W is at (\\(1\\), \\(2\\)), and \\(7\\) steps to the right give \\(1 + 7 = 8\\) across while the up number stays at \\(2\\), so the tank is at (\\(8\\), \\(2\\))."
      },
      {
        "text": "(\\(9\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(2\\)). Counted the grid squares along the row rather than the steps between grid lines, which adds one extra step and carries the tank one grid line past the pipe's end.",
        "misconceptionId": "G4-GRIDCOUNT:d18-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d18-A",
        "description": "Chose (\\(1\\), \\(9\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the \\(7\\) steps of the pipe to the up number, which sends the tank up the column; a pipe running to the right keeps the up number at \\(2\\) and changes only the across number.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d18-B",
        "description": "Chose (\\(7\\), \\(2\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Took the \\(7\\) steps as the finishing grid line and read the tank straight off the across scale, instead of counting \\(7\\) steps on from the well's own line.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d18-D",
        "description": "Chose (\\(9\\), \\(2\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid squares along the row rather than the steps between grid lines, which adds one extra step and carries the tank one grid line past the pipe's end.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Meera's school bag has a lid that is turned right over from lying on the front of the bag to lying on the back, and that is a half turn. A quarter turn is a right angle of \\(90\\) degrees. How far has the lid turned?",
    "options": [
      {
        "text": "The lid has turned through \\(45\\) degrees",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Halved the \\(90\\) degrees of a quarter turn instead of doubling it to reach a half turn. A half turn is the bigger turn of the two.",
        "misconceptionId": "G4-ROTSYM:d19-A"
      },
      {
        "text": "The lid has turned through \\(180\\) degrees",
        "correct": true,
        "feedback": "Correct. A half turn is two quarter turns, and \\(90\\) degrees and \\(90\\) degrees together make \\(180\\) degrees."
      },
      {
        "text": "The lid has turned through \\(135\\) degrees",
        "correct": false,
        "feedback": "Chose \\(135\\) degrees. Added half of a right angle to a right angle, \\(90\\) degrees and \\(45\\) degrees, instead of adding a second whole right angle. Two quarter turns are \\(90\\) degrees and \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d19-C"
      },
      {
        "text": "The lid has turned through \\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Gave the quarter turn's \\(90\\) degrees, the size written in the question, in place of the half turn the lid makes. A half turn is two quarter turns.",
        "misconceptionId": "G4-ROTSYM:d19-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d19-A",
        "description": "Chose The lid has turned through \\(45\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Halved the \\(90\\) degrees of a quarter turn instead of doubling it to reach a half turn.",
        "remediation": "A half turn is the bigger turn of the two."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d19-C",
        "description": "Chose The lid has turned through \\(135\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Added half of a right angle to a right angle, \\(90\\) degrees and \\(45\\) degrees, instead of adding a second whole right angle.",
        "remediation": "Two quarter turns are \\(90\\) degrees and \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ROTSYM:d19-D",
        "description": "Chose The lid has turned through \\(90\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Gave the quarter turn's \\(90\\) degrees, the size written in the question, in place of the half turn the lid makes.",
        "remediation": "A half turn is two quarter turns."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "The picture shows a paving stone with every side the same length. A dot marks its centre, and the dashed lines go to one corner and to the next corner round, with the turn between them marked. The stone fits exactly onto its own outline after that turn. Counting the position it starts in, in how many positions does the shape shown fit onto its own outline in one full turn?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 297.8 275.107\" width=\"297.8\" height=\"275.107\" role=\"img\" aria-label=\"A polygon ABCDEF with six sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked 60.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCDEF with six sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked 60.</title>\n<polygon class=\"shape\" data-names=\"ABCDEF\" points=\"113.8,198.348 184,198.348 219.1,137.553 184,76.758 113.8,76.758 78.7,137.553\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"148.9\" y1=\"137.553\" x2=\"113.8\" y2=\"198.348\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"148.9\" y1=\"137.553\" x2=\"184\" y2=\"198.348\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 141.1 151.063 A 15.6 15.6 0 0 0 156.7 151.063\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2.4\"/>\n<circle class=\"rot-centre\" cx=\"148.9\" cy=\"137.553\" r=\"3.5\" fill=\"#1d2a3a\"/>\n<text class=\"rot-label\" x=\"148.9\" y=\"165.653\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">60</text>\n<text class=\"vertex\" x=\"148.9\" y=\"124.553\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"107.3\" y=\"209.607\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"190.5\" y=\"209.607\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"232.1\" y=\"137.553\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"190.5\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n<text class=\"vertex\" x=\"107.3\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n<text class=\"vertex\" x=\"65.7\" y=\"137.553\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">F</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) positions",
        "correct": true,
        "feedback": "Correct. The marked turn carries each corner onto the next corner, so six such turns bring the stone back round and it fits onto its outline in \\(6\\) positions."
      },
      {
        "text": "\\(5\\) positions",
        "correct": false,
        "feedback": "Chose \\(5\\) positions. Counted the turns that move the stone and left the position it starts in out of the count, giving one fewer than the stone has sides.",
        "misconceptionId": "G4-ROTSYM:d20-B"
      },
      {
        "text": "\\(3\\) positions",
        "correct": false,
        "feedback": "Chose \\(3\\) positions. Counted only the turns that carry a corner to the corner opposite it, one for each pair of opposite corners, and skipped the turns that carry a corner to its neighbour.",
        "misconceptionId": "G4-COORD:d20-C"
      },
      {
        "text": "\\(12\\) positions",
        "correct": false,
        "feedback": "Chose \\(12\\) positions. Counted one position for every corner and another for every side of the stone, making twice as many as the stone has sides; a corner and the side beside it arrive together.",
        "misconceptionId": "G4-ROTSYM:d20-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d20-B",
        "description": "Chose \\(5\\) positions",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the turns that move the stone and left the position it starts in out of the count, giving one fewer than the stone has sides.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-COORD:d20-C",
        "description": "Chose \\(3\\) positions",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Counted only the turns that carry a corner to the corner opposite it, one for each pair of opposite corners, and skipped the turns that carry a corner to its neighbour.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-ROTSYM:d20-D",
        "description": "Chose \\(12\\) positions",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted one position for every corner and another for every side of the stone, making twice as many as the stone has sides; a corner and the side beside it arrive together.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A ladder stands with its foot on flat ground and leans against a wall, so the ground runs straight away from the foot on both sides. On the side away from the wall the angle between the ladder and the ground is \\(110\\) degrees, and the angle between the ladder and the ground on the wall's side is called \\(x\\). Angles that lie together on a straight line add up to \\(180\\) degrees. How big is the angle \\(x\\)?",
    "options": [
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Decided that a leaning ladder must stand square to the ground and gave a right angle without using the given angle at all. That angle is \\(110\\), and \\(180\\) take away \\(110\\) leaves \\(70\\).",
        "misconceptionId": "G4-ANGLESIZE:d21-A"
      },
      {
        "text": "\\(80\\) degrees",
        "correct": false,
        "feedback": "Chose \\(80\\) degrees. Rounded the ladder's \\(110\\) degrees down to the nearest hundred, \\(100\\), and took that from \\(180\\) instead. Working with \\(110\\) itself leaves \\(70\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d21-B"
      },
      {
        "text": "\\(70\\) degrees",
        "correct": true,
        "feedback": "Correct. The two angles on the ground add up to \\(180\\) degrees, so \\(x\\) is \\(180\\) take away \\(110\\), which is \\(70\\) degrees."
      },
      {
        "text": "\\(55\\) degrees",
        "correct": false,
        "feedback": "Chose \\(55\\) degrees. Shared the \\(110\\) degrees into two equal parts instead of taking it away from the straight line. Filling a straight line is a subtraction: \\(180\\) take away \\(110\\) is \\(70\\).",
        "misconceptionId": "G4-ANGLELINE:d21-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d21-A",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Decided that a leaning ladder must stand square to the ground and gave a right angle without using the given angle at all.",
        "remediation": "That angle is \\(110\\), and \\(180\\) take away \\(110\\) leaves \\(70\\)."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d21-B",
        "description": "Chose \\(80\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Rounded the ladder's \\(110\\) degrees down to the nearest hundred, \\(100\\), and took that from \\(180\\) instead.",
        "remediation": "Working with \\(110\\) itself leaves \\(70\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d21-D",
        "description": "Chose \\(55\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared the \\(110\\) degrees into two equal parts instead of taking it away from the straight line.",
        "remediation": "Filling a straight line is a subtraction: \\(180\\) take away \\(110\\) is \\(70\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a school ground map on a grid. The gate is at point C and the flag is at point D, and the two are in the same column. The first number says how far across and the second how far up. How many steps is it along the grid line from the gate to the flag?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 320\" width=\"335\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 9; point C at (3, 2); point D at (3, 7).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 9; point C at (3, 2); point D at (3, 7).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"270\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,286 267,281 267,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"296\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"29\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"118\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"118\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) steps up",
        "correct": false,
        "feedback": "Chose \\(6\\) steps up. Counted every grid line from the gate's line to the flag's line, the gate's own line included, which gives \\(6\\) lines rather than the \\(5\\) gaps between them.",
        "misconceptionId": "G4-GRIDCOUNT:d22-A"
      },
      {
        "text": "\\(9\\) steps up",
        "correct": false,
        "feedback": "Chose \\(9\\) steps up. Put the two up numbers together, \\(2 + 7 = 9\\), where a distance along a column needs one up number taken from the other.",
        "misconceptionId": "G4-COORD:d22-B"
      },
      {
        "text": "\\(3\\) steps up",
        "correct": false,
        "feedback": "Chose \\(3\\) steps up. Gave the across number that the gate and the flag share, which tells you the column they are in and not how far apart they are.",
        "misconceptionId": "G4-COORD:d22-C"
      },
      {
        "text": "\\(5\\) steps up",
        "correct": true,
        "feedback": "Correct. Both stand \\(3\\) across, so only the up numbers count: \\(7 − 2 = 5\\) steps up."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:d22-A",
        "description": "Chose \\(6\\) steps up",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted every grid line from the gate's line to the flag's line, the gate's own line included, which gives \\(6\\) lines rather than the \\(5\\) gaps between them.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-COORD:d22-B",
        "description": "Chose \\(9\\) steps up",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Put the two up numbers together, \\(2 + 7 = 9\\), where a distance along a column needs one up number taken from the other.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d22-C",
        "description": "Chose \\(3\\) steps up",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Gave the across number that the gate and the flag share, which tells you the column they are in and not how far apart they are.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A row of diyas is set out on a square tray. Every side of the tray is the same length and every corner of it is a right angle. How many lines of symmetry does the square tray have?",
    "options": [
      {
        "text": "The square tray has \\(4\\) lines of symmetry.",
        "correct": true,
        "feedback": "Correct. A square folds in half along the two middle lines and along both lines joining opposite corners, which makes \\(4\\) lines of symmetry."
      },
      {
        "text": "The square tray has \\(2\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(2\\) lines. Counted the fold down the middle and the fold across the middle, leaving out the two folds that run from one corner of the tray to the opposite corner.",
        "misconceptionId": "G4-SYMLINE:d23-B"
      },
      {
        "text": "The square tray has \\(8\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(8\\) lines. Counted each fold line twice, once from each of its two ends, so the four lines of symmetry of the square came out as eight.",
        "misconceptionId": "G4-SYMLINE:d23-C"
      },
      {
        "text": "The square tray has \\(1\\) line of symmetry.",
        "correct": false,
        "feedback": "Chose \\(1\\) line. Stopped at the first fold that worked, the one down the middle of the tray, without testing any other line across it.",
        "misconceptionId": "G4-SYMLINE:d23-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d23-B",
        "description": "Chose The square tray has \\(2\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted the fold down the middle and the fold across the middle, leaving out the two folds that run from one corner of the tray to the opposite corner.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d23-C",
        "description": "Chose The square tray has \\(8\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted each fold line twice, once from each of its two ends, so the four lines of symmetry of the square came out as eight.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d23-D",
        "description": "Chose The square tray has \\(1\\) line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Stopped at the first fold that worked, the one down the middle of the tray, without testing any other line across it.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "Meera makes a kolam on a dot grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(8\\) up. The vertical mirror line shown in the picture is the grid line \\(5\\) steps across, and one dot of the kolam is at the point K. The first number says how far across and the second how far up. Which of these pairs is the matching dot on the other side of the mirror line?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 292\" width=\"447\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 8; point K at (8, 6); a broken straight line labelled mirror line passes through (5, 0) and (5, 8).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 8; point K at (8, 6); a broken straight line labelled mirror line passes through (5, 0) and (5, 8).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"174\" y1=\"258\" x2=\"174\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"180\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-K\" cx=\"258\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">K</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(8\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(6\\)). Placed the matching dot on the same side of the mirror line as K, which leaves it exactly where K already is, but a reflection carries a dot across to the far side.",
        "misconceptionId": "G4-REFLECT:d24-A"
      },
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. K is \\(8 − 5 = 3\\) steps from the mirror line, so the matching dot is \\(3\\) steps on the other side: \\(5 − 3 = 2\\) across, with \\(6\\) up, giving (\\(2\\), \\(6\\))."
      },
      {
        "text": "(\\(5\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(6\\)). Moved the dot the \\(3\\) steps as far as the mirror line and left it sitting on the line, so the two halves of the kolam would not match when the dot grid is folded.",
        "misconceptionId": "G4-REFLECT:d24-C"
      },
      {
        "text": "(\\(11\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(11\\), \\(6\\)). Added the \\(3\\) steps to K's own across number instead of taking them off the mirror line's number, pushing the dot further away from the line rather than across it.",
        "misconceptionId": "G4-REFLECT:d24-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d24-A",
        "description": "Chose (\\(8\\), \\(6\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Placed the matching dot on the same side of the mirror line as K, which leaves it exactly where K already is, but a reflection carries a dot across to the far side.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d24-C",
        "description": "Chose (\\(5\\), \\(6\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Moved the dot the \\(3\\) steps as far as the mirror line and left it sitting on the line, so the two halves of the kolam would not match when the dot grid is folded.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d24-D",
        "description": "Chose (\\(11\\), \\(6\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Added the \\(3\\) steps to K's own across number instead of taking them off the mirror line's number, pushing the dot further away from the line rather than across it.",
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
    "question": "The picture marks the angle between Zoya's window and the wall beside it when the window is swung wide open. A right angle is \\(90\\) degrees and a straight line is \\(180\\) degrees. Which type of angle is it, and how can you tell?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 270.402 167.288\" width=\"270.402\" height=\"167.288\" role=\"img\" aria-label=\"2 rays from one point, drawn in order round the point; marked: 150 between the first and second rays.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 rays from one point, drawn in order round the point; marked: 150 between the first and second rays.</title>\n<line class=\"ray\" x1=\"129.802\" y1=\"107.288\" x2=\"210.402\" y2=\"107.288\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"107.288\" x2=\"60\" y2=\"66.988\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 157.102 107.288 A 27.3 27.3 0 0 0 106.159 93.638\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"140.999\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\">150</text>\n</svg></div>",
    "options": [
      {
        "text": "Acute, because the window has not yet swung as far round as the wall",
        "correct": false,
        "feedback": "Chose acute. Looked at how much of the swing is left before the window touches the wall, instead of the \\(150\\) degrees it has already opened through. The small part still to come is not the angle marked.",
        "misconceptionId": "G4-ANGLESIZE:r1-A"
      },
      {
        "text": "A right angle, because the wall and the window frame meet each other in a square corner",
        "correct": false,
        "feedback": "Chose a right angle. Named the square corner where the wall meets the frame rather than the angle the window itself has swung through. The marked angle is the one between the window and the wall.",
        "misconceptionId": "G4-WRONGQ:r1-B"
      },
      {
        "text": "A straight line, because \\(150\\) degrees is close enough to \\(180\\) degrees to count as flat",
        "correct": false,
        "feedback": "Chose a straight line. Rounded the \\(150\\) degrees up to the \\(180\\) degrees of a straight line because the window is nearly against the wall. \\(150\\) degrees is \\(30\\) degrees short of flat, so the angle is obtuse.",
        "misconceptionId": "G4-ANGLELINE:r1-C"
      },
      {
        "text": "Obtuse, because \\(150\\) degrees is more than a right angle and still less than a straight line",
        "correct": true,
        "feedback": "Correct. \\(150\\) degrees is bigger than the \\(90\\) degrees of a right angle and smaller than the \\(180\\) degrees of a straight line, so it is obtuse."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the type of an angle from the size marked in its picture.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:r1-A",
        "description": "Chose Acute, because the window has not yet swung as far round as the wall",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Looked at how much of the swing is left before the window touches the wall, instead of the \\(150\\) degrees it has already opened through.",
        "remediation": "The small part still to come is not the angle marked."
      },
      {
        "misconceptionId": "G4-WRONGQ:r1-B",
        "description": "Chose A right angle, because the wall and the window frame meet each other in a square corner",
        "rootCause": "Wrong Value Reported — Named the square corner where the wall meets the frame rather than the angle the window itself has swung through.",
        "remediation": "The marked angle is the one between the window and the wall."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r1-C",
        "description": "Chose A straight line, because \\(150\\) degrees is close enough to \\(180\\) degrees to count as flat",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Rounded the \\(150\\) degrees up to the \\(180\\) degrees of a straight line because the window is nearly against the wall.",
        "remediation": "\\(150\\) degrees is \\(30\\) degrees short of flat, so the angle is obtuse."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "The picture shows a tile from a rangoli with every side the same length, a dot at its centre and dashed lines from the dot to two corners next to each other. A regular shape has as many lines of symmetry as it has sides. How many lines of symmetry has the shape shown?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275.507 255.8\" width=\"275.507\" height=\"255.8\" role=\"img\" aria-label=\"A polygon ABC with three sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked 120.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABC with three sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked 120.</title>\n<polygon class=\"shape\" data-names=\"ABC\" points=\"76.958,183.8 198.548,183.8 137.753,78.5\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"137.753\" y1=\"148.7\" x2=\"76.958\" y2=\"183.8\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"137.753\" y1=\"148.7\" x2=\"198.548\" y2=\"183.8\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 124.243 156.5 A 15.6 15.6 0 0 0 151.263 156.5\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2.4\"/>\n<circle class=\"rot-centre\" cx=\"137.753\" cy=\"148.7\" r=\"3.5\" fill=\"#1d2a3a\"/>\n<text class=\"rot-label\" x=\"137.753\" y=\"176.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">120</text>\n<text class=\"vertex\" x=\"137.753\" y=\"135.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"65.7\" y=\"190.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"209.807\" y=\"190.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"137.753\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(1\\) line of symmetry",
        "correct": false,
        "feedback": "Chose \\(1\\) line of symmetry. Kept only the upright fold line through the top corner and took the other two to be that same line turned round, but each of the three corners gives a fold line of its own.",
        "misconceptionId": "G4-SYMLINE:r2-A"
      },
      {
        "text": "\\(3\\) lines of symmetry",
        "correct": true,
        "feedback": "Correct. The tile has three equal sides, and a regular shape folds along one line for each side, so it has \\(3\\) lines of symmetry."
      },
      {
        "text": "\\(2\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(2\\) lines of symmetry. Counted the fold lines through the two corners that the tile stands on and left out the one through the top corner, as if the top corner had no side opposite it.",
        "misconceptionId": "G4-SYMLINE:r2-C"
      },
      {
        "text": "\\(4\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(4\\) lines of symmetry. Added the dashed line from the dot to a corner to the tile's three fold lines, counting it as a fourth fold line; that dashed line marks a turn instead.",
        "misconceptionId": "G4-ROTSYM:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the lines of symmetry of a regular shape from the number of equal sides it is shown to have.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:r2-A",
        "description": "Chose \\(1\\) line of symmetry",
        "rootCause": "Lines of Symmetry Miscounted — Kept only the upright fold line through the top corner and took the other two to be that same line turned round, but each of the three corners gives a fold line of its own.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r2-C",
        "description": "Chose \\(2\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted — Counted the fold lines through the two corners that the tile stands on and left out the one through the top corner, as if the top corner had no side opposite it.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-ROTSYM:r2-D",
        "description": "Chose \\(4\\) lines of symmetry",
        "rootCause": "Order of Rotational Symmetry Miscounted — Added the dashed line from the dot to a corner to the tile's three fold lines, counting it as a fourth fold line; that dashed line marks a turn instead.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Ishaan opens a book flat on a desk and measures the angle between its two covers. His protractor carries two scales: the outer one counts \\(0\\) to \\(180\\) from the left, the inner one counts \\(0\\) to \\(180\\) from the right. The right cover lies along the \\(0\\) mark of the inner scale. The left cover passes the \\(155\\) mark on the inner scale. How big is the angle between the covers?",
    "options": [
      {
        "text": "\\(155\\) degrees",
        "correct": true,
        "feedback": "Correct. The right cover sits on the inner scale's \\(0\\) mark, so the inner scale is the one read, and the left cover is at \\(155\\), giving \\(155\\) degrees."
      },
      {
        "text": "\\(150\\) degrees",
        "correct": false,
        "feedback": "Chose \\(150\\) degrees. Rounded the reading to the nearest ten rather than giving the mark the cover actually passes. A protractor is read at the mark itself, so the covers make \\(155\\) degrees.",
        "misconceptionId": "G4-WRONGQ:r3-B"
      },
      {
        "text": "\\(25\\) degrees",
        "correct": false,
        "feedback": "Chose \\(25\\) degrees. Read the outer scale at the left cover, where the numbers count the other way, so \\(180\\) take away \\(155\\) appeared. The \\(0\\) mark in use lies on the inner scale, so the inner number is the reading.",
        "misconceptionId": "G4-ANGLELINE:r3-C"
      },
      {
        "text": "\\(55\\) degrees",
        "correct": false,
        "feedback": "Chose \\(55\\) degrees. Dropped the hundred from the mark and read \\(155\\) as \\(55\\). The cover passes the \\(155\\) mark, so the angle between the covers is \\(155\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading an angle on the inner scale when one arm lies along that scale's own \\(0\\) mark.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r3-B",
        "description": "Chose \\(150\\) degrees",
        "rootCause": "Wrong Value Reported — Rounded the reading to the nearest ten rather than giving the mark the cover actually passes.",
        "remediation": "A protractor is read at the mark itself, so the covers make \\(155\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r3-C",
        "description": "Chose \\(25\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Read the outer scale at the left cover, where the numbers count the other way, so \\(180\\) take away \\(155\\) appeared.",
        "remediation": "The \\(0\\) mark in use lies on the inner scale, so the inner number is the reading."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r3-D",
        "description": "Chose \\(55\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Dropped the hundred from the mark and read \\(155\\) as \\(55\\).",
        "remediation": "The cover passes the \\(155\\) mark, so the angle between the covers is \\(155\\) degrees."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a treasure hunt grid. The first marker is at point X and the last marker is at point Y, and the two are in the same row. The first number says how far across and the second how far up. How many steps is it along the grid line from the first marker to the last marker?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 292\" width=\"447\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 8; point X at (4, 6); point Y at (11, 6).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 8; point X at (4, 6); point Y at (11, 6).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-X\" cx=\"146\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">X</text>\n<circle class=\"pt\" id=\"pt-Y\" cx=\"342\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(11\\) steps across",
        "correct": false,
        "feedback": "Chose \\(11\\) steps across. Counted all the way from the grid's starting corner to the last marker instead of from the first marker, so the \\(4\\) steps before the first marker were counted as well.",
        "misconceptionId": "G4-WRONGOP:r4-A"
      },
      {
        "text": "\\(8\\) steps across",
        "correct": false,
        "feedback": "Chose \\(8\\) steps across. Counted the grid lines from one marker to the other with the first marker's own line counted in, which is \\(8\\) lines for \\(7\\) steps.",
        "misconceptionId": "G4-GRIDCOUNT:r4-B"
      },
      {
        "text": "\\(7\\) steps across",
        "correct": true,
        "feedback": "Correct. The markers share the up number \\(6\\), so the gap is \\(11 − 4 = 7\\) steps across."
      },
      {
        "text": "\\(9\\) steps across",
        "correct": false,
        "feedback": "Chose \\(9\\) steps across. Counted the \\(7\\) steps between the markers and then counted each marker itself as one more step, adding two steps that are not gaps at all.",
        "misconceptionId": "G4-COUNT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many steps apart two points on the same row are.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r4-A",
        "description": "Chose \\(11\\) steps across",
        "rootCause": "Wrong Operation Substituted — Counted all the way from the grid's starting corner to the last marker instead of from the first marker, so the \\(4\\) steps before the first marker were counted as well.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:r4-B",
        "description": "Chose \\(8\\) steps across",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines from one marker to the other with the first marker's own line counted in, which is \\(8\\) lines for \\(7\\) steps.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-COUNT:r4-D",
        "description": "Chose \\(9\\) steps across",
        "rootCause": "Counting Off-By-One — Counted the \\(7\\) steps between the markers and then counted each marker itself as one more step, adding two steps that are not gaps at all.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A paper-cut Diwali decoration is the L-shaped polygon ABCDEF, with its corners named in order round the edge. The picture shows two dashed lines on the decoration. Along which dashed line does the decoration fold into two matching halves?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298.693 298.693\" width=\"298.693\" height=\"298.693\" role=\"img\" aria-label=\"A L-shaped polygon ABCDEF with six sides; a dashed line through A and D; a second dashed line through B and F.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A L-shaped polygon ABCDEF with six sides; a dashed line through A and D; a second dashed line through B and F.</title>\n<polygon class=\"shape\" data-names=\"ABCDEF\" points=\"76.546,222.146 222.146,222.146 222.146,173.613 125.08,173.613 125.08,76.546 76.546,76.546\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"60\" y1=\"238.693\" x2=\"141.626\" y2=\"157.067\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mirror\" x1=\"238.693\" y1=\"238.693\" x2=\"60\" y2=\"60\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"67.354\" y=\"231.339\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"231.339\" y=\"231.339\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"231.339\" y=\"164.421\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"134.272\" y=\"164.421\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n<text class=\"vertex\" x=\"134.272\" y=\"67.354\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n<text class=\"vertex\" x=\"67.354\" y=\"67.354\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">F</text>\n</svg></div>",
    "options": [
      {
        "text": "The decoration folds along the dashed line through B and F.",
        "correct": false,
        "feedback": "Chose the dashed line through B and F. Joined the two tips of the L and called that a fold line, but a fold along it carries the inner corner of the L off the shape instead of onto itself.",
        "misconceptionId": "G4-PROTRACTOR:r5-A"
      },
      {
        "text": "The decoration folds along the dashed line through A and D.",
        "correct": true,
        "feedback": "Correct. A fold along the line through A and D swaps the two arms of the L, and each arm lands exactly on the other."
      },
      {
        "text": "The decoration folds along both of the dashed lines.",
        "correct": false,
        "feedback": "Chose both of the dashed lines. Treated the two dashed lines as a matching pair, because each of them joins corners that sit the same way round the shape, and tested neither fold.",
        "misconceptionId": "G4-COORD:r5-C"
      },
      {
        "text": "The decoration folds along neither of the dashed lines.",
        "correct": false,
        "feedback": "Chose neither of the dashed lines. Ruled out any fold line at all for a shape with a notch cut out of it, and so rejected both dashed lines without trying either.",
        "misconceptionId": "G4-SYMLINE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which of two dashed lines on a shape is a line of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PROTRACTOR:r5-A",
        "description": "Chose The decoration folds along the dashed line through B and F.",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Joined the two tips of the L and called that a fold line, but a fold along it carries the inner corner of the L off the shape instead of onto itself.",
        "remediation": "Start from the ring that reads 0 on the arm lying along the base line, then count on to the other arm."
      },
      {
        "misconceptionId": "G4-COORD:r5-C",
        "description": "Chose The decoration folds along both of the dashed lines.",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Treated the two dashed lines as a matching pair, because each of them joins corners that sit the same way round the shape, and tested neither fold.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-SYMLINE:r5-D",
        "description": "Chose The decoration folds along neither of the dashed lines.",
        "rootCause": "Lines of Symmetry Miscounted — Ruled out any fold line at all for a shape with a notch cut out of it, and so rejected both dashed lines without trying either.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A straight canal runs along the vertical mirror line shown in the picture, the grid line \\(6\\) steps across, on a village map that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(8\\) up. A banyan tree stands at the point T. The first number says how far across and the second how far up. The village plants a second tree so that the two trees are reflections of each other in the canal. Which pair tells where the new tree stands?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 292\" width=\"447\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 8; point T at (10, 4); a broken straight line labelled mirror line passes through (6, 0) and (6, 8).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 8; point T at (10, 4); a broken straight line labelled mirror line passes through (6, 0) and (6, 8).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"202\" y1=\"258\" x2=\"202\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"208\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-T\" cx=\"314\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(2\\)). Wrote the pair the other way round once the counting was done, naming the place \\(4\\) steps across and \\(2\\) steps up, when the across number must come first.",
        "misconceptionId": "G4-COORD:r6-A"
      },
      {
        "text": "(\\(4\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(4\\)). Took the canal's number away from the tree's across number, \\(10 − 6 = 4\\), and used that difference as the answer, but \\(4\\) is how far the tree stands from the canal, not where the new tree goes.",
        "misconceptionId": "G4-COORD:r6-B"
      },
      {
        "text": "(\\(6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(4\\)). Brought the new tree only as far as the canal bank, using the \\(4\\) steps once instead of twice, which would leave both trees the same distance from the canal only if one stood in the water.",
        "misconceptionId": "G4-INCOMPLETE:r6-C"
      },
      {
        "text": "(\\(2\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. T is \\(10 − 6 = 4\\) steps from the canal, so the new tree is \\(4\\) steps on the other side: \\(6 − 4 = 2\\) across, with \\(4\\) up, giving (\\(2\\), \\(4\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where a point lands when it is reflected in a vertical mirror line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:r6-A",
        "description": "Chose (\\(4\\), \\(2\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Wrote the pair the other way round once the counting was done, naming the place \\(4\\) steps across and \\(2\\) steps up, when the across number must come first.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:r6-B",
        "description": "Chose (\\(4\\), \\(4\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Took the canal's number away from the tree's across number, \\(10 − 6 = 4\\), and used that difference as the answer, but \\(4\\) is how far the tree stands from the canal, not where the new tree goes.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-C",
        "description": "Chose (\\(6\\), \\(4\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Brought the new tree only as far as the canal bank, using the \\(4\\) steps once instead of twice, which would leave both trees the same distance from the canal only if one stood in the water.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "On the park see-saw the plank is tilted and the middle post stands straight up from the ground. On the lower side, the opening between the plank and the post is more than a quarter turn, and it is not as much as a half turn. A quarter turn is \\(90\\) degrees and a half turn is \\(180\\) degrees. What type of angle is that opening?",
    "options": [
      {
        "text": "The opening between the plank and the post is acute",
        "correct": false,
        "feedback": "Chose acute. Compared the opening with the small slope of the tilted plank rather than with the \\(90\\) degrees of a quarter turn. Set against a quarter turn, the opening is the larger of the two.",
        "misconceptionId": "G4-ROTSYM:r7-A"
      },
      {
        "text": "The opening between the plank and the post is a right angle",
        "correct": false,
        "feedback": "Chose a right angle. Took the post standing straight up from the ground to mean that the opening beside it must be square as well. The question says the opening is more than a quarter turn, so it is more than \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:r7-B"
      },
      {
        "text": "The opening between the plank and the post is obtuse",
        "correct": true,
        "feedback": "Correct. The opening is past the \\(90\\) degrees of a quarter turn and short of the \\(180\\) degrees of a half turn, so it is obtuse."
      },
      {
        "text": "The opening between the plank and the post is a straight line",
        "correct": false,
        "feedback": "Chose a straight line. Read \"not as much as a half turn\" as reaching the half turn, so the plank and the post were taken to lie along one line. They are a long way from flat.",
        "misconceptionId": "G4-ROTSYM:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the type of an angle from a description of how far something has been opened.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:r7-A",
        "description": "Chose The opening between the plank and the post is acute",
        "rootCause": "Order of Rotational Symmetry Miscounted — Compared the opening with the small slope of the tilted plank rather than with the \\(90\\) degrees of a quarter turn.",
        "remediation": "Set against a quarter turn, the opening is the larger of the two."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r7-B",
        "description": "Chose The opening between the plank and the post is a right angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Took the post standing straight up from the ground to mean that the opening beside it must be square as well.",
        "remediation": "The question says the opening is more than a quarter turn, so it is more than \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ROTSYM:r7-D",
        "description": "Chose The opening between the plank and the post is a straight line",
        "rootCause": "Order of Rotational Symmetry Miscounted — Read \"not as much as a half turn\" as reaching the half turn, so the plank and the post were taken to lie along one line.",
        "remediation": "They are a long way from flat."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "The picture shows one tile from the pattern on a kitchen wall, and every side of the tile is the same length. The arc at the centre of the tile marks the turn that carries one corner of the tile round onto the corner next to it, and the tile covers its own outline exactly after that turn. Counting the position the tile is laid in, in how many positions does the shape shown cover its own outline in one full turn?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.785 305.385\" width=\"305.785\" height=\"305.385\" role=\"img\" aria-label=\"A polygon ABCD with four sides; a dot at the centre marked O, with a dashed line from O to B and another to C and an arc between them marked 90.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCD with four sides; a dot at the centre marked O, with a dashed line from O to B and another to C and an arc between them marked 90.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"74.892,230.692 230.892,230.692 230.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"152.892\" y1=\"152.692\" x2=\"230.892\" y2=\"230.692\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"152.892\" y1=\"152.692\" x2=\"230.892\" y2=\"74.692\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 163.923 163.723 A 15.6 15.6 0 0 0 163.923 141.662\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2.4\"/>\n<circle class=\"rot-centre\" cx=\"152.892\" cy=\"152.692\" r=\"3.5\" fill=\"#1d2a3a\"/>\n<text class=\"rot-label\" x=\"185.392\" y=\"152.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">90</text>\n<text class=\"vertex\" x=\"139.892\" y=\"152.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"65.7\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.085\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"240.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) positions",
        "correct": true,
        "feedback": "Correct. The marked turn carries each corner onto the next corner, and the tile has four equal sides, so four such turns bring it back round and it covers its own outline in \\(4\\) positions."
      },
      {
        "text": "\\(8\\) positions",
        "correct": false,
        "feedback": "Chose \\(8\\) positions. Counted the matching positions once for turning the tile to the right and once again for turning it to the left, as though the two ways round brought the tile to different places; the same positions are met whichever way the tile is turned.",
        "misconceptionId": "G4-ROTSYM:r8-B"
      },
      {
        "text": "\\(5\\) positions",
        "correct": false,
        "feedback": "Chose \\(5\\) positions. Ticked the tile at each of the four quarter turns that make up the full turn and then added the position it is laid in, so that position went into the count twice, once at the start and once when the full turn brought the tile back to it.",
        "misconceptionId": "G4-ROTSYM:r8-C"
      },
      {
        "text": "\\(16\\) positions",
        "correct": false,
        "feedback": "Chose \\(16\\) positions. Ticked a position for each of the tile's four corners at each of the four quarter turns, making four fours, although all four corners arrive at once, so one position is reached at each quarter turn and not four.",
        "misconceptionId": "G4-ROTSYM:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the positions in which a regular shape fits onto its own outline in one full turn.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:r8-B",
        "description": "Chose \\(8\\) positions",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the matching positions once for turning the tile to the right and once again for turning it to the left, as though the two ways round brought the tile to different places; the same positions are met whichever way the tile is turned.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r8-C",
        "description": "Chose \\(5\\) positions",
        "rootCause": "Order of Rotational Symmetry Miscounted — Ticked the tile at each of the four quarter turns that make up the full turn and then added the position it is laid in, so that position went into the count twice, once at the start and once when the full turn brought the tile back to it.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r8-D",
        "description": "Chose \\(16\\) positions",
        "rootCause": "Order of Rotational Symmetry Miscounted — Ticked a position for each of the tile's four corners at each of the four quarter turns, making four fours, although all four corners arrive at once, so one position is reached at each quarter turn and not four.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Sneha's folding chair has a straight metal bar under its seat, and the chair's back is joined to the middle of that bar. On one side of the joint the angle between the chair's back and the bar is \\(145\\) degrees, and the angle between the back and the bar on the other side is called \\(x\\). Angles that lie together on a straight line add up to \\(180\\) degrees. How big is the angle \\(x\\)?",
    "options": [
      {
        "text": "\\(145\\) degrees",
        "correct": false,
        "feedback": "Chose \\(145\\) degrees. Copied the angle the stem gives, taking two angles on a straight line to be equal whatever their size. They match only when both are right angles, and here \\(180\\) take away \\(145\\) leaves \\(35\\).",
        "misconceptionId": "G4-ANGLELINE:r9-A"
      },
      {
        "text": "\\(30\\) degrees",
        "correct": false,
        "feedback": "Chose \\(30\\) degrees. Counted on from \\(145\\) degrees to \\(180\\) degrees in tens and stopped at \\(175\\), counting three tens. The last step up to \\(180\\) is only \\(5\\) degrees, so the three tens and that \\(5\\) make \\(35\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:r9-B"
      },
      {
        "text": "\\(35\\) degrees",
        "correct": true,
        "feedback": "Correct. The bar is straight, so the two angles make \\(180\\) degrees, and \\(180\\) take away \\(145\\) leaves \\(35\\) degrees."
      },
      {
        "text": "\\(40\\) degrees",
        "correct": false,
        "feedback": "Chose \\(40\\) degrees. Took only the tens of the back's angle off the bar, working \\(180\\) take away \\(140\\) and leaving the \\(5\\) degrees out. The whole \\(145\\) degrees comes off, which leaves \\(35\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing angle on a straight line when the other angle of the pair is given.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:r9-A",
        "description": "Chose \\(145\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Copied the angle the stem gives, taking two angles on a straight line to be equal whatever their size.",
        "remediation": "They match only when both are right angles, and here \\(180\\) take away \\(145\\) leaves \\(35\\)."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r9-B",
        "description": "Chose \\(30\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Counted on from \\(145\\) degrees to \\(180\\) degrees in tens and stopped at \\(175\\), counting three tens.",
        "remediation": "The last step up to \\(180\\) is only \\(5\\) degrees, so the three tens and that \\(5\\) make \\(35\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r9-D",
        "description": "Chose \\(40\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took only the tens of the back's angle off the bar, working \\(180\\) take away \\(140\\) and leaving the \\(5\\) degrees out.",
        "remediation": "The whole \\(145\\) degrees comes off, which leaves \\(35\\) degrees."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a classroom seating plan on a grid, with the door corner at the bottom left. Aarav sits at point E and Zoya sits at point F, and the two seats are in the same column. The first number says how far across and the second how far up. How many steps is it along the grid line from Aarav's seat to Zoya's seat?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 307 376\" width=\"307\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 7 and up from 0 to 11; point E at (3, 2); point F at (3, 10).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 7 and up from 0 to 11; point E at (3, 2); point F at (3, 10).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"342\" x2=\"242\" y2=\"342\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,342 239,337 239,347\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"352\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"362\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"origin\" x=\"29\" y=\"357\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"118\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"304\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n<circle class=\"pt\" id=\"pt-F\" cx=\"118\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">F</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(9\\) steps up",
        "correct": false,
        "feedback": "Chose \\(9\\) steps up. Counted the grid lines from Aarav's line to Zoya's line with Aarav's own line counted in, which gives one line more than the number of steps.",
        "misconceptionId": "G4-GRIDCOUNT:r10-A"
      },
      {
        "text": "\\(8\\) steps up",
        "correct": true,
        "feedback": "Correct. The two seats share the across number \\(3\\), so the gap is \\(10 − 2 = 8\\) steps up."
      },
      {
        "text": "\\(10\\) steps up",
        "correct": false,
        "feedback": "Chose \\(10\\) steps up. Counted from the bottom line of the grid all the way up to Zoya's seat, so the part below Aarav's seat was counted too.",
        "misconceptionId": "G4-COUNT:r10-C"
      },
      {
        "text": "\\(7\\) steps up",
        "correct": false,
        "feedback": "Chose \\(7\\) steps up. Started the count on the line above Aarav's seat, which leaves out the very first step of the journey.",
        "misconceptionId": "G4-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many steps apart two points in the same column are.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:r10-A",
        "description": "Chose \\(9\\) steps up",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines from Aarav's line to Zoya's line with Aarav's own line counted in, which gives one line more than the number of steps.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-COUNT:r10-C",
        "description": "Chose \\(10\\) steps up",
        "rootCause": "Counting Off-By-One — Counted from the bottom line of the grid all the way up to Zoya's seat, so the part below Aarav's seat was counted too.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r10-D",
        "description": "Chose \\(7\\) steps up",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Started the count on the line above Aarav's seat, which leaves out the very first step of the journey.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Sneha cuts a square kolam tile ABCD, whose corners are named in order round the edge and whose four sides are all the same length. The one dashed line shown on the tile in the picture is a line of symmetry. How many more lines of symmetry does the tile have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.785 322.8\" width=\"305.785\" height=\"322.8\" role=\"img\" aria-label=\"A square ABCD with four sides; a dashed line through the midpoint of AB and the midpoint of CD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A square ABCD with four sides; a dashed line through the midpoint of AB and the midpoint of CD.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"74.892,239.4 230.892,239.4 230.892,83.4 74.892,83.4\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"152.892\" y1=\"262.8\" x2=\"152.892\" y2=\"60\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"248.592\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.085\" y=\"248.592\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"240.085\" y=\"74.208\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"74.208\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "The tile has \\(1\\) more line of symmetry.",
        "correct": false,
        "feedback": "Chose \\(1\\) more line. Allowed the second middle line of the square as the only remaining fold, and left out both of the folds that run from one corner to the opposite corner.",
        "misconceptionId": "G4-SYMLINE:r11-A"
      },
      {
        "text": "The tile has \\(2\\) more lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(2\\) more lines. Counted the two folds joining opposite corners and stopped there, taking the dashed line shown to stand for both of the middle folds at once.",
        "misconceptionId": "G4-SYMLINE:r11-B"
      },
      {
        "text": "The tile has \\(4\\) more lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(4\\) more lines. Gave the square's full count of four folds as the answer without taking away the one that the kolam already carries.",
        "misconceptionId": "G4-SYMLINE:r11-C"
      },
      {
        "text": "The tile has \\(3\\) more lines of symmetry.",
        "correct": true,
        "feedback": "Correct. A square folds along two middle lines and two corner to corner lines, which is \\(4\\) in all, and one is already on the kolam, so \\(4 − 1 = 3\\) are left."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out how many lines of symmetry a shape has left once one of them is already marked on it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:r11-A",
        "description": "Chose The tile has \\(1\\) more line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Allowed the second middle line of the square as the only remaining fold, and left out both of the folds that run from one corner to the opposite corner.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r11-B",
        "description": "Chose The tile has \\(2\\) more lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted the two folds joining opposite corners and stopped there, taking the dashed line shown to stand for both of the middle folds at once.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r11-C",
        "description": "Chose The tile has \\(4\\) more lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Gave the square's full count of four folds as the answer without taking away the one that the kolam already carries.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A workshop floor grid runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(8\\) up, and a strip of tape lies along the vertical mirror line shown in the picture, the grid line \\(4\\) steps across. A robot toy waits at the point \\(V\\). The first number says how far across and the second how far up. At which pair is the matching place on the other side of the tape?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 292\" width=\"391\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 8; point V at (1, 3); a broken straight line labelled mirror line passes through (4, 0) and (4, 8).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 8; point V at (1, 3); a broken straight line labelled mirror line passes through (4, 0) and (4, 8).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"326\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,258 323,253 323,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"146\" y1=\"258\" x2=\"146\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"152\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-V\" cx=\"62\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">V</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(7\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. \\(V\\) is \\(4 − 1 = 3\\) steps from the tape, so the matching place is \\(3\\) steps beyond it: \\(4 + 3 = 7\\) across, with \\(3\\) up, giving (\\(7\\), \\(3\\))."
      },
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(3\\)). Stopped the robot on the tape itself, having counted the \\(3\\) steps up to the tape and no further, so the robot would be standing on the mirror line rather than across from it.",
        "misconceptionId": "G4-REFLECT:r12-B"
      },
      {
        "text": "(\\(8\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(3\\)). Counted the \\(4\\) grid squares between the robot and the tape instead of the \\(3\\) steps along the grid lines, so the matching place came out one grid line too far to the right.",
        "misconceptionId": "G4-GRIDCOUNT:r12-C"
      },
      {
        "text": "(\\(3\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(7\\)). Swapped the two numbers over when writing the pair, giving \\(3\\) steps across and \\(7\\) steps up, although the first number of a pair always tells how far across.",
        "misconceptionId": "G4-COORD:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflecting a dot in a vertical mirror line and counting the same distance on the other side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:r12-B",
        "description": "Chose (\\(4\\), \\(3\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Stopped the robot on the tape itself, having counted the \\(3\\) steps up to the tape and no further, so the robot would be standing on the mirror line rather than across from it.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:r12-C",
        "description": "Chose (\\(8\\), \\(3\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the \\(4\\) grid squares between the robot and the tape instead of the \\(3\\) steps along the grid lines, so the matching place came out one grid line too far to the right.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-COORD:r12-D",
        "description": "Chose (\\(3\\), \\(7\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Swapped the two numbers over when writing the pair, giving \\(3\\) steps across and \\(7\\) steps up, although the first number of a pair always tells how far across.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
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
  title: "Angles, Symmetry and Position — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Angle types and estimating, measuring angles and angles on a line, line symmetry, rotational symmetry and regular polygons, coordinates, and reflection and translation — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: angle types and estimating, measuring angles and angles on a straight line, line symmetry, rotational symmetry and regular polygons, coordinates, and reflection and translation with mixed problems. Write your working on paper before you choose. Many questions have a picture to look at, and the rest are described in words. Angles are written in degrees, for example 65 degrees, and a position on a grid is written as a pair such as (3, 4): the first number says how far across and the second how far up.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
