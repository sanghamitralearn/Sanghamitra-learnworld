// Bearings and Transformations — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-bearings-transformations-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch10BearingsTransformationsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-10-bearings-transformations";
const CHAPTER_NAME = "Bearings and Transformations";
const LEVEL = 3;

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
    "question": "A hiker walks from camp to a lake on \\(110^{\\circ}\\). Find the bearing back.",
    "options": [
      {
        "text": "\\(070^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(070^{\\circ}\\). Took \\(110^{\\circ}\\) away from \\(180^{\\circ}\\) (\\(180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\)) instead of adding \\(180^{\\circ}\\); the way back is the opposite direction, \\(110^{\\circ} + 180^{\\circ} = 290^{\\circ}\\).",
        "misconceptionId": "G7-OPSWAP:w1-A"
      },
      {
        "text": "\\(200^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(200^{\\circ}\\). Added \\(90^{\\circ}\\) (\\(110^{\\circ} + 90^{\\circ} = 200^{\\circ}\\)), a quarter turn; the way back is a half turn, \\(110^{\\circ} + 180^{\\circ} = 290^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w1-B"
      },
      {
        "text": "\\(290^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The way back points the opposite way, a half turn of \\(180^{\\circ}\\) round, so \\(110^{\\circ} + 180^{\\circ} = 290^{\\circ}\\)."
      },
      {
        "text": "\\(250^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(250^{\\circ}\\). Measured \\(110^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 110^{\\circ} = 250^{\\circ}\\)), which is a mirror image and not the opposite direction; \\(110^{\\circ} + 180^{\\circ} = 290^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:w1-D"
      }
    ],
    "retryHint": "The way back points the opposite way, so add or take away a half turn of \\(180^{\\circ}\\) and keep the answer below \\(360^{\\circ}\\).",
    "backward": "No Stage 7 source covers the back bearing; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w1-A",
        "description": "Chose \\(070^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(110^{\\circ}\\) away from \\(180^{\\circ}\\) (\\(180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\)) instead of adding \\(180^{\\circ}\\); the way back is the opposite direction, \\(110^{\\circ} + 180^{\\circ} = 290^{\\circ}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-ROTATE:w1-B",
        "description": "Chose \\(200^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Added \\(90^{\\circ}\\) (\\(110^{\\circ} + 90^{\\circ} = 200^{\\circ}\\)), a quarter turn; the way back is a half turn, \\(110^{\\circ} + 180^{\\circ} = 290^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-BEARING:w1-D",
        "description": "Chose \\(250^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Measured \\(110^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 110^{\\circ} = 250^{\\circ}\\)), which is a mirror image and not the opposite direction; \\(110^{\\circ} + 180^{\\circ} = 290^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A kite tip is at K(\\(5\\), \\(−2\\)). Reflect it in the line \\(x = −1\\). Find K'.",
    "options": [
      {
        "text": "(\\(−1\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−2\\)). Moved K only as far as the mirror; K is \\(6\\) units right of \\(x = −1\\), so K' is \\(6\\) units left of it: \\(−1 − 6 = −7\\).",
        "misconceptionId": "G7-REFLECT:w2-A"
      },
      {
        "text": "(\\(−5\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−2\\)). Changed the sign of \\(x\\) only, a reflection in the \\(y\\)-axis; the mirror is \\(x = −1\\), so K' is at \\(−1 − 6 = −7\\).",
        "misconceptionId": "G7-REFLECT:w2-B"
      },
      {
        "text": "(\\(−2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(5\\)). Swapped the coordinates, a reflection in \\(y = x\\); the mirror \\(x = −1\\) is vertical, so \\(y\\) stays \\(−2\\) and \\(x\\) becomes \\(−7\\).",
        "misconceptionId": "G7-REFLECT:w2-C"
      },
      {
        "text": "(\\(−7\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. K is \\(5 − (−1) = 6\\) units right of \\(x = −1\\), so K' is \\(6\\) units left of it: \\(−1 − 6 = −7\\), and \\(y\\) stays \\(−2\\)."
      }
    ],
    "retryHint": "Find how far K is from the line, then go the same distance on the other side.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:w2-A",
        "description": "Chose (\\(−1\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Moved K only as far as the mirror; K is \\(6\\) units right of \\(x = −1\\), so K' is \\(6\\) units left of it: \\(−1 − 6 = −7\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:w2-B",
        "description": "Chose (\\(−5\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(x\\) only, a reflection in the \\(y\\)-axis; the mirror is \\(x = −1\\), so K' is at \\(−1 − 6 = −7\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:w2-C",
        "description": "Chose (\\(−2\\), \\(5\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Swapped the coordinates, a reflection in \\(y = x\\); the mirror \\(x = −1\\) is vertical, so \\(y\\) stays \\(−2\\) and \\(x\\) becomes \\(−7\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "A rope's ends are at (\\(−3\\), \\(1\\)) and (\\(5\\), \\(5\\)). Find its midpoint.",
    "options": [
      {
        "text": "(\\(1\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. The first number is \\((−3 + 5) ÷ 2 = 1\\) and the second is \\((1 + 5) ÷ 2 = 3\\), so the midpoint is (\\(1\\), \\(3\\))."
      },
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(6\\)). Added the coordinates, \\(−3 + 5 = 2\\) and \\(1 + 5 = 6\\), and did not halve. Halve both sums: \\(2 ÷ 2 = 1\\) and \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G7-MIDPOINT:w3-B"
      },
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(2\\)). Subtracted instead of adding, \\((5 − (−3)) ÷ 2 = 4\\) and \\((5 − 1) ÷ 2 = 2\\). A midpoint adds: \\((−3 + 5) ÷ 2 = 1\\) and \\((1 + 5) ÷ 2 = 3\\).",
        "misconceptionId": "G7-OPSWAP:w3-C"
      },
      {
        "text": "(\\(1\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(6\\)). Halved the first sum, \\(2 ÷ 2 = 1\\), but forgot to halve the second sum, \\(6\\). Both sums are halved: \\(6 ÷ 2 = 3\\), so the midpoint is (\\(1\\), \\(3\\)).",
        "misconceptionId": "G7-MIDPOINT:w3-D"
      }
    ],
    "retryHint": "Add the two first numbers and halve; then add the two second numbers and halve.",
    "backward": "No Stage 7 source covers the midpoint of a segment from its end points; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIDPOINT:w3-B",
        "description": "Chose (\\(2\\), \\(6\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates, \\(−3 + 5 = 2\\) and \\(1 + 5 = 6\\), and did not halve.",
        "remediation": "Halve both sums: \\(2 ÷ 2 = 1\\) and \\(6 ÷ 2 = 3\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w3-C",
        "description": "Chose (\\(4\\), \\(2\\))",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of adding, \\((5 − (−3)) ÷ 2 = 4\\) and \\((5 − 1) ÷ 2 = 2\\).",
        "remediation": "A midpoint adds: \\((−3 + 5) ÷ 2 = 1\\) and \\((1 + 5) ÷ 2 = 3\\)."
      },
      {
        "misconceptionId": "G7-MIDPOINT:w3-D",
        "description": "Chose (\\(1\\), \\(6\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Halved the first sum, \\(2 ÷ 2 = 1\\), but forgot to halve the second sum, \\(6\\).",
        "remediation": "Both sums are halved: \\(6 ÷ 2 = 3\\), so the midpoint is (\\(1\\), \\(3\\))."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Buoy J(\\(−1\\), \\(5\\)) turns \\(180^{\\circ}\\) about K(\\(2\\), \\(1\\)). Find J'.",
    "options": [
      {
        "text": "(\\(1\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−5\\)). Turned about the origin, (\\(1\\), \\(−5\\)), instead of about K; the turn is about K(\\(2\\), \\(1\\)): (\\(5\\), \\(−3\\)).",
        "misconceptionId": "G7-ROTATE:w4-A"
      },
      {
        "text": "(\\(5\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. J is \\(3\\) left and \\(4\\) up from K, so J' is \\(3\\) right and \\(4\\) down from K, at (\\(5\\), \\(−3\\))."
      },
      {
        "text": "(\\(5\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(5\\)). Changed only the sign of the \\(x\\) part of the offset, (\\(3\\), \\(4\\)), then added K: (\\(5\\), \\(5\\)); both parts reverse, giving (\\(5\\), \\(−3\\)).",
        "misconceptionId": "G7-VECTORWAY:w4-C"
      },
      {
        "text": "(\\(3\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−4\\)). Reversed the offset to (\\(3\\), \\(−4\\)) and never added K back; adding K(\\(2\\), \\(1\\)) gives (\\(5\\), \\(−3\\)).",
        "misconceptionId": "G7-VECTORWAY:w4-D"
      }
    ],
    "retryHint": "Find how far J is from K, put the same distance on the other side of K.",
    "backward": "No Stage 7 source covers the half-turn of a point; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:w4-A",
        "description": "Chose (\\(1\\), \\(−5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned about the origin, (\\(1\\), \\(−5\\)), instead of about K; the turn is about K(\\(2\\), \\(1\\)): (\\(5\\), \\(−3\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-VECTORWAY:w4-C",
        "description": "Chose (\\(5\\), \\(5\\))",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Changed only the sign of the \\(x\\) part of the offset, (\\(3\\), \\(4\\)), then added K: (\\(5\\), \\(5\\)); both parts reverse, giving (\\(5\\), \\(−3\\)).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      },
      {
        "misconceptionId": "G7-VECTORWAY:w4-D",
        "description": "Chose (\\(3\\), \\(−4\\))",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Reversed the offset to (\\(3\\), \\(−4\\)) and never added K back; adding K(\\(2\\), \\(1\\)) gives (\\(5\\), \\(−3\\)).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A piece lands at (\\(−1\\), \\(3\\)) after moving by \\(\\begin{pmatrix}4\\\\−2\\end{pmatrix}\\). Where did it start?",
    "options": [
      {
        "text": "(\\(3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(1\\)). Added the vector to the landing point (\\(−1 + 4 = 3\\) and \\(3 + (−2) = 1\\)); the start is found by taking the vector away, (\\(−5\\), \\(5\\)).",
        "misconceptionId": "G7-VECTORWAY:w5-A"
      },
      {
        "text": "(\\(1\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−1\\)). Took the second number away from the first coordinate and the first number from the second (\\(−1 − (−2) = 1\\) and \\(3 − 4 = −1\\)); the top number goes with the first coordinate, (\\(−5\\), \\(5\\)).",
        "misconceptionId": "G7-COORDORDER:w5-B"
      },
      {
        "text": "(\\(−5\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. Take the vector away from the landing point: \\(−1 − 4 = −5\\) and \\(3 − (−2) = 5\\). The piece started at (\\(−5\\), \\(5\\))."
      },
      {
        "text": "(\\(−5\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(1\\)). Took \\(2\\) away from the second coordinate \\((3 − 2 = 1)\\) instead of taking away \\(−2\\); taking away \\(−2\\) is adding \\(2\\), \\(3 + 2 = 5\\).",
        "misconceptionId": "G7-OPSWAP:w5-D"
      }
    ],
    "retryHint": "Undo the move: take each number of the vector away from the matching coordinate.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VECTORWAY:w5-A",
        "description": "Chose (\\(3\\), \\(1\\))",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Added the vector to the landing point (\\(−1 + 4 = 3\\) and \\(3 + (−2) = 1\\)); the start is found by taking the vector away, (\\(−5\\), \\(5\\)).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      },
      {
        "misconceptionId": "G7-COORDORDER:w5-B",
        "description": "Chose (\\(1\\), \\(−1\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Took the second number away from the first coordinate and the first number from the second (\\(−1 − (−2) = 1\\) and \\(3 − 4 = −1\\)); the top number goes with the first coordinate, (\\(−5\\), \\(5\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-D",
        "description": "Chose (\\(−5\\), \\(1\\))",
        "rootCause": "Wrong Operation Substituted — Took \\(2\\) away from the second coordinate \\((3 − 2 = 1)\\) instead of taking away \\(−2\\); taking away \\(−2\\) is adding \\(2\\), \\(3 + 2 = 5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "A kite pattern: enlarge B(\\(1\\), \\(−2\\)) by scale factor \\(3\\), centre Q(\\(0\\), \\(−3\\)). Find B'.",
    "options": [
      {
        "text": "(\\(3\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−6\\)). Multiplied the numbers of B by \\(3\\) as if the centre were the origin; the centre is Q(\\(0\\), \\(−3\\)), so multiply the move from Q instead.",
        "misconceptionId": "G7-TRANSLATE:w6-A"
      },
      {
        "text": "(\\(3\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(3\\)). Multiplied the move from Q, \\(3\\) times (\\(1\\), \\(1\\)) is (\\(3\\), \\(3\\)), and did not add Q(\\(0\\), \\(−3\\)) back; B' is (\\(0 + 3\\), \\(−3 + 3\\)), which is (\\(3\\), \\(0\\)).",
        "misconceptionId": "G7-TRANSLATE:w6-B"
      },
      {
        "text": "(\\(3\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−2\\)). Multiplied the move right, \\(3 × 1 = 3\\), but not the move up, so the second number is \\(−3 + 1 = −2\\); both moves are multiplied, \\(3 × 1 = 3\\), so B' is (\\(0 + 3\\), \\(−3 + 3\\)), which is (\\(3\\), \\(0\\)).",
        "misconceptionId": "G7-TRANSLATE:w6-C"
      },
      {
        "text": "(\\(3\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. B is \\(1\\) right and \\(1\\) up from the centre Q(\\(0\\), \\(−3\\)), so B' is \\(3\\) right and \\(3\\) up from Q: (\\(0 + 3\\), \\(−3 + 3\\)), which is (\\(3\\), \\(0\\))."
      }
    ],
    "retryHint": "Find the move from the centre, multiply it, then add the centre back.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:w6-A",
        "description": "Chose (\\(3\\), \\(−6\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Multiplied the numbers of B by \\(3\\) as if the centre were the origin; the centre is Q(\\(0\\), \\(−3\\)), so multiply the move from Q instead.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w6-B",
        "description": "Chose (\\(3\\), \\(3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Multiplied the move from Q, \\(3\\) times (\\(1\\), \\(1\\)) is (\\(3\\), \\(3\\)), and did not add Q(\\(0\\), \\(−3\\)) back; B' is (\\(0 + 3\\), \\(−3 + 3\\)), which is (\\(3\\), \\(0\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w6-C",
        "description": "Chose (\\(3\\), \\(−2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Multiplied the move right, \\(3 × 1 = 3\\), but not the move up, so the second number is \\(−3 + 1 = −2\\); both moves are multiplied, \\(3 × 1 = 3\\), so B' is (\\(0 + 3\\), \\(−3 + 3\\)), which is (\\(3\\), \\(0\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A drone flew \\(\\begin{pmatrix}−5\\\\2\\end{pmatrix}\\) (\\(5\\) left, \\(2\\) up) from B. Which vector flies back?",
    "options": [
      {
        "text": "\\(\\begin{pmatrix}5\\\\−2\\end{pmatrix}\\)",
        "correct": true,
        "feedback": "Correct. Flying back undoes both moves: \\(5\\) left becomes \\(5\\) right and \\(2\\) up becomes \\(2\\) down, so the vector is \\(\\begin{pmatrix}5\\\\−2\\end{pmatrix}\\)."
      },
      {
        "text": "\\(\\begin{pmatrix}−2\\\\5\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−2\\\\5\\end{pmatrix}\\). Changed both signs but also swapped the two numbers; the numbers keep their places and only the signs change: \\(\\begin{pmatrix}5\\\\−2\\end{pmatrix}\\).",
        "misconceptionId": "G7-SIGN:w7-B"
      },
      {
        "text": "\\(\\begin{pmatrix}−5\\\\2\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−5\\\\2\\end{pmatrix}\\). Gave the same vector; flying back needs the opposite move, with both signs changed: \\(\\begin{pmatrix}5\\\\−2\\end{pmatrix}\\).",
        "misconceptionId": "G7-TRANSLATE:w7-C"
      },
      {
        "text": "\\(\\begin{pmatrix}5\\\\2\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}5\\\\2\\end{pmatrix}\\). Changed the sign of the top number only, so the drone still flies up; flying back reverses both moves: \\(\\begin{pmatrix}5\\\\−2\\end{pmatrix}\\).",
        "misconceptionId": "G7-SIGN:w7-D"
      }
    ],
    "retryHint": "To go back, undo each move: left becomes right and up becomes down.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:w7-B",
        "description": "Chose \\(\\begin{pmatrix}−2\\\\5\\end{pmatrix}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed both signs but also swapped the two numbers; the numbers keep their places and only the signs change: \\(\\begin{pmatrix}5\\\\−2\\end{pmatrix}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w7-C",
        "description": "Chose \\(\\begin{pmatrix}−5\\\\2\\end{pmatrix}\\)",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Gave the same vector; flying back needs the opposite move, with both signs changed: \\(\\begin{pmatrix}5\\\\−2\\end{pmatrix}\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-SIGN:w7-D",
        "description": "Chose \\(\\begin{pmatrix}5\\\\2\\end{pmatrix}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed the sign of the top number only, so the drone still flies up; flying back reverses both moves: \\(\\begin{pmatrix}5\\\\−2\\end{pmatrix}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Scale factor \\(2\\) maps A(\\(3\\), \\(2\\)) to A'(\\(4\\), \\(3\\)). Find the centre.",
    "options": [
      {
        "text": "(\\(5\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(4\\)). Doubled A' and took A away, (\\(2 × 4 − 3\\), \\(2 × 3 − 2\\)), which uses the two points the wrong way round; A is half as far from the centre as A', so the centre is (\\(2 × 3 − 4\\), \\(2 × 2 − 3\\)), which is (\\(2\\), \\(1\\)).",
        "misconceptionId": "G7-SWAP:w8-A"
      },
      {
        "text": "(\\(2\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. A' is twice as far from the centre as A, so the centre is (\\(2 × 3 − 4\\), \\(2 × 2 − 3\\)), which is (\\(2\\), \\(1\\))."
      },
      {
        "text": "(\\(1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(1\\)). Found how far A moved, (\\(4 − 3\\), \\(3 − 2\\)), and called it the centre; the centre is (\\(2 × 3 − 4\\), \\(2 × 2 − 3\\)), which is (\\(2\\), \\(1\\)).",
        "misconceptionId": "G7-TRANSLATE:w8-C"
      },
      {
        "text": "(\\(6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(4\\)). Doubled A, (\\(2 × 3\\), \\(2 × 2\\)), and stopped; the centre also has A' taken away, (\\(6 − 4\\), \\(4 − 3\\)), which is (\\(2\\), \\(1\\)).",
        "misconceptionId": "G7-OTHER:w8-D"
      }
    ],
    "retryHint": "The centre is as far from A as A is from A', on the other side.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:w8-A",
        "description": "Chose (\\(5\\), \\(4\\))",
        "rootCause": "Values Swapped (Order Confused) — Doubled A' and took A away, (\\(2 × 4 − 3\\), \\(2 × 3 − 2\\)), which uses the two points the wrong way round; A is half as far from the centre as A', so the centre is (\\(2 × 3 − 4\\), \\(2 × 2 − 3\\)), which is (\\(2\\), \\(1\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w8-C",
        "description": "Chose (\\(1\\), \\(1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Found how far A moved, (\\(4 − 3\\), \\(3 − 2\\)), and called it the centre; the centre is (\\(2 × 3 − 4\\), \\(2 × 2 − 3\\)), which is (\\(2\\), \\(1\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-OTHER:w8-D",
        "description": "Chose (\\(6\\), \\(4\\))",
        "rootCause": "Not Yet Grouped (Grade 7) — Doubled A, (\\(2 × 3\\), \\(2 × 2\\)), and stopped; the centre also has A' taken away, (\\(6 − 4\\), \\(4 − 3\\)), which is (\\(2\\), \\(1\\)).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "\\(1\\) cm represents \\(5\\) km. Ship B is \\(2\\) cm from port A on \\(150^{\\circ}\\), ship C \\(6\\) cm on \\(330^{\\circ}\\). Find the real distance BC.",
    "options": [
      {
        "text": "\\(20\\) km",
        "correct": false,
        "feedback": "Chose \\(20\\) km. Put both ships on the same side of A, so the gap is \\(6 − 2 = 4\\) cm and \\(4 × 5 = 20\\) km; \\(330^{\\circ}\\) is \\(150^{\\circ} + 180^{\\circ}\\), the opposite side, so \\(BC = 2 + 6 = 8\\) cm and \\(8 × 5 = 40\\) km.",
        "misconceptionId": "G7-MAPSCALE:d1-A"
      },
      {
        "text": "\\(40\\) km",
        "correct": true,
        "feedback": "Correct. \\(330^{\\circ}\\) is \\(150^{\\circ} + 180^{\\circ}\\), the opposite direction, so A lies between the ships and \\(BC = 2 + 6 = 8\\) cm; each cm stands for \\(5\\) km, so \\(8 × 5 = 40\\) km."
      },
      {
        "text": "\\(30\\) km",
        "correct": false,
        "feedback": "Chose \\(30\\) km. Scaled only the \\(6\\) cm to C \\((6 × 5 = 30)\\) and left out the \\(2\\) cm to B; BC runs through A, so it is \\(2 + 6 = 8\\) cm and \\(8 × 5 = 40\\) km.",
        "misconceptionId": "G7-MAPSCALE:d1-C"
      },
      {
        "text": "\\(8\\) km",
        "correct": false,
        "feedback": "Chose \\(8\\) km. Added the two lengths \\((2 + 6 = 8)\\) and wrote km without using the scale; each cm stands for \\(5\\) km, so \\(8 × 5 = 40\\) km.",
        "misconceptionId": "G7-MAPSCALE:d1-D"
      }
    ],
    "backward": "Reading a map scale, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MAPSCALE:d1-A",
        "description": "Chose \\(20\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Put both ships on the same side of A, so the gap is \\(6 − 2 = 4\\) cm and \\(4 × 5 = 20\\) km; \\(330^{\\circ}\\) is \\(150^{\\circ} + 180^{\\circ}\\), the opposite side, so \\(BC = 2 + 6 = 8\\) cm and \\(8 × 5 = 40\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:d1-C",
        "description": "Chose \\(30\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Scaled only the \\(6\\) cm to C \\((6 × 5 = 30)\\) and left out the \\(2\\) cm to B; BC runs through A, so it is \\(2 + 6 = 8\\) cm and \\(8 × 5 = 40\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:d1-D",
        "description": "Chose \\(8\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Added the two lengths \\((2 + 6 = 8)\\) and wrote km without using the scale; each cm stands for \\(5\\) km, so \\(8 × 5 = 40\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A' is the reflection of A. Find the reflection of the midpoint of AB.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 292\" width=\"404\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −4 to 4; point A is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −4 to 4; point A is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"382\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,146 379,141 379,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"268\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"197\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"342\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"62\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"220\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(6\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. The mirror is halfway between \\(x = −3\\) and \\(x = 5\\), at \\(x = 1\\). The midpoint of A(\\(−3\\), \\(2\\)) and B(\\(−5\\), \\(−2\\)) is M(\\(−4\\), \\(0\\)), \\(5\\) units left of the mirror, so M' is \\(5\\) units right: \\(1 + 5 = 6\\), and \\(y\\) stays \\(0\\)."
      },
      {
        "text": "(\\(−4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(0\\)). Found the midpoint M(\\(−4\\), \\(0\\)) of A and B and stopped; M is \\(5\\) units left of the mirror \\(x = 1\\), so M' is \\(5\\) units right: \\(1 + 5 = 6\\).",
        "misconceptionId": "G7-REFLECT:d2-B"
      },
      {
        "text": "(\\(7\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−2\\)). Reflected B instead of the midpoint: B is \\(6\\) units left of \\(x = 1\\), so B' is at \\(x = 7\\); the midpoint M(\\(−4\\), \\(0\\)) goes to (\\(6\\), \\(0\\)).",
        "misconceptionId": "G7-REFLECT:d2-C"
      },
      {
        "text": "(\\(4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(0\\)). Moved M(\\(−4\\), \\(0\\)) by the same \\(8\\) units right that takes A to A' \\((−4 + 8 = 4)\\); a reflection turns M over the mirror, it does not slide it.",
        "misconceptionId": "G7-REFLECT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a mirror line from an object and its image; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d2-B",
        "description": "Chose (\\(−4\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found the midpoint M(\\(−4\\), \\(0\\)) of A and B and stopped; M is \\(5\\) units left of the mirror \\(x = 1\\), so M' is \\(5\\) units right: \\(1 + 5 = 6\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:d2-C",
        "description": "Chose (\\(7\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected B instead of the midpoint: B is \\(6\\) units left of \\(x = 1\\), so B' is at \\(x = 7\\); the midpoint M(\\(−4\\), \\(0\\)) goes to (\\(6\\), \\(0\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:d2-D",
        "description": "Chose (\\(4\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Moved M(\\(−4\\), \\(0\\)) by the same \\(8\\) units right that takes A to A' \\((−4 + 8 = 4)\\); a reflection turns M over the mirror, it does not slide it.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "M is the midpoint of A(\\(−7\\), \\(2\\)) and B(\\(1\\), \\(8\\)). How far is M from C(\\(−3\\), \\(−2\\))?",
    "options": [
      {
        "text": "\\(12\\) units",
        "correct": false,
        "feedback": "Chose \\(12\\) units. Did not halve the second sum, \\(2 + 8 = 10\\), so M came out \\(10\\) above the \\(x\\)-axis and the distance \\(10 + 2 = 12\\). The midpoint has second number \\(10 ÷ 2 = 5\\), so M is (\\(−3\\), \\(5\\)) and \\(MC = 5 + 2 = 7\\) units.",
        "misconceptionId": "G7-REFLECT:d3-A"
      },
      {
        "text": "\\(3\\) units",
        "correct": false,
        "feedback": "Chose \\(3\\) units. Subtracted the sizes, \\(5 − 2 = 3\\), as if M and C were on the same side of the \\(x\\)-axis. They are on opposite sides, so the distances add: \\(5 + 2 = 7\\) units.",
        "misconceptionId": "G7-REFLECT:d3-B"
      },
      {
        "text": "\\(5\\) units",
        "correct": false,
        "feedback": "Chose \\(5\\) units. Found M(\\(−3\\), \\(5\\)) and gave its second number as the distance. That is the distance of M from the \\(x\\)-axis, but C is \\(2\\) units below the axis too, so \\(MC = 5 + 2 = 7\\) units.",
        "misconceptionId": "G7-GRIDDIST:d3-C"
      },
      {
        "text": "\\(7\\) units",
        "correct": true,
        "feedback": "Correct. The first number of M is \\((−7 + 1) ÷ 2 = −3\\) and the second is \\((2 + 8) ÷ 2 = 5\\), so M is (\\(−3\\), \\(5\\)). M and C(\\(−3\\), \\(−2\\)) are on opposite sides of the \\(x\\)-axis, so \\(MC = 5 + 2 = 7\\) units."
      }
    ],
    "backward": "No Stage 7 source covers the midpoint of a segment or the distance between two points on a grid line; new at Stage 8.",
    "forward": "Level 4 D19 finds the centre of a rectangle as the midpoint of its diagonal.",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d3-A",
        "description": "Chose \\(12\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Did not halve the second sum, \\(2 + 8 = 10\\), so M came out \\(10\\) above the \\(x\\)-axis and the distance \\(10 + 2 = 12\\).",
        "remediation": "The midpoint has second number \\(10 ÷ 2 = 5\\), so M is (\\(−3\\), \\(5\\)) and \\(MC = 5 + 2 = 7\\) units."
      },
      {
        "misconceptionId": "G7-REFLECT:d3-B",
        "description": "Chose \\(3\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted the sizes, \\(5 − 2 = 3\\), as if M and C were on the same side of the \\(x\\)-axis.",
        "remediation": "They are on opposite sides, so the distances add: \\(5 + 2 = 7\\) units."
      },
      {
        "misconceptionId": "G7-GRIDDIST:d3-C",
        "description": "Chose \\(5\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Found M(\\(−3\\), \\(5\\)) and gave its second number as the distance.",
        "remediation": "That is the distance of M from the \\(x\\)-axis, but C is \\(2\\) units below the axis too, so \\(MC = 5 + 2 = 7\\) units."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "A turn about (\\(0\\), \\(0\\)) takes B(\\(3\\), \\(−5\\)) to B'(\\(5\\), \\(3\\)). Find the image of C(\\(−2\\), \\(6\\)) under it.",
    "options": [
      {
        "text": "(\\(6\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(2\\)). Read the turn as clockwise; B to B' is a \\(90^{\\circ}\\) anticlockwise turn, which takes (\\(−2\\), \\(6\\)) to (\\(−6\\), \\(−2\\)).",
        "misconceptionId": "G7-ROTATE:d4-A"
      },
      {
        "text": "(\\(2\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−6\\)). Used a half-turn; B to B' is only a quarter-turn, and the same quarter-turn takes (\\(−2\\), \\(6\\)) to (\\(−6\\), \\(−2\\)).",
        "misconceptionId": "G7-ROTATE:d4-B"
      },
      {
        "text": "(\\(−6\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. B(\\(3\\), \\(−5\\)) goes to B'(\\(5\\), \\(3\\)), a \\(90^{\\circ}\\) anticlockwise turn, so C(\\(−2\\), \\(6\\)) goes to the opposite of the old \\(y\\), \\(−6\\), then the old \\(x\\), \\(−2\\): (\\(−6\\), \\(−2\\))."
      },
      {
        "text": "(\\(6\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−2\\)). Swapped the numbers of C and changed one sign; the \\(90^{\\circ}\\) anticlockwise turn takes (\\(−2\\), \\(6\\)) to (\\(−6\\), \\(−2\\)).",
        "misconceptionId": "G7-ROTATE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers the turn from a point and its image; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d4-A",
        "description": "Chose (\\(6\\), \\(2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Read the turn as clockwise; B to B' is a \\(90^{\\circ}\\) anticlockwise turn, which takes (\\(−2\\), \\(6\\)) to (\\(−6\\), \\(−2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d4-B",
        "description": "Chose (\\(2\\), \\(−6\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Used a half-turn; B to B' is only a quarter-turn, and the same quarter-turn takes (\\(−2\\), \\(6\\)) to (\\(−6\\), \\(−2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d4-D",
        "description": "Chose (\\(6\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the numbers of C and changed one sign; the \\(90^{\\circ}\\) anticlockwise turn takes (\\(−2\\), \\(6\\)) to (\\(−6\\), \\(−2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "The midpoint of A(\\(−2\\), \\(6\\)) and B(\\(4\\), \\(0\\)) is translated to (\\(−3\\), \\(2\\)). Find the vector.",
    "options": [
      {
        "text": "\\(\\begin{pmatrix}4\\\\1\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}4\\\\1\\end{pmatrix}\\). Found the midpoint (\\(1\\), \\(3\\)) but took the midpoint minus the image (\\(1 − (−3) = 4\\) and \\(3 − 2 = 1\\)), which reverses both signs; the vector is image minus midpoint, \\(\\begin{pmatrix}−4\\\\−1\\end{pmatrix}\\).",
        "misconceptionId": "G7-REFLECT:d5-A"
      },
      {
        "text": "\\(\\begin{pmatrix}−5\\\\−4\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−5\\\\−4\\end{pmatrix}\\). Added the coordinates of A and B without halving, so the midpoint became (\\(2\\), \\(6\\)) instead of (\\(1\\), \\(3\\)); then \\(−3 − 2 = −5\\) and \\(2 − 6 = −4\\), but the midpoint is (\\(1\\), \\(3\\)): \\(\\begin{pmatrix}−4\\\\−1\\end{pmatrix}\\).",
        "misconceptionId": "G7-MIDPOINT:d5-B"
      },
      {
        "text": "\\(\\begin{pmatrix}−4\\\\−1\\end{pmatrix}\\)",
        "correct": true,
        "feedback": "Correct. The midpoint has first coordinate \\((−2 + 4) ÷ 2 = 1\\) and second coordinate \\((6 + 0) ÷ 2 = 3\\), so it is (\\(1\\), \\(3\\)). It moves to (\\(−3\\), \\(2\\)), so the top number is \\(−3 − 1 = −4\\) and the bottom number is \\(2 − 3 = −1\\): \\(\\begin{pmatrix}−4\\\\−1\\end{pmatrix}\\)."
      },
      {
        "text": "\\(\\begin{pmatrix}−7\\\\2\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−7\\\\2\\end{pmatrix}\\). Used the end B instead of the midpoint (\\(−3 − 4 = −7\\) and \\(2 − 0 = 2\\)); the point that moves is the midpoint (\\(1\\), \\(3\\)), so the vector is \\(\\begin{pmatrix}−4\\\\−1\\end{pmatrix}\\).",
        "misconceptionId": "G7-MIDPOINT:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers the translation vector from a point and its image; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d5-A",
        "description": "Chose \\(\\begin{pmatrix}4\\\\1\\end{pmatrix}\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found the midpoint (\\(1\\), \\(3\\)) but took the midpoint minus the image (\\(1 − (−3) = 4\\) and \\(3 − 2 = 1\\)), which reverses both signs; the vector is image minus midpoint, \\(\\begin{pmatrix}−4\\\\−1\\end{pmatrix}\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-MIDPOINT:d5-B",
        "description": "Chose \\(\\begin{pmatrix}−5\\\\−4\\end{pmatrix}\\)",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates of A and B without halving, so the midpoint became (\\(2\\), \\(6\\)) instead of (\\(1\\), \\(3\\)); then \\(−3 − 2 = −5\\) and \\(2 − 6 = −4\\), but the midpoint is (\\(1\\), \\(3\\)): \\(\\begin{pmatrix}−4\\\\−1\\end{pmatrix}\\).",
        "remediation": "Midpoint = (half the sum of the first numbers, half the sum of the second numbers). Halve both sums."
      },
      {
        "misconceptionId": "G7-MIDPOINT:d5-D",
        "description": "Chose \\(\\begin{pmatrix}−7\\\\2\\end{pmatrix}\\)",
        "rootCause": "Midpoint Not Halved (Coordinates) — Used the end B instead of the midpoint (\\(−3 − 4 = −7\\) and \\(2 − 0 = 2\\)); the point that moves is the midpoint (\\(1\\), \\(3\\)), so the vector is \\(\\begin{pmatrix}−4\\\\−1\\end{pmatrix}\\).",
        "remediation": "Midpoint = (half the sum of the first numbers, half the sum of the second numbers). Halve both sums."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "An enlargement maps A(\\(−3\\), \\(0\\)) to A'(\\(−2\\), \\(4\\)) and B(\\(−2\\), \\(0\\)) to B'(\\(0\\), \\(4\\)). Find the image of C(\\(−2\\), \\(2\\)).",
    "options": [
      {
        "text": "(\\(0\\), \\(8\\))",
        "correct": true,
        "feedback": "Correct. AB is \\(1\\) long and A'B' is \\(2\\) long, so the scale factor is \\(2\\). The centre is (\\(2 × (−3) − (−2)\\), \\(2 × 0 − 4\\)), which is (\\(−4\\), \\(−4\\)). C is \\(2\\) right and \\(6\\) up from the centre, so C' is \\(4\\) right and \\(12\\) up: (\\(−4 + 4\\), \\(−4 + 12\\)), which is (\\(0\\), \\(8\\))."
      },
      {
        "text": "(\\(−4\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(4\\)). Found the scale factor \\(2\\) but doubled the numbers of C as if the centre were the origin; the centre is (\\(−4\\), \\(−4\\)), so double the move from it.",
        "misconceptionId": "G7-ENLARGE:d6-B"
      },
      {
        "text": "(\\(−1\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(6\\)). Took the move from A to A', (\\(1\\), \\(4\\)), as a translation and added it to C(\\(−2\\), \\(2\\)); an enlargement moves each point by a different amount, so use the centre (\\(−4\\), \\(−4\\)) and C' is (\\(0\\), \\(8\\)).",
        "misconceptionId": "G7-ENLARGE:d6-C"
      },
      {
        "text": "(\\(0\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(2\\)). Doubled the move right, \\(2 × 2 = 4\\), but not the move up, so the second number is \\(−4 + 6 = 2\\); both moves double, \\(2 × 6 = 12\\), so C' is (\\(−4 + 4\\), \\(−4 + 12\\)), which is (\\(0\\), \\(8\\)).",
        "misconceptionId": "G7-TRANSLATE:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers the image of a point when the scale factor and centre are found from two pairs of points; new at Stage 8.",
    "forward": "Level 4 D18 finds the scale factor from one pair of points before enlarging another point.",
    "misconceptions": [
      {
        "misconceptionId": "G7-ENLARGE:d6-B",
        "description": "Chose (\\(−4\\), \\(4\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Found the scale factor \\(2\\) but doubled the numbers of C as if the centre were the origin; the centre is (\\(−4\\), \\(−4\\)), so double the move from it.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-ENLARGE:d6-C",
        "description": "Chose (\\(−1\\), \\(6\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Took the move from A to A', (\\(1\\), \\(4\\)), as a translation and added it to C(\\(−2\\), \\(2\\)); an enlargement moves each point by a different amount, so use the centre (\\(−4\\), \\(−4\\)) and C' is (\\(0\\), \\(8\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d6-D",
        "description": "Chose (\\(0\\), \\(2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Doubled the move right, \\(2 × 2 = 4\\), but not the move up, so the second number is \\(−4 + 6 = 2\\); both moves double, \\(2 × 6 = 12\\), so C' is (\\(−4 + 4\\), \\(−4 + 12\\)), which is (\\(0\\), \\(8\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "A ship turns \\(80^{\\circ}\\) clockwise. Its second leg's way back is \\(320^{\\circ}\\). First leg's bearing?",
    "options": [
      {
        "text": "\\(140^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(140^{\\circ}\\). Reversed the way back (\\(320^{\\circ} − 180^{\\circ} = 140^{\\circ}\\)), which gives the second leg, and stopped; the first leg is \\(80^{\\circ}\\) anticlockwise of it, \\(140^{\\circ} − 80^{\\circ} = 060^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d7-A"
      },
      {
        "text": "\\(060^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The second leg is the way back reversed, \\(320^{\\circ} − 180^{\\circ} = 140^{\\circ}\\); a clockwise turn added \\(80^{\\circ}\\), so the first leg is \\(140^{\\circ} − 80^{\\circ} = 060^{\\circ}\\)."
      },
      {
        "text": "\\(240^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(240^{\\circ}\\). Took the turn off the way back (\\(320^{\\circ} − 80^{\\circ} = 240^{\\circ}\\)) without reversing it first; the second leg is \\(320^{\\circ} − 180^{\\circ} = 140^{\\circ}\\), and the first leg is \\(140^{\\circ} − 80^{\\circ} = 060^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d7-C"
      },
      {
        "text": "\\(220^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(220^{\\circ}\\). Added the turn to the second leg (\\(140^{\\circ} + 80^{\\circ} = 220^{\\circ}\\)); the clockwise turn was added going forward, so going back it comes off, \\(140^{\\circ} − 80^{\\circ} = 060^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers a journey of two legs and its bearings; new at Stage 8.",
    "forward": "Level 4 D13 checks written working on a second leg and its back bearing.",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d7-A",
        "description": "Chose \\(140^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Reversed the way back (\\(320^{\\circ} − 180^{\\circ} = 140^{\\circ}\\)), which gives the second leg, and stopped; the first leg is \\(80^{\\circ}\\) anticlockwise of it, \\(140^{\\circ} − 80^{\\circ} = 060^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d7-C",
        "description": "Chose \\(240^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the turn off the way back (\\(320^{\\circ} − 80^{\\circ} = 240^{\\circ}\\)) without reversing it first; the second leg is \\(320^{\\circ} − 180^{\\circ} = 140^{\\circ}\\), and the first leg is \\(140^{\\circ} − 80^{\\circ} = 060^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d7-D",
        "description": "Chose \\(220^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Added the turn to the second leg (\\(140^{\\circ} + 80^{\\circ} = 220^{\\circ}\\)); the clockwise turn was added going forward, so going back it comes off, \\(140^{\\circ} − 80^{\\circ} = 060^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "M is the midpoint of A(\\(−3\\), \\(5\\)) and B(\\(7\\), \\(−1\\)). Which mirror line keeps M fixed?",
    "options": [
      {
        "text": "\\(y = −x\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x\\). Took the minus sign of B(\\(7\\), \\(−1\\)) to mean M is on \\(y = −x\\); M is (\\(2\\), \\(2\\)) with equal coordinates, so it lies on \\(y = x\\), not \\(y = −x\\).",
        "misconceptionId": "G7-SIGN:d8-A"
      },
      {
        "text": "the \\(x\\)-axis",
        "correct": false,
        "feedback": "Chose the \\(x\\)-axis. Took \"stays fixed\" to mean a point on the \\(x\\)-axis; M(\\(2\\), \\(2\\)) has \\(y\\)-coordinate \\(2\\), not \\(0\\), so it is \\(2\\) units above the axis and moves.",
        "misconceptionId": "G7-REFLECT:d8-B"
      },
      {
        "text": "the \\(y\\)-axis",
        "correct": false,
        "feedback": "Chose the \\(y\\)-axis. Took \"stays fixed\" to mean a point on the \\(y\\)-axis; M(\\(2\\), \\(2\\)) has \\(x\\)-coordinate \\(2\\), not \\(0\\), so it is \\(2\\) units from the axis and moves.",
        "misconceptionId": "G7-REFLECT:d8-C"
      },
      {
        "text": "\\(y = x\\)",
        "correct": true,
        "feedback": "Correct. M has \\(x\\)-coordinate \\((−3 + 7) ÷ 2 = 2\\) and \\(y\\)-coordinate \\((5 + (−1)) ÷ 2 = 2\\). A point stays fixed only on its mirror, and M(\\(2\\), \\(2\\)) has equal coordinates, so it lies on \\(y = x\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d8-A",
        "description": "Chose \\(y = −x\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took the minus sign of B(\\(7\\), \\(−1\\)) to mean M is on \\(y = −x\\); M is (\\(2\\), \\(2\\)) with equal coordinates, so it lies on \\(y = x\\), not \\(y = −x\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-REFLECT:d8-B",
        "description": "Chose the \\(x\\)-axis",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took \"stays fixed\" to mean a point on the \\(x\\)-axis; M(\\(2\\), \\(2\\)) has \\(y\\)-coordinate \\(2\\), not \\(0\\), so it is \\(2\\) units above the axis and moves.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:d8-C",
        "description": "Chose the \\(y\\)-axis",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took \"stays fixed\" to mean a point on the \\(y\\)-axis; M(\\(2\\), \\(2\\)) has \\(x\\)-coordinate \\(2\\), not \\(0\\), so it is \\(2\\) units from the axis and moves.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "A, B and C are three vertices of a rectangle. Find its perimeter.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 348\" width=\"516\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −4 to 6; point A at (−5, −2); point B at (3, −2); point C at (3, 5); segment AB is drawn; segment BC is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −4 to 6; point A at (−5, −2); point B at (3, −2); point C at (3, 5); segment AB is drawn; segment BC is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"324\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"118\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"342\" y1=\"258\" x2=\"342\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"276\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"342\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"342\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(15\\) units",
        "correct": false,
        "feedback": "Chose \\(15\\) units. Added two sides, \\(8 + 7 = 15\\), and stopped. A rectangle has two of each side, so the perimeter is \\(2 × 15 = 30\\) units.",
        "misconceptionId": "G7-OTHER:d9-A"
      },
      {
        "text": "\\(34\\) units",
        "correct": false,
        "feedback": "Chose \\(34\\) units. Counted grid points along each side, both ends included, \\(9\\) and \\(8\\), then \\(2 × (9 + 8) = 34\\). The sides are the steps between vertices, \\(8\\) and \\(7\\), so the perimeter is \\(2 × (8 + 7) = 30\\) units.",
        "misconceptionId": "G7-GRIDDIST:d9-B"
      },
      {
        "text": "\\(10\\) units",
        "correct": false,
        "feedback": "Chose \\(10\\) units. Subtracted the sizes, \\(5 − 3 = 2\\) and \\(5 − 2 = 3\\), as if each side lay on one side of an axis. AB crosses the \\(y\\)-axis, so \\(AB = 5 + 3 = 8\\); BC crosses the \\(x\\)-axis, so \\(BC = 2 + 5 = 7\\); the perimeter is \\(2 × (8 + 7) = 30\\) units.",
        "misconceptionId": "G7-GRIDDIST:d9-C"
      },
      {
        "text": "\\(30\\) units",
        "correct": true,
        "feedback": "Correct. AB crosses the \\(y\\)-axis, so \\(AB = 5 + 3 = 8\\) units. BC crosses the \\(x\\)-axis, so \\(BC = 2 + 5 = 7\\) units. The perimeter is \\(2 × (8 + 7) = 30\\) units."
      }
    ],
    "backward": "No Stage 7 source covers the perimeter of a rectangle from its vertices; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d9-A",
        "description": "Chose \\(15\\) units",
        "rootCause": "Not Yet Grouped (Grade 7) — Added two sides, \\(8 + 7 = 15\\), and stopped.",
        "remediation": "A rectangle has two of each side, so the perimeter is \\(2 × 15 = 30\\) units."
      },
      {
        "misconceptionId": "G7-GRIDDIST:d9-B",
        "description": "Chose \\(34\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted grid points along each side, both ends included, \\(9\\) and \\(8\\), then \\(2 × (9 + 8) = 34\\).",
        "remediation": "The sides are the steps between vertices, \\(8\\) and \\(7\\), so the perimeter is \\(2 × (8 + 7) = 30\\) units."
      },
      {
        "misconceptionId": "G7-GRIDDIST:d9-C",
        "description": "Chose \\(10\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Subtracted the sizes, \\(5 − 3 = 2\\) and \\(5 − 2 = 3\\), as if each side lay on one side of an axis.",
        "remediation": "AB crosses the \\(y\\)-axis, so \\(AB = 5 + 3 = 8\\); BC crosses the \\(x\\)-axis, so \\(BC = 2 + 5 = 7\\); the perimeter is \\(2 × (8 + 7) = 30\\) units."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "A half-turn maps A(\\(1\\), \\(6\\)) to A'(\\(5\\), \\(2\\)). Find the image of B(\\(−1\\), \\(3\\)).",
    "options": [
      {
        "text": "(\\(1\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−3\\)). Turned B about the origin, (\\(1\\), \\(−3\\)), instead of about the centre (\\(3\\), \\(4\\)); the centre is the midpoint (\\(3\\), \\(4\\)): (\\(7\\), \\(5\\)).",
        "misconceptionId": "G7-ROTATE:d10-A"
      },
      {
        "text": "(\\(4\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(1\\)). Reversed the offset to (\\(4\\), \\(1\\)) and never added the centre (\\(3\\), \\(4\\)) back; adding it gives (\\(7\\), \\(5\\)).",
        "misconceptionId": "G7-VECTORWAY:d10-B"
      },
      {
        "text": "(\\(7\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. The centre is the midpoint of A and A', (\\(3\\), \\(4\\)); B is \\(4\\) left and \\(1\\) down from it, so B' is \\(4\\) right and \\(1\\) up, at (\\(7\\), \\(5\\))."
      },
      {
        "text": "(\\(2\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(8\\)). Turned B a quarter-turn clockwise about (\\(3\\), \\(4\\)), (\\(2\\), \\(8\\)); the turn is a half-turn, so B' is (\\(7\\), \\(5\\)).",
        "misconceptionId": "G7-ROTATE:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the centre of a half-turn from a point and its image; new at Stage 8.",
    "forward": "Level 4 D16 reads the centre of a half-turn from a picture.",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d10-A",
        "description": "Chose (\\(1\\), \\(−3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned B about the origin, (\\(1\\), \\(−3\\)), instead of about the centre (\\(3\\), \\(4\\)); the centre is the midpoint (\\(3\\), \\(4\\)): (\\(7\\), \\(5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-VECTORWAY:d10-B",
        "description": "Chose (\\(4\\), \\(1\\))",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Reversed the offset to (\\(4\\), \\(1\\)) and never added the centre (\\(3\\), \\(4\\)) back; adding it gives (\\(7\\), \\(5\\)).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      },
      {
        "misconceptionId": "G7-ROTATE:d10-D",
        "description": "Chose (\\(2\\), \\(8\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned B a quarter-turn clockwise about (\\(3\\), \\(4\\)), (\\(2\\), \\(8\\)); the turn is a half-turn, so B' is (\\(7\\), \\(5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A translation maps P(\\(3\\), \\(−2\\)) to P'(\\(−1\\), \\(4\\)). Find the midpoint of Q and Q'(\\(1\\), \\(0\\)).",
    "options": [
      {
        "text": "(\\(3\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. The vector is \\(\\begin{pmatrix}−4\\\\6\\end{pmatrix}\\), from \\(−1 − 3 = −4\\) and \\(4 − (−2) = 6\\). Take it away from Q' to get Q: \\(1 − (−4) = 5\\) and \\(0 − 6 = −6\\), so Q is (\\(5\\), \\(−6\\)). The midpoint has first coordinate \\((5 + 1) ÷ 2 = 3\\) and second coordinate \\((−6 + 0) ÷ 2 = −3\\), so it is (\\(3\\), \\(−3\\))."
      },
      {
        "text": "(\\(5\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−6\\)). Found the point Q correctly but stopped there; the question asks for the midpoint of Q and Q', which is (\\(3\\), \\(−3\\)).",
        "misconceptionId": "G7-WRONGQ:d11-B"
      },
      {
        "text": "(\\(−1\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(3\\)). Added the vector to Q' (\\(1 + (−4) = −3\\) and \\(0 + 6 = 6\\)) instead of taking it away, so Q became (\\(−3\\), \\(6\\)); the object is (\\(5\\), \\(−6\\)) and the midpoint of (\\(5\\), \\(−6\\)) and (\\(1\\), \\(0\\)) is (\\(3\\), \\(−3\\)).",
        "misconceptionId": "G7-OPSWAP:d11-C"
      },
      {
        "text": "(\\(6\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−6\\)). Added the coordinates of Q and Q' (\\(5 + 1 = 6\\) and \\(−6 + 0 = −6\\)) and did not halve; the midpoint is half of each sum, (\\(3\\), \\(−3\\)).",
        "misconceptionId": "G7-MIDPOINT:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers the object from its image and a translation vector; new at Stage 8.",
    "forward": "Level 4 D5 finds a vector from one vertex and its image, then moves another vertex.",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d11-B",
        "description": "Chose (\\(5\\), \\(−6\\))",
        "rootCause": "Wrong Value Reported — Found the point Q correctly but stopped there; the question asks for the midpoint of Q and Q', which is (\\(3\\), \\(−3\\)).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-OPSWAP:d11-C",
        "description": "Chose (\\(−1\\), \\(3\\))",
        "rootCause": "Wrong Operation Substituted — Added the vector to Q' (\\(1 + (−4) = −3\\) and \\(0 + 6 = 6\\)) instead of taking it away, so Q became (\\(−3\\), \\(6\\)); the object is (\\(5\\), \\(−6\\)) and the midpoint of (\\(5\\), \\(−6\\)) and (\\(1\\), \\(0\\)) is (\\(3\\), \\(−3\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-MIDPOINT:d11-D",
        "description": "Chose (\\(6\\), \\(−6\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates of Q and Q' (\\(5 + 1 = 6\\) and \\(−6 + 0 = −6\\)) and did not halve; the midpoint is half of each sum, (\\(3\\), \\(−3\\)).",
        "remediation": "Midpoint = (half the sum of the first numbers, half the sum of the second numbers). Halve both sums."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Original map: \\(1\\) cm represents \\(4\\) km. Its copy is enlarged by scale factor \\(3\\). A road is \\(6\\) cm on the copy. Find the real round-trip distance.",
    "options": [
      {
        "text": "\\(8\\) km",
        "correct": false,
        "feedback": "Chose \\(8\\) km. Found the one-way distance, \\(6 ÷ 3 = 2\\) cm on the original and \\(2 × 4 = 8\\) km, and left out the way back; a round trip is twice that, \\(2 × 8 = 16\\) km.",
        "misconceptionId": "G7-MAPSCALE:d12-A"
      },
      {
        "text": "\\(16\\) km",
        "correct": true,
        "feedback": "Correct. The copy is \\(3\\) times the original, so the road is \\(6 ÷ 3 = 2\\) cm on the original map, which is \\(2 × 4 = 8\\) km; the round trip is \\(2 × 8 = 16\\) km."
      },
      {
        "text": "\\(24\\) km",
        "correct": false,
        "feedback": "Chose \\(24\\) km. Read the \\(6\\) cm on the copy with the original scale, \\(6 × 4 = 24\\) km, without undoing the enlargement, and left out the way back; the road is \\(2\\) cm on the original, so the round trip is \\(2 × (2 × 4) = 16\\) km.",
        "misconceptionId": "G7-ENLARGE:d12-C"
      },
      {
        "text": "\\(48\\) km",
        "correct": false,
        "feedback": "Chose \\(48\\) km. Read the \\(6\\) cm on the copy with the original scale and doubled it for the round trip, \\(2 × (6 × 4) = 48\\) km, without undoing the enlargement; the road is \\(2\\) cm on the original, so the round trip is \\(2 × (2 × 4) = 16\\) km.",
        "misconceptionId": "G7-ENLARGE:d12-D"
      }
    ],
    "backward": "Reading a map scale, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MAPSCALE:d12-A",
        "description": "Chose \\(8\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Found the one-way distance, \\(6 ÷ 3 = 2\\) cm on the original and \\(2 × 4 = 8\\) km, and left out the way back; a round trip is twice that, \\(2 × 8 = 16\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-ENLARGE:d12-C",
        "description": "Chose \\(24\\) km",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Read the \\(6\\) cm on the copy with the original scale, \\(6 × 4 = 24\\) km, without undoing the enlargement, and left out the way back; the road is \\(2\\) cm on the original, so the round trip is \\(2 × (2 × 4) = 16\\) km.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-ENLARGE:d12-D",
        "description": "Chose \\(48\\) km",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Read the \\(6\\) cm on the copy with the original scale and doubled it for the round trip, \\(2 × (6 × 4) = 48\\) km, without undoing the enlargement; the road is \\(2\\) cm on the original, so the round trip is \\(2 × (2 × 4) = 16\\) km.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Find angle ABC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 332.14 289.05\" width=\"332.14\" height=\"289.05\" role=\"img\" aria-label=\"A bearing diagram with points A, B and C; leg AB is labelled 6 km; leg BC is labelled 5 km; a north line is drawn at A and B; the bearing of B from A is 050°, drawn as the clockwise angle from the north line at A to AB; the bearing of C from B is 120°, drawn as the clockwise angle from the north line at B to BC. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bearing diagram with points A, B and C; leg AB is labelled 6 km; leg BC is labelled 5 km; a north line is drawn at A and B; the bearing of B from A is 050°, drawn as the clockwise angle from the north line at A to AB; the bearing of C from B is 120°, drawn as the clockwise angle from the north line at B to BC. The figure is not drawn to scale.</title>\n<line class=\"leg\" x1=\"58\" y1=\"209.05\" x2=\"171.28\" y2=\"114\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"leg\" x1=\"171.28\" y1=\"114\" x2=\"278\" y2=\"175.62\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"north\" x1=\"58\" y1=\"209.05\" x2=\"58\" y2=\"150.05\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 58 143.05 L 53.5 154.05 L 62.5 154.05 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"58\" y=\"134.05\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<line class=\"north\" x1=\"171.28\" y1=\"114\" x2=\"171.28\" y2=\"55\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 171.28 48 L 166.78 59 L 175.78 59 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"171.28\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<path class=\"bearing-arc\" d=\"M 58 181.05 A 28 28 0 0 1 79.45 191.05\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"bearing-label\" x=\"79.03\" y=\"163.96\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">050°</text>\n<path class=\"bearing-arc\" d=\"M 171.28 86 A 28 28 0 0 1 195.53 128\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"bearing-label\" x=\"217.19\" y=\"87.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">120°</text>\n<text class=\"dist-label\" x=\"99.72\" y=\"143.75\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">6 km</text>\n<text class=\"dist-label\" x=\"235.52\" y=\"125.96\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">5 km</text>\n<circle class=\"pt\" cx=\"58\" cy=\"209.05\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"43.86\" y=\"223.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<circle class=\"pt\" cx=\"171.28\" cy=\"114\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"171.28\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<circle class=\"pt\" cx=\"278\" cy=\"175.62\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"292.14\" y=\"189.76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"scale-note\" x=\"166.07\" y=\"277.05\" text-anchor=\"middle\" font-size=\"13\" font-style=\"italic\" fill=\"#6b7280\">Not drawn to scale</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(70^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(70^{\\circ}\\). Took the difference of the two bearings (\\(120^{\\circ} − 50^{\\circ} = 70^{\\circ}\\)); the angle at B lies between BA \\((230^{\\circ})\\) and BC \\((120^{\\circ})\\), so \\(230^{\\circ} − 120^{\\circ} = 110^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d13-A"
      },
      {
        "text": "\\(170^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(170^{\\circ}\\). Added the two bearings (\\(050^{\\circ} + 120^{\\circ} = 170^{\\circ}\\)); the angle at B lies between BA and BC, which point on \\(050^{\\circ} + 180^{\\circ} = 230^{\\circ}\\) and \\(120^{\\circ}\\), so \\(230^{\\circ} − 120^{\\circ} = 110^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d13-B"
      },
      {
        "text": "\\(110^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The bearing of A from B is \\(050^{\\circ} + 180^{\\circ} = 230^{\\circ}\\); the leg to C is on \\(120^{\\circ}\\), so angle ABC is \\(230^{\\circ} − 120^{\\circ} = 110^{\\circ}\\)."
      },
      {
        "text": "\\(230^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(230^{\\circ}\\). Found the bearing of A from B (\\(050^{\\circ} + 180^{\\circ} = 230^{\\circ}\\)) and stopped there; angle ABC is how far that is round from BC \\((120^{\\circ})\\), \\(230^{\\circ} − 120^{\\circ} = 110^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers the angle between two bearings or a turn; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:d13-A",
        "description": "Chose \\(70^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Took the difference of the two bearings (\\(120^{\\circ} − 50^{\\circ} = 70^{\\circ}\\)); the angle at B lies between BA \\((230^{\\circ})\\) and BC \\((120^{\\circ})\\), so \\(230^{\\circ} − 120^{\\circ} = 110^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d13-B",
        "description": "Chose \\(170^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Added the two bearings (\\(050^{\\circ} + 120^{\\circ} = 170^{\\circ}\\)); the angle at B lies between BA and BC, which point on \\(050^{\\circ} + 180^{\\circ} = 230^{\\circ}\\) and \\(120^{\\circ}\\), so \\(230^{\\circ} − 120^{\\circ} = 110^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:d13-D",
        "description": "Chose \\(230^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Found the bearing of A from B (\\(050^{\\circ} + 180^{\\circ} = 230^{\\circ}\\)) and stopped there; angle ABC is how far that is round from BC \\((120^{\\circ})\\), \\(230^{\\circ} − 120^{\\circ} = 110^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A(\\(4\\), \\(−3\\)) goes to A'(\\(4\\), \\(5\\)). Check B(\\(−1\\), \\(3\\)). Which step is first wrong, if any? Step 1: The mirror is halfway between \\(−3\\) and \\(5\\), which is \\(y = 1\\). Step 2: B is \\(2\\) units above \\(y = 1\\), so B' is \\(2\\) units below: \\(y = 1 − 2 = −1\\). Step 3: The \\(x\\)-coordinate stays \\(−1\\), so B'(\\(−1\\), \\(−1\\)).",
    "options": [
      {
        "text": "Step 1: The mirror is halfway between \\(−3\\) and \\(5\\), which is \\(y = 1\\)",
        "correct": false,
        "feedback": "Chose Step 1: The mirror is halfway between \\(−3\\) and \\(5\\), which is \\(y = 1\\). Expected the mirror at the height of A', \\(y = 5\\); the mirror lies between A and A', at \\((−3 + 5) ÷ 2 = 1\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d14-A"
      },
      {
        "text": "No step is wrong: B'(\\(−1\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. The mirror is halfway between \\(−3\\) and \\(5\\), at \\(y = 1\\); B is \\(2\\) units above it, so B' is \\(2\\) units below: \\(y = 1 − 2 = −1\\), and \\(x\\) stays \\(−1\\). Every step is right: B'(\\(−1\\), \\(−1\\))."
      },
      {
        "text": "Step 3: The \\(x\\)-coordinate stays \\(−1\\), so B'(\\(−1\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose Step 3: The \\(x\\)-coordinate stays \\(−1\\), so B'(\\(−1\\), \\(−1\\)). Thought \\(x\\) must change too; the mirror \\(y = 1\\) is horizontal, so \\(x\\) stays \\(−1\\) and Step 3 is right as written.",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "Step 2: B is \\(2\\) units above \\(y = 1\\), so B' is \\(2\\) units below: \\(y = 1 − 2 = −1\\)",
        "correct": false,
        "feedback": "Chose Step 2: B is \\(2\\) units above \\(y = 1\\), so B' is \\(2\\) units below: \\(y = 1 − 2 = −1\\). Expected the image to stay on the same side as B, at \\(y = 1 + 2 = 3\\); a reflection crosses the mirror, so \\(y = 1 − 2 = −1\\) and Step 2 is right.",
        "misconceptionId": "G7-STEP:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in a reflection working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d14-A",
        "description": "Chose Step 1: The mirror is halfway between \\(−3\\) and \\(5\\), which is \\(y = 1\\)",
        "rootCause": "Error Location Misidentified — Expected the mirror at the height of A', \\(y = 5\\); the mirror lies between A and A', at \\((−3 + 5) ÷ 2 = 1\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 3: The \\(x\\)-coordinate stays \\(−1\\), so B'(\\(−1\\), \\(−1\\))",
        "rootCause": "Error Location Misidentified — Thought \\(x\\) must change too; the mirror \\(y = 1\\) is horizontal, so \\(x\\) stays \\(−1\\) and Step 3 is right as written.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-D",
        "description": "Chose Step 2: B is \\(2\\) units above \\(y = 1\\), so B' is \\(2\\) units below: \\(y = 1 − 2 = −1\\)",
        "rootCause": "Error Location Misidentified — Expected the image to stay on the same side as B, at \\(y = 1 + 2 = 3\\); a reflection crosses the mirror, so \\(y = 1 − 2 = −1\\) and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "M(\\(1\\), \\(3\\)) is the midpoint of AB, with A at (\\(−6\\), \\(3\\)). Find the length of AB.",
    "options": [
      {
        "text": "\\(14\\) units",
        "correct": true,
        "feedback": "Correct. The first number of B is \\(2 × 1 − (−6) = 8\\) and the second is \\(2 × 3 − 3 = 3\\), so B is (\\(8\\), \\(3\\)). A and B are on opposite sides of the \\(y\\)-axis, so \\(AB = 6 + 8 = 14\\) units."
      },
      {
        "text": "\\(7\\) units",
        "correct": false,
        "feedback": "Chose \\(7\\) units. Found only the distance from A to M, \\(6 + 1 = 7\\) units, which is half of AB. B is as far beyond M again, so \\(AB = 2 × 7 = 14\\) units.",
        "misconceptionId": "G7-GRIDDIST:d15-B"
      },
      {
        "text": "\\(10\\) units",
        "correct": false,
        "feedback": "Chose \\(10\\) units. Subtracted the sizes for A to M, \\(6 − 1 = 5\\), as if A and M were on the same side of the \\(y\\)-axis, then doubled it. They are on opposite sides, so \\(AM = 6 + 1 = 7\\) and \\(AB = 2 × 7 = 14\\) units.",
        "misconceptionId": "G7-REFLECT:d15-C"
      },
      {
        "text": "\\(8\\) units",
        "correct": false,
        "feedback": "Chose \\(8\\) units. Found B(\\(8\\), \\(3\\)) correctly, then gave its first number as the length. The length is the distance from A to B, \\(6 + 8 = 14\\) units.",
        "misconceptionId": "G7-GRIDDIST:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers the other end of a segment from one end and its midpoint; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRIDDIST:d15-B",
        "description": "Chose \\(7\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Found only the distance from A to M, \\(6 + 1 = 7\\) units, which is half of AB.",
        "remediation": "B is as far beyond M again, so \\(AB = 2 × 7 = 14\\) units."
      },
      {
        "misconceptionId": "G7-REFLECT:d15-C",
        "description": "Chose \\(10\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted the sizes for A to M, \\(6 − 1 = 5\\), as if A and M were on the same side of the \\(y\\)-axis, then doubled it.",
        "remediation": "They are on opposite sides, so \\(AM = 6 + 1 = 7\\) and \\(AB = 2 × 7 = 14\\) units."
      },
      {
        "misconceptionId": "G7-GRIDDIST:d15-D",
        "description": "Chose \\(8\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Found B(\\(8\\), \\(3\\)) correctly, then gave its first number as the length.",
        "remediation": "The length is the distance from A to B, \\(6 + 8 = 14\\) units."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Triangle ABC turns about P onto A'B'C'. Find E' under the same turn.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 8 and y from −6 to 6; point A at (3, 2); point B at (6, 2); point C at (6, 4); point A prime at (5, −2); point B prime at (5, −5); point C prime at (7, −5); point P at (2, −1); point E at (0, 3); the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 8 and y from −6 to 6; point A at (3, 2); point B at (6, 2); point C at (6, 4); point A prime at (5, −2); point B prime at (5, −5); point C prime at (7, −5); point P at (2, −1); point E at (0, 3); the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"230,146 314,146 314,90\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"286,258 286,342 342,342\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"380\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"141\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"141\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"230\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"230\" y=\"135\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"164\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"314\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"286\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"277\" y=\"263\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"286\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"279\" y=\"360\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C'\" cx=\"342\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"351\" y=\"347\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"202\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"195\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"146\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−2\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−3\\)). Turned the wrong way round; A moves from above P to the right of it, which is clockwise, and clockwise takes E to (\\(6\\), \\(1\\)).",
        "misconceptionId": "G7-ROTATE:d16-A"
      },
      {
        "text": "(\\(3\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(0\\)). Turned E about the origin instead of about P(\\(2\\), \\(−1\\)); the centre is P: (\\(6\\), \\(1\\)).",
        "misconceptionId": "G7-ROTATE:d16-B"
      },
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(2\\)). Turned the offset of E and never added P back; adding P(\\(2\\), \\(−1\\)) gives (\\(6\\), \\(1\\)).",
        "misconceptionId": "G7-ROTATE:d16-C"
      },
      {
        "text": "(\\(6\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. P is at (\\(2\\), \\(−1\\)); A is \\(1\\) right and \\(3\\) up from P and A' is \\(3\\) right and \\(1\\) down, a \\(90^{\\circ}\\) clockwise turn. E is \\(2\\) left and \\(4\\) up from P, so E' is \\(4\\) right and \\(2\\) up from P, at (\\(6\\), \\(1\\))."
      }
    ],
    "backward": "No Stage 7 source covers the amount and direction of a turn from a figure; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d16-A",
        "description": "Chose (\\(−2\\), \\(−3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the wrong way round; A moves from above P to the right of it, which is clockwise, and clockwise takes E to (\\(6\\), \\(1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d16-B",
        "description": "Chose (\\(3\\), \\(0\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned E about the origin instead of about P(\\(2\\), \\(−1\\)); the centre is P: (\\(6\\), \\(1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d16-C",
        "description": "Chose (\\(4\\), \\(2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the offset of E and never added P back; adding P(\\(2\\), \\(−1\\)) gives (\\(6\\), \\(1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "A(\\(−3\\), \\(2\\)) maps to A'(\\(1\\), \\(−4\\)). First wrong step in finding the image of B(\\(2\\), \\(1\\))? Step 1: First number of the vector: \\(1 − (−3) = 4\\). Step 2: Second number of the vector: \\(2 − (−4) = 6\\). Step 3: Add \\(\\begin{pmatrix}4\\\\6\\end{pmatrix}\\) to B: B' is at (\\(6\\), \\(7\\)).",
    "options": [
      {
        "text": "Step 2: second number of the vector, \\(2 − (−4) = 6\\)",
        "correct": true,
        "feedback": "Correct. The vector is the change from A to A', so the second number is \\(−4 − 2 = −6\\), not \\(2 − (−4) = 6\\); Step 2 took the object minus the image and is the first line that goes wrong."
      },
      {
        "text": "Step 1: first number of the vector, \\(1 − (−3) = 4\\)",
        "correct": false,
        "feedback": "Chose Step 1: first number of the vector, \\(1 − (−3) = 4\\). Thought the first number should be \\(1 − 3 = −2\\), ignoring the minus sign on \\(−3\\); subtracting \\(−3\\) is adding \\(3\\), so \\(4\\) is right and the slip is in Step 2.",
        "misconceptionId": "G7-STEP:d17-B"
      },
      {
        "text": "Step 3: add \\(\\begin{pmatrix}4\\\\6\\end{pmatrix}\\) to B, B' is at (\\(6\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose Step 3: add \\(\\begin{pmatrix}4\\\\6\\end{pmatrix}\\) to B, B' is at (\\(6\\), \\(7\\)). Saw that (\\(6\\), \\(7\\)) is not the image, which is (\\(6\\), \\(−5\\)), but Step 3 only adds the vector it was given; the \\(6\\) comes from Step 2, so Step 3 is the second wrong line.",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "No step is wrong: each line follows from the line before",
        "correct": false,
        "feedback": "Chose No step is wrong: each line follows from the line before. Checked that the lines agree with each other, but a line can follow from the one before and still be wrong; the second number of the vector is \\(−4 − 2 = −6\\), so Step 2 is wrong.",
        "misconceptionId": "G7-STEP:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in a translation working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d17-B",
        "description": "Chose Step 1: first number of the vector, \\(1 − (−3) = 4\\)",
        "rootCause": "Error Location Misidentified — Thought the first number should be \\(1 − 3 = −2\\), ignoring the minus sign on \\(−3\\); subtracting \\(−3\\) is adding \\(3\\), so \\(4\\) is right and the slip is in Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose Step 3: add \\(\\begin{pmatrix}4\\\\6\\end{pmatrix}\\) to B, B' is at (\\(6\\), \\(7\\))",
        "rootCause": "Error Location Misidentified — Saw that (\\(6\\), \\(7\\)) is not the image, which is (\\(6\\), \\(−5\\)), but Step 3 only adds the vector it was given; the \\(6\\) comes from Step 2, so Step 3 is the second wrong line.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d17-D",
        "description": "Chose No step is wrong: each line follows from the line before",
        "rootCause": "Error Location Misidentified — Checked that the lines agree with each other, but a line can follow from the one before and still be wrong; the second number of the vector is \\(−4 − 2 = −6\\), so Step 2 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Dashed lines show triangle ABC enlarged to A'B'C'. Find the image of D.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 432\" width=\"348\" height=\"432\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 7 and y from −5 to 8; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point D is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a dashed construction line is drawn from a centre through a point and its image; a dashed construction line is drawn from a centre through a point and its image.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 7 and y from −5 to 8; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point D is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a dashed construction line is drawn from a centre through a point and its image; a dashed construction line is drawn from a centre through a point and its image.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"314\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"146,286 174,286 146,230\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"202,202 258,202 202,90\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"326\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,258 323,253 323,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"408\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"113\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"113\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"ray\" x1=\"90\" y1=\"370\" x2=\"202\" y2=\"202\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<line class=\"ray\" x1=\"90\" y1=\"370\" x2=\"258\" y2=\"202\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"304\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"304\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"146\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"222\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"174\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"202\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"258\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"194\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C'\" cx=\"202\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"195\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(4\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(4\\)). Found the scale factor \\(2\\) but doubled the numbers of D(\\(2\\), \\(2\\)) as if the centre were the origin; the centre is where the dashed lines start, (\\(−1\\), \\(−4\\)).",
        "misconceptionId": "G7-ENLARGE:d18-A"
      },
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(2\\)). Doubled the move right, \\(2 × 3 = 6\\), but not the move up, so the second number is \\(−4 + 6 = 2\\); both moves double, \\(2 × 6 = 12\\), so D' is (\\(−1 + 6\\), \\(−4 + 12\\)), which is (\\(5\\), \\(8\\)).",
        "misconceptionId": "G7-TRANSLATE:d18-B"
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(5\\)). Used the first vertex A(\\(1\\), \\(−1\\)) as the centre and doubled the move from A, (\\(1 + 2\\), \\(−1 + 6\\)), which is (\\(3\\), \\(5\\)); the centre is where the dashed lines start, (\\(−1\\), \\(−4\\)).",
        "misconceptionId": "G7-TRANSLATE:d18-C"
      },
      {
        "text": "(\\(5\\), \\(8\\))",
        "correct": true,
        "feedback": "Correct. The dashed lines start at the centre (\\(−1\\), \\(−4\\)), and A'B' is \\(2\\) long against \\(1\\) for AB, so the scale factor is \\(2\\). D is \\(3\\) right and \\(6\\) up from the centre, so D' is \\(6\\) right and \\(12\\) up: (\\(−1 + 6\\), \\(−4 + 12\\)), which is (\\(5\\), \\(8\\))."
      }
    ],
    "backward": "No Stage 7 source covers the image of a point found from the centre and scale factor read off a picture; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ENLARGE:d18-A",
        "description": "Chose (\\(4\\), \\(4\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Found the scale factor \\(2\\) but doubled the numbers of D(\\(2\\), \\(2\\)) as if the centre were the origin; the centre is where the dashed lines start, (\\(−1\\), \\(−4\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d18-B",
        "description": "Chose (\\(5\\), \\(2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Doubled the move right, \\(2 × 3 = 6\\), but not the move up, so the second number is \\(−4 + 6 = 2\\); both moves double, \\(2 × 6 = 12\\), so D' is (\\(−1 + 6\\), \\(−4 + 12\\)), which is (\\(5\\), \\(8\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d18-C",
        "description": "Chose (\\(3\\), \\(5\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Used the first vertex A(\\(1\\), \\(−1\\)) as the centre and doubled the move from A, (\\(1 + 2\\), \\(−1 + 6\\)), which is (\\(3\\), \\(5\\)); the centre is where the dashed lines start, (\\(−1\\), \\(−4\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Angle ABC is \\(100^{\\circ}\\), BC anticlockwise of BA. Find the bearing of C from B.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 318 313.14\" width=\"318\" height=\"313.14\" role=\"img\" aria-label=\"A bearing diagram with points A, B and C; leg AB is labelled 5 km; leg BC is labelled 4 km; a north line is drawn at A and B; the bearing of B from A is 072°, drawn as the clockwise angle from the north line at A to AB; the clockwise angle from the north line at B to BC is marked x° and its size is not given. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bearing diagram with points A, B and C; leg AB is labelled 5 km; leg BC is labelled 4 km; a north line is drawn at A and B; the bearing of B from A is 072°, drawn as the clockwise angle from the north line at A to AB; the clockwise angle from the north line at B to BC is marked x° and its size is not given. The figure is not drawn to scale.</title>\n<line class=\"leg\" x1=\"58\" y1=\"165.25\" x2=\"215.72\" y2=\"114\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"leg\" x1=\"215.72\" y1=\"114\" x2=\"278\" y2=\"231.14\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"north\" x1=\"58\" y1=\"165.25\" x2=\"58\" y2=\"106.25\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 58 99.25 L 53.5 110.25 L 62.5 110.25 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"58\" y=\"90.25\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<line class=\"north\" x1=\"215.72\" y1=\"114\" x2=\"215.72\" y2=\"55\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 215.72 48 L 211.22 59 L 220.22 59 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"215.72\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<path class=\"bearing-arc\" d=\"M 58 137.25 A 28 28 0 0 1 84.63 156.59\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"bearing-label\" x=\"88.24\" y=\"123.62\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">072°</text>\n<path class=\"bearing-arc\" d=\"M 215.72 86 A 28 28 0 0 1 228.86 138.72\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"bearing-label\" x=\"258.57\" y=\"103.32\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x°</text>\n<text class=\"dist-label\" x=\"130.85\" y=\"121.12\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">5 km</text>\n<text class=\"dist-label\" x=\"268.58\" y=\"161.02\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">4 km</text>\n<circle class=\"pt\" cx=\"58\" cy=\"165.25\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"43.86\" y=\"179.39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<circle class=\"pt\" cx=\"215.72\" cy=\"114\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"201.57\" y=\"99.86\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<circle class=\"pt\" cx=\"278\" cy=\"231.14\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"278\" y=\"251.14\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"scale-note\" x=\"159\" y=\"301.14\" text-anchor=\"middle\" font-size=\"13\" font-style=\"italic\" fill=\"#6b7280\">Not drawn to scale</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(172^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(172^{\\circ}\\). Added the angle to the bearing given (\\(072^{\\circ} + 100^{\\circ} = 172^{\\circ}\\)); the angle at B starts from the way back to A, \\(072^{\\circ} + 180^{\\circ} = 252^{\\circ}\\), so the leg to C is \\(252^{\\circ} − 100^{\\circ} = 152^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d19-A"
      },
      {
        "text": "\\(152^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The bearing of A from B is \\(072^{\\circ} + 180^{\\circ} = 252^{\\circ}\\); in the figure BC turns \\(100^{\\circ}\\) anticlockwise from BA, so \\(252^{\\circ} − 100^{\\circ} = 152^{\\circ}\\)."
      },
      {
        "text": "\\(352^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(352^{\\circ}\\). Found the way back to A (\\(072^{\\circ} + 180^{\\circ} = 252^{\\circ}\\)) but added the \\(100^{\\circ}\\) (\\(252^{\\circ} + 100^{\\circ} = 352^{\\circ}\\)); in the figure BC lies anticlockwise of BA, so take it away: \\(252^{\\circ} − 100^{\\circ} = 152^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d19-C"
      },
      {
        "text": "\\(252^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(252^{\\circ}\\). Stopped at the bearing of A from B (\\(072^{\\circ} + 180^{\\circ} = 252^{\\circ}\\)); BC turns \\(100^{\\circ}\\) anticlockwise from BA, so \\(252^{\\circ} − 100^{\\circ} = 152^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers a journey of two legs and its bearings; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:d19-A",
        "description": "Chose \\(172^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Added the angle to the bearing given (\\(072^{\\circ} + 100^{\\circ} = 172^{\\circ}\\)); the angle at B starts from the way back to A, \\(072^{\\circ} + 180^{\\circ} = 252^{\\circ}\\), so the leg to C is \\(252^{\\circ} − 100^{\\circ} = 152^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-ROTATE:d19-C",
        "description": "Chose \\(352^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Found the way back to A (\\(072^{\\circ} + 180^{\\circ} = 252^{\\circ}\\)) but added the \\(100^{\\circ}\\) (\\(252^{\\circ} + 100^{\\circ} = 352^{\\circ}\\)); in the figure BC lies anticlockwise of BA, so take it away: \\(252^{\\circ} − 100^{\\circ} = 152^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-BEARING:d19-D",
        "description": "Chose \\(252^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Stopped at the bearing of A from B (\\(072^{\\circ} + 180^{\\circ} = 252^{\\circ}\\)); BC turns \\(100^{\\circ}\\) anticlockwise from BA, so \\(252^{\\circ} − 100^{\\circ} = 152^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "P'(\\(−3\\), \\(4\\)) is P reflected in \\(x = 2\\). Now reflect P in \\(y = x\\).",
    "options": [
      {
        "text": "(\\(4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−3\\)). Reflected P' itself in \\(y = x\\); P' is the image in \\(x = 2\\), not P. P' is \\(5\\) units left of the line, so P is at \\(x = 2 + 5 = 7\\).",
        "misconceptionId": "G7-REFLECT:d20-A"
      },
      {
        "text": "(\\(7\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(4\\)). Found P(\\(7\\), \\(4\\)) and stopped; the question asks for P reflected in \\(y = x\\), which swaps the coordinates: (\\(4\\), \\(7\\)).",
        "misconceptionId": "G7-WRONGQ:d20-B"
      },
      {
        "text": "(\\(4\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. P' is \\(5\\) units left of \\(x = 2\\), so P is \\(5\\) units right: P(\\(7\\), \\(4\\)). The line \\(y = x\\) swaps the coordinates: (\\(4\\), \\(7\\))."
      },
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(2\\)). Put P on the mirror line \\(x = 2\\); P' is \\(5\\) units left of the line, so P is \\(5\\) units right of it, at \\(x = 7\\), and the swap gives (\\(4\\), \\(7\\)).",
        "misconceptionId": "G7-LINESYM:d20-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflection of a point in a vertical or horizontal line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d20-A",
        "description": "Chose (\\(4\\), \\(−3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected P' itself in \\(y = x\\); P' is the image in \\(x = 2\\), not P.",
        "remediation": "P' is \\(5\\) units left of the line, so P is at \\(x = 2 + 5 = 7\\)."
      },
      {
        "misconceptionId": "G7-WRONGQ:d20-B",
        "description": "Chose (\\(7\\), \\(4\\))",
        "rootCause": "Wrong Value Reported — Found P(\\(7\\), \\(4\\)) and stopped; the question asks for P reflected in \\(y = x\\), which swaps the coordinates: (\\(4\\), \\(7\\)).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-LINESYM:d20-D",
        "description": "Chose (\\(4\\), \\(2\\))",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Put P on the mirror line \\(x = 2\\); P' is \\(5\\) units left of the line, so P is \\(5\\) units right of it, at \\(x = 7\\), and the swap gives (\\(4\\), \\(7\\)).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Three vertices of rectangle ABCD are shown. Find the fourth vertex and perimeter.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 348\" width=\"516\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −4 to 6; point A at (−4, −1); point B at (3, −1); point C at (3, 5); segment AB is drawn; segment BC is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −4 to 6; point A at (−4, −1); point B at (3, −1); point C at (3, 5); segment AB is drawn; segment BC is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"324\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"146\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"342\" y1=\"230\" x2=\"342\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"342\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"342\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "D(\\(−4\\), \\(5\\)), perimeter \\(13\\) units",
        "correct": false,
        "feedback": "Chose D(\\(−4\\), \\(5\\)), perimeter \\(13\\) units. Found D correctly but added only two sides, \\(7 + 6 = 13\\) units. All four sides count: \\(2 × (7 + 6) = 26\\) units.",
        "misconceptionId": "G7-INCOMPLETE:d21-A"
      },
      {
        "text": "D(\\(−4\\), \\(5\\)), perimeter \\(26\\) units",
        "correct": true,
        "feedback": "Correct. D is above A and level with C, so D is (\\(−4\\), \\(5\\)). \\(AB = 4 + 3 = 7\\) units and \\(BC = 1 + 5 = 6\\) units, so the perimeter is \\(2 × (7 + 6) = 26\\) units."
      },
      {
        "text": "D(\\(−4\\), \\(5\\)), perimeter \\(30\\) units",
        "correct": false,
        "feedback": "Chose D(\\(−4\\), \\(5\\)), perimeter \\(30\\) units. Counted grid points along the sides, \\(8\\) and \\(7\\), both ends included, then \\(2 × (8 + 7) = 30\\). The sides are the steps between vertices, \\(7\\) and \\(6\\), so the perimeter is \\(2 × (7 + 6) = 26\\) units.",
        "misconceptionId": "G7-GRIDDIST:d21-C"
      },
      {
        "text": "D(\\(5\\), \\(−4\\)), perimeter \\(26\\) units",
        "correct": false,
        "feedback": "Chose D(\\(5\\), \\(−4\\)), perimeter \\(26\\) units. The perimeter is right but the numbers of D are swapped. D is directly above A, so its first number is \\(−4\\), and level with C, so its second number is \\(5\\): D is (\\(−4\\), \\(5\\)).",
        "misconceptionId": "G7-SWAP:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers the missing vertex and the perimeter of a rectangle on a grid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d21-A",
        "description": "Chose D(\\(−4\\), \\(5\\)), perimeter \\(13\\) units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found D correctly but added only two sides, \\(7 + 6 = 13\\) units.",
        "remediation": "All four sides count: \\(2 × (7 + 6) = 26\\) units."
      },
      {
        "misconceptionId": "G7-GRIDDIST:d21-C",
        "description": "Chose D(\\(−4\\), \\(5\\)), perimeter \\(30\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted grid points along the sides, \\(8\\) and \\(7\\), both ends included, then \\(2 × (8 + 7) = 30\\).",
        "remediation": "The sides are the steps between vertices, \\(7\\) and \\(6\\), so the perimeter is \\(2 × (7 + 6) = 26\\) units."
      },
      {
        "misconceptionId": "G7-SWAP:d21-D",
        "description": "Chose D(\\(5\\), \\(−4\\)), perimeter \\(26\\) units",
        "rootCause": "Values Swapped (Order Confused) — The perimeter is right but the numbers of D are swapped.",
        "remediation": "D is directly above A, so its first number is \\(−4\\), and level with C, so its second number is \\(5\\): D is (\\(−4\\), \\(5\\))."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Turn A(\\(2\\), \\(−3\\)) \\(90^{\\circ}\\) clockwise about the midpoint of P(\\(−2\\), \\(5\\)) and Q(\\(4\\), \\(1\\)). Find A'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 404\" width=\"348\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 6 and y from −4 to 8; point P at (−2, 5); point Q at (4, 1); point A at (2, −3); segment PQ is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 6 and y from −4 to 8; point P at (−2, 5); point Q at (4, 1); point A at (2, −3); segment PQ is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"326\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,258 323,253 323,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"380\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"141\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"141\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"118\" x2=\"258\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"258\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"202\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"360\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−5\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. The midpoint is (\\(1\\), \\(3\\)); A is \\(1\\) right and \\(6\\) down from it; a quarter-turn clockwise makes that \\(6\\) left and \\(1\\) down, so A' is at (\\(−5\\), \\(2\\))."
      },
      {
        "text": "(\\(−6\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−1\\)). Turned the offset to (\\(−6\\), \\(−1\\)) and never added the midpoint back; adding (\\(1\\), \\(3\\)) gives (\\(−5\\), \\(2\\)).",
        "misconceptionId": "G7-ROTATE:d22-B"
      },
      {
        "text": "(\\(7\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(4\\)). Turned anticlockwise instead: offset (\\(1\\), \\(−6\\)) to (\\(6\\), \\(1\\)), then (\\(7\\), \\(4\\)); the turn is clockwise, giving (\\(−5\\), \\(2\\)).",
        "misconceptionId": "G7-ROTATE:d22-C"
      },
      {
        "text": "(\\(−3\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−2\\)). Turned about the origin, (\\(−3\\), \\(−2\\)), instead of about the midpoint (\\(1\\), \\(3\\)); the centre is the midpoint: (\\(−5\\), \\(2\\)).",
        "misconceptionId": "G7-ROTATE:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers a quarter-turn about a centre other than the origin; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d22-B",
        "description": "Chose (\\(−6\\), \\(−1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the offset to (\\(−6\\), \\(−1\\)) and never added the midpoint back; adding (\\(1\\), \\(3\\)) gives (\\(−5\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d22-C",
        "description": "Chose (\\(7\\), \\(4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned anticlockwise instead: offset (\\(1\\), \\(−6\\)) to (\\(6\\), \\(1\\)), then (\\(7\\), \\(4\\)); the turn is clockwise, giving (\\(−5\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d22-D",
        "description": "Chose (\\(−3\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned about the origin, (\\(−3\\), \\(−2\\)), instead of about the midpoint (\\(1\\), \\(3\\)); the centre is the midpoint: (\\(−5\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "Triangle ABC is translated by \\(\\begin{pmatrix}3\\\\4\\end{pmatrix}\\). Which statement is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point A at (−4, −1); point B at (0, −1); point C at (−4, 2); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point A at (−4, −1); point B at (0, −1); point C at (−4, 2); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"146,230 258,230 146,146\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"258\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "A'B' is parallel to AB, and C' is at (\\(−7\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose A'B' is parallel to AB, and C' is at (\\(−7\\), \\(−2\\)). Right that the sides stay parallel, but took the vector away from C (\\(−4 − 3 = −7\\) and \\(2 − 4 = −2\\)) instead of adding it; C' is (\\(−1\\), \\(6\\)).",
        "misconceptionId": "G7-OPSWAP:d23-A"
      },
      {
        "text": "A'B' is longer than AB, and C' is at (\\(−1\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose A'B' is longer than AB, and C' is at (\\(−1\\), \\(6\\)). Placed C' correctly but thought a translation makes a side longer; a translation moves every point the same way, so A'B' is the same length as AB and parallel to it.",
        "misconceptionId": "G7-TRANSLATE:d23-B"
      },
      {
        "text": "A'B' is parallel to AB, and C' is at (\\(−1\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. A translation keeps lengths, angles and directions, so A'B' is parallel to AB; C is at (\\(−4\\), \\(2\\)), so C' is (\\(−1\\), \\(6\\)), from \\(−4 + 3 = −1\\) and \\(2 + 4 = 6\\)."
      },
      {
        "text": "A'B' is parallel to AB, and C' is at (\\(0\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose A'B' is parallel to AB, and C' is at (\\(0\\), \\(5\\)). Right that the sides stay parallel, but added the top number to the second coordinate and the bottom number to the first (\\(−4 + 4 = 0\\) and \\(2 + 3 = 5\\)); the top number moves along, so C' is (\\(−1\\), \\(6\\)).",
        "misconceptionId": "G7-COORDORDER:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers what a translation keeps and what it changes; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d23-A",
        "description": "Chose A'B' is parallel to AB, and C' is at (\\(−7\\), \\(−2\\))",
        "rootCause": "Wrong Operation Substituted — Right that the sides stay parallel, but took the vector away from C (\\(−4 − 3 = −7\\) and \\(2 − 4 = −2\\)) instead of adding it; C' is (\\(−1\\), \\(6\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d23-B",
        "description": "Chose A'B' is longer than AB, and C' is at (\\(−1\\), \\(6\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Placed C' correctly but thought a translation makes a side longer; a translation moves every point the same way, so A'B' is the same length as AB and parallel to it.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-COORDORDER:d23-D",
        "description": "Chose A'B' is parallel to AB, and C' is at (\\(0\\), \\(5\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Right that the sides stay parallel, but added the top number to the second coordinate and the bottom number to the first (\\(−4 + 4 = 0\\) and \\(2 + 3 = 5\\)); the top number moves along, so C' is (\\(−1\\), \\(6\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Enlargement, centre P(\\(−3\\), \\(−2\\)): B(\\(−1\\), \\(−1\\)) maps to B'(\\(3\\), \\(1\\)), and A maps to A'(\\(0\\), \\(4\\)). Find A.",
    "options": [
      {
        "text": "(\\(1\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(2\\)). Divided the move from P by \\(3\\), (\\(3\\), \\(6\\)) divided by \\(3\\) is (\\(1\\), \\(2\\)), and did not add P(\\(−3\\), \\(−2\\)) back; A is (\\(−3 + 1\\), \\(−2 + 2\\)), which is (\\(−2\\), \\(0\\)).",
        "misconceptionId": "G7-TRANSLATE:d24-A"
      },
      {
        "text": "(\\(−4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(2\\)). Took the move from B to B', (\\(4\\), \\(2\\)), as a translation and took it away from A'; an enlargement moves each point by a different amount, so use the scale factor \\(3\\) and A is (\\(−3 + 1\\), \\(−2 + 2\\)), which is (\\(−2\\), \\(0\\)).",
        "misconceptionId": "G7-ENLARGE:d24-B"
      },
      {
        "text": "(\\(−2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(4\\)). Divided the move right, \\(3 ÷ 3 = 1\\), but not the move up, so the second number is \\(−2 + 6 = 4\\); both moves are divided, \\(6 ÷ 3 = 2\\), so A is (\\(−3 + 1\\), \\(−2 + 2\\)), which is (\\(−2\\), \\(0\\)).",
        "misconceptionId": "G7-TRANSLATE:d24-C"
      },
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. B is \\(2\\) right and \\(1\\) up from P and B' is \\(6\\) right and \\(3\\) up, so the scale factor is \\(3\\). A' is \\(3\\) right and \\(6\\) up from P; A is \\(3\\) times closer, \\(1\\) right and \\(2\\) up from P: (\\(−3 + 1\\), \\(−2 + 2\\)), which is (\\(−2\\), \\(0\\))."
      }
    ],
    "backward": "No Stage 7 source covers the original point from its image under an enlargement; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:d24-A",
        "description": "Chose (\\(1\\), \\(2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Divided the move from P by \\(3\\), (\\(3\\), \\(6\\)) divided by \\(3\\) is (\\(1\\), \\(2\\)), and did not add P(\\(−3\\), \\(−2\\)) back; A is (\\(−3 + 1\\), \\(−2 + 2\\)), which is (\\(−2\\), \\(0\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-ENLARGE:d24-B",
        "description": "Chose (\\(−4\\), \\(2\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Took the move from B to B', (\\(4\\), \\(2\\)), as a translation and took it away from A'; an enlargement moves each point by a different amount, so use the scale factor \\(3\\) and A is (\\(−3 + 1\\), \\(−2 + 2\\)), which is (\\(−2\\), \\(0\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d24-C",
        "description": "Chose (\\(−2\\), \\(4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Divided the move right, \\(3 ÷ 3 = 1\\), but not the move up, so the second number is \\(−2 + 6 = 4\\); both moves are divided, \\(6 ÷ 3 = 2\\), so A is (\\(−3 + 1\\), \\(−2 + 2\\)), which is (\\(−2\\), \\(0\\)).",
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
    "question": "Angle PQR is \\(70^{\\circ}\\), QR anticlockwise of QP. Find the bearing of R from Q.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 325.65 410.14\" width=\"325.65\" height=\"410.14\" role=\"img\" aria-label=\"A bearing diagram with points P, Q and R; leg PQ is labelled 6 km; leg QR is labelled 5 km; a north line is drawn at P and Q; the bearing of Q from P is 118°, drawn as the clockwise angle from the north line at P to PQ; the clockwise angle from the north line at Q to QR is marked x° and its size is not given. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bearing diagram with points P, Q and R; leg PQ is labelled 6 km; leg QR is labelled 5 km; a north line is drawn at P and Q; the bearing of Q from P is 118°, drawn as the clockwise angle from the north line at P to PQ; the clockwise angle from the north line at Q to QR is marked x° and its size is not given. The figure is not drawn to scale.</title>\n<line class=\"leg\" x1=\"58\" y1=\"114\" x2=\"247.13\" y2=\"214.56\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"leg\" x1=\"247.13\" y1=\"214.56\" x2=\"114.48\" y2=\"334\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"north\" x1=\"58\" y1=\"114\" x2=\"58\" y2=\"55\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 58 48 L 53.5 59 L 62.5 59 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"58\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<line class=\"north\" x1=\"247.13\" y1=\"214.56\" x2=\"247.13\" y2=\"155.56\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 247.13 148.56 L 242.63 159.56 L 251.63 159.56 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"247.13\" y=\"139.56\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<path class=\"bearing-arc\" d=\"M 58 86 A 28 28 0 0 1 82.72 127.15\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"bearing-label\" x=\"103.44\" y=\"86.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">118°</text>\n<path class=\"bearing-arc\" d=\"M 247.13 186.56 A 28 28 0 1 1 226.32 233.3\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"bearing-label\" x=\"288.45\" y=\"232.96\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x°</text>\n<text class=\"dist-label\" x=\"162.62\" y=\"145.36\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">6 km</text>\n<text class=\"dist-label\" x=\"196.48\" y=\"291.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">5 km</text>\n<circle class=\"pt\" cx=\"58\" cy=\"114\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"43.86\" y=\"128.14\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<circle class=\"pt\" cx=\"247.13\" cy=\"214.56\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"247.13\" y=\"234.56\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<circle class=\"pt\" cx=\"114.48\" cy=\"334\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"100.33\" y=\"348.14\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">R</text>\n<text class=\"scale-note\" x=\"162.83\" y=\"398.14\" text-anchor=\"middle\" font-size=\"13\" font-style=\"italic\" fill=\"#6b7280\">Not drawn to scale</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(298^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(298^{\\circ}\\). Stopped at the bearing of P from Q (\\(118^{\\circ} + 180^{\\circ} = 298^{\\circ}\\)); in the figure QR lies anticlockwise of QP, so \\(298^{\\circ} − 70^{\\circ} = 228^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r1-A"
      },
      {
        "text": "\\(070^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(070^{\\circ}\\). Used the angle PQR as the bearing; the angle is measured from the line QP \\((298^{\\circ})\\) and not from north, so the bearing is \\(298^{\\circ} − 70^{\\circ} = 228^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r1-B"
      },
      {
        "text": "\\(290^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(290^{\\circ}\\). Measured the \\(70^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 70^{\\circ} = 290^{\\circ}\\)); the angle starts at the line QP \\((298^{\\circ})\\), so QR is \\(70^{\\circ}\\) anticlockwise of that, \\(298^{\\circ} − 70^{\\circ} = 228^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r1-C"
      },
      {
        "text": "\\(228^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The bearing of P from Q is \\(118^{\\circ} + 180^{\\circ} = 298^{\\circ}\\); in the figure QR turns \\(70^{\\circ}\\) anticlockwise from QP, so \\(298^{\\circ} − 70^{\\circ} = 228^{\\circ}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a journey of two legs and its bearings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:r1-A",
        "description": "Chose \\(298^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Stopped at the bearing of P from Q (\\(118^{\\circ} + 180^{\\circ} = 298^{\\circ}\\)); in the figure QR lies anticlockwise of QP, so \\(298^{\\circ} − 70^{\\circ} = 228^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r1-B",
        "description": "Chose \\(070^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Used the angle PQR as the bearing; the angle is measured from the line QP \\((298^{\\circ})\\) and not from north, so the bearing is \\(298^{\\circ} − 70^{\\circ} = 228^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r1-C",
        "description": "Chose \\(290^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Measured the \\(70^{\\circ}\\) anticlockwise from north (\\(360^{\\circ} − 70^{\\circ} = 290^{\\circ}\\)); the angle starts at the line QP \\((298^{\\circ})\\), so QR is \\(70^{\\circ}\\) anticlockwise of that, \\(298^{\\circ} − 70^{\\circ} = 228^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Q reflects to Q'(\\(1\\), \\(6\\)) in \\(x = −2\\). Find the reflection of Q in \\(y = x\\).",
    "options": [
      {
        "text": "(\\(6\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(1\\)). Reflected Q' itself in \\(y = x\\); Q' is the image in \\(x = −2\\), not Q. Q' is \\(3\\) units right of the line, so Q is at \\(x = −2 − 3 = −5\\).",
        "misconceptionId": "G7-REFLECT:r2-A"
      },
      {
        "text": "(\\(6\\), \\(−5\\))",
        "correct": true,
        "feedback": "Correct. Q' is \\(3\\) units right of \\(x = −2\\), so Q is \\(3\\) units left: Q(\\(−5\\), \\(6\\)). The line \\(y = x\\) swaps the coordinates: (\\(6\\), \\(−5\\))."
      },
      {
        "text": "(\\(−6\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(5\\)). Found Q(\\(−5\\), \\(6\\)) and swapped with both signs changed, the rule of \\(y = −x\\); the line \\(y = x\\) changes no signs: (\\(6\\), \\(−5\\)).",
        "misconceptionId": "G7-SIGN:r2-C"
      },
      {
        "text": "(\\(6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(3\\)). Read the line as \\(x = 2\\); Q' would then be \\(1\\) unit left of it, giving Q at \\(x = 3\\). The line is \\(x = −2\\), so Q is at \\(x = −5\\) and the swap gives (\\(6\\), \\(−5\\)).",
        "misconceptionId": "G7-SWAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflection of a point in a vertical or horizontal line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:r2-A",
        "description": "Chose (\\(6\\), \\(1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected Q' itself in \\(y = x\\); Q' is the image in \\(x = −2\\), not Q.",
        "remediation": "Q' is \\(3\\) units right of the line, so Q is at \\(x = −2 − 3 = −5\\)."
      },
      {
        "misconceptionId": "G7-SIGN:r2-C",
        "description": "Chose (\\(−6\\), \\(5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Found Q(\\(−5\\), \\(6\\)) and swapped with both signs changed, the rule of \\(y = −x\\); the line \\(y = x\\) changes no signs: (\\(6\\), \\(−5\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SWAP:r2-D",
        "description": "Chose (\\(6\\), \\(3\\))",
        "rootCause": "Values Swapped (Order Confused) — Read the line as \\(x = 2\\); Q' would then be \\(1\\) unit left of it, giving Q at \\(x = 3\\).",
        "remediation": "The line is \\(x = −2\\), so Q is at \\(x = −5\\) and the swap gives (\\(6\\), \\(−5\\))."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "P, Q and R are three vertices of rectangle PQRS. Find S and the perimeter.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 320\" width=\"516\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −4 to 5; point P at (−6, 3); point Q at (−6, −2); point R at (1, −2); segment PQ is drawn; segment QR is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −4 to 5; point P at (−6, 3); point Q at (−6, −2); point R at (1, −2); segment PQ is drawn; segment QR is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"494\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,174 491,169 491,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"296\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"253\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"90\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"286\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "S(\\(1\\), \\(3\\)), perimeter \\(28\\) units",
        "correct": false,
        "feedback": "Chose S(\\(1\\), \\(3\\)), perimeter \\(28\\) units. Found S correctly but counted the grid points on the sides, \\(6\\) and \\(8\\), both ends included, then \\(2 × (6 + 8) = 28\\). A side is the number of steps between its vertices, \\(5\\) and \\(7\\), so the perimeter is \\(2 × (5 + 7) = 24\\) units.",
        "misconceptionId": "G7-GRIDDIST:r3-A"
      },
      {
        "text": "S(\\(−5\\), \\(1\\)), perimeter \\(24\\) units",
        "correct": false,
        "feedback": "Chose S(\\(−5\\), \\(1\\)), perimeter \\(24\\) units. Added the coordinates of P and R, \\(−6 + 1 = −5\\) and \\(3 + (−2) = 1\\). S takes the first number of R, \\(1\\), and the second number of P, \\(3\\): S is (\\(1\\), \\(3\\)).",
        "misconceptionId": "G7-MIDPOINT:r3-B"
      },
      {
        "text": "S(\\(1\\), \\(3\\)), perimeter \\(24\\) units",
        "correct": true,
        "feedback": "Correct. S is level with P and directly above R, so S is (\\(1\\), \\(3\\)). \\(PQ = 3 + 2 = 5\\) units and \\(QR = 6 + 1 = 7\\) units, so the perimeter is \\(2 × (5 + 7) = 24\\) units."
      },
      {
        "text": "S(\\(1\\), \\(3\\)), perimeter \\(12\\) units",
        "correct": false,
        "feedback": "Chose S(\\(1\\), \\(3\\)), perimeter \\(12\\) units. Found S correctly but subtracted the sizes for each side, \\(3 − 2 = 1\\) and \\(6 − 1 = 5\\), then \\(2 × (1 + 5) = 12\\). PQ crosses the \\(x\\)-axis and QR crosses the \\(y\\)-axis, so the sides add: \\(3 + 2 = 5\\) and \\(6 + 1 = 7\\), and the perimeter is \\(2 × (5 + 7) = 24\\) units.",
        "misconceptionId": "G7-GRIDDIST:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the missing vertex and the perimeter of a rectangle on a grid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRIDDIST:r3-A",
        "description": "Chose S(\\(1\\), \\(3\\)), perimeter \\(28\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Found S correctly but counted the grid points on the sides, \\(6\\) and \\(8\\), both ends included, then \\(2 × (6 + 8) = 28\\).",
        "remediation": "A side is the number of steps between its vertices, \\(5\\) and \\(7\\), so the perimeter is \\(2 × (5 + 7) = 24\\) units."
      },
      {
        "misconceptionId": "G7-MIDPOINT:r3-B",
        "description": "Chose S(\\(−5\\), \\(1\\)), perimeter \\(24\\) units",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates of P and R, \\(−6 + 1 = −5\\) and \\(3 + (−2) = 1\\).",
        "remediation": "S takes the first number of R, \\(1\\), and the second number of P, \\(3\\): S is (\\(1\\), \\(3\\))."
      },
      {
        "misconceptionId": "G7-GRIDDIST:r3-D",
        "description": "Chose S(\\(1\\), \\(3\\)), perimeter \\(12\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Found S correctly but subtracted the sizes for each side, \\(3 − 2 = 1\\) and \\(6 − 1 = 5\\), then \\(2 × (1 + 5) = 12\\).",
        "remediation": "PQ crosses the \\(x\\)-axis and QR crosses the \\(y\\)-axis, so the sides add: \\(3 + 2 = 5\\) and \\(6 + 1 = 7\\), and the perimeter is \\(2 × (5 + 7) = 24\\) units."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "B(\\(4\\), \\(3\\)) turns \\(90^{\\circ}\\) clockwise about the midpoint of U(\\(−4\\), \\(0\\)) and \\(V\\)(\\(2\\), \\(4\\)). Find B'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 292\" width=\"376\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 6 and y from −2 to 6; point U at (−4, 0); point V at (2, 4); point B at (4, 3); segment UV is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 6 and y from −2 to 6; point U at (−4, 0); point V at (2, 4); point B at (4, 3); segment UV is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"354\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,202 351,197 351,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"268\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"169\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"169\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"62\" y1=\"202\" x2=\"230\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-U\" cx=\"62\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">U</text>\n<circle class=\"pt\" id=\"pt-V\" cx=\"230\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">V</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"286\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"136\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(0\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. The midpoint is (\\(−1\\), \\(2\\)); B is \\(5\\) right and \\(1\\) up from it; a quarter-turn clockwise makes that \\(1\\) right and \\(5\\) down, so B' is at (\\(0\\), \\(−3\\))."
      },
      {
        "text": "(\\(−2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(7\\)). Turned anticlockwise instead: offset (\\(5\\), \\(1\\)) to (\\(−1\\), \\(5\\)), then (\\(−2\\), \\(7\\)); the turn is clockwise, giving (\\(0\\), \\(−3\\)).",
        "misconceptionId": "G7-ROTATE:r4-B"
      },
      {
        "text": "(\\(−3\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−2\\)). Added U and \\(V\\), (\\(−2\\), \\(4\\)), and did not halve it for the midpoint, then turned B about that point; the midpoint is (\\(−1\\), \\(2\\)): (\\(0\\), \\(−3\\)).",
        "misconceptionId": "G7-ROTATE:r4-C"
      },
      {
        "text": "(\\(−1\\), \\(−8\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−8\\)). Turned B about U(\\(−4\\), \\(0\\)), one end of the segment, instead of its midpoint (\\(−1\\), \\(2\\)): (\\(0\\), \\(−3\\)).",
        "misconceptionId": "G7-ROTATE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a quarter-turn about a centre other than the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:r4-B",
        "description": "Chose (\\(−2\\), \\(7\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned anticlockwise instead: offset (\\(5\\), \\(1\\)) to (\\(−1\\), \\(5\\)), then (\\(−2\\), \\(7\\)); the turn is clockwise, giving (\\(0\\), \\(−3\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:r4-C",
        "description": "Chose (\\(−3\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Added U and \\(V\\), (\\(−2\\), \\(4\\)), and did not halve it for the midpoint, then turned B about that point; the midpoint is (\\(−1\\), \\(2\\)): (\\(0\\), \\(−3\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:r4-D",
        "description": "Chose (\\(−1\\), \\(−8\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned B about U(\\(−4\\), \\(0\\)), one end of the segment, instead of its midpoint (\\(−1\\), \\(2\\)): (\\(0\\), \\(−3\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "Triangle PQR is translated by \\(\\begin{pmatrix}−2\\\\−3\\end{pmatrix}\\). Which statement is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point P at (−3, −1); point Q at (3, −1); point R at (3, 2); the object shape with vertices P, Q, R is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point P at (−3, −1); point Q at (3, −1); point R at (3, 2); the object shape with vertices P, Q, R is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"174,230 342,230 342,146\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"174\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"342\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"342\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "P'Q' is parallel to PQ, and R' is at (\\(1\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. A translation keeps lengths, angles and directions, so P'Q' is parallel to PQ; R is at (\\(3\\), \\(2\\)), so R' is (\\(1\\), \\(−1\\)), from \\(3 + (−2) = 1\\) and \\(2 + (−3) = −1\\)."
      },
      {
        "text": "P'Q' is parallel to PQ, and R' is at (\\(1\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose P'Q' is parallel to PQ, and R' is at (\\(1\\), \\(2\\)). Right that the sides stay parallel, but moved R left and forgot the move down, leaving the second coordinate at \\(2\\); the bottom number \\(−3\\) gives \\(2 + (−3) = −1\\), so R' is (\\(1\\), \\(−1\\)).",
        "misconceptionId": "G7-TRANSLATE:r5-B"
      },
      {
        "text": "P'Q' is perpendicular to PQ, and R' is at (\\(1\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose P'Q' is perpendicular to PQ, and R' is at (\\(1\\), \\(−1\\)). Placed R' correctly but thought a translation turns a side; a translation moves every point the same way, so P'Q' stays parallel to PQ.",
        "misconceptionId": "G7-ROTATE:r5-C"
      },
      {
        "text": "P'Q' is parallel to PQ, and R' is at (\\(1\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose P'Q' is parallel to PQ, and R' is at (\\(1\\), \\(−4\\)). Right that the sides stay parallel, but gave the image of Q instead of R (\\(3 + (−2) = 1\\) and \\(−1 + (−3) = −4\\)); R is at (\\(3\\), \\(2\\)), so R' is (\\(1\\), \\(−1\\)).",
        "misconceptionId": "G7-REFLECT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for what a translation keeps and what it changes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:r5-B",
        "description": "Chose P'Q' is parallel to PQ, and R' is at (\\(1\\), \\(2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Right that the sides stay parallel, but moved R left and forgot the move down, leaving the second coordinate at \\(2\\); the bottom number \\(−3\\) gives \\(2 + (−3) = −1\\), so R' is (\\(1\\), \\(−1\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-ROTATE:r5-C",
        "description": "Chose P'Q' is perpendicular to PQ, and R' is at (\\(1\\), \\(−1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Placed R' correctly but thought a translation turns a side; a translation moves every point the same way, so P'Q' stays parallel to PQ.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-REFLECT:r5-D",
        "description": "Chose P'Q' is parallel to PQ, and R' is at (\\(1\\), \\(−4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Right that the sides stay parallel, but gave the image of Q instead of R (\\(3 + (−2) = 1\\) and \\(−1 + (−3) = −4\\)); R is at (\\(3\\), \\(2\\)), so R' is (\\(1\\), \\(−1\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Tile enlargement from Q(\\(−4\\), \\(−2\\)): B(\\(−2\\), \\(1\\)) maps to B'(\\(0\\), \\(4\\)), and A to A'(\\(2\\), \\(0\\)). Find A.",
    "options": [
      {
        "text": "(\\(−3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(1\\)). Swapped the two numbers of the halved move, (\\(1\\), \\(3\\)) instead of (\\(3\\), \\(1\\)); A is (\\(−4 + 3\\), \\(−2 + 1\\)), which is (\\(−1\\), \\(−1\\)).",
        "misconceptionId": "G7-TRANSLATE:r6-A"
      },
      {
        "text": "(\\(−1\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. B is \\(2\\) right and \\(3\\) up from Q and B' is \\(4\\) right and \\(6\\) up, so the scale factor is \\(2\\). A' is \\(6\\) right and \\(2\\) up from Q; A is \\(2\\) times closer, \\(3\\) right and \\(1\\) up from Q: (\\(−4 + 3\\), \\(−2 + 1\\)), which is (\\(−1\\), \\(−1\\))."
      },
      {
        "text": "(\\(1\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(0\\)). Halved the numbers of A' as if the centre were the origin, \\(2 ÷ 2 = 1\\) and \\(0 ÷ 2 = 0\\); the centre is Q(\\(−4\\), \\(−2\\)), so halve the move from Q instead.",
        "misconceptionId": "G7-TRANSLATE:r6-C"
      },
      {
        "text": "(\\(8\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(2\\)). Doubled the move from Q, \\(2 × 6 = 12\\) and \\(2 × 2 = 4\\), which enlarges A' further; A lies between Q and A', so halve the move, and A is (\\(−4 + 3\\), \\(−2 + 1\\)), which is (\\(−1\\), \\(−1\\)), not (\\(−4 + 12\\), \\(−2 + 4\\)).",
        "misconceptionId": "G7-ENLARGE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the original point from its image under an enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:r6-A",
        "description": "Chose (\\(−3\\), \\(1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Swapped the two numbers of the halved move, (\\(1\\), \\(3\\)) instead of (\\(3\\), \\(1\\)); A is (\\(−4 + 3\\), \\(−2 + 1\\)), which is (\\(−1\\), \\(−1\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r6-C",
        "description": "Chose (\\(1\\), \\(0\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Halved the numbers of A' as if the centre were the origin, \\(2 ÷ 2 = 1\\) and \\(0 ÷ 2 = 0\\); the centre is Q(\\(−4\\), \\(−2\\)), so halve the move from Q instead.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-ENLARGE:r6-D",
        "description": "Chose (\\(8\\), \\(2\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Doubled the move from Q, \\(2 × 6 = 12\\) and \\(2 × 2 = 4\\), which enlarges A' further; A lies between Q and A', so halve the move, and A is (\\(−4 + 3\\), \\(−2 + 1\\)), which is (\\(−1\\), \\(−1\\)), not (\\(−4 + 12\\), \\(−2 + 4\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "Find angle PQR.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 318 344.49\" width=\"318\" height=\"344.49\" role=\"img\" aria-label=\"A bearing diagram with points P, Q and R; leg PQ is labelled 5 km; leg QR is labelled 6 km; a north line is drawn at P and Q; the bearing of Q from P is 070°, drawn as the clockwise angle from the north line at P to PQ; the bearing of R from Q is 150°, drawn as the clockwise angle from the north line at Q to QR. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bearing diagram with points P, Q and R; leg PQ is labelled 5 km; leg QR is labelled 6 km; a north line is drawn at P and Q; the bearing of Q from P is 070°, drawn as the clockwise angle from the north line at P to PQ; the bearing of R from Q is 150°, drawn as the clockwise angle from the north line at Q to QR. The figure is not drawn to scale.</title>\n<line class=\"leg\" x1=\"58\" y1=\"162.87\" x2=\"192.27\" y2=\"114\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"leg\" x1=\"192.27\" y1=\"114\" x2=\"278\" y2=\"262.49\" stroke=\"#4b3317\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<line class=\"north\" x1=\"58\" y1=\"162.87\" x2=\"58\" y2=\"103.87\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 58 96.87 L 53.5 107.87 L 62.5 107.87 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"58\" y=\"87.87\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<line class=\"north\" x1=\"192.27\" y1=\"114\" x2=\"192.27\" y2=\"55\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<path class=\"north-head\" d=\"M 192.27 48 L 187.77 59 L 196.77 59 Z\" fill=\"#6b7280\"/>\n<text class=\"north-label\" x=\"192.27\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" font-weight=\"bold\" fill=\"#6b7280\">N</text>\n<path class=\"bearing-arc\" d=\"M 58 134.87 A 28 28 0 0 1 84.31 153.29\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"bearing-label\" x=\"87.44\" y=\"120.83\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">070°</text>\n<path class=\"bearing-arc\" d=\"M 192.27 86 A 28 28 0 0 1 206.27 138.25\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"bearing-label\" x=\"242.88\" y=\"100.44\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">150°</text>\n<text class=\"dist-label\" x=\"137.13\" y=\"112.91\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">5 km</text>\n<text class=\"dist-label\" x=\"256.42\" y=\"175.96\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" fill=\"#1f2937\">6 km</text>\n<circle class=\"pt\" cx=\"58\" cy=\"162.87\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"43.86\" y=\"177.01\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<circle class=\"pt\" cx=\"192.27\" cy=\"114\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"178.13\" y=\"99.86\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<circle class=\"pt\" cx=\"278\" cy=\"262.49\" r=\"3.8\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"278\" y=\"282.49\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">R</text>\n<text class=\"scale-note\" x=\"159\" y=\"332.49\" text-anchor=\"middle\" font-size=\"13\" font-style=\"italic\" fill=\"#6b7280\">Not drawn to scale</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(80^{\\circ}\\). Took the difference of the two bearings (\\(150^{\\circ} − 70^{\\circ} = 80^{\\circ}\\)); the angle at Q lies between QP \\((250^{\\circ})\\) and QR \\((150^{\\circ})\\), so \\(250^{\\circ} − 150^{\\circ} = 100^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r7-A"
      },
      {
        "text": "\\(260^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(260^{\\circ}\\). Added \\(180^{\\circ}\\) to the difference of the bearings (\\(180^{\\circ} + 80^{\\circ} = 260^{\\circ}\\)); the angle uses the way back to P, \\(070^{\\circ} + 180^{\\circ} = 250^{\\circ}\\), and the leg to R on \\(150^{\\circ}\\), so \\(250^{\\circ} − 150^{\\circ} = 100^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r7-B"
      },
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The bearing of P from Q is \\(070^{\\circ} + 180^{\\circ} = 250^{\\circ}\\); the leg to R is on \\(150^{\\circ}\\), so angle PQR is \\(250^{\\circ} − 150^{\\circ} = 100^{\\circ}\\)."
      },
      {
        "text": "\\(150^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(150^{\\circ}\\). Gave the bearing of R from Q as the angle; the angle lies between QP and QR, so it is \\(250^{\\circ} − 150^{\\circ} = 100^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the angle between two bearings or a turn.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BEARING:r7-A",
        "description": "Chose \\(80^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Took the difference of the two bearings (\\(150^{\\circ} − 70^{\\circ} = 80^{\\circ}\\)); the angle at Q lies between QP \\((250^{\\circ})\\) and QR \\((150^{\\circ})\\), so \\(250^{\\circ} − 150^{\\circ} = 100^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r7-B",
        "description": "Chose \\(260^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Added \\(180^{\\circ}\\) to the difference of the bearings (\\(180^{\\circ} + 80^{\\circ} = 260^{\\circ}\\)); the angle uses the way back to P, \\(070^{\\circ} + 180^{\\circ} = 250^{\\circ}\\), and the leg to R on \\(150^{\\circ}\\), so \\(250^{\\circ} − 150^{\\circ} = 100^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      },
      {
        "misconceptionId": "G7-BEARING:r7-D",
        "description": "Chose \\(150^{\\circ}\\)",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Gave the bearing of R from Q as the angle; the angle lies between QP and QR, so it is \\(250^{\\circ} − 150^{\\circ} = 100^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "A(\\(−5\\), \\(2\\)) goes to A'(\\(1\\), \\(2\\)). Check C(\\(−1\\), \\(−4\\)). Which step is first wrong, if any? Step 1: The mirror is halfway between \\(−5\\) and \\(1\\), which is \\(x = −2\\). Step 2: C is \\(1\\) unit right of \\(x = −2\\), so C' is \\(1\\) unit left: \\(x = −2 − 1 = −3\\). Step 3: The \\(y\\)-coordinate stays \\(−4\\), so C'(\\(−3\\), \\(−4\\)).",
    "options": [
      {
        "text": "Step 1: The mirror is halfway between \\(−5\\) and \\(1\\), which is \\(x = −2\\)",
        "correct": false,
        "feedback": "Chose Step 1: The mirror is halfway between \\(−5\\) and \\(1\\), which is \\(x = −2\\). Expected the mirror at the sum of the two numbers, \\(x = −5 + 1 = −4\\), with no halving; halfway is the average, \\((−5 + 1) ÷ 2 = −2\\), so Step 1 stands.",
        "misconceptionId": "G7-STEP:r8-A"
      },
      {
        "text": "Step 2: C is \\(1\\) unit right of \\(x = −2\\), so C' is \\(1\\) unit left: \\(x = −2 − 1 = −3\\)",
        "correct": false,
        "feedback": "Chose Step 2: C is \\(1\\) unit right of \\(x = −2\\), so C' is \\(1\\) unit left: \\(x = −2 − 1 = −3\\). Thought C' is only \\(1\\) unit from C and so lands on the mirror, \\(x = −2\\); the image is \\(1\\) unit beyond the line, at \\(x = −3\\), so Step 2 is right.",
        "misconceptionId": "G7-STEP:r8-B"
      },
      {
        "text": "Step 3: The \\(y\\)-coordinate stays \\(−4\\), so C'(\\(−3\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose Step 3: The \\(y\\)-coordinate stays \\(−4\\), so C'(\\(−3\\), \\(−4\\)). Expected every coordinate to flip and wanted \\(y = 4\\); a vertical mirror leaves the height alone, so \\(y\\) stays \\(−4\\) and Step 3 is right.",
        "misconceptionId": "G7-STEP:r8-C"
      },
      {
        "text": "No step is wrong: C'(\\(−3\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. The mirror is halfway between \\(−5\\) and \\(1\\), at \\(x = −2\\); C is \\(1\\) unit right of it, so C' is \\(1\\) unit left: \\(x = −2 − 1 = −3\\), and \\(y\\) stays \\(−4\\). Every step is right: C'(\\(−3\\), \\(−4\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a reflection working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r8-A",
        "description": "Chose Step 1: The mirror is halfway between \\(−5\\) and \\(1\\), which is \\(x = −2\\)",
        "rootCause": "Error Location Misidentified — Expected the mirror at the sum of the two numbers, \\(x = −5 + 1 = −4\\), with no halving; halfway is the average, \\((−5 + 1) ÷ 2 = −2\\), so Step 1 stands.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r8-B",
        "description": "Chose Step 2: C is \\(1\\) unit right of \\(x = −2\\), so C' is \\(1\\) unit left: \\(x = −2 − 1 = −3\\)",
        "rootCause": "Error Location Misidentified — Thought C' is only \\(1\\) unit from C and so lands on the mirror, \\(x = −2\\); the image is \\(1\\) unit beyond the line, at \\(x = −3\\), so Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r8-C",
        "description": "Chose Step 3: The \\(y\\)-coordinate stays \\(−4\\), so C'(\\(−3\\), \\(−4\\))",
        "rootCause": "Error Location Misidentified — Expected every coordinate to flip and wanted \\(y = 4\\); a vertical mirror leaves the height alone, so \\(y\\) stays \\(−4\\) and Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "N(\\(−2\\), \\(1\\)) is the midpoint of PQ, with P at (\\(−2\\), \\(−5\\)). Find the length of PQ.",
    "options": [
      {
        "text": "\\(12\\) units",
        "correct": true,
        "feedback": "Correct. The first number of Q is \\(2 × (−2) − (−2) = −2\\) and the second is \\(2 × 1 − (−5) = 7\\), so Q is (\\(−2\\), \\(7\\)). P and Q are on opposite sides of the \\(x\\)-axis, so \\(PQ = 5 + 7 = 12\\) units."
      },
      {
        "text": "\\(6\\) units",
        "correct": false,
        "feedback": "Chose \\(6\\) units. Found only the distance from P to N, \\(5 + 1 = 6\\) units, which is half of PQ. Q is as far beyond N again, so \\(PQ = 2 × 6 = 12\\) units.",
        "misconceptionId": "G7-GRIDDIST:r9-B"
      },
      {
        "text": "\\(2\\) units",
        "correct": false,
        "feedback": "Chose \\(2\\) units. Added P to the doubled midpoint instead of subtracting it, \\(2 × 1 + (−5) = −3\\), so Q came out as (\\(−2\\), \\(−3\\)). The other end is \\(2 × 1 − (−5) = 7\\), so Q is (\\(−2\\), \\(7\\)) and \\(PQ = 5 + 7 = 12\\) units.",
        "misconceptionId": "G7-OPSWAP:r9-C"
      },
      {
        "text": "\\(13\\) units",
        "correct": false,
        "feedback": "Chose \\(13\\) units. Counted the grid points from P to Q, both ends included, which is \\(13\\) points. The length counts the steps: \\(5 + 7 = 12\\) units.",
        "misconceptionId": "G7-GRIDDIST:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the other end of a segment from one end and its midpoint, then a distance.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRIDDIST:r9-B",
        "description": "Chose \\(6\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Found only the distance from P to N, \\(5 + 1 = 6\\) units, which is half of PQ.",
        "remediation": "Q is as far beyond N again, so \\(PQ = 2 × 6 = 12\\) units."
      },
      {
        "misconceptionId": "G7-OPSWAP:r9-C",
        "description": "Chose \\(2\\) units",
        "rootCause": "Wrong Operation Substituted — Added P to the doubled midpoint instead of subtracting it, \\(2 × 1 + (−5) = −3\\), so Q came out as (\\(−2\\), \\(−3\\)).",
        "remediation": "The other end is \\(2 × 1 − (−5) = 7\\), so Q is (\\(−2\\), \\(7\\)) and \\(PQ = 5 + 7 = 12\\) units."
      },
      {
        "misconceptionId": "G7-GRIDDIST:r9-D",
        "description": "Chose \\(13\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the grid points from P to Q, both ends included, which is \\(13\\) points.",
        "remediation": "The length counts the steps: \\(5 + 7 = 12\\) units."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Triangle ABC turns about Q onto A'B'C'. Find F' under the same turn.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 320\" width=\"376\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 5 and y from −4 to 5; point A at (2, 1); point B at (2, 4); point C at (4, 1); point A prime at (−2, −1); point B prime at (−5, −1); point C prime at (−2, 1); point Q at (1, −2); point F at (3, −3); the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 5 and y from −4 to 5; point A at (2, 1); point B at (2, 4); point C at (4, 1); point A prime at (−2, −1); point B prime at (−5, −1); point C prime at (−2, 1); point Q at (1, −2); point F at (3, −3); the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"258,146 258,62 314,146\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"146,202 62,202 146,146\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"354\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,174 351,169 351,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"296\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"197\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"258\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"164\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"258\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"258\" y=\"51\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"314\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"323\" y=\"151\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"146\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"224\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"62\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"53\" y=\"207\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C'\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"230\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-F\" cx=\"286\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"295\" y=\"263\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">F</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(0\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−4\\)). Read the turn as clockwise; A moves from above Q to the left of it, which is anticlockwise, and anticlockwise takes F to (\\(2\\), \\(0\\)).",
        "misconceptionId": "G7-ROTATE:r10-A"
      },
      {
        "text": "(\\(−1\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−5\\)). Moved F by the step from A to A', (\\(−4\\), \\(−2\\)), as if the shape slid; a turn is about Q, giving (\\(2\\), \\(0\\)).",
        "misconceptionId": "G7-ROTATE:r10-B"
      },
      {
        "text": "(\\(2\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. Q is at (\\(1\\), \\(−2\\)); A is \\(1\\) right and \\(3\\) up from Q and A' is \\(3\\) left and \\(1\\) up, a \\(90^{\\circ}\\) anticlockwise turn. F is \\(2\\) right and \\(1\\) down from Q, so F' is \\(1\\) right and \\(2\\) up from Q, at (\\(2\\), \\(0\\))."
      },
      {
        "text": "(\\(0\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(0\\)). Swapped the numbers of the offset and kept the signs, (\\(−1\\), \\(2\\)), then added Q; an anticlockwise quarter-turn also changes one sign, giving (\\(2\\), \\(0\\)).",
        "misconceptionId": "G7-ROTATE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the amount and direction of a turn from a figure.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:r10-A",
        "description": "Chose (\\(0\\), \\(−4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Read the turn as clockwise; A moves from above Q to the left of it, which is anticlockwise, and anticlockwise takes F to (\\(2\\), \\(0\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:r10-B",
        "description": "Chose (\\(−1\\), \\(−5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Moved F by the step from A to A', (\\(−4\\), \\(−2\\)), as if the shape slid; a turn is about Q, giving (\\(2\\), \\(0\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:r10-D",
        "description": "Chose (\\(0\\), \\(0\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the numbers of the offset and kept the signs, (\\(−1\\), \\(2\\)), then added Q; an anticlockwise quarter-turn also changes one sign, giving (\\(2\\), \\(0\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "P(\\(3\\), \\(−1\\)) slides to P'(\\(−2\\), \\(2\\)). First wrong step in finding the image of Q(\\(1\\), \\(−3\\))? Step 1: First number of the vector: \\(−2 − 3 = −5\\). Step 2: Second number of the vector: \\(2 − 1 = 1\\). Step 3: Add \\(\\begin{pmatrix}−5\\\\1\\end{pmatrix}\\) to Q: Q' is at (\\(−4\\), \\(−2\\)).",
    "options": [
      {
        "text": "Step 1: first number of the vector, \\(−2 − 3 = −5\\)",
        "correct": false,
        "feedback": "Chose Step 1: first number of the vector, \\(−2 − 3 = −5\\). Thought the vector is the object minus the image, \\(3 − (−2) = 5\\); the vector is where P' is compared with P, so \\(−5\\) is right and the slip is later.",
        "misconceptionId": "G7-REFLECT:r11-A"
      },
      {
        "text": "Step 2: second number of the vector, \\(2 − 1 = 1\\)",
        "correct": true,
        "feedback": "Correct. The second number is the change from P to P', \\(2 − (−1) = 3\\), not \\(2 − 1 = 1\\); Step 2 dropped the minus sign on \\(−1\\) and is the first line that goes wrong."
      },
      {
        "text": "Step 3: add \\(\\begin{pmatrix}−5\\\\1\\end{pmatrix}\\) to Q, Q' is at (\\(−4\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose Step 3: add \\(\\begin{pmatrix}−5\\\\1\\end{pmatrix}\\) to Q, Q' is at (\\(−4\\), \\(−2\\)). Thought an image is found by taking the vector away from Q; the image is Q plus the vector, so the rule in Step 3 is fine and the wrong number came from Step 2.",
        "misconceptionId": "G7-STEP:r11-C"
      },
      {
        "text": "No step is wrong: both numbers are the image minus the object",
        "correct": false,
        "feedback": "Chose No step is wrong: both numbers are the image minus the object. Both lines name that rule, but Step 2 computes \\(2 − 1\\) and not \\(2 − (−1) = 3\\); the vector is \\(\\begin{pmatrix}−5\\\\3\\end{pmatrix}\\), so Step 2 is wrong.",
        "misconceptionId": "G7-STEP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a translation working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:r11-A",
        "description": "Chose Step 1: first number of the vector, \\(−2 − 3 = −5\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Thought the vector is the object minus the image, \\(3 − (−2) = 5\\); the vector is where P' is compared with P, so \\(−5\\) is right and the slip is later.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-STEP:r11-C",
        "description": "Chose Step 3: add \\(\\begin{pmatrix}−5\\\\1\\end{pmatrix}\\) to Q, Q' is at (\\(−4\\), \\(−2\\))",
        "rootCause": "Error Location Misidentified — Thought an image is found by taking the vector away from Q; the image is Q plus the vector, so the rule in Step 3 is fine and the wrong number came from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r11-D",
        "description": "Chose No step is wrong: both numbers are the image minus the object",
        "rootCause": "Error Location Misidentified — Both lines name that rule, but Step 2 computes \\(2 − 1\\) and not \\(2 − (−1) = 3\\); the vector is \\(\\begin{pmatrix}−5\\\\3\\end{pmatrix}\\), so Step 2 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Triangle ABC becomes A'B'C' by enlargement (dashed lines). Find D' for the point D.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 348\" width=\"404\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 8 and y from −2 to 8; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point D is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a dashed construction line is drawn from a centre through a point and its image; a dashed construction line is drawn from a centre through a point and its image.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 8 and y from −2 to 8; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point D is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; point C prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn; a dashed construction line is drawn from a centre through a point and its image; a dashed construction line is drawn from a centre through a point and its image.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"90,258 118,258 90,230\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"146,202 230,202 146,118\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"324\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"141\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"ray\" x1=\"62\" y1=\"286\" x2=\"146\" y2=\"202\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<line class=\"ray\" x1=\"62\" y1=\"286\" x2=\"230\" y2=\"202\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"250\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"118\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"122\" y=\"249\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"222\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"146\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"222\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"146\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"230\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C'\" cx=\"146\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(0\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(3\\)). Tripled the numbers of D(\\(0\\), \\(1\\)) as if the centre were the origin; the centre is where the dashed lines start, (\\(−3\\), \\(−1\\)).",
        "misconceptionId": "G7-OTHER:r12-A"
      },
      {
        "text": "(\\(3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(4\\)). Added the scale factor \\(3\\) to each number of the move from the centre, (\\(3 + 3\\), \\(2 + 3\\)), which is (\\(6\\), \\(5\\)), and so got D' as (\\(−3 + 6\\), \\(−1 + 5\\)), which is (\\(3\\), \\(4\\)); the move is multiplied, \\(3\\) times \\(3\\) is \\(9\\) and \\(3\\) times \\(2\\) is \\(6\\), so D' is (\\(−3 + 9\\), \\(−1 + 6\\)), which is (\\(6\\), \\(5\\)).",
        "misconceptionId": "G7-ENLARGE:r12-B"
      },
      {
        "text": "(\\(3\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(3\\)). Doubled the move from the centre, (\\(−3 + 6\\), \\(−1 + 4\\)), which is (\\(3\\), \\(3\\)); A'B' is \\(3\\) long against \\(1\\) for AB, so the scale factor is \\(3\\) and D' is (\\(−3 + 9\\), \\(−1 + 6\\)), which is (\\(6\\), \\(5\\)).",
        "misconceptionId": "G7-ENLARGE:r12-C"
      },
      {
        "text": "(\\(6\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. The dashed lines start at the centre (\\(−3\\), \\(−1\\)), and A'B' is \\(3\\) long against \\(1\\) for AB, so the scale factor is \\(3\\). D is \\(3\\) right and \\(2\\) up from the centre, so D' is \\(9\\) right and \\(6\\) up: (\\(−3 + 9\\), \\(−1 + 6\\)), which is (\\(6\\), \\(5\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the image of a point found from the centre and scale factor read off a picture.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r12-A",
        "description": "Chose (\\(0\\), \\(3\\))",
        "rootCause": "Not Yet Grouped (Grade 7) — Tripled the numbers of D(\\(0\\), \\(1\\)) as if the centre were the origin; the centre is where the dashed lines start, (\\(−3\\), \\(−1\\)).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-ENLARGE:r12-B",
        "description": "Chose (\\(3\\), \\(4\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the scale factor \\(3\\) to each number of the move from the centre, (\\(3 + 3\\), \\(2 + 3\\)), which is (\\(6\\), \\(5\\)), and so got D' as (\\(−3 + 6\\), \\(−1 + 5\\)), which is (\\(3\\), \\(4\\)); the move is multiplied, \\(3\\) times \\(3\\) is \\(9\\) and \\(3\\) times \\(2\\) is \\(6\\), so D' is (\\(−3 + 9\\), \\(−1 + 6\\)), which is (\\(6\\), \\(5\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-ENLARGE:r12-C",
        "description": "Chose (\\(3\\), \\(3\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Doubled the move from the centre, (\\(−3 + 6\\), \\(−1 + 4\\)), which is (\\(3\\), \\(3\\)); A'B' is \\(3\\) long against \\(1\\) for AB, so the scale factor is \\(3\\) and D' is (\\(−3 + 9\\), \\(−1 + 6\\)), which is (\\(6\\), \\(5\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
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
  title: "Bearings and Transformations — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Bearings, midpoint and distance on a grid, translation by a vector, reflection, rotation, and enlargement — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an image to the point, the vector, the line or the centre that made it, joining two ideas in one question, and choosing the working that fits. Many join two, so write your working before you choose. It is untimed. In this chapter points, corners and shapes are named with capital letters, and A' (read A prime) is the image of the point A after a transformation. A point is written as a pair of numbers in brackets, such as (3, −2). The letters x and y are used only for a general point (x, y) and in the equation of a mirror line, such as x = 3 or y = −x. In a bearing picture, x° marks an angle to be found. A column vector such as ⟨3, −2⟩ means 3 right and 2 down. A bearing is written with three figures and a degree sign, such as 045°. A distance on a map is written with its unit (cm or km), and a distance on a grid in units. Where a rule or a scale is needed, the question gives it. Some questions show a picture. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
