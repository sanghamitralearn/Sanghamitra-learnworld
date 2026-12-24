// Logical Reasoning — Grade 8, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch23-logical-reasoning-level-1.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch23LogicalReasoningL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-23-logical-reasoning";
const CHAPTER_NAME = "Logical Reasoning";
const LEVEL = 1;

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
    "question": "Which letter is \\(3\\) places after K in the alphabet?",
    "options": [
      {
        "text": "H",
        "correct": false,
        "feedback": "Chose H. Counted \\(3\\) places back from K instead of on, which lands on H. Counting on from K gives L, M, N.",
        "misconceptionId": "G8-WORKBACK:w1-A"
      },
      {
        "text": "M",
        "correct": false,
        "feedback": "Chose M. Counted K itself as the first place, so three counts ended at M. The first place after K is L, so \\(3\\) places after K is N.",
        "misconceptionId": "G8-COUNT:w1-B"
      },
      {
        "text": "N",
        "correct": true,
        "feedback": "Correct. After K come L, M and N, so the letter \\(3\\) places after K is N."
      },
      {
        "text": "O",
        "correct": false,
        "feedback": "Chose O. Counted on \\(4\\) places, one too many, and reached O. After K come L, M and N, so the third place is N.",
        "misconceptionId": "G8-COUNT:w1-D"
      }
    ],
    "retryHint": "Say the letters after K aloud, one at a time, and stop when you have said three letters.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting on in the alphabet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w1-A",
        "description": "Chose H",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted \\(3\\) places back from K instead of on, which lands on H.",
        "remediation": "Counting on from K gives L, M, N."
      },
      {
        "misconceptionId": "G8-COUNT:w1-B",
        "description": "Chose M",
        "rootCause": "Counting Off-By-One — Counted K itself as the first place, so three counts ended at M.",
        "remediation": "The first place after K is L, so \\(3\\) places after K is N."
      },
      {
        "misconceptionId": "G8-COUNT:w1-D",
        "description": "Chose O",
        "rootCause": "Counting Off-By-One — Counted on \\(4\\) places, one too many, and reached O.",
        "remediation": "After K come L, M and N, so the third place is N."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "On a card, each letter moves \\(3\\) places on in the alphabet to make a code. What is the code of the word HOT?",
    "options": [
      {
        "text": "ELQ",
        "correct": false,
        "feedback": "Chose ELQ. Moved each letter \\(3\\) places back instead of on, so H went back to E, O to L and T to Q; the code moves letters on, so H becomes K, O becomes R and T becomes W.",
        "misconceptionId": "G8-WORKBACK:w2-A"
      },
      {
        "text": "KRW",
        "correct": true,
        "feedback": "Correct. H moves \\(3\\) places on to K, O moves \\(3\\) places on to R and T moves \\(3\\) places on to W, so HOT is coded KRW."
      },
      {
        "text": "KOT",
        "correct": false,
        "feedback": "Chose KOT. Changed only the first letter, moving H on to K and leaving O and T as they were; every letter moves \\(3\\) places on, so O becomes R and T becomes W.",
        "misconceptionId": "G8-INCOMPLETE:w2-C"
      },
      {
        "text": "JQV",
        "correct": false,
        "feedback": "Chose JQV. Counted the starting letter as the first place, so each letter moved only \\(2\\) places on; H moves \\(3\\) places on to K, not to J, and O moves on to R, not to Q.",
        "misconceptionId": "G8-WORKBACK:w2-D"
      }
    ],
    "retryHint": "Take the letters one at a time; for each, count on the stated number of places in the alphabet and write the letter you land on.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers letter-shift codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w2-A",
        "description": "Chose ELQ",
        "rootCause": "Inverse Operation Not Used When Working Back — Moved each letter \\(3\\) places back instead of on, so H went back to E, O to L and T to Q; the code moves letters on, so H becomes K, O becomes R and T becomes W.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w2-C",
        "description": "Chose KOT",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed only the first letter, moving H on to K and leaving O and T as they were; every letter moves \\(3\\) places on, so O becomes R and T becomes W.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-WORKBACK:w2-D",
        "description": "Chose JQV",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted the starting letter as the first place, so each letter moved only \\(2\\) places on; H moves \\(3\\) places on to K, not to J, and O moves on to R, not to Q.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "L is a woman. Read the statement. What is L to K? Given: K is the son of L.",
    "options": [
      {
        "text": "mother",
        "correct": true,
        "feedback": "Correct. K is the son of L, so L is the parent of K, and L is a woman, so L is the mother of K."
      },
      {
        "text": "father",
        "correct": false,
        "feedback": "Chose father. Gave the word for a man, although the stem says L is a woman. K is the son of L, so L is the parent of K.",
        "misconceptionId": "G8-OTHER:w3-B"
      },
      {
        "text": "sister",
        "correct": false,
        "feedback": "Chose sister. Placed L beside K in the same generation. A son is one generation below the parent, so L is not a sister of K.",
        "misconceptionId": "G8-OTHER:w3-C"
      },
      {
        "text": "daughter",
        "correct": false,
        "feedback": "Chose daughter. Swapped the two people and treated L as the child. K is the son of L, so L is above K, not below.",
        "misconceptionId": "G8-SWAP:w3-D"
      }
    ],
    "retryHint": "Think about the words for a woman and a man who have a child, and about who is the child in the statement.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w3-B",
        "description": "Chose father",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the word for a man, although the stem says L is a woman.",
        "remediation": "K is the son of L, so L is the parent of K."
      },
      {
        "misconceptionId": "G8-OTHER:w3-C",
        "description": "Chose sister",
        "rootCause": "Not Yet Grouped (Grade 8) — Placed L beside K in the same generation.",
        "remediation": "A son is one generation below the parent, so L is not a sister of K."
      },
      {
        "misconceptionId": "G8-SWAP:w3-D",
        "description": "Chose daughter",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two people and treated L as the child.",
        "remediation": "K is the son of L, so L is above K, not below."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "The last card in this row has not been drawn yet. Which description fits it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is a circle, unshaded, 1 dot (top left); figure 2 is a circle, unshaded, 2 dots (top left, top right); figure 3 is a circle, unshaded, 3 dots (top left, top right, bottom right); figure 4 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is a circle, unshaded, 1 dot (top left); figure 2 is a circle, unshaded, 2 dots (top left, top right); figure 3 is a circle, unshaded, 3 dots (top left, top right, bottom right); figure 4 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"50\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"dot\" cx=\"20\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"144\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"3\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"238\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"dot\" cx=\"208\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"268\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"268\" cy=\"80\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-mark=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"332.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "a circle with \\(1\\) dot (top left)",
        "correct": false,
        "feedback": "Chose a circle with \\(1\\) dot (top left). Gave the first card of the row, with \\(1\\) dot, instead of carrying on from the last card. The next card has \\(3 + 1 = 4\\) dots.",
        "misconceptionId": "G8-WRONGOP:w4-A"
      },
      {
        "text": "a circle with \\(3\\) dots (top left, top right, bottom right)",
        "correct": false,
        "feedback": "Chose a circle with \\(3\\) dots (top left, top right, bottom right). Gave the last card again, so no dot was added. The row grows by one dot each time, so the next card has \\(3 + 1 = 4\\) dots.",
        "misconceptionId": "G8-WORKBACK:w4-B"
      },
      {
        "text": "a circle with \\(2\\) dots (top left, top right)",
        "correct": false,
        "feedback": "Chose a circle with \\(2\\) dots (top left, top right). Took a dot away from the last card, \\(3 − 1 = 2\\), when the row adds one each time. The next card has \\(3 + 1 = 4\\) dots.",
        "misconceptionId": "G8-WRONGOP:w4-C"
      },
      {
        "text": "a circle with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "correct": true,
        "feedback": "Correct. The cards have \\(1\\), \\(2\\) and \\(3\\) dots, one more each time, so the next card has \\(3 + 1 = 4\\) dots, one in every corner."
      }
    ],
    "retryHint": "Count the dots on each card from the left and say how many more each card has than the one before.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w4-A",
        "description": "Chose a circle with \\(1\\) dot (top left)",
        "rootCause": "Wrong Operation Substituted — Gave the first card of the row, with \\(1\\) dot, instead of carrying on from the last card.",
        "remediation": "The next card has \\(3 + 1 = 4\\) dots."
      },
      {
        "misconceptionId": "G8-WORKBACK:w4-B",
        "description": "Chose a circle with \\(3\\) dots (top left, top right, bottom right)",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the last card again, so no dot was added.",
        "remediation": "The row grows by one dot each time, so the next card has \\(3 + 1 = 4\\) dots."
      },
      {
        "misconceptionId": "G8-WRONGOP:w4-C",
        "description": "Chose a circle with \\(2\\) dots (top left, top right)",
        "rootCause": "Wrong Operation Substituted — Took a dot away from the last card, \\(3 − 1 = 2\\), when the row adds one each time.",
        "remediation": "The next card has \\(3 + 1 = 4\\) dots."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "In the figure, which letter can be seen in both views of the die?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 130\" width=\"222\" height=\"130\" role=\"img\" aria-label=\"2 views of the same die, each showing three faces that meet at one corner: view 1 shows K on the top, L on the front and M on the right; view 2 shows K on the top, P on the front and R on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>2 views of the same die, each showing three faces that meet at one corner: view 1 shows K on the top, L on the front and M on the right; view 2 shows K on the top, P on the front and R on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"K\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">K</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"L\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">L</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"M\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">M</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"K\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">K</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"P\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"R\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "L",
        "correct": false,
        "feedback": "Chose L. Named L, which is drawn only in the first view. The letter wanted is drawn in the second view as well.",
        "misconceptionId": "G8-INCOMPLETE:w5-A"
      },
      {
        "text": "K",
        "correct": true,
        "feedback": "Correct. K is drawn in the first view and in the second view, and no other letter appears in both."
      },
      {
        "text": "P",
        "correct": false,
        "feedback": "Chose P. Named P, which is drawn only in the second view. The letter wanted is drawn in the first view as well.",
        "misconceptionId": "G8-INCOMPLETE:w5-C"
      },
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Named R, which is drawn only in the second view. The letter wanted is drawn in the first view as well.",
        "misconceptionId": "G8-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "List the three letters of the first view, then the three of the second view, and see which one is on both lists.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers reading the faces of a die.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w5-A",
        "description": "Chose L",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named L, which is drawn only in the first view.",
        "remediation": "The letter wanted is drawn in the second view as well."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w5-C",
        "description": "Chose P",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named P, which is drawn only in the second view.",
        "remediation": "The letter wanted is drawn in the first view as well."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w5-D",
        "description": "Chose R",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named R, which is drawn only in the second view.",
        "remediation": "The letter wanted is drawn in the first view as well."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A code writes each letter as its place in the alphabet, with A as \\(1\\). What number does the letter K give?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Counted A as \\(0\\), so K came out as \\(10\\). A is \\(1\\), which makes K the 11th letter and the number \\(11\\).",
        "misconceptionId": "G8-COUNT:w6-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Counted one letter too far, reaching L, which is \\(12\\). The letter K is the 11th letter, so it gives \\(11\\).",
        "misconceptionId": "G8-COUNT:w6-B"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. K is the 11th letter, counting A, B, C, D, E, F, G, H, I, J, K, so the letter K gives \\(11\\)."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Counted from the Z end of the alphabet, where K is 16th from the end. The code counts from A, so K gives \\(11\\).",
        "misconceptionId": "G8-COUNT:w6-D"
      }
    ],
    "retryHint": "Count the letters from A as \\(1\\), \\(2\\), \\(3\\) and so on until you reach K.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers number-for-letter codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w6-A",
        "description": "Chose \\(10\\)",
        "rootCause": "Counting Off-By-One — Counted A as \\(0\\), so K came out as \\(10\\).",
        "remediation": "A is \\(1\\), which makes K the 11th letter and the number \\(11\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w6-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Counting Off-By-One — Counted one letter too far, reaching L, which is \\(12\\).",
        "remediation": "The letter K is the 11th letter, so it gives \\(11\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w6-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Counting Off-By-One — Counted from the Z end of the alphabet, where K is 16th from the end.",
        "remediation": "The code counts from A, so K gives \\(11\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "A pupil starts with \\(6\\) and doubles the number three times in a row. What number does the pupil reach?",
    "options": [
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). Doubled four times, \\(6 × 2 × 2 × 2 × 2 = 96\\), one doubling too many. Three doublings give \\(6\\), \\(12\\), \\(24\\), \\(48\\).",
        "misconceptionId": "G8-WRONGOP:w7-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Multiplied by \\(3\\), the number of doublings, \\(6 × 3 = 18\\), instead of doubling three times. Doubling three times gives \\(6\\), \\(12\\), \\(24\\), \\(48\\).",
        "misconceptionId": "G8-OPSWAP:w7-B"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Doubled only twice, \\(6 × 2 × 2 = 24\\), one doubling short. The third doubling gives \\(24 × 2 = 48\\).",
        "misconceptionId": "G8-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. Doubling three times gives \\(6 × 2 = 12\\), then \\(12 × 2 = 24\\), then \\(24 × 2 = 48\\)."
      }
    ],
    "retryHint": "Write the number after each doubling on its own line, and stop when you have written three lines.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a number that doubles again and again.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w7-A",
        "description": "Chose \\(96\\)",
        "rootCause": "Wrong Operation Substituted — Doubled four times, \\(6 × 2 × 2 × 2 × 2 = 96\\), one doubling too many.",
        "remediation": "Three doublings give \\(6\\), \\(12\\), \\(24\\), \\(48\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w7-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(3\\), the number of doublings, \\(6 × 3 = 18\\), instead of doubling three times.",
        "remediation": "Doubling three times gives \\(6\\), \\(12\\), \\(24\\), \\(48\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w7-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled only twice, \\(6 × 2 × 2 = 24\\), one doubling short.",
        "remediation": "The third doubling gives \\(24 × 2 = 48\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, one tile in a short row is hidden by a question mark. Which tile is it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is a triangle pointing right, unshaded, no dots; figure 2 is a triangle pointing right, with its top half shaded, no dots; figure 3 is a triangle pointing right, fully shaded, no dots; figure 4 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is a triangle pointing right, unshaded, no dots; figure 2 is a triangle pointing right, with its top half shaded, no dots; figure 3 is a triangle pointing right, fully shaded, no dots; figure 4 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"triangle\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"72,50 32.4,72 32.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"triangle\" data-rot=\"1\" data-dots=\"0\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"half\" points=\"166,50 166,50 126.4,50 126.4,28\" fill=\"#1f2937\" stroke=\"none\"/>\n<polygon class=\"body\" points=\"166,50 126.4,72 126.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"triangle\" data-rot=\"1\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"260,50 220.4,72 220.4,28\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-mark=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"332.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded triangle pointing right",
        "correct": true,
        "feedback": "Correct. The shading goes none, half, full, so it moves on one place each step and starts again with no shading."
      },
      {
        "text": "a fully shaded triangle pointing right",
        "correct": false,
        "feedback": "Chose a fully shaded triangle pointing right. Gave the last tile again, fully shaded. The shading changes at every step, and after full it starts again with none.",
        "misconceptionId": "G8-WORKBACK:w8-B"
      },
      {
        "text": "a triangle pointing right, top half shaded",
        "correct": false,
        "feedback": "Chose a triangle pointing right, top half shaded. Ran the shading backwards from full to half. The row goes none, half, full, so after full comes none again.",
        "misconceptionId": "G8-CLUEREV:w8-C"
      },
      {
        "text": "an unshaded triangle pointing up",
        "correct": false,
        "feedback": "Chose an unshaded triangle pointing up. Gave the right shading but drew the triangle pointing up. Every tile in the row points right, so the next tile points right too.",
        "misconceptionId": "G8-OTHER:w8-D"
      }
    ],
    "retryHint": "Say how much of each tile is shaded, from the left, and how that changes from one tile to the next.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:w8-B",
        "description": "Chose a fully shaded triangle pointing right",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the last tile again, fully shaded.",
        "remediation": "The shading changes at every step, and after full it starts again with none."
      },
      {
        "misconceptionId": "G8-CLUEREV:w8-C",
        "description": "Chose a triangle pointing right, top half shaded",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Ran the shading backwards from full to half.",
        "remediation": "The row goes none, half, full, so after full comes none again."
      },
      {
        "misconceptionId": "G8-OTHER:w8-D",
        "description": "Chose an unshaded triangle pointing up",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the right shading but drew the triangle pointing up.",
        "remediation": "Every tile in the row points right, so the next tile points right too."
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
    "question": "The terms of a series go up by the same amount each time. What is the next term? Terms: \\(46\\), \\(51\\), \\(56\\), \\(61\\)",
    "options": [
      {
        "text": "\\(71\\)",
        "correct": false,
        "feedback": "Chose \\(71\\). Added the gap twice to the last term, \\(61 + 5 + 5 = 71\\). The gap is added once, so the next term is \\(61 + 5 = 66\\).",
        "misconceptionId": "G8-RULE:d1-A"
      },
      {
        "text": "\\(66\\)",
        "correct": true,
        "feedback": "Correct. The gap is \\(51 − 46 = 5\\), so the next term is \\(61 + 5 = 66\\)."
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). Added \\(4\\), the number of terms shown, to the last term, \\(61 + 4 = 65\\). The amount to add is the gap, \\(5\\), so the next term is \\(66\\).",
        "misconceptionId": "G8-RULE:d1-C"
      },
      {
        "text": "\\(76\\)",
        "correct": false,
        "feedback": "Chose \\(76\\). Took the gap across the whole list, \\(61 − 46 = 15\\), and added it once, \\(61 + 15 = 76\\). The gap is the difference of neighbouring terms, \\(5\\), so the next term is \\(66\\).",
        "misconceptionId": "G8-RULE:d1-D"
      }
    ],
    "backward": "Stage 9 Chapter 9, term-to-term rules and the nth term of a linear sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RULE:d1-A",
        "description": "Chose \\(71\\)",
        "rootCause": "Sequence Rule Misread — Added the gap twice to the last term, \\(61 + 5 + 5 = 71\\).",
        "remediation": "The gap is added once, so the next term is \\(61 + 5 = 66\\)."
      },
      {
        "misconceptionId": "G8-RULE:d1-C",
        "description": "Chose \\(65\\)",
        "rootCause": "Sequence Rule Misread — Added \\(4\\), the number of terms shown, to the last term, \\(61 + 4 = 65\\).",
        "remediation": "The amount to add is the gap, \\(5\\), so the next term is \\(66\\)."
      },
      {
        "misconceptionId": "G8-RULE:d1-D",
        "description": "Chose \\(76\\)",
        "rootCause": "Sequence Rule Misread — Took the gap across the whole list, \\(61 − 46 = 15\\), and added it once, \\(61 + 15 = 76\\).",
        "remediation": "The gap is the difference of neighbouring terms, \\(5\\), so the next term is \\(66\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A message uses a code in which each letter moves \\(2\\) places on in the alphabet. How is the word LOST written in this code?",
    "options": [
      {
        "text": "ORVW",
        "correct": false,
        "feedback": "Chose ORVW. Counted both the starting letter and the landing letter, so each letter moved \\(3\\) places on; L moves only \\(2\\) places on, to N and not to O, and O moves on to Q, not to R.",
        "misconceptionId": "G8-OVERLAP:d2-A"
      },
      {
        "text": "MPTU",
        "correct": false,
        "feedback": "Chose MPTU. Counted the starting letter as the first place, so each letter moved only \\(1\\) place on; L moves \\(2\\) places on to N, not to M, and O moves on to Q, not to P.",
        "misconceptionId": "G8-WORKBACK:d2-B"
      },
      {
        "text": "NOST",
        "correct": false,
        "feedback": "Chose NOST. Moved only the first letter, turning L into N and leaving O, S and T as they were; every letter moves \\(2\\) places on, so O becomes Q, S becomes U and T becomes \\(V\\).",
        "misconceptionId": "G8-INCOMPLETE:d2-C"
      },
      {
        "text": "NQUV",
        "correct": true,
        "feedback": "Correct. L moves \\(2\\) places on to N, O to Q, S to U and T to \\(V\\), so LOST is written NQUV."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers letter-shift codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d2-A",
        "description": "Chose ORVW",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted both the starting letter and the landing letter, so each letter moved \\(3\\) places on; L moves only \\(2\\) places on, to N and not to O, and O moves on to Q, not to R.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-WORKBACK:d2-B",
        "description": "Chose MPTU",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted the starting letter as the first place, so each letter moved only \\(1\\) place on; L moves \\(2\\) places on to N, not to M, and O moves on to Q, not to P.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d2-C",
        "description": "Chose NOST",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Moved only the first letter, turning L into N and leaving O, S and T as they were; every letter moves \\(2\\) places on, so O becomes Q, S becomes U and T becomes \\(V\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Read the two statements. How is M related to P? Given: M is the sister of N. Given: N is the father of P.",
    "options": [
      {
        "text": "uncle",
        "correct": false,
        "feedback": "Chose uncle. Gave the male word for a parent's brother and passed over that M is a sister, a woman. The sister of P's father is an aunt.",
        "misconceptionId": "G8-OTHER:d3-A"
      },
      {
        "text": "niece",
        "correct": false,
        "feedback": "Chose niece. Swapped the two people and gave P's relation to M. P is the child of M's brother N, so P is M's niece or nephew, but the question asks for M's relation to P.",
        "misconceptionId": "G8-SWAP:d3-B"
      },
      {
        "text": "aunt",
        "correct": true,
        "feedback": "Correct. N is the father of P, and M is the sister of N, so M is the sister of P's father, which makes M the aunt of P."
      },
      {
        "text": "mother",
        "correct": false,
        "feedback": "Chose mother. Put M in the parent's place, as if M were P's parent. M is the sister of P's father N, so M is in N's generation, one above P, and is not a parent.",
        "misconceptionId": "G8-OTHER:d3-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d3-A",
        "description": "Chose uncle",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the male word for a parent's brother and passed over that M is a sister, a woman.",
        "remediation": "The sister of P's father is an aunt."
      },
      {
        "misconceptionId": "G8-SWAP:d3-B",
        "description": "Chose niece",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two people and gave P's relation to M.",
        "remediation": "P is the child of M's brother N, so P is M's niece or nephew, but the question asks for M's relation to P."
      },
      {
        "misconceptionId": "G8-OTHER:d3-D",
        "description": "Chose mother",
        "rootCause": "Not Yet Grouped (Grade 8) — Put M in the parent's place, as if M were P's parent.",
        "remediation": "M is the sister of P's father N, so M is in N's generation, one above P, and is not a parent."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "The row of stickers in the figure changes in the same way at every step. Which sticker goes at the question mark?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 570 100\" width=\"570\" height=\"100\" role=\"img\" aria-label=\"A row of 6 figures, from left to right: figure 1 is an L-shape with its corner at the bottom left, unshaded, no dots; figure 2 is an L-shape with its corner at the top left, unshaded, no dots; figure 3 is an L-shape with its corner at the top right, unshaded, no dots; figure 4 is an L-shape with its corner at the bottom right, unshaded, no dots; figure 5 is an L-shape with its corner at the bottom left, unshaded, no dots; figure 6 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 6 figures, from left to right: figure 1 is an L-shape with its corner at the bottom left, unshaded, no dots; figure 2 is an L-shape with its corner at the top left, unshaded, no dots; figure 3 is an L-shape with its corner at the top right, unshaded, no dots; figure 4 is an L-shape with its corner at the bottom right, unshaded, no dots; figure 5 is an L-shape with its corner at the bottom left, unshaded, no dots; figure 6 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"L\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,28 45.6,28 45.6,54.4 72,54.4 72,72 28,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"L\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"166,28 166,45.6 139.6,45.6 139.6,72 122,72 122,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"L\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"260,72 242.4,72 242.4,45.6 216,45.6 216,28 260,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"L\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"310,72 310,54.4 336.4,54.4 336.4,28 354,28 354,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"L\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"404,28 421.6,28 421.6,54.4 448,54.4 448,72 404,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"5\" data-mark=\"1\">\n<rect class=\"frame\" x=\"478\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"520.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded L-shape with its corner at the top left",
        "correct": true,
        "feedback": "Correct. Each sticker is the one before turned a quarter turn clockwise, and the corner moves bottom left, top left, top right, bottom right, bottom left, so the next corner is at the top left."
      },
      {
        "text": "an unshaded L-shape with its corner at the bottom left",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the bottom left. Gave the last sticker again, with the corner at the bottom left. Every step is a quarter turn clockwise, so the corner moves on to the top left.",
        "misconceptionId": "G8-WORKBACK:d4-B"
      },
      {
        "text": "an unshaded L-shape with its corner at the bottom right",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the bottom right. Turned the last sticker a quarter turn anticlockwise, so the corner went to the bottom right. The row turns clockwise, so the corner moves on to the top left.",
        "misconceptionId": "G8-ROTATE:d4-C"
      },
      {
        "text": "an unshaded L-shape with its corner at the top right",
        "correct": false,
        "feedback": "Chose an unshaded L-shape with its corner at the top right. Turned the last sticker a half turn, so the corner went to the top right. Each step is only a quarter turn, so the corner moves on to the top left.",
        "misconceptionId": "G8-ROTATE:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d4-B",
        "description": "Chose an unshaded L-shape with its corner at the bottom left",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the last sticker again, with the corner at the bottom left.",
        "remediation": "Every step is a quarter turn clockwise, so the corner moves on to the top left."
      },
      {
        "misconceptionId": "G8-ROTATE:d4-C",
        "description": "Chose an unshaded L-shape with its corner at the bottom right",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the last sticker a quarter turn anticlockwise, so the corner went to the bottom right.",
        "remediation": "The row turns clockwise, so the corner moves on to the top left."
      },
      {
        "misconceptionId": "G8-ROTATE:d4-D",
        "description": "Chose an unshaded L-shape with its corner at the top right",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the last sticker a half turn, so the corner went to the top right.",
        "remediation": "Each step is only a quarter turn, so the corner moves on to the top left."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "A word on a card is held up to a vertical mirror. Which panel in the figure shows the word as the mirror shows it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352 194\" width=\"352\" height=\"194\" role=\"img\" aria-label=\"4 separate panels labelled A to D, each a dot-matrix picture of the letters KING in dot-matrix capitals, shown in different orientations.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror_options\" data-pitch=\"6\" data-n=\"4\">\n<title>4 separate panels labelled A to D, each a dot-matrix picture of the letters KING in dot-matrix capitals, shown in different orientations.</title>\n<g class=\"option\" data-i=\"0\" data-x=\"22\" data-y=\"22\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"14\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"91\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">A</text>\n<g class=\"option\" data-i=\"1\" data-x=\"192\" data-y=\"22\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"184\" y=\"14\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"261\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">B</text>\n<g class=\"option\" data-i=\"2\" data-x=\"22\" data-y=\"108\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"100\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"91\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">C</text>\n<g class=\"option\" data-i=\"3\" data-x=\"192\" data-y=\"108\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"184\" y=\"100\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"261\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Panel A",
        "correct": false,
        "feedback": "Chose Panel A. Here the word is turned half a turn, which is a rotation, and a mirror never turns a word upside down. The panel that matches the flip is Panel D.",
        "misconceptionId": "G8-CLUEREV:d5-A"
      },
      {
        "text": "Panel B",
        "correct": false,
        "feedback": "Chose Panel B. Here the word is just as it is written, as if the mirror had changed nothing. The panel that matches the flip is Panel D.",
        "misconceptionId": "G8-REFLECT:d5-B"
      },
      {
        "text": "Panel C",
        "correct": false,
        "feedback": "Chose Panel C. Here the top and bottom of the word are swapped, which is what water does and not what a vertical mirror does. The panel that matches the flip is Panel D.",
        "misconceptionId": "G8-SWAP:d5-C"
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
        "misconceptionId": "G8-CLUEREV:d5-A",
        "description": "Chose Panel A",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Here the word is turned half a turn, which is a rotation, and a mirror never turns a word upside down.",
        "remediation": "The panel that matches the flip is Panel D."
      },
      {
        "misconceptionId": "G8-REFLECT:d5-B",
        "description": "Chose Panel B",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Here the word is just as it is written, as if the mirror had changed nothing.",
        "remediation": "The panel that matches the flip is Panel D."
      },
      {
        "misconceptionId": "G8-SWAP:d5-C",
        "description": "Chose Panel C",
        "rootCause": "Values Swapped (Order Confused) — Here the top and bottom of the word are swapped, which is what water does and not what a vertical mirror does.",
        "remediation": "The panel that matches the flip is Panel D."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The letters GIKMO are written in the code below, and their numbers go up by the same amount each time. What number comes next? Code: each letter is written as its place in the alphabet, with A as \\(1\\)",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Stopped after the first idea and gave the last coded number, \\(15\\), which is the 5th number. The series goes on: \\(15 + 2 = 17\\).",
        "misconceptionId": "G8-OTHER:d6-A"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. The code gives \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\), which go up by \\(2\\) each time, so the next number is \\(15 + 2 = 17\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Gave the place of the next number instead of its value: it is the 6th number, but the question asks for its value, \\(15 + 2 = 17\\).",
        "misconceptionId": "G8-WRONGQ:d6-C"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Took the next letter of the alphabet after O, which is P and gives \\(16\\). The next number follows the series, which adds \\(2\\), so it is \\(15 + 2 = 17\\).",
        "misconceptionId": "G8-WRONGOP:d6-D"
      }
    ],
    "backward": "Earlier in this chapter a number-for-letter code and an adding series were each met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers number-for-letter codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d6-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Stopped after the first idea and gave the last coded number, \\(15\\), which is the 5th number.",
        "remediation": "The series goes on: \\(15 + 2 = 17\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d6-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Value Reported — Gave the place of the next number instead of its value: it is the 6th number, but the question asks for its value, \\(15 + 2 = 17\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-WRONGOP:d6-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Took the next letter of the alphabet after O, which is P and gives \\(16\\).",
        "remediation": "The next number follows the series, which adds \\(2\\), so it is \\(15 + 2 = 17\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "The terms of a series are multiplied by the same number each time. What is the next term? Terms: \\(2\\), \\(6\\), \\(18\\), \\(54\\)",
    "options": [
      {
        "text": "\\(162\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(3\\) times the one before, \\(6 ÷ 2 = 3\\), so the next term is \\(54 × 3 = 162\\)."
      },
      {
        "text": "\\(486\\)",
        "correct": false,
        "feedback": "Chose \\(486\\). Applied the multiplier twice, \\(54 × 3 × 3 = 486\\). The multiplier is used once for the next term, \\(54 × 3 = 162\\).",
        "misconceptionId": "G8-DOUBLE:d7-B"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Added the last gap, \\(54 − 18 = 36\\), to the last term, \\(54 + 36 = 90\\). The series multiplies, so the next term is \\(54 × 3 = 162\\).",
        "misconceptionId": "G8-RULE:d7-C"
      },
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). Took the first gap, \\(6 − 2 = 4\\), as the multiplier and worked out \\(54 × 4 = 216\\). The multiplier is the ratio of neighbouring terms, \\(6 ÷ 2 = 3\\), so the next term is \\(162\\).",
        "misconceptionId": "G8-RULE:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a series that multiplies by the same number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DOUBLE:d7-B",
        "description": "Chose \\(486\\)",
        "rootCause": "Number Counted Twice or Left Out — Applied the multiplier twice, \\(54 × 3 × 3 = 486\\).",
        "remediation": "The multiplier is used once for the next term, \\(54 × 3 = 162\\)."
      },
      {
        "misconceptionId": "G8-RULE:d7-C",
        "description": "Chose \\(90\\)",
        "rootCause": "Sequence Rule Misread — Added the last gap, \\(54 − 18 = 36\\), to the last term, \\(54 + 36 = 90\\).",
        "remediation": "The series multiplies, so the next term is \\(54 × 3 = 162\\)."
      },
      {
        "misconceptionId": "G8-RULE:d7-D",
        "description": "Chose \\(216\\)",
        "rootCause": "Sequence Rule Misread — Took the first gap, \\(6 − 2 = 4\\), as the multiplier and worked out \\(54 × 4 = 216\\).",
        "remediation": "The multiplier is the ratio of neighbouring terms, \\(6 ÷ 2 = 3\\), so the next term is \\(162\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A card writes each letter of a word as its place in the alphabet, with hyphens between the numbers. How is the word DOME written?",
    "options": [
      {
        "text": "\\(3\\)-\\(14\\)-\\(12\\)-\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(3\\)-\\(14\\)-\\(12\\)-\\(4\\). Started the count at A as \\(0\\), so every number came out \\(1\\) too small; A is the 1st letter, which makes D the 4th, not the 3rd, and O the 15th, not the 14th.",
        "misconceptionId": "G8-OTHER:d8-A"
      },
      {
        "text": "\\(23\\)-\\(12\\)-\\(14\\)-\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(23\\)-\\(12\\)-\\(14\\)-\\(22\\). Counted each place from the Z end of the alphabet, so D became \\(23\\); the count starts at A as \\(1\\), which makes D the 4th letter and O the 15th.",
        "misconceptionId": "G8-COUNT:d8-B"
      },
      {
        "text": "\\(4\\)-\\(15\\)-\\(13\\)-\\(5\\)",
        "correct": true,
        "feedback": "Correct. D is the 4th letter, O the 15th, M the 13th and E the 5th, so DOME is written \\(4\\)-\\(15\\)-\\(13\\)-\\(5\\)."
      },
      {
        "text": "\\(5\\)-\\(13\\)-\\(15\\)-\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(5\\)-\\(13\\)-\\(15\\)-\\(4\\). Wrote the numbers starting from the last letter of the word, so E came first; the numbers follow the order of the letters D, O, M, E, which gives \\(4\\)-\\(15\\)-\\(13\\)-\\(5\\).",
        "misconceptionId": "G8-ORDERROT:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers number-for-letter codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d8-A",
        "description": "Chose \\(3\\)-\\(14\\)-\\(12\\)-\\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Started the count at A as \\(0\\), so every number came out \\(1\\) too small; A is the 1st letter, which makes D the 4th, not the 3rd, and O the 15th, not the 14th.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-COUNT:d8-B",
        "description": "Chose \\(23\\)-\\(12\\)-\\(14\\)-\\(22\\)",
        "rootCause": "Counting Off-By-One — Counted each place from the Z end of the alphabet, so D became \\(23\\); the count starts at A as \\(1\\), which makes D the 4th letter and O the 15th.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-ORDERROT:d8-D",
        "description": "Chose \\(5\\)-\\(13\\)-\\(15\\)-\\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Wrote the numbers starting from the last letter of the word, so E came first; the numbers follow the order of the letters D, O, M, E, which gives \\(4\\)-\\(15\\)-\\(13\\)-\\(5\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "A walker faces East. The walker turns right, then turns left, then turns left. Which way does the walker face now?",
    "options": [
      {
        "text": "South",
        "correct": false,
        "feedback": "Chose South. Took each turn the other way round, reading right as left and left as right, so East turns left to North, right to East, right to South. A right turn is clockwise and a left turn is anticlockwise.",
        "misconceptionId": "G8-SWAP:d9-A"
      },
      {
        "text": "East",
        "correct": false,
        "feedback": "Chose East. Left out the last turn, so the walker stops after turning right to South and left back to East. The third turn, left, then turns East to North.",
        "misconceptionId": "G8-WORKBACK:d9-B"
      },
      {
        "text": "North",
        "correct": true,
        "feedback": "Correct. East turns right to South, South turns left to East, and East turns left to North."
      },
      {
        "text": "West",
        "correct": false,
        "feedback": "Chose West. Read the last turn, left, as the compass direction West. A turn is a quarter turn from the way the walker already faces, and left from East is North.",
        "misconceptionId": "G8-ATLEAST:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers direction sense.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d9-A",
        "description": "Chose South",
        "rootCause": "Values Swapped (Order Confused) — Took each turn the other way round, reading right as left and left as right, so East turns left to North, right to East, right to South.",
        "remediation": "A right turn is clockwise and a left turn is anticlockwise."
      },
      {
        "misconceptionId": "G8-WORKBACK:d9-B",
        "description": "Chose East",
        "rootCause": "Inverse Operation Not Used When Working Back — Left out the last turn, so the walker stops after turning right to South and left back to East.",
        "remediation": "The third turn, left, then turns East to North."
      },
      {
        "misconceptionId": "G8-ATLEAST:d9-D",
        "description": "Chose West",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read the last turn, left, as the compass direction West.",
        "remediation": "A turn is a quarter turn from the way the walker already faces, and left from East is North."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, badges gain dots in the same way, each new dot going to the next corner clockwise. Which badge goes at the question mark?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 100\" width=\"382\" height=\"100\" role=\"img\" aria-label=\"A row of 4 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing right, unshaded, 1 dot (top left); figure 3 is an arrow pointing right, unshaded, 2 dots (top left, top right); figure 4 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 4 figures, from left to right: figure 1 is an arrow pointing right, unshaded, no dots; figure 2 is an arrow pointing right, unshaded, 1 dot (top left); figure 3 is an arrow pointing right, unshaded, 2 dots (top left, top right); figure 4 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,43.4 54.4,43.4 54.4,34.6 72,50 54.4,65.4 54.4,56.6 28,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"1\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"122,43.4 148.4,43.4 148.4,34.6 166,50 148.4,65.4 148.4,56.6 122,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"114\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"2\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"216,43.4 242.4,43.4 242.4,34.6 260,50 242.4,65.4 242.4,56.6 216,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<circle class=\"dot\" cx=\"208\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n<circle class=\"dot\" cx=\"268\" cy=\"20\" r=\"3.6\" fill=\"#1f2937\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-mark=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"332.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an arrow pointing right with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "correct": false,
        "feedback": "Chose an arrow pointing right with \\(4\\) dots (top left, top right, bottom right, bottom left). Added two dots to the last badge, \\(2 + 2 = 4\\), which is one dot too many. The row grows by one dot each time, so \\(2 + 1 = 3\\) dots.",
        "misconceptionId": "G8-OTHER:d10-A"
      },
      {
        "text": "an arrow pointing right with \\(1\\) dot (top left)",
        "correct": false,
        "feedback": "Chose an arrow pointing right with \\(1\\) dot (top left). Took a dot away from the last badge, \\(2 − 1 = 1\\), when the row adds a dot each time. The next badge has \\(2 + 1 = 3\\) dots.",
        "misconceptionId": "G8-WRONGOP:d10-B"
      },
      {
        "text": "an arrow pointing right with \\(3\\) dots (top left, top right, bottom left)",
        "correct": false,
        "feedback": "Chose an arrow pointing right with \\(3\\) dots (top left, top right, bottom left). Put the third dot in the bottom left corner. The corners fill in the order top left, top right, bottom right, so the third dot goes bottom right.",
        "misconceptionId": "G8-CONGRUENT:d10-C"
      },
      {
        "text": "an arrow pointing right with \\(3\\) dots (top left, top right, bottom right)",
        "correct": true,
        "feedback": "Correct. The badges have \\(0\\), \\(1\\) and \\(2\\) dots, one more each time, and the dots fill the corners in the order top left, top right, bottom right, so the next badge has \\(3\\) dots."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d10-A",
        "description": "Chose an arrow pointing right with \\(4\\) dots (top left, top right, bottom right, bottom left)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added two dots to the last badge, \\(2 + 2 = 4\\), which is one dot too many.",
        "remediation": "The row grows by one dot each time, so \\(2 + 1 = 3\\) dots."
      },
      {
        "misconceptionId": "G8-WRONGOP:d10-B",
        "description": "Chose an arrow pointing right with \\(1\\) dot (top left)",
        "rootCause": "Wrong Operation Substituted — Took a dot away from the last badge, \\(2 − 1 = 1\\), when the row adds a dot each time.",
        "remediation": "The next badge has \\(2 + 1 = 3\\) dots."
      },
      {
        "misconceptionId": "G8-CONGRUENT:d10-C",
        "description": "Chose an arrow pointing right with \\(3\\) dots (top left, top right, bottom left)",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Put the third dot in the bottom left corner.",
        "remediation": "The corners fill in the order top left, top right, bottom right, so the third dot goes bottom right."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "A word is written on a wall above still water that shows the word below it. Which panel in the figure shows what the water shows?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352 194\" width=\"352\" height=\"194\" role=\"img\" aria-label=\"4 separate panels labelled A to D, each a dot-matrix picture of the letters FLAG in dot-matrix capitals, shown in different orientations.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror_options\" data-pitch=\"6\" data-n=\"4\">\n<title>4 separate panels labelled A to D, each a dot-matrix picture of the letters FLAG in dot-matrix capitals, shown in different orientations.</title>\n<g class=\"option\" data-i=\"0\" data-x=\"22\" data-y=\"22\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"14\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"91\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">A</text>\n<g class=\"option\" data-i=\"1\" data-x=\"192\" data-y=\"22\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"184\" y=\"14\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"22.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"28.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"34.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"40.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"46.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"52.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"58.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"261\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">B</text>\n<g class=\"option\" data-i=\"2\" data-x=\"22\" data-y=\"108\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"14\" y=\"100\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"46.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"28.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"34.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"40.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"100.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"106.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"112.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"130.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"154.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"22.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"58.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"64.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"70.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"76.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"82.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"94.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"118.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"136.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"142.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"148.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"91\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">C</text>\n<g class=\"option\" data-i=\"3\" data-x=\"192\" data-y=\"108\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"frame\" x=\"184\" y=\"100\" width=\"154\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"264.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"270.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"276.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"282.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"108.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"114.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"120.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"126.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"132.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"192.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"216.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"228.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"252.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"138.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"198.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"204.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"210.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"234.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"240.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"246.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"288.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"300.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"306.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"312.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"318.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"324.4\" y=\"144.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<text class=\"optlabel\" x=\"261\" y=\"174\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Panel A",
        "correct": false,
        "feedback": "Chose Panel A. Here the left and right of the word are swapped, which is the flip of a mirror and not the top-to-bottom flip of water. The panel that matches the flip is Panel B.",
        "misconceptionId": "G8-SWAP:d11-A"
      },
      {
        "text": "Panel B",
        "correct": true,
        "feedback": "Correct. Water below the word flips it top to bottom, so every letter is upside down while the letters stay in the same order, which is Panel B."
      },
      {
        "text": "Panel C",
        "correct": false,
        "feedback": "Chose Panel C. Here the word is exactly as written, as if the water had changed nothing. The panel that matches the flip is Panel B.",
        "misconceptionId": "G8-ATLEAST:d11-C"
      },
      {
        "text": "Panel D",
        "correct": false,
        "feedback": "Chose Panel D. Here the word is turned half a turn, a rotation, and water does not turn a word back to front. The panel that matches the flip is Panel B.",
        "misconceptionId": "G8-WORKBACK:d11-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers water images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d11-A",
        "description": "Chose Panel A",
        "rootCause": "Values Swapped (Order Confused) — Here the left and right of the word are swapped, which is the flip of a mirror and not the top-to-bottom flip of water.",
        "remediation": "The panel that matches the flip is Panel B."
      },
      {
        "misconceptionId": "G8-ATLEAST:d11-C",
        "description": "Chose Panel C",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Here the word is exactly as written, as if the water had changed nothing.",
        "remediation": "The panel that matches the flip is Panel B."
      },
      {
        "misconceptionId": "G8-WORKBACK:d11-D",
        "description": "Chose Panel D",
        "rootCause": "Inverse Operation Not Used When Working Back — Here the word is turned half a turn, a rotation, and water does not turn a word back to front.",
        "remediation": "The panel that matches the flip is Panel B."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "A to E stand at the places shown from the left, and F takes the next place of the series. What is F’s place from the right? Terms: \\(3\\), \\(7\\), \\(11\\), \\(15\\), \\(19\\) Given: the row has \\(27\\) places.",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The places go up by \\(4\\), so F is at \\(19 + 4 = 23\\) from the left. In a row of \\(27\\) that is \\(27 − 23 + 1\\) = 5th from the right."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Used E, the last person named, and counted \\(27 − 19 + 1 = 9\\). F is the person asked about, at \\(23\\), so the place from the right is \\(27 − 23 + 1 = 5\\).",
        "misconceptionId": "G8-COUNT:d12-B"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Gave F’s place from the left, \\(23\\), which is the next term of the series. The question asks for the place from the right, \\(27 − 23 + 1 = 5\\).",
        "misconceptionId": "G8-WRONGQ:d12-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Counted the people to the right of F, \\(27 − 23 = 4\\), which leaves F out. A place from the right counts F too, so it is \\(27 − 23 + 1 = 5\\).",
        "misconceptionId": "G8-COUNT:d12-D"
      }
    ],
    "backward": "Earlier in this chapter an adding series was met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a rank counted from the right.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d12-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Counting Off-By-One — Used E, the last person named, and counted \\(27 − 19 + 1 = 9\\).",
        "remediation": "F is the person asked about, at \\(23\\), so the place from the right is \\(27 − 23 + 1 = 5\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d12-C",
        "description": "Chose \\(23\\)",
        "rootCause": "Wrong Value Reported — Gave F’s place from the left, \\(23\\), which is the next term of the series.",
        "remediation": "The question asks for the place from the right, \\(27 − 23 + 1 = 5\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d12-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Counting Off-By-One — Counted the people to the right of F, \\(27 − 23 = 4\\), which leaves F out.",
        "remediation": "A place from the right counts F too, so it is \\(27 − 23 + 1 = 5\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "The letters rise by equal steps through the alphabet. Which letter comes next? Given: D, G, J, M",
    "options": [
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. Took the step as \\(4\\) places and moved M on \\(4\\) places to Q. D, G, J, M have positions \\(4\\), \\(7\\), \\(10\\), \\(13\\), so the step is \\(3\\) and M moves on to P.",
        "misconceptionId": "G8-STEPCOUNT:d13-A"
      },
      {
        "text": "S",
        "correct": false,
        "feedback": "Chose S. Added the step of \\(3\\) twice, \\(13 + 6 = 19\\), and named S. The step is added once, \\(13 + 3 = 16\\), which is P.",
        "misconceptionId": "G8-STEPCOUNT:d13-B"
      },
      {
        "text": "N",
        "correct": false,
        "feedback": "Chose N. Took the step as \\(1\\) place and moved M on to N. The positions \\(4\\), \\(7\\), \\(10\\), \\(13\\) rise by \\(3\\), so the next position is \\(16\\), which is P.",
        "misconceptionId": "G8-STEPCOUNT:d13-C"
      },
      {
        "text": "P",
        "correct": true,
        "feedback": "Correct. The positions are \\(4\\), \\(7\\), \\(10\\), \\(13\\) and the step is \\(3\\), so the next position is \\(16\\), which is P."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a letter series by alphabet position.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:d13-A",
        "description": "Chose Q",
        "rootCause": "Counting Pattern Step Misapplied — Took the step as \\(4\\) places and moved M on \\(4\\) places to Q.",
        "remediation": "D, G, J, M have positions \\(4\\), \\(7\\), \\(10\\), \\(13\\), so the step is \\(3\\) and M moves on to P."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d13-B",
        "description": "Chose S",
        "rootCause": "Counting Pattern Step Misapplied — Added the step of \\(3\\) twice, \\(13 + 6 = 19\\), and named S.",
        "remediation": "The step is added once, \\(13 + 3 = 16\\), which is P."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d13-C",
        "description": "Chose N",
        "rootCause": "Counting Pattern Step Misapplied — Took the step as \\(1\\) place and moved M on to N.",
        "remediation": "The positions \\(4\\), \\(7\\), \\(10\\), \\(13\\) rise by \\(3\\), so the next position is \\(16\\), which is P."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "Three of these four numbers are multiples of \\(3\\). Which number is the odd one out?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Singled out \\(27\\) because it is the only cube number, but it still divides by \\(3\\) exactly, since \\(3 × 9 = 27\\), so it shares the property of the other multiples of \\(3\\).",
        "misconceptionId": "G8-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(85\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(3\\) gives \\(9\\) for \\(27\\), \\(17\\) for \\(51\\) and \\(24\\) for \\(72\\), with nothing left over, but \\(85\\) divided by \\(3\\) leaves \\(1\\), so \\(85\\) is the odd one out."
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). Added the digits of each number and picked the only even total, \\(6\\); but the test is for multiples of \\(3\\), and \\(51\\) is \\(3 × 17\\), so it is a multiple of \\(3\\) like \\(27\\) and \\(72\\).",
        "misconceptionId": "G8-INCOMPLETE:d14-C"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Picked \\(72\\) as the only even number, a property that has nothing to do with the question; \\(72\\) is \\(3 × 24\\), a multiple of \\(3\\), so it is not the odd one out.",
        "misconceptionId": "G8-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Chapter N1, multiples and divisibility; extended here beyond Stage 9 to finding the number that is not a multiple.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d14-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Singled out \\(27\\) because it is the only cube number, but it still divides by \\(3\\) exactly, since \\(3 × 9 = 27\\), so it shares the property of the other multiples of \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-C",
        "description": "Chose \\(51\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the digits of each number and picked the only even total, \\(6\\); but the test is for multiples of \\(3\\), and \\(51\\) is \\(3 × 17\\), so it is a multiple of \\(3\\) like \\(27\\) and \\(72\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-D",
        "description": "Chose \\(72\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked \\(72\\) as the only even number, a property that has nothing to do with the question; \\(72\\) is \\(3 × 24\\), a multiple of \\(3\\), so it is not the odd one out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "In a row of \\(45\\) pupils, A is 8th from the left. What is A's place counted from the right?",
    "options": [
      {
        "text": "\\(38\\)",
        "correct": true,
        "feedback": "Correct. The pupils to the right of A are \\(45 − 8 = 37\\), and A is counted as well, so \\(37 + 1 = 38\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Used the place from the left as the place from the right. The two ends give different places, and from the right A is \\(45 − 8 + 1 = 38\\).",
        "misconceptionId": "G8-OTHER:d15-B"
      },
      {
        "text": "\\(37\\)",
        "correct": false,
        "feedback": "Chose \\(37\\). Subtracted \\(45 − 8 = 37\\), which counts only the pupils to the right of A and leaves A out. A is counted too, so \\(37 + 1 = 38\\).",
        "misconceptionId": "G8-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). Added \\(45 + 8 = 53\\), the row total plus the place from the left. A place counted from the right cannot be more than the \\(45\\) pupils in the row.",
        "misconceptionId": "G8-COUNT:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers rank in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d15-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Used the place from the left as the place from the right.",
        "remediation": "The two ends give different places, and from the right A is \\(45 − 8 + 1 = 38\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d15-C",
        "description": "Chose \\(37\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(45 − 8 = 37\\), which counts only the pupils to the right of A and leaves A out.",
        "remediation": "A is counted too, so \\(37 + 1 = 38\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d15-D",
        "description": "Chose \\(53\\)",
        "rootCause": "Counting Off-By-One — Added \\(45 + 8 = 53\\), the row total plus the place from the left.",
        "remediation": "A place counted from the right cannot be more than the \\(45\\) pupils in the row."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, four stamps are laid out in a panel. Which stamp is the odd one out?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 120\" width=\"382\" height=\"120\" role=\"img\" aria-label=\"A panel of 4 figures labelled A to D: A is an arrow pointing down, unshaded, no dots; B is an arrow pointing down, fully shaded, no dots; C is an arrow pointing down, unshaded, no dots; D is an arrow pointing down, unshaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"panel\">\n<title>A panel of 4 figures labelled A to D: A is an arrow pointing down, unshaded, no dots; B is an arrow pointing down, fully shaded, no dots; C is an arrow pointing down, unshaded, no dots; D is an arrow pointing down, unshaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"56.6,28 56.6,54.4 65.4,54.4 50,72 34.6,54.4 43.4,54.4 43.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"50.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">A</text>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"150.6,28 150.6,54.4 159.4,54.4 144,72 128.6,54.4 137.4,54.4 137.4,28\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"144.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">B</text>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"244.6,28 244.6,54.4 253.4,54.4 238,72 222.6,54.4 231.4,54.4 231.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"238.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">C</text>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"338.6,28 338.6,54.4 347.4,54.4 332,72 316.6,54.4 325.4,54.4 325.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"332.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Figure A",
        "correct": false,
        "feedback": "Chose Figure A. Picked the first stamp without comparing it with the others. Stamp A matches stamps C and D exactly, so it is not the odd one.",
        "misconceptionId": "G8-INCOMPLETE:d16-A"
      },
      {
        "text": "Figure C",
        "correct": false,
        "feedback": "Chose Figure C. Picked the stamp beside the shaded one instead of the shaded one itself. Stamp C has no shading, like A and D, so it is not the odd one.",
        "misconceptionId": "G8-WRONGOP:d16-B"
      },
      {
        "text": "Figure B",
        "correct": true,
        "feedback": "Correct. Three of the stamps are the same arrow with no shading, and only stamp B is fully shaded, so B is the odd one out."
      },
      {
        "text": "Figure D",
        "correct": false,
        "feedback": "Chose Figure D. Picked the last stamp as the one that stands apart from the others. Stamp D has no shading, like A and C, so it is not the odd one.",
        "misconceptionId": "G8-PARITY:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d16-A",
        "description": "Chose Figure A",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the first stamp without comparing it with the others.",
        "remediation": "Stamp A matches stamps C and D exactly, so it is not the odd one."
      },
      {
        "misconceptionId": "G8-WRONGOP:d16-B",
        "description": "Chose Figure C",
        "rootCause": "Wrong Operation Substituted — Picked the stamp beside the shaded one instead of the shaded one itself.",
        "remediation": "Stamp C has no shading, like A and D, so it is not the odd one."
      },
      {
        "misconceptionId": "G8-PARITY:d16-D",
        "description": "Chose Figure D",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Picked the last stamp as the one that stands apart from the others.",
        "remediation": "Stamp D has no shading, like A and C, so it is not the odd one."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "The six faces of the die carry the letters B, D, F, G, H and K. In the figure, which letter is on the face opposite D?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 130\" width=\"222\" height=\"130\" role=\"img\" aria-label=\"2 views of the same die, each showing three faces that meet at one corner: view 1 shows B on the top, D on the front and F on the right; view 2 shows G on the top, D on the front and H on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>2 views of the same die, each showing three faces that meet at one corner: view 1 shows B on the top, D on the front and F on the right; view 2 shows G on the top, D on the front and H on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"B\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"D\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"F\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">F</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"G\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">G</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"D\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"H\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">H</text>\n</svg></div>",
    "options": [
      {
        "text": "F",
        "correct": false,
        "feedback": "Chose F. Named F, which sits beside D in the first view, so it is an adjacent face and not the opposite face. D meets B, F, G and H, which leaves K.",
        "misconceptionId": "G8-WRONGOP:d17-A"
      },
      {
        "text": "G",
        "correct": false,
        "feedback": "Chose G. Named G, which sits beside D in the second view, so it is an adjacent face and not the opposite face. D meets B, F, G and H, which leaves K.",
        "misconceptionId": "G8-WRONGOP:d17-B"
      },
      {
        "text": "H",
        "correct": false,
        "feedback": "Chose H. Found the face opposite F, which is H, instead of the face opposite D. The question asks about D, whose four neighbours B, F, G and H leave K.",
        "misconceptionId": "G8-WRONGOP:d17-C"
      },
      {
        "text": "K",
        "correct": true,
        "feedback": "Correct. D shares a view with B, F, G and H, so those four faces are next to D, and the one letter never seen with D is K."
      }
    ],
    "backward": "Grade \\(8\\) Chapter E2, deduction by elimination; reading the face opposite another from views of one die is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers dice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d17-A",
        "description": "Chose F",
        "rootCause": "Wrong Operation Substituted — Named F, which sits beside D in the first view, so it is an adjacent face and not the opposite face.",
        "remediation": "D meets B, F, G and H, which leaves K."
      },
      {
        "misconceptionId": "G8-WRONGOP:d17-B",
        "description": "Chose G",
        "rootCause": "Wrong Operation Substituted — Named G, which sits beside D in the second view, so it is an adjacent face and not the opposite face.",
        "remediation": "D meets B, F, G and H, which leaves K."
      },
      {
        "misconceptionId": "G8-WRONGOP:d17-C",
        "description": "Chose H",
        "rootCause": "Wrong Operation Substituted — Found the face opposite F, which is H, instead of the face opposite D.",
        "remediation": "The question asks about D, whose four neighbours B, F, G and H leave K."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The names in the Given lines are written in the code below. What is TOM to ROY? Code: each letter of a real name moves \\(1\\) place on Given: UPN is the father of BOO. Given: SPZ is the brother of BOO.",
    "options": [
      {
        "text": "uncle",
        "correct": false,
        "feedback": "Chose uncle. Joined “father” and “brother” as a father’s brother, which is an uncle. ROY is the brother of ANN, not of TOM, so ROY is TOM’s child and TOM is the father.",
        "misconceptionId": "G8-OTHER:d18-A"
      },
      {
        "text": "brother",
        "correct": false,
        "feedback": "Chose brother. Took ROY’s relation to ANN, brother, as if it were ROY’s relation to TOM. ROY is ANN’s brother and TOM is ANN’s father, so TOM is the father of ROY.",
        "misconceptionId": "G8-OTHER:d18-B"
      },
      {
        "text": "father",
        "correct": true,
        "feedback": "Correct. Moving each letter back \\(1\\) place gives UPN = TOM, BOO = ANN and SPZ = ROY. TOM is the father of ANN and ROY is ANN’s brother, so TOM is the father of ROY."
      },
      {
        "text": "son",
        "correct": false,
        "feedback": "Chose son. Swapped the two people and gave what ROY is to TOM. TOM is the father of ROY, so the question “what is TOM to ROY” has the answer father.",
        "misconceptionId": "G8-SWAP:d18-D"
      }
    ],
    "backward": "Earlier in this chapter a letter-shift code and blood relations were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers codes or blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d18-A",
        "description": "Chose uncle",
        "rootCause": "Not Yet Grouped (Grade 8) — Joined “father” and “brother” as a father’s brother, which is an uncle.",
        "remediation": "ROY is the brother of ANN, not of TOM, so ROY is TOM’s child and TOM is the father."
      },
      {
        "misconceptionId": "G8-OTHER:d18-B",
        "description": "Chose brother",
        "rootCause": "Not Yet Grouped (Grade 8) — Took ROY’s relation to ANN, brother, as if it were ROY’s relation to TOM.",
        "remediation": "ROY is ANN’s brother and TOM is ANN’s father, so TOM is the father of ROY."
      },
      {
        "misconceptionId": "G8-SWAP:d18-D",
        "description": "Chose son",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two people and gave what ROY is to TOM.",
        "remediation": "TOM is the father of ROY, so the question “what is TOM to ROY” has the answer father."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "A worksheet uses a code for its symbols. What is the value of \\(6 − 4 + 3\\) under the code? Code: + means ×; × means −; − means +",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Read the code the wrong way round, so − became × and + became −, and worked out \\(6 × 4 − 3 = 21\\). Here − means + and + means ×, so the value is \\(6 + 4 × 3 = 18\\).",
        "misconceptionId": "G8-SWAP:d19-A"
      },
      {
        "text": "\\(18\\)",
        "correct": true,
        "feedback": "Correct. Under the code, \\(6 − 4 + 3\\) means \\(6 + 4 × 3\\). The product comes first, \\(4 × 3 = 12\\), so the value is \\(6 + 12 = 18\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Swapped the signs but worked from left to right, \\(6 + 4 = 10\\) and \\(10 × 3 = 30\\). A product is worked before a sum, so \\(4 × 3 = 12\\) first, and \\(6 + 12 = 18\\).",
        "misconceptionId": "G8-SIGN:d19-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Ignored the code and worked out \\(6 − 4 + 3 = 5\\) with the signs as written. The code changes what each sign means, so the value is \\(6 + 4 × 3 = 18\\).",
        "misconceptionId": "G8-CONDITION:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers operation symbols with swapped meanings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d19-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Values Swapped (Order Confused) — Read the code the wrong way round, so − became × and + became −, and worked out \\(6 × 4 − 3 = 21\\).",
        "remediation": "Here − means + and + means ×, so the value is \\(6 + 4 × 3 = 18\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d19-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the signs but worked from left to right, \\(6 + 4 = 10\\) and \\(10 × 3 = 30\\).",
        "remediation": "A product is worked before a sum, so \\(4 × 3 = 12\\) first, and \\(6 + 12 = 18\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d19-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the code and worked out \\(6 − 4 + 3 = 5\\) with the signs as written.",
        "remediation": "The code changes what each sign means, so the value is \\(6 + 4 × 3 = 18\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "TOP is to QPU as BED is to what? In the relation, the word is reversed and then each letter moves \\(1\\) place on.",
    "options": [
      {
        "text": "EFC",
        "correct": true,
        "feedback": "Correct. Reversing BED gives DEB, and moving each letter \\(1\\) place on turns D into E, E into F and B into C, so the partner of BED is EFC."
      },
      {
        "text": "CFE",
        "correct": false,
        "feedback": "Chose CFE. Moved each letter \\(1\\) place on and left the word in its order, giving CFE; the relation also reverses the word, so the letters must be read backwards first.",
        "misconceptionId": "G8-CLUEREV:d20-B"
      },
      {
        "text": "DEB",
        "correct": false,
        "feedback": "Chose DEB. Reversed the word and stopped, giving DEB; the relation also moves each letter \\(1\\) place on, which turns D into E, E into F and B into C.",
        "misconceptionId": "G8-CLUEREV:d20-C"
      },
      {
        "text": "CDA",
        "correct": false,
        "feedback": "Chose CDA. Reversed the word and then moved each letter \\(1\\) place back, giving CDA; in TOP and QPU the letters move on, so the second step is \\(1\\) place on, not back.",
        "misconceptionId": "G8-CLUEREV:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers an analogy with two stated operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d20-B",
        "description": "Chose CFE",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Moved each letter \\(1\\) place on and left the word in its order, giving CFE; the relation also reverses the word, so the letters must be read backwards first.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G8-CLUEREV:d20-C",
        "description": "Chose DEB",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Reversed the word and stopped, giving DEB; the relation also moves each letter \\(1\\) place on, which turns D into E, E into F and B into C.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G8-CLUEREV:d20-D",
        "description": "Chose CDA",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Reversed the word and then moved each letter \\(1\\) place back, giving CDA; in TOP and QPU the letters move on, so the second step is \\(1\\) place on, not back.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Pointing to a photograph, A (a boy) says: \"He is the husband of my father's sister.\" How is he related to A?",
    "options": [
      {
        "text": "aunt",
        "correct": false,
        "feedback": "Chose aunt. Stopped at my father's sister, who is an aunt, and skipped the last link, the husband. The man in the photograph is male, and he is the aunt's husband.",
        "misconceptionId": "G8-PATHS:d21-A"
      },
      {
        "text": "nephew",
        "correct": false,
        "feedback": "Chose nephew. Reversed the two people and gave A's relation to the man. A is the nephew of the man, but the question asks how he is related to A.",
        "misconceptionId": "G8-CLUEREV:d21-B"
      },
      {
        "text": "uncle",
        "correct": true,
        "feedback": "Correct. My father's sister is my aunt, and the husband of my aunt is my uncle."
      },
      {
        "text": "cousin",
        "correct": false,
        "feedback": "Chose cousin. Read he is the husband of my father's sister as a child of the father's sister. A husband is in the aunt's own generation, not her child's.",
        "misconceptionId": "G8-OTHER:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers blood relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PATHS:d21-A",
        "description": "Chose aunt",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Stopped at my father's sister, who is an aunt, and skipped the last link, the husband.",
        "remediation": "The man in the photograph is male, and he is the aunt's husband."
      },
      {
        "misconceptionId": "G8-CLUEREV:d21-B",
        "description": "Chose nephew",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Reversed the two people and gave A's relation to the man.",
        "remediation": "A is the nephew of the man, but the question asks how he is related to A."
      },
      {
        "misconceptionId": "G8-OTHER:d21-D",
        "description": "Chose cousin",
        "rootCause": "Not Yet Grouped (Grade 8) — Read he is the husband of my father's sister as a child of the father's sister.",
        "remediation": "A husband is in the aunt's own generation, not her child's."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "A row of buttons in the figure changes in the same way at each step. Which button is at the question mark?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 570 100\" width=\"570\" height=\"100\" role=\"img\" aria-label=\"A row of 6 figures, from left to right: figure 1 is a circle, fully shaded, no dots; figure 2 is a circle, unshaded, no dots; figure 3 is a circle, with its left half shaded, no dots; figure 4 is a circle, fully shaded, no dots; figure 5 is a circle, unshaded, no dots; figure 6 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 6 figures, from left to right: figure 1 is a circle, fully shaded, no dots; figure 2 is a circle, unshaded, no dots; figure 3 is a circle, with its left half shaded, no dots; figure 4 is a circle, fully shaded, no dots; figure 5 is a circle, unshaded, no dots; figure 6 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"50\" cy=\"50\" r=\"22\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"144\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"0\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<path class=\"half\" d=\"M 238 72 A 22 22 0 0 1 238 28 Z\" fill=\"#1f2937\" stroke=\"none\"/>\n<circle class=\"body\" cx=\"238\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"332\" cy=\"50\" r=\"22\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"circle\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<circle class=\"body\" cx=\"426\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n</g>\n<g class=\"cell\" data-i=\"5\" data-mark=\"1\">\n<rect class=\"frame\" x=\"478\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"520.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "an unshaded circle",
        "correct": false,
        "feedback": "Chose an unshaded circle. Gave the last button again, with no shading. The shading moves on at every step, and after none comes half.",
        "misconceptionId": "G8-WORKBACK:d22-A"
      },
      {
        "text": "a circle, right half shaded",
        "correct": false,
        "feedback": "Chose a circle, right half shaded. Moved the shaded half across to the right side of the button. The shading grows from none to half in the same place, so it is the left half.",
        "misconceptionId": "G8-TRANSLATE:d22-B"
      },
      {
        "text": "a fully shaded circle",
        "correct": false,
        "feedback": "Chose a fully shaded circle. Ran the shading backwards from none to full. The row goes full, none, half, full, none, so after none comes half.",
        "misconceptionId": "G8-COMPLEMENT:d22-C"
      },
      {
        "text": "a circle, left half shaded",
        "correct": true,
        "feedback": "Correct. The shading goes full, none, half, full, none, so it moves on one place each step and the next button has its left half shaded."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers figure series.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d22-A",
        "description": "Chose an unshaded circle",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the last button again, with no shading.",
        "remediation": "The shading moves on at every step, and after none comes half."
      },
      {
        "misconceptionId": "G8-TRANSLATE:d22-B",
        "description": "Chose a circle, right half shaded",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved the shaded half across to the right side of the button.",
        "remediation": "The shading grows from none to half in the same place, so it is the left half."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d22-C",
        "description": "Chose a fully shaded circle",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Ran the shading backwards from none to full.",
        "remediation": "The row goes full, none, half, full, none, so after none comes half."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "In the figure, a word on a card stands in front of a vertical mirror. What is the second letter from the left of the mirror image?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 184 70\" width=\"184\" height=\"70\" role=\"img\" aria-label=\"The letters LAMP in dot-matrix capitals, with a vertical mirror line standing to its right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"vertical\" data-show=\"object\">\n<title>The letters LAMP in dot-matrix capitals, with a vertical mirror line standing to its right.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"23\" data-rows=\"7\">\n<rect class=\"cell\" x=\"14.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"vertical\" x1=\"170\" y1=\"6\" x2=\"170\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "M",
        "correct": true,
        "feedback": "Correct. The mirror reverses the order of the letters, so the image reads P, M, A, L from the left, and the second letter is M."
      },
      {
        "text": "P",
        "correct": false,
        "feedback": "Chose P. Took the first letter of the mirror image, which is one place too early. The image reads P, M, A, L from the left, so the second letter is M.",
        "misconceptionId": "G8-PLACEVALUE:d23-B"
      },
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Read the second letter of the card itself and forgot that the mirror reverses the order. The image reads P, M, A, L from the left, so the second letter is M.",
        "misconceptionId": "G8-ORDERROT:d23-C"
      },
      {
        "text": "L",
        "correct": false,
        "feedback": "Chose L. Took the letter at the far end of the image instead of the second place. The image reads P, M, A, L from the left, so the second letter is M.",
        "misconceptionId": "G8-WRONGOP:d23-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PLACEVALUE:d23-B",
        "description": "Chose P",
        "rootCause": "Place Value Confused (Digit Value) — Took the first letter of the mirror image, which is one place too early.",
        "remediation": "The image reads P, M, A, L from the left, so the second letter is M."
      },
      {
        "misconceptionId": "G8-ORDERROT:d23-C",
        "description": "Chose A",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Read the second letter of the card itself and forgot that the mirror reverses the order.",
        "remediation": "The image reads P, M, A, L from the left, so the second letter is M."
      },
      {
        "misconceptionId": "G8-WRONGOP:d23-D",
        "description": "Chose L",
        "rootCause": "Wrong Operation Substituted — Took the letter at the far end of the image instead of the second place.",
        "remediation": "The image reads P, M, A, L from the left, so the second letter is M."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "In the figure, a number card stands beside a mirror. What is the sum of the number and its mirror image? Given: each flipped digit is read as the digit it came from.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 148 70\" width=\"148\" height=\"70\" role=\"img\" aria-label=\"The characters 346 in dot-matrix capitals, with a vertical mirror line standing to its right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"vertical\" data-show=\"object\">\n<title>The characters 346 in dot-matrix capitals, with a vertical mirror line standing to its right.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"17\" data-rows=\"7\">\n<rect class=\"cell\" x=\"14.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"vertical\" x1=\"134\" y1=\"6\" x2=\"134\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(692\\)",
        "correct": false,
        "feedback": "Chose \\(692\\). Kept the digits in the same order and added \\(346 + 346 = 692\\). A mirror image reverses the order, so it shows \\(643\\) and the sum is \\(346 + 643 = 989\\).",
        "misconceptionId": "G8-ORDERROT:d24-A"
      },
      {
        "text": "\\(989\\)",
        "correct": true,
        "feedback": "Correct. A mirror image reverses the order of the digits, so \\(346\\) shows as \\(643\\). The sum is \\(346 + 643 = 989\\)."
      },
      {
        "text": "\\(643\\)",
        "correct": false,
        "feedback": "Chose \\(643\\). Stopped after reading the mirror image, \\(643\\), and did not add the card’s own number. The sum is \\(346 + 643 = 989\\).",
        "misconceptionId": "G8-NEGATIVE:d24-C"
      },
      {
        "text": "\\(297\\)",
        "correct": false,
        "feedback": "Chose \\(297\\). Subtracted instead of adding, \\(643 − 346 = 297\\). The question asks for the sum, \\(346 + 643 = 989\\).",
        "misconceptionId": "G8-OPSWAP:d24-D"
      }
    ],
    "backward": "Earlier in this chapter a mirror image and a number sum were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers mirror images.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERROT:d24-A",
        "description": "Chose \\(692\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Kept the digits in the same order and added \\(346 + 346 = 692\\).",
        "remediation": "A mirror image reverses the order, so it shows \\(643\\) and the sum is \\(346 + 643 = 989\\)."
      },
      {
        "misconceptionId": "G8-NEGATIVE:d24-C",
        "description": "Chose \\(643\\)",
        "rootCause": "Negative Number Error (Temperature) — Stopped after reading the mirror image, \\(643\\), and did not add the card’s own number.",
        "remediation": "The sum is \\(346 + 643 = 989\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d24-D",
        "description": "Chose \\(297\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of adding, \\(643 − 346 = 297\\).",
        "remediation": "The question asks for the sum, \\(346 + 643 = 989\\)."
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
    "question": "A card on a classroom wall gives a code for the symbols. What is the value of \\(36 + 3 − 2\\) under the code? Code: + means −; − means ×; × means +",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Swapped only the first sign, so + became −, and left the second sign as written: \\(36 − 3 − 2 = 31\\). Both signs change, so the value is \\(36 − 3 × 2 = 30\\).",
        "misconceptionId": "G8-SIGN:r1-A"
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). Swapped both signs but worked from left to right, \\(36 − 3 = 33\\) and \\(33 × 2 = 66\\). The product comes first, \\(3 × 2 = 6\\), so the value is \\(36 − 6 = 30\\).",
        "misconceptionId": "G8-OVERLAP:r1-B"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Swapped only the second sign, so − became ×, and left the first sign as written: \\(36 + 3 × 2 = 42\\). Both signs change, so the value is \\(36 − 3 × 2 = 30\\).",
        "misconceptionId": "G8-SIGN:r1-C"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. Under the code, \\(36 + 3 − 2\\) means \\(36 − 3 × 2\\). The product comes first, \\(3 × 2 = 6\\), so the value is \\(36 − 6 = 30\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for signs with swapped meanings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:r1-A",
        "description": "Chose \\(31\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped only the first sign, so + became −, and left the second sign as written: \\(36 − 3 − 2 = 31\\).",
        "remediation": "Both signs change, so the value is \\(36 − 3 × 2 = 30\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:r1-B",
        "description": "Chose \\(66\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Swapped both signs but worked from left to right, \\(36 − 3 = 33\\) and \\(33 × 2 = 66\\).",
        "remediation": "The product comes first, \\(3 × 2 = 6\\), so the value is \\(36 − 6 = 30\\)."
      },
      {
        "misconceptionId": "G8-SIGN:r1-C",
        "description": "Chose \\(42\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped only the second sign, so − became ×, and left the first sign as written: \\(36 + 3 × 2 = 42\\).",
        "remediation": "Both signs change, so the value is \\(36 − 3 × 2 = 30\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A label code turns HEAT into VGCJ. In it, the first and last letters swap places and then each letter moves \\(2\\) places on. How is PINK coded?",
    "options": [
      {
        "text": "LJOQ",
        "correct": false,
        "feedback": "Chose LJOQ. Swapped the end letters and then moved each letter only \\(1\\) place on, counting the starting letter as the first place; the code moves \\(2\\) places on, so K becomes M, not L.",
        "misconceptionId": "G8-WORKBACK:r2-A"
      },
      {
        "text": "MKPR",
        "correct": true,
        "feedback": "Correct. Swapping the first and last letters of PINK gives KINP, and moving each letter \\(2\\) places on makes K into M, I into K, N into P and P into R, so PINK is coded MKPR."
      },
      {
        "text": "MINR",
        "correct": false,
        "feedback": "Chose MINR. Moved only the two swapped end letters \\(2\\) places on and left I and N alone; the relation moves every letter, so I becomes K and N becomes P as well.",
        "misconceptionId": "G8-SWAP:r2-C"
      },
      {
        "text": "KRPM",
        "correct": false,
        "feedback": "Chose KRPM. Swapped the first two letters, giving IPNK, instead of the first and last; the relation swaps the end letters, P and K, so the swapped word is KINP before the move.",
        "misconceptionId": "G8-SWAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an analogy with two stated operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r2-A",
        "description": "Chose LJOQ",
        "rootCause": "Inverse Operation Not Used When Working Back — Swapped the end letters and then moved each letter only \\(1\\) place on, counting the starting letter as the first place; the code moves \\(2\\) places on, so K becomes M, not L.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-SWAP:r2-C",
        "description": "Chose MINR",
        "rootCause": "Values Swapped (Order Confused) — Moved only the two swapped end letters \\(2\\) places on and left I and N alone; the relation moves every letter, so I becomes K and N becomes P as well.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G8-SWAP:r2-D",
        "description": "Chose KRPM",
        "rootCause": "Values Swapped (Order Confused) — Swapped the first two letters, giving IPNK, instead of the first and last; the relation swaps the end letters, P and K, so the swapped word is KINP before the move.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Read the two statements. How is K related to M? Given: K is the son of L. Given: M is the brother of L.",
    "options": [
      {
        "text": "nephew",
        "correct": true,
        "feedback": "Correct. K is the son of L, and M is the brother of L, so K is the child of M's sibling, and as a boy K is the nephew of M."
      },
      {
        "text": "son",
        "correct": false,
        "feedback": "Chose son. Read the son of M's sibling as M's own son. K is the son of L, and M is only the brother of L, so K is M's nephew.",
        "misconceptionId": "G8-INCOMPLETE:r3-B"
      },
      {
        "text": "uncle",
        "correct": false,
        "feedback": "Chose uncle. Swapped the two people and gave M's relation to K. M is the brother of K's parent L, so M is K's uncle, but the question asks how K is related to M.",
        "misconceptionId": "G8-SWAP:r3-C"
      },
      {
        "text": "cousin",
        "correct": false,
        "feedback": "Chose cousin. Placed K in M's own generation because both are linked to L. M is the brother of L, so K is one generation below M and is not a cousin.",
        "misconceptionId": "G8-OVERLAP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a parent's sibling and a sibling's child.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r3-B",
        "description": "Chose son",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the son of M's sibling as M's own son.",
        "remediation": "K is the son of L, and M is only the brother of L, so K is M's nephew."
      },
      {
        "misconceptionId": "G8-SWAP:r3-C",
        "description": "Chose uncle",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two people and gave M's relation to K.",
        "remediation": "M is the brother of K's parent L, so M is K's uncle, but the question asks how K is related to M."
      },
      {
        "misconceptionId": "G8-OVERLAP:r3-D",
        "description": "Chose cousin",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Placed K in M's own generation because both are linked to L.",
        "remediation": "M is the brother of L, so K is one generation below M and is not a cousin."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "In the figure, a strip of tiles changes in the same way at each step. Which tile belongs at the question mark?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 570 100\" width=\"570\" height=\"100\" role=\"img\" aria-label=\"A row of 6 figures, from left to right: figure 1 is an L-shape with its corner at the bottom right, with its bottom half shaded, no dots; figure 2 is an L-shape with its corner at the bottom right, fully shaded, no dots; figure 3 is an L-shape with its corner at the bottom right, unshaded, no dots; figure 4 is an L-shape with its corner at the bottom right, with its bottom half shaded, no dots; figure 5 is an L-shape with its corner at the bottom right, fully shaded, no dots; figure 6 is a dashed box with a question mark.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"series\">\n<title>A row of 6 figures, from left to right: figure 1 is an L-shape with its corner at the bottom right, with its bottom half shaded, no dots; figure 2 is an L-shape with its corner at the bottom right, fully shaded, no dots; figure 3 is an L-shape with its corner at the bottom right, unshaded, no dots; figure 4 is an L-shape with its corner at the bottom right, with its bottom half shaded, no dots; figure 5 is an L-shape with its corner at the bottom right, fully shaded, no dots; figure 6 is a dashed box with a question mark.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"L\" data-rot=\"3\" data-dots=\"0\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"half\" points=\"28,72 28,54.4 54.4,54.4 54.4,50 72,50 72,72\" fill=\"#1f2937\" stroke=\"none\"/>\n<polygon class=\"body\" points=\"28,72 28,54.4 54.4,54.4 54.4,28 72,28 72,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"1\" data-shape=\"L\" data-rot=\"3\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"122,72 122,54.4 148.4,54.4 148.4,28 166,28 166,72\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"2\" data-shape=\"L\" data-rot=\"3\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"216,72 216,54.4 242.4,54.4 242.4,28 260,28 260,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"3\" data-shape=\"L\" data-rot=\"3\" data-dots=\"0\" data-shade=\"half\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"half\" points=\"310,72 310,54.4 336.4,54.4 336.4,50 354,50 354,72\" fill=\"#1f2937\" stroke=\"none\"/>\n<polygon class=\"body\" points=\"310,72 310,54.4 336.4,54.4 336.4,28 354,28 354,72\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"4\" data-shape=\"L\" data-rot=\"3\" data-dots=\"0\" data-shade=\"full\" data-count=\"1\">\n<rect class=\"frame\" x=\"384\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"404,72 404,54.4 430.4,54.4 430.4,28 448,28 448,72\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<g class=\"cell\" data-i=\"5\" data-mark=\"1\">\n<rect class=\"frame\" x=\"478\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<text class=\"q\" x=\"520.0\" y=\"50.0\" dy=\"0.35em\" text-anchor=\"middle\" font-size=\"40\" fill=\"#1f2937\">?</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "a fully shaded L-shape with its corner at the bottom right",
        "correct": false,
        "feedback": "Chose a fully shaded L-shape with its corner at the bottom right. Gave the last tile again, fully shaded. The shading moves on at every step, and after full it starts again with none.",
        "misconceptionId": "G8-WORKBACK:r4-A"
      },
      {
        "text": "an L-shape with its corner at the bottom right, bottom half shaded",
        "correct": false,
        "feedback": "Chose an L-shape with its corner at the bottom right, bottom half shaded. Read the row as if half and full simply took turns, so after full came half. The row has three kinds of shading in a cycle, and after full comes none.",
        "misconceptionId": "G8-ROTATE:r4-B"
      },
      {
        "text": "an unshaded L-shape with its corner at the bottom right",
        "correct": true,
        "feedback": "Correct. The shading goes half, full, none, half, full, so after full the next tile has no shading, and it keeps the corner at the bottom right."
      },
      {
        "text": "a fully shaded L-shape with its corner at the bottom left",
        "correct": false,
        "feedback": "Chose a fully shaded L-shape with its corner at the bottom left. Kept the full shading but drew the corner at the bottom left. Every tile in the row has its corner at the bottom right, and after full the shading is none.",
        "misconceptionId": "G8-COMPLEMENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the next figure when the shading moves on.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r4-A",
        "description": "Chose a fully shaded L-shape with its corner at the bottom right",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave the last tile again, fully shaded.",
        "remediation": "The shading moves on at every step, and after full it starts again with none."
      },
      {
        "misconceptionId": "G8-ROTATE:r4-B",
        "description": "Chose an L-shape with its corner at the bottom right, bottom half shaded",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Read the row as if half and full simply took turns, so after full came half.",
        "remediation": "The row has three kinds of shading in a cycle, and after full comes none."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:r4-D",
        "description": "Chose a fully shaded L-shape with its corner at the bottom left",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Kept the full shading but drew the corner at the bottom left.",
        "remediation": "Every tile in the row has its corner at the bottom right, and after full the shading is none."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "In the figure, a word is painted on a gate beside a vertical mirror. In the mirror image, which letter is second from the right?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 70\" width=\"220\" height=\"70\" role=\"img\" aria-label=\"The letters PRINT in dot-matrix capitals, with a vertical mirror line standing to its right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"vertical\" data-show=\"object\">\n<title>The letters PRINT in dot-matrix capitals, with a vertical mirror line standing to its right.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"29\" data-rows=\"7\">\n<rect class=\"cell\" x=\"14.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"158.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"164.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"176.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"182.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"128.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"134.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"140.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"122.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"146.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"170.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"vertical\" x1=\"206\" y1=\"6\" x2=\"206\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "I",
        "correct": false,
        "feedback": "Chose I. Took the middle letter of the image, which is neither end. The image reads T, N, I, R, P from the left, so second from the right is R.",
        "misconceptionId": "G8-OVERLAP:r5-A"
      },
      {
        "text": "R",
        "correct": true,
        "feedback": "Correct. The image reads T, N, I, R, P from the left, and the second letter from the right end is R."
      },
      {
        "text": "N",
        "correct": false,
        "feedback": "Chose N. Counted second from the left of the image instead of from the right. The image reads T, N, I, R, P from the left, so second from the right is R.",
        "misconceptionId": "G8-COUNT:r5-C"
      },
      {
        "text": "P",
        "correct": false,
        "feedback": "Chose P. Took the letter at the right end of the image, which is the first place from the right. The image reads T, N, I, R, P, so second from the right is R.",
        "misconceptionId": "G8-REFLECT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a letter of a mirror image.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:r5-A",
        "description": "Chose I",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the middle letter of the image, which is neither end.",
        "remediation": "The image reads T, N, I, R, P from the left, so second from the right is R."
      },
      {
        "misconceptionId": "G8-COUNT:r5-C",
        "description": "Chose N",
        "rootCause": "Counting Off-By-One — Counted second from the left of the image instead of from the right.",
        "remediation": "The image reads T, N, I, R, P from the left, so second from the right is R."
      },
      {
        "misconceptionId": "G8-REFLECT:r5-D",
        "description": "Chose P",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the letter at the right end of the image, which is the first place from the right.",
        "remediation": "The image reads T, N, I, R, P, so second from the right is R."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "In the figure, a number card stands beside a mirror. What is the mirror image of the number plus the second card? Given: each flipped digit is read as the digit it came from. Given: the second card shows \\(135\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 148 70\" width=\"148\" height=\"70\" role=\"img\" aria-label=\"The characters 263 in dot-matrix capitals, with a vertical mirror line standing to its right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"mirror\" data-pitch=\"6\" data-axis=\"vertical\" data-show=\"object\">\n<title>The characters 263 in dot-matrix capitals, with a vertical mirror line standing to its right.</title>\n<g class=\"object\" data-x=\"14\" data-y=\"14\" data-cols=\"17\" data-rows=\"7\">\n<rect class=\"cell\" x=\"20.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"14.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"20.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"26.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"32.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"38.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"50.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"74.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"110.4\" y=\"44.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"14.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"20.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"26.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"32.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"38.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"56.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"62.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"68.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"86.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"92.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"98.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n<rect class=\"cell\" x=\"104.4\" y=\"50.4\" width=\"5.2\" height=\"5.2\" fill=\"#1f2937\"/>\n</g>\n<line class=\"axis\" data-axis=\"vertical\" x1=\"134\" y1=\"6\" x2=\"134\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(893\\)",
        "correct": false,
        "feedback": "Chose \\(893\\). Reversed both cards and added \\(362 + 531 = 893\\). Only the card in the figure is in the mirror, so the sum is \\(362 + 135 = 497\\).",
        "misconceptionId": "G8-OVERLAP:r6-A"
      },
      {
        "text": "\\(794\\)",
        "correct": false,
        "feedback": "Chose \\(794\\). Reversed the second card instead, \\(531\\), and added it to \\(263\\) to get \\(794\\). The mirror stands beside the first card, so \\(362 + 135 = 497\\).",
        "misconceptionId": "G8-CLUEREV:r6-B"
      },
      {
        "text": "\\(398\\)",
        "correct": false,
        "feedback": "Chose \\(398\\). Added the card’s own number, \\(263 + 135 = 398\\), so no mirror image was used. The mirror shows \\(362\\), and \\(362 + 135 = 497\\).",
        "misconceptionId": "G8-REFLECT:r6-C"
      },
      {
        "text": "\\(497\\)",
        "correct": true,
        "feedback": "Correct. A mirror image reverses the order of the digits, so \\(263\\) shows as \\(362\\). Adding the second card gives \\(362 + 135 = 497\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the mirror image of a number added to another number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:r6-A",
        "description": "Chose \\(893\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Reversed both cards and added \\(362 + 531 = 893\\).",
        "remediation": "Only the card in the figure is in the mirror, so the sum is \\(362 + 135 = 497\\)."
      },
      {
        "misconceptionId": "G8-CLUEREV:r6-B",
        "description": "Chose \\(794\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Reversed the second card instead, \\(531\\), and added it to \\(263\\) to get \\(794\\).",
        "remediation": "The mirror stands beside the first card, so \\(362 + 135 = 497\\)."
      },
      {
        "misconceptionId": "G8-REFLECT:r6-C",
        "description": "Chose \\(398\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Added the card’s own number, \\(263 + 135 = 398\\), so no mirror image was used.",
        "remediation": "The mirror shows \\(362\\), and \\(362 + 135 = 497\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Series and operations",
    "question": "A pupil wrote a letter series on cards that rises by equal steps, but the card between I and O fell off. Which letter was on that card? Given: C, F, I, O",
    "options": [
      {
        "text": "K",
        "correct": false,
        "feedback": "Chose K. Stepped back from L to K, the letter in position \\(11\\). The card sits just after I, which is position \\(9\\), and the gap of \\(3\\) puts it at position \\(12\\), not \\(11\\).",
        "misconceptionId": "G8-WORKBACK:r7-A"
      },
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Gave R, the letter that would follow O, though the card is not at the end. It sits between I and O, so it is the one after I, namely L.",
        "misconceptionId": "G8-ORDER:r7-B"
      },
      {
        "text": "L",
        "correct": true,
        "feedback": "Correct. The positions \\(3\\), \\(6\\), \\(9\\) rise by \\(3\\), so the missing position is \\(9 + 3 = 12\\), which is L. It fits, since \\(12 + 3 = 15\\) is O."
      },
      {
        "text": "M",
        "correct": false,
        "feedback": "Chose M. Stepped on from L to M, the letter in position \\(13\\). The card must lie \\(3\\) after I and \\(3\\) before O, which is position \\(12\\), not \\(13\\).",
        "misconceptionId": "G8-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a letter series by alphabet position.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r7-A",
        "description": "Chose K",
        "rootCause": "Inverse Operation Not Used When Working Back — Stepped back from L to K, the letter in position \\(11\\).",
        "remediation": "The card sits just after I, which is position \\(9\\), and the gap of \\(3\\) puts it at position \\(12\\), not \\(11\\)."
      },
      {
        "misconceptionId": "G8-ORDER:r7-B",
        "description": "Chose R",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Gave R, the letter that would follow O, though the card is not at the end.",
        "remediation": "It sits between I and O, so it is the one after I, namely L."
      },
      {
        "misconceptionId": "G8-OTHER:r7-D",
        "description": "Chose M",
        "rootCause": "Not Yet Grouped (Grade 8) — Stepped on from L to M, the letter in position \\(13\\).",
        "remediation": "The card must lie \\(3\\) after I and \\(3\\) before O, which is position \\(12\\), not \\(13\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Coding, decoding and classification",
    "question": "A teacher writes four numbers on the board, and for three of them the digits add up to an even number. Which number is the odd one out?",
    "options": [
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. The digits of \\(13\\), \\(22\\) and \\(35\\) add to \\(4\\), \\(4\\) and \\(8\\), which are even, but the digits of \\(25\\) add to \\(2 + 5 = 7\\), which is odd, so \\(25\\) is the odd one out."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Singled out \\(22\\) because it is the only even number, which has nothing to do with digit totals; its digits add to \\(2 + 2 = 4\\), an even total, so it fits.",
        "misconceptionId": "G8-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Took \\(35\\) as the odd one because it is the largest number, but size is not the test; its digits add to \\(3 + 5 = 8\\), an even total, so it fits.",
        "misconceptionId": "G8-PARITY:r8-C"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Took \\(13\\) as the odd one because it is the only prime number, but being prime is not the test; its digits add to \\(1 + 3 = 4\\), an even total, so it fits.",
        "misconceptionId": "G8-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the odd number out by a property.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r8-B",
        "description": "Chose \\(22\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Singled out \\(22\\) because it is the only even number, which has nothing to do with digit totals; its digits add to \\(2 + 2 = 4\\), an even total, so it fits.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-PARITY:r8-C",
        "description": "Chose \\(35\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took \\(35\\) as the odd one because it is the largest number, but size is not the test; its digits add to \\(3 + 5 = 8\\), an even total, so it fits.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r8-D",
        "description": "Chose \\(13\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(13\\) as the odd one because it is the only prime number, but being prime is not the test; its digits add to \\(1 + 3 = 4\\), an even total, so it fits.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Relations, direction and rank",
    "question": "Looking at an old photograph of a woman, A (a girl) says: \"She is the wife of my father's father.\" What is A to the woman?",
    "options": [
      {
        "text": "grandmother",
        "correct": false,
        "feedback": "Chose grandmother. Gave the woman's relation to A instead of A's relation to her. She is A's grandmother, but the question asks how A is related to the woman.",
        "misconceptionId": "G8-WRONGOP:r9-A"
      },
      {
        "text": "niece",
        "correct": false,
        "feedback": "Chose niece. Put the wife of my father's father in the generation of an aunt, so that A became her niece. She is the wife of A's grandfather, two generations above A.",
        "misconceptionId": "G8-OTHER:r9-B"
      },
      {
        "text": "granddaughter",
        "correct": true,
        "feedback": "Correct. My father's father is my grandfather and his wife is my grandmother, so A is the granddaughter of the woman in the photograph."
      },
      {
        "text": "daughter",
        "correct": false,
        "feedback": "Chose daughter. Dropped the step my father's father and read the wife of my father, the mother, making A her daughter. The chain has three steps and reaches the grandmother.",
        "misconceptionId": "G8-STEPCOUNT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a chain in a photograph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r9-A",
        "description": "Chose grandmother",
        "rootCause": "Wrong Operation Substituted — Gave the woman's relation to A instead of A's relation to her.",
        "remediation": "She is A's grandmother, but the question asks how A is related to the woman."
      },
      {
        "misconceptionId": "G8-OTHER:r9-B",
        "description": "Chose niece",
        "rootCause": "Not Yet Grouped (Grade 8) — Put the wife of my father's father in the generation of an aunt, so that A became her niece.",
        "remediation": "She is the wife of A's grandfather, two generations above A."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r9-D",
        "description": "Chose daughter",
        "rootCause": "Counting Pattern Step Misapplied — Dropped the step my father's father and read the wife of my father, the mother, making A her daughter.",
        "remediation": "The chain has three steps and reaches the grandmother."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Figure series and odd figure out",
    "question": "A turned figure is still the same figure. In the figure, which of the four tokens is not like the other three?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 120\" width=\"382\" height=\"120\" role=\"img\" aria-label=\"A panel of 4 figures labelled A to D: A is an arrow pointing right, unshaded, no dots; B is an arrow pointing down, unshaded, no dots; C is two arrows each pointing right, unshaded, no dots; D is an arrow pointing left, unshaded, no dots.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"panel\">\n<title>A panel of 4 figures labelled A to D: A is an arrow pointing right, unshaded, no dots; B is an arrow pointing down, unshaded, no dots; C is two arrows each pointing right, unshaded, no dots; D is an arrow pointing left, unshaded, no dots.</title>\n<g class=\"cell\" data-i=\"0\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"8\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"28,43.4 54.4,43.4 54.4,34.6 72,50 54.4,65.4 54.4,56.6 28,56.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"50.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">A</text>\n<g class=\"cell\" data-i=\"1\" data-shape=\"arrow\" data-rot=\"1\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"102\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"150.6,28 150.6,54.4 159.4,54.4 144,72 128.6,54.4 137.4,54.4 137.4,28\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"144.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">B</text>\n<g class=\"cell\" data-i=\"2\" data-shape=\"arrow\" data-rot=\"0\" data-dots=\"0\" data-shade=\"none\" data-count=\"2\">\n<rect class=\"frame\" x=\"196\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"209,46.1 224.6,46.1 224.6,40.9 235,50 224.6,59.1 224.6,53.9 209,53.9\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"body\" points=\"241,46.1 256.6,46.1 256.6,40.9 267,50 256.6,59.1 256.6,53.9 241,53.9\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"238.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">C</text>\n<g class=\"cell\" data-i=\"3\" data-shape=\"arrow\" data-rot=\"2\" data-dots=\"0\" data-shade=\"none\" data-count=\"1\">\n<rect class=\"frame\" x=\"290\" y=\"8\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<polygon class=\"body\" points=\"354,56.6 327.6,56.6 327.6,65.4 310,50 327.6,34.6 327.6,43.4 354,43.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</g>\n<text class=\"label\" x=\"332.0\" y=\"107\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1f2937\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Figure A",
        "correct": false,
        "feedback": "Chose Figure A. Picked the first token without comparing it with the rest. Token A shows one arrow, like B and D, so it is not the odd one.",
        "misconceptionId": "G8-PROBTOTAL:r10-A"
      },
      {
        "text": "Figure C",
        "correct": true,
        "feedback": "Correct. Turning does not change a token, and three tokens show one arrow, so the token that shows two arrows, C, is the one that is not like the rest."
      },
      {
        "text": "Figure B",
        "correct": false,
        "feedback": "Chose Figure B. Picked the token that is turned a quarter turn. A turn does not make a token different, and B shows one arrow like A and D.",
        "misconceptionId": "G8-ROTATE:r10-C"
      },
      {
        "text": "Figure D",
        "correct": false,
        "feedback": "Chose Figure D. Picked the token that is turned a half turn. A turn does not make a token different, and D shows one arrow like A and B.",
        "misconceptionId": "G8-ROTATE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the odd figure out of a panel.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PROBTOTAL:r10-A",
        "description": "Chose Figure A",
        "rootCause": "Probability Not Put Over All the Outcomes — Picked the first token without comparing it with the rest.",
        "remediation": "Token A shows one arrow, like B and D, so it is not the odd one."
      },
      {
        "misconceptionId": "G8-ROTATE:r10-C",
        "description": "Chose Figure B",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Picked the token that is turned a quarter turn.",
        "remediation": "A turn does not make a token different, and B shows one arrow like A and D."
      },
      {
        "misconceptionId": "G8-ROTATE:r10-D",
        "description": "Chose Figure D",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Picked the token that is turned a half turn.",
        "remediation": "A turn does not make a token different, and D shows one arrow like A and B."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Mirror and water images, dice and cubes",
    "question": "The die carries the letters C, E, J, L, P and R. In the figure, which letter is on its bottom face in the first view?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 130\" width=\"222\" height=\"130\" role=\"img\" aria-label=\"2 views of the same die, each showing three faces that meet at one corner: view 1 shows C on the top, E on the front and J on the right; view 2 shows L on the top, C on the front and R on the right.\" font-family=\"Helvetica, Arial, sans-serif\" data-kind=\"dice\" data-side=\"56\">\n<title>2 views of the same die, each showing three faces that meet at one corner: view 1 shows C on the top, E on the front and J on the right; view 2 shows L on the top, C on the front and R on the right.</title>\n<text class=\"viewtitle\" x=\"54\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 1</text>\n<polygon class=\"face\" data-view=\"0\" data-face=\"top\" points=\"12,62 68,62 96,34 40,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"right\" points=\"68,62 96,34 96,90 68,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"0\" data-face=\"front\" points=\"12,62 68,62 68,118 12,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"0\" data-face=\"top\" data-label=\"C\" data-rot=\"0\" x=\"54\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"label\" data-view=\"0\" data-face=\"front\" data-label=\"E\" data-rot=\"0\" x=\"40\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">E</text>\n<text class=\"label\" data-view=\"0\" data-face=\"right\" data-label=\"J\" data-rot=\"0\" x=\"82\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">J</text>\n<text class=\"viewtitle\" x=\"168\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">View 2</text>\n<polygon class=\"face\" data-view=\"1\" data-face=\"top\" points=\"126,62 182,62 210,34 154,34\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"right\" points=\"182,62 210,34 210,90 182,118\" fill=\"#1f2937\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" data-view=\"1\" data-face=\"front\" points=\"126,62 182,62 182,118 126,118\" fill=\"#1f2937\" fill-opacity=\"0.0\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" data-view=\"1\" data-face=\"top\" data-label=\"L\" data-rot=\"0\" x=\"168\" y=\"48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">L</text>\n<text class=\"label\" data-view=\"1\" data-face=\"front\" data-label=\"C\" data-rot=\"0\" x=\"154\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"26\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"label\" data-view=\"1\" data-face=\"right\" data-label=\"R\" data-rot=\"0\" x=\"196\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#1f2937\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "J",
        "correct": false,
        "feedback": "Chose J. Named J, which sits on the same view as the top face C, so it is next to C and not on the bottom. The bottom face is opposite C.",
        "misconceptionId": "G8-WRONGOP:r11-A"
      },
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. Named R, which is the face opposite the front face E, instead of the face opposite the top face C. The bottom face is opposite C, which leaves P.",
        "misconceptionId": "G8-WRONGOP:r11-B"
      },
      {
        "text": "L",
        "correct": false,
        "feedback": "Chose L. Named L, which sits beside C in the second view, so it is next to C and not opposite it. The bottom face is opposite C.",
        "misconceptionId": "G8-WRONGOP:r11-C"
      },
      {
        "text": "P",
        "correct": true,
        "feedback": "Correct. The bottom face is opposite the top face C. C shares a view with E, J, L and R, so the letter never seen with C, which is P, is on the bottom."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the face opposite a given face.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r11-A",
        "description": "Chose J",
        "rootCause": "Wrong Operation Substituted — Named J, which sits on the same view as the top face C, so it is next to C and not on the bottom.",
        "remediation": "The bottom face is opposite C."
      },
      {
        "misconceptionId": "G8-WRONGOP:r11-B",
        "description": "Chose R",
        "rootCause": "Wrong Operation Substituted — Named R, which is the face opposite the front face E, instead of the face opposite the top face C.",
        "remediation": "The bottom face is opposite C, which leaves P."
      },
      {
        "misconceptionId": "G8-WRONGOP:r11-C",
        "description": "Chose L",
        "rootCause": "Wrong Operation Substituted — Named L, which sits beside C in the second view, so it is next to C and not opposite it.",
        "remediation": "The bottom face is opposite C."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of reasoning ideas",
    "question": "The names on a school notice are written in the code below. Who is the aunt of LEO? Code: each letter of a real name moves \\(2\\) places on Given: GXC is the mother of NGQ. Given: UCO is the sister of GXC. Given: DGP is the father of NGQ.",
    "options": [
      {
        "text": "SAM",
        "correct": true,
        "feedback": "Correct. Moving each letter back \\(2\\) places gives GXC = EVA, NGQ = LEO, UCO = SAM and DGP = BEN. SAM is the sister of EVA, who is LEO’s mother, so SAM is LEO’s aunt."
      },
      {
        "text": "EVA",
        "correct": false,
        "feedback": "Chose EVA. Stopped one chain step early. EVA is LEO’s mother, but the aunt is the mother’s sister, which is SAM.",
        "misconceptionId": "G8-STEPCOUNT:r12-B"
      },
      {
        "text": "BEN",
        "correct": false,
        "feedback": "Chose BEN. Picked the father of LEO. BEN is LEO’s father, and the aunt is the sister of a parent, which is SAM, the sister of the mother EVA.",
        "misconceptionId": "G8-OTHER:r12-C"
      },
      {
        "text": "LEO",
        "correct": false,
        "feedback": "Chose LEO. Named the person the question is about. LEO is the child, and the aunt of LEO is SAM, the sister of LEO’s mother EVA.",
        "misconceptionId": "G8-OTHER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for decoding coded names and joining two relations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:r12-B",
        "description": "Chose EVA",
        "rootCause": "Counting Pattern Step Misapplied — Stopped one chain step early.",
        "remediation": "EVA is LEO’s mother, but the aunt is the mother’s sister, which is SAM."
      },
      {
        "misconceptionId": "G8-OTHER:r12-C",
        "description": "Chose BEN",
        "rootCause": "Not Yet Grouped (Grade 8) — Picked the father of LEO.",
        "remediation": "BEN is LEO’s father, and the aunt is the sister of a parent, which is SAM, the sister of the mother EVA."
      },
      {
        "misconceptionId": "G8-OTHER:r12-D",
        "description": "Chose LEO",
        "rootCause": "Not Yet Grouped (Grade 8) — Named the person the question is about.",
        "remediation": "LEO is the child, and the aunt of LEO is SAM, the sister of LEO’s mother EVA."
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
  title: "Logical Reasoning — Core Fluency",
  subtitle: "Grade 8 · Level 1 · Core Fluency",
  description: "Series and operations, coding, decoding and classification, relations, direction and rank, figure series and odd figure out, and mirror and water images, dice and cubes — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: number series and operations, codes and odd one out, relations, directions and rank, figure series, mirror and water images and dice, and problems that join two of these. Write your working on paper before you choose. A shift of 1 turns A into B, B into C and so on, and Z into A. Alphabet positions are A = 1 to Z = 26. North is up the page; turning right means turning 90 degrees clockwise from the way you face, and turning left means 90 degrees anticlockwise. In a row, places are counted from the left or from the right, and \"between\" does not count the two people named. Relations use only the usual words, such as father, uncle, cousin and niece. A mirror image is the left-right flip of a picture and a water image is its top-bottom flip. On a die, the six faces carry different labels, two opposite faces never show together, and pictures of a die are always of the same die. In a row of figures, every step changes in the same way. A pattern rule is named in the question or fixed by at least five terms. When a code gives the symbols new meanings, replace each symbol by what it now means and then work out the sum in the usual order: multiplication before addition and subtraction, otherwise from left to right. You do not need a calculator, and you may not use one. Some questions show a picture: read it carefully. A picture is drawn exactly as described, and each step in a row of figures changes in the same way.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
