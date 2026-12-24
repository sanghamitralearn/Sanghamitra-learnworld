// Bearings and Transformations — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-bearings-transformations-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch10BearingsTransformationsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-10-bearings-transformations";
const CHAPTER_NAME = "Bearings and Transformations";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Bearings",
  "C2": "Midpoint and distance on a grid",
  "C3": "Translation by a vector",
  "C4": "Reflection",
  "C5": "Rotation",
  "C6": "Enlargement"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Facing north, a ship turns a quarter turn clockwise. New bearing?",
    "options": [
      {
        "text": "\\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(180^{\\circ}\\). Took a quarter turn as \\(180^{\\circ}\\), which is a half turn; a full turn is \\(360^{\\circ}\\), so a quarter of it is \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w1-A"
      },
      {
        "text": "\\(270^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(270^{\\circ}\\). Turned the quarter turn anticlockwise (\\(360^{\\circ} − 90^{\\circ} = 270^{\\circ}\\)); the ship turns clockwise, so it faces \\(090^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w1-B"
      },
      {
        "text": "\\(090^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. A full turn is \\(360^{\\circ}\\), so a quarter turn is \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\), and the ship now faces \\(090^{\\circ}\\)."
      },
      {
        "text": "\\(045^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(045^{\\circ}\\). Halved the quarter turn \\((90^{\\circ} ÷ 2 = 45^{\\circ})\\); a quarter of \\(360^{\\circ}\\) is \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w1-D"
      }
    ],
    "retryHint": "A full turn is \\(360^{\\circ}\\); share it into four equal quarters and count clockwise from north.",
    "backward": "No Stage 7 source covers the bearings of compass directions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:w1-A",
        "description": "Chose \\(180^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took a quarter turn as \\(180^{\\circ}\\), which is a half turn; a full turn is \\(360^{\\circ}\\), so a quarter of it is \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w1-B",
        "description": "Chose \\(270^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the quarter turn anticlockwise (\\(360^{\\circ} − 90^{\\circ} = 270^{\\circ}\\)); the ship turns clockwise, so it faces \\(090^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w1-D",
        "description": "Chose \\(045^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Halved the quarter turn \\((90^{\\circ} ÷ 2 = 45^{\\circ})\\); a quarter of \\(360^{\\circ}\\) is \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "Which point is \\(3\\) units to the right of (\\(−2\\), \\(5\\))?",
    "options": [
      {
        "text": "(\\(−5\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(5\\)). Moved \\(3\\) units to the left \\((−2 − 3 = −5)\\); right means adding to the \\(x\\)-coordinate, \\(−2 + 3 = 1\\).",
        "misconceptionId": "G7-TRANSLATE:w2-A"
      },
      {
        "text": "(\\(1\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. Moving right adds \\(3\\) to the \\(x\\)-coordinate: \\(−2 + 3 = 1\\), and \\(y\\) stays \\(5\\)."
      },
      {
        "text": "(\\(1\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(8\\)). Added \\(3\\) to both coordinates (\\(−2 + 3 = 1\\) and \\(5 + 3 = 8\\)); moving right changes only the \\(x\\)-coordinate, so \\(y\\) stays \\(5\\).",
        "misconceptionId": "G7-INCOMPLETE:w2-C"
      },
      {
        "text": "(\\(−2\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(8\\)). Moved \\(3\\) units up \\((5 + 3 = 8)\\) instead of right; moving right changes only the \\(x\\)-coordinate: \\(−2 + 3 = 1\\).",
        "misconceptionId": "G7-TRANSLATE:w2-D"
      }
    ],
    "retryHint": "Moving right changes the \\(x\\)-coordinate only; the \\(y\\)-coordinate does not change.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:w2-A",
        "description": "Chose (\\(−5\\), \\(5\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved \\(3\\) units to the left \\((−2 − 3 = −5)\\); right means adding to the \\(x\\)-coordinate, \\(−2 + 3 = 1\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w2-C",
        "description": "Chose (\\(1\\), \\(8\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(3\\) to both coordinates (\\(−2 + 3 = 1\\) and \\(5 + 3 = 8\\)); moving right changes only the \\(x\\)-coordinate, so \\(y\\) stays \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w2-D",
        "description": "Chose (\\(−2\\), \\(8\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved \\(3\\) units up \\((5 + 3 = 8)\\) instead of right; moving right changes only the \\(x\\)-coordinate: \\(−2 + 3 = 1\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "From the origin go \\(3\\) units right, \\(1\\) unit up. Where are you?",
    "options": [
      {
        "text": "(\\(3\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. \\(3\\) units right gives the first number \\(3\\), and \\(1\\) unit up gives the second number \\(1\\), so you are at (\\(3\\), \\(1\\))."
      },
      {
        "text": "(\\(1\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(3\\)). Put the \\(1\\) up first and the \\(3\\) right second. The first number is the move right: \\(3\\) right gives \\(3\\) and \\(1\\) up gives \\(1\\), so you are at (\\(3\\), \\(1\\)).",
        "misconceptionId": "G7-TRANSLATE:w3-B"
      },
      {
        "text": "(\\(−3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(1\\)). Gave the move right a minus sign, as if it were a move left. \\(3\\) units right gives \\(3\\) and \\(1\\) unit up gives \\(1\\), so you are at (\\(3\\), \\(1\\)).",
        "misconceptionId": "G7-TRANSLATE:w3-C"
      },
      {
        "text": "(\\(3\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−1\\)). Gave the move up a minus sign, as if it were a move down. \\(1\\) unit up gives \\(1\\), so you are at (\\(3\\), \\(1\\)).",
        "misconceptionId": "G7-TRANSLATE:w3-D"
      }
    ],
    "retryHint": "Say where each move takes you from the origin: first the move right, then the move up.",
    "backward": "No Stage 7 source covers reading the coordinates of a point on a grid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:w3-B",
        "description": "Chose (\\(1\\), \\(3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Put the \\(1\\) up first and the \\(3\\) right second.",
        "remediation": "The first number is the move right: \\(3\\) right gives \\(3\\) and \\(1\\) up gives \\(1\\), so you are at (\\(3\\), \\(1\\))."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w3-C",
        "description": "Chose (\\(−3\\), \\(1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Gave the move right a minus sign, as if it were a move left.",
        "remediation": "\\(3\\) units right gives \\(3\\) and \\(1\\) unit up gives \\(1\\), so you are at (\\(3\\), \\(1\\))."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w3-D",
        "description": "Chose (\\(3\\), \\(−1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Gave the move up a minus sign, as if it were a move down.",
        "remediation": "\\(1\\) unit up gives \\(1\\), so you are at (\\(3\\), \\(1\\))."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Swap the two numbers in (\\(−6\\), \\(3\\)). Which pair results?",
    "options": [
      {
        "text": "(\\(−3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(6\\)). Swapped the numbers and also changed both signs; swapping alone puts \\(3\\) first and \\(−6\\) second: (\\(3\\), \\(−6\\)).",
        "misconceptionId": "G7-SIGN:w4-A"
      },
      {
        "text": "(\\(−6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(3\\)). Wrote the pair as it began; swapping puts \\(3\\) first and \\(−6\\) second: (\\(3\\), \\(−6\\)).",
        "misconceptionId": "G7-SWAP:w4-B"
      },
      {
        "text": "(\\(6\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−3\\)). Changed both signs and did not swap; swapping puts \\(3\\) first and \\(−6\\) second: (\\(3\\), \\(−6\\)).",
        "misconceptionId": "G7-SIGN:w4-C"
      },
      {
        "text": "(\\(3\\), \\(−6\\))",
        "correct": true,
        "feedback": "Correct. The second number \\(3\\) goes first and the first number \\(−6\\) goes second: (\\(3\\), \\(−6\\))."
      }
    ],
    "retryHint": "Write the second number first and the first number second.",
    "backward": "No Stage 7 source covers swapping the numbers of a point; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:w4-A",
        "description": "Chose (\\(−3\\), \\(6\\))",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the numbers and also changed both signs; swapping alone puts \\(3\\) first and \\(−6\\) second: (\\(3\\), \\(−6\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SWAP:w4-B",
        "description": "Chose (\\(−6\\), \\(3\\))",
        "rootCause": "Values Swapped (Order Confused) — Wrote the pair as it began; swapping puts \\(3\\) first and \\(−6\\) second: (\\(3\\), \\(−6\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-SIGN:w4-C",
        "description": "Chose (\\(6\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Changed both signs and did not swap; swapping puts \\(3\\) first and \\(−6\\) second: (\\(3\\), \\(−6\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A counter at (\\(3\\), \\(−2\\)) moves \\(4\\) units up. Where is it?",
    "options": [
      {
        "text": "(\\(7\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−2\\)). Moved \\(4\\) to the right \\((3 + 4 = 7)\\) instead of up; up changes the second number, \\(−2 + 4 = 2\\).",
        "misconceptionId": "G7-TRANSLATE:w5-A"
      },
      {
        "text": "(\\(3\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. Up changes the second number only: \\(−2 + 4 = 2\\), so the counter is at (\\(3\\), \\(2\\))."
      },
      {
        "text": "(\\(3\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−6\\)). Moved \\(4\\) down \\((−2 − 4 = −6)\\) instead of up; up adds to the second number, \\(−2 + 4 = 2\\).",
        "misconceptionId": "G7-TRANSLATE:w5-C"
      },
      {
        "text": "(\\(−1\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−2\\)). Moved \\(4\\) to the left \\((3 − 4 = −1)\\) instead of up; up changes the second number, \\(−2 + 4 = 2\\).",
        "misconceptionId": "G7-TRANSLATE:w5-D"
      }
    ],
    "retryHint": "Up changes the second number of the point; the first number stays the same.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:w5-A",
        "description": "Chose (\\(7\\), \\(−2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved \\(4\\) to the right \\((3 + 4 = 7)\\) instead of up; up changes the second number, \\(−2 + 4 = 2\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w5-C",
        "description": "Chose (\\(3\\), \\(−6\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved \\(4\\) down \\((−2 − 4 = −6)\\) instead of up; up adds to the second number, \\(−2 + 4 = 2\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w5-D",
        "description": "Chose (\\(−1\\), \\(−2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved \\(4\\) to the left \\((3 − 4 = −1)\\) instead of up; up changes the second number, \\(−2 + 4 = 2\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Which point is \\(3\\) units right, \\(5\\) units up from the origin O(\\(0\\), \\(0\\))?",
    "options": [
      {
        "text": "(\\(5\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(3\\)). Swapped the two numbers; the first number counts the move right and the second the move up, so \\(3\\) right and \\(5\\) up is (\\(3\\), \\(5\\)).",
        "misconceptionId": "G7-TRANSLATE:w6-A"
      },
      {
        "text": "(\\(3\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−5\\)). Read up as down, so the second number became negative; \\(5\\) up from O is a positive number, which gives (\\(3\\), \\(5\\)).",
        "misconceptionId": "G7-COORDORD:w6-B"
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. The first number is the move right, \\(3\\), and the second is the move up, \\(5\\), so the point is (\\(3\\), \\(5\\))."
      },
      {
        "text": "(\\(−3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(5\\)). Read right as left, so the first number became negative; \\(3\\) right of O is a positive number, which gives (\\(3\\), \\(5\\)).",
        "misconceptionId": "G7-SIGN:w6-D"
      }
    ],
    "retryHint": "The first number is across, the second is up.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:w6-A",
        "description": "Chose (\\(5\\), \\(3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Swapped the two numbers; the first number counts the move right and the second the move up, so \\(3\\) right and \\(5\\) up is (\\(3\\), \\(5\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-COORDORD:w6-B",
        "description": "Chose (\\(3\\), \\(−5\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Read up as down, so the second number became negative; \\(5\\) up from O is a positive number, which gives (\\(3\\), \\(5\\)).",
        "remediation": "A point is (across, up): the x-coordinate first, then the y-coordinate. A point on an axis has a zero coordinate."
      },
      {
        "misconceptionId": "G7-SIGN:w6-D",
        "description": "Chose (\\(−3\\), \\(5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Read right as left, so the first number became negative; \\(3\\) right of O is a positive number, which gives (\\(3\\), \\(5\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Facing west, a ship turns a quarter turn clockwise. New bearing?",
    "options": [
      {
        "text": "\\(270^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(270^{\\circ}\\). Gave the bearing the ship started on (west); it then turns a quarter turn clockwise, so it ends at \\(270^{\\circ} + 90^{\\circ} = 360^{\\circ}\\), which is north, \\(000^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:w7-A"
      },
      {
        "text": "\\(090^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(090^{\\circ}\\). Took one quarter turn from north (\\(000^{\\circ} + 90^{\\circ} = 090^{\\circ}\\)) and forgot where the ship started; west is \\(270^{\\circ}\\), and \\(270^{\\circ} + 90^{\\circ} = 360^{\\circ}\\), which is north, \\(000^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:w7-B"
      },
      {
        "text": "\\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(180^{\\circ}\\). Turned the quarter turn anticlockwise (\\(270^{\\circ} − 90^{\\circ} = 180^{\\circ}\\)); the ship turns clockwise, so it ends at \\(270^{\\circ} + 90^{\\circ} = 360^{\\circ}\\), which is north, \\(000^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:w7-C"
      },
      {
        "text": "\\(000^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. West is \\(270^{\\circ}\\), and a quarter turn clockwise adds \\(90^{\\circ}\\), so \\(270^{\\circ} + 90^{\\circ} = 360^{\\circ}\\), a full turn, which is north, \\(000^{\\circ}\\)."
      }
    ],
    "retryHint": "Start from the bearing of west and add one more quarter turn of \\(90^{\\circ}\\) clockwise.",
    "backward": "No Stage 7 source covers the bearings of compass directions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:w7-A",
        "description": "Chose \\(270^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Gave the bearing the ship started on (west); it then turns a quarter turn clockwise, so it ends at \\(270^{\\circ} + 90^{\\circ} = 360^{\\circ}\\), which is north, \\(000^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:w7-B",
        "description": "Chose \\(090^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Took one quarter turn from north (\\(000^{\\circ} + 90^{\\circ} = 090^{\\circ}\\)) and forgot where the ship started; west is \\(270^{\\circ}\\), and \\(270^{\\circ} + 90^{\\circ} = 360^{\\circ}\\), which is north, \\(000^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:w7-C",
        "description": "Chose \\(180^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Turned the quarter turn anticlockwise (\\(270^{\\circ} − 90^{\\circ} = 180^{\\circ}\\)); the ship turns clockwise, so it ends at \\(270^{\\circ} + 90^{\\circ} = 360^{\\circ}\\), which is north, \\(000^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Which point lies on the \\(y\\)-axis?",
    "options": [
      {
        "text": "(\\(0\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. Its \\(x\\)-coordinate is \\(0\\), so the point (\\(0\\), \\(6\\)) lies on the \\(y\\)-axis."
      },
      {
        "text": "(\\(6\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(0\\)). Read the point with its \\(y\\)-coordinate \\(0\\), which puts it on the \\(x\\)-axis; a point on the \\(y\\)-axis has \\(x\\)-coordinate \\(0\\).",
        "misconceptionId": "G7-REFLECT:w8-B"
      },
      {
        "text": "(\\(6\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(6\\)). Saw equal coordinates and took the point to be on an axis; neither coordinate is \\(0\\), so it is on neither axis.",
        "misconceptionId": "G7-COORDORD:w8-C"
      },
      {
        "text": "(\\(−6\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(6\\)). Took the minus sign to mean the point is on the \\(y\\)-axis; its \\(x\\)-coordinate is \\(−6\\), not \\(0\\), so it is off the axis.",
        "misconceptionId": "G7-REFLECT:w8-D"
      }
    ],
    "retryHint": "A point on the \\(y\\)-axis has \\(x\\)-coordinate \\(0\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:w8-B",
        "description": "Chose (\\(6\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Read the point with its \\(y\\)-coordinate \\(0\\), which puts it on the \\(x\\)-axis; a point on the \\(y\\)-axis has \\(x\\)-coordinate \\(0\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-COORDORD:w8-C",
        "description": "Chose (\\(6\\), \\(6\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Saw equal coordinates and took the point to be on an axis; neither coordinate is \\(0\\), so it is on neither axis.",
        "remediation": "A point is (across, up): the x-coordinate first, then the y-coordinate. A point on an axis has a zero coordinate."
      },
      {
        "misconceptionId": "G7-REFLECT:w8-D",
        "description": "Chose (\\(−6\\), \\(6\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the minus sign to mean the point is on the \\(y\\)-axis; its \\(x\\)-coordinate is \\(−6\\), not \\(0\\), so it is off the axis.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Find the bearing of south-east.",
    "options": [
      {
        "text": "\\(045^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(045^{\\circ}\\). Used the \\(45^{\\circ}\\) alone, which is the bearing of north-east; south-east is halfway between east and south, \\(090^{\\circ} + 45^{\\circ} = 135^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d1-A"
      },
      {
        "text": "\\(135^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. South-east lies halfway between east \\((090^{\\circ})\\) and south \\((180^{\\circ})\\), so its bearing is \\(090^{\\circ} + 45^{\\circ} = 135^{\\circ}\\)."
      },
      {
        "text": "\\(225^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(225^{\\circ}\\). Went \\(45^{\\circ}\\) past south (\\(180^{\\circ} + 45^{\\circ} = 225^{\\circ}\\)), which is south-west; south-east is \\(45^{\\circ}\\) before south, \\(180^{\\circ} − 45^{\\circ} = 135^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d1-C"
      },
      {
        "text": "\\(315^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(315^{\\circ}\\). Measured \\(45^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 45^{\\circ} = 315^{\\circ}\\)), which is north-west; bearings turn clockwise, and south-east is \\(135^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers the bearings of compass directions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:d1-A",
        "description": "Chose \\(045^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Used the \\(45^{\\circ}\\) alone, which is the bearing of north-east; south-east is halfway between east and south, \\(090^{\\circ} + 45^{\\circ} = 135^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d1-C",
        "description": "Chose \\(225^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Went \\(45^{\\circ}\\) past south (\\(180^{\\circ} + 45^{\\circ} = 225^{\\circ}\\)), which is south-west; south-east is \\(45^{\\circ}\\) before south, \\(180^{\\circ} − 45^{\\circ} = 135^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d1-D",
        "description": "Chose \\(315^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Measured \\(45^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 45^{\\circ} = 315^{\\circ}\\)), which is north-west; bearings turn clockwise, and south-east is \\(135^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Reflect A(\\(4\\), \\(5\\)) in the \\(y\\)-axis. Find A'.",
    "options": [
      {
        "text": "(\\(4\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−5\\)). Changed the sign of \\(y\\), which is a reflection in the \\(x\\)-axis; the \\(y\\)-axis changes the sign of \\(x\\), so (\\(−4\\), \\(5\\)).",
        "misconceptionId": "G7-REFLECT:d2-A"
      },
      {
        "text": "(\\(−4\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−5\\)). Changed both signs; a reflection in the \\(y\\)-axis changes only the sign of \\(x\\), so (\\(−4\\), \\(5\\)).",
        "misconceptionId": "G7-REFLECT:d2-B"
      },
      {
        "text": "(\\(5\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(4\\)). Swapped the coordinates, which is a reflection in the line \\(y = x\\); the \\(y\\)-axis changes the sign of \\(x\\), so (\\(−4\\), \\(5\\)).",
        "misconceptionId": "G7-REFLECT:d2-C"
      },
      {
        "text": "(\\(−4\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. The \\(y\\)-axis keeps \\(y\\) and changes the sign of \\(x\\): A(\\(4\\), \\(5\\)) goes to A'(\\(−4\\), \\(5\\))."
      }
    ],
    "backward": "No Stage 7 source covers reflection of a point in the \\(x\\)-axis or the \\(y\\)-axis; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d2-A",
        "description": "Chose (\\(4\\), \\(−5\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\), which is a reflection in the \\(x\\)-axis; the \\(y\\)-axis changes the sign of \\(x\\), so (\\(−4\\), \\(5\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:d2-B",
        "description": "Chose (\\(−4\\), \\(−5\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed both signs; a reflection in the \\(y\\)-axis changes only the sign of \\(x\\), so (\\(−4\\), \\(5\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:d2-C",
        "description": "Chose (\\(5\\), \\(4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Swapped the coordinates, which is a reflection in the line \\(y = x\\); the \\(y\\)-axis changes the sign of \\(x\\), so (\\(−4\\), \\(5\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Read the coordinates of point P from the grid.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 516\" width=\"516\" height=\"516\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −8 to 8; point P is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −8 to 8; point P is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"482\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"482\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"482\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"482\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"494\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,258 491,253 491,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"492\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"253\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"253\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"253\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"202\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(6\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−2\\)). Wrote the up-and-down number first. P is \\(2\\) units left of the \\(y\\)-axis, so the first number is \\(−2\\), and \\(6\\) up gives the second number \\(6\\): P is (\\(−2\\), \\(6\\)).",
        "misconceptionId": "G7-COORDORD:d3-A"
      },
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(6\\)). Lost the minus sign on the first number. P is to the left of the \\(y\\)-axis, so the first number is \\(−2\\) and P is (\\(−2\\), \\(6\\)).",
        "misconceptionId": "G7-SIGN:d3-B"
      },
      {
        "text": "(\\(−2\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. P is \\(2\\) units left of the \\(y\\)-axis and \\(6\\) units above the \\(x\\)-axis, so its coordinates are (\\(−2\\), \\(6\\))."
      },
      {
        "text": "(\\(−2\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−6\\)). Gave the second number a minus sign too. P is above the \\(x\\)-axis, so the second number is \\(6\\) and P is (\\(−2\\), \\(6\\)).",
        "misconceptionId": "G7-COORDORD:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers reading the coordinates of a point on a grid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORD:d3-A",
        "description": "Chose (\\(6\\), \\(−2\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Wrote the up-and-down number first.",
        "remediation": "P is \\(2\\) units left of the \\(y\\)-axis, so the first number is \\(−2\\), and \\(6\\) up gives the second number \\(6\\): P is (\\(−2\\), \\(6\\))."
      },
      {
        "misconceptionId": "G7-SIGN:d3-B",
        "description": "Chose (\\(2\\), \\(6\\))",
        "rootCause": "Sign Error (Negative Numbers) — Lost the minus sign on the first number.",
        "remediation": "P is to the left of the \\(y\\)-axis, so the first number is \\(−2\\) and P is (\\(−2\\), \\(6\\))."
      },
      {
        "misconceptionId": "G7-COORDORD:d3-D",
        "description": "Chose (\\(−2\\), \\(−6\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Gave the second number a minus sign too.",
        "remediation": "P is above the \\(x\\)-axis, so the second number is \\(6\\) and P is (\\(−2\\), \\(6\\))."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Turn A(\\(6\\), \\(−3\\)) through \\(180^{\\circ}\\) about the origin. Find A'.",
    "options": [
      {
        "text": "(\\(−6\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. A half-turn changes both signs: (\\(6\\), \\(−3\\)) becomes (\\(−6\\), \\(3\\))."
      },
      {
        "text": "(\\(6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(3\\)). Changed only the sign of \\(y\\); a half-turn changes both signs: (\\(−6\\), \\(3\\)).",
        "misconceptionId": "G7-ROTATE:d4-B"
      },
      {
        "text": "(\\(−3\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−6\\)). Turned \\(90^{\\circ}\\) clockwise, (\\(6\\), \\(−3\\)) to (\\(−3\\), \\(−6\\)); a half-turn changes both signs: (\\(−6\\), \\(3\\)).",
        "misconceptionId": "G7-ROTATE:d4-C"
      },
      {
        "text": "(\\(−6\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−3\\)). Changed only the sign of \\(x\\); a half-turn changes both signs: (\\(−6\\), \\(3\\)).",
        "misconceptionId": "G7-ROTATE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers the half-turn of a point; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d4-B",
        "description": "Chose (\\(6\\), \\(3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Changed only the sign of \\(y\\); a half-turn changes both signs: (\\(−6\\), \\(3\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d4-C",
        "description": "Chose (\\(−3\\), \\(−6\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned \\(90^{\\circ}\\) clockwise, (\\(6\\), \\(−3\\)) to (\\(−3\\), \\(−6\\)); a half-turn changes both signs: (\\(−6\\), \\(3\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d4-D",
        "description": "Chose (\\(−6\\), \\(−3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Changed only the sign of \\(x\\); a half-turn changes both signs: (\\(−6\\), \\(3\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "Translate A(\\(1\\), \\(3\\)) by \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\). Find A'.",
    "options": [
      {
        "text": "(\\(5\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(6\\)). Got the first number right but added \\(3\\) to the second coordinate \\((3 + 3 = 6)\\); the bottom number is \\(−3\\), a move down, so \\(3 + (−3) = 0\\).",
        "misconceptionId": "G7-TRANSLATE:d5-A"
      },
      {
        "text": "(\\(−2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(7\\)). Added the top number \\(4\\) to the second coordinate and the bottom number \\(−3\\) to the first (\\(1 + (−3) = −2\\) and \\(3 + 4 = 7\\)); the top number moves along, the bottom number moves up or down: (\\(5\\), \\(0\\)).",
        "misconceptionId": "G7-COORDORDER:d5-B"
      },
      {
        "text": "(\\(−3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(6\\)). Took the vector away from A (\\(1 − 4 = −3\\) and \\(3 − (−3) = 6\\)) instead of adding it; the image is A plus the vector, (\\(5\\), \\(0\\)).",
        "misconceptionId": "G7-OPSWAP:d5-C"
      },
      {
        "text": "(\\(5\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. First number: \\(1 + 4 = 5\\); second number: \\(3 + (−3) = 0\\). So A' is (\\(5\\), \\(0\\))."
      }
    ],
    "backward": "No Stage 7 source covers the image of a point under a translation vector; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:d5-A",
        "description": "Chose (\\(5\\), \\(6\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Got the first number right but added \\(3\\) to the second coordinate \\((3 + 3 = 6)\\); the bottom number is \\(−3\\), a move down, so \\(3 + (−3) = 0\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-COORDORDER:d5-B",
        "description": "Chose (\\(−2\\), \\(7\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Added the top number \\(4\\) to the second coordinate and the bottom number \\(−3\\) to the first (\\(1 + (−3) = −2\\) and \\(3 + 4 = 7\\)); the top number moves along, the bottom number moves up or down: (\\(5\\), \\(0\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-OPSWAP:d5-C",
        "description": "Chose (\\(−3\\), \\(6\\))",
        "rootCause": "Wrong Operation Substituted — Took the vector away from A (\\(1 − 4 = −3\\) and \\(3 − (−3) = 6\\)) instead of adding it; the image is A plus the vector, (\\(5\\), \\(0\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Enlarge A(\\(3\\), \\(1\\)) by scale factor \\(2\\), centre O(\\(0\\), \\(0\\)). Find A'.",
    "options": [
      {
        "text": "(\\(5\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(3\\)). Added \\(2\\) to each number, \\(3 + 2\\) and \\(1 + 2\\), instead of multiplying; from the centre O each number is multiplied, \\(2 × 3 = 6\\) and \\(2 × 1 = 2\\), so A' is (\\(6\\), \\(2\\)).",
        "misconceptionId": "G7-OPSWAP:d6-A"
      },
      {
        "text": "(\\(6\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. From the centre O(\\(0\\), \\(0\\)) each number is multiplied by \\(2\\): \\(2 × 3 = 6\\) and \\(2 × 1 = 2\\), so A' is (\\(6\\), \\(2\\))."
      },
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(6\\)). Doubled both numbers but wrote them the wrong way round, \\(2 × 1\\) first and \\(2 × 3\\) second; the first number of A' comes from the first number of A, \\(2 × 3 = 6\\), so A' is (\\(6\\), \\(2\\)).",
        "misconceptionId": "G7-SWAP:d6-C"
      },
      {
        "text": "(\\(6\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(1\\)). Multiplied only the first number, \\(2 × 3 = 6\\), and left the second as \\(1\\); both numbers are multiplied, \\(2 × 1 = 2\\), so A' is (\\(6\\), \\(2\\)).",
        "misconceptionId": "G7-INCOMPLETE:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers the image of a point enlarged from the origin; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d6-A",
        "description": "Chose (\\(5\\), \\(3\\))",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) to each number, \\(3 + 2\\) and \\(1 + 2\\), instead of multiplying; from the centre O each number is multiplied, \\(2 × 3 = 6\\) and \\(2 × 1 = 2\\), so A' is (\\(6\\), \\(2\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SWAP:d6-C",
        "description": "Chose (\\(2\\), \\(6\\))",
        "rootCause": "Values Swapped (Order Confused) — Doubled both numbers but wrote them the wrong way round, \\(2 × 1\\) first and \\(2 × 3\\) second; the first number of A' comes from the first number of A, \\(2 × 3 = 6\\), so A' is (\\(6\\), \\(2\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-D",
        "description": "Chose (\\(6\\), \\(1\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the first number, \\(2 × 3 = 6\\), and left the second as \\(1\\); both numbers are multiplied, \\(2 × 1 = 2\\), so A' is (\\(6\\), \\(2\\)).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(180^{\\circ}\\) is the direction south.",
        "correct": true,
        "feedback": "Correct. A half turn clockwise from north, \\(180^{\\circ}\\), points the opposite way to north, which is south."
      },
      {
        "text": "\\(000^{\\circ}\\) is the direction east.",
        "correct": false,
        "feedback": "Chose \\(000^{\\circ}\\) is the direction east. \\(000^{\\circ}\\) lies straight along the north line, so it is north; east is a quarter turn clockwise, \\(090^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d7-B"
      },
      {
        "text": "\\(090^{\\circ}\\) is the direction south.",
        "correct": false,
        "feedback": "Chose \\(090^{\\circ}\\) is the direction south. A quarter turn clockwise from north points east, so \\(090^{\\circ}\\) is east; south needs a half turn, \\(180^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d7-C"
      },
      {
        "text": "\\(270^{\\circ}\\) is the direction east.",
        "correct": false,
        "feedback": "Chose \\(270^{\\circ}\\) is the direction east. Measured the quarter turn anticlockwise (\\(360^{\\circ} − 90^{\\circ} = 270^{\\circ}\\)), which points west; bearings turn clockwise, so east is \\(090^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers matching a bearing to its direction; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:d7-B",
        "description": "Chose \\(000^{\\circ}\\) is the direction east.",
        "rootCause": "Bearing Angle Measured From the Wrong Line — \\(000^{\\circ}\\) lies straight along the north line, so it is north; east is a quarter turn clockwise, \\(090^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d7-C",
        "description": "Chose \\(090^{\\circ}\\) is the direction south.",
        "rootCause": "Bearing Angle Measured From the Wrong Line — A quarter turn clockwise from north points east, so \\(090^{\\circ}\\) is east; south needs a half turn, \\(180^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d7-D",
        "description": "Chose \\(270^{\\circ}\\) is the direction east.",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Measured the quarter turn anticlockwise (\\(360^{\\circ} − 90^{\\circ} = 270^{\\circ}\\)), which points west; bearings turn clockwise, so east is \\(090^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Reflect A(\\(0\\), \\(4\\)) in the line \\(x = 1\\). Find A'.",
    "options": [
      {
        "text": "(\\(1\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(4\\)). Moved A to the mirror line and stopped; A is \\(1\\) unit from \\(x = 1\\), so A' is \\(1\\) unit on the other side: \\(x = 1 + 1 = 2\\).",
        "misconceptionId": "G7-LINESYM:d8-A"
      },
      {
        "text": "(\\(−1\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(4\\)). Moved A a further unit away on the same side \\((0 − 1 = −1)\\) instead of across the line; A' is \\(1\\) unit right of \\(x = 1\\), so \\(x = 2\\).",
        "misconceptionId": "G7-TRANSLATE:d8-B"
      },
      {
        "text": "(\\(2\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. A is \\(1\\) unit left of \\(x = 1\\), so A' is \\(1\\) unit right of it: \\(x = 1 + 1 = 2\\), and \\(y\\) stays \\(4\\)."
      },
      {
        "text": "(\\(0\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−4\\)). Changed the sign of \\(y\\), a reflection in the \\(x\\)-axis; the mirror \\(x = 1\\) is vertical, so \\(y\\) stays \\(4\\) and \\(x\\) becomes \\(2\\).",
        "misconceptionId": "G7-REFLECT:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers reflection of a point in a vertical or horizontal line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d8-A",
        "description": "Chose (\\(1\\), \\(4\\))",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Moved A to the mirror line and stopped; A is \\(1\\) unit from \\(x = 1\\), so A' is \\(1\\) unit on the other side: \\(x = 1 + 1 = 2\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d8-B",
        "description": "Chose (\\(−1\\), \\(4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved A a further unit away on the same side \\((0 − 1 = −1)\\) instead of across the line; A' is \\(1\\) unit right of \\(x = 1\\), so \\(x = 2\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-REFLECT:d8-D",
        "description": "Chose (\\(0\\), \\(−4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\), a reflection in the \\(x\\)-axis; the mirror \\(x = 1\\) is vertical, so \\(y\\) stays \\(4\\) and \\(x\\) becomes \\(2\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "How far is A(\\(2\\), \\(7\\)) from B(\\(2\\), \\(1\\))?",
    "options": [
      {
        "text": "\\(8\\) units",
        "correct": false,
        "feedback": "Chose \\(8\\) units. Added the two second numbers, \\(7 + 1 = 8\\), instead of subtracting. Both points are above the \\(x\\)-axis, so the distance is \\(7 − 1 = 6\\) units.",
        "misconceptionId": "G7-OPSWAP:d9-A"
      },
      {
        "text": "\\(7\\) units",
        "correct": false,
        "feedback": "Chose \\(7\\) units. Counted the points \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\) along the line, both ends included. The distance counts the steps between them: \\(7 − 1 = 6\\) units.",
        "misconceptionId": "G7-COUNT:d9-B"
      },
      {
        "text": "\\(6\\) units",
        "correct": true,
        "feedback": "Correct. A and B have the same first number, \\(2\\), so the distance is the gap between the second numbers: \\(7 − 1 = 6\\) units."
      },
      {
        "text": "\\(5\\) units",
        "correct": false,
        "feedback": "Chose \\(5\\) units. Subtracted the first number from a second number, \\(7 − 2 = 5\\). Both points have first number \\(2\\), so the distance is the gap between the second numbers: \\(7 − 1 = 6\\) units.",
        "misconceptionId": "G7-COORDORD:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the distance between two points on a grid line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d9-A",
        "description": "Chose \\(8\\) units",
        "rootCause": "Wrong Operation Substituted — Added the two second numbers, \\(7 + 1 = 8\\), instead of subtracting.",
        "remediation": "Both points are above the \\(x\\)-axis, so the distance is \\(7 − 1 = 6\\) units."
      },
      {
        "misconceptionId": "G7-COUNT:d9-B",
        "description": "Chose \\(7\\) units",
        "rootCause": "Counting Off-By-One — Counted the points \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\) along the line, both ends included.",
        "remediation": "The distance counts the steps between them: \\(7 − 1 = 6\\) units."
      },
      {
        "misconceptionId": "G7-COORDORD:d9-D",
        "description": "Chose \\(5\\) units",
        "rootCause": "Coordinates Written in the Wrong Order — Subtracted the first number from a second number, \\(7 − 2 = 5\\).",
        "remediation": "Both points have first number \\(2\\), so the distance is the gap between the second numbers: \\(7 − 1 = 6\\) units."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Turn B(\\(−2\\), \\(5\\)) through \\(90^{\\circ}\\) clockwise about the origin. Find B'.",
    "options": [
      {
        "text": "(\\(2\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−5\\)). Turned through \\(180^{\\circ}\\), (\\(−2\\), \\(5\\)) to (\\(2\\), \\(−5\\)), instead of a quarter-turn; the quarter-turn clockwise gives (\\(5\\), \\(2\\)).",
        "misconceptionId": "G7-ROTATE:d10-A"
      },
      {
        "text": "(\\(−5\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−2\\)). Turned anticlockwise instead, (\\(−2\\), \\(5\\)) to (\\(−5\\), \\(−2\\)); the turn is clockwise, so the result is (\\(5\\), \\(2\\)).",
        "misconceptionId": "G7-ROTATE:d10-B"
      },
      {
        "text": "(\\(5\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−2\\)). Swapped the numbers and kept both signs, (\\(5\\), \\(−2\\)), which is not a turn; after the swap the old \\(x\\) changes sign: (\\(5\\), \\(2\\)).",
        "misconceptionId": "G7-ROTATE:d10-C"
      },
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. A \\(90^{\\circ}\\) clockwise turn makes the new \\(x\\) the old \\(y\\), \\(5\\), and the new \\(y\\) the opposite of the old \\(x\\), \\(2\\): (\\(5\\), \\(2\\))."
      }
    ],
    "backward": "No Stage 7 source covers the quarter-turn of a point about the origin; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d10-A",
        "description": "Chose (\\(2\\), \\(−5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned through \\(180^{\\circ}\\), (\\(−2\\), \\(5\\)) to (\\(2\\), \\(−5\\)), instead of a quarter-turn; the quarter-turn clockwise gives (\\(5\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d10-B",
        "description": "Chose (\\(−5\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned anticlockwise instead, (\\(−2\\), \\(5\\)) to (\\(−5\\), \\(−2\\)); the turn is clockwise, so the result is (\\(5\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d10-C",
        "description": "Chose (\\(5\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the numbers and kept both signs, (\\(5\\), \\(−2\\)), which is not a turn; after the swap the old \\(x\\) changes sign: (\\(5\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "Robot R at (\\(−2\\), \\(2\\)) moves by \\(\\begin{pmatrix}0\\\\5\\end{pmatrix}\\). Find R'.",
    "options": [
      {
        "text": "(\\(3\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(2\\)). Added the top number \\(0\\) to the second coordinate and the bottom number \\(5\\) to the first (\\(−2 + 5 = 3\\) and \\(2 + 0 = 2\\)); the bottom number moves the point up, \\(2 + 5 = 7\\).",
        "misconceptionId": "G7-COORDORDER:d11-A"
      },
      {
        "text": "(\\(−2\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. The top number \\(0\\) leaves the first coordinate at \\(−2\\); the bottom number \\(5\\) moves the point up, \\(2 + 5 = 7\\). So R' is (\\(−2\\), \\(7\\))."
      },
      {
        "text": "(\\(3\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(7\\)). Ignored the \\(0\\) and added \\(5\\) to both coordinates (\\(−2 + 5 = 3\\) and \\(2 + 5 = 7\\)); the top number \\(0\\) leaves the first coordinate at \\(−2\\).",
        "misconceptionId": "G7-COORDORDER:d11-C"
      },
      {
        "text": "(\\(−2\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−3\\)). Took the vector away from R \\((2 − 5 = −3)\\), which moves the robot down; the image is R plus the vector, \\(2 + 5 = 7\\).",
        "misconceptionId": "G7-REFLECT:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers the image of a point under a translation vector; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:d11-A",
        "description": "Chose (\\(3\\), \\(2\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Added the top number \\(0\\) to the second coordinate and the bottom number \\(5\\) to the first (\\(−2 + 5 = 3\\) and \\(2 + 0 = 2\\)); the bottom number moves the point up, \\(2 + 5 = 7\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-COORDORDER:d11-C",
        "description": "Chose (\\(3\\), \\(7\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Ignored the \\(0\\) and added \\(5\\) to both coordinates (\\(−2 + 5 = 3\\) and \\(2 + 5 = 7\\)); the top number \\(0\\) leaves the first coordinate at \\(−2\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-REFLECT:d11-D",
        "description": "Chose (\\(−2\\), \\(−3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the vector away from R \\((2 − 5 = −3)\\), which moves the robot down; the image is R plus the vector, \\(2 + 5 = 7\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Scale factor \\(3\\) enlarges a \\(6\\) cm side. Find the image side.",
    "options": [
      {
        "text": "\\(18\\) cm",
        "correct": true,
        "feedback": "Correct. The side is multiplied by the scale factor, \\(3 × 6 = 18\\) cm."
      },
      {
        "text": "\\(2\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm. Divided the side by the scale factor, \\(6 ÷ 3 = 2\\), which makes the image smaller; an enlargement multiplies, so the image side is \\(3 × 6 = 18\\) cm.",
        "misconceptionId": "G7-ENLARGE:d12-B"
      },
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Added the scale factor to the side, \\(6 + 3 = 9\\), instead of multiplying; the image side is \\(3 × 6 = 18\\) cm.",
        "misconceptionId": "G7-OPSWAP:d12-C"
      },
      {
        "text": "\\(21\\) cm",
        "correct": false,
        "feedback": "Chose \\(21\\) cm. Multiplied, \\(3 × 6 = 18\\), and then added the scale factor on again, \\(18 + 3 = 21\\); the multiplication is the whole answer, so the image side is \\(3 × 6 = 18\\) cm.",
        "misconceptionId": "G7-ENLARGE:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers the image side of an enlargement; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ENLARGE:d12-B",
        "description": "Chose \\(2\\) cm",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Divided the side by the scale factor, \\(6 ÷ 3 = 2\\), which makes the image smaller; an enlargement multiplies, so the image side is \\(3 × 6 = 18\\) cm.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-OPSWAP:d12-C",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the scale factor to the side, \\(6 + 3 = 9\\), instead of multiplying; the image side is \\(3 × 6 = 18\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-ENLARGE:d12-D",
        "description": "Chose \\(21\\) cm",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Multiplied, \\(3 × 6 = 18\\), and then added the scale factor on again, \\(18 + 3 = 21\\); the multiplication is the whole answer, so the image side is \\(3 × 6 = 18\\) cm.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Find the bearing of B from A.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 242.4 402\" width=\"242.4\" height=\"402\" role=\"img\" aria-label=\"A bearing diagram with points A and B; leg AB is labelled 5 km; a north line is drawn at A; a compass rose with 4 points (N, E, S, W) is drawn at A.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bearing diagram with points A and B; leg AB is labelled 5 km; a north line is drawn at A; a compass rose with 4 points (N, E, S, W) is drawn at A.</title>\n<line class=\"spoke\" x1=\"121.2\" y1=\"122\" x2=\"195.2\" y2=\"122\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"208.2\" y=\"122\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">E</text>\n<line class=\"spoke\" x1=\"121.2\" y1=\"122\" x2=\"121.2\" y2=\"196\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"121.2\" y=\"209\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">S</text>\n<line class=\"spoke\" x1=\"121.2\" y1=\"122\" x2=\"47.2\" y2=\"122\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"34.2\" y=\"122\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">W</text>\n<line class=\"leg\" x1=\"121.2\" y1=\"122\" x2=\"121.2\" y2=\"342\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"north\" x1=\"121.2\" y1=\"122\" x2=\"121.2\" y2=\"55\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 121.2 48 L 116.7 59 L 125.7 59 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"121.2\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<text class=\"dist-label\" x=\"98.52\" y=\"232\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">5 km</text>\n<circle class=\"pt\" cx=\"121.2\" cy=\"122\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"141\" y=\"141.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<circle class=\"pt\" cx=\"121.2\" cy=\"342\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"121.2\" y=\"362\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(090^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(090^{\\circ}\\). Used one quarter turn \\((90^{\\circ})\\) round from north, but the leg lies on the south spoke, two quarter turns clockwise, \\(90^{\\circ} + 90^{\\circ} = 180^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d13-A"
      },
      {
        "text": "\\(270^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(270^{\\circ}\\). Used three quarter turns (\\(90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}\\)), which reaches west; the leg lies on the south spoke, two quarter turns clockwise, \\(180^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d13-B"
      },
      {
        "text": "\\(000^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(000^{\\circ}\\). Read the north line through A, which is \\(000^{\\circ}\\), instead of the leg; the leg lies on the south spoke, \\(90^{\\circ} + 90^{\\circ} = 180^{\\circ}\\) clockwise from north.",
        "misconceptionId": "G7-BEARING:d13-C"
      },
      {
        "text": "\\(180^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Going clockwise from north, the south spoke is reached after two quarter turns, \\(90^{\\circ} + 90^{\\circ} = 180^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers reading a bearing from a figure; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:d13-A",
        "description": "Chose \\(090^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Used one quarter turn \\((90^{\\circ})\\) round from north, but the leg lies on the south spoke, two quarter turns clockwise, \\(90^{\\circ} + 90^{\\circ} = 180^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d13-B",
        "description": "Chose \\(270^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Used three quarter turns (\\(90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}\\)), which reaches west; the leg lies on the south spoke, two quarter turns clockwise, \\(180^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d13-C",
        "description": "Chose \\(000^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Read the north line through A, which is \\(000^{\\circ}\\), instead of the leg; the leg lies on the south spoke, \\(90^{\\circ} + 90^{\\circ} = 180^{\\circ}\\) clockwise from north.",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A' is the image of A. Find the mirror line.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 236\" width=\"320\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 4 and y from −1 to 5; point A at (−3, 2); point A prime at (1, 2); segment A to A prime is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 4 and y from −1 to 5; point A at (−3, 2); point A prime at (1, 2); segment A to A prime is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"298\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,174 295,169 295,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"212\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"169\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"202\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). Took the position of A' itself as the mirror; A' is the image, so the mirror lies between the two points, \\(2\\) units from each, at \\(x = −1\\).",
        "misconceptionId": "G7-REFLECT:d14-A"
      },
      {
        "text": "\\(x = −1\\)",
        "correct": true,
        "feedback": "Correct. A is at \\(x = −3\\) and A' at \\(x = 1\\), each \\(2\\) units from \\(x = −1\\), and \\(y\\) stays \\(2\\), so the mirror is \\(x = −1\\)."
      },
      {
        "text": "\\(y = 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2\\). Both points have \\(y = 2\\), so the line \\(y = 2\\) runs through them; the mirror must cross the middle of the gap between them, at \\(x = −1\\).",
        "misconceptionId": "G7-REFLECT:d14-C"
      },
      {
        "text": "\\(x = −3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\). Took the position of A itself as the mirror; A is \\(2\\) units to the left of the true mirror, which is \\(x = −1\\), midway to A'.",
        "misconceptionId": "G7-REFLECT:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a mirror line from an object and its image; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d14-A",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the position of A' itself as the mirror; A' is the image, so the mirror lies between the two points, \\(2\\) units from each, at \\(x = −1\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:d14-C",
        "description": "Chose \\(y = 2\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Both points have \\(y = 2\\), so the line \\(y = 2\\) runs through them; the mirror must cross the middle of the gap between them, at \\(x = −1\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:d14-D",
        "description": "Chose \\(x = −3\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the position of A itself as the mirror; A is \\(2\\) units to the left of the true mirror, which is \\(x = −1\\), midway to A'.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "M is the midpoint of AB. Read the coordinates of M.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 348\" width=\"516\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −2 to 8; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point M is plotted at a grid point, for its coordinates to be read from the picture; segment AB is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −2 to 8; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point M is plotted at a grid point, for its coordinates to be read from the picture; segment AB is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"494\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,258 491,253 491,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"324\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"253\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"146\" y1=\"146\" x2=\"314\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-M\" cx=\"230\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"223\" y=\"108\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">M</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−1\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. M is \\(1\\) unit left of the \\(y\\)-axis and \\(5\\) units above the \\(x\\)-axis, so its coordinates are (\\(−1\\), \\(5\\))."
      },
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(6\\)). Read the coordinates of B, the right end, instead of M. M is the marked point halfway along AB: \\(1\\) unit left of the \\(y\\)-axis and \\(5\\) units up, so M is (\\(−1\\), \\(5\\)).",
        "misconceptionId": "G7-WRONGOP:d15-B"
      },
      {
        "text": "(\\(5\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−1\\)). Swapped the two numbers. M is \\(1\\) unit left of the \\(y\\)-axis, so the first number is \\(−1\\), and \\(5\\) units up gives the second number \\(5\\): M is (\\(−1\\), \\(5\\)).",
        "misconceptionId": "G7-SWAP:d15-C"
      },
      {
        "text": "(\\(−4\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(4\\)). Read the coordinates of A, the left end, instead of M. M is the marked point halfway along AB: \\(1\\) unit left of the \\(y\\)-axis and \\(5\\) units up, so M is (\\(−1\\), \\(5\\)).",
        "misconceptionId": "G7-WRONGOP:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers reading the coordinates of a point on a grid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d15-B",
        "description": "Chose (\\(2\\), \\(6\\))",
        "rootCause": "Wrong Operation Substituted — Read the coordinates of B, the right end, instead of M.",
        "remediation": "M is the marked point halfway along AB: \\(1\\) unit left of the \\(y\\)-axis and \\(5\\) units up, so M is (\\(−1\\), \\(5\\))."
      },
      {
        "misconceptionId": "G7-SWAP:d15-C",
        "description": "Chose (\\(5\\), \\(−1\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two numbers.",
        "remediation": "M is \\(1\\) unit left of the \\(y\\)-axis, so the first number is \\(−1\\), and \\(5\\) units up gives the second number \\(5\\): M is (\\(−1\\), \\(5\\))."
      },
      {
        "misconceptionId": "G7-WRONGOP:d15-D",
        "description": "Chose (\\(−4\\), \\(4\\))",
        "rootCause": "Wrong Operation Substituted — Read the coordinates of A, the left end, instead of M.",
        "remediation": "M is the marked point halfway along AB: \\(1\\) unit left of the \\(y\\)-axis and \\(5\\) units up, so M is (\\(−1\\), \\(5\\))."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Which statement about turns about (\\(0\\), \\(0\\)) is true?",
    "options": [
      {
        "text": "\\(270^{\\circ}\\) clockwise and \\(90^{\\circ}\\) clockwise give the same image.",
        "correct": false,
        "feedback": "Chose \\(270^{\\circ}\\) clockwise and \\(90^{\\circ}\\) clockwise give the same image. Matched \\(270^{\\circ}\\) with \\(90^{\\circ}\\) and ignored the direction; a clockwise \\(90^{\\circ}\\) stops a quarter of the way round, not three quarters. The partner of \\(270^{\\circ}\\) clockwise is \\(90^{\\circ}\\) anticlockwise.",
        "misconceptionId": "G7-CONGRUENT:d16-A"
      },
      {
        "text": "\\(270^{\\circ}\\) clockwise and \\(180^{\\circ}\\) give the same image.",
        "correct": false,
        "feedback": "Chose \\(270^{\\circ}\\) clockwise and \\(180^{\\circ}\\) give the same image. Took \\(180^{\\circ}\\) as the nearest turn to \\(270^{\\circ}\\); \\(180^{\\circ}\\) is half a turn. The partner of \\(270^{\\circ}\\) clockwise is \\(90^{\\circ}\\) anticlockwise.",
        "misconceptionId": "G7-ROTATE:d16-B"
      },
      {
        "text": "\\(270^{\\circ}\\) clockwise and \\(90^{\\circ}\\) anticlockwise give the same image.",
        "correct": true,
        "feedback": "Correct. A turn of \\(270^{\\circ}\\) clockwise ends where a turn of \\(90^{\\circ}\\) anticlockwise ends, since \\(270^{\\circ} + 90^{\\circ}\\) makes a whole turn."
      },
      {
        "text": "\\(270^{\\circ}\\) clockwise and \\(270^{\\circ}\\) anticlockwise give the same image.",
        "correct": false,
        "feedback": "Chose \\(270^{\\circ}\\) clockwise and \\(270^{\\circ}\\) anticlockwise give the same image. Matched the amounts and ignored the directions; opposite directions end in different places. The partner of \\(270^{\\circ}\\) clockwise is \\(90^{\\circ}\\) anticlockwise.",
        "misconceptionId": "G7-CONGRUENT:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers equivalent turns; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENT:d16-A",
        "description": "Chose \\(270^{\\circ}\\) clockwise and \\(90^{\\circ}\\) clockwise give the same image.",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched \\(270^{\\circ}\\) with \\(90^{\\circ}\\) and ignored the direction; a clockwise \\(90^{\\circ}\\) stops a quarter of the way round, not three quarters.",
        "remediation": "The partner of \\(270^{\\circ}\\) clockwise is \\(90^{\\circ}\\) anticlockwise."
      },
      {
        "misconceptionId": "G7-ROTATE:d16-B",
        "description": "Chose \\(270^{\\circ}\\) clockwise and \\(180^{\\circ}\\) give the same image.",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took \\(180^{\\circ}\\) as the nearest turn to \\(270^{\\circ}\\); \\(180^{\\circ}\\) is half a turn.",
        "remediation": "The partner of \\(270^{\\circ}\\) clockwise is \\(90^{\\circ}\\) anticlockwise."
      },
      {
        "misconceptionId": "G7-CONGRUENT:d16-D",
        "description": "Chose \\(270^{\\circ}\\) clockwise and \\(270^{\\circ}\\) anticlockwise give the same image.",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched the amounts and ignored the directions; opposite directions end in different places.",
        "remediation": "The partner of \\(270^{\\circ}\\) clockwise is \\(90^{\\circ}\\) anticlockwise."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A' is the image of A. Find the translation vector.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; an arrow is drawn, for its start and end to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; an arrow is drawn, for its start and end to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"arrow\" x1=\"174\" y1=\"174\" x2=\"303.71\" y2=\"251.83\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<polygon class=\"arrow-head\" points=\"314,258 300.88,256.54 306.54,247.11\" fill=\"#b91c1c\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"314\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\begin{pmatrix}−3\\\\5\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−3\\\\5\\end{pmatrix}\\). Wrote the vector bottom number first; the top number is the move right or left (\\(5\\) right) and the bottom number is the move up or down (\\(3\\) down): \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-TRANSLATE:d17-A"
      },
      {
        "text": "\\(\\begin{pmatrix}5\\\\3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}5\\\\3\\end{pmatrix}\\). Got the \\(5\\) right but gave the move down a plus sign; down is negative, so the bottom number is \\(−3\\): \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-TRANSLATE:d17-B"
      },
      {
        "text": "\\(\\begin{pmatrix}−5\\\\3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−5\\\\3\\end{pmatrix}\\). Read the arrow the wrong way round (from A' back to A), which reverses both signs; A to A' is \\(5\\) right and \\(3\\) down, \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-SIGN:d17-C"
      },
      {
        "text": "\\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\)",
        "correct": true,
        "feedback": "Correct. From A to A' the arrow goes \\(5\\) right and \\(3\\) down, so the vector is \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\)."
      }
    ],
    "backward": "No Stage 7 source covers reading a translation vector from a picture; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:d17-A",
        "description": "Chose \\(\\begin{pmatrix}−3\\\\5\\end{pmatrix}\\)",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Wrote the vector bottom number first; the top number is the move right or left (\\(5\\) right) and the bottom number is the move up or down (\\(3\\) down): \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d17-B",
        "description": "Chose \\(\\begin{pmatrix}5\\\\3\\end{pmatrix}\\)",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Got the \\(5\\) right but gave the move down a plus sign; down is negative, so the bottom number is \\(−3\\): \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-SIGN:d17-C",
        "description": "Chose \\(\\begin{pmatrix}−5\\\\3\\end{pmatrix}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Read the arrow the wrong way round (from A' back to A), which reverses both signs; A to A' is \\(5\\) right and \\(3\\) down, \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "A \\(3\\) cm side becomes \\(12\\) cm. Find the scale factor.",
    "options": [
      {
        "text": "scale factor \\(9\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(9\\). Took away the old side from the new one, \\(12 − 3 = 9\\), which is how much it grew; the scale factor is how many times bigger, \\(12 ÷ 3 = 4\\).",
        "misconceptionId": "G7-ENLARGE:d18-A"
      },
      {
        "text": "scale factor \\(15\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(15\\). Added the two sides, \\(12 + 3 = 15\\), instead of comparing them; the scale factor is \\(12 ÷ 3 = 4\\).",
        "misconceptionId": "G7-ENLARGE:d18-B"
      },
      {
        "text": "scale factor \\(4\\)",
        "correct": true,
        "feedback": "Correct. The new side is \\(12\\) cm and the old side is \\(3\\) cm, so the scale factor is \\(12 ÷ 3 = 4\\)."
      },
      {
        "text": "scale factor \\(36\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(36\\). Multiplied the two sides, \\(12 × 3 = 36\\), instead of dividing; the scale factor is \\(12 ÷ 3 = 4\\).",
        "misconceptionId": "G7-OPSWAP:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the scale factor of an enlargement; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ENLARGE:d18-A",
        "description": "Chose scale factor \\(9\\)",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Took away the old side from the new one, \\(12 − 3 = 9\\), which is how much it grew; the scale factor is how many times bigger, \\(12 ÷ 3 = 4\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-ENLARGE:d18-B",
        "description": "Chose scale factor \\(15\\)",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the two sides, \\(12 + 3 = 15\\), instead of comparing them; the scale factor is \\(12 ÷ 3 = 4\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-OPSWAP:d18-D",
        "description": "Chose scale factor \\(36\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the two sides, \\(12 × 3 = 36\\), instead of dividing; the scale factor is \\(12 ÷ 3 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Find the bearing of B from A.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 395.34 381\" width=\"395.34\" height=\"381\" role=\"img\" aria-label=\"A bearing diagram with points A and B; leg AB is labelled 5 km; a north line is drawn at A; a compass rose with 8 points (N, NE, E, SE, S, SW, W, NW) is drawn at A.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bearing diagram with points A and B; leg AB is labelled 5 km; a north line is drawn at A; a compass rose with 8 points (N, NE, E, SE, S, SW, W, NW) is drawn at A.</title>\n<line class=\"spoke\" x1=\"274.14\" y1=\"256\" x2=\"326.47\" y2=\"203.67\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"335.66\" y=\"194.48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#6b7280\">NE</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"256\" x2=\"348.14\" y2=\"256\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"361.14\" y=\"256\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">E</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"256\" x2=\"326.47\" y2=\"308.33\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"335.66\" y=\"317.52\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#6b7280\">SE</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"256\" x2=\"274.14\" y2=\"330\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"274.14\" y=\"343\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">S</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"256\" x2=\"221.82\" y2=\"308.33\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"212.62\" y=\"317.52\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#6b7280\">SW</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"256\" x2=\"200.14\" y2=\"256\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"187.14\" y=\"256\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">W</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"256\" x2=\"221.82\" y2=\"203.67\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"212.62\" y=\"194.48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#6b7280\">NW</text>\n<line class=\"leg\" x1=\"274.14\" y1=\"256\" x2=\"54.14\" y2=\"36\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"north\" x1=\"274.14\" y1=\"256\" x2=\"274.14\" y2=\"189\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 274.14 182 L 269.64 193 L 278.64 193 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"274.14\" y=\"173\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<text class=\"dist-label\" x=\"180.93\" y=\"129.21\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">5 km</text>\n<circle class=\"pt\" cx=\"274.14\" cy=\"256\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"284.86\" y=\"281.87\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<circle class=\"pt\" cx=\"54.14\" cy=\"36\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"40\" y=\"50.14\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(045^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(045^{\\circ}\\). Used the \\(45^{\\circ}\\) between the leg and the north line as the bearing; the leg lies on the west side of north, so go clockwise the long way round, \\(360^{\\circ} − 45^{\\circ} = 315^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d19-A"
      },
      {
        "text": "\\(315^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The north-west spoke is \\(45^{\\circ}\\) short of a full turn clockwise from north, so its bearing is \\(360^{\\circ} − 45^{\\circ} = 315^{\\circ}\\)."
      },
      {
        "text": "\\(135^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(135^{\\circ}\\). Counted \\(45^{\\circ}\\) on from east (\\(090^{\\circ} + 45^{\\circ} = 135^{\\circ}\\)), which is south-east; the leg points north-west, \\(45^{\\circ}\\) before north, \\(360^{\\circ} − 45^{\\circ} = 315^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d19-C"
      },
      {
        "text": "\\(225^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(225^{\\circ}\\). Counted \\(45^{\\circ}\\) on from south (\\(180^{\\circ} + 45^{\\circ} = 225^{\\circ}\\)), which is south-west; the leg points north-west, \\(360^{\\circ} − 45^{\\circ} = 315^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a bearing from a figure; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:d19-A",
        "description": "Chose \\(045^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Used the \\(45^{\\circ}\\) between the leg and the north line as the bearing; the leg lies on the west side of north, so go clockwise the long way round, \\(360^{\\circ} − 45^{\\circ} = 315^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d19-C",
        "description": "Chose \\(135^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Counted \\(45^{\\circ}\\) on from east (\\(090^{\\circ} + 45^{\\circ} = 135^{\\circ}\\)), which is south-east; the leg points north-west, \\(45^{\\circ}\\) before north, \\(360^{\\circ} − 45^{\\circ} = 315^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d19-D",
        "description": "Chose \\(225^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Counted \\(45^{\\circ}\\) on from south (\\(180^{\\circ} + 45^{\\circ} = 225^{\\circ}\\)), which is south-west; the leg points north-west, \\(360^{\\circ} − 45^{\\circ} = 315^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Reflect A(\\(2\\), \\(4\\)) in the line \\(y = x\\). Find A'.",
    "options": [
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. A reflection in \\(y = x\\) swaps the coordinates, so A(\\(2\\), \\(4\\)) goes to A'(\\(4\\), \\(2\\))."
      },
      {
        "text": "(\\(−4\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−2\\)). Swapped the coordinates and also changed both signs, which is the rule for \\(y = −x\\); \\(y = x\\) only swaps: (\\(4\\), \\(2\\)).",
        "misconceptionId": "G7-COORDORDER:d20-B"
      },
      {
        "text": "(\\(−2\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−4\\)). Changed both signs and did not swap; \\(y = x\\) swaps the coordinates and leaves the signs, so (\\(4\\), \\(2\\)).",
        "misconceptionId": "G7-SIGN:d20-C"
      },
      {
        "text": "(\\(2\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−4\\)). Changed the sign of \\(y\\) only, a reflection in the \\(x\\)-axis; \\(y = x\\) swaps the coordinates, so (\\(4\\), \\(2\\)).",
        "misconceptionId": "G7-REFLECT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers reflection of a point in the line \\(y = x\\) or \\(y = −x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:d20-B",
        "description": "Chose (\\(−4\\), \\(−2\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates and also changed both signs, which is the rule for \\(y = −x\\); \\(y = x\\) only swaps: (\\(4\\), \\(2\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-SIGN:d20-C",
        "description": "Chose (\\(−2\\), \\(−4\\))",
        "rootCause": "Sign Error (Negative Numbers) — Changed both signs and did not swap; \\(y = x\\) swaps the coordinates and leaves the signs, so (\\(4\\), \\(2\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-REFLECT:d20-D",
        "description": "Chose (\\(2\\), \\(−4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\) only, a reflection in the \\(x\\)-axis; \\(y = x\\) swaps the coordinates, so (\\(4\\), \\(2\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Find the distance from A to B.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 348\" width=\"516\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −4 to 6; point A at (−6, 3); point B at (2, 3); segment AB is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −4 to 6; point A at (−6, 3); point B at (2, 3); segment AB is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"324\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) units",
        "correct": false,
        "feedback": "Chose \\(6\\) units. Measured only from A to the \\(y\\)-axis, the \\(6\\) units left of the axis. B is on the other side, \\(2\\) units to the right, so the distance is \\(6 + 2 = 8\\) units.",
        "misconceptionId": "G7-REFLECT:d21-A"
      },
      {
        "text": "\\(9\\) units",
        "correct": false,
        "feedback": "Chose \\(9\\) units. Counted the grid points from A to B, both ends included, which is \\(9\\) points. The distance counts the steps: \\(6 + 2 = 8\\) units.",
        "misconceptionId": "G7-GRIDDIST:d21-B"
      },
      {
        "text": "\\(8\\) units",
        "correct": true,
        "feedback": "Correct. A is \\(6\\) units left of the \\(y\\)-axis and B is \\(2\\) units right of it, so \\(AB = 6 + 2 = 8\\) units."
      },
      {
        "text": "\\(4\\) units",
        "correct": false,
        "feedback": "Chose \\(4\\) units. Subtracted the sizes, \\(6 − 2 = 4\\), as if both points were on the same side of the \\(y\\)-axis. They are on opposite sides, so the distances add: \\(6 + 2 = 8\\) units.",
        "misconceptionId": "G7-REFLECT:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers the distance between two points on a grid line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d21-A",
        "description": "Chose \\(6\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Measured only from A to the \\(y\\)-axis, the \\(6\\) units left of the axis.",
        "remediation": "B is on the other side, \\(2\\) units to the right, so the distance is \\(6 + 2 = 8\\) units."
      },
      {
        "misconceptionId": "G7-GRIDDIST:d21-B",
        "description": "Chose \\(9\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the grid points from A to B, both ends included, which is \\(9\\) points.",
        "remediation": "The distance counts the steps: \\(6 + 2 = 8\\) units."
      },
      {
        "misconceptionId": "G7-REFLECT:d21-D",
        "description": "Chose \\(4\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted the sizes, \\(6 − 2 = 4\\), as if both points were on the same side of the \\(y\\)-axis.",
        "remediation": "They are on opposite sides, so the distances add: \\(6 + 2 = 8\\) units."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Turn C(\\(6\\), \\(4\\)) through \\(90^{\\circ}\\) anticlockwise about the origin. Find C'.",
    "options": [
      {
        "text": "(\\(4\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−6\\)). Turned clockwise instead, (\\(6\\), \\(4\\)) to (\\(4\\), \\(−6\\)); the turn is anticlockwise, so the result is (\\(−4\\), \\(6\\)).",
        "misconceptionId": "G7-ROTATE:d22-A"
      },
      {
        "text": "(\\(−6\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−4\\)). Turned through \\(180^{\\circ}\\), (\\(6\\), \\(4\\)) to (\\(−6\\), \\(−4\\)), instead of a quarter-turn; the quarter-turn anticlockwise gives (\\(−4\\), \\(6\\)).",
        "misconceptionId": "G7-ROTATE:d22-B"
      },
      {
        "text": "(\\(−6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(4\\)). Changed only the sign of \\(x\\), (\\(−6\\), \\(4\\)), which is not a turn; the quarter-turn anticlockwise gives (\\(−4\\), \\(6\\)).",
        "misconceptionId": "G7-ROTATE:d22-C"
      },
      {
        "text": "(\\(−4\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. A \\(90^{\\circ}\\) anticlockwise turn takes (\\(6\\), \\(4\\)) to the opposite of the old \\(y\\), \\(−4\\), then the old \\(x\\), \\(6\\): (\\(−4\\), \\(6\\))."
      }
    ],
    "backward": "No Stage 7 source covers the quarter-turn of a point about the origin; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d22-A",
        "description": "Chose (\\(4\\), \\(−6\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned clockwise instead, (\\(6\\), \\(4\\)) to (\\(4\\), \\(−6\\)); the turn is anticlockwise, so the result is (\\(−4\\), \\(6\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d22-B",
        "description": "Chose (\\(−6\\), \\(−4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned through \\(180^{\\circ}\\), (\\(6\\), \\(4\\)) to (\\(−6\\), \\(−4\\)), instead of a quarter-turn; the quarter-turn anticlockwise gives (\\(−4\\), \\(6\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d22-C",
        "description": "Chose (\\(−6\\), \\(4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Changed only the sign of \\(x\\), (\\(−6\\), \\(4\\)), which is not a turn; the quarter-turn anticlockwise gives (\\(−4\\), \\(6\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "Triangle ABC maps to A'B'C'. Find the translation vector.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"314,118 426,118 314,62\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"202,202 314,202 202,146\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"314\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"307\" y=\"136\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"426\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"433\" y=\"136\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"314\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"307\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"202\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"196\" y=\"196\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"314\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"320\" y=\"196\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C'\" cx=\"202\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"195\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\)",
        "correct": true,
        "feedback": "Correct. A is at (\\(2\\), \\(3\\)) and A' is at (\\(−2\\), \\(0\\)), so A' is \\(4\\) left and \\(3\\) down of A: the vector is \\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\)."
      },
      {
        "text": "\\(\\begin{pmatrix}−3\\\\−4\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−3\\\\−4\\end{pmatrix}\\). Wrote the move up or down first; the top number is the move right or left (\\(4\\) left) and the bottom number is the move up or down (\\(3\\) down): \\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-TRANSLATE:d23-B"
      },
      {
        "text": "\\(\\begin{pmatrix}4\\\\3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}4\\\\3\\end{pmatrix}\\). Took the object minus the image (\\(2 − (−2) = 4\\) and \\(3 − 0 = 3\\)), which reverses both signs; the image is \\(4\\) left and \\(3\\) down of the object, \\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-REFLECT:d23-C"
      },
      {
        "text": "\\(\\begin{pmatrix}−8\\\\−3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−8\\\\−3\\end{pmatrix}\\). Paired A' with B instead of A (\\(−2 − 6 = −8\\) and \\(0 − 3 = −3\\)); the vector joins each point to its own image, A to A': \\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-VECTORWAY:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a translation vector from a picture; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:d23-B",
        "description": "Chose \\(\\begin{pmatrix}−3\\\\−4\\end{pmatrix}\\)",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Wrote the move up or down first; the top number is the move right or left (\\(4\\) left) and the bottom number is the move up or down (\\(3\\) down): \\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-REFLECT:d23-C",
        "description": "Chose \\(\\begin{pmatrix}4\\\\3\\end{pmatrix}\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the object minus the image (\\(2 − (−2) = 4\\) and \\(3 − 0 = 3\\)), which reverses both signs; the image is \\(4\\) left and \\(3\\) down of the object, \\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-VECTORWAY:d23-D",
        "description": "Chose \\(\\begin{pmatrix}−8\\\\−3\\end{pmatrix}\\)",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Paired A' with B instead of A (\\(−2 − 6 = −8\\) and \\(0 − 3 = −3\\)); the vector joins each point to its own image, A to A': \\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "\\(1\\) cm represents \\(4\\) km. Find the real length of \\(8\\) cm.",
    "options": [
      {
        "text": "\\(12\\) km",
        "correct": false,
        "feedback": "Chose \\(12\\) km. Added the numbers, \\(8 + 4 = 12\\), instead of multiplying; each of the \\(8\\) cm stands for \\(4\\) km, so the real length is \\(8 × 4 = 32\\) km.",
        "misconceptionId": "G7-OPSWAP:d24-A"
      },
      {
        "text": "\\(32\\) km",
        "correct": true,
        "feedback": "Correct. Each centimetre stands for \\(4\\) km, so \\(8\\) cm stands for \\(8 × 4 = 32\\) km."
      },
      {
        "text": "\\(4\\) km",
        "correct": false,
        "feedback": "Chose \\(4\\) km. Took the scale away from the map length, \\(8 − 4 = 4\\), instead of multiplying; the real length is \\(8 × 4 = 32\\) km.",
        "misconceptionId": "G7-OPSWAP:d24-C"
      },
      {
        "text": "\\(36\\) km",
        "correct": false,
        "feedback": "Chose \\(36\\) km. Multiplied, \\(8 × 4 = 32\\), and then added the \\(4\\) km on again, \\(32 + 4 = 36\\); the multiplication is the whole answer, so the real length is \\(8 × 4 = 32\\) km.",
        "misconceptionId": "G7-MAPSCALE:d24-D"
      }
    ],
    "backward": "Reading a map scale, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d24-A",
        "description": "Chose \\(12\\) km",
        "rootCause": "Wrong Operation Substituted — Added the numbers, \\(8 + 4 = 12\\), instead of multiplying; each of the \\(8\\) cm stands for \\(4\\) km, so the real length is \\(8 × 4 = 32\\) km.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:d24-C",
        "description": "Chose \\(4\\) km",
        "rootCause": "Wrong Operation Substituted — Took the scale away from the map length, \\(8 − 4 = 4\\), instead of multiplying; the real length is \\(8 × 4 = 32\\) km.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-MAPSCALE:d24-D",
        "description": "Chose \\(36\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Multiplied, \\(8 × 4 = 32\\), and then added the \\(4\\) km on again, \\(32 + 4 = 36\\); the multiplication is the whole answer, so the real length is \\(8 × 4 = 32\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Find the bearing of Q from P.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 395.34 247\" width=\"395.34\" height=\"247\" role=\"img\" aria-label=\"A bearing diagram with points P and Q; leg PQ is labelled 6 km; a north line is drawn at P; a compass rose with 8 points (N, NE, E, SE, S, SW, W, NW) is drawn at P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bearing diagram with points P and Q; leg PQ is labelled 6 km; a north line is drawn at P; a compass rose with 8 points (N, NE, E, SE, S, SW, W, NW) is drawn at P.</title>\n<line class=\"spoke\" x1=\"274.14\" y1=\"122\" x2=\"326.47\" y2=\"69.67\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"335.66\" y=\"60.48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#6b7280\">NE</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"122\" x2=\"348.14\" y2=\"122\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"361.14\" y=\"122\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">E</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"122\" x2=\"326.47\" y2=\"174.33\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"335.66\" y=\"183.52\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#6b7280\">SE</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"122\" x2=\"274.14\" y2=\"196\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"274.14\" y=\"209\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">S</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"122\" x2=\"221.82\" y2=\"174.33\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"212.62\" y=\"183.52\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#6b7280\">SW</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"122\" x2=\"200.14\" y2=\"122\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"187.14\" y=\"122\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">W</text>\n<line class=\"spoke\" x1=\"274.14\" y1=\"122\" x2=\"221.82\" y2=\"69.67\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>\n<text class=\"spoke-label\" x=\"212.62\" y=\"60.48\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"#6b7280\">NW</text>\n<line class=\"leg\" x1=\"274.14\" y1=\"122\" x2=\"54.14\" y2=\"122\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"north\" x1=\"274.14\" y1=\"122\" x2=\"274.14\" y2=\"55\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 274.14 48 L 269.64 59 L 278.64 59 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"274.14\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<text class=\"dist-label\" x=\"164.14\" y=\"107\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">6 km</text>\n<circle class=\"pt\" cx=\"274.14\" cy=\"122\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"284.86\" y=\"147.87\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<circle class=\"pt\" cx=\"54.14\" cy=\"122\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"40\" y=\"136.14\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(090^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(090^{\\circ}\\). Used the \\(90^{\\circ}\\) between the leg and the north line as the bearing; the leg lies on the west side of north, so go clockwise the long way round, \\(360^{\\circ} − 90^{\\circ} = 270^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r1-A"
      },
      {
        "text": "\\(315^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(315^{\\circ}\\). Counted seven spokes of \\(45^{\\circ}\\) clockwise, which reaches north-west \\((315^{\\circ})\\); the leg lies on the sixth spoke, three quarter turns, \\(90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r1-B"
      },
      {
        "text": "\\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(180^{\\circ}\\). Counted only two quarter turns (\\(90^{\\circ} + 90^{\\circ} = 180^{\\circ}\\)), which reaches south; the leg lies on the west spoke, a third quarter turn, \\(180^{\\circ} + 90^{\\circ} = 270^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r1-C"
      },
      {
        "text": "\\(270^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The west spoke is the sixth spoke of \\(45^{\\circ}\\) clockwise from north, which is three quarter turns, so its bearing is \\(90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a bearing from a figure.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:r1-A",
        "description": "Chose \\(090^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Used the \\(90^{\\circ}\\) between the leg and the north line as the bearing; the leg lies on the west side of north, so go clockwise the long way round, \\(360^{\\circ} − 90^{\\circ} = 270^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r1-B",
        "description": "Chose \\(315^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Counted seven spokes of \\(45^{\\circ}\\) clockwise, which reaches north-west \\((315^{\\circ})\\); the leg lies on the sixth spoke, three quarter turns, \\(90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r1-C",
        "description": "Chose \\(180^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Counted only two quarter turns (\\(90^{\\circ} + 90^{\\circ} = 180^{\\circ}\\)), which reaches south; the leg lies on the west spoke, a third quarter turn, \\(180^{\\circ} + 90^{\\circ} = 270^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A coin lies at P(\\(−3\\), \\(4\\)). Reflect it in \\(y = x\\). Find P'.",
    "options": [
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(3\\)). Swapped the numbers but dropped the minus sign; the minus belongs to the \\(−3\\) and travels with it, so (\\(−3\\), \\(4\\)) becomes (\\(4\\), \\(−3\\)).",
        "misconceptionId": "G7-CONSTDROP:r2-A"
      },
      {
        "text": "(\\(4\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. A reflection in \\(y = x\\) swaps the coordinates, so P(\\(−3\\), \\(4\\)) goes to P'(\\(4\\), \\(−3\\))."
      },
      {
        "text": "(\\(−4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−3\\)). Swapped to (\\(4\\), \\(−3\\)) and then changed the sign of the first number only; the diagonal \\(y = x\\) changes no signs, so the swap alone gives (\\(4\\), \\(−3\\)).",
        "misconceptionId": "G7-SIGN:r2-C"
      },
      {
        "text": "(\\(−3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(4\\)). Left the point where it was; P is not on the line \\(y = x\\), so it moves, and the swap gives (\\(4\\), \\(−3\\)).",
        "misconceptionId": "G7-SWAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflection of a point in the line \\(y = x\\) or \\(y = −x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:r2-A",
        "description": "Chose (\\(4\\), \\(3\\))",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Swapped the numbers but dropped the minus sign; the minus belongs to the \\(−3\\) and travels with it, so (\\(−3\\), \\(4\\)) becomes (\\(4\\), \\(−3\\)).",
        "remediation": "Collect the x terms and the number terms separately; then undo each operation, dividing at the end."
      },
      {
        "misconceptionId": "G7-SIGN:r2-C",
        "description": "Chose (\\(−4\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Swapped to (\\(4\\), \\(−3\\)) and then changed the sign of the first number only; the diagonal \\(y = x\\) changes no signs, so the swap alone gives (\\(4\\), \\(−3\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SWAP:r2-D",
        "description": "Chose (\\(−3\\), \\(4\\))",
        "rootCause": "Values Swapped (Order Confused) — Left the point where it was; P is not on the line \\(y = x\\), so it moves, and the swap gives (\\(4\\), \\(−3\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Find the distance from P to Q.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 292\" width=\"516\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −5 to 3; point P at (−7, −2); point Q at (4, −2); segment PQ is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −5 to 3; point P at (−7, −2); point Q at (4, −2); segment PQ is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"494\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,118 491,113 491,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"268\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"origin\" x=\"253\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"62\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"62\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"370\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"377\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(11\\) units",
        "correct": true,
        "feedback": "Correct. P is \\(7\\) units left of the \\(y\\)-axis and Q is \\(4\\) units right of it, so \\(PQ = 7 + 4 = 11\\) units."
      },
      {
        "text": "\\(3\\) units",
        "correct": false,
        "feedback": "Chose \\(3\\) units. Subtracted the sizes, \\(7 − 4 = 3\\), as if both points were on the same side of the \\(y\\)-axis. They are on opposite sides, so the distances add: \\(7 + 4 = 11\\) units.",
        "misconceptionId": "G7-REFLECT:r3-B"
      },
      {
        "text": "\\(28\\) units",
        "correct": false,
        "feedback": "Chose \\(28\\) units. Multiplied the two distances from the \\(y\\)-axis, \\(7 × 4 = 28\\), instead of adding them; the distance is a length along the line, so \\(7 + 4 = 11\\) units.",
        "misconceptionId": "G7-OPSWAP:r3-C"
      },
      {
        "text": "\\(13\\) units",
        "correct": false,
        "feedback": "Chose \\(13\\) units. Added all three sizes, \\(7 + 4 + 2 = 13\\), including the second number \\(2\\) that both points share. Only the first numbers matter: \\(7 + 4 = 11\\) units.",
        "misconceptionId": "G7-COORDORD:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the distance between two points on a horizontal line across an axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:r3-B",
        "description": "Chose \\(3\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted the sizes, \\(7 − 4 = 3\\), as if both points were on the same side of the \\(y\\)-axis.",
        "remediation": "They are on opposite sides, so the distances add: \\(7 + 4 = 11\\) units."
      },
      {
        "misconceptionId": "G7-OPSWAP:r3-C",
        "description": "Chose \\(28\\) units",
        "rootCause": "Wrong Operation Substituted — Multiplied the two distances from the \\(y\\)-axis, \\(7 × 4 = 28\\), instead of adding them; the distance is a length along the line, so \\(7 + 4 = 11\\) units.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-COORDORD:r3-D",
        "description": "Chose \\(13\\) units",
        "rootCause": "Coordinates Written in the Wrong Order — Added all three sizes, \\(7 + 4 + 2 = 13\\), including the second number \\(2\\) that both points share.",
        "remediation": "Only the first numbers matter: \\(7 + 4 = 11\\) units."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Kite tip K(\\(5\\), \\(−2\\)) turns \\(90^{\\circ}\\) anticlockwise about (\\(0\\), \\(0\\)). Find K'.",
    "options": [
      {
        "text": "(\\(−2\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−5\\)). Turned clockwise instead, (\\(5\\), \\(−2\\)) to (\\(−2\\), \\(−5\\)); the turn is anticlockwise, so the result is (\\(2\\), \\(5\\)).",
        "misconceptionId": "G7-ROTATE:r4-A"
      },
      {
        "text": "(\\(−2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(5\\)). Swapped the numbers and kept both signs, (\\(−2\\), \\(5\\)); after the swap the old \\(y\\) changes sign: (\\(2\\), \\(5\\)).",
        "misconceptionId": "G7-SIGN:r4-B"
      },
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. A \\(90^{\\circ}\\) anticlockwise turn takes (\\(5\\), \\(−2\\)) to the opposite of the old \\(y\\), \\(2\\), then the old \\(x\\), \\(5\\): (\\(2\\), \\(5\\))."
      },
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(2\\)). Flipped the sign of \\(y\\) alone, (\\(5\\), \\(2\\)), a reflection in the \\(x\\)-axis rather than a turn; the turn gives (\\(2\\), \\(5\\)).",
        "misconceptionId": "G7-WRONGQ:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the quarter-turn of a point about the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:r4-A",
        "description": "Chose (\\(−2\\), \\(−5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned clockwise instead, (\\(5\\), \\(−2\\)) to (\\(−2\\), \\(−5\\)); the turn is anticlockwise, so the result is (\\(2\\), \\(5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-SIGN:r4-B",
        "description": "Chose (\\(−2\\), \\(5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the numbers and kept both signs, (\\(−2\\), \\(5\\)); after the swap the old \\(y\\) changes sign: (\\(2\\), \\(5\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-WRONGQ:r4-D",
        "description": "Chose (\\(5\\), \\(2\\))",
        "rootCause": "Wrong Value Reported — Flipped the sign of \\(y\\) alone, (\\(5\\), \\(2\\)), a reflection in the \\(x\\)-axis rather than a turn; the turn gives (\\(2\\), \\(5\\)).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "Triangle PQR maps to P'Q'R'. Find the translation vector.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; point R is plotted at a grid point, for its coordinates to be read from the picture; point P prime is plotted at a grid point, for its coordinates to be read from the picture; point Q prime is plotted at a grid point, for its coordinates to be read from the picture; point R prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices P, Q, R is drawn; the image shape with vertices P prime, Q prime, R prime is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; point R is plotted at a grid point, for its coordinates to be read from the picture; point P prime is plotted at a grid point, for its coordinates to be read from the picture; point Q prime is plotted at a grid point, for its coordinates to be read from the picture; point R prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices P, Q, R is drawn; the image shape with vertices P prime, Q prime, R prime is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"202,118 314,118 202,62\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"286,258 398,258 286,202\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"202\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"195\" y=\"136\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"314\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"136\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"202\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"195\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-P'\" cx=\"286\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"279\" y=\"276\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P′</text>\n<circle class=\"pt\" id=\"pt-Q'\" cx=\"398\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"405\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q′</text>\n<circle class=\"pt\" id=\"pt-R'\" cx=\"286\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"279\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R′</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\begin{pmatrix}−3\\\\5\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−3\\\\5\\end{pmatrix}\\). Took the object minus the image, which reverses both signs; P' is \\(3\\) right and \\(5\\) down of P, \\(\\begin{pmatrix}3\\\\−5\\end{pmatrix}\\).",
        "misconceptionId": "G7-REFLECT:r5-A"
      },
      {
        "text": "\\(\\begin{pmatrix}3\\\\−5\\end{pmatrix}\\)",
        "correct": true,
        "feedback": "Correct. P is at (\\(−2\\), \\(3\\)) and P' is at (\\(1\\), \\(−2\\)), so P' is \\(3\\) right and \\(5\\) down of P: the vector is \\(\\begin{pmatrix}3\\\\−5\\end{pmatrix}\\)."
      },
      {
        "text": "\\(\\begin{pmatrix}1\\\\−2\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}1\\\\−2\\end{pmatrix}\\). Gave the coordinates of P' as the vector; the vector is the move from P to P', \\(3\\) right and \\(5\\) down, \\(\\begin{pmatrix}3\\\\−5\\end{pmatrix}\\).",
        "misconceptionId": "G7-TRANSLATE:r5-C"
      },
      {
        "text": "\\(\\begin{pmatrix}3\\\\5\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}3\\\\5\\end{pmatrix}\\). Got the \\(3\\) right but gave the move down a plus sign; down is negative, so the bottom number is \\(−5\\): \\(\\begin{pmatrix}3\\\\−5\\end{pmatrix}\\).",
        "misconceptionId": "G7-TRANSLATE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a translation vector from a picture.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:r5-A",
        "description": "Chose \\(\\begin{pmatrix}−3\\\\5\\end{pmatrix}\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the object minus the image, which reverses both signs; P' is \\(3\\) right and \\(5\\) down of P, \\(\\begin{pmatrix}3\\\\−5\\end{pmatrix}\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r5-C",
        "description": "Chose \\(\\begin{pmatrix}1\\\\−2\\end{pmatrix}\\)",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Gave the coordinates of P' as the vector; the vector is the move from P to P', \\(3\\) right and \\(5\\) down, \\(\\begin{pmatrix}3\\\\−5\\end{pmatrix}\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r5-D",
        "description": "Chose \\(\\begin{pmatrix}3\\\\5\\end{pmatrix}\\)",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Got the \\(3\\) right but gave the move down a plus sign; down is negative, so the bottom number is \\(−5\\): \\(\\begin{pmatrix}3\\\\−5\\end{pmatrix}\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "A hiker's map: \\(1\\) cm represents \\(6\\) km. Find the real length of \\(7\\) cm.",
    "options": [
      {
        "text": "\\(13\\) km",
        "correct": false,
        "feedback": "Chose \\(13\\) km. Added the numbers, \\(7 + 6 = 13\\), instead of multiplying; each of the \\(7\\) cm stands for \\(6\\) km, so the real length is \\(7 × 6 = 42\\) km.",
        "misconceptionId": "G7-OPSWAP:r6-A"
      },
      {
        "text": "\\(7\\) km",
        "correct": false,
        "feedback": "Chose \\(7\\) km. Gave the map length as the real length; each centimetre stands for \\(6\\) km, so the real length is \\(7 × 6 = 42\\) km.",
        "misconceptionId": "G7-MAPSCALE:r6-B"
      },
      {
        "text": "\\(49\\) km",
        "correct": false,
        "feedback": "Chose \\(49\\) km. Multiplied the map length by itself, \\(7 × 7 = 49\\), instead of by the \\(6\\) km a centimetre stands for; the real length is \\(7 × 6 = 42\\) km.",
        "misconceptionId": "G7-MAPSCALE:r6-C"
      },
      {
        "text": "\\(42\\) km",
        "correct": true,
        "feedback": "Correct. Each centimetre stands for \\(6\\) km, so \\(7\\) cm stands for \\(7 × 6 = 42\\) km."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a map scale.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r6-A",
        "description": "Chose \\(13\\) km",
        "rootCause": "Wrong Operation Substituted — Added the numbers, \\(7 + 6 = 13\\), instead of multiplying; each of the \\(7\\) cm stands for \\(6\\) km, so the real length is \\(7 × 6 = 42\\) km.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-MAPSCALE:r6-B",
        "description": "Chose \\(7\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Gave the map length as the real length; each centimetre stands for \\(6\\) km, so the real length is \\(7 × 6 = 42\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:r6-C",
        "description": "Chose \\(49\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Multiplied the map length by itself, \\(7 × 7 = 49\\), instead of by the \\(6\\) km a centimetre stands for; the real length is \\(7 × 6 = 42\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "A path runs south-west. What is its bearing?",
    "options": [
      {
        "text": "\\(315^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(315^{\\circ}\\). Added \\(45^{\\circ}\\) to west (\\(270^{\\circ} + 45^{\\circ} = 315^{\\circ}\\)), which goes past west to north-west; south-west is \\(45^{\\circ}\\) before west, \\(270^{\\circ} − 45^{\\circ} = 225^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r7-A"
      },
      {
        "text": "\\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(180^{\\circ}\\). Stopped at south \\((180^{\\circ})\\) and left out the extra \\(45^{\\circ}\\) towards west; south-west is \\(180^{\\circ} + 45^{\\circ} = 225^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r7-B"
      },
      {
        "text": "\\(225^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. South-west lies halfway between south \\((180^{\\circ})\\) and west \\((270^{\\circ})\\), so its bearing is \\(180^{\\circ} + 45^{\\circ} = 225^{\\circ}\\)."
      },
      {
        "text": "\\(045^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(045^{\\circ}\\). Used the \\(45^{\\circ}\\) alone, which is the bearing of north-east; south-west is \\(180^{\\circ} + 45^{\\circ} = 225^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the bearings of compass directions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:r7-A",
        "description": "Chose \\(315^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Added \\(45^{\\circ}\\) to west (\\(270^{\\circ} + 45^{\\circ} = 315^{\\circ}\\)), which goes past west to north-west; south-west is \\(45^{\\circ}\\) before west, \\(270^{\\circ} − 45^{\\circ} = 225^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r7-B",
        "description": "Chose \\(180^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Stopped at south \\((180^{\\circ})\\) and left out the extra \\(45^{\\circ}\\) towards west; south-west is \\(180^{\\circ} + 45^{\\circ} = 225^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r7-D",
        "description": "Chose \\(045^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Used the \\(45^{\\circ}\\) alone, which is the bearing of north-east; south-west is \\(180^{\\circ} + 45^{\\circ} = 225^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A bee sits at P(\\(2\\), \\(3\\)). Reflect it in the \\(y\\)-axis. Find P'.",
    "options": [
      {
        "text": "(\\(−2\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. The \\(y\\)-axis keeps \\(y\\) and changes the sign of \\(x\\): P(\\(2\\), \\(3\\)) goes to P'(\\(−2\\), \\(3\\))."
      },
      {
        "text": "(\\(0\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(3\\)). Moved P \\(2\\) units left to the \\(y\\)-axis and stopped; P' is another \\(2\\) units beyond the axis, at \\(x = −2\\).",
        "misconceptionId": "G7-REFLECT:r8-B"
      },
      {
        "text": "(\\(2\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(3\\)). Left the point where it was; P is \\(2\\) units from the \\(y\\)-axis, so it crosses to the other side: (\\(−2\\), \\(3\\)).",
        "misconceptionId": "G7-REFLECT:r8-C"
      },
      {
        "text": "(\\(2\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−3\\)). Changed the sign of \\(y\\), which is a reflection in the \\(x\\)-axis; here the \\(2\\) is the number that changes sign, giving (\\(−2\\), \\(3\\)).",
        "misconceptionId": "G7-REFLECT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflection of a point in the \\(x\\)-axis or the \\(y\\)-axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:r8-B",
        "description": "Chose (\\(0\\), \\(3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Moved P \\(2\\) units left to the \\(y\\)-axis and stopped; P' is another \\(2\\) units beyond the axis, at \\(x = −2\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:r8-C",
        "description": "Chose (\\(2\\), \\(3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Left the point where it was; P is \\(2\\) units from the \\(y\\)-axis, so it crosses to the other side: (\\(−2\\), \\(3\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:r8-D",
        "description": "Chose (\\(2\\), \\(−3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\), which is a reflection in the \\(x\\)-axis; here the \\(2\\) is the number that changes sign, giving (\\(−2\\), \\(3\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Read the coordinates of point T from the grid.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point T is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point T is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-T\" cx=\"454\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"461\" y=\"278\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−7\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(−3\\)). Gave the first number a minus sign as well as the second. T is on the right of the \\(y\\)-axis, so the first number is \\(7\\) and T is (\\(7\\), \\(−3\\)).",
        "misconceptionId": "G7-SIGN:r9-A"
      },
      {
        "text": "(\\(−3\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(7\\)). Put the second number in the first place. The first number comes from the move across, which is \\(7\\) right, and the second from the move down, which is \\(3\\): T is (\\(7\\), \\(−3\\)).",
        "misconceptionId": "G7-COORDORD:r9-B"
      },
      {
        "text": "(\\(7\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. T is \\(7\\) units right of the \\(y\\)-axis and \\(3\\) units below the \\(x\\)-axis, so its coordinates are (\\(7\\), \\(−3\\))."
      },
      {
        "text": "(\\(−7\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(3\\)). Read both moves in the opposite direction, right as left and down as up. T is on the right of the \\(y\\)-axis, so the first number is \\(7\\), and below the \\(x\\)-axis, so the second is \\(−3\\): T is (\\(7\\), \\(−3\\)).",
        "misconceptionId": "G7-WRONGOP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the coordinates of a point on a grid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r9-A",
        "description": "Chose (\\(−7\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Gave the first number a minus sign as well as the second.",
        "remediation": "T is on the right of the \\(y\\)-axis, so the first number is \\(7\\) and T is (\\(7\\), \\(−3\\))."
      },
      {
        "misconceptionId": "G7-COORDORD:r9-B",
        "description": "Chose (\\(−3\\), \\(7\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Put the second number in the first place.",
        "remediation": "The first number comes from the move across, which is \\(7\\) right, and the second from the move down, which is \\(3\\): T is (\\(7\\), \\(−3\\))."
      },
      {
        "misconceptionId": "G7-WRONGOP:r9-D",
        "description": "Chose (\\(−7\\), \\(3\\))",
        "rootCause": "Wrong Operation Substituted — Read both moves in the opposite direction, right as left and down as up.",
        "remediation": "T is on the right of the \\(y\\)-axis, so the first number is \\(7\\), and below the \\(x\\)-axis, so the second is \\(−3\\): T is (\\(7\\), \\(−3\\))."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "A robot at P(\\(−7\\), \\(5\\)) turns \\(180^{\\circ}\\) about (\\(0\\), \\(0\\)). Find P'.",
    "options": [
      {
        "text": "(\\(7\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(5\\)). Changed only the sign of \\(x\\), (\\(7\\), \\(5\\)); a half-turn changes both signs: (\\(7\\), \\(−5\\)).",
        "misconceptionId": "G7-ROTATE:r10-A"
      },
      {
        "text": "(\\(7\\), \\(−5\\))",
        "correct": true,
        "feedback": "Correct. A half-turn changes both signs: (\\(−7\\), \\(5\\)) becomes (\\(7\\), \\(−5\\))."
      },
      {
        "text": "(\\(5\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−7\\)). Swapped the numbers, (\\(5\\), \\(−7\\)), which is not a turn; a half-turn keeps the order and changes both signs: (\\(7\\), \\(−5\\)).",
        "misconceptionId": "G7-ORDERROT:r10-C"
      },
      {
        "text": "(\\(−7\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(5\\)). Left the robot where it was, (\\(−7\\), \\(5\\)); the half-turn moves it to the other side of the origin, (\\(7\\), \\(−5\\)).",
        "misconceptionId": "G7-ROTATE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the half-turn of a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:r10-A",
        "description": "Chose (\\(7\\), \\(5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Changed only the sign of \\(x\\), (\\(7\\), \\(5\\)); a half-turn changes both signs: (\\(7\\), \\(−5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ORDERROT:r10-C",
        "description": "Chose (\\(5\\), \\(−7\\))",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Swapped the numbers, (\\(5\\), \\(−7\\)), which is not a turn; a half-turn keeps the order and changes both signs: (\\(7\\), \\(−5\\)).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ROTATE:r10-D",
        "description": "Chose (\\(−7\\), \\(5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Left the robot where it was, (\\(−7\\), \\(5\\)); the half-turn moves it to the other side of the origin, (\\(7\\), \\(−5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A counter at C(\\(−4\\), \\(2\\)) is moved by \\(\\begin{pmatrix}6\\\\−4\\end{pmatrix}\\). Find C'.",
    "options": [
      {
        "text": "(\\(−8\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(−8\\), \\(8\\)). Added the top number to the second coordinate and the bottom number to the first (\\(−4 + (−4) = −8\\) and \\(2 + 6 = 8\\)); the top number moves along, the bottom number moves up or down: (\\(2\\), \\(−2\\)).",
        "misconceptionId": "G7-COORDORDER:r11-A"
      },
      {
        "text": "(\\(6\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−4\\)). Gave the vector's own numbers as the answer; the vector is a move, so add it to C: (\\(2\\), \\(−2\\)).",
        "misconceptionId": "G7-TRANSLATE:r11-B"
      },
      {
        "text": "(\\(2\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(2\\)). Moved the counter along but forgot the move down, leaving the second coordinate at \\(2\\); the bottom number \\(−4\\) gives \\(2 + (−4) = −2\\).",
        "misconceptionId": "G7-TRANSLATE:r11-C"
      },
      {
        "text": "(\\(2\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. First number: \\(−4 + 6 = 2\\); second number: \\(2 + (−4) = −2\\). So C' is (\\(2\\), \\(−2\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the image of a point under a translation vector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:r11-A",
        "description": "Chose (\\(−8\\), \\(8\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Added the top number to the second coordinate and the bottom number to the first (\\(−4 + (−4) = −8\\) and \\(2 + 6 = 8\\)); the top number moves along, the bottom number moves up or down: (\\(2\\), \\(−2\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r11-B",
        "description": "Chose (\\(6\\), \\(−4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Gave the vector's own numbers as the answer; the vector is a move, so add it to C: (\\(2\\), \\(−2\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r11-C",
        "description": "Chose (\\(2\\), \\(2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved the counter along but forgot the move down, leaving the second coordinate at \\(2\\); the bottom number \\(−4\\) gives \\(2 + (−4) = −2\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Scale factor \\(3\\), centre the origin O: enlarge B(\\(2\\), \\(−1\\)). Find B'.",
    "options": [
      {
        "text": "(\\(6\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. From the centre O each number is multiplied by \\(3\\): \\(3 × 2 = 6\\) and \\(3 × (−1) = −3\\), so B' is (\\(6\\), \\(−3\\))."
      },
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(2\\)). Added \\(3\\) to each number, \\(2 + 3\\) and \\(−1 + 3\\), instead of multiplying; each number is multiplied, \\(3 × 2 = 6\\) and \\(3 × (−1) = −3\\), so B' is (\\(6\\), \\(−3\\)).",
        "misconceptionId": "G7-OPSWAP:r12-B"
      },
      {
        "text": "(\\(−6\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−3\\)). Changed the sign of the first number, writing \\(−6\\) for \\(3 × 2\\); \\(2\\) is positive, so \\(3 × 2 = 6\\) and B' is (\\(6\\), \\(−3\\)).",
        "misconceptionId": "G7-SIGN:r12-C"
      },
      {
        "text": "(\\(6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(3\\)). Lost the minus sign on the second number, \\(3 × 1 = 3\\); the second number of B is \\(−1\\), so \\(3 × (−1) = −3\\) and B' is (\\(6\\), \\(−3\\)).",
        "misconceptionId": "G7-COORDORD:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the image of a point enlarged from the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r12-B",
        "description": "Chose (\\(5\\), \\(2\\))",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to each number, \\(2 + 3\\) and \\(−1 + 3\\), instead of multiplying; each number is multiplied, \\(3 × 2 = 6\\) and \\(3 × (−1) = −3\\), so B' is (\\(6\\), \\(−3\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGN:r12-C",
        "description": "Chose (\\(−6\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Changed the sign of the first number, writing \\(−6\\) for \\(3 × 2\\); \\(2\\) is positive, so \\(3 × 2 = 6\\) and B' is (\\(6\\), \\(−3\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-COORDORD:r12-D",
        "description": "Chose (\\(6\\), \\(3\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Lost the minus sign on the second number, \\(3 × 1 = 3\\); the second number of B is \\(−1\\), so \\(3 × (−1) = −3\\) and B' is (\\(6\\), \\(−3\\)).",
        "remediation": "A point is (across, up): the x-coordinate first, then the y-coordinate. A point on an axis has a zero coordinate."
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
  title: "Bearings and Transformations — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Bearings, midpoint and distance on a grid, translation by a vector, reflection, rotation, and enlargement — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: bearings, the midpoint and distance on a grid, translation by a vector, reflection, rotation, and enlargement. Write your working on paper before you choose. In this chapter points, corners and shapes are named with capital letters, and A' (read A prime) is the image of the point A after a transformation. A point is written as a pair of numbers in brackets, such as (3, −2). The letters x and y are used only for a general point (x, y) and in the equation of a mirror line, such as x = 3 or y = −x. In a bearing picture, x° marks an angle to be found. A column vector such as ⟨3, −2⟩ means 3 right and 2 down. A bearing is written with three figures and a degree sign, such as 045°. A distance on a map is written with its unit (cm or km), and a distance on a grid in units. Where a rule or a scale is needed, the question gives it. Some questions show a picture. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
