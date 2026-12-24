// Areas and Solids — Grade 8, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch21-areas-solids-level-4.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch21AreasSolidsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-21-areas-solids";
const CHAPTER_NAME = "Areas and Solids";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Trapezium",
  "C2": "Other quadrilaterals",
  "C3": "Polygons and fields",
  "C4": "Circle, arc and sector",
  "C5": "3-D in 2-D",
  "C6": "Nets and solids"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "tier": "H",
    "question": "A cardboard sheet is a trapezium with parallel sides \\(20\\) cm and \\(10\\) cm and height \\(8\\) cm. A triangle of base \\(6\\) cm and height \\(4\\) cm is cut out of it. What is the area of the sheet that is left?",
    "options": [
      {
        "text": "\\(108\\) cm²",
        "correct": true,
        "feedback": "Correct. Sheet = \\((20 + 10) × 8 ÷ 2 = 120\\) cm² and triangle = \\(6 × 4 ÷ 2 = 12\\) cm², so the area left = \\(120 − 12 = 108\\) cm²."
      },
      {
        "text": "\\(96\\) cm²",
        "correct": false,
        "feedback": "Chose \\(96\\) cm². Found the cut-out triangle as base times height without halving, \\(6 × 4 = 24\\), and took that off the sheet, \\(120 − 24 = 96\\). The triangle is \\(6 × 4 ÷ 2 = 12\\) cm², so \\(108\\) cm² is left.",
        "misconceptionId": "G8-TRIHALF:w1-B"
      },
      {
        "text": "\\(120\\) cm²",
        "correct": false,
        "feedback": "Chose \\(120\\) cm². Found the area of the whole sheet and stopped, ignoring the piece cut out. The triangle of \\(12\\) cm² must be taken away, so \\(120 − 12 = 108\\) cm² is left.",
        "misconceptionId": "G8-COMPOUND:w1-C"
      },
      {
        "text": "\\(132\\) cm²",
        "correct": false,
        "feedback": "Chose \\(132\\) cm². Added the cut-out triangle to the sheet instead of taking it away, so \\(120 + 12 = 132\\). A cut-out removes card, so the area left is \\(120 − 12 = 108\\) cm².",
        "misconceptionId": "G8-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Find the area of the whole sheet first, then the area of the piece that is removed, and decide what to do with the two numbers.",
    "backward": "Stage 8 8Gg.04, the area of a trapezium, and Stage 7 7Gg.05, compound shapes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:w1-B",
        "description": "Chose \\(96\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the cut-out triangle as base times height without halving, \\(6 × 4 = 24\\), and took that off the sheet, \\(120 − 24 = 96\\).",
        "remediation": "The triangle is \\(6 × 4 ÷ 2 = 12\\) cm², so \\(108\\) cm² is left."
      },
      {
        "misconceptionId": "G8-COMPOUND:w1-C",
        "description": "Chose \\(120\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Found the area of the whole sheet and stopped, ignoring the piece cut out.",
        "remediation": "The triangle of \\(12\\) cm² must be taken away, so \\(120 − 12 = 108\\) cm² is left."
      },
      {
        "misconceptionId": "G8-OPSWAP:w1-D",
        "description": "Chose \\(132\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the cut-out triangle to the sheet instead of taking it away, so \\(120 + 12 = 132\\).",
        "remediation": "A cut-out removes card, so the area left is \\(120 − 12 = 108\\) cm²."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "tier": "H",
    "question": "A tile is a rhombus with diagonals \\(10\\) cm and \\(14\\) cm. A second tile is a trapezium with parallel sides \\(9\\) cm and \\(15\\) cm and height \\(5\\) cm. By how many cm² is the rhombus larger?",
    "options": [
      {
        "text": "\\(80\\) cm²",
        "correct": false,
        "feedback": "Chose \\(80\\) cm². Took the rhombus as the product of its diagonals, \\(10 × 14 = 140\\), and then found \\(140 − 60 = 80\\). The rhombus is half of that, \\(70\\) cm², so the difference is \\(70 − 60 = 10\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:w2-A"
      },
      {
        "text": "\\(10\\) cm²",
        "correct": true,
        "feedback": "Correct. Rhombus: \\(10 × 14 ÷ 2 = 70\\) cm². Trapezium: \\((9 + 15) × 5 ÷ 2 = 60\\) cm². The rhombus is larger by \\(70 − 60 = 10\\) cm²."
      },
      {
        "text": "\\(50\\) cm²",
        "correct": false,
        "feedback": "Chose \\(50\\) cm². Took the trapezium without halving, \\(24 × 5 = 120\\), and then found \\(120 − 70 = 50\\). The trapezium is half of that, \\(60\\) cm², so the difference is \\(70 − 60 = 10\\) cm².",
        "misconceptionId": "G8-TRIHALF:w2-C"
      },
      {
        "text": "\\(130\\) cm²",
        "correct": false,
        "feedback": "Chose \\(130\\) cm². Added the two areas, \\(70 + 60 = 130\\), when the question asks how much larger one is than the other. The difference is \\(70 − 60 = 10\\) cm².",
        "misconceptionId": "G8-WRONGQ:w2-D"
      }
    ],
    "retryHint": "Find each area on its own first, using the sizes given for each tile. Then compare the two areas.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a rhombus from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:w2-A",
        "description": "Chose \\(80\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Took the rhombus as the product of its diagonals, \\(10 × 14 = 140\\), and then found \\(140 − 60 = 80\\).",
        "remediation": "The rhombus is half of that, \\(70\\) cm², so the difference is \\(70 − 60 = 10\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:w2-C",
        "description": "Chose \\(50\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the trapezium without halving, \\(24 × 5 = 120\\), and then found \\(120 − 70 = 50\\).",
        "remediation": "The trapezium is half of that, \\(60\\) cm², so the difference is \\(70 − 60 = 10\\) cm²."
      },
      {
        "misconceptionId": "G8-WRONGQ:w2-D",
        "description": "Chose \\(130\\) cm²",
        "rootCause": "Wrong Value Reported — Added the two areas, \\(70 + 60 = 130\\), when the question asks how much larger one is than the other.",
        "remediation": "The difference is \\(70 − 60 = 10\\) cm²."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "tier": "H",
    "question": "A school ground is a rectangle \\(20\\) m by \\(10\\) m with a trapezium-shaped end on one \\(20\\) m side. The trapezium's parallel sides are \\(20\\) m and \\(12\\) m and its height is \\(6\\) m. What is the total area of the ground?",
    "options": [
      {
        "text": "\\(392\\) m²",
        "correct": false,
        "feedback": "Chose \\(392\\) m². Found the trapezium as \\((20 + 12) × 6 = 192\\) m² without halving, then added the rectangle, \\(200 + 192 = 392\\) m². A trapezium is half of the sum of the parallel sides times the height, ½ × \\(32 × 6 = 96\\) m², so the ground is \\(296\\) m².",
        "misconceptionId": "G8-TRIHALF:w3-A"
      },
      {
        "text": "\\(200\\) m²",
        "correct": false,
        "feedback": "Chose \\(200\\) m². Found the area of the rectangle, \\(20 × 10 = 200\\) m², and left out the trapezium. The trapezium adds ½ × \\((20 + 12) × 6 = 96\\) m², so the ground is \\(200 + 96 = 296\\) m².",
        "misconceptionId": "G8-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(296\\) m²",
        "correct": true,
        "feedback": "Correct. The rectangle has area \\(20 × 10 = 200\\) m² and the trapezium has area ½ × \\((20 + 12) × 6 = 96\\) m², so the ground is \\(200 + 96 = 296\\) m²."
      },
      {
        "text": "\\(236\\) m²",
        "correct": false,
        "feedback": "Chose \\(236\\) m². Used only the shorter parallel side, ½ × \\(12 × 6 = 36\\) m², for the trapezium and added the rectangle, \\(200 + 36 = 236\\) m². Both parallel sides count, ½ × \\((20 + 12) × 6 = 96\\) m², so the ground is \\(296\\) m².",
        "misconceptionId": "G8-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Find the area of the rectangle, then the area of the trapezium from its two parallel sides and the height between them.",
    "backward": "Stage 8 8Gg.04 covers the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:w3-A",
        "description": "Chose \\(392\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the trapezium as \\((20 + 12) × 6 = 192\\) m² without halving, then added the rectangle, \\(200 + 192 = 392\\) m².",
        "remediation": "A trapezium is half of the sum of the parallel sides times the height, ½ × \\(32 × 6 = 96\\) m², so the ground is \\(296\\) m²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-B",
        "description": "Chose \\(200\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the area of the rectangle, \\(20 × 10 = 200\\) m², and left out the trapezium.",
        "remediation": "The trapezium adds ½ × \\((20 + 12) × 6 = 96\\) m², so the ground is \\(200 + 96 = 296\\) m²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-D",
        "description": "Chose \\(236\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the shorter parallel side, ½ × \\(12 × 6 = 36\\) m², for the trapezium and added the rectangle, \\(200 + 36 = 236\\) m².",
        "remediation": "Both parallel sides count, ½ × \\((20 + 12) × 6 = 96\\) m², so the ground is \\(296\\) m²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "tier": "H",
    "question": "A rectangular lawn is \\(25\\) m by \\(16\\) m. A flower bed shaped as a sector of radius \\(14\\) m and angle \\(90^{\\circ}\\) is dug out of it. Take pi = \\(\\frac{22}{7}\\). How much lawn is left?",
    "options": [
      {
        "text": "\\(154\\) m²",
        "correct": false,
        "feedback": "Chose \\(154\\) m². Gave the area of the flower bed, \\(\\frac{22}{7} × 14 × 14 ÷ 4 = 154\\), instead of the lawn that is left.",
        "misconceptionId": "G8-WRONGOP:w4-A"
      },
      {
        "text": "\\(554\\) m²",
        "correct": false,
        "feedback": "Chose \\(554\\) m². Added the bed to the lawn, \\(400 + 154 = 554\\), instead of taking it away.",
        "misconceptionId": "G8-OPSWAP:w4-B"
      },
      {
        "text": "\\(378\\) m²",
        "correct": false,
        "feedback": "Chose \\(378\\) m². Used the arc length, \\(\\frac{22}{7} × 14 ÷ 2 = 22\\), as the bed's area, so \\(400 − 22 = 378\\).",
        "misconceptionId": "G8-OTHER:w4-C"
      },
      {
        "text": "\\(246\\) m²",
        "correct": true,
        "feedback": "Correct. The bed is a quarter of a circle, \\(\\frac{22}{7} × 14 × 14 ÷ 4 = 154\\) m², the lawn is \\(25 × 16 = 400\\) m², and \\(400 − 154 = 246\\) m²."
      }
    ],
    "retryHint": "Find the area of the whole lawn and the area of the bed separately before you combine them.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a sector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w4-A",
        "description": "Chose \\(154\\) m²",
        "rootCause": "Wrong Operation Substituted — Gave the area of the flower bed, \\(\\frac{22}{7} × 14 × 14 ÷ 4 = 154\\), instead of the lawn that is left.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-OPSWAP:w4-B",
        "description": "Chose \\(554\\) m²",
        "rootCause": "Wrong Operation Substituted — Added the bed to the lawn, \\(400 + 154 = 554\\), instead of taking it away.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-OTHER:w4-C",
        "description": "Chose \\(378\\) m²",
        "rootCause": "Not Yet Grouped (Grade 8) — Used the arc length, \\(\\frac{22}{7} × 14 ÷ 2 = 22\\), as the bed's area, so \\(400 − 22 = 378\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "tier": "H",
    "question": "A net on squared paper folds into a closed prism with \\(12\\) vertices and \\(18\\) edges. Apart from the two ends, every face is a rectangle \\(4\\) squares long and \\(2\\) squares wide. How many squares do these rectangles cover altogether?",
    "options": [
      {
        "text": "\\(32\\) squares",
        "correct": false,
        "feedback": "Chose \\(32\\) squares. Used F + \\(V\\) = E, so F = \\(18 − 12 = 6\\), which leaves \\(4\\) rectangles and \\(4 × 8 = 32\\) squares, but Euler's relation is F + \\(V\\) = E + \\(2\\).",
        "misconceptionId": "G8-SQUARE:w5-A"
      },
      {
        "text": "\\(64\\) squares",
        "correct": false,
        "feedback": "Chose \\(64\\) squares. Treated all \\(8\\) faces as rectangles, \\(8 × 8 = 64\\) squares, but the two ends are not rectangles.",
        "misconceptionId": "G8-FACECOUNT:w5-B"
      },
      {
        "text": "\\(56\\) squares",
        "correct": false,
        "feedback": "Chose \\(56\\) squares. Took away only one end, so \\(8 − 1 = 7\\) rectangles and \\(7 × 8 = 56\\) squares, but the prism has two ends that are not rectangles.",
        "misconceptionId": "G8-SOLIDPARTS:w5-C"
      },
      {
        "text": "\\(48\\) squares",
        "correct": true,
        "feedback": "Correct. F + \\(12 = 18 + 2 = 20\\) gives F = \\(8\\) faces, so \\(8 − 2 = 6\\) rectangles, and each covers \\(4 × 2 = 8\\) squares, so \\(6 × 8 = 48\\) squares."
      }
    ],
    "retryHint": "Find the faces of the solid first, then think about which of them are not rectangles.",
    "backward": "Stage 8 8Gg.05, Euler's formula for faces, edges and vertices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SQUARE:w5-A",
        "description": "Chose \\(32\\) squares",
        "rootCause": "Square Number Confused — Used F + \\(V\\) = E, so F = \\(18 − 12 = 6\\), which leaves \\(4\\) rectangles and \\(4 × 8 = 32\\) squares, but Euler's relation is F + \\(V\\) = E + \\(2\\).",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G8-FACECOUNT:w5-B",
        "description": "Chose \\(64\\) squares",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Treated all \\(8\\) faces as rectangles, \\(8 × 8 = 64\\) squares, but the two ends are not rectangles.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:w5-C",
        "description": "Chose \\(56\\) squares",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took away only one end, so \\(8 − 1 = 7\\) rectangles and \\(7 × 8 = 56\\) squares, but the prism has two ends that are not rectangles.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "tier": "H",
    "question": "A tray with no lid is cut from card as one net. Its base is \\(6\\) cm by \\(3\\) cm and the whole net has area \\(324\\) cm². What is the height of the tray?",
    "options": [
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Took away two bases, \\(324 − 36 = 288\\), as for a closed box, and divided by the distance round the base, \\(288 ÷ 18 = 16\\), but a tray has only one base. \\(306 ÷ 18 = 17\\) cm.",
        "misconceptionId": "G8-AREAPERIM:w6-A"
      },
      {
        "text": "\\(17\\) cm",
        "correct": true,
        "feedback": "Correct. The base is \\(6 × 3 = 18\\) cm², so the four sides have \\(324 − 18 = 306\\) cm². The distance round the base is \\(2 × (6 + 3) = 18\\) cm, so the height is \\(306 ÷ 18 = 17\\) cm."
      },
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Divided the whole net by the distance round the base, \\(324 ÷ 18 = 18\\), without taking off the base first. The four sides are \\(306\\) cm², which give \\(306 ÷ 18 = 17\\) cm.",
        "misconceptionId": "G8-AREAPERIM:w6-C"
      },
      {
        "text": "\\(34\\) cm",
        "correct": false,
        "feedback": "Chose \\(34\\) cm. Divided the four sides by \\(6 + 3 = 9\\) instead of by the distance round, \\(306 ÷ 9 = 34\\), but all four sides are covered. \\(306 ÷ 18 = 17\\) cm.",
        "misconceptionId": "G8-AREAPERIM:w6-D"
      }
    ],
    "retryHint": "Take the base off the total first, then think what the remaining four sides are made of.",
    "backward": "Stage 7 7Gg.07, the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:w6-A",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Area and Perimeter Confused — Took away two bases, \\(324 − 36 = 288\\), as for a closed box, and divided by the distance round the base, \\(288 ÷ 18 = 16\\), but a tray has only one base.",
        "remediation": "\\(306 ÷ 18 = 17\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w6-C",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Area and Perimeter Confused — Divided the whole net by the distance round the base, \\(324 ÷ 18 = 18\\), without taking off the base first.",
        "remediation": "The four sides are \\(306\\) cm², which give \\(306 ÷ 18 = 17\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w6-D",
        "description": "Chose \\(34\\) cm",
        "rootCause": "Area and Perimeter Confused — Divided the four sides by \\(6 + 3 = 9\\) instead of by the distance round, \\(306 ÷ 9 = 34\\), but all four sides are covered.",
        "remediation": "\\(306 ÷ 18 = 17\\) cm."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "tier": "H",
    "question": "A ramp's side wall is a right trapezium with vertical sides \\(5\\) m and \\(14\\) m, which are \\(12\\) m apart. The sloping surface is a rectangle as long as the ramp, \\(7\\) m. What is the area of the sloping surface?",
    "options": [
      {
        "text": "\\(105\\) m²",
        "correct": true,
        "feedback": "Correct. The legs are \\(14 − 5 = 9\\) m and \\(12\\) m, which is three times the triple \\(3\\), \\(4\\), \\(5\\), so the slope is \\(15\\) m and the surface = \\(15 × 7 = 105\\) m²."
      },
      {
        "text": "\\(84\\) m²",
        "correct": false,
        "feedback": "Chose \\(84\\) m². Took the \\(12\\) m distance between the walls as the width of the surface, so \\(12 × 7 = 84\\). That is the level run, and the slope is longer, \\(15\\) m, so the surface is \\(15 × 7 = 105\\) m².",
        "misconceptionId": "G8-FACECOUNT:w7-B"
      },
      {
        "text": "\\(63\\) m²",
        "correct": false,
        "feedback": "Chose \\(63\\) m². Took the difference of the wall heights, \\(14 − 5 = 9\\) m, as the width of the surface, so \\(9 × 7 = 63\\). That is one leg of the right triangle; the slope is the hypotenuse, \\(15\\) m, and the surface is \\(105\\) m².",
        "misconceptionId": "G8-FACECOUNT:w7-C"
      },
      {
        "text": "\\(147\\) m²",
        "correct": false,
        "feedback": "Chose \\(147\\) m². Added the two legs, \\(9 + 12 = 21\\) m, as the slope, so \\(21 × 7 = 147\\). The slope is the hypotenuse, \\(15\\) m, so the surface is \\(15 × 7 = 105\\) m².",
        "misconceptionId": "G8-FENCEPOST:w7-D"
      }
    ],
    "retryHint": "Draw the side wall, drop a perpendicular from the top of the shorter wall, and use the right triangle that appears to find the sloping edge.",
    "backward": "Stage 9 Chapter 5, Pythagoras' theorem with whole-number triples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:w7-B",
        "description": "Chose \\(84\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the \\(12\\) m distance between the walls as the width of the surface, so \\(12 × 7 = 84\\).",
        "remediation": "That is the level run, and the slope is longer, \\(15\\) m, so the surface is \\(15 × 7 = 105\\) m²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:w7-C",
        "description": "Chose \\(63\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the difference of the wall heights, \\(14 − 5 = 9\\) m, as the width of the surface, so \\(9 × 7 = 63\\).",
        "remediation": "That is one leg of the right triangle; the slope is the hypotenuse, \\(15\\) m, and the surface is \\(105\\) m²."
      },
      {
        "misconceptionId": "G8-FENCEPOST:w7-D",
        "description": "Chose \\(147\\) m²",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the two legs, \\(9 + 12 = 21\\) m, as the slope, so \\(21 × 7 = 147\\).",
        "remediation": "The slope is the hypotenuse, \\(15\\) m, so the surface is \\(15 × 7 = 105\\) m²."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "tier": "H",
    "question": "A closed card box is \\(8\\) cm long, \\(5\\) cm wide and \\(3\\) cm high. A rectangle \\(3\\) cm by \\(2\\) cm is cut out of its lid. What is the area of card left on the surface of the box?",
    "options": [
      {
        "text": "\\(146\\) cm²",
        "correct": false,
        "feedback": "Chose \\(146\\) cm². Took the \\(3\\) by \\(2\\) cut-out away from the lid and the base, \\(158 − 6 − 6 = 146\\), but only the lid has a hole. \\(158 − 6 = 152\\) cm².",
        "misconceptionId": "G8-FACECOUNT:w8-A"
      },
      {
        "text": "\\(158\\) cm²",
        "correct": false,
        "feedback": "Chose \\(158\\) cm². Found the area of the whole closed box, \\(2 × (40 + 15 + 24) = 158\\), and did not take the cut-out away. Removing \\(6\\) cm² leaves \\(152\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:w8-B"
      },
      {
        "text": "\\(152\\) cm²",
        "correct": true,
        "feedback": "Correct. The closed box has area \\(2 × (40 + 15 + 24) = 158\\) cm². The cut-out is \\(3 × 2 = 6\\) cm², so the card left is \\(158 − 6 = 152\\) cm²."
      },
      {
        "text": "\\(164\\) cm²",
        "correct": false,
        "feedback": "Chose \\(164\\) cm². Added the cut-out to the total, \\(158 + 6 = 164\\), but a cut-out removes card. Taking it away gives \\(158 − 6 = 152\\) cm².",
        "misconceptionId": "G8-COMPOUND:w8-D"
      }
    ],
    "retryHint": "Find the surface area of the whole closed box first, then think about what the cut-out does to it.",
    "backward": "Stage 7 7Gg.07, the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:w8-A",
        "description": "Chose \\(146\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the \\(3\\) by \\(2\\) cut-out away from the lid and the base, \\(158 − 6 − 6 = 146\\), but only the lid has a hole.",
        "remediation": "\\(158 − 6 = 152\\) cm²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:w8-B",
        "description": "Chose \\(158\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Found the area of the whole closed box, \\(2 × (40 + 15 + 24) = 158\\), and did not take the cut-out away.",
        "remediation": "Removing \\(6\\) cm² leaves \\(152\\) cm²."
      },
      {
        "misconceptionId": "G8-COMPOUND:w8-D",
        "description": "Chose \\(164\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the cut-out to the total, \\(158 + 6 = 164\\), but a cut-out removes card.",
        "remediation": "Taking it away gives \\(158 − 6 = 152\\) cm²."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "tier": "S",
    "question": "A trapezium plot has parallel sides \\(10\\) m and \\(14\\) m and is \\(6\\) m wide. Paving costs \\(5\\) rupees per m². What is the cost of paving the plot, in rupees?",
    "options": [
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Found the area, \\((10 + 14) × 6 ÷ 2 = 72\\) m², and stopped. That is the area and not the cost; the cost is \\(72 × 5 = 360\\) rupees.",
        "misconceptionId": "G8-FENCEPOST:d1-A"
      },
      {
        "text": "\\(720\\)",
        "correct": false,
        "feedback": "Chose \\(720\\). Added the parallel sides and multiplied by the width without halving, \\(24 × 6 = 144\\) m², so \\(144 × 5 = 720\\). The area is half of \\(144\\), \\(72\\) m², and the cost is \\(360\\) rupees.",
        "misconceptionId": "G8-TRIHALF:d1-B"
      },
      {
        "text": "\\(420\\)",
        "correct": false,
        "feedback": "Chose \\(420\\). Used only the longer parallel side with the width, so \\(14 × 6 × 5 = 420\\). Both parallel sides are needed, giving \\(72\\) m² and a cost of \\(72 × 5 = 360\\) rupees.",
        "misconceptionId": "G8-BASEHEIGHT:d1-C"
      },
      {
        "text": "\\(360\\)",
        "correct": true,
        "feedback": "Correct. Area = \\((10 + 14) × 6 ÷ 2 = 72\\) m², so cost = \\(72 × 5 = 360\\) rupees."
      }
    ],
    "backward": "Stage 8 8Gg.04 for the area; extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a cost at a rate per m².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FENCEPOST:d1-A",
        "description": "Chose \\(72\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Found the area, \\((10 + 14) × 6 ÷ 2 = 72\\) m², and stopped.",
        "remediation": "That is the area and not the cost; the cost is \\(72 × 5 = 360\\) rupees."
      },
      {
        "misconceptionId": "G8-TRIHALF:d1-B",
        "description": "Chose \\(720\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the width without halving, \\(24 × 6 = 144\\) m², so \\(144 × 5 = 720\\).",
        "remediation": "The area is half of \\(144\\), \\(72\\) m², and the cost is \\(360\\) rupees."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d1-C",
        "description": "Chose \\(420\\)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used only the longer parallel side with the width, so \\(14 × 6 × 5 = 420\\).",
        "remediation": "Both parallel sides are needed, giving \\(72\\) m² and a cost of \\(72 × 5 = 360\\) rupees."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "tier": "C",
    "question": "A plot PQRS has a diagonal \\(PR = 20\\) m. The perpendicular offsets from Q and S to PR, on opposite sides of it, are \\(6\\) m and \\(7\\) m. What is the area of the plot?",
    "options": [
      {
        "text": "\\(130\\) m²",
        "correct": true,
        "feedback": "Correct. The two triangles on PR have heights \\(6\\) m and \\(7\\) m, so the area is \\(20 × (6 + 7) ÷ 2 = 20 × 13 ÷ 2 = 130\\) m²."
      },
      {
        "text": "\\(70\\) m²",
        "correct": false,
        "feedback": "Chose \\(70\\) m². Found only the triangle on the S side, \\(20 × 7 ÷ 2 = 70\\), and left the triangle on the Q side out. Adding \\(20 × 6 ÷ 2 = 60\\) gives \\(70 + 60 = 130\\) m².",
        "misconceptionId": "G8-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(21\\) m²",
        "correct": false,
        "feedback": "Chose \\(21\\) m². Used the two offsets as if they were diagonals, \\(6 × 7 ÷ 2 = 21\\). The diagonal \\(PR = 20\\) m is the base of both triangles, so the area is \\(20 × (6 + 7) ÷ 2 = 130\\) m².",
        "misconceptionId": "G8-BASEHEIGHT:d2-C"
      },
      {
        "text": "\\(260\\) m²",
        "correct": false,
        "feedback": "Chose \\(260\\) m². Multiplied the diagonal by the sum of the offsets and did not halve, \\(20 × (6 + 7) = 260\\). The area is half of that: \\(20 × 13 ÷ 2 = 130\\) m².",
        "misconceptionId": "G8-TRIHALF:d2-D"
      }
    ],
    "backward": "Stage 7 7Gg.05, the area of a triangle; splitting a quadrilateral by a diagonal and its offsets is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d2-B",
        "description": "Chose \\(70\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the triangle on the S side, \\(20 × 7 ÷ 2 = 70\\), and left the triangle on the Q side out.",
        "remediation": "Adding \\(20 × 6 ÷ 2 = 60\\) gives \\(70 + 60 = 130\\) m²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d2-C",
        "description": "Chose \\(21\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used the two offsets as if they were diagonals, \\(6 × 7 ÷ 2 = 21\\).",
        "remediation": "The diagonal \\(PR = 20\\) m is the base of both triangles, so the area is \\(20 × (6 + 7) ÷ 2 = 130\\) m²."
      },
      {
        "misconceptionId": "G8-TRIHALF:d2-D",
        "description": "Chose \\(260\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the diagonal by the sum of the offsets and did not halve, \\(20 × (6 + 7) = 260\\).",
        "remediation": "The area is half of that: \\(20 × 13 ÷ 2 = 130\\) m²."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "tier": "T",
    "question": "In the figure, all the corners are right angles. Find the area of the L-shaped plot.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 538.0 460.0\" width=\"538.0\" height=\"460.0\" role=\"img\" aria-label=\"An L-shape from a rectangle 15 m wide and 12 m tall with a rectangle 7 m by 4 m cut from its top right corner.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An L-shape from a rectangle 15 m wide and 12 m tall with a rectangle 7 m by 4 m cut from its top right corner.</title>\n<path class=\"outline\" d=\"M 74.0 386.0 L 464.0 386.0 L 464.0 178.0 L 282.0 178.0 L 282.0 74.0 L 74.0 74.0 L 74.0 386.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"412.0\" x2=\"464.0\" y2=\"412.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"408.0\" x2=\"74.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"464.0\" y1=\"408.0\" x2=\"464.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"269.0\" y=\"428.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15 m</text>\n<line class=\"dim\" x1=\"48.0\" y1=\"386.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"386.0\" x2=\"52.0\" y2=\"386.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"48.0\" y=\"234.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12 m</text>\n<line class=\"dim\" x1=\"282.0\" y1=\"48.0\" x2=\"464.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"282.0\" y1=\"44.0\" x2=\"282.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"464.0\" y1=\"44.0\" x2=\"464.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"373.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7 m</text>\n<line class=\"dim\" x1=\"490.0\" y1=\"178.0\" x2=\"490.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"486.0\" y1=\"178.0\" x2=\"494.0\" y2=\"178.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"486.0\" y1=\"74.0\" x2=\"494.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"490.0\" y=\"130.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(216\\) m²",
        "correct": false,
        "feedback": "Chose \\(216\\) m². Split the plot into a bottom strip \\(15 × 8 = 120\\) m² and a left strip \\(8 × 12 = 96\\) m² and added them, \\(120 + 96 = 216\\) m². The two strips share the \\(8\\) m by \\(8\\) m corner, so it was counted twice and the plot is \\(216 − 64 = 152\\) m².",
        "misconceptionId": "G8-RECTSQUARE:d3-A"
      },
      {
        "text": "\\(152\\) m²",
        "correct": true,
        "feedback": "Correct. The whole rectangle is \\(15 × 12 = 180\\) m² and the missing corner is \\(7 × 4 = 28\\) m², so the plot is \\(180 − 28 = 152\\) m². Splitting it into \\(15 × 8 = 120\\) m² and \\(8 × 4 = 32\\) m² gives \\(120 + 32 = 152\\) m² as well."
      },
      {
        "text": "\\(158\\) m²",
        "correct": false,
        "feedback": "Chose \\(158\\) m². Took away the missing corner's perimeter, \\(2 × (7 + 4) = 22\\), instead of its area, so \\(180 − 22 = 158\\) m². The corner's area is \\(7 × 4 = 28\\) m², so the plot is \\(180 − 28 = 152\\) m².",
        "misconceptionId": "G8-AREAPERIM:d3-C"
      },
      {
        "text": "\\(180\\) m²",
        "correct": false,
        "feedback": "Chose \\(180\\) m². Used the whole \\(15\\) m by \\(12\\) m rectangle, \\(15 × 12 = 180\\) m², and ignored the corner that is cut away. The missing corner is \\(7 × 4 = 28\\) m², so the plot is \\(180 − 28 = 152\\) m².",
        "misconceptionId": "G8-SOLIDPARTS:d3-D"
      }
    ],
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RECTSQUARE:d3-A",
        "description": "Chose \\(216\\) m²",
        "rootCause": "Area Found From One Side Only (Rectangle Area) — Split the plot into a bottom strip \\(15 × 8 = 120\\) m² and a left strip \\(8 × 12 = 96\\) m² and added them, \\(120 + 96 = 216\\) m².",
        "remediation": "The two strips share the \\(8\\) m by \\(8\\) m corner, so it was counted twice and the plot is \\(216 − 64 = 152\\) m²."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d3-C",
        "description": "Chose \\(158\\) m²",
        "rootCause": "Area and Perimeter Confused — Took away the missing corner's perimeter, \\(2 × (7 + 4) = 22\\), instead of its area, so \\(180 − 22 = 158\\) m².",
        "remediation": "The corner's area is \\(7 × 4 = 28\\) m², so the plot is \\(180 − 28 = 152\\) m²."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d3-D",
        "description": "Chose \\(180\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Used the whole \\(15\\) m by \\(12\\) m rectangle, \\(15 × 12 = 180\\) m², and ignored the corner that is cut away.",
        "remediation": "The missing corner is \\(7 × 4 = 28\\) m², so the plot is \\(180 − 28 = 152\\) m²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "tier": "S",
    "question": "A circular pond has a radius of \\(21\\) m. Leave your answer in terms of pi. What is the area of the pond?",
    "options": [
      {
        "text": "\\(21\\) pi m²",
        "correct": false,
        "feedback": "Chose \\(21\\) pi m². Multiplied pi by the radius once, giving \\(21\\), without multiplying by the radius again.",
        "misconceptionId": "G8-WORKBACK:d4-A"
      },
      {
        "text": "\\(882\\) pi m²",
        "correct": false,
        "feedback": "Chose \\(882\\) pi m². Doubled the squared radius, \\(2 × 441 = 882\\), bringing in the \\(2\\) of the circumference formula where the area has none.",
        "misconceptionId": "G8-OTHER:d4-B"
      },
      {
        "text": "\\(441\\) pi m²",
        "correct": true,
        "feedback": "Correct. The area is pi times the radius times the radius, \\(21 × 21 = 441\\), so \\(441\\) pi m²."
      },
      {
        "text": "\\(1\\,764\\) pi m²",
        "correct": false,
        "feedback": "Chose \\(1\\,764\\) pi m². Used the diameter \\(42\\) as the radius, \\(42 × 42 = 1\\,764\\), instead of the radius \\(21\\).",
        "misconceptionId": "G8-WRONGOP:d4-D"
      }
    ],
    "backward": "Stage 9 Chapter 7, the area of a circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d4-A",
        "description": "Chose \\(21\\) pi m²",
        "rootCause": "Inverse Operation Not Used When Working Back — Multiplied pi by the radius once, giving \\(21\\), without multiplying by the radius again.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-OTHER:d4-B",
        "description": "Chose \\(882\\) pi m²",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubled the squared radius, \\(2 × 441 = 882\\), bringing in the \\(2\\) of the circumference formula where the area has none.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-WRONGOP:d4-D",
        "description": "Chose \\(1\\,764\\) pi m²",
        "rootCause": "Wrong Operation Substituted — Used the diameter \\(42\\) as the radius, \\(42 × 42 = 1\\,764\\), instead of the radius \\(21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "tier": "C",
    "question": "In the figure, the dashed lines are edges at the back. Which pair of counts is correct for the solid?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 313.727 270.464\" width=\"313.727\" height=\"270.464\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"116.835\" x2=\"253.727\" y2=\"140.924\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"116.835\" x2=\"204.363\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"116.835\" x2=\"60\" y2=\"186.374\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"253.727\" y1=\"140.924\" x2=\"204.363\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"253.727\" y1=\"140.924\" x2=\"158.727\" y2=\"210.464\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"204.363\" y1=\"60\" x2=\"109.363\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"186.374\" x2=\"158.727\" y2=\"210.464\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"186.374\" x2=\"109.363\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"158.727\" y1=\"210.464\" x2=\"109.363\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) vertices and \\(6\\) edges",
        "correct": false,
        "feedback": "Chose \\(5\\) vertices and \\(6\\) edges. Counted only the dots and solid lines that can be seen and missed the hidden vertex and the \\(3\\) dashed edges.",
        "misconceptionId": "G8-SOLIDPARTS:d5-A"
      },
      {
        "text": "\\(6\\) vertices and \\(9\\) edges",
        "correct": true,
        "feedback": "Correct. Each triangular end has \\(3\\) corners, so \\(2 × 3 = 6\\) vertices, and the ends give \\(3 + 3\\) edges with \\(3\\) sloping edges between them, so \\(6 + 3 = 9\\) edges."
      },
      {
        "text": "\\(6\\) vertices and \\(6\\) edges",
        "correct": false,
        "feedback": "Chose \\(6\\) vertices and \\(6\\) edges. Took the edges as \\(2 × 3\\), the two triangular ends only, and missed the \\(3\\) sloping edges that join them.",
        "misconceptionId": "G8-SOLIDPARTS:d5-C"
      },
      {
        "text": "\\(9\\) vertices and \\(6\\) edges",
        "correct": false,
        "feedback": "Chose \\(9\\) vertices and \\(6\\) edges. Swapped the two counts, giving the edges as the vertices and the vertices as the edges.",
        "misconceptionId": "G8-SOLIDPARTS:d5-D"
      }
    ],
    "backward": "Stage 8 8Gg.05, faces, edges and vertices of a prism or a pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:d5-A",
        "description": "Chose \\(5\\) vertices and \\(6\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the dots and solid lines that can be seen and missed the hidden vertex and the \\(3\\) dashed edges.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d5-C",
        "description": "Chose \\(6\\) vertices and \\(6\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took the edges as \\(2 × 3\\), the two triangular ends only, and missed the \\(3\\) sloping edges that join them.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d5-D",
        "description": "Chose \\(9\\) vertices and \\(6\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Swapped the two counts, giving the edges as the vertices and the vertices as the edges.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "tier": "H",
    "question": "A closed cuboid box has a base \\(8\\) cm by \\(6\\) cm and holds \\(240\\) cm³. What is the total surface area of the box?",
    "options": [
      {
        "text": "\\(118\\) cm²",
        "correct": false,
        "feedback": "Chose \\(118\\) cm². Added one face of each size, \\(48 + 30 + 40 = 118\\), but every face has an opposite face of the same area. Doubling gives \\(236\\) cm².",
        "misconceptionId": "G8-FACECOUNT:d6-A"
      },
      {
        "text": "\\(140\\) cm²",
        "correct": false,
        "feedback": "Chose \\(140\\) cm². Found the four side faces only, \\(2 × (8 + 6) × 5 = 140\\), but a closed box also has a base and a lid. Adding \\(2 × 48 = 96\\) gives \\(236\\) cm².",
        "misconceptionId": "G8-FACECOUNT:d6-B"
      },
      {
        "text": "\\(188\\) cm²",
        "correct": false,
        "feedback": "Chose \\(188\\) cm². Left out the lid, \\(48 + 2 × 40 + 2 × 30 = 188\\), but a closed box has both a base and a lid. Adding the lid's \\(48\\) cm² gives \\(236\\) cm².",
        "misconceptionId": "G8-FACECOUNT:d6-C"
      },
      {
        "text": "\\(236\\) cm²",
        "correct": true,
        "feedback": "Correct. The height is \\(240 ÷ (8 × 6) = 240 ÷ 48 = 5\\) cm. The faces are \\(8 × 6 = 48\\), \\(6 × 5 = 30\\) and \\(8 × 5 = 40\\), so the area is \\(2 × (48 + 30 + 40) = 236\\) cm²."
      }
    ],
    "backward": "Stage 7 7Gg.07, the volume and the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:d6-A",
        "description": "Chose \\(118\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added one face of each size, \\(48 + 30 + 40 = 118\\), but every face has an opposite face of the same area.",
        "remediation": "Doubling gives \\(236\\) cm²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d6-B",
        "description": "Chose \\(140\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Found the four side faces only, \\(2 × (8 + 6) × 5 = 140\\), but a closed box also has a base and a lid.",
        "remediation": "Adding \\(2 × 48 = 96\\) gives \\(236\\) cm²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d6-C",
        "description": "Chose \\(188\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Left out the lid, \\(48 + 2 × 40 + 2 × 30 = 188\\), but a closed box has both a base and a lid.",
        "remediation": "Adding the lid's \\(48\\) cm² gives \\(236\\) cm²."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "tier": "C",
    "question": "Trapezium ABCD in the figure has right angles at A and D. Find its area by splitting it along the dashed line into a rectangle and a triangle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308.816 228.378\" width=\"308.816\" height=\"228.378\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: a right-angle square at A; a right-angle square at D; sides labelled: AB is 27 cm; CD is 15 cm; a dashed height from C perpendicular to AB, labelled 10 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: a right-angle square at A; a right-angle square at D; sides labelled: AB is 27 cm; CD is 15 cm; a dashed height from C perpendicular to AB, labelled 10 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"74.892,143.078 230.892,143.078 161.559,85.3 74.892,85.3\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"161.559\" y1=\"85.3\" x2=\"161.559\" y2=\"143.078\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 86.852 143.078 L 86.852 131.118 L 74.892 131.118\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 74.892 97.26 L 86.852 97.26 L 86.852 85.3\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 161.559 131.118 L 149.599 131.118 L 149.599 143.078\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"152.892\" y=\"162.878\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">27 cm</text>\n<text class=\"side-label\" x=\"118.226\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">15 cm</text>\n<text class=\"height-label\" x=\"137.539\" y=\"114.189\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"152.27\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"243.116\" y=\"147.503\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"165.985\" y=\"73.076\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"76.108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(210\\) cm²",
        "correct": true,
        "feedback": "Correct. Rectangle = \\(15 × 10 = 150\\) cm²; the triangle has base \\(27 − 15 = 12\\) cm, so its area = \\(12 × 10 ÷ 2 = 60\\) cm²; total = \\(150 + 60 = 210\\) cm²."
      },
      {
        "text": "\\(150\\) cm²",
        "correct": false,
        "feedback": "Chose \\(150\\) cm². Found the rectangle only, \\(15 × 10 = 150\\), and left out the triangle. The triangle has base \\(27 − 15 = 12\\) cm and adds \\(12 × 10 ÷ 2 = 60\\) cm², so the area is \\(210\\) cm².",
        "misconceptionId": "G8-INCOMPLETE:d7-B"
      },
      {
        "text": "\\(270\\) cm²",
        "correct": false,
        "feedback": "Chose \\(270\\) cm². Used the longer side AB for a rectangle, so \\(27 × 10 = 270\\). The shape is narrower along DC, so that rectangle is too big; the area is \\(150 + 60 = 210\\) cm².",
        "misconceptionId": "G8-REPEAT:d7-C"
      },
      {
        "text": "\\(285\\) cm²",
        "correct": false,
        "feedback": "Chose \\(285\\) cm². Took the whole of AB as the base of the triangle, so \\(27 × 10 ÷ 2 = 135\\) and \\(150 + 135 = 285\\). The triangle's base is only \\(27 − 15 = 12\\) cm, which gives \\(60\\) cm² and a total of \\(210\\) cm².",
        "misconceptionId": "G8-PERIMEXPR:d7-D"
      }
    ],
    "backward": "Stage 7 7Gg.05, the area of a triangle and of compound shapes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d7-B",
        "description": "Chose \\(150\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the rectangle only, \\(15 × 10 = 150\\), and left out the triangle.",
        "remediation": "The triangle has base \\(27 − 15 = 12\\) cm and adds \\(12 × 10 ÷ 2 = 60\\) cm², so the area is \\(210\\) cm²."
      },
      {
        "misconceptionId": "G8-REPEAT:d7-C",
        "description": "Chose \\(270\\) cm²",
        "rootCause": "Repeating Pattern Position Miscounted — Used the longer side AB for a rectangle, so \\(27 × 10 = 270\\).",
        "remediation": "The shape is narrower along DC, so that rectangle is too big; the area is \\(150 + 60 = 210\\) cm²."
      },
      {
        "misconceptionId": "G8-PERIMEXPR:d7-D",
        "description": "Chose \\(285\\) cm²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took the whole of AB as the base of the triangle, so \\(27 × 10 ÷ 2 = 135\\) and \\(150 + 135 = 285\\).",
        "remediation": "The triangle's base is only \\(27 − 15 = 12\\) cm, which gives \\(60\\) cm² and a total of \\(210\\) cm²."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "tier": "C",
    "question": "In the figure, the diagonal AC of rhombus ABCD is \\(20\\) cm, and the diagonal BD is half as long as AC. What is the area of the rhombus?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404.255 279.055\" width=\"404.255\" height=\"279.055\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"77.328,201.927 233.328,201.927 326.928,77.128 170.928,77.128\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"77.328\" y1=\"201.927\" x2=\"326.928\" y2=\"77.128\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"233.328\" y1=\"201.927\" x2=\"170.928\" y2=\"77.128\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 191.43 144.876 L 196.779 155.573 L 207.476 150.225\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"207.741\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.141\" y=\"213.555\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"338.555\" y=\"71.314\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"165.114\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(200\\) cm²",
        "correct": false,
        "feedback": "Chose \\(200\\) cm². Multiplied the diagonals and stopped, \\(20 × 10 = 200\\), without halving. The area of a rhombus is half the product of its diagonals: \\(20 × 10 ÷ 2 = 100\\) cm².",
        "misconceptionId": "G8-TRIHALF:d8-A"
      },
      {
        "text": "\\(50\\) cm²",
        "correct": false,
        "feedback": "Chose \\(50\\) cm². Halved the product and then halved again, \\(20 × 10 ÷ 2 ÷ 2 = 50\\), so the halving was done twice. One halving is enough: \\(20 × 10 ÷ 2 = 100\\) cm².",
        "misconceptionId": "G8-TRIHALF:d8-B"
      },
      {
        "text": "\\(100\\) cm²",
        "correct": true,
        "feedback": "Correct. BD is half of AC, so \\(BD = 20 ÷ 2 = 10\\) cm, and the area of the rhombus is \\(20 × 10 ÷ 2 = 100\\) cm²."
      },
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Added the diagonals, \\(20 + 10 = 30\\), instead of multiplying them and halving. The area is \\(20 × 10 ÷ 2 = 100\\) cm².",
        "misconceptionId": "G8-OPSWAP:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a rhombus from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d8-A",
        "description": "Chose \\(200\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the diagonals and stopped, \\(20 × 10 = 200\\), without halving.",
        "remediation": "The area of a rhombus is half the product of its diagonals: \\(20 × 10 ÷ 2 = 100\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:d8-B",
        "description": "Chose \\(50\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the product and then halved again, \\(20 × 10 ÷ 2 ÷ 2 = 50\\), so the halving was done twice.",
        "remediation": "One halving is enough: \\(20 × 10 ÷ 2 = 100\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d8-D",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the diagonals, \\(20 + 10 = 30\\), instead of multiplying them and halving.",
        "remediation": "The area is \\(20 × 10 ÷ 2 = 100\\) cm²."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "tier": "S",
    "question": "Field-book, in metres: from P to R is \\(34\\), and the perpendicular offset to Q is \\(16\\). The field is triangle PQR. Find the area of the field.",
    "options": [
      {
        "text": "\\(544\\) m²",
        "correct": false,
        "feedback": "Chose \\(544\\) m². Multiplied the diagonal by the offset, \\(34 × 16 = 544\\), and did not halve. The field is a triangle, so its area is ½ × \\(34 × 16 = 272\\) m².",
        "misconceptionId": "G8-TRIHALF:d9-A"
      },
      {
        "text": "\\(272\\) m²",
        "correct": true,
        "feedback": "Correct. The field is a triangle with base \\(PR = 34\\) m and height \\(16\\) m, so its area is ½ × \\(34 × 16 = 272\\) m²."
      },
      {
        "text": "\\(50\\) m²",
        "correct": false,
        "feedback": "Chose \\(50\\) m². Added the diagonal and the offset, \\(34 + 16 = 50\\), instead of finding an area. The area of the triangle is ½ × \\(34 × 16 = 272\\) m².",
        "misconceptionId": "G8-BASEHEIGHT:d9-C"
      },
      {
        "text": "\\(136\\) m²",
        "correct": false,
        "feedback": "Chose \\(136\\) m². Halved the base and the height both, \\(17 × 8 = 136\\) m², instead of halving once. The area of the triangle is ½ × \\(34 × 16 = 272\\) m².",
        "misconceptionId": "G8-OPSWAP:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a field-book of offsets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d9-A",
        "description": "Chose \\(544\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the diagonal by the offset, \\(34 × 16 = 544\\), and did not halve.",
        "remediation": "The field is a triangle, so its area is ½ × \\(34 × 16 = 272\\) m²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d9-C",
        "description": "Chose \\(50\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Added the diagonal and the offset, \\(34 + 16 = 50\\), instead of finding an area.",
        "remediation": "The area of the triangle is ½ × \\(34 × 16 = 272\\) m²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d9-D",
        "description": "Chose \\(136\\) m²",
        "rootCause": "Wrong Operation Substituted — Halved the base and the height both, \\(17 × 8 = 136\\) m², instead of halving once.",
        "remediation": "The area of the triangle is ½ × \\(34 × 16 = 272\\) m²."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "tier": "C",
    "question": "In the figure, an arched tile is a rectangle \\(14\\) cm wide and \\(12\\) cm tall with a semicircle on its top edge. Take pi = \\(\\frac{22}{7}\\). What is the perimeter of the whole tile, the distance all round its outer edge?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512.0 642.0\" width=\"512.0\" height=\"642.0\" role=\"img\" aria-label=\"A shape made of a rectangle 14 cm wide and 12 cm tall with a semicircle on its top edge.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 14 cm wide and 12 cm tall with a semicircle on its top edge.</title>\n<path class=\"outline\" d=\"M 74.0 568.0 L 438.0 568.0 L 438.0 256.0 A 182.0 182.0 0 0 0 74.0 256.0 L 74.0 568.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"594.0\" x2=\"438.0\" y2=\"594.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"590.0\" x2=\"74.0\" y2=\"598.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"438.0\" y1=\"590.0\" x2=\"438.0\" y2=\"598.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"256.0\" y=\"610.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 cm</text>\n<line class=\"dim\" x1=\"464.0\" y1=\"568.0\" x2=\"464.0\" y2=\"256.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"460.0\" y1=\"568.0\" x2=\"468.0\" y2=\"568.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"460.0\" y1=\"256.0\" x2=\"468.0\" y2=\"256.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"464.0\" y=\"416.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(60\\) cm",
        "correct": true,
        "feedback": "Correct. The curved edge is half of \\(\\frac{22}{7} × 14 = 44\\), which is \\(22\\) cm, so the outer edge is \\(22 + 12 + 14 + 12 = 60\\) cm."
      },
      {
        "text": "\\(46\\) cm",
        "correct": false,
        "feedback": "Chose \\(46\\) cm. Left out the bottom edge of \\(14\\) cm, so \\(22 + 12 + 12 = 46\\) gives only the curve and the two sides.",
        "misconceptionId": "G8-INCOMPLETE:d10-B"
      },
      {
        "text": "\\(74\\) cm",
        "correct": false,
        "feedback": "Chose \\(74\\) cm. Added the top edge of \\(14\\) cm as well, \\(60 + 14 = 74\\), though the semicircle's diameter is inside the shape, not on its outer edge.",
        "misconceptionId": "G8-HAUNIT:d10-C"
      },
      {
        "text": "\\(82\\) cm",
        "correct": false,
        "feedback": "Chose \\(82\\) cm. Used the whole circumference, \\(\\frac{22}{7} × 14 = 44\\), instead of half of it, so \\(44 + 12 + 14 + 12 = 82\\).",
        "misconceptionId": "G8-TRIHALF:d10-D"
      }
    ],
    "backward": "Stage 8 8Gg.02, the circumference of a circle from pi and the diameter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d10-B",
        "description": "Chose \\(46\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the bottom edge of \\(14\\) cm, so \\(22 + 12 + 12 = 46\\) gives only the curve and the two sides.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-HAUNIT:d10-C",
        "description": "Chose \\(74\\) cm",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Added the top edge of \\(14\\) cm as well, \\(60 + 14 = 74\\), though the semicircle's diameter is inside the shape, not on its outer edge.",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G8-TRIHALF:d10-D",
        "description": "Chose \\(82\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Used the whole circumference, \\(\\frac{22}{7} × 14 = 44\\), instead of half of it, so \\(44 + 12 + 14 + 12 = 82\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "tier": "C",
    "question": "Exactly one statement below is NOT always true for these solids: cube, cuboid, triangular prism, pentagonal prism, square pyramid, triangular pyramid and pentagonal pyramid. Which one is it?",
    "options": [
      {
        "text": "Every prism has an even number of vertices.",
        "correct": false,
        "feedback": "Chose Every prism has an even number of vertices. Counted the \\(9\\) edges of the triangular prism as its vertices and called the number odd, but it has \\(6\\) vertices, and a prism has \\(2n\\) vertices, which is always even, so this one is always true.",
        "misconceptionId": "G8-SOLIDPARTS:d11-A"
      },
      {
        "text": "Every pyramid has an even number of edges.",
        "correct": false,
        "feedback": "Chose Every pyramid has an even number of edges. Counted the \\(5\\) faces of the square pyramid as its edges and called the number odd, but it has \\(8\\) edges, and a pyramid has \\(2n\\) edges, which is always even, so this one is always true.",
        "misconceptionId": "G8-AREAPERIM:d11-B"
      },
      {
        "text": "Every prism has more edges than faces.",
        "correct": false,
        "feedback": "Chose Every prism has more edges than faces. Swapped the counts for the cube, reading \\(6\\) edges and \\(12\\) faces, which would break the statement, but the cube has \\(12\\) edges and \\(6\\) faces, and a prism has \\(3n\\) edges against \\(n + 2\\) faces, so edges are always more.",
        "misconceptionId": "G8-SOLIDPARTS:d11-C"
      },
      {
        "text": "Every solid with \\(6\\) faces has \\(8\\) vertices.",
        "correct": true,
        "feedback": "Correct. The cube and the cuboid each have \\(6\\) faces and \\(8\\) vertices. The pentagonal pyramid, with \\(6\\) faces and \\(6\\) vertices, breaks the statement."
      }
    ],
    "backward": "Stage 8 8Gg.05, faces, edges and vertices of a prism or a pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:d11-A",
        "description": "Chose Every prism has an even number of vertices.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the \\(9\\) edges of the triangular prism as its vertices and called the number odd, but it has \\(6\\) vertices, and a prism has \\(2n\\) vertices, which is always even, so this one is always true.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d11-B",
        "description": "Chose Every pyramid has an even number of edges.",
        "rootCause": "Area and Perimeter Confused — Counted the \\(5\\) faces of the square pyramid as its edges and called the number odd, but it has \\(8\\) edges, and a pyramid has \\(2n\\) edges, which is always even, so this one is always true.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d11-C",
        "description": "Chose Every prism has more edges than faces.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Swapped the counts for the cube, reading \\(6\\) edges and \\(12\\) faces, which would break the statement, but the cube has \\(12\\) edges and \\(6\\) faces, and a prism has \\(3n\\) edges against \\(n + 2\\) faces, so edges are always more.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "tier": "H",
    "question": "The figure shows six squares joined edge to edge. It does not fold into a cube. Which single move of one square turns it into a net of a cube?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 248 216\" width=\"248\" height=\"216\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 4 squares in columns 1 to 4; row 2 has 1 square in column 2; row 3 has 1 square in column 2. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"false\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 4 squares in columns 1 to 4; row 2 has 1 square in column 2; row 3 has 1 square in column 2. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.</title>\n<polygon class=\"face\" points=\"60,60 92,60 92,92 60,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,60 156,60 156,92 124,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,60 188,60 188,92 156,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,92 124,92 124,124 92,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,124 124,124 124,156 92,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"face-label\" x=\"76\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">a</text>\n<text class=\"face-label\" x=\"108\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">b</text>\n<text class=\"face-label\" x=\"140\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">c</text>\n<text class=\"face-label\" x=\"172\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">d</text>\n<text class=\"face-label\" x=\"108\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">e</text>\n<text class=\"face-label\" x=\"108\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">f</text>\n</svg></div>",
    "options": [
      {
        "text": "Move square \\(f\\) to the right of square e",
        "correct": false,
        "feedback": "Chose Move square \\(f\\) to the right of square e. Placed \\(f\\) beside e, which makes a \\(2\\) by \\(2\\) block of squares b, c, e and \\(f\\). Only \\(3\\) faces meet at a corner of a cube, so two of those squares would land together.",
        "misconceptionId": "G8-SQUARE:d12-A"
      },
      {
        "text": "Move square \\(f\\) below square \\(d\\)",
        "correct": false,
        "feedback": "Chose Move square \\(f\\) below square \\(d\\). Put one square under b and one under \\(d\\), but b and \\(d\\) are opposite faces of the loop of four. Squares e and \\(f\\) would both fold onto the same face.",
        "misconceptionId": "G8-WRONGOP:d12-B"
      },
      {
        "text": "Move square \\(f\\) above square c",
        "correct": true,
        "feedback": "Correct. Squares a, b, c and \\(d\\) form the loop of four round the cube and e hangs below b. Putting \\(f\\) above c gives one square on each side of the row, which folds into a cube."
      },
      {
        "text": "Move square a to the right of square \\(d\\)",
        "correct": false,
        "feedback": "Chose Move square a to the right of square \\(d\\). Moved a to the other end of the row, but the row is still four squares with e and \\(f\\) hanging in a line under b. Square \\(f\\) would land on a face already covered.",
        "misconceptionId": "G8-PRISMENDS:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a net folding to a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SQUARE:d12-A",
        "description": "Chose Move square \\(f\\) to the right of square e",
        "rootCause": "Square Number Confused — Placed \\(f\\) beside e, which makes a \\(2\\) by \\(2\\) block of squares b, c, e and \\(f\\).",
        "remediation": "Only \\(3\\) faces meet at a corner of a cube, so two of those squares would land together."
      },
      {
        "misconceptionId": "G8-WRONGOP:d12-B",
        "description": "Chose Move square \\(f\\) below square \\(d\\)",
        "rootCause": "Wrong Operation Substituted — Put one square under b and one under \\(d\\), but b and \\(d\\) are opposite faces of the loop of four.",
        "remediation": "Squares e and \\(f\\) would both fold onto the same face."
      },
      {
        "misconceptionId": "G8-PRISMENDS:d12-D",
        "description": "Chose Move square a to the right of square \\(d\\)",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Moved a to the other end of the row, but the row is still four squares with e and \\(f\\) hanging in a line under b.",
        "remediation": "Square \\(f\\) would land on a face already covered."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "tier": "T",
    "question": "A trapezium has area \\(108\\) cm² and height \\(9\\) cm. One parallel side is \\(3\\) cm. What is the length of the other parallel side?",
    "options": [
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Divided the area by the height and took away the known side, so \\(108 ÷ 9 − 3 = 9\\). The halving was forgotten: the sum of the sides is \\(2 × 108 ÷ 9 = 24\\), so the other side is \\(24 − 3 = 21\\) cm.",
        "misconceptionId": "G8-COMPOUND:d13-A"
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Divided the area by the height and stopped, so \\(108 ÷ 9 = 12\\). That is half the sum of the parallel sides, not one side; the sum is \\(24\\), so the other side is \\(24 − 3 = 21\\) cm.",
        "misconceptionId": "G8-VOLLAYER:d13-B"
      },
      {
        "text": "\\(21\\) cm",
        "correct": true,
        "feedback": "Correct. The sum of the parallel sides = \\(2 × 108 ÷ 9 = 24\\) cm, so the other side = \\(24 − 3 = 21\\) cm."
      },
      {
        "text": "\\(27\\) cm",
        "correct": false,
        "feedback": "Chose \\(27\\) cm. Found the sum of the sides, \\(2 × 108 ÷ 9 = 24\\), and then added the known side instead of subtracting it, so \\(24 + 3 = 27\\). The other side is \\(24 − 3 = 21\\) cm.",
        "misconceptionId": "G8-OPSWAP:d13-D"
      }
    ],
    "backward": "Stage 8 8Gg.04 for the area formula; extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers finding a missing parallel side from the area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPOUND:d13-A",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Divided the area by the height and took away the known side, so \\(108 ÷ 9 − 3 = 9\\).",
        "remediation": "The halving was forgotten: the sum of the sides is \\(2 × 108 ÷ 9 = 24\\), so the other side is \\(24 − 3 = 21\\) cm."
      },
      {
        "misconceptionId": "G8-VOLLAYER:d13-B",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the area by the height and stopped, so \\(108 ÷ 9 = 12\\).",
        "remediation": "That is half the sum of the parallel sides, not one side; the sum is \\(24\\), so the other side is \\(24 − 3 = 21\\) cm."
      },
      {
        "misconceptionId": "G8-OPSWAP:d13-D",
        "description": "Chose \\(27\\) cm",
        "rootCause": "Wrong Operation Substituted — Found the sum of the sides, \\(2 × 108 ÷ 9 = 24\\), and then added the known side instead of subtracting it, so \\(24 + 3 = 27\\).",
        "remediation": "The other side is \\(24 − 3 = 21\\) cm."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "tier": "T",
    "question": "A kite has diagonals \\(7\\) cm and \\(16\\) cm. The \\(7\\) cm diagonal is doubled and the \\(16\\) cm diagonal is cut to a quarter. What is the area of the new kite?",
    "options": [
      {
        "text": "\\(28\\) cm²",
        "correct": true,
        "feedback": "Correct. The new diagonals are \\(2 × 7 = 14\\) cm and \\(16 ÷ 4 = 4\\) cm, so the area is \\(14 × 4 ÷ 2 = 28\\) cm², half of the first kite's \\(56\\) cm²."
      },
      {
        "text": "\\(56\\) cm²",
        "correct": false,
        "feedback": "Chose \\(56\\) cm². Thought doubling one diagonal and shrinking the other cancel out, so the area stays \\(7 × 16 ÷ 2 = 56\\). A quarter shrinks more than doubling grows: \\(14 × 4 ÷ 2 = 28\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:d14-B"
      },
      {
        "text": "\\(14\\) cm²",
        "correct": false,
        "feedback": "Chose \\(14\\) cm². Took a quarter of the first area, \\(56 ÷ 4 = 14\\), and ignored the doubling. The new diagonals are \\(14\\) cm and \\(4\\) cm, so the area is \\(14 × 4 ÷ 2 = 28\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:d14-C"
      },
      {
        "text": "\\(112\\) cm²",
        "correct": false,
        "feedback": "Chose \\(112\\) cm². Doubled the diagonal and ignored the cut, \\(14 × 16 ÷ 2 = 112\\), so the second change was never used. The \\(16\\) cm diagonal becomes \\(4\\) cm, and the area is \\(14 × 4 ÷ 2 = 28\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how the area changes when a diagonal is scaled.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:d14-B",
        "description": "Chose \\(56\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Thought doubling one diagonal and shrinking the other cancel out, so the area stays \\(7 × 16 ÷ 2 = 56\\).",
        "remediation": "A quarter shrinks more than doubling grows: \\(14 × 4 ÷ 2 = 28\\) cm²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d14-C",
        "description": "Chose \\(14\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Took a quarter of the first area, \\(56 ÷ 4 = 14\\), and ignored the doubling.",
        "remediation": "The new diagonals are \\(14\\) cm and \\(4\\) cm, so the area is \\(14 × 4 ÷ 2 = 28\\) cm²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d14-D",
        "description": "Chose \\(112\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Doubled the diagonal and ignored the cut, \\(14 × 16 ÷ 2 = 112\\), so the second change was never used.",
        "remediation": "The \\(16\\) cm diagonal becomes \\(4\\) cm, and the area is \\(14 × 4 ÷ 2 = 28\\) cm²."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "tier": "T",
    "question": "A plot is a rectangle \\(16\\) m by \\(9\\) m with an isosceles triangle on its \\(16\\) m side. The triangle's slanting sides are \\(10\\) m and its perpendicular height is \\(6\\) m. Which line contains the first mistake? Line \\(1\\): Height of the triangle = \\(10\\) m. Line \\(2\\): Area of the triangle = ½ × \\(16 × 10 = 80\\) m². Line \\(3\\): Area of the rectangle = \\(16 × 9 = 144\\) m². Line \\(4\\): Area of the plot = \\(144 + 80 = 224\\) m².",
    "options": [
      {
        "text": "Line \\(4\\) (= \\(224\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (= \\(224\\) m²). Re-did \\(144 + 80 = 224\\) m² and found the addition correct, so the error is earlier. The first mistake is Line \\(1\\), where the slanting side was used as the height.",
        "misconceptionId": "G8-STEP:d15-A"
      },
      {
        "text": "Line \\(2\\) (= \\(80\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (= \\(80\\) m²). Re-did ½ × \\(16 × 10 = 80\\) m² and found the arithmetic correct for a height of \\(10\\) m, so the slip is earlier. The first mistake is Line \\(1\\), where the slanting side \\(10\\) m was used as the height instead of \\(6\\) m.",
        "misconceptionId": "G8-BASEHEIGHT:d15-B"
      },
      {
        "text": "Line \\(3\\) (= \\(144\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (= \\(144\\) m²). Re-did \\(16 × 9 = 144\\) m² for the rectangle and found it correct, so this line holds no mistake. The first mistake is Line \\(1\\), because the height is \\(6\\) m, not the slanting side of \\(10\\) m.",
        "misconceptionId": "G8-STEP:d15-C"
      },
      {
        "text": "Line \\(1\\) (= \\(10\\) m)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) takes the slanting side, \\(10\\) m, as the height, but the perpendicular height is \\(6\\) m, so the first mistake is Line \\(1\\). Lines \\(2\\), \\(3\\) and \\(4\\) follow correctly from \\(10\\) m."
      }
    ],
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:d15-A",
        "description": "Chose Line \\(4\\) (= \\(224\\) m²)",
        "rootCause": "Error Location Misidentified — Re-did \\(144 + 80 = 224\\) m² and found the addition correct, so the error is earlier.",
        "remediation": "The first mistake is Line \\(1\\), where the slanting side was used as the height."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d15-B",
        "description": "Chose Line \\(2\\) (= \\(80\\) m²)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Re-did ½ × \\(16 × 10 = 80\\) m² and found the arithmetic correct for a height of \\(10\\) m, so the slip is earlier.",
        "remediation": "The first mistake is Line \\(1\\), where the slanting side \\(10\\) m was used as the height instead of \\(6\\) m."
      },
      {
        "misconceptionId": "G8-STEP:d15-C",
        "description": "Chose Line \\(3\\) (= \\(144\\) m²)",
        "rootCause": "Error Location Misidentified — Re-did \\(16 × 9 = 144\\) m² for the rectangle and found it correct, so this line holds no mistake.",
        "remediation": "The first mistake is Line \\(1\\), because the height is \\(6\\) m, not the slanting side of \\(10\\) m."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "tier": "H",
    "question": "A sector has radius \\(21\\) cm and angle \\(60^{\\circ}\\). Anil finds the length of its arc, then the perimeter of the sector. Take pi = \\(\\frac{22}{7}\\). Which line contains the first mistake? Line \\(1\\): The circumference of the whole circle is \\(2 × \\frac{22}{7} × 21 = 132\\) cm. Line \\(2\\): The sector is \\(60 ÷ 360 = \\frac{1}{6}\\) of the circle. Line \\(3\\): So the arc is \\(132 × 6 = 792\\) cm. Line \\(4\\): So the perimeter is \\(792 + 21 + 21 = 834\\) cm.",
    "options": [
      {
        "text": "Line \\(1\\) (The circumference of the whole circle is \\(2 × \\frac{22}{7} × 21 = 132\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The circumference of the whole circle is \\(2 × \\frac{22}{7} × 21 = 132\\) cm). Doubted the circumference, but \\(\\frac{22}{7} × 21 = 66\\) and \\(2 × 66 = 132\\), so Line \\(1\\) is true.",
        "misconceptionId": "G8-OTHER:d16-A"
      },
      {
        "text": "Line \\(3\\) (So the arc is \\(132 × 6 = 792\\) cm)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) is the first mistake: the arc is one sixth of the circumference, so it is \\(132 ÷ 6 = 22\\) cm, not \\(132 × 6 = 792\\) cm. Lines \\(1\\) and \\(2\\) are true, and Line \\(4\\) follows from Line \\(3\\) as written."
      },
      {
        "text": "Line \\(2\\) (The sector is \\(60 ÷ 360 = \\frac{1}{6}\\) of the circle)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (The sector is \\(60 ÷ 360 = \\frac{1}{6}\\) of the circle). Doubted the fraction, but \\(60 ÷ 360 = \\frac{1}{6}\\) is right, since \\(6 × 60 = 360\\), so Line \\(2\\) is true.",
        "misconceptionId": "G8-SECTORFRAC:d16-C"
      },
      {
        "text": "Line \\(4\\) (So the perimeter is \\(792 + 21 + 21 = 834\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the perimeter is \\(792 + 21 + 21 = 834\\) cm). Blamed the final sum, but \\(792 + 21 + 21 = 834\\) follows from Line \\(3\\) as written; the first mistake is one line earlier, in Line \\(3\\).",
        "misconceptionId": "G8-STEP:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the length of an arc.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d16-A",
        "description": "Chose Line \\(1\\) (The circumference of the whole circle is \\(2 × \\frac{22}{7} × 21 = 132\\) cm)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the circumference, but \\(\\frac{22}{7} × 21 = 66\\) and \\(2 × 66 = 132\\), so Line \\(1\\) is true.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-SECTORFRAC:d16-C",
        "description": "Chose Line \\(2\\) (The sector is \\(60 ÷ 360 = \\frac{1}{6}\\) of the circle)",
        "rootCause": "Sector Part of the Circle Left Out (Circle Area) — Doubted the fraction, but \\(60 ÷ 360 = \\frac{1}{6}\\) is right, since \\(6 × 60 = 360\\), so Line \\(2\\) is true.",
        "remediation": "A sector of angle a° is a ÷ 360 of the whole circle; a quarter ring is a quarter of the ring."
      },
      {
        "misconceptionId": "G8-STEP:d16-D",
        "description": "Chose Line \\(4\\) (So the perimeter is \\(792 + 21 + 21 = 834\\) cm)",
        "rootCause": "Error Location Misidentified — Blamed the final sum, but \\(792 + 21 + 21 = 834\\) follows from Line \\(3\\) as written; the first mistake is one line earlier, in Line \\(3\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "tier": "H",
    "question": "A solid has \\(2\\) pentagonal faces and \\(5\\) rectangular faces and no other faces. Every edge is shared by exactly two faces. How many vertices does the solid have?",
    "options": [
      {
        "text": "\\(10\\) vertices",
        "correct": true,
        "feedback": "Correct. The face sides total \\(2 × 5 + 5 × 4 = 30\\) and each edge is shared by two faces, so E = \\(30 ÷ 2 = 15\\). Then \\(7 + V = 15 + 2 = 17\\), so \\(V = 17 − 7 = 10\\) vertices."
      },
      {
        "text": "\\(8\\) vertices",
        "correct": false,
        "feedback": "Chose \\(8\\) vertices. Used F + \\(V\\) = E and not F + \\(V\\) = E + \\(2\\), so \\(V = 15 − 7 = 8\\).",
        "misconceptionId": "G8-SOLIDPARTS:d17-B"
      },
      {
        "text": "\\(5\\) vertices",
        "correct": false,
        "feedback": "Chose \\(5\\) vertices. Counted only the \\(4\\) sides of each rectangle, \\(20\\) sides, and left out the \\(10\\) sides of the pentagons, so E = \\(20 ÷ 2 = 10\\) and \\(V = 10 + 2 − 7 = 5\\).",
        "misconceptionId": "G8-POLYNAME:d17-C"
      },
      {
        "text": "\\(25\\) vertices",
        "correct": false,
        "feedback": "Chose \\(25\\) vertices. Took the \\(30\\) face sides as the edges and did not halve them, so \\(V = 30 + 2 − 7 = 25\\), but each edge is counted once from each of its two faces.",
        "misconceptionId": "G8-TRIHALF:d17-D"
      }
    ],
    "backward": "Stage 8 8Gg.05, Euler's formula for faces, edges and vertices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:d17-B",
        "description": "Chose \\(8\\) vertices",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Used F + \\(V\\) = E and not F + \\(V\\) = E + \\(2\\), so \\(V = 15 − 7 = 8\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-POLYNAME:d17-C",
        "description": "Chose \\(5\\) vertices",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted only the \\(4\\) sides of each rectangle, \\(20\\) sides, and left out the \\(10\\) sides of the pentagons, so E = \\(20 ÷ 2 = 10\\) and \\(V = 10 + 2 − 7 = 5\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G8-TRIHALF:d17-D",
        "description": "Chose \\(25\\) vertices",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the \\(30\\) face sides as the edges and did not halve them, so \\(V = 30 + 2 − 7 = 25\\), but each edge is counted once from each of its two faces.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "tier": "H",
    "question": "Which line contains the first mistake? Working: Task: Priya finds the cost of painting all six faces of a closed shed \\(8\\) m long, \\(6\\) m wide and \\(3\\) m high, when \\(1\\) litre of paint covers \\(10\\) m² and costs \\(40\\) rupees. Line \\(1\\): The three different faces have areas \\(48\\) m², \\(18\\) m² and \\(24\\) m². Line \\(2\\): The total surface area is \\(2 × (48 + 18 + 24) = 180\\) m². Line \\(3\\): The paint needed is \\(180 ÷ 10 = 18\\) litres. Line \\(4\\): The cost is \\(180 × 40 = 7\\,200\\) rupees.",
    "options": [
      {
        "text": "Line \\(1\\) (\\(48\\) m², \\(18\\) m² and \\(24\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(48\\) m², \\(18\\) m² and \\(24\\) m²). Doubted the face areas, but \\(8 × 6 = 48\\), \\(6 × 3 = 18\\) and \\(8 × 3 = 24\\) are all correct. Line \\(1\\) is true.",
        "misconceptionId": "G8-OTHER:d18-A"
      },
      {
        "text": "Line \\(2\\) (\\(2 × (48 + 18 + 24) = 180\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(2 × (48 + 18 + 24) = 180\\) m²). Doubted the doubling, but the shed has two faces of each size, so \\(2 × (48 + 18 + 24) = 180\\) is correct. Line \\(2\\) is true.",
        "misconceptionId": "G8-FACECOUNT:d18-B"
      },
      {
        "text": "Line \\(4\\) (\\(180 × 40 = 7\\,200\\) rupees)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) gives \\(18\\) litres of paint, so the cost is \\(18 × 40 = 720\\) rupees. Line \\(4\\) multiplies the area \\(180\\) by the price instead of the litres, so it is the first false line."
      },
      {
        "text": "Line \\(3\\) (\\(180 ÷ 10 = 18\\) litres)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(180 ÷ 10 = 18\\) litres). Doubted the amount of paint, but one litre covers \\(10\\) m², so \\(180 ÷ 10 = 18\\) litres is correct. Line \\(3\\) is true.",
        "misconceptionId": "G8-OTHER:d18-D"
      }
    ],
    "backward": "Stage 7 7Gg.07, the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d18-A",
        "description": "Chose Line \\(1\\) (\\(48\\) m², \\(18\\) m² and \\(24\\) m²)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the face areas, but \\(8 × 6 = 48\\), \\(6 × 3 = 18\\) and \\(8 × 3 = 24\\) are all correct.",
        "remediation": "Line \\(1\\) is true."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d18-B",
        "description": "Chose Line \\(2\\) (\\(2 × (48 + 18 + 24) = 180\\) m²)",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Doubted the doubling, but the shed has two faces of each size, so \\(2 × (48 + 18 + 24) = 180\\) is correct.",
        "remediation": "Line \\(2\\) is true."
      },
      {
        "misconceptionId": "G8-OTHER:d18-D",
        "description": "Chose Line \\(3\\) (\\(180 ÷ 10 = 18\\) litres)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the amount of paint, but one litre covers \\(10\\) m², so \\(180 ÷ 10 = 18\\) litres is correct.",
        "remediation": "Line \\(3\\) is true."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "tier": "H",
    "question": "Which line contains the first mistake? Working: Task: A trapezium plot costs \\(7\\,200\\) rupees to level at \\(30\\) rupees per m². Its parallel sides are \\(18\\) m and \\(22\\) m. A learner finds its width, the distance between the parallel sides. Line \\(1\\): The area is \\(7\\,200 ÷ 30 = 240\\) m². Line \\(2\\): Twice the area is \\(2 × 240 = 480\\) m². Line \\(3\\): The sum of the parallel sides is \\(22 − 18 = 4\\) m. Line \\(4\\): The width is \\(480 ÷ 4 = 120\\) m.",
    "options": [
      {
        "text": "Line \\(1\\) (The area is \\(7\\,200 ÷ 30 = 240\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The area is \\(7\\,200 ÷ 30 = 240\\) m²). Doubted dividing the cost by the rate. The cost is the area times the rate, so the area is the cost divided by the rate, and \\(7\\,200 ÷ 30 = 240\\) makes line \\(1\\) true.",
        "misconceptionId": "G8-WRONGOP:d19-A"
      },
      {
        "text": "Line \\(2\\) (Twice the area is \\(2 × 240 = 480\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Twice the area is \\(2 × 240 = 480\\) m²). Doubted doubling the area. Doubling undoes the half in the trapezium formula, and \\(2 × 240 = 480\\), so line \\(2\\) is true.",
        "misconceptionId": "G8-TRIHALF:d19-B"
      },
      {
        "text": "Line \\(4\\) (The width is \\(480 ÷ 4 = 120\\) m)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The width is \\(480 ÷ 4 = 120\\) m). Placed the mistake one line late because the width of \\(120\\) m looks wrong. Line \\(4\\) divides by the \\(4\\) m printed in line \\(3\\) correctly, so the error is already in line \\(3\\).",
        "misconceptionId": "G8-BASEHEIGHT:d19-C"
      },
      {
        "text": "Line \\(3\\) (The sum of the parallel sides is \\(22 − 18 = 4\\) m)",
        "correct": true,
        "feedback": "Correct. A sum is found by adding: the sum of the parallel sides is \\(22 + 18 = 40\\) m, and \\(22 − 18 = 4\\) is their difference. Line \\(3\\) is the first false line, and the width is \\(480 ÷ 40 = 12\\) m."
      }
    ],
    "backward": "Stage 8 8Gg.04, the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d19-A",
        "description": "Chose Line \\(1\\) (The area is \\(7\\,200 ÷ 30 = 240\\) m²)",
        "rootCause": "Wrong Operation Substituted — Doubted dividing the cost by the rate.",
        "remediation": "The cost is the area times the rate, so the area is the cost divided by the rate, and \\(7\\,200 ÷ 30 = 240\\) makes line \\(1\\) true."
      },
      {
        "misconceptionId": "G8-TRIHALF:d19-B",
        "description": "Chose Line \\(2\\) (Twice the area is \\(2 × 240 = 480\\) m²)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubted doubling the area.",
        "remediation": "Doubling undoes the half in the trapezium formula, and \\(2 × 240 = 480\\), so line \\(2\\) is true."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d19-C",
        "description": "Chose Line \\(4\\) (The width is \\(480 ÷ 4 = 120\\) m)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Placed the mistake one line late because the width of \\(120\\) m looks wrong.",
        "remediation": "Line \\(4\\) divides by the \\(4\\) m printed in line \\(3\\) correctly, so the error is already in line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "tier": "H",
    "question": "In the figure, ABCD is a parallelogram with \\(AB = 16\\) cm and \\(BC = 13\\) cm. A rhombus has one diagonal of \\(16\\) cm and the other \\(4\\) cm longer. The parallelogram and the rhombus have equal area. What is the height \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 369.438 278.617\" width=\"369.438\" height=\"278.617\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 16 cm; BC is 13 cm; a dashed height from D perpendicular to AB, labelled x cm, with a right-angle square where it meets AB. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 16 cm; BC is 13 cm; a dashed height from D perpendicular to AB, labelled x cm, with a right-angle square where it meets AB. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.517,193.317 232.517,193.317 281.267,76.317 125.267,76.317\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"125.267\" y1=\"76.317\" x2=\"125.267\" y2=\"193.317\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 137.227 193.317 L 137.227 181.357 L 125.267 181.357\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"154.517\" y=\"213.117\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">16 cm</text>\n<text class=\"side-label\" x=\"289.248\" y=\"148.298\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">13 cm</text>\n<text class=\"height-label\" x=\"145.287\" y=\"134.817\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"200.528\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.728\" y=\"204.133\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"292.084\" y=\"69.106\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"118.056\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Took the rhombus as the product of its diagonals, \\(16 × 20 = 320\\), and divided by the base, \\(320 ÷ 16 = 20\\). The rhombus is half of that, \\(160\\) cm², so the height is \\(160 ÷ 16 = 10\\) cm.",
        "misconceptionId": "G8-PERIMEXPR:d20-A"
      },
      {
        "text": "\\(10\\) cm",
        "correct": true,
        "feedback": "Correct. The other diagonal is \\(16 + 4 = 20\\) cm, so the rhombus has area \\(16 × 20 ÷ 2 = 160\\) cm². The parallelogram has the same area, \\(16 × x = 160\\), so \\(x = 160 ÷ 16 = 10\\) cm."
      },
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. Used the slanting side BC as the height. The height \\(x\\) is the perpendicular distance to AB, found from the area: \\(160 ÷ 16 = 10\\) cm.",
        "misconceptionId": "G8-SLANT:d20-C"
      },
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Halved the rhombus twice, \\(16 × 20 ÷ 2 ÷ 2 = 80\\), and then divided by the base, \\(80 ÷ 16 = 5\\). One halving gives \\(160\\) cm², so the height is \\(160 ÷ 16 = 10\\) cm.",
        "misconceptionId": "G8-TRIHALF:d20-D"
      }
    ],
    "backward": "Stage 8 8Gg.04, the area of a parallelogram; the area of a rhombus from its diagonals is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERIMEXPR:d20-A",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took the rhombus as the product of its diagonals, \\(16 × 20 = 320\\), and divided by the base, \\(320 ÷ 16 = 20\\).",
        "remediation": "The rhombus is half of that, \\(160\\) cm², so the height is \\(160 ÷ 16 = 10\\) cm."
      },
      {
        "misconceptionId": "G8-SLANT:d20-C",
        "description": "Chose \\(13\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the slanting side BC as the height.",
        "remediation": "The height \\(x\\) is the perpendicular distance to AB, found from the area: \\(160 ÷ 16 = 10\\) cm."
      },
      {
        "misconceptionId": "G8-TRIHALF:d20-D",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the rhombus twice, \\(16 × 20 ÷ 2 ÷ 2 = 80\\), and then divided by the base, \\(80 ÷ 16 = 5\\).",
        "remediation": "One halving gives \\(160\\) cm², so the height is \\(160 ÷ 16 = 10\\) cm."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "A trapezium has height \\(10\\) cm and area \\(90\\) cm². Its longer parallel side is twice its shorter parallel side. What is the length of the shorter parallel side?",
    "options": [
      {
        "text": "\\(3\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm. Left the half out of the formula, so the sum of the sides was taken as \\(90 ÷ 10 = 9\\) cm and the shorter side as \\(9 ÷ 3 = 3\\). The area is doubled to undo the half, so the sum is \\(2 × 90 ÷ 10 = 18\\) cm and the shorter side is \\(18 ÷ 3 = 6\\) cm.",
        "misconceptionId": "G8-TRIHALF:r1-A"
      },
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Treated the shorter side as the only parallel side, so \\(10 × 9 = 90\\) and the side is \\(90 ÷ 10 = 9\\). A trapezium has two parallel sides: their sum is \\(18\\) cm, which is three equal parts, so the shorter side is \\(18 ÷ 3 = 6\\) cm.",
        "misconceptionId": "G8-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(6\\) cm",
        "correct": true,
        "feedback": "Correct. The sum of the parallel sides = \\(2 × 90 ÷ 10 = 18\\) cm, and the sides are \\(x\\) and \\(2x\\), so \\(3x = 18\\) and \\(x = 6\\) cm."
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Doubled the area twice, so the sum of the sides was taken as \\(4 × 90 ÷ 10 = 36\\) cm and the shorter side as \\(36 ÷ 3 = 12\\). The area is doubled once, which gives a sum of \\(18\\) cm and a shorter side of \\(6\\) cm.",
        "misconceptionId": "G8-DOUBLE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing parallel side found from the area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:r1-A",
        "description": "Chose \\(3\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Left the half out of the formula, so the sum of the sides was taken as \\(90 ÷ 10 = 9\\) cm and the shorter side as \\(9 ÷ 3 = 3\\).",
        "remediation": "The area is doubled to undo the half, so the sum is \\(2 × 90 ÷ 10 = 18\\) cm and the shorter side is \\(18 ÷ 3 = 6\\) cm."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r1-B",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated the shorter side as the only parallel side, so \\(10 × 9 = 90\\) and the side is \\(90 ÷ 10 = 9\\).",
        "remediation": "A trapezium has two parallel sides: their sum is \\(18\\) cm, which is three equal parts, so the shorter side is \\(18 ÷ 3 = 6\\) cm."
      },
      {
        "misconceptionId": "G8-DOUBLE:r1-D",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Number Counted Twice or Left Out — Doubled the area twice, so the sum of the sides was taken as \\(4 × 90 ÷ 10 = 36\\) cm and the shorter side as \\(36 ÷ 3 = 12\\).",
        "remediation": "The area is doubled once, which gives a sum of \\(18\\) cm and a shorter side of \\(6\\) cm."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A parallelogram-shaped sheet has base \\(17\\) cm, perpendicular height \\(16\\) cm and slanting side \\(20\\) cm. A new sheet has its base doubled and its height cut to a quarter. What is the area of the new sheet?",
    "options": [
      {
        "text": "\\(544\\) cm²",
        "correct": false,
        "feedback": "Chose \\(544\\) cm². Doubled the base and ignored the cut, \\(34 × 16 = 544\\), so the second change was never used. The height becomes \\(16 ÷ 4 = 4\\) cm, and the area is \\(34 × 4 = 136\\) cm².",
        "misconceptionId": "G8-PERIMEXPR:r2-A"
      },
      {
        "text": "\\(680\\) cm²",
        "correct": false,
        "feedback": "Chose \\(680\\) cm². Multiplied the new base by the slanting side, \\(34 × 20 = 680\\), but the slanting side is not the height. The new height is \\(16 ÷ 4 = 4\\) cm, so the area is \\(34 × 4 = 136\\) cm².",
        "misconceptionId": "G8-SLANT:r2-B"
      },
      {
        "text": "\\(76\\) cm²",
        "correct": false,
        "feedback": "Chose \\(76\\) cm². Added the new base and the new height and doubled the sum, \\(2 × (34 + 4) = 76\\), which is how a perimeter is found. The area is base times height: \\(34 × 4 = 136\\) cm².",
        "misconceptionId": "G8-AREAPERIM:r2-C"
      },
      {
        "text": "\\(136\\) cm²",
        "correct": true,
        "feedback": "Correct. The new base is \\(2 × 17 = 34\\) cm and the new height is \\(16 ÷ 4 = 4\\) cm, so the area is \\(34 × 4 = 136\\) cm², half of the first sheet's \\(272\\) cm²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a kite after its diagonals are scaled.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERIMEXPR:r2-A",
        "description": "Chose \\(544\\) cm²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Doubled the base and ignored the cut, \\(34 × 16 = 544\\), so the second change was never used.",
        "remediation": "The height becomes \\(16 ÷ 4 = 4\\) cm, and the area is \\(34 × 4 = 136\\) cm²."
      },
      {
        "misconceptionId": "G8-SLANT:r2-B",
        "description": "Chose \\(680\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the new base by the slanting side, \\(34 × 20 = 680\\), but the slanting side is not the height.",
        "remediation": "The new height is \\(16 ÷ 4 = 4\\) cm, so the area is \\(34 × 4 = 136\\) cm²."
      },
      {
        "misconceptionId": "G8-AREAPERIM:r2-C",
        "description": "Chose \\(76\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the new base and the new height and doubled the sum, \\(2 × (34 + 4) = 76\\), which is how a perimeter is found.",
        "remediation": "The area is base times height: \\(34 × 4 = 136\\) cm²."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "In the figure, a hall plan is L-shaped and all its corners are right angles. Find the floor area of the hall.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 720.0 512.0\" width=\"720.0\" height=\"512.0\" role=\"img\" aria-label=\"An L-shape from a rectangle 22 m wide and 14 m tall with a rectangle 13 m by 9 m cut from its top left corner.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An L-shape from a rectangle 22 m wide and 14 m tall with a rectangle 13 m by 9 m cut from its top left corner.</title>\n<path class=\"outline\" d=\"M 74.0 438.0 L 646.0 438.0 L 646.0 74.0 L 412.0 74.0 L 412.0 308.0 L 74.0 308.0 L 74.0 438.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"464.0\" x2=\"646.0\" y2=\"464.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"460.0\" x2=\"74.0\" y2=\"468.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"646.0\" y1=\"460.0\" x2=\"646.0\" y2=\"468.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"360.0\" y=\"480.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22 m</text>\n<line class=\"dim\" x1=\"672.0\" y1=\"438.0\" x2=\"672.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"668.0\" y1=\"438.0\" x2=\"676.0\" y2=\"438.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"668.0\" y1=\"74.0\" x2=\"676.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"672.0\" y=\"260.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 m</text>\n<line class=\"dim\" x1=\"74.0\" y1=\"48.0\" x2=\"412.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"44.0\" x2=\"74.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"412.0\" y1=\"44.0\" x2=\"412.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"243.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13 m</text>\n<line class=\"dim\" x1=\"48.0\" y1=\"308.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"308.0\" x2=\"52.0\" y2=\"308.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"48.0\" y=\"195.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(191\\) m²",
        "correct": true,
        "feedback": "Correct. The whole rectangle is \\(22 × 14 = 308\\) m² and the missing corner is \\(13 × 9 = 117\\) m², so the hall is \\(308 − 117 = 191\\) m². Splitting it into \\(22 × 5 = 110\\) m² and \\(9 × 9 = 81\\) m² gives \\(110 + 81 = 191\\) m² as well."
      },
      {
        "text": "\\(126\\) m²",
        "correct": false,
        "feedback": "Chose \\(126\\) m². Found only the upright strip at full height, \\(9 × 14 = 126\\) m², and left out the rest of the hall. The bottom strip is \\(22 × 5 = 110\\) m² and the upright part above it is \\(9 × 9 = 81\\) m², so the hall is \\(110 + 81 = 191\\) m².",
        "misconceptionId": "G8-BASEHEIGHT:r3-B"
      },
      {
        "text": "\\(425\\) m²",
        "correct": false,
        "feedback": "Chose \\(425\\) m². Added the missing corner to the whole rectangle, \\(308 + 117 = 425\\) m², instead of taking it away. The corner is empty, so the floor is \\(22 × 14 − 13 × 9 = 308 − 117 = 191\\) m².",
        "misconceptionId": "G8-WRONGQ:r3-C"
      },
      {
        "text": "\\(236\\) m²",
        "correct": false,
        "feedback": "Chose \\(236\\) m². Added a full bottom strip, \\(22 × 5 = 110\\) m², to a full-height upright strip, \\(9 × 14 = 126\\) m², giving \\(110 + 126 = 236\\) m². The two strips share a \\(9\\) m by \\(5\\) m corner, so it was counted twice and the hall is \\(236 − 45 = 191\\) m².",
        "misconceptionId": "G8-BASEHEIGHT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of an L-shape found by splitting it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:r3-B",
        "description": "Chose \\(126\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Found only the upright strip at full height, \\(9 × 14 = 126\\) m², and left out the rest of the hall.",
        "remediation": "The bottom strip is \\(22 × 5 = 110\\) m² and the upright part above it is \\(9 × 9 = 81\\) m², so the hall is \\(110 + 81 = 191\\) m²."
      },
      {
        "misconceptionId": "G8-WRONGQ:r3-C",
        "description": "Chose \\(425\\) m²",
        "rootCause": "Wrong Value Reported — Added the missing corner to the whole rectangle, \\(308 + 117 = 425\\) m², instead of taking it away.",
        "remediation": "The corner is empty, so the floor is \\(22 × 14 − 13 × 9 = 308 − 117 = 191\\) m²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:r3-D",
        "description": "Chose \\(236\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Added a full bottom strip, \\(22 × 5 = 110\\) m², to a full-height upright strip, \\(9 × 14 = 126\\) m², giving \\(110 + 126 = 236\\) m².",
        "remediation": "The two strips share a \\(9\\) m by \\(5\\) m corner, so it was counted twice and the hall is \\(236 − 45 = 191\\) m²."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A garden is L-shaped. A bottom strip is \\(14\\) m long and \\(5\\) m deep. An upright strip \\(5\\) m wide stands on the bottom strip and rises \\(7\\) m above it. Which line contains the first mistake? Line \\(1\\): Area of the bottom strip = \\(14 × 5 = 70\\) m². Line \\(2\\): Area of the part above the bottom strip = \\(5 × 12 = 60\\) m². Line \\(3\\): Area of the garden = \\(70 + 60 = 130\\) m². Line \\(4\\): Turf at \\(4\\) rupees per m² costs \\(130 × 4 = 520\\) rupees.",
    "options": [
      {
        "text": "Line \\(1\\) (= \\(70\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (= \\(70\\) m²). Wondered whether the bottom strip should be deeper, but its depth is only \\(5\\) m, so \\(14 × 5 = 70\\) m² is right. The first mistake is Line \\(2\\), where the part above the bottom strip was given the height \\(5 + 7 = 12\\) m instead of \\(7\\) m.",
        "misconceptionId": "G8-INCOMPLETE:r4-A"
      },
      {
        "text": "Line \\(2\\) (= \\(60\\) m²)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) uses the height \\(12\\) m, which includes the \\(5\\) m of the bottom strip, so the \\(5\\) m by \\(5\\) m corner is counted twice; the part above the bottom strip rises only \\(7\\) m, so its area is \\(5 × 7 = 35\\) m². Lines \\(3\\) and \\(4\\) follow correctly from \\(60\\) m²."
      },
      {
        "text": "Line \\(3\\) (= \\(130\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (= \\(130\\) m²). Wondered whether the two strips should be added or one taken from the other. Adding is right for strips that do not overlap, and \\(70 + 60 = 130\\) is correct for the numbers above it. The first mistake is Line \\(2\\), where the strips overlap in a \\(5\\) m by \\(5\\) m corner.",
        "misconceptionId": "G8-STEP:r4-C"
      },
      {
        "text": "Line \\(4\\) (= \\(520\\) rupees)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (= \\(520\\) rupees). Wondered whether the cost used the right rate, and \\(130 × 4 = 520\\) holds for \\(130\\) m². Line \\(4\\) is right given Line \\(3\\), so the first mistake is Line \\(2\\), where the height of the part above the bottom strip was wrong.",
        "misconceptionId": "G8-STEP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in the working for a split shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r4-A",
        "description": "Chose Line \\(1\\) (= \\(70\\) m²)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wondered whether the bottom strip should be deeper, but its depth is only \\(5\\) m, so \\(14 × 5 = 70\\) m² is right.",
        "remediation": "The first mistake is Line \\(2\\), where the part above the bottom strip was given the height \\(5 + 7 = 12\\) m instead of \\(7\\) m."
      },
      {
        "misconceptionId": "G8-STEP:r4-C",
        "description": "Chose Line \\(3\\) (= \\(130\\) m²)",
        "rootCause": "Error Location Misidentified — Wondered whether the two strips should be added or one taken from the other.",
        "remediation": "Adding is right for strips that do not overlap, and \\(70 + 60 = 130\\) is correct for the numbers above it. The first mistake is Line \\(2\\), where the strips overlap in a \\(5\\) m by \\(5\\) m corner."
      },
      {
        "misconceptionId": "G8-STEP:r4-D",
        "description": "Chose Line \\(4\\) (= \\(520\\) rupees)",
        "rootCause": "Error Location Misidentified — Wondered whether the cost used the right rate, and \\(130 × 4 = 520\\) holds for \\(130\\) m².",
        "remediation": "Line \\(4\\) is right given Line \\(3\\), so the first mistake is Line \\(2\\), where the height of the part above the bottom strip was wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A sector has radius \\(14\\) cm and angle \\(90^{\\circ}\\). Rohan finds its area, then the cost of painting it at \\(2\\) rupees per cm². Take pi = \\(\\frac{22}{7}\\). Which line contains the first mistake? Line \\(1\\): The whole circle has area \\(\\frac{22}{7} × 14 × 14 = 616\\) cm². Line \\(2\\): A \\(90^{\\circ}\\) sector is \\(360 ÷ 90 = 4\\) times the whole circle. Line \\(3\\): So the sector's area is \\(616 × 4 = 2\\,464\\) cm². Line \\(4\\): So painting the sector costs \\(2\\,464 × 2 = 4\\,928\\) rupees.",
    "options": [
      {
        "text": "Line \\(1\\) (The whole circle has area \\(\\frac{22}{7} × 14 × 14 = 616\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The whole circle has area \\(\\frac{22}{7} × 14 × 14 = 616\\) cm²). Rechecked the circle: \\(14 × 14 = 196\\) and \\(196 × 22 ÷ 7 = 616\\), so the first line is sound and the slip is later.",
        "misconceptionId": "G8-ARITH:r5-A"
      },
      {
        "text": "Line \\(4\\) (So painting the sector costs \\(2\\,464 × 2 = 4\\,928\\) rupees)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So painting the sector costs \\(2\\,464 × 2 = 4\\,928\\) rupees). Pointed at the cost because the total is large, yet \\(2\\,464 × 2 = 4\\,928\\) is right for the area in Line \\(3\\), so the slip begins earlier.",
        "misconceptionId": "G8-ARITH:r5-B"
      },
      {
        "text": "Line \\(3\\) (So the sector's area is \\(616 × 4 = 2\\,464\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (So the sector's area is \\(616 × 4 = 2\\,464\\) cm²). Blamed the multiplication, but \\(616 × 4 = 2\\,464\\) is right for the factor in Line \\(2\\), so the fault is the factor itself, one line earlier.",
        "misconceptionId": "G8-FACTORS:r5-C"
      },
      {
        "text": "Line \\(2\\) (A \\(90^{\\circ}\\) sector is \\(360 ÷ 90 = 4\\) times the whole circle)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) is the first mistake: a \\(90^{\\circ}\\) sector is only part of the circle, \\(90 ÷ 360 = \\frac{1}{4}\\) of it, not \\(4\\) times it, so the area should be \\(616 ÷ 4 = 154\\) cm². Line \\(1\\) is true, and Lines \\(3\\) and \\(4\\) follow from Line \\(2\\) as written."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a circle calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ARITH:r5-A",
        "description": "Chose Line \\(1\\) (The whole circle has area \\(\\frac{22}{7} × 14 × 14 = 616\\) cm²)",
        "rootCause": "Computation Error — Rechecked the circle: \\(14 × 14 = 196\\) and \\(196 × 22 ÷ 7 = 616\\), so the first line is sound and the slip is later.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G8-ARITH:r5-B",
        "description": "Chose Line \\(4\\) (So painting the sector costs \\(2\\,464 × 2 = 4\\,928\\) rupees)",
        "rootCause": "Computation Error — Pointed at the cost because the total is large, yet \\(2\\,464 × 2 = 4\\,928\\) is right for the area in Line \\(3\\), so the slip begins earlier.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G8-FACTORS:r5-C",
        "description": "Chose Line \\(3\\) (So the sector's area is \\(616 × 4 = 2\\,464\\) cm²)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Blamed the multiplication, but \\(616 × 4 = 2\\,464\\) is right for the factor in Line \\(2\\), so the fault is the factor itself, one line earlier.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A paper model has \\(10\\) faces, all triangles. Each edge is where exactly two faces meet. How many vertices does the model have?",
    "options": [
      {
        "text": "\\(3\\) vertices",
        "correct": false,
        "feedback": "Chose \\(3\\) vertices. Subtracted \\(2\\) instead of adding it, \\(15 − 10 − 2 = 3\\), after finding E = \\(30 ÷ 2 = 15\\), but F + \\(V\\) = E + \\(2\\) gives \\(V\\) = E + \\(2\\) − F.",
        "misconceptionId": "G8-OPSWAP:r6-A"
      },
      {
        "text": "\\(7\\) vertices",
        "correct": true,
        "feedback": "Correct. The \\(10\\) faces have \\(10 × 3 = 30\\) sides, and each edge is shared by two faces, so E = \\(30 ÷ 2 = 15\\). Then \\(10 + V = 15 + 2 = 17\\), so \\(V = 17 − 10 = 7\\) vertices."
      },
      {
        "text": "\\(17\\) vertices",
        "correct": false,
        "feedback": "Chose \\(17\\) vertices. Stopped at E + \\(2 = 15 + 2 = 17\\) and gave that as the vertices, but the \\(10\\) faces must still be taken away from it.",
        "misconceptionId": "G8-SOLIDPARTS:r6-C"
      },
      {
        "text": "\\(30\\) vertices",
        "correct": false,
        "feedback": "Chose \\(30\\) vertices. Counted \\(3\\) corners for each of the \\(10\\) faces, \\(10 × 3 = 30\\), but each vertex is a corner of several faces.",
        "misconceptionId": "G8-SOLIDPARTS:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a count of a solid from Euler's relation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:r6-A",
        "description": "Chose \\(3\\) vertices",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) instead of adding it, \\(15 − 10 − 2 = 3\\), after finding E = \\(30 ÷ 2 = 15\\), but F + \\(V\\) = E + \\(2\\) gives \\(V\\) = E + \\(2\\) − F.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r6-C",
        "description": "Chose \\(17\\) vertices",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Stopped at E + \\(2 = 15 + 2 = 17\\) and gave that as the vertices, but the \\(10\\) faces must still be taken away from it.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r6-D",
        "description": "Chose \\(30\\) vertices",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted \\(3\\) corners for each of the \\(10\\) faces, \\(10 × 3 = 30\\), but each vertex is a corner of several faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A closed cuboid box has a square base of side \\(10\\) cm. Its total surface area is \\(520\\) cm². What is the volume of the box?",
    "options": [
      {
        "text": "\\(800\\) cm³",
        "correct": true,
        "feedback": "Correct. The two square faces have area \\(2 × 10 × 10 = 200\\) cm², so the four sides have \\(520 − 200 = 320\\) cm². Then \\(4 × 10 × h = 320\\) gives \\(h = 320 ÷ 40 = 8\\) cm, and the volume is \\(10 × 10 × 8 = 800\\) cm³."
      },
      {
        "text": "\\(320\\) cm³",
        "correct": false,
        "feedback": "Chose \\(320\\) cm³. Gave the area of the four sides, \\(4 × 10 × 8 = 320\\), as the volume, but that is an area. The volume is \\(10 × 10 × 8 = 800\\) cm³.",
        "misconceptionId": "G8-VOLSA:r7-B"
      },
      {
        "text": "\\(80\\) cm³",
        "correct": false,
        "feedback": "Chose \\(80\\) cm³. Multiplied the side of the base by the height, \\(10 × 8 = 80\\), using only one edge of the base. The volume needs the base area, \\(10 × 10 × 8 = 800\\) cm³.",
        "misconceptionId": "G8-VOLLAYER:r7-C"
      },
      {
        "text": "\\(1\\,300\\) cm³",
        "correct": false,
        "feedback": "Chose \\(1\\,300\\) cm³. Treated the whole \\(520\\) cm² as the four sides, \\(520 ÷ 40 = 13\\) for the height, and then \\(100 × 13 = 1\\,300\\), forgetting the top and the bottom. Taking off \\(200\\) first gives \\(h = 8\\) cm and \\(800\\) cm³.",
        "misconceptionId": "G8-FACECOUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the volume and the surface area of a closed box.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLSA:r7-B",
        "description": "Chose \\(320\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Gave the area of the four sides, \\(4 × 10 × 8 = 320\\), as the volume, but that is an area.",
        "remediation": "The volume is \\(10 × 10 × 8 = 800\\) cm³."
      },
      {
        "misconceptionId": "G8-VOLLAYER:r7-C",
        "description": "Chose \\(80\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the side of the base by the height, \\(10 × 8 = 80\\), using only one edge of the base.",
        "remediation": "The volume needs the base area, \\(10 × 10 × 8 = 800\\) cm³."
      },
      {
        "misconceptionId": "G8-FACECOUNT:r7-D",
        "description": "Chose \\(1\\,300\\) cm³",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Treated the whole \\(520\\) cm² as the four sides, \\(520 ÷ 40 = 13\\) for the height, and then \\(100 × 13 = 1\\,300\\), forgetting the top and the bottom.",
        "remediation": "Taking off \\(200\\) first gives \\(h = 8\\) cm and \\(800\\) cm³."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "Ravi cannot fold the shape in the figure into a cube. He unsticks one square and sticks it on somewhere else. Which choice lets him fold a cube?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 248 216\" width=\"248\" height=\"216\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 1 square in column 1; row 2 has 1 square in column 1; row 3 has 4 squares in columns 1 to 4. The faces are labelled with the numbers 1, 2, 3, 4, 5 and 6, from the top row down, left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"false\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 1 square in column 1; row 2 has 1 square in column 1; row 3 has 4 squares in columns 1 to 4. The faces are labelled with the numbers 1, 2, 3, 4, 5 and 6, from the top row down, left to right.</title>\n<polygon class=\"face\" points=\"60,60 92,60 92,92 60,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,92 92,92 92,124 60,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,124 92,124 92,156 60,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,124 124,124 124,156 92,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,124 156,124 156,156 124,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,124 188,124 188,156 156,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"face-label\" x=\"76\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">1</text>\n<text class=\"face-label\" x=\"76\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">2</text>\n<text class=\"face-label\" x=\"76\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">3</text>\n<text class=\"face-label\" x=\"108\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">4</text>\n<text class=\"face-label\" x=\"140\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">5</text>\n<text class=\"face-label\" x=\"172\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">6</text>\n</svg></div>",
    "options": [
      {
        "text": "Move square \\(1\\) to the left of square \\(3\\)",
        "correct": false,
        "feedback": "Chose Move square \\(1\\) to the left of square \\(3\\). Moved square \\(1\\) to the end of the bottom row, which makes a row of five squares, but the fifth square of a row lands on the first. Squares \\(6\\) and \\(1\\) would land together.",
        "misconceptionId": "G8-VOLLAYER:r8-A"
      },
      {
        "text": "Move square \\(6\\) below square \\(5\\)",
        "correct": false,
        "feedback": "Chose Move square \\(6\\) below square \\(5\\). Moved square \\(6\\) to hang below square \\(5\\), but then squares \\(1\\) and \\(5\\) would fold onto the same face, so it still does not make a cube.",
        "misconceptionId": "G8-VIEWNET:r8-B"
      },
      {
        "text": "Move square \\(1\\) below square \\(3\\)",
        "correct": true,
        "feedback": "Correct. Moving square \\(1\\) below square \\(3\\) leaves squares \\(3\\), \\(4\\), \\(5\\) and \\(6\\) as the row of four, with square \\(2\\) above square \\(3\\) and square \\(1\\) below it, one on each side of the row. This folds into a cube."
      },
      {
        "text": "Move square \\(1\\) above square \\(4\\)",
        "correct": false,
        "feedback": "Chose Move square \\(1\\) above square \\(4\\). Moved square \\(1\\) to sit beside square \\(2\\) and above square \\(4\\), which makes a \\(2\\) by \\(2\\) block of squares \\(1\\), \\(2\\), \\(3\\) and \\(4\\). Only \\(3\\) faces meet at a corner of a cube, so the block cannot fold.",
        "misconceptionId": "G8-SQUARE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning six squares into a net of a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:r8-A",
        "description": "Chose Move square \\(1\\) to the left of square \\(3\\)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Moved square \\(1\\) to the end of the bottom row, which makes a row of five squares, but the fifth square of a row lands on the first.",
        "remediation": "Squares \\(6\\) and \\(1\\) would land together."
      },
      {
        "misconceptionId": "G8-VIEWNET:r8-B",
        "description": "Chose Move square \\(6\\) below square \\(5\\)",
        "rootCause": "View or Net Misread (3D Shapes) — Moved square \\(6\\) to hang below square \\(5\\), but then squares \\(1\\) and \\(5\\) would fold onto the same face, so it still does not make a cube.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G8-SQUARE:r8-D",
        "description": "Chose Move square \\(1\\) above square \\(4\\)",
        "rootCause": "Square Number Confused — Moved square \\(1\\) to sit beside square \\(2\\) and above square \\(4\\), which makes a \\(2\\) by \\(2\\) block of squares \\(1\\), \\(2\\), \\(3\\) and \\(4\\).",
        "remediation": "Only \\(3\\) faces meet at a corner of a cube, so the block cannot fold."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "In the figure, the area of rhombus ABCD is \\(160\\) cm² and its longer diagonal AC is \\(20\\) cm. What is the length of the shorter diagonal BD?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 341.945 303.498\" width=\"341.945\" height=\"303.498\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"75.851,227.847 231.851,227.847 266.094,75.651 110.094,75.651\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"75.851\" y1=\"227.847\" x2=\"266.094\" y2=\"75.651\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"231.851\" y1=\"227.847\" x2=\"110.094\" y2=\"75.651\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 161.634 159.22 L 169.105 168.559 L 178.444 161.088\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"235.968\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.972\" y=\"237.998\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"276.245\" y=\"67.53\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"101.973\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Divided the area by the diagonal, \\(160 ÷ 20 = 8\\), without doubling it first. The area is half the product of the diagonals, so the product is \\(2 × 160 = 320\\) and the shorter diagonal is \\(320 ÷ 20 = 16\\) cm.",
        "misconceptionId": "G8-BASEHEIGHT:r9-A"
      },
      {
        "text": "\\(16\\) cm",
        "correct": true,
        "feedback": "Correct. The product of the diagonals is \\(2 × 160 = 320\\), so the shorter diagonal is \\(320 ÷ 20 = 16\\) cm."
      },
      {
        "text": "\\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(32\\) cm. Doubled the area twice, \\(4 × 160 = 640\\), and divided by the diagonal, \\(640 ÷ 20 = 32\\). The product of the diagonals is \\(2 × 160 = 320\\), so the shorter diagonal is \\(320 ÷ 20 = 16\\) cm.",
        "misconceptionId": "G8-BASEHEIGHT:r9-C"
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Halved the area instead of doubling it, \\(160 ÷ 2 = 80\\), and divided by the diagonal, \\(80 ÷ 20 = 4\\). The product of the diagonals is \\(2 × 160 = 320\\), so the shorter diagonal is \\(320 ÷ 20 = 16\\) cm.",
        "misconceptionId": "G8-OPSWAP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a rhombus from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:r9-A",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Divided the area by the diagonal, \\(160 ÷ 20 = 8\\), without doubling it first.",
        "remediation": "The area is half the product of the diagonals, so the product is \\(2 × 160 = 320\\) and the shorter diagonal is \\(320 ÷ 20 = 16\\) cm."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:r9-C",
        "description": "Chose \\(32\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Doubled the area twice, \\(4 × 160 = 640\\), and divided by the diagonal, \\(640 ÷ 20 = 32\\).",
        "remediation": "The product of the diagonals is \\(2 × 160 = 320\\), so the shorter diagonal is \\(320 ÷ 20 = 16\\) cm."
      },
      {
        "misconceptionId": "G8-OPSWAP:r9-D",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Wrong Operation Substituted — Halved the area instead of doubling it, \\(160 ÷ 2 = 80\\), and divided by the diagonal, \\(80 ÷ 20 = 4\\).",
        "remediation": "The product of the diagonals is \\(2 × 160 = 320\\), so the shorter diagonal is \\(320 ÷ 20 = 16\\) cm."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "The figure shows a triangular prism with its hidden edges dashed. How many more edges than faces does the prism have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324.697 274.672\" width=\"324.697\" height=\"274.672\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"118.366\" x2=\"264.697\" y2=\"145.132\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"118.366\" x2=\"209.848\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"118.366\" x2=\"60\" y2=\"187.906\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"264.697\" y1=\"145.132\" x2=\"209.848\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"264.697\" y1=\"145.132\" x2=\"169.697\" y2=\"214.672\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"209.848\" y1=\"60\" x2=\"114.848\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"187.906\" x2=\"169.697\" y2=\"214.672\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"187.906\" x2=\"114.848\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"169.697\" y1=\"214.672\" x2=\"114.848\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Counted only the \\(6\\) solid lines as edges and not the \\(3\\) dashed ones, so \\(6 − 5 = 1\\), but the hidden edges count too.",
        "misconceptionId": "G8-SOLIDPARTS:r10-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Took the \\(6\\) vertices for the faces, \\(9 − 6 = 3\\), but the prism has \\(5\\) faces.",
        "misconceptionId": "G8-SOLIDPARTS:r10-B"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. The prism has \\(3 + 3 + 3 = 9\\) edges and \\(2 + 3 = 5\\) faces, so \\(9 − 5 = 4\\) more edges than faces."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Added the \\(9\\) edges and the \\(5\\) faces, \\(9 + 5 = 14\\), but the question asks how many more edges there are than faces.",
        "misconceptionId": "G8-WRONGQ:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the vertices and edges of a prism.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:r10-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the \\(6\\) solid lines as edges and not the \\(3\\) dashed ones, so \\(6 − 5 = 1\\), but the hidden edges count too.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r10-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took the \\(6\\) vertices for the faces, \\(9 − 6 = 3\\), but the prism has \\(5\\) faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-WRONGQ:r10-D",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Value Reported — Added the \\(9\\) edges and the \\(5\\) faces, \\(9 + 5 = 14\\), but the question asks how many more edges there are than faces.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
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
  title: "Areas and Solids — Speed & Strategy",
  subtitle: "Grade 8 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every areas and solids cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. Some questions involve finding the first mistake in a worked solution and deciding which statement about solids is always, or not always, true. The last 4 diagnostic questions are challenge questions (some involve finding the first mistake in a worked solution) and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. The timed block is a stretch: finishing every question in the time is not expected. A trapezium here is a quadrilateral with at least one pair of parallel sides, and its height is the distance between those sides, not the length of a slanting side. Areas are in cm² or m², and volumes in cm³ or m³. When a question needs pi it tells you the value to use. The sign ° means degrees, AB = 5 cm means the length of side AB is 5 cm, AB ∥ CD means AB and CD are parallel, and ml means millilitres. You do not need a calculator, and you may not use one. Some questions show a figure: read it carefully. A figure is drawn exactly unless the question says it is not drawn to scale.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
