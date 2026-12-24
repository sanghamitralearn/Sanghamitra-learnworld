// Shapes, Symmetry and Transformations — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-shapes-symmetry-transformations-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch10ShapesSymmetryTransformationsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-10-shapes-symmetry-transformations";
const CHAPTER_NAME = "Shapes, Symmetry and Transformations";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Triangles, quadrilaterals, circles and regular polygons",
  "C2": "Symmetry and congruence",
  "C3": "Maps, plans and distance on a grid",
  "C4": "Translation and reflection",
  "C5": "Rotation and enlargement",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "A closed shape has \\(6\\) straight sides. How many vertices?",
    "options": [
      {
        "text": "\\(12\\) vertices",
        "correct": false,
        "feedback": "Chose \\(12\\) vertices. Counted two ends for every side, \\(6 × 2 = 12\\), but each vertex is shared by two sides, so every corner was counted twice. The shape has \\(6\\) vertices.",
        "misconceptionId": "G6-POLYNAME:w1-A"
      },
      {
        "text": "\\(5\\) vertices",
        "correct": false,
        "feedback": "Chose \\(5\\) vertices. Counted only the corners between one side and the next along the outline, as for an open line of sides, and missed the corner where the last side closes the shape. There are \\(6\\).",
        "misconceptionId": "G6-POLYNAME:w1-B"
      },
      {
        "text": "\\(6\\) vertices",
        "correct": true,
        "feedback": "Correct. In a closed shape each side ends where the next one begins, so \\(6\\) sides meet at \\(6\\) corners: \\(6\\) vertices."
      },
      {
        "text": "\\(7\\) vertices",
        "correct": false,
        "feedback": "Chose \\(7\\) vertices. Counted the starting corner a second time when the outline came back to it, so that one corner was counted twice. The shape has \\(6\\) vertices.",
        "misconceptionId": "G6-POLYNAME:w1-D"
      }
    ],
    "retryHint": "Trace the outline once with a finger and count each corner as you reach it.",
    "backward": "6Gs1, classifying polygons, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:w1-A",
        "description": "Chose \\(12\\) vertices",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted two ends for every side, \\(6 × 2 = 12\\), but each vertex is shared by two sides, so every corner was counted twice.",
        "remediation": "The shape has \\(6\\) vertices."
      },
      {
        "misconceptionId": "G6-POLYNAME:w1-B",
        "description": "Chose \\(5\\) vertices",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted only the corners between one side and the next along the outline, as for an open line of sides, and missed the corner where the last side closes the shape.",
        "remediation": "There are \\(6\\)."
      },
      {
        "misconceptionId": "G6-POLYNAME:w1-D",
        "description": "Chose \\(7\\) vertices",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted the starting corner a second time when the outline came back to it, so that one corner was counted twice.",
        "remediation": "The shape has \\(6\\) vertices."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "From (\\(−4\\), \\(6\\)), move \\(5\\) squares right. Which point is reached?",
    "options": [
      {
        "text": "(\\(−9\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−9\\), \\(6\\)). Moved \\(5\\) squares left instead of right: \\(−4 − 5 = −9\\). Moving right makes the \\(x\\)-coordinate bigger, so \\(−4 + 5 = 1\\).",
        "misconceptionId": "G6-TRANSLATE:w2-A"
      },
      {
        "text": "(\\(1\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. Moving right changes only the \\(x\\)-coordinate: \\(−4 + 5 = 1\\), and \\(y\\) stays \\(6\\), so the point reached is (\\(1\\), \\(6\\))."
      },
      {
        "text": "(\\(−4\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(1\\)). Counted \\(5\\) squares down the column instead of along the row: \\(6 − 5 = 1\\). A move right keeps \\(y\\) at \\(6\\) and changes \\(x\\).",
        "misconceptionId": "G6-TRANSLATE:w2-C"
      },
      {
        "text": "(\\(6\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(1\\)). Wrote the \\(y\\)-coordinate first: the point reached is (\\(1\\), \\(6\\)), and (\\(6\\), \\(1\\)) lists \\(6\\) before \\(1\\), which names a different point.",
        "misconceptionId": "G6-COORDORDER:w2-D"
      }
    ],
    "retryHint": "Count the squares along the row from the start, one square at a time.",
    "backward": "Ordered pairs from Chapter 8 of this grade; adding to a negative number from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:w2-A",
        "description": "Chose (\\(−9\\), \\(6\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved \\(5\\) squares left instead of right: \\(−4 − 5 = −9\\).",
        "remediation": "Moving right makes the \\(x\\)-coordinate bigger, so \\(−4 + 5 = 1\\)."
      },
      {
        "misconceptionId": "G6-TRANSLATE:w2-C",
        "description": "Chose (\\(−4\\), \\(1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Counted \\(5\\) squares down the column instead of along the row: \\(6 − 5 = 1\\).",
        "remediation": "A move right keeps \\(y\\) at \\(6\\) and changes \\(x\\)."
      },
      {
        "misconceptionId": "G6-COORDORDER:w2-D",
        "description": "Chose (\\(6\\), \\(1\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Wrote the \\(y\\)-coordinate first: the point reached is (\\(1\\), \\(6\\)), and (\\(6\\), \\(1\\)) lists \\(6\\) before \\(1\\), which names a different point.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Which turn first fits a square onto itself?",
    "options": [
      {
        "text": "a quarter turn (\\(90\\)°)",
        "correct": true,
        "feedback": "Correct. A quarter turn of \\(360\\)° ÷ \\(4 = 90\\)° moves each corner of the square onto the next corner, so the square looks the same."
      },
      {
        "text": "a half turn (\\(180\\)°)",
        "correct": false,
        "feedback": "Chose a half turn (\\(180\\)°). Used the first fit of a rectangle, a half turn, for the square; the square already fits after a quarter turn, and \\(90\\)° is less than \\(180\\)°.",
        "misconceptionId": "G6-ROTATE:w3-B"
      },
      {
        "text": "a third of a turn (\\(120\\)°)",
        "correct": false,
        "feedback": "Chose a third of a turn (\\(120\\)°). Shared the full turn among the \\(3\\) corners still to come after the starting corner, \\(360\\)° ÷ \\(3 = 120\\)°; a square has \\(4\\) corners, so it fits after \\(360\\)° ÷ \\(4 = 90\\)°.",
        "misconceptionId": "G6-ROTATE:w3-C"
      },
      {
        "text": "a full turn (\\(360\\)°)",
        "correct": false,
        "feedback": "Chose a full turn (\\(360\\)°). Gave the full turn, which brings every shape back to its start, as the first fit; the square already fits after \\(90\\)°.",
        "misconceptionId": "G6-ROTATE:w3-D"
      }
    ],
    "retryHint": "Follow one corner of the square as it turns, and stop the first time the whole square looks as it did at the start.",
    "backward": "Chapter 9 of this grade for a quarter turn, \\(90\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:w3-B",
        "description": "Chose a half turn (\\(180\\)°)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Used the first fit of a rectangle, a half turn, for the square; the square already fits after a quarter turn, and \\(90\\)° is less than \\(180\\)°.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:w3-C",
        "description": "Chose a third of a turn (\\(120\\)°)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Shared the full turn among the \\(3\\) corners still to come after the starting corner, \\(360\\)° ÷ \\(3 = 120\\)°; a square has \\(4\\) corners, so it fits after \\(360\\)° ÷ \\(4 = 90\\)°.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:w3-D",
        "description": "Chose a full turn (\\(360\\)°)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the full turn, which brings every shape back to its start, as the first fit; the square already fits after \\(90\\)°.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "From facing up the \\(y\\)-axis, a quarter turn clockwise faces which way?",
    "options": [
      {
        "text": "up the \\(y\\)-axis again",
        "correct": false,
        "feedback": "Chose up the \\(y\\)-axis again. Went four quarter turns, all the way round, back to the start; one quarter turn stops facing right.",
        "misconceptionId": "G6-ROTATE:w4-A"
      },
      {
        "text": "along the \\(x\\)-axis, to the left",
        "correct": false,
        "feedback": "Chose along the \\(x\\)-axis, to the left. Turned the way opposite to a clock's hands, which is anticlockwise; clockwise from facing up goes to the right.",
        "misconceptionId": "G6-ROTATE:w4-B"
      },
      {
        "text": "down the \\(y\\)-axis",
        "correct": false,
        "feedback": "Chose down the \\(y\\)-axis. Made two quarter turns, a half turn, instead of one; a single quarter turn from facing up stops at the right.",
        "misconceptionId": "G6-ROTATE:w4-C"
      },
      {
        "text": "along the \\(x\\)-axis, to the right",
        "correct": true,
        "feedback": "Correct. Clockwise is the way a clock's hands move: a quarter of the way round from \\(12\\) is \\(3\\), which points right along the \\(x\\)-axis."
      }
    ],
    "retryHint": "Hold a pencil pointing up the page and move its tip the way a clock's hands go, a quarter of the way round.",
    "backward": "Chapter 9 of this grade, a quarter turn is \\(90\\)° and clockwise is the way a clock's hands move.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:w4-A",
        "description": "Chose up the \\(y\\)-axis again",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Went four quarter turns, all the way round, back to the start; one quarter turn stops facing right.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:w4-B",
        "description": "Chose along the \\(x\\)-axis, to the left",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the way opposite to a clock's hands, which is anticlockwise; clockwise from facing up goes to the right.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:w4-C",
        "description": "Chose down the \\(y\\)-axis",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Made two quarter turns, a half turn, instead of one; a single quarter turn from facing up stops at the right.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Three \\(9\\) m buses park end to end. Find the total length.",
    "options": [
      {
        "text": "\\(12\\) m",
        "correct": false,
        "feedback": "Chose \\(12\\) m. Added \\(9 + 3 = 12\\), joining the bus length and the number of buses instead of multiplying.",
        "misconceptionId": "G6-OPSWAP:w5-A"
      },
      {
        "text": "\\(27\\) m",
        "correct": true,
        "feedback": "Correct. Each bus adds another \\(9\\) m, so three buses make \\(3 × 9 = 27\\) m."
      },
      {
        "text": "\\(3\\) m",
        "correct": false,
        "feedback": "Chose \\(3\\) m. Divided \\(9 ÷ 3 = 3\\), sharing one bus length among the buses instead of adding a length for each.",
        "misconceptionId": "G6-OPSWAP:w5-C"
      },
      {
        "text": "\\(6\\) m",
        "correct": false,
        "feedback": "Chose \\(6\\) m. Subtracted \\(9 − 3 = 6\\), taking the number of buses away from one bus length.",
        "misconceptionId": "G6-OTHER:w5-D"
      }
    ],
    "retryHint": "Picture the buses nose to tail, and add one bus length for each bus in the row.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w5-A",
        "description": "Chose \\(12\\) m",
        "rootCause": "Wrong Operation Substituted — Added \\(9 + 3 = 12\\), joining the bus length and the number of buses instead of multiplying.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w5-C",
        "description": "Chose \\(3\\) m",
        "rootCause": "Wrong Operation Substituted — Divided \\(9 ÷ 3 = 3\\), sharing one bus length among the buses instead of adding a length for each.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:w5-D",
        "description": "Chose \\(6\\) m",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted \\(9 − 3 = 6\\), taking the number of buses away from one bus length.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "L(\\(−1\\), \\(5\\)) and M(\\(−1\\), \\(−2\\)) are two points. Find the length LM.",
    "options": [
      {
        "text": "LM = \\(3\\) units",
        "correct": false,
        "feedback": "Chose LM = \\(3\\) units. Subtracted \\(2\\) from \\(5\\) as if both points were above the \\(x\\)-axis: \\(5 − 2 = 3\\), but M is \\(2\\) units below it, so LM = \\(5 + 2 = 7\\) units.",
        "misconceptionId": "G6-REFLECT:w6-A"
      },
      {
        "text": "LM = \\(5\\) units",
        "correct": false,
        "feedback": "Chose LM = \\(5\\) units. Measured from L down to the \\(x\\)-axis and stopped there: M is a further \\(2\\) units below the axis, so LM = \\(5 + 2 = 7\\) units.",
        "misconceptionId": "G6-REFLECT:w6-B"
      },
      {
        "text": "LM = \\(7\\) units",
        "correct": true,
        "feedback": "Correct. L and M share \\(x = −1\\); L is \\(5\\) units above the \\(x\\)-axis and M is \\(2\\) units below it, so LM = \\(5 + 2 = 7\\) units."
      },
      {
        "text": "LM = \\(8\\) units",
        "correct": false,
        "feedback": "Chose LM = \\(8\\) units. Counted the grid points from \\(y = 5\\) down to \\(y = −2\\), which are \\(8\\) points, but a length counts the \\(7\\) gaps between them: \\(5 + 2 = 7\\) units.",
        "misconceptionId": "G6-GRIDDIST:w6-D"
      }
    ],
    "retryHint": "Count the squares from L to the \\(x\\)-axis, and from the \\(x\\)-axis on to M.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:w6-A",
        "description": "Chose LM = \\(3\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted \\(2\\) from \\(5\\) as if both points were above the \\(x\\)-axis: \\(5 − 2 = 3\\), but M is \\(2\\) units below it, so LM = \\(5 + 2 = 7\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:w6-B",
        "description": "Chose LM = \\(5\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Measured from L down to the \\(x\\)-axis and stopped there: M is a further \\(2\\) units below the axis, so LM = \\(5 + 2 = 7\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-GRIDDIST:w6-D",
        "description": "Chose LM = \\(8\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the grid points from \\(y = 5\\) down to \\(y = −2\\), which are \\(8\\) points, but a length counts the \\(7\\) gaps between them: \\(5 + 2 = 7\\) units.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "How many pairs of parallel sides does a rectangle have?",
    "options": [
      {
        "text": "\\(1\\) pair",
        "correct": false,
        "feedback": "Chose \\(1\\) pair. Paired only the two long sides as parallel and left out the two short sides, which also never meet. A rectangle has \\(2\\) pairs.",
        "misconceptionId": "G6-INCOMPLETE:w7-A"
      },
      {
        "text": "\\(0\\) pairs",
        "correct": false,
        "feedback": "Chose \\(0\\) pairs. Looked at sides that meet at a right angle and judged that no sides are parallel, but opposite sides never meet. There are \\(2\\) pairs.",
        "misconceptionId": "G6-GRIDDIST:w7-B"
      },
      {
        "text": "\\(4\\) pairs",
        "correct": false,
        "feedback": "Chose \\(4\\) pairs. Counted each of the \\(4\\) sides as a pair on its own, but a pair is two sides taken together. The \\(4\\) sides make \\(2\\) pairs.",
        "misconceptionId": "G6-COUNT:w7-C"
      },
      {
        "text": "\\(2\\) pairs",
        "correct": true,
        "feedback": "Correct. The two long sides are parallel, and so are the two short sides: \\(2\\) pairs of parallel sides."
      }
    ],
    "retryHint": "Pick one side and find the side that never meets it; then do the same with a side you have not used yet.",
    "backward": "6Gs3, the properties of quadrilaterals, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w7-A",
        "description": "Chose \\(1\\) pair",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paired only the two long sides as parallel and left out the two short sides, which also never meet.",
        "remediation": "A rectangle has \\(2\\) pairs."
      },
      {
        "misconceptionId": "G6-GRIDDIST:w7-B",
        "description": "Chose \\(0\\) pairs",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Looked at sides that meet at a right angle and judged that no sides are parallel, but opposite sides never meet.",
        "remediation": "There are \\(2\\) pairs."
      },
      {
        "misconceptionId": "G6-COUNT:w7-C",
        "description": "Chose \\(4\\) pairs",
        "rootCause": "Counting Off-By-One — Counted each of the \\(4\\) sides as a pair on its own, but a pair is two sides taken together.",
        "remediation": "The \\(4\\) sides make \\(2\\) pairs."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "From O, go \\(5\\) squares right and \\(3\\) down. Which point?",
    "options": [
      {
        "text": "(\\(5\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. Right \\(5\\) gives \\(x = 5\\), and down \\(3\\) gives \\(0 − 3 = −3\\), so the point is (\\(5\\), \\(−3\\))."
      },
      {
        "text": "(\\(−3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(5\\)). Put the \\(y\\)-coordinate first: (\\(−3\\), \\(5\\)) is \\(3\\) squares left and \\(5\\) up. The across move, \\(5\\), is written first.",
        "misconceptionId": "G6-TRANSLATE:w8-B"
      },
      {
        "text": "(\\(5\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(3\\)). Counted \\(3\\) squares up instead of down: a point below the \\(x\\)-axis has a negative \\(y\\)-coordinate, so going down \\(3\\) from O gives \\(−3\\).",
        "misconceptionId": "G6-REFLECT:w8-C"
      },
      {
        "text": "(\\(−5\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−3\\)). Went \\(5\\) squares left of O instead of right: left of the \\(y\\)-axis \\(x\\) is negative, but this point is \\(5\\) to the right.",
        "misconceptionId": "G6-REFLECT:w8-D"
      }
    ],
    "retryHint": "Write the across move first and the up-or-down move second, each with its sign.",
    "backward": "Ordered pairs and points below the \\(x\\)-axis from Chapter 8 of this grade; negative numbers from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:w8-B",
        "description": "Chose (\\(−3\\), \\(5\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Put the \\(y\\)-coordinate first: (\\(−3\\), \\(5\\)) is \\(3\\) squares left and \\(5\\) up.",
        "remediation": "The across move, \\(5\\), is written first."
      },
      {
        "misconceptionId": "G6-REFLECT:w8-C",
        "description": "Chose (\\(5\\), \\(3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Counted \\(3\\) squares up instead of down: a point below the \\(x\\)-axis has a negative \\(y\\)-coordinate, so going down \\(3\\) from O gives \\(−3\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:w8-D",
        "description": "Chose (\\(−5\\), \\(−3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Went \\(5\\) squares left of O instead of right: left of the \\(y\\)-axis \\(x\\) is negative, but this point is \\(5\\) to the right.",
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
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "How many sides does a heptagon have?",
    "options": [
      {
        "text": "\\(6\\) sides",
        "correct": false,
        "feedback": "Chose \\(6\\) sides. Named the heptagon one side short, giving it the \\(6\\) sides of a hexagon. Hepta means seven, so a heptagon has \\(7\\) sides.",
        "misconceptionId": "G6-POLYNAME:d1-A"
      },
      {
        "text": "\\(7\\) sides",
        "correct": true,
        "feedback": "Correct. Hepta means seven: a heptagon (also called a septagon in the Class VI book) has \\(7\\) sides and \\(7\\) vertices."
      },
      {
        "text": "\\(8\\) sides",
        "correct": false,
        "feedback": "Chose \\(8\\) sides. Gave the heptagon the \\(8\\) sides of an octagon, the next polygon up, which is one side too many. A heptagon has \\(7\\) sides.",
        "misconceptionId": "G6-POLYNAME:d1-C"
      },
      {
        "text": "\\(5\\) sides",
        "correct": false,
        "feedback": "Chose \\(5\\) sides. Mixed up hepta with penta, two name parts that sound alike, and gave the heptagon the \\(5\\) sides of a pentagon. Hepta means seven, so it has \\(7\\) sides.",
        "misconceptionId": "G6-POLYNAME:d1-D"
      }
    ],
    "backward": "6Gs1, naming a polygon by its number of sides, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:d1-A",
        "description": "Chose \\(6\\) sides",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Named the heptagon one side short, giving it the \\(6\\) sides of a hexagon.",
        "remediation": "Hepta means seven, so a heptagon has \\(7\\) sides."
      },
      {
        "misconceptionId": "G6-POLYNAME:d1-C",
        "description": "Chose \\(8\\) sides",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Gave the heptagon the \\(8\\) sides of an octagon, the next polygon up, which is one side too many.",
        "remediation": "A heptagon has \\(7\\) sides."
      },
      {
        "misconceptionId": "G6-POLYNAME:d1-D",
        "description": "Chose \\(5\\) sides",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Mixed up hepta with penta, two name parts that sound alike, and gave the heptagon the \\(5\\) sides of a pentagon.",
        "remediation": "Hepta means seven, so it has \\(7\\) sides."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "In the figure, P is translated \\(5\\) squares left. Find P′.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 320\" width=\"460\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 8 and y from −6 to 3; point P at (2, −4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 8 and y from −6 to 3; point P at (2, −4).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"438\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,118 435,113 435,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"296\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"398\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"426\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"origin\" x=\"197\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"258\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"222\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(7\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−4\\)). Moved P \\(5\\) squares right instead of left: \\(2 + 5 = 7\\). A move left makes \\(x\\) smaller, so \\(2 − 5 = −3\\).",
        "misconceptionId": "G6-TRANSLATE:d2-A"
      },
      {
        "text": "(\\(−4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−3\\)). Swapped the two coordinates of the image: P′ is (\\(−3\\), \\(−4\\)), and (\\(−4\\), \\(−3\\)) writes \\(y\\) first.",
        "misconceptionId": "G6-REFLECT:d2-B"
      },
      {
        "text": "(\\(2\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(1\\)). Added the \\(5\\) squares to the \\(y\\)-coordinate, moving P up: \\(−4 + 5 = 1\\). A move left or right changes \\(x\\), not \\(y\\).",
        "misconceptionId": "G6-SQUARE:d2-C"
      },
      {
        "text": "(\\(−3\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. P is at (\\(2\\), \\(−4\\)). A move left changes only \\(x\\): \\(2 − 5 = −3\\), and \\(y\\) stays \\(−4\\), so P′ is (\\(−3\\), \\(−4\\))."
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates; coordinates from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:d2-A",
        "description": "Chose (\\(7\\), \\(−4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved P \\(5\\) squares right instead of left: \\(2 + 5 = 7\\).",
        "remediation": "A move left makes \\(x\\) smaller, so \\(2 − 5 = −3\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:d2-B",
        "description": "Chose (\\(−4\\), \\(−3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Swapped the two coordinates of the image: P′ is (\\(−3\\), \\(−4\\)), and (\\(−4\\), \\(−3\\)) writes \\(y\\) first.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-SQUARE:d2-C",
        "description": "Chose (\\(2\\), \\(1\\))",
        "rootCause": "Square Number Confused — Added the \\(5\\) squares to the \\(y\\)-coordinate, moving P up: \\(−4 + 5 = 1\\).",
        "remediation": "A move left or right changes \\(x\\), not \\(y\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "How many lines of symmetry does a rectangle have?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Folded the rectangle only one way, long edge onto long edge, and missed the second fold, short edge onto short edge, which also matches.",
        "misconceptionId": "G6-LINESYM:d3-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Added the \\(2\\) diagonals to the \\(2\\) true lines, \\(2 + 2 = 4\\); folded along a diagonal, the halves of a rectangle that is not a square do not match.",
        "misconceptionId": "G6-LINESYM:d3-B"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. One fold joins the midpoints of the long sides and one joins the midpoints of the short sides: \\(1 + 1 = 2\\) lines."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Took a line of symmetry to need four equal sides, as in a square; a rectangle's halves still match when it is folded across its middle.",
        "misconceptionId": "G6-LINESYM:d3-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers lines of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d3-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Folded the rectangle only one way, long edge onto long edge, and missed the second fold, short edge onto short edge, which also matches.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d3-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Added the \\(2\\) diagonals to the \\(2\\) true lines, \\(2 + 2 = 4\\); folded along a diagonal, the halves of a rectangle that is not a square do not match.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d3-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took a line of symmetry to need four equal sides, as in a square; a rectangle's halves still match when it is folded across its middle.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "The marked point P is rotated \\(180\\)° about the origin. Find P′.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 348\" width=\"348\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 5 and y from −5 to 5; point P at (2, 4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 5 and y from −5 to 5; point P at (2, 4).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"326\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,174 323,169 323,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"324\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"314\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"169\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"169\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"169\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"230\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−2\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. P is at (\\(2\\), \\(4\\)), \\(2\\) units right and \\(4\\) units up; a half turn about O takes it to \\(2\\) units left and \\(4\\) units down, so P′ is (\\(−2\\), \\(−4\\))."
      },
      {
        "text": "(\\(2\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−4\\)). Changed the sign of \\(y\\) only, which reflects P in the \\(x\\)-axis; a half turn changes the sign of \\(x\\) as well, giving (\\(−2\\), \\(−4\\)).",
        "misconceptionId": "G6-REFLECT:d4-B"
      },
      {
        "text": "(\\(−2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(4\\)). Made \\(x\\) negative and kept \\(y\\), a reflection in the \\(y\\)-axis; a \\(180\\)° turn about O changes both signs, so P′ is (\\(−2\\), \\(−4\\)).",
        "misconceptionId": "G6-REFLECT:d4-C"
      },
      {
        "text": "(\\(4\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−2\\)). Swapped the coordinates and changed one sign, which is a \\(90\\)° clockwise rotation; \\(180\\)° is two such quarter turns, giving (\\(−2\\), \\(−4\\)).",
        "misconceptionId": "G6-ROTATE:d4-D"
      }
    ],
    "backward": "Chapter 9 of this grade, a half turn is \\(180\\)°; coordinates are from Chapter 8, and rotation on coordinates is new in this chapter, with no Stage 6 source.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d4-B",
        "description": "Chose (\\(2\\), \\(−4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\) only, which reflects P in the \\(x\\)-axis; a half turn changes the sign of \\(x\\) as well, giving (\\(−2\\), \\(−4\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:d4-C",
        "description": "Chose (\\(−2\\), \\(4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Made \\(x\\) negative and kept \\(y\\), a reflection in the \\(y\\)-axis; a \\(180\\)° turn about O changes both signs, so P′ is (\\(−2\\), \\(−4\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-ROTATE:d4-D",
        "description": "Chose (\\(4\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the coordinates and changed one sign, which is a \\(90\\)° clockwise rotation; \\(180\\)° is two such quarter turns, giving (\\(−2\\), \\(−4\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Map scale: \\(1\\) cm represents \\(2\\) km. How far is \\(8\\) cm?",
    "options": [
      {
        "text": "\\(4\\) km",
        "correct": false,
        "feedback": "Chose \\(4\\) km. Divided \\(8 ÷ 2 = 4\\), using the scale the wrong way round; a real distance is longer than its map length.",
        "misconceptionId": "G6-MAPSCALE:d5-A"
      },
      {
        "text": "\\(10\\) km",
        "correct": false,
        "feedback": "Chose \\(10\\) km. Added the scale's \\(2\\) km to the \\(8\\) cm, \\(8 + 2 = 10\\), instead of taking \\(2\\) km for every centimetre.",
        "misconceptionId": "G6-MAPSCALE:d5-B"
      },
      {
        "text": "\\(8\\) km",
        "correct": false,
        "feedback": "Chose \\(8\\) km. Copied the \\(8\\) from the map as kilometres and left out the scale, so each centimetre counted as only \\(1\\) km.",
        "misconceptionId": "G6-MAPSCALE:d5-C"
      },
      {
        "text": "\\(16\\) km",
        "correct": true,
        "feedback": "Correct. Each centimetre stands for \\(2\\) km, so \\(8\\) cm stands for \\(8 × 2 = 16\\) km."
      }
    ],
    "backward": "A scale is a ratio, from Chapter 6 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:d5-A",
        "description": "Chose \\(4\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Divided \\(8 ÷ 2 = 4\\), using the scale the wrong way round; a real distance is longer than its map length.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d5-B",
        "description": "Chose \\(10\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Added the scale's \\(2\\) km to the \\(8\\) cm, \\(8 + 2 = 10\\), instead of taking \\(2\\) km for every centimetre.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d5-C",
        "description": "Chose \\(8\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Copied the \\(8\\) from the map as kilometres and left out the scale, so each centimetre counted as only \\(1\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which transformation can change the size of triangle ABC?",
    "options": [
      {
        "text": "translating it \\(4\\) squares right",
        "correct": false,
        "feedback": "Chose translating it \\(4\\) squares right. Took a slide to a new place for a change of size, but a translation moves every point the same way, so every length stays and the image is congruent.",
        "misconceptionId": "G6-CONGRUENT:d6-A"
      },
      {
        "text": "enlarging it by scale factor \\(2\\) from the origin",
        "correct": true,
        "feedback": "Correct. An enlargement by scale factor \\(2\\) makes every length \\(2\\) times as long, so the image is similar to ABC, not congruent; the other three keep the size."
      },
      {
        "text": "rotating it \\(90\\)° clockwise about the origin",
        "correct": false,
        "feedback": "Chose rotating it \\(90\\)° clockwise about the origin. Took the turned triangle for a resized one because it points a new way, but a rotation keeps every length, so the image is congruent.",
        "misconceptionId": "G6-CONGRUENT:d6-C"
      },
      {
        "text": "reflecting it in the \\(x\\)-axis",
        "correct": false,
        "feedback": "Chose reflecting it in the \\(x\\)-axis. Took the flipped image for a bigger or smaller triangle, but a reflection keeps every length and every angle, so the image is congruent to ABC.",
        "misconceptionId": "G6-CONGRUENT:d6-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers congruence or enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:d6-A",
        "description": "Chose translating it \\(4\\) squares right",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Took a slide to a new place for a change of size, but a translation moves every point the same way, so every length stays and the image is congruent.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d6-C",
        "description": "Chose rotating it \\(90\\)° clockwise about the origin",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Took the turned triangle for a resized one because it points a new way, but a rotation keeps every length, so the image is congruent.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d6-D",
        "description": "Chose reflecting it in the \\(x\\)-axis",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Took the flipped image for a bigger or smaller triangle, but a reflection keeps every length and every angle, so the image is congruent to ABC.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "What joins a circle's centre to a point on the circle?",
    "options": [
      {
        "text": "a radius",
        "correct": true,
        "feedback": "Correct. A radius runs from the centre of a circle to a point on the circle."
      },
      {
        "text": "a diameter",
        "correct": false,
        "feedback": "Chose a diameter. Took a line from the centre as the diameter, but a diameter runs right across the circle through the centre, so it is twice as long. A line from the centre to the circle is a radius.",
        "misconceptionId": "G6-CIRCLE:d7-B"
      },
      {
        "text": "a chord",
        "correct": false,
        "feedback": "Chose a chord. Called any line meeting the circle a chord, but a chord has both of its ends on the circle, and this one starts at the centre. It is a radius.",
        "misconceptionId": "G6-CIRCLE:d7-C"
      },
      {
        "text": "a tangent",
        "correct": false,
        "feedback": "Chose a tangent. Took a line that meets the circle at one point as a tangent, but a tangent stays outside the circle and only touches it; this line comes from the centre inside. It is a radius.",
        "misconceptionId": "G6-CIRCLE:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the parts of a circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CIRCLE:d7-B",
        "description": "Chose a diameter",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took a line from the centre as the diameter, but a diameter runs right across the circle through the centre, so it is twice as long.",
        "remediation": "A line from the centre to the circle is a radius."
      },
      {
        "misconceptionId": "G6-CIRCLE:d7-C",
        "description": "Chose a chord",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Called any line meeting the circle a chord, but a chord has both of its ends on the circle, and this one starts at the centre.",
        "remediation": "It is a radius."
      },
      {
        "misconceptionId": "G6-CIRCLE:d7-D",
        "description": "Chose a tangent",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took a line that meets the circle at one point as a tangent, but a tangent stays outside the circle and only touches it; this line comes from the centre inside.",
        "remediation": "It is a radius."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "Q(\\(−7\\), \\(2\\)) is reflected in the \\(x\\)-axis. Find Q′.",
    "options": [
      {
        "text": "(\\(7\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(2\\)). Changed the sign of \\(x\\), which is a reflection in the \\(y\\)-axis: \\(−7\\) becomes \\(7\\). In the \\(x\\)-axis, \\(x\\) stays and \\(y\\) changes sign.",
        "misconceptionId": "G6-REFLECT:d8-A"
      },
      {
        "text": "(\\(2\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−7\\)). Swapped the coordinates of Q, putting \\(2\\) first. A reflection in the \\(x\\)-axis keeps \\(x = −7\\) and turns \\(2\\) into \\(−2\\).",
        "misconceptionId": "G6-COORDORDER:d8-B"
      },
      {
        "text": "(\\(−7\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. Reflecting in the \\(x\\)-axis keeps \\(x\\) and changes the sign of \\(y\\): \\(2\\) becomes \\(−2\\), so Q′ is (\\(−7\\), \\(−2\\))."
      },
      {
        "text": "(\\(7\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−2\\)). Changed the signs of both coordinates, which is a half turn about O, not a reflection. Only \\(y\\) changes sign in the \\(x\\)-axis.",
        "misconceptionId": "G6-REFLECT:d8-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a reflection in an axis written with signs; coordinates from Chapter 8 of this grade and negative numbers from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d8-A",
        "description": "Chose (\\(7\\), \\(2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(x\\), which is a reflection in the \\(y\\)-axis: \\(−7\\) becomes \\(7\\).",
        "remediation": "In the \\(x\\)-axis, \\(x\\) stays and \\(y\\) changes sign."
      },
      {
        "misconceptionId": "G6-COORDORDER:d8-B",
        "description": "Chose (\\(2\\), \\(−7\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates of Q, putting \\(2\\) first.",
        "remediation": "A reflection in the \\(x\\)-axis keeps \\(x = −7\\) and turns \\(2\\) into \\(−2\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:d8-D",
        "description": "Chose (\\(7\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the signs of both coordinates, which is a half turn about O, not a reflection.",
        "remediation": "Only \\(y\\) changes sign in the \\(x\\)-axis."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Which capital letter has exactly one line of symmetry?",
    "options": [
      {
        "text": "the letter H",
        "correct": false,
        "feedback": "Chose the letter H. Counted only the upright fold of the letter H and missed the fold across its middle, so it has \\(2\\) lines, not exactly one.",
        "misconceptionId": "G6-LINESYM:d9-A"
      },
      {
        "text": "the letter S",
        "correct": false,
        "feedback": "Chose the letter S. Gave the letter S a line across its middle, but folded there its top curve lands facing the wrong way; the letter S fits itself only after a half turn and has \\(0\\) lines.",
        "misconceptionId": "G6-ORDERROT:d9-B"
      },
      {
        "text": "the letter A",
        "correct": true,
        "feedback": "Correct. The letter A folds onto itself only along the upright line through its point, so it has exactly \\(1\\) line of symmetry."
      },
      {
        "text": "the letter F",
        "correct": false,
        "feedback": "Chose the letter F. Took the upright stroke of the letter F as a mirror line, but both arms point to the right, so folding there puts the arms on the wrong side; it has \\(0\\) lines.",
        "misconceptionId": "G6-LINESYM:d9-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the symmetry of letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d9-A",
        "description": "Chose the letter H",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted only the upright fold of the letter H and missed the fold across its middle, so it has \\(2\\) lines, not exactly one.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-ORDERROT:d9-B",
        "description": "Chose the letter S",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the letter S a line across its middle, but folded there its top curve lands facing the wrong way; the letter S fits itself only after a half turn and has \\(0\\) lines.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-LINESYM:d9-D",
        "description": "Chose the letter F",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the upright stroke of the letter F as a mirror line, but both arms point to the right, so folding there puts the arms on the wrong side; it has \\(0\\) lines.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "A(\\(3\\), \\(−2\\)) is enlarged by scale factor \\(2\\) from the origin. Find A′.",
    "options": [
      {
        "text": "(\\(5\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(0\\)). Added the scale factor to each coordinate, \\(3 + 2 = 5\\) and \\(−2 + 2 = 0\\), which only moves A; an enlargement multiplies each coordinate by \\(2\\).",
        "misconceptionId": "G6-ENLARGE:d10-A"
      },
      {
        "text": "(\\(−4\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(6\\)). Multiplied correctly, \\(3 × 2 = 6\\) and \\(−2 × 2 = −4\\), but wrote the coordinates in the wrong order; \\(x\\) comes first, so A′ is (\\(6\\), \\(−4\\)).",
        "misconceptionId": "G6-ORDERROT:d10-B"
      },
      {
        "text": "(\\(6\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−2\\)). Multiplied only the \\(x\\)-coordinate, \\(3 × 2 = 6\\), and left \\(y\\) at \\(−2\\); both coordinates are multiplied, and \\(−2 × 2 = −4\\).",
        "misconceptionId": "G6-INCOMPLETE:d10-C"
      },
      {
        "text": "(\\(6\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. Each coordinate is multiplied by the scale factor: \\(3 × 2 = 6\\) and \\(−2 × 2 = −4\\), so A′ is (\\(6\\), \\(−4\\))."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers enlargement, and coordinates are from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:d10-A",
        "description": "Chose (\\(5\\), \\(0\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the scale factor to each coordinate, \\(3 + 2 = 5\\) and \\(−2 + 2 = 0\\), which only moves A; an enlargement multiplies each coordinate by \\(2\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ORDERROT:d10-B",
        "description": "Chose (\\(−4\\), \\(6\\))",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Multiplied correctly, \\(3 × 2 = 6\\) and \\(−2 × 2 = −4\\), but wrote the coordinates in the wrong order; \\(x\\) comes first, so A′ is (\\(6\\), \\(−4\\)).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d10-C",
        "description": "Chose (\\(6\\), \\(−2\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(x\\)-coordinate, \\(3 × 2 = 6\\), and left \\(y\\) at \\(−2\\); both coordinates are multiplied, and \\(−2 × 2 = −4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Find the distance between (\\(5\\), \\(2\\)) and (\\(5\\), \\(9\\)).",
    "options": [
      {
        "text": "\\(5\\) units",
        "correct": false,
        "feedback": "Chose \\(5\\) units. Took the shared \\(x\\)-coordinate \\(5\\) as the distance, but it only says both points lie on one vertical line.",
        "misconceptionId": "G6-GRIDDIST:d11-A"
      },
      {
        "text": "\\(7\\) units",
        "correct": true,
        "feedback": "Correct. Both points have \\(x = 5\\), so count up from \\(y = 2\\) to \\(y = 9\\): \\(9 − 2 = 7\\)."
      },
      {
        "text": "\\(8\\) units",
        "correct": false,
        "feedback": "Chose \\(8\\) units. Counted the \\(8\\) grid lines from \\(y = 2\\) to \\(y = 9\\) instead of the \\(7\\) gaps between them.",
        "misconceptionId": "G6-GRIDDIST:d11-C"
      },
      {
        "text": "\\(11\\) units",
        "correct": false,
        "feedback": "Chose \\(11\\) units. Added the \\(y\\)-coordinates, \\(2 + 9 = 11\\), instead of finding the gap between them.",
        "misconceptionId": "G6-GRIDDIST:d11-D"
      }
    ],
    "backward": "Coordinates are from Chapter 8 of this grade; a distance without a grid is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:d11-A",
        "description": "Chose \\(5\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Took the shared \\(x\\)-coordinate \\(5\\) as the distance, but it only says both points lie on one vertical line.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-GRIDDIST:d11-C",
        "description": "Chose \\(8\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the \\(8\\) grid lines from \\(y = 2\\) to \\(y = 9\\) instead of the \\(7\\) gaps between them.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-GRIDDIST:d11-D",
        "description": "Chose \\(11\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Added the \\(y\\)-coordinates, \\(2 + 9 = 11\\), instead of finding the gap between them.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A square is reflected. How many lines of symmetry has the image?",
    "options": [
      {
        "text": "the image has \\(4\\) lines of symmetry",
        "correct": true,
        "feedback": "Correct. A reflection keeps every length and angle, so the image is a square of the same size, and a square has \\(4\\) lines of symmetry: \\(2\\) through the midpoints of opposite sides and \\(2\\) diagonals."
      },
      {
        "text": "the image has \\(2\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose the image has \\(2\\) lines of symmetry. Counted only the two lines through the midpoints of opposite sides, as for a rectangle, and left out the \\(2\\) diagonals: \\(2 + 2 = 4\\) lines.",
        "misconceptionId": "G6-GRIDDIST:d12-B"
      },
      {
        "text": "the image has \\(0\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose the image has \\(0\\) lines of symmetry. Treated the flipped square as a changed shape that has lost its symmetry, but a reflection gives a congruent square, which still has \\(4\\) lines of symmetry.",
        "misconceptionId": "G6-CONGRUENT:d12-C"
      },
      {
        "text": "the image has \\(1\\) line of symmetry",
        "correct": false,
        "feedback": "Chose the image has \\(1\\) line of symmetry. Counted only the mirror line the square was reflected in, but that line belongs to the move, not to the image; the image is a square, with \\(2\\) midlines and \\(2\\) diagonals: \\(4\\) lines.",
        "misconceptionId": "G6-LINESYM:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers lines of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:d12-B",
        "description": "Chose the image has \\(2\\) lines of symmetry",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted only the two lines through the midpoints of opposite sides, as for a rectangle, and left out the \\(2\\) diagonals: \\(2 + 2 = 4\\) lines.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d12-C",
        "description": "Chose the image has \\(0\\) lines of symmetry",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Treated the flipped square as a changed shape that has lost its symmetry, but a reflection gives a congruent square, which still has \\(4\\) lines of symmetry.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-LINESYM:d12-D",
        "description": "Chose the image has \\(1\\) line of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted only the mirror line the square was reflected in, but that line belongs to the move, not to the image; the image is a square, with \\(2\\) midlines and \\(2\\) diagonals: \\(4\\) lines.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "P is the midpoint of BC in ΔABC. Where does P lie?",
    "options": [
      {
        "text": "in the interior of ΔABC",
        "correct": false,
        "feedback": "Chose in the interior of ΔABC. Called a point on a side interior because it lies between B and C, but interior points are inside the sides, not on them. P is on the boundary.",
        "misconceptionId": "G6-ORDER:d13-A"
      },
      {
        "text": "at a vertex of ΔABC",
        "correct": false,
        "feedback": "Chose at a vertex of ΔABC. Took any lettered point of a triangle as a vertex, but the vertices are A, B and C, where two sides meet. P is on the boundary.",
        "misconceptionId": "G6-POLYNAME:d13-B"
      },
      {
        "text": "in the exterior of ΔABC",
        "correct": false,
        "feedback": "Chose in the exterior of ΔABC. Took the sides as the outside edge, so that anything on them is outside, but the exterior is only the part beyond the sides. P is on the boundary.",
        "misconceptionId": "G6-INCOMPLETE:d13-C"
      },
      {
        "text": "on the boundary of ΔABC",
        "correct": true,
        "feedback": "Correct. The three sides of ΔABC form its boundary, and P lies on side BC, so P is on the boundary."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers interior, boundary and exterior.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDER:d13-A",
        "description": "Chose in the interior of ΔABC",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Called a point on a side interior because it lies between B and C, but interior points are inside the sides, not on them.",
        "remediation": "P is on the boundary."
      },
      {
        "misconceptionId": "G6-POLYNAME:d13-B",
        "description": "Chose at a vertex of ΔABC",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took any lettered point of a triangle as a vertex, but the vertices are A, B and C, where two sides meet.",
        "remediation": "P is on the boundary."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d13-C",
        "description": "Chose in the exterior of ΔABC",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the sides as the outside edge, so that anything on them is outside, but the exterior is only the part beyond the sides.",
        "remediation": "P is on the boundary."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "P(\\(−2\\), \\(3\\)) is translated to P′(\\(4\\), \\(−1\\)). Describe the translation.",
    "options": [
      {
        "text": "\\(6\\) squares left and \\(4\\) squares up",
        "correct": false,
        "feedback": "Chose \\(6\\) squares left and \\(4\\) squares up. Measured the move from P′ back to P, so both directions came out reversed. The move goes from P to P′: \\(x\\) rises from \\(−2\\) to \\(4\\) and \\(y\\) falls from \\(3\\) to \\(−1\\).",
        "misconceptionId": "G6-TRANSLATE:d14-A"
      },
      {
        "text": "\\(6\\) squares right and \\(4\\) squares down",
        "correct": true,
        "feedback": "Correct. Across, \\(x\\) goes from \\(−2\\) to \\(4\\), which is \\(2 + 4 = 6\\) squares right; \\(y\\) goes from \\(3\\) to \\(−1\\), which is \\(3 + 1 = 4\\) squares down."
      },
      {
        "text": "\\(4\\) squares right and \\(6\\) squares down",
        "correct": false,
        "feedback": "Chose \\(4\\) squares right and \\(6\\) squares down. Swapped the two amounts: the across move is from \\(−2\\) to \\(4\\), which is \\(2 + 4 = 6\\), and the down move is \\(3 + 1 = 4\\).",
        "misconceptionId": "G6-TRANSLATE:d14-C"
      },
      {
        "text": "\\(2\\) squares right and \\(2\\) squares down",
        "correct": false,
        "feedback": "Chose \\(2\\) squares right and \\(2\\) squares down. Ignored the minus signs and subtracted: \\(4 − 2 = 2\\) and \\(3 − 1 = 2\\). Across zero the two parts add: \\(2 + 4 = 6\\) and \\(3 + 1 = 4\\).",
        "misconceptionId": "G6-SIGN:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers finding a translation from a point and its image; coordinates from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:d14-A",
        "description": "Chose \\(6\\) squares left and \\(4\\) squares up",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Measured the move from P′ back to P, so both directions came out reversed.",
        "remediation": "The move goes from P to P′: \\(x\\) rises from \\(−2\\) to \\(4\\) and \\(y\\) falls from \\(3\\) to \\(−1\\)."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d14-C",
        "description": "Chose \\(4\\) squares right and \\(6\\) squares down",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Swapped the two amounts: the across move is from \\(−2\\) to \\(4\\), which is \\(2 + 4 = 6\\), and the down move is \\(3 + 1 = 4\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G6-SIGN:d14-D",
        "description": "Chose \\(2\\) squares right and \\(2\\) squares down",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus signs and subtracted: \\(4 − 2 = 2\\) and \\(3 − 1 = 2\\).",
        "remediation": "Across zero the two parts add: \\(2 + 4 = 6\\) and \\(3 + 1 = 4\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "What is the order of rotational symmetry of a parallelogram?",
    "options": [
      {
        "text": "order \\(2\\)",
        "correct": true,
        "feedback": "Correct. A parallelogram fits onto itself after a half turn and again after a full turn, \\(360\\)° ÷ \\(180\\)° = \\(2\\), so it has order \\(2\\)."
      },
      {
        "text": "order \\(1\\)",
        "correct": false,
        "feedback": "Chose order \\(1\\). Checked only the full turn and missed the half turn; a parallelogram looks the same after \\(180\\)° as well as after \\(360\\)°.",
        "misconceptionId": "G6-ROTATE:d15-B"
      },
      {
        "text": "order \\(0\\)",
        "correct": false,
        "feedback": "Chose order \\(0\\). Gave the number of lines of symmetry, \\(0\\), as the order; a parallelogram has no line of symmetry but still fits onto itself after a half turn, and an order is never \\(0\\).",
        "misconceptionId": "G6-ORDERROT:d15-C"
      },
      {
        "text": "order \\(4\\)",
        "correct": false,
        "feedback": "Chose order \\(4\\). Took the order to be the number of sides, \\(4\\), as for a square; a parallelogram fits only after the half turn and the full turn.",
        "misconceptionId": "G6-ORDERROT:d15-D"
      }
    ],
    "backward": "Chapter 9 of this grade for a half turn, \\(180\\)°; the order of rotational symmetry is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:d15-B",
        "description": "Chose order \\(1\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Checked only the full turn and missed the half turn; a parallelogram looks the same after \\(180\\)° as well as after \\(360\\)°.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ORDERROT:d15-C",
        "description": "Chose order \\(0\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the number of lines of symmetry, \\(0\\), as the order; a parallelogram has no line of symmetry but still fits onto itself after a half turn, and an order is never \\(0\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ORDERROT:d15-D",
        "description": "Chose order \\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the order to be the number of sides, \\(4\\), as for a square; a parallelogram fits only after the half turn and the full turn.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "A quarter turn anticlockwise about the origin is which rotation?",
    "options": [
      {
        "text": "a rotation of \\(90\\)° clockwise about the origin",
        "correct": false,
        "feedback": "Chose a rotation of \\(90\\)° clockwise about the origin. Kept the \\(90\\)° but reversed the direction; anticlockwise is against a clock's hands, so the quarter turn is \\(90\\)° anticlockwise.",
        "misconceptionId": "G6-ROTATE:d16-A"
      },
      {
        "text": "a rotation of \\(180\\)° about the origin",
        "correct": false,
        "feedback": "Chose a rotation of \\(180\\)° about the origin. Took a quarter turn for a half turn; \\(360\\)° ÷ \\(4 = 90\\)°, and it is a half turn that is \\(180\\)°.",
        "misconceptionId": "G6-ROTATE:d16-B"
      },
      {
        "text": "a rotation of \\(90\\)° anticlockwise about the origin",
        "correct": true,
        "feedback": "Correct. A full turn is \\(360\\)°, so a quarter turn is \\(360\\)° ÷ \\(4 = 90\\)°, in the same anticlockwise direction."
      },
      {
        "text": "a reflection in the \\(y\\)-axis",
        "correct": false,
        "feedback": "Chose a reflection in the \\(y\\)-axis. Took the turn for a flip over a mirror line; a reflection flips a shape over, but a turn spins it about the origin without flipping, through \\(90\\)° here.",
        "misconceptionId": "G6-LINESYM:d16-D"
      }
    ],
    "backward": "Chapter 9 of this grade, a quarter turn is \\(90\\)° and the words clockwise and anticlockwise.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:d16-A",
        "description": "Chose a rotation of \\(90\\)° clockwise about the origin",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Kept the \\(90\\)° but reversed the direction; anticlockwise is against a clock's hands, so the quarter turn is \\(90\\)° anticlockwise.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:d16-B",
        "description": "Chose a rotation of \\(180\\)° about the origin",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took a quarter turn for a half turn; \\(360\\)° ÷ \\(4 = 90\\)°, and it is a half turn that is \\(180\\)°.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-LINESYM:d16-D",
        "description": "Chose a reflection in the \\(y\\)-axis",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the turn for a flip over a mirror line; a reflection flips a shape over, but a turn spins it about the origin without flipping, through \\(90\\)° here.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Which scale means the same as \\(1\\) cm represents \\(20\\) cm?",
    "options": [
      {
        "text": "\\(20\\) to \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(20\\) to \\(1\\). Wrote the real length first and the map length second, turning the scale round; the map's \\(1\\) comes first.",
        "misconceptionId": "G6-MAPSCALE:d17-A"
      },
      {
        "text": "\\(1\\) to \\(21\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) to \\(21\\). Added the \\(1\\) to the \\(20\\) to make \\(21\\), writing part to whole instead of comparing the two lengths.",
        "misconceptionId": "G6-WRONGOP:d17-B"
      },
      {
        "text": "\\(1 : 2\\) \\(000\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 2\\) \\(000\\). Read the \\(20\\) cm as \\(20\\) m and multiplied by \\(100\\) to get centimetres, though this scale already uses cm on both sides.",
        "misconceptionId": "G6-MAPSCALE:d17-C"
      },
      {
        "text": "\\(1\\) to \\(20\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) cm represents \\(20\\) cm compares two lengths in the same unit, so it is the ratio \\(1\\) to \\(20\\)."
      }
    ],
    "backward": "A scale is a ratio, from Chapter 6 of this grade; writing a scale three ways is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:d17-A",
        "description": "Chose \\(20\\) to \\(1\\)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Wrote the real length first and the map length second, turning the scale round; the map's \\(1\\) comes first.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-WRONGOP:d17-B",
        "description": "Chose \\(1\\) to \\(21\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(1\\) to the \\(20\\) to make \\(21\\), writing part to whole instead of comparing the two lengths.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d17-C",
        "description": "Chose \\(1 : 2\\) \\(000\\)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Read the \\(20\\) cm as \\(20\\) m and multiplied by \\(100\\) to get centimetres, though this scale already uses cm on both sides.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Does every shape with \\(4\\) equal sides have \\(4\\) lines of symmetry?",
    "options": [
      {
        "text": "Yes: a square has \\(4\\) equal sides and \\(4\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose Yes: a square has \\(4\\) equal sides and \\(4\\) lines of symmetry. Accepted the claim from one example that fits it; a claim about every such shape needs a search for one that breaks it, and a rhombus that is not a square does.",
        "misconceptionId": "G6-QUADNAME:d18-A"
      },
      {
        "text": "No: a rectangle has \\(4\\) sides but only \\(2\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose No: a rectangle has \\(4\\) sides but only \\(2\\) lines of symmetry. Tested a shape the claim is not about: a rectangle that is not a square has \\(2\\) pairs of different sides, not \\(4\\) equal sides, so it cannot break the claim.",
        "misconceptionId": "G6-QUADNAME:d18-B"
      },
      {
        "text": "No: a rhombus that is not a square has only \\(2\\) lines of symmetry",
        "correct": true,
        "feedback": "Correct. A rhombus has \\(4\\) equal sides, but unless its angles are \\(90\\)° only its \\(2\\) diagonals are lines of symmetry, so one such rhombus is enough to answer no."
      },
      {
        "text": "Yes: a rhombus has \\(4\\) lines of symmetry, just as a square has",
        "correct": false,
        "feedback": "Chose Yes: a rhombus has \\(4\\) lines of symmetry, just as a square has. Gave the rhombus the symmetry of a square, but a fold along a midline of a rhombus that is not a square does not match, so it has only its \\(2\\) diagonals.",
        "misconceptionId": "G6-LINESYM:d18-D"
      }
    ],
    "backward": "6Gs3, the properties of quadrilaterals, from earlier years, gives the rhombus its \\(4\\) equal sides; its lines of symmetry are new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-QUADNAME:d18-A",
        "description": "Chose Yes: a square has \\(4\\) equal sides and \\(4\\) lines of symmetry",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Accepted the claim from one example that fits it; a claim about every such shape needs a search for one that breaks it, and a rhombus that is not a square does.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G6-QUADNAME:d18-B",
        "description": "Chose No: a rectangle has \\(4\\) sides but only \\(2\\) lines of symmetry",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Tested a shape the claim is not about: a rectangle that is not a square has \\(2\\) pairs of different sides, not \\(4\\) equal sides, so it cannot break the claim.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G6-LINESYM:d18-D",
        "description": "Chose Yes: a rhombus has \\(4\\) lines of symmetry, just as a square has",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave the rhombus the symmetry of a square, but a fold along a midline of a rhombus that is not a square does not match, so it has only its \\(2\\) diagonals.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "Which quadrilateral has four equal sides but no right angle?",
    "options": [
      {
        "text": "a square",
        "correct": false,
        "feedback": "Chose a square. Matched four equal sides to the square and passed over the words no right angle, but a square has four right angles. It is a rhombus.",
        "misconceptionId": "G6-CONGRUENT:d19-A"
      },
      {
        "text": "a rhombus",
        "correct": true,
        "feedback": "Correct. Four equal sides with no right angle make a rhombus."
      },
      {
        "text": "a rectangle",
        "correct": false,
        "feedback": "Chose a rectangle. Mixed up the rectangle and the rhombus, which each keep half of what a square has; a rectangle keeps the right angles, not the equal sides. It is a rhombus.",
        "misconceptionId": "G6-QUADNAME:d19-C"
      },
      {
        "text": "a trapezium",
        "correct": false,
        "feedback": "Chose a trapezium. Named a leaning shape a trapezium, but a trapezium is told by one pair of parallel sides, and four equal sides give two pairs. It is a rhombus.",
        "misconceptionId": "G6-QUADNAME:d19-D"
      }
    ],
    "backward": "6Gs3, naming a quadrilateral from its properties, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:d19-A",
        "description": "Chose a square",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched four equal sides to the square and passed over the words no right angle, but a square has four right angles.",
        "remediation": "It is a rhombus."
      },
      {
        "misconceptionId": "G6-QUADNAME:d19-C",
        "description": "Chose a rectangle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Mixed up the rectangle and the rhombus, which each keep half of what a square has; a rectangle keeps the right angles, not the equal sides.",
        "remediation": "It is a rhombus."
      },
      {
        "misconceptionId": "G6-QUADNAME:d19-D",
        "description": "Chose a trapezium",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Named a leaning shape a trapezium, but a trapezium is told by one pair of parallel sides, and four equal sides give two pairs.",
        "remediation": "It is a rhombus."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "ΔABC with A(\\(2\\), \\(1\\)), B(\\(6\\), \\(1\\)), C(\\(5\\), \\(4\\)) is reflected in the \\(x\\)-axis. Find C′.",
    "options": [
      {
        "text": "(\\(5\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. A reflection in the \\(x\\)-axis keeps each \\(x\\) and changes the sign of each \\(y\\), so C(\\(5\\), \\(4\\)) goes to C′(\\(5\\), \\(−4\\)). The image is congruent to ABC."
      },
      {
        "text": "(\\(−5\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(4\\)). Changed the sign of \\(x\\), as if the mirror were the \\(y\\)-axis: \\(5\\) becomes \\(−5\\). The \\(x\\)-axis mirror keeps \\(x = 5\\) and turns \\(4\\) into \\(−4\\).",
        "misconceptionId": "G6-REFLECT:d20-B"
      },
      {
        "text": "(\\(−5\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−4\\)). Turned both signs round, which sends C a half turn about O. A reflection in the \\(x\\)-axis changes only the sign of \\(y\\).",
        "misconceptionId": "G6-ROTATE:d20-C"
      },
      {
        "text": "(\\(4\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(5\\)). Swapped the coordinates of C, as if the mirror ran slantwise through O. In the \\(x\\)-axis, \\(x\\) stays \\(5\\) and \\(y\\) becomes \\(−4\\).",
        "misconceptionId": "G6-REFLECT:d20-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d20-B",
        "description": "Chose (\\(−5\\), \\(4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(x\\), as if the mirror were the \\(y\\)-axis: \\(5\\) becomes \\(−5\\).",
        "remediation": "The \\(x\\)-axis mirror keeps \\(x = 5\\) and turns \\(4\\) into \\(−4\\)."
      },
      {
        "misconceptionId": "G6-ROTATE:d20-C",
        "description": "Chose (\\(−5\\), \\(−4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned both signs round, which sends C a half turn about O.",
        "remediation": "A reflection in the \\(x\\)-axis changes only the sign of \\(y\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:d20-D",
        "description": "Chose (\\(4\\), \\(5\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Swapped the coordinates of C, as if the mirror ran slantwise through O.",
        "remediation": "In the \\(x\\)-axis, \\(x\\) stays \\(5\\) and \\(y\\) becomes \\(−4\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Triangle LMN is congruent to triangle XYZ. Which side matches LM?",
    "options": [
      {
        "text": "XZ",
        "correct": false,
        "feedback": "Chose XZ. Went round triangle XYZ the other way, X then Z then Y, and paired M with Z; the letters are matched in the order written, so M goes with Y.",
        "misconceptionId": "G6-CONGRUENT:d21-A"
      },
      {
        "text": "YZ",
        "correct": false,
        "feedback": "Chose YZ. Matched the sides by where they might sit on the page instead of by the order of the letters; L goes with X and M goes with Y, so LM matches XY.",
        "misconceptionId": "G6-CONGRUENT:d21-B"
      },
      {
        "text": "XY",
        "correct": true,
        "feedback": "Correct. The letters match in the order written, L with X and M with Y, so LM matches XY."
      },
      {
        "text": "LN",
        "correct": false,
        "feedback": "Chose LN. Named another side of triangle LMN itself; the matching side has to be a side of triangle XYZ.",
        "misconceptionId": "G6-CONGRUENT:d21-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers congruent shapes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:d21-A",
        "description": "Chose XZ",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Went round triangle XYZ the other way, X then Z then Y, and paired M with Z; the letters are matched in the order written, so M goes with Y.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d21-B",
        "description": "Chose YZ",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched the sides by where they might sit on the page instead of by the order of the letters; L goes with X and M goes with Y, so LM matches XY.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d21-D",
        "description": "Chose LN",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Named another side of triangle LMN itself; the matching side has to be a side of triangle XYZ.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "P(\\(5\\), \\(2\\)) is rotated \\(90\\)° clockwise about the origin. Find P′.",
    "options": [
      {
        "text": "(\\(−2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(5\\)). Went the way opposite to a clock's hands, which is anticlockwise; clockwise sends (\\(5\\), \\(2\\)) to (\\(2\\), \\(−5\\)).",
        "misconceptionId": "G6-ROTATE:d22-A"
      },
      {
        "text": "(\\(5\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−2\\)). Changed only the sign of \\(y\\), which reflects P in the \\(x\\)-axis; a quarter turn also swaps the coordinates, giving (\\(2\\), \\(−5\\)).",
        "misconceptionId": "G6-REFLECT:d22-B"
      },
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(5\\)). Swapped the two coordinates without changing any sign; a \\(90\\)° clockwise turn makes the new \\(y\\)-coordinate the opposite of \\(5\\), which is \\(−5\\).",
        "misconceptionId": "G6-ROTATE:d22-C"
      },
      {
        "text": "(\\(2\\), \\(−5\\))",
        "correct": true,
        "feedback": "Correct. A quarter turn clockwise about O takes \\(5\\) units right to \\(5\\) units down and \\(2\\) units up to \\(2\\) units right, so P′ is (\\(2\\), \\(−5\\))."
      }
    ],
    "backward": "Chapter 9 of this grade, a quarter turn is \\(90\\)° and clockwise is the way a clock's hands move; rotation on coordinates is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:d22-A",
        "description": "Chose (\\(−2\\), \\(5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Went the way opposite to a clock's hands, which is anticlockwise; clockwise sends (\\(5\\), \\(2\\)) to (\\(2\\), \\(−5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-REFLECT:d22-B",
        "description": "Chose (\\(5\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed only the sign of \\(y\\), which reflects P in the \\(x\\)-axis; a quarter turn also swaps the coordinates, giving (\\(2\\), \\(−5\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-ROTATE:d22-C",
        "description": "Chose (\\(2\\), \\(5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the two coordinates without changing any sign; a \\(90\\)° clockwise turn makes the new \\(y\\)-coordinate the opposite of \\(5\\), which is \\(−5\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "In the figure, what are the coordinates of the marked point P?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; point P is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; point P is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−4\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. P is \\(4\\) squares left of O, so \\(x = −4\\), and \\(3\\) squares up, so \\(y = 3\\): P is (\\(−4\\), \\(3\\))."
      },
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(3\\)). Counted \\(4\\) squares to the left but wrote \\(4\\) without its minus sign; left of the \\(y\\)-axis is negative.",
        "misconceptionId": "G6-REFLECT:d23-B"
      },
      {
        "text": "(\\(−5\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(3\\)). Counted the \\(5\\) grid lines from the \\(y\\)-axis to P instead of the \\(4\\) gaps between them.",
        "misconceptionId": "G6-REFLECT:d23-C"
      },
      {
        "text": "(\\(3\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−4\\)). Wrote the up-count first and the left-count second, giving (\\(y\\), \\(x\\)) instead of (\\(x\\), \\(y\\)).",
        "misconceptionId": "G6-WRONGOP:d23-D"
      }
    ],
    "backward": "Coordinates in all four quadrants are from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d23-B",
        "description": "Chose (\\(4\\), \\(3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Counted \\(4\\) squares to the left but wrote \\(4\\) without its minus sign; left of the \\(y\\)-axis is negative.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:d23-C",
        "description": "Chose (\\(−5\\), \\(3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Counted the \\(5\\) grid lines from the \\(y\\)-axis to P instead of the \\(4\\) gaps between them.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-WRONGOP:d23-D",
        "description": "Chose (\\(3\\), \\(−4\\))",
        "rootCause": "Wrong Operation Substituted — Wrote the up-count first and the left-count second, giving (\\(y\\), \\(x\\)) instead of (\\(x\\), \\(y\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "P(\\(5\\), \\(3\\)) is reflected in the \\(y\\)-axis. Find the length PP′.",
    "options": [
      {
        "text": "PP′ = \\(5\\) units",
        "correct": false,
        "feedback": "Chose PP′ = \\(5\\) units. Counted from P to the \\(y\\)-axis and stopped at the mirror line: P is \\(5\\) units from it, but P′ is \\(5\\) units beyond it on the other side, so PP′ = \\(5 + 5 = 10\\) units.",
        "misconceptionId": "G6-LINESYM:d24-A"
      },
      {
        "text": "PP′ = \\(10\\) units",
        "correct": true,
        "feedback": "Correct. Reflecting in the \\(y\\)-axis changes the sign of \\(x\\), so P′ is (\\(−5\\), \\(3\\)); P and P′ share \\(y = 3\\), and across the \\(y\\)-axis \\(5 + 5 = 10\\) units."
      },
      {
        "text": "PP′ = \\(6\\) units",
        "correct": false,
        "feedback": "Chose PP′ = \\(6\\) units. Changed the sign of \\(y\\) as for the \\(x\\)-axis, giving (\\(5\\), \\(−3\\)) and \\(3 + 3 = 6\\), but the \\(y\\)-axis changes the sign of \\(x\\), so P′ is (\\(−5\\), \\(3\\)) and PP′ = \\(5 + 5 = 10\\) units.",
        "misconceptionId": "G6-REFLECT:d24-C"
      },
      {
        "text": "PP′ = \\(11\\) units",
        "correct": false,
        "feedback": "Chose PP′ = \\(11\\) units. Counted the grid points from \\(x = −5\\) across to \\(x = 5\\), which are \\(11\\) points, but a length counts the \\(10\\) gaps between them: \\(5 + 5 = 10\\) units.",
        "misconceptionId": "G6-GRIDDIST:d24-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates; the distance across the \\(y\\)-axis uses the negative coordinates of Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d24-A",
        "description": "Chose PP′ = \\(5\\) units",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted from P to the \\(y\\)-axis and stopped at the mirror line: P is \\(5\\) units from it, but P′ is \\(5\\) units beyond it on the other side, so PP′ = \\(5 + 5 = 10\\) units.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-REFLECT:d24-C",
        "description": "Chose PP′ = \\(6\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\) as for the \\(x\\)-axis, giving (\\(5\\), \\(−3\\)) and \\(3 + 3 = 6\\), but the \\(y\\)-axis changes the sign of \\(x\\), so P′ is (\\(−5\\), \\(3\\)) and PP′ = \\(5 + 5 = 10\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-GRIDDIST:d24-D",
        "description": "Chose PP′ = \\(11\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the grid points from \\(x = −5\\) across to \\(x = 5\\), which are \\(11\\) points, but a length counts the \\(10\\) gaps between them: \\(5 + 5 = 10\\) units.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "A four-sided tabletop has just one pair of parallel edges. Name it.",
    "options": [
      {
        "text": "a parallelogram",
        "correct": false,
        "feedback": "Chose a parallelogram. Took one pair of parallel edges as enough for a parallelogram, but a parallelogram needs both pairs of opposite sides parallel. One pair only makes a trapezium.",
        "misconceptionId": "G6-GRIDDIST:r1-A"
      },
      {
        "text": "a rectangle",
        "correct": false,
        "feedback": "Chose a rectangle. Pictured the usual upright table with parallel top and bottom edges, but a rectangle has two pairs of parallel sides and four right angles. It is a trapezium.",
        "misconceptionId": "G6-LINESYM:r1-B"
      },
      {
        "text": "a kite",
        "correct": false,
        "feedback": "Chose a kite. Read parallel as equal, since a kite has pairs of equal sides, but parallel sides are sides that never meet, which says nothing about length. It is a trapezium.",
        "misconceptionId": "G6-QUADNAME:r1-C"
      },
      {
        "text": "a trapezium",
        "correct": true,
        "feedback": "Correct. A quadrilateral with exactly one pair of parallel sides is a trapezium."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a quadrilateral from its equal sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:r1-A",
        "description": "Chose a parallelogram",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Took one pair of parallel edges as enough for a parallelogram, but a parallelogram needs both pairs of opposite sides parallel.",
        "remediation": "One pair only makes a trapezium."
      },
      {
        "misconceptionId": "G6-LINESYM:r1-B",
        "description": "Chose a rectangle",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Pictured the usual upright table with parallel top and bottom edges, but a rectangle has two pairs of parallel sides and four right angles.",
        "remediation": "It is a trapezium."
      },
      {
        "misconceptionId": "G6-QUADNAME:r1-C",
        "description": "Chose a kite",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read parallel as equal, since a kite has pairs of equal sides, but parallel sides are sides that never meet, which says nothing about length.",
        "remediation": "It is a trapezium."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "ΔXYZ with X(\\(−5\\), \\(2\\)), Y(\\(5\\), \\(2\\)), Z(\\(0\\), \\(6\\)) is reflected in the \\(y\\)-axis. Find X′.",
    "options": [
      {
        "text": "(\\(−5\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−2\\)). Reflected X in the \\(x\\)-axis instead, so the sign of \\(y\\) changed: \\(2\\) became \\(−2\\). In the \\(y\\)-axis the sign of \\(x\\) changes and \\(y\\) stays \\(2\\).",
        "misconceptionId": "G6-REFLECT:r2-A"
      },
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. In the \\(y\\)-axis, \\(x\\) changes sign and \\(y\\) stays: \\(−5\\) becomes \\(5\\), so X′ is (\\(5\\), \\(2\\)), the place where Y was."
      },
      {
        "text": "(\\(−5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(2\\)). Left X where it was, because the image covers the same place as triangle XYZ. The triangle lands on itself, but each vertex moves: X crosses the \\(y\\)-axis.",
        "misconceptionId": "G6-REFLECT:r2-C"
      },
      {
        "text": "(\\(0\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(2\\)). Carried X only as far as the mirror line, onto the \\(y\\)-axis. A reflection carries it the same distance again, \\(5\\) squares, to the other side.",
        "misconceptionId": "G6-LINESYM:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where a vertex of a triangle lands after a reflection in the \\(x\\)-axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:r2-A",
        "description": "Chose (\\(−5\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected X in the \\(x\\)-axis instead, so the sign of \\(y\\) changed: \\(2\\) became \\(−2\\).",
        "remediation": "In the \\(y\\)-axis the sign of \\(x\\) changes and \\(y\\) stays \\(2\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:r2-C",
        "description": "Chose (\\(−5\\), \\(2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Left X where it was, because the image covers the same place as triangle XYZ.",
        "remediation": "The triangle lands on itself, but each vertex moves: X crosses the \\(y\\)-axis."
      },
      {
        "misconceptionId": "G6-LINESYM:r2-D",
        "description": "Chose (\\(0\\), \\(2\\))",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Carried X only as far as the mirror line, onto the \\(y\\)-axis.",
        "remediation": "A reflection carries it the same distance again, \\(5\\) squares, to the other side."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Triangle LMN is congruent to triangle ZYX. Which angle equals ∠L?",
    "options": [
      {
        "text": "∠Z",
        "correct": true,
        "feedback": "Correct. Matching in the order written pairs L with Z, M with Y and N with X, so ∠L equals ∠Z."
      },
      {
        "text": "∠Y",
        "correct": false,
        "feedback": "Chose ∠Y. Read triangle ZYX as the angle name ∠ZYX, whose vertex is the middle letter Y; a triangle's name lists its vertices in matching order, so L goes with the first letter, Z.",
        "misconceptionId": "G6-CONGRUENT:r3-B"
      },
      {
        "text": "∠X",
        "correct": false,
        "feedback": "Chose ∠X. Rewrote triangle ZYX in alphabetical order as XYZ before matching, which paired L with X; the order as written pairs L with Z.",
        "misconceptionId": "G6-CONGRUENT:r3-C"
      },
      {
        "text": "∠M",
        "correct": false,
        "feedback": "Chose ∠M. Gave another angle of triangle LMN itself; the equal angle has to be an angle of triangle ZYX.",
        "misconceptionId": "G6-CONGRUENT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the side of triangle XYZ that matches LM.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:r3-B",
        "description": "Chose ∠Y",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Read triangle ZYX as the angle name ∠ZYX, whose vertex is the middle letter Y; a triangle's name lists its vertices in matching order, so L goes with the first letter, Z.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:r3-C",
        "description": "Chose ∠X",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Rewrote triangle ZYX in alphabetical order as XYZ before matching, which paired L with X; the order as written pairs L with Z.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:r3-D",
        "description": "Chose ∠M",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Gave another angle of triangle LMN itself; the equal angle has to be an angle of triangle ZYX.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "Q(\\(−3\\), \\(−6\\)) is rotated \\(90\\)° anticlockwise about the origin. Where is Q′?",
    "options": [
      {
        "text": "\\(3\\) units right and \\(6\\) units up from O",
        "correct": false,
        "feedback": "Chose \\(3\\) units right and \\(6\\) units up from O. Turned Q through a half turn, \\(180\\)°, so left became right and down became up; a quarter turn goes only half as far, and anticlockwise takes left to down and down to right.",
        "misconceptionId": "G6-ROTATE:r4-A"
      },
      {
        "text": "\\(3\\) units right and \\(6\\) units down from O",
        "correct": false,
        "feedback": "Chose \\(3\\) units right and \\(6\\) units down from O. Flipped Q over the \\(y\\)-axis, so only the left became right, a reflection and not a turn; a quarter turn also swaps the two distances, giving \\(6\\) right and \\(3\\) down.",
        "misconceptionId": "G6-REFLECT:r4-B"
      },
      {
        "text": "\\(6\\) units right and \\(3\\) units down from O",
        "correct": true,
        "feedback": "Correct. Q is \\(3\\) units left and \\(6\\) units down from O; a quarter turn anticlockwise takes left to down and down to right, so Q′ is \\(6\\) units right and \\(3\\) units down from O."
      },
      {
        "text": "\\(6\\) units right and \\(3\\) units up from O",
        "correct": false,
        "feedback": "Chose \\(6\\) units right and \\(3\\) units up from O. Swapped the two distances and reversed both directions, left to right and down to up; a quarter turn reverses only one of them, so Q′ is \\(6\\) units right and \\(3\\) units down.",
        "misconceptionId": "G6-ROTATE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a point rotated \\(90\\)° about the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:r4-A",
        "description": "Chose \\(3\\) units right and \\(6\\) units up from O",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned Q through a half turn, \\(180\\)°, so left became right and down became up; a quarter turn goes only half as far, and anticlockwise takes left to down and down to right.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-REFLECT:r4-B",
        "description": "Chose \\(3\\) units right and \\(6\\) units down from O",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Flipped Q over the \\(y\\)-axis, so only the left became right, a reflection and not a turn; a quarter turn also swaps the two distances, giving \\(6\\) right and \\(3\\) down.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-ROTATE:r4-D",
        "description": "Chose \\(6\\) units right and \\(3\\) units up from O",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the two distances and reversed both directions, left to right and down to up; a quarter turn reverses only one of them, so Q′ is \\(6\\) units right and \\(3\\) units down.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Find P: \\(6\\) squares down from O, then \\(4\\) squares left.",
    "options": [
      {
        "text": "(\\(−6\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−4\\)). Wrote the \\(6\\) squares down first because the stem named them first; the count left or right is always the \\(x\\)-coordinate.",
        "misconceptionId": "G6-TRANSLATE:r5-A"
      },
      {
        "text": "(\\(−4\\), \\(−6\\))",
        "correct": true,
        "feedback": "Correct. \\(4\\) squares left of O gives \\(x = −4\\) and \\(6\\) squares down gives \\(y = −6\\), so P is (\\(−4\\), \\(−6\\))."
      },
      {
        "text": "(\\(−4\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(6\\)). Took \\(6\\) squares down as positive, but every point below the \\(x\\)-axis has a negative \\(y\\)-coordinate.",
        "misconceptionId": "G6-REFLECT:r5-C"
      },
      {
        "text": "(\\(4\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−6\\)). Took \\(4\\) squares left as positive, though a point left of the \\(y\\)-axis always has a negative \\(x\\)-coordinate.",
        "misconceptionId": "G6-REFLECT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the coordinates of a marked point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:r5-A",
        "description": "Chose (\\(−6\\), \\(−4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Wrote the \\(6\\) squares down first because the stem named them first; the count left or right is always the \\(x\\)-coordinate.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G6-REFLECT:r5-C",
        "description": "Chose (\\(−4\\), \\(6\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took \\(6\\) squares down as positive, but every point below the \\(x\\)-axis has a negative \\(y\\)-coordinate.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:r5-D",
        "description": "Chose (\\(4\\), \\(−6\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took \\(4\\) squares left as positive, though a point left of the \\(y\\)-axis always has a negative \\(x\\)-coordinate.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Q(\\(−3\\), \\(−4\\)) is reflected in the \\(x\\)-axis. How far is Q′ from Q?",
    "options": [
      {
        "text": "QQ′ = \\(4\\) units",
        "correct": false,
        "feedback": "Chose QQ′ = \\(4\\) units. Counted from Q up to the \\(x\\)-axis and stopped at the mirror line: Q is \\(4\\) units below it, and Q′ is \\(4\\) units above it, so QQ′ = \\(4 + 4 = 8\\) units.",
        "misconceptionId": "G6-LINESYM:r6-A"
      },
      {
        "text": "QQ′ = \\(0\\) units",
        "correct": false,
        "feedback": "Chose QQ′ = \\(0\\) units. Subtracted the sizes of the two \\(y\\)-coordinates, \\(4 − 4 = 0\\), as if Q and Q′ were on the same side of the \\(x\\)-axis; Q′ is (\\(−3\\), \\(4\\)), above the axis, so QQ′ = \\(4 + 4 = 8\\) units.",
        "misconceptionId": "G6-REFLECT:r6-B"
      },
      {
        "text": "QQ′ = \\(7\\) units",
        "correct": false,
        "feedback": "Chose QQ′ = \\(7\\) units. Counted the squares from the origin to Q, \\(3\\) across and \\(4\\) down, \\(3 + 4 = 7\\), instead of the distance from Q to its image Q′: \\(4 + 4 = 8\\) units.",
        "misconceptionId": "G6-GRIDDIST:r6-C"
      },
      {
        "text": "QQ′ = \\(8\\) units",
        "correct": true,
        "feedback": "Correct. Reflecting in the \\(x\\)-axis keeps \\(x\\) and changes the sign of \\(y\\), so Q′ is (\\(−3\\), \\(4\\)); Q and Q′ share \\(x = −3\\), and across the \\(x\\)-axis \\(4 + 4 = 8\\) units."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the distance between a point and its reflection.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:r6-A",
        "description": "Chose QQ′ = \\(4\\) units",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted from Q up to the \\(x\\)-axis and stopped at the mirror line: Q is \\(4\\) units below it, and Q′ is \\(4\\) units above it, so QQ′ = \\(4 + 4 = 8\\) units.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-REFLECT:r6-B",
        "description": "Chose QQ′ = \\(0\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted the sizes of the two \\(y\\)-coordinates, \\(4 − 4 = 0\\), as if Q and Q′ were on the same side of the \\(x\\)-axis; Q′ is (\\(−3\\), \\(4\\)), above the axis, so QQ′ = \\(4 + 4 = 8\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-GRIDDIST:r6-C",
        "description": "Chose QQ′ = \\(7\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the squares from the origin to Q, \\(3\\) across and \\(4\\) down, \\(3 + 4 = 7\\), instead of the distance from Q to its image Q′: \\(4 + 4 = 8\\) units.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "The diagonals of square PQXY cross at M. Where does M lie?",
    "options": [
      {
        "text": "on the boundary of PQXY",
        "correct": false,
        "feedback": "Chose on the boundary of PQXY. Saw that each diagonal joins two vertices on the boundary and placed their crossing there too, but a diagonal runs across the inside of the square. M is in the interior.",
        "misconceptionId": "G6-POLYNAME:r7-A"
      },
      {
        "text": "in the exterior of PQXY",
        "correct": false,
        "feedback": "Chose in the exterior of PQXY. Treated the diagonals as lines that are not sides and so not part of the square, then put M outside, but the diagonals lie within it. M is in the interior.",
        "misconceptionId": "G6-SQUARE:r7-B"
      },
      {
        "text": "in the interior of PQXY",
        "correct": true,
        "feedback": "Correct. Each diagonal crosses the inside of the square, so M, where they cross, is in the interior, away from every side."
      },
      {
        "text": "on side PQ of PQXY",
        "correct": false,
        "feedback": "Chose on side PQ of PQXY. Placed the crossing of the diagonals at the middle of a side, mixing a diagonal up with the line from one side to the opposite side. M is in the interior.",
        "misconceptionId": "G6-WRONGOP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing a point on the boundary of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:r7-A",
        "description": "Chose on the boundary of PQXY",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Saw that each diagonal joins two vertices on the boundary and placed their crossing there too, but a diagonal runs across the inside of the square.",
        "remediation": "M is in the interior."
      },
      {
        "misconceptionId": "G6-SQUARE:r7-B",
        "description": "Chose in the exterior of PQXY",
        "rootCause": "Square Number Confused — Treated the diagonals as lines that are not sides and so not part of the square, then put M outside, but the diagonals lie within it.",
        "remediation": "M is in the interior."
      },
      {
        "misconceptionId": "G6-WRONGOP:r7-D",
        "description": "Chose on side PQ of PQXY",
        "rootCause": "Wrong Operation Substituted — Placed the crossing of the diagonals at the middle of a side, mixing a diagonal up with the line from one side to the opposite side.",
        "remediation": "M is in the interior."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "P is reflected in the \\(x\\)-axis, giving P′(\\(−3\\), \\(−8\\)). Find P.",
    "options": [
      {
        "text": "(\\(−3\\), \\(8\\))",
        "correct": true,
        "feedback": "Correct. A reflection in the \\(x\\)-axis changes only the sign of \\(y\\), and doing it again brings the point back, so P has \\(x = −3\\) and \\(y = 8\\): P is (\\(−3\\), \\(8\\))."
      },
      {
        "text": "(\\(−3\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(0\\)). Carried P′ only as far as the mirror, \\(8\\) squares up onto the \\(x\\)-axis. P is as far above the mirror as P′ is below it, so \\(y = 8\\).",
        "misconceptionId": "G6-REFLECT:r8-B"
      },
      {
        "text": "(\\(−8\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−8\\), \\(3\\)). Swapped the coordinates of P′ and changed the sign of the new second one, which turns P′ a quarter turn clockwise about O. A reflection keeps \\(x = −3\\).",
        "misconceptionId": "G6-ROTATE:r8-C"
      },
      {
        "text": "(\\(3\\), \\(−8\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−8\\)). Changed the sign of \\(x\\), which undoes a reflection in the \\(y\\)-axis, not the \\(x\\)-axis. Going back across the \\(x\\)-axis keeps \\(x = −3\\) and changes the sign of \\(y\\).",
        "misconceptionId": "G6-REFLECT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflecting a point in the \\(x\\)-axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:r8-B",
        "description": "Chose (\\(−3\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Carried P′ only as far as the mirror, \\(8\\) squares up onto the \\(x\\)-axis.",
        "remediation": "P is as far above the mirror as P′ is below it, so \\(y = 8\\)."
      },
      {
        "misconceptionId": "G6-ROTATE:r8-C",
        "description": "Chose (\\(−8\\), \\(3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the coordinates of P′ and changed the sign of the new second one, which turns P′ a quarter turn clockwise about O.",
        "remediation": "A reflection keeps \\(x = −3\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:r8-D",
        "description": "Chose (\\(3\\), \\(−8\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(x\\), which undoes a reflection in the \\(y\\)-axis, not the \\(x\\)-axis.",
        "remediation": "Going back across the \\(x\\)-axis keeps \\(x = −3\\) and changes the sign of \\(y\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "A wheel has \\(3\\) evenly spaced spokes. Order of rotational symmetry?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Decided that a wheel with an odd number of spokes cannot fit onto itself before a full turn; each turn of \\(360\\)° ÷ \\(3 = 120\\)° moves every spoke onto the next one.",
        "misconceptionId": "G6-ORDERROT:r9-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Gave the wheel a half-turn fit because round things seem to fit after \\(180\\)°; a half turn points each spoke at the middle of a gap, so it does not fit.",
        "misconceptionId": "G6-ROTATE:r9-B"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. Each turn of \\(360\\)° ÷ \\(3 = 120\\)° moves every spoke onto the next, and the third such turn is the full turn, so the order is \\(3\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Counted the \\(3\\) spokes and the \\(3\\) gaps between them as fits, \\(3 + 3 = 6\\); a spoke never lands on a gap, so only the \\(3\\) spoke positions count.",
        "misconceptionId": "G6-GRIDDIST:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of rotational symmetry of a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERROT:r9-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Decided that a wheel with an odd number of spokes cannot fit onto itself before a full turn; each turn of \\(360\\)° ÷ \\(3 = 120\\)° moves every spoke onto the next one.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ROTATE:r9-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the wheel a half-turn fit because round things seem to fit after \\(180\\)°; a half turn points each spoke at the middle of a gap, so it does not fit.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-GRIDDIST:r9-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the \\(3\\) spokes and the \\(3\\) gaps between them as fits, \\(3 + 3 = 6\\); a spoke never lands on a gap, so only the \\(3\\) spoke positions count.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "X(\\(−2\\), \\(3\\)) is enlarged by scale factor \\(3\\) from the origin. Find X′.",
    "options": [
      {
        "text": "(\\(1\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(6\\)). Added the scale factor to each coordinate, \\(−2 + 3 = 1\\) and \\(3 + 3 = 6\\), which only moves X; an enlargement multiplies, so X′ is (\\(−6\\), \\(9\\)).",
        "misconceptionId": "G6-ENLARGE:r10-A"
      },
      {
        "text": "(\\(−6\\), \\(9\\))",
        "correct": true,
        "feedback": "Correct. Multiply each coordinate by \\(3\\): \\(−2 × 3 = −6\\) and \\(3 × 3 = 9\\), so X′ is (\\(−6\\), \\(9\\)), \\(3\\) times as far from each axis as X."
      },
      {
        "text": "(\\(6\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(9\\)). Dropped the minus sign when multiplying \\(x\\), \\(2 × 3 = 6\\); \\(−2 × 3 = −6\\), so X′ stays left of the \\(y\\)-axis, at (\\(−6\\), \\(9\\)).",
        "misconceptionId": "G6-REFLECT:r10-C"
      },
      {
        "text": "(\\(−5\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(6\\)). Moved X \\(3\\) units further from each axis, \\(2 + 3 = 5\\) units left and \\(3 + 3 = 6\\) units up; scale factor \\(3\\) makes each distance \\(3\\) times as long, \\(2 × 3 = 6\\) and \\(3 × 3 = 9\\), so X′ is (\\(−6\\), \\(9\\)).",
        "misconceptionId": "G6-ENLARGE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a point enlarged from the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:r10-A",
        "description": "Chose (\\(1\\), \\(6\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the scale factor to each coordinate, \\(−2 + 3 = 1\\) and \\(3 + 3 = 6\\), which only moves X; an enlargement multiplies, so X′ is (\\(−6\\), \\(9\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-REFLECT:r10-C",
        "description": "Chose (\\(6\\), \\(9\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Dropped the minus sign when multiplying \\(x\\), \\(2 × 3 = 6\\); \\(−2 × 3 = −6\\), so X′ stays left of the \\(y\\)-axis, at (\\(−6\\), \\(9\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-ENLARGE:r10-D",
        "description": "Chose (\\(−5\\), \\(6\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Moved X \\(3\\) units further from each axis, \\(2 + 3 = 5\\) units left and \\(3 + 3 = 6\\) units up; scale factor \\(3\\) makes each distance \\(3\\) times as long, \\(2 × 3 = 6\\) and \\(3 × 3 = 9\\), so X′ is (\\(−6\\), \\(9\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "A \\(7\\) cm model engine: \\(1\\) cm represents \\(3\\) m. Real length?",
    "options": [
      {
        "text": "\\(3\\) m",
        "correct": false,
        "feedback": "Chose \\(3\\) m. Gave the length that \\(1\\) cm of the model stands for, \\(3\\) m, without counting it \\(7\\) times for the \\(7\\) cm.",
        "misconceptionId": "G6-MAPSCALE:r11-A"
      },
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. Subtracted \\(7 − 3 = 4\\), taking the scale's \\(3\\) away from the model length instead of using \\(3\\) m for each centimetre.",
        "misconceptionId": "G6-MAPSCALE:r11-B"
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. Added \\(7 + 3 = 10\\), joining the model length and the scale instead of multiplying them.",
        "misconceptionId": "G6-OPSWAP:r11-C"
      },
      {
        "text": "\\(21\\) m",
        "correct": true,
        "feedback": "Correct. Each centimetre of the model stands for \\(3\\) m of the real engine, so \\(7\\) cm stands for \\(7 × 3 = 21\\) m."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a map length into a real length.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:r11-A",
        "description": "Chose \\(3\\) m",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Gave the length that \\(1\\) cm of the model stands for, \\(3\\) m, without counting it \\(7\\) times for the \\(7\\) cm.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:r11-B",
        "description": "Chose \\(4\\) m",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Subtracted \\(7 − 3 = 4\\), taking the scale's \\(3\\) away from the model length instead of using \\(3\\) m for each centimetre.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-OPSWAP:r11-C",
        "description": "Chose \\(10\\) m",
        "rootCause": "Wrong Operation Substituted — Added \\(7 + 3 = 10\\), joining the model length and the scale instead of multiplying them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Does every letter with a line of symmetry also have rotational symmetry?",
    "options": [
      {
        "text": "No: the letter A has a line of symmetry but only order \\(1\\)",
        "correct": true,
        "feedback": "Correct. The letter A has one upright line of symmetry, but it looks the same only after a full turn, so its order is \\(1\\) and it has no rotational symmetry; one such letter answers no."
      },
      {
        "text": "No: the letter H has \\(2\\) lines of symmetry but order \\(1\\)",
        "correct": false,
        "feedback": "Chose No: the letter H has \\(2\\) lines of symmetry but order \\(1\\). Gave the letter H order \\(1\\), missing that the letter H looks the same after a half turn, so its order is \\(2\\) and it supports the claim instead of breaking it.",
        "misconceptionId": "G6-ORDERROT:r12-B"
      },
      {
        "text": "Yes: the letter A has order \\(1\\), which counts as rotational symmetry",
        "correct": false,
        "feedback": "Chose Yes: the letter A has order \\(1\\), which counts as rotational symmetry. Counted order \\(1\\) as having rotational symmetry, but every shape matches itself after a full turn; order \\(1\\) means no rotational symmetry, so A breaks the claim.",
        "misconceptionId": "G6-ORDERROT:r12-C"
      },
      {
        "text": "Yes: the letter H has both, so every such letter does",
        "correct": false,
        "feedback": "Chose Yes: the letter H has both, so every such letter does. Stopped at one letter that fits the claim; one letter with a line of symmetry and no rotational symmetry breaks it, and the letter A is one.",
        "misconceptionId": "G6-LINESYM:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a symmetry claim with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERROT:r12-B",
        "description": "Chose No: the letter H has \\(2\\) lines of symmetry but order \\(1\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the letter H order \\(1\\), missing that the letter H looks the same after a half turn, so its order is \\(2\\) and it supports the claim instead of breaking it.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ORDERROT:r12-C",
        "description": "Chose Yes: the letter A has order \\(1\\), which counts as rotational symmetry",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted order \\(1\\) as having rotational symmetry, but every shape matches itself after a full turn; order \\(1\\) means no rotational symmetry, so A breaks the claim.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-LINESYM:r12-D",
        "description": "Chose Yes: the letter H has both, so every such letter does",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Stopped at one letter that fits the claim; one letter with a line of symmetry and no rotational symmetry breaks it, and the letter A is one.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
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
  title: "Shapes, Symmetry and Transformations — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Triangles, quadrilaterals, circles and regular polygons, symmetry and congruence, maps, plans and distance on a grid, translation and reflection, rotation and enlargement, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: triangles, quadrilaterals, circles and regular polygons, symmetry and congruence, maps, plans and distance on a grid, translation and reflection, rotation and enlargement, and problems that need two of these at once. Write your working on paper before you choose. A point is written with its x-coordinate first and its y-coordinate second, and a minus sign marks a point to the left of or below the origin. The origin is the point O where the axes cross, P′ (read \"P prime\") is the image of P, Δ stands for a triangle and ∠ for an angle. You do not need a calculator, and you may not use one. Some questions show a coordinate grid: read it carefully; it is drawn exactly.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
