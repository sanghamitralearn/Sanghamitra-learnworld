// Bearings and Transformations — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-bearings-transformations-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch10BearingsTransformationsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-10-bearings-transformations";
const CHAPTER_NAME = "Bearings and Transformations";
const LEVEL = 4;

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
    "tier": "H",
    "question": "\\(1\\) cm represents \\(10\\) km. From camp H, Nita walks \\(3\\) cm on \\(070^{\\circ}\\) and Ravi \\(2\\) cm on \\(250^{\\circ}\\). How far apart are they?",
    "options": [
      {
        "text": "\\(50\\) km",
        "correct": true,
        "feedback": "Correct. \\(250^{\\circ}\\) is \\(070^{\\circ} + 180^{\\circ}\\), the opposite direction, so H lies between them and the gap is \\(3 + 2 = 5\\) cm; each cm stands for \\(10\\) km, so \\(5 × 10 = 50\\) km."
      },
      {
        "text": "\\(10\\) km",
        "correct": false,
        "feedback": "Chose \\(10\\) km. Put both walkers on the same side of H, so the gap is \\(3 − 2 = 1\\) cm and \\(1 × 10 = 10\\) km; \\(250^{\\circ}\\) is \\(070^{\\circ} + 180^{\\circ}\\), the opposite side, so the gap is \\(3 + 2 = 5\\) cm and \\(5 × 10 = 50\\) km.",
        "misconceptionId": "G7-MAPSCALE:w1-B"
      },
      {
        "text": "\\(30\\) km",
        "correct": false,
        "feedback": "Chose \\(30\\) km. Scaled only Nita's \\(3\\) cm \\((3 × 10 = 30)\\) and left out Ravi's \\(2\\) cm; the gap runs through H, \\(3 + 2 = 5\\) cm, and \\(5 × 10 = 50\\) km.",
        "misconceptionId": "G7-MAPSCALE:w1-C"
      },
      {
        "text": "\\(5\\) km",
        "correct": false,
        "feedback": "Chose \\(5\\) km. Added the two lengths \\((3 + 2 = 5)\\) and wrote km without using the scale; each cm stands for \\(10\\) km, so \\(5 × 10 = 50\\) km.",
        "misconceptionId": "G7-MAPSCALE:w1-D"
      }
    ],
    "retryHint": "Check whether the two bearings point opposite ways, then add the map lengths and use the scale.",
    "backward": "Reading a map scale, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MAPSCALE:w1-B",
        "description": "Chose \\(10\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Put both walkers on the same side of H, so the gap is \\(3 − 2 = 1\\) cm and \\(1 × 10 = 10\\) km; \\(250^{\\circ}\\) is \\(070^{\\circ} + 180^{\\circ}\\), the opposite side, so the gap is \\(3 + 2 = 5\\) cm and \\(5 × 10 = 50\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:w1-C",
        "description": "Chose \\(30\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Scaled only Nita's \\(3\\) cm \\((3 × 10 = 30)\\) and left out Ravi's \\(2\\) cm; the gap runs through H, \\(3 + 2 = 5\\) cm, and \\(5 × 10 = 50\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:w1-D",
        "description": "Chose \\(5\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Added the two lengths \\((3 + 2 = 5)\\) and wrote km without using the scale; each cm stands for \\(10\\) km, so \\(5 × 10 = 50\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "tier": "H",
    "question": "A'(\\(−3\\), \\(−2\\)) is A(\\(−3\\), \\(4\\)) reflected. Find the reflection of the midpoint of A and C(\\(5\\), \\(0\\)).",
    "options": [
      {
        "text": "(\\(1\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(2\\)). Found the midpoint M(\\(1\\), \\(2\\)) and stopped; the mirror is \\(y = 1\\), so M is \\(1\\) unit above it and M' is \\(1\\) unit below: \\(1 − 1 = 0\\).",
        "misconceptionId": "G7-REFLECT:w2-A"
      },
      {
        "text": "(\\(1\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. The mirror is halfway between \\(y = 4\\) and \\(y = −2\\), at \\(y = 1\\). The midpoint of A(\\(−3\\), \\(4\\)) and C(\\(5\\), \\(0\\)) is M(\\(1\\), \\(2\\)), \\(1\\) unit above the mirror, so M' is \\(1\\) unit below: \\(1 − 1 = 0\\), and \\(x\\) stays \\(1\\)."
      },
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(2\\)). Reflected C(\\(5\\), \\(0\\)) instead of the midpoint: C is \\(1\\) unit below \\(y = 1\\), so C' is at \\(y = 2\\); M is \\(1\\) unit above the mirror, so M' is at \\(y = 0\\).",
        "misconceptionId": "G7-REFLECT:w2-C"
      },
      {
        "text": "(\\(1\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−4\\)). Moved M(\\(1\\), \\(2\\)) by the same \\(6\\) units down that takes A to A' \\((2 − 6 = −4)\\); a reflection turns M over the mirror, it does not slide it.",
        "misconceptionId": "G7-REFLECT:w2-D"
      }
    ],
    "retryHint": "Find the midpoint first, then the mirror line halfway between A and A'; go the same distance on the other side.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:w2-A",
        "description": "Chose (\\(1\\), \\(2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found the midpoint M(\\(1\\), \\(2\\)) and stopped; the mirror is \\(y = 1\\), so M is \\(1\\) unit above it and M' is \\(1\\) unit below: \\(1 − 1 = 0\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:w2-C",
        "description": "Chose (\\(5\\), \\(2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected C(\\(5\\), \\(0\\)) instead of the midpoint: C is \\(1\\) unit below \\(y = 1\\), so C' is at \\(y = 2\\); M is \\(1\\) unit above the mirror, so M' is at \\(y = 0\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-REFLECT:w2-D",
        "description": "Chose (\\(1\\), \\(−4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Moved M(\\(1\\), \\(2\\)) by the same \\(6\\) units down that takes A to A' \\((2 − 6 = −4)\\); a reflection turns M over the mirror, it does not slide it.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "tier": "H",
    "question": "A wire joins P(\\(−8\\), \\(−3\\)) and Q(\\(2\\), \\(7\\)). How far is its midpoint from the \\(y\\)-axis?",
    "options": [
      {
        "text": "\\(6\\) units",
        "correct": false,
        "feedback": "Chose \\(6\\) units. Did not halve the first sum, \\(−8 + 2 = −6\\). The midpoint has first number \\(−6 ÷ 2 = −3\\), so it is \\(3\\) units from the \\(y\\)-axis.",
        "misconceptionId": "G7-MIDPOINT:w3-A"
      },
      {
        "text": "\\(2\\) units",
        "correct": false,
        "feedback": "Chose \\(2\\) units. Found the midpoint (\\(−3\\), \\(2\\)) but measured from the \\(x\\)-axis, using the second number. The distance from the \\(y\\)-axis is the size of the first number, \\(3\\) units.",
        "misconceptionId": "G7-REFLECT:w3-B"
      },
      {
        "text": "\\(3\\) units",
        "correct": true,
        "feedback": "Correct. The first number is \\((−8 + 2) ÷ 2 = −3\\) and the second is \\((−3 + 7) ÷ 2 = 2\\), so the midpoint is (\\(−3\\), \\(2\\)), which is \\(3\\) units left of the \\(y\\)-axis."
      },
      {
        "text": "\\(5\\) units",
        "correct": false,
        "feedback": "Chose \\(5\\) units. Subtracted the first numbers, \\(2 − (−8) = 10\\), and halved it to get \\(5\\). A midpoint adds: \\((−8 + 2) ÷ 2 = −3\\), so it is \\(3\\) units from the \\(y\\)-axis.",
        "misconceptionId": "G7-MIDPOINT:w3-D"
      }
    ],
    "retryHint": "Find the midpoint first, then ask which number of the midpoint is its distance from the \\(y\\)-axis.",
    "backward": "No Stage 7 source covers the distance of a midpoint from an axis; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIDPOINT:w3-A",
        "description": "Chose \\(6\\) units",
        "rootCause": "Midpoint Not Halved (Coordinates) — Did not halve the first sum, \\(−8 + 2 = −6\\).",
        "remediation": "The midpoint has first number \\(−6 ÷ 2 = −3\\), so it is \\(3\\) units from the \\(y\\)-axis."
      },
      {
        "misconceptionId": "G7-REFLECT:w3-B",
        "description": "Chose \\(2\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found the midpoint (\\(−3\\), \\(2\\)) but measured from the \\(x\\)-axis, using the second number.",
        "remediation": "The distance from the \\(y\\)-axis is the size of the first number, \\(3\\) units."
      },
      {
        "misconceptionId": "G7-MIDPOINT:w3-D",
        "description": "Chose \\(5\\) units",
        "rootCause": "Midpoint Not Halved (Coordinates) — Subtracted the first numbers, \\(2 − (−8) = 10\\), and halved it to get \\(5\\).",
        "remediation": "A midpoint adds: \\((−8 + 2) ÷ 2 = −3\\), so it is \\(3\\) units from the \\(y\\)-axis."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "tier": "C",
    "question": "Spoke tip E(\\(−4\\), \\(−3\\)) moves to E'(\\(−3\\), \\(4\\)) about (\\(0\\), \\(0\\)). Which two turns fit?",
    "options": [
      {
        "text": "\\(90^{\\circ}\\) anticlockwise or \\(270^{\\circ}\\) clockwise",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\) anticlockwise or \\(270^{\\circ}\\) clockwise. Found the pair the wrong way round; \\(90^{\\circ}\\) anticlockwise takes (\\(−4\\), \\(−3\\)) to (\\(3\\), \\(−4\\)), not (\\(−3\\), \\(4\\)).",
        "misconceptionId": "G7-ROTATE:w4-A"
      },
      {
        "text": "\\(180^{\\circ}\\) or \\(90^{\\circ}\\) clockwise",
        "correct": false,
        "feedback": "Chose \\(180^{\\circ}\\) or \\(90^{\\circ}\\) clockwise. Paired the right turn with a half-turn; \\(180^{\\circ}\\) takes (\\(−4\\), \\(−3\\)) to (\\(4\\), \\(3\\)), so only \\(270^{\\circ}\\) anticlockwise matches.",
        "misconceptionId": "G7-ROTATE:w4-B"
      },
      {
        "text": "\\(90^{\\circ}\\) clockwise or \\(270^{\\circ}\\) clockwise",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\) clockwise or \\(270^{\\circ}\\) clockwise. Paired the right turn with a clockwise \\(270^{\\circ}\\); \\(270^{\\circ}\\) clockwise takes (\\(−4\\), \\(−3\\)) to (\\(3\\), \\(−4\\)), so only \\(270^{\\circ}\\) anticlockwise matches.",
        "misconceptionId": "G7-ROTATE:w4-C"
      },
      {
        "text": "\\(90^{\\circ}\\) clockwise or \\(270^{\\circ}\\) anticlockwise",
        "correct": true,
        "feedback": "Correct. A \\(90^{\\circ}\\) clockwise turn takes (\\(−4\\), \\(−3\\)) to (\\(−3\\), \\(4\\)), and \\(270^{\\circ}\\) anticlockwise ends in the same place."
      }
    ],
    "retryHint": "Test the quarter-turn that fits, then find the other turn that ends in the same place.",
    "backward": "No Stage 7 source covers equivalent turns; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:w4-A",
        "description": "Chose \\(90^{\\circ}\\) anticlockwise or \\(270^{\\circ}\\) clockwise",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Found the pair the wrong way round; \\(90^{\\circ}\\) anticlockwise takes (\\(−4\\), \\(−3\\)) to (\\(3\\), \\(−4\\)), not (\\(−3\\), \\(4\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w4-B",
        "description": "Chose \\(180^{\\circ}\\) or \\(90^{\\circ}\\) clockwise",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Paired the right turn with a half-turn; \\(180^{\\circ}\\) takes (\\(−4\\), \\(−3\\)) to (\\(4\\), \\(3\\)), so only \\(270^{\\circ}\\) anticlockwise matches.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w4-C",
        "description": "Chose \\(90^{\\circ}\\) clockwise or \\(270^{\\circ}\\) clockwise",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Paired the right turn with a clockwise \\(270^{\\circ}\\); \\(270^{\\circ}\\) clockwise takes (\\(−4\\), \\(−3\\)) to (\\(3\\), \\(−4\\)), so only \\(270^{\\circ}\\) anticlockwise matches.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "tier": "H",
    "question": "Bow P(\\(−4\\), \\(2\\)) and stern Q(\\(2\\), \\(6\\)): the boat's midpoint moves to (\\(3\\), \\(1\\)). Find the vector.",
    "options": [
      {
        "text": "\\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\). Took the midpoint minus the new position, which reverses both signs; the vector is the new position minus the midpoint (\\(−1\\), \\(4\\)), \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-MIDPOINT:w5-A"
      },
      {
        "text": "\\(\\begin{pmatrix}1\\\\−5\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}1\\\\−5\\end{pmatrix}\\). Used the stern Q instead of the midpoint (\\(3 − 2 = 1\\) and \\(1 − 6 = −5\\)); the point that moves is the midpoint (\\(−1\\), \\(4\\)), so the vector is \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-MIDPOINT:w5-B"
      },
      {
        "text": "\\(\\begin{pmatrix}5\\\\−7\\end{pmatrix}\\)",
        "correct": false,
        "feedback": "Chose \\(\\begin{pmatrix}5\\\\−7\\end{pmatrix}\\). Added the coordinates of P and Q without halving, so the midpoint became (\\(−2\\), \\(8\\)) instead of (\\(−1\\), \\(4\\)); then \\(3 − (−2) = 5\\) and \\(1 − 8 = −7\\), but the midpoint is (\\(−1\\), \\(4\\)): \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-MIDPOINT:w5-C"
      },
      {
        "text": "\\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\)",
        "correct": true,
        "feedback": "Correct. The midpoint has first coordinate \\((−4 + 2) ÷ 2 = −1\\) and second coordinate \\((2 + 6) ÷ 2 = 4\\), so it is (\\(−1\\), \\(4\\)). It moves to (\\(3\\), \\(1\\)), so the top number is \\(3 − (−1) = 4\\) and the bottom number is \\(1 − 4 = −3\\): \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\)."
      }
    ],
    "retryHint": "Find the midpoint first, then take its position away from the new position.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIDPOINT:w5-A",
        "description": "Chose \\(\\begin{pmatrix}−4\\\\3\\end{pmatrix}\\)",
        "rootCause": "Midpoint Not Halved (Coordinates) — Took the midpoint minus the new position, which reverses both signs; the vector is the new position minus the midpoint (\\(−1\\), \\(4\\)), \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\).",
        "remediation": "Midpoint = (half the sum of the first numbers, half the sum of the second numbers). Halve both sums."
      },
      {
        "misconceptionId": "G7-MIDPOINT:w5-B",
        "description": "Chose \\(\\begin{pmatrix}1\\\\−5\\end{pmatrix}\\)",
        "rootCause": "Midpoint Not Halved (Coordinates) — Used the stern Q instead of the midpoint (\\(3 − 2 = 1\\) and \\(1 − 6 = −5\\)); the point that moves is the midpoint (\\(−1\\), \\(4\\)), so the vector is \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\).",
        "remediation": "Midpoint = (half the sum of the first numbers, half the sum of the second numbers). Halve both sums."
      },
      {
        "misconceptionId": "G7-MIDPOINT:w5-C",
        "description": "Chose \\(\\begin{pmatrix}5\\\\−7\\end{pmatrix}\\)",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates of P and Q without halving, so the midpoint became (\\(−2\\), \\(8\\)) instead of (\\(−1\\), \\(4\\)); then \\(3 − (−2) = 5\\) and \\(1 − 8 = −7\\), but the midpoint is (\\(−1\\), \\(4\\)): \\(\\begin{pmatrix}4\\\\−3\\end{pmatrix}\\).",
        "remediation": "Midpoint = (half the sum of the first numbers, half the sum of the second numbers). Halve both sums."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "tier": "H",
    "question": "A tile is enlarged: A(\\(−3\\), \\(−1\\)) becomes A'(\\(−1\\), \\(3\\)), B(\\(−3\\), \\(0\\)) becomes B'(\\(−1\\), \\(6\\)). Find C' for C(\\(−2\\), \\(0\\)).",
    "options": [
      {
        "text": "(\\(−6\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(0\\)). Tripled the numbers of C as if the centre were the origin; the centre is (\\(−4\\), \\(−3\\)), so triple the move from it.",
        "misconceptionId": "G7-TRANSLATE:w6-A"
      },
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. AB is \\(1\\) long and A'B' is \\(3\\) long, so the scale factor is \\(3\\); the centre is (\\(−4\\), \\(−3\\)). C is \\(2\\) right and \\(3\\) up from the centre, so C' is \\(6\\) right and \\(9\\) up: (\\(−4 + 6\\), \\(−3 + 9\\)), which is (\\(2\\), \\(6\\))."
      },
      {
        "text": "(\\(2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(0\\)). Tripled the move right, \\(3 × 2 = 6\\), but not the move up, so the second number is \\(−3 + 3 = 0\\); both moves are tripled, \\(3 × 3 = 9\\), so C' is (\\(−4 + 6\\), \\(−3 + 9\\)), which is (\\(2\\), \\(6\\)).",
        "misconceptionId": "G7-TRANSLATE:w6-C"
      },
      {
        "text": "(\\(0\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(4\\)). Added the move from A to A', (\\(2\\), \\(4\\)), to C(\\(−2\\), \\(0\\)); an enlargement moves each point by a different amount, so use the centre (\\(−4\\), \\(−3\\)) and C' is (\\(2\\), \\(6\\)).",
        "misconceptionId": "G7-ENLARGE:w6-D"
      }
    ],
    "retryHint": "Find the scale factor, then the centre, then enlarge C.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:w6-A",
        "description": "Chose (\\(−6\\), \\(0\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Tripled the numbers of C as if the centre were the origin; the centre is (\\(−4\\), \\(−3\\)), so triple the move from it.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:w6-C",
        "description": "Chose (\\(2\\), \\(0\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Tripled the move right, \\(3 × 2 = 6\\), but not the move up, so the second number is \\(−3 + 3 = 0\\); both moves are tripled, \\(3 × 3 = 9\\), so C' is (\\(−4 + 6\\), \\(−3 + 9\\)), which is (\\(2\\), \\(6\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-ENLARGE:w6-D",
        "description": "Chose (\\(0\\), \\(4\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the move from A to A', (\\(2\\), \\(4\\)), to C(\\(−2\\), \\(0\\)); an enlargement moves each point by a different amount, so use the centre (\\(−4\\), \\(−3\\)) and C' is (\\(2\\), \\(6\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Bearings",
    "tier": "H",
    "question": "A drone turns \\(40^{\\circ}\\) clockwise. Its second leg's way back is \\(350^{\\circ}\\). First leg's bearing?",
    "options": [
      {
        "text": "\\(130^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The second leg is the way back reversed, \\(350^{\\circ} − 180^{\\circ} = 170^{\\circ}\\); a clockwise turn added \\(40^{\\circ}\\), so the first leg is \\(170^{\\circ} − 40^{\\circ} = 130^{\\circ}\\)."
      },
      {
        "text": "\\(170^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(170^{\\circ}\\). Reversed the way back (\\(350^{\\circ} − 180^{\\circ} = 170^{\\circ}\\)), which gives the second leg, and stopped; the first leg is \\(40^{\\circ}\\) anticlockwise of it, \\(170^{\\circ} − 40^{\\circ} = 130^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w7-B"
      },
      {
        "text": "\\(310^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(310^{\\circ}\\). Took the turn off the way back (\\(350^{\\circ} − 40^{\\circ} = 310^{\\circ}\\)) without reversing it first; the second leg is \\(350^{\\circ} − 180^{\\circ} = 170^{\\circ}\\), and the first leg is \\(170^{\\circ} − 40^{\\circ} = 130^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w7-C"
      },
      {
        "text": "\\(210^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(210^{\\circ}\\). Added the turn to the second leg (\\(170^{\\circ} + 40^{\\circ} = 210^{\\circ}\\)); the clockwise turn was added going forward, so going back it comes off, \\(170^{\\circ} − 40^{\\circ} = 130^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w7-D"
      }
    ],
    "retryHint": "Reverse the way back with a half turn of \\(180^{\\circ}\\), then undo the clockwise turn by taking it away.",
    "backward": "No Stage 7 source covers a journey of two legs and its bearings; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:w7-B",
        "description": "Chose \\(170^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Reversed the way back (\\(350^{\\circ} − 180^{\\circ} = 170^{\\circ}\\)), which gives the second leg, and stopped; the first leg is \\(40^{\\circ}\\) anticlockwise of it, \\(170^{\\circ} − 40^{\\circ} = 130^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w7-C",
        "description": "Chose \\(310^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the turn off the way back (\\(350^{\\circ} − 40^{\\circ} = 310^{\\circ}\\)) without reversing it first; the second leg is \\(350^{\\circ} − 180^{\\circ} = 170^{\\circ}\\), and the first leg is \\(170^{\\circ} − 40^{\\circ} = 130^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w7-D",
        "description": "Chose \\(210^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Added the turn to the second leg (\\(170^{\\circ} + 40^{\\circ} = 210^{\\circ}\\)); the clockwise turn was added going forward, so going back it comes off, \\(170^{\\circ} − 40^{\\circ} = 130^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "tier": "H",
    "question": "A hiker's map is copied at scale factor \\(4\\). Originally, \\(1\\) cm represents \\(8\\) km. A trail is \\(12\\) cm on the copy. Find the real round-trip distance.",
    "options": [
      {
        "text": "\\(24\\) km",
        "correct": false,
        "feedback": "Chose \\(24\\) km. Found the one-way distance, \\(12 ÷ 4 = 3\\) cm and \\(3 × 8 = 24\\) km, and left out the way back; a round trip is twice that, \\(2 × 24 = 48\\) km.",
        "misconceptionId": "G7-MAPSCALE:w8-A"
      },
      {
        "text": "\\(96\\) km",
        "correct": false,
        "feedback": "Chose \\(96\\) km. Read the \\(12\\) cm on the copy with the original scale, \\(12 × 8 = 96\\) km, without undoing the enlargement, and left out the way back; the trail is \\(3\\) cm on the original, so the round trip is \\(2 × (3 × 8) = 48\\) km.",
        "misconceptionId": "G7-ENLARGE:w8-B"
      },
      {
        "text": "\\(48\\) km",
        "correct": true,
        "feedback": "Correct. The copy is \\(4\\) times the original, so the trail is \\(12 ÷ 4 = 3\\) cm on the original, which is \\(3 × 8 = 24\\) km; the round trip is \\(2 × 24 = 48\\) km."
      },
      {
        "text": "\\(192\\) km",
        "correct": false,
        "feedback": "Chose \\(192\\) km. Read the \\(12\\) cm on the copy with the original scale and doubled it, \\(2 × (12 × 8) = 192\\) km, without undoing the enlargement; the trail is \\(3\\) cm on the original, so the round trip is \\(2 × (3 × 8) = 48\\) km.",
        "misconceptionId": "G7-ENLARGE:w8-D"
      }
    ],
    "retryHint": "Undo the enlargement first, then use the scale, then double.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MAPSCALE:w8-A",
        "description": "Chose \\(24\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Found the one-way distance, \\(12 ÷ 4 = 3\\) cm and \\(3 × 8 = 24\\) km, and left out the way back; a round trip is twice that, \\(2 × 24 = 48\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-ENLARGE:w8-B",
        "description": "Chose \\(96\\) km",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Read the \\(12\\) cm on the copy with the original scale, \\(12 × 8 = 96\\) km, without undoing the enlargement, and left out the way back; the trail is \\(3\\) cm on the original, so the round trip is \\(2 × (3 × 8) = 48\\) km.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-ENLARGE:w8-D",
        "description": "Chose \\(192\\) km",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Read the \\(12\\) cm on the copy with the original scale and doubled it, \\(2 × (12 × 8) = 192\\) km, without undoing the enlargement; the trail is \\(3\\) cm on the original, so the round trip is \\(2 × (3 × 8) = 48\\) km.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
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
    "tier": "S",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "The bearing of B from A is \\(135^{\\circ}\\), so that of A from B is \\(225^{\\circ}\\).",
        "correct": false,
        "feedback": "Chose The bearing of B from A is \\(135^{\\circ}\\), so that of A from B is \\(225^{\\circ}\\). Added \\(90^{\\circ}\\) (\\(135^{\\circ} + 90^{\\circ} = 225^{\\circ}\\)), a quarter turn; the way back is a half turn, \\(135^{\\circ} + 180^{\\circ} = 315^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d1-A"
      },
      {
        "text": "The bearing of B from A is \\(300^{\\circ}\\), so that of A from B is \\(060^{\\circ}\\).",
        "correct": false,
        "feedback": "Chose The bearing of B from A is \\(300^{\\circ}\\), so that of A from B is \\(060^{\\circ}\\). Took \\(300^{\\circ}\\) from \\(360^{\\circ}\\) (\\(360^{\\circ} − 300^{\\circ} = 060^{\\circ}\\)), which is a mirror image; the way back takes away \\(180^{\\circ}\\), \\(300^{\\circ} − 180^{\\circ} = 120^{\\circ}\\).",
        "misconceptionId": "G7-REFLECT:d1-B"
      },
      {
        "text": "The bearing of B from A is \\(080^{\\circ}\\), so that of A from B is \\(100^{\\circ}\\).",
        "correct": false,
        "feedback": "Chose The bearing of B from A is \\(080^{\\circ}\\), so that of A from B is \\(100^{\\circ}\\). Took \\(080^{\\circ}\\) from \\(180^{\\circ}\\) (\\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\)); the way back adds \\(180^{\\circ}\\) to a bearing below \\(180^{\\circ}\\), \\(080^{\\circ} + 180^{\\circ} = 260^{\\circ}\\).",
        "misconceptionId": "G7-BEARING:d1-C"
      },
      {
        "text": "The bearing of B from A is \\(220^{\\circ}\\), so that of A from B is \\(040^{\\circ}\\).",
        "correct": true,
        "feedback": "Correct. The bearing \\(220^{\\circ}\\) is past \\(180^{\\circ}\\), so the way back takes \\(180^{\\circ}\\) away: \\(220^{\\circ} − 180^{\\circ} = 040^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers true and false statements about bearings; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d1-A",
        "description": "Chose The bearing of B from A is \\(135^{\\circ}\\), so that of A from B is \\(225^{\\circ}\\).",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Added \\(90^{\\circ}\\) (\\(135^{\\circ} + 90^{\\circ} = 225^{\\circ}\\)), a quarter turn; the way back is a half turn, \\(135^{\\circ} + 180^{\\circ} = 315^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-REFLECT:d1-B",
        "description": "Chose The bearing of B from A is \\(300^{\\circ}\\), so that of A from B is \\(060^{\\circ}\\).",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took \\(300^{\\circ}\\) from \\(360^{\\circ}\\) (\\(360^{\\circ} − 300^{\\circ} = 060^{\\circ}\\)), which is a mirror image; the way back takes away \\(180^{\\circ}\\), \\(300^{\\circ} − 180^{\\circ} = 120^{\\circ}\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-BEARING:d1-C",
        "description": "Chose The bearing of B from A is \\(080^{\\circ}\\), so that of A from B is \\(100^{\\circ}\\).",
        "rootCause": "Bearing Angle Measured From the Wrong Line — Took \\(080^{\\circ}\\) from \\(180^{\\circ}\\) (\\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\)); the way back adds \\(180^{\\circ}\\) to a bearing below \\(180^{\\circ}\\), \\(080^{\\circ} + 180^{\\circ} = 260^{\\circ}\\).",
        "remediation": "A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Reflection",
    "tier": "S",
    "question": "M is the midpoint of A(\\(−2\\), \\(5\\)) and B(\\(4\\), \\(1\\)). Find M reflected in \\(y = −x\\).",
    "options": [
      {
        "text": "(\\(−3\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. M is \\((−2 + 4) ÷ 2 = 1\\) and \\((5 + 1) ÷ 2 = 3\\), so M(\\(1\\), \\(3\\)). Swapping gives (\\(3\\), \\(1\\)), and changing both signs gives (\\(−3\\), \\(−1\\))."
      },
      {
        "text": "(\\(−1\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−3\\)). Changed both signs of M(\\(1\\), \\(3\\)) and did not swap; \\(y = −x\\) swaps and changes both signs, so (\\(−3\\), \\(−1\\)).",
        "misconceptionId": "G7-SIGN:d2-B"
      },
      {
        "text": "(\\(3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(1\\)). Swapped the coordinates of M(\\(1\\), \\(3\\)) and stopped; \\(y = −x\\) also changes both signs, so (\\(−3\\), \\(−1\\)).",
        "misconceptionId": "G7-COORDORDER:d2-C"
      },
      {
        "text": "(\\(−6\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−2\\)). Added the coordinates without halving, which gives (\\(2\\), \\(6\\)), then swapped and changed both signs; the midpoint is M(\\(1\\), \\(3\\)), so the image is (\\(−3\\), \\(−1\\)).",
        "misconceptionId": "G7-REFLECT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers reflection of a point in the line \\(y = x\\) or \\(y = −x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d2-B",
        "description": "Chose (\\(−1\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Changed both signs of M(\\(1\\), \\(3\\)) and did not swap; \\(y = −x\\) swaps and changes both signs, so (\\(−3\\), \\(−1\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-COORDORDER:d2-C",
        "description": "Chose (\\(3\\), \\(1\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates of M(\\(1\\), \\(3\\)) and stopped; \\(y = −x\\) also changes both signs, so (\\(−3\\), \\(−1\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-REFLECT:d2-D",
        "description": "Chose (\\(−6\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Added the coordinates without halving, which gives (\\(2\\), \\(6\\)), then swapped and changed both signs; the midpoint is M(\\(1\\), \\(3\\)), so the image is (\\(−3\\), \\(−1\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "tier": "T",
    "question": "M(\\(−2\\), \\(1\\)) is the midpoint of A(\\(−6\\), \\(4\\)) and B. Find the midpoint of MB.",
    "options": [
      {
        "text": "(\\(2\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−2\\)). Found the end B, \\(2 × (−2) − (−6) = 2\\) and \\(2 × 1 − 4 = −2\\), and stopped. The question asks for the midpoint of MB: \\((−2 + 2) ÷ 2 = 0\\) and \\((1 + (−2)) ÷ 2 = −0.5\\).",
        "misconceptionId": "G7-WRONGQ:d3-A"
      },
      {
        "text": "(\\(0\\), \\(−0.5\\))",
        "correct": true,
        "feedback": "Correct. B is double M minus A: \\(2 × (−2) − (−6) = 2\\) and \\(2 × 1 − 4 = −2\\), so B is (\\(2\\), \\(−2\\)). The midpoint of MB has first number \\((−2 + 2) ÷ 2 = 0\\) and second number \\((1 + (−2)) ÷ 2 = −0.5\\), so it is (\\(0\\), \\(−0.5\\))."
      },
      {
        "text": "(\\(−3\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(2\\)). Found B by taking M from A, \\(−6 − (−2) = −4\\) and \\(4 − 1 = 3\\), which is a step and not a point. B is double M minus A: (\\(2\\), \\(−2\\)), so the midpoint of MB is (\\(0\\), \\(−0.5\\)).",
        "misconceptionId": "G7-STEPCOUNT:d3-C"
      },
      {
        "text": "(\\(−4\\), \\(2.5\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(2.5\\)). Took the midpoint of A and M, \\((−6 + (−2)) ÷ 2 = −4\\) and \\((4 + 1) ÷ 2 = 2.5\\). The segment is MB, so use B(\\(2\\), \\(−2\\)): \\((−2 + 2) ÷ 2 = 0\\) and \\((1 + (−2)) ÷ 2 = −0.5\\).",
        "misconceptionId": "G7-MIDPOINT:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers the other end of a segment from one end and its midpoint; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d3-A",
        "description": "Chose (\\(2\\), \\(−2\\))",
        "rootCause": "Wrong Value Reported — Found the end B, \\(2 × (−2) − (−6) = 2\\) and \\(2 × 1 − 4 = −2\\), and stopped.",
        "remediation": "The question asks for the midpoint of MB: \\((−2 + 2) ÷ 2 = 0\\) and \\((1 + (−2)) ÷ 2 = −0.5\\)."
      },
      {
        "misconceptionId": "G7-STEPCOUNT:d3-C",
        "description": "Chose (\\(−3\\), \\(2\\))",
        "rootCause": "Counting Pattern Step Misapplied — Found B by taking M from A, \\(−6 − (−2) = −4\\) and \\(4 − 1 = 3\\), which is a step and not a point.",
        "remediation": "B is double M minus A: (\\(2\\), \\(−2\\)), so the midpoint of MB is (\\(0\\), \\(−0.5\\))."
      },
      {
        "misconceptionId": "G7-MIDPOINT:d3-D",
        "description": "Chose (\\(−4\\), \\(2.5\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Took the midpoint of A and M, \\((−6 + (−2)) ÷ 2 = −4\\) and \\((4 + 1) ÷ 2 = 2.5\\).",
        "remediation": "The segment is MB, so use B(\\(2\\), \\(−2\\)): \\((−2 + 2) ÷ 2 = 0\\) and \\((1 + (−2)) ÷ 2 = −0.5\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation",
    "tier": "H",
    "question": "Half-turn about P maps A(\\(−1\\), \\(1\\)) to A'(\\(5\\), \\(−7\\)). Turn B(\\(6\\), \\(3\\)) \\(90^{\\circ}\\) anticlockwise about P. Find B'.",
    "options": [
      {
        "text": "(\\(8\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(−7\\)). Turned clockwise instead, offset (\\(4\\), \\(6\\)) to (\\(6\\), \\(−4\\)), then (\\(8\\), \\(−7\\)); the turn is anticlockwise, giving (\\(−4\\), \\(1\\)).",
        "misconceptionId": "G7-ROTATE:d4-A"
      },
      {
        "text": "(\\(−3\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(8\\)). Turned B about A(\\(−1\\), \\(1\\)), (\\(−3\\), \\(8\\)), instead of about the centre P, the midpoint of A and A', (\\(2\\), \\(−3\\)): (\\(−4\\), \\(1\\)).",
        "misconceptionId": "G7-ROTATE:d4-B"
      },
      {
        "text": "(\\(−4\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. P is the midpoint of A and A', (\\(2\\), \\(−3\\)); B is \\(4\\) right and \\(6\\) up from P; a quarter-turn anticlockwise makes that \\(6\\) left and \\(4\\) up, so B' is at (\\(−4\\), \\(1\\))."
      },
      {
        "text": "(\\(−6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(4\\)). Turned the offset to (\\(−6\\), \\(4\\)) and never added P(\\(2\\), \\(−3\\)) back; adding P gives (\\(−4\\), \\(1\\)).",
        "misconceptionId": "G7-ROTATE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers a quarter-turn about the centre of a half-turn; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d4-A",
        "description": "Chose (\\(8\\), \\(−7\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned clockwise instead, offset (\\(4\\), \\(6\\)) to (\\(6\\), \\(−4\\)), then (\\(8\\), \\(−7\\)); the turn is anticlockwise, giving (\\(−4\\), \\(1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d4-B",
        "description": "Chose (\\(−3\\), \\(8\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned B about A(\\(−1\\), \\(1\\)), (\\(−3\\), \\(8\\)), instead of about the centre P, the midpoint of A and A', (\\(2\\), \\(−3\\)): (\\(−4\\), \\(1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d4-D",
        "description": "Chose (\\(−6\\), \\(4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the offset to (\\(−6\\), \\(4\\)) and never added P(\\(2\\), \\(−3\\)) back; adding P gives (\\(−4\\), \\(1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "tier": "C",
    "question": "Triangle ABC is translated so that A' is at (\\(4\\), \\(−2\\)). Find C'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point A at (−2, 1); point B at (2, 1); point C at (−2, 4); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point A at (−2, 1); point B at (2, 1); point C at (−2, 4); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"202,174 314,174 202,90\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"202\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"195\" y=\"192\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"202\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"195\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(8\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(−2\\)). Gave the image of B instead of C (\\(2 + 6 = 8\\) and \\(1 + (−3) = −2\\)); the question asks for C, which is at (\\(−2\\), \\(4\\)), so C' is (\\(4\\), \\(1\\)).",
        "misconceptionId": "G7-WRONGQ:d5-A"
      },
      {
        "text": "(\\(4\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. A is at (\\(−2\\), \\(1\\)) and A' is at (\\(4\\), \\(−2\\)), so the top number is \\(4 − (−2) = 6\\) and the bottom number is \\(−2 − 1 = −3\\): \\(\\begin{pmatrix}6\\\\−3\\end{pmatrix}\\). C is at (\\(−2\\), \\(4\\)), so C' is (\\(4\\), \\(1\\)), from \\(−2 + 6 = 4\\) and \\(4 + (−3) = 1\\)."
      },
      {
        "text": "(\\(−8\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−8\\), \\(7\\)). Found the vector the wrong way round, as A minus A', \\(\\begin{pmatrix}−6\\\\3\\end{pmatrix}\\), and applied it to C: \\(−2 − 6 = −8\\) and \\(4 + 3 = 7\\); the vector is A' minus A, \\(\\begin{pmatrix}6\\\\−3\\end{pmatrix}\\).",
        "misconceptionId": "G7-VECTORWAY:d5-C"
      },
      {
        "text": "(\\(4\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(7\\)). Found the vector \\(\\begin{pmatrix}6\\\\−3\\end{pmatrix}\\) but added \\(3\\) to the second coordinate \\((4 + 3 = 7)\\) instead of \\(−3\\); the move down is negative, \\(4 + (−3) = 1\\).",
        "misconceptionId": "G7-TRANSLATE:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers the image of a vertex of a shape under a translation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d5-A",
        "description": "Chose (\\(8\\), \\(−2\\))",
        "rootCause": "Wrong Value Reported — Gave the image of B instead of C (\\(2 + 6 = 8\\) and \\(1 + (−3) = −2\\)); the question asks for C, which is at (\\(−2\\), \\(4\\)), so C' is (\\(4\\), \\(1\\)).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-VECTORWAY:d5-C",
        "description": "Chose (\\(−8\\), \\(7\\))",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Found the vector the wrong way round, as A minus A', \\(\\begin{pmatrix}−6\\\\3\\end{pmatrix}\\), and applied it to C: \\(−2 − 6 = −8\\) and \\(4 + 3 = 7\\); the vector is A' minus A, \\(\\begin{pmatrix}6\\\\−3\\end{pmatrix}\\).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d5-D",
        "description": "Chose (\\(4\\), \\(7\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Found the vector \\(\\begin{pmatrix}6\\\\−3\\end{pmatrix}\\) but added \\(3\\) to the second coordinate \\((4 + 3 = 7)\\) instead of \\(−3\\); the move down is negative, \\(4 + (−3) = 1\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "tier": "T",
    "question": "Triangle PQR has P(\\(−6\\), \\(−1\\)), Q(\\(−3\\), \\(−1\\)), R(\\(−3\\), \\(1\\)). Enlarged from P, PQ grows to \\(6\\) units. Find R'.",
    "options": [
      {
        "text": "(\\(−6\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(2\\)). Doubled the numbers of R as if the centre were the origin, \\(2 × (−3) = −6\\) and \\(2 × 1 = 2\\); the centre is the corner P(\\(−6\\), \\(−1\\)), so double the move from P instead.",
        "misconceptionId": "G7-TRANSLATE:d6-A"
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(5\\)). Took how much PQ grew, \\(6 − 3 = 3\\), as the scale factor, so the move was tripled, \\(3 × 3 = 9\\) right and \\(3 × 2 = 6\\) up, and R' came to (\\(−6 + 9\\), \\(−1 + 6\\)); the scale factor compares the lengths, \\(6 ÷ 3 = 2\\), so R' is (\\(−6 + 6\\), \\(−1 + 4\\)), which is (\\(0\\), \\(3\\)).",
        "misconceptionId": "G7-ENLARGE:d6-B"
      },
      {
        "text": "(\\(0\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(1\\)). Doubled the move right, \\(2 × 3 = 6\\), but not the move up, so the second number is \\(−1 + 2 = 1\\); both moves double, \\(2 × 2 = 4\\), so R' is (\\(−6 + 6\\), \\(−1 + 4\\)), which is (\\(0\\), \\(3\\)).",
        "misconceptionId": "G7-TRANSLATE:d6-C"
      },
      {
        "text": "(\\(0\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. PQ is \\(3\\) units and P'Q' is \\(6\\) units, so the scale factor is \\(6 ÷ 3 = 2\\). R is \\(3\\) right and \\(2\\) up from the corner P(\\(−6\\), \\(−1\\)), so R' is \\(2 × 3 = 6\\) right and \\(2 × 2 = 4\\) up: (\\(−6 + 6\\), \\(−1 + 4\\)), which is (\\(0\\), \\(3\\))."
      }
    ],
    "backward": "No Stage 7 source covers an enlargement whose centre is a corner of the shape; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:d6-A",
        "description": "Chose (\\(−6\\), \\(2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Doubled the numbers of R as if the centre were the origin, \\(2 × (−3) = −6\\) and \\(2 × 1 = 2\\); the centre is the corner P(\\(−6\\), \\(−1\\)), so double the move from P instead.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-ENLARGE:d6-B",
        "description": "Chose (\\(3\\), \\(5\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Took how much PQ grew, \\(6 − 3 = 3\\), as the scale factor, so the move was tripled, \\(3 × 3 = 9\\) right and \\(3 × 2 = 6\\) up, and R' came to (\\(−6 + 9\\), \\(−1 + 6\\)); the scale factor compares the lengths, \\(6 ÷ 3 = 2\\), so R' is (\\(−6 + 6\\), \\(−1 + 4\\)), which is (\\(0\\), \\(3\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d6-C",
        "description": "Chose (\\(0\\), \\(1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Doubled the move right, \\(2 × 3 = 6\\), but not the move up, so the second number is \\(−1 + 2 = 1\\); both moves double, \\(2 × 2 = 4\\), so R' is (\\(−6 + 6\\), \\(−1 + 4\\)), which is (\\(0\\), \\(3\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Bearings",
    "tier": "S",
    "question": "\\(1\\) cm represents \\(5\\) km. A ship sails \\(20\\) km, then \\(30\\) km. Find the total map length sailed.",
    "options": [
      {
        "text": "\\(10\\) cm",
        "correct": true,
        "feedback": "Correct. The route is \\(20 + 30 = 50\\) km, and each \\(5\\) km is \\(1\\) cm on the map, so \\(50 ÷ 5 = 10\\) cm."
      },
      {
        "text": "\\(55\\) cm",
        "correct": false,
        "feedback": "Chose \\(55\\) cm. Added the scale to the real distance \\((50 + 5 = 55)\\); every \\(5\\) km is \\(1\\) cm on the map, so \\(50 ÷ 5 = 10\\) cm.",
        "misconceptionId": "G7-MAPSCALE:d7-B"
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Used the \\(30\\) km leg twice \\((30 + 30 = 60)\\) and divided by the scale, \\(60 ÷ 5 = 12\\); the route is \\(20 + 30 = 50\\) km, so \\(50 ÷ 5 = 10\\) cm.",
        "misconceptionId": "G7-MAPSCALE:d7-C"
      },
      {
        "text": "\\(50\\) cm",
        "correct": false,
        "feedback": "Chose \\(50\\) cm. Added the legs \\((20 + 30 = 50)\\) and wrote cm without using the scale; each \\(5\\) km is \\(1\\) cm, so \\(50 ÷ 5 = 10\\) cm.",
        "misconceptionId": "G7-MAPSCALE:d7-D"
      }
    ],
    "backward": "Reading a map scale, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MAPSCALE:d7-B",
        "description": "Chose \\(55\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Added the scale to the real distance \\((50 + 5 = 55)\\); every \\(5\\) km is \\(1\\) cm on the map, so \\(50 ÷ 5 = 10\\) cm.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:d7-C",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Used the \\(30\\) km leg twice \\((30 + 30 = 60)\\) and divided by the scale, \\(60 ÷ 5 = 12\\); the route is \\(20 + 30 = 50\\) km, so \\(50 ÷ 5 = 10\\) cm.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G7-MAPSCALE:d7-D",
        "description": "Chose \\(50\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Added the legs \\((20 + 30 = 50)\\) and wrote cm without using the scale; each \\(5\\) km is \\(1\\) cm, so \\(50 ÷ 5 = 10\\) cm.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Reflection",
    "tier": "C",
    "question": "Triangle A'B'C' is the image of triangle ABC. Find the mirror line.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 376\" width=\"376\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 5 and y from −5 to 6; point A at (−5, −1); point B at (−2, −1); point C at (−5, −4); point A prime at (1, 5); point B prime at (1, 2); point C prime at (4, 5); the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 5 and y from −5 to 6; point A at (−5, −1); point B at (−2, −1); point C at (−5, −4); point A prime at (1, 5); point B prime at (1, 2); point C prime at (4, 5); the object shape with vertices A, B, C is drawn; the image shape with vertices A prime, B prime, C prime is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"62,230 146,230 62,314\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"230,62 230,146 314,62\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"354\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,202 351,197 351,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"352\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"62\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"222\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"146\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"222\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"62\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"332\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"230\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"223\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"230\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"223\" y=\"164\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C'\" cx=\"314\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = x\\)",
        "correct": false,
        "feedback": "Chose \\(y = x\\). Swapped the coordinates and kept the signs: A(\\(−5\\), \\(−1\\)) goes to (\\(−1\\), \\(−5\\)), not to A'(\\(1\\), \\(5\\)); \\(y = −x\\) also changes both signs.",
        "misconceptionId": "G7-COORDORDER:d8-A"
      },
      {
        "text": "the \\(x\\)-axis",
        "correct": false,
        "feedback": "Chose the \\(x\\)-axis. Changed only the sign of \\(y\\): A(\\(−5\\), \\(−1\\)) goes to (\\(−5\\), \\(1\\)), not to A'(\\(1\\), \\(5\\)).",
        "misconceptionId": "G7-SIGN:d8-B"
      },
      {
        "text": "\\(y = −x\\)",
        "correct": true,
        "feedback": "Correct. A(\\(−5\\), \\(−1\\)) goes to A'(\\(1\\), \\(5\\)): swapping gives (\\(−1\\), \\(−5\\)) and changing both signs gives (\\(1\\), \\(5\\)); B(\\(−2\\), \\(−1\\)) goes to B'(\\(1\\), \\(2\\)) and C(\\(−5\\), \\(−4\\)) to C'(\\(4\\), \\(5\\)) the same way, so the mirror is \\(y = −x\\)."
      },
      {
        "text": "the \\(y\\)-axis",
        "correct": false,
        "feedback": "Chose the \\(y\\)-axis. Changed only the sign of \\(x\\): A(\\(−5\\), \\(−1\\)) goes to (\\(5\\), \\(−1\\)), not to A'(\\(1\\), \\(5\\)).",
        "misconceptionId": "G7-SIGN:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a mirror line from an object and its image; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:d8-A",
        "description": "Chose \\(y = x\\)",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates and kept the signs: A(\\(−5\\), \\(−1\\)) goes to (\\(−1\\), \\(−5\\)), not to A'(\\(1\\), \\(5\\)); \\(y = −x\\) also changes both signs.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-SIGN:d8-B",
        "description": "Chose the \\(x\\)-axis",
        "rootCause": "Sign Error (Negative Numbers) — Changed only the sign of \\(y\\): A(\\(−5\\), \\(−1\\)) goes to (\\(−5\\), \\(1\\)), not to A'(\\(1\\), \\(5\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:d8-D",
        "description": "Chose the \\(y\\)-axis",
        "rootCause": "Sign Error (Negative Numbers) — Changed only the sign of \\(x\\): A(\\(−5\\), \\(−1\\)) goes to (\\(5\\), \\(−1\\)), not to A'(\\(1\\), \\(5\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "tier": "H",
    "question": "Rectangle ABCD, sides parallel to the axes: A(\\(2\\), \\(−3\\)), centre M(\\(−1\\), \\(2\\)). Find the vertex above A.",
    "options": [
      {
        "text": "(\\(−4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−3\\)). Found C(\\(−4\\), \\(7\\)) correctly but then took the vertex level with A, which has A's second number. The vertex above A has A's first number, \\(2\\), and the second number of C, \\(7\\): it is (\\(2\\), \\(7\\)).",
        "misconceptionId": "G7-COORDORD:d9-A"
      },
      {
        "text": "(\\(2\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. The opposite vertex C is double M minus A: \\(2 × (−1) − 2 = −4\\) and \\(2 × 2 − (−3) = 7\\), so C is (\\(−4\\), \\(7\\)). The vertex above A has first number \\(2\\) and second number \\(7\\): it is (\\(2\\), \\(7\\))."
      },
      {
        "text": "(\\(2\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−5\\)). Kept the first number of A, \\(2\\), and took M's second number from A's, \\(−3 − 2 = −5\\), which gives a step and not a point. C is double M minus A, (\\(−4\\), \\(7\\)), so the vertex above A is (\\(2\\), \\(7\\)).",
        "misconceptionId": "G7-COORDORD:d9-C"
      },
      {
        "text": "(\\(−4\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(7\\)). Found the opposite vertex C, \\(2 × (−1) − 2 = −4\\) and \\(2 × 2 − (−3) = 7\\), and stopped. The vertex above A is not C: it has the first number of A, \\(2\\), and the second number of C, \\(7\\), so it is (\\(2\\), \\(7\\)).",
        "misconceptionId": "G7-WRONGOP:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the fourth vertex of a rectangle from one vertex and its centre; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORD:d9-A",
        "description": "Chose (\\(−4\\), \\(−3\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Found C(\\(−4\\), \\(7\\)) correctly but then took the vertex level with A, which has A's second number.",
        "remediation": "The vertex above A has A's first number, \\(2\\), and the second number of C, \\(7\\): it is (\\(2\\), \\(7\\))."
      },
      {
        "misconceptionId": "G7-COORDORD:d9-C",
        "description": "Chose (\\(2\\), \\(−5\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Kept the first number of A, \\(2\\), and took M's second number from A's, \\(−3 − 2 = −5\\), which gives a step and not a point.",
        "remediation": "C is double M minus A, (\\(−4\\), \\(7\\)), so the vertex above A is (\\(2\\), \\(7\\))."
      },
      {
        "misconceptionId": "G7-WRONGOP:d9-D",
        "description": "Chose (\\(−4\\), \\(7\\))",
        "rootCause": "Wrong Operation Substituted — Found the opposite vertex C, \\(2 × (−1) − 2 = −4\\) and \\(2 × 2 − (−3) = 7\\), and stopped.",
        "remediation": "The vertex above A is not C: it has the first number of A, \\(2\\), and the second number of C, \\(7\\), so it is (\\(2\\), \\(7\\))."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation",
    "tier": "T",
    "question": "Triangle ABC turns \\(270^{\\circ}\\) clockwise about (\\(0\\), \\(0\\)). Find C'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 348\" width=\"404\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 4; point A at (−5, −1); point B at (−2, −1); point C at (−2, −4); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 4; point A at (−5, −1); point B at (−2, −1); point C at (−2, −4); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"62,174 146,174 146,258\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"382\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,146 379,141 379,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"324\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"197\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"62\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"53\" y=\"179\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"146\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"146\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(4\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. A turn of \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise, which takes (\\(−2\\), \\(−4\\)) to the opposite of the old \\(y\\), \\(4\\), then the old \\(x\\), \\(−2\\): (\\(4\\), \\(−2\\))."
      },
      {
        "text": "(\\(−4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(2\\)). Turned \\(90^{\\circ}\\) clockwise, (\\(−4\\), \\(2\\)), because \\(270^{\\circ}\\) was read as a quarter-turn; \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise: (\\(4\\), \\(−2\\)).",
        "misconceptionId": "G7-ROTATE:d10-B"
      },
      {
        "text": "(\\(2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(4\\)). Turned through \\(180^{\\circ}\\), (\\(2\\), \\(4\\)), instead of \\(270^{\\circ}\\); \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise: (\\(4\\), \\(−2\\)).",
        "misconceptionId": "G7-ROTATE:d10-C"
      },
      {
        "text": "(\\(1\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−2\\)). Turned the vertex B instead of C: (\\(−2\\), \\(−1\\)) becomes (\\(1\\), \\(−2\\)); the question asks for C': (\\(4\\), \\(−2\\)).",
        "misconceptionId": "G7-WRONGQ:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the quarter-turn of a point about the origin; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d10-B",
        "description": "Chose (\\(−4\\), \\(2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned \\(90^{\\circ}\\) clockwise, (\\(−4\\), \\(2\\)), because \\(270^{\\circ}\\) was read as a quarter-turn; \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise: (\\(4\\), \\(−2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d10-C",
        "description": "Chose (\\(2\\), \\(4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned through \\(180^{\\circ}\\), (\\(2\\), \\(4\\)), instead of \\(270^{\\circ}\\); \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise: (\\(4\\), \\(−2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-WRONGQ:d10-D",
        "description": "Chose (\\(1\\), \\(−2\\))",
        "rootCause": "Wrong Value Reported — Turned the vertex B instead of C: (\\(−2\\), \\(−1\\)) becomes (\\(1\\), \\(−2\\)); the question asks for C': (\\(4\\), \\(−2\\)).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "tier": "C",
    "question": "\\(\\begin{pmatrix}−5\\\\3\\end{pmatrix}\\) takes P' back to P. Find Q', the image of Q(\\(1\\), \\(2\\)).",
    "options": [
      {
        "text": "(\\(−4\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(5\\)). Used the vector back itself to move Q (\\(1 + (−5) = −4\\) and \\(2 + 3 = 5\\)); the image uses the opposite vector \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\), which takes P to P', so Q' is (\\(6\\), \\(−1\\)).",
        "misconceptionId": "G7-REFLECT:d11-A"
      },
      {
        "text": "(\\(6\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(5\\)). Changed the sign of the bottom number only, using \\(\\begin{pmatrix}5\\\\3\\end{pmatrix}\\) \\((2 + 3 = 5)\\); both signs change, so the translation is \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\) and Q' is (\\(6\\), \\(−1\\)).",
        "misconceptionId": "G7-TRANSLATE:d11-B"
      },
      {
        "text": "(\\(−2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(7\\)). Reversed the vector but swapped the two numbers, \\(\\begin{pmatrix}−3\\\\5\\end{pmatrix}\\), and applied it (\\(1 + (−3) = −2\\) and \\(2 + 5 = 7\\)); the numbers keep their places, \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\), so Q' is (\\(6\\), \\(−1\\)).",
        "misconceptionId": "G7-VECTORWAY:d11-C"
      },
      {
        "text": "(\\(6\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. The vector back is \\(\\begin{pmatrix}−5\\\\3\\end{pmatrix}\\), so the translation itself is \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\). Then Q' is (\\(6\\), \\(−1\\)), from \\(1 + 5 = 6\\) and \\(2 + (−3) = −1\\)."
      }
    ],
    "backward": "No Stage 7 source covers the vector that takes an image back to its object; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d11-A",
        "description": "Chose (\\(−4\\), \\(5\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Used the vector back itself to move Q (\\(1 + (−5) = −4\\) and \\(2 + 3 = 5\\)); the image uses the opposite vector \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\), which takes P to P', so Q' is (\\(6\\), \\(−1\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d11-B",
        "description": "Chose (\\(6\\), \\(5\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Changed the sign of the bottom number only, using \\(\\begin{pmatrix}5\\\\3\\end{pmatrix}\\) \\((2 + 3 = 5)\\); both signs change, so the translation is \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\) and Q' is (\\(6\\), \\(−1\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-VECTORWAY:d11-C",
        "description": "Chose (\\(−2\\), \\(7\\))",
        "rootCause": "Translation Vector Used the Wrong Way (Coordinates) — Reversed the vector but swapped the two numbers, \\(\\begin{pmatrix}−3\\\\5\\end{pmatrix}\\), and applied it (\\(1 + (−3) = −2\\) and \\(2 + 5 = 7\\)); the numbers keep their places, \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\), so Q' is (\\(6\\), \\(−1\\)).",
        "remediation": "Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "tier": "S",
    "question": "A \\(28\\) cm side is the image under scale factor \\(4\\). Find the object side.",
    "options": [
      {
        "text": "\\(112\\) cm",
        "correct": false,
        "feedback": "Chose \\(112\\) cm. Multiplied the image side by the scale factor, \\(4 × 28 = 112\\), which goes the wrong way; the image is \\(4\\) times the object, so the object side is \\(28 ÷ 4 = 7\\) cm.",
        "misconceptionId": "G7-ENLARGE:d12-A"
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Took the scale factor from the image side, \\(28 − 4 = 24\\), instead of dividing; the object side is \\(28 ÷ 4 = 7\\) cm.",
        "misconceptionId": "G7-OPSWAP:d12-B"
      },
      {
        "text": "\\(7\\) cm",
        "correct": true,
        "feedback": "Correct. The image side is \\(4\\) times the object side, so the object side is \\(28 ÷ 4 = 7\\) cm."
      },
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Divided by \\(2\\) instead of by the scale factor, \\(28 ÷ 2 = 14\\); the image is \\(4\\) times the object, so the object side is \\(28 ÷ 4 = 7\\) cm.",
        "misconceptionId": "G7-ENLARGE:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers the image side of an enlargement; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ENLARGE:d12-A",
        "description": "Chose \\(112\\) cm",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Multiplied the image side by the scale factor, \\(4 × 28 = 112\\), which goes the wrong way; the image is \\(4\\) times the object, so the object side is \\(28 ÷ 4 = 7\\) cm.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-OPSWAP:d12-B",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Wrong Operation Substituted — Took the scale factor from the image side, \\(28 − 4 = 24\\), instead of dividing; the object side is \\(28 ÷ 4 = 7\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-ENLARGE:d12-D",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Divided by \\(2\\) instead of by the scale factor, \\(28 ÷ 2 = 14\\); the image is \\(4\\) times the object, so the object side is \\(28 ÷ 4 = 7\\) cm.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Bearings",
    "tier": "H",
    "question": "A ship sails \\(250^{\\circ}\\), turns \\(130^{\\circ}\\) clockwise. Which step is first wrong? Step 1: Turn clockwise to reach north: \\(110^{\\circ}\\). Step 2: Turn past north: \\(130^{\\circ} − 110^{\\circ} = 020^{\\circ}\\). Step 3: Back bearing: \\(180^{\\circ} − 020^{\\circ} = 160^{\\circ}\\).",
    "options": [
      {
        "text": "Step 1: Turn clockwise to reach north: \\(110^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 1: Turn clockwise to reach north: \\(110^{\\circ}\\). Doubted the first step, but \\(250^{\\circ}\\) plus \\(110^{\\circ}\\) makes a full turn to north, so \\(110^{\\circ}\\) is right; the fault comes later, in Step 3.",
        "misconceptionId": "G7-STEP:d13-A"
      },
      {
        "text": "Step 2: Turn past north: \\(130^{\\circ} − 110^{\\circ} = 020^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 2: Turn past north: \\(130^{\\circ} − 110^{\\circ} = 020^{\\circ}\\). Blamed the subtraction, but \\(130^{\\circ} − 110^{\\circ} = 020^{\\circ}\\) is the turn that goes past north, so the second leg is \\(020^{\\circ}\\); the fault is in Step 3.",
        "misconceptionId": "G7-STEP:d13-B"
      },
      {
        "text": "Step 3: Back bearing: \\(180^{\\circ} − 020^{\\circ} = 160^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Step 3 takes \\(020^{\\circ}\\) from \\(180^{\\circ}\\), which gives a mirror image and not the opposite direction. A bearing below \\(180^{\\circ}\\) gains \\(180^{\\circ}\\) for the way back, so \\(020^{\\circ} + 180^{\\circ} = 200^{\\circ}\\)."
      },
      {
        "text": "No step is wrong: the back bearing is \\(160^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: the back bearing is \\(160^{\\circ}\\). Accepted \\(160^{\\circ}\\) because \\(180^{\\circ} − 020^{\\circ} = 160^{\\circ}\\) is true arithmetic; the way back adds \\(180^{\\circ}\\) to \\(020^{\\circ}\\), so it is \\(020^{\\circ} + 180^{\\circ} = 200^{\\circ}\\) and Step 3 is wrong.",
        "misconceptionId": "G7-STEP:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers checking written working on bearings; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d13-A",
        "description": "Chose Step 1: Turn clockwise to reach north: \\(110^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Doubted the first step, but \\(250^{\\circ}\\) plus \\(110^{\\circ}\\) makes a full turn to north, so \\(110^{\\circ}\\) is right; the fault comes later, in Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d13-B",
        "description": "Chose Step 2: Turn past north: \\(130^{\\circ} − 110^{\\circ} = 020^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Blamed the subtraction, but \\(130^{\\circ} − 110^{\\circ} = 020^{\\circ}\\) is the turn that goes past north, so the second leg is \\(020^{\\circ}\\); the fault is in Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d13-D",
        "description": "Chose No step is wrong: the back bearing is \\(160^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Accepted \\(160^{\\circ}\\) because \\(180^{\\circ} − 020^{\\circ} = 160^{\\circ}\\) is true arithmetic; the way back adds \\(180^{\\circ}\\) to \\(020^{\\circ}\\), so it is \\(020^{\\circ} + 180^{\\circ} = 200^{\\circ}\\) and Step 3 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Reflection",
    "tier": "T",
    "question": "Reflect A(\\(−3\\), \\(4\\)) in \\(y = −x\\). Which step is first wrong? Step 1: A point in \\(y = −x\\) swaps and changes both signs. Step 2: A(\\(−3\\), \\(4\\)) swaps to (\\(4\\), \\(−3\\)). Step 3: Changing both signs gives (\\(−4\\), \\(3\\)), so A'(\\(−4\\), \\(3\\)).",
    "options": [
      {
        "text": "No step is wrong: A'(\\(−4\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. The rule is right, A(\\(−3\\), \\(4\\)) swaps to (\\(4\\), \\(−3\\)), and changing both signs gives (\\(−4\\), \\(3\\)); every step is right."
      },
      {
        "text": "Step 2: A(\\(−3\\), \\(4\\)) swaps to (\\(4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose Step 2: A(\\(−3\\), \\(4\\)) swaps to (\\(4\\), \\(−3\\)). Kept the minus sign in the first place, reading the swap of (\\(−3\\), \\(4\\)) as (\\(−4\\), \\(3\\)); the minus sign goes with its number, so the swap is (\\(4\\), \\(−3\\)).",
        "misconceptionId": "G7-SIGN:d14-B"
      },
      {
        "text": "Step 3: Changing both signs gives (\\(−4\\), \\(3\\)), so A'(\\(−4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose Step 3: Changing both signs gives (\\(−4\\), \\(3\\)), so A'(\\(−4\\), \\(3\\)). Changed only the first sign of (\\(4\\), \\(−3\\)), getting (\\(−4\\), \\(−3\\)), and doubted Step 3; both signs change, so (\\(4\\), \\(−3\\)) becomes (\\(−4\\), \\(3\\)).",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "Step 1: A point in \\(y = −x\\) swaps and changes both signs",
        "correct": false,
        "feedback": "Chose Step 1: A point in \\(y = −x\\) swaps and changes both signs. Believed \\(y = −x\\) only swaps the coordinates, the rule of \\(y = x\\); \\(y = −x\\) also changes both signs, so Step 1 is right.",
        "misconceptionId": "G7-STEP:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in a reflection working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d14-B",
        "description": "Chose Step 2: A(\\(−3\\), \\(4\\)) swaps to (\\(4\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Kept the minus sign in the first place, reading the swap of (\\(−3\\), \\(4\\)) as (\\(−4\\), \\(3\\)); the minus sign goes with its number, so the swap is (\\(4\\), \\(−3\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 3: Changing both signs gives (\\(−4\\), \\(3\\)), so A'(\\(−4\\), \\(3\\))",
        "rootCause": "Error Location Misidentified — Changed only the first sign of (\\(4\\), \\(−3\\)), getting (\\(−4\\), \\(−3\\)), and doubted Step 3; both signs change, so (\\(4\\), \\(−3\\)) becomes (\\(−4\\), \\(3\\)).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-D",
        "description": "Chose Step 1: A point in \\(y = −x\\) swaps and changes both signs",
        "rootCause": "Error Location Misidentified — Believed \\(y = −x\\) only swaps the coordinates, the rule of \\(y = x\\); \\(y = −x\\) also changes both signs, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "tier": "C",
    "question": "Rectangle with sides parallel to the axes: opposite corners A(\\(−5\\), \\(2\\)), C(\\(2\\), \\(7\\)). Find the perimeter.",
    "options": [
      {
        "text": "\\(12\\) units",
        "correct": false,
        "feedback": "Chose \\(12\\) units. Added one width and one height, \\(7 + 5 = 12\\) units, and stopped. A rectangle has two of each: \\(2 × (7 + 5) = 24\\) units.",
        "misconceptionId": "G7-OTHER:d15-A"
      },
      {
        "text": "\\(16\\) units",
        "correct": false,
        "feedback": "Chose \\(16\\) units. Subtracted the sizes of the first numbers, \\(5 − 2 = 3\\), as if both corners were on one side of the \\(y\\)-axis, then \\(2 × (3 + 5) = 16\\). They are on opposite sides, so the width is \\(5 + 2 = 7\\) and the perimeter is \\(2 × (7 + 5) = 24\\) units.",
        "misconceptionId": "G7-REFLECT:d15-B"
      },
      {
        "text": "\\(28\\) units",
        "correct": false,
        "feedback": "Chose \\(28\\) units. Counted grid points along the sides, \\(8\\) and \\(6\\), both ends included, then \\(2 × (8 + 6) = 28\\). The sides are the steps between corners, \\(7\\) and \\(5\\), so the perimeter is \\(2 × (7 + 5) = 24\\) units.",
        "misconceptionId": "G7-GRIDDIST:d15-C"
      },
      {
        "text": "\\(24\\) units",
        "correct": true,
        "feedback": "Correct. The width is \\(5 + 2 = 7\\) units and the height is \\(7 − 2 = 5\\) units, so the perimeter is \\(2 × (7 + 5) = 24\\) units."
      }
    ],
    "backward": "No Stage 7 source covers the perimeter of a rectangle from its vertices; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d15-A",
        "description": "Chose \\(12\\) units",
        "rootCause": "Not Yet Grouped (Grade 7) — Added one width and one height, \\(7 + 5 = 12\\) units, and stopped.",
        "remediation": "A rectangle has two of each: \\(2 × (7 + 5) = 24\\) units."
      },
      {
        "misconceptionId": "G7-REFLECT:d15-B",
        "description": "Chose \\(16\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted the sizes of the first numbers, \\(5 − 2 = 3\\), as if both corners were on one side of the \\(y\\)-axis, then \\(2 × (3 + 5) = 16\\).",
        "remediation": "They are on opposite sides, so the width is \\(5 + 2 = 7\\) and the perimeter is \\(2 × (7 + 5) = 24\\) units."
      },
      {
        "misconceptionId": "G7-GRIDDIST:d15-C",
        "description": "Chose \\(28\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted grid points along the sides, \\(8\\) and \\(6\\), both ends included, then \\(2 × (8 + 6) = 28\\).",
        "remediation": "The sides are the steps between corners, \\(7\\) and \\(5\\), so the perimeter is \\(2 × (7 + 5) = 24\\) units."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Rotation",
    "tier": "S",
    "question": "A half-turn takes A to A'. Find its centre.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 320\" width=\"320\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 4 and y from −2 to 7; point A is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 4 and y from −2 to 7; point A is plotted at a grid point, for its coordinates to be read from the picture; point A prime is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"298\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,230 295,225 295,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"296\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"169\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"62\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-A'\" cx=\"230\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(6\\)). Added the coordinates of A and A', (\\(−2\\), \\(6\\)), and did not halve them; the midpoint is (\\(−1\\), \\(3\\)).",
        "misconceptionId": "G7-MIDPOINT:d16-A"
      },
      {
        "text": "(\\(−1\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. The centre is the midpoint of A and A': half of \\(−4 + 2\\) is \\(−1\\) and half of \\(5 + 1\\) is \\(3\\), so (\\(−1\\), \\(3\\))."
      },
      {
        "text": "(\\(6\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−4\\)). Found how far A' is from A, (\\(6\\), \\(−4\\)), which is a move and not a centre; the midpoint is (\\(−1\\), \\(3\\)).",
        "misconceptionId": "G7-TRANSLATE:d16-C"
      },
      {
        "text": "(\\(1\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−3\\)). Found the midpoint and then changed both signs, (\\(1\\), \\(−3\\)); the midpoint itself is the centre: (\\(−1\\), \\(3\\)).",
        "misconceptionId": "G7-MIDPOINT:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers the centre of a half-turn from a point and its image; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIDPOINT:d16-A",
        "description": "Chose (\\(−2\\), \\(6\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added the coordinates of A and A', (\\(−2\\), \\(6\\)), and did not halve them; the midpoint is (\\(−1\\), \\(3\\)).",
        "remediation": "Midpoint = (half the sum of the first numbers, half the sum of the second numbers). Halve both sums."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d16-C",
        "description": "Chose (\\(6\\), \\(−4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Found how far A' is from A, (\\(6\\), \\(−4\\)), which is a move and not a centre; the midpoint is (\\(−1\\), \\(3\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-MIDPOINT:d16-D",
        "description": "Chose (\\(1\\), \\(−3\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Found the midpoint and then changed both signs, (\\(1\\), \\(−3\\)); the midpoint itself is the centre: (\\(−1\\), \\(3\\)).",
        "remediation": "Midpoint = (half the sum of the first numbers, half the sum of the second numbers). Halve both sums."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "tier": "H",
    "question": "A(\\(−3\\), \\(4\\)) maps to A'(\\(2\\), \\(1\\)). B' is (\\(−1\\), \\(3\\)). First wrong step in finding B? Step 1: First number of the vector: \\(2 − (−3) = 5\\). Step 2: Second number of the vector: \\(1 − 4 = −3\\). Step 3: First coordinate of B: \\(−1 + 5 = 4\\). Step 4: Second coordinate of B: \\(3 + (−3) = 0\\).",
    "options": [
      {
        "text": "Step 3: first coordinate of B, \\(−1 + 5 = 4\\)",
        "correct": true,
        "feedback": "Correct. The vector is \\(\\begin{pmatrix}5\\\\−3\\end{pmatrix}\\) and B' is the image, so B is B' take away the vector: \\(−1 − 5 = −6\\), not \\(−1 + 5 = 4\\). Step 3 is the first line that goes wrong."
      },
      {
        "text": "Step 2: second number of the vector, \\(1 − 4 = −3\\)",
        "correct": false,
        "feedback": "Chose Step 2: second number of the vector, \\(1 − 4 = −3\\). Thought the vector is the object minus the image, \\(4 − 1 = 3\\); it is the image minus the object, so \\(−3\\) is right and the slip is in Step 3.",
        "misconceptionId": "G7-STEP:d17-B"
      },
      {
        "text": "Step 1: first number of the vector, \\(2 − (−3) = 5\\)",
        "correct": false,
        "feedback": "Chose Step 1: first number of the vector, \\(2 − (−3) = 5\\). Thought the first number should be \\(2 − 3 = −1\\), ignoring the minus sign on \\(−3\\); subtracting \\(−3\\) is adding \\(3\\), so \\(5\\) is right and the slip is in Step 3.",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "Step 4: second coordinate of B, \\(3 + (−3) = 0\\)",
        "correct": false,
        "feedback": "Chose Step 4: second coordinate of B, \\(3 + (−3) = 0\\). Saw that \\(3 + (−3)\\) is wrong (it should be \\(3 − (−3) = 6\\)) but it is the second wrong line; Step 3 already added the vector instead of taking it away.",
        "misconceptionId": "G7-STEP:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in a translation working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d17-B",
        "description": "Chose Step 2: second number of the vector, \\(1 − 4 = −3\\)",
        "rootCause": "Error Location Misidentified — Thought the vector is the object minus the image, \\(4 − 1 = 3\\); it is the image minus the object, so \\(−3\\) is right and the slip is in Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose Step 1: first number of the vector, \\(2 − (−3) = 5\\)",
        "rootCause": "Error Location Misidentified — Thought the first number should be \\(2 − 3 = −1\\), ignoring the minus sign on \\(−3\\); subtracting \\(−3\\) is adding \\(3\\), so \\(5\\) is right and the slip is in Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d17-D",
        "description": "Chose Step 4: second coordinate of B, \\(3 + (−3) = 0\\)",
        "rootCause": "Error Location Misidentified — Saw that \\(3 + (−3)\\) is wrong (it should be \\(3 − (−3) = 6\\)) but it is the second wrong line; Step 3 already added the vector instead of taking it away.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "tier": "H",
    "question": "Triangle ABC is enlarged from corner A; B goes to B'. Find C'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 320\" width=\"292\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 2 and y from −4 to 5; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; a dashed construction line is drawn from a centre through a point and its image.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 2 and y from −4 to 5; point A is plotted at a grid point, for its coordinates to be read from the picture; point B is plotted at a grid point, for its coordinates to be read from the picture; point C is plotted at a grid point, for its coordinates to be read from the picture; point B prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices A, B, C is drawn; a dashed construction line is drawn from a centre through a point and its image.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"90,230 118,230 118,174\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"270\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,174 267,169 267,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"296\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"197\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"ray\" x1=\"90\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"118\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"118\" y=\"252\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"118\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-B'\" cx=\"174\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"174\" y=\"221\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−2\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(2\\)). Took the move of B, from (\\(−3\\), \\(−2\\)) to (\\(−1\\), \\(−2\\)), which is \\(2\\), as the scale factor; B' is \\(3\\) right of A against \\(1\\) for B, so the scale factor is \\(3\\) and C' is (\\(−4 + 3\\), \\(−2 + 6\\)), which is (\\(−1\\), \\(4\\)).",
        "misconceptionId": "G7-ENLARGE:d18-A"
      },
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(6\\)). Tripled the move from A, \\(3\\) times (\\(1\\), \\(2\\)) is (\\(3\\), \\(6\\)), and did not add A(\\(−4\\), \\(−2\\)) back; C' is (\\(−4 + 3\\), \\(−2 + 6\\)), which is (\\(−1\\), \\(4\\)).",
        "misconceptionId": "G7-TRANSLATE:d18-B"
      },
      {
        "text": "(\\(−1\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. B is \\(1\\) right of the corner A and B' is \\(3\\) right of A, so the scale factor is \\(3\\). C is \\(1\\) right and \\(2\\) up from A, so C' is \\(3\\) right and \\(6\\) up: (\\(−4 + 3\\), \\(−2 + 6\\)), which is (\\(−1\\), \\(4\\))."
      },
      {
        "text": "(\\(−1\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(0\\)). Tripled the move right, \\(3 × 1 = 3\\), but not the move up, so the second number is \\(−2 + 2 = 0\\); both moves are tripled, \\(3 × 2 = 6\\), so C' is (\\(−4 + 3\\), \\(−2 + 6\\)), which is (\\(−1\\), \\(4\\)).",
        "misconceptionId": "G7-TRANSLATE:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers an enlargement whose centre is a corner of the shape; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ENLARGE:d18-A",
        "description": "Chose (\\(−2\\), \\(2\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Took the move of B, from (\\(−3\\), \\(−2\\)) to (\\(−1\\), \\(−2\\)), which is \\(2\\), as the scale factor; B' is \\(3\\) right of A against \\(1\\) for B, so the scale factor is \\(3\\) and C' is (\\(−4 + 3\\), \\(−2 + 6\\)), which is (\\(−1\\), \\(4\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d18-B",
        "description": "Chose (\\(3\\), \\(6\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Tripled the move from A, \\(3\\) times (\\(1\\), \\(2\\)) is (\\(3\\), \\(6\\)), and did not add A(\\(−4\\), \\(−2\\)) back; C' is (\\(−4 + 3\\), \\(−2 + 6\\)), which is (\\(−1\\), \\(4\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:d18-D",
        "description": "Chose (\\(−1\\), \\(0\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Tripled the move right, \\(3 × 1 = 3\\), but not the move up, so the second number is \\(−2 + 2 = 0\\); both moves are tripled, \\(3 × 2 = 6\\), so C' is (\\(−4 + 3\\), \\(−2 + 6\\)), which is (\\(−1\\), \\(4\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "tier": "H",
    "question": "Rectangle, sides parallel to the axes, centre M, vertex P. Find the perimeter.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point P at (−6, −4); point M at (−1, 0); segment PM is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point P at (−6, −4); point M at (−1, 0); segment PM is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"314\" x2=\"230\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"332\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-M\" cx=\"230\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"194\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">M</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(28\\) units",
        "correct": false,
        "feedback": "Chose \\(28\\) units. Found the width \\(10\\) but used the distance of P from the \\(x\\)-axis, \\(4\\), as the height, \\(2 × (10 + 4) = 28\\). The height runs from P to the opposite vertex: \\(4 + 4 = 8\\), so the perimeter is \\(2 × (10 + 8) = 36\\) units.",
        "misconceptionId": "G7-REFLECT:d19-A"
      },
      {
        "text": "\\(18\\) units",
        "correct": false,
        "feedback": "Chose \\(18\\) units. Treated M as the opposite corner, so the width is \\(5\\) and the height is \\(4\\), and \\(2 × (5 + 4) = 18\\). M is the centre: the opposite vertex is (\\(4\\), \\(4\\)), the sides are \\(10\\) and \\(8\\), and the perimeter is \\(2 × (10 + 8) = 36\\) units.",
        "misconceptionId": "G7-MAPSCALE:d19-B"
      },
      {
        "text": "\\(40\\) units",
        "correct": false,
        "feedback": "Chose \\(40\\) units. Found the width \\(10\\) but treated the shape as a square on that side, \\(4 × 10 = 40\\). The height is \\(4 + 4 = 8\\), so the perimeter is \\(2 × (10 + 8) = 36\\) units.",
        "misconceptionId": "G7-REPEAT:d19-C"
      },
      {
        "text": "\\(36\\) units",
        "correct": true,
        "feedback": "Correct. The opposite vertex has first number \\(2 × (−1) − (−6) = 4\\) and second number \\(2 × 0 − (−4) = 4\\), so it is (\\(4\\), \\(4\\)). The width is \\(6 + 4 = 10\\) units and the height is \\(4 + 4 = 8\\) units, so the perimeter is \\(2 × (10 + 8) = 36\\) units."
      }
    ],
    "backward": "No Stage 7 source covers the perimeter of a rectangle from its centre and a vertex; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REFLECT:d19-A",
        "description": "Chose \\(28\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found the width \\(10\\) but used the distance of P from the \\(x\\)-axis, \\(4\\), as the height, \\(2 × (10 + 4) = 28\\).",
        "remediation": "The height runs from P to the opposite vertex: \\(4 + 4 = 8\\), so the perimeter is \\(2 × (10 + 8) = 36\\) units."
      },
      {
        "misconceptionId": "G7-MAPSCALE:d19-B",
        "description": "Chose \\(18\\) units",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Treated M as the opposite corner, so the width is \\(5\\) and the height is \\(4\\), and \\(2 × (5 + 4) = 18\\).",
        "remediation": "M is the centre: the opposite vertex is (\\(4\\), \\(4\\)), the sides are \\(10\\) and \\(8\\), and the perimeter is \\(2 × (10 + 8) = 36\\) units."
      },
      {
        "misconceptionId": "G7-REPEAT:d19-C",
        "description": "Chose \\(40\\) units",
        "rootCause": "Repeating Pattern Position Miscounted — Found the width \\(10\\) but treated the shape as a square on that side, \\(4 × 10 = 40\\).",
        "remediation": "The height is \\(4 + 4 = 8\\), so the perimeter is \\(2 × (10 + 8) = 36\\) units."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Rotation",
    "tier": "H",
    "question": "Triangle ABC is turned \\(270^{\\circ}\\) clockwise about vertex A(\\(1\\), \\(−1\\)). Find C'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 320\" width=\"404\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 8 and y from −3 to 6; point A at (1, −1); point B at (6, −1); point C at (6, 2); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 8 and y from −3 to 6; point A at (1, −1); point B at (6, −1); point C at (6, 2); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"174,230 314,230 314,146\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"296\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"141\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"314\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(4\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−6\\)). Turned \\(90^{\\circ}\\) clockwise about A, offset (\\(5\\), \\(3\\)) to (\\(3\\), \\(−5\\)), then (\\(4\\), \\(−6\\)); \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise: (\\(−2\\), \\(4\\)).",
        "misconceptionId": "G7-ROTATE:d20-A"
      },
      {
        "text": "(\\(−2\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. C is \\(5\\) right and \\(3\\) up from A; \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise, which makes it \\(3\\) left and \\(5\\) up from A, so C' is at (\\(−2\\), \\(4\\))."
      },
      {
        "text": "(\\(−2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(6\\)). Turned about the origin, (\\(−2\\), \\(6\\)), instead of about A; the centre is the vertex A(\\(1\\), \\(−1\\)): (\\(−2\\), \\(4\\)).",
        "misconceptionId": "G7-ROTATE:d20-C"
      },
      {
        "text": "(\\(−3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(5\\)). Turned the offset to (\\(−3\\), \\(5\\)) and never added A back; adding A(\\(1\\), \\(−1\\)) gives (\\(−2\\), \\(4\\)).",
        "misconceptionId": "G7-ROTATE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers a quarter-turn about a centre other than the origin; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d20-A",
        "description": "Chose (\\(4\\), \\(−6\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned \\(90^{\\circ}\\) clockwise about A, offset (\\(5\\), \\(3\\)) to (\\(3\\), \\(−5\\)), then (\\(4\\), \\(−6\\)); \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise: (\\(−2\\), \\(4\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d20-C",
        "description": "Chose (\\(−2\\), \\(6\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned about the origin, (\\(−2\\), \\(6\\)), instead of about A; the centre is the vertex A(\\(1\\), \\(−1\\)): (\\(−2\\), \\(4\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d20-D",
        "description": "Chose (\\(−3\\), \\(5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the offset to (\\(−3\\), \\(5\\)) and never added A back; adding A(\\(1\\), \\(−1\\)) gives (\\(−2\\), \\(4\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Translation by a vector",
    "question": "P(\\(3\\), \\(−2\\)) slides to P'(\\(−2\\), \\(2\\)). Q' is (\\(1\\), \\(−3\\)). First wrong step in finding Q? Step 1: First number of the vector: \\(−2 − 3 = −5\\). Step 2: Second number of the vector: \\(2 − (−2) = 4\\). Step 3: First coordinate of Q: \\(1 − 5 = −4\\). Step 4: Second coordinate of Q: \\(−3 − 4 = −7\\).",
    "options": [
      {
        "text": "Step 1: first number of the vector, \\(−2 − 3 = −5\\)",
        "correct": false,
        "feedback": "Chose Step 1: first number of the vector, \\(−2 − 3 = −5\\). Thought the first number should come from the second coordinates, \\(2 − (−2) = 4\\); the top number is the change in the first coordinate, so Step 1 is right and Step 3 is the first wrong line.",
        "misconceptionId": "G7-STEP:r1-A"
      },
      {
        "text": "Step 2: second number of the vector, \\(2 − (−2) = 4\\)",
        "correct": false,
        "feedback": "Chose Step 2: second number of the vector, \\(2 − (−2) = 4\\). Thought the two second coordinates should be added, \\(2 + (−2) = 0\\); the vector is the change from P to P', so Step 2 is right and Step 3 is the first wrong line.",
        "misconceptionId": "G7-STEP:r1-B"
      },
      {
        "text": "Step 3: first coordinate of Q, \\(1 − 5 = −4\\)",
        "correct": true,
        "feedback": "Correct. Q' is the image, so Q is Q' with the vector taken away: \\(1 − (−5) = 6\\), not \\(1 − 5 = −4\\); Step 3 dropped the minus sign on \\(−5\\) and is the first line that goes wrong."
      },
      {
        "text": "Step 4: second coordinate of Q, \\(−3 − 4 = −7\\)",
        "correct": false,
        "feedback": "Chose Step 4: second coordinate of Q, \\(−3 − 4 = −7\\). Thought it should be \\(−3 + 4 = 1\\), adding the vector; Q is Q' with the vector taken away, so \\(−3 − 4 = −7\\) is right and the first wrong line is Step 3.",
        "misconceptionId": "G7-STEP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a translation working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r1-A",
        "description": "Chose Step 1: first number of the vector, \\(−2 − 3 = −5\\)",
        "rootCause": "Error Location Misidentified — Thought the first number should come from the second coordinates, \\(2 − (−2) = 4\\); the top number is the change in the first coordinate, so Step 1 is right and Step 3 is the first wrong line.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r1-B",
        "description": "Chose Step 2: second number of the vector, \\(2 − (−2) = 4\\)",
        "rootCause": "Error Location Misidentified — Thought the two second coordinates should be added, \\(2 + (−2) = 0\\); the vector is the change from P to P', so Step 2 is right and Step 3 is the first wrong line.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r1-D",
        "description": "Chose Step 4: second coordinate of Q, \\(−3 − 4 = −7\\)",
        "rootCause": "Error Location Misidentified — Thought it should be \\(−3 + 4 = 1\\), adding the vector; Q is Q' with the vector taken away, so \\(−3 − 4 = −7\\) is right and the first wrong line is Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Triangle PQR is enlarged from corner P; Q goes to Q'. Find R'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 292\" width=\"376\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 8 and y from −5 to 3; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; point R is plotted at a grid point, for its coordinates to be read from the picture; point Q prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices P, Q, R is drawn; a dashed construction line is drawn from a centre through a point and its image.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 8 and y from −5 to 3; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; point R is plotted at a grid point, for its coordinates to be read from the picture; point Q prime is plotted at a grid point, for its coordinates to be read from the picture; the object shape with vertices P, Q, R is drawn; a dashed construction line is drawn from a centre through a point and its image.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"90,202 146,202 146,174\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"354\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,118 351,113 351,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"268\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"258\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"286\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"314\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"342\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"origin\" x=\"113\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"ray\" x1=\"90\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#6b7280\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"220\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"146\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"224\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"146\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-Q'\" cx=\"314\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q′</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(2\\)). Added the scale factor \\(4\\) to each number of the move from P, (\\(2 + 4\\), \\(1 + 4\\)), which is (\\(6\\), \\(5\\)), and so got R' as (\\(−1 + 6\\), \\(−3 + 5\\)), which is (\\(5\\), \\(2\\)); the move is multiplied, \\(4\\) times (\\(2\\), \\(1\\)) is (\\(8\\), \\(4\\)), so R' is (\\(−1 + 8\\), \\(−3 + 4\\)), which is (\\(7\\), \\(1\\)).",
        "misconceptionId": "G7-ENLARGE:r2-A"
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(5\\)). Swapped the two numbers of the move, \\(4\\) times (\\(1\\), \\(2\\)) is (\\(4\\), \\(8\\)), instead of (\\(4 × 2\\), \\(4 × 1\\)), which is (\\(8\\), \\(4\\)); R' is (\\(−1 + 8\\), \\(−3 + 4\\)), which is (\\(7\\), \\(1\\)).",
        "misconceptionId": "G7-TRANSLATE:r2-B"
      },
      {
        "text": "(\\(8\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(4\\)). Multiplied the move from P, \\(4\\) times (\\(2\\), \\(1\\)) is (\\(8\\), \\(4\\)), and did not add P(\\(−1\\), \\(−3\\)) back; R' is (\\(−1 + 8\\), \\(−3 + 4\\)), which is (\\(7\\), \\(1\\)).",
        "misconceptionId": "G7-TRANSLATE:r2-C"
      },
      {
        "text": "(\\(7\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. Q is \\(2\\) right of the corner P and Q' is \\(8\\) right of P, so the scale factor is \\(4\\). R is \\(2\\) right and \\(1\\) up from P, so R' is \\(8\\) right and \\(4\\) up: (\\(−1 + 8\\), \\(−3 + 4\\)), which is (\\(7\\), \\(1\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an enlargement whose centre is a corner of the shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ENLARGE:r2-A",
        "description": "Chose (\\(5\\), \\(2\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the scale factor \\(4\\) to each number of the move from P, (\\(2 + 4\\), \\(1 + 4\\)), which is (\\(6\\), \\(5\\)), and so got R' as (\\(−1 + 6\\), \\(−3 + 5\\)), which is (\\(5\\), \\(2\\)); the move is multiplied, \\(4\\) times (\\(2\\), \\(1\\)) is (\\(8\\), \\(4\\)), so R' is (\\(−1 + 8\\), \\(−3 + 4\\)), which is (\\(7\\), \\(1\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r2-B",
        "description": "Chose (\\(3\\), \\(5\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Swapped the two numbers of the move, \\(4\\) times (\\(1\\), \\(2\\)) is (\\(4\\), \\(8\\)), instead of (\\(4 × 2\\), \\(4 × 1\\)), which is (\\(8\\), \\(4\\)); R' is (\\(−1 + 8\\), \\(−3 + 4\\)), which is (\\(7\\), \\(1\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r2-C",
        "description": "Chose (\\(8\\), \\(4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Multiplied the move from P, \\(4\\) times (\\(2\\), \\(1\\)) is (\\(8\\), \\(4\\)), and did not add P(\\(−1\\), \\(−3\\)) back; R' is (\\(−1 + 8\\), \\(−3 + 4\\)), which is (\\(7\\), \\(1\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Rectangle, sides parallel to the axes, has vertex T and centre N. Find its perimeter.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 516\" width=\"516\" height=\"516\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −8 to 8; point T at (−3, 6); point N at (0, 2); segment TN is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −8 to 8; point T at (−3, 6); point N at (0, 2); segment TN is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"482\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"482\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"482\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"482\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"494\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,258 491,253 491,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"492\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"253\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"253\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"253\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"174\" y1=\"90\" x2=\"258\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-T\" cx=\"174\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n<circle class=\"pt\" id=\"pt-N\" cx=\"258\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">N</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(28\\) units",
        "correct": true,
        "feedback": "Correct. The opposite vertex has first number \\(2 × 0 − (−3) = 3\\) and second number \\(2 × 2 − 6 = −2\\), so it is (\\(3\\), \\(−2\\)). The width is \\(3 + 3 = 6\\) units and the height is \\(6 + 2 = 8\\) units, so the perimeter is \\(2 × (6 + 8) = 28\\) units."
      },
      {
        "text": "\\(22\\) units",
        "correct": false,
        "feedback": "Chose \\(22\\) units. Counted the long sides twice but one short side once, \\(2 × 8 + 6 = 22\\). Both short sides count: \\(2 × (6 + 8) = 28\\) units.",
        "misconceptionId": "G7-COUNT:r3-B"
      },
      {
        "text": "\\(20\\) units",
        "correct": false,
        "feedback": "Chose \\(20\\) units. Found the opposite vertex (\\(3\\), \\(−2\\)) but took the height as \\(6 − 2 = 4\\), as if both vertices were above the \\(x\\)-axis, then \\(2 × (6 + 4) = 20\\). They are on opposite sides, so the height is \\(6 + 2 = 8\\) and the perimeter is \\(2 × (6 + 8) = 28\\) units.",
        "misconceptionId": "G7-REFLECT:r3-C"
      },
      {
        "text": "\\(14\\) units",
        "correct": false,
        "feedback": "Chose \\(14\\) units. Treated N as the opposite corner, so the width is \\(3\\) and the height is \\(4\\), and \\(2 × (3 + 4) = 14\\). N is the centre: the opposite vertex is (\\(3\\), \\(−2\\)), the sides are \\(6\\) and \\(8\\), and the perimeter is \\(2 × (6 + 8) = 28\\) units.",
        "misconceptionId": "G7-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the perimeter of a rectangle from its centre and a vertex.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r3-B",
        "description": "Chose \\(22\\) units",
        "rootCause": "Counting Off-By-One — Counted the long sides twice but one short side once, \\(2 × 8 + 6 = 22\\).",
        "remediation": "Both short sides count: \\(2 × (6 + 8) = 28\\) units."
      },
      {
        "misconceptionId": "G7-REFLECT:r3-C",
        "description": "Chose \\(20\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found the opposite vertex (\\(3\\), \\(−2\\)) but took the height as \\(6 − 2 = 4\\), as if both vertices were above the \\(x\\)-axis, then \\(2 × (6 + 4) = 20\\).",
        "remediation": "They are on opposite sides, so the height is \\(6 + 2 = 8\\) and the perimeter is \\(2 × (6 + 8) = 28\\) units."
      },
      {
        "misconceptionId": "G7-WRONGOP:r3-D",
        "description": "Chose \\(14\\) units",
        "rootCause": "Wrong Operation Substituted — Treated N as the opposite corner, so the width is \\(3\\) and the height is \\(4\\), and \\(2 × (3 + 4) = 14\\).",
        "remediation": "N is the centre: the opposite vertex is (\\(3\\), \\(−2\\)), the sides are \\(6\\) and \\(8\\), and the perimeter is \\(2 × (6 + 8) = 28\\) units."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "N(\\(1\\), \\(−3\\)) is the midpoint of P(\\(5\\), \\(1\\)) and Q. Find the midpoint of NQ.",
    "options": [
      {
        "text": "(\\(−3\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−7\\)). Worked out the end Q, \\(2 × 1 − 5 = −3\\) and \\(2 × (−3) − 1 = −7\\), and gave it as the answer. The question asks for the midpoint of NQ: \\((1 + (−3)) ÷ 2 = −1\\) and \\((−3 + (−7)) ÷ 2 = −5\\).",
        "misconceptionId": "G7-XNOTANGLE:r4-A"
      },
      {
        "text": "(\\(−1\\), \\(−5\\))",
        "correct": true,
        "feedback": "Correct. Q is double N minus P: \\(2 × 1 − 5 = −3\\) and \\(2 × (−3) − 1 = −7\\), so Q is (\\(−3\\), \\(−7\\)). The midpoint of NQ has first number \\((1 + (−3)) ÷ 2 = −1\\) and second number \\((−3 + (−7)) ÷ 2 = −5\\), so it is (\\(−1\\), \\(−5\\))."
      },
      {
        "text": "(\\(−3\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−3\\)). Found Q correctly but wrote its numbers the wrong way round, (\\(−7\\), \\(−3\\)), before taking the midpoint with N. Q is (\\(−3\\), \\(−7\\)), so the midpoint of NQ is (\\(−1\\), \\(−5\\)).",
        "misconceptionId": "G7-MIDPOINT:r4-C"
      },
      {
        "text": "(\\(4\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−4\\)). Added P to the doubled midpoint, \\(2 + 5 = 7\\) and \\(−6 + 1 = −5\\), to get Q as (\\(7\\), \\(−5\\)). Q is double N minus P, which is (\\(−3\\), \\(−7\\)), so the midpoint of NQ is (\\(−1\\), \\(−5\\)).",
        "misconceptionId": "G7-MIDPOINT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the other end of a segment from one end and its midpoint, then a midpoint of part of it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-XNOTANGLE:r4-A",
        "description": "Chose (\\(−3\\), \\(−7\\))",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Worked out the end Q, \\(2 × 1 − 5 = −3\\) and \\(2 × (−3) − 1 = −7\\), and gave it as the answer.",
        "remediation": "The question asks for the midpoint of NQ: \\((1 + (−3)) ÷ 2 = −1\\) and \\((−3 + (−7)) ÷ 2 = −5\\)."
      },
      {
        "misconceptionId": "G7-MIDPOINT:r4-C",
        "description": "Chose (\\(−3\\), \\(−3\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Found Q correctly but wrote its numbers the wrong way round, (\\(−7\\), \\(−3\\)), before taking the midpoint with N.",
        "remediation": "Q is (\\(−3\\), \\(−7\\)), so the midpoint of NQ is (\\(−1\\), \\(−5\\))."
      },
      {
        "misconceptionId": "G7-MIDPOINT:r4-D",
        "description": "Chose (\\(4\\), \\(−4\\))",
        "rootCause": "Midpoint Not Halved (Coordinates) — Added P to the doubled midpoint, \\(2 + 5 = 7\\) and \\(−6 + 1 = −5\\), to get Q as (\\(7\\), \\(−5\\)).",
        "remediation": "Q is double N minus P, which is (\\(−3\\), \\(−7\\)), so the midpoint of NQ is (\\(−1\\), \\(−5\\))."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Half-turn about Q maps A(\\(−3\\), \\(−1\\)) to A'(\\(5\\), \\(−5\\)). Turn B(\\(−1\\), \\(−6\\)) \\(90^{\\circ}\\) clockwise about Q. Find B'.",
    "options": [
      {
        "text": "(\\(−4\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(5\\)). Turned the offset to (\\(−3\\), \\(2\\)) but subtracted Q(\\(1\\), \\(−3\\)) instead of adding it, (\\(−4\\), \\(5\\)); adding Q gives (\\(−2\\), \\(−1\\)).",
        "misconceptionId": "G7-OPSWAP:r5-A"
      },
      {
        "text": "(\\(4\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−5\\)). Read the turn as anticlockwise, which sends B to (\\(4\\), \\(−5\\)); the quarter-turn is clockwise, so B' is (\\(−2\\), \\(−1\\)).",
        "misconceptionId": "G7-ROTATE:r5-B"
      },
      {
        "text": "(\\(2\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−3\\)). Added A and A' to get (\\(2\\), \\(−6\\)), did not halve it, and turned B about that point; Q is the midpoint (\\(1\\), \\(−3\\)), giving (\\(−2\\), \\(−1\\)).",
        "misconceptionId": "G7-ROTATE:r5-C"
      },
      {
        "text": "(\\(−2\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. Q is the midpoint of A and A', (\\(1\\), \\(−3\\)); B is \\(2\\) left and \\(3\\) down from Q; a quarter-turn clockwise makes that \\(3\\) left and \\(2\\) up, so B' is at (\\(−2\\), \\(−1\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a quarter-turn about the centre of a half-turn.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r5-A",
        "description": "Chose (\\(−4\\), \\(5\\))",
        "rootCause": "Wrong Operation Substituted — Turned the offset to (\\(−3\\), \\(2\\)) but subtracted Q(\\(1\\), \\(−3\\)) instead of adding it, (\\(−4\\), \\(5\\)); adding Q gives (\\(−2\\), \\(−1\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-ROTATE:r5-B",
        "description": "Chose (\\(4\\), \\(−5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Read the turn as anticlockwise, which sends B to (\\(4\\), \\(−5\\)); the quarter-turn is clockwise, so B' is (\\(−2\\), \\(−1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:r5-C",
        "description": "Chose (\\(2\\), \\(−3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Added A and A' to get (\\(2\\), \\(−6\\)), did not halve it, and turned B about that point; Q is the midpoint (\\(1\\), \\(−3\\)), giving (\\(−2\\), \\(−1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Enlargement",
    "question": "Triangle PQR has P(\\(−3\\), \\(−1\\)), Q(\\(−2\\), \\(−1\\)), R(\\(−2\\), \\(1\\)). Enlarged from P, PQ grows to \\(4\\) units. Find R'.",
    "options": [
      {
        "text": "(\\(5\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(3\\)). Swapped the two numbers of the move, \\(4\\) times (\\(2\\), \\(1\\)) is (\\(8\\), \\(4\\)), instead of \\(4\\) times (\\(1\\), \\(2\\)), which is (\\(4\\), \\(8\\)); R' is (\\(−3 + 4\\), \\(−1 + 8\\)), which is (\\(1\\), \\(7\\)).",
        "misconceptionId": "G7-TRANSLATE:r6-A"
      },
      {
        "text": "(\\(1\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. PQ is \\(1\\) unit and P'Q' is \\(4\\) units, so the scale factor is \\(4 ÷ 1 = 4\\). R is \\(1\\) right and \\(2\\) up from the corner P(\\(−3\\), \\(−1\\)), so R' is \\(4 × 1 = 4\\) right and \\(4 × 2 = 8\\) up: (\\(−3 + 4\\), \\(−1 + 8\\)), which is (\\(1\\), \\(7\\))."
      },
      {
        "text": "(\\(−8\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−8\\), \\(4\\)). Multiplied the numbers of R by \\(4\\) as if the centre were the origin, \\(4 × (−2) = −8\\) and \\(4 × 1 = 4\\); the centre is the corner P(\\(−3\\), \\(−1\\)), so multiply the move from P instead.",
        "misconceptionId": "G7-TRANSLATE:r6-C"
      },
      {
        "text": "(\\(−2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(7\\)). Enlarged from Q in place of P: R is \\(2\\) up from Q, \\(4 × 2 = 8\\), so the point is (\\(−2\\), \\(−1 + 8\\)), which is (\\(−2\\), \\(7\\)); the centre is the corner P, and R is \\(1\\) right and \\(2\\) up from P, so R' is (\\(−3 + 4\\), \\(−1 + 8\\)), which is (\\(1\\), \\(7\\)).",
        "misconceptionId": "G7-ENLARGE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an enlargement whose centre is a corner of the shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRANSLATE:r6-A",
        "description": "Chose (\\(5\\), \\(3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Swapped the two numbers of the move, \\(4\\) times (\\(2\\), \\(1\\)) is (\\(8\\), \\(4\\)), instead of \\(4\\) times (\\(1\\), \\(2\\)), which is (\\(4\\), \\(8\\)); R' is (\\(−3 + 4\\), \\(−1 + 8\\)), which is (\\(1\\), \\(7\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-TRANSLATE:r6-C",
        "description": "Chose (\\(−8\\), \\(4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Multiplied the numbers of R by \\(4\\) as if the centre were the origin, \\(4 × (−2) = −8\\) and \\(4 × 1 = 4\\); the centre is the corner P(\\(−3\\), \\(−1\\)), so multiply the move from P instead.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G7-ENLARGE:r6-D",
        "description": "Chose (\\(−2\\), \\(7\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Enlarged from Q in place of P: R is \\(2\\) up from Q, \\(4 × 2 = 8\\), so the point is (\\(−2\\), \\(−1 + 8\\)), which is (\\(−2\\), \\(7\\)); the centre is the corner P, and R is \\(1\\) right and \\(2\\) up from P, so R' is (\\(−3 + 4\\), \\(−1 + 8\\)), which is (\\(1\\), \\(7\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Midpoint and distance on a grid",
    "question": "Rectangle PQRS, sides parallel to the axes: P(\\(5\\), \\(−6\\)), centre N(\\(2\\), \\(−1\\)). Find the vertex above P.",
    "options": [
      {
        "text": "(\\(5\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. The opposite vertex R is double N minus P: \\(2 × 2 − 5 = −1\\) and \\(2 × (−1) − (−6) = 4\\), so R is (\\(−1\\), \\(4\\)). The vertex above P has first number \\(5\\) and second number \\(4\\): it is (\\(5\\), \\(4\\))."
      },
      {
        "text": "(\\(2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(4\\)). Took the first number from the centre N, \\(2\\). The vertex above P is in the same column as P, so its first number is \\(5\\), and its second number is that of R(\\(−1\\), \\(4\\)): it is (\\(5\\), \\(4\\)).",
        "misconceptionId": "G7-COORDORD:r7-B"
      },
      {
        "text": "(\\(5\\), \\(−8\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−8\\)). Added P to the doubled centre for the second number, \\(2 × (−1) + (−6) = −8\\), instead of subtracting it. The second number of R is \\(2 × (−1) − (−6) = 4\\), so the vertex above P is (\\(5\\), \\(4\\)).",
        "misconceptionId": "G7-OPSWAP:r7-C"
      },
      {
        "text": "(\\(−1\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−6\\)). Took the vertex level with P, which has the second number of P, instead of the one above it. The vertex above P has P's first number, \\(5\\), and the second number of R, \\(4\\): it is (\\(5\\), \\(4\\)).",
        "misconceptionId": "G7-GRIDDIST:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the fourth vertex of a rectangle from one vertex and its centre.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORD:r7-B",
        "description": "Chose (\\(2\\), \\(4\\))",
        "rootCause": "Coordinates Written in the Wrong Order — Took the first number from the centre N, \\(2\\).",
        "remediation": "The vertex above P is in the same column as P, so its first number is \\(5\\), and its second number is that of R(\\(−1\\), \\(4\\)): it is (\\(5\\), \\(4\\))."
      },
      {
        "misconceptionId": "G7-OPSWAP:r7-C",
        "description": "Chose (\\(5\\), \\(−8\\))",
        "rootCause": "Wrong Operation Substituted — Added P to the doubled centre for the second number, \\(2 × (−1) + (−6) = −8\\), instead of subtracting it.",
        "remediation": "The second number of R is \\(2 × (−1) − (−6) = 4\\), so the vertex above P is (\\(5\\), \\(4\\))."
      },
      {
        "misconceptionId": "G7-GRIDDIST:r7-D",
        "description": "Chose (\\(−1\\), \\(−6\\))",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Took the vertex level with P, which has the second number of P, instead of the one above it.",
        "remediation": "The vertex above P has P's first number, \\(5\\), and the second number of R, \\(4\\): it is (\\(5\\), \\(4\\))."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Rotation",
    "question": "Triangle DEF turns \\(270^{\\circ}\\) clockwise about (\\(0\\), \\(0\\)). Find F'.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 348\" width=\"404\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 4; point D at (−5, −3); point E at (−5, −1); point F at (−1, −3); the object shape with vertices D, E, F is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 4; point D at (−5, −3); point E at (−5, −1); point F at (−1, −3); the object shape with vertices D, E, F is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"62,230 62,174 174,230\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"382\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,146 379,141 379,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"324\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"197\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"62\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"62\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n<circle class=\"pt\" id=\"pt-F\" cx=\"174\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"174\" y=\"251\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">F</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(1\\)). Turned \\(90^{\\circ}\\) clockwise, (\\(−3\\), \\(1\\)), because \\(270^{\\circ}\\) was read as a quarter-turn; \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise: (\\(3\\), \\(−1\\)).",
        "misconceptionId": "G7-ROTATE:r8-A"
      },
      {
        "text": "(\\(−3\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−1\\)). Swapped the numbers and kept both signs, (\\(−3\\), \\(−1\\)); after the swap the old \\(y\\) changes sign: (\\(3\\), \\(−1\\)).",
        "misconceptionId": "G7-SIGN:r8-B"
      },
      {
        "text": "(\\(3\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. A turn of \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise, which takes (\\(−1\\), \\(−3\\)) to the opposite of the old \\(y\\), \\(3\\), then the old \\(x\\), \\(−1\\): (\\(3\\), \\(−1\\))."
      },
      {
        "text": "(\\(3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(1\\)). Swapped the numbers and changed both signs, (\\(3\\), \\(1\\)); only the old \\(y\\) changes sign: (\\(3\\), \\(−1\\)).",
        "misconceptionId": "G7-SIGN:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the quarter-turn of a point about the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:r8-A",
        "description": "Chose (\\(−3\\), \\(1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned \\(90^{\\circ}\\) clockwise, (\\(−3\\), \\(1\\)), because \\(270^{\\circ}\\) was read as a quarter-turn; \\(270^{\\circ}\\) clockwise equals \\(90^{\\circ}\\) anticlockwise: (\\(3\\), \\(−1\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-SIGN:r8-B",
        "description": "Chose (\\(−3\\), \\(−1\\))",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the numbers and kept both signs, (\\(−3\\), \\(−1\\)); after the swap the old \\(y\\) changes sign: (\\(3\\), \\(−1\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:r8-D",
        "description": "Chose (\\(3\\), \\(1\\))",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the numbers and changed both signs, (\\(3\\), \\(1\\)); only the old \\(y\\) changes sign: (\\(3\\), \\(−1\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Bearings",
    "question": "A hiker walks \\(300^{\\circ}\\), turns \\(110^{\\circ}\\) clockwise. Which step is first wrong? Step 1: Turn clockwise to reach north: \\(60^{\\circ}\\). Step 2: Turn past north: \\(110^{\\circ} − 60^{\\circ} = 050^{\\circ}\\). Step 3: Back bearing: \\(050^{\\circ} + 90^{\\circ} = 140^{\\circ}\\).",
    "options": [
      {
        "text": "Step 1: Turn clockwise to reach north: \\(60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 1: Turn clockwise to reach north: \\(60^{\\circ}\\). Measured from west instead (\\(300^{\\circ} − 270^{\\circ} = 030^{\\circ}\\)) and expected \\(30^{\\circ}\\); north is at \\(360^{\\circ}\\), which is \\(360^{\\circ} − 300^{\\circ} = 60^{\\circ}\\) further round clockwise, so Step 1 is right.",
        "misconceptionId": "G7-STEP:r9-A"
      },
      {
        "text": "Step 3: Back bearing: \\(050^{\\circ} + 90^{\\circ} = 140^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Step 3 adds a quarter turn of \\(90^{\\circ}\\), but the way back is a half turn, so \\(050^{\\circ} + 180^{\\circ} = 230^{\\circ}\\)."
      },
      {
        "text": "Step 2: Turn past north: \\(110^{\\circ} − 60^{\\circ} = 050^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 2: Turn past north: \\(110^{\\circ} − 60^{\\circ} = 050^{\\circ}\\). Thought the part past north is added on (\\(110^{\\circ} + 60^{\\circ} = 170^{\\circ}\\)); \\(60^{\\circ}\\) of the turn is used reaching north, so only \\(110^{\\circ} − 60^{\\circ} = 050^{\\circ}\\) is left and Step 2 is right.",
        "misconceptionId": "G7-STEP:r9-C"
      },
      {
        "text": "No step is wrong: the back bearing is \\(140^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: the back bearing is \\(140^{\\circ}\\). Accepted \\(140^{\\circ}\\) as a bearing that stays between \\(000^{\\circ}\\) and \\(359^{\\circ}\\); staying in range is not enough, the way back needs a half turn, \\(050^{\\circ} + 180^{\\circ} = 230^{\\circ}\\), so Step 3 is wrong.",
        "misconceptionId": "G7-STEP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking written working on bearings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r9-A",
        "description": "Chose Step 1: Turn clockwise to reach north: \\(60^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Measured from west instead (\\(300^{\\circ} − 270^{\\circ} = 030^{\\circ}\\)) and expected \\(30^{\\circ}\\); north is at \\(360^{\\circ}\\), which is \\(360^{\\circ} − 300^{\\circ} = 60^{\\circ}\\) further round clockwise, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r9-C",
        "description": "Chose Step 2: Turn past north: \\(110^{\\circ} − 60^{\\circ} = 050^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Thought the part past north is added on (\\(110^{\\circ} + 60^{\\circ} = 170^{\\circ}\\)); \\(60^{\\circ}\\) of the turn is used reaching north, so only \\(110^{\\circ} − 60^{\\circ} = 050^{\\circ}\\) is left and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r9-D",
        "description": "Chose No step is wrong: the back bearing is \\(140^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Accepted \\(140^{\\circ}\\) as a bearing that stays between \\(000^{\\circ}\\) and \\(359^{\\circ}\\); staying in range is not enough, the way back needs a half turn, \\(050^{\\circ} + 180^{\\circ} = 230^{\\circ}\\), so Step 3 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Reflection",
    "question": "Reflect P(\\(5\\), \\(1\\)) in \\(y = −x\\). Which step is first wrong? Step 1: Both signs of P(\\(5\\), \\(1\\)) change: (\\(−5\\), \\(−1\\)). Step 2: Swapping the coordinates gives (\\(−1\\), \\(−5\\)). Step 3: So P'(\\(−1\\), \\(−5\\)).",
    "options": [
      {
        "text": "Step 1: Both signs of P(\\(5\\), \\(1\\)) change: (\\(−5\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose Step 1: Both signs of P(\\(5\\), \\(1\\)) change: (\\(−5\\), \\(−1\\)). Believed the swap has to come before the signs change; either order gives the same point, so Step 1 is right.",
        "misconceptionId": "G7-STEP:r10-A"
      },
      {
        "text": "Step 2: Swapping the coordinates gives (\\(−1\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose Step 2: Swapping the coordinates gives (\\(−1\\), \\(−5\\)). Read the swap of (\\(−5\\), \\(−1\\)) as (\\(1\\), \\(5\\)), turning the signs back; a swap only exchanges the two numbers, so (\\(−5\\), \\(−1\\)) becomes (\\(−1\\), \\(−5\\)).",
        "misconceptionId": "G7-SIGN:r10-B"
      },
      {
        "text": "No step is wrong: P'(\\(−1\\), \\(−5\\))",
        "correct": true,
        "feedback": "Correct. Changing both signs gives (\\(−5\\), \\(−1\\)), and swapping gives (\\(−1\\), \\(−5\\)); every step is right."
      },
      {
        "text": "Step 3: So P'(\\(−1\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose Step 3: So P'(\\(−1\\), \\(−5\\)). Expected P' to be the swap of P alone, (\\(1\\), \\(5\\)), the rule of \\(y = x\\); \\(y = −x\\) also changes both signs, so (\\(−1\\), \\(−5\\)) is right.",
        "misconceptionId": "G7-SIGN:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a reflection working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r10-A",
        "description": "Chose Step 1: Both signs of P(\\(5\\), \\(1\\)) change: (\\(−5\\), \\(−1\\))",
        "rootCause": "Error Location Misidentified — Believed the swap has to come before the signs change; either order gives the same point, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-SIGN:r10-B",
        "description": "Chose Step 2: Swapping the coordinates gives (\\(−1\\), \\(−5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Read the swap of (\\(−5\\), \\(−1\\)) as (\\(1\\), \\(5\\)), turning the signs back; a swap only exchanges the two numbers, so (\\(−5\\), \\(−1\\)) becomes (\\(−1\\), \\(−5\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:r10-D",
        "description": "Chose Step 3: So P'(\\(−1\\), \\(−5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Expected P' to be the swap of P alone, (\\(1\\), \\(5\\)), the rule of \\(y = x\\); \\(y = −x\\) also changes both signs, so (\\(−1\\), \\(−5\\)) is right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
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
  title: "Bearings and Transformations — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every bearings and transformations cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it. In this chapter points, corners and shapes are named with capital letters, and A' (read A prime) is the image of the point A after a transformation. A point is written as a pair of numbers in brackets, such as (3, −2). The letters x and y are used only for a general point (x, y) and in the equation of a mirror line, such as x = 3 or y = −x. In a bearing picture, x° marks an angle to be found. A column vector such as ⟨3, −2⟩ means 3 right and 2 down. A bearing is written with three figures and a degree sign, such as 045°. A distance on a map is written with its unit (cm or km), and a distance on a grid in units. Where a rule or a scale is needed, the question gives it. Some questions show a picture. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
