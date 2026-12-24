// Logical Reasoning — Grade 8, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch23-logical-reasoning-level-2.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch23LogicalReasoningL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-23-logical-reasoning";
const CHAPTER_NAME = "Logical Reasoning";
const LEVEL = 2;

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
    "question": "A pupil counts down from \\(80\\) in equal steps and says the numbers shown. What number comes next? Terms: \\(80\\), \\(75\\), \\(70\\), \\(65\\)",
    "options": [
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Added the step of \\(5\\) to \\(65\\) and got \\(70\\). The numbers go down, so the step is taken away: \\(65 − 5 = 60\\).",
        "misconceptionId": "G8-STEPCOUNT:w1-A"
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Took the step across the whole list, \\(80 − 65 = 15\\), and subtracted it, \\(65 − 15 = 50\\). The step is the drop between neighbouring numbers, \\(5\\), so the next number is \\(60\\).",
        "misconceptionId": "G8-STEPCOUNT:w1-B"
      },
      {
        "text": "\\(60\\)",
        "correct": true,
        "feedback": "Correct. The numbers drop by \\(5\\) each time, so the next number is \\(65 − 5 = 60\\)."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Subtracted the step twice, \\(65 − 5 − 5 = 55\\). The step is taken away once, so the next number is \\(60\\).",
        "misconceptionId": "G8-STEPCOUNT:w1-D"
      }
    ],
    "retryHint": "Find how much the numbers change between two neighbours, say whether it is up or down, and apply that change once to the last number.",
    "backward": "Stage 9 Chapter 9, term-to-term rules and the nth term of a linear sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:w1-A",
        "description": "Chose \\(70\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step of \\(5\\) to \\(65\\) and got \\(70\\).",
        "remediation": "The numbers go down, so the step is taken away: \\(65 − 5 = 60\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:w1-B",
        "description": "Chose \\(50\\)",
        "rootCause": "Counting Pattern Step Misapplied — Took the step across the whole list, \\(80 − 65 = 15\\), and subtracted it, \\(65 − 15 = 50\\).",
        "remediation": "The step is the drop between neighbouring numbers, \\(5\\), so the next number is \\(60\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:w1-D",
        "description": "Chose \\(55\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted the step twice, \\(65 − 5 − 5 = 55\\).",
        "remediation": "The step is taken away once, so the next number is \\(60\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "In a game, every letter moves \\(4\\) places on in the alphabet. Which letter does the letter F become?",
    "options": [
      {
        "text": "J",
        "correct": true,
        "feedback": "Correct. Counting \\(4\\) places on from F passes G, H and I and lands on J, so F becomes J."
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Moved F \\(4\\) places back instead of on, which lands on B; the game moves letters on, so counting forward from F through G, H and I lands on J.",
        "misconceptionId": "G8-WORKBACK:w2-B"
      },
      {
        "text": "I",
        "correct": false,
        "feedback": "Chose I. Counted the starting letter as the first place, so F moved only \\(3\\) places on; counting \\(4\\) places on from F passes G, H and I and lands on J, not I.",
        "misconceptionId": "G8-WORKBACK:w2-C"
      },
      {
        "text": "K",
        "correct": false,
        "feedback": "Chose K. Counted both the starting letter and the landing letter, so F moved \\(5\\) places on to K; moving \\(4\\) places on from F lands on J.",
        "misconceptionId": "G8-OVERLAP:w2-D"
      }
    ],
    "retryHint": "Start at the letter and count on one place at a time through the alphabet, as many places as the game says, then write the letter you reach.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers letter-shift codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w2-B",
        "description": "Chose B",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved F \\(4\\) places back instead of on, which lands on B; the game moves letters on, so counting forward from F through G, H and I lands on J.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-WORKBACK:w2-C",
        "description": "Chose I",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted the starting letter as the first place, so F moved only \\(3\\) places on; counting \\(4\\) places on from F passes G, H and I and lands on J, not I.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-OVERLAP:w2-D",
        "description": "Chose K",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted both the starting letter and the landing letter, so F moved \\(5\\) places on to K; moving \\(4\\) places on from F lands on J.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "A pointer on a notice board faces South. It turns right, then right, then right. Which way does it face at the end?",
    "options": [
      {
        "text": "West",
        "correct": false,
        "feedback": "Chose West. Took every turn the other way, reading right as left, so South turns left to East, left to North, left to West. A right turn is clockwise.",
        "misconceptionId": "G8-NEGATIVE:w3-A"
      },
      {
        "text": "North",
        "correct": false,
        "feedback": "Chose North. Counted only two of the three turns, so the pointer stops after South to West to North. The third right turn takes North to East.",
        "misconceptionId": "G8-COUNT:w3-B"
      },
      {
        "text": "South",
        "correct": false,
        "feedback": "Chose South. Gave the direction the pointer started in, as if the turns had undone each other. Three turns of the same kind never bring the pointer back to its start.",
        "misconceptionId": "G8-ATLEAST:w3-C"
      },
      {
        "text": "East",
        "correct": true,
        "feedback": "Correct. South turns right to West, West turns right to North, and North turns right to East."
      }
    ],
    "retryHint": "Turn the pointer one quarter-turn at a time, and write the direction it faces after each turn before the next.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NEGATIVE:w3-A",
        "description": "Chose West",
        "rootCause": "Negative Number Error (Temperature) — Took every turn the other way, reading right as left, so South turns left to East, left to North, left to West.",
        "remediation": "A right turn is clockwise."
      },
      {
        "misconceptionId": "G8-COUNT:w3-B",
        "description": "Chose North",
        "rootCause": "Counting Off-By-One — Counted only two of the three turns, so the pointer stops after South to West to North.",
        "remediation": "The third right turn takes North to East."
      },
      {
        "misconceptionId": "G8-ATLEAST:w3-C",
        "description": "Chose South",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Gave the direction the pointer started in, as if the turns had undone each other.",
        "remediation": "Three turns of the same kind never bring the pointer back to its start."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "Road signs in a row are being put up one by one. Which way does the sign at the question mark point?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 570 100\" width=\"570\" height=\"100\" role=\"img\" aria-label=\"A row of 6 figures, from left to right: figure 1 is an arrow pointing up, unshaded, no dots; figure 2 is an arrow pointing right, unshaded, no dots; figure 3 is an arrow pointing down, unshaded, no dots; figure 4 is an arrow pointing left, unshaded, no dots; figure 5 is an arrow pointing up, unshaded, no dots; figure 6 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 6 figures, from left to right: figure 1 is an arrow pointing up, unshaded, no dots; figure 2 is an arrow pointing right, unshaded, no dots; figure 3 is an arrow pointing down, unshaded, no dots; figure 4 is an arrow pointing left, unshaded, no dots; figure 5 is an arrow pointing up, unshaded, no dots; figure 6 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"43.4,72 43.4,45.6 34.6,45.6 50,28 65.4,45.6 56.6,45.6 56.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"122,43.4 148.4,43.4 148.4,34.6 166,50 148.4,65.4 148.4,56.6 122,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"244.6,28 244.6,54.4 253.4,54.4 238,72 222.6,54.4 231.4,54.4 231.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"354,56.6 327.6,56.6 327.6,65.4 310,50 327.6,34.6 327.6,43.4 354,43.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"419.4,72 419.4,45.6 410.6,45.6 426,28 441.4,45.6 432.6,45.6 432.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"5\" data-mark=\"1\">\n<rect class=\"frame\" x=\"478\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"520.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded arrow pointing left",
        "correct": false,
        "feedback": "Chose an unshaded arrow pointing left. Turned the last sign a quarter turn anticlockwise, so it pointed left again. The row turns clockwise, so after up comes right.",
        "misconceptionId": "G8-WORKBACK:w4-A"
      },
      {
        "text": "an unshaded arrow pointing right",
        "correct": true,
        "feedback": "Correct. The arrow points up, right, down, left, up, so each sign is a quarter turn clockwise from the one before, and the next sign points right."
      },
      {
        "text": "an unshaded arrow pointing up",
        "correct": false,
        "feedback": "Chose an unshaded arrow pointing up. Gave the last sign again, pointing up. Each step is a quarter turn clockwise, so after up comes right.",
        "misconceptionId": "G8-WORKBACK:w4-C"
      },
      {
        "text": "an unshaded arrow pointing down",
        "correct": false,
        "feedback": "Chose an unshaded arrow pointing down. Turned the last sign a half turn, so it pointed down. Each step is only a quarter turn, so after up comes right.",
        "misconceptionId": "G8-SIGN:w4-D"
      }
    ],
    "retryHint": "Say which way the arrow points in each sign and how far it has turned from the one before.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w4-A",
        "description": "Chose an unshaded arrow pointing left",
        "rootCause": "Inverse Operation Not Used When Working Back — Turned the last sign a quarter turn anticlockwise, so it pointed left again.",
        "remediation": "The row turns clockwise, so after up comes right."
      },
      {
        "misconceptionId": "G8-WORKBACK:w4-C",
        "description": "Chose an unshaded arrow pointing up",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the last sign again, pointing up.",
        "remediation": "Each step is a quarter turn clockwise, so after up comes right."
      },
      {
        "misconceptionId": "G8-SIGN:w4-D",
        "description": "Chose an unshaded arrow pointing down",
        "rootCause": "Sign Error (Negative Numbers) — Turned the last sign a half turn, so it pointed down.",
        "remediation": "Each step is only a quarter turn, so after up comes right."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "A word printed on a ticket is held beside a vertical mirror. Which panel in the figure shows the word as the mirror shows it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352 194\" width=\"352\" height=\"194\" role=\"img\" aria-label=\"4 separate panels labelled A to D, each a dot-matrix picture of the letters TRIP in dot-matrix capitals, shown in different orientations.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror_options\" data-pitch=\"6\" data-n=\"4\">\n<title>4 separate panels labelled A to D, each a dot-matrix picture of the letters TRIP in dot-matrix capitals, shown in different orientations.</title>\n<g class=\"option\" data-i=\"0\" data-x=\"22\" data-y=\"22\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"14\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"91\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">A</text>\n<g class=\"option\" data-i=\"1\" data-x=\"192\" data-y=\"22\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"184\" y=\"14\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"261\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">B</text>\n<g class=\"option\" data-i=\"2\" data-x=\"22\" data-y=\"108\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"100\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"91\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">C</text>\n<g class=\"option\" data-i=\"3\" data-x=\"192\" data-y=\"108\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"184\" y=\"100\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"261\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Panel A",
        "correct": false,
        "feedback": "Chose Panel A. The chosen panel copies the ticket exactly, so the mirror is ignored. The panel that matches the flip is Panel D.",
        "misconceptionId": "G8-INCOMPLETE:w5-A"
      },
      {
        "text": "Panel B",
        "correct": false,
        "feedback": "Chose Panel B. The chosen panel swaps top and bottom of the ticket, which is how water behaves and not a vertical mirror. The panel that matches the flip is Panel D.",
        "misconceptionId": "G8-SWAP:w5-B"
      },
      {
        "text": "Panel C",
        "correct": false,
        "feedback": "Chose Panel C. The chosen panel turns the ticket upside down as well as back to front, a half turn, which no mirror does. The panel that matches the flip is Panel D.",
        "misconceptionId": "G8-CLUEREV:w5-C"
      },
      {
        "text": "Panel D",
        "correct": true,
        "feedback": "Correct. A vertical mirror flips the word left to right, so the last letter comes first and every letter faces the other way, which is Panel D."
      }
    ],
    "retryHint": "Picture the ticket in a real mirror: which end of the word is nearest the mirror, and which way does each letter face?",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w5-A",
        "description": "Chose Panel A",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The chosen panel copies the ticket exactly, so the mirror is ignored.",
        "remediation": "The panel that matches the flip is Panel D."
      },
      {
        "misconceptionId": "G8-SWAP:w5-B",
        "description": "Chose Panel B",
        "rootCause": "Values Swapped (Order Confused) — The chosen panel swaps top and bottom of the ticket, which is how water behaves and not a vertical mirror.",
        "remediation": "The panel that matches the flip is Panel D."
      },
      {
        "misconceptionId": "G8-CLUEREV:w5-C",
        "description": "Chose Panel C",
        "rootCause": "Clue Reversed or Left Out (Deduction) — The chosen panel turns the ticket upside down as well as back to front, a half turn, which no mirror does.",
        "remediation": "The panel that matches the flip is Panel D."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A locker label HQZ is written in a code that uses each letter’s place in the alphabet, with A as \\(1\\). The numbers go up by the same amount each time. What number comes next?",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). Gave the last coded number, \\(26\\), which is the 3rd number. The series goes on: \\(26 + 9 = 35\\).",
        "misconceptionId": "G8-OTHER:w6-A"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Added \\(1\\) to \\(26\\) as if the next letter after Z were next in line. The numbers follow the series, which adds \\(9\\), so the next is \\(26 + 9 = 35\\).",
        "misconceptionId": "G8-WRONGOP:w6-B"
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. The label gives \\(8\\), \\(17\\), \\(26\\), which go up by \\(9\\) each time, so the next number is \\(26 + 9 = 35\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Gave the amount added each time instead of the next number. The next number is \\(26 + 9 = 35\\).",
        "misconceptionId": "G8-WRONGOP:w6-D"
      }
    ],
    "retryHint": "Write each letter of the label as its place in the alphabet, find the amount added each time, then add it to the last number.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers number-for-letter codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w6-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the last coded number, \\(26\\), which is the 3rd number.",
        "remediation": "The series goes on: \\(26 + 9 = 35\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w6-B",
        "description": "Chose \\(27\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\) to \\(26\\) as if the next letter after Z were next in line.",
        "remediation": "The numbers follow the series, which adds \\(9\\), so the next is \\(26 + 9 = 35\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w6-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Gave the amount added each time instead of the next number.",
        "remediation": "The next number is \\(26 + 9 = 35\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A locker label writes each letter of a made-up code as its place in the alphabet. Which letters are written \\(12\\)-\\(15\\)-\\(2\\)-\\(9\\)?",
    "options": [
      {
        "text": "LOBI",
        "correct": true,
        "feedback": "Correct. The 12th letter is L, the 15th is O, the 2nd is B and the 9th is I, so the label stands for LOBI."
      },
      {
        "text": "OLYR",
        "correct": false,
        "feedback": "Chose OLYR. Counted the places from the Z end of the alphabet, so \\(12\\) gave O; the count starts at A as \\(1\\), so \\(12\\) is L, \\(15\\) is O and \\(2\\) is B.",
        "misconceptionId": "G8-COUNT:w7-B"
      },
      {
        "text": "ABAEBI",
        "correct": false,
        "feedback": "Chose ABAEBI. Split the two-digit numbers into single digits, so \\(12\\) became A and B and \\(15\\) became A and E; each number between the hyphens is one letter, so \\(12\\) is L and \\(15\\) is O.",
        "misconceptionId": "G8-ORDER:w7-C"
      },
      {
        "text": "MPCJ",
        "correct": false,
        "feedback": "Chose MPCJ. Started the count at A as \\(0\\), so each number named the letter after the right one; A is the 1st letter, so \\(12\\) is L and \\(15\\) is O, not M and P.",
        "misconceptionId": "G8-OTHER:w7-D"
      }
    ],
    "retryHint": "Treat each number between the hyphens as one letter and count along the alphabet from A as \\(1\\) to reach it.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers number-for-letter codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w7-B",
        "description": "Chose OLYR",
        "rootCause": "Counting Off-By-One — Counted the places from the Z end of the alphabet, so \\(12\\) gave O; the count starts at A as \\(1\\), so \\(12\\) is L, \\(15\\) is O and \\(2\\) is B.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-ORDER:w7-C",
        "description": "Chose ABAEBI",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Split the two-digit numbers into single digits, so \\(12\\) became A and B and \\(15\\) became A and E; each number between the hyphens is one letter, so \\(12\\) is L and \\(15\\) is O.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G8-OTHER:w7-D",
        "description": "Chose MPCJ",
        "rootCause": "Not Yet Grouped (Grade 8) — Started the count at A as \\(0\\), so each number named the letter after the right one; A is the 1st letter, so \\(12\\) is L and \\(15\\) is O, not M and P.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "A sign on a pier is reflected in calm water just below it. Which panel in the figure shows the water's picture of the sign?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352 194\" width=\"352\" height=\"194\" role=\"img\" aria-label=\"4 separate panels labelled A to D, each a dot-matrix picture of the letters PLUG in dot-matrix capitals, shown in different orientations.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror_options\" data-pitch=\"6\" data-n=\"4\">\n<title>4 separate panels labelled A to D, each a dot-matrix picture of the letters PLUG in dot-matrix capitals, shown in different orientations.</title>\n<g class=\"option\" data-i=\"0\" data-x=\"22\" data-y=\"22\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"14\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"91\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">A</text>\n<g class=\"option\" data-i=\"1\" data-x=\"192\" data-y=\"22\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"184\" y=\"14\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"261\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">B</text>\n<g class=\"option\" data-i=\"2\" data-x=\"22\" data-y=\"108\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"100\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"91\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">C</text>\n<g class=\"option\" data-i=\"3\" data-x=\"192\" data-y=\"108\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"184\" y=\"100\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"261\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Panel A",
        "correct": false,
        "feedback": "Chose Panel A. The chosen panel turns the sign a half turn, so it is also back to front, which still water would not do. The panel that matches the flip is Panel B.",
        "misconceptionId": "G8-WORKBACK:w8-A"
      },
      {
        "text": "Panel B",
        "correct": true,
        "feedback": "Correct. Water below the word flips it top to bottom, so every letter is upside down while the letters stay in the same order, which is Panel B."
      },
      {
        "text": "Panel C",
        "correct": false,
        "feedback": "Chose Panel C. The chosen panel swaps the left and right of the sign, as a mirror on a wall would, and not as water below does. The panel that matches the flip is Panel B.",
        "misconceptionId": "G8-SIGN:w8-C"
      },
      {
        "text": "Panel D",
        "correct": false,
        "feedback": "Chose Panel D. The chosen panel shows the sign untouched, as if the pier had no reflection. The panel that matches the flip is Panel B.",
        "misconceptionId": "G8-SIGN:w8-D"
      }
    ],
    "retryHint": "Picture the sign above the water line: which edge of the sign touches the water, and what happens to the letters nearest it?",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers water images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w8-A",
        "description": "Chose Panel A",
        "rootCause": "Inverse Operation Not Used When Working Back — The chosen panel turns the sign a half turn, so it is also back to front, which still water would not do.",
        "remediation": "The panel that matches the flip is Panel B."
      },
      {
        "misconceptionId": "G8-SIGN:w8-C",
        "description": "Chose Panel C",
        "rootCause": "Sign Error (Negative Numbers) — The chosen panel swaps the left and right of the sign, as a mirror on a wall would, and not as water below does.",
        "remediation": "The panel that matches the flip is Panel B."
      },
      {
        "misconceptionId": "G8-SIGN:w8-D",
        "description": "Chose Panel D",
        "rootCause": "Sign Error (Negative Numbers) — The chosen panel shows the sign untouched, as if the pier had no reflection.",
        "remediation": "The panel that matches the flip is Panel B."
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
    "question": "Each term of this series is a square number plus the same constant. What is the 6th term? Terms: \\(7\\), \\(10\\), \\(15\\), \\(22\\), \\(31\\)",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Took \\(6\\) squared as \\(6 × 2 = 12\\) and then added the constant \\(6\\). Six squared is \\(6 × 6 = 36\\), so the 6th term is \\(36 + 6 = 42\\).",
        "misconceptionId": "G8-OTHER:d1-A"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Repeated the last gap, \\(31 − 22 = 9\\), and added it to \\(31\\). The gaps of squares grow by \\(2\\) each time, so the next gap is \\(11\\) and \\(31 + 11 = 42\\).",
        "misconceptionId": "G8-REPEATRULE:d1-B"
      },
      {
        "text": "\\(42\\)",
        "correct": true,
        "feedback": "Correct. The 1st term is \\(7 = 1 + 6\\), so the constant is \\(6\\) and the 6th term is \\(6 × 6 + 6 = 36 + 6 = 42\\)."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Squared \\(7\\) instead of \\(6\\), as if the term number were one more, and added \\(6\\): \\(49 + 6 = 55\\). The 6th term uses \\(6\\) squared, \\(36 + 6 = 42\\).",
        "misconceptionId": "G8-WRONGOP:d1-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, substituting a number for a letter in an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d1-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took \\(6\\) squared as \\(6 × 2 = 12\\) and then added the constant \\(6\\).",
        "remediation": "Six squared is \\(6 × 6 = 36\\), so the 6th term is \\(36 + 6 = 42\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d1-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Repeated the last gap, \\(31 − 22 = 9\\), and added it to \\(31\\).",
        "remediation": "The gaps of squares grow by \\(2\\) each time, so the next gap is \\(11\\) and \\(31 + 11 = 42\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d1-D",
        "description": "Chose \\(55\\)",
        "rootCause": "Wrong Operation Substituted — Squared \\(7\\) instead of \\(6\\), as if the term number were one more, and added \\(6\\): \\(49 + 6 = 55\\).",
        "remediation": "The 6th term uses \\(6\\) squared, \\(36 + 6 = 42\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Some made-up letters have been written in the same code as the example. Which letters does the code PLYR stand for? Code: PEN = SHQ",
    "options": [
      {
        "text": "SOBU",
        "correct": false,
        "feedback": "Chose SOBU. Moved each letter \\(3\\) places on again, which codes the word a second time; decoding undoes the code, so each letter moves \\(3\\) places back and P becomes M, not S.",
        "misconceptionId": "G8-WORKBACK:d2-A"
      },
      {
        "text": "MIVO",
        "correct": true,
        "feedback": "Correct. P to S, E to H and N to Q show each letter moved \\(3\\) places on, so decoding moves each letter \\(3\\) places back: P to M, L to I, Y to \\(V\\) and R to O, giving MIVO."
      },
      {
        "text": "OKXQ",
        "correct": false,
        "feedback": "Chose OKXQ. Took the shift from the first letter P and the last code letter Q, which are \\(1\\) place apart; the pair that matches is P and S, which are \\(3\\) places apart.",
        "misconceptionId": "G8-PAIRS:d2-C"
      },
      {
        "text": "KOBI",
        "correct": false,
        "feedback": "Chose KOBI. Treated the code as swapping A with Z, B with Y and so on; the example sends P to S, which is not the partner of P, so the code is a shift of \\(3\\), not a swap.",
        "misconceptionId": "G8-SWAP:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers decoding a letter-shift code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d2-A",
        "description": "Chose SOBU",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved each letter \\(3\\) places on again, which codes the word a second time; decoding undoes the code, so each letter moves \\(3\\) places back and P becomes M, not S.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-PAIRS:d2-C",
        "description": "Chose OKXQ",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Took the shift from the first letter P and the last code letter Q, which are \\(1\\) place apart; the pair that matches is P and S, which are \\(3\\) places apart.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G8-SWAP:d2-D",
        "description": "Chose KOBI",
        "rootCause": "Values Swapped (Order Confused) — Treated the code as swapping A with Z, B with Y and so on; the example sends P to S, which is not the partner of P, so the code is a shift of \\(3\\), not a swap.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "In the figure, how far in a straight line is the walker from A at the end of the walk?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 378 374\" width=\"378\" height=\"374\" role=\"img\" aria-label=\"A path on a square grid, starting at A, goes 18 km north, then 12 km east, then 2 km south; its end is marked with a question mark; a compass rose beside the grid shows north at the top; each grid square is 2 km.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"path\" data-u=\"30\" data-per=\"2\" data-unit=\"km\">\n<title>A path on a square grid, starting at A, goes 18 km north, then 12 km east, then 2 km south; its end is marked with a question mark; a compass rose beside the grid shows north at the top; each grid square is 2 km.</title>\n<line class=\"grid\" data-axis=\"v\" x1=\"12\" y1=\"12\" x2=\"12\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"42\" y1=\"12\" x2=\"42\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"72\" y1=\"12\" x2=\"72\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"102\" y1=\"12\" x2=\"102\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"132\" y1=\"12\" x2=\"132\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"162\" y1=\"12\" x2=\"162\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"192\" y1=\"12\" x2=\"192\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"222\" y1=\"12\" x2=\"222\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"252\" y1=\"12\" x2=\"252\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"12\" x2=\"252\" y2=\"12\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"42\" x2=\"252\" y2=\"42\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"72\" x2=\"252\" y2=\"72\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"102\" x2=\"252\" y2=\"102\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"132\" x2=\"252\" y2=\"132\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"162\" x2=\"252\" y2=\"162\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"192\" x2=\"252\" y2=\"192\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"222\" x2=\"252\" y2=\"222\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"252\" x2=\"252\" y2=\"252\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"282\" x2=\"252\" y2=\"282\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"312\" x2=\"252\" y2=\"312\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"342\" x2=\"252\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<text class=\"scale\" x=\"12\" y=\"357\" font-size=\"12\" fill=\"#1f2937\">1 square = 2 km</text>\n<polyline class=\"path\" points=\"42,312 42,42 222,42 222,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle class=\"joint\" cx=\"42\" cy=\"42\" r=\"3\" fill=\"#1f2937\"/>\n<circle class=\"joint\" cx=\"222\" cy=\"42\" r=\"3\" fill=\"#1f2937\"/>\n<text class=\"seglabel\" data-i=\"0\" x=\"69\" y=\"177\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">18 km</text>\n<text class=\"seglabel\" data-i=\"1\" x=\"132\" y=\"27\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">12 km</text>\n<text class=\"seglabel\" data-i=\"2\" x=\"250.3\" y=\"57\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">2 km</text>\n<circle class=\"start\" cx=\"42\" cy=\"312\" r=\"11.0\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"startletter\" x=\"42\" y=\"312\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<circle class=\"end\" cx=\"222\" cy=\"72\" r=\"11.0\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"endletter\" x=\"222\" y=\"72\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"#1f2937\">?</text>\n<g class=\"rose\" data-cx=\"318\" data-cy=\"68\">\n<line class=\"spoke\" data-dir=\"N\" x1=\"318\" y1=\"68\" x2=\"318\" y2=\"44\" stroke=\"#1f2937\" stroke-width=\"2.6\"/>\n<line class=\"spoke\" data-dir=\"E\" x1=\"318\" y1=\"68\" x2=\"342\" y2=\"68\" stroke=\"#1f2937\" stroke-width=\"1.4\"/>\n<line class=\"spoke\" data-dir=\"S\" x1=\"318\" y1=\"68\" x2=\"318\" y2=\"92\" stroke=\"#1f2937\" stroke-width=\"1.4\"/>\n<line class=\"spoke\" data-dir=\"W\" x1=\"318\" y1=\"68\" x2=\"294\" y2=\"68\" stroke=\"#1f2937\" stroke-width=\"1.4\"/>\n<polygon class=\"north\" points=\"318,37 312,49 324,49\" fill=\"#1f2937\"/>\n<text class=\"point\" data-dir=\"N\" x=\"318\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f2937\">N</text>\n<text class=\"point\" data-dir=\"E\" x=\"359\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#1f2937\">E</text>\n<text class=\"point\" data-dir=\"S\" x=\"318\" y=\"109\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#1f2937\">S</text>\n<text class=\"point\" data-dir=\"W\" x=\"277\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#1f2937\">W</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(32\\) km",
        "correct": false,
        "feedback": "Chose \\(32\\) km. Added every leg, \\(18 + 12 + 2 = 32\\), which is the distance walked along the route and not the straight-line distance.",
        "misconceptionId": "G8-PATHS:d3-A"
      },
      {
        "text": "\\(16\\) km",
        "correct": false,
        "feedback": "Chose \\(16\\) km. Took the difference of the north and south legs, \\(18 − 2 = 16\\), and left out the \\(12\\) km east leg. The walker is \\(12\\) km east of A as well.",
        "misconceptionId": "G8-PATHS:d3-B"
      },
      {
        "text": "\\(28\\) km",
        "correct": false,
        "feedback": "Chose \\(28\\) km. Added the two net distances, \\(16 + 12 = 28\\), as if the walker went round the corner. The straight line across the corner is shorter and needs the squares of the two distances.",
        "misconceptionId": "G8-ROUND:d3-C"
      },
      {
        "text": "\\(20\\) km",
        "correct": true,
        "feedback": "Correct. The walker ends \\(18 − 2 = 16\\) km north of A and \\(12\\) km east of A. \\(12 × 12 = 144\\), \\(16 × 16 = 256\\) and \\(144 + 256 = 400\\), so the distance is \\(20\\) km because \\(20 × 20 = 400\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PATHS:d3-A",
        "description": "Chose \\(32\\) km",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Added every leg, \\(18 + 12 + 2 = 32\\), which is the distance walked along the route and not the straight-line distance.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G8-PATHS:d3-B",
        "description": "Chose \\(16\\) km",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took the difference of the north and south legs, \\(18 − 2 = 16\\), and left out the \\(12\\) km east leg.",
        "remediation": "The walker is \\(12\\) km east of A as well."
      },
      {
        "misconceptionId": "G8-ROUND:d3-C",
        "description": "Chose \\(28\\) km",
        "rootCause": "Rounding or Significant Figures Error — Added the two net distances, \\(16 + 12 = 28\\), as if the walker went round the corner.",
        "remediation": "The straight line across the corner is shorter and needs the squares of the two distances."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, a row of cards follows one pattern. Which card belongs where the question mark is?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 570 100\" width=\"570\" height=\"100\" role=\"img\" aria-label=\"A row of 6 figures, from left to right: figure 1 is an arrow pointing down, unshaded, no dots; figure 2 is an L-shape with its corner at the top left, unshaded, no dots; figure 3 is an arrow pointing down, unshaded, no dots; figure 4 is an L-shape with its corner at the top left, unshaded, no dots; figure 5 is an arrow pointing down, unshaded, no dots; figure 6 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 6 figures, from left to right: figure 1 is an arrow pointing down, unshaded, no dots; figure 2 is an L-shape with its corner at the top left, unshaded, no dots; figure 3 is an arrow pointing down, unshaded, no dots; figure 4 is an L-shape with its corner at the top left, unshaded, no dots; figure 5 is an arrow pointing down, unshaded, no dots; figure 6 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"56.6,28 56.6,54.4 65.4,54.4 50,72 34.6,54.4 43.4,54.4 43.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"L\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"166,28 166,45.6 139.6,45.6 139.6,72 122,72 122,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"244.6,28 244.6,54.4 253.4,54.4 238,72 222.6,54.4 231.4,54.4 231.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"L\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"354,28 354,45.6 327.6,45.6 327.6,72 310,72 310,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"432.6,28 432.6,54.4 441.4,54.4 426,72 410.6,54.4 419.4,54.4 419.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"5\" data-mark=\"1\">\n<rect class=\"frame\" x=\"478\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"520.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded L-shape with its corner at the top left",
        "correct": true,
        "feedback": "Correct. The shapes go arrow, L-shape, arrow, L-shape, arrow, so they take turns and the next one is an L-shape. All the cards are turned a quarter turn, so its corner is at the top left."
      },
      {
        "text": "an unshaded L-shape with its corner at the bottom left",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the bottom left. Picked the right shape but drew it upright, with the corner at the bottom left. Every card in the row is turned a quarter turn, so the corner is at the top left.",
        "misconceptionId": "G8-REPEAT:d4-B"
      },
      {
        "text": "an unshaded L-shape with its corner at the top right",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the top right. Picked the right shape but turned it a half turn, with the corner at the top right. The cards keep the same quarter turn, so the corner is at the top left.",
        "misconceptionId": "G8-REPEAT:d4-C"
      },
      {
        "text": "an unshaded arrow pointing down",
        "correct": false,
        "feedback": "Chose an unshaded arrow pointing down. Gave the shape just shown again, an arrow. The two shapes take turns, so after an arrow comes the L-shape.",
        "misconceptionId": "G8-WORKBACK:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEAT:d4-B",
        "description": "Chose an unshaded L-shape with its corner at the bottom left",
        "rootCause": "Repeating Pattern Position Miscounted — Picked the right shape but drew it upright, with the corner at the bottom left.",
        "remediation": "Every card in the row is turned a quarter turn, so the corner is at the top left."
      },
      {
        "misconceptionId": "G8-REPEAT:d4-C",
        "description": "Chose an unshaded L-shape with its corner at the top right",
        "rootCause": "Repeating Pattern Position Miscounted — Picked the right shape but turned it a half turn, with the corner at the top right.",
        "remediation": "The cards keep the same quarter turn, so the corner is at the top left."
      },
      {
        "misconceptionId": "G8-WORKBACK:d4-D",
        "description": "Chose an unshaded arrow pointing down",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the shape just shown again, an arrow.",
        "remediation": "The two shapes take turns, so after an arrow comes the L-shape."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "A die starts as in the figure, with Q underneath, P behind and F on the left. N rolls it away from you and E rolls it to your right. Which letter is on top after the two rolls?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214 130\" width=\"214\" height=\"130\" role=\"img\" aria-label=\"A die in its starting position showing R on the top, T on the front and U on the right, followed by the moves N (rolling the die away from you), E (rolling it to the right) drawn as arrows in the order they are made, from left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>A die in its starting position showing R on the top, T on the front and U on the right, followed by the moves N (rolling the die away from you), E (rolling it to the right) drawn as arrows in the order they are made, from left to right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">Start</text>\n<polygon class=\"face\" data-view=\"r\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"r\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"r\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"r\" data-face=\"top\" data-label=\"R\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">R</text>\n<text class=\"label\" data-view=\"r\" data-face=\"front\" data-label=\"T\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">T</text>\n<text class=\"label\" data-view=\"r\" data-face=\"right\" data-label=\"U\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">U</text>\n<polygon class=\"move\" data-i=\"0\" data-move=\"N\" points=\"142,88 142,75 134,75 145,64 156,75 148,75 148,88\" fill=\"#1f2937\" stroke=\"none\"/>\n<text class=\"movelabel\" data-i=\"0\" x=\"145\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">N</text>\n<polygon class=\"move\" data-i=\"1\" data-move=\"E\" points=\"171,73 184,73 184,65 195,76 184,87 184,79 171,79\" fill=\"#1f2937\" stroke=\"none\"/>\n<text class=\"movelabel\" data-i=\"1\" x=\"183\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "T",
        "correct": false,
        "feedback": "Chose T. Made only the first roll, which brings the front face T to the top, and never did the second roll. The second roll E then brings the left face F to the top.",
        "misconceptionId": "G8-INCOMPLETE:d5-A"
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Took the first roll N as a roll to the right, so both rolls went right and the bottom face Q came up. The first roll is N, away from you, and the top ends as F.",
        "misconceptionId": "G8-OVERLAP:d5-B"
      },
      {
        "text": "F",
        "correct": true,
        "feedback": "Correct. Roll N brings the front face T to the top and leaves the left face F in place, and roll E then brings the left face F to the top."
      },
      {
        "text": "U",
        "correct": false,
        "feedback": "Chose U. Took the second roll E as a roll to the left, which brings the right face U to the top. A roll E to the right brings the left face up, so the top is F.",
        "misconceptionId": "G8-OTHER:d5-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers rolling a die.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d5-A",
        "description": "Chose T",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Made only the first roll, which brings the front face T to the top, and never did the second roll.",
        "remediation": "The second roll E then brings the left face F to the top."
      },
      {
        "misconceptionId": "G8-OVERLAP:d5-B",
        "description": "Chose Q",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the first roll N as a roll to the right, so both rolls went right and the bottom face Q came up.",
        "remediation": "The first roll is N, away from you, and the top ends as F."
      },
      {
        "misconceptionId": "G8-OTHER:d5-D",
        "description": "Chose U",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the second roll E as a roll to the left, which brings the right face U to the top.",
        "remediation": "A roll E to the right brings the left face up, so the top is F."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The faces of the die in the figure carry digits, coded as in the Code line. What is the code of the digit on the face opposite the face marked \\(5\\)? Code: each digit becomes the letter at that place in the alphabet, with A as \\(1\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows 7 on the top, 5 on the front and 9 on the right; view 2 shows 9 on the top, 3 on the front and 7 on the right; view 3 shows 2 on the top, 8 on the front and 5 on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows 7 on the top, 5 on the front and 9 on the right; view 2 shows 9 on the top, 3 on the front and 7 on the right; view 3 shows 2 on the top, 8 on the front and 5 on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"7\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">7</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"5\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">5</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"9\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">9</text>\n<line class=\"ul\" data-view=\"0\" data-face=\"right\" x1=\"77.5\" y1=\"85.3\" x2=\"86.5\" y2=\"85.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"9\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">9</text>\n<line class=\"ul\" data-view=\"1\" data-face=\"top\" x1=\"163.5\" y1=\"57.3\" x2=\"172.5\" y2=\"57.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"3\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">3</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"7\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">7</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"2\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">2</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"8\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">8</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"5\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">5</text>\n</svg></div>",
    "options": [
      {
        "text": "E",
        "correct": false,
        "feedback": "Chose E. Coded the digit on the marked face itself, \\(5\\) becomes E. The question asks about the face opposite it, which carries \\(3\\), and \\(3\\) becomes C.",
        "misconceptionId": "G8-WRONGQ:d6-A"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Found the opposite digit \\(3\\) but counted A as \\(0\\), so \\(3\\) became D. With A as \\(1\\) the letter at place \\(3\\) is C.",
        "misconceptionId": "G8-COUNT:d6-B"
      },
      {
        "text": "G",
        "correct": false,
        "feedback": "Chose G. Took an adjacent face for the opposite one: \\(7\\) shares a view with \\(5\\), so it touches it, and \\(7\\) becomes G. The opposite face carries \\(3\\), which becomes C.",
        "misconceptionId": "G8-WRONGOP:d6-C"
      },
      {
        "text": "C",
        "correct": true,
        "feedback": "Correct. The face marked \\(5\\) shares a view with \\(7\\), \\(9\\), \\(2\\) and \\(8\\), so the digit it never meets is \\(3\\), which is opposite. The letter at place \\(3\\) is C."
      }
    ],
    "backward": "Earlier in this chapter opposite faces of a die and a number-for-letter code were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers dice or codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:d6-A",
        "description": "Chose E",
        "rootCause": "Wrong Value Reported — Coded the digit on the marked face itself, \\(5\\) becomes E.",
        "remediation": "The question asks about the face opposite it, which carries \\(3\\), and \\(3\\) becomes C."
      },
      {
        "misconceptionId": "G8-COUNT:d6-B",
        "description": "Chose D",
        "rootCause": "Counting Off-By-One — Found the opposite digit \\(3\\) but counted A as \\(0\\), so \\(3\\) became D.",
        "remediation": "With A as \\(1\\) the letter at place \\(3\\) is C."
      },
      {
        "misconceptionId": "G8-WRONGOP:d6-C",
        "description": "Chose G",
        "rootCause": "Wrong Operation Substituted — Took an adjacent face for the opposite one: \\(7\\) shares a view with \\(5\\), so it touches it, and \\(7\\) becomes G.",
        "remediation": "The opposite face carries \\(3\\), which becomes C."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "A pupil writes numbers on a strip. The step from one number to the next alternates between two sizes. What is the 7th number? Terms: \\(3\\), \\(5\\), \\(10\\), \\(12\\), \\(17\\)",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. The steps are +\\(2\\), +\\(5\\), +\\(2\\), +\\(5\\), so the 6th number is \\(17 + 2 = 19\\) and the 7th is \\(19 + 5 = 24\\)."
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Stopped one number early. The 6th number is \\(17 + 2 = 19\\) and the 7th adds the next step, \\(5\\), giving \\(24\\).",
        "misconceptionId": "G8-WRONGOP:d7-B"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Used the step \\(2\\) twice, \\(17 + 2 + 2 = 21\\). The steps alternate, so the 6th number is \\(17 + 2 = 19\\) and the 7th is \\(19 + 5 = 24\\).",
        "misconceptionId": "G8-STEPCOUNT:d7-C"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Used the last step, \\(5\\), twice, \\(17 + 5 + 5 = 27\\). The steps alternate, so after +\\(5\\) comes +\\(2\\) and then +\\(5\\) again, and the 7th number is \\(24\\).",
        "misconceptionId": "G8-STEPCOUNT:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a series with alternating steps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d7-B",
        "description": "Chose \\(19\\)",
        "rootCause": "Wrong Operation Substituted — Stopped one number early.",
        "remediation": "The 6th number is \\(17 + 2 = 19\\) and the 7th adds the next step, \\(5\\), giving \\(24\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d7-C",
        "description": "Chose \\(21\\)",
        "rootCause": "Counting Pattern Step Misapplied — Used the step \\(2\\) twice, \\(17 + 2 + 2 = 21\\).",
        "remediation": "The steps alternate, so the 6th number is \\(17 + 2 = 19\\) and the 7th is \\(19 + 5 = 24\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d7-D",
        "description": "Chose \\(27\\)",
        "rootCause": "Counting Pattern Step Misapplied — Used the last step, \\(5\\), twice, \\(17 + 5 + 5 = 27\\).",
        "remediation": "The steps alternate, so after +\\(5\\) comes +\\(2\\) and then +\\(5\\) again, and the 7th number is \\(24\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "In a word-for-word code, every word is replaced by a code word, and the code words need not keep the order of the words. What is the code word for HAT? Code: BIG RED BALL = KA ZU TIM Code: BIG RED HAT = ZU SO KA",
    "options": [
      {
        "text": "KA",
        "correct": false,
        "feedback": "Chose KA. Matched the words with the code words in the order printed, so HAT, the third word, took KA, the third code word; the code words need not keep the order, and KA is one of the two shared by both examples.",
        "misconceptionId": "G8-OVERLAP:d8-A"
      },
      {
        "text": "SO",
        "correct": true,
        "feedback": "Correct. BIG and RED are in both examples, so KA and ZU are their code words; BALL is left with TIM in the first example and HAT is left with SO in the second, so HAT is SO."
      },
      {
        "text": "ZU",
        "correct": false,
        "feedback": "Chose ZU. Named ZU because it appears in both examples; a code word in both examples belongs to a word in both, BIG or RED, and HAT is in only the second example.",
        "misconceptionId": "G8-OVERLAP:d8-C"
      },
      {
        "text": "TIM",
        "correct": false,
        "feedback": "Chose TIM. Swapped the code words of HAT and BALL, giving HAT the code word TIM; TIM stands with BALL in the first example, so the code word left for HAT is SO.",
        "misconceptionId": "G8-SWAP:d8-D"
      }
    ],
    "backward": "Chapter E2, deduction by elimination; extended here beyond Stage 9 to a word-for-word code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d8-A",
        "description": "Chose KA",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Matched the words with the code words in the order printed, so HAT, the third word, took KA, the third code word; the code words need not keep the order, and KA is one of the two shared by both examples.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d8-C",
        "description": "Chose ZU",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Named ZU because it appears in both examples; a code word in both examples belongs to a word in both, BIG or RED, and HAT is in only the second example.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-SWAP:d8-D",
        "description": "Chose TIM",
        "rootCause": "Values Swapped (Order Confused) — Swapped the code words of HAT and BALL, giving HAT the code word TIM; TIM stands with BALL in the first example, so the code word left for HAT is SO.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Use the three statements. How is N related to K? Given: K is the wife of L. Given: M is the son of L. Given: N is the sister of M.",
    "options": [
      {
        "text": "daughter",
        "correct": true,
        "feedback": "Correct. K is the wife of L and M is the son of L, so K is the mother of M. N is the sister of M, so K is also the mother of N, and N is the daughter of K."
      },
      {
        "text": "sister",
        "correct": false,
        "feedback": "Chose sister. Merged two statements and used N is the sister of M for K. N is the sister of M, not of K, and K is the wife of L, who is the father of M.",
        "misconceptionId": "G8-COUNTEREX:d9-B"
      },
      {
        "text": "mother",
        "correct": false,
        "feedback": "Chose mother. Mixed up the person asked for and the person named, and gave K's relation to N. K is the mother of N, but the question asks how N is related to K.",
        "misconceptionId": "G8-WRONGQ:d9-C"
      },
      {
        "text": "granddaughter",
        "correct": false,
        "feedback": "Chose granddaughter. Counted one generation too many between K and N. K is the mother of M, and N is the sister of M, so N is only one generation below K.",
        "misconceptionId": "G8-COUNT:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d9-B",
        "description": "Chose sister",
        "rootCause": "Claim Accepted Without Checking It — Merged two statements and used N is the sister of M for K.",
        "remediation": "N is the sister of M, not of K, and K is the wife of L, who is the father of M."
      },
      {
        "misconceptionId": "G8-WRONGQ:d9-C",
        "description": "Chose mother",
        "rootCause": "Wrong Value Reported — Mixed up the person asked for and the person named, and gave K's relation to N.",
        "remediation": "K is the mother of N, but the question asks how N is related to K."
      },
      {
        "misconceptionId": "G8-COUNT:d9-D",
        "description": "Chose granddaughter",
        "rootCause": "Counting Off-By-One — Counted one generation too many between K and N.",
        "remediation": "K is the mother of M, and N is the sister of M, so N is only one generation below K."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, a row of cards has one card hidden under the question mark. Which card is hidden?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 570 100\" width=\"570\" height=\"100\" role=\"img\" aria-label=\"A row of 6 figures, from left to right: figure 1 is a triangle pointing down, unshaded, no dots; figure 2 is a triangle pointing left, unshaded, no dots; figure 3 is a triangle pointing up, unshaded, no dots; figure 4 is a dashed box with a question mark; figure 5 is a triangle pointing down, unshaded, no dots; figure 6 is a triangle pointing left, unshaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 6 figures, from left to right: figure 1 is a triangle pointing down, unshaded, no dots; figure 2 is a triangle pointing left, unshaded, no dots; figure 3 is a triangle pointing up, unshaded, no dots; figure 4 is a dashed box with a question mark; figure 5 is a triangle pointing down, unshaded, no dots; figure 6 is a triangle pointing left, unshaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"triangle\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"50,72 28,32.4 72,32.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"triangle\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"122,50 161.6,28 161.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"triangle\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"238,28 260,67.6 216,67.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-mark=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"332.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"triangle\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"426,72 404,32.4 448,32.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"5\" data-shape=\"triangle\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"478\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"498,50 537.6,28 537.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded triangle pointing up",
        "correct": false,
        "feedback": "Chose an unshaded triangle pointing up. Gave the card before the gap again, pointing up. The row turns at every step, so the hidden card is a quarter turn clockwise from up, which is right.",
        "misconceptionId": "G8-WORKBACK:d10-A"
      },
      {
        "text": "an unshaded triangle pointing right",
        "correct": true,
        "feedback": "Correct. The triangle turns a quarter turn clockwise each step, down, left, up, ?, down, left, so the hidden card comes after up and before down, and it points right."
      },
      {
        "text": "an unshaded triangle pointing down",
        "correct": false,
        "feedback": "Chose an unshaded triangle pointing down. Gave the card after the gap, pointing down. The hidden card is a quarter turn before that one, which is right.",
        "misconceptionId": "G8-RULE:d10-C"
      },
      {
        "text": "an unshaded triangle pointing left",
        "correct": false,
        "feedback": "Chose an unshaded triangle pointing left. Turned the card before the gap a quarter turn anticlockwise, which gives left. The row turns clockwise, so the hidden card points right.",
        "misconceptionId": "G8-RULE:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d10-A",
        "description": "Chose an unshaded triangle pointing up",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the card before the gap again, pointing up.",
        "remediation": "The row turns at every step, so the hidden card is a quarter turn clockwise from up, which is right."
      },
      {
        "misconceptionId": "G8-RULE:d10-C",
        "description": "Chose an unshaded triangle pointing down",
        "rootCause": "Sequence Rule Misread — Gave the card after the gap, pointing down.",
        "remediation": "The hidden card is a quarter turn before that one, which is right."
      },
      {
        "misconceptionId": "G8-RULE:d10-D",
        "description": "Chose an unshaded triangle pointing left",
        "rootCause": "Sequence Rule Misread — Turned the card before the gap a quarter turn anticlockwise, which gives left.",
        "remediation": "The row turns clockwise, so the hidden card points right."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "A longer word is written on a card and held up to a vertical mirror. Which panel in the figure shows the mirror image of the word?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 194\" width=\"424\" height=\"194\" role=\"img\" aria-label=\"4 separate panels labelled A to D, each a dot-matrix picture in its own orientation: A is built from EKARB; B is built from BRAKE; C is built from BRAKE; D is built from BRAKE.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror_options\" data-pitch=\"6\" data-n=\"4\">\n<title>4 separate panels labelled A to D, each a dot-matrix picture in its own orientation: A is built from EKARB; B is built from BRAKE; C is built from BRAKE; D is built from BRAKE.</title>\n<g class=\"option\" data-i=\"0\" data-x=\"22\" data-y=\"22\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"14\" width=\"190\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"109\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">A</text>\n<g class=\"option\" data-i=\"1\" data-x=\"228\" data-y=\"22\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"frame\" x=\"220\" y=\"14\" width=\"190\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"354.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"342.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"354.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"315\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">B</text>\n<g class=\"option\" data-i=\"2\" data-x=\"22\" data-y=\"108\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"100\" width=\"190\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"166.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"172.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"178.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"184.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"190.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"109\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">C</text>\n<g class=\"option\" data-i=\"3\" data-x=\"228\" data-y=\"108\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"frame\" x=\"220\" y=\"100\" width=\"190\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"342.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"354.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"342.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"354.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"348.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"342.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"372.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"336.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"360.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"378.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"384.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"390.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"396.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"315\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Panel A",
        "correct": false,
        "feedback": "Chose Panel A. That panel flips every letter of the long word but keeps the first letter first, and a mirror also moves the last letter to the front. The panel that matches the flip is Panel D.",
        "misconceptionId": "G8-CONGRUENT:d11-A"
      },
      {
        "text": "Panel B",
        "correct": false,
        "feedback": "Chose Panel B. That panel has the long word upside down but in the same order, which is a water picture, not a mirror picture. The panel that matches the flip is Panel D.",
        "misconceptionId": "G8-CLUEREV:d11-B"
      },
      {
        "text": "Panel C",
        "correct": false,
        "feedback": "Chose Panel C. That panel is the long word rotated by a half turn, so it is upside down, and a flat mirror cannot do that. The panel that matches the flip is Panel D.",
        "misconceptionId": "G8-CLUEREV:d11-C"
      },
      {
        "text": "Panel D",
        "correct": true,
        "feedback": "Correct. A vertical mirror flips the word left to right, so the last letter comes first and every letter faces the other way, which is Panel D."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONGRUENT:d11-A",
        "description": "Chose Panel A",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — That panel flips every letter of the long word but keeps the first letter first, and a mirror also moves the last letter to the front.",
        "remediation": "The panel that matches the flip is Panel D."
      },
      {
        "misconceptionId": "G8-CLUEREV:d11-B",
        "description": "Chose Panel B",
        "rootCause": "Clue Reversed or Left Out (Deduction) — That panel has the long word upside down but in the same order, which is a water picture, not a mirror picture.",
        "remediation": "The panel that matches the flip is Panel D."
      },
      {
        "misconceptionId": "G8-CLUEREV:d11-C",
        "description": "Chose Panel C",
        "rootCause": "Clue Reversed or Left Out (Deduction) — That panel is the long word rotated by a half turn, so it is upside down, and a flat mirror cannot do that.",
        "remediation": "The panel that matches the flip is Panel D."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The letters FJNRV were made from real letters by the code below. The alphabet places of the real letters go up by the same amount each time. What is the 6th term of that series? Code: each real letter moves \\(3\\) places on",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). Skipped the decoding and used the coded letters, whose places \\(6\\), \\(10\\), \\(14\\), \\(18\\), \\(22\\) give \\(6 + 5 × 4 = 26\\). The real letters are \\(3\\) places back, so the places start at \\(3\\) and the 6th term is \\(23\\).",
        "misconceptionId": "G8-WORKBACK:d12-A"
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). Moved the coded letters \\(3\\) places on again instead of back, giving places \\(9\\), \\(13\\), \\(17\\), \\(21\\), \\(25\\) and \\(9 + 5 × 4 = 29\\). The code moved letters on, so undoing it moves them back and the 6th term is \\(23\\).",
        "misconceptionId": "G8-WORKBACK:d12-B"
      },
      {
        "text": "\\(23\\)",
        "correct": true,
        "feedback": "Correct. Moving each letter \\(3\\) places back gives CGKOS, with places \\(3\\), \\(7\\), \\(11\\), \\(15\\), \\(19\\), which go up by \\(4\\). The 6th term is \\(3 + 5 × 4 = 23\\)."
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Stopped after the first idea and gave the last decoded place, \\(19\\), which is the 5th term. One more step of \\(4\\) reaches the 6th term, \\(19 + 4 = 23\\).",
        "misconceptionId": "G8-STEPCOUNT:d12-D"
      }
    ],
    "backward": "Earlier in this chapter a letter-shift code and an adding series were each met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers letter-shift codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d12-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Skipped the decoding and used the coded letters, whose places \\(6\\), \\(10\\), \\(14\\), \\(18\\), \\(22\\) give \\(6 + 5 × 4 = 26\\).",
        "remediation": "The real letters are \\(3\\) places back, so the places start at \\(3\\) and the 6th term is \\(23\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d12-B",
        "description": "Chose \\(29\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved the coded letters \\(3\\) places on again instead of back, giving places \\(9\\), \\(13\\), \\(17\\), \\(21\\), \\(25\\) and \\(9 + 5 × 4 = 29\\).",
        "remediation": "The code moved letters on, so undoing it moves them back and the 6th term is \\(23\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d12-D",
        "description": "Chose \\(19\\)",
        "rootCause": "Counting Pattern Step Misapplied — Stopped after the first idea and gave the last decoded place, \\(19\\), which is the 5th term.",
        "remediation": "One more step of \\(4\\) reaches the 6th term, \\(19 + 4 = 23\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "A two-digit number is \\(36\\) more than the number with its digits reversed, and its digits add to \\(12\\). What is the number?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Gave the reversed number instead of the number. \\(48\\) is \\(36\\) less than its reverse \\(84\\), so it is not \\(36\\) more. The number is \\(84\\), and \\(84 − 48 = 36\\).",
        "misconceptionId": "G8-CLUEREV:d13-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Gave the digit sum, \\(12\\), as the number. The number must be \\(36\\) more than its reverse, and \\(12\\) is smaller than its reverse, \\(21\\). The number is \\(84\\).",
        "misconceptionId": "G8-ORDER:d13-B"
      },
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). Used only the clue that the digits add to \\(12\\). \\(7 + 5 = 12\\), but \\(75 − 57 = 18\\), not \\(36\\). The digits must also differ by \\(4\\), which gives \\(84\\).",
        "misconceptionId": "G8-CLUEREV:d13-C"
      },
      {
        "text": "\\(84\\)",
        "correct": true,
        "feedback": "Correct. A two-digit number is \\(10\\) times its tens digit plus its units digit, and its reverse swaps the two digits, so the difference is \\(9\\) times the gap between the digits, and \\(36 ÷ 9 = 4\\). Digits that add to \\(12\\) and differ by \\(4\\) are \\(8\\) and \\(4\\), so the number is \\(84\\), and \\(84 − 48 = 36\\)."
      }
    ],
    "backward": "Stage 9 Chapter 2, the value of a two-digit number built from its digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d13-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Gave the reversed number instead of the number.",
        "remediation": "\\(48\\) is \\(36\\) less than its reverse \\(84\\), so it is not \\(36\\) more. The number is \\(84\\), and \\(84 − 48 = 36\\)."
      },
      {
        "misconceptionId": "G8-ORDER:d13-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Gave the digit sum, \\(12\\), as the number.",
        "remediation": "The number must be \\(36\\) more than its reverse, and \\(12\\) is smaller than its reverse, \\(21\\). The number is \\(84\\)."
      },
      {
        "misconceptionId": "G8-CLUEREV:d13-C",
        "description": "Chose \\(75\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used only the clue that the digits add to \\(12\\).",
        "remediation": "\\(7 + 5 = 12\\), but \\(75 − 57 = 18\\), not \\(36\\). The digits must also differ by \\(4\\), which gives \\(84\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A pupil codes words by one rule, and the pair shows the rule at work. Using the same rule, how is the word TIGER coded? Code: BRAIN = RBIAN",
    "options": [
      {
        "text": "TGIRE",
        "correct": false,
        "feedback": "Chose TGIRE. Left the first letter T alone and swapped the pairs \\(2\\) and \\(3\\) and \\(4\\) and \\(5\\); the pairs start at the first letter, as B and R do in BRAIN, so T swaps with I.",
        "misconceptionId": "G8-SWAP:d14-A"
      },
      {
        "text": "RITEG",
        "correct": false,
        "feedback": "Chose RITEG. Swapped the first four letters in pairs and moved the odd last letter R to the front; in BRAIN the last letter N stays in its place, so R stays last.",
        "misconceptionId": "G8-SWAP:d14-B"
      },
      {
        "text": "ITEGR",
        "correct": true,
        "feedback": "Correct. In BRAIN the letters swap in pairs, B with R and A with I, and the last letter N stays, so TIGER swaps T with I and G with E and keeps R, giving ITEGR."
      },
      {
        "text": "ITGER",
        "correct": false,
        "feedback": "Chose ITGER. Swapped only the first pair, T and I, and copied the rest; in BRAIN every pair swaps, A with I as well as B with R, so G and E must swap too.",
        "misconceptionId": "G8-SWAP:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a code found from one example.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d14-A",
        "description": "Chose TGIRE",
        "rootCause": "Values Swapped (Order Confused) — Left the first letter T alone and swapped the pairs \\(2\\) and \\(3\\) and \\(4\\) and \\(5\\); the pairs start at the first letter, as B and R do in BRAIN, so T swaps with I.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-SWAP:d14-B",
        "description": "Chose RITEG",
        "rootCause": "Values Swapped (Order Confused) — Swapped the first four letters in pairs and moved the odd last letter R to the front; in BRAIN the last letter N stays in its place, so R stays last.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-SWAP:d14-D",
        "description": "Chose ITGER",
        "rootCause": "Values Swapped (Order Confused) — Swapped only the first pair, T and I, and copied the rest; in BRAIN every pair swaps, A with I as well as B with R, so G and E must swap too.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Five pupils A, B, C, D and E sit in a row. Left and right are as you look at the row. Who sits 2nd from the right? Given: C is \\(2\\) places left of A. Given: C is to the left of D. Given: E is \\(2\\) places right of B. Given: E is immediately left of A.",
    "options": [
      {
        "text": "A",
        "correct": true,
        "feedback": "Correct. E is immediately left of A and C is \\(2\\) places left of A, so C, E, A sit in that order. E is \\(2\\) places right of B, so B, C, E take the first three places and A is 4th. D is left over for 5th, so A is 2nd from the right."
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Counted from the wrong end, taking the 2nd place from the left as the 2nd from the right. The row from the left is B, C, E, A, D, so the 2nd from the right is A.",
        "misconceptionId": "G8-COUNT:d15-B"
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Applied a clue to the wrong person, reading E is \\(2\\) places right of B as B is \\(2\\) places right of E. That gives the row C, E, A, B, D, which puts B 2nd from the right, but the clue puts B two places left of E.",
        "misconceptionId": "G8-CLUEREV:d15-C"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Named the pupil at the very end, the 1st from the right, as the 2nd from the right. In the row B, C, E, A, D the end pupil is D, and the 2nd from the right is A.",
        "misconceptionId": "G8-OTHER:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers seating in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d15-B",
        "description": "Chose C",
        "rootCause": "Counting Off-By-One — Counted from the wrong end, taking the 2nd place from the left as the 2nd from the right.",
        "remediation": "The row from the left is B, C, E, A, D, so the 2nd from the right is A."
      },
      {
        "misconceptionId": "G8-CLUEREV:d15-C",
        "description": "Chose B",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Applied a clue to the wrong person, reading E is \\(2\\) places right of B as B is \\(2\\) places right of E.",
        "remediation": "That gives the row C, E, A, B, D, which puts B 2nd from the right, but the clue puts B two places left of E."
      },
      {
        "misconceptionId": "G8-OTHER:d15-D",
        "description": "Chose D",
        "rootCause": "Not Yet Grouped (Grade 8) — Named the pupil at the very end, the 1st from the right, as the 2nd from the right.",
        "remediation": "In the row B, C, E, A, D the end pupil is D, and the 2nd from the right is A."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, two things change from tile to tile in the same way at every step. Which tile goes at the question mark?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is an L-shape with its corner at the bottom left, unshaded, no dots; figure 2 is an L-shape with its corner at the top left, unshaded, 1 dot (top left); figure 3 is an L-shape with its corner at the top right, unshaded, 2 dots (top left, top right); figure 4 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is an L-shape with its corner at the bottom left, unshaded, no dots; figure 2 is an L-shape with its corner at the top left, unshaded, 1 dot (top left); figure 3 is an L-shape with its corner at the top right, unshaded, 2 dots (top left, top right); figure 4 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"L\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,28 45.6,28 45.6,54.4 72,54.4 72,72 28,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"L\" data-rot=\"1\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"166,28 166,45.6 139.6,45.6 139.6,72 122,72 122,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"L\" data-rot=\"2\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"260,72 242.4,72 242.4,45.6 216,45.6 216,28 260,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"208\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"268\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-mark=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"332.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded L-shape with its corner at the bottom right, with \\(2\\) dots (top left, top right)",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the bottom right, with \\(2\\) dots (top left, top right). Turned the L-shape on to the bottom right but kept \\(2\\) dots. The dots grow by one each step, so the next tile has \\(2 + 1 = 3\\) dots.",
        "misconceptionId": "G8-REPEAT:d16-A"
      },
      {
        "text": "an unshaded L-shape with its corner at the bottom right, with \\(3\\) dots (top left, top right, bottom right)",
        "correct": true,
        "feedback": "Correct. The corner turns a quarter turn clockwise each step, so it moves to the bottom right, and the dots go \\(0\\), \\(1\\), \\(2\\), so the next tile has \\(3\\) dots."
      },
      {
        "text": "an unshaded L-shape with its corner at the top right, with \\(3\\) dots (top left, top right, bottom right)",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the top right, with \\(3\\) dots (top left, top right, bottom right). Added the third dot but kept the corner at the top right. The L-shape also turns a quarter turn each step, so the corner moves to the bottom right.",
        "misconceptionId": "G8-REPEAT:d16-C"
      },
      {
        "text": "an unshaded L-shape with its corner at the bottom right, with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the bottom right, with \\(4\\) dots (top left, top right, bottom right, bottom left). Turned the corner on correctly but added two dots, \\(2 + 2 = 4\\). The row adds one dot each step, so the next tile has \\(2 + 1 = 3\\) dots.",
        "misconceptionId": "G8-ROTATE:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEAT:d16-A",
        "description": "Chose an unshaded L-shape with its corner at the bottom right, with \\(2\\) dots (top left, top right)",
        "rootCause": "Repeating Pattern Position Miscounted — Turned the L-shape on to the bottom right but kept \\(2\\) dots.",
        "remediation": "The dots grow by one each step, so the next tile has \\(2 + 1 = 3\\) dots."
      },
      {
        "misconceptionId": "G8-REPEAT:d16-C",
        "description": "Chose an unshaded L-shape with its corner at the top right, with \\(3\\) dots (top left, top right, bottom right)",
        "rootCause": "Repeating Pattern Position Miscounted — Added the third dot but kept the corner at the top right.",
        "remediation": "The L-shape also turns a quarter turn each step, so the corner moves to the bottom right."
      },
      {
        "misconceptionId": "G8-ROTATE:d16-D",
        "description": "Chose an unshaded L-shape with its corner at the bottom right, with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the corner on correctly but added two dots, \\(2 + 2 = 4\\).",
        "remediation": "The row adds one dot each step, so the next tile has \\(2 + 1 = 3\\) dots."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "In the figure, which letters are on the faces next to the face marked J?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows J on the top, G on the front and L on the right; view 2 shows Q on the top, J on the front and U on the right; view 3 shows T on the top, U on the front and L on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows J on the top, G on the front and L on the right; view 2 shows Q on the top, J on the front and U on the right; view 3 shows T on the top, U on the front and L on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"J\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">J</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"G\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">G</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"L\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">L</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"Q\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"J\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">J</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"U\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">U</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"T\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">T</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"U\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">U</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"L\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">L</text>\n</svg></div>",
    "options": [
      {
        "text": "G, L, Q, T",
        "correct": false,
        "feedback": "Chose G, L, Q, T. Listed T, the face opposite J, in place of U. T never shares a view with J, so it is not a neighbour, while U shares the second view with J.",
        "misconceptionId": "G8-WRONGOP:d17-A"
      },
      {
        "text": "G, L, Q",
        "correct": false,
        "feedback": "Chose G, L, Q. Missed U, which sits beside J in the second view. J has four neighbours, G, L, Q and U, and the sixth face T is opposite.",
        "misconceptionId": "G8-WRONGOP:d17-B"
      },
      {
        "text": "G, L",
        "correct": false,
        "feedback": "Chose G, L. Listed only the two faces seen beside J in the first view. The second view adds Q and U, so J has four neighbours: G, L, Q and U.",
        "misconceptionId": "G8-INCOMPLETE:d17-C"
      },
      {
        "text": "G, L, Q, U",
        "correct": true,
        "feedback": "Correct. J shares the first view with G and L and the second view with Q and U, so those four are next to it; T never shares a view with J, so T is opposite."
      }
    ],
    "backward": "Grade \\(8\\) Chapter E1, listing a small case systematically; naming the faces next to a given face is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers dice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d17-A",
        "description": "Chose G, L, Q, T",
        "rootCause": "Wrong Operation Substituted — Listed T, the face opposite J, in place of U.",
        "remediation": "T never shares a view with J, so it is not a neighbour, while U shares the second view with J."
      },
      {
        "misconceptionId": "G8-WRONGOP:d17-B",
        "description": "Chose G, L, Q",
        "rootCause": "Wrong Operation Substituted — Missed U, which sits beside J in the second view.",
        "remediation": "J has four neighbours, G, L, Q and U, and the sixth face T is opposite."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d17-C",
        "description": "Chose G, L",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Listed only the two faces seen beside J in the first view.",
        "remediation": "The second view adds Q and U, so J has four neighbours: G, L, Q and U."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "A walker faces East and makes one turn for each arrow in the figure, from left to right. The hidden arrow follows the row’s rule. Which way does the walker face at the end? Given: a right arrow is a turn right. Given: a down arrow is a turn round. Given: a left arrow is a turn left. Given: an up arrow is no turn.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 476 100\" width=\"476\" height=\"100\" role=\"img\" aria-label=\"A row of 5 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing down, unshaded, no dots; figure 3 is a dashed box with a question mark; figure 4 is an arrow pointing up, unshaded, no dots; figure 5 is an arrow pointing right, unshaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 5 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing down, unshaded, no dots; figure 3 is a dashed box with a question mark; figure 4 is an arrow pointing up, unshaded, no dots; figure 5 is an arrow pointing right, unshaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,43.4 54.4,43.4 54.4,34.6 72,50 54.4,65.4 54.4,56.6 28,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"150.6,28 150.6,54.4 159.4,54.4 144,72 128.6,54.4 137.4,54.4 137.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-mark=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"238.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"325.4,72 325.4,45.6 316.6,45.6 332,28 347.4,45.6 338.6,45.6 338.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"404,43.4 430.4,43.4 430.4,34.6 448,50 430.4,65.4 430.4,56.6 404,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "East",
        "correct": false,
        "feedback": "Chose East. Left out the hidden arrow, so the turns total \\(1 + 2 + 0 + 1 = 4\\) quarter turns, a full circle, and the walker stays facing East. The hidden arrow points left and adds \\(3\\) more quarter turns, so the walker faces North.",
        "misconceptionId": "G8-OVERLAP:d18-A"
      },
      {
        "text": "North",
        "correct": true,
        "feedback": "Correct. The row turns each arrow a quarter clockwise, so the hidden arrow points left. The turns are right \\(1\\), round \\(2\\), left \\(3\\), none \\(0\\), right \\(1\\): \\(7\\) quarter turns, a net of \\(3\\), which is one turn left. From East one turn left is North."
      },
      {
        "text": "West",
        "correct": false,
        "feedback": "Chose West. Counted the down arrow as a single turn instead of a turn round, so the total was \\(1 + 1 + 3 + 0 + 1 = 6\\) quarter turns, which ends at West. A down arrow is \\(2\\) quarter turns, the total is \\(7\\) and the walker faces North.",
        "misconceptionId": "G8-PROBTOTAL:d18-C"
      },
      {
        "text": "South",
        "correct": false,
        "feedback": "Chose South. Read the arrows the wrong way round, turning left for a right arrow and right for a left arrow, so the net turn went the other way and ended at South. A right arrow is a turn right, and the net is one turn left, which gives North.",
        "misconceptionId": "G8-SWAP:d18-D"
      }
    ],
    "backward": "Earlier in this chapter a figure row that follows a rule and turns of a walker were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure rows or direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d18-A",
        "description": "Chose East",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Left out the hidden arrow, so the turns total \\(1 + 2 + 0 + 1 = 4\\) quarter turns, a full circle, and the walker stays facing East.",
        "remediation": "The hidden arrow points left and adds \\(3\\) more quarter turns, so the walker faces North."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d18-C",
        "description": "Chose West",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the down arrow as a single turn instead of a turn round, so the total was \\(1 + 1 + 3 + 0 + 1 = 6\\) quarter turns, which ends at West.",
        "remediation": "A down arrow is \\(2\\) quarter turns, the total is \\(7\\) and the walker faces North."
      },
      {
        "misconceptionId": "G8-SWAP:d18-D",
        "description": "Chose South",
        "rootCause": "Values Swapped (Order Confused) — Read the arrows the wrong way round, turning left for a right arrow and right for a left arrow, so the net turn went the other way and ended at South.",
        "remediation": "A right arrow is a turn right, and the net is one turn left, which gives North."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "The terms of this series go down by the same amount each time, except that one term is wrong. What value should replace the wrong term? Terms: \\(72\\), \\(66\\), \\(60\\), \\(55\\), \\(48\\), \\(42\\)",
    "options": [
      {
        "text": "\\(54\\)",
        "correct": true,
        "feedback": "Correct. The terms drop by \\(6\\), so the term after \\(60\\) should be \\(60 − 6 = 54\\), not \\(55\\), and \\(54 − 6 = 48\\) fits the next term."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Gave the common gap, \\(6\\), as the replacement. The gap is how much each term drops, and the replacement term is \\(60 − 6 = 54\\).",
        "misconceptionId": "G8-RULE:d19-B"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Took \\(48\\) as the wrong term and wrote \\(55 − 6 = 49\\) for it. But \\(48\\) fits the series, since \\(54 − 6 = 48\\). The wrong term is \\(55\\), and its replacement is \\(54\\).",
        "misconceptionId": "G8-OTHER:d19-C"
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). Added the gap \\(6\\) to the term before the wrong one, \\(60 + 6 = 66\\), although the series goes down. The replacement is \\(60 − 6 = 54\\).",
        "misconceptionId": "G8-RULE:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding the wrong term in a series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RULE:d19-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Sequence Rule Misread — Gave the common gap, \\(6\\), as the replacement.",
        "remediation": "The gap is how much each term drops, and the replacement term is \\(60 − 6 = 54\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d19-C",
        "description": "Chose \\(49\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took \\(48\\) as the wrong term and wrote \\(55 − 6 = 49\\) for it.",
        "remediation": "But \\(48\\) fits the series, since \\(54 − 6 = 48\\). The wrong term is \\(55\\), and its replacement is \\(54\\)."
      },
      {
        "misconceptionId": "G8-RULE:d19-D",
        "description": "Chose \\(66\\)",
        "rootCause": "Sequence Rule Misread — Added the gap \\(6\\) to the term before the wrong one, \\(60 + 6 = 66\\), although the series goes down.",
        "remediation": "The replacement is \\(60 − 6 = 54\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Which line contains the first mistake? A learner decodes the number code \\(3\\)-\\(5\\)-\\(12\\)-\\(12\\), in which each number is the place of a letter in the alphabet. Line \\(1\\): The number \\(3\\) is the 3rd letter of the alphabet, which is C. Line \\(2\\): The number \\(5\\) is the 5th letter of the alphabet, which is F. Line \\(3\\): The number \\(12\\) is the 12th letter of the alphabet, which is L, and it appears twice. Line \\(4\\): The decoded letters are C, F, L and L.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted Line \\(1\\), yet counting A, B, C gives the 3rd letter as C, so the number \\(3\\) is read correctly and Line \\(1\\) is right.",
        "misconceptionId": "G8-COUNT:d20-A"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Took Line \\(3\\) for the first slip because the letter L repeats, yet the 12th letter is L and the code has the number \\(12\\) twice, so Line \\(3\\) is correct.",
        "misconceptionId": "G8-REPEATRULE:d20-B"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is right, since the 3rd letter is C. Line \\(2\\) names the 5th letter as F, but counting A as \\(1\\) the 5th letter is E, so the decoded letters are C, E, L and L."
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Blamed the last line for the odd result CFLL, yet Line \\(4\\) only joins the letters from Lines \\(1\\) to \\(3\\), so the first mistake is the reading of the number \\(5\\) in Line \\(2\\).",
        "misconceptionId": "G8-STEP:d20-D"
      }
    ],
    "backward": "Chapter E2, the first wrong line of a worked solution; extended here beyond Stage 9 to a worked decoding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d20-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Counting Off-By-One — Doubted Line \\(1\\), yet counting A, B, C gives the 3rd letter as C, so the number \\(3\\) is read correctly and Line \\(1\\) is right.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d20-B",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took Line \\(3\\) for the first slip because the letter L repeats, yet the 12th letter is L and the code has the number \\(12\\) twice, so Line \\(3\\) is correct.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G8-STEP:d20-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line for the odd result CFLL, yet Line \\(4\\) only joins the letters from Lines \\(1\\) to \\(3\\), so the first mistake is the reading of the number \\(5\\) in Line \\(2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "A walker faces South, then turns right, turns right, and turns left. A learner works out which way the walker ends up facing. Which line contains the first mistake? Line \\(1\\): Turning right from South gives West. Line \\(2\\): Turning right from West gives North. Line \\(3\\): Turning left from North gives East. Line \\(4\\): So the walker faces East.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Rechecked the first turn, which is correct: a right turn is clockwise, and clockwise from South is West. The first wrong line comes later.",
        "misconceptionId": "G8-BEARING:d21-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Rechecked the second turn, which is correct: clockwise from West is North. The first wrong line comes later.",
        "misconceptionId": "G8-BEARING:d21-B"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Named the last line, which follows correctly from the East in Line \\(3\\). The wrong value starts one line earlier, in Line \\(3\\).",
        "misconceptionId": "G8-BEARING:d21-C"
      },
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. A left turn is anticlockwise, so turning left from North gives West and not East. Lines \\(1\\) and \\(2\\) are right, so Line \\(3\\) is the first mistake."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BEARING:d21-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Rechecked the first turn, which is correct: a right turn is clockwise, and clockwise from South is West.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-BEARING:d21-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Rechecked the second turn, which is correct: clockwise from West is North.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-BEARING:d21-C",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Named the last line, which follows correctly from the East in Line \\(3\\).",
        "remediation": "The wrong value starts one line earlier, in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "Shading does not matter in this panel. In the figure, which of the four signs is the odd one out?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 120\" width=\"382\" height=\"120\" role=\"img\" aria-label=\"A panel of 4 figures labelled A to D: A is an arrow pointing down, unshaded, no dots; B is an arrow pointing down, fully shaded, no dots; C is an arrow pointing down, unshaded, no dots; D is an arrow pointing left, fully shaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"panel\">\n<title>A panel of 4 figures labelled A to D: A is an arrow pointing down, unshaded, no dots; B is an arrow pointing down, fully shaded, no dots; C is an arrow pointing down, unshaded, no dots; D is an arrow pointing left, fully shaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"56.6,28 56.6,54.4 65.4,54.4 50,72 34.6,54.4 43.4,54.4 43.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"50.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">A</text>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"150.6,28 150.6,54.4 159.4,54.4 144,72 128.6,54.4 137.4,54.4 137.4,28\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"144.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">B</text>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"244.6,28 244.6,54.4 253.4,54.4 238,72 222.6,54.4 231.4,54.4 231.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"238.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">C</text>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"2\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"354,56.6 327.6,56.6 327.6,65.4 310,50 327.6,34.6 327.6,43.4 354,43.4\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"332.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Figure A",
        "correct": false,
        "feedback": "Chose Figure A. Picked the first sign without comparing it with the rest. Sign A points down like B and C, so it is not the odd one.",
        "misconceptionId": "G8-PROBTOTAL:d22-A"
      },
      {
        "text": "Figure B",
        "correct": false,
        "feedback": "Chose Figure B. Picked a sign because it is fully shaded. Shading does not matter here, and B points down like A and C.",
        "misconceptionId": "G8-SIGN:d22-B"
      },
      {
        "text": "Figure D",
        "correct": true,
        "feedback": "Correct. Ignoring the shading, signs A, B and C all point down, and only sign D points left, so D is the odd one out."
      },
      {
        "text": "Figure C",
        "correct": false,
        "feedback": "Chose Figure C. Picked the sign beside the odd one instead of the odd one itself. Sign C points down like A and B, so it is not the odd one.",
        "misconceptionId": "G8-SIGN:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:d22-A",
        "description": "Chose Figure A",
        "rootCause": "Probability Not Put Over All the Outcomes — Picked the first sign without comparing it with the rest.",
        "remediation": "Sign A points down like B and C, so it is not the odd one."
      },
      {
        "misconceptionId": "G8-SIGN:d22-B",
        "description": "Chose Figure B",
        "rootCause": "Sign Error (Negative Numbers) — Picked a sign because it is fully shaded.",
        "remediation": "Shading does not matter here, and B points down like A and C."
      },
      {
        "misconceptionId": "G8-SIGN:d22-D",
        "description": "Chose Figure C",
        "rootCause": "Sign Error (Negative Numbers) — Picked the sign beside the odd one instead of the odd one itself.",
        "remediation": "Sign C points down like A and B, so it is not the odd one."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "In the figure, which letter is on the face opposite P?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows P on the top, Q on the front and R on the right; view 2 shows P on the top, U on the front and T on the right; view 3 shows Q on the top, T on the front and V on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows P on the top, Q on the front and R on the right; view 2 shows P on the top, U on the front and T on the right; view 3 shows Q on the top, T on the front and V on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"P\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"Q\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"R\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">R</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"P\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"U\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">U</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"T\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">T</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"Q\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"T\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">T</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"V\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">V</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(V\\)",
        "correct": true,
        "feedback": "Correct. P shares views with Q, R, U and T, so those faces are its neighbours, and the one letter never seen with P, which is \\(V\\), is opposite."
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Named Q, which shares the first view with P, so it is next to P and not opposite it. Two faces seen in one view are never opposite.",
        "misconceptionId": "G8-WRONGOP:d23-B"
      },
      {
        "text": "T",
        "correct": false,
        "feedback": "Chose T. Named T, which shares the second view with P, so it is next to P and not opposite it. Two faces seen in one view are never opposite.",
        "misconceptionId": "G8-WRONGOP:d23-C"
      },
      {
        "text": "U",
        "correct": false,
        "feedback": "Chose U. Found the face opposite Q, which is U, instead of the face opposite P. The question asks about P, whose four neighbours leave \\(V\\).",
        "misconceptionId": "G8-WRONGOP:d23-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter E2, deduction by elimination; reading the face opposite another from views of one die is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers dice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d23-B",
        "description": "Chose Q",
        "rootCause": "Wrong Operation Substituted — Named Q, which shares the first view with P, so it is next to P and not opposite it.",
        "remediation": "Two faces seen in one view are never opposite."
      },
      {
        "misconceptionId": "G8-WRONGOP:d23-C",
        "description": "Chose T",
        "rootCause": "Wrong Operation Substituted — Named T, which shares the second view with P, so it is next to P and not opposite it.",
        "remediation": "Two faces seen in one view are never opposite."
      },
      {
        "misconceptionId": "G8-WRONGOP:d23-D",
        "description": "Chose U",
        "rootCause": "Wrong Operation Substituted — Found the face opposite Q, which is U, instead of the face opposite P.",
        "remediation": "The question asks about P, whose four neighbours leave \\(V\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "Pupils A, B, C, D and E stand in a row of \\(9\\) at the places shown, counted from the left, and F stands at the next place of the series. Who stands 2nd from the right? Terms: \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(7\\)",
    "options": [
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Counted 2nd from the left, which is place \\(2\\) and B. The question counts from the right: place \\(9 − 2 + 1 = 8\\), which is F.",
        "misconceptionId": "G8-COUNT:d24-A"
      },
      {
        "text": "F",
        "correct": true,
        "feedback": "Correct. The places go up by \\(1\\) and \\(2\\) in turn, so F is at \\(7 + 1 = 8\\) from the left. In a row of \\(9\\) the 2nd from the right is place \\(9 − 2 + 1 = 8\\), which is F."
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Took the 2nd name from the right in the list A, B, C, D, E, which ignores F and the empty places. The 2nd from the right in the row is place \\(8\\), which is F.",
        "misconceptionId": "G8-INCOMPLETE:d24-C"
      },
      {
        "text": "E",
        "correct": false,
        "feedback": "Chose E. Counted \\(9 − 2 = 7\\), the number of people to the right of place \\(7\\), and named the person at place \\(7\\), E. The 2nd from the right is place \\(9 − 2 + 1 = 8\\), which is F.",
        "misconceptionId": "G8-COUNT:d24-D"
      }
    ],
    "backward": "Earlier in this chapter a rank counted from the right and an alternating-steps series were each met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a rank in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d24-A",
        "description": "Chose B",
        "rootCause": "Counting Off-By-One — Counted 2nd from the left, which is place \\(2\\) and B.",
        "remediation": "The question counts from the right: place \\(9 − 2 + 1 = 8\\), which is F."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d24-C",
        "description": "Chose D",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the 2nd name from the right in the list A, B, C, D, E, which ignores F and the empty places.",
        "remediation": "The 2nd from the right in the row is place \\(8\\), which is F."
      },
      {
        "misconceptionId": "G8-COUNT:d24-D",
        "description": "Chose E",
        "rootCause": "Counting Off-By-One — Counted \\(9 − 2 = 7\\), the number of people to the right of place \\(7\\), and named the person at place \\(7\\), E.",
        "remediation": "The 2nd from the right is place \\(9 − 2 + 1 = 8\\), which is F."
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
    "question": "One term of this series breaks the rule that the others follow. Which term is it? Terms: \\(4\\), \\(8\\), \\(16\\), \\(33\\), \\(64\\), \\(128\\)",
    "options": [
      {
        "text": "3rd term",
        "correct": false,
        "feedback": "Chose 3rd term. Named the term before the break, \\(16\\), because it is followed by \\(33\\) instead of \\(32\\). But \\(16 = 8 × 2\\) fits the rule, so the 3rd term is right and the break is at \\(33\\), the 4th term.",
        "misconceptionId": "G8-WRONGOP:r1-A"
      },
      {
        "text": "4th term",
        "correct": true,
        "feedback": "Correct. Each term is double the one before, \\(4\\), \\(8\\), \\(16\\), \\(32\\), \\(64\\), \\(128\\). The 4th term should be \\(16 × 2 = 32\\), not \\(33\\), and \\(32 × 2 = 64\\) fits the 5th term."
      },
      {
        "text": "6th term",
        "correct": false,
        "feedback": "Chose 6th term. Named the last term as wrong. The last term \\(128\\) is double \\(64\\), so it fits, and the break is at \\(33\\), the 4th term.",
        "misconceptionId": "G8-OTHER:r1-C"
      },
      {
        "text": "5th term",
        "correct": false,
        "feedback": "Chose 5th term. Named the term after the break, since \\(33 × 2 = 66\\) does not match \\(64\\). But \\(64\\) is double \\(32\\), so the 5th term is right, and the break is at \\(33\\), the 4th term.",
        "misconceptionId": "G8-OTHER:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the wrong term in a series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r1-A",
        "description": "Chose 3rd term",
        "rootCause": "Wrong Operation Substituted — Named the term before the break, \\(16\\), because it is followed by \\(33\\) instead of \\(32\\).",
        "remediation": "But \\(16 = 8 × 2\\) fits the rule, so the 3rd term is right and the break is at \\(33\\), the 4th term."
      },
      {
        "misconceptionId": "G8-OTHER:r1-C",
        "description": "Chose 6th term",
        "rootCause": "Not Yet Grouped (Grade 8) — Named the last term as wrong.",
        "remediation": "The last term \\(128\\) is double \\(64\\), so it fits, and the break is at \\(33\\), the 4th term."
      },
      {
        "misconceptionId": "G8-OTHER:r1-D",
        "description": "Chose 5th term",
        "rootCause": "Not Yet Grouped (Grade 8) — Named the term after the break, since \\(33 × 2 = 66\\) does not match \\(64\\).",
        "remediation": "But \\(64\\) is double \\(32\\), so the 5th term is right, and the break is at \\(33\\), the 4th term."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Which line contains the first mistake? A learner codes the word FOLK with the rule that the example below shows. Code: SEA = UGC Line \\(1\\): In the example S becomes U, so each letter moves \\(2\\) places on. Line \\(2\\): FOLK is coded with the same rule, so each of its letters moves \\(2\\) places on. Line \\(3\\): F, O, L and K become H, Q, M and M. Line \\(4\\): The code word is HQMM.",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Counted the letters from S to U to test Line \\(1\\) and found \\(2\\) places, so the rule in Line \\(1\\) is right and the first mistake lies further down.",
        "misconceptionId": "G8-STEP:r2-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Read Line \\(2\\) as a repeat of Line \\(1\\) that adds nothing, but it applies the rule to FOLK, which the question needs, and it is correct.",
        "misconceptionId": "G8-REPEATRULE:r2-B"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Went straight to the final code word HQMM since it is wrong, but Line \\(4\\) faithfully copies Line \\(3\\), so the cause is the letter L handled in Line \\(3\\).",
        "misconceptionId": "G8-OTHER:r2-C"
      },
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) and \\(2\\) are right, since S to U is \\(2\\) places on. In Line \\(3\\) the letter L moves \\(2\\) places on to N, not to M, so F, O, L and K become H, Q, N and M."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:r2-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Error Location Misidentified — Counted the letters from S to U to test Line \\(1\\) and found \\(2\\) places, so the rule in Line \\(1\\) is right and the first mistake lies further down.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r2-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Read Line \\(2\\) as a repeat of Line \\(1\\) that adds nothing, but it applies the rule to FOLK, which the question needs, and it is correct.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G8-OTHER:r2-C",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Went straight to the final code word HQMM since it is wrong, but Line \\(4\\) faithfully copies Line \\(3\\), so the cause is the letter L handled in Line \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "A walker goes \\(9\\) km North, turns right and goes \\(12\\) km, then turns right and goes \\(4\\) km. A learner finds how far the walker is from the start. Which line contains the first mistake? Line \\(1\\): The first two legs take the walker \\(9\\) km North and \\(12\\) km East. Line \\(2\\): The last leg turns right from East, which is South, so the walker is \\(9 + 4 = 13\\) km North. Line \\(3\\): The walker is now \\(13\\) km North and \\(12\\) km East of the start. Line \\(4\\): So the distance from the start uses the legs \\(13\\) and \\(12\\).",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted the set-up of the walk, as if a right turn from North might not face East. It does face East, so the set-up stands and the slip is further down the working.",
        "misconceptionId": "G8-BEARING:r3-A"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Blamed the line that shows the \\(13\\) km, when that line only carries forward the figure made in the line above. A line that copies an earlier slip is not where the slip began.",
        "misconceptionId": "G8-WORKBACK:r3-B"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. A right turn from East does point South, but a leg going South takes the walker back towards the start, so the walker is \\(9 − 4 = 5\\) km North and not \\(9 + 4 = 13\\) km. Line \\(1\\) is right, so Line \\(2\\) is the first mistake."
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Picked the closing line because the distance is what the question wants. Its two legs are copied faithfully from the line before, so it adds no new slip.",
        "misconceptionId": "G8-GRIDDIST:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong line in a worked walk.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BEARING:r3-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Doubted the set-up of the walk, as if a right turn from North might not face East.",
        "remediation": "It does face East, so the set-up stands and the slip is further down the working."
      },
      {
        "misconceptionId": "G8-WORKBACK:r3-B",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Blamed the line that shows the \\(13\\) km, when that line only carries forward the figure made in the line above.",
        "remediation": "A line that copies an earlier slip is not where the slip began."
      },
      {
        "misconceptionId": "G8-GRIDDIST:r3-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Picked the closing line because the distance is what the question wants.",
        "remediation": "Its two legs are copied faithfully from the line before, so it adds no new slip."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "Each token in the figure has more dots than the last, and its shading moves on. Which token should replace the question mark?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 476 100\" width=\"476\" height=\"100\" role=\"img\" aria-label=\"A row of 5 figures, from left to right: figure 1 is a square, unshaded, no dots; figure 2 is a square, with its left half shaded, 1 dot (top left); figure 3 is a square, fully shaded, 2 dots (top left, top right); figure 4 is a square, unshaded, 3 dots (top left, top right, bottom right); figure 5 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 5 figures, from left to right: figure 1 is a square, unshaded, no dots; figure 2 is a square, with its left half shaded, 1 dot (top left); figure 3 is a square, fully shaded, 2 dots (top left, top right); figure 4 is a square, unshaded, 3 dots (top left, top right, bottom right); figure 5 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"square\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,28 72,28 72,72 28,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"square\" data-rot=\"0\" data-dots=\"1\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"half\" points=\"122,28 144,28 144,72 122,72\" fill=\"#1f2937\" stroke=\"none\"/>\n<polygon class=\"body\" points=\"122,28 166,28 166,72 122,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"square\" data-rot=\"0\" data-dots=\"2\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"216,28 260,28 260,72 216,72\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"208\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"268\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"square\" data-rot=\"0\" data-dots=\"3\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"310,28 354,28 354,72 310,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"302\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"362\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"362\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-mark=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"426.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "a square, left half shaded, with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "correct": true,
        "feedback": "Correct. The dots go \\(0\\), \\(1\\), \\(2\\), \\(3\\), so the next token has \\(4\\) dots, and the shading goes none, half, full, none, so after none it is half again."
      },
      {
        "text": "a fully shaded square with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "correct": false,
        "feedback": "Chose a fully shaded square with \\(4\\) dots (top left, top right, bottom right, bottom left). Ran the shading backwards from none to full. The shading moves on, none, half, full, none, so after none it is half.",
        "misconceptionId": "G8-COMPLEMENT:r4-B"
      },
      {
        "text": "a square, left half shaded, with \\(3\\) dots (top left, top right, bottom right)",
        "correct": false,
        "feedback": "Chose a square, left half shaded, with \\(3\\) dots (top left, top right, bottom right). Gave \\(3\\) dots, one dot too few. The dots go \\(0\\), \\(1\\), \\(2\\), \\(3\\), so the next token has \\(3 + 1 = 4\\) dots.",
        "misconceptionId": "G8-SQUARE:r4-C"
      },
      {
        "text": "an unshaded square with no dots",
        "correct": false,
        "feedback": "Chose an unshaded square with no dots. Gave the first token of the row, with no dots and no shading. Both features carry on from the last token, so the next one has \\(4\\) dots and half shading.",
        "misconceptionId": "G8-OVERLAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for two features changing together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:r4-B",
        "description": "Chose a fully shaded square with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Ran the shading backwards from none to full.",
        "remediation": "The shading moves on, none, half, full, none, so after none it is half."
      },
      {
        "misconceptionId": "G8-SQUARE:r4-C",
        "description": "Chose a square, left half shaded, with \\(3\\) dots (top left, top right, bottom right)",
        "rootCause": "Square Number Confused — Gave \\(3\\) dots, one dot too few.",
        "remediation": "The dots go \\(0\\), \\(1\\), \\(2\\), \\(3\\), so the next token has \\(3 + 1 = 4\\) dots."
      },
      {
        "misconceptionId": "G8-OVERLAP:r4-D",
        "description": "Chose an unshaded square with no dots",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave the first token of the row, with no dots and no shading.",
        "remediation": "Both features carry on from the last token, so the next one has \\(4\\) dots and half shading."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "The face marked H is one face of a die. Which letters mark the faces that touch it along an edge, according to the figure?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows M on the top, H on the front and C on the right; view 2 shows H on the top, R on the front and Y on the right; view 3 shows C on the top, U on the front and M on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows M on the top, H on the front and C on the right; view 2 shows H on the top, R on the front and Y on the right; view 3 shows C on the top, U on the front and M on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"M\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">M</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"H\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">H</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"C\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"H\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">H</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"R\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">R</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"Y\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">Y</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"C\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"U\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">U</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"M\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">M</text>\n</svg></div>",
    "options": [
      {
        "text": "C, H, M, R",
        "correct": false,
        "feedback": "Chose C, H, M, R. Listed H itself, the marked face, as one of its own neighbours and left out Y. A face is not next to itself, so the neighbours are C, M, R and Y.",
        "misconceptionId": "G8-CASEWORK:r5-A"
      },
      {
        "text": "C, M, R, Y",
        "correct": true,
        "feedback": "Correct. H shares the first view with M and C and the second view with R and Y, so those four are next to it; U is seen only in the third view, away from H, so U is opposite."
      },
      {
        "text": "C, M",
        "correct": false,
        "feedback": "Chose C, M. Listed only the two faces seen beside H in the first view and ignored the second view, which adds R and Y.",
        "misconceptionId": "G8-CONDITION:r5-C"
      },
      {
        "text": "C, M, R, U, Y",
        "correct": false,
        "feedback": "Chose C, M, R, U, Y. Listed every other face, including U, which is opposite H and never shares a view with it. The neighbours are only C, M, R and Y.",
        "misconceptionId": "G8-WRONGOP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the faces next to a given face.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:r5-A",
        "description": "Chose C, H, M, R",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Listed H itself, the marked face, as one of its own neighbours and left out Y.",
        "remediation": "A face is not next to itself, so the neighbours are C, M, R and Y."
      },
      {
        "misconceptionId": "G8-CONDITION:r5-C",
        "description": "Chose C, M",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Listed only the two faces seen beside H in the first view and ignored the second view, which adds R and Y.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G8-WRONGOP:r5-D",
        "description": "Chose C, M, R, U, Y",
        "rootCause": "Wrong Operation Substituted — Listed every other face, including U, which is opposite H and never shares a view with it.",
        "remediation": "The neighbours are only C, M, R and Y."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "A walker ends facing South after one turn for each arrow in the figure, from left to right. The hidden arrow fits the row. Which way did the walker face at the start? Given: right means turn right, down means turn round, left means turn left, up means no turn.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 476 100\" width=\"476\" height=\"100\" role=\"img\" aria-label=\"A row of 5 figures, from left to right: figure 1 is an arrow pointing left, unshaded, no dots; figure 2 is an arrow pointing up, unshaded, no dots; figure 3 is an arrow pointing right, unshaded, no dots; figure 4 is an arrow pointing down, unshaded, no dots; figure 5 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 5 figures, from left to right: figure 1 is an arrow pointing left, unshaded, no dots; figure 2 is an arrow pointing up, unshaded, no dots; figure 3 is an arrow pointing right, unshaded, no dots; figure 4 is an arrow pointing down, unshaded, no dots; figure 5 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"72,56.6 45.6,56.6 45.6,65.4 28,50 45.6,34.6 45.6,43.4 72,43.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"137.4,72 137.4,45.6 128.6,45.6 144,28 159.4,45.6 150.6,45.6 150.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"216,43.4 242.4,43.4 242.4,34.6 260,50 242.4,65.4 242.4,56.6 216,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"338.6,28 338.6,54.4 347.4,54.4 332,72 316.6,54.4 325.4,54.4 325.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-mark=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"426.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "East",
        "correct": true,
        "feedback": "Correct. Each arrow is turned \\(1\\) quarter clockwise from the one before, so the hidden last arrow points left. The turns are left \\(3\\), none \\(0\\), right \\(1\\), round \\(2\\), left \\(3\\): \\(9\\) quarter turns, a net of \\(1\\) turn right. Undoing one turn right from South gives East."
      },
      {
        "text": "West",
        "correct": false,
        "feedback": "Chose West. Added the net turn to South instead of undoing it, which gives West. The walker finished facing South after one turn right, so the start is one turn left of South, which is East.",
        "misconceptionId": "G8-WORKBACK:r6-B"
      },
      {
        "text": "North",
        "correct": false,
        "feedback": "Chose North. Left out the hidden last arrow, so the total was \\(3 + 0 + 1 + 2 = 6\\) quarter turns, a net of \\(2\\), and undoing it from South gives North. The hidden left arrow adds \\(3\\) more, so the net is \\(1\\) turn right and the start is East.",
        "misconceptionId": "G8-PROBTOTAL:r6-C"
      },
      {
        "text": "South",
        "correct": false,
        "feedback": "Chose South. Took the final direction as the starting one and did not undo the turns. The walker finishes facing South after a net turn right, so the start is East.",
        "misconceptionId": "G8-ATLEAST:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turns of a walker given by a row of arrows.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r6-B",
        "description": "Chose West",
        "rootCause": "Inverse Operation Not Used When Working Back — Added the net turn to South instead of undoing it, which gives West.",
        "remediation": "The walker finished facing South after one turn right, so the start is one turn left of South, which is East."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:r6-C",
        "description": "Chose North",
        "rootCause": "Probability Not Put Over All the Outcomes — Left out the hidden last arrow, so the total was \\(3 + 0 + 1 + 2 = 6\\) quarter turns, a net of \\(2\\), and undoing it from South gives North.",
        "remediation": "The hidden left arrow adds \\(3\\) more, so the net is \\(1\\) turn right and the start is East."
      },
      {
        "misconceptionId": "G8-ATLEAST:r6-D",
        "description": "Chose South",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took the final direction as the starting one and did not undo the turns.",
        "remediation": "The walker finishes facing South after a net turn right, so the start is East."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "The tens digit of a two-digit number is \\(9\\). Reversing its digits gives a number \\(27\\) smaller. What is the original number?",
    "options": [
      {
        "text": "\\(93\\)",
        "correct": false,
        "feedback": "Chose \\(93\\). Picked \\(93\\) because it starts with \\(9\\) and stopped checking there. Its partner \\(39\\) is \\(54\\) below it, so the two digits are too far apart; they must differ by \\(3\\).",
        "misconceptionId": "G8-GRIDDIST:r7-A"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Turned the \\(27\\) from the question round into \\(72\\), mixing up the number in the question with the answer. That number has tens digit \\(7\\), not \\(9\\), and \\(72 − 27 = 45\\).",
        "misconceptionId": "G8-ROUND:r7-B"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Divided \\(27\\) by \\(3\\) rather than by \\(9\\), which suggests a digit gap of \\(9\\), and so wrote \\(90\\). Its partner \\(09\\) is only \\(9\\), and \\(90 − 9 = 81\\), not \\(27\\).",
        "misconceptionId": "G8-WRONGQ:r7-C"
      },
      {
        "text": "\\(96\\)",
        "correct": true,
        "feedback": "Correct. The difference of a number and its reverse is \\(9\\) times the gap between its digits, so the gap is \\(27 ÷ 9 = 3\\). The tens digit is \\(9\\), so the units digit is \\(6\\), and \\(96 − 69 = 27\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for digit reversal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-GRIDDIST:r7-A",
        "description": "Chose \\(93\\)",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Picked \\(93\\) because it starts with \\(9\\) and stopped checking there.",
        "remediation": "Its partner \\(39\\) is \\(54\\) below it, so the two digits are too far apart; they must differ by \\(3\\)."
      },
      {
        "misconceptionId": "G8-ROUND:r7-B",
        "description": "Chose \\(72\\)",
        "rootCause": "Rounding or Significant Figures Error — Turned the \\(27\\) from the question round into \\(72\\), mixing up the number in the question with the answer.",
        "remediation": "That number has tens digit \\(7\\), not \\(9\\), and \\(72 − 27 = 45\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:r7-C",
        "description": "Chose \\(90\\)",
        "rootCause": "Wrong Value Reported — Divided \\(27\\) by \\(3\\) rather than by \\(9\\), which suggests a digit gap of \\(9\\), and so wrote \\(90\\).",
        "remediation": "Its partner \\(09\\) is only \\(9\\), and \\(90 − 9 = 81\\), not \\(27\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A pupil swaps each word of a phrase for a code word, and the code words need not follow the order of the words. Which word does the code word TA stand for? Code: OLD BOX = TA NI Code: OLD MAP = NI SU Code: NEW MAP = SU PE",
    "options": [
      {
        "text": "OLD",
        "correct": false,
        "feedback": "Chose OLD. Matched the first word with the first code word in the first example, so OLD took TA; the order is not kept, and OLD is the word that goes with NI.",
        "misconceptionId": "G8-ORDERMATTERS:r8-A"
      },
      {
        "text": "MAP",
        "correct": false,
        "feedback": "Chose MAP. Chose MAP because it is the word the examples use most; MAP is in two examples, but TA is in only one, so TA cannot belong to a word found in two.",
        "misconceptionId": "G8-INCOMPLETE:r8-B"
      },
      {
        "text": "BOX",
        "correct": true,
        "feedback": "Correct. NI is the only code word in the first two examples and OLD is the only word in both, so OLD is NI. The first example then leaves TA for BOX."
      },
      {
        "text": "NEW",
        "correct": false,
        "feedback": "Chose NEW. Chose NEW because it is the word in only one example; NEW is in the last example, which does not contain TA, so NEW cannot be the word for TA.",
        "misconceptionId": "G8-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a word-for-word code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:r8-A",
        "description": "Chose OLD",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Matched the first word with the first code word in the first example, so OLD took TA; the order is not kept, and OLD is the word that goes with NI.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r8-B",
        "description": "Chose MAP",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Chose MAP because it is the word the examples use most; MAP is in two examples, but TA is in only one, so TA cannot belong to a word found in two.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r8-D",
        "description": "Chose NEW",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Chose NEW because it is the word in only one example; NEW is in the last example, which does not contain TA, so NEW cannot be the word for TA.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Six pupils A, B, C, D, E and F sit in a row, and left and right are the ones you see. Who sits immediately to the right of D? Given: There are \\(2\\) persons between C and E. Given: D is immediately right of F. Given: A is at the left end. Given: C is immediately right of B.",
    "options": [
      {
        "text": "F",
        "correct": false,
        "feedback": "Chose F. Took the neighbour on the wrong side, the pupil immediately to the left of D. In the row A, B, C, F, D, E, F is on the left of D and E is on the right.",
        "misconceptionId": "G8-OTHER:r9-A"
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Used \\(3\\) persons between C and E instead of the \\(2\\) stated, one pupil too many between them, and so placed B right of D. Between counts only the pupils strictly inside the two named ones.",
        "misconceptionId": "G8-WRONGOP:r9-B"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Applied a clue to the wrong person, reading C is immediately right of B as B is immediately right of C, and so placed C right of D. The clue puts C on the right of B.",
        "misconceptionId": "G8-CLUEREV:r9-C"
      },
      {
        "text": "E",
        "correct": true,
        "feedback": "Correct. A is at the left end. B and C sit side by side, B on the left, and F and D sit side by side, F on the left. C and E have \\(2\\) pupils between them, which fits only with B and C in places \\(2\\) and \\(3\\) and E at the right end. The row is A, B, C, F, D, E, so E is right of D."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for seating in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r9-A",
        "description": "Chose F",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the neighbour on the wrong side, the pupil immediately to the left of D.",
        "remediation": "In the row A, B, C, F, D, E, F is on the left of D and E is on the right."
      },
      {
        "misconceptionId": "G8-WRONGOP:r9-B",
        "description": "Chose B",
        "rootCause": "Wrong Operation Substituted — Used \\(3\\) persons between C and E instead of the \\(2\\) stated, one pupil too many between them, and so placed B right of D.",
        "remediation": "Between counts only the pupils strictly inside the two named ones."
      },
      {
        "misconceptionId": "G8-CLUEREV:r9-C",
        "description": "Chose C",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Applied a clue to the wrong person, reading C is immediately right of B as B is immediately right of C, and so placed C right of D.",
        "remediation": "The clue puts C on the right of B."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, the cards lose the same number of dots at each step. Dots fill the corners clockwise, starting at the top left. Which card is under the question mark?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 476 100\" width=\"476\" height=\"100\" role=\"img\" aria-label=\"A row of 5 figures, from left to right: figure 1 is a cross, unshaded, 4 dots (top left, top right, bottom right, bottom left); figure 2 is a cross, unshaded, 3 dots (top left, top right, bottom right); figure 3 is a dashed box with a question mark; figure 4 is a cross, unshaded, 1 dot (top left); figure 5 is a cross, unshaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 5 figures, from left to right: figure 1 is a cross, unshaded, 4 dots (top left, top right, bottom right, bottom left); figure 2 is a cross, unshaded, 3 dots (top left, top right, bottom right); figure 3 is a dashed box with a question mark; figure 4 is a cross, unshaded, 1 dot (top left); figure 5 is a cross, unshaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"cross\" data-rot=\"0\" data-dots=\"4\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"42.52,28 57.48,28 57.48,42.52 72,42.52 72,57.48 57.48,57.48 57.48,72 42.52,72 42.52,57.48 28,57.48 28,42.52 42.52,42.52\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"20\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"80\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"80\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"20\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"cross\" data-rot=\"0\" data-dots=\"3\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"136.52,28 151.48,28 151.48,42.52 166,42.52 166,57.48 151.48,57.48 151.48,72 136.52,72 136.52,57.48 122,57.48 122,42.52 136.52,42.52\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-mark=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"238.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"cross\" data-rot=\"0\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"324.52,28 339.48,28 339.48,42.52 354,42.52 354,57.48 339.48,57.48 339.48,72 324.52,72 324.52,57.48 310,57.48 310,42.52 324.52,42.52\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"302\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"cross\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"418.52,28 433.48,28 433.48,42.52 448,42.52 448,57.48 433.48,57.48 433.48,72 418.52,72 418.52,57.48 404,57.48 404,42.52 418.52,42.52\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "a cross with \\(3\\) dots (top left, top right, bottom right)",
        "correct": false,
        "feedback": "Chose a cross with \\(3\\) dots (top left, top right, bottom right). Gave the card before the gap again, with \\(3\\) dots. The dots fall by one each step, so the covered card has \\(3 − 1 = 2\\) dots.",
        "misconceptionId": "G8-WORKBACK:r10-A"
      },
      {
        "text": "a cross with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "correct": false,
        "feedback": "Chose a cross with \\(4\\) dots (top left, top right, bottom right, bottom left). Gave the first card of the row, with \\(4\\) dots. The dots fall from there by one each step, so the covered card has \\(3 − 1 = 2\\) dots.",
        "misconceptionId": "G8-STEPCOUNT:r10-B"
      },
      {
        "text": "a cross with \\(2\\) dots (top left, top right)",
        "correct": true,
        "feedback": "Correct. The dots go \\(4\\), \\(3\\), ?, \\(1\\), \\(0\\), one fewer each step, so the covered card has \\(3 − 1 = 2\\) dots, in the top left and top right corners."
      },
      {
        "text": "a cross with \\(2\\) dots (top left, bottom left)",
        "correct": false,
        "feedback": "Chose a cross with \\(2\\) dots (top left, bottom left). Put the second dot in the bottom left corner. The corners fill in the order top left, top right, bottom right, bottom left, so \\(2\\) dots sit in the top left and top right.",
        "misconceptionId": "G8-CONGRUENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the missing figure in the middle of a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r10-A",
        "description": "Chose a cross with \\(3\\) dots (top left, top right, bottom right)",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the card before the gap again, with \\(3\\) dots.",
        "remediation": "The dots fall by one each step, so the covered card has \\(3 − 1 = 2\\) dots."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r10-B",
        "description": "Chose a cross with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "rootCause": "Counting Pattern Step Misapplied — Gave the first card of the row, with \\(4\\) dots.",
        "remediation": "The dots fall from there by one each step, so the covered card has \\(3 − 1 = 2\\) dots."
      },
      {
        "misconceptionId": "G8-CONGRUENT:r10-D",
        "description": "Chose a cross with \\(2\\) dots (top left, bottom left)",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Put the second dot in the bottom left corner.",
        "remediation": "The corners fill in the order top left, top right, bottom right, bottom left, so \\(2\\) dots sit in the top left and top right."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "A game die is rolled twice across a tray, as shown in the figure. Out of sight at the start are D underneath, K behind and M on the left. W rolls it to your left and S towards you. Which letter ends on top?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214 130\" width=\"214\" height=\"130\" role=\"img\" aria-label=\"A die in its starting position showing H on the top, B on the front and J on the right, followed by the moves W (rolling it to the left), S (rolling it towards you) drawn as arrows in the order they are made, from left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>A die in its starting position showing H on the top, B on the front and J on the right, followed by the moves W (rolling it to the left), S (rolling it towards you) drawn as arrows in the order they are made, from left to right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">Start</text>\n<polygon class=\"face\" data-view=\"r\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"r\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"r\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"r\" data-face=\"top\" data-label=\"H\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">H</text>\n<text class=\"label\" data-view=\"r\" data-face=\"front\" data-label=\"B\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"label\" data-view=\"r\" data-face=\"right\" data-label=\"J\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">J</text>\n<polygon class=\"move\" data-i=\"0\" data-move=\"W\" points=\"157,79 144,79 144,87 133,76 144,65 144,73 157,73\" fill=\"#1f2937\" stroke=\"none\"/>\n<text class=\"movelabel\" data-i=\"0\" x=\"145\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">W</text>\n<polygon class=\"move\" data-i=\"1\" data-move=\"S\" points=\"186,64 186,77 194,77 183,88 172,77 180,77 180,64\" fill=\"#1f2937\" stroke=\"none\"/>\n<text class=\"movelabel\" data-i=\"1\" x=\"183\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Swapped the front and back faces, so roll S seemed to bring B to the top. The face behind the die is K, and roll S brings the back face K to the top.",
        "misconceptionId": "G8-WORKBACK:r11-A"
      },
      {
        "text": "K",
        "correct": true,
        "feedback": "Correct. Roll W brings the right face J to the top and leaves the back face K in place, and roll S then brings the back face K to the top."
      },
      {
        "text": "J",
        "correct": false,
        "feedback": "Chose J. Did the two rolls in the wrong order, S first and then W, which ends with J on top. The rolls go W first and then S, and the top ends as K.",
        "misconceptionId": "G8-DIGITORDER:r11-C"
      },
      {
        "text": "H",
        "correct": false,
        "feedback": "Chose H. Named the face that was on top at the start, before any roll. Two rolls change the top face, and the top ends as K.",
        "misconceptionId": "G8-WORKBACK:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the face on top after two rolls.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r11-A",
        "description": "Chose B",
        "rootCause": "Inverse Operation Not Used When Working Back — Swapped the front and back faces, so roll S seemed to bring B to the top.",
        "remediation": "The face behind the die is K, and roll S brings the back face K to the top."
      },
      {
        "misconceptionId": "G8-DIGITORDER:r11-C",
        "description": "Chose J",
        "rootCause": "Digits Arranged in the Wrong Order — Did the two rolls in the wrong order, S first and then W, which ends with J on top.",
        "remediation": "The rolls go W first and then S, and the top ends as K."
      },
      {
        "misconceptionId": "G8-WORKBACK:r11-D",
        "description": "Chose H",
        "rootCause": "Inverse Operation Not Used When Working Back — Named the face that was on top at the start, before any roll.",
        "remediation": "Two rolls change the top face, and the top ends as K."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The faces of the die in the figure carry letters, coded as in the Code line. What is the code of the letter on the face opposite the face marked H? Code: each letter moves \\(3\\) places on<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows H on the top, K on the front and D on the right; view 2 shows Q on the top, K on the front and S on the right; view 3 shows H on the top, M on the front and S on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows H on the top, K on the front and D on the right; view 2 shows Q on the top, K on the front and S on the right; view 3 shows H on the top, M on the front and S on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"H\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">H</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"K\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">K</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"D\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"Q\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"K\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">K</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"S\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">S</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"H\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">H</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"M\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">M</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"S\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "T",
        "correct": true,
        "feedback": "Correct. H shares a view with K, D, M and S, so the only letter it never meets is Q, which is opposite. Moving Q \\(3\\) places on gives R, S, T."
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Found the opposite face, Q, but gave its label without coding it. The question asks for the code, and Q moved \\(3\\) places on is T.",
        "misconceptionId": "G8-INCOMPLETE:r12-B"
      },
      {
        "text": "N",
        "correct": false,
        "feedback": "Chose N. Moved Q \\(3\\) places back instead of on, which gives N. The code moves each letter on, so Q goes to R, S, T.",
        "misconceptionId": "G8-WORKBACK:r12-C"
      },
      {
        "text": "K",
        "correct": false,
        "feedback": "Chose K. Coded the marked face itself, H moves \\(3\\) places on to K. The opposite face carries Q, and Q moved \\(3\\) places on is T.",
        "misconceptionId": "G8-WRONGOP:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a die face found by elimination and then coded.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r12-B",
        "description": "Chose Q",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the opposite face, Q, but gave its label without coding it.",
        "remediation": "The question asks for the code, and Q moved \\(3\\) places on is T."
      },
      {
        "misconceptionId": "G8-WORKBACK:r12-C",
        "description": "Chose N",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved Q \\(3\\) places back instead of on, which gives N.",
        "remediation": "The code moves each letter on, so Q goes to R, S, T."
      },
      {
        "misconceptionId": "G8-WRONGOP:r12-D",
        "description": "Chose K",
        "rootCause": "Wrong Operation Substituted — Coded the marked face itself, H moves \\(3\\) places on to K.",
        "remediation": "The opposite face carries Q, and Q moved \\(3\\) places on is T."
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
  title: "Logical Reasoning — Advanced Core",
  subtitle: "Grade 8 · Level 2 · Advanced Core",
  description: "Series and operations, coding, decoding and classification, relations, direction and rank, figure series and odd figure out, and mirror and water images, dice and cubes — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. A shift of 1 turns A into B, B into C and so on, and Z into A. Alphabet positions are A = 1 to Z = 26. North is up the page; turning right means turning 90 degrees clockwise from the way you face, and turning left means 90 degrees anticlockwise. In a row, places are counted from the left or from the right, and \"between\" does not count the two people named. Relations use only the usual words, such as father, uncle, cousin and niece. A mirror image is the left-right flip of a picture and a water image is its top-bottom flip. On a die, the six faces carry different labels, two opposite faces never show together, and pictures of a die are always of the same die. In a row of figures, every step changes in the same way. A pattern rule is named in the question or fixed by at least five terms. When a code gives the symbols new meanings, replace each symbol by what it now means and then work out the sum in the usual order: multiplication before addition and subtraction, otherwise from left to right. You do not need a calculator, and you may not use one. Some questions show a picture: read it carefully. A picture is drawn exactly as described, and each step in a row of figures changes in the same way.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
