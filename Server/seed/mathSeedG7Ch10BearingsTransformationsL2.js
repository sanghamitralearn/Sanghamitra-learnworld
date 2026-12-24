// Bearings and Transformations — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-bearings-transformations-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch10BearingsTransformationsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-10-bearings-transformations";
const CHAPTER_NAME = "Bearings and Transformations";
const LEVEL = 2;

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
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(045^{\\circ}\\) is the direction north-west.",
        "correct": false,
        "feedback": "Chose \\(045^{\\circ}\\) is the direction north-west. Took \\(45^{\\circ}\\) from north on the west side; bearings turn clockwise, so \\(045^{\\circ}\\) is on the east side, north-east.",
        "misconceptionId": "G7-BEARING:w1-A"
      },
      {
        "text": "\\(270^{\\circ}\\) is the direction south.",
        "correct": false,
        "feedback": "Chose \\(270^{\\circ}\\) is the direction south. Counted \\(270^{\\circ}\\) as the third compass point after north and east; three quarter turns clockwise (\\(90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}\\)) reach west, and south is \\(180^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:w1-B"
      },
      {
        "text": "\\(225^{\\circ}\\) is the direction south-west.",
        "correct": true,
        "feedback": "Correct. \\(225^{\\circ}\\) is \\(180^{\\circ} + 45^{\\circ}\\), halfway between south \\((180^{\\circ})\\) and west \\((270^{\\circ})\\), which is south-west."
      },
      {
        "text": "\\(315^{\\circ}\\) is the direction north-east.",
        "correct": false,
        "feedback": "Chose \\(315^{\\circ}\\) is the direction north-east. Saw that \\(315^{\\circ}\\) is \\(45^{\\circ}\\) from north (\\(360^{\\circ} − 315^{\\circ} = 45^{\\circ}\\)) but took the wrong side; it is anticlockwise of north, so north-west.",
        "misconceptionId": "G7-BEARING:w1-D"
      }
    ],
    "retryHint": "Place \\(000^{\\circ}\\), \\(090^{\\circ}\\), \\(180^{\\circ}\\) and \\(270^{\\circ}\\) on a compass first, then put each diagonal halfway between two of them.",
    "backward": "No Stage 7 source covers matching a bearing to its direction; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:w1-A",
        "description": "Chose \\(045^{\\circ}\\) is the direction north-west.",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Took \\(45^{\\circ}\\) from north on the west side; bearings turn clockwise, so \\(045^{\\circ}\\) is on the east side, north-east.",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:w1-B",
        "description": "Chose \\(270^{\\circ}\\) is the direction south.",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Counted \\(270^{\\circ}\\) as the third compass point after north and east; three quarter turns clockwise (\\(90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}\\)) reach west, and south is \\(180^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:w1-D",
        "description": "Chose \\(315^{\\circ}\\) is the direction north-east.",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Saw that \\(315^{\\circ}\\) is \\(45^{\\circ}\\) from north (\\(360^{\\circ} − 315^{\\circ} = 45^{\\circ}\\)) but took the wrong side; it is anticlockwise of north, so north-west.",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A robot is at P(\\(3\\), \\(−1\\)). Reflect it in the line \\(y = 1\\). Find P'.",
    "options": [
      {
        "text": "(\\(3\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. P is \\(2\\) units below \\(y = 1\\), so P' is \\(2\\) units above it: \\(y = 1 + 2 = 3\\), and \\(x\\) stays \\(3\\)."
      },
      {
        "text": "(\\(3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(1\\)). Moved P only as far as the mirror; P is \\(2\\) units below \\(y = 1\\), so P' is \\(2\\) units above it: \\(y = 1 + 2 = 3\\).",
        "misconceptionId": "G7-REFLECT:w2-B"
      },
      {
        "text": "(\\(3\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−3\\)). Moved P a further \\(2\\) units down \\((−1 − 2 = −3)\\) instead of across the line; P' is above the line, at \\(y = 3\\).",
        "misconceptionId": "G7-TRANSLATE:w2-C"
      },
      {
        "text": "(\\(−1\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(3\\)). Swapped the coordinates, a reflection in \\(y = x\\); the mirror \\(y = 1\\) is horizontal, so \\(x\\) stays \\(3\\) and \\(y\\) becomes \\(3\\).",
        "misconceptionId": "G7-REFLECT:w2-D"
      }
    ],
    "retryHint": "Find how far P is from the line, then go the same distance on the other side.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:w2-B",
        "description": "Chose (\\(3\\), \\(1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Moved P only as far as the mirror; P is \\(2\\) units below \\(y = 1\\), so P' is \\(2\\) units above it: \\(y = 1 + 2 = 3\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w2-C",
        "description": "Chose (\\(3\\), \\(−3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved P a further \\(2\\) units down \\((−1 − 2 = −3)\\) instead of across the line; P' is above the line, at \\(y = 3\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-REFLECT:w2-D",
        "description": "Chose (\\(−1\\), \\(3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Swapped the coordinates, a reflection in \\(y = x\\); the mirror \\(y = 1\\) is horizontal, so \\(x\\) stays \\(3\\) and \\(y\\) becomes \\(3\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Two kites hang at (\\(−6\\), \\(7\\)) and (\\(−6\\), \\(3\\)). How far apart are they?",
    "options": [
      {
        "text": "\\(10\\) units",
        "correct": false,
        "feedback": "Chose \\(10\\) units. Added the two second numbers, \\(7 + 3 = 10\\), instead of subtracting. The kites are on the same side of the \\(x\\)-axis, so the distance is \\(7 − 3 = 4\\) units.",
        "misconceptionId": "G7-OPSWAP:w3-A"
      },
      {
        "text": "\\(13\\) units",
        "correct": false,
        "feedback": "Chose \\(13\\) units. Added the size of the first number, \\(6\\), to \\(7\\). The first number is the same for both kites, so only the second numbers matter: \\(7 − 3 = 4\\) units.",
        "misconceptionId": "G7-COORDORD:w3-B"
      },
      {
        "text": "\\(5\\) units",
        "correct": false,
        "feedback": "Chose \\(5\\) units. Counted the points \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\) along the line, both ends included. The distance counts the steps between them: \\(7 − 3 = 4\\) units.",
        "misconceptionId": "G7-COUNT:w3-C"
      },
      {
        "text": "\\(4\\) units",
        "correct": true,
        "feedback": "Correct. The kites share the first number \\(−6\\), so the distance is the gap between the second numbers: \\(7 − 3 = 4\\) units."
      }
    ],
    "retryHint": "Look at which number is the same for both kites; the other number gives the gap.",
    "backward": "No Stage 7 source covers the distance between two points on a grid line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w3-A",
        "description": "Chose \\(10\\) units",
        "rootCause": "Wrong Operation Substituted — Added the two second numbers, \\(7 + 3 = 10\\), instead of subtracting.",
        "remediation": "The kites are on the same side of the \\(x\\)-axis, so the distance is \\(7 − 3 = 4\\) units."
      },
      {
        "misconceptionId": "G7-COORDORD:w3-B",
        "description": "Chose \\(13\\) units",
        "rootCause": "Coordinates Written in the Wrong Order — Added the size of the first number, \\(6\\), to \\(7\\).",
        "remediation": "The first number is the same for both kites, so only the second numbers matter: \\(7 − 3 = 4\\) units."
      },
      {
        "misconceptionId": "G7-COUNT:w3-C",
        "description": "Chose \\(5\\) units",
        "rootCause": "Counting Off-By-One — Counted the points \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\) along the line, both ends included.",
        "remediation": "The distance counts the steps between them: \\(7 − 3 = 4\\) units."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "A lamp at S(\\(5\\), \\(2\\)) turns \\(90^{\\circ}\\) clockwise about the origin. Find S'.",
    "options": [
      {
        "text": "(\\(−2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(5\\)). Turned anticlockwise instead, (\\(5\\), \\(2\\)) to (\\(−2\\), \\(5\\)); the turn is clockwise, so the result is (\\(2\\), \\(−5\\)).",
        "misconceptionId": "G7-ROTATE:w4-A"
      },
      {
        "text": "(\\(2\\), \\(−5\\))",
        "correct": true,
        "feedback": "Correct. A \\(90^{\\circ}\\) clockwise turn takes (\\(5\\), \\(2\\)) to the old \\(y\\), \\(2\\), then the opposite of the old \\(x\\), \\(−5\\): (\\(2\\), \\(−5\\))."
      },
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(5\\)). Swapped the numbers and kept both signs, (\\(2\\), \\(5\\)); after the swap the old \\(x\\) changes sign: (\\(2\\), \\(−5\\)).",
        "misconceptionId": "G7-SIGN:w4-C"
      },
      {
        "text": "(\\(−5\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−2\\)). Turned through \\(180^{\\circ}\\), (\\(5\\), \\(2\\)) to (\\(−5\\), \\(−2\\)), instead of a quarter-turn; the quarter-turn clockwise gives (\\(2\\), \\(−5\\)).",
        "misconceptionId": "G7-ROTATE:w4-D"
      }
    ],
    "retryHint": "Clockwise: the old \\(y\\) becomes the new \\(x\\), and the old \\(x\\) changes sign to become the new \\(y\\).",
    "backward": "No Stage 7 source covers the quarter-turn of a point about the origin; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:w4-A",
        "description": "Chose (\\(−2\\), \\(5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned anticlockwise instead, (\\(5\\), \\(2\\)) to (\\(−2\\), \\(5\\)); the turn is clockwise, so the result is (\\(2\\), \\(−5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-SIGN:w4-C",
        "description": "Chose (\\(2\\), \\(5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the numbers and kept both signs, (\\(2\\), \\(5\\)); after the swap the old \\(x\\) changes sign: (\\(2\\), \\(−5\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-ROTATE:w4-D",
        "description": "Chose (\\(−5\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned through \\(180^{\\circ}\\), (\\(5\\), \\(2\\)) to (\\(−5\\), \\(−2\\)), instead of a quarter-turn; the quarter-turn clockwise gives (\\(2\\), \\(−5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A bee at (\\(−3\\), \\(4\\)) flies by \\(\\begin{pmatrix}4\\\\0\\end{pmatrix}\\) (\\(4\\) right, \\(0\\) up). Find its new position.",
    "options": [
      {
        "text": "(\\(1\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(8\\)). Ignored the \\(0\\) and added \\(4\\) to both coordinates \\((4 + 4 = 8)\\); the bottom number \\(0\\) leaves the second coordinate at \\(4\\).",
        "misconceptionId": "G7-COORDORDER:w5-A"
      },
      {
        "text": "(\\(−3\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(8\\)). Added the top number \\(4\\) to the second coordinate \\((4 + 4 = 8)\\); the top number moves the bee along, so \\(−3 + 4 = 1\\).",
        "misconceptionId": "G7-COORDORDER:w5-B"
      },
      {
        "text": "(\\(−7\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(4\\)). Took the vector away from the bee's position \\((−3 − 4 = −7)\\), which moves it left; the new position is the old one plus the vector, (\\(1\\), \\(4\\)).",
        "misconceptionId": "G7-VECTORWAY:w5-C"
      },
      {
        "text": "(\\(1\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. The top number \\(4\\) moves the bee right, \\(−3 + 4 = 1\\); the bottom number \\(0\\) leaves the second coordinate at \\(4\\). The bee is at (\\(1\\), \\(4\\))."
      }
    ],
    "retryHint": "Add the top number to the first coordinate and the bottom number to the second.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:w5-A",
        "description": "Chose (\\(1\\), \\(8\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Ignored the \\(0\\) and added \\(4\\) to both coordinates \\((4 + 4 = 8)\\); the bottom number \\(0\\) leaves the second coordinate at \\(4\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-COORDORDER:w5-B",
        "description": "Chose (\\(−3\\), \\(8\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Added the top number \\(4\\) to the second coordinate \\((4 + 4 = 8)\\); the top number moves the bee along, so \\(−3 + 4 = 1\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-VECTORWAY:w5-C",
        "description": "Chose (\\(−7\\), \\(4\\))",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Took the vector away from the bee's position \\((−3 − 4 = −7)\\), which moves it left; the new position is the old one plus the vector, (\\(1\\), \\(4\\)).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Scale factor \\(4\\) enlarges a \\(3\\) cm tile edge. Find the new edge.",
    "options": [
      {
        "text": "\\(7\\) cm",
        "correct": false,
        "feedback": "Chose \\(7\\) cm. Added the scale factor to the edge, \\(3 + 4 = 7\\), instead of multiplying; the new edge is \\(4 × 3 = 12\\) cm.",
        "misconceptionId": "G7-OPSWAP:w6-A"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Multiplied the scale factor by itself, \\(4 × 4 = 16\\), and never used the edge; the new edge is \\(4 × 3 = 12\\) cm.",
        "misconceptionId": "G7-ENLARGE:w6-B"
      },
      {
        "text": "\\(12\\) cm",
        "correct": true,
        "feedback": "Correct. The edge is multiplied by the scale factor, \\(4 × 3 = 12\\) cm."
      },
      {
        "text": "\\(1\\) cm",
        "correct": false,
        "feedback": "Chose \\(1\\) cm. Took the edge from the scale factor, \\(4 − 3 = 1\\), instead of multiplying them; the new edge is \\(4 × 3 = 12\\) cm.",
        "misconceptionId": "G7-OPSWAP:w6-D"
      }
    ],
    "retryHint": "Multiply the edge by the scale factor.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w6-A",
        "description": "Chose \\(7\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the scale factor to the edge, \\(3 + 4 = 7\\), instead of multiplying; the new edge is \\(4 × 3 = 12\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-ENLARGE:w6-B",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Multiplied the scale factor by itself, \\(4 × 4 = 16\\), and never used the edge; the new edge is \\(4 × 3 = 12\\) cm.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-OPSWAP:w6-D",
        "description": "Chose \\(1\\) cm",
        "rootCause": "Wrong Operation Substituted — Took the edge from the scale factor, \\(4 − 3 = 1\\), instead of multiplying them; the new edge is \\(4 × 3 = 12\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Point N is \\(3\\) units right of the \\(y\\)-axis, \\(4\\) units below the \\(x\\)-axis. Give its coordinates.",
    "options": [
      {
        "text": "(\\(3\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. \\(3\\) units right of the \\(y\\)-axis gives the first number \\(3\\), and \\(4\\) units below the \\(x\\)-axis gives the second number \\(−4\\), so N is (\\(3\\), \\(−4\\))."
      },
      {
        "text": "(\\(−3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(4\\)). Gave both numbers the wrong sign. Right of the \\(y\\)-axis gives \\(3\\) and below the \\(x\\)-axis gives \\(−4\\), so N is (\\(3\\), \\(−4\\)).",
        "misconceptionId": "G7-SIGN:w7-B"
      },
      {
        "text": "(\\(−4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(3\\)). Swapped the two numbers and changed their signs. The first number is the move right, \\(3\\), and the second number is the move down, \\(−4\\), so N is (\\(3\\), \\(−4\\)).",
        "misconceptionId": "G7-SIGN:w7-C"
      },
      {
        "text": "(\\(−4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−3\\)). Wrote the down number first and gave the right move a minus sign. The first number is \\(3\\) (right) and the second is \\(−4\\) (down), so N is (\\(3\\), \\(−4\\)).",
        "misconceptionId": "G7-TRANSLATE:w7-D"
      }
    ],
    "retryHint": "The first number says how far right or left of the \\(y\\)-axis; the second says how far above or below the \\(x\\)-axis.",
    "backward": "No Stage 7 source covers reading the coordinates of a point on a grid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:w7-B",
        "description": "Chose (\\(−3\\), \\(4\\))",
        "rootCause": "Sign Error (Negative Numbers) — Gave both numbers the wrong sign.",
        "remediation": "Right of the \\(y\\)-axis gives \\(3\\) and below the \\(x\\)-axis gives \\(−4\\), so N is (\\(3\\), \\(−4\\))."
      },
      {
        "misconceptionId": "G7-SIGN:w7-C",
        "description": "Chose (\\(−4\\), \\(3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the two numbers and changed their signs.",
        "remediation": "The first number is the move right, \\(3\\), and the second number is the move down, \\(−4\\), so N is (\\(3\\), \\(−4\\))."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w7-D",
        "description": "Chose (\\(−4\\), \\(−3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Wrote the down number first and gave the right move a minus sign.",
        "remediation": "The first number is \\(3\\) (right) and the second is \\(−4\\) (down), so N is (\\(3\\), \\(−4\\))."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Which pair of turns about (\\(0\\), \\(0\\)) give the same image?",
    "options": [
      {
        "text": "\\(90^{\\circ}\\) clockwise and \\(90^{\\circ}\\) anticlockwise",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\) clockwise and \\(90^{\\circ}\\) anticlockwise. Paired equal amounts; they run in opposite directions and end in different places. The partner of \\(90^{\\circ}\\) clockwise is \\(270^{\\circ}\\) anticlockwise.",
        "misconceptionId": "G7-WRONGOP:w8-A"
      },
      {
        "text": "\\(90^{\\circ}\\) clockwise and \\(270^{\\circ}\\) anticlockwise",
        "correct": true,
        "feedback": "Correct. A turn of \\(90^{\\circ}\\) clockwise and a turn of \\(270^{\\circ}\\) anticlockwise end in the same place, since \\(90^{\\circ} + 270^{\\circ}\\) makes a whole turn."
      },
      {
        "text": "\\(270^{\\circ}\\) clockwise and \\(270^{\\circ}\\) anticlockwise",
        "correct": false,
        "feedback": "Chose \\(270^{\\circ}\\) clockwise and \\(270^{\\circ}\\) anticlockwise. Paired equal amounts and ignored the directions; opposite directions end in different places. The partner of \\(90^{\\circ}\\) clockwise is \\(270^{\\circ}\\) anticlockwise.",
        "misconceptionId": "G7-INCOMPLETE:w8-C"
      },
      {
        "text": "\\(180^{\\circ}\\) and \\(270^{\\circ}\\) clockwise",
        "correct": false,
        "feedback": "Chose \\(180^{\\circ}\\) and \\(270^{\\circ}\\) clockwise. Paired two different amounts in the same direction; they end in different places. The partner of \\(90^{\\circ}\\) clockwise is \\(270^{\\circ}\\) anticlockwise.",
        "misconceptionId": "G7-ROTATE:w8-D"
      }
    ],
    "retryHint": "A clockwise turn and an anticlockwise turn that together make a whole turn end in the same place.",
    "backward": "No Stage 7 source covers equivalent turns; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w8-A",
        "description": "Chose \\(90^{\\circ}\\) clockwise and \\(90^{\\circ}\\) anticlockwise",
        "rootCause": "Wrong Operation Substituted — Paired equal amounts; they run in opposite directions and end in different places.",
        "remediation": "The partner of \\(90^{\\circ}\\) clockwise is \\(270^{\\circ}\\) anticlockwise."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-C",
        "description": "Chose \\(270^{\\circ}\\) clockwise and \\(270^{\\circ}\\) anticlockwise",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paired equal amounts and ignored the directions; opposite directions end in different places.",
        "remediation": "The partner of \\(90^{\\circ}\\) clockwise is \\(270^{\\circ}\\) anticlockwise."
      },
      {
        "misconceptionId": "G7-ROTATE:w8-D",
        "description": "Chose \\(180^{\\circ}\\) and \\(270^{\\circ}\\) clockwise",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Paired two different amounts in the same direction; they end in different places.",
        "remediation": "The partner of \\(90^{\\circ}\\) clockwise is \\(270^{\\circ}\\) anticlockwise."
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
    "question": "The bearing of B from A is \\(065^{\\circ}\\). Find the bearing of A from B.",
    "options": [
      {
        "text": "\\(115^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(115^{\\circ}\\). Took \\(065^{\\circ}\\) away from \\(180^{\\circ}\\) (\\(180^{\\circ} − 65^{\\circ} = 115^{\\circ}\\)) instead of adding \\(180^{\\circ}\\); the way back points the opposite way, \\(065^{\\circ} + 180^{\\circ} = 245^{\\circ}\\).",
        "misconceptionId": "G7-OPSWAP:d1-A"
      },
      {
        "text": "\\(295^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(295^{\\circ}\\). Measured \\(065^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 65^{\\circ} = 295^{\\circ}\\)), which is a mirror image and not the opposite direction; \\(065^{\\circ} + 180^{\\circ} = 245^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d1-B"
      },
      {
        "text": "\\(245^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The way back points the opposite way, a half turn of \\(180^{\\circ}\\) round, so \\(065^{\\circ} + 180^{\\circ} = 245^{\\circ}\\)."
      },
      {
        "text": "\\(155^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(155^{\\circ}\\). Added \\(90^{\\circ}\\) (\\(065^{\\circ} + 90^{\\circ} = 155^{\\circ}\\)), a quarter turn; the opposite direction is a half turn, \\(065^{\\circ} + 180^{\\circ} = 245^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers the back bearing; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d1-A",
        "description": "Chose \\(115^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(065^{\\circ}\\) away from \\(180^{\\circ}\\) (\\(180^{\\circ} − 65^{\\circ} = 115^{\\circ}\\)) instead of adding \\(180^{\\circ}\\); the way back points the opposite way, \\(065^{\\circ} + 180^{\\circ} = 245^{\\circ}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BEARING:d1-B",
        "description": "Chose \\(295^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Measured \\(065^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 65^{\\circ} = 295^{\\circ}\\)), which is a mirror image and not the opposite direction; \\(065^{\\circ} + 180^{\\circ} = 245^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-ROTATE:d1-D",
        "description": "Chose \\(155^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Added \\(90^{\\circ}\\) (\\(065^{\\circ} + 90^{\\circ} = 155^{\\circ}\\)), a quarter turn; the opposite direction is a half turn, \\(065^{\\circ} + 180^{\\circ} = 245^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Reflect A(\\(−1\\), \\(4\\)) in the line \\(x = 3\\). Find A'.",
    "options": [
      {
        "text": "(\\(3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(4\\)). Moved A only as far as the mirror \\((−1 + 4 = 3)\\); A is \\(4\\) units left of \\(x = 3\\), so A' is \\(4\\) units right of it: \\(3 + 4 = 7\\).",
        "misconceptionId": "G7-REFLECT:d2-A"
      },
      {
        "text": "(\\(7\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. A is \\(3 − (−1) = 4\\) units left of \\(x = 3\\), so A' is \\(4\\) units right of it: \\(3 + 4 = 7\\), and \\(y\\) stays \\(4\\)."
      },
      {
        "text": "(\\(4\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−1\\)). Swapped the coordinates, a reflection in \\(y = x\\); the mirror \\(x = 3\\) is vertical, so \\(y\\) stays \\(4\\) and \\(x\\) becomes \\(7\\).",
        "misconceptionId": "G7-REFLECT:d2-C"
      },
      {
        "text": "(\\(−5\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(4\\)). Moved A \\(4\\) units further left \\((−1 − 4 = −5)\\) instead of across the line; A' is \\(4\\) units right of \\(x = 3\\), so \\(x = 7\\).",
        "misconceptionId": "G7-TRANSLATE:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers reflection of a point in a vertical or horizontal line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d2-A",
        "description": "Chose (\\(3\\), \\(4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Moved A only as far as the mirror \\((−1 + 4 = 3)\\); A is \\(4\\) units left of \\(x = 3\\), so A' is \\(4\\) units right of it: \\(3 + 4 = 7\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:d2-C",
        "description": "Chose (\\(4\\), \\(−1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Swapped the coordinates, a reflection in \\(y = x\\); the mirror \\(x = 3\\) is vertical, so \\(y\\) stays \\(4\\) and \\(x\\) becomes \\(7\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d2-D",
        "description": "Chose (\\(−5\\), \\(4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved A \\(4\\) units further left \\((−1 − 4 = −5)\\) instead of across the line; A' is \\(4\\) units right of \\(x = 3\\), so \\(x = 7\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Find the midpoint of A(\\(−6\\), \\(−1\\)) and B(\\(−2\\), \\(7\\)).",
    "options": [
      {
        "text": "(\\(−8\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−8\\), \\(6\\)). Added the coordinates, \\(−6 + (−2) = −8\\) and \\(−1 + 7 = 6\\), and did not halve. Halve both sums: \\(−8 ÷ 2 = −4\\) and \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G7-MIDPOINT:d3-A"
      },
      {
        "text": "(\\(−4\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(6\\)). Halved the first sum, \\(−8 ÷ 2 = −4\\), but forgot to halve the second sum, \\(6\\). Both sums are halved: \\(6 ÷ 2 = 3\\), so the midpoint is (\\(−4\\), \\(3\\)).",
        "misconceptionId": "G7-MIDPOINT:d3-B"
      },
      {
        "text": "(\\(2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(4\\)). Subtracted instead of adding, \\((−2 − (−6)) ÷ 2 = 2\\) and \\((7 − (−1)) ÷ 2 = 4\\). A midpoint adds: \\((−6 + (−2)) ÷ 2 = −4\\) and \\((−1 + 7) ÷ 2 = 3\\).",
        "misconceptionId": "G7-OPSWAP:d3-C"
      },
      {
        "text": "(\\(−4\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. The first number is \\((−6 + (−2)) ÷ 2 = −4\\) and the second is \\((−1 + 7) ÷ 2 = 3\\), so the midpoint is (\\(−4\\), \\(3\\))."
      }
    ],
    "backward": "No Stage 7 source covers the midpoint of a segment from its end points; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIDPOINT:d3-A",
        "description": "Chose (\\(−8\\), \\(6\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates, \\(−6 + (−2) = −8\\) and \\(−1 + 7 = 6\\), and did not halve.",
        "remediation": "Halve both sums: \\(−8 ÷ 2 = −4\\) and \\(6 ÷ 2 = 3\\)."
      },
      {
        "misconceptionId": "G7-MIDPOINT:d3-B",
        "description": "Chose (\\(−4\\), \\(6\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Halved the first sum, \\(−8 ÷ 2 = −4\\), but forgot to halve the second sum, \\(6\\).",
        "remediation": "Both sums are halved: \\(6 ÷ 2 = 3\\), so the midpoint is (\\(−4\\), \\(3\\))."
      },
      {
        "misconceptionId": "G7-OPSWAP:d3-C",
        "description": "Chose (\\(2\\), \\(4\\))",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of adding, \\((−2 − (−6)) ÷ 2 = 2\\) and \\((7 − (−1)) ÷ 2 = 4\\).",
        "remediation": "A midpoint adds: \\((−6 + (−2)) ÷ 2 = −4\\) and \\((−1 + 7) ÷ 2 = 3\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "A(\\(5\\), \\(−1\\)) is turned \\(180^{\\circ}\\) about P(\\(1\\), \\(2\\)). Find A'.",
    "options": [
      {
        "text": "(\\(−3\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. A is \\(4\\) right and \\(3\\) down from P, so A' is \\(4\\) left and \\(3\\) up from P, at (\\(−3\\), \\(5\\))."
      },
      {
        "text": "(\\(−5\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(1\\)). Turned about the origin, (\\(−5\\), \\(1\\)), instead of about P; the turn is about P(\\(1\\), \\(2\\)): (\\(−3\\), \\(5\\)).",
        "misconceptionId": "G7-ROTATE:d4-B"
      },
      {
        "text": "(\\(−4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(3\\)). Reversed the offset to (\\(−4\\), \\(3\\)) and never added P back; adding P(\\(1\\), \\(2\\)) gives (\\(−3\\), \\(5\\)).",
        "misconceptionId": "G7-VECTORWAY:d4-C"
      },
      {
        "text": "(\\(−3\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−1\\)). Changed only the sign of the \\(x\\) part of the offset, (\\(−4\\), \\(−3\\)), then added P: (\\(−3\\), \\(−1\\)); both parts reverse, giving (\\(−3\\), \\(5\\)).",
        "misconceptionId": "G7-VECTORWAY:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers the half-turn of a point; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d4-B",
        "description": "Chose (\\(−5\\), \\(1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned about the origin, (\\(−5\\), \\(1\\)), instead of about P; the turn is about P(\\(1\\), \\(2\\)): (\\(−3\\), \\(5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-VECTORWAY:d4-C",
        "description": "Chose (\\(−4\\), \\(3\\))",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Reversed the offset to (\\(−4\\), \\(3\\)) and never added P back; adding P(\\(1\\), \\(2\\)) gives (\\(−3\\), \\(5\\)).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      },
      {
        "misconceptionId": "G7-VECTORWAY:d4-D",
        "description": "Chose (\\(−3\\), \\(−1\\))",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Changed only the sign of the \\(x\\) part of the offset, (\\(−4\\), \\(−3\\)), then added P: (\\(−3\\), \\(−1\\)); both parts reverse, giving (\\(−3\\), \\(5\\)).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A'(\\(1\\), \\(−2\\)) is the image of A under \\(\\begin{pmatrix}−3\\\\2\\end{pmatrix}\\). Find A.",
    "options": [
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(0\\)). Added the vector to the image (\\(1 + (−3) = −2\\) and \\(−2 + 2 = 0\\)); the object is found by taking the vector away from the image, (\\(4\\), \\(−4\\)).",
        "misconceptionId": "G7-REFLECT:d5-A"
      },
      {
        "text": "(\\(−1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(1\\)). Took the second number away from the first coordinate and the first number from the second (\\(1 − 2 = −1\\) and \\(−2 − (−3) = 1\\)); the top number goes with the first coordinate, (\\(4\\), \\(−4\\)).",
        "misconceptionId": "G7-COORDORDER:d5-B"
      },
      {
        "text": "(\\(4\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. Take the vector away from A': \\(1 − (−3) = 4\\) and \\(−2 − 2 = −4\\). So A is (\\(4\\), \\(−4\\))."
      },
      {
        "text": "(\\(−2\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−4\\)). Took \\(3\\) away from the first coordinate \\((1 − 3 = −2)\\) instead of taking away \\(−3\\); taking away \\(−3\\) is adding \\(3\\), \\(1 + 3 = 4\\).",
        "misconceptionId": "G7-OPSWAP:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers the object from its image and a translation vector; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d5-A",
        "description": "Chose (\\(−2\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Added the vector to the image (\\(1 + (−3) = −2\\) and \\(−2 + 2 = 0\\)); the object is found by taking the vector away from the image, (\\(4\\), \\(−4\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-COORDORDER:d5-B",
        "description": "Chose (\\(−1\\), \\(1\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Took the second number away from the first coordinate and the first number from the second (\\(1 − 2 = −1\\) and \\(−2 − (−3) = 1\\)); the top number goes with the first coordinate, (\\(4\\), \\(−4\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-OPSWAP:d5-D",
        "description": "Chose (\\(−2\\), \\(−4\\))",
        "rootCause": "Wrong Operation Substituted — Took \\(3\\) away from the first coordinate \\((1 − 3 = −2)\\) instead of taking away \\(−3\\); taking away \\(−3\\) is adding \\(3\\), \\(1 + 3 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Enlarge A(\\(3\\), \\(2\\)) by scale factor \\(2\\), centre P(\\(1\\), \\(1\\)). Find A'.",
    "options": [
      {
        "text": "(\\(6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(4\\)). Used the centre as if it were the origin, \\(2 × 3 = 6\\) and \\(2 × 2 = 4\\); the centre is P(\\(1\\), \\(1\\)), so the move from P is doubled: A is \\(2\\) right and \\(1\\) up from P, A' is \\(4\\) right and \\(2\\) up from P, giving (\\(5\\), \\(3\\)).",
        "misconceptionId": "G7-TRANSLATE:d6-A"
      },
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(2\\)). Doubled the move from P, \\(2\\) times (\\(2\\), \\(1\\)) is (\\(4\\), \\(2\\)), and stopped there; that is the move from P, so add P(\\(1\\), \\(1\\)) back to get (\\(1 + 4\\), \\(1 + 2\\)), which is (\\(5\\), \\(3\\)).",
        "misconceptionId": "G7-TRANSLATE:d6-B"
      },
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(2\\)). Doubled the move right, \\(2 × 2 = 4\\), but not the move up, so the second number is \\(1 + 1 = 2\\); both moves double, \\(2 × 1 = 2\\), so A' is (\\(1 + 4\\), \\(1 + 2\\)), which is (\\(5\\), \\(3\\)).",
        "misconceptionId": "G7-TRANSLATE:d6-C"
      },
      {
        "text": "(\\(5\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. A is \\(2\\) right and \\(1\\) up from P(\\(1\\), \\(1\\)), so A' is \\(2 × 2 = 4\\) right and \\(2 × 1 = 2\\) up from P: (\\(1 + 4\\), \\(1 + 2\\)), which is (\\(5\\), \\(3\\))."
      }
    ],
    "backward": "No Stage 7 source covers the image of a point enlarged from a centre that is not the origin; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:d6-A",
        "description": "Chose (\\(6\\), \\(4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Used the centre as if it were the origin, \\(2 × 3 = 6\\) and \\(2 × 2 = 4\\); the centre is P(\\(1\\), \\(1\\)), so the move from P is doubled: A is \\(2\\) right and \\(1\\) up from P, A' is \\(4\\) right and \\(2\\) up from P, giving (\\(5\\), \\(3\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d6-B",
        "description": "Chose (\\(4\\), \\(2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Doubled the move from P, \\(2\\) times (\\(2\\), \\(1\\)) is (\\(4\\), \\(2\\)), and stopped there; that is the move from P, so add P(\\(1\\), \\(1\\)) back to get (\\(1 + 4\\), \\(1 + 2\\)), which is (\\(5\\), \\(3\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d6-C",
        "description": "Chose (\\(5\\), \\(2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Doubled the move right, \\(2 × 2 = 4\\), but not the move up, so the second number is \\(1 + 1 = 2\\); both moves double, \\(2 × 1 = 2\\), so A' is (\\(1 + 4\\), \\(1 + 2\\)), which is (\\(5\\), \\(3\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "\\(1\\) cm represents \\(5\\) km. A route is \\(3\\) cm then \\(4\\) cm. Find its real length.",
    "options": [
      {
        "text": "\\(35\\) km",
        "correct": true,
        "feedback": "Correct. The route is \\(3 + 4 = 7\\) cm on the map, and each cm stands for \\(5\\) km, so \\(7 × 5 = 35\\) km."
      },
      {
        "text": "\\(12\\) km",
        "correct": false,
        "feedback": "Chose \\(12\\) km. Added the scale to the lengths \\((5 + 3 + 4 = 12)\\), but each map centimetre stands for \\(5\\) km, so the \\(7\\) cm of route is \\(7 × 5 = 35\\) km.",
        "misconceptionId": "G7-MAPSCALE:d7-B"
      },
      {
        "text": "\\(7\\) km",
        "correct": false,
        "feedback": "Chose \\(7\\) km. Added the map lengths \\((3 + 4 = 7)\\) and wrote km without using the scale; every cm stands for \\(5\\) km, so \\(7 × 5 = 35\\) km.",
        "misconceptionId": "G7-MAPSCALE:d7-C"
      },
      {
        "text": "\\(40\\) km",
        "correct": false,
        "feedback": "Chose \\(40\\) km. Used the \\(4\\) cm leg twice (\\(4 + 4 = 8\\) cm) and scaled it, \\(8 × 5 = 40\\); the route is \\(3 + 4 = 7\\) cm, so \\(7 × 5 = 35\\) km.",
        "misconceptionId": "G7-MAPSCALE:d7-D"
      }
    ],
    "backward": "Reading a map scale, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MAPSCALE:d7-B",
        "description": "Chose \\(12\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Added the scale to the lengths \\((5 + 3 + 4 = 12)\\), but each map centimetre stands for \\(5\\) km, so the \\(7\\) cm of route is \\(7 × 5 = 35\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:d7-C",
        "description": "Chose \\(7\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Added the map lengths \\((3 + 4 = 7)\\) and wrote km without using the scale; every cm stands for \\(5\\) km, so \\(7 × 5 = 35\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:d7-D",
        "description": "Chose \\(40\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Used the \\(4\\) cm leg twice (\\(4 + 4 = 8\\) cm) and scaled it, \\(8 × 5 = 40\\); the route is \\(3 + 4 = 7\\) cm, so \\(7 × 5 = 35\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Triangle PQR is reflected in the line \\(y = −1\\). Find R'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 460\" width=\"320\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 3 and y from −8 to 6; point P at (−4, 2); point Q at (−1, 2); point R at (−2, 5); a broken straight line labelled y = −1 passes through (−6, −1) and (3, −1); the object shape with vertices P, Q, R is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 3 and y from −8 to 6; point P at (−4, 2); point Q at (−1, 2); point R at (−2, 5); a broken straight line labelled y = −1 passes through (−6, −1) and (3, −1); the object shape with vertices P, Q, R is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"286\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"90,146 174,146 146,62\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"298\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,202 295,197 295,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"436\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"197\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"280\" y=\"244\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">y = −1</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"164\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"174\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"168\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"146\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"51\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−2\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−3\\)). Read the mirror as \\(y = 1\\) and worked \\(2 × 1 − 5 = −3\\); the line is \\(y = −1\\), so R' is \\(6\\) units below it: \\(−1 − 6 = −7\\).",
        "misconceptionId": "G7-REFLECT:d8-A"
      },
      {
        "text": "(\\(−2\\), \\(−7\\))",
        "correct": true,
        "feedback": "Correct. R is \\(5 − (−1) = 6\\) units above \\(y = −1\\), so R' is \\(6\\) units below it: \\(−1 − 6 = −7\\), and \\(x\\) stays \\(−2\\)."
      },
      {
        "text": "(\\(−2\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−1\\)). Moved R down to the mirror line and stopped; R' is another \\(6\\) units below the line: \\(y = −1 − 6 = −7\\).",
        "misconceptionId": "G7-LINESYM:d8-C"
      },
      {
        "text": "(\\(−2\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−5\\)). Changed the sign of \\(y\\), a reflection in the \\(x\\)-axis; the mirror is \\(y = −1\\), and R is \\(6\\) units above it, so R' has \\(y = −1 − 6 = −7\\).",
        "misconceptionId": "G7-REFLECT:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers reflection of a shape in a mirror line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d8-A",
        "description": "Chose (\\(−2\\), \\(−3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Read the mirror as \\(y = 1\\) and worked \\(2 × 1 − 5 = −3\\); the line is \\(y = −1\\), so R' is \\(6\\) units below it: \\(−1 − 6 = −7\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-LINESYM:d8-C",
        "description": "Chose (\\(−2\\), \\(−1\\))",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Moved R down to the mirror line and stopped; R' is another \\(6\\) units below the line: \\(y = −1 − 6 = −7\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-REFLECT:d8-D",
        "description": "Chose (\\(−2\\), \\(−5\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\), a reflection in the \\(x\\)-axis; the mirror is \\(y = −1\\), and R is \\(6\\) units above it, so R' has \\(y = −1 − 6 = −7\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "M(\\(1\\), \\(2\\)) is the midpoint of AB, and A is the point (\\(−3\\), \\(5\\)). Find B.",
    "options": [
      {
        "text": "(\\(5\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. B is the midpoint doubled, minus A: \\(2 × 1 − (−3) = 5\\) and \\(2 × 2 − 5 = −1\\), so B is (\\(5\\), \\(−1\\))."
      },
      {
        "text": "(\\(−2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(7\\)). Added the coordinates of A and M, \\(−3 + 1 = −2\\) and \\(5 + 2 = 7\\). B is as far beyond M as A is before it: \\(2 × 1 − (−3) = 5\\) and \\(2 × 2 − 5 = −1\\), so B is (\\(5\\), \\(−1\\)).",
        "misconceptionId": "G7-MIDPOINT:d9-B"
      },
      {
        "text": "(\\(−4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(3\\)). Subtracted M from A, \\(−3 − 1 = −4\\) and \\(5 − 2 = 3\\), which is a step the wrong way and not a point. Double M and subtract A: \\(2 × 1 − (−3) = 5\\) and \\(2 × 2 − 5 = −1\\).",
        "misconceptionId": "G7-STEPCOUNT:d9-C"
      },
      {
        "text": "(\\(4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−3\\)). Found the step from A to M, \\(1 − (−3) = 4\\) and \\(2 − 5 = −3\\), and gave it as B. The step must be added to M again: \\(1 + 4 = 5\\) and \\(2 + (−3) = −1\\), so B is (\\(5\\), \\(−1\\)).",
        "misconceptionId": "G7-XNOTANGLE:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the other end of a segment from one end and its midpoint; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIDPOINT:d9-B",
        "description": "Chose (\\(−2\\), \\(7\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates of A and M, \\(−3 + 1 = −2\\) and \\(5 + 2 = 7\\).",
        "remediation": "B is as far beyond M as A is before it: \\(2 × 1 − (−3) = 5\\) and \\(2 × 2 − 5 = −1\\), so B is (\\(5\\), \\(−1\\))."
      },
      {
        "misconceptionId": "G7-STEPCOUNT:d9-C",
        "description": "Chose (\\(−4\\), \\(3\\))",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted M from A, \\(−3 − 1 = −4\\) and \\(5 − 2 = 3\\), which is a step the wrong way and not a point.",
        "remediation": "Double M and subtract A: \\(2 × 1 − (−3) = 5\\) and \\(2 × 2 − 5 = −1\\)."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:d9-D",
        "description": "Chose (\\(4\\), \\(−3\\))",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found the step from A to M, \\(1 − (−3) = 4\\) and \\(2 − 5 = −3\\), and gave it as B.",
        "remediation": "The step must be added to M again: \\(1 + 4 = 5\\) and \\(2 + (−3) = −1\\), so B is (\\(5\\), \\(−1\\))."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Triangle ABC turns \\(90^{\\circ}\\) anticlockwise about P(\\(1\\), \\(2\\)). Find A'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 348\" width=\"376\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 8 and y from −2 to 8; point A at (6, 3); point B at (7, 3); point C at (7, 5); point P at (1, 2); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 8 and y from −2 to 8; point A at (6, 3); point B at (7, 3); point C at (7, 5); point P at (1, 2); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"286,174 314,174 314,118\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"354\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,258 351,253 351,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"324\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"113\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"286\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"286\" y=\"196\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"323\" y=\"179\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"314\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"323\" y=\"123\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"146\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"220\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(2\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−3\\)). Turned clockwise instead: offset (\\(5\\), \\(1\\)) to (\\(1\\), \\(−5\\)), then (\\(2\\), \\(−3\\)); the turn is anticlockwise, giving (\\(0\\), \\(7\\)).",
        "misconceptionId": "G7-ROTATE:d10-A"
      },
      {
        "text": "(\\(0\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. A is \\(5\\) right and \\(1\\) up from P; a quarter-turn anticlockwise makes it \\(1\\) left and \\(5\\) up from P, so A' is at (\\(0\\), \\(7\\))."
      },
      {
        "text": "(\\(−3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(6\\)). Turned about the origin, (\\(−3\\), \\(6\\)), instead of about P; the turn is about P(\\(1\\), \\(2\\)): (\\(0\\), \\(7\\)).",
        "misconceptionId": "G7-ROTATE:d10-C"
      },
      {
        "text": "(\\(−1\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(5\\)). Turned the offset to (\\(−1\\), \\(5\\)) and never added P back; adding P(\\(1\\), \\(2\\)) gives (\\(0\\), \\(7\\)).",
        "misconceptionId": "G7-ROTATE:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers a quarter-turn about a centre other than the origin; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d10-A",
        "description": "Chose (\\(2\\), \\(−3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned clockwise instead: offset (\\(5\\), \\(1\\)) to (\\(1\\), \\(−5\\)), then (\\(2\\), \\(−3\\)); the turn is anticlockwise, giving (\\(0\\), \\(7\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d10-C",
        "description": "Chose (\\(−3\\), \\(6\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned about the origin, (\\(−3\\), \\(6\\)), instead of about P; the turn is about P(\\(1\\), \\(2\\)): (\\(0\\), \\(7\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d10-D",
        "description": "Chose (\\(−1\\), \\(5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the offset to (\\(−1\\), \\(5\\)) and never added P back; adding P(\\(1\\), \\(2\\)) gives (\\(0\\), \\(7\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A(\\(−3\\), \\(2\\)) is translated to A'(\\(4\\), \\(−1\\)). Find the vector.",
    "options": [
      {
        "text": "\\(\\begin{pmatrix}−7\\\\3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−7\\\\3\\end{pmatrix}\\). Took the object minus the image (\\(−3 − 4 = −7\\) and \\(2 − (−1) = 3\\)), which reverses both signs; the vector is image minus object, \\(\\begin{pmatrix}7\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-REFLECT:d11-A"
      },
      {
        "text": "\\(\\begin{pmatrix}−3\\\\7\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−3\\\\7\\end{pmatrix}\\). Wrote the second number first; the top number is the change in the first coordinate \\((4 − (−3) = 7)\\) and the bottom number is the change in the second coordinate: \\(\\begin{pmatrix}7\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-COORDORDER:d11-B"
      },
      {
        "text": "\\(\\begin{pmatrix}7\\\\3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}7\\\\3\\end{pmatrix}\\). Got the \\(7\\) but worked out the second number as \\(2 − (−1) = 3\\), object minus image; image minus object is \\(−1 − 2 = −3\\): \\(\\begin{pmatrix}7\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-COORDORD:d11-C"
      },
      {
        "text": "\\(\\begin{pmatrix}7\\\\−3\\end{pmatrix}\\)",
        "correct": true,
        "feedback": "Correct. First coordinate: \\(4 − (−3) = 7\\); second coordinate: \\(−1 − 2 = −3\\). The vector is \\(\\begin{pmatrix}7\\\\−3\\end{pmatrix}\\)."
      }
    ],
    "backward": "No Stage 7 source covers the translation vector from a point and its image; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d11-A",
        "description": "Chose \\(\\begin{pmatrix}−7\\\\3\\end{pmatrix}\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the object minus the image (\\(−3 − 4 = −7\\) and \\(2 − (−1) = 3\\)), which reverses both signs; the vector is image minus object, \\(\\begin{pmatrix}7\\\\−3\\end{pmatrix}\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-COORDORDER:d11-B",
        "description": "Chose \\(\\begin{pmatrix}−3\\\\7\\end{pmatrix}\\)",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Wrote the second number first; the top number is the change in the first coordinate \\((4 − (−3) = 7)\\) and the bottom number is the change in the second coordinate: \\(\\begin{pmatrix}7\\\\−3\\end{pmatrix}\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-COORDORD:d11-C",
        "description": "Chose \\(\\begin{pmatrix}7\\\\3\\end{pmatrix}\\)",
        "rootCause": "Coordinates Written in the Wrong Order — Got the \\(7\\) but worked out the second number as \\(2 − (−1) = 3\\), object minus image; image minus object is \\(−1 − 2 = −3\\): \\(\\begin{pmatrix}7\\\\−3\\end{pmatrix}\\).",
        "remediation": "A point is (across, up): the x-coordinate first, then the y-coordinate. A point on an axis has a zero coordinate."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "P(\\(1\\), \\(2\\)) is the centre. A(\\(3\\), \\(3\\)) maps to A'(\\(7\\), \\(5\\)). Find the scale factor.",
    "options": [
      {
        "text": "scale factor \\(4\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(4\\). Found how far A moved, \\(7 − 3 = 4\\), and used it as the scale factor; the scale factor compares distances from the centre: \\(7 − 1 = 6\\) for A' and \\(3 − 1 = 2\\) for A, so \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G7-ENLARGE:d12-A"
      },
      {
        "text": "scale factor \\(6\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(6\\). Used the distance from P to A', \\(7 − 1 = 6\\), without comparing it with the distance from P to A, \\(3 − 1 = 2\\); the scale factor is \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G7-ENLARGE:d12-B"
      },
      {
        "text": "scale factor \\(3\\)",
        "correct": true,
        "feedback": "Correct. A is \\(3 − 1 = 2\\) right of P and A' is \\(7 − 1 = 6\\) right of P, so the scale factor is \\(6 ÷ 2 = 3\\) (the move up agrees, \\(5 − 2 = 3\\) against \\(3 − 2 = 1\\))."
      },
      {
        "text": "scale factor \\(2\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(2\\). Used the distance from P to A, \\(3 − 1 = 2\\), as the scale factor; compare it with the distance from P to A', \\(7 − 1 = 6\\), so \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G7-ENLARGE:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers the scale factor of an enlargement; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ENLARGE:d12-A",
        "description": "Chose scale factor \\(4\\)",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Found how far A moved, \\(7 − 3 = 4\\), and used it as the scale factor; the scale factor compares distances from the centre: \\(7 − 1 = 6\\) for A' and \\(3 − 1 = 2\\) for A, so \\(6 ÷ 2 = 3\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-ENLARGE:d12-B",
        "description": "Chose scale factor \\(6\\)",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Used the distance from P to A', \\(7 − 1 = 6\\), without comparing it with the distance from P to A, \\(3 − 1 = 2\\); the scale factor is \\(6 ÷ 2 = 3\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-ENLARGE:d12-D",
        "description": "Chose scale factor \\(2\\)",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Used the distance from P to A, \\(3 − 1 = 2\\), as the scale factor; compare it with the distance from P to A', \\(7 − 1 = 6\\), so \\(6 ÷ 2 = 3\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "A ship on \\(310^{\\circ}\\) turns clockwise onto \\(030^{\\circ}\\). Find the turn.",
    "options": [
      {
        "text": "\\(280^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(280^{\\circ}\\). Took \\(030^{\\circ}\\) away from \\(310^{\\circ}\\) (\\(310^{\\circ} − 30^{\\circ} = 280^{\\circ}\\)), which ignores that the ship passes north; the clockwise turn is \\(50^{\\circ}\\) to north plus \\(30^{\\circ}\\) more, \\(80^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d13-A"
      },
      {
        "text": "\\(340^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(340^{\\circ}\\). Added the two bearings (\\(310^{\\circ} + 30^{\\circ} = 340^{\\circ}\\)); the turn is the clockwise angle between them through north, \\(50^{\\circ} + 30^{\\circ} = 80^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d13-B"
      },
      {
        "text": "\\(50^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(50^{\\circ}\\). Found the \\(50^{\\circ}\\) from \\(310^{\\circ}\\) round to north (\\(360^{\\circ} − 310^{\\circ} = 50^{\\circ}\\)) and stopped at north; the ship then turns \\(30^{\\circ}\\) more, \\(50^{\\circ} + 30^{\\circ} = 80^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d13-C"
      },
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. From \\(310^{\\circ}\\) round to north \\((360^{\\circ})\\) is \\(50^{\\circ}\\), and from north to \\(030^{\\circ}\\) is \\(30^{\\circ}\\) more, so the turn is \\(50^{\\circ} + 30^{\\circ} = 80^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers the angle between two bearings or a turn; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:d13-A",
        "description": "Chose \\(280^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Took \\(030^{\\circ}\\) away from \\(310^{\\circ}\\) (\\(310^{\\circ} − 30^{\\circ} = 280^{\\circ}\\)), which ignores that the ship passes north; the clockwise turn is \\(50^{\\circ}\\) to north plus \\(30^{\\circ}\\) more, \\(80^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d13-B",
        "description": "Chose \\(340^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Added the two bearings (\\(310^{\\circ} + 30^{\\circ} = 340^{\\circ}\\)); the turn is the clockwise angle between them through north, \\(50^{\\circ} + 30^{\\circ} = 80^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d13-C",
        "description": "Chose \\(50^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Found the \\(50^{\\circ}\\) from \\(310^{\\circ}\\) round to north (\\(360^{\\circ} − 310^{\\circ} = 50^{\\circ}\\)) and stopped at north; the ship then turns \\(30^{\\circ}\\) more, \\(50^{\\circ} + 30^{\\circ} = 80^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A point with \\(x\\)-coordinate \\(−1\\) stays fixed when reflected in \\(y = 2\\). Find it.",
    "options": [
      {
        "text": "(\\(−1\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−2\\)). Read the line as \\(y = −2\\); the line is \\(y = 2\\), so a point stays only if its \\(y\\)-coordinate is \\(2\\).",
        "misconceptionId": "G7-INCOMPLETE:d14-A"
      },
      {
        "text": "(\\(−1\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−1\\)). Copied the \\(−1\\) into the \\(y\\)-coordinate as well; the mirror is \\(y = 2\\), and a point stays only if its \\(y\\)-coordinate is \\(2\\).",
        "misconceptionId": "G7-REFLECT:d14-B"
      },
      {
        "text": "(\\(−1\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. A point stays where it is only when it lies on the mirror, and (\\(−1\\), \\(2\\)) has \\(y\\)-coordinate \\(2\\)."
      },
      {
        "text": "(\\(−1\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(0\\)). Took \"stays where it is\" to mean a point on the \\(x\\)-axis; the mirror is \\(y = 2\\), and (\\(−1\\), \\(0\\)) is \\(2\\) units below it, so it moves.",
        "misconceptionId": "G7-REFLECT:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers points that stay where they are in a reflection; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d14-A",
        "description": "Chose (\\(−1\\), \\(−2\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the line as \\(y = −2\\); the line is \\(y = 2\\), so a point stays only if its \\(y\\)-coordinate is \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-REFLECT:d14-B",
        "description": "Chose (\\(−1\\), \\(−1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Copied the \\(−1\\) into the \\(y\\)-coordinate as well; the mirror is \\(y = 2\\), and a point stays only if its \\(y\\)-coordinate is \\(2\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:d14-D",
        "description": "Chose (\\(−1\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took \"stays where it is\" to mean a point on the \\(x\\)-axis; the mirror is \\(y = 2\\), and (\\(−1\\), \\(0\\)) is \\(2\\) units below it, so it moves.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "A, B and C are three vertices of rectangle ABCD. Find the fourth vertex.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 348\" width=\"516\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −4 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; segment AB is drawn; segment BC is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −4 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; segment AB is drawn; segment BC is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"324\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"118\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"314\" y1=\"230\" x2=\"314\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"314\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−5\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. D is directly above A, so it has the first number \\(−5\\), and level with C, so it has the second number \\(4\\): D is (\\(−5\\), \\(4\\))."
      },
      {
        "text": "(\\(4\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−5\\)). Wrote the up-and-down number first. D is directly above A (first number \\(−5\\)) and level with C (second number \\(4\\)), so D is (\\(−5\\), \\(4\\)).",
        "misconceptionId": "G7-COORDORD:d15-B"
      },
      {
        "text": "(\\(−3\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(3\\)). Added the coordinates of A and C, \\(−5 + 2 = −3\\) and \\(−1 + 4 = 3\\). D takes the first number of A, \\(−5\\), and the second number of C, \\(4\\): D is (\\(−5\\), \\(4\\)).",
        "misconceptionId": "G7-MIDPOINT:d15-C"
      },
      {
        "text": "(\\(−5\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−4\\)). Kept the first number \\(−5\\) of A but gave the second number the wrong sign. D is level with C, which is \\(4\\) above the \\(x\\)-axis, so D is (\\(−5\\), \\(4\\)).",
        "misconceptionId": "G7-COORDORD:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers the missing vertex of a rectangle on a grid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORD:d15-B",
        "description": "Chose (\\(4\\), \\(−5\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Wrote the up-and-down number first.",
        "remediation": "D is directly above A (first number \\(−5\\)) and level with C (second number \\(4\\)), so D is (\\(−5\\), \\(4\\))."
      },
      {
        "misconceptionId": "G7-MIDPOINT:d15-C",
        "description": "Chose (\\(−3\\), \\(3\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates of A and C, \\(−5 + 2 = −3\\) and \\(−1 + 4 = 3\\).",
        "remediation": "D takes the first number of A, \\(−5\\), and the second number of C, \\(4\\): D is (\\(−5\\), \\(4\\))."
      },
      {
        "misconceptionId": "G7-COORDORD:d15-D",
        "description": "Chose (\\(−5\\), \\(−4\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Kept the first number \\(−5\\) of A but gave the second number the wrong sign.",
        "remediation": "D is level with C, which is \\(4\\) above the \\(x\\)-axis, so D is (\\(−5\\), \\(4\\))."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Find the image of A(\\(−3\\), \\(4\\)) after \\(270^{\\circ}\\) anticlockwise about the origin.",
    "options": [
      {
        "text": "(\\(−4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−3\\)). Took \\(270^{\\circ}\\) anticlockwise as a quarter-turn anticlockwise, (\\(−4\\), \\(−3\\)); \\(270^{\\circ}\\) anticlockwise equals \\(90^{\\circ}\\) clockwise: (\\(4\\), \\(3\\)).",
        "misconceptionId": "G7-ROTATE:d16-A"
      },
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. A turn of \\(270^{\\circ}\\) anticlockwise equals \\(90^{\\circ}\\) clockwise, which takes (\\(−3\\), \\(4\\)) to the old \\(y\\), \\(4\\), then the opposite of the old \\(x\\), \\(3\\): (\\(4\\), \\(3\\))."
      },
      {
        "text": "(\\(3\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−4\\)). Turned through \\(180^{\\circ}\\), (\\(3\\), \\(−4\\)), instead of \\(270^{\\circ}\\); \\(270^{\\circ}\\) anticlockwise equals \\(90^{\\circ}\\) clockwise: (\\(4\\), \\(3\\)).",
        "misconceptionId": "G7-ROTATE:d16-C"
      },
      {
        "text": "(\\(4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−3\\)). Swapped the numbers and kept both signs, (\\(4\\), \\(−3\\)); after the swap the old \\(x\\) changes sign: (\\(4\\), \\(3\\)).",
        "misconceptionId": "G7-SIGN:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers equivalent turns; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d16-A",
        "description": "Chose (\\(−4\\), \\(−3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took \\(270^{\\circ}\\) anticlockwise as a quarter-turn anticlockwise, (\\(−4\\), \\(−3\\)); \\(270^{\\circ}\\) anticlockwise equals \\(90^{\\circ}\\) clockwise: (\\(4\\), \\(3\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d16-C",
        "description": "Chose (\\(3\\), \\(−4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned through \\(180^{\\circ}\\), (\\(3\\), \\(−4\\)), instead of \\(270^{\\circ}\\); \\(270^{\\circ}\\) anticlockwise equals \\(90^{\\circ}\\) clockwise: (\\(4\\), \\(3\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-SIGN:d16-D",
        "description": "Chose (\\(4\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the numbers and kept both signs, (\\(4\\), \\(−3\\)); after the swap the old \\(x\\) changes sign: (\\(4\\), \\(3\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "\\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\) takes P to P'. Which vector takes P' back to P?",
    "options": [
      {
        "text": "\\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\). Gave the same vector; it takes P to P', and going back needs the opposite move, with both signs changed: \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\).",
        "misconceptionId": "G7-TRANSLATE:d17-A"
      },
      {
        "text": "\\(\\begin{pmatrix}3\\\\−4\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}3\\\\−4\\end{pmatrix}\\). Changed both signs but also swapped the two numbers (\\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\) swapped is \\(\\begin{pmatrix}3\\\\−4\\end{pmatrix}\\)); the numbers keep their places and only the signs change: \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\).",
        "misconceptionId": "G7-SIGN:d17-B"
      },
      {
        "text": "\\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\). Changed the sign of the top number only, so it moves back along but still moves down; going back reverses both moves: \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\).",
        "misconceptionId": "G7-SIGN:d17-C"
      },
      {
        "text": "\\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\)",
        "correct": true,
        "feedback": "Correct. Going back undoes both moves: \\(4\\) right becomes \\(4\\) left and \\(3\\) down becomes \\(3\\) up, so the vector is \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\)."
      }
    ],
    "backward": "No Stage 7 source covers the vector that takes an image back to its object; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:d17-A",
        "description": "Chose \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\)",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Gave the same vector; it takes P to P', and going back needs the opposite move, with both signs changed: \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-SIGN:d17-B",
        "description": "Chose \\(\\begin{pmatrix}3\\\\−4\\end{pmatrix}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed both signs but also swapped the two numbers (\\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\) swapped is \\(\\begin{pmatrix}3\\\\−4\\end{pmatrix}\\)); the numbers keep their places and only the signs change: \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:d17-C",
        "description": "Chose \\(\\begin{pmatrix}−4\\\\−3\\end{pmatrix}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed the sign of the top number only, so it moves back along but still moves down; going back reverses both moves: \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Triangle ABC is enlarged to give A'B'C'. Find the centre of enlargement.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 348\" width=\"348\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −2 to 8 and y from −1 to 9; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a dashed construction line is drawn from a centre through a point and its image; a dashed construction line is drawn from a centre through a point and its image.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −2 to 8 and y from −1 to 9; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a dashed construction line is drawn from a centre through a point and its image; a dashed construction line is drawn from a centre through a point and its image.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"146,202 174,202 174,146\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"174,174 230,174 230,62\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"326\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,286 323,281 323,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"324\" x2=\"90\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,16 85,25 95,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"202\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"230\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"258\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"286\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"314\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"85\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"85\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"85\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"85\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"85\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"85\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"85\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"ray\" x1=\"118\" y1=\"230\" x2=\"174\" y2=\"174\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<line class=\"ray\" x1=\"118\" y1=\"230\" x2=\"230\" y2=\"174\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"174\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"174\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"230\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C'\" cx=\"230\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(2\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(3\\)). Took the first vertex A as the centre; the centre is where the dashed lines start, one square left and one down from A, at (\\(1\\), \\(2\\)).",
        "misconceptionId": "G7-TRANSLATE:d18-A"
      },
      {
        "text": "(\\(1\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. The dashed lines through A and A' and through B and B' start at the same point, which is (\\(1\\), \\(2\\))."
      },
      {
        "text": "(\\(3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(4\\)). Took the image A' as the centre; A' is where the first dashed line ends, and the lines start at (\\(1\\), \\(2\\)).",
        "misconceptionId": "G7-REFLECT:d18-C"
      },
      {
        "text": "(\\(2\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(1\\)). Read the point with its two numbers the wrong way round; the dashed lines start \\(1\\) across and \\(2\\) up, so the centre is (\\(1\\), \\(2\\)).",
        "misconceptionId": "G7-SWAP:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the centre of an enlargement; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:d18-A",
        "description": "Chose (\\(2\\), \\(3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Took the first vertex A as the centre; the centre is where the dashed lines start, one square left and one down from A, at (\\(1\\), \\(2\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-REFLECT:d18-C",
        "description": "Chose (\\(3\\), \\(4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the image A' as the centre; A' is where the first dashed line ends, and the lines start at (\\(1\\), \\(2\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-SWAP:d18-D",
        "description": "Chose (\\(2\\), \\(1\\))",
        "rootCause": "Values Swapped (Order Confused) — Read the point with its two numbers the wrong way round; the dashed lines start \\(1\\) across and \\(2\\) up, so the centre is (\\(1\\), \\(2\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Find the bearing of A from B.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 367.51 282.89\" width=\"367.51\" height=\"282.89\" role=\"img\" aria-label=\"A bearing diagram with points A and B; leg AB is labelled 6 km; a north line is drawn at A and B; the bearing of B from A is 248°, drawn as the clockwise angle from the north line at A to AB; the clockwise angle from the north line at B to BA is marked x° and its size is not given. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bearing diagram with points A and B; leg AB is labelled 6 km; a north line is drawn at A and B; the bearing of B from A is 248°, drawn as the clockwise angle from the north line at A to AB; the clockwise angle from the north line at B to BA is marked x° and its size is not given. The figure is not drawn to scale.</title>\n<line class=\"leg\" x1=\"278\" y1=\"114\" x2=\"58\" y2=\"202.89\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"north\" x1=\"278\" y1=\"114\" x2=\"278\" y2=\"55\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 278 48 L 273.5 59 L 282.5 59 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"278\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<line class=\"north\" x1=\"58\" y1=\"202.89\" x2=\"58\" y2=\"143.89\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 58 136.89 L 53.5 147.89 L 62.5 147.89 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"58\" y=\"127.89\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<path class=\"bearing-arc\" d=\"M 278 86 A 28 28 0 1 1 252.04 124.49\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"bearing-label\" x=\"321.91\" y=\"143.62\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">248°</text>\n<path class=\"bearing-arc\" d=\"M 58 174.89 A 28 28 0 0 1 83.96 192.4\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"bearing-label\" x=\"84\" y=\"164.35\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x°</text>\n<text class=\"dist-label\" x=\"160.4\" y=\"139.63\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">6 km</text>\n<circle class=\"pt\" cx=\"278\" cy=\"114\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"278\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<circle class=\"pt\" cx=\"58\" cy=\"202.89\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"43.86\" y=\"217.03\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"scale-note\" x=\"183.76\" y=\"270.89\" text-anchor=\"middle\" font-size=\"13\" font-style=\"italic\" fill=\"#6b7280\">Not drawn to scale</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(068^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The bearing is past \\(180^{\\circ}\\), so the way back takes \\(180^{\\circ}\\) away: \\(248^{\\circ} − 180^{\\circ} = 068^{\\circ}\\)."
      },
      {
        "text": "\\(338^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(338^{\\circ}\\). Added \\(90^{\\circ}\\) (\\(248^{\\circ} + 90^{\\circ} = 338^{\\circ}\\)); the opposite direction needs \\(180^{\\circ}\\), and \\(248^{\\circ} + 180^{\\circ} = 428^{\\circ}\\) is past \\(360^{\\circ}\\), so take \\(360^{\\circ}\\) away to get \\(068^{\\circ}\\).",
        "misconceptionId": "G7-WRONGOP:d19-B"
      },
      {
        "text": "\\(112^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(112^{\\circ}\\). Measured \\(248^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 248^{\\circ} = 112^{\\circ}\\)), which is a mirror image and not the opposite direction; \\(248^{\\circ} − 180^{\\circ} = 068^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d19-C"
      },
      {
        "text": "\\(158^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(158^{\\circ}\\). Took \\(90^{\\circ}\\) away from \\(248^{\\circ}\\) (\\(248^{\\circ} − 90^{\\circ} = 158^{\\circ}\\)), a quarter turn; the way back is a half turn, \\(248^{\\circ} − 180^{\\circ} = 068^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers the back bearing; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d19-B",
        "description": "Chose \\(338^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(90^{\\circ}\\) (\\(248^{\\circ} + 90^{\\circ} = 338^{\\circ}\\)); the opposite direction needs \\(180^{\\circ}\\), and \\(248^{\\circ} + 180^{\\circ} = 428^{\\circ}\\) is past \\(360^{\\circ}\\), so take \\(360^{\\circ}\\) away to get \\(068^{\\circ}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BEARING:d19-C",
        "description": "Chose \\(112^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Measured \\(248^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 248^{\\circ} = 112^{\\circ}\\)), which is a mirror image and not the opposite direction; \\(248^{\\circ} − 180^{\\circ} = 068^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-ROTATE:d19-D",
        "description": "Chose \\(158^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took \\(90^{\\circ}\\) away from \\(248^{\\circ}\\) (\\(248^{\\circ} − 90^{\\circ} = 158^{\\circ}\\)), a quarter turn; the way back is a half turn, \\(248^{\\circ} − 180^{\\circ} = 068^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Reflect A(\\(3\\), \\(1\\)) in the line \\(y = −x\\). Find A'.",
    "options": [
      {
        "text": "(\\(1\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(3\\)). Swapped the coordinates and stopped; \\(y = −x\\) also changes both signs, so (\\(1\\), \\(3\\)) becomes (\\(−1\\), \\(−3\\)).",
        "misconceptionId": "G7-COORDORDER:d20-A"
      },
      {
        "text": "(\\(−3\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−1\\)). Changed both signs and did not swap; \\(y = −x\\) swaps first, (\\(1\\), \\(3\\)), and then changes both signs: (\\(−1\\), \\(−3\\)).",
        "misconceptionId": "G7-SIGN:d20-B"
      },
      {
        "text": "(\\(−1\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. Swapping gives (\\(1\\), \\(3\\)), and changing both signs gives A'(\\(−1\\), \\(−3\\))."
      },
      {
        "text": "(\\(3\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−1\\)). Changed the sign of \\(y\\) only, a reflection in the \\(x\\)-axis; \\(y = −x\\) swaps and changes both signs, so (\\(−1\\), \\(−3\\)).",
        "misconceptionId": "G7-REFLECT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers reflection of a point in the line \\(y = x\\) or \\(y = −x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:d20-A",
        "description": "Chose (\\(1\\), \\(3\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates and stopped; \\(y = −x\\) also changes both signs, so (\\(1\\), \\(3\\)) becomes (\\(−1\\), \\(−3\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-SIGN:d20-B",
        "description": "Chose (\\(−3\\), \\(−1\\))",
        "rootCause": "Sign Error (Negative Numbers) — Changed both signs and did not swap; \\(y = −x\\) swaps first, (\\(1\\), \\(3\\)), and then changes both signs: (\\(−1\\), \\(−3\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-REFLECT:d20-D",
        "description": "Chose (\\(3\\), \\(−1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\) only, a reflection in the \\(x\\)-axis; \\(y = −x\\) swaps and changes both signs, so (\\(−1\\), \\(−3\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Find the midpoint of A(\\(−3\\), \\(6\\)) and B(\\(4\\), \\(−1\\)).",
    "options": [
      {
        "text": "(\\(1\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(5\\)). Added the coordinates, \\(−3 + 4 = 1\\) and \\(6 + (−1) = 5\\), and did not halve. Halve both sums: \\(1 ÷ 2 = 0.5\\) and \\(5 ÷ 2 = 2.5\\).",
        "misconceptionId": "G7-MIDPOINT:d21-A"
      },
      {
        "text": "(\\(2.5\\), \\(0.5\\))",
        "correct": false,
        "feedback": "Chose (\\(2.5\\), \\(0.5\\)). Found the right halves but wrote them in the wrong order. The first number comes from the first numbers of A and B: \\((−3 + 4) ÷ 2 = 0.5\\), so the midpoint is (\\(0.5\\), \\(2.5\\)).",
        "misconceptionId": "G7-ORDERROT:d21-B"
      },
      {
        "text": "(\\(3.5\\), \\(−3.5\\))",
        "correct": false,
        "feedback": "Chose (\\(3.5\\), \\(−3.5\\)). Subtracted instead of adding, \\((4 − (−3)) ÷ 2 = 3.5\\) and \\((−1 − 6) ÷ 2 = −3.5\\). A midpoint adds the coordinates: \\((−3 + 4) ÷ 2 = 0.5\\) and \\((6 + (−1)) ÷ 2 = 2.5\\).",
        "misconceptionId": "G7-OPSWAP:d21-C"
      },
      {
        "text": "(\\(0.5\\), \\(2.5\\))",
        "correct": true,
        "feedback": "Correct. The first number is \\((−3 + 4) ÷ 2 = 0.5\\) and the second is \\((6 + (−1)) ÷ 2 = 2.5\\), so the midpoint is (\\(0.5\\), \\(2.5\\))."
      }
    ],
    "backward": "No Stage 7 source covers the midpoint of a segment from its end points; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIDPOINT:d21-A",
        "description": "Chose (\\(1\\), \\(5\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates, \\(−3 + 4 = 1\\) and \\(6 + (−1) = 5\\), and did not halve.",
        "remediation": "Halve both sums: \\(1 ÷ 2 = 0.5\\) and \\(5 ÷ 2 = 2.5\\)."
      },
      {
        "misconceptionId": "G7-ORDERROT:d21-B",
        "description": "Chose (\\(2.5\\), \\(0.5\\))",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Found the right halves but wrote them in the wrong order.",
        "remediation": "The first number comes from the first numbers of A and B: \\((−3 + 4) ÷ 2 = 0.5\\), so the midpoint is (\\(0.5\\), \\(2.5\\))."
      },
      {
        "misconceptionId": "G7-OPSWAP:d21-C",
        "description": "Chose (\\(3.5\\), \\(−3.5\\))",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of adding, \\((4 − (−3)) ÷ 2 = 3.5\\) and \\((−1 − 6) ÷ 2 = −3.5\\).",
        "remediation": "A midpoint adds the coordinates: \\((−3 + 4) ÷ 2 = 0.5\\) and \\((6 + (−1)) ÷ 2 = 2.5\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Triangle ABC is turned about P onto A'B'C'. Describe the turn.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; point P is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a curved arrow with an arrowhead shows a turn, to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; point P is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a curved arrow with an arrowhead shows a turn, to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"258,174 342,174 342,118\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"230,258 230,342 286,342\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<path class=\"arc\" d=\"M 251.9 176.58 A 56 56 0 0 1 237.45 245.35\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<polygon class=\"arc-head\" points=\"227.42,251.9 235.62,241.55 240.61,251.35\" fill=\"#b91c1c\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"258\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"258\" y=\"163\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"342\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"342\" y=\"196\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"342\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"230\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"221\" y=\"263\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"230\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"221\" y=\"347\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C'\" cx=\"286\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"295\" y=\"347\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"202\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"195\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(180^{\\circ}\\) about (\\(0\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose \\(180^{\\circ}\\) about (\\(0\\), \\(0\\)). Read a half-turn; a half-turn would put A at (\\(−2\\), \\(−1\\)), but A' is at (\\(1\\), \\(−2\\)), a quarter of the way round.",
        "misconceptionId": "G7-ROTATE:d22-A"
      },
      {
        "text": "\\(90^{\\circ}\\) anticlockwise about (\\(0\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\) anticlockwise about (\\(0\\), \\(0\\)). Read the quarter-turn the wrong way round; A moves from the right of P to below it, which is clockwise.",
        "misconceptionId": "G7-ROTATE:d22-B"
      },
      {
        "text": "\\(90^{\\circ}\\) clockwise about (\\(0\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. P is at (\\(0\\), \\(0\\)); A(\\(2\\), \\(1\\)) goes to A'(\\(1\\), \\(−2\\)), a quarter of the way round clockwise, so the turn is \\(90^{\\circ}\\) clockwise."
      },
      {
        "text": "\\(90^{\\circ}\\) clockwise about (\\(2\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\) clockwise about (\\(2\\), \\(1\\)). Took the vertex A as the centre; the centre is the point P at (\\(0\\), \\(0\\)), and a turn about A would leave A where it is.",
        "misconceptionId": "G7-ROTATE:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers the amount and direction of a turn from a figure; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d22-A",
        "description": "Chose \\(180^{\\circ}\\) about (\\(0\\), \\(0\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Read a half-turn; a half-turn would put A at (\\(−2\\), \\(−1\\)), but A' is at (\\(1\\), \\(−2\\)), a quarter of the way round.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d22-B",
        "description": "Chose \\(90^{\\circ}\\) anticlockwise about (\\(0\\), \\(0\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Read the quarter-turn the wrong way round; A moves from the right of P to below it, which is clockwise.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d22-D",
        "description": "Chose \\(90^{\\circ}\\) clockwise about (\\(2\\), \\(1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the vertex A as the centre; the centre is the point P at (\\(0\\), \\(0\\)), and a turn about A would leave A where it is.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "Triangle ABC is translated by \\(\\begin{pmatrix}3\\\\−4\\end{pmatrix}\\). Find B'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point A at (−1, −2); point B at (3, −2); point C at (−1, 1); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point A at (−1, −2); point B at (3, −2); point C at (−1, 1); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"230,258 342,258 230,174\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"230\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"223\" y=\"276\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"342\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"230\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"223\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(6\\), \\(−6\\))",
        "correct": true,
        "feedback": "Correct. B is at (\\(3\\), \\(−2\\)). Add the vector: \\(3 + 3 = 6\\) and \\(−2 + (−4) = −6\\), so B' is (\\(6\\), \\(−6\\))."
      },
      {
        "text": "(\\(2\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−6\\)). Gave the image of A instead of B (\\(−1 + 3 = 2\\) and \\(−2 − 4 = −6\\)); B is at (\\(3\\), \\(−2\\)), so B' is \\(3 + 3 = 6\\) and \\(−2 − 4 = −6\\).",
        "misconceptionId": "G7-REFLECT:d23-B"
      },
      {
        "text": "(\\(−1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(1\\)). Added the top number to the second coordinate and the bottom number to the first (\\(3 + (−4) = −1\\) and \\(−2 + 3 = 1\\)); the top number moves along, (\\(6\\), \\(−6\\)).",
        "misconceptionId": "G7-COORDORDER:d23-C"
      },
      {
        "text": "(\\(0\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(2\\)). Took the vector away from B (\\(3 − 3 = 0\\) and \\(−2 − (−4) = 2\\)) instead of adding it; the image is B plus the vector, (\\(6\\), \\(−6\\)).",
        "misconceptionId": "G7-OPSWAP:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers the image of a vertex of a shape under a translation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d23-B",
        "description": "Chose (\\(2\\), \\(−6\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Gave the image of A instead of B (\\(−1 + 3 = 2\\) and \\(−2 − 4 = −6\\)); B is at (\\(3\\), \\(−2\\)), so B' is \\(3 + 3 = 6\\) and \\(−2 − 4 = −6\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-COORDORDER:d23-C",
        "description": "Chose (\\(−1\\), \\(1\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Added the top number to the second coordinate and the bottom number to the first (\\(3 + (−4) = −1\\) and \\(−2 + 3 = 1\\)); the top number moves along, (\\(6\\), \\(−6\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-OPSWAP:d23-D",
        "description": "Chose (\\(0\\), \\(2\\))",
        "rootCause": "Wrong Operation Substituted — Took the vector away from B (\\(3 − 3 = 0\\) and \\(−2 − (−4) = 2\\)) instead of adding it; the image is B plus the vector, (\\(6\\), \\(−6\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Triangle ABC is enlarged by scale factor \\(2\\), centre A. Find C'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 264\" width=\"292\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 7 and y from −1 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 7 and y from −1 to 6; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"118,174 174,174 174,90\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"270\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,202 267,197 267,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"240\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"57\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"192\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"174\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(8\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(8\\)). Doubled the numbers of C(\\(4\\), \\(4\\)) as if the centre were the origin; the centre is A(\\(2\\), \\(1\\)), so double the move from A instead.",
        "misconceptionId": "G7-TRANSLATE:d24-A"
      },
      {
        "text": "(\\(6\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. C is \\(2\\) right and \\(3\\) up from the centre A(\\(2\\), \\(1\\)), so C' is \\(4\\) right and \\(6\\) up from A: (\\(2 + 4\\), \\(1 + 6\\)), which is (\\(6\\), \\(7\\))."
      },
      {
        "text": "(\\(4\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(6\\)). Doubled the move from A, \\(2\\) times (\\(2\\), \\(3\\)) is (\\(4\\), \\(6\\)), and did not add A(\\(2\\), \\(1\\)) back; C' is (\\(2 + 4\\), \\(1 + 6\\)), which is (\\(6\\), \\(7\\)).",
        "misconceptionId": "G7-TRANSLATE:d24-C"
      },
      {
        "text": "(\\(6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(4\\)). Doubled the move right, \\(2 × 2 = 4\\), but not the move up, \\(1 + 3 = 4\\); both moves double, \\(2 × 3 = 6\\), so C' is (\\(2 + 4\\), \\(1 + 6\\)), which is (\\(6\\), \\(7\\)).",
        "misconceptionId": "G7-TRANSLATE:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers an enlargement whose centre is a corner of the shape; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:d24-A",
        "description": "Chose (\\(8\\), \\(8\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Doubled the numbers of C(\\(4\\), \\(4\\)) as if the centre were the origin; the centre is A(\\(2\\), \\(1\\)), so double the move from A instead.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d24-C",
        "description": "Chose (\\(4\\), \\(6\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Doubled the move from A, \\(2\\) times (\\(2\\), \\(3\\)) is (\\(4\\), \\(6\\)), and did not add A(\\(2\\), \\(1\\)) back; C' is (\\(2 + 4\\), \\(1 + 6\\)), which is (\\(6\\), \\(7\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d24-D",
        "description": "Chose (\\(6\\), \\(4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Doubled the move right, \\(2 × 2 = 4\\), but not the move up, \\(1 + 3 = 4\\); both moves double, \\(2 × 3 = 6\\), so C' is (\\(2 + 4\\), \\(1 + 6\\)), which is (\\(6\\), \\(7\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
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
    "question": "Find the bearing of P from Q.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348.05 356.58\" width=\"348.05\" height=\"356.58\" role=\"img\" aria-label=\"A bearing diagram with points P and Q; leg PQ is labelled 7 km; a north line is drawn at P and Q; the bearing of Q from P is 302°, drawn as the clockwise angle from the north line at P to PQ; the clockwise angle from the north line at Q to QP is marked x° and its size is not given. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bearing diagram with points P and Q; leg PQ is labelled 7 km; a north line is drawn at P and Q; the bearing of Q from P is 302°, drawn as the clockwise angle from the north line at P to PQ; the clockwise angle from the north line at Q to QP is marked x° and its size is not given. The figure is not drawn to scale.</title>\n<line class=\"leg\" x1=\"278\" y1=\"251.47\" x2=\"58\" y2=\"114\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"north\" x1=\"278\" y1=\"251.47\" x2=\"278\" y2=\"192.47\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 278 185.47 L 273.5 196.47 L 282.5 196.47 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"278\" y=\"176.47\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<line class=\"north\" x1=\"58\" y1=\"114\" x2=\"58\" y2=\"55\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 58 48 L 53.5 59 L 62.5 59 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"58\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<path class=\"bearing-arc\" d=\"M 278 223.47 A 28 28 0 1 1 254.25 236.63\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"bearing-label\" x=\"302.45\" y=\"295.58\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">302°</text>\n<path class=\"bearing-arc\" d=\"M 58 86 A 28 28 0 0 1 81.75 128.84\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"bearing-label\" x=\"97.94\" y=\"91.86\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x°</text>\n<text class=\"dist-label\" x=\"179.71\" y=\"164\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">7 km</text>\n<circle class=\"pt\" cx=\"278\" cy=\"251.47\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"263.86\" y=\"265.61\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<circle class=\"pt\" cx=\"58\" cy=\"114\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"43.86\" y=\"128.14\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"scale-note\" x=\"174.03\" y=\"344.58\" text-anchor=\"middle\" font-size=\"13\" font-style=\"italic\" fill=\"#6b7280\">Not drawn to scale</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(302^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(302^{\\circ}\\). Gave the bearing already shown; the bearing back is the opposite direction, a half turn away, \\(302^{\\circ} − 180^{\\circ} = 122^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r1-A"
      },
      {
        "text": "\\(122^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The bearing is past \\(180^{\\circ}\\), so the way back takes \\(180^{\\circ}\\) away: \\(302^{\\circ} − 180^{\\circ} = 122^{\\circ}\\)."
      },
      {
        "text": "\\(082^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(082^{\\circ}\\). Added \\(180^{\\circ}\\) to get \\(482^{\\circ}\\) (\\(302^{\\circ} + 180^{\\circ} = 482^{\\circ}\\)) and dropped the \\(4\\) to write \\(082^{\\circ}\\); a bearing stays below \\(360^{\\circ}\\), so take \\(360^{\\circ}\\) away: \\(482^{\\circ} − 360^{\\circ} = 122^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r1-C"
      },
      {
        "text": "\\(058^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(058^{\\circ}\\). Measured \\(302^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 302^{\\circ} = 058^{\\circ}\\)), which is a mirror image and not the opposite direction; \\(302^{\\circ} − 180^{\\circ} = 122^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the back bearing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:r1-A",
        "description": "Chose \\(302^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Gave the bearing already shown; the bearing back is the opposite direction, a half turn away, \\(302^{\\circ} − 180^{\\circ} = 122^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r1-C",
        "description": "Chose \\(082^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Added \\(180^{\\circ}\\) to get \\(482^{\\circ}\\) (\\(302^{\\circ} + 180^{\\circ} = 482^{\\circ}\\)) and dropped the \\(4\\) to write \\(082^{\\circ}\\); a bearing stays below \\(360^{\\circ}\\), so take \\(360^{\\circ}\\) away: \\(482^{\\circ} − 360^{\\circ} = 122^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r1-D",
        "description": "Chose \\(058^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Measured \\(302^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 302^{\\circ} = 058^{\\circ}\\)), which is a mirror image and not the opposite direction; \\(302^{\\circ} − 180^{\\circ} = 122^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A tile corner is at P(\\(3\\), \\(6\\)). Reflect it in \\(y = −x\\). Find P'.",
    "options": [
      {
        "text": "(\\(6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(3\\)). Exchanged the two numbers and went no further; this diagonal slopes down, so both numbers also change sign: (\\(−6\\), \\(−3\\)).",
        "misconceptionId": "G7-SIGN:r2-A"
      },
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(6\\)). Left the point where it was; P is not on the line \\(y = −x\\), so it moves: exchanging and changing both signs gives (\\(−6\\), \\(−3\\)).",
        "misconceptionId": "G7-SIGN:r2-B"
      },
      {
        "text": "(\\(−6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(3\\)). Exchanged to (\\(6\\), \\(3\\)), then negated only the \\(6\\) and left the \\(3\\) positive; the second number must change sign too, giving (\\(−6\\), \\(−3\\)).",
        "misconceptionId": "G7-COORDORD:r2-C"
      },
      {
        "text": "(\\(−6\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. Swapping gives (\\(6\\), \\(3\\)), and changing both signs gives P'(\\(−6\\), \\(−3\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflection of a point in the line \\(y = x\\) or \\(y = −x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r2-A",
        "description": "Chose (\\(6\\), \\(3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Exchanged the two numbers and went no further; this diagonal slopes down, so both numbers also change sign: (\\(−6\\), \\(−3\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:r2-B",
        "description": "Chose (\\(3\\), \\(6\\))",
        "rootCause": "Sign Error (Negative Numbers) — Left the point where it was; P is not on the line \\(y = −x\\), so it moves: exchanging and changing both signs gives (\\(−6\\), \\(−3\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-COORDORD:r2-C",
        "description": "Chose (\\(−6\\), \\(3\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Exchanged to (\\(6\\), \\(3\\)), then negated only the \\(6\\) and left the \\(3\\) positive; the second number must change sign too, giving (\\(−6\\), \\(−3\\)).",
        "remediation": "A point is (across, up): the x-coordinate first, then the y-coordinate. A point on an axis has a zero coordinate."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "A straight path runs from P(\\(−5\\), \\(−2\\)) to Q(\\(2\\), \\(5\\)). Find the midpoint of the path.",
    "options": [
      {
        "text": "(\\(−3\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(3\\)). Added the coordinates, \\(−5 + 2 = −3\\) and \\(−2 + 5 = 3\\), and did not halve. Halve both sums: \\(−3 ÷ 2 = −1.5\\) and \\(3 ÷ 2 = 1.5\\).",
        "misconceptionId": "G7-MIDPOINT:r3-A"
      },
      {
        "text": "(\\(−1.5\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−1.5\\), \\(3\\)). Halved the first sum, \\(−3 ÷ 2 = −1.5\\), but left the second sum, \\(3\\), as it was. Both sums are halved: \\(3 ÷ 2 = 1.5\\), so the midpoint is (\\(−1.5\\), \\(1.5\\)).",
        "misconceptionId": "G7-MIDPOINT:r3-B"
      },
      {
        "text": "(\\(−1.5\\), \\(1.5\\))",
        "correct": true,
        "feedback": "Correct. The first number is \\((−5 + 2) ÷ 2 = −1.5\\) and the second is \\((−2 + 5) ÷ 2 = 1.5\\), so the midpoint is (\\(−1.5\\), \\(1.5\\))."
      },
      {
        "text": "(\\(3.5\\), \\(3.5\\))",
        "correct": false,
        "feedback": "Chose (\\(3.5\\), \\(3.5\\)). Ignored the minus signs, so \\((5 + 2) ÷ 2 = 3.5\\) and \\((2 + 5) ÷ 2 = 3.5\\). The minus signs count: \\((−5 + 2) ÷ 2 = −1.5\\) and \\((−2 + 5) ÷ 2 = 1.5\\).",
        "misconceptionId": "G7-SIGN:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the midpoint of a segment from its end points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIDPOINT:r3-A",
        "description": "Chose (\\(−3\\), \\(3\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates, \\(−5 + 2 = −3\\) and \\(−2 + 5 = 3\\), and did not halve.",
        "remediation": "Halve both sums: \\(−3 ÷ 2 = −1.5\\) and \\(3 ÷ 2 = 1.5\\)."
      },
      {
        "misconceptionId": "G7-MIDPOINT:r3-B",
        "description": "Chose (\\(−1.5\\), \\(3\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Halved the first sum, \\(−3 ÷ 2 = −1.5\\), but left the second sum, \\(3\\), as it was.",
        "remediation": "Both sums are halved: \\(3 ÷ 2 = 1.5\\), so the midpoint is (\\(−1.5\\), \\(1.5\\))."
      },
      {
        "misconceptionId": "G7-SIGN:r3-D",
        "description": "Chose (\\(3.5\\), \\(3.5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus signs, so \\((5 + 2) ÷ 2 = 3.5\\) and \\((2 + 5) ÷ 2 = 3.5\\).",
        "remediation": "The minus signs count: \\((−5 + 2) ÷ 2 = −1.5\\) and \\((−2 + 5) ÷ 2 = 1.5\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Triangle ABC is turned about Q onto A'B'C'. Describe the turn.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 376\" width=\"404\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −3 to 8; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a curved arrow with an arrowhead shows a turn, to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −3 to 8; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a curved arrow with an arrowhead shows a turn, to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"258,202 342,202 342,146\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"146,146 146,62 90,62\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"352\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"197\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<path class=\"arc\" d=\"M 227.26 212.7 A 56 56 0 0 0 168.42 174.28\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<polygon class=\"arc-head\" points=\"156.7,176.74 166.41,167.8 169.81,178.26\" fill=\"#b91c1c\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"258\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"258\" y=\"224\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"342\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"342\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"137\" y=\"151\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"146\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"137\" y=\"67\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C'\" cx=\"90\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"174\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(90^{\\circ}\\) anticlockwise about (\\(−1\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. Q is at (\\(−1\\), \\(1\\)); A is \\(3\\) right and \\(1\\) up from Q and A' is \\(1\\) left and \\(3\\) up, a turn of \\(90^{\\circ}\\) anticlockwise."
      },
      {
        "text": "\\(90^{\\circ}\\) anticlockwise about (\\(0\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\) anticlockwise about (\\(0\\), \\(0\\)). Took the origin as the centre; the centre is the point Q at (\\(−1\\), \\(1\\)).",
        "misconceptionId": "G7-ROTATE:r4-B"
      },
      {
        "text": "\\(90^{\\circ}\\) anticlockwise about (\\(1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\) anticlockwise about (\\(1\\), \\(1\\)). Read the \\(x\\)-coordinate of Q as \\(1\\) and lost its sign; Q is on the left of the \\(y\\)-axis, at (\\(−1\\), \\(1\\)).",
        "misconceptionId": "G7-REFLECT:r4-C"
      },
      {
        "text": "\\(90^{\\circ}\\) clockwise about (\\(−1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\) clockwise about (\\(−1\\), \\(1\\)). Read the quarter-turn the wrong way round; A moves from the right of Q to above it, which is anticlockwise.",
        "misconceptionId": "G7-ROTATE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the amount and direction of a turn from a figure.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:r4-B",
        "description": "Chose \\(90^{\\circ}\\) anticlockwise about (\\(0\\), \\(0\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the origin as the centre; the centre is the point Q at (\\(−1\\), \\(1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-REFLECT:r4-C",
        "description": "Chose \\(90^{\\circ}\\) anticlockwise about (\\(1\\), \\(1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Read the \\(x\\)-coordinate of Q as \\(1\\) and lost its sign; Q is on the left of the \\(y\\)-axis, at (\\(−1\\), \\(1\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-ROTATE:r4-D",
        "description": "Chose \\(90^{\\circ}\\) clockwise about (\\(−1\\), \\(1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Read the quarter-turn the wrong way round; A moves from the right of Q to above it, which is anticlockwise.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "Quadrilateral PQRS is translated by \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\). Find R'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point P at (−2, −2); point Q at (3, −2); point R at (4, 2); point S at (−1, 2); the object shape with vertices P, Q, R, S is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point P at (−2, −2); point Q at (3, −2); point R at (4, 2); point S at (−1, 2); the object shape with vertices P, Q, R, S is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"202,258 342,258 370,146 230,146\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"202\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"195\" y=\"276\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"342\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"370\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"377\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"230\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"223\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(8\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(5\\)). Moved the first coordinate the wrong way \\((4 + 4 = 8)\\) because the number is negative; \\(−4\\) is a move left, so \\(4 + (−4) = 0\\).",
        "misconceptionId": "G7-TRANSLATE:r5-A"
      },
      {
        "text": "(\\(0\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. R is at (\\(4\\), \\(2\\)). Add the vector: \\(4 + (−4) = 0\\) and \\(2 + 3 = 5\\), so R' is (\\(0\\), \\(5\\))."
      },
      {
        "text": "(\\(−1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(1\\)). Gave the image of Q instead of R (\\(3 + (−4) = −1\\) and \\(−2 + 3 = 1\\)); R is at (\\(4\\), \\(2\\)), so R' is (\\(0\\), \\(5\\)).",
        "misconceptionId": "G7-REFLECT:r5-C"
      },
      {
        "text": "(\\(0\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(2\\)). Moved R left but forgot the move up, leaving the second coordinate at \\(2\\); the bottom number \\(3\\) gives \\(2 + 3 = 5\\).",
        "misconceptionId": "G7-TRANSLATE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the image of a vertex of a shape under a translation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:r5-A",
        "description": "Chose (\\(8\\), \\(5\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved the first coordinate the wrong way \\((4 + 4 = 8)\\) because the number is negative; \\(−4\\) is a move left, so \\(4 + (−4) = 0\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-REFLECT:r5-C",
        "description": "Chose (\\(−1\\), \\(1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Gave the image of Q instead of R (\\(3 + (−4) = −1\\) and \\(−2 + 3 = 1\\)); R is at (\\(4\\), \\(2\\)), so R' is (\\(0\\), \\(5\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r5-D",
        "description": "Chose (\\(0\\), \\(2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved R left but forgot the move up, leaving the second coordinate at \\(2\\); the bottom number \\(3\\) gives \\(2 + 3 = 5\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Triangle PQR is enlarged by scale factor \\(3\\), centre P. Find R'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 236\" width=\"320\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 2 and y from −4 to 2; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; point R is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices P, Q, R is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 2 and y from −4 to 2; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; point R is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices P, Q, R is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"90,146 174,146 174,90\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"90\" x2=\"298\" y2=\"90\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,90 295,85 295,95\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"212\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"110\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"origin\" x=\"225\" y=\"105\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"164\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"174\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"164\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"174\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(4\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. R is \\(3\\) right and \\(2\\) up from the centre P(\\(−5\\), \\(−2\\)), so R' is \\(9\\) right and \\(6\\) up from P: (\\(−5 + 9\\), \\(−2 + 6\\)), which is (\\(4\\), \\(4\\))."
      },
      {
        "text": "(\\(−6\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(0\\)). Multiplied the numbers of R(\\(−2\\), \\(0\\)) by \\(3\\) as if the centre were the origin; the centre is P(\\(−5\\), \\(−2\\)), so multiply the move from P instead.",
        "misconceptionId": "G7-TRANSLATE:r6-B"
      },
      {
        "text": "(\\(1\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(2\\)). Doubled the move from P, \\(2 × 3 = 6\\) right and \\(2 × 2 = 4\\) up, instead of tripling it; the scale factor is \\(3\\), so the move is \\(3 × 3 = 9\\) right and \\(3 × 2 = 6\\) up, and R' is (\\(−5 + 9\\), \\(−2 + 6\\)), which is (\\(4\\), \\(4\\)).",
        "misconceptionId": "G7-ENLARGE:r6-C"
      },
      {
        "text": "(\\(1\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(7\\)). Swapped the two numbers of the move, \\(3 × 2 = 6\\) right and \\(3 × 3 = 9\\) up, instead of \\(3 × 3 = 9\\) right and \\(3 × 2 = 6\\) up; R' is (\\(−5 + 9\\), \\(−2 + 6\\)), which is (\\(4\\), \\(4\\)).",
        "misconceptionId": "G7-TRANSLATE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an enlargement whose centre is a corner of the shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:r6-B",
        "description": "Chose (\\(−6\\), \\(0\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Multiplied the numbers of R(\\(−2\\), \\(0\\)) by \\(3\\) as if the centre were the origin; the centre is P(\\(−5\\), \\(−2\\)), so multiply the move from P instead.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-ENLARGE:r6-C",
        "description": "Chose (\\(1\\), \\(2\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Doubled the move from P, \\(2 × 3 = 6\\) right and \\(2 × 2 = 4\\) up, instead of tripling it; the scale factor is \\(3\\), so the move is \\(3 × 3 = 9\\) right and \\(3 × 2 = 6\\) up, and R' is (\\(−5 + 9\\), \\(−2 + 6\\)), which is (\\(4\\), \\(4\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r6-D",
        "description": "Chose (\\(1\\), \\(7\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Swapped the two numbers of the move, \\(3 × 2 = 6\\) right and \\(3 × 3 = 9\\) up, instead of \\(3 × 3 = 9\\) right and \\(3 × 2 = 6\\) up; R' is (\\(−5 + 9\\), \\(−2 + 6\\)), which is (\\(4\\), \\(4\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "\\(1\\) cm represents \\(10\\) km. A path is \\(2\\) cm then \\(5\\) cm. Find its real length.",
    "options": [
      {
        "text": "\\(50\\) km",
        "correct": false,
        "feedback": "Chose \\(50\\) km. Scaled only the longer leg \\((5 × 10 = 50)\\) and left out the \\(2\\) cm leg; the whole path is \\(2 + 5 = 7\\) cm, and \\(7 × 10 = 70\\) km.",
        "misconceptionId": "G7-MAPSCALE:r7-A"
      },
      {
        "text": "\\(100\\) km",
        "correct": false,
        "feedback": "Chose \\(100\\) km. Multiplied the two lengths \\((2 × 5 = 10)\\) and then used the scale \\((10 × 10 = 100)\\); the lengths of a path are added, \\(2 + 5 = 7\\) cm, and \\(7 × 10 = 70\\) km.",
        "misconceptionId": "G7-MAPSCALE:r7-B"
      },
      {
        "text": "\\(80\\) km",
        "correct": false,
        "feedback": "Chose \\(80\\) km. Scaled each leg \\((20 + 50 = 70)\\) and then added one more scale of \\(10\\) km, \\(70 + 10 = 80\\); the path is \\(2 + 5 = 7\\) cm, so \\(7 × 10 = 70\\) km.",
        "misconceptionId": "G7-MAPSCALE:r7-C"
      },
      {
        "text": "\\(70\\) km",
        "correct": true,
        "feedback": "Correct. The path is \\(2 + 5 = 7\\) cm on the map, and each cm stands for \\(10\\) km, so \\(7 × 10 = 70\\) km."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a map scale.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MAPSCALE:r7-A",
        "description": "Chose \\(50\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Scaled only the longer leg \\((5 × 10 = 50)\\) and left out the \\(2\\) cm leg; the whole path is \\(2 + 5 = 7\\) cm, and \\(7 × 10 = 70\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:r7-B",
        "description": "Chose \\(100\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Multiplied the two lengths \\((2 × 5 = 10)\\) and then used the scale \\((10 × 10 = 100)\\); the lengths of a path are added, \\(2 + 5 = 7\\) cm, and \\(7 × 10 = 70\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:r7-C",
        "description": "Chose \\(80\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Scaled each leg \\((20 + 50 = 70)\\) and then added one more scale of \\(10\\) km, \\(70 + 10 = 80\\); the path is \\(2 + 5 = 7\\) cm, so \\(7 × 10 = 70\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Quadrilateral ABCD is reflected in the line \\(y = 1\\). Find D'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 376\" width=\"320\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 2 and y from −6 to 5; point A at (−5, −1); point B at (−1, −1); point C at (0, −4); point D at (−3, −2); a broken straight line labelled y = 1 passes through (−7, 1) and (2, 1); the object shape with vertices A, B, C, D is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 2 and y from −6 to 5; point A at (−5, −1); point B at (−1, −1); point C at (0, −4); point D at (−3, −2); a broken straight line labelled y = 1 passes through (−7, 1) and (2, 1); the object shape with vertices A, B, C, D is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"90,202 202,202 230,286 146,230\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"298\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,174 295,169 295,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"352\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"225\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"280\" y=\"140\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">y = 1</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"81\" y=\"207\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"202\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"196\" y=\"222\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"230\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"304\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"146\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"252\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−3\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(2\\)). Changed the sign of \\(y\\), a reflection in the \\(x\\)-axis; the mirror is \\(y = 1\\), and D is \\(3\\) units below it, so D' has \\(y = 1 + 3 = 4\\).",
        "misconceptionId": "G7-REFLECT:r8-A"
      },
      {
        "text": "(\\(−3\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−5\\)). Moved D a further \\(3\\) units down \\((−2 − 3 = −5)\\) instead of across the line; D' is above the line, at \\(y = 4\\).",
        "misconceptionId": "G7-TRANSLATE:r8-B"
      },
      {
        "text": "(\\(−3\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. D is \\(1 − (−2) = 3\\) units below \\(y = 1\\), so D' is \\(3\\) units above it: \\(1 + 3 = 4\\), and \\(x\\) stays \\(−3\\)."
      },
      {
        "text": "(\\(−3\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(3\\)). Used \\(2\\), the distance of D from the \\(x\\)-axis, instead of its distance \\(3\\) from the mirror: \\(1 + 2 = 3\\); the distance is \\(3\\), so \\(y = 4\\).",
        "misconceptionId": "G7-REFLECT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflection of a shape in a mirror line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:r8-A",
        "description": "Chose (\\(−3\\), \\(2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\), a reflection in the \\(x\\)-axis; the mirror is \\(y = 1\\), and D is \\(3\\) units below it, so D' has \\(y = 1 + 3 = 4\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r8-B",
        "description": "Chose (\\(−3\\), \\(−5\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved D a further \\(3\\) units down \\((−2 − 3 = −5)\\) instead of across the line; D' is above the line, at \\(y = 4\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-REFLECT:r8-D",
        "description": "Chose (\\(−3\\), \\(3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Used \\(2\\), the distance of D from the \\(x\\)-axis, instead of its distance \\(3\\) from the mirror: \\(1 + 2 = 3\\); the distance is \\(3\\), so \\(y = 4\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "N(\\(2\\), \\(−2\\)) is the midpoint of PQ, and P is (\\(7\\), \\(−6\\)). Find the other end.",
    "options": [
      {
        "text": "(\\(4\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−4\\)). Doubled the midpoint, \\(2 × 2 = 4\\) and \\(2 × (−2) = −4\\), and stopped. The other end is that doubled point minus P: \\(4 − 7 = −3\\) and \\(−4 − (−6) = 2\\).",
        "misconceptionId": "G7-MIDPOINT:r9-A"
      },
      {
        "text": "(\\(4.5\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(4.5\\), \\(−4\\)). Found the midpoint of P and N, \\((7 + 2) ÷ 2 = 4.5\\) and \\((−6 + (−2)) ÷ 2 = −4\\), which is halfway to N and not the end Q. Q is as far beyond N as P is before it: \\(2 × 2 − 7 = −3\\) and \\(2 × (−2) − (−6) = 2\\).",
        "misconceptionId": "G7-MIDPOINT:r9-B"
      },
      {
        "text": "(\\(5\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−4\\)). Subtracted the midpoint from P, \\(7 − 2 = 5\\) and \\(−6 − (−2) = −4\\). That gives a step, not a point. Double the midpoint and subtract P: \\(2 × 2 − 7 = −3\\) and \\(2 × (−2) − (−6) = 2\\).",
        "misconceptionId": "G7-MIDPOINT:r9-C"
      },
      {
        "text": "(\\(−3\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. Q is the midpoint doubled, minus P: \\(2 × 2 − 7 = −3\\) and \\(2 × (−2) − (−6) = 2\\), so Q is (\\(−3\\), \\(2\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the other end of a segment from one end and its midpoint.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIDPOINT:r9-A",
        "description": "Chose (\\(4\\), \\(−4\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Doubled the midpoint, \\(2 × 2 = 4\\) and \\(2 × (−2) = −4\\), and stopped.",
        "remediation": "The other end is that doubled point minus P: \\(4 − 7 = −3\\) and \\(−4 − (−6) = 2\\)."
      },
      {
        "misconceptionId": "G7-MIDPOINT:r9-B",
        "description": "Chose (\\(4.5\\), \\(−4\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Found the midpoint of P and N, \\((7 + 2) ÷ 2 = 4.5\\) and \\((−6 + (−2)) ÷ 2 = −4\\), which is halfway to N and not the end Q.",
        "remediation": "Q is as far beyond N as P is before it: \\(2 × 2 − 7 = −3\\) and \\(2 × (−2) − (−6) = 2\\)."
      },
      {
        "misconceptionId": "G7-MIDPOINT:r9-C",
        "description": "Chose (\\(5\\), \\(−4\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Subtracted the midpoint from P, \\(7 − 2 = 5\\) and \\(−6 − (−2) = −4\\).",
        "remediation": "That gives a step, not a point. Double the midpoint and subtract P: \\(2 × 2 − 7 = −3\\) and \\(2 × (−2) − (−6) = 2\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Triangle ABC turns \\(90^{\\circ}\\) anticlockwise about Q(\\(−2\\), \\(1\\)). Find A'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 404\" width=\"348\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 6 and y from −6 to 6; point A at (1, −4); point B at (3, −4); point C at (3, −2); point Q at (−2, 1); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 6 and y from −6 to 6; point A at (1, −4); point B at (3, −4); point C at (3, −2); point Q at (−2, 1); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"174,314 230,314 230,258\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"326\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,202 323,197 323,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"380\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"141\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"141\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"174\" y=\"336\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"230\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"332\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"230\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"239\" y=\"263\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"90\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−7\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(−2\\)). Turned clockwise instead: offset (\\(3\\), \\(−5\\)) to (\\(−5\\), \\(−3\\)), then (\\(−7\\), \\(−2\\)); the turn is anticlockwise, giving (\\(3\\), \\(4\\)).",
        "misconceptionId": "G7-ROTATE:r10-A"
      },
      {
        "text": "(\\(7\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(2\\)). Took the turned offset (\\(5\\), \\(3\\)) and subtracted Q instead of adding it, (\\(7\\), \\(2\\)); Q is added back: (\\(3\\), \\(4\\)).",
        "misconceptionId": "G7-OPSWAP:r10-B"
      },
      {
        "text": "(\\(3\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. A is \\(3\\) right and \\(5\\) down from Q; a quarter-turn anticlockwise makes it \\(5\\) right and \\(3\\) up from Q, so A' is at (\\(3\\), \\(4\\))."
      },
      {
        "text": "(\\(−7\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(4\\)). Swapped the numbers of the offset and kept the signs, (\\(−5\\), \\(3\\)), then added Q: (\\(−7\\), \\(4\\)); a quarter-turn changes one sign too, giving (\\(3\\), \\(4\\)).",
        "misconceptionId": "G7-ROTATE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a quarter-turn about a centre other than the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:r10-A",
        "description": "Chose (\\(−7\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned clockwise instead: offset (\\(3\\), \\(−5\\)) to (\\(−5\\), \\(−3\\)), then (\\(−7\\), \\(−2\\)); the turn is anticlockwise, giving (\\(3\\), \\(4\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-OPSWAP:r10-B",
        "description": "Chose (\\(7\\), \\(2\\))",
        "rootCause": "Wrong Operation Substituted — Took the turned offset (\\(5\\), \\(3\\)) and subtracted Q instead of adding it, (\\(7\\), \\(2\\)); Q is added back: (\\(3\\), \\(4\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-ROTATE:r10-D",
        "description": "Chose (\\(−7\\), \\(4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the numbers of the offset and kept the signs, (\\(−5\\), \\(3\\)), then added Q: (\\(−7\\), \\(4\\)); a quarter-turn changes one sign too, giving (\\(3\\), \\(4\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A robot moves from P(\\(5\\), \\(−4\\)) to P'(\\(−2\\), \\(1\\)). Find the vector.",
    "options": [
      {
        "text": "\\(\\begin{pmatrix}7\\\\−5\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}7\\\\−5\\end{pmatrix}\\). Took the object minus the image (\\(5 − (−2) = 7\\) and \\(−4 − 1 = −5\\)), which reverses both signs; the vector is image minus object, \\(\\begin{pmatrix}−7\\\\5\\end{pmatrix}\\).",
        "misconceptionId": "G7-REFLECT:r11-A"
      },
      {
        "text": "\\(\\begin{pmatrix}−7\\\\5\\end{pmatrix}\\)",
        "correct": true,
        "feedback": "Correct. First coordinate: \\(−2 − 5 = −7\\); second coordinate: \\(1 − (−4) = 5\\). The vector is \\(\\begin{pmatrix}−7\\\\5\\end{pmatrix}\\)."
      },
      {
        "text": "\\(\\begin{pmatrix}3\\\\−3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}3\\\\−3\\end{pmatrix}\\). Added the two points' coordinates (\\(5 + (−2) = 3\\) and \\(−4 + 1 = −3\\)) instead of finding the change from P to P'; the change is \\(−2 − 5 = −7\\) and \\(1 − (−4) = 5\\), so \\(\\begin{pmatrix}−7\\\\5\\end{pmatrix}\\).",
        "misconceptionId": "G7-WRONGOP:r11-C"
      },
      {
        "text": "\\(\\begin{pmatrix}−2\\\\1\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−2\\\\1\\end{pmatrix}\\). Wrote the coordinates of P' as the vector; the vector is how far the robot moves, so the first number is \\(−2 − 5 = −7\\) and the second is \\(1 − (−4) = 5\\).",
        "misconceptionId": "G7-VECTORWAY:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the translation vector from a point and its image.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:r11-A",
        "description": "Chose \\(\\begin{pmatrix}7\\\\−5\\end{pmatrix}\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the object minus the image (\\(5 − (−2) = 7\\) and \\(−4 − 1 = −5\\)), which reverses both signs; the vector is image minus object, \\(\\begin{pmatrix}−7\\\\5\\end{pmatrix}\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-WRONGOP:r11-C",
        "description": "Chose \\(\\begin{pmatrix}3\\\\−3\\end{pmatrix}\\)",
        "rootCause": "Wrong Operation Substituted — Added the two points' coordinates (\\(5 + (−2) = 3\\) and \\(−4 + 1 = −3\\)) instead of finding the change from P to P'; the change is \\(−2 − 5 = −7\\) and \\(1 − (−4) = 5\\), so \\(\\begin{pmatrix}−7\\\\5\\end{pmatrix}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-VECTORWAY:r11-D",
        "description": "Chose \\(\\begin{pmatrix}−2\\\\1\\end{pmatrix}\\)",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Wrote the coordinates of P' as the vector; the vector is how far the robot moves, so the first number is \\(−2 − 5 = −7\\) and the second is \\(1 − (−4) = 5\\).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Centre Q(\\(−2\\), \\(1\\)). B(\\(1\\), \\(3\\)) maps to B'(\\(4\\), \\(5\\)). Find the scale factor.",
    "options": [
      {
        "text": "scale factor \\(2\\)",
        "correct": true,
        "feedback": "Correct. B is \\(1 − (−2) = 3\\) right of Q and B' is \\(4 − (−2) = 6\\) right of Q, so the scale factor is \\(6 ÷ 3 = 2\\) (the move up agrees, \\(5 − 1 = 4\\) against \\(3 − 1 = 2\\))."
      },
      {
        "text": "scale factor \\(6\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(6\\). Found how far B' is from Q, \\(4 − (−2) = 6\\), and stopped; the scale factor also needs how far B is from Q, \\(1 − (−2) = 3\\), and the answer is \\(6 ÷ 3 = 2\\).",
        "misconceptionId": "G7-ENLARGE:r12-B"
      },
      {
        "text": "scale factor \\(3\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(3\\). Took the two distances away from each other, \\(6 − 3 = 3\\), instead of dividing; the distances from Q are \\(6\\) for B' and \\(3\\) for B, so the scale factor is \\(6 ÷ 3 = 2\\).",
        "misconceptionId": "G7-OPSWAP:r12-C"
      },
      {
        "text": "scale factor \\(4\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(4\\). Divided the first number of B' by the first number of B as if the centre were the origin, \\(4 ÷ 1 = 4\\); the centre is Q(\\(−2\\), \\(1\\)), so the distances are \\(4 − (−2) = 6\\) and \\(1 − (−2) = 3\\), and \\(6 ÷ 3 = 2\\).",
        "misconceptionId": "G7-GRIDDIST:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the scale factor of an enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ENLARGE:r12-B",
        "description": "Chose scale factor \\(6\\)",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Found how far B' is from Q, \\(4 − (−2) = 6\\), and stopped; the scale factor also needs how far B is from Q, \\(1 − (−2) = 3\\), and the answer is \\(6 ÷ 3 = 2\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-OPSWAP:r12-C",
        "description": "Chose scale factor \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Took the two distances away from each other, \\(6 − 3 = 3\\), instead of dividing; the distances from Q are \\(6\\) for B' and \\(3\\) for B, so the scale factor is \\(6 ÷ 3 = 2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-GRIDDIST:r12-D",
        "description": "Chose scale factor \\(4\\)",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Divided the first number of B' by the first number of B as if the centre were the origin, \\(4 ÷ 1 = 4\\); the centre is Q(\\(−2\\), \\(1\\)), so the distances are \\(4 − (−2) = 6\\) and \\(1 − (−2) = 3\\), and \\(6 ÷ 3 = 2\\).",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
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
  title: "Bearings and Transformations — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Bearings, midpoint and distance on a grid, translation by a vector, reflection, rotation, and enlargement — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter points, corners and shapes are named with capital letters, and A' (read A prime) is the image of the point A after a transformation. A point is written as a pair of numbers in brackets, such as (3, −2). The letters x and y are used only for a general point (x, y) and in the equation of a mirror line, such as x = 3 or y = −x. In a bearing picture, x° marks an angle to be found. A column vector such as ⟨3, −2⟩ means 3 right and 2 down. A bearing is written with three figures and a degree sign, such as 045°. A distance on a map is written with its unit (cm or km), and a distance on a grid in units. Where a rule or a scale is needed, the question gives it. Some questions show a picture. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
