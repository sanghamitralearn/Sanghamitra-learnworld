// Logical Reasoning — Grade 8, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch23-logical-reasoning-level-4.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch23LogicalReasoningL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-23-logical-reasoning";
const CHAPTER_NAME = "Logical Reasoning";
const LEVEL = 4;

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
    "tier": "C",
    "question": "A series of letters that rises by equal steps was written on a card in a code. What is the next letter of the plain series? Code: each letter moves \\(2\\) places back Given: A, E, I, M",
    "options": [
      {
        "text": "S",
        "correct": true,
        "feedback": "Correct. Moving each coded letter on \\(2\\) places gives C, G, K, O. The positions \\(3\\), \\(7\\), \\(11\\), \\(15\\) rise by \\(4\\), so the next position is \\(19\\), which is S."
      },
      {
        "text": "O",
        "correct": false,
        "feedback": "Chose O. Decoded the wrong way, moving each coded letter back \\(2\\) more places, which gave a series ending at K, and went on to O. The decoding moves each coded letter on \\(2\\) places to C, G, K, O, and the next plain letter is S.",
        "misconceptionId": "G8-WORKBACK:w1-B"
      },
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Named the letter one place before the answer. The plain letters are C, G, K, O with positions \\(3\\), \\(7\\), \\(11\\), \\(15\\), so the next position is \\(19\\), which is S.",
        "misconceptionId": "G8-OTHER:w1-C"
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Continued the coded letters, A, E, I, M, by the same step and named Q. That letter is still in code; moving it on \\(2\\) places gives S.",
        "misconceptionId": "G8-STEPCOUNT:w1-D"
      }
    ],
    "retryHint": "Undo the code on each given letter first, then look at the step between the plain letters.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a letter series written in a shift code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w1-B",
        "description": "Chose O",
        "rootCause": "Inverse Operation Not Used When Working Back — Decoded the wrong way, moving each coded letter back \\(2\\) more places, which gave a series ending at K, and went on to O.",
        "remediation": "The decoding moves each coded letter on \\(2\\) places to C, G, K, O, and the next plain letter is S."
      },
      {
        "misconceptionId": "G8-OTHER:w1-C",
        "description": "Chose R",
        "rootCause": "Not Yet Grouped (Grade 8) — Named the letter one place before the answer.",
        "remediation": "The plain letters are C, G, K, O with positions \\(3\\), \\(7\\), \\(11\\), \\(15\\), so the next position is \\(19\\), which is S."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:w1-D",
        "description": "Chose Q",
        "rootCause": "Counting Pattern Step Misapplied — Continued the coded letters, A, E, I, M, by the same step and named Q.",
        "remediation": "That letter is still in code; moving it on \\(2\\) places gives S."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "tier": "H",
    "question": "Five pupils stand in a row, each holding a card with a letter written as its place in the alphabet, with A as \\(1\\). Which letter does the pupil 2nd from the right hold? Given: The card numbers go down by the same amount from left to right. Given: The 1st pupil from the left holds \\(26\\). Given: The 3rd pupil from the left holds \\(20\\).",
    "options": [
      {
        "text": "W",
        "correct": false,
        "feedback": "Chose W. Counted the pupil 2nd from the left, who holds \\(23\\), instead of 2nd from the right; in a row of \\(5\\) the 2nd from the right is the 4th from the left, who holds \\(17\\).",
        "misconceptionId": "G8-COUNT:w2-A"
      },
      {
        "text": "Q",
        "correct": true,
        "feedback": "Correct. From the 1st card to the 3rd card there are \\(2\\) steps and the number falls by \\(6\\), so each step is \\(3\\) and the cards are \\(26\\), \\(23\\), \\(20\\), \\(17\\), \\(14\\). In a row of \\(5\\), the 2nd from the right is the 4th from the left, who holds \\(17\\), the letter Q."
      },
      {
        "text": "T",
        "correct": false,
        "feedback": "Chose T. Shared the fall of \\(6\\) over \\(3\\) cards instead of the \\(2\\) steps between the 1st card and the 3rd, so each step came out as \\(2\\) and the 4th card as \\(20\\); there are \\(2\\) steps, so each is \\(3\\) and the 4th card is \\(17\\).",
        "misconceptionId": "G8-WRONGOP:w2-C"
      },
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Found the right card, \\(17\\), and then started the count at A as \\(0\\), so \\(17\\) named the letter after the right one; A is the 1st letter, so the 17th letter is Q.",
        "misconceptionId": "G8-OTHER:w2-D"
      }
    ],
    "retryHint": "Find the step between neighbouring cards from the two known cards, write out all the cards, then pick the pupil by counting from the stated end and count along the alphabet from A as \\(1\\).",
    "backward": "Chapter E2, number patterns; extended here beyond Stage 9 to a number series that codes letters held in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w2-A",
        "description": "Chose W",
        "rootCause": "Counting Off-By-One — Counted the pupil 2nd from the left, who holds \\(23\\), instead of 2nd from the right; in a row of \\(5\\) the 2nd from the right is the 4th from the left, who holds \\(17\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-WRONGOP:w2-C",
        "description": "Chose T",
        "rootCause": "Wrong Operation Substituted — Shared the fall of \\(6\\) over \\(3\\) cards instead of the \\(2\\) steps between the 1st card and the 3rd, so each step came out as \\(2\\) and the 4th card as \\(20\\); there are \\(2\\) steps, so each is \\(3\\) and the 4th card is \\(17\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-OTHER:w2-D",
        "description": "Chose R",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the right card, \\(17\\), and then started the count at A as \\(0\\), so \\(17\\) named the letter after the right one; A is the 1st letter, so the 17th letter is Q.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "tier": "C",
    "question": "Names are coded by moving each letter \\(1\\) place on. Pointing to a photograph of BWB, KPO (a boy) says: \"She is my mother's mother.\" What is the plain name of the speaker?",
    "options": [
      {
        "text": "LQP",
        "correct": false,
        "feedback": "Chose LQP. Moved each letter of KPO one place on instead of one place back. The code moved the plain letters on, so decoding moves them back.",
        "misconceptionId": "G8-WORKBACK:w3-A"
      },
      {
        "text": "AVA",
        "correct": false,
        "feedback": "Chose AVA. Decoded the name of the woman in the photograph, BWB, instead of the speaker's name. The speaker is the person who says the words, KPO.",
        "misconceptionId": "G8-WRONGOP:w3-B"
      },
      {
        "text": "JON",
        "correct": true,
        "feedback": "Correct. KPO is the speaker, and moving each letter \\(1\\) place back gives K to J, P to O and O to N, so the speaker is JON."
      },
      {
        "text": "INM",
        "correct": false,
        "feedback": "Chose INM. Moved each letter of KPO two places back. The code moves letters \\(1\\) place, so decoding moves each letter back \\(1\\) place only.",
        "misconceptionId": "G8-WORKBACK:w3-D"
      }
    ],
    "retryHint": "Find which coded name belongs to the speaker, then move each of its letters back by the shift, one letter at a time.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w3-A",
        "description": "Chose LQP",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved each letter of KPO one place on instead of one place back.",
        "remediation": "The code moved the plain letters on, so decoding moves them back."
      },
      {
        "misconceptionId": "G8-WRONGOP:w3-B",
        "description": "Chose AVA",
        "rootCause": "Wrong Operation Substituted — Decoded the name of the woman in the photograph, BWB, instead of the speaker's name.",
        "remediation": "The speaker is the person who says the words, KPO."
      },
      {
        "misconceptionId": "G8-WORKBACK:w3-D",
        "description": "Chose INM",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved each letter of KPO two places back.",
        "remediation": "The code moves letters \\(1\\) place, so decoding moves each letter back \\(1\\) place only."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "tier": "H",
    "question": "A shop window shows triangles that keep turning in the same way, and the pattern carries on along the whole window. Which triangle is in place \\(23\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is a triangle pointing up, unshaded, no dots; figure 2 is a triangle pointing right, unshaded, no dots; figure 3 is a triangle pointing down, unshaded, no dots; figure 4 is a triangle pointing left, unshaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is a triangle pointing up, unshaded, no dots; figure 2 is a triangle pointing right, unshaded, no dots; figure 3 is a triangle pointing down, unshaded, no dots; figure 4 is a triangle pointing left, unshaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"triangle\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"50,28 72,67.6 28,67.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"triangle\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"166,50 126.4,72 126.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"triangle\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"238,72 216,32.4 260,32.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"triangle\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"310,50 349.6,28 349.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded triangle pointing up",
        "correct": false,
        "feedback": "Chose an unshaded triangle pointing up. Used the quotient \\(5\\) as the place in the block and took the 5th place, which is the 1st of its block. The remainder \\(3\\) gives the place, so place \\(23\\) is the 3rd of a block, pointing down.",
        "misconceptionId": "G8-REMAINDER:w4-A"
      },
      {
        "text": "an unshaded triangle pointing right",
        "correct": false,
        "feedback": "Chose an unshaded triangle pointing right. Turned the first triangle three quarter turns anticlockwise, which gives right. The turns go clockwise, so three places on from the first triangle is the 3rd of the block, pointing down.",
        "misconceptionId": "G8-ROTATE:w4-B"
      },
      {
        "text": "an unshaded triangle pointing left",
        "correct": false,
        "feedback": "Chose an unshaded triangle pointing left. Took the remainder \\(3\\) to mean the 4th place, as if counting from \\(0\\). A remainder of \\(3\\) means the 3rd place of the block, which points down.",
        "misconceptionId": "G8-COUNT:w4-C"
      },
      {
        "text": "an unshaded triangle pointing down",
        "correct": true,
        "feedback": "Correct. The triangle turns a quarter turn each step, so the pattern repeats every \\(4\\) places, and \\(23 ÷ 4\\) gives \\(5\\) with \\(3\\) left over, so place \\(23\\) is the 3rd of a block, pointing down."
      }
    ],
    "retryHint": "Find how many places make one block, divide the place number by that number and use the remainder to find the place in the block.",
    "backward": "Grade \\(8\\) Chapter N1 covered remainders on division, used here to place a figure in a repeating row; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REMAINDER:w4-A",
        "description": "Chose an unshaded triangle pointing up",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Used the quotient \\(5\\) as the place in the block and took the 5th place, which is the 1st of its block.",
        "remediation": "The remainder \\(3\\) gives the place, so place \\(23\\) is the 3rd of a block, pointing down."
      },
      {
        "misconceptionId": "G8-ROTATE:w4-B",
        "description": "Chose an unshaded triangle pointing right",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the first triangle three quarter turns anticlockwise, which gives right.",
        "remediation": "The turns go clockwise, so three places on from the first triangle is the 3rd of the block, pointing down."
      },
      {
        "misconceptionId": "G8-COUNT:w4-C",
        "description": "Chose an unshaded triangle pointing left",
        "rootCause": "Counting Off-By-One — Took the remainder \\(3\\) to mean the 4th place, as if counting from \\(0\\).",
        "remediation": "A remainder of \\(3\\) means the 3rd place of the block, which points down."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "tier": "C",
    "question": "The word in the figure is written in code: each real letter was moved \\(1\\) place back in the alphabet. What is the first letter of the real word?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 184 70\" width=\"184\" height=\"70\" role=\"img\" aria-label=\"The letters ZWKD in dot-matrix capitals, with a vertical mirror line standing to its right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"vertical\" data-show=\"object\">\n<title>The letters ZWKD in dot-matrix capitals, with a vertical mirror line standing to its right.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"cell\" x=\"14.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"vertical\" x1=\"170\" y1=\"6\" x2=\"170\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "Z",
        "correct": false,
        "feedback": "Chose Z. Read the first letter of the coded word without decoding it. The code moved each letter back, so the real letter is one place on, which is A.",
        "misconceptionId": "G8-INCOMPLETE:w5-A"
      },
      {
        "text": "Y",
        "correct": false,
        "feedback": "Chose Y. Moved the coded letter one more place back instead of one place on. The code moved letters back, so decoding moves Z on, past the end of the alphabet, to A.",
        "misconceptionId": "G8-WORKBACK:w5-B"
      },
      {
        "text": "E",
        "correct": false,
        "feedback": "Chose E. Took the last letter of the real word instead of the first. Decoding the coded letter at the left end gives A.",
        "misconceptionId": "G8-WRONGOP:w5-C"
      },
      {
        "text": "A",
        "correct": true,
        "feedback": "Correct. The first coded letter is moved one place on to undo the code, and it wraps from Z round to A."
      }
    ],
    "retryHint": "Move the first coded letter one place the opposite way to the code, going round the alphabet if you pass the end.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers codes and mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w5-A",
        "description": "Chose Z",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the first letter of the coded word without decoding it.",
        "remediation": "The code moved each letter back, so the real letter is one place on, which is A."
      },
      {
        "misconceptionId": "G8-WORKBACK:w5-B",
        "description": "Chose Y",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved the coded letter one more place back instead of one place on.",
        "remediation": "The code moved letters back, so decoding moves Z on, past the end of the alphabet, to A."
      },
      {
        "misconceptionId": "G8-WRONGOP:w5-C",
        "description": "Chose E",
        "rootCause": "Wrong Operation Substituted — Took the last letter of the real word instead of the first.",
        "remediation": "Decoding the coded letter at the left end gives A."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "tier": "H",
    "question": "The names in the Given lines are coded as in the Code line. What is DEV to KIM? Code: DEV = BCT Given: BCT is the father of PGY. Given: PGY is the mother of IGK.",
    "options": [
      {
        "text": "grandson",
        "correct": false,
        "feedback": "Chose grandson. Swapped the two people and gave what KIM is to DEV. KIM is DEV’s grandson, but the question asks what DEV is to KIM.",
        "misconceptionId": "G8-SWAP:w6-A"
      },
      {
        "text": "grandfather",
        "correct": true,
        "feedback": "Correct. DEV became BCT, so each letter moved \\(2\\) places back, and moving on gives BCT = DEV, PGY = RIA and IGK = KIM. DEV is the father of RIA, who is KIM’s mother, so DEV is KIM’s grandfather."
      },
      {
        "text": "uncle",
        "correct": false,
        "feedback": "Chose uncle. Read the two links as a parent’s brother. DEV is the father of KIM’s mother, not her brother, so DEV is KIM’s grandfather.",
        "misconceptionId": "G8-PATHS:w6-C"
      },
      {
        "text": "father",
        "correct": false,
        "feedback": "Chose father. Stopped after one link: DEV is the father of RIA. RIA is KIM’s mother, so DEV is one generation further up, KIM’s grandfather.",
        "misconceptionId": "G8-PATHS:w6-D"
      }
    ],
    "retryHint": "Work out how far each letter moves from the Code line, move the coded letters the other way, then follow the relations one link at a time.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers letter-shift codes and blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:w6-A",
        "description": "Chose grandson",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two people and gave what KIM is to DEV.",
        "remediation": "KIM is DEV’s grandson, but the question asks what DEV is to KIM."
      },
      {
        "misconceptionId": "G8-PATHS:w6-C",
        "description": "Chose uncle",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Read the two links as a parent’s brother.",
        "remediation": "DEV is the father of KIM’s mother, not her brother, so DEV is KIM’s grandfather."
      },
      {
        "misconceptionId": "G8-PATHS:w6-D",
        "description": "Chose father",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Stopped after one link: DEV is the father of RIA.",
        "remediation": "RIA is KIM’s mother, so DEV is one generation further up, KIM’s grandfather."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "tier": "H",
    "question": "A bead slides along a straight wire, right, left, right, then left, in units. Each slide differs from the one before by two alternating amounts, and the first three slides are shown. How far is the bead from its start at the end? Terms: \\(21\\), \\(15\\), \\(17\\)",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. The 4th slide is \\(17 − 6 = 11\\). With right as plus and left as minus, \\(21 − 15 + 17 − 11 = 12\\), so the bead ends \\(12\\) units to the right of its start."
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Stopped after the 3rd slide, \\(21 − 15 + 17 = 23\\), and forgot the 4th slide. The 4th slide is \\(11\\) and the bead ends \\(12\\) units from its start.",
        "misconceptionId": "G8-REPEAT:w7-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Used the step \\(2\\) again for the 4th slide, which made it \\(19\\), and got \\(21 − 15 + 17 − 19 = 4\\). The steps alternate, so after +\\(2\\) comes \\(−6\\), the 4th slide is \\(11\\), and the bead ends \\(12\\) units away.",
        "misconceptionId": "G8-WORKBACK:w7-C"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Added all four slides, \\(21 + 15 + 17 + 11 = 64\\), as if every slide went the same way. The slides alternate right and left, so the net distance is \\(21 − 15 + 17 − 11 = 12\\).",
        "misconceptionId": "G8-GRIDDIST:w7-D"
      }
    ],
    "retryHint": "Find the missing slide from the alternating steps, then count slides to the right as plus and slides to the left as minus.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a series of slides and the net distance from the start.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEAT:w7-B",
        "description": "Chose \\(23\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Stopped after the 3rd slide, \\(21 − 15 + 17 = 23\\), and forgot the 4th slide.",
        "remediation": "The 4th slide is \\(11\\) and the bead ends \\(12\\) units from its start."
      },
      {
        "misconceptionId": "G8-WORKBACK:w7-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Used the step \\(2\\) again for the 4th slide, which made it \\(19\\), and got \\(21 − 15 + 17 − 19 = 4\\).",
        "remediation": "The steps alternate, so after +\\(2\\) comes \\(−6\\), the 4th slide is \\(11\\), and the bead ends \\(12\\) units away."
      },
      {
        "misconceptionId": "G8-GRIDDIST:w7-D",
        "description": "Chose \\(64\\)",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Added all four slides, \\(21 + 15 + 17 + 11 = 64\\), as if every slide went the same way.",
        "remediation": "The slides alternate right and left, so the net distance is \\(21 − 15 + 17 − 11 = 12\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "tier": "H",
    "question": "A number card shows \\(1\\,523\\). Reading each flipped digit as the digit it came from, the card and its mirror image are the 1st and 2nd terms of an arithmetic series. What is the 3rd term?",
    "options": [
      {
        "text": "\\(3\\,251\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,251\\). Gave the mirror image, \\(3\\,251\\), which is the 2nd term. The 3rd term adds one more step of \\(1\\,728\\): \\(3\\,251 + 1\\,728 = 4\\,979\\).",
        "misconceptionId": "G8-REFLECT:w8-A"
      },
      {
        "text": "\\(6\\,707\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,707\\). Added \\(3\\) steps from the 1st term, \\(1\\,523 + 3 × 1\\,728 = 6\\,707\\), which is the 4th term. The 3rd term takes \\(2\\) steps: \\(1\\,523 + 3\\,456 = 4\\,979\\).",
        "misconceptionId": "G8-STEPCOUNT:w8-B"
      },
      {
        "text": "\\(4\\,979\\)",
        "correct": true,
        "feedback": "Correct. A mirror image reverses the digits, so \\(1\\,523\\) shows as \\(3\\,251\\). The common difference is \\(3\\,251 − 1\\,523 = 1\\,728\\), so the 3rd term is \\(3\\,251 + 1\\,728 = 4\\,979\\)."
      },
      {
        "text": "\\(1\\,523\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,523\\). Kept the digits in the same order, so the mirror image equals the card, the difference is \\(0\\) and every term is \\(1\\,523\\). A mirror image reverses the order and shows \\(3\\,251\\), so the 3rd term is \\(4\\,979\\).",
        "misconceptionId": "G8-PARTIAL:w8-D"
      }
    ],
    "retryHint": "Reverse the order of the digits of the card, subtract to find the step, then add the step to the 2nd term.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REFLECT:w8-A",
        "description": "Chose \\(3\\,251\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Gave the mirror image, \\(3\\,251\\), which is the 2nd term.",
        "remediation": "The 3rd term adds one more step of \\(1\\,728\\): \\(3\\,251 + 1\\,728 = 4\\,979\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:w8-B",
        "description": "Chose \\(6\\,707\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(3\\) steps from the 1st term, \\(1\\,523 + 3 × 1\\,728 = 6\\,707\\), which is the 4th term.",
        "remediation": "The 3rd term takes \\(2\\) steps: \\(1\\,523 + 3\\,456 = 4\\,979\\)."
      },
      {
        "misconceptionId": "G8-PARTIAL:w8-D",
        "description": "Chose \\(1\\,523\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Kept the digits in the same order, so the mirror image equals the card, the difference is \\(0\\) and every term is \\(1\\,523\\).",
        "remediation": "A mirror image reverses the order and shows \\(3\\,251\\), so the 3rd term is \\(4\\,979\\)."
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
    "tier": "T",
    "question": "A puzzle card gives a code for the four operation signs and asks for the value of \\(11 + 6 ÷ 2 + 3\\) under the code. Every sign changes its meaning, and the usual order of operations applies to the meanings. What is the value? Code: + means ×; × means −; − means ÷; ÷ means +",
    "options": [
      {
        "text": "\\(264\\)",
        "correct": false,
        "feedback": "Chose \\(264\\). Swapped the signs but kept the order of work set by the signs as written, doing \\(6 ÷ 2\\) first. That first step is \\(6 + 2 = 8\\) under the code, and \\(11 × 8 × 3 = 264\\). The order is decided by the meanings: the products come first, \\(11 × 6 = 66\\) and \\(2 × 3 = 6\\), giving \\(72\\).",
        "misconceptionId": "G8-SIGN:d1-A"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Ignored the code and worked out \\(11 + 6 ÷ 2 + 3 = 11 + 3 + 3 = 17\\) with the signs as written. Under the code the expression means \\(11 × 6 + 2 × 3 = 72\\).",
        "misconceptionId": "G8-CONDITION:d1-B"
      },
      {
        "text": "\\(204\\)",
        "correct": false,
        "feedback": "Chose \\(204\\). Swapped the signs but worked from left to right, \\(11 × 6 = 66\\), \\(66 + 2 = 68\\) and \\(68 × 3 = 204\\). The products come first, \\(11 × 6 = 66\\) and \\(2 × 3 = 6\\), so the value is \\(66 + 6 = 72\\).",
        "misconceptionId": "G8-SIGN:d1-C"
      },
      {
        "text": "\\(72\\)",
        "correct": true,
        "feedback": "Correct. Under the code, \\(11 + 6 ÷ 2 + 3\\) means \\(11 × 6 + 2 × 3\\). The products come first, \\(66\\) and \\(6\\), so the value is \\(66 + 6 = 72\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers operation symbols with swapped meanings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d1-A",
        "description": "Chose \\(264\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the signs but kept the order of work set by the signs as written, doing \\(6 ÷ 2\\) first.",
        "remediation": "That first step is \\(6 + 2 = 8\\) under the code, and \\(11 × 8 × 3 = 264\\). The order is decided by the meanings: the products come first, \\(11 × 6 = 66\\) and \\(2 × 3 = 6\\), giving \\(72\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d1-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the code and worked out \\(11 + 6 ÷ 2 + 3 = 11 + 3 + 3 = 17\\) with the signs as written.",
        "remediation": "Under the code the expression means \\(11 × 6 + 2 × 3 = 72\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d1-C",
        "description": "Chose \\(204\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the signs but worked from left to right, \\(11 × 6 = 66\\), \\(66 + 2 = 68\\) and \\(68 × 3 = 204\\).",
        "remediation": "The products come first, \\(11 × 6 = 66\\) and \\(2 × 3 = 6\\), so the value is \\(66 + 6 = 72\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "tier": "C",
    "question": "In a word-for-word code, each word becomes one code word, and the code words need not keep the order of the words. What is the code word for TALL? Code: TALL OLD OAK = KI PO RE Code: OLD OAK TREE = RE ZU KI Code: OAK TREE GREEN = GA RE ZU",
    "options": [
      {
        "text": "PO",
        "correct": true,
        "feedback": "Correct. OAK is in all three examples, so its code word is RE, the one in all three. OLD is in the first two, so its code word is KI. TALL is left with PO."
      },
      {
        "text": "RE",
        "correct": false,
        "feedback": "Chose RE. Named RE because it appears in every example; a code word in every example belongs to the word in every example, OAK, and TALL is in the first example only.",
        "misconceptionId": "G8-INCOMPLETE:d2-B"
      },
      {
        "text": "ZU",
        "correct": false,
        "feedback": "Chose ZU. Took the code word ZU, which is in the second and third examples, for TALL; TALL is in the first example only, so its code word must be in the first example, and ZU is not.",
        "misconceptionId": "G8-INCOMPLETE:d2-C"
      },
      {
        "text": "KI",
        "correct": false,
        "feedback": "Chose KI. Matched the words with the code words in the order printed, so TALL, the first word, took KI, the first code word; the order is not kept, and KI is the code word of OLD, which is in the first two examples.",
        "misconceptionId": "G8-ORDERMATTERS:d2-D"
      }
    ],
    "backward": "Chapter E2, deduction by elimination; extended here beyond Stage 9 to a word-for-word code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d2-B",
        "description": "Chose RE",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named RE because it appears in every example; a code word in every example belongs to the word in every example, OAK, and TALL is in the first example only.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d2-C",
        "description": "Chose ZU",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the code word ZU, which is in the second and third examples, for TALL; TALL is in the first example only, so its code word must be in the first example, and ZU is not.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:d2-D",
        "description": "Chose KI",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Matched the words with the code words in the order printed, so TALL, the first word, took KI, the first code word; the order is not kept, and KI is the code word of OLD, which is in the first two examples.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "tier": "C",
    "question": "Read the four statements. How is A related to E? Given: A is the father of B. Given: B is the sister of C. Given: C is the mother of D. Given: D is the brother of E.",
    "options": [
      {
        "text": "father",
        "correct": false,
        "feedback": "Chose father. Used only the first two statements, which make A the father of C, and stopped. C is the mother of D and of E, so A is one generation further up.",
        "misconceptionId": "G8-INCOMPLETE:d3-A"
      },
      {
        "text": "grandfather",
        "correct": true,
        "feedback": "Correct. B is the sister of C, so A, the father of B, is also the father of C. C is the mother of D, and D is the brother of E, so C is the mother of E too. A is the father of E's mother, so A is the grandfather of E."
      },
      {
        "text": "grandmother",
        "correct": false,
        "feedback": "Chose grandmother. Counted the generations correctly but took the sex from C, the mother, instead of from A. A is described as a father, so the word is grandfather.",
        "misconceptionId": "G8-COUNT:d3-C"
      },
      {
        "text": "husband",
        "correct": false,
        "feedback": "Chose husband. Merged the statements about A and C and read A as the husband of C. A is the father of C's sibling B, so A is C's father and not C's partner.",
        "misconceptionId": "G8-COUNTEREX:d3-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d3-A",
        "description": "Chose father",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the first two statements, which make A the father of C, and stopped.",
        "remediation": "C is the mother of D and of E, so A is one generation further up."
      },
      {
        "misconceptionId": "G8-COUNT:d3-C",
        "description": "Chose grandmother",
        "rootCause": "Counting Off-By-One — Counted the generations correctly but took the sex from C, the mother, instead of from A.",
        "remediation": "A is described as a father, so the word is grandfather."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d3-D",
        "description": "Chose husband",
        "rootCause": "Claim Accepted Without Checking It — Merged the statements about A and C and read A as the husband of C.",
        "remediation": "A is the father of C's sibling B, so A is C's father and not C's partner."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "tier": "C",
    "question": "The row in the figure goes on without end, and the turn and the shading both change in the same way at every step. Which figure is the 12th in the row?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 476 100\" width=\"476\" height=\"100\" role=\"img\" aria-label=\"A row of 5 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing down, with its top half shaded, no dots; figure 3 is an arrow pointing left, fully shaded, no dots; figure 4 is an arrow pointing up, unshaded, no dots; figure 5 is an arrow pointing right, with its left half shaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 5 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing down, with its top half shaded, no dots; figure 3 is an arrow pointing left, fully shaded, no dots; figure 4 is an arrow pointing up, unshaded, no dots; figure 5 is an arrow pointing right, with its left half shaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,43.4 54.4,43.4 54.4,34.6 72,50 54.4,65.4 54.4,56.6 28,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"half\" points=\"150.6,28 150.6,50 137.4,50 137.4,28\" fill=\"#1f2937\" stroke=\"none\"/>\n<polygon class=\"body\" points=\"150.6,28 150.6,54.4 159.4,54.4 144,72 128.6,54.4 137.4,54.4 137.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"2\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"260,56.6 233.6,56.6 233.6,65.4 216,50 233.6,34.6 233.6,43.4 260,43.4\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"325.4,72 325.4,45.6 316.6,45.6 332,28 347.4,45.6 338.6,45.6 338.6,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"half\" points=\"404,43.4 426,43.4 426,56.6 404,56.6\" fill=\"#1f2937\" stroke=\"none\"/>\n<polygon class=\"body\" points=\"404,43.4 430.4,43.4 430.4,34.6 448,50 430.4,65.4 430.4,56.6 404,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded arrow pointing right",
        "correct": false,
        "feedback": "Chose an unshaded arrow pointing right. Took remainder \\(0\\) to mean the first figure for both features, giving the first figure of the row. Remainder \\(0\\) means the last figure of each block, so the 12th figure is pointing up and fully shaded.",
        "misconceptionId": "G8-OVERLAP:d4-A"
      },
      {
        "text": "a fully shaded arrow pointing right",
        "correct": false,
        "feedback": "Chose a fully shaded arrow pointing right. Took remainder \\(0\\) to mean the first turn, pointing right, but got the shading right. The turn also ends its block at \\(12\\), so the arrow points up.",
        "misconceptionId": "G8-REMAINDER:d4-B"
      },
      {
        "text": "a fully shaded arrow pointing up",
        "correct": true,
        "feedback": "Correct. The turn repeats every \\(4\\) figures and the shading every \\(3\\), and \\(12\\) is a multiple of both, so the 12th figure is the last of each block, pointing up and fully shaded."
      },
      {
        "text": "an unshaded arrow pointing up",
        "correct": false,
        "feedback": "Chose an unshaded arrow pointing up. Got the turn right, pointing up, but took remainder \\(0\\) to mean the first shading, none. The shading ends its block at \\(12\\), so the arrow is fully shaded.",
        "misconceptionId": "G8-COMPLEMENT:d4-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1 covered remainders on division, used here to place a figure in a repeating row; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d4-A",
        "description": "Chose an unshaded arrow pointing right",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took remainder \\(0\\) to mean the first figure for both features, giving the first figure of the row.",
        "remediation": "Remainder \\(0\\) means the last figure of each block, so the 12th figure is pointing up and fully shaded."
      },
      {
        "misconceptionId": "G8-REMAINDER:d4-B",
        "description": "Chose a fully shaded arrow pointing right",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Took remainder \\(0\\) to mean the first turn, pointing right, but got the shading right.",
        "remediation": "The turn also ends its block at \\(12\\), so the arrow points up."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d4-D",
        "description": "Chose an unshaded arrow pointing up",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Got the turn right, pointing up, but took remainder \\(0\\) to mean the first shading, none.",
        "remediation": "The shading ends its block at \\(12\\), so the arrow is fully shaded."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "tier": "S",
    "question": "The six faces of a die carry the letters B, D, K, P, T and Y. In the figure, which letters are on the faces next to the face marked Y?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 130\" width=\"336\" height=\"130\" role=\"img\" aria-label=\"3 views of the same die, each showing three faces that meet at one corner: view 1 shows T on the top, B on the front and P on the right; view 2 shows K on the top, D on the front and T on the right; view 3 shows P on the top, Y on the front and K on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>3 views of the same die, each showing three faces that meet at one corner: view 1 shows T on the top, B on the front and P on the right; view 2 shows K on the top, D on the front and T on the right; view 3 shows P on the top, Y on the front and K on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"T\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">T</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"B\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"P\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"K\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">K</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"D\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"T\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">T</text>\n<text class=\"viewtitle\" x=\"282\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 3</text>\n<polygon class=\"face\" data-view=\"2\" data-face=\"top\" points=\"240,62 296,62 324,34 268,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"right\" points=\"296,62 324,34 324,90 296,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"2\" data-face=\"front\" points=\"240,62 296,62 296,118 240,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"2\" data-face=\"top\" data-label=\"P\" data-rot=\"0\" x=\"282\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"label\" data-view=\"2\" data-face=\"front\" data-label=\"Y\" data-rot=\"0\" x=\"268\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">Y</text>\n<text class=\"label\" data-view=\"2\" data-face=\"right\" data-label=\"K\" data-rot=\"0\" x=\"310\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">K</text>\n</svg></div>",
    "options": [
      {
        "text": "K, P",
        "correct": false,
        "feedback": "Chose K, P. Listed only the two faces seen beside Y in the third view. Y has four neighbours, and the other two, B and D, can be found because T meets B, P, K and D, so Y is opposite T.",
        "misconceptionId": "G8-INCOMPLETE:d5-A"
      },
      {
        "text": "B, D, K, P",
        "correct": true,
        "feedback": "Correct. T shares views with B, P, K and D, so those four are next to T and the sixth face Y is opposite T. The faces next to Y are the same four, B, D, K and P."
      },
      {
        "text": "B, D, K, T",
        "correct": false,
        "feedback": "Chose B, D, K, T. Listed T, the face opposite Y, in place of P. T never shares a view with Y, so it is not a neighbour, while P sits beside Y in the third view.",
        "misconceptionId": "G8-WRONGOP:d5-C"
      },
      {
        "text": "B, D, K, Y",
        "correct": false,
        "feedback": "Chose B, D, K, Y. Listed Y itself, the marked face, as one of its own neighbours and left out P. A face is not next to itself, so the neighbours are B, D, K and P.",
        "misconceptionId": "G8-CASEWORK:d5-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter E1, listing a small case systematically; naming the faces next to a given face is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers dice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d5-A",
        "description": "Chose K, P",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Listed only the two faces seen beside Y in the third view.",
        "remediation": "Y has four neighbours, and the other two, B and D, can be found because T meets B, P, K and D, so Y is opposite T."
      },
      {
        "misconceptionId": "G8-WRONGOP:d5-C",
        "description": "Chose B, D, K, T",
        "rootCause": "Wrong Operation Substituted — Listed T, the face opposite Y, in place of P.",
        "remediation": "T never shares a view with Y, so it is not a neighbour, while P sits beside Y in the third view."
      },
      {
        "misconceptionId": "G8-CASEWORK:d5-D",
        "description": "Chose B, D, K, Y",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Listed Y itself, the marked face, as one of its own neighbours and left out P.",
        "remediation": "A face is not next to itself, so the neighbours are B, D, K and P."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "tier": "H",
    "question": "A walker faces South and makes one turn for each arrow in the figure, from left to right, and stops after the 5th arrow. The hidden arrow follows the row’s rule. Which way does the walker face when the walker stops? Given: right arrow, turn right. Given: down arrow, turn round. Given: left arrow, turn left. Given: up arrow, no turn.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 570 100\" width=\"570\" height=\"100\" role=\"img\" aria-label=\"A row of 6 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing left, unshaded, no dots; figure 3 is an arrow pointing right, unshaded, no dots; figure 4 is a dashed box with a question mark; figure 5 is an arrow pointing right, unshaded, no dots; figure 6 is an arrow pointing left, unshaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 6 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing left, unshaded, no dots; figure 3 is an arrow pointing right, unshaded, no dots; figure 4 is a dashed box with a question mark; figure 5 is an arrow pointing right, unshaded, no dots; figure 6 is an arrow pointing left, unshaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,43.4 54.4,43.4 54.4,34.6 72,50 54.4,65.4 54.4,56.6 28,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"166,56.6 139.6,56.6 139.6,65.4 122,50 139.6,34.6 139.6,43.4 166,43.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"216,43.4 242.4,43.4 242.4,34.6 260,50 242.4,65.4 242.4,56.6 216,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-mark=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"332.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"404,43.4 430.4,43.4 430.4,34.6 448,50 430.4,65.4 430.4,56.6 404,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"5\" data-shape=\"arrow\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"478\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"542,56.6 515.6,56.6 515.6,65.4 498,50 515.6,34.6 515.6,43.4 542,43.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "South",
        "correct": false,
        "feedback": "Chose South. Used all six arrows. The 6th arrow is a turn left, \\(3\\) more quarter turns, so the total is \\(12\\), which is full circles, and the walker faces South again. The walker stops after the 5th arrow, so only \\(9\\) quarter turns count.",
        "misconceptionId": "G8-OVERLAP:d6-A"
      },
      {
        "text": "North",
        "correct": false,
        "feedback": "Chose North. Left out the hidden arrow, so the turns total \\(1 + 3 + 1 + 1 = 6\\) quarter turns, a net of \\(2\\), and the walker faces North. The hidden left arrow is \\(3\\) more quarter turns after the \\(6\\), so the total is \\(9\\) and the walker faces West.",
        "misconceptionId": "G8-INCOMPLETE:d6-B"
      },
      {
        "text": "East",
        "correct": false,
        "feedback": "Chose East. Counted the hidden left arrow as a single quarter turn instead of a turn left, so the total was \\(1 + 3 + 1 + 1 + 1 = 7\\) quarter turns, which ends at East. A left arrow is \\(3\\) quarter turns, the total is \\(9\\) and the walker faces West.",
        "misconceptionId": "G8-PROBTOTAL:d6-C"
      },
      {
        "text": "West",
        "correct": true,
        "feedback": "Correct. Each arrow is turned \\(2\\) quarters from the one before, so the arrows alternate right and left and the hidden arrow points left. The first five turns are right \\(1\\), left \\(3\\), right \\(1\\), left \\(3\\), right \\(1\\): \\(9\\) quarter turns, a net of \\(1\\) turn right. From South that is West."
      }
    ],
    "backward": "Earlier in this chapter a figure row that follows a rule and turns of a walker were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure rows or direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d6-A",
        "description": "Chose South",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Used all six arrows.",
        "remediation": "The 6th arrow is a turn left, \\(3\\) more quarter turns, so the total is \\(12\\), which is full circles, and the walker faces South again. The walker stops after the 5th arrow, so only \\(9\\) quarter turns count."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d6-B",
        "description": "Chose North",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the hidden arrow, so the turns total \\(1 + 3 + 1 + 1 = 6\\) quarter turns, a net of \\(2\\), and the walker faces North.",
        "remediation": "The hidden left arrow is \\(3\\) more quarter turns after the \\(6\\), so the total is \\(9\\) and the walker faces West."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d6-C",
        "description": "Chose East",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the hidden left arrow as a single quarter turn instead of a turn left, so the total was \\(1 + 3 + 1 + 1 + 1 = 7\\) quarter turns, which ends at East.",
        "remediation": "A left arrow is \\(3\\) quarter turns, the total is \\(9\\) and the walker faces West."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "tier": "H",
    "question": "One term of this series breaks the rule that the other terms follow. What value should replace it? Terms: \\(4\\), \\(12\\), \\(36\\), \\(110\\), \\(324\\), \\(972\\)",
    "options": [
      {
        "text": "\\(108\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(3\\) times the one before, \\(4 × 3 = 12\\) and \\(12 × 3 = 36\\), so the 4th term should be \\(36 × 3 = 108\\). It fits, since \\(108 × 3 = 324\\)."
      },
      {
        "text": "\\(330\\)",
        "correct": false,
        "feedback": "Chose \\(330\\). Took \\(324\\) as the wrong term and wrote \\(110 × 3 = 330\\) for it. But \\(324 = 108 × 3\\) fits the series, and the wrong term is \\(110\\), whose replacement is \\(36 × 3 = 108\\).",
        "misconceptionId": "G8-OTHER:d7-B"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Added the previous gap, \\(36 − 12 = 24\\), to \\(36\\) and wrote \\(60\\). The series multiplies by \\(3\\), so the replacement is \\(36 × 3 = 108\\).",
        "misconceptionId": "G8-RULE:d7-C"
      },
      {
        "text": "\\(324\\)",
        "correct": false,
        "feedback": "Chose \\(324\\). Applied the multiplier twice to \\(36\\), \\(36 × 3 × 3 = 324\\). The wrong term comes right after \\(36\\), so the multiplier is used once: \\(36 × 3 = 108\\).",
        "misconceptionId": "G8-DOUBLE:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding the wrong term in a series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d7-B",
        "description": "Chose \\(330\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took \\(324\\) as the wrong term and wrote \\(110 × 3 = 330\\) for it.",
        "remediation": "But \\(324 = 108 × 3\\) fits the series, and the wrong term is \\(110\\), whose replacement is \\(36 × 3 = 108\\)."
      },
      {
        "misconceptionId": "G8-RULE:d7-C",
        "description": "Chose \\(60\\)",
        "rootCause": "Sequence Rule Misread — Added the previous gap, \\(36 − 12 = 24\\), to \\(36\\) and wrote \\(60\\).",
        "remediation": "The series multiplies by \\(3\\), so the replacement is \\(36 × 3 = 108\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:d7-D",
        "description": "Chose \\(324\\)",
        "rootCause": "Number Counted Twice or Left Out — Applied the multiplier twice to \\(36\\), \\(36 × 3 × 3 = 324\\).",
        "remediation": "The wrong term comes right after \\(36\\), so the multiplier is used once: \\(36 × 3 = 108\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "tier": "T",
    "question": "A code moves each letter \\(5\\) places on in the alphabet. How is the word QUIZ written in this code?",
    "options": [
      {
        "text": "VZNZ",
        "correct": false,
        "feedback": "Chose VZNZ. Left the last letter as Z because there is no letter after it; the alphabet starts again at A after Z, so Z moves on \\(5\\) places through A, B, C, D to E.",
        "misconceptionId": "G8-WORKBACK:d8-A"
      },
      {
        "text": "LPDU",
        "correct": false,
        "feedback": "Chose LPDU. Moved each letter \\(5\\) places back instead of on, so Q went back to L; the code moves letters on, so Q becomes \\(V\\) and U becomes Z.",
        "misconceptionId": "G8-WORKBACK:d8-B"
      },
      {
        "text": "VZNE",
        "correct": true,
        "feedback": "Correct. Q moves on to \\(V\\), U moves on to Z and I moves on to N. Z is the last letter, so after Z the alphabet starts again at A, and Z moves on \\(5\\) places to E: VZNE."
      },
      {
        "text": "UYMD",
        "correct": false,
        "feedback": "Chose UYMD. Counted the starting letter as the first place, so each letter moved only \\(4\\) places on; Q moves \\(5\\) places on to \\(V\\), not to U, and Z moves on to E, not to D.",
        "misconceptionId": "G8-WORKBACK:d8-D"
      }
    ],
    "backward": "Chapter N1, remainders and multiples; extended here beyond Stage 9 to a shift that wraps past Z.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d8-A",
        "description": "Chose VZNZ",
        "rootCause": "Inverse Operation Not Used When Working Back — Left the last letter as Z because there is no letter after it; the alphabet starts again at A after Z, so Z moves on \\(5\\) places through A, B, C, D to E.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-WORKBACK:d8-B",
        "description": "Chose LPDU",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved each letter \\(5\\) places back instead of on, so Q went back to L; the code moves letters on, so Q becomes \\(V\\) and U becomes Z.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-WORKBACK:d8-D",
        "description": "Chose UYMD",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted the starting letter as the first place, so each letter moved only \\(4\\) places on; Q moves \\(5\\) places on to \\(V\\), not to U, and Z moves on to E, not to D.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "tier": "T",
    "question": "In the figure, what is the straight-line distance from the start A to the end of the walk?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 378 374\" width=\"378\" height=\"374\" role=\"img\" aria-label=\"A path on a square grid, starting at A, goes 32 km east, then 72 km north, then 16 km east, then 8 km south; its end is marked with a question mark; a compass rose beside the grid shows north at the top; each grid square is 8 km.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"path\" data-u=\"30\" data-per=\"8\" data-unit=\"km\">\n<title>A path on a square grid, starting at A, goes 32 km east, then 72 km north, then 16 km east, then 8 km south; its end is marked with a question mark; a compass rose beside the grid shows north at the top; each grid square is 8 km.</title>\n<line class=\"grid\" data-axis=\"v\" x1=\"12\" y1=\"12\" x2=\"12\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"42\" y1=\"12\" x2=\"42\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"72\" y1=\"12\" x2=\"72\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"102\" y1=\"12\" x2=\"102\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"132\" y1=\"12\" x2=\"132\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"162\" y1=\"12\" x2=\"162\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"192\" y1=\"12\" x2=\"192\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"222\" y1=\"12\" x2=\"222\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"252\" y1=\"12\" x2=\"252\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"12\" x2=\"252\" y2=\"12\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"42\" x2=\"252\" y2=\"42\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"72\" x2=\"252\" y2=\"72\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"102\" x2=\"252\" y2=\"102\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"132\" x2=\"252\" y2=\"132\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"162\" x2=\"252\" y2=\"162\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"192\" x2=\"252\" y2=\"192\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"222\" x2=\"252\" y2=\"222\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"252\" x2=\"252\" y2=\"252\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"282\" x2=\"252\" y2=\"282\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"312\" x2=\"252\" y2=\"312\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"342\" x2=\"252\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<text class=\"scale\" x=\"12\" y=\"357\" font-size=\"12\" fill=\"#1f2937\">1 square = 8 km</text>\n<polyline class=\"path\" points=\"42,312 162,312 162,42 222,42 222,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle class=\"joint\" cx=\"162\" cy=\"312\" r=\"3\" fill=\"#1f2937\"/>\n<circle class=\"joint\" cx=\"162\" cy=\"42\" r=\"3\" fill=\"#1f2937\"/>\n<circle class=\"joint\" cx=\"222\" cy=\"42\" r=\"3\" fill=\"#1f2937\"/>\n<text class=\"seglabel\" data-i=\"0\" x=\"102\" y=\"297\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">32 km</text>\n<text class=\"seglabel\" data-i=\"1\" x=\"189\" y=\"177\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">72 km</text>\n<text class=\"seglabel\" data-i=\"2\" x=\"192\" y=\"27\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">16 km</text>\n<text class=\"seglabel\" data-i=\"3\" x=\"250.3\" y=\"57\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">8 km</text>\n<circle class=\"start\" cx=\"42\" cy=\"312\" r=\"11.0\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"startletter\" x=\"42\" y=\"312\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<circle class=\"end\" cx=\"222\" cy=\"72\" r=\"11.0\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"endletter\" x=\"222\" y=\"72\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"#1f2937\">?</text>\n<g class=\"rose\" data-cx=\"318\" data-cy=\"68\">\n<line class=\"spoke\" data-dir=\"N\" x1=\"318\" y1=\"68\" x2=\"318\" y2=\"44\" stroke=\"#1f2937\" stroke-width=\"2.6\"/>\n<line class=\"spoke\" data-dir=\"E\" x1=\"318\" y1=\"68\" x2=\"342\" y2=\"68\" stroke=\"#1f2937\" stroke-width=\"1.4\"/>\n<line class=\"spoke\" data-dir=\"S\" x1=\"318\" y1=\"68\" x2=\"318\" y2=\"92\" stroke=\"#1f2937\" stroke-width=\"1.4\"/>\n<line class=\"spoke\" data-dir=\"W\" x1=\"318\" y1=\"68\" x2=\"294\" y2=\"68\" stroke=\"#1f2937\" stroke-width=\"1.4\"/>\n<polygon class=\"north\" points=\"318,37 312,49 324,49\" fill=\"#1f2937\"/>\n<text class=\"point\" data-dir=\"N\" x=\"318\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f2937\">N</text>\n<text class=\"point\" data-dir=\"E\" x=\"359\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#1f2937\">E</text>\n<text class=\"point\" data-dir=\"S\" x=\"318\" y=\"109\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#1f2937\">S</text>\n<text class=\"point\" data-dir=\"W\" x=\"277\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#1f2937\">W</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(128\\) km",
        "correct": false,
        "feedback": "Chose \\(128\\) km. Added all four legs, \\(32 + 72 + 16 + 8 = 128\\), which is the length of the route and not the straight-line distance.",
        "misconceptionId": "G8-PATHS:d9-A"
      },
      {
        "text": "\\(80\\) km",
        "correct": true,
        "feedback": "Correct. The two east legs give \\(32 + 16 = 48\\) km east. The south leg takes \\(8\\) km off the \\(72\\) km north, so the walker is \\(64\\) km north of A. \\(48 × 48 = 2\\,304\\), \\(64 × 64 = 4\\,096\\) and \\(2\\,304 + 4\\,096 = 6\\,400\\), so the distance is \\(80\\) km because \\(80 × 80 = 6\\,400\\)."
      },
      {
        "text": "\\(64\\) km",
        "correct": false,
        "feedback": "Chose \\(64\\) km. Found only the net distance north, \\(72 − 8 = 64\\), and left out the east side. The walker is also \\(48\\) km east of A, so the straight line is longer than \\(64\\) km.",
        "misconceptionId": "G8-INCOMPLETE:d9-C"
      },
      {
        "text": "\\(112\\) km",
        "correct": false,
        "feedback": "Chose \\(112\\) km. Found the two net distances correctly, \\(48\\) km east and \\(64\\) km north, but added them, \\(48 + 64 = 112\\), as if the walker went round the corner. The straight line across the corner is shorter.",
        "misconceptionId": "G8-ROUND:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PATHS:d9-A",
        "description": "Chose \\(128\\) km",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Added all four legs, \\(32 + 72 + 16 + 8 = 128\\), which is the length of the route and not the straight-line distance.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d9-C",
        "description": "Chose \\(64\\) km",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the net distance north, \\(72 − 8 = 64\\), and left out the east side.",
        "remediation": "The walker is also \\(48\\) km east of A, so the straight line is longer than \\(64\\) km."
      },
      {
        "misconceptionId": "G8-ROUND:d9-D",
        "description": "Chose \\(112\\) km",
        "rootCause": "Rounding or Significant Figures Error — Found the two net distances correctly, \\(48\\) km east and \\(64\\) km north, but added them, \\(48 + 64 = 112\\), as if the walker went round the corner.",
        "remediation": "The straight line across the corner is shorter."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "tier": "C",
    "question": "In the figure, turning a figure or adding dots to it does not make it a different figure, but shading does. Which of the four figures is the odd one out?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 120\" width=\"382\" height=\"120\" role=\"img\" aria-label=\"A panel of 4 figures labelled A to D: A is a triangle pointing up, unshaded, no dots; B is a triangle pointing down, fully shaded, 1 dot (top left); C is a triangle pointing right, unshaded, no dots; D is a triangle pointing up, unshaded, 2 dots (top left, top right).\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"panel\">\n<title>A panel of 4 figures labelled A to D: A is a triangle pointing up, unshaded, no dots; B is a triangle pointing down, fully shaded, 1 dot (top left); C is a triangle pointing right, unshaded, no dots; D is a triangle pointing up, unshaded, 2 dots (top left, top right).</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"triangle\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"50,28 72,67.6 28,67.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"50.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">A</text>\n<g class=\"cell\" data-i=\"1\" data-shape=\"triangle\" data-rot=\"2\" data-dots=\"1\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"144,72 122,32.4 166,32.4\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<text class=\"label\" x=\"144.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">B</text>\n<g class=\"cell\" data-i=\"2\" data-shape=\"triangle\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"260,50 220.4,72 220.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"238.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">C</text>\n<g class=\"cell\" data-i=\"3\" data-shape=\"triangle\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"332,28 354,67.6 310,67.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"302\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"362\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<text class=\"label\" x=\"332.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Figure B",
        "correct": true,
        "feedback": "Correct. Ignoring turns and dots, the figures differ only in shading, and B is the only fully shaded one, so B is the odd one out."
      },
      {
        "text": "Figure A",
        "correct": false,
        "feedback": "Chose Figure A. Picked the first figure without comparing it with the rest. Figure A is unshaded like C and D, so it is not the odd one.",
        "misconceptionId": "G8-PROBTOTAL:d10-B"
      },
      {
        "text": "Figure C",
        "correct": false,
        "feedback": "Chose Figure C. Picked the figure that is turned a quarter turn. A turn does not make a figure different, and C is unshaded like A and D.",
        "misconceptionId": "G8-ROTATE:d10-C"
      },
      {
        "text": "Figure D",
        "correct": false,
        "feedback": "Chose Figure D. Picked the figure with \\(2\\) dots. Dots do not make a figure different here, and D is unshaded like A and C.",
        "misconceptionId": "G8-OTHER:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:d10-B",
        "description": "Chose Figure A",
        "rootCause": "Probability Not Put Over All the Outcomes — Picked the first figure without comparing it with the rest.",
        "remediation": "Figure A is unshaded like C and D, so it is not the odd one."
      },
      {
        "misconceptionId": "G8-ROTATE:d10-C",
        "description": "Chose Figure C",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Picked the figure that is turned a quarter turn.",
        "remediation": "A turn does not make a figure different, and C is unshaded like A and D."
      },
      {
        "misconceptionId": "G8-OTHER:d10-D",
        "description": "Chose Figure D",
        "rootCause": "Not Yet Grouped (Grade 8) — Picked the figure with \\(2\\) dots.",
        "remediation": "Dots do not make a figure different here, and D is unshaded like A and C."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "tier": "C",
    "question": "The die in the figure is standard. What is the sum of the three faces that cannot be seen in the first view?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 130\" width=\"222\" height=\"130\" role=\"img\" aria-label=\"2 views of the same die, each showing three faces that meet at one corner: view 1 shows 6 on the top, 2 on the front and 3 on the right; view 2 shows 3 on the top, 2 on the front and 1 on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>2 views of the same die, each showing three faces that meet at one corner: view 1 shows 6 on the top, 2 on the front and 3 on the right; view 2 shows 3 on the top, 2 on the front and 1 on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"6\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">6</text>\n<line class=\"ul\" data-view=\"0\" data-face=\"top\" x1=\"49.5\" y1=\"57.3\" x2=\"58.5\" y2=\"57.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"2\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">2</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"3\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">3</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"3\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">3</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"2\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">2</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"1\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">1</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Added the three faces that can be seen, \\(6 + 2 + 3\\), which is \\(11\\), instead of the three hidden faces. The hidden faces are the opposites \\(1\\), \\(5\\) and \\(4\\), and \\(1 + 5 + 4\\) is \\(10\\).",
        "misconceptionId": "G8-WRONGOP:d11-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Took away only the top face from the total of \\(21\\), which is \\(21 − 6\\), and left the other two visible faces in. All three visible faces are taken away, and \\(21 − 11\\) is \\(10\\).",
        "misconceptionId": "G8-PROBTOTAL:d11-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Found each hidden face as \\(6\\) minus the visible number instead of \\(7\\) minus it, which gives \\(0\\), \\(4\\) and \\(3\\). Opposite faces sum to \\(7\\), so the hidden faces are \\(1\\), \\(5\\) and \\(4\\), and their sum is \\(10\\).",
        "misconceptionId": "G8-SIGN:d11-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. The hidden faces are opposite the visible ones, so they are \\(7 − 6\\), which is \\(1\\), \\(7 − 2\\), which is \\(5\\), and \\(7 − 3\\), which is \\(4\\), and \\(1 + 5 + 4\\) is \\(10\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers dice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d11-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Operation Substituted — Added the three faces that can be seen, \\(6 + 2 + 3\\), which is \\(11\\), instead of the three hidden faces.",
        "remediation": "The hidden faces are the opposites \\(1\\), \\(5\\) and \\(4\\), and \\(1 + 5 + 4\\) is \\(10\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d11-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took away only the top face from the total of \\(21\\), which is \\(21 − 6\\), and left the other two visible faces in.",
        "remediation": "All three visible faces are taken away, and \\(21 − 11\\) is \\(10\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d11-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Found each hidden face as \\(6\\) minus the visible number instead of \\(7\\) minus it, which gives \\(0\\), \\(4\\) and \\(3\\).",
        "remediation": "Opposite faces sum to \\(7\\), so the hidden faces are \\(1\\), \\(5\\) and \\(4\\), and their sum is \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "tier": "H",
    "question": "Which line contains the first mistake? A walker faces North. In stage \\(1\\) the walker turns right once, in stage \\(2\\) twice, and so on, one more turn in each stage. A learner works out the way the walker faces after stage \\(6\\). Line \\(1\\): The turns in the six stages are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), which go up by \\(1\\) each time. Line \\(2\\): The total number of right turns is \\(1 + 2 + 3 + 4 + 5 + 6 = 20\\). Line \\(3\\): Four right turns make a full circle, and \\(20 = 5 × 4\\), so no turns are left over. Line \\(4\\): So the walker faces North.",
    "options": [
      {
        "text": "Line \\(4\\) (So the walker faces North)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the walker faces North). Named the last line because the answer North looks doubtful. Line \\(4\\) follows from Line \\(3\\) and the total of \\(20\\); the first wrong step is the total in Line \\(2\\), since the true total is \\(21\\), which leaves one right turn and faces East.",
        "misconceptionId": "G8-BEARING:d12-A"
      },
      {
        "text": "Line \\(1\\) (The turns in the six stages are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), which go up by \\(1\\) each time)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The turns in the six stages are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), which go up by \\(1\\) each time). Doubted a correct line. The turns in the stages are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), which go up by \\(1\\), so Line \\(1\\) is right. The mistake is the total in Line \\(2\\).",
        "misconceptionId": "G8-PROBTOTAL:d12-B"
      },
      {
        "text": "Line \\(2\\) (The total number of right turns is \\(1 + 2 + 3 + 4 + 5 + 6 = 20\\))",
        "correct": true,
        "feedback": "Correct. The total is \\(1 + 2 + 3 + 4 + 5 + 6 = 21\\), not \\(20\\), so Line \\(2\\) is wrong. Line \\(1\\) is right, and Lines \\(3\\) and \\(4\\) are right for a total of \\(20\\), which is why they follow from Line \\(2\\)."
      },
      {
        "text": "Line \\(3\\) (Four right turns make a full circle, and \\(20 = 5 × 4\\), so no turns are left over)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Four right turns make a full circle, and \\(20 = 5 × 4\\), so no turns are left over). Placed the mistake one line late. Line \\(3\\) is correct for a total of \\(20\\), since \\(20 = 5 × 4\\), so it follows from Line \\(2\\), where the total is wrongly found.",
        "misconceptionId": "G8-OVERLAP:d12-D"
      }
    ],
    "backward": "Earlier in this chapter a series of turns and direction sense were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers direction sense or checking a worked solution.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BEARING:d12-A",
        "description": "Chose Line \\(4\\) (So the walker faces North)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Named the last line because the answer North looks doubtful.",
        "remediation": "Line \\(4\\) follows from Line \\(3\\) and the total of \\(20\\); the first wrong step is the total in Line \\(2\\), since the true total is \\(21\\), which leaves one right turn and faces East."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d12-B",
        "description": "Chose Line \\(1\\) (The turns in the six stages are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), which go up by \\(1\\) each time)",
        "rootCause": "Probability Not Put Over All the Outcomes — Doubted a correct line.",
        "remediation": "The turns in the stages are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), which go up by \\(1\\), so Line \\(1\\) is right. The mistake is the total in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d12-D",
        "description": "Chose Line \\(3\\) (Four right turns make a full circle, and \\(20 = 5 × 4\\), so no turns are left over)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Placed the mistake one line late.",
        "remediation": "Line \\(3\\) is correct for a total of \\(20\\), since \\(20 = 5 × 4\\), so it follows from Line \\(2\\), where the total is wrongly found."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "tier": "S",
    "question": "Each term of this series is the same number of times the term before it. What is the 7th term? Terms: \\(3\\), \\(6\\), \\(12\\)",
    "options": [
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). Applied the multiplier \\(5\\) times instead of \\(6\\), which gives the 6th term, \\(3 × 32 = 96\\). From the 1st term to the 7th term there are \\(6\\) steps, \\(3 × 64 = 192\\).",
        "misconceptionId": "G8-WRONGOP:d13-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Kept adding the last gap, \\(6\\), four more times, \\(12 + 24 = 36\\). The series multiplies by \\(2\\) each time, so the 7th term is \\(3 × 64 = 192\\).",
        "misconceptionId": "G8-WRONGOP:d13-B"
      },
      {
        "text": "\\(192\\)",
        "correct": true,
        "feedback": "Correct. Each term is double the one before, so the 7th term is the 1st term doubled \\(6\\) times, \\(3 × 64 = 192\\)."
      },
      {
        "text": "\\(384\\)",
        "correct": false,
        "feedback": "Chose \\(384\\). Went one doubling too far and reached the 8th term, \\(3 × 128 = 384\\). The 7th term comes after \\(6\\) doublings, \\(3 × 64 = 192\\).",
        "misconceptionId": "G8-OTHER:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a series that multiplies by the same number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d13-A",
        "description": "Chose \\(96\\)",
        "rootCause": "Wrong Operation Substituted — Applied the multiplier \\(5\\) times instead of \\(6\\), which gives the 6th term, \\(3 × 32 = 96\\).",
        "remediation": "From the 1st term to the 7th term there are \\(6\\) steps, \\(3 × 64 = 192\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d13-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Wrong Operation Substituted — Kept adding the last gap, \\(6\\), four more times, \\(12 + 24 = 36\\).",
        "remediation": "The series multiplies by \\(2\\) each time, so the 7th term is \\(3 × 64 = 192\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d13-D",
        "description": "Chose \\(384\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Went one doubling too far and reached the 8th term, \\(3 × 128 = 384\\).",
        "remediation": "The 7th term comes after \\(6\\) doublings, \\(3 × 64 = 192\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "tier": "C",
    "question": "TEN is to XIR as WAX is to what? The same number of places is added to every letter in both pairs.",
    "options": [
      {
        "text": "AEB",
        "correct": true,
        "feedback": "Correct. T to X is \\(4\\) places on, so every letter moves \\(4\\) places on. W moves on through X, Y and Z to A, A moves on to E and X moves on through Y, Z and A to B, so WAX goes with AEB."
      },
      {
        "text": "ZEZ",
        "correct": false,
        "feedback": "Chose ZEZ. Stopped at Z for W and X, giving Z for each, because the letters seem to run out; the alphabet starts again at A after Z, so W moves \\(4\\) places on to A and X to B.",
        "misconceptionId": "G8-WORKBACK:d14-B"
      },
      {
        "text": "BFC",
        "correct": false,
        "feedback": "Chose BFC. Counted the places from T to X as \\(5\\), including both ends, so every letter moved \\(5\\) places on and WAX became BFC; T to X passes U, \\(V\\) and W, so the shift is \\(4\\) and W moves on to A.",
        "misconceptionId": "G8-OVERLAP:d14-C"
      },
      {
        "text": "AAB",
        "correct": false,
        "feedback": "Chose AAB. Changed only the first and last letters and left the A, giving AAB; every letter moves \\(4\\) places on, so the middle letter A also moves on, to E.",
        "misconceptionId": "G8-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Chapter N1, remainders and multiples; extended here beyond Stage 9 to a shift that wraps past Z.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d14-B",
        "description": "Chose ZEZ",
        "rootCause": "Inverse Operation Not Used When Working Back — Stopped at Z for W and X, giving Z for each, because the letters seem to run out; the alphabet starts again at A after Z, so W moves \\(4\\) places on to A and X to B.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-OVERLAP:d14-C",
        "description": "Chose BFC",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted the places from T to X as \\(5\\), including both ends, so every letter moved \\(5\\) places on and WAX became BFC; T to X passes U, \\(V\\) and W, so the shift is \\(4\\) and W moves on to A.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-D",
        "description": "Chose AAB",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed only the first and last letters and left the A, giving AAB; every letter moves \\(4\\) places on, so the middle letter A also moves on, to E.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "tier": "T",
    "question": "In a row, P is 14th from the left. Q stands to the right of P with \\(6\\) pupils between them, and Q is 12th from the right. How many pupils are in the row?",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Placed Q at \\(14 + 6\\) = 20th from the left, one place too near, because between does not count Q's own place. Then \\(20 + 12 − 1 = 31\\).",
        "misconceptionId": "G8-PLACEVALUE:d15-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Counted the \\(6\\) as including P and Q, so only \\(4\\) pupils sit between and Q is \\(14 + 4 + 1\\) = 19th from the left. Then \\(19 + 12 − 1 = 30\\).",
        "misconceptionId": "G8-COUNT:d15-B"
      },
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Added Q's two places, \\(21 + 12 = 33\\), which counts Q twice. Q is in both counts, so one is taken off: \\(21 + 12 − 1 = 32\\).",
        "misconceptionId": "G8-DOUBLE:d15-C"
      },
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. Q is \\(14 + 6 + 1\\) = 21st from the left, because \\(6\\) pupils sit between and Q is the next place. Q is 21st from the left and 12th from the right, so the row has \\(21 + 12 − 1 = 32\\) pupils."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers rank in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PLACEVALUE:d15-A",
        "description": "Chose \\(31\\)",
        "rootCause": "Place Value Confused (Digit Value) — Placed Q at \\(14 + 6\\) = 20th from the left, one place too near, because between does not count Q's own place.",
        "remediation": "Then \\(20 + 12 − 1 = 31\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d15-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(6\\) as including P and Q, so only \\(4\\) pupils sit between and Q is \\(14 + 4 + 1\\) = 19th from the left.",
        "remediation": "Then \\(19 + 12 − 1 = 30\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:d15-C",
        "description": "Chose \\(33\\)",
        "rootCause": "Number Counted Twice or Left Out — Added Q's two places, \\(21 + 12 = 33\\), which counts Q twice.",
        "remediation": "Q is in both counts, so one is taken off: \\(21 + 12 − 1 = 32\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "tier": "S",
    "question": "In the figure, the cards in a row change in the same way each time. Which card goes at the question mark?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is a cross, unshaded, 4 dots (top left, top right, bottom right, bottom left); figure 2 is a cross, unshaded, 3 dots (top left, top right, bottom right); figure 3 is a cross, unshaded, 2 dots (top left, top right); figure 4 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is a cross, unshaded, 4 dots (top left, top right, bottom right, bottom left); figure 2 is a cross, unshaded, 3 dots (top left, top right, bottom right); figure 3 is a cross, unshaded, 2 dots (top left, top right); figure 4 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"cross\" data-rot=\"0\" data-dots=\"4\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"42.52,28 57.48,28 57.48,42.52 72,42.52 72,57.48 57.48,57.48 57.48,72 42.52,72 42.52,57.48 28,57.48 28,42.52 42.52,42.52\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"20\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"80\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"80\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"20\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"cross\" data-rot=\"0\" data-dots=\"3\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"136.52,28 151.48,28 151.48,42.52 166,42.52 166,57.48 151.48,57.48 151.48,72 136.52,72 136.52,57.48 122,57.48 122,42.52 136.52,42.52\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"cross\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"230.52,28 245.48,28 245.48,42.52 260,42.52 260,57.48 245.48,57.48 245.48,72 230.52,72 230.52,57.48 216,57.48 216,42.52 230.52,42.52\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"208\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"268\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-mark=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"332.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "a cross with \\(3\\) dots (top left, top right, bottom right)",
        "correct": false,
        "feedback": "Chose a cross with \\(3\\) dots (top left, top right, bottom right). Added a dot to the last card instead of taking one away. The row loses a dot each time, so the next card has \\(2 − 1 = 1\\) dot.",
        "misconceptionId": "G8-WRONGOP:d16-A"
      },
      {
        "text": "a cross with \\(1\\) dot (top left)",
        "correct": true,
        "feedback": "Correct. The dots go \\(4\\), \\(3\\), \\(2\\), one fewer each time, so the next card has \\(1\\) dot, and the dots stay in the order top left, top right, bottom right, bottom left, so it is the top left one."
      },
      {
        "text": "a cross with \\(1\\) dot (bottom left)",
        "correct": false,
        "feedback": "Chose a cross with \\(1\\) dot (bottom left). Kept the dot in the bottom left corner. The corners empty from the last one filled, so the dot that stays is the one in the top left corner.",
        "misconceptionId": "G8-OTHER:d16-C"
      },
      {
        "text": "a cross with no dots",
        "correct": false,
        "feedback": "Chose a cross with no dots. Took two dots away from the last card, \\(2 − 2 = 0\\). The row loses one dot each time, so the next card has \\(2 − 1 = 1\\) dot.",
        "misconceptionId": "G8-OTHER:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d16-A",
        "description": "Chose a cross with \\(3\\) dots (top left, top right, bottom right)",
        "rootCause": "Wrong Operation Substituted — Added a dot to the last card instead of taking one away.",
        "remediation": "The row loses a dot each time, so the next card has \\(2 − 1 = 1\\) dot."
      },
      {
        "misconceptionId": "G8-OTHER:d16-C",
        "description": "Chose a cross with \\(1\\) dot (bottom left)",
        "rootCause": "Not Yet Grouped (Grade 8) — Kept the dot in the bottom left corner.",
        "remediation": "The corners empty from the last one filled, so the dot that stays is the one in the top left corner."
      },
      {
        "misconceptionId": "G8-OTHER:d16-D",
        "description": "Chose a cross with no dots",
        "rootCause": "Not Yet Grouped (Grade 8) — Took two dots away from the last card, \\(2 − 2 = 0\\).",
        "remediation": "The row loses one dot each time, so the next card has \\(2 − 1 = 1\\) dot."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "tier": "C",
    "question": "In the figure, a five-letter word stands in front of a vertical mirror. Take the fourth letter from the left of the mirror image and move it \\(3\\) places on in the alphabet. Which letter do you reach?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 70\" width=\"220\" height=\"70\" role=\"img\" aria-label=\"The letters GRAND in dot-matrix capitals, with a vertical mirror line standing to its right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"vertical\" data-show=\"object\">\n<title>The letters GRAND in dot-matrix capitals, with a vertical mirror line standing to its right.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"cell\" x=\"20.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"158.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"164.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"176.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"158.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"182.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"158.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"182.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"158.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"182.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"158.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"182.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"158.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"182.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"158.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"164.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"176.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"vertical\" x1=\"206\" y1=\"6\" x2=\"206\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "U",
        "correct": true,
        "feedback": "Correct. The mirror reverses the order, so the image reads D, N, A, R, G, and the fourth letter is R. Moving R \\(3\\) places on gives S, T, U, so the letter is U."
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Took the fourth letter of the card itself, N, forgot that the mirror reverses the order, and moved it \\(3\\) places on to Q. The image reads D, N, A, R, G, so the fourth letter is R, and R moved \\(3\\) places on is U.",
        "misconceptionId": "G8-ORDERROT:d17-B"
      },
      {
        "text": "O",
        "correct": false,
        "feedback": "Chose O. Found the fourth letter of the image, R, but moved it \\(3\\) places back instead of \\(3\\) places on, which reaches O. Moving on from R gives S, T, U, so the letter is U.",
        "misconceptionId": "G8-WORKBACK:d17-C"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Took the third letter of the image, A, one place too early, and moved it \\(3\\) places on to D. The fourth letter of the image is R, and R moved \\(3\\) places on is U.",
        "misconceptionId": "G8-PLACEVALUE:d17-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers codes and mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERROT:d17-B",
        "description": "Chose Q",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the fourth letter of the card itself, N, forgot that the mirror reverses the order, and moved it \\(3\\) places on to Q.",
        "remediation": "The image reads D, N, A, R, G, so the fourth letter is R, and R moved \\(3\\) places on is U."
      },
      {
        "misconceptionId": "G8-WORKBACK:d17-C",
        "description": "Chose O",
        "rootCause": "Inverse Operation Not Used When Working Back — Found the fourth letter of the image, R, but moved it \\(3\\) places back instead of \\(3\\) places on, which reaches O.",
        "remediation": "Moving on from R gives S, T, U, so the letter is U."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:d17-D",
        "description": "Chose D",
        "rootCause": "Place Value Confused (Digit Value) — Took the third letter of the image, A, one place too early, and moved it \\(3\\) places on to D.",
        "remediation": "The fourth letter of the image is R, and R moved \\(3\\) places on is U."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "tier": "H",
    "question": "The letters PMKHF are written in the reverse code. The alphabet places of the real letters follow a series whose steps alternate between two amounts. What is the 8th term of the series? Code: the code swaps A with Z, B with Y and so on",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Gave the last decoded place, \\(21\\), which is the 5th term. Three more terms follow: \\(24\\), \\(26\\) and \\(29\\).",
        "misconceptionId": "G8-OTHER:d18-A"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Used \\(26 − p\\) for the reverse code instead of \\(27 − p\\), so the real letters came out with places \\(10\\), \\(13\\), \\(15\\), \\(18\\), \\(20\\), and the 8th term \\(28\\). A is \\(1\\) and Z is \\(26\\), so \\(p\\) goes to \\(27 − p\\) and the 8th term is \\(29\\).",
        "misconceptionId": "G8-WRONGOP:d18-B"
      },
      {
        "text": "\\(29\\)",
        "correct": true,
        "feedback": "Correct. The reverse code sends place \\(p\\) to \\(27 − p\\), so PMKHF becomes KNPSU, with places \\(11\\), \\(14\\), \\(16\\), \\(19\\), \\(21\\). The steps alternate \\(3\\) and \\(2\\), so the next terms are \\(24\\), \\(26\\) and \\(29\\), and the 8th term is \\(29\\)."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Added the last step of \\(2\\) each time, \\(21 + 2 + 2 + 2 = 27\\). The steps alternate \\(3\\) and \\(2\\), so after \\(21\\) come \\(24\\), \\(26\\) and \\(29\\).",
        "misconceptionId": "G8-STEPCOUNT:d18-D"
      }
    ],
    "backward": "Earlier in this chapter a reverse code and an alternating-steps series were each met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers reverse codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d18-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the last decoded place, \\(21\\), which is the 5th term.",
        "remediation": "Three more terms follow: \\(24\\), \\(26\\) and \\(29\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d18-B",
        "description": "Chose \\(28\\)",
        "rootCause": "Wrong Operation Substituted — Used \\(26 − p\\) for the reverse code instead of \\(27 − p\\), so the real letters came out with places \\(10\\), \\(13\\), \\(15\\), \\(18\\), \\(20\\), and the 8th term \\(28\\).",
        "remediation": "A is \\(1\\) and Z is \\(26\\), so \\(p\\) goes to \\(27 − p\\) and the 8th term is \\(29\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d18-D",
        "description": "Chose \\(27\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the last step of \\(2\\) each time, \\(21 + 2 + 2 + 2 = 27\\).",
        "remediation": "The steps alternate \\(3\\) and \\(2\\), so after \\(21\\) come \\(24\\), \\(26\\) and \\(29\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "tier": "C",
    "question": "Each term of this series is a square number plus the same constant, but the squares do not start at \\(1\\) squared. What is the 11th term? Terms: \\(28\\), \\(39\\), \\(52\\), \\(67\\)",
    "options": [
      {
        "text": "\\(124\\)",
        "correct": false,
        "feedback": "Chose \\(124\\). Squared the term number, \\(11\\), and added the constant \\(3\\). The 1st term is \\(28 = 5\\) squared plus \\(3\\), so the 11th term uses \\(15\\) squared: \\(225 + 3 = 228\\).",
        "misconceptionId": "G8-OTHER:d19-A"
      },
      {
        "text": "\\(225\\)",
        "correct": false,
        "feedback": "Chose \\(225\\). Squared \\(15\\) correctly, \\(225\\), but left out the constant \\(3\\). Each term is a square plus \\(3\\), so the 11th term is \\(225 + 3 = 228\\).",
        "misconceptionId": "G8-INCOMPLETE:d19-B"
      },
      {
        "text": "\\(172\\)",
        "correct": false,
        "feedback": "Chose \\(172\\). Repeated the last gap, \\(15\\), for each of the \\(7\\) further terms, \\(67 + 7 × 15 = 172\\). The gaps of squares grow by \\(2\\), so they are not all \\(15\\); the 11th term is \\(15\\) squared plus \\(3 = 228\\).",
        "misconceptionId": "G8-REPEATRULE:d19-C"
      },
      {
        "text": "\\(228\\)",
        "correct": true,
        "feedback": "Correct. The gaps \\(11\\), \\(13\\), \\(15\\) grow by \\(2\\), so the terms are squares plus a constant. The 1st term is \\(28 = 25 + 3\\), which is \\(5\\) squared plus \\(3\\), so the nth term is \\((n + 4)\\) squared plus \\(3\\) and the 11th term is \\(15 × 15 + 3 = 228\\)."
      }
    ],
    "backward": "Stage 9 Chapter 2, substituting a number for a letter in an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d19-A",
        "description": "Chose \\(124\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Squared the term number, \\(11\\), and added the constant \\(3\\).",
        "remediation": "The 1st term is \\(28 = 5\\) squared plus \\(3\\), so the 11th term uses \\(15\\) squared: \\(225 + 3 = 228\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d19-B",
        "description": "Chose \\(225\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared \\(15\\) correctly, \\(225\\), but left out the constant \\(3\\).",
        "remediation": "Each term is a square plus \\(3\\), so the 11th term is \\(225 + 3 = 228\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d19-C",
        "description": "Chose \\(172\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Repeated the last gap, \\(15\\), for each of the \\(7\\) further terms, \\(67 + 7 × 15 = 172\\).",
        "remediation": "The gaps of squares grow by \\(2\\), so they are not all \\(15\\); the 11th term is \\(15\\) squared plus \\(3 = 228\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "tier": "T",
    "question": "A code first swaps each letter with its partner at the other end of the alphabet, A with Z and B with Y, and then moves every letter on by the same number of places, which the example shows. Which letters does the code CZAD stand for? Code: DAB = ADC",
    "options": [
      {
        "text": "XAZW",
        "correct": false,
        "feedback": "Chose XAZW. Undid only the swap, turning C into X, Z into A, A into Z and D into W, and left out the move on of \\(4\\) places; decoding has to undo both steps.",
        "misconceptionId": "G8-OVERLAP:d20-A"
      },
      {
        "text": "BEDA",
        "correct": true,
        "feedback": "Correct. D swaps to W and W moves on \\(4\\) places to A, so the move is \\(4\\) places on. To decode, undo the move first: C, Z, A and D go back \\(4\\) places to Y, \\(V\\), W and Z. Then undo the swap: Y, \\(V\\), W and Z swap to B, E, D and A, giving BEDA."
      },
      {
        "text": "TWVS",
        "correct": false,
        "feedback": "Chose TWVS. Swapped first and moved back \\(4\\) places second, which undoes the steps in the wrong order; the move on was the last step of the code, so it is undone first and the swap second.",
        "misconceptionId": "G8-WORKBACK:d20-C"
      },
      {
        "text": "ZEZZ",
        "correct": false,
        "feedback": "Chose ZEZZ. Stopped at A for C, A and D because there seems to be no letter before A; the alphabet continues backwards from A to Z, so C goes back \\(4\\) places to Y and A goes back to W.",
        "misconceptionId": "G8-CLUEREV:d20-D"
      }
    ],
    "backward": "Chapter N1, remainders and multiples; extended here beyond Stage 9 to a shift that wraps, combined with a swap code.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d20-A",
        "description": "Chose XAZW",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Undid only the swap, turning C into X, Z into A, A into Z and D into W, and left out the move on of \\(4\\) places; decoding has to undo both steps.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-WORKBACK:d20-C",
        "description": "Chose TWVS",
        "rootCause": "Inverse Operation Not Used When Working Back — Swapped first and moved back \\(4\\) places second, which undoes the steps in the wrong order; the move on was the last step of the code, so it is undone first and the swap second.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-CLUEREV:d20-D",
        "description": "Chose ZEZZ",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Stopped at A for C, A and D because there seems to be no letter before A; the alphabet continues backwards from A to Z, so C goes back \\(4\\) places to Y and A goes back to W.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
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
    "question": "A notice on a window gives a code for the operation signs. Under the code, what is the value of \\(2 × 5 + 4 + 5\\)? The usual order of operations applies to the meanings. Code: + means ×; × means +; − means ÷; ÷ means −",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Swapped only the first and last signs and left the middle sign as written, which gave \\(2 + 5 + 4 × 5 = 27\\). All three signs change, so the expression means \\(2 + 5 × 4 × 5 = 102\\).",
        "misconceptionId": "G8-SIGN:r1-A"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Swapped only the first sign and read the rest as written, which gave \\(2 + 5 + 4 + 5 = 16\\). All three signs change, so the expression means \\(2 + 5 × 4 × 5 = 102\\).",
        "misconceptionId": "G8-SIGN:r1-B"
      },
      {
        "text": "\\(102\\)",
        "correct": true,
        "feedback": "Correct. Under the code, \\(2 × 5 + 4 + 5\\) means \\(2 + 5 × 4 × 5\\). The products come first, \\(5 × 4 × 5 = 100\\), so the value is \\(2 + 100 = 102\\)."
      },
      {
        "text": "\\(140\\)",
        "correct": false,
        "feedback": "Chose \\(140\\). Swapped the signs but let the written signs decide the order of work, doing \\(2 × 5\\) first. That step is \\(2 + 5 = 7\\) under the code, and \\(7 × 4 × 5 = 140\\). The order follows the meanings, so the value is \\(2 + 100 = 102\\).",
        "misconceptionId": "G8-SIGN:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for operation symbols with swapped meanings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r1-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped only the first and last signs and left the middle sign as written, which gave \\(2 + 5 + 4 × 5 = 27\\).",
        "remediation": "All three signs change, so the expression means \\(2 + 5 × 4 × 5 = 102\\)."
      },
      {
        "misconceptionId": "G8-SIGN:r1-B",
        "description": "Chose \\(16\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped only the first sign and read the rest as written, which gave \\(2 + 5 + 4 + 5 = 16\\).",
        "remediation": "All three signs change, so the expression means \\(2 + 5 × 4 × 5 = 102\\)."
      },
      {
        "misconceptionId": "G8-SIGN:r1-D",
        "description": "Chose \\(140\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the signs but let the written signs decide the order of work, doing \\(2 × 5\\) first.",
        "remediation": "That step is \\(2 + 5 = 7\\) under the code, and \\(7 × 4 × 5 = 140\\). The order follows the meanings, so the value is \\(2 + 100 = 102\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "On a gate notice, each letter of a word moves \\(3\\) places back in the alphabet to make a code. What is the code of the word BAGS?",
    "options": [
      {
        "text": "XWCO",
        "correct": false,
        "feedback": "Chose XWCO. Counted the starting letter and the landing letter, so each letter moved \\(4\\) places back and BAGS became XWCO; the notice moves \\(3\\) places back, so G becomes D and S becomes P.",
        "misconceptionId": "G8-WORKBACK:r2-A"
      },
      {
        "text": "YAGS",
        "correct": false,
        "feedback": "Chose YAGS. Moved only the first letter back, turning B into Y and leaving A, G and S as they were; every letter moves \\(3\\) places back, so A becomes X, G becomes D and S becomes P.",
        "misconceptionId": "G8-WORKBACK:r2-B"
      },
      {
        "text": "XWDP",
        "correct": false,
        "feedback": "Chose XWDP. Wrapped past A one place too far, treating Z as a second A, so B became X and A became W; going back \\(3\\) places from B passes A and Z and stops at Y, and A stops at X.",
        "misconceptionId": "G8-WORKBACK:r2-C"
      },
      {
        "text": "YXDP",
        "correct": true,
        "feedback": "Correct. G moves back to D and S moves back to P. A is the first letter, so going back from B passes A and continues at Z, which makes B into Y and A into X: YXDP."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a letter shift that wraps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r2-A",
        "description": "Chose XWCO",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted the starting letter and the landing letter, so each letter moved \\(4\\) places back and BAGS became XWCO; the notice moves \\(3\\) places back, so G becomes D and S becomes P.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-WORKBACK:r2-B",
        "description": "Chose YAGS",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved only the first letter back, turning B into Y and leaving A, G and S as they were; every letter moves \\(3\\) places back, so A becomes X, G becomes D and S becomes P.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-WORKBACK:r2-C",
        "description": "Chose XWDP",
        "rootCause": "Inverse Operation Not Used When Working Back — Wrapped past A one place too far, treating Z as a second A, so B became X and A became W; going back \\(3\\) places from B passes A and Z and stops at Y, and A stops at X.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "In a code, every letter first moves back by one fixed number of places, which the example shows, and is then swapped with its partner at the other end of the alphabet. What letters were coded as CBYA? Code: HOP = VON",
    "options": [
      {
        "text": "ABEC",
        "correct": true,
        "feedback": "Correct. H goes back \\(3\\) places to E and E swaps to \\(V\\), so the move is \\(3\\) places back. To decode, undo the swap first: C, B, Y and A swap to X, Y, B and Z. Then move each letter \\(3\\) places on: X goes through Y and Z to A, Y to B, B to E and Z to C, giving ABEC."
      },
      {
        "text": "ZADB",
        "correct": false,
        "feedback": "Chose ZADB. Counted the starting letter as the first place, so each letter moved only \\(2\\) places on after the swap; the example shows \\(3\\) places, since H goes back through G and F to E.",
        "misconceptionId": "G8-WORKBACK:r3-B"
      },
      {
        "text": "ZZEZ",
        "correct": false,
        "feedback": "Chose ZZEZ. Left X, Y and Z at Z because no letter follows Z; the alphabet starts again at A, so X moves on \\(3\\) places to A and Y to B and Z to C.",
        "misconceptionId": "G8-WORKBACK:r3-C"
      },
      {
        "text": "FEBD",
        "correct": false,
        "feedback": "Chose FEBD. Undid only the move, adding \\(3\\) places to each letter of CBYA, and left out the swap; the swap was the last step of the code, so it has to be undone as well, and first.",
        "misconceptionId": "G8-WORKBACK:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for decoding a two-step code that wraps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r3-B",
        "description": "Chose ZADB",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted the starting letter as the first place, so each letter moved only \\(2\\) places on after the swap; the example shows \\(3\\) places, since H goes back through G and F to E.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-WORKBACK:r3-C",
        "description": "Chose ZZEZ",
        "rootCause": "Inverse Operation Not Used When Working Back — Left X, Y and Z at Z because no letter follows Z; the alphabet starts again at A, so X moves on \\(3\\) places to A and Y to B and Z to C.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-WORKBACK:r3-D",
        "description": "Chose FEBD",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid only the move, adding \\(3\\) places to each letter of CBYA, and left out the swap; the swap was the last step of the code, so it has to be undone as well, and first.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "The route in the figure ends at the marked point. How far in a straight line is that point from A?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 408 374\" width=\"408\" height=\"374\" role=\"img\" aria-label=\"A path on a square grid, starting at A, goes 35 m west, then 45 m south, then 5 m east, then 5 m north; its end is marked with a question mark; a compass rose beside the grid shows north at the top; each grid square is 5 m.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"path\" data-u=\"30\" data-per=\"5\" data-unit=\"m\">\n<title>A path on a square grid, starting at A, goes 35 m west, then 45 m south, then 5 m east, then 5 m north; its end is marked with a question mark; a compass rose beside the grid shows north at the top; each grid square is 5 m.</title>\n<line class=\"grid\" data-axis=\"v\" x1=\"12\" y1=\"12\" x2=\"12\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"42\" y1=\"12\" x2=\"42\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"72\" y1=\"12\" x2=\"72\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"102\" y1=\"12\" x2=\"102\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"132\" y1=\"12\" x2=\"132\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"162\" y1=\"12\" x2=\"162\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"192\" y1=\"12\" x2=\"192\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"222\" y1=\"12\" x2=\"222\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"252\" y1=\"12\" x2=\"252\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"v\" x1=\"282\" y1=\"12\" x2=\"282\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"12\" x2=\"282\" y2=\"12\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"42\" x2=\"282\" y2=\"42\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"72\" x2=\"282\" y2=\"72\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"102\" x2=\"282\" y2=\"102\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"132\" x2=\"282\" y2=\"132\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"162\" x2=\"282\" y2=\"162\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"192\" x2=\"282\" y2=\"192\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"222\" x2=\"282\" y2=\"222\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"252\" x2=\"282\" y2=\"252\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"282\" x2=\"282\" y2=\"282\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"312\" x2=\"282\" y2=\"312\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<line class=\"grid\" data-axis=\"h\" x1=\"12\" y1=\"342\" x2=\"282\" y2=\"342\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n<text class=\"scale\" x=\"12\" y=\"357\" font-size=\"12\" fill=\"#1f2937\">1 square = 5 m</text>\n<polyline class=\"path\" points=\"252,42 42,42 42,312 72,312 72,282\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle class=\"joint\" cx=\"42\" cy=\"42\" r=\"3\" fill=\"#1f2937\"/>\n<circle class=\"joint\" cx=\"42\" cy=\"312\" r=\"3\" fill=\"#1f2937\"/>\n<circle class=\"joint\" cx=\"72\" cy=\"312\" r=\"3\" fill=\"#1f2937\"/>\n<text class=\"seglabel\" data-i=\"0\" x=\"147\" y=\"27\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">35 m</text>\n<text class=\"seglabel\" data-i=\"1\" x=\"65.3\" y=\"177\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">45 m</text>\n<text class=\"seglabel\" data-i=\"2\" x=\"57\" y=\"327\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">5 m</text>\n<text class=\"seglabel\" data-i=\"3\" x=\"96.6\" y=\"297\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">5 m</text>\n<circle class=\"start\" cx=\"252\" cy=\"42\" r=\"11.0\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"startletter\" x=\"252\" y=\"42\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<circle class=\"end\" cx=\"72\" cy=\"282\" r=\"11.0\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"endletter\" x=\"72\" y=\"282\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"#1f2937\">?</text>\n<g class=\"rose\" data-cx=\"348\" data-cy=\"68\">\n<line class=\"spoke\" data-dir=\"N\" x1=\"348\" y1=\"68\" x2=\"348\" y2=\"44\" stroke=\"#1f2937\" stroke-width=\"2.6\"/>\n<line class=\"spoke\" data-dir=\"E\" x1=\"348\" y1=\"68\" x2=\"372\" y2=\"68\" stroke=\"#1f2937\" stroke-width=\"1.4\"/>\n<line class=\"spoke\" data-dir=\"S\" x1=\"348\" y1=\"68\" x2=\"348\" y2=\"92\" stroke=\"#1f2937\" stroke-width=\"1.4\"/>\n<line class=\"spoke\" data-dir=\"W\" x1=\"348\" y1=\"68\" x2=\"324\" y2=\"68\" stroke=\"#1f2937\" stroke-width=\"1.4\"/>\n<polygon class=\"north\" points=\"348,37 342,49 354,49\" fill=\"#1f2937\"/>\n<text class=\"point\" data-dir=\"N\" x=\"348\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f2937\">N</text>\n<text class=\"point\" data-dir=\"E\" x=\"389\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#1f2937\">E</text>\n<text class=\"point\" data-dir=\"S\" x=\"348\" y=\"109\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#1f2937\">S</text>\n<text class=\"point\" data-dir=\"W\" x=\"307\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#1f2937\">W</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(90\\) m",
        "correct": false,
        "feedback": "Chose \\(90\\) m. Added all four legs, \\(35 + 45 + 5 + 5 = 90\\), which is the length walked and not the straight-line distance.",
        "misconceptionId": "G8-PATHS:r4-A"
      },
      {
        "text": "\\(50\\) m",
        "correct": true,
        "feedback": "Correct. The east leg takes \\(5\\) m off the \\(35\\) m west, and the north leg takes \\(5\\) m off the \\(45\\) m south, so the walker is \\(30\\) m west and \\(40\\) m south of A. \\(30 × 30 = 900\\), \\(40 × 40 = 1\\,600\\) and \\(900 + 1\\,600 = 2\\,500\\), so the distance is \\(50\\) m."
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. Subtracted the two net distances, \\(40 − 30 = 10\\), as if they pointed the same way. One is west and the other is south, so they are the sides of a right angle and cannot cancel.",
        "misconceptionId": "G8-GRIDDIST:r4-C"
      },
      {
        "text": "\\(40\\) m",
        "correct": false,
        "feedback": "Chose \\(40\\) m. Took the longer of the two net distances as the answer. The point is \\(30\\) m west and \\(40\\) m south of A, so it is farther than \\(40\\) m from A, because the straight line is the longest side.",
        "misconceptionId": "G8-GRIDDIST:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the straight-line distance after a drawn walk.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PATHS:r4-A",
        "description": "Chose \\(90\\) m",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Added all four legs, \\(35 + 45 + 5 + 5 = 90\\), which is the length walked and not the straight-line distance.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G8-GRIDDIST:r4-C",
        "description": "Chose \\(10\\) m",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Subtracted the two net distances, \\(40 − 30 = 10\\), as if they pointed the same way.",
        "remediation": "One is west and the other is south, so they are the sides of a right angle and cannot cancel."
      },
      {
        "misconceptionId": "G8-GRIDDIST:r4-D",
        "description": "Chose \\(40\\) m",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Took the longer of the two net distances as the answer.",
        "remediation": "The point is \\(30\\) m west and \\(40\\) m south of A, so it is farther than \\(40\\) m from A, because the straight line is the longest side."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "In a row of \\(60\\) pupils, A is 9th from the left and B is 7th from the right. How many pupils stand between A and B?",
    "options": [
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). Counted every pupil to the right of A, \\(60 − 9 = 51\\), without stopping at B. B is 7th from the right, so B and the \\(6\\) pupils beyond B are not between A and B.",
        "misconceptionId": "G8-COUNT:r5-A"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Took the difference of the two places, \\(54 − 9 = 45\\), which counts B's own place as well. Between leaves out A and B, so the count is \\(45 − 1 = 44\\).",
        "misconceptionId": "G8-INCOMPLETE:r5-B"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Used 7th from the right as 7th from the left, so B looked 7th and A 9th, with \\(9 − 7 − 1 = 1\\) between. From the left B is \\(60 − 7 + 1\\) = 54th.",
        "misconceptionId": "G8-ORDER:r5-C"
      },
      {
        "text": "\\(44\\)",
        "correct": true,
        "feedback": "Correct. B is \\(60 − 7 + 1\\) = 54th from the left. The pupils between A and B are \\(54 − 9 − 1 = 44\\), because between leaves out both A and B."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rank and the pupils between two.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r5-A",
        "description": "Chose \\(51\\)",
        "rootCause": "Counting Off-By-One — Counted every pupil to the right of A, \\(60 − 9 = 51\\), without stopping at B.",
        "remediation": "B is 7th from the right, so B and the \\(6\\) pupils beyond B are not between A and B."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r5-B",
        "description": "Chose \\(45\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the difference of the two places, \\(54 − 9 = 45\\), which counts B's own place as well.",
        "remediation": "Between leaves out A and B, so the count is \\(45 − 1 = 44\\)."
      },
      {
        "misconceptionId": "G8-ORDER:r5-C",
        "description": "Chose \\(1\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Used 7th from the right as 7th from the left, so B looked 7th and A 9th, with \\(9 − 7 − 1 = 1\\) between.",
        "remediation": "From the left B is \\(60 − 7 + 1\\) = 54th."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "The steps between neighbouring terms of this series follow a repeating pattern, but one term is wrong. Which term is it? Terms: \\(4\\), \\(9\\), \\(11\\), \\(16\\), \\(19\\), \\(23\\)",
    "options": [
      {
        "text": "6th term",
        "correct": false,
        "feedback": "Chose 6th term. Named the last term as wrong because \\(23 − 19 = 4\\) does not match the other steps. The steps are +\\(5\\), +\\(2\\), +\\(5\\), +\\(2\\), +\\(5\\) with the 5th term \\(18\\), and then \\(18 + 5 = 23\\) fits, so the 6th term is right.",
        "misconceptionId": "G8-STEPCOUNT:r6-A"
      },
      {
        "text": "5th term",
        "correct": true,
        "feedback": "Correct. The steps should be +\\(5\\), +\\(2\\), +\\(5\\), +\\(2\\), +\\(5\\), giving \\(4\\), \\(9\\), \\(11\\), \\(16\\), \\(18\\), \\(23\\). The 5th term should be \\(16 + 2 = 18\\), not \\(19\\), and \\(18 + 5 = 23\\) fits the 6th term."
      },
      {
        "text": "3rd term",
        "correct": false,
        "feedback": "Chose 3rd term. Named the 3rd term because the steps \\(5\\), \\(2\\) and then \\(5\\) look irregular. But \\(4\\), \\(9\\), \\(11\\), \\(16\\) follows +\\(5\\), +\\(2\\), +\\(5\\), so the 3rd term is right, and the break is at \\(19\\), the 5th term.",
        "misconceptionId": "G8-STEPCOUNT:r6-C"
      },
      {
        "text": "4th term",
        "correct": false,
        "feedback": "Chose 4th term. Named the 4th term because the step before \\(19\\) is \\(3\\). But \\(11 + 5 = 16\\) fits, so the 4th term is right, and the break is at \\(19\\), the 5th term.",
        "misconceptionId": "G8-STEPCOUNT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the wrong term in a series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:r6-A",
        "description": "Chose 6th term",
        "rootCause": "Counting Pattern Step Misapplied — Named the last term as wrong because \\(23 − 19 = 4\\) does not match the other steps.",
        "remediation": "The steps are +\\(5\\), +\\(2\\), +\\(5\\), +\\(2\\), +\\(5\\) with the 5th term \\(18\\), and then \\(18 + 5 = 23\\) fits, so the 6th term is right."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r6-C",
        "description": "Chose 3rd term",
        "rootCause": "Counting Pattern Step Misapplied — Named the 3rd term because the steps \\(5\\), \\(2\\) and then \\(5\\) look irregular.",
        "remediation": "But \\(4\\), \\(9\\), \\(11\\), \\(16\\) follows +\\(5\\), +\\(2\\), +\\(5\\), so the 3rd term is right, and the break is at \\(19\\), the 5th term."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r6-D",
        "description": "Chose 4th term",
        "rootCause": "Counting Pattern Step Misapplied — Named the 4th term because the step before \\(19\\) is \\(3\\).",
        "remediation": "But \\(11 + 5 = 16\\) fits, so the 4th term is right, and the break is at \\(19\\), the 5th term."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "Which line contains the first mistake? A walker faces East. In stage \\(1\\) the walker turns left twice, and each later stage has \\(3\\) more left turns than the one before. A learner works out the way the walker faces after stage \\(4\\). Line \\(1\\): The turns in the four stages are \\(2\\), \\(5\\), \\(8\\), \\(11\\), which go up by \\(3\\) each time. Line \\(2\\): The total number of left turns is \\(2 + 5 + 8 + 11 = 26\\). Line \\(3\\): Four left turns make a full circle, and \\(26 = 6 × 4\\), so no turns are left over. Line \\(4\\): So the walker faces East.",
    "options": [
      {
        "text": "Line \\(3\\) (Four left turns make a full circle, and \\(26 = 6 × 4\\), so no turns are left over)",
        "correct": true,
        "feedback": "Correct. \\(6 × 4\\) is \\(24\\), not \\(26\\), so \\(26\\) leaves \\(2\\) turns over after \\(6\\) full circles. Lines \\(1\\) and \\(2\\) are right, and Line \\(4\\) follows from Line \\(3\\). Two left turns from East end at North and then West, so the walker faces West."
      },
      {
        "text": "Line \\(2\\) (The total number of left turns is \\(2 + 5 + 8 + 11 = 26\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (The total number of left turns is \\(2 + 5 + 8 + 11 = 26\\)). Added again and doubted the total. \\(2 + 5 = 7\\), \\(7 + 8 = 15\\), \\(15 + 11 = 26\\), which matches Line \\(2\\), so Line \\(2\\) is right.",
        "misconceptionId": "G8-PROBTOTAL:r7-B"
      },
      {
        "text": "Line \\(1\\) (The turns in the four stages are \\(2\\), \\(5\\), \\(8\\), \\(11\\), which go up by \\(3\\) each time)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The turns in the four stages are \\(2\\), \\(5\\), \\(8\\), \\(11\\), which go up by \\(3\\) each time). Distrusted the stage list. Starting at \\(2\\) and adding \\(3\\) each time gives \\(2\\), \\(5\\), \\(8\\), \\(11\\), so Line \\(1\\) is right and the slip is later.",
        "misconceptionId": "G8-ALWAYSTRUE:r7-C"
      },
      {
        "text": "Line \\(4\\) (So the walker faces East)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the walker faces East). Named the last line because it states the answer. Line \\(4\\) follows from the no-turns-left claim in Line \\(3\\), and that claim is the first wrong step.",
        "misconceptionId": "G8-STEP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked answer that joins a series of turns and direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:r7-B",
        "description": "Chose Line \\(2\\) (The total number of left turns is \\(2 + 5 + 8 + 11 = 26\\))",
        "rootCause": "Probability Not Put Over All the Outcomes — Added again and doubted the total.",
        "remediation": "\\(2 + 5 = 7\\), \\(7 + 8 = 15\\), \\(15 + 11 = 26\\), which matches Line \\(2\\), so Line \\(2\\) is right."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:r7-C",
        "description": "Chose Line \\(1\\) (The turns in the four stages are \\(2\\), \\(5\\), \\(8\\), \\(11\\), which go up by \\(3\\) each time)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Distrusted the stage list.",
        "remediation": "Starting at \\(2\\) and adding \\(3\\) each time gives \\(2\\), \\(5\\), \\(8\\), \\(11\\), so Line \\(1\\) is right and the slip is later."
      },
      {
        "misconceptionId": "G8-STEP:r7-D",
        "description": "Chose Line \\(4\\) (So the walker faces East)",
        "rootCause": "Error Location Misidentified — Named the last line because it states the answer.",
        "remediation": "Line \\(4\\) follows from the no-turns-left claim in Line \\(3\\), and that claim is the first wrong step."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "The alphabet places of six letters follow the series shown, whose steps alternate between two amounts and whose 6th place is still to be found. The letters are then written in the reverse code. What are the coded letters? Terms: \\(2\\), \\(4\\), \\(7\\), \\(9\\), \\(12\\) Code: the code pairs A with Z, B with Y and so on",
    "options": [
      {
        "text": "YWTROL",
        "correct": false,
        "feedback": "Chose YWTROL. Repeated the last step of \\(3\\) for the 6th place, \\(12 + 3 = 15\\), which codes to L. The steps alternate, so after the step of \\(3\\) comes a step of \\(2\\): the 6th place is \\(14\\), which codes to M, giving YWTROM.",
        "misconceptionId": "G8-REPEATRULE:r8-A"
      },
      {
        "text": "XVSQNL",
        "correct": false,
        "feedback": "Chose XVSQNL. Used \\(26 − p\\) instead of \\(27 − p\\) for the reverse code, which gives X, \\(V\\), S, Q, N, L. A is \\(1\\) and Z is \\(26\\), so \\(p\\) goes to \\(27 − p\\) and the coded letters are YWTROM.",
        "misconceptionId": "G8-WRONGOP:r8-B"
      },
      {
        "text": "YWTROM",
        "correct": true,
        "feedback": "Correct. The steps alternate \\(2\\) and \\(3\\), so the 6th place is \\(12 + 2 = 14\\) and the places \\(2\\), \\(4\\), \\(7\\), \\(9\\), \\(12\\), \\(14\\) spell BDGILN. The reverse code sends place \\(p\\) to \\(27 − p\\), which gives \\(25\\), \\(23\\), \\(20\\), \\(18\\), \\(15\\), \\(13\\) and the letters YWTROM."
      },
      {
        "text": "MORTWY",
        "correct": false,
        "feedback": "Chose MORTWY. Coded the letters correctly but wrote them back to front. The coded letters keep the order of the series, so the first place \\(2\\) gives Y and the last place \\(14\\) gives M, which spells YWTROM.",
        "misconceptionId": "G8-WORKBACK:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a reverse code and an alternating-steps series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:r8-A",
        "description": "Chose YWTROL",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Repeated the last step of \\(3\\) for the 6th place, \\(12 + 3 = 15\\), which codes to L.",
        "remediation": "The steps alternate, so after the step of \\(3\\) comes a step of \\(2\\): the 6th place is \\(14\\), which codes to M, giving YWTROM."
      },
      {
        "misconceptionId": "G8-WRONGOP:r8-B",
        "description": "Chose XVSQNL",
        "rootCause": "Wrong Operation Substituted — Used \\(26 − p\\) instead of \\(27 − p\\) for the reverse code, which gives X, \\(V\\), S, Q, N, L.",
        "remediation": "A is \\(1\\) and Z is \\(26\\), so \\(p\\) goes to \\(27 − p\\) and the coded letters are YWTROM."
      },
      {
        "misconceptionId": "G8-WORKBACK:r8-D",
        "description": "Chose MORTWY",
        "rootCause": "Inverse Operation Not Used When Working Back — Coded the letters correctly but wrote them back to front.",
        "remediation": "The coded letters keep the order of the series, so the first place \\(2\\) gives Y and the last place \\(14\\) gives M, which spells YWTROM."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, only the shape and the number of dots matter, and shading and turning do not. Which of the four tiles does not match the other three?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 120\" width=\"382\" height=\"120\" role=\"img\" aria-label=\"A panel of 4 figures labelled A to D: A is an arrow pointing right, unshaded, 1 dot (top left); B is an arrow pointing left, unshaded, no dots; C is an arrow pointing right, fully shaded, no dots; D is an arrow pointing down, fully shaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"panel\">\n<title>A panel of 4 figures labelled A to D: A is an arrow pointing right, unshaded, 1 dot (top left); B is an arrow pointing left, unshaded, no dots; C is an arrow pointing right, fully shaded, no dots; D is an arrow pointing down, fully shaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,43.4 54.4,43.4 54.4,34.6 72,50 54.4,65.4 54.4,56.6 28,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"20\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<text class=\"label\" x=\"50.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">A</text>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"166,56.6 139.6,56.6 139.6,65.4 122,50 139.6,34.6 139.6,43.4 166,43.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"144.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">B</text>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"216,43.4 242.4,43.4 242.4,34.6 260,50 242.4,65.4 242.4,56.6 216,56.6\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"238.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">C</text>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"338.6,28 338.6,54.4 347.4,54.4 332,72 316.6,54.4 325.4,54.4 325.4,28\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"332.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Figure B",
        "correct": false,
        "feedback": "Chose Figure B. Compared A with its neighbour B only and picked B. The two differ in dots, but B matches C and D, which both have no dots, so A is the tile that stands apart.",
        "misconceptionId": "G8-COMPARE:r9-A"
      },
      {
        "text": "Figure A",
        "correct": true,
        "feedback": "Correct. Only shape and dots count, so tiles B, C and D are all arrows with no dots, and tile A has a dot, so A was not cut from the pattern."
      },
      {
        "text": "Figure C",
        "correct": false,
        "feedback": "Chose Figure C. Picked the tile that is fully shaded. Shading is not part of the pattern, and C has no dots like B and D.",
        "misconceptionId": "G8-OTHER:r9-C"
      },
      {
        "text": "Figure D",
        "correct": false,
        "feedback": "Chose Figure D. Picked the last tile without comparing it with the others. Tile D has no dots like B and C, so it belongs to the pattern.",
        "misconceptionId": "G8-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the odd figure out when some differences are ignored.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:r9-A",
        "description": "Chose Figure B",
        "rootCause": "Values Not Actually Compared — Compared A with its neighbour B only and picked B.",
        "remediation": "The two differ in dots, but B matches C and D, which both have no dots, so A is the tile that stands apart."
      },
      {
        "misconceptionId": "G8-OTHER:r9-C",
        "description": "Chose Figure C",
        "rootCause": "Not Yet Grouped (Grade 8) — Picked the tile that is fully shaded.",
        "remediation": "Shading is not part of the pattern, and C has no dots like B and D."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r9-D",
        "description": "Chose Figure D",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the last tile without comparing it with the others.",
        "remediation": "Tile D has no dots like B and C, so it belongs to the pattern."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "In the figure, a card with a word on it faces a vertical mirror. In the mirror image, find the letter at the far right end and move it \\(2\\) places on in the alphabet. What is the new letter?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 70\" width=\"220\" height=\"70\" role=\"img\" aria-label=\"The letters PLANT in dot-matrix capitals, with a vertical mirror line standing to its right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"vertical\" data-show=\"object\">\n<title>The letters PLANT in dot-matrix capitals, with a vertical mirror line standing to its right.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"cell\" x=\"14.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"158.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"164.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"176.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"182.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"vertical\" x1=\"206\" y1=\"6\" x2=\"206\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Counting began on P itself as place \\(1\\), so the count ended at Q. Two places on from P are Q and then R, so R is the new letter.",
        "misconceptionId": "G8-COUNT:r10-A"
      },
      {
        "text": "\\(V\\)",
        "correct": false,
        "feedback": "Chose \\(V\\). Read the far left end of the image instead, which is T, so \\(V\\) came out after the shift. The image runs T, N, A, L, P, and its far right end is P.",
        "misconceptionId": "G8-WRONGOP:r10-B"
      },
      {
        "text": "R",
        "correct": true,
        "feedback": "Correct. The mirror reverses the order, so the image reads T, N, A, L, P, and the far right letter is P. Moving P \\(2\\) places on gives Q, R, so the new letter is R."
      },
      {
        "text": "U",
        "correct": false,
        "feedback": "Chose U. Used the \\(5\\) letters of the word as the size of the shift, so U came out. The stated shift is only \\(2\\), which from P reaches R.",
        "misconceptionId": "G8-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a letter of a mirror image.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r10-A",
        "description": "Chose Q",
        "rootCause": "Counting Off-By-One — Counting began on P itself as place \\(1\\), so the count ended at Q.",
        "remediation": "Two places on from P are Q and then R, so R is the new letter."
      },
      {
        "misconceptionId": "G8-WRONGOP:r10-B",
        "description": "Chose \\(V\\)",
        "rootCause": "Wrong Operation Substituted — Read the far left end of the image instead, which is T, so \\(V\\) came out after the shift.",
        "remediation": "The image runs T, N, A, L, P, and its far right end is P."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r10-D",
        "description": "Chose U",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the \\(5\\) letters of the word as the size of the shift, so U came out.",
        "remediation": "The stated shift is only \\(2\\), which from P reaches R."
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
  title: "Logical Reasoning — Speed & Strategy",
  subtitle: "Grade 8 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every logical reasoning cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. Some questions involve finding the first mistake in a worked solution. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. The timed block is a stretch: finishing every question in the time is not expected. A shift of 1 turns A into B, B into C and so on, and Z into A. Alphabet positions are A = 1 to Z = 26. North is up the page; turning right means turning 90 degrees clockwise from the way you face, and turning left means 90 degrees anticlockwise. In a row, places are counted from the left or from the right, and \"between\" does not count the two people named. Relations use only the usual words, such as father, uncle, cousin and niece. A mirror image is the left-right flip of a picture and a water image is its top-bottom flip. On a die, the six faces carry different labels, two opposite faces never show together, and pictures of a die are always of the same die. In a row of figures, every step changes in the same way. A pattern rule is named in the question or fixed by at least five terms. When a code gives the symbols new meanings, replace each symbol by what it now means and then work out the sum in the usual order: multiplication before addition and subtraction, otherwise from left to right. You do not need a calculator, and you may not use one. Some questions show a picture: read it carefully. A picture is drawn exactly as described, and each step in a row of figures changes in the same way.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
