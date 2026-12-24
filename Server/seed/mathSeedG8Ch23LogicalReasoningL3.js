// Logical Reasoning — Grade 8, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch23-logical-reasoning-level-3.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch23LogicalReasoningL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-23-logical-reasoning";
const CHAPTER_NAME = "Logical Reasoning";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Series and operations",
  "C2": "Coding, decoding and classification",
  "C3": "Relations, direction and rank",
  "C4": "Figure series and odd figure out",
  "C5": "Mirror and water images, dice and cubes",
  "C6": "Synthesis of reasoning ideas"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "A pupil writes a series in which every term is a square number with the same number added. What is the 9th term? Terms: \\(10\\), \\(13\\), \\(18\\), \\(25\\), \\(34\\), \\(45\\)",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Took \\(9\\) squared as \\(9 × 2 = 18\\) and then added the constant \\(9\\). Nine squared is \\(9 × 9 = 81\\), so the 9th term is \\(81 + 9 = 90\\).",
        "misconceptionId": "G8-OTHER:w1-A"
      },
      {
        "text": "\\(81\\)",
        "correct": false,
        "feedback": "Chose \\(81\\). Gave \\(9\\) squared, \\(81\\), and left out the constant. The constant is \\(9\\), since the 1st term is \\(10 = 1 + 9\\), so the 9th term is \\(81 + 9 = 90\\).",
        "misconceptionId": "G8-INCOMPLETE:w1-B"
      },
      {
        "text": "\\(90\\)",
        "correct": true,
        "feedback": "Correct. The 1st term is \\(10 = 1 + 9\\), so the constant is \\(9\\) and the 9th term is \\(9 × 9 + 9 = 81 + 9 = 90\\)."
      },
      {
        "text": "\\(109\\)",
        "correct": false,
        "feedback": "Chose \\(109\\). Used the next term number, \\(10\\), for the square, \\(10 × 10 = 100\\), and added \\(9\\) to get \\(109\\). The 9th term squares \\(9\\), so it is \\(81 + 9 = 90\\).",
        "misconceptionId": "G8-SQUARE:w1-D"
      }
    ],
    "retryHint": "Write the first term as a square plus a number, find that number, and then put the term number into the same pattern.",
    "backward": "Stage 9 Chapter 2, substituting a number for a letter in an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w1-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took \\(9\\) squared as \\(9 × 2 = 18\\) and then added the constant \\(9\\).",
        "remediation": "Nine squared is \\(9 × 9 = 81\\), so the 9th term is \\(81 + 9 = 90\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w1-B",
        "description": "Chose \\(81\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave \\(9\\) squared, \\(81\\), and left out the constant.",
        "remediation": "The constant is \\(9\\), since the 1st term is \\(10 = 1 + 9\\), so the 9th term is \\(81 + 9 = 90\\)."
      },
      {
        "misconceptionId": "G8-SQUARE:w1-D",
        "description": "Chose \\(109\\)",
        "rootCause": "Square Number Confused — Used the next term number, \\(10\\), for the square, \\(10 × 10 = 100\\), and added \\(9\\) to get \\(109\\).",
        "remediation": "The 9th term squares \\(9\\), so it is \\(81 + 9 = 90\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Some made-up letters were written in the code that the example shows. Which letters does the code ZSOY stand for? Code: BIN = FMR",
    "options": [
      {
        "text": "DWSC",
        "correct": false,
        "feedback": "Chose DWSC. Moved each letter \\(4\\) places on again instead of back, so Z became D; decoding undoes the code, so each letter moves \\(4\\) places back and Z becomes \\(V\\).",
        "misconceptionId": "G8-WORKBACK:w2-A"
      },
      {
        "text": "AHLB",
        "correct": false,
        "feedback": "Chose AHLB. Treated the code as a swap of A with Z, B with Y and so on; B goes to F in the example, which is not its partner, so the code is a shift of \\(4\\) and not a swap.",
        "misconceptionId": "G8-SWAP:w2-B"
      },
      {
        "text": "WPLV",
        "correct": false,
        "feedback": "Chose WPLV. Moved each letter only \\(3\\) places back, so Z became W; the example shows \\(4\\) places, since B to F passes C, D and E, so Z goes back to \\(V\\).",
        "misconceptionId": "G8-WORKBACK:w2-C"
      },
      {
        "text": "VOKU",
        "correct": true,
        "feedback": "Correct. B to F shows each letter moved \\(4\\) places on, so decoding moves each letter \\(4\\) places back: Z to \\(V\\), S to O, O to K and Y to U, giving VOKU."
      }
    ],
    "retryHint": "First count the places from a plain letter to its coded letter in the example, then move each letter of the new code back by that many.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers decoding a letter-shift code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w2-A",
        "description": "Chose DWSC",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved each letter \\(4\\) places on again instead of back, so Z became D; decoding undoes the code, so each letter moves \\(4\\) places back and Z becomes \\(V\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-SWAP:w2-B",
        "description": "Chose AHLB",
        "rootCause": "Values Swapped (Order Confused) — Treated the code as a swap of A with Z, B with Y and so on; B goes to F in the example, which is not its partner, so the code is a shift of \\(4\\) and not a swap.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-WORKBACK:w2-C",
        "description": "Chose WPLV",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved each letter only \\(3\\) places back, so Z became W; the example shows \\(4\\) places, since B to F passes C, D and E, so Z goes back to \\(V\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "A boat sails \\(24\\) km east, then \\(14\\) km north, then \\(4\\) km south. How far from its starting point is the boat now, in a straight line?",
    "options": [
      {
        "text": "\\(26\\) km",
        "correct": true,
        "feedback": "Correct. The boat is \\(14 − 4 = 10\\) km north and \\(24\\) km east of its start. \\(24 × 24 = 576\\), \\(10 × 10 = 100\\) and \\(576 + 100 = 676\\), and \\(26 × 26 = 676\\), so \\(26\\) km."
      },
      {
        "text": "\\(34\\) km",
        "correct": false,
        "feedback": "Chose \\(34\\) km. Added the two net distances, \\(24 + 10 = 34\\), as if the boat went round the corner. The straight line across the corner is shorter.",
        "misconceptionId": "G8-ROUND:w3-B"
      },
      {
        "text": "\\(42\\) km",
        "correct": false,
        "feedback": "Chose \\(42\\) km. Added every leg, \\(24 + 14 + 4 = 42\\), which is the distance sailed and not the straight-line distance.",
        "misconceptionId": "G8-PATHS:w3-C"
      },
      {
        "text": "\\(10\\) km",
        "correct": false,
        "feedback": "Chose \\(10\\) km. Found only the net north distance, \\(14 − 4 = 10\\), and left out the \\(24\\) km east. The boat is also \\(24\\) km east of where it began.",
        "misconceptionId": "G8-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Work out how far east and how far north the boat is from its start, then use the right-angled triangle those two distances make.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROUND:w3-B",
        "description": "Chose \\(34\\) km",
        "rootCause": "Rounding or Significant Figures Error — Added the two net distances, \\(24 + 10 = 34\\), as if the boat went round the corner.",
        "remediation": "The straight line across the corner is shorter."
      },
      {
        "misconceptionId": "G8-PATHS:w3-C",
        "description": "Chose \\(42\\) km",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Added every leg, \\(24 + 14 + 4 = 42\\), which is the distance sailed and not the straight-line distance.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-D",
        "description": "Chose \\(10\\) km",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the net north distance, \\(14 − 4 = 10\\), and left out the \\(24\\) km east.",
        "remediation": "The boat is also \\(24\\) km east of where it began."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, the cards in a row follow one pattern. Which card goes where the question mark is?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 570 100\" width=\"570\" height=\"100\" role=\"img\" aria-label=\"A row of 6 figures, from left to right: figure 1 is a square, unshaded, 2 dots (top left, top right); figure 2 is a circle, unshaded, 2 dots (top left, top right); figure 3 is a square, unshaded, 2 dots (top left, top right); figure 4 is a circle, unshaded, 2 dots (top left, top right); figure 5 is a square, unshaded, 2 dots (top left, top right); figure 6 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 6 figures, from left to right: figure 1 is a square, unshaded, 2 dots (top left, top right); figure 2 is a circle, unshaded, 2 dots (top left, top right); figure 3 is a square, unshaded, 2 dots (top left, top right); figure 4 is a circle, unshaded, 2 dots (top left, top right); figure 5 is a square, unshaded, 2 dots (top left, top right); figure 6 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"square\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,28 72,28 72,72 28,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"20\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"80\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"144\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"square\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"216,28 260,28 260,72 216,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"208\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"268\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"332\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"dot\" cx=\"302\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"362\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"square\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"404,28 448,28 448,72 404,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"396\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"456\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"5\" data-mark=\"1\">\n<rect class=\"frame\" x=\"478\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"520.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "a square with \\(2\\) dots (top left, top right)",
        "correct": false,
        "feedback": "Chose a square with \\(2\\) dots (top left, top right). Gave the shape just shown again, a square. The two shapes take turns, so after a square comes the circle.",
        "misconceptionId": "G8-WORKBACK:w4-A"
      },
      {
        "text": "a circle with \\(2\\) dots (top left, top right)",
        "correct": true,
        "feedback": "Correct. The shapes go square, circle, square, circle, square, so the next is a circle, and every card in the row has \\(2\\) dots."
      },
      {
        "text": "a circle with \\(1\\) dot (top left)",
        "correct": false,
        "feedback": "Chose a circle with \\(1\\) dot (top left). Picked the circle but gave it \\(1\\) dot. Every card in the row has \\(2\\) dots, so the circle has \\(2\\) dots too.",
        "misconceptionId": "G8-OVERLAP:w4-C"
      },
      {
        "text": "a circle with \\(3\\) dots (top left, top right, bottom right)",
        "correct": false,
        "feedback": "Chose a circle with \\(3\\) dots (top left, top right, bottom right). Picked the circle but gave it \\(3\\) dots. Every card in the row has \\(2\\) dots, so the circle has \\(2\\) dots too.",
        "misconceptionId": "G8-OVERLAP:w4-D"
      }
    ],
    "retryHint": "Say which shape is on each card and how many dots it has, then see how the shapes change along the row.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w4-A",
        "description": "Chose a square with \\(2\\) dots (top left, top right)",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the shape just shown again, a square.",
        "remediation": "The two shapes take turns, so after a square comes the circle."
      },
      {
        "misconceptionId": "G8-OVERLAP:w4-C",
        "description": "Chose a circle with \\(1\\) dot (top left)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Picked the circle but gave it \\(1\\) dot.",
        "remediation": "Every card in the row has \\(2\\) dots, so the circle has \\(2\\) dots too."
      },
      {
        "misconceptionId": "G8-OVERLAP:w4-D",
        "description": "Chose a circle with \\(3\\) dots (top left, top right, bottom right)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Picked the circle but gave it \\(3\\) dots.",
        "remediation": "Every card in the row has \\(2\\) dots, so the circle has \\(2\\) dots too."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "A name is written on a door and seen in a vertical mirror opposite it. Which panel in the figure shows the name as the mirror shows it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 194\" width=\"424\" height=\"194\" role=\"img\" aria-label=\"4 separate panels labelled A to D, each a dot-matrix picture in its own orientation: A is built from CHAIR; B is built from RIAHC; C is built from CHAIR; D is built from CHAIR.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror_options\" data-pitch=\"6\" data-n=\"4\">\n<title>4 separate panels labelled A to D, each a dot-matrix picture in its own orientation: A is built from CHAIR; B is built from RIAHC; C is built from CHAIR; D is built from CHAIR.</title>\n<g class=\"option\" data-i=\"0\" data-x=\"22\" data-y=\"22\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"14\" width=\"190\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"109\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">A</text>\n<g class=\"option\" data-i=\"1\" data-x=\"228\" data-y=\"22\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"frame\" x=\"220\" y=\"14\" width=\"190\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"342.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"354.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"342.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"354.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"315\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">B</text>\n<g class=\"option\" data-i=\"2\" data-x=\"22\" data-y=\"108\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"100\" width=\"190\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"109\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">C</text>\n<g class=\"option\" data-i=\"3\" data-x=\"228\" data-y=\"108\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"frame\" x=\"220\" y=\"100\" width=\"190\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"342.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"354.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"315\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Panel A",
        "correct": false,
        "feedback": "Chose Panel A. This panel has the word upside down but not back to front, which is what water does, not a mirror. The panel that matches the flip is Panel C.",
        "misconceptionId": "G8-CLUEREV:w5-A"
      },
      {
        "text": "Panel B",
        "correct": false,
        "feedback": "Chose Panel B. This panel has every letter turned round but the first letter still first, and a mirror also puts the last letter first. The panel that matches the flip is Panel C.",
        "misconceptionId": "G8-ROUND:w5-B"
      },
      {
        "text": "Panel C",
        "correct": true,
        "feedback": "Correct. A vertical mirror flips the word left to right, so the last letter comes first and every letter faces the other way, which is Panel C."
      },
      {
        "text": "Panel D",
        "correct": false,
        "feedback": "Chose Panel D. This panel shows the word upside down and back to front together, a half turn, and a mirror does not do that. The panel that matches the flip is Panel C.",
        "misconceptionId": "G8-CLUEREV:w5-D"
      }
    ],
    "retryHint": "Picture the name in a real mirror: which letter is nearest the mirror, and which way does each letter face?",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:w5-A",
        "description": "Chose Panel A",
        "rootCause": "Clue Reversed or Left Out (Deduction) — This panel has the word upside down but not back to front, which is what water does, not a mirror.",
        "remediation": "The panel that matches the flip is Panel C."
      },
      {
        "misconceptionId": "G8-ROUND:w5-B",
        "description": "Chose Panel B",
        "rootCause": "Rounding or Significant Figures Error — This panel has every letter turned round but the first letter still first, and a mirror also puts the last letter first.",
        "remediation": "The panel that matches the flip is Panel C."
      },
      {
        "misconceptionId": "G8-CLUEREV:w5-D",
        "description": "Chose Panel D",
        "rootCause": "Clue Reversed or Left Out (Deduction) — This panel shows the word upside down and back to front together, a half turn, and a mirror does not do that.",
        "remediation": "The panel that matches the flip is Panel C."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A tag reads HNTZ. It was made from a real word by the code below, and the alphabet places of the real word go up by the same amount each time. What is the 7th term of that series? Code: each letter of the real word moves \\(3\\) places on",
    "options": [
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Skipped the decoding and used the tag’s own places \\(8\\), \\(14\\), \\(20\\), \\(26\\), so \\(8 + 6 × 6 = 44\\). The real word is \\(3\\) places back and starts at \\(5\\), so the 7th term is \\(41\\).",
        "misconceptionId": "G8-WORKBACK:w6-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Gave the number of the term instead of its value. The 7th term is \\(5 + 6 × 6 = 41\\).",
        "misconceptionId": "G8-WRONGOP:w6-B"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Gave the last decoded place, \\(23\\), which is the 4th term. The 7th term takes three more steps of \\(6\\): \\(23 + 18 = 41\\).",
        "misconceptionId": "G8-STEPCOUNT:w6-C"
      },
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. Moving each letter \\(3\\) places back gives EKQW, with places \\(5\\), \\(11\\), \\(17\\), \\(23\\), which go up by \\(6\\). The 7th term is \\(5 + 6 × 6 = 41\\)."
      }
    ],
    "retryHint": "Move each letter back by the amount in the Code line, write the alphabet places, find the step and continue to the 7th place.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers letter-shift codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w6-A",
        "description": "Chose \\(44\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Skipped the decoding and used the tag’s own places \\(8\\), \\(14\\), \\(20\\), \\(26\\), so \\(8 + 6 × 6 = 44\\).",
        "remediation": "The real word is \\(3\\) places back and starts at \\(5\\), so the 7th term is \\(41\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w6-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Gave the number of the term instead of its value.",
        "remediation": "The 7th term is \\(5 + 6 × 6 = 41\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:w6-C",
        "description": "Chose \\(23\\)",
        "rootCause": "Counting Pattern Step Misapplied — Gave the last decoded place, \\(23\\), which is the 4th term.",
        "remediation": "The 7th term takes three more steps of \\(6\\): \\(23 + 18 = 41\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Read the two statements. What is W to X? Given: Z is the sister of X. Given: W is the son of Z.",
    "options": [
      {
        "text": "nephew",
        "correct": true,
        "feedback": "Correct. Z is the sister of X, and W is the son of Z, so W is the son of X's sister, which makes W the nephew of X."
      },
      {
        "text": "son",
        "correct": false,
        "feedback": "Chose son. Read the son of X's sister as X's own son. W is the child of Z, and Z is only the sister of X, so W is a nephew.",
        "misconceptionId": "G8-INCOMPLETE:w7-B"
      },
      {
        "text": "cousin",
        "correct": false,
        "feedback": "Chose cousin. Placed W in X's own generation. W is the child of X's sister, so W is one generation below X.",
        "misconceptionId": "G8-OTHER:w7-C"
      },
      {
        "text": "brother",
        "correct": false,
        "feedback": "Chose brother. Joined W to X as children of one family. W is the son of Z, so W belongs to Z's family line, one step below X.",
        "misconceptionId": "G8-STEPCOUNT:w7-D"
      }
    ],
    "retryHint": "Write who is the child of whom, then compare the generation of W with the generation of X.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w7-B",
        "description": "Chose son",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the son of X's sister as X's own son.",
        "remediation": "W is the child of Z, and Z is only the sister of X, so W is a nephew."
      },
      {
        "misconceptionId": "G8-OTHER:w7-C",
        "description": "Chose cousin",
        "rootCause": "Not Yet Grouped (Grade 8) — Placed W in X's own generation.",
        "remediation": "W is the child of X's sister, so W is one generation below X."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:w7-D",
        "description": "Chose brother",
        "rootCause": "Counting Pattern Step Misapplied — Joined W to X as children of one family.",
        "remediation": "W is the son of Z, so W belongs to Z's family line, one step below X."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Five children M, N, P, Q and R sit on a bench of \\(10\\) seats at the places shown, counted from the left, and S sits in the next seat of the series. Who sits 2nd from the right end? Terms: \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(8\\)",
    "options": [
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Counted \\(10 − 2 = 8\\) and named the child at seat \\(8\\), R. The 2nd from the right end is seat \\(10 − 2 + 1 = 9\\), which is S.",
        "misconceptionId": "G8-COUNT:w8-A"
      },
      {
        "text": "S",
        "correct": true,
        "feedback": "Correct. The seats go up by \\(1\\) and \\(2\\) in turn, so S sits at \\(8 + 1 = 9\\) from the left. On a bench of \\(10\\), the 2nd from the right is seat \\(10 − 2 + 1 = 9\\), which is S."
      },
      {
        "text": "M",
        "correct": false,
        "feedback": "Chose M. Counted 2nd from the left, which is seat \\(2\\) and M. The question counts from the right: seat \\(10 − 2 + 1 = 9\\), which is S.",
        "misconceptionId": "G8-COUNT:w8-C"
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Took the 2nd name from the right in the list M, N, P, Q, R, which ignores S and the empty seats. The 2nd from the right end is seat \\(9\\), which is S.",
        "misconceptionId": "G8-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Find the next seat of the series, then count the seats from the right end of the bench to the child who sits there.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a rank in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w8-A",
        "description": "Chose R",
        "rootCause": "Counting Off-By-One — Counted \\(10 − 2 = 8\\) and named the child at seat \\(8\\), R.",
        "remediation": "The 2nd from the right end is seat \\(10 − 2 + 1 = 9\\), which is S."
      },
      {
        "misconceptionId": "G8-COUNT:w8-C",
        "description": "Chose M",
        "rootCause": "Counting Off-By-One — Counted 2nd from the left, which is seat \\(2\\) and M.",
        "remediation": "The question counts from the right: seat \\(10 − 2 + 1 = 9\\), which is S."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w8-D",
        "description": "Chose Q",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the 2nd name from the right in the list M, N, P, Q, R, which ignores S and the empty seats.",
        "remediation": "The 2nd from the right end is seat \\(9\\), which is S."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "The letters of a series that rises by equal steps have been written in a code. What is the next letter of the plain series? Code: each letter moves \\(3\\) places on Given: G, K, O, S",
    "options": [
      {
        "text": "W",
        "correct": false,
        "feedback": "Chose W. Continued the coded letters, G, K, O, S, by the same step and named W. That letter is still in code; moving it back \\(3\\) places gives T, the next plain letter.",
        "misconceptionId": "G8-STEPCOUNT:d1-A"
      },
      {
        "text": "T",
        "correct": true,
        "feedback": "Correct. Moving each coded letter back \\(3\\) places gives D, H, L, P. The positions \\(4\\), \\(8\\), \\(12\\), \\(16\\) rise by \\(4\\), so the next position is \\(20\\), which is T."
      },
      {
        "text": "Z",
        "correct": false,
        "feedback": "Chose Z. Decoded the wrong way, moving each coded letter on \\(3\\) more places instead of back \\(3\\), so the series ran J, N, R, \\(V\\) and the next letter was Z. Moving back \\(3\\) places gives D, H, L, P, and the next plain letter is T.",
        "misconceptionId": "G8-WORKBACK:d1-C"
      },
      {
        "text": "S",
        "correct": false,
        "feedback": "Chose S. Named the last coded letter, S, which is one place before the answer in the alphabet. The plain letters are D, H, L, P, and the next position is \\(16 + 4 = 20\\), which is T.",
        "misconceptionId": "G8-OTHER:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a letter series written in a shift code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:d1-A",
        "description": "Chose W",
        "rootCause": "Counting Pattern Step Misapplied — Continued the coded letters, G, K, O, S, by the same step and named W.",
        "remediation": "That letter is still in code; moving it back \\(3\\) places gives T, the next plain letter."
      },
      {
        "misconceptionId": "G8-WORKBACK:d1-C",
        "description": "Chose Z",
        "rootCause": "Inverse Operation Not Used When Working Back — Decoded the wrong way, moving each coded letter on \\(3\\) more places instead of back \\(3\\), so the series ran J, N, R, \\(V\\) and the next letter was Z.",
        "remediation": "Moving back \\(3\\) places gives D, H, L, P, and the next plain letter is T."
      },
      {
        "misconceptionId": "G8-OTHER:d1-D",
        "description": "Chose S",
        "rootCause": "Not Yet Grouped (Grade 8) — Named the last coded letter, S, which is one place before the answer in the alphabet.",
        "remediation": "The plain letters are D, H, L, P, and the next position is \\(16 + 4 = 20\\), which is T."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Six pupils stand in a row. Each holds a card with a letter written as its place in the alphabet, with A as \\(1\\). Which letter does the pupil 3rd from the right hold? Given: The card numbers go up by the same amount from left to right. Given: The 2nd pupil from the left holds \\(7\\). Given: The 5th pupil from the left holds \\(19\\).",
    "options": [
      {
        "text": "O",
        "correct": true,
        "feedback": "Correct. From the 2nd card to the 5th card there are \\(3\\) steps and the number rises by \\(12\\), so each step is \\(4\\) and the cards are \\(3\\), \\(7\\), \\(11\\), \\(15\\), \\(19\\), \\(23\\). In a row of \\(6\\), the 3rd from the right is the 4th from the left, which holds \\(15\\), the 15th letter, O."
      },
      {
        "text": "K",
        "correct": false,
        "feedback": "Chose K. Counted the pupil 3rd from the left instead of 3rd from the right, who holds \\(11\\); in a row of \\(6\\) the 3rd from the right is the 4th from the left, who holds \\(15\\), the letter O.",
        "misconceptionId": "G8-COUNT:d2-B"
      },
      {
        "text": "S",
        "correct": false,
        "feedback": "Chose S. Shared the rise of \\(12\\) over \\(2\\) places instead of the \\(3\\) steps from the 2nd card to the 5th, so each step came out as \\(6\\) and the 4th card as \\(19\\); there are \\(3\\) steps, so each is \\(4\\) and the 4th card is \\(15\\).",
        "misconceptionId": "G8-WRONGOP:d2-C"
      },
      {
        "text": "P",
        "correct": false,
        "feedback": "Chose P. Found the right card, \\(15\\), and then started the count at A as \\(0\\), so \\(15\\) named the letter after the right one; A is the 1st letter, so the 15th letter is O.",
        "misconceptionId": "G8-OTHER:d2-D"
      }
    ],
    "backward": "Chapter E2, number patterns; extended here beyond Stage 9 to a number series that codes letters held in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d2-B",
        "description": "Chose K",
        "rootCause": "Counting Off-By-One — Counted the pupil 3rd from the left instead of 3rd from the right, who holds \\(11\\); in a row of \\(6\\) the 3rd from the right is the 4th from the left, who holds \\(15\\), the letter O.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-WRONGOP:d2-C",
        "description": "Chose S",
        "rootCause": "Wrong Operation Substituted — Shared the rise of \\(12\\) over \\(2\\) places instead of the \\(3\\) steps from the 2nd card to the 5th, so each step came out as \\(6\\) and the 4th card as \\(19\\); there are \\(3\\) steps, so each is \\(4\\) and the 4th card is \\(15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-OTHER:d2-D",
        "description": "Chose P",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the right card, \\(15\\), and then started the count at A as \\(0\\), so \\(15\\) named the letter after the right one; A is the 1st letter, so the 15th letter is O.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Names are coded by moving each letter \\(2\\) places on. Pointing to a photograph of VGL, MCO (a girl) says: \"He is the husband of my mother's only sister.\" How is KAM related to TEJ?",
    "options": [
      {
        "text": "uncle",
        "correct": false,
        "feedback": "Chose uncle. Decoded the names and the chain correctly, but gave the photograph man's relation to the speaker. TEJ is the uncle of KAM, and the question asks how KAM is related to TEJ.",
        "misconceptionId": "G8-WRONGQ:d3-A"
      },
      {
        "text": "nephew",
        "correct": false,
        "feedback": "Chose nephew. Reversed the relation correctly but gave the word for a boy. KAM is a girl, so she is the niece of TEJ.",
        "misconceptionId": "G8-CLUEREV:d3-B"
      },
      {
        "text": "aunt",
        "correct": false,
        "feedback": "Chose aunt. Used only my mother's only sister, who is an aunt, and skipped the husband. The man in the photograph is that aunt's husband, so he is an uncle and KAM is his niece.",
        "misconceptionId": "G8-INCOMPLETE:d3-C"
      },
      {
        "text": "niece",
        "correct": true,
        "feedback": "Correct. Moving each letter \\(2\\) places back turns VGL into TEJ and MCO into KAM, so KAM is the girl speaking and TEJ is in the photograph. My mother's only sister is an aunt and her husband is an uncle, so TEJ is the uncle of KAM, and KAM is the niece of TEJ."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:d3-A",
        "description": "Chose uncle",
        "rootCause": "Wrong Value Reported — Decoded the names and the chain correctly, but gave the photograph man's relation to the speaker.",
        "remediation": "TEJ is the uncle of KAM, and the question asks how KAM is related to TEJ."
      },
      {
        "misconceptionId": "G8-CLUEREV:d3-B",
        "description": "Chose nephew",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Reversed the relation correctly but gave the word for a boy.",
        "remediation": "KAM is a girl, so she is the niece of TEJ."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d3-C",
        "description": "Chose aunt",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only my mother's only sister, who is an aunt, and skipped the husband.",
        "remediation": "The man in the photograph is that aunt's husband, so he is an uncle and KAM is his niece."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, the arrows show how a walker faces, with North at the top, and the row goes on for ever in the same way. The walker faces as the 38th arrow points, then turns left twice. Which way does he face now?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 476 100\" width=\"476\" height=\"100\" role=\"img\" aria-label=\"A row of 5 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing down, unshaded, no dots; figure 3 is an arrow pointing left, unshaded, no dots; figure 4 is an arrow pointing up, unshaded, no dots; figure 5 is an arrow pointing right, unshaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 5 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing down, unshaded, no dots; figure 3 is an arrow pointing left, unshaded, no dots; figure 4 is an arrow pointing up, unshaded, no dots; figure 5 is an arrow pointing right, unshaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,43.4 54.4,43.4 54.4,34.6 72,50 54.4,65.4 54.4,56.6 28,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"150.6,28 150.6,54.4 159.4,54.4 144,72 128.6,54.4 137.4,54.4 137.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"260,56.6 233.6,56.6 233.6,65.4 216,50 233.6,34.6 233.6,43.4 260,43.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"325.4,72 325.4,45.6 316.6,45.6 332,28 347.4,45.6 338.6,45.6 338.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"404,43.4 430.4,43.4 430.4,34.6 448,50 430.4,65.4 430.4,56.6 404,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "South",
        "correct": false,
        "feedback": "Chose South. Found the 38th arrow, pointing down, which is South, and stopped before the two left turns. Turning left twice swings the walker round to face North.",
        "misconceptionId": "G8-BEARING:d4-A"
      },
      {
        "text": "East",
        "correct": false,
        "feedback": "Chose East. Counted from \\(0\\), so the remainder \\(2\\) gave the 3rd arrow, pointing left, and then turned left twice to face East. The remainder \\(2\\) means the 2nd arrow of the block, pointing down, which is South, and two left turns give North.",
        "misconceptionId": "G8-COUNT:d4-B"
      },
      {
        "text": "North",
        "correct": true,
        "feedback": "Correct. The arrow turns a quarter turn each step, so the row repeats every \\(4\\) arrows, and \\(38 ÷ 4\\) gives \\(9\\) with \\(2\\) left over, so the 38th arrow is the 2nd of a block, pointing down, which is South. Two left turns turn the walker round to face North."
      },
      {
        "text": "West",
        "correct": false,
        "feedback": "Chose West. Used the quotient \\(9\\) as the place and took the 9th arrow, pointing right, then turned left twice to face West. The remainder \\(2\\) gives the place, so the arrow points down, which is South, and two left turns give North.",
        "misconceptionId": "G8-REMAINDER:d4-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1 covered remainders on division, used here to place a figure in a repeating row; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BEARING:d4-A",
        "description": "Chose South",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Found the 38th arrow, pointing down, which is South, and stopped before the two left turns.",
        "remediation": "Turning left twice swings the walker round to face North."
      },
      {
        "misconceptionId": "G8-COUNT:d4-B",
        "description": "Chose East",
        "rootCause": "Counting Off-By-One — Counted from \\(0\\), so the remainder \\(2\\) gave the 3rd arrow, pointing left, and then turned left twice to face East.",
        "remediation": "The remainder \\(2\\) means the 2nd arrow of the block, pointing down, which is South, and two left turns give North."
      },
      {
        "misconceptionId": "G8-REMAINDER:d4-D",
        "description": "Chose West",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Used the quotient \\(9\\) as the place and took the 9th arrow, pointing right, then turned left twice to face West.",
        "remediation": "The remainder \\(2\\) gives the place, so the arrow points down, which is South, and two left turns give North."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "The word in the figure is written in code: each real letter was moved \\(2\\) places on in the alphabet. The real word is held up to a vertical mirror. Which letter is third from the left of its mirror image?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 184 70\" width=\"184\" height=\"70\" role=\"img\" aria-label=\"The letters RTCA in dot-matrix capitals, with a vertical mirror line standing to its right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"vertical\" data-show=\"object\">\n<title>The letters RTCA in dot-matrix capitals, with a vertical mirror line standing to its right.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"cell\" x=\"14.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"vertical\" x1=\"170\" y1=\"6\" x2=\"170\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "T",
        "correct": false,
        "feedback": "Chose T. Read the third letter of the mirror image of the coded word without decoding it first. Decoding comes first: the real word is PRAY, whose image reads Y, A, R, P, so the third letter is R.",
        "misconceptionId": "G8-INCOMPLETE:d5-A"
      },
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Decoded correctly to PRAY but read its third letter without reversing the order for the mirror. The image reads Y, A, R, P from the left, so the third letter is R.",
        "misconceptionId": "G8-INCOMPLETE:d5-B"
      },
      {
        "text": "R",
        "correct": true,
        "feedback": "Correct. Moving each letter \\(2\\) places back gives the real word PRAY, with A coming from C and Y from A. Its mirror image reads Y, A, R, P, so the third letter is R."
      },
      {
        "text": "\\(V\\)",
        "correct": false,
        "feedback": "Chose \\(V\\). Moved each coded letter \\(2\\) places on instead of \\(2\\) places back, which gives TVEC, and so reversed the wrong word. The code moved letters on, so decoding moves them back to PRAY, whose image has R third.",
        "misconceptionId": "G8-CLUEREV:d5-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers codes and mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d5-A",
        "description": "Chose T",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the third letter of the mirror image of the coded word without decoding it first.",
        "remediation": "Decoding comes first: the real word is PRAY, whose image reads Y, A, R, P, so the third letter is R."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d5-B",
        "description": "Chose A",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Decoded correctly to PRAY but read its third letter without reversing the order for the mirror.",
        "remediation": "The image reads Y, A, R, P from the left, so the third letter is R."
      },
      {
        "misconceptionId": "G8-CLUEREV:d5-D",
        "description": "Chose \\(V\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Moved each coded letter \\(2\\) places on instead of \\(2\\) places back, which gives TVEC, and so reversed the wrong word.",
        "remediation": "The code moved letters on, so decoding moves them back to PRAY, whose image has R third."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The names in the Given lines are coded as in the Code line. What is RON to LEO? Code: ZOE = CRH Given: CRH is the mother of DPB. Given: URQ is the brother of CRH. Given: DPB is the sister of OHR.",
    "options": [
      {
        "text": "uncle",
        "correct": true,
        "feedback": "Correct. ZOE became CRH, so each letter moved \\(3\\) places on, and moving back gives CRH = ZOE, DPB = AMY, URQ = RON and OHR = LEO. ZOE is the mother of AMY and LEO, and RON is ZOE’s brother, so RON is LEO’s uncle."
      },
      {
        "text": "brother",
        "correct": false,
        "feedback": "Chose brother. Stopped at the statement about RON: he is the brother of ZOE. LEO is ZOE’s child, so RON is the brother of LEO’s mother, which makes him LEO’s uncle.",
        "misconceptionId": "G8-COUNTEREX:d6-B"
      },
      {
        "text": "cousin",
        "correct": false,
        "feedback": "Chose cousin. Treated RON and LEO as children of two brothers or sisters, which makes cousins. RON is the brother of LEO’s mother, one generation up, so he is LEO’s uncle.",
        "misconceptionId": "G8-OTHER:d6-C"
      },
      {
        "text": "nephew",
        "correct": false,
        "feedback": "Chose nephew. Swapped the two people and gave what LEO is to RON. RON is LEO’s uncle, so LEO is his nephew, but the question asks what RON is to LEO.",
        "misconceptionId": "G8-SWAP:d6-D"
      }
    ],
    "backward": "Earlier in this chapter a letter-shift code and blood relations were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers codes or blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d6-B",
        "description": "Chose brother",
        "rootCause": "Claim Accepted Without Checking It — Stopped at the statement about RON: he is the brother of ZOE.",
        "remediation": "LEO is ZOE’s child, so RON is the brother of LEO’s mother, which makes him LEO’s uncle."
      },
      {
        "misconceptionId": "G8-OTHER:d6-C",
        "description": "Chose cousin",
        "rootCause": "Not Yet Grouped (Grade 8) — Treated RON and LEO as children of two brothers or sisters, which makes cousins.",
        "remediation": "RON is the brother of LEO’s mother, one generation up, so he is LEO’s uncle."
      },
      {
        "misconceptionId": "G8-SWAP:d6-D",
        "description": "Chose nephew",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two people and gave what LEO is to RON.",
        "remediation": "RON is LEO’s uncle, so LEO is his nephew, but the question asks what RON is to LEO."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "A walker faces East and walks four legs along a road, turning round (two right turns) between legs. Each leg is longer than the one before, by \\(3\\) and \\(1\\) alternately. How far from the start is the walker at the end? Terms: \\(4\\), \\(7\\), \\(8\\)",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Used the same step, \\(1\\), again for the 4th leg, so the leg was \\(9\\) and the walker ended \\(4\\) units from the start. The steps alternate, so after +\\(1\\) comes +\\(3\\) and the 4th leg is \\(11\\), which puts the walker \\(6\\) units away.",
        "misconceptionId": "G8-PATHS:d7-A"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. The 4th leg is \\(8 + 3 = 11\\). Taking East as plus and West as minus, \\(4 − 7 + 8 − 11 = −6\\), so the walker is \\(6\\) units from the start."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Added all the legs, \\(4 + 7 + 8 + 11 = 30\\), as if the walker never turned round. The walker turns round between legs, so the legs alternate East and West: \\(4 − 7 + 8 − 11 = −6\\).",
        "misconceptionId": "G8-PATHS:d7-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Stopped after the 3rd leg, \\(4 − 7 + 8 = 5\\), and forgot the 4th leg. The 4th leg is \\(8 + 3 = 11\\), and the walker ends \\(6\\) units from the start.",
        "misconceptionId": "G8-PATHS:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the legs of a walk that follow a series, and the distance from the start.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PATHS:d7-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Used the same step, \\(1\\), again for the 4th leg, so the leg was \\(9\\) and the walker ended \\(4\\) units from the start.",
        "remediation": "The steps alternate, so after +\\(1\\) comes +\\(3\\) and the 4th leg is \\(11\\), which puts the walker \\(6\\) units away."
      },
      {
        "misconceptionId": "G8-PATHS:d7-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Added all the legs, \\(4 + 7 + 8 + 11 = 30\\), as if the walker never turned round.",
        "remediation": "The walker turns round between legs, so the legs alternate East and West: \\(4 − 7 + 8 − 11 = −6\\)."
      },
      {
        "misconceptionId": "G8-PATHS:d7-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Stopped after the 3rd leg, \\(4 − 7 + 8 = 5\\), and forgot the 4th leg.",
        "remediation": "The 4th leg is \\(8 + 3 = 11\\), and the walker ends \\(6\\) units from the start."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Five pupils stand in a row. The same code rule is used for every name. What is the code of the pupil who is 2nd from the right? Given: KIM is at the left end. Given: TOM is at the right end. Given: ANN and KIM are adjacent. Given: SAM and TOM are adjacent. Code: KIM = PRN Code: JOE = QLV",
    "options": [
      {
        "text": "XFR",
        "correct": false,
        "feedback": "Chose XFR. Read KIM to PRN as a shift of \\(5\\), since K to P is \\(5\\) places on, and applied it to SAM; I to R is not \\(5\\) places on, so the code is the swap of A with Z, B with Y and so on.",
        "misconceptionId": "G8-SWAP:d8-A"
      },
      {
        "text": "ZMM",
        "correct": false,
        "feedback": "Chose ZMM. Counted the places from the left end and coded ANN, the pupil 2nd from the left; the stem counts from the right, and SAM stands 2nd from the right.",
        "misconceptionId": "G8-COUNT:d8-B"
      },
      {
        "text": "GLN",
        "correct": false,
        "feedback": "Chose GLN. Coded TOM, the pupil at the right end, which is 1st from the right; SAM stands next to TOM, so SAM is 2nd from the right and the code is HZN.",
        "misconceptionId": "G8-OTHER:d8-C"
      },
      {
        "text": "HZN",
        "correct": true,
        "feedback": "Correct. KIM to PRN pairs K with P, I with R and M with N, which is the swap of A with Z, B with Y and so on. SAM stands next to TOM at the right end, so SAM is 2nd from the right, and S, A, M become H, Z, N."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a code rule found from one name, used with a place in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d8-A",
        "description": "Chose XFR",
        "rootCause": "Values Swapped (Order Confused) — Read KIM to PRN as a shift of \\(5\\), since K to P is \\(5\\) places on, and applied it to SAM; I to R is not \\(5\\) places on, so the code is the swap of A with Z, B with Y and so on.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-COUNT:d8-B",
        "description": "Chose ZMM",
        "rootCause": "Counting Off-By-One — Counted the places from the left end and coded ANN, the pupil 2nd from the left; the stem counts from the right, and SAM stands 2nd from the right.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-OTHER:d8-C",
        "description": "Chose GLN",
        "rootCause": "Not Yet Grouped (Grade 8) — Coded TOM, the pupil at the right end, which is 1st from the right; SAM stands next to TOM, so SAM is 2nd from the right and the code is HZN.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "A walker faces East and makes the turns spelled by the coded word OOUUU, where L is a left turn and R is a right turn. Which way does the walker face at the end? Code: each letter moves \\(3\\) places on",
    "options": [
      {
        "text": "North",
        "correct": false,
        "feedback": "Chose North. Took every turn the other way after decoding, reading each L as a right turn and each R as a left turn. OOUUU decodes to LLRRR, so the first turn is a left turn, and the learner's reading ends facing North.",
        "misconceptionId": "G8-NEGATIVE:d9-A"
      },
      {
        "text": "East",
        "correct": false,
        "feedback": "Chose East. Dropped the last turn after decoding, so only LLRR is used, which ends facing East again. The word has five turns, and the fifth, R, turns East to South.",
        "misconceptionId": "G8-WORKBACK:d9-B"
      },
      {
        "text": "West",
        "correct": false,
        "feedback": "Chose West. Dropped the first turn after decoding, so only LRRR is used, which ends facing West. The word has five turns, and the first, L, turns East to North.",
        "misconceptionId": "G8-INCOMPLETE:d9-C"
      },
      {
        "text": "South",
        "correct": true,
        "feedback": "Correct. Moving each letter \\(3\\) places back turns OOUUU into LLRRR. East turns left to North, left to West, right to North, right to East, and right to South."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NEGATIVE:d9-A",
        "description": "Chose North",
        "rootCause": "Negative Number Error (Temperature) — Took every turn the other way after decoding, reading each L as a right turn and each R as a left turn.",
        "remediation": "OOUUU decodes to LLRRR, so the first turn is a left turn, and the learner's reading ends facing North."
      },
      {
        "misconceptionId": "G8-WORKBACK:d9-B",
        "description": "Chose East",
        "rootCause": "Inverse Operation Not Used When Working Back — Dropped the last turn after decoding, so only LLRR is used, which ends facing East again.",
        "remediation": "The word has five turns, and the fifth, R, turns East to South."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d9-C",
        "description": "Chose West",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dropped the first turn after decoding, so only LRRR is used, which ends facing West.",
        "remediation": "The word has five turns, and the first, L, turns East to North."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, each card has one more dot than the card before, and one card is hidden. Beyond the figure, dots are counted, not drawn. If the rule kept going, how many dots would the first \\(6\\) cards need altogether?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is a circle, unshaded, 1 dot (top left); figure 2 is a circle, unshaded, 2 dots (top left, top right); figure 3 is a dashed box with a question mark; figure 4 is a circle, unshaded, 4 dots (top left, top right, bottom right, bottom left).\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is a circle, unshaded, 1 dot (top left); figure 2 is a circle, unshaded, 2 dots (top left, top right); figure 3 is a dashed box with a question mark; figure 4 is a circle, unshaded, 4 dots (top left, top right, bottom right, bottom left).</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"50\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"dot\" cx=\"20\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"144\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-mark=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"238.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"4\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"332\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"dot\" cx=\"302\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"362\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"362\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"302\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Left out the hidden card, \\(1 + 2 + 4 + 5 + 6 = 18\\). The hidden card has \\(3\\) dots, so the total is \\(1 + 2 + 3 + 4 + 5 + 6 = 21\\).",
        "misconceptionId": "G8-INCOMPLETE:d10-A"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Gave the hidden card the \\(2\\) dots of the card before it, \\(1 + 2 + 2 + 4 + 5 + 6 = 20\\). The dots rise by one each card, so it has \\(3\\) dots and the total is \\(21\\).",
        "misconceptionId": "G8-PROBTOTAL:d10-B"
      },
      {
        "text": "\\(21\\)",
        "correct": true,
        "feedback": "Correct. The hidden card has \\(3\\) dots, and the next two cards have \\(5\\) and \\(6\\) dots, so the first \\(6\\) cards have \\(1 + 2 + 3 + 4 + 5 + 6 = 21\\) dots."
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Carried the rise on for \\(7\\) cards, \\(1 + 2 + 3 + 4 + 5 + 6 + 7 = 28\\), which is one card too many. Only the first \\(6\\) cards count, so the total is \\(21\\).",
        "misconceptionId": "G8-CARRY:d10-D"
      }
    ],
    "backward": "Stage 9 Chapter 9 covers term-to-term rules, used here for the dot counts of a row; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d10-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the hidden card, \\(1 + 2 + 4 + 5 + 6 = 18\\).",
        "remediation": "The hidden card has \\(3\\) dots, so the total is \\(1 + 2 + 3 + 4 + 5 + 6 = 21\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d10-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave the hidden card the \\(2\\) dots of the card before it, \\(1 + 2 + 2 + 4 + 5 + 6 = 20\\).",
        "remediation": "The dots rise by one each card, so it has \\(3\\) dots and the total is \\(21\\)."
      },
      {
        "misconceptionId": "G8-CARRY:d10-D",
        "description": "Chose \\(28\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried the rise on for \\(7\\) cards, \\(1 + 2 + 3 + 4 + 5 + 6 + 7 = 28\\), which is one card too many.",
        "remediation": "Only the first \\(6\\) cards count, so the total is \\(21\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "The die in the figure is standard. In its first view, T and F are the numbers on the top and front faces, and B is the number on the face opposite T. What is \\(T + B\\) × F under the code? Code: + means ×; × means −; − means +<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 130\" width=\"222\" height=\"130\" role=\"img\" aria-label=\"2 views of the same die, each showing three faces that meet at one corner: view 1 shows 5 on the top, 6 on the front and 3 on the right; view 2 shows 3 on the top, 2 on the front and 1 on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>2 views of the same die, each showing three faces that meet at one corner: view 1 shows 5 on the top, 6 on the front and 3 on the right; view 2 shows 3 on the top, 2 on the front and 1 on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"5\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">5</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"6\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">6</text>\n<line class=\"ul\" data-view=\"0\" data-face=\"front\" x1=\"32.2\" y1=\"106.12\" x2=\"47.8\" y2=\"106.12\" stroke=\"#1f2937\" stroke-width=\"1.6\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"3\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">3</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"3\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">3</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"2\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">2</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"1\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">1</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. B is \\(7 − 5\\), which is \\(2\\). The code turns \\(T + B\\) × F into \\(5 × 2 − 6\\), so \\(5 × 2\\) is \\(10\\) and \\(10 − 6\\) is \\(4\\)."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Worked out \\(5 + 2 × 6\\) with the usual meanings and ignored the code. The code says + means × and × means −, so the sum is \\(5 × 2 − 6\\), which is \\(4\\).",
        "misconceptionId": "G8-CONDITION:d11-B"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Used the top face \\(5\\) again for B, so the same face was counted twice, and got \\(5 × 5 − 6\\), which is \\(19\\). B is the face opposite T, so B is \\(7 − 5\\), which is \\(2\\), and the sum is \\(4\\).",
        "misconceptionId": "G8-ORDERMATTERS:d11-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Took the right face \\(3\\) for B, which is next to the top face and not opposite it, and got \\(5 × 3 − 6\\), which is \\(9\\). B is \\(7 − 5\\), which is \\(2\\), so the sum is \\(5 × 2 − 6\\), which is \\(4\\).",
        "misconceptionId": "G8-WRONGOP:d11-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers dice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:d11-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Worked out \\(5 + 2 × 6\\) with the usual meanings and ignored the code.",
        "remediation": "The code says + means × and × means −, so the sum is \\(5 × 2 − 6\\), which is \\(4\\)."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:d11-C",
        "description": "Chose \\(19\\)",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Used the top face \\(5\\) again for B, so the same face was counted twice, and got \\(5 × 5 − 6\\), which is \\(19\\).",
        "remediation": "B is the face opposite T, so B is \\(7 − 5\\), which is \\(2\\), and the sum is \\(4\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d11-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Took the right face \\(3\\) for B, which is next to the top face and not opposite it, and got \\(5 × 3 − 6\\), which is \\(9\\).",
        "remediation": "B is \\(7 − 5\\), which is \\(2\\), so the sum is \\(5 × 2 − 6\\), which is \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The number in the figure and its mirror image are the 1st and 2nd terms of an arithmetic series. Reading each flipped digit as the digit it came from, what is the 4th term?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 184 70\" width=\"184\" height=\"70\" role=\"img\" aria-label=\"The characters 1352 in dot-matrix capitals, with a vertical mirror line standing to its right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"vertical\" data-show=\"object\">\n<title>The characters 1352 in dot-matrix capitals, with a vertical mirror line standing to its right.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"cell\" x=\"26.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"vertical\" x1=\"170\" y1=\"6\" x2=\"170\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\,068\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,068\\). Added \\(4\\) steps instead of \\(3\\), \\(1\\,352 + 4 × 1\\,179 = 6\\,068\\), which is the 5th term. The 4th term is \\(3\\) steps from the 1st: \\(1\\,352 + 3\\,537 = 4\\,889\\).",
        "misconceptionId": "G8-WRONGOP:d12-A"
      },
      {
        "text": "\\(4\\,889\\)",
        "correct": true,
        "feedback": "Correct. The mirror image reverses the digits, so \\(1\\,352\\) shows as \\(2\\,531\\). The common difference is \\(2\\,531 − 1\\,352 = 1\\,179\\), so the 4th term is \\(1\\,352 + 3 × 1\\,179 = 1\\,352 + 3\\,537 = 4\\,889\\)."
      },
      {
        "text": "\\(3\\,710\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,710\\). Added only \\(2\\) steps, \\(1\\,352 + 2 × 1\\,179 = 3\\,710\\), which is the 3rd term. The 4th term takes \\(3\\) steps: \\(1\\,352 + 3\\,537 = 4\\,889\\).",
        "misconceptionId": "G8-INCOMPLETE:d12-C"
      },
      {
        "text": "\\(1\\,352\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,352\\). Kept the digits in the same order, so the mirror image equals the number, the difference is \\(0\\) and every term is \\(1\\,352\\). A mirror image reverses the order and shows \\(2\\,531\\), which makes the 4th term \\(4\\,889\\).",
        "misconceptionId": "G8-PARTIAL:d12-D"
      }
    ],
    "backward": "Earlier in this chapter a mirror image of a number and an adding series were each met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d12-A",
        "description": "Chose \\(6\\,068\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) steps instead of \\(3\\), \\(1\\,352 + 4 × 1\\,179 = 6\\,068\\), which is the 5th term.",
        "remediation": "The 4th term is \\(3\\) steps from the 1st: \\(1\\,352 + 3\\,537 = 4\\,889\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d12-C",
        "description": "Chose \\(3\\,710\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only \\(2\\) steps, \\(1\\,352 + 2 × 1\\,179 = 3\\,710\\), which is the 3rd term.",
        "remediation": "The 4th term takes \\(3\\) steps: \\(1\\,352 + 3\\,537 = 4\\,889\\)."
      },
      {
        "misconceptionId": "G8-PARTIAL:d12-D",
        "description": "Chose \\(1\\,352\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Kept the digits in the same order, so the mirror image equals the number, the difference is \\(0\\) and every term is \\(1\\,352\\).",
        "remediation": "A mirror image reverses the order and shows \\(2\\,531\\), which makes the 4th term \\(4\\,889\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "A row of \\(20\\) pupils holds tickets whose numbers rise by \\(6\\) at each step from the left. The 12th pupil from the left holds ticket \\(150\\). What ticket does the pupil 15th from the right hold?",
    "options": [
      {
        "text": "\\(168\\)",
        "correct": false,
        "feedback": "Chose \\(168\\). Counted \\(15\\) places from the left instead of the right, so took the 15th pupil from the left, \\(150 + 3 × 6 = 168\\). From the right end of \\(20\\) pupils, the 15th is the 6th from the left.",
        "misconceptionId": "G8-COUNT:d13-A"
      },
      {
        "text": "\\(186\\)",
        "correct": false,
        "feedback": "Chose \\(186\\). Found the 6th pupil from the left but added the steps instead of taking them away, \\(150 + 6 × 6 = 186\\). The 6th pupil is before the 12th, so the number is smaller: \\(150 − 36 = 114\\).",
        "misconceptionId": "G8-WRONGOP:d13-B"
      },
      {
        "text": "\\(114\\)",
        "correct": true,
        "feedback": "Correct. The 15th from the right of \\(20\\) pupils is the 6th from the left, \\(20 − 15 + 1 = 6\\). Going back from the 12th pupil takes \\(6\\) steps, so the ticket is \\(150 − 6 × 6 = 114\\)."
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). Worked out the place as \\(20 − 15 = 5\\) and forgot to add \\(1\\), so used the 5th pupil, \\(150 − 7 × 6 = 108\\). The place from the left is \\(20 − 15 + 1 = 6\\), and \\(150 − 36 = 114\\).",
        "misconceptionId": "G8-OTHER:d13-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter E2, working backwards through operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d13-A",
        "description": "Chose \\(168\\)",
        "rootCause": "Counting Off-By-One — Counted \\(15\\) places from the left instead of the right, so took the 15th pupil from the left, \\(150 + 3 × 6 = 168\\).",
        "remediation": "From the right end of \\(20\\) pupils, the 15th is the 6th from the left."
      },
      {
        "misconceptionId": "G8-WRONGOP:d13-B",
        "description": "Chose \\(186\\)",
        "rootCause": "Wrong Operation Substituted — Found the 6th pupil from the left but added the steps instead of taking them away, \\(150 + 6 × 6 = 186\\).",
        "remediation": "The 6th pupil is before the 12th, so the number is smaller: \\(150 − 36 = 114\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d13-D",
        "description": "Chose \\(108\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Worked out the place as \\(20 − 15 = 5\\) and forgot to add \\(1\\), so used the 5th pupil, \\(150 − 7 × 6 = 108\\).",
        "remediation": "The place from the left is \\(20 − 15 + 1 = 6\\), and \\(150 − 36 = 114\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Pupils K, M, N, R and T stand in a row, and each holds a number. Four of the numbers are multiples of \\(6\\). Who stands immediately to the right of the pupil holding the other number? Given: K, M, N, R and T hold \\(24\\), \\(36\\), \\(40\\), \\(48\\) and \\(60\\), respectively. Given: T is at the left end. Given: R is at the right end. Given: K is immediately right of T. Given: M is immediately left of R. Given: N is 3rd from the left.",
    "options": [
      {
        "text": "K",
        "correct": false,
        "feedback": "Chose K. Found that N holds the odd number but took the pupil on its left, K, instead of the pupil on its right; in the order T, K, N, M, R the pupil immediately right of N is M.",
        "misconceptionId": "G8-WRONGOP:d14-A"
      },
      {
        "text": "M",
        "correct": true,
        "feedback": "Correct. The numbers \\(24\\), \\(36\\), \\(48\\) and \\(60\\) are multiples of \\(6\\) but \\(40\\) is not, so N holds the odd number. The statements put the pupils in the order T, K, N, M, R, so the pupil immediately to the right of N is M."
      },
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Picked \\(36\\) as the odd number because it is the only one whose digits add to an odd total, \\(9\\), and so chose the neighbour of M, which is R; \\(36\\) is \\(6 × 6\\), a multiple of \\(6\\), so M is not the odd one.",
        "misconceptionId": "G8-INCOMPLETE:d14-C"
      },
      {
        "text": "N",
        "correct": false,
        "feedback": "Chose N. Found the pupil holding the odd number and named that pupil, N, instead of the neighbour; the question asks who stands immediately to the right of N, which is M.",
        "misconceptionId": "G8-WRONGQ:d14-D"
      }
    ],
    "backward": "Chapter N1, multiples and divisibility; extended here beyond Stage 9 to finding the odd number and then its neighbour in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d14-A",
        "description": "Chose K",
        "rootCause": "Wrong Operation Substituted — Found that N holds the odd number but took the pupil on its left, K, instead of the pupil on its right; in the order T, K, N, M, R the pupil immediately right of N is M.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-C",
        "description": "Chose R",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked \\(36\\) as the odd number because it is the only one whose digits add to an odd total, \\(9\\), and so chose the neighbour of M, which is R; \\(36\\) is \\(6 × 6\\), a multiple of \\(6\\), so M is not the odd one.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-WRONGQ:d14-D",
        "description": "Chose N",
        "rootCause": "Wrong Value Reported — Found the pupil holding the odd number and named that pupil, N, instead of the neighbour; the question asks who stands immediately to the right of N, which is M.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "In a row of \\(9\\) seats, six pupils, G, H, J, K, L and M, take seats from the left in alphabetical order. The seat numbers go up by alternating gaps. Who sits in the 4th seat from the right, empty seats counted? Terms: \\(2\\), \\(3\\), \\(5\\), \\(6\\)",
    "options": [
      {
        "text": "K",
        "correct": true,
        "feedback": "Correct. The gaps alternate +\\(1\\), +\\(2\\), so the seats continue \\(5\\), \\(6\\), \\(8\\), \\(9\\) for J, K, L, M. In a row of \\(9\\) the 4th seat from the right is seat \\(9 − 4 + 1 = 6\\), so K sits there."
      },
      {
        "text": "J",
        "correct": false,
        "feedback": "Chose J. Counted pupils instead of seats, taking the 4th pupil from the right end of the six as the answer. The 4th seat from the right is seat \\(6\\), and that seat is K's.",
        "misconceptionId": "G8-COUNT:d15-B"
      },
      {
        "text": "H",
        "correct": false,
        "feedback": "Chose H. Counted \\(4\\) seats from the left, found seat \\(4\\) empty, and took the pupil just before it in seat \\(3\\). The 4th seat from the right is seat \\(6\\), which the series gives to K.",
        "misconceptionId": "G8-COUNT:d15-C"
      },
      {
        "text": "L",
        "correct": false,
        "feedback": "Chose L. Stopped counting at the empty seat \\(7\\) and took the pupil in the next seat, seat \\(8\\). Seat \\(7\\) is only the 3rd seat from the right, and the 4th is seat \\(6\\).",
        "misconceptionId": "G8-COUNT:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers seating in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d15-B",
        "description": "Chose J",
        "rootCause": "Counting Off-By-One — Counted pupils instead of seats, taking the 4th pupil from the right end of the six as the answer.",
        "remediation": "The 4th seat from the right is seat \\(6\\), and that seat is K's."
      },
      {
        "misconceptionId": "G8-COUNT:d15-C",
        "description": "Chose H",
        "rootCause": "Counting Off-By-One — Counted \\(4\\) seats from the left, found seat \\(4\\) empty, and took the pupil just before it in seat \\(3\\).",
        "remediation": "The 4th seat from the right is seat \\(6\\), which the series gives to K."
      },
      {
        "misconceptionId": "G8-COUNT:d15-D",
        "description": "Chose L",
        "rootCause": "Counting Off-By-One — Stopped counting at the empty seat \\(7\\) and took the pupil in the next seat, seat \\(8\\).",
        "remediation": "Seat \\(7\\) is only the 3rd seat from the right, and the 4th is seat \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "A row of \\(12\\) cards has shapes that follow one pattern, and the figure shows cards \\(4\\) to \\(7\\). Which card is the 3rd from the right-hand end of the row?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is an L-shape with its corner at the bottom right, unshaded, 1 dot (top left); figure 2 is an arrow pointing up, unshaded, 1 dot (top left); figure 3 is an L-shape with its corner at the bottom right, unshaded, 1 dot (top left); figure 4 is an arrow pointing up, unshaded, 1 dot (top left).\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is an L-shape with its corner at the bottom right, unshaded, 1 dot (top left); figure 2 is an arrow pointing up, unshaded, 1 dot (top left); figure 3 is an L-shape with its corner at the bottom right, unshaded, 1 dot (top left); figure 4 is an arrow pointing up, unshaded, 1 dot (top left).</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"L\" data-rot=\"3\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,72 28,54.4 54.4,54.4 54.4,28 72,28 72,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"20\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"137.4,72 137.4,45.6 128.6,45.6 144,28 159.4,45.6 150.6,45.6 150.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"L\" data-rot=\"3\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"216,72 216,54.4 242.4,54.4 242.4,28 260,28 260,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"208\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"325.4,72 325.4,45.6 316.6,45.6 332,28 347.4,45.6 338.6,45.6 338.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"302\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded arrow pointing up with \\(1\\) dot (top left)",
        "correct": false,
        "feedback": "Chose an unshaded arrow pointing up with \\(1\\) dot (top left). Counted \\(12 − 3 = 9\\) as the card, which is one card out. Card \\(9\\) is an arrow, but the 3rd from the right end is card \\(10\\), an L-shape.",
        "misconceptionId": "G8-COUNT:d16-A"
      },
      {
        "text": "an unshaded L-shape with its corner at the bottom left, with \\(1\\) dot (top left)",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the bottom left, with \\(1\\) dot (top left). Found card \\(10\\) and its shape but drew the L-shape unturned, with the corner at the bottom left. Every card in the row is turned the same way, so the corner is at the bottom right.",
        "misconceptionId": "G8-REPEAT:d16-B"
      },
      {
        "text": "an unshaded L-shape with its corner at the bottom right, with no dots",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the bottom right, with no dots. Found card \\(10\\) and its shape and turn but gave it no dot. Every card in the row has \\(1\\) dot, so card \\(10\\) has \\(1\\) dot.",
        "misconceptionId": "G8-REPEAT:d16-C"
      },
      {
        "text": "an unshaded L-shape with its corner at the bottom right, with \\(1\\) dot (top left)",
        "correct": true,
        "feedback": "Correct. The 3rd from the right end is card \\(12 − 3 + 1 = 10\\). The shapes take turns, so cards \\(4\\), \\(6\\), \\(8\\) and \\(10\\) are L-shapes, and card \\(10\\) is turned and dotted like the others, with its corner at the bottom right and \\(1\\) dot."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d16-A",
        "description": "Chose an unshaded arrow pointing up with \\(1\\) dot (top left)",
        "rootCause": "Counting Off-By-One — Counted \\(12 − 3 = 9\\) as the card, which is one card out.",
        "remediation": "Card \\(9\\) is an arrow, but the 3rd from the right end is card \\(10\\), an L-shape."
      },
      {
        "misconceptionId": "G8-REPEAT:d16-B",
        "description": "Chose an unshaded L-shape with its corner at the bottom left, with \\(1\\) dot (top left)",
        "rootCause": "Repeating Pattern Position Miscounted — Found card \\(10\\) and its shape but drew the L-shape unturned, with the corner at the bottom left.",
        "remediation": "Every card in the row is turned the same way, so the corner is at the bottom right."
      },
      {
        "misconceptionId": "G8-REPEAT:d16-C",
        "description": "Chose an unshaded L-shape with its corner at the bottom right, with no dots",
        "rootCause": "Repeating Pattern Position Miscounted — Found card \\(10\\) and its shape and turn but gave it no dot.",
        "remediation": "Every card in the row has \\(1\\) dot, so card \\(10\\) has \\(1\\) dot."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "From the first view in the figure, a walker facing North rolls the die, turns left and rolls it, turns right and rolls it, turns left and rolls it. North is away from you and West is to your left. Which letter ends on top?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows V on the top, C on the front and Q on the right; view 2 shows V on the top, G on the front and H on the right; view 3 shows C on the top, K on the front and Q on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows V on the top, C on the front and Q on the right; view 2 shows V on the top, G on the front and H on the right; view 3 shows C on the top, K on the front and Q on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"V\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">V</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"C\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"Q\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"V\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">V</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"G\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">G</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"H\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">H</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"C\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"K\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">K</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"Q\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "G",
        "correct": true,
        "feedback": "Correct. The walker faces North, then West after the left turn, North after the right turn and West after the last left turn, so the rolls are N, W, N, W, which bring G to the top."
      },
      {
        "text": "K",
        "correct": false,
        "feedback": "Chose K. Made only three of the four rolls and stopped one short. The walker faces North, West, North, West, so there are four rolls, and the fourth brings G to the top.",
        "misconceptionId": "G8-INCOMPLETE:d17-B"
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Read each roll as the one for the neighbouring compass letter, N as E and W as S, so the die was rolled the wrong ways. The rolls are N, W, N, W, and the top ends as G.",
        "misconceptionId": "G8-OTHER:d17-C"
      },
      {
        "text": "\\(V\\)",
        "correct": false,
        "feedback": "Chose \\(V\\). Rolled the die North every time and ignored the turns, which brings the starting top face \\(V\\) round again after four rolls. The turns change the rolls to N, W, N, W, and the top ends as G.",
        "misconceptionId": "G8-CONDITION:d17-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers direction sense joined to rolling a die.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d17-B",
        "description": "Chose K",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Made only three of the four rolls and stopped one short.",
        "remediation": "The walker faces North, West, North, West, so there are four rolls, and the fourth brings G to the top."
      },
      {
        "misconceptionId": "G8-OTHER:d17-C",
        "description": "Chose Q",
        "rootCause": "Not Yet Grouped (Grade 8) — Read each roll as the one for the neighbouring compass letter, N as E and W as S, so the die was rolled the wrong ways.",
        "remediation": "The rolls are N, W, N, W, and the top ends as G."
      },
      {
        "misconceptionId": "G8-CONDITION:d17-D",
        "description": "Chose \\(V\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Rolled the die North every time and ignored the turns, which brings the starting top face \\(V\\) round again after four rolls.",
        "remediation": "The turns change the rolls to N, W, N, W, and the top ends as G."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The faces of the die in the figure carry printed letters, coded as in the Code line. What real letter is on the face opposite the face whose real letter is X? Code: each real letter is printed \\(3\\) places on<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows Y on the top, U on the front and O on the right; view 2 shows F on the top, I on the front and A on the right; view 3 shows Y on the top, A on the front and U on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows Y on the top, U on the front and O on the right; view 2 shows F on the top, I on the front and A on the right; view 3 shows Y on the top, A on the front and U on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"Y\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">Y</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"U\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">U</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"O\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"F\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">F</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"I\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">I</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"A\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"Y\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">Y</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"A\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"U\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">U</text>\n</svg></div>",
    "options": [
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Moved O \\(3\\) places on instead of back, giving R. The printing moves real letters on, so decoding moves them back: O goes back to N, M, L.",
        "misconceptionId": "G8-WORKBACK:d18-A"
      },
      {
        "text": "O",
        "correct": false,
        "feedback": "Chose O. Found the printed letter O on the opposite face but did not decode it. The question asks for the real letter, which is O moved \\(3\\) places back, L.",
        "misconceptionId": "G8-WRONGOP:d18-B"
      },
      {
        "text": "F",
        "correct": false,
        "feedback": "Chose F. Took an adjacent face for the opposite one: I shares a view with A, so it touches it, and I decodes to F. The opposite face is printed O, which decodes to L.",
        "misconceptionId": "G8-WRONGOP:d18-C"
      },
      {
        "text": "L",
        "correct": true,
        "feedback": "Correct. X printed \\(3\\) places on is Y, Z, A, so the face to find is printed A. It shares a view with Y, U, F and I, so the opposite face is printed O, and moving O \\(3\\) places back gives L."
      }
    ],
    "backward": "Earlier in this chapter opposite faces of a die and a letter-shift code were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers dice or codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d18-A",
        "description": "Chose R",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved O \\(3\\) places on instead of back, giving R.",
        "remediation": "The printing moves real letters on, so decoding moves them back: O goes back to N, M, L."
      },
      {
        "misconceptionId": "G8-WRONGOP:d18-B",
        "description": "Chose O",
        "rootCause": "Wrong Operation Substituted — Found the printed letter O on the opposite face but did not decode it.",
        "remediation": "The question asks for the real letter, which is O moved \\(3\\) places back, L."
      },
      {
        "misconceptionId": "G8-WRONGOP:d18-C",
        "description": "Chose F",
        "rootCause": "Wrong Operation Substituted — Took an adjacent face for the opposite one: I shares a view with A, so it touches it, and I decodes to F.",
        "remediation": "The opposite face is printed O, which decodes to L."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "Twenty-six pupils stand in a row holding the letters A to Z in order from the left. Each badge shows the pupil's place counted from the right end, with its digits written in reverse. One badge shows \\(61\\). Which letter does that pupil hold?",
    "options": [
      {
        "text": "P",
        "correct": false,
        "feedback": "Chose P. Counted the place \\(16\\) from the left instead of from the right, which is the letter P. The place is counted from the right end, so it is \\(26 − 16 + 1 = 11\\) from the left.",
        "misconceptionId": "G8-COUNT:d19-A"
      },
      {
        "text": "K",
        "correct": true,
        "feedback": "Correct. The badge \\(61\\) reversed gives the place \\(16\\) from the right. That is the \\(26 − 16 + 1\\) = 11th pupil from the left, who holds the 11th letter, K."
      },
      {
        "text": "J",
        "correct": false,
        "feedback": "Chose J. Worked out the place from the left as \\(26 − 16 = 10\\) and forgot to add \\(1\\), which is J. The 16th from the right of \\(26\\) pupils is the \\(26 − 16 + 1\\) = 11th from the left.",
        "misconceptionId": "G8-OTHER:d19-C"
      },
      {
        "text": "L",
        "correct": false,
        "feedback": "Chose L. Added \\(1\\) twice when changing the place, \\(26 + 2 − 16 = 12\\), which is L. The change is \\(26 − 16 + 1 = 11\\), so the pupil holds K.",
        "misconceptionId": "G8-DOUBLE:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a place counted from the right end with its digits reversed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d19-A",
        "description": "Chose P",
        "rootCause": "Counting Off-By-One — Counted the place \\(16\\) from the left instead of from the right, which is the letter P.",
        "remediation": "The place is counted from the right end, so it is \\(26 − 16 + 1 = 11\\) from the left."
      },
      {
        "misconceptionId": "G8-OTHER:d19-C",
        "description": "Chose J",
        "rootCause": "Not Yet Grouped (Grade 8) — Worked out the place from the left as \\(26 − 16 = 10\\) and forgot to add \\(1\\), which is J.",
        "remediation": "The 16th from the right of \\(26\\) pupils is the \\(26 − 16 + 1\\) = 11th from the left."
      },
      {
        "misconceptionId": "G8-DOUBLE:d19-D",
        "description": "Chose L",
        "rootCause": "Number Counted Twice or Left Out — Added \\(1\\) twice when changing the place, \\(26 + 2 − 16 = 12\\), which is L.",
        "remediation": "The change is \\(26 − 16 + 1 = 11\\), so the pupil holds K."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Which line contains the first mistake? A code moves each letter \\(2\\) places on and then writes it as its place in the alphabet. A learner decodes \\(1\\)-\\(3\\)-\\(13\\). Line \\(1\\): The numbers \\(1\\), \\(3\\) and \\(13\\) are the letters A, C and M. Line \\(2\\): Each letter was moved \\(2\\) places on, so each moves \\(2\\) places back. Line \\(3\\): A, C and M move back to A, A and K. Line \\(4\\): The decoded word is AAK.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted Line \\(1\\), yet the 1st, 3rd and 13th letters of the alphabet are A, C and M, so the numbers are read correctly and Line \\(1\\) is right.",
        "misconceptionId": "G8-OTHER:d20-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Judged Line \\(2\\) to be the slip because moving back seems odd, yet a letter moved \\(2\\) places on is undone by moving \\(2\\) places back, so Line \\(2\\) is correct.",
        "misconceptionId": "G8-WORKBACK:d20-B"
      },
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) and \\(2\\) are right, since \\(1\\), \\(3\\) and \\(13\\) are A, C and M and each letter moves \\(2\\) places back. In Line \\(3\\) the letter A goes back \\(2\\) places past the start of the alphabet to Y, not to A, so the letters are Y, A and K."
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Named the final line because AAK looks wrong, yet Line \\(4\\) only joins the letters of Line \\(3\\), so the first mistake is the move of the letter A in Line \\(3\\).",
        "misconceptionId": "G8-STEP:d20-D"
      }
    ],
    "backward": "Chapter E2, the first wrong line of a worked solution; extended here beyond Stage 9 to a worked two-stage decoding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d20-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted Line \\(1\\), yet the 1st, 3rd and 13th letters of the alphabet are A, C and M, so the numbers are read correctly and Line \\(1\\) is right.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-WORKBACK:d20-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Judged Line \\(2\\) to be the slip because moving back seems odd, yet a letter moved \\(2\\) places on is undone by moving \\(2\\) places back, so Line \\(2\\) is correct.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-STEP:d20-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Error Location Misidentified — Named the final line because AAK looks wrong, yet Line \\(4\\) only joins the letters of Line \\(3\\), so the first mistake is the move of the letter A in Line \\(3\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "A (a girl) looks at a photograph and says: \"She is the daughter of the wife of my father's only brother.\" A learner works out how she is related to A. Which line contains the first mistake? Line \\(1\\): My father's only brother is my uncle. Line \\(2\\): The wife of my uncle is my aunt. Line \\(3\\): The daughter of my aunt is my sister. Line \\(4\\): So she is the sister of A.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Rechecked it: my father's only brother is my uncle, so Line \\(1\\) is correct. The first wrong line comes later.",
        "misconceptionId": "G8-INCOMPLETE:d21-A"
      },
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. The daughter of my aunt is a child of my parent's sibling, which is a cousin and not a sister. Lines \\(1\\) and \\(2\\) are right, so Line \\(3\\) is the first mistake."
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Rechecked it: the wife of my uncle is my aunt, so Line \\(2\\) is correct. The first wrong line comes later.",
        "misconceptionId": "G8-OTHER:d21-C"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Named the last line, which follows from the word sister in Line \\(3\\). The wrong word first appears in Line \\(3\\).",
        "misconceptionId": "G8-OTHER:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d21-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Rechecked it: my father's only brother is my uncle, so Line \\(1\\) is correct.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-OTHER:d21-C",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Rechecked it: the wife of my uncle is my aunt, so Line \\(2\\) is correct.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-OTHER:d21-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Named the last line, which follows from the word sister in Line \\(3\\).",
        "remediation": "The wrong word first appears in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, a row of cards follows one pattern, and each shading has a code letter. The next three cards make a word in order, and each letter then moves \\(1\\) place on in the alphabet. What is the final word? Code: unshaded is C; top half shaded is A; fully shaded is T<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is a triangle pointing right, fully shaded, no dots; figure 2 is a triangle pointing right, unshaded, no dots; figure 3 is a triangle pointing right, with its top half shaded, no dots; figure 4 is a triangle pointing right, fully shaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is a triangle pointing right, fully shaded, no dots; figure 2 is a triangle pointing right, unshaded, no dots; figure 3 is a triangle pointing right, with its top half shaded, no dots; figure 4 is a triangle pointing right, fully shaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"triangle\" data-rot=\"1\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"72,50 32.4,72 32.4,28\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"triangle\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"166,50 126.4,72 126.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"triangle\" data-rot=\"1\" data-dots=\"0\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"half\" points=\"260,50 260,50 220.4,50 220.4,28\" fill=\"#1f2937\" stroke=\"none\"/>\n<polygon class=\"body\" points=\"260,50 220.4,72 220.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"triangle\" data-rot=\"1\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"354,50 314.4,72 314.4,28\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "DBU",
        "correct": true,
        "feedback": "Correct. The shading goes full, none, half, full, so the next three cards are none, half, full, which code to C, A, T. The word CAT with each letter moved \\(1\\) place on is DBU."
      },
      {
        "text": "BDU",
        "correct": false,
        "feedback": "Chose BDU. Ran the shading backwards from the last card, which gives half, none, full and the word ACT, and then moved each letter \\(1\\) place on to BDU. The row goes none, half, full next, so the word is CAT and the final word is DBU.",
        "misconceptionId": "G8-COMPLEMENT:d22-B"
      },
      {
        "text": "CAT",
        "correct": false,
        "feedback": "Chose CAT. Made the word CAT from the next three cards and stopped before moving each letter \\(1\\) place on. Moving C, A and T one place on gives D, B and U, so the final word is DBU.",
        "misconceptionId": "G8-OTHER:d22-C"
      },
      {
        "text": "BZS",
        "correct": false,
        "feedback": "Chose BZS. Moved each letter of CAT \\(1\\) place back, which gives BZS. The letters move \\(1\\) place on, so C, A and T become D, B and U.",
        "misconceptionId": "G8-WORKBACK:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:d22-B",
        "description": "Chose BDU",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Ran the shading backwards from the last card, which gives half, none, full and the word ACT, and then moved each letter \\(1\\) place on to BDU.",
        "remediation": "The row goes none, half, full next, so the word is CAT and the final word is DBU."
      },
      {
        "misconceptionId": "G8-OTHER:d22-C",
        "description": "Chose CAT",
        "rootCause": "Not Yet Grouped (Grade 8) — Made the word CAT from the next three cards and stopped before moving each letter \\(1\\) place on.",
        "remediation": "Moving C, A and T one place on gives D, B and U, so the final word is DBU."
      },
      {
        "misconceptionId": "G8-WORKBACK:d22-D",
        "description": "Chose BZS",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved each letter of CAT \\(1\\) place back, which gives BZS.",
        "remediation": "The letters move \\(1\\) place on, so C, A and T become D, B and U."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "In the figure, a number is written above still water. Add the digits whose water image looks exactly like the digit itself. Make that sum the first term of a series that rises by \\(6\\) each time. What is the third term?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 166 88\" width=\"166\" height=\"88\" role=\"img\" aria-label=\"The characters 8548 in dot-matrix capitals, with a horizontal dashed line of water below it.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"horizontal\" data-show=\"object\">\n<title>The characters 8548 in dot-matrix capitals, with a horizontal dashed line of water below it.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"cell\" x=\"20.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"horizontal\" x1=\"6\" y1=\"74\" x2=\"160\" y2=\"74\" stroke=\"#1f2937\" stroke-width=\"2.5\" stroke-dasharray=\"9 5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Stopped at the second term. The first term is \\(16\\), and \\(16 + 6\\) is \\(22\\), but the third term needs one more step of \\(6\\), so it is \\(28\\).",
        "misconceptionId": "G8-STEPCOUNT:d23-A"
      },
      {
        "text": "\\(37\\)",
        "correct": false,
        "feedback": "Chose \\(37\\). Added all four digits, \\(8 + 5 + 4 + 8\\), which is \\(25\\), instead of only the digits that look unchanged. The two 8s give \\(16\\), and the series \\(16\\), \\(22\\), \\(28\\) has third term \\(28\\).",
        "misconceptionId": "G8-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(28\\)",
        "correct": true,
        "feedback": "Correct. Only the two 8s look the same upside down in the water, and \\(8 + 8\\) is \\(16\\). The series goes \\(16\\), \\(22\\), \\(28\\), so the third term is \\(28\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Added the digits \\(5\\) and \\(4\\) that change in the water, which is \\(9\\), and went up by \\(6\\) twice. The digits that look unchanged are the two 8s, which give \\(16\\), and the third term is \\(28\\).",
        "misconceptionId": "G8-DOUBLE:d23-D"
      }
    ],
    "backward": "Stage 9 Chapter 9, term-to-term rules; the water image of a digit is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers water images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:d23-A",
        "description": "Chose \\(22\\)",
        "rootCause": "Counting Pattern Step Misapplied — Stopped at the second term.",
        "remediation": "The first term is \\(16\\), and \\(16 + 6\\) is \\(22\\), but the third term needs one more step of \\(6\\), so it is \\(28\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d23-B",
        "description": "Chose \\(37\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added all four digits, \\(8 + 5 + 4 + 8\\), which is \\(25\\), instead of only the digits that look unchanged.",
        "remediation": "The two 8s give \\(16\\), and the series \\(16\\), \\(22\\), \\(28\\) has third term \\(28\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:d23-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Number Counted Twice or Left Out — Added the digits \\(5\\) and \\(4\\) that change in the water, which is \\(9\\), and went up by \\(6\\) twice.",
        "remediation": "The digits that look unchanged are the two 8s, which give \\(16\\), and the third term is \\(28\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "Which line contains the first mistake? The names in the Given lines were coded by moving each letter \\(2\\) places on. A learner works out what TIM is to AMY. Given: VKO is the father of BQG. Given: BQG is the sister of COA. Line \\(1\\): Moving each letter \\(2\\) places back undoes the code. Line \\(2\\): So VKO is TIM, BQG is ZOE and COA is AMY. Line \\(3\\): TIM is the father of ZOE and ZOE is the sister of AMY, so TIM is the grandfather of AMY. Line \\(4\\): So the answer is grandfather.",
    "options": [
      {
        "text": "Line \\(2\\) (So VKO is TIM, BQG is ZOE and COA is AMY)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (So VKO is TIM, BQG is ZOE and COA is AMY). Doubted the decoding. VKO back \\(2\\) places is TIM, BQG is ZOE (B goes back past A to Z) and COA is AMY, so Line \\(2\\) is right. The mistake is in Line \\(3\\).",
        "misconceptionId": "G8-WORKBACK:d24-A"
      },
      {
        "text": "Line \\(1\\) (Moving each letter \\(2\\) places back undoes the code)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Moving each letter \\(2\\) places back undoes the code). Doubted a correct line. The code moved each letter \\(2\\) places on, so moving each letter \\(2\\) places back undoes it, and Line \\(1\\) is right. The mistake is later, in Line \\(3\\).",
        "misconceptionId": "G8-WORKBACK:d24-B"
      },
      {
        "text": "Line \\(4\\) (So the answer is grandfather)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the answer is grandfather). Placed the mistake one line late. Line \\(4\\) only repeats the answer reached in Line \\(3\\), so it follows from Line \\(3\\), where TIM is wrongly called the grandfather of AMY.",
        "misconceptionId": "G8-REPEATRULE:d24-C"
      },
      {
        "text": "Line \\(3\\) (TIM is the father of ZOE and ZOE is the sister of AMY, so TIM is the grandfather of AMY)",
        "correct": true,
        "feedback": "Correct. The father of ZOE is also the father of her sister AMY, since sisters share their parents, so TIM is AMY’s father, not her grandfather. Lines \\(1\\) and \\(2\\) are right, and Line \\(4\\) follows from Line \\(3\\)."
      }
    ],
    "backward": "Earlier in this chapter a letter-shift code and blood relations were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers codes, blood relations or checking a worked solution.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d24-A",
        "description": "Chose Line \\(2\\) (So VKO is TIM, BQG is ZOE and COA is AMY)",
        "rootCause": "Inverse Operation Not Used When Working Back — Doubted the decoding.",
        "remediation": "VKO back \\(2\\) places is TIM, BQG is ZOE (B goes back past A to Z) and COA is AMY, so Line \\(2\\) is right. The mistake is in Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d24-B",
        "description": "Chose Line \\(1\\) (Moving each letter \\(2\\) places back undoes the code)",
        "rootCause": "Inverse Operation Not Used When Working Back — Doubted a correct line.",
        "remediation": "The code moved each letter \\(2\\) places on, so moving each letter \\(2\\) places back undoes it, and Line \\(1\\) is right. The mistake is later, in Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d24-C",
        "description": "Chose Line \\(4\\) (So the answer is grandfather)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Placed the mistake one line late.",
        "remediation": "Line \\(4\\) only repeats the answer reached in Line \\(3\\), so it follows from Line \\(3\\), where TIM is wrongly called the grandfather of AMY."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "Twenty-four children stand in a line. Their cards are lettered A to X in order from the right end. Each badge shows the child's place counted from the left end, with its digits reversed. One badge reads \\(81\\). Which letter is on that child's card?",
    "options": [
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Used the reversed number \\(18\\) as the letter position and named R. The \\(18\\) is a place from the left end, but the letters run from the right, so the place from the right is \\(24 − 18 + 1 = 7\\).",
        "misconceptionId": "G8-CLUEREV:r1-A"
      },
      {
        "text": "I",
        "correct": false,
        "feedback": "Chose I. Changed the place using \\(26\\), the letters of the alphabet, instead of the \\(24\\) children, \\(26 − 18 + 1 = 9\\), which is I. There are \\(24\\) children, so the place is \\(24 − 18 + 1 = 7\\).",
        "misconceptionId": "G8-WRONGOP:r1-B"
      },
      {
        "text": "H",
        "correct": false,
        "feedback": "Chose H. Used only the digit \\(8\\) of the badge as the place and named the 8th letter, H. Both digits are reversed to give \\(18\\), and the card is the 7th letter from the right end, G.",
        "misconceptionId": "G8-INCOMPLETE:r1-C"
      },
      {
        "text": "G",
        "correct": true,
        "feedback": "Correct. The badge \\(81\\) reversed gives the place \\(18\\) from the left. From the right end that is the \\(24 − 18 + 1\\) = 7th child, who holds the 7th letter, G."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a place counted from one end with its digits reversed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:r1-A",
        "description": "Chose R",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used the reversed number \\(18\\) as the letter position and named R.",
        "remediation": "The \\(18\\) is a place from the left end, but the letters run from the right, so the place from the right is \\(24 − 18 + 1 = 7\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r1-B",
        "description": "Chose I",
        "rootCause": "Wrong Operation Substituted — Changed the place using \\(26\\), the letters of the alphabet, instead of the \\(24\\) children, \\(26 − 18 + 1 = 9\\), which is I.",
        "remediation": "There are \\(24\\) children, so the place is \\(24 − 18 + 1 = 7\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r1-C",
        "description": "Chose H",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the digit \\(8\\) of the badge as the place and named the 8th letter, H.",
        "remediation": "Both digits are reversed to give \\(18\\), and the card is the 7th letter from the right end, G."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Which line contains the first mistake? A code first swaps each letter with its partner at the other end of the alphabet, A with Z and B with Y, then moves it \\(1\\) place on. A learner codes BED. Line \\(1\\): B, E and D swap with Y, \\(V\\) and W. Line \\(2\\): Moving Y, \\(V\\) and W \\(1\\) place on gives Z, W and X. Line \\(3\\): The coded letters are Z, W and X in that order. Line \\(4\\): The code for BED is ZXW.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Tried the swap on B first and found its partner Y, the 2nd letter against the 25th, so Line \\(1\\) holds and the first mistake is not there.",
        "misconceptionId": "G8-STEP:r2-A"
      },
      {
        "text": "Line \\(4\\)",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) to \\(3\\) are right: B, E and D swap to Y, \\(V\\) and W, which move on to Z, W and X, in that order. Line \\(4\\) writes ZXW with the last two letters turned round; the code is ZWX."
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Added \\(1\\) place to Y, \\(V\\) and W and got Z, W and X, so Line \\(2\\) is right too and cannot be the first mistake.",
        "misconceptionId": "G8-STEP:r2-C"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Compared Line \\(3\\) with Line \\(2\\) and found the same letters in the same order, so Line \\(3\\) is correct and the mistake comes after it.",
        "misconceptionId": "G8-REPEATRULE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked two-stage code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:r2-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Error Location Misidentified — Tried the swap on B first and found its partner Y, the 2nd letter against the 25th, so Line \\(1\\) holds and the first mistake is not there.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-STEP:r2-C",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Error Location Misidentified — Added \\(1\\) place to Y, \\(V\\) and W and got Z, W and X, so Line \\(2\\) is right too and cannot be the first mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r2-D",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Compared Line \\(3\\) with Line \\(2\\) and found the same letters in the same order, so Line \\(3\\) is correct and the mistake comes after it.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "A (a girl) tells a friend about a wall photograph: \"He is the son of the husband of my mother's only sister.\" A learner tries to name how the man stands towards her. Which line contains the first mistake? Line \\(1\\): My mother's only sister is my aunt. Line \\(2\\): The husband of my aunt is my father. Line \\(3\\): The son of my father is my brother. Line \\(4\\): So he is the brother of A.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Suspected the first link, as if a mother's sister might not be an aunt. A mother's sister is an aunt, so the chain starts soundly.",
        "misconceptionId": "G8-PATHS:r3-A"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Marked the line that follows the slip because a brother sounds odd for this chain. Given the father in the line above, the son of a father is a brother, so this line holds.",
        "misconceptionId": "G8-ARITH:r3-B"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. The husband of my aunt is my uncle, not my father, because my father is the husband of my mother. Line \\(1\\) is right, so Line \\(2\\) is the first mistake."
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Picked the conclusion because it is the answer given. It only repeats the brother named in Line \\(3\\), so the error was made earlier.",
        "misconceptionId": "G8-REPEATRULE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong line in a worked relation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PATHS:r3-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Suspected the first link, as if a mother's sister might not be an aunt.",
        "remediation": "A mother's sister is an aunt, so the chain starts soundly."
      },
      {
        "misconceptionId": "G8-ARITH:r3-B",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Computation Error — Marked the line that follows the slip because a brother sounds odd for this chain.",
        "remediation": "Given the father in the line above, the son of a father is a brother, so this line holds."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r3-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Picked the conclusion because it is the answer given.",
        "remediation": "It only repeats the brother named in Line \\(3\\), so the error was made earlier."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, one ticket in a row is covered by a card. Beyond the figure the dots are only counted, not drawn. If the same rule kept going, how many dots in all would the first six tickets need?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is a square, unshaded, no dots; figure 2 is a square, unshaded, 1 dot (top left); figure 3 is a dashed box with a question mark; figure 4 is a square, unshaded, 3 dots (top left, top right, bottom right).\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is a square, unshaded, no dots; figure 2 is a square, unshaded, 1 dot (top left); figure 3 is a dashed box with a question mark; figure 4 is a square, unshaded, 3 dots (top left, top right, bottom right).</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"square\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,28 72,28 72,72 28,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"square\" data-rot=\"0\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"122,28 166,28 166,72 122,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-mark=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"238.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"square\" data-rot=\"0\" data-dots=\"3\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"310,28 354,28 354,72 310,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"302\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"362\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"362\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. The dots go \\(0\\), \\(1\\), ?, \\(3\\), so the covered ticket has \\(2\\) dots and the next two tickets have \\(4\\) and \\(5\\), and \\(0 + 1 + 2 + 3 + 4 + 5 = 15\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Ended the count at the fifth ticket, \\(10\\) dots, because the drawing seems to stop there. The sixth ticket has \\(5\\) dots, so six tickets hold \\(15\\).",
        "misconceptionId": "G8-OTHER:r4-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Copied the last drawn ticket twice for the part past the drawing, \\(3 + 3\\) dots, giving \\(12\\). Those tickets really hold \\(4\\) and \\(5\\) dots, which makes \\(15\\).",
        "misconceptionId": "G8-DOUBLE:r4-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Totalled just the tickets that show, \\(0 + 1 + 3\\), giving \\(4\\). The covered one and the two beyond the drawing add more, up to \\(15\\).",
        "misconceptionId": "G8-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the missing figure in the middle of a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r4-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Ended the count at the fifth ticket, \\(10\\) dots, because the drawing seems to stop there.",
        "remediation": "The sixth ticket has \\(5\\) dots, so six tickets hold \\(15\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:r4-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Number Counted Twice or Left Out — Copied the last drawn ticket twice for the part past the drawing, \\(3 + 3\\) dots, giving \\(12\\).",
        "remediation": "Those tickets really hold \\(4\\) and \\(5\\) dots, which makes \\(15\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r4-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Totalled just the tickets that show, \\(0 + 1 + 3\\), giving \\(4\\).",
        "remediation": "The covered one and the two beyond the drawing add more, up to \\(15\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "From the first view in the figure, a robot facing East rolls it, turns left and rolls, turns right and rolls, turns right and rolls. East is to your right, North away from you and South towards you. Which letter ends on top?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows F on the top, B on the front and D on the right; view 2 shows F on the top, P on the front and J on the right; view 3 shows Y on the top, B on the front and J on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows F on the top, B on the front and D on the right; view 2 shows F on the top, P on the front and J on the right; view 3 shows Y on the top, B on the front and J on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"F\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">F</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"B\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"D\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"F\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">F</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"P\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"J\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">J</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"Y\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">Y</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"B\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"J\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">J</text>\n</svg></div>",
    "options": [
      {
        "text": "J",
        "correct": true,
        "feedback": "Correct. The robot faces East, then North after the left turn, East after the first right turn and South after the second. Rolls E, N, E, S bring J to the top."
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Took the robot to face North at the start instead of East, so every roll was read from the wrong heading. The robot starts facing East, so the rolls are E, N, E, S, and the top ends as J.",
        "misconceptionId": "G8-WORKBACK:r5-B"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Rolled each move the opposite way, so E became W and N became S. The rolls are E, N, E, S as the robot is facing, and the top ends as J.",
        "misconceptionId": "G8-WRONGOP:r5-C"
      },
      {
        "text": "Y",
        "correct": false,
        "feedback": "Chose Y. Made only three of the four rolls and stopped one short. The robot faces East, North, East, South, so there are four rolls, and the fourth brings J to the top.",
        "misconceptionId": "G8-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a die rolled along a walk.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r5-B",
        "description": "Chose B",
        "rootCause": "Inverse Operation Not Used When Working Back — Took the robot to face North at the start instead of East, so every roll was read from the wrong heading.",
        "remediation": "The robot starts facing East, so the rolls are E, N, E, S, and the top ends as J."
      },
      {
        "misconceptionId": "G8-WRONGOP:r5-C",
        "description": "Chose D",
        "rootCause": "Wrong Operation Substituted — Rolled each move the opposite way, so E became W and N became S.",
        "remediation": "The rolls are E, N, E, S as the robot is facing, and the top ends as J."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r5-D",
        "description": "Chose Y",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Made only three of the four rolls and stopped one short.",
        "remediation": "The robot faces East, North, East, South, so there are four rolls, and the fourth brings J to the top."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "Which line contains the first mistake? The names in the Given lines were coded by moving each letter \\(3\\) places back. A learner works out what PXJ is to OLV. Given: PXJ is the brother of BSX. Given: BSX is the mother of OLV. Line \\(1\\): Moving each letter \\(3\\) places on undoes the code. Line \\(2\\): So PXJ is MUG, BSX is YPU and OLV is LIS. Line \\(3\\): MUG is the brother of YPU and YPU is the mother of LIS, so MUG is the uncle of LIS. Line \\(4\\): So the answer is uncle.",
    "options": [
      {
        "text": "Line \\(4\\) (So the answer is uncle)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the answer is uncle). Judged that the answer uncle looked doubtful. Line \\(4\\) repeats the relation found in Line \\(3\\), so it follows from Line \\(3\\); the first wrong step is the decoding in Line \\(2\\).",
        "misconceptionId": "G8-STEP:r6-A"
      },
      {
        "text": "Line \\(2\\) (So PXJ is MUG, BSX is YPU and OLV is LIS)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) moves each letter \\(3\\) places back again, so it repeats the coding instead of undoing it. Moving \\(3\\) places on gives PXJ as SAM, BSX as EVA and OLV as ROY. Line \\(1\\) is right, and Lines \\(3\\) and \\(4\\) follow from Line \\(2\\)."
      },
      {
        "text": "Line \\(1\\) (Moving each letter \\(3\\) places on undoes the code)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Moving each letter \\(3\\) places on undoes the code). Named the first line without checking it. The code moved each letter \\(3\\) places back, so moving each letter \\(3\\) places on undoes it, and Line \\(1\\) is right; the slip comes in the next line.",
        "misconceptionId": "G8-INCOMPLETE:r6-C"
      },
      {
        "text": "Line \\(3\\) (MUG is the brother of YPU and YPU is the mother of LIS, so MUG is the uncle of LIS)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (MUG is the brother of YPU and YPU is the mother of LIS, so MUG is the uncle of LIS). Doubted the relation step. The brother of a mother is her child’s uncle, so Line \\(3\\) is right for the names in Line \\(2\\); it follows from them, and the slip is the decoding before it.",
        "misconceptionId": "G8-STEPCOUNT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked answer that joins a letter-shift code and blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:r6-A",
        "description": "Chose Line \\(4\\) (So the answer is uncle)",
        "rootCause": "Error Location Misidentified — Judged that the answer uncle looked doubtful.",
        "remediation": "Line \\(4\\) repeats the relation found in Line \\(3\\), so it follows from Line \\(3\\); the first wrong step is the decoding in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r6-C",
        "description": "Chose Line \\(1\\) (Moving each letter \\(3\\) places on undoes the code)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named the first line without checking it.",
        "remediation": "The code moved each letter \\(3\\) places back, so moving each letter \\(3\\) places on undoes it, and Line \\(1\\) is right; the slip comes in the next line."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r6-D",
        "description": "Chose Line \\(3\\) (MUG is the brother of YPU and YPU is the mother of LIS, so MUG is the uncle of LIS)",
        "rootCause": "Counting Pattern Step Misapplied — Doubted the relation step.",
        "remediation": "The brother of a mother is her child’s uncle, so Line \\(3\\) is right for the names in Line \\(2\\); it follows from them, and the slip is the decoding before it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "A row of \\(18\\) seats holds numbers that fall by \\(5\\) from left to right. The 4th seat from the right holds \\(98\\). What number is in the 7th seat from the left?",
    "options": [
      {
        "text": "\\(133\\)",
        "correct": false,
        "feedback": "Chose \\(133\\). Counted \\(7\\) steps between the two seats instead of \\(8\\), \\(98 + 7 × 5 = 133\\). The 4th from the right is the 15th from the left, and from the 15th back to the 7th is \\(15 − 7 = 8\\) steps.",
        "misconceptionId": "G8-COUNT:r7-A"
      },
      {
        "text": "\\(83\\)",
        "correct": false,
        "feedback": "Chose \\(83\\). Treated \\(98\\) as the 4th seat from the left, so the 7th is \\(3\\) steps on, \\(98 − 3 × 5 = 83\\). The \\(98\\) sits 4th from the right end, which is the 15th from the left.",
        "misconceptionId": "G8-STEPCOUNT:r7-B"
      },
      {
        "text": "\\(138\\)",
        "correct": true,
        "feedback": "Correct. The 4th seat from the right of \\(18\\) is the \\(18 − 4 + 1\\) = 15th from the left. The 7th seat is \\(8\\) seats to its left, where the numbers are larger, so the number is \\(98 + 8 × 5 = 138\\)."
      },
      {
        "text": "\\(143\\)",
        "correct": false,
        "feedback": "Chose \\(143\\). Counted \\(9\\) steps between the two seats instead of \\(8\\), \\(98 + 9 × 5 = 143\\). From the 15th seat to the 7th there are \\(15 − 7 = 8\\) steps, so the number is \\(98 + 40 = 138\\).",
        "misconceptionId": "G8-COUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back along an adding series to a place found from the other end.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r7-A",
        "description": "Chose \\(133\\)",
        "rootCause": "Counting Off-By-One — Counted \\(7\\) steps between the two seats instead of \\(8\\), \\(98 + 7 × 5 = 133\\).",
        "remediation": "The 4th from the right is the 15th from the left, and from the 15th back to the 7th is \\(15 − 7 = 8\\) steps."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r7-B",
        "description": "Chose \\(83\\)",
        "rootCause": "Counting Pattern Step Misapplied — Treated \\(98\\) as the 4th seat from the left, so the 7th is \\(3\\) steps on, \\(98 − 3 × 5 = 83\\).",
        "remediation": "The \\(98\\) sits 4th from the right end, which is the 15th from the left."
      },
      {
        "misconceptionId": "G8-COUNT:r7-D",
        "description": "Chose \\(143\\)",
        "rootCause": "Counting Off-By-One — Counted \\(9\\) steps between the two seats instead of \\(8\\), \\(98 + 9 × 5 = 143\\).",
        "remediation": "From the 15th seat to the 7th there are \\(15 − 7 = 8\\) steps, so the number is \\(98 + 40 = 138\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Pupils F, G, H, J and L stand in a row, and each holds a word. Four of the words contain the letter R. Which pupil stands \\(2\\) places to the right of the pupil holding the other word? Given: F, G, H, J and L hold FLAME, CRISP, BRICK, TRAIN and STORM, respectively. Given: H is at the left end. Given: G is at the right end. Given: J is immediately left of G. Given: F is immediately left of J. Given: L is 2nd from the left.",
    "options": [
      {
        "text": "J",
        "correct": false,
        "feedback": "Chose J. Moved only \\(1\\) place to the right of F, which reaches J; the question asks for \\(2\\) places to the right, which passes J and reaches G.",
        "misconceptionId": "G8-WRONGQ:r8-A"
      },
      {
        "text": "L",
        "correct": false,
        "feedback": "Chose L. Counted \\(1\\) place to the left of F, which reaches L, and not \\(2\\) places to the right; the row H, L, F, J, G puts G two places on from F.",
        "misconceptionId": "G8-COUNT:r8-B"
      },
      {
        "text": "H",
        "correct": false,
        "feedback": "Chose H. Counted \\(2\\) places to the left of F, which reaches H, although the question asks for the right; \\(2\\) places to the right of F in the row H, L, F, J, G reaches G.",
        "misconceptionId": "G8-WRONGQ:r8-C"
      },
      {
        "text": "G",
        "correct": true,
        "feedback": "Correct. BRICK, STORM, TRAIN and CRISP each contain an R but FLAME does not, so F holds the odd word. The row is H, L, F, J, G, and \\(2\\) places to the right of F is G."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the odd word and then a place in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:r8-A",
        "description": "Chose J",
        "rootCause": "Wrong Value Reported — Moved only \\(1\\) place to the right of F, which reaches J; the question asks for \\(2\\) places to the right, which passes J and reaches G.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-COUNT:r8-B",
        "description": "Chose L",
        "rootCause": "Counting Off-By-One — Counted \\(1\\) place to the left of F, which reaches L, and not \\(2\\) places to the right; the row H, L, F, J, G puts G two places on from F.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-WRONGQ:r8-C",
        "description": "Chose H",
        "rootCause": "Wrong Value Reported — Counted \\(2\\) places to the left of F, which reaches H, although the question asks for the right; \\(2\\) places to the right of F in the row H, L, F, J, G reaches G.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Six friends, P to U, take seats in a row of \\(9\\), and P sits at the right end. Their seat numbers, counted from the right end, follow a series with alternating steps, in alphabetical order. Who has the 3rd seat from the left? Terms: \\(1\\), \\(3\\), \\(4\\), \\(6\\)",
    "options": [
      {
        "text": "T",
        "correct": true,
        "feedback": "Correct. The steps alternate +\\(2\\), +\\(1\\), so the seats counted from the right are \\(1\\), \\(3\\), \\(4\\), \\(6\\), \\(7\\), \\(9\\) for P, Q, R, S, T, U. The 3rd seat from the left is seat \\(9 − 3 + 1 = 7\\) from the right, which is T's."
      },
      {
        "text": "S",
        "correct": false,
        "feedback": "Chose S. Converted the place the wrong way, using \\(9 − 3 = 6\\) as the seat counted from the right. The 3rd seat from the left is seat \\(9 − 3 + 1 = 7\\) from the right, and S sits in seat \\(6\\).",
        "misconceptionId": "G8-COUNT:r9-B"
      },
      {
        "text": "U",
        "correct": false,
        "feedback": "Chose U. Went one friend too far in the order, giving seat \\(7\\) to the sixth friend. The series \\(1\\), \\(3\\), \\(4\\), \\(6\\), \\(7\\), \\(9\\) gives seat \\(7\\) to the fifth friend, T.",
        "misconceptionId": "G8-CONGRUENT:r9-C"
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Counted from the wrong end, taking seat \\(3\\) counted from the right as the 3rd seat from the left. Seat \\(3\\) from the right is Q's, but the 3rd seat from the left is seat \\(7\\) from the right.",
        "misconceptionId": "G8-COUNT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for seats in a row that follow a series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r9-B",
        "description": "Chose S",
        "rootCause": "Counting Off-By-One — Converted the place the wrong way, using \\(9 − 3 = 6\\) as the seat counted from the right.",
        "remediation": "The 3rd seat from the left is seat \\(9 − 3 + 1 = 7\\) from the right, and S sits in seat \\(6\\)."
      },
      {
        "misconceptionId": "G8-CONGRUENT:r9-C",
        "description": "Chose U",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Went one friend too far in the order, giving seat \\(7\\) to the sixth friend.",
        "remediation": "The series \\(1\\), \\(3\\), \\(4\\), \\(6\\), \\(7\\), \\(9\\) gives seat \\(7\\) to the fifth friend, T."
      },
      {
        "misconceptionId": "G8-COUNT:r9-D",
        "description": "Chose Q",
        "rootCause": "Counting Off-By-One — Counted from the wrong end, taking seat \\(3\\) counted from the right as the 3rd seat from the left.",
        "remediation": "Seat \\(3\\) from the right is Q's, but the 3rd seat from the left is seat \\(7\\) from the right."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "A strip of signs in the figure follows one pattern, and each shading has a code letter. The next three signs make a word, read left to right, and each letter then moves \\(2\\) places on. What word is sent? Code: unshaded is G; bottom half shaded is O; fully shaded is D<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 476 100\" width=\"476\" height=\"100\" role=\"img\" aria-label=\"A row of 5 figures, from left to right: figure 1 is an arrow pointing up, with its bottom half shaded, no dots; figure 2 is an arrow pointing up, unshaded, no dots; figure 3 is an arrow pointing up, fully shaded, no dots; figure 4 is an arrow pointing up, with its bottom half shaded, no dots; figure 5 is an arrow pointing up, unshaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 5 figures, from left to right: figure 1 is an arrow pointing up, with its bottom half shaded, no dots; figure 2 is an arrow pointing up, unshaded, no dots; figure 3 is an arrow pointing up, fully shaded, no dots; figure 4 is an arrow pointing up, with its bottom half shaded, no dots; figure 5 is an arrow pointing up, unshaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"half\" points=\"43.4,72 43.4,50 56.6,50 56.6,72\" fill=\"#1f2937\" stroke=\"none\"/>\n<polygon class=\"body\" points=\"43.4,72 43.4,45.6 34.6,45.6 50,28 65.4,45.6 56.6,45.6 56.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"137.4,72 137.4,45.6 128.6,45.6 144,28 159.4,45.6 150.6,45.6 150.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"231.4,72 231.4,45.6 222.6,45.6 238,28 253.4,45.6 244.6,45.6 244.6,72\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"half\" points=\"325.4,72 325.4,50 338.6,50 338.6,72\" fill=\"#1f2937\" stroke=\"none\"/>\n<polygon class=\"body\" points=\"325.4,72 325.4,45.6 316.6,45.6 332,28 347.4,45.6 338.6,45.6 338.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"419.4,72 419.4,45.6 410.6,45.6 426,28 441.4,45.6 432.6,45.6 432.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "IQF",
        "correct": false,
        "feedback": "Chose IQF. Wrote the three letters in the reverse order, GOD, and then moved each letter \\(2\\) places on to IQF. The signs are read from left to right, so the word is DOG and the word sent is FQI.",
        "misconceptionId": "G8-ORDERROT:r10-A"
      },
      {
        "text": "HSK",
        "correct": false,
        "feedback": "Chose HSK. Moved each letter of DOG \\(4\\) places on to HSK, applying the \\(2\\) places twice. The letters move \\(2\\) places on, so D, O and G become F, Q and I.",
        "misconceptionId": "G8-DOUBLE:r10-B"
      },
      {
        "text": "FQI",
        "correct": true,
        "feedback": "Correct. The shading goes one place back each sign, half, none, full, half, none, so the next three signs are full, half, none, which code to D, O, G. The word DOG with each letter moved \\(2\\) places on is FQI."
      },
      {
        "text": "FOG",
        "correct": false,
        "feedback": "Chose FOG. Moved only the first letter of DOG \\(2\\) places on, to FOG, and left the other two letters alone. Every letter moves \\(2\\) places on, so D, O and G become F, Q and I.",
        "misconceptionId": "G8-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the next figure when the shading moves on, coded as letters and shifted.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERROT:r10-A",
        "description": "Chose IQF",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Wrote the three letters in the reverse order, GOD, and then moved each letter \\(2\\) places on to IQF.",
        "remediation": "The signs are read from left to right, so the word is DOG and the word sent is FQI."
      },
      {
        "misconceptionId": "G8-DOUBLE:r10-B",
        "description": "Chose HSK",
        "rootCause": "Number Counted Twice or Left Out — Moved each letter of DOG \\(4\\) places on to HSK, applying the \\(2\\) places twice.",
        "remediation": "The letters move \\(2\\) places on, so D, O and G become F, Q and I."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r10-D",
        "description": "Chose FOG",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Moved only the first letter of DOG \\(2\\) places on, to FOG, and left the other two letters alone.",
        "remediation": "Every letter moves \\(2\\) places on, so D, O and G become F, Q and I."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "Under the code, what is H − R + T for the standard die in the figure? Here H is the number on the face opposite the front face of the first view, R is its right face number and T is its top face number. Code: + means −; − means ×; × means +<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 130\" width=\"222\" height=\"130\" role=\"img\" aria-label=\"2 views of the same die, each showing three faces that meet at one corner: view 1 shows 2 on the top, 3 on the front and 6 on the right; view 2 shows 3 on the top, 5 on the front and 6 on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>2 views of the same die, each showing three faces that meet at one corner: view 1 shows 2 on the top, 3 on the front and 6 on the right; view 2 shows 3 on the top, 5 on the front and 6 on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"2\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">2</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"3\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">3</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"6\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">6</text>\n<line class=\"ul\" data-view=\"0\" data-face=\"right\" x1=\"77.5\" y1=\"85.3\" x2=\"86.5\" y2=\"85.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"3\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">3</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"5\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">5</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"6\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">6</text>\n<line class=\"ul\" data-view=\"1\" data-face=\"right\" x1=\"191.5\" y1=\"85.3\" x2=\"200.5\" y2=\"85.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Found H as \\(6\\) minus the front number, which is \\(3\\), instead of \\(7\\) minus it, and got \\(3 × 6 − 2\\). Opposite faces sum to \\(7\\), so H is \\(4\\) and the sum is \\(4 × 6 − 2\\), which is \\(22\\).",
        "misconceptionId": "G8-SIGN:r11-A"
      },
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. H is \\(7 − 3\\), which is \\(4\\). The code turns H − R + T into \\(4 × 6 − 2\\), so \\(4 × 6\\) is \\(24\\) and \\(24 − 2\\) is \\(22\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Swapped only the signs, reading − as + and + as −, and got \\(4 + 6 − 2\\), which is \\(8\\). The code says − means × and + means −, so the sum is \\(4 × 6 − 2\\), which is \\(22\\).",
        "misconceptionId": "G8-SIGN:r11-C"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Opposed the top face instead of the front face, so H came out as \\(5\\), and \\(5 × 6 − 2\\) is \\(28\\). The question names the front face, whose opposite is \\(4\\), so the sum is \\(4 × 6 − 2\\), which is \\(22\\).",
        "misconceptionId": "G8-WRONGOP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the opposite faces of a standard die.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r11-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Sign Error (Negative Numbers) — Found H as \\(6\\) minus the front number, which is \\(3\\), instead of \\(7\\) minus it, and got \\(3 × 6 − 2\\).",
        "remediation": "Opposite faces sum to \\(7\\), so H is \\(4\\) and the sum is \\(4 × 6 − 2\\), which is \\(22\\)."
      },
      {
        "misconceptionId": "G8-SIGN:r11-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped only the signs, reading − as + and + as −, and got \\(4 + 6 − 2\\), which is \\(8\\).",
        "remediation": "The code says − means × and + means −, so the sum is \\(4 × 6 − 2\\), which is \\(22\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r11-D",
        "description": "Chose \\(28\\)",
        "rootCause": "Wrong Operation Substituted — Opposed the top face instead of the front face, so H came out as \\(5\\), and \\(5 × 6 − 2\\) is \\(28\\).",
        "remediation": "The question names the front face, whose opposite is \\(4\\), so the sum is \\(4 × 6 − 2\\), which is \\(22\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The faces of the die in the figure carry real letters, coded as in the Code line. What is printed for the real letter on the face opposite the face whose printed letter is G? Code: each real letter is printed \\(2\\) places back<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows N on the top, T on the front and I on the right; view 2 shows W on the top, E on the front and B on the right; view 3 shows I on the top, B on the front and E on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows N on the top, T on the front and I on the right; view 2 shows W on the top, E on the front and B on the right; view 3 shows I on the top, B on the front and E on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"N\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">N</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"T\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">T</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"I\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">I</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"W\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">W</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"E\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">E</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"B\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"I\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">I</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"B\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"E\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "W",
        "correct": false,
        "feedback": "Chose W. Stopped at the real letter W of the opposite face and never printed it. The question asks for the printed letter, and W moved \\(2\\) places back is U.",
        "misconceptionId": "G8-WRONGOP:r12-A"
      },
      {
        "text": "G",
        "correct": false,
        "feedback": "Chose G. Answered with G, the letter the question already gives for the marked face, so the opposite face was never used. The opposite face carries W, and W moved \\(2\\) places back is U.",
        "misconceptionId": "G8-INCOMPLETE:r12-B"
      },
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Started the other way round: moved G \\(2\\) places back to E instead of on to I, so the wrong face was used and its opposite T printed back to R. G is the printed form of I, and the opposite of I is W, which prints as U.",
        "misconceptionId": "G8-WORKBACK:r12-C"
      },
      {
        "text": "U",
        "correct": true,
        "feedback": "Correct. G printed \\(2\\) places back means the real letter is \\(2\\) places on, I. I shares a view with N, T, B and E, so the opposite face is W, and W printed \\(2\\) places back is U."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a die face found by elimination and a letter-shift code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r12-A",
        "description": "Chose W",
        "rootCause": "Wrong Operation Substituted — Stopped at the real letter W of the opposite face and never printed it.",
        "remediation": "The question asks for the printed letter, and W moved \\(2\\) places back is U."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r12-B",
        "description": "Chose G",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Answered with G, the letter the question already gives for the marked face, so the opposite face was never used.",
        "remediation": "The opposite face carries W, and W moved \\(2\\) places back is U."
      },
      {
        "misconceptionId": "G8-WORKBACK:r12-C",
        "description": "Chose R",
        "rootCause": "Inverse Operation Not Used When Working Back — Started the other way round: moved G \\(2\\) places back to E instead of on to I, so the wrong face was used and its opposite T printed back to R.",
        "remediation": "G is the printed form of I, and the opposite of I is W, which prints as U."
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
  title: "Logical Reasoning — Synthesis",
  subtitle: "Grade 8 · Level 3 · Synthesis",
  description: "Series and operations, coding, decoding and classification, relations, direction and rank, figure series and odd figure out, and mirror and water images, dice and cubes — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including finding the first mistake in a worked solution. Many questions join two ideas, so write your working before you choose. It is untimed. A shift of 1 turns A into B, B into C and so on, and Z into A. Alphabet positions are A = 1 to Z = 26. North is up the page; turning right means turning 90 degrees clockwise from the way you face, and turning left means 90 degrees anticlockwise. In a row, places are counted from the left or from the right, and \"between\" does not count the two people named. Relations use only the usual words, such as father, uncle, cousin and niece. A mirror image is the left-right flip of a picture and a water image is its top-bottom flip. On a die, the six faces carry different labels, two opposite faces never show together, and pictures of a die are always of the same die. In a row of figures, every step changes in the same way. A pattern rule is named in the question or fixed by at least five terms. When a code gives the symbols new meanings, replace each symbol by what it now means and then work out the sum in the usual order: multiplication before addition and subtraction, otherwise from left to right. You do not need a calculator, and you may not use one. Some questions show a picture: read it carefully. A picture is drawn exactly as described, and each step in a row of figures changes in the same way.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
