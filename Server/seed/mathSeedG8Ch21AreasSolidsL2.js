// Areas and Solids — Grade 8, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch21-areas-solids-level-2.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch21AreasSolidsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-21-areas-solids";
const CHAPTER_NAME = "Areas and Solids";
const LEVEL = 2;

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
    "question": "A flower bed is a trapezium with parallel sides \\(10\\) m and \\(14\\) m, which are \\(5\\) m apart. What is the area of the flower bed?",
    "options": [
      {
        "text": "\\(120\\) m²",
        "correct": false,
        "feedback": "Chose \\(120\\) m². Added the parallel sides and multiplied by the distance between them without halving, so \\((10 + 14) × 5 = 120\\). The area is half of that, \\(60\\) m².",
        "misconceptionId": "G8-TRIHALF:w1-A"
      },
      {
        "text": "\\(70\\) m²",
        "correct": false,
        "feedback": "Chose \\(70\\) m². Used only the longer parallel side with the distance between them, so \\(14 × 5 = 70\\). Both sides are needed, and \\((10 + 14) × 5 ÷ 2 = 60\\) m².",
        "misconceptionId": "G8-INCOMPLETE:w1-B"
      },
      {
        "text": "\\(60\\) m²",
        "correct": true,
        "feedback": "Correct. Area = \\((10 + 14) × 5 ÷ 2 = 60\\) m²."
      },
      {
        "text": "\\(350\\) m²",
        "correct": false,
        "feedback": "Chose \\(350\\) m². Multiplied the parallel sides instead of adding them, so \\(10 × 14 × 5 ÷ 2 = 350\\). The sides are added first, and \\((10 + 14) × 5 ÷ 2 = 60\\) m².",
        "misconceptionId": "G8-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Draw the bed, mark the two parallel sides and the distance between them, and decide what each of the three numbers stands for.",
    "backward": "Stage 8 8Gg.04, the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:w1-A",
        "description": "Chose \\(120\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the distance between them without halving, so \\((10 + 14) × 5 = 120\\).",
        "remediation": "The area is half of that, \\(60\\) m²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w1-B",
        "description": "Chose \\(70\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the longer parallel side with the distance between them, so \\(14 × 5 = 70\\).",
        "remediation": "Both sides are needed, and \\((10 + 14) × 5 ÷ 2 = 60\\) m²."
      },
      {
        "misconceptionId": "G8-OPSWAP:w1-D",
        "description": "Chose \\(350\\) m²",
        "rootCause": "Wrong Operation Substituted — Multiplied the parallel sides instead of adding them, so \\(10 × 14 × 5 ÷ 2 = 350\\).",
        "remediation": "The sides are added first, and \\((10 + 14) × 5 ÷ 2 = 60\\) m²."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A rhombus-shaped tile has diagonals of \\(10\\) cm and \\(11\\) cm. What is the area of the tile?",
    "options": [
      {
        "text": "\\(55\\) cm²",
        "correct": true,
        "feedback": "Correct. Half of the product of the two diagonals is \\(10 × 11 ÷ 2 = 55\\) cm²."
      },
      {
        "text": "\\(21\\) cm²",
        "correct": false,
        "feedback": "Chose \\(21\\) cm². Added the diagonals, \\(10 + 11 = 21\\), but an area comes from multiplying. The area is \\(10 × 11 ÷ 2 = 55\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:w2-B"
      },
      {
        "text": "\\(50\\) cm²",
        "correct": false,
        "feedback": "Chose \\(50\\) cm². Used the shorter diagonal for both, \\(10 × 10 ÷ 2 = 50\\), and left the \\(11\\) cm diagonal out. The area is \\(10 × 11 ÷ 2 = 55\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:w2-C"
      },
      {
        "text": "\\(110\\) cm²",
        "correct": false,
        "feedback": "Chose \\(110\\) cm². Multiplied the diagonals and stopped, \\(10 × 11 = 110\\), without halving. The four right triangles in the rhombus make the area \\(10 × 11 ÷ 2 = 55\\) cm².",
        "misconceptionId": "G8-TRIHALF:w2-D"
      }
    ],
    "retryHint": "Both diagonals are given. Think about how many equal right triangles the diagonals cut the rhombus into, and find the area of one of them.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a rhombus from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:w2-B",
        "description": "Chose \\(21\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Added the diagonals, \\(10 + 11 = 21\\), but an area comes from multiplying.",
        "remediation": "The area is \\(10 × 11 ÷ 2 = 55\\) cm²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:w2-C",
        "description": "Chose \\(50\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used the shorter diagonal for both, \\(10 × 10 ÷ 2 = 50\\), and left the \\(11\\) cm diagonal out.",
        "remediation": "The area is \\(10 × 11 ÷ 2 = 55\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:w2-D",
        "description": "Chose \\(110\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the diagonals and stopped, \\(10 × 11 = 110\\), without halving.",
        "remediation": "The four right triangles in the rhombus make the area \\(10 × 11 ÷ 2 = 55\\) cm²."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A garden plan is a rectangle \\(8\\) m by \\(6\\) m with a triangular flower bed on one \\(8\\) m side. The triangle's perpendicular height is \\(5\\) m. What is the total area of the plan?",
    "options": [
      {
        "text": "\\(88\\) m²",
        "correct": false,
        "feedback": "Chose \\(88\\) m². Found the triangle as \\(8 × 5 = 40\\) m² without halving, then added the rectangle, \\(48 + 40 = 88\\) m². A triangle is half of base times height, so it is \\(20\\) m² and the plan is \\(68\\) m².",
        "misconceptionId": "G8-TRIHALF:w3-A"
      },
      {
        "text": "\\(48\\) m²",
        "correct": false,
        "feedback": "Chose \\(48\\) m². Found the area of the rectangle only, \\(8 × 6 = 48\\) m², and left out the flower bed. The triangle adds ½ × \\(8 × 5 = 20\\) m², so the plan is \\(68\\) m².",
        "misconceptionId": "G8-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(61\\) m²",
        "correct": false,
        "feedback": "Chose \\(61\\) m². Added the triangle's base and height, \\(8 + 5 = 13\\), to the rectangle's \\(48\\) m² instead of using the triangle's area. The triangle's area is ½ × \\(8 × 5 = 20\\) m², so the plan is \\(48 + 20 = 68\\) m².",
        "misconceptionId": "G8-COMPOUND:w3-C"
      },
      {
        "text": "\\(68\\) m²",
        "correct": true,
        "feedback": "Correct. The rectangle has area \\(8 × 6 = 48\\) m² and the triangle has area ½ × \\(8 × 5 = 20\\) m², so the plan is \\(48 + 20 = 68\\) m²."
      }
    ],
    "retryHint": "Find the area of the rectangle and the area of the triangle separately, then decide how to combine them.",
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:w3-A",
        "description": "Chose \\(88\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the triangle as \\(8 × 5 = 40\\) m² without halving, then added the rectangle, \\(48 + 40 = 88\\) m².",
        "remediation": "A triangle is half of base times height, so it is \\(20\\) m² and the plan is \\(68\\) m²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-B",
        "description": "Chose \\(48\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the area of the rectangle only, \\(8 × 6 = 48\\) m², and left out the flower bed.",
        "remediation": "The triangle adds ½ × \\(8 × 5 = 20\\) m², so the plan is \\(68\\) m²."
      },
      {
        "misconceptionId": "G8-COMPOUND:w3-C",
        "description": "Chose \\(61\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the triangle's base and height, \\(8 + 5 = 13\\), to the rectangle's \\(48\\) m² instead of using the triangle's area.",
        "remediation": "The triangle's area is ½ × \\(8 × 5 = 20\\) m², so the plan is \\(48 + 20 = 68\\) m²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A circular clock face has a diameter of \\(36\\) cm. Leave your answer in terms of pi. How long is the edge of the clock face?",
    "options": [
      {
        "text": "\\(18\\) pi cm",
        "correct": false,
        "feedback": "Chose \\(18\\) pi cm. Multiplied pi by the radius, \\(36 ÷ 2 = 18\\), instead of by the diameter \\(36\\).",
        "misconceptionId": "G8-WRONGOP:w4-A"
      },
      {
        "text": "\\(36\\) pi cm",
        "correct": true,
        "feedback": "Correct. The edge is pi times the diameter, \\(36\\) pi cm."
      },
      {
        "text": "\\(72\\) pi cm",
        "correct": false,
        "feedback": "Chose \\(72\\) pi cm. Doubled the diameter, \\(2 × 36 = 72\\), using \\(2\\) × pi × \\(r\\) with the diameter where the radius belongs.",
        "misconceptionId": "G8-OTHER:w4-C"
      },
      {
        "text": "\\(324\\) pi cm",
        "correct": false,
        "feedback": "Chose \\(324\\) pi cm. Used the area formula with the radius, \\(18 × 18 = 324\\), instead of the distance round the edge.",
        "misconceptionId": "G8-AREAPERIM:w4-D"
      }
    ],
    "retryHint": "Decide whether the distance round a circle is found from the diameter or from the radius, then multiply by pi.",
    "backward": "Stage 8 8Gg.02, the circumference of a circle from pi and the diameter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w4-A",
        "description": "Chose \\(18\\) pi cm",
        "rootCause": "Wrong Operation Substituted — Multiplied pi by the radius, \\(36 ÷ 2 = 18\\), instead of by the diameter \\(36\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-OTHER:w4-C",
        "description": "Chose \\(72\\) pi cm",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubled the diameter, \\(2 × 36 = 72\\), using \\(2\\) × pi × \\(r\\) with the diameter where the radius belongs.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w4-D",
        "description": "Chose \\(324\\) pi cm",
        "rootCause": "Area and Perimeter Confused — Used the area formula with the radius, \\(18 × 18 = 324\\), instead of the distance round the edge.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "Rohan stands unit cubes in a row of \\(4\\) columns, with \\(3\\), \\(1\\), \\(2\\) and \\(1\\) cubes in the columns. How many cubes does he use in all?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Took the tallest column as the whole number of cubes and ignored the other three columns.",
        "misconceptionId": "G8-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Counted the columns instead of the cubes, but the columns hold different numbers of cubes.",
        "misconceptionId": "G8-COUNT:w5-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Added the first three columns, \\(3 + 1 + 2 = 6\\), and left out the fourth column of \\(1\\) cube.",
        "misconceptionId": "G8-INCOMPLETE:w5-C"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. The columns hold \\(3\\), \\(1\\), \\(2\\) and \\(1\\) cubes, so \\(3 + 1 + 2 + 1 = 7\\) cubes."
      }
    ],
    "retryHint": "Write the number of cubes in each column in a row, then combine the four numbers.",
    "backward": "Stage 8 8Gg.07, front, side and top views of a solid built from cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w5-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the tallest column as the whole number of cubes and ignored the other three columns.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-COUNT:w5-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Counting Off-By-One — Counted the columns instead of the cubes, but the columns hold different numbers of cubes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w5-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the first three columns, \\(3 + 1 + 2 = 6\\), and left out the fourth column of \\(1\\) cube.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "Meera cuts six equal squares joined in a straight row, like a strip of stamps, and folds them along the joins. Will they make a cube, and why?",
    "options": [
      {
        "text": "Yes, because there are six squares",
        "correct": false,
        "feedback": "Chose Yes, because there are six squares. Counted the squares and stopped there, but six squares in a row wrap round a cube and the fifth lands on the first. They do not make a cube.",
        "misconceptionId": "G8-VIEWNET:w6-A"
      },
      {
        "text": "Yes, because the squares are joined along edges",
        "correct": false,
        "feedback": "Chose Yes, because the squares are joined along edges. Checked only that the squares are joined, but in a straight row the fifth square folds onto the first and the sixth onto the second. They do not make a cube.",
        "misconceptionId": "G8-VIEWNET:w6-B"
      },
      {
        "text": "No, because the fifth and sixth squares land on faces already covered",
        "correct": true,
        "feedback": "Correct. The first four squares wrap into a loop round the cube, then the fifth lands on the first and the sixth on the second. So the row does not make a cube."
      },
      {
        "text": "Yes, because all six squares are the same size",
        "correct": false,
        "feedback": "Chose Yes, because all six squares are the same size. Compared the sizes of the squares, but equal squares can still land on each other. In a straight row the fifth lands on the first, so it is not a cube.",
        "misconceptionId": "G8-COMPARE:w6-D"
      }
    ],
    "retryHint": "Put a small cube on the first square and roll it along the row, marking the face that touches each square.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a net folding to a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VIEWNET:w6-A",
        "description": "Chose Yes, because there are six squares",
        "rootCause": "View or Net Misread (3D Shapes) — Counted the squares and stopped there, but six squares in a row wrap round a cube and the fifth lands on the first.",
        "remediation": "They do not make a cube."
      },
      {
        "misconceptionId": "G8-VIEWNET:w6-B",
        "description": "Chose Yes, because the squares are joined along edges",
        "rootCause": "View or Net Misread (3D Shapes) — Checked only that the squares are joined, but in a straight row the fifth square folds onto the first and the sixth onto the second.",
        "remediation": "They do not make a cube."
      },
      {
        "misconceptionId": "G8-COMPARE:w6-D",
        "description": "Chose Yes, because all six squares are the same size",
        "rootCause": "Values Not Actually Compared — Compared the sizes of the squares, but equal squares can still land on each other.",
        "remediation": "In a straight row the fifth lands on the first, so it is not a cube."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A paper kite has a shorter diagonal of \\(7\\) cm and a longer diagonal twice as long. What is the area of the paper kite?",
    "options": [
      {
        "text": "\\(49\\) cm²",
        "correct": true,
        "feedback": "Correct. The longer diagonal is \\(2 × 7 = 14\\) cm, so the area is \\(14 × 7 ÷ 2 = 49\\) cm²."
      },
      {
        "text": "\\(98\\) cm²",
        "correct": false,
        "feedback": "Chose \\(98\\) cm². Multiplied the diagonals and stopped, \\(14 × 7 = 98\\), without halving. The area is \\(14 × 7 ÷ 2 = 49\\) cm².",
        "misconceptionId": "G8-TRIHALF:w7-B"
      },
      {
        "text": "\\(21\\) cm²",
        "correct": false,
        "feedback": "Chose \\(21\\) cm². Added the diagonals, \\(7 + 14 = 21\\), but an area comes from multiplying. The area is \\(14 × 7 ÷ 2 = 49\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:w7-C"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Doubled the sum of the diagonals, \\(2 × (7 + 14) = 42\\), which is how a perimeter is found. The area is \\(14 × 7 ÷ 2 = 49\\) cm².",
        "misconceptionId": "G8-AREAPERIM:w7-D"
      }
    ],
    "retryHint": "First write down the length of the longer diagonal. Then use both diagonals to find the area of the kite.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a kite from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:w7-B",
        "description": "Chose \\(98\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the diagonals and stopped, \\(14 × 7 = 98\\), without halving.",
        "remediation": "The area is \\(14 × 7 ÷ 2 = 49\\) cm²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:w7-C",
        "description": "Chose \\(21\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Added the diagonals, \\(7 + 14 = 21\\), but an area comes from multiplying.",
        "remediation": "The area is \\(14 × 7 ÷ 2 = 49\\) cm²."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w7-D",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Area and Perimeter Confused — Doubled the sum of the diagonals, \\(2 × (7 + 14) = 42\\), which is how a perimeter is found.",
        "remediation": "The area is \\(14 × 7 ÷ 2 = 49\\) cm²."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A solid has one square face at the bottom and four triangular faces that meet at a point at the top. What is the solid called?",
    "options": [
      {
        "text": "The solid is a cube.",
        "correct": false,
        "feedback": "Chose The solid is a cube. Took the square face as a sign of a cube, but a cube has six square faces and this solid has four triangular ones.",
        "misconceptionId": "G8-SIGN:w8-A"
      },
      {
        "text": "The solid is a square pyramid.",
        "correct": true,
        "feedback": "Correct. A square base with four triangular faces meeting at one point is a square pyramid."
      },
      {
        "text": "The solid is a triangular prism.",
        "correct": false,
        "feedback": "Chose The solid is a triangular prism. Matched the triangular faces to a triangular prism, but a prism has two equal ends and these triangles meet at one point.",
        "misconceptionId": "G8-SOLIDPARTS:w8-C"
      },
      {
        "text": "The solid is a cuboid.",
        "correct": false,
        "feedback": "Chose The solid is a cuboid. Took the square face as the base of a box, but a cuboid has only rectangular faces and this solid has triangles.",
        "misconceptionId": "G8-PERIMEXPR:w8-D"
      }
    ],
    "retryHint": "Ask which faces are flat and how many there are, and whether any two faces are equal ends.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers naming a solid from its description.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:w8-A",
        "description": "Chose The solid is a cube.",
        "rootCause": "Sign Error (Negative Numbers) — Took the square face as a sign of a cube, but a cube has six square faces and this solid has four triangular ones.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:w8-C",
        "description": "Chose The solid is a triangular prism.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Matched the triangular faces to a triangular prism, but a prism has two equal ends and these triangles meet at one point.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-PERIMEXPR:w8-D",
        "description": "Chose The solid is a cuboid.",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took the square face as the base of a box, but a cuboid has only rectangular faces and this solid has triangles.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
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
    "question": "In the figure, the dashed line cuts the trapezium ABCD into a right triangle and a rectangle. What is the area of ABCD?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308.22 253.8\" width=\"308.22\" height=\"253.8\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 15 cm; CD is 9 cm; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled 8 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 15 cm; CD is 9 cm; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled 8 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"77.328,168.5 233.328,168.5 233.328,85.3 139.728,85.3\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.713 164.367 L 155.328 168.5 L 148.713 172.633\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 179.913 81.167 L 186.528 85.3 L 179.913 89.433\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"139.728\" y1=\"85.3\" x2=\"139.728\" y2=\"168.5\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 151.688 168.5 L 151.688 156.54 L 139.728 156.54\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"155.328\" y=\"188.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">15 cm</text>\n<text class=\"side-label\" x=\"186.528\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">9 cm</text>\n<text class=\"height-label\" x=\"159.748\" y=\"126.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"174.314\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"242.52\" y=\"177.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"242.52\" y=\"76.108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"133.914\" y=\"73.672\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(132\\) cm²",
        "correct": false,
        "feedback": "Chose \\(132\\) cm². Took the whole of AB as the base of the triangle, so \\(15 × 8 ÷ 2 = 60\\) and \\(72 + 60 = 132\\). The triangle's base is only \\(15 − 9 = 6\\) cm, which gives \\(24\\) cm² and a total of \\(96\\) cm².",
        "misconceptionId": "G8-PERIMEXPR:d1-A"
      },
      {
        "text": "\\(72\\) cm²",
        "correct": false,
        "feedback": "Chose \\(72\\) cm². Found the rectangle only, \\(9 × 8 = 72\\), and left out the triangle. The triangle has base \\(15 − 9 = 6\\) cm and adds \\(6 × 8 ÷ 2 = 24\\) cm², so the area is \\(96\\) cm².",
        "misconceptionId": "G8-INCOMPLETE:d1-B"
      },
      {
        "text": "\\(96\\) cm²",
        "correct": true,
        "feedback": "Correct. Rectangle = \\(9 × 8 = 72\\) cm²; the triangle has base \\(15 − 9 = 6\\) cm, so its area = \\(6 × 8 ÷ 2 = 24\\) cm²; total = \\(72 + 24 = 96\\) cm²."
      },
      {
        "text": "\\(120\\) cm²",
        "correct": false,
        "feedback": "Chose \\(120\\) cm². Used the longer side AB for a rectangle, so \\(15 × 8 = 120\\). The shape is narrower along DC, so that rectangle is too big; the area is \\(72 + 24 = 96\\) cm².",
        "misconceptionId": "G8-REPEAT:d1-D"
      }
    ],
    "backward": "Stage 7 7Gg.05, the area of a triangle and of compound shapes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERIMEXPR:d1-A",
        "description": "Chose \\(132\\) cm²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took the whole of AB as the base of the triangle, so \\(15 × 8 ÷ 2 = 60\\) and \\(72 + 60 = 132\\).",
        "remediation": "The triangle's base is only \\(15 − 9 = 6\\) cm, which gives \\(24\\) cm² and a total of \\(96\\) cm²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d1-B",
        "description": "Chose \\(72\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the rectangle only, \\(9 × 8 = 72\\), and left out the triangle.",
        "remediation": "The triangle has base \\(15 − 9 = 6\\) cm and adds \\(6 × 8 ÷ 2 = 24\\) cm², so the area is \\(96\\) cm²."
      },
      {
        "misconceptionId": "G8-REPEAT:d1-D",
        "description": "Chose \\(120\\) cm²",
        "rootCause": "Repeating Pattern Position Miscounted — Used the longer side AB for a rectangle, so \\(15 × 8 = 120\\).",
        "remediation": "The shape is narrower along DC, so that rectangle is too big; the area is \\(72 + 24 = 96\\) cm²."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "In the figure, ABCD is a kite. Its diagonals meet at E, with \\(AE = 12\\) cm, \\(EC = 7\\) cm and \\(BD = 8\\) cm. What is the area of the kite?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 255.937 391.325\" width=\"255.937\" height=\"391.325\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"127.968,78.5 78.637,226.495 127.968,312.825 177.3,226.495\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"127.968\" y1=\"78.5\" x2=\"127.968\" y2=\"312.825\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"78.637\" y1=\"226.495\" x2=\"177.3\" y2=\"226.495\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 127.968 214.535 L 116.008 214.535 L 116.008 226.495\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"127.968\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"227.776\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"127.968\" y=\"325.825\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"190.237\" y=\"227.776\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(152\\) cm²",
        "correct": false,
        "feedback": "Chose \\(152\\) cm². Multiplied the diagonals and stopped, \\(19 × 8 = 152\\), without halving. The area of a kite is half that product: \\(19 × 8 ÷ 2 = 76\\) cm².",
        "misconceptionId": "G8-TRIHALF:d2-A"
      },
      {
        "text": "\\(76\\) cm²",
        "correct": true,
        "feedback": "Correct. The diagonal \\(AC = 12 + 7 = 19\\) cm, so the area of the kite is half the product of its diagonals: \\(19 × 8 ÷ 2 = 76\\) cm²."
      },
      {
        "text": "\\(48\\) cm²",
        "correct": false,
        "feedback": "Chose \\(48\\) cm². Used \\(AE = 12\\) cm as the whole diagonal, \\(12 × 8 ÷ 2 = 48\\), and left EC out. The whole diagonal is \\(AC = 12 + 7 = 19\\) cm, so the area is \\(19 × 8 ÷ 2 = 76\\) cm².",
        "misconceptionId": "G8-HAUNIT:d2-C"
      },
      {
        "text": "\\(27\\) cm²",
        "correct": false,
        "feedback": "Chose \\(27\\) cm². Added the two diagonals, \\(19 + 8 = 27\\), instead of multiplying them and halving. The area is \\(19 × 8 ÷ 2 = 76\\) cm².",
        "misconceptionId": "G8-OPSWAP:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a kite from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d2-A",
        "description": "Chose \\(152\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the diagonals and stopped, \\(19 × 8 = 152\\), without halving.",
        "remediation": "The area of a kite is half that product: \\(19 × 8 ÷ 2 = 76\\) cm²."
      },
      {
        "misconceptionId": "G8-HAUNIT:d2-C",
        "description": "Chose \\(48\\) cm²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Used \\(AE = 12\\) cm as the whole diagonal, \\(12 × 8 ÷ 2 = 48\\), and left EC out.",
        "remediation": "The whole diagonal is \\(AC = 12 + 7 = 19\\) cm, so the area is \\(19 × 8 ÷ 2 = 76\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d2-D",
        "description": "Chose \\(27\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the two diagonals, \\(19 + 8 = 27\\), instead of multiplying them and halving.",
        "remediation": "The area is \\(19 × 8 ÷ 2 = 76\\) cm²."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A rectangular card is \\(16\\) cm by \\(9\\) cm. A triangular notch with base \\(5\\) cm and depth \\(4\\) cm is cut from one edge. What is the area of the card that is left?",
    "options": [
      {
        "text": "\\(124\\) cm²",
        "correct": false,
        "feedback": "Chose \\(124\\) cm². Took the notch as \\(5 × 4 = 20\\) cm² without halving, so \\(144 − 20 = 124\\) cm². A triangle is half of base times depth, ½ × \\(5 × 4 = 10\\) cm², so the card left is \\(134\\) cm².",
        "misconceptionId": "G8-TRIHALF:d3-A"
      },
      {
        "text": "\\(139\\) cm²",
        "correct": false,
        "feedback": "Chose \\(139\\) cm². Took away only the notch's base, \\(144 − 5 = 139\\), instead of its area. The notch has area ½ × \\(5 × 4 = 10\\) cm², so \\(144 − 10 = 134\\) cm² is left.",
        "misconceptionId": "G8-COMPOUND:d3-B"
      },
      {
        "text": "\\(144\\) cm²",
        "correct": false,
        "feedback": "Chose \\(144\\) cm². Found the area of the whole card, \\(16 × 9 = 144\\) cm², and forgot the notch. The triangular notch has area ½ × \\(5 × 4 = 10\\) cm², so \\(144 − 10 = 134\\) cm² is left.",
        "misconceptionId": "G8-COMPOUND:d3-C"
      },
      {
        "text": "\\(134\\) cm²",
        "correct": true,
        "feedback": "Correct. The card has area \\(16 × 9 = 144\\) cm² and the notch has area ½ × \\(5 × 4 = 10\\) cm², so the card left is \\(144 − 10 = 134\\) cm²."
      }
    ],
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d3-A",
        "description": "Chose \\(124\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the notch as \\(5 × 4 = 20\\) cm² without halving, so \\(144 − 20 = 124\\) cm².",
        "remediation": "A triangle is half of base times depth, ½ × \\(5 × 4 = 10\\) cm², so the card left is \\(134\\) cm²."
      },
      {
        "misconceptionId": "G8-COMPOUND:d3-B",
        "description": "Chose \\(139\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away only the notch's base, \\(144 − 5 = 139\\), instead of its area.",
        "remediation": "The notch has area ½ × \\(5 × 4 = 10\\) cm², so \\(144 − 10 = 134\\) cm² is left."
      },
      {
        "misconceptionId": "G8-COMPOUND:d3-C",
        "description": "Chose \\(144\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Found the area of the whole card, \\(16 × 9 = 144\\) cm², and forgot the notch.",
        "remediation": "The triangular notch has area ½ × \\(5 × 4 = 10\\) cm², so \\(144 − 10 = 134\\) cm² is left."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "In the figure, the shaded sector of a circle has radius \\(6\\) cm and angle \\(90^{\\circ}\\). Leave your answer in terms of pi. What is the area of the shaded sector?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"18\" data-kind=\"circle\" data-shade=\"sector\">\n<g transform=\"translate(0 0)\">\n<path class=\"shade sector\" fill=\"#bfdbfe\" stroke=\"#1d4ed8\" stroke-width=\"2\" d=\"M 130 130 L 238 130 A 108 108 0 0 0 130 22 Z\"/>\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"53.63\" y2=\"206.37\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r\" x=\"91.82\" y=\"164.18\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">6 cm</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(9\\) pi cm²",
        "correct": true,
        "feedback": "Correct. The whole circle has area \\(6 × 6 = 36\\) pi, and the \\(90^{\\circ}\\) sector is \\(90 ÷ 360 = \\frac{1}{4}\\) of it, \\(36 ÷ 4 = 9\\), so \\(9\\) pi cm²."
      },
      {
        "text": "\\(3\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(3\\) pi cm². Found the arc length, a quarter of the circumference \\(12\\) pi, \\(12 ÷ 4 = 3\\), instead of the area of the sector.",
        "misconceptionId": "G8-BASEHEIGHT:d4-B"
      },
      {
        "text": "\\(36\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(36\\) pi cm². Gave the area of the whole circle, \\(6 × 6 = 36\\), and did not take the quarter for the \\(90^{\\circ}\\) angle.",
        "misconceptionId": "G8-CYCLE:d4-C"
      },
      {
        "text": "\\(144\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(144\\) pi cm². Multiplied the circle's area by \\(360 ÷ 90 = 4\\), \\(36 × 4 = 144\\), so inverted the fraction instead of dividing by \\(4\\).",
        "misconceptionId": "G8-OPSWAP:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a sector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:d4-B",
        "description": "Chose \\(3\\) pi cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Found the arc length, a quarter of the circumference \\(12\\) pi, \\(12 ÷ 4 = 3\\), instead of the area of the sector.",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      },
      {
        "misconceptionId": "G8-CYCLE:d4-C",
        "description": "Chose \\(36\\) pi cm²",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Gave the area of the whole circle, \\(6 × 6 = 36\\), and did not take the quarter for the \\(90^{\\circ}\\) angle.",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G8-OPSWAP:d4-D",
        "description": "Chose \\(144\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the circle's area by \\(360 ÷ 90 = 4\\), \\(36 × 4 = 144\\), so inverted the fraction instead of dividing by \\(4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "In the figure, the stack stands on a \\(3\\) by \\(3\\) grid. How many squares does the top view of the stack show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275.885 285\" width=\"275.885\" height=\"285\" role=\"img\" aria-label=\"An isometric picture of unit cubes stacked on a base grid of 3 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is one side of the square base grid, which is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 0, 0, 2; row 2 from the back: 3, 3, 0; front row: 2, 2, 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An isometric picture of unit cubes stacked on a base grid of 3 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is one side of the square base grid, which is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 0, 0, 2; row 2 from the back: 3, 3, 0; front row: 2, 2, 1.</title>\n<polygon class=\"face-front\" points=\"163.923,180 189.904,195 189.904,165 163.923,150\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"215.885,180 189.904,195 189.904,165 215.885,150\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,180 137.942,195 137.942,165 163.923,150\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,180 85.981,195 85.981,165 60,150\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,195 111.962,210 111.962,180 85.981,165\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"189.904,105 215.885,120 189.904,135 163.923,120\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"163.923,150 189.904,165 189.904,135 163.923,120\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"215.885,150 189.904,165 189.904,135 215.885,120\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,150 137.942,165 137.942,135 163.923,120\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"85.981,105 111.962,120 85.981,135 60,120\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,150 85.981,165 85.981,135 60,120\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,60 137.942,75 111.962,90 85.981,75\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,105 111.962,120 111.962,90 85.981,75\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"137.942,165 163.923,180 137.942,195 111.962,180\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,210 137.942,225 137.942,195 111.962,180\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,210 137.942,225 137.942,195 163.923,180\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,120 137.942,135 111.962,150 85.981,135\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,165 111.962,180 111.962,150 85.981,135\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"137.942,165 111.962,180 111.962,150 137.942,135\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"137.942,75 163.923,90 137.942,105 111.962,90\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,120 137.942,135 137.942,105 111.962,90\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,120 137.942,135 137.942,105 163.923,90\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) squares",
        "correct": false,
        "feedback": "Chose \\(8\\) squares. Added the tallest stack in each column, \\(3 + 3 + 2 = 8\\), which gives the front view instead of the top view.",
        "misconceptionId": "G8-VIEWNET:d5-A"
      },
      {
        "text": "\\(7\\) squares",
        "correct": false,
        "feedback": "Chose \\(7\\) squares. Added the tallest stack in each row, \\(2 + 3 + 2 = 7\\), which gives the side view instead of the top view.",
        "misconceptionId": "G8-VIEWNET:d5-B"
      },
      {
        "text": "\\(6\\) squares",
        "correct": true,
        "feedback": "Correct. A top view shows one square for each cell that holds a cube. The rows have \\(1\\), \\(2\\) and \\(3\\) occupied cells, so \\(1 + 2 + 3 = 6\\) squares."
      },
      {
        "text": "\\(13\\) squares",
        "correct": false,
        "feedback": "Chose \\(13\\) squares. Counted every cube, \\(2 + 3 + 3 + 2 + 2 + 1 = 13\\), but a top view shows one square for each occupied cell however tall the stack.",
        "misconceptionId": "G8-VIEWNET:d5-D"
      }
    ],
    "backward": "Stage 8 8Gg.07, front, side and top views of a solid built from cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VIEWNET:d5-A",
        "description": "Chose \\(8\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Added the tallest stack in each column, \\(3 + 3 + 2 = 8\\), which gives the front view instead of the top view.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G8-VIEWNET:d5-B",
        "description": "Chose \\(7\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Added the tallest stack in each row, \\(2 + 3 + 2 = 7\\), which gives the side view instead of the top view.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G8-VIEWNET:d5-D",
        "description": "Chose \\(13\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Counted every cube, \\(2 + 3 + 3 + 2 + 2 + 1 = 13\\), but a top view shows one square for each occupied cell however tall the stack.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A paper model of a square pyramid has a square base of side \\(8\\) cm. Each of its four triangular faces has slant height \\(5\\) cm. What is the total area of the four triangular faces?",
    "options": [
      {
        "text": "\\(20\\) cm²",
        "correct": false,
        "feedback": "Chose \\(20\\) cm². Found the area of one triangular face, \\(8 × 5 ÷ 2 = 20\\), and used it for the whole set, but there are four such faces. \\(4 × 20 = 80\\) cm².",
        "misconceptionId": "G8-OTHER:d6-A"
      },
      {
        "text": "\\(40\\) cm²",
        "correct": false,
        "feedback": "Chose \\(40\\) cm². Multiplied the base side by the slant height, \\(8 × 5 = 40\\), which is twice one face and only half of the four faces. Four faces of \\(20\\) cm² each give \\(80\\) cm².",
        "misconceptionId": "G8-SLANT:d6-B"
      },
      {
        "text": "\\(160\\) cm²",
        "correct": false,
        "feedback": "Chose \\(160\\) cm². Multiplied the base side by the slant height for each of the four faces, \\(4 × 8 × 5 = 160\\), without halving each triangle. Halving gives \\(4 × 20 = 80\\) cm².",
        "misconceptionId": "G8-SLANT:d6-C"
      },
      {
        "text": "\\(80\\) cm²",
        "correct": true,
        "feedback": "Correct. Each triangular face has area \\(8 × 5 ÷ 2 = 20\\) cm², and there are four of them, so \\(4 × 20 = 80\\) cm²."
      }
    ],
    "backward": "Stage 9 Chapter 14, the surface area of a pyramid from its net.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d6-A",
        "description": "Chose \\(20\\) cm²",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the area of one triangular face, \\(8 × 5 ÷ 2 = 20\\), and used it for the whole set, but there are four such faces.",
        "remediation": "\\(4 × 20 = 80\\) cm²."
      },
      {
        "misconceptionId": "G8-SLANT:d6-B",
        "description": "Chose \\(40\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the base side by the slant height, \\(8 × 5 = 40\\), which is twice one face and only half of the four faces.",
        "remediation": "Four faces of \\(20\\) cm² each give \\(80\\) cm²."
      },
      {
        "misconceptionId": "G8-SLANT:d6-C",
        "description": "Chose \\(160\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the base side by the slant height for each of the four faces, \\(4 × 8 × 5 = 160\\), without halving each triangle.",
        "remediation": "Halving gives \\(4 × 20 = 80\\) cm²."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "A right trapezium has parallel sides \\(20\\) cm and \\(8\\) cm. The side at right angles to them is \\(9\\) cm. What is the length of the slanting side?",
    "options": [
      {
        "text": "\\(15\\) cm",
        "correct": true,
        "feedback": "Correct. The legs are \\(20 − 8 = 12\\) cm and \\(9\\) cm, which is three times the triple \\(4\\), \\(3\\), \\(5\\) (\\(12\\), \\(9\\), \\(15\\)), so the slanting side is \\(15\\) cm."
      },
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Took half the sum of the parallel sides, \\((20 + 8) ÷ 2 = 14\\), as the slanting side. That is the length used for the area, not for the slope; the slanting side is the hypotenuse, \\(15\\) cm.",
        "misconceptionId": "G8-SLANT:d7-B"
      },
      {
        "text": "\\(21\\) cm",
        "correct": false,
        "feedback": "Chose \\(21\\) cm. Added the two legs of the right triangle instead of using Pythagoras, so \\(12 + 9 = 21\\). The slanting side is the hypotenuse of legs \\(12\\) cm and \\(9\\) cm, which is \\(15\\) cm.",
        "misconceptionId": "G8-WRONGOP:d7-C"
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Took the difference of the parallel sides, \\(20 − 8 = 12\\), as the slanting side. That difference is only one leg of the right triangle; with the other leg \\(9\\) cm the slanting side is \\(15\\) cm.",
        "misconceptionId": "G8-SLANT:d7-D"
      }
    ],
    "backward": "Stage 9 Chapter 5, Pythagoras' theorem with whole-number triples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SLANT:d7-B",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Took half the sum of the parallel sides, \\((20 + 8) ÷ 2 = 14\\), as the slanting side.",
        "remediation": "That is the length used for the area, not for the slope; the slanting side is the hypotenuse, \\(15\\) cm."
      },
      {
        "misconceptionId": "G8-WRONGOP:d7-C",
        "description": "Chose \\(21\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the two legs of the right triangle instead of using Pythagoras, so \\(12 + 9 = 21\\).",
        "remediation": "The slanting side is the hypotenuse of legs \\(12\\) cm and \\(9\\) cm, which is \\(15\\) cm."
      },
      {
        "misconceptionId": "G8-SLANT:d7-D",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Took the difference of the parallel sides, \\(20 − 8 = 12\\), as the slanting side.",
        "remediation": "That difference is only one leg of the right triangle; with the other leg \\(9\\) cm the slanting side is \\(15\\) cm."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A field ABCD has a diagonal \\(AC = 17\\) m. The perpendicular offsets from B and D to AC, on opposite sides of it, are \\(6\\) m and \\(4\\) m. What is the area of the field?",
    "options": [
      {
        "text": "\\(170\\) m²",
        "correct": false,
        "feedback": "Chose \\(170\\) m². Multiplied the diagonal by the sum of the offsets and did not halve, \\(17 × (6 + 4) = 170\\). Each triangle is half of base times height, so the area is \\(17 × 10 ÷ 2 = 85\\) m².",
        "misconceptionId": "G8-TRIHALF:d8-A"
      },
      {
        "text": "\\(85\\) m²",
        "correct": true,
        "feedback": "Correct. The diagonal AC splits the field into two triangles with base \\(17\\) m: \\(17 × 6 ÷ 2 = 51\\) m² and \\(17 × 4 ÷ 2 = 34\\) m², so the area is \\(51 + 34 = 85\\) m²."
      },
      {
        "text": "\\(51\\) m²",
        "correct": false,
        "feedback": "Chose \\(51\\) m². Found only the triangle on the B side, \\(17 × 6 ÷ 2 = 51\\), and left the triangle on the D side out. Adding \\(17 × 4 ÷ 2 = 34\\) gives \\(51 + 34 = 85\\) m².",
        "misconceptionId": "G8-INCOMPLETE:d8-C"
      },
      {
        "text": "\\(12\\) m²",
        "correct": false,
        "feedback": "Chose \\(12\\) m². Used the two offsets as if they were diagonals, \\(6 × 4 ÷ 2 = 12\\). The diagonal \\(AC = 17\\) m is the base of both triangles, so the area is \\(17 × (6 + 4) ÷ 2 = 85\\) m².",
        "misconceptionId": "G8-BASEHEIGHT:d8-D"
      }
    ],
    "backward": "Stage 7 7Gg.05, the area of a triangle; splitting a quadrilateral by a diagonal and its offsets is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d8-A",
        "description": "Chose \\(170\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the diagonal by the sum of the offsets and did not halve, \\(17 × (6 + 4) = 170\\).",
        "remediation": "Each triangle is half of base times height, so the area is \\(17 × 10 ÷ 2 = 85\\) m²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d8-C",
        "description": "Chose \\(51\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the triangle on the B side, \\(17 × 6 ÷ 2 = 51\\), and left the triangle on the D side out.",
        "remediation": "Adding \\(17 × 4 ÷ 2 = 34\\) gives \\(51 + 34 = 85\\) m²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d8-D",
        "description": "Chose \\(12\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used the two offsets as if they were diagonals, \\(6 × 4 ÷ 2 = 12\\).",
        "remediation": "The diagonal \\(AC = 17\\) m is the base of both triangles, so the area is \\(17 × (6 + 4) ÷ 2 = 85\\) m²."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "In the figure, a plot is L-shaped. Find the area of the plot.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512.0 408.0\" width=\"512.0\" height=\"408.0\" role=\"img\" aria-label=\"An L-shape from a rectangle 14 m wide and 10 m tall with a rectangle 6 m by 4 m cut from its top right corner.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An L-shape from a rectangle 14 m wide and 10 m tall with a rectangle 6 m by 4 m cut from its top right corner.</title>\n<path class=\"outline\" d=\"M 74.0 334.0 L 438.0 334.0 L 438.0 178.0 L 282.0 178.0 L 282.0 74.0 L 74.0 74.0 L 74.0 334.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"360.0\" x2=\"438.0\" y2=\"360.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"356.0\" x2=\"74.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"438.0\" y1=\"356.0\" x2=\"438.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"256.0\" y=\"376.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 m</text>\n<line class=\"dim\" x1=\"48.0\" y1=\"334.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"334.0\" x2=\"52.0\" y2=\"334.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"48.0\" y=\"208.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 m</text>\n<line class=\"dim\" x1=\"282.0\" y1=\"48.0\" x2=\"438.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"282.0\" y1=\"44.0\" x2=\"282.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"438.0\" y1=\"44.0\" x2=\"438.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"360.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 m</text>\n<line class=\"dim\" x1=\"464.0\" y1=\"178.0\" x2=\"464.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"460.0\" y1=\"178.0\" x2=\"468.0\" y2=\"178.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"460.0\" y1=\"74.0\" x2=\"468.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"464.0\" y=\"130.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(116\\) m²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(14 × 10 = 140\\) m² and the missing corner is \\(6 × 4 = 24\\) m², so the plot is \\(140 − 24 = 116\\) m². Splitting it into \\(8 × 10 = 80\\) m² and \\(6 × 6 = 36\\) m² gives \\(80 + 36 = 116\\) m² as well."
      },
      {
        "text": "\\(108\\) m²",
        "correct": false,
        "feedback": "Chose \\(108\\) m². Split the plot into \\(14 × 6 = 84\\) m² and \\(6 × 4 = 24\\) m², using the missing corner's \\(6\\) m width for the second piece, and added them, \\(84 + 24 = 108\\) m². The second piece is the \\(8\\) m wide strip above, so it is \\(8 × 4 = 32\\) m² and the plot is \\(84 + 32 = 116\\) m².",
        "misconceptionId": "G8-SOLIDPARTS:d9-B"
      },
      {
        "text": "\\(140\\) m²",
        "correct": false,
        "feedback": "Chose \\(140\\) m². Used the whole \\(14\\) m by \\(10\\) m rectangle, \\(14 × 10 = 140\\) m², and ignored the corner that is cut away. The missing corner is \\(6 × 4 = 24\\) m², so the plot is \\(140 − 24 = 116\\) m².",
        "misconceptionId": "G8-SOLIDPARTS:d9-C"
      },
      {
        "text": "\\(130\\) m²",
        "correct": false,
        "feedback": "Chose \\(130\\) m². Took away \\(6 + 4 = 10\\) for the corner instead of its area. The corner has area \\(6 × 4 = 24\\) m², so the plot is \\(140 − 24 = 116\\) m².",
        "misconceptionId": "G8-SOLIDPARTS:d9-D"
      }
    ],
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:d9-B",
        "description": "Chose \\(108\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Split the plot into \\(14 × 6 = 84\\) m² and \\(6 × 4 = 24\\) m², using the missing corner's \\(6\\) m width for the second piece, and added them, \\(84 + 24 = 108\\) m².",
        "remediation": "The second piece is the \\(8\\) m wide strip above, so it is \\(8 × 4 = 32\\) m² and the plot is \\(84 + 32 = 116\\) m²."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d9-C",
        "description": "Chose \\(140\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Used the whole \\(14\\) m by \\(10\\) m rectangle, \\(14 × 10 = 140\\) m², and ignored the corner that is cut away.",
        "remediation": "The missing corner is \\(6 × 4 = 24\\) m², so the plot is \\(140 − 24 = 116\\) m²."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d9-D",
        "description": "Chose \\(130\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took away \\(6 + 4 = 10\\) for the corner instead of its area.",
        "remediation": "The corner has area \\(6 × 4 = 24\\) m², so the plot is \\(140 − 24 = 116\\) m²."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "In the figure, two circles with the same centre have radii \\(8\\) cm and \\(5\\) cm. Leave your answer in terms of pi. What is the area of the shaded ring between them?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"13.5\" data-kind=\"circle\" data-shade=\"ring\">\n<g transform=\"translate(0 0)\">\n<path class=\"shade\" fill-rule=\"evenodd\" fill=\"#bfdbfe\" d=\"M 22 130 A 108 108 0 1 0 238 130 A 108 108 0 1 0 22 130 Z M 62.5 130 A 67.5 67.5 0 1 0 197.5 130 A 67.5 67.5 0 1 0 62.5 130 Z\"/>\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"inner\" cx=\"130\" cy=\"130\" r=\"67.5\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"231.49\" y2=\"93.06\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r\" x=\"180.74\" y=\"107.53\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">8 cm</text>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"66.57\" y2=\"153.09\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r_in\" x=\"98.29\" y=\"137.54\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">5 cm</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(9\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(9\\) pi cm². Squared the difference of the radii, \\(8 − 5 = 3\\) and \\(3 × 3 = 9\\), instead of subtracting the areas of the two circles.",
        "misconceptionId": "G8-OPSWAP:d10-A"
      },
      {
        "text": "\\(39\\) pi cm²",
        "correct": true,
        "feedback": "Correct. The outer circle has area \\(8 × 8 = 64\\) pi and the inner circle \\(5 × 5 = 25\\) pi, so the ring is \\(64 − 25 = 39\\) pi cm²."
      },
      {
        "text": "\\(89\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(89\\) pi cm². Added the two circle areas, \\(64 + 25 = 89\\), instead of taking the inner circle away from the outer one.",
        "misconceptionId": "G8-WRONGOP:d10-C"
      },
      {
        "text": "\\(3\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(3\\) pi cm². Multiplied the difference of the radii, \\(8 − 5 = 3\\), by pi without squaring anything.",
        "misconceptionId": "G8-INCOMPLETE:d10-D"
      }
    ],
    "backward": "Stage 9 Chapter 7, the area of a circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d10-A",
        "description": "Chose \\(9\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Squared the difference of the radii, \\(8 − 5 = 3\\) and \\(3 × 3 = 9\\), instead of subtracting the areas of the two circles.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-WRONGOP:d10-C",
        "description": "Chose \\(89\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Added the two circle areas, \\(64 + 25 = 89\\), instead of taking the inner circle away from the outer one.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d10-D",
        "description": "Chose \\(3\\) pi cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the difference of the radii, \\(8 − 5 = 3\\), by pi without squaring anything.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "In the figure, the dashed lines are edges at the back. How many edges does the solid have altogether?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.779 313.329\" width=\"305.779\" height=\"313.329\" role=\"img\" aria-label=\"A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"174.815\" x2=\"245.779\" y2=\"203.553\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"174.815\" x2=\"60\" y2=\"224.591\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"174.815\" x2=\"152.89\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"245.779\" y1=\"203.553\" x2=\"177.779\" y2=\"253.329\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"245.779\" y1=\"203.553\" x2=\"152.89\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"253.329\" x2=\"60\" y2=\"224.591\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"253.329\" x2=\"152.89\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"224.591\" x2=\"152.89\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) edges",
        "correct": false,
        "feedback": "Chose \\(4\\) edges. Counted only the four sloping edges that meet at the top and left out the \\(4\\) edges of the square base.",
        "misconceptionId": "G8-SOLIDPARTS:d11-A"
      },
      {
        "text": "\\(5\\) edges",
        "correct": false,
        "feedback": "Chose \\(5\\) edges. Counted only the solid lines and skipped the \\(3\\) dashed lines, which are edges hidden at the back, and \\(5 + 3 = 8\\).",
        "misconceptionId": "G8-SOLIDPARTS:d11-B"
      },
      {
        "text": "\\(10\\) edges",
        "correct": false,
        "feedback": "Chose \\(10\\) edges. Added the \\(5\\) faces and the \\(5\\) vertices to get \\(10\\) and called it the edges, but F + \\(V\\) = E + \\(2\\), so E = \\(10 − 2 = 8\\).",
        "misconceptionId": "G8-AREAPERIM:d11-C"
      },
      {
        "text": "\\(8\\) edges",
        "correct": true,
        "feedback": "Correct. The square base has \\(4\\) edges and \\(4\\) sloping edges meet at the top, so \\(4 + 4 = 8\\) edges, the dashed ones included."
      }
    ],
    "backward": "Stage 8 8Gg.05, faces, edges and vertices of a prism or a pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:d11-A",
        "description": "Chose \\(4\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the four sloping edges that meet at the top and left out the \\(4\\) edges of the square base.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d11-B",
        "description": "Chose \\(5\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the solid lines and skipped the \\(3\\) dashed lines, which are edges hidden at the back, and \\(5 + 3 = 8\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d11-C",
        "description": "Chose \\(10\\) edges",
        "rootCause": "Area and Perimeter Confused — Added the \\(5\\) faces and the \\(5\\) vertices to get \\(10\\) and called it the edges, but F + \\(V\\) = E + \\(2\\), so E = \\(10 − 2 = 8\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A room is \\(8\\) m long, \\(5\\) m wide and \\(4\\) m high. Ignoring doors and windows, what is the total area of its four walls?",
    "options": [
      {
        "text": "\\(52\\) m²",
        "correct": false,
        "feedback": "Chose \\(52\\) m². Added the areas of only two walls, \\(8 × 4 = 32\\) and \\(5 × 4 = 20\\), \\(32 + 20 = 52\\), but a room has four walls with opposite walls equal. \\(2 × 52 = 104\\) m².",
        "misconceptionId": "G8-FACECOUNT:d12-A"
      },
      {
        "text": "\\(184\\) m²",
        "correct": false,
        "feedback": "Chose \\(184\\) m². Added the floor and the ceiling, \\(2 × 8 × 5 = 80\\), to the four walls, \\(104 + 80 = 184\\), but the question asks for the four walls only. The answer is \\(104\\) m².",
        "misconceptionId": "G8-WRONGQ:d12-B"
      },
      {
        "text": "\\(104\\) m²",
        "correct": true,
        "feedback": "Correct. The walls have areas \\(8 × 4 = 32\\) and \\(5 × 4 = 20\\), two of each, so the area is \\(2 × (32 + 20) = 104\\) m²."
      },
      {
        "text": "\\(128\\) m²",
        "correct": false,
        "feedback": "Chose \\(128\\) m². Used the \\(8\\) m wall for all four walls, \\(4 × 8 × 4 = 128\\), but the two shorter walls are only \\(5\\) m wide. They give \\(2 × 32 + 2 × 20 = 104\\) m².",
        "misconceptionId": "G8-FACECOUNT:d12-D"
      }
    ],
    "backward": "Stage 7 7Gg.07, the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:d12-A",
        "description": "Chose \\(52\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the areas of only two walls, \\(8 × 4 = 32\\) and \\(5 × 4 = 20\\), \\(32 + 20 = 52\\), but a room has four walls with opposite walls equal.",
        "remediation": "\\(2 × 52 = 104\\) m²."
      },
      {
        "misconceptionId": "G8-WRONGQ:d12-B",
        "description": "Chose \\(184\\) m²",
        "rootCause": "Wrong Value Reported — Added the floor and the ceiling, \\(2 × 8 × 5 = 80\\), to the four walls, \\(104 + 80 = 184\\), but the question asks for the four walls only.",
        "remediation": "The answer is \\(104\\) m²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d12-D",
        "description": "Chose \\(128\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Used the \\(8\\) m wall for all four walls, \\(4 × 8 × 4 = 128\\), but the two shorter walls are only \\(5\\) m wide.",
        "remediation": "They give \\(2 × 32 + 2 × 20 = 104\\) m²."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "Which line contains the first mistake? Working: Task: A learner finds the area of a trapezium with parallel sides \\(14\\) cm and \\(6\\) cm and height \\(8\\) cm. Line \\(1\\): The sum of the parallel sides is \\(14 × 6 = 84\\) cm. Line \\(2\\): Multiplying by the height gives \\(84 × 8 = 672\\) cm². Line \\(3\\): Halving gives \\(672 ÷ 2 = 336\\) cm². Line \\(4\\): So the area of the trapezium is \\(336\\) cm².",
    "options": [
      {
        "text": "Line \\(4\\) (So the area of the trapezium is \\(336\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the area of the trapezium is \\(336\\) cm²). Placed the mistake two lines late. Line \\(4\\) repeats the result of line \\(3\\), \\(336\\) cm², so it is true as printed and the error is already in line \\(1\\).",
        "misconceptionId": "G8-OTHER:d13-A"
      },
      {
        "text": "Line \\(2\\) (Multiplying by the height gives \\(84 × 8 = 672\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Multiplying by the height gives \\(84 × 8 = 672\\) cm²). Placed the mistake one line late. Line \\(2\\) follows from line \\(1\\) as printed, because \\(84 × 8 = 672\\), so the error is already in line \\(1\\).",
        "misconceptionId": "G8-VOLLAYER:d13-B"
      },
      {
        "text": "Line \\(3\\) (Halving gives \\(672 ÷ 2 = 336\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Halving gives \\(672 ÷ 2 = 336\\) cm²). Doubted the halving step, which belongs to the formula. Halving \\(672\\) does give \\(336\\), so line \\(3\\) is true as printed and the error is in line \\(1\\).",
        "misconceptionId": "G8-TRIHALF:d13-C"
      },
      {
        "text": "Line \\(1\\) (The sum of the parallel sides is \\(14 × 6 = 84\\) cm)",
        "correct": true,
        "feedback": "Correct. A sum is found by adding, \\(14 + 6 = 20\\) cm, and \\(14 × 6 = 84\\) is a product of the two sides. Line \\(1\\) is the first false line, and the area is \\(20 × 8 ÷ 2 = 80\\) cm²."
      }
    ],
    "backward": "Stage 8 8Gg.04, the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d13-A",
        "description": "Chose Line \\(4\\) (So the area of the trapezium is \\(336\\) cm²)",
        "rootCause": "Not Yet Grouped (Grade 8) — Placed the mistake two lines late.",
        "remediation": "Line \\(4\\) repeats the result of line \\(3\\), \\(336\\) cm², so it is true as printed and the error is already in line \\(1\\)."
      },
      {
        "misconceptionId": "G8-VOLLAYER:d13-B",
        "description": "Chose Line \\(2\\) (Multiplying by the height gives \\(84 × 8 = 672\\) cm²)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Placed the mistake one line late.",
        "remediation": "Line \\(2\\) follows from line \\(1\\) as printed, because \\(84 × 8 = 672\\), so the error is already in line \\(1\\)."
      },
      {
        "misconceptionId": "G8-TRIHALF:d13-C",
        "description": "Chose Line \\(3\\) (Halving gives \\(672 ÷ 2 = 336\\) cm²)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubted the halving step, which belongs to the formula.",
        "remediation": "Halving \\(672\\) does give \\(336\\), so line \\(3\\) is true as printed and the error is in line \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "Each cm² of a parallelogram-shaped stained-glass panel costs \\(4\\) rupees. The panel has base \\(13\\) cm, slanting side \\(9\\) cm and perpendicular height \\(7\\) cm. What is the cost of the panel, in rupees?",
    "options": [
      {
        "text": "\\(468\\)",
        "correct": false,
        "feedback": "Chose \\(468\\). Used the slanting side as the height, \\(13 × 9 = 117\\) cm², and then multiplied by the price, \\(117 × 4 = 468\\). The height is the perpendicular \\(7\\) cm, so the area is \\(13 × 7 = 91\\) cm² and the cost is \\(91 × 4 = 364\\) rupees.",
        "misconceptionId": "G8-SLANT:d14-A"
      },
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\). Found the area, \\(13 × 7 = 91\\) cm², and stopped, so the price per cm² was never used. The cost is \\(91 × 4 = 364\\) rupees.",
        "misconceptionId": "G8-INCOMPLETE:d14-B"
      },
      {
        "text": "\\(364\\)",
        "correct": true,
        "feedback": "Correct. The area is base times perpendicular height, \\(13 × 7 = 91\\) cm², and the slanting side is not used. The cost is \\(91 × 4 = 364\\) rupees."
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Added the base and the height, \\(13 + 7 = 20\\), before multiplying by the price, \\(20 × 4 = 80\\). The area comes from multiplying: \\(13 × 7 = 91\\) cm², and the cost is \\(91 × 4 = 364\\) rupees.",
        "misconceptionId": "G8-VOLLAYER:d14-D"
      }
    ],
    "backward": "Stage 8 8Gg.04, the area of a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SLANT:d14-A",
        "description": "Chose \\(468\\)",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the slanting side as the height, \\(13 × 9 = 117\\) cm², and then multiplied by the price, \\(117 × 4 = 468\\).",
        "remediation": "The height is the perpendicular \\(7\\) cm, so the area is \\(13 × 7 = 91\\) cm² and the cost is \\(91 × 4 = 364\\) rupees."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-B",
        "description": "Chose \\(91\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the area, \\(13 × 7 = 91\\) cm², and stopped, so the price per cm² was never used.",
        "remediation": "The cost is \\(91 × 4 = 364\\) rupees."
      },
      {
        "misconceptionId": "G8-VOLLAYER:d14-D",
        "description": "Chose \\(80\\)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the base and the height, \\(13 + 7 = 20\\), before multiplying by the price, \\(20 × 4 = 80\\).",
        "remediation": "The area comes from multiplying: \\(13 × 7 = 91\\) cm², and the cost is \\(91 × 4 = 364\\) rupees."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A plot is a rectangle \\(15\\) m by \\(8\\) m with a triangle on its \\(15\\) m side, and the triangle's perpendicular height is \\(6\\) m. Which line contains the first mistake? Line \\(1\\): Area of the rectangle = \\(15 × 8 = 120\\) m². Line \\(2\\): Area of the triangle = \\(15 × 6 = 90\\) m². Line \\(3\\): Area of the plot = \\(120 + 90 = 210\\) m². Line \\(4\\): Two such plots have area \\(2 × 210 = 420\\) m².",
    "options": [
      {
        "text": "Line \\(2\\) (= \\(90\\) m²)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) uses base times height, \\(15 × 6 = 90\\) m², as the triangle's area and forgets to halve it; the area is ½ × \\(15 × 6 = 45\\) m². Lines \\(3\\) and \\(4\\) follow correctly from \\(90\\) m²."
      },
      {
        "text": "Line \\(1\\) (= \\(120\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (= \\(120\\) m²). Re-did \\(15 × 8 = 120\\) m² and found it correct, so this line holds no mistake. The first mistake is Line \\(2\\), where the triangle's area was found as \\(15 × 6 = 90\\) m² without halving.",
        "misconceptionId": "G8-STEP:d15-B"
      },
      {
        "text": "Line \\(3\\) (= \\(210\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (= \\(210\\) m²). Took the addition \\(120 + 90 = 210\\) as the error, but that sum is correct for the two areas above it. The mistake came earlier, in Line \\(2\\), where \\(90\\) m² should have been ½ × \\(15 × 6 = 45\\) m².",
        "misconceptionId": "G8-OTHER:d15-C"
      },
      {
        "text": "Line \\(4\\) (= \\(420\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (= \\(420\\) m²). Took the doubling at the end, \\(2 × 210 = 420\\), as the error, but that step is correct for \\(210\\) m². The first mistake is in Line \\(2\\), where the triangle was not halved.",
        "misconceptionId": "G8-PRISMENDS:d15-D"
      }
    ],
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:d15-B",
        "description": "Chose Line \\(1\\) (= \\(120\\) m²)",
        "rootCause": "Error Location Misidentified — Re-did \\(15 × 8 = 120\\) m² and found it correct, so this line holds no mistake.",
        "remediation": "The first mistake is Line \\(2\\), where the triangle's area was found as \\(15 × 6 = 90\\) m² without halving."
      },
      {
        "misconceptionId": "G8-OTHER:d15-C",
        "description": "Chose Line \\(3\\) (= \\(210\\) m²)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the addition \\(120 + 90 = 210\\) as the error, but that sum is correct for the two areas above it.",
        "remediation": "The mistake came earlier, in Line \\(2\\), where \\(90\\) m² should have been ½ × \\(15 × 6 = 45\\) m²."
      },
      {
        "misconceptionId": "G8-PRISMENDS:d15-D",
        "description": "Chose Line \\(4\\) (= \\(420\\) m²)",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Took the doubling at the end, \\(2 × 210 = 420\\), as the error, but that step is correct for \\(210\\) m².",
        "remediation": "The first mistake is in Line \\(2\\), where the triangle was not halved."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "The distance round a circular tabletop is \\(24\\) pi cm. Leave your answer in terms of pi. What is the area of the tabletop?",
    "options": [
      {
        "text": "\\(12\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(12\\) pi cm². Found the radius, \\(24 ÷ 2 = 12\\), and multiplied pi by it once, forgetting to multiply by the radius again.",
        "misconceptionId": "G8-WORKBACK:d16-A"
      },
      {
        "text": "\\(144\\) pi cm²",
        "correct": true,
        "feedback": "Correct. The distance round is \\(2\\) × pi × radius, so the radius is \\(24 ÷ 2 = 12\\) cm, and the area is \\(12 × 12 = 144\\) pi cm²."
      },
      {
        "text": "\\(36\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(36\\) pi cm². Halved twice to get a radius of \\(24 ÷ 4 = 6\\), then squared it, \\(6 × 6 = 36\\), but the radius is \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G8-TRIHALF:d16-C"
      },
      {
        "text": "\\(576\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(576\\) pi cm². Used \\(24\\) as the radius, \\(24 × 24 = 576\\), instead of finding the radius \\(12\\) first.",
        "misconceptionId": "G8-WRONGOP:d16-D"
      }
    ],
    "backward": "Stage 9 Chapter 7, the area of a circle with pi stated.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d16-A",
        "description": "Chose \\(12\\) pi cm²",
        "rootCause": "Inverse Operation Not Used When Working Back — Found the radius, \\(24 ÷ 2 = 12\\), and multiplied pi by it once, forgetting to multiply by the radius again.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-TRIHALF:d16-C",
        "description": "Chose \\(36\\) pi cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved twice to get a radius of \\(24 ÷ 4 = 6\\), then squared it, \\(6 × 6 = 36\\), but the radius is \\(24 ÷ 2 = 12\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G8-WRONGOP:d16-D",
        "description": "Chose \\(576\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Used \\(24\\) as the radius, \\(24 × 24 = 576\\), instead of finding the radius \\(12\\) first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "A solid has \\(5\\) faces and \\(9\\) edges. How many vertices does the solid have, using Euler's relation?",
    "options": [
      {
        "text": "\\(2\\) vertices",
        "correct": false,
        "feedback": "Chose \\(2\\) vertices. Subtracted \\(2\\) instead of adding it, \\(9 − 5 − 2 = 2\\), but F + \\(V\\) = E + \\(2\\) gives \\(V\\) = E + \\(2\\) − F, so the \\(2\\) is added.",
        "misconceptionId": "G8-OPSWAP:d17-A"
      },
      {
        "text": "\\(4\\) vertices",
        "correct": false,
        "feedback": "Chose \\(4\\) vertices. Used F + \\(V\\) = E, so \\(V = 9 − 5 = 4\\), and left out the \\(2\\), but Euler's relation is F + \\(V\\) = E + \\(2\\).",
        "misconceptionId": "G8-INCOMPLETE:d17-B"
      },
      {
        "text": "\\(12\\) vertices",
        "correct": false,
        "feedback": "Chose \\(12\\) vertices. Added the faces and the edges, \\(5 + 9 = 14\\), and took off \\(2\\), as if F + E = \\(V + 2\\), but the relation pairs the faces with the vertices, so \\(V = 9 + 2 − 5 = 6\\).",
        "misconceptionId": "G8-AREAPERIM:d17-C"
      },
      {
        "text": "\\(6\\) vertices",
        "correct": true,
        "feedback": "Correct. F + \\(V\\) = E + \\(2\\) gives \\(5 + V = 9 + 2 = 11\\), so \\(V = 11 − 5 = 6\\) vertices."
      }
    ],
    "backward": "Stage 8 8Gg.05, Euler's formula for faces, edges and vertices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d17-A",
        "description": "Chose \\(2\\) vertices",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) instead of adding it, \\(9 − 5 − 2 = 2\\), but F + \\(V\\) = E + \\(2\\) gives \\(V\\) = E + \\(2\\) − F, so the \\(2\\) is added.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d17-B",
        "description": "Chose \\(4\\) vertices",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used F + \\(V\\) = E, so \\(V = 9 − 5 = 4\\), and left out the \\(2\\), but Euler's relation is F + \\(V\\) = E + \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d17-C",
        "description": "Chose \\(12\\) vertices",
        "rootCause": "Area and Perimeter Confused — Added the faces and the edges, \\(5 + 9 = 14\\), and took off \\(2\\), as if F + E = \\(V + 2\\), but the relation pairs the faces with the vertices, so \\(V = 9 + 2 − 5 = 6\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "The net in the figure folds into a closed box of volume \\(40\\) cm³. Its length and width are labelled, and \\(x\\) is the height of the box. What is the height \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 716.4 472\" width=\"716.4\" height=\"472\" role=\"img\" aria-label=\"A flat net made of 6 rectangles joined edge to edge. Row by row from the top: row 1 has 1 rectangle in column 2; row 2 has 4 rectangles in columns 1 to 4; row 3 has 1 rectangle in column 2. The top edge of the rectangle in row 2, column 2 is labelled 5 cm. The top edge of the rectangle in row 2, column 1 is labelled 4 cm. The left edge of the rectangle in row 2, column 1 is labelled x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"true\">\n<title>A flat net made of 6 rectangles joined edge to edge. Row by row from the top: row 1 has 1 rectangle in column 2; row 2 has 4 rectangles in columns 1 to 4; row 3 has 1 rectangle in column 2. The top edge of the rectangle in row 2, column 2 is labelled 5 cm. The top edge of the rectangle in row 2, column 1 is labelled 4 cm. The left edge of the rectangle in row 2, column 1 is labelled x. The figure is not drawn to scale.</title>\n<polygon class=\"face\" points=\"208.4,60 368.4,60 368.4,188 208.4,188\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"80.4,188 208.4,188 208.4,284 80.4,284\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"208.4,188 368.4,188 368.4,284 208.4,284\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"368.4,188 496.4,188 496.4,284 368.4,284\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"496.4,188 656.4,188 656.4,284 496.4,284\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"208.4,284 368.4,284 368.4,412 208.4,412\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"dim-label\" x=\"288.4\" y=\"198.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">5 cm</text>\n<text class=\"dim-label\" x=\"144.4\" y=\"173.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">4 cm</text>\n<text class=\"dim-label\" x=\"65.7\" y=\"236\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Divided the volume by the length only, \\(40 ÷ 5 = 8\\), but the width must be divided out as well. \\(40 ÷ (5 × 4) = 2\\) cm.",
        "misconceptionId": "G8-VOLSA:d18-A"
      },
      {
        "text": "\\(2\\) cm",
        "correct": true,
        "feedback": "Correct. The base measures \\(5\\) cm by \\(4\\) cm, so its area is \\(5 × 4 = 20\\) cm². Then \\(20 × x = 40\\), so \\(x = 40 ÷ 20 = 2\\) cm."
      },
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Added the two labelled edges, \\(5 + 4 = 9\\), and gave that as the height, but the height comes from the volume. \\(40 ÷ (5 × 4) = 2\\) cm.",
        "misconceptionId": "G8-SLANT:d18-C"
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Divided the volume by the width only, \\(40 ÷ 4 = 10\\), but the length must be divided out as well. \\(40 ÷ (5 × 4) = 2\\) cm.",
        "misconceptionId": "G8-VOLSA:d18-D"
      }
    ],
    "backward": "Stage 7 7Gg.07, the volume of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLSA:d18-A",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Volume and Surface Area Confused — Divided the volume by the length only, \\(40 ÷ 5 = 8\\), but the width must be divided out as well.",
        "remediation": "\\(40 ÷ (5 × 4) = 2\\) cm."
      },
      {
        "misconceptionId": "G8-SLANT:d18-C",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Added the two labelled edges, \\(5 + 4 = 9\\), and gave that as the height, but the height comes from the volume.",
        "remediation": "\\(40 ÷ (5 × 4) = 2\\) cm."
      },
      {
        "misconceptionId": "G8-VOLSA:d18-D",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Volume and Surface Area Confused — Divided the volume by the width only, \\(40 ÷ 4 = 10\\), but the length must be divided out as well.",
        "remediation": "\\(40 ÷ (5 × 4) = 2\\) cm."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "In trapezium PQRS with PQ ∥ SR, side PQ is \\(18\\) cm and SR is \\(6\\) cm shorter than PQ. The height is \\(10\\) cm. What is the area of the trapezium?",
    "options": [
      {
        "text": "\\(150\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(SR = 18 − 6 = 12\\) cm, so area = \\((18 + 12) × 10 ÷ 2 = 150\\) cm²."
      },
      {
        "text": "\\(120\\) cm²",
        "correct": false,
        "feedback": "Chose \\(120\\) cm². Took SR as \\(6\\) cm, the difference, instead of \\(18 − 6 = 12\\) cm, so \\((18 + 6) × 10 ÷ 2 = 120\\). SR is \\(6\\) cm shorter than PQ, so it is \\(12\\) cm and the area is \\((18 + 12) × 10 ÷ 2 = 150\\) cm².",
        "misconceptionId": "G8-WRONGOP:d19-B"
      },
      {
        "text": "\\(180\\) cm²",
        "correct": false,
        "feedback": "Chose \\(180\\) cm². Ignored the \\(6\\) cm and used PQ for both parallel sides, so \\((18 + 18) × 10 ÷ 2 = 180\\). SR is shorter, \\(12\\) cm, and the area is \\((18 + 12) × 10 ÷ 2 = 150\\) cm².",
        "misconceptionId": "G8-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(210\\) cm²",
        "correct": false,
        "feedback": "Chose \\(210\\) cm². Added the \\(6\\) cm to PQ instead of taking it away, so \\(SR = 24\\) and \\((18 + 24) × 10 ÷ 2 = 210\\). SR is shorter than PQ, so it is \\(12\\) cm and the area is \\(150\\) cm².",
        "misconceptionId": "G8-OPSWAP:d19-D"
      }
    ],
    "backward": "Stage 8 8Gg.04, the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d19-B",
        "description": "Chose \\(120\\) cm²",
        "rootCause": "Wrong Operation Substituted — Took SR as \\(6\\) cm, the difference, instead of \\(18 − 6 = 12\\) cm, so \\((18 + 6) × 10 ÷ 2 = 120\\).",
        "remediation": "SR is \\(6\\) cm shorter than PQ, so it is \\(12\\) cm and the area is \\((18 + 12) × 10 ÷ 2 = 150\\) cm²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d19-C",
        "description": "Chose \\(180\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the \\(6\\) cm and used PQ for both parallel sides, so \\((18 + 18) × 10 ÷ 2 = 180\\).",
        "remediation": "SR is shorter, \\(12\\) cm, and the area is \\((18 + 12) × 10 ÷ 2 = 150\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d19-D",
        "description": "Chose \\(210\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the \\(6\\) cm to PQ instead of taking it away, so \\(SR = 24\\) and \\((18 + 24) × 10 ÷ 2 = 210\\).",
        "remediation": "SR is shorter than PQ, so it is \\(12\\) cm and the area is \\(150\\) cm²."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "In kite ABCD, \\(BD = 10\\) cm cuts AC into \\(9\\) cm and \\(5\\) cm. The silk brocade costs \\(3\\) rupees for each cm² and is paid for with a \\(500\\)-rupee note. A learner works out the change. Which line contains the first mistake? Line \\(1\\): \\(AC = 9 + 5 = 14\\) cm. Line \\(2\\): Area = \\(14 × 10 = 140\\) cm². Line \\(3\\): Cost = \\(140 × 3 = 420\\) rupees. Line \\(4\\): Change = \\(500 − 420 = 80\\) rupees.",
    "options": [
      {
        "text": "Line \\(1\\) (\\(AC = 9 + 5 = 14\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(AC = 9 + 5 = 14\\) cm). Doubted the length of the whole diagonal, but \\(9 + 5 = 14\\) is correct because the two parts make up AC. The first wrong line comes later.",
        "misconceptionId": "G8-VOLLAYER:d20-A"
      },
      {
        "text": "Line \\(3\\) (Cost = \\(140 × 3 = 420\\) rupees)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Cost = \\(140 × 3 = 420\\) rupees). Blamed the cost step, one line late, but \\(140 × 3 = 420\\) is correct for the \\(140\\) cm² written in Line \\(2\\). The wrong area was already written in Line \\(2\\).",
        "misconceptionId": "G8-STEPCOUNT:d20-B"
      },
      {
        "text": "Line \\(2\\) (Area = \\(14 × 10 = 140\\) cm²)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) multiplies the diagonals without halving, but the area of a kite is half their product: \\(14 × 10 ÷ 2 = 70\\) cm². Lines \\(3\\) and \\(4\\) follow from Line \\(2\\), so Line \\(2\\) is the first mistake, and the true cost is \\(70 × 3 = 210\\) rupees."
      },
      {
        "text": "Line \\(4\\) (Change = \\(500 − 420 = 80\\) rupees)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Change = \\(500 − 420 = 80\\) rupees). Blamed the change, but \\(500 − 420 = 80\\) is subtracted correctly from the cost in Line \\(3\\). The error began earlier, in the area.",
        "misconceptionId": "G8-OTHER:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a kite from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:d20-A",
        "description": "Chose Line \\(1\\) (\\(AC = 9 + 5 = 14\\) cm)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Doubted the length of the whole diagonal, but \\(9 + 5 = 14\\) is correct because the two parts make up AC.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d20-B",
        "description": "Chose Line \\(3\\) (Cost = \\(140 × 3 = 420\\) rupees)",
        "rootCause": "Counting Pattern Step Misapplied — Blamed the cost step, one line late, but \\(140 × 3 = 420\\) is correct for the \\(140\\) cm² written in Line \\(2\\).",
        "remediation": "The wrong area was already written in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d20-D",
        "description": "Chose Line \\(4\\) (Change = \\(500 − 420 = 80\\) rupees)",
        "rootCause": "Not Yet Grouped (Grade 8) — Blamed the change, but \\(500 − 420 = 80\\) is subtracted correctly from the cost in Line \\(3\\).",
        "remediation": "The error began earlier, in the area."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "In the figure, a garden has a path of equal width all the way round it. Find the area of the path.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 720.0 512.0\" width=\"720.0\" height=\"512.0\" role=\"img\" aria-label=\"A rectangular garden 18 m by 10 m with a path 2 m wide all the way around it.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangular garden 18 m by 10 m with a path 2 m wide all the way around it.</title>\n<path class=\"shade\" d=\"M 74.0 438.0 L 646.0 438.0 L 646.0 74.0 L 74.0 74.0 L 74.0 438.0 Z M 126.0 386.0 L 594.0 386.0 L 594.0 126.0 L 126.0 126.0 L 126.0 386.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 438.0 L 646.0 438.0 L 646.0 74.0 L 74.0 74.0 L 74.0 438.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"inner\" d=\"M 126.0 386.0 L 594.0 386.0 L 594.0 126.0 L 126.0 126.0 L 126.0 386.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"none\"/>\n<line class=\"dim\" x1=\"126.0\" y1=\"412.0\" x2=\"594.0\" y2=\"412.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"126.0\" y1=\"408.0\" x2=\"126.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"594.0\" y1=\"408.0\" x2=\"594.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"360.0\" y=\"428.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18 m</text>\n<line class=\"dim\" x1=\"100.0\" y1=\"386.0\" x2=\"100.0\" y2=\"126.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"96.0\" y1=\"386.0\" x2=\"104.0\" y2=\"386.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"96.0\" y1=\"126.0\" x2=\"104.0\" y2=\"126.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"100.0\" y=\"260.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 m</text>\n<line class=\"dim\" x1=\"74.0\" y1=\"48.0\" x2=\"126.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"44.0\" x2=\"74.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"126.0\" y1=\"44.0\" x2=\"126.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"100.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(308\\) m²",
        "correct": false,
        "feedback": "Chose \\(308\\) m². Used the area of the whole outer rectangle, \\(22 × 14 = 308\\) m², and did not take away the garden inside it. The garden is \\(18 × 10 = 180\\) m², so the path is \\(308 − 180 = 128\\) m².",
        "misconceptionId": "G8-COMPOUND:d21-A"
      },
      {
        "text": "\\(112\\) m²",
        "correct": false,
        "feedback": "Chose \\(112\\) m². Multiplied the garden's perimeter by the path width, \\(2 × (18 + 10) × 2 = 112\\) m², which leaves out the four \\(2\\) m by \\(2\\) m corners. The corners add \\(4 × 2 × 2 = 16\\) m², so the path is \\(112 + 16 = 128\\) m².",
        "misconceptionId": "G8-AREAPERIM:d21-B"
      },
      {
        "text": "\\(60\\) m²",
        "correct": false,
        "feedback": "Chose \\(60\\) m². Added the path width once to each length, so the outer rectangle was \\(20\\) m by \\(12\\) m and the path was \\(20 × 12 − 18 × 10 = 60\\) m². The path lies on both sides, so each length grows by \\(2 × 2 = 4\\) m and the path is \\(22 × 14 − 180 = 128\\) m².",
        "misconceptionId": "G8-BASEHEIGHT:d21-C"
      },
      {
        "text": "\\(128\\) m²",
        "correct": true,
        "feedback": "Correct. The outer rectangle is \\((18 + 4) × (10 + 4) = 22 × 14 = 308\\) m² and the garden is \\(18 × 10 = 180\\) m², so the path is \\(308 − 180 = 128\\) m²."
      }
    ],
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPOUND:d21-A",
        "description": "Chose \\(308\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Used the area of the whole outer rectangle, \\(22 × 14 = 308\\) m², and did not take away the garden inside it.",
        "remediation": "The garden is \\(18 × 10 = 180\\) m², so the path is \\(308 − 180 = 128\\) m²."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d21-B",
        "description": "Chose \\(112\\) m²",
        "rootCause": "Area and Perimeter Confused — Multiplied the garden's perimeter by the path width, \\(2 × (18 + 10) × 2 = 112\\) m², which leaves out the four \\(2\\) m by \\(2\\) m corners.",
        "remediation": "The corners add \\(4 × 2 × 2 = 16\\) m², so the path is \\(112 + 16 = 128\\) m²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d21-C",
        "description": "Chose \\(60\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Added the path width once to each length, so the outer rectangle was \\(20\\) m by \\(12\\) m and the path was \\(20 × 12 − 18 × 10 = 60\\) m².",
        "remediation": "The path lies on both sides, so each length grows by \\(2 × 2 = 4\\) m and the path is \\(22 × 14 − 180 = 128\\) m²."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "The distance once round a circular fountain is \\(264\\) m. Take pi = \\(\\frac{22}{7}\\). What is the radius of the fountain?",
    "options": [
      {
        "text": "\\(12\\) m",
        "correct": false,
        "feedback": "Chose \\(12\\) m. Divided \\(264\\) by \\(22\\) only, \\(264 ÷ 22 = 12\\), and stopped before multiplying by \\(7\\) and halving.",
        "misconceptionId": "G8-TRIHALF:d22-A"
      },
      {
        "text": "\\(44\\) m",
        "correct": false,
        "feedback": "Chose \\(44\\) m. Replaced pi by \\(3\\) and divided by \\(2 × 3 = 6\\), \\(264 ÷ 6 = 44\\), though the stem says to take pi = \\(\\frac{22}{7}\\).",
        "misconceptionId": "G8-PIVALUE:d22-B"
      },
      {
        "text": "\\(42\\) m",
        "correct": true,
        "feedback": "Correct. The distance round is pi times the diameter, so the diameter is \\(264 × 7 ÷ 22 = 84\\) m and the radius is \\(84 ÷ 2 = 42\\) m."
      },
      {
        "text": "\\(84\\) m",
        "correct": false,
        "feedback": "Chose \\(84\\) m. Found the diameter, \\(264 × 7 ÷ 22 = 84\\), and gave it as the radius instead of halving it.",
        "misconceptionId": "G8-OPSWAP:d22-D"
      }
    ],
    "backward": "Stage 8 8Gg.02, the circumference of a circle from pi and the diameter, and the radius from it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d22-A",
        "description": "Chose \\(12\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided \\(264\\) by \\(22\\) only, \\(264 ÷ 22 = 12\\), and stopped before multiplying by \\(7\\) and halving.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G8-PIVALUE:d22-B",
        "description": "Chose \\(44\\) m",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Replaced pi by \\(3\\) and divided by \\(2 × 3 = 6\\), \\(264 ÷ 6 = 44\\), though the stem says to take pi = \\(\\frac{22}{7}\\).",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      },
      {
        "misconceptionId": "G8-OPSWAP:d22-D",
        "description": "Chose \\(84\\) m",
        "rootCause": "Wrong Operation Substituted — Found the diameter, \\(264 × 7 ÷ 22 = 84\\), and gave it as the radius instead of halving it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "Exactly one statement below is always true for each of these solids: cube, cuboid, triangular prism, pentagonal prism, square pyramid, triangular pyramid and pentagonal pyramid. Which one is it?",
    "options": [
      {
        "text": "Every pyramid has as many faces as vertices.",
        "correct": true,
        "feedback": "Correct. A pyramid on an \\(n\\)-sided base has \\(n + 1\\) faces, the base and \\(n\\) triangles, and \\(n + 1\\) vertices, the \\(n\\) base corners and the apex, so they are equal. Each other statement fails for a solid in the list."
      },
      {
        "text": "A solid with \\(5\\) faces is always a prism.",
        "correct": false,
        "feedback": "Chose A solid with \\(5\\) faces is always a prism. Thought of the triangular prism, but the square pyramid also has \\(5\\) faces and is not a prism, so the claim fails.",
        "misconceptionId": "G8-SOLIDPARTS:d23-B"
      },
      {
        "text": "Every prism has twice as many edges as faces.",
        "correct": false,
        "feedback": "Chose Every prism has twice as many edges as faces. Checked only the cube and the cuboid, where \\(12 = 2 × 6\\), but the triangular prism has \\(9\\) edges and \\(5\\) faces, and \\(2 × 5 = 10\\) is not \\(9\\).",
        "misconceptionId": "G8-SOLIDPARTS:d23-C"
      },
      {
        "text": "Every solid has an even number of edges.",
        "correct": false,
        "feedback": "Chose Every solid has an even number of edges. Checked the cube with \\(12\\) edges and the square pyramid with \\(8\\), both even, but the triangular prism has \\(9\\) edges, which is odd.",
        "misconceptionId": "G8-AREAPERIM:d23-D"
      }
    ],
    "backward": "Stage 8 8Gg.05, faces, edges and vertices of a prism or a pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:d23-B",
        "description": "Chose A solid with \\(5\\) faces is always a prism.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Thought of the triangular prism, but the square pyramid also has \\(5\\) faces and is not a prism, so the claim fails.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d23-C",
        "description": "Chose Every prism has twice as many edges as faces.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Checked only the cube and the cuboid, where \\(12 = 2 × 6\\), but the triangular prism has \\(9\\) edges and \\(5\\) faces, and \\(2 × 5 = 10\\) is not \\(9\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d23-D",
        "description": "Chose Every solid has an even number of edges.",
        "rootCause": "Area and Perimeter Confused — Checked the cube with \\(12\\) edges and the square pyramid with \\(8\\), both even, but the triangular prism has \\(9\\) edges, which is odd.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "Two identical cuboid tins together hold \\(660\\) cm³ of oil. Each tin is \\(6\\) cm long and \\(5\\) cm wide. What is the height of one tin?",
    "options": [
      {
        "text": "\\(22\\) cm",
        "correct": false,
        "feedback": "Chose \\(22\\) cm. Divided \\(660\\) by the base area, \\(660 ÷ 30 = 22\\), but \\(660\\) cm³ is the oil for two tins. One tin holds \\(330\\) cm³, so its height is \\(330 ÷ 30 = 11\\) cm.",
        "misconceptionId": "G8-PERIMEXPR:d24-A"
      },
      {
        "text": "\\(11\\) cm",
        "correct": true,
        "feedback": "Correct. One tin holds \\(660 ÷ 2 = 330\\) cm³. Its base area is \\(6 × 5 = 30\\) cm², so its height is \\(330 ÷ 30 = 11\\) cm."
      },
      {
        "text": "\\(55\\) cm",
        "correct": false,
        "feedback": "Chose \\(55\\) cm. Divided the volume of one tin by the length only, \\(330 ÷ 6 = 55\\), but the width must be divided out too. \\(330 ÷ (6 × 5) = 11\\) cm.",
        "misconceptionId": "G8-VOLSA:d24-C"
      },
      {
        "text": "\\(66\\) cm",
        "correct": false,
        "feedback": "Chose \\(66\\) cm. Divided the volume of one tin by the width only, \\(330 ÷ 5 = 66\\), but the length must be divided out too. \\(330 ÷ (6 × 5) = 11\\) cm.",
        "misconceptionId": "G8-VOLSA:d24-D"
      }
    ],
    "backward": "Stage 7 7Gg.07, the volume of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERIMEXPR:d24-A",
        "description": "Chose \\(22\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Divided \\(660\\) by the base area, \\(660 ÷ 30 = 22\\), but \\(660\\) cm³ is the oil for two tins.",
        "remediation": "One tin holds \\(330\\) cm³, so its height is \\(330 ÷ 30 = 11\\) cm."
      },
      {
        "misconceptionId": "G8-VOLSA:d24-C",
        "description": "Chose \\(55\\) cm",
        "rootCause": "Volume and Surface Area Confused — Divided the volume of one tin by the length only, \\(330 ÷ 6 = 55\\), but the width must be divided out too.",
        "remediation": "\\(330 ÷ (6 × 5) = 11\\) cm."
      },
      {
        "misconceptionId": "G8-VOLSA:d24-D",
        "description": "Chose \\(66\\) cm",
        "rootCause": "Volume and Surface Area Confused — Divided the volume of one tin by the width only, \\(330 ÷ 5 = 66\\), but the length must be divided out too.",
        "remediation": "\\(330 ÷ (6 × 5) = 11\\) cm."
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
    "question": "A right trapezium plot has parallel sides \\(27\\) m and \\(20\\) m. Its slanting side is \\(25\\) m. What is the distance between the parallel sides?",
    "options": [
      {
        "text": "\\(18\\) m",
        "correct": false,
        "feedback": "Chose \\(18\\) m. Subtracted the difference of the parallel sides from the slanting side, so \\(25 − 7 = 18\\). The slanting side is the hypotenuse, so the distance is the other leg, with \\(7\\) and \\(25\\) giving \\(24\\) m.",
        "misconceptionId": "G8-SLANT:r1-A"
      },
      {
        "text": "\\(24\\) m",
        "correct": true,
        "feedback": "Correct. The difference of the parallel sides is \\(27 − 20 = 7\\) m, and the triple \\(7\\), \\(24\\), \\(25\\) has hypotenuse \\(25\\) m, so the distance is \\(24\\) m."
      },
      {
        "text": "\\(25\\) m",
        "correct": false,
        "feedback": "Chose \\(25\\) m. Took the slanting side as the distance between the parallel sides. The slanting side is the longest side of the right triangle, so the distance is shorter, \\(24\\) m.",
        "misconceptionId": "G8-SLANT:r1-C"
      },
      {
        "text": "\\(32\\) m",
        "correct": false,
        "feedback": "Chose \\(32\\) m. Added the difference of the parallel sides to the slanting side, so \\(25 + 7 = 32\\). The distance is a leg of the right triangle and so is shorter than \\(25\\) m; it is \\(24\\) m.",
        "misconceptionId": "G8-SLANT:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the slanting side of a right trapezium by a whole-number triple.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SLANT:r1-A",
        "description": "Chose \\(18\\) m",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Subtracted the difference of the parallel sides from the slanting side, so \\(25 − 7 = 18\\).",
        "remediation": "The slanting side is the hypotenuse, so the distance is the other leg, with \\(7\\) and \\(25\\) giving \\(24\\) m."
      },
      {
        "misconceptionId": "G8-SLANT:r1-C",
        "description": "Chose \\(25\\) m",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Took the slanting side as the distance between the parallel sides.",
        "remediation": "The slanting side is the longest side of the right triangle, so the distance is shorter, \\(24\\) m."
      },
      {
        "misconceptionId": "G8-SLANT:r1-D",
        "description": "Chose \\(32\\) m",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Added the difference of the parallel sides to the slanting side, so \\(25 + 7 = 32\\).",
        "remediation": "The distance is a leg of the right triangle and so is shorter than \\(25\\) m; it is \\(24\\) m."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A field PQRS has a diagonal \\(PR = 14\\) m and an area of \\(140\\) m². The offset from Q to PR is \\(7\\) m. What is the offset from S to PR, on the other side of it?",
    "options": [
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. Doubled the area and divided by the diagonal, \\(140 × 2 ÷ 14 = 20\\), which is the sum of both offsets, and stopped there. The offset from S is the sum less the \\(7\\) m from Q: \\(20 − 7 = 13\\) m.",
        "misconceptionId": "G8-BASEHEIGHT:r2-A"
      },
      {
        "text": "\\(3\\) m",
        "correct": false,
        "feedback": "Chose \\(3\\) m. Divided the area by the diagonal without doubling it, \\(140 ÷ 14 = 10\\), and then subtracted \\(7\\). The area is half the diagonal times the sum of the offsets, so the sum is \\(20\\) and the offset is \\(20 − 7 = 13\\) m.",
        "misconceptionId": "G8-BASEHEIGHT:r2-B"
      },
      {
        "text": "\\(27\\) m",
        "correct": false,
        "feedback": "Chose \\(27\\) m. Added the known offset to the sum instead of taking it away, \\(20 + 7 = 27\\). The offset from S is \\(20 − 7 = 13\\) m.",
        "misconceptionId": "G8-OPSWAP:r2-C"
      },
      {
        "text": "\\(13\\) m",
        "correct": true,
        "feedback": "Correct. The area is half the diagonal times the sum of the offsets, so the offsets add up to \\(140 × 2 ÷ 14 = 20\\) m, and the offset from S is \\(20 − 7 = 13\\) m."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a quadrilateral from a diagonal and two offsets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:r2-A",
        "description": "Chose \\(20\\) m",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Doubled the area and divided by the diagonal, \\(140 × 2 ÷ 14 = 20\\), which is the sum of both offsets, and stopped there.",
        "remediation": "The offset from S is the sum less the \\(7\\) m from Q: \\(20 − 7 = 13\\) m."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:r2-B",
        "description": "Chose \\(3\\) m",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Divided the area by the diagonal without doubling it, \\(140 ÷ 14 = 10\\), and then subtracted \\(7\\).",
        "remediation": "The area is half the diagonal times the sum of the offsets, so the sum is \\(20\\) and the offset is \\(20 − 7 = 13\\) m."
      },
      {
        "misconceptionId": "G8-OPSWAP:r2-C",
        "description": "Chose \\(27\\) m",
        "rootCause": "Wrong Operation Substituted — Added the known offset to the sum instead of taking it away, \\(20 + 7 = 27\\).",
        "remediation": "The offset from S is \\(20 − 7 = 13\\) m."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "The figure shows the floor plan of a school verandah with right-angled corners. Tiles are laid over the whole floor. How many square metres of tiles are needed?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 616.0 486.0\" width=\"616.0\" height=\"486.0\" role=\"img\" aria-label=\"An L-shape from a rectangle 18 m wide and 13 m tall with a rectangle 11 m by 8 m cut from its top right corner.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An L-shape from a rectangle 18 m wide and 13 m tall with a rectangle 11 m by 8 m cut from its top right corner.</title>\n<path class=\"outline\" d=\"M 74.0 412.0 L 542.0 412.0 L 542.0 282.0 L 256.0 282.0 L 256.0 74.0 L 74.0 74.0 L 74.0 412.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"438.0\" x2=\"542.0\" y2=\"438.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"434.0\" x2=\"74.0\" y2=\"442.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"542.0\" y1=\"434.0\" x2=\"542.0\" y2=\"442.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"308.0\" y=\"454.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18 m</text>\n<line class=\"dim\" x1=\"48.0\" y1=\"412.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"412.0\" x2=\"52.0\" y2=\"412.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"48.0\" y=\"247.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13 m</text>\n<line class=\"dim\" x1=\"256.0\" y1=\"48.0\" x2=\"542.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"256.0\" y1=\"44.0\" x2=\"256.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"542.0\" y1=\"44.0\" x2=\"542.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"399.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11 m</text>\n<line class=\"dim\" x1=\"568.0\" y1=\"282.0\" x2=\"568.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"564.0\" y1=\"282.0\" x2=\"572.0\" y2=\"282.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"564.0\" y1=\"74.0\" x2=\"572.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"568.0\" y=\"182.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(90\\) m²",
        "correct": false,
        "feedback": "Chose \\(90\\) m². Found the bottom strip only, \\(18 × 5 = 90\\) m², and left out the upper piece. The upper piece adds \\(7 × 8 = 56\\) m², so the floor is \\(90 + 56 = 146\\) m².",
        "misconceptionId": "G8-INCOMPLETE:r3-A"
      },
      {
        "text": "\\(178\\) m²",
        "correct": false,
        "feedback": "Chose \\(178\\) m². Used the missing corner's width \\(11\\) m for the upper piece, so it became \\(11 × 8 = 88\\) m² and the floor \\(90 + 88 = 178\\) m². The upper piece is \\(18 − 11 = 7\\) m wide, so it is \\(7 × 8 = 56\\) m² and the floor is \\(90 + 56 = 146\\) m².",
        "misconceptionId": "G8-SOLIDPARTS:r3-B"
      },
      {
        "text": "\\(146\\) m²",
        "correct": true,
        "feedback": "Correct. The floor is a bottom strip \\(18 × 5 = 90\\) m² plus an upper piece \\(7 × 8 = 56\\) m², so it is \\(90 + 56 = 146\\) m². The bounding rectangle less the missing corner gives \\(18 × 13 − 11 × 8 = 234 − 88 = 146\\) m² as well."
      },
      {
        "text": "\\(88\\) m²",
        "correct": false,
        "feedback": "Chose \\(88\\) m². Found the area of the missing corner, \\(11 × 8 = 88\\) m², instead of the floor. The floor is the whole \\(18 × 13 = 234\\) m² less that corner, so it is \\(234 − 88 = 146\\) m².",
        "misconceptionId": "G8-SOLIDPARTS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of an L-shape found by splitting it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r3-A",
        "description": "Chose \\(90\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the bottom strip only, \\(18 × 5 = 90\\) m², and left out the upper piece.",
        "remediation": "The upper piece adds \\(7 × 8 = 56\\) m², so the floor is \\(90 + 56 = 146\\) m²."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r3-B",
        "description": "Chose \\(178\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Used the missing corner's width \\(11\\) m for the upper piece, so it became \\(11 × 8 = 88\\) m² and the floor \\(90 + 88 = 178\\) m².",
        "remediation": "The upper piece is \\(18 − 11 = 7\\) m wide, so it is \\(7 × 8 = 56\\) m² and the floor is \\(90 + 56 = 146\\) m²."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r3-D",
        "description": "Chose \\(88\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Found the area of the missing corner, \\(11 × 8 = 88\\) m², instead of the floor.",
        "remediation": "The floor is the whole \\(18 × 13 = 234\\) m² less that corner, so it is \\(234 − 88 = 146\\) m²."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "In the figure, a flat metal washer is \\(18\\) cm across, with a hole \\(6\\) cm across. How much metal does the shaded washer contain, in terms of pi?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"12\" data-kind=\"circle\" data-shade=\"ring\">\n<g transform=\"translate(0 0)\">\n<path class=\"shade\" fill-rule=\"evenodd\" fill=\"#bfdbfe\" d=\"M 22 130 A 108 108 0 1 0 238 130 A 108 108 0 1 0 22 130 Z M 94 130 A 36 36 0 1 0 166 130 A 36 36 0 1 0 94 130 Z\"/>\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"inner\" cx=\"130\" cy=\"130\" r=\"36\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"diameter\" x1=\"22\" y1=\"130\" x2=\"238\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-d\" x=\"58\" y=\"123\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">18 cm</text>\n<text class=\"lab-d_in\" x=\"130\" y=\"149\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">6 cm</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(72\\) pi cm²",
        "correct": true,
        "feedback": "Correct. The radii are \\(18 ÷ 2 = 9\\) and \\(6 ÷ 2 = 3\\), so the metal is \\(9 × 9 − 3 × 3 = 72\\) pi cm²."
      },
      {
        "text": "\\(78\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(78\\) pi cm². Squared only the outer radius, \\(9 × 9 = 81\\), and took away the inner radius \\(3\\) without squaring it, \\(81 − 3 = 78\\).",
        "misconceptionId": "G8-COMPOUND:r4-B"
      },
      {
        "text": "\\(81\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(81\\) pi cm². Gave the area of the whole disc, \\(9 × 9 = 81\\), and forgot to take away the hole.",
        "misconceptionId": "G8-RINGAREA:r4-C"
      },
      {
        "text": "\\(288\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(288\\) pi cm². Used the diameters \\(18\\) and \\(6\\) as radii, \\(18 × 18 = 324\\) and \\(6 × 6 = 36\\), so \\(324 − 36 = 288\\).",
        "misconceptionId": "G8-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a ring between two circles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPOUND:r4-B",
        "description": "Chose \\(78\\) pi cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Squared only the outer radius, \\(9 × 9 = 81\\), and took away the inner radius \\(3\\) without squaring it, \\(81 − 3 = 78\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G8-RINGAREA:r4-C",
        "description": "Chose \\(81\\) pi cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Gave the area of the whole disc, \\(9 × 9 = 81\\), and forgot to take away the hole.",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G8-OTHER:r4-D",
        "description": "Chose \\(288\\) pi cm²",
        "rootCause": "Not Yet Grouped (Grade 8) — Used the diameters \\(18\\) and \\(6\\) as radii, \\(18 × 18 = 324\\) and \\(6 × 6 = 36\\), so \\(324 − 36 = 288\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "A model is drawn in the figure. Counting the faces at the back as well as the ones you can see, how many faces does it have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 297.272 264.151\" width=\"297.272\" height=\"264.151\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"114.537\" x2=\"237.272\" y2=\"134.612\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"114.537\" x2=\"196.136\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"114.537\" x2=\"60\" y2=\"184.077\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"237.272\" y1=\"134.612\" x2=\"196.136\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"237.272\" y1=\"134.612\" x2=\"142.272\" y2=\"204.151\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"196.136\" y1=\"60\" x2=\"101.136\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"184.077\" x2=\"142.272\" y2=\"204.151\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"184.077\" x2=\"101.136\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"142.272\" y1=\"204.151\" x2=\"101.136\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) faces",
        "correct": false,
        "feedback": "Chose \\(3\\) faces. Counted only the three rectangular sides and left out the two triangular ends.",
        "misconceptionId": "G8-PRISMENDS:r5-A"
      },
      {
        "text": "\\(5\\) faces",
        "correct": true,
        "feedback": "Correct. The two triangular ends are \\(2\\) faces and the three rectangles are \\(3\\) more, so \\(2 + 3 = 5\\) faces, the hidden ones included."
      },
      {
        "text": "\\(6\\) faces",
        "correct": false,
        "feedback": "Chose \\(6\\) faces. Counted the corners of the prism, \\(3\\) at each end, \\(3 + 3 = 6\\), instead of its faces.",
        "misconceptionId": "G8-SOLIDPARTS:r5-C"
      },
      {
        "text": "\\(9\\) faces",
        "correct": false,
        "feedback": "Chose \\(9\\) faces. Counted the \\(9\\) edges of the prism instead of its faces, but a face is a flat surface that the edges bound.",
        "misconceptionId": "G8-SOLIDPARTS:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the parts of a drawn solid, the hidden ones included.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRISMENDS:r5-A",
        "description": "Chose \\(3\\) faces",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Counted only the three rectangular sides and left out the two triangular ends.",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r5-C",
        "description": "Chose \\(6\\) faces",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the corners of the prism, \\(3\\) at each end, \\(3 + 3 = 6\\), instead of its faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r5-D",
        "description": "Chose \\(9\\) faces",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the \\(9\\) edges of the prism instead of its faces, but a face is a flat surface that the edges bound.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A paper band covers the four side walls of a closed carton, whose base is \\(10\\) cm by \\(7\\) cm and whose height is \\(5\\) cm. What is the area of the band?",
    "options": [
      {
        "text": "\\(170\\) cm²",
        "correct": true,
        "feedback": "Correct. The distance round the carton is \\(2 × (10 + 7) = 34\\) cm, so the band has area \\(34 × 5 = 170\\) cm²."
      },
      {
        "text": "\\(85\\) cm²",
        "correct": false,
        "feedback": "Chose \\(85\\) cm². Multiplied the sum of the length and the width by the height, \\((10 + 7) × 5 = 85\\), but the band goes right round the carton, so both lengths and both widths are covered. \\(2 × 85 = 170\\) cm².",
        "misconceptionId": "G8-VOLLAYER:r6-B"
      },
      {
        "text": "\\(310\\) cm²",
        "correct": false,
        "feedback": "Chose \\(310\\) cm². Added the top and the bottom as well, \\(2 × (70 + 35 + 50) = 310\\), but the band covers the four sides only. \\(34 × 5 = 170\\) cm².",
        "misconceptionId": "G8-FACECOUNT:r6-C"
      },
      {
        "text": "\\(350\\) cm²",
        "correct": false,
        "feedback": "Chose \\(350\\) cm². Multiplied the three edges, \\(10 × 7 × 5 = 350\\), which is the volume in cm³ and not an area. The band has area \\(34 × 5 = 170\\) cm².",
        "misconceptionId": "G8-AREAPERIM:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of the four walls of a room.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:r6-B",
        "description": "Chose \\(85\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the sum of the length and the width by the height, \\((10 + 7) × 5 = 85\\), but the band goes right round the carton, so both lengths and both widths are covered.",
        "remediation": "\\(2 × 85 = 170\\) cm²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:r6-C",
        "description": "Chose \\(310\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the top and the bottom as well, \\(2 × (70 + 35 + 50) = 310\\), but the band covers the four sides only.",
        "remediation": "\\(34 × 5 = 170\\) cm²."
      },
      {
        "misconceptionId": "G8-AREAPERIM:r6-D",
        "description": "Chose \\(350\\) cm²",
        "rootCause": "Area and Perimeter Confused — Multiplied the three edges, \\(10 × 7 × 5 = 350\\), which is the volume in cm³ and not an area.",
        "remediation": "The band has area \\(34 × 5 = 170\\) cm²."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "Which line contains the first mistake? Working: Task: A trapezium has area \\(90\\) cm², height \\(6\\) cm and one parallel side of \\(10\\) cm. A learner finds the other parallel side. Line \\(1\\): Twice the area is \\(2 × 90 = 180\\) cm². Line \\(2\\): Dividing by the height gives \\(180 ÷ 6 = 30\\) cm. Line \\(3\\): The other side is \\(30 + 10 = 40\\) cm. Line \\(4\\): So the parallel sides are \\(10\\) cm and \\(40\\) cm.",
    "options": [
      {
        "text": "Line \\(1\\) (Twice the area is \\(2 × 90 = 180\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Twice the area is \\(2 × 90 = 180\\) cm²). Doubted doubling the area, taking it for a step not in the formula. The formula has a half, so doubling the area undoes it, and \\(2 × 90 = 180\\) makes line \\(1\\) true.",
        "misconceptionId": "G8-STEPCOUNT:r7-A"
      },
      {
        "text": "Line \\(2\\) (Dividing by the height gives \\(180 ÷ 6 = 30\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Dividing by the height gives \\(180 ÷ 6 = 30\\) cm). Doubted dividing by the height, which undoes the multiplication in the formula. Line \\(2\\) is true, because \\(180 ÷ 6 = 30\\) cm is the sum of the parallel sides.",
        "misconceptionId": "G8-VOLLAYER:r7-B"
      },
      {
        "text": "Line \\(4\\) (So the parallel sides are \\(10\\) cm and \\(40\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the parallel sides are \\(10\\) cm and \\(40\\) cm). Placed the mistake one line late. Line \\(4\\) follows from line \\(3\\) as printed, so the error is already in line \\(3\\), where the side is added instead of subtracted.",
        "misconceptionId": "G8-WRONGOP:r7-C"
      },
      {
        "text": "Line \\(3\\) (The other side is \\(30 + 10 = 40\\) cm)",
        "correct": true,
        "feedback": "Correct. The \\(30\\) cm is the sum of the two parallel sides, so the other side is found by subtracting the known side, \\(30 − 10 = 20\\) cm. Line \\(3\\) adds instead and is the first false line."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first mistake in a trapezium area chain.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:r7-A",
        "description": "Chose Line \\(1\\) (Twice the area is \\(2 × 90 = 180\\) cm²)",
        "rootCause": "Counting Pattern Step Misapplied — Doubted doubling the area, taking it for a step not in the formula.",
        "remediation": "The formula has a half, so doubling the area undoes it, and \\(2 × 90 = 180\\) makes line \\(1\\) true."
      },
      {
        "misconceptionId": "G8-VOLLAYER:r7-B",
        "description": "Chose Line \\(2\\) (Dividing by the height gives \\(180 ÷ 6 = 30\\) cm)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Doubted dividing by the height, which undoes the multiplication in the formula.",
        "remediation": "Line \\(2\\) is true, because \\(180 ÷ 6 = 30\\) cm is the sum of the parallel sides."
      },
      {
        "misconceptionId": "G8-WRONGOP:r7-C",
        "description": "Chose Line \\(4\\) (So the parallel sides are \\(10\\) cm and \\(40\\) cm)",
        "rootCause": "Wrong Operation Substituted — Placed the mistake one line late.",
        "remediation": "Line \\(4\\) follows from line \\(3\\) as printed, so the error is already in line \\(3\\), where the side is added instead of subtracted."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "Kite WXYZ has a diagonal \\(XZ = 12\\) cm, which cuts the other diagonal WY into \\(7\\) cm and \\(11\\) cm. A learner finds the area of the kite from two triangles. Which line contains the first mistake? Line \\(1\\): The diagonals cross at right angles, so \\(XZ = 12\\) cm is the base of two triangles. Line \\(2\\): The heights of the two triangles are \\(7\\) cm and \\(11\\) cm. Line \\(3\\): Triangle WXZ has area \\(12 × 7 ÷ 2 = 42\\) cm². Line \\(4\\): Triangle YXZ has area \\(12 × 11 = 132\\) cm².",
    "options": [
      {
        "text": "Line \\(1\\) (The diagonals cross at right angles, so \\(XZ = 12\\) cm is the base of two triangles)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The diagonals cross at right angles, so \\(XZ = 12\\) cm is the base of two triangles). Doubted that the diagonals of a kite cross at right angles, but they do, so XZ is the common base of the two triangles and Line \\(1\\) is correct. The first wrong line comes later.",
        "misconceptionId": "G8-BASEHEIGHT:r8-A"
      },
      {
        "text": "Line \\(2\\) (The heights of the two triangles are \\(7\\) cm and \\(11\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (The heights of the two triangles are \\(7\\) cm and \\(11\\) cm). Thought the two heights should both be half of WY, but XZ cuts WY into \\(7\\) cm and \\(11\\) cm, and these parts are the heights, so Line \\(2\\) is correct. The first wrong line comes later.",
        "misconceptionId": "G8-TRIHALF:r8-B"
      },
      {
        "text": "Line \\(4\\) (Triangle YXZ has area \\(12 × 11 = 132\\) cm²)",
        "correct": true,
        "feedback": "Correct. Line \\(4\\) leaves out the half: triangle YXZ has area \\(12 × 11 ÷ 2 = 66\\) cm², so the kite has area \\(42 + 66 = 108\\) cm². Lines \\(1\\) to \\(3\\) are correct, so Line \\(4\\) is the first mistake."
      },
      {
        "text": "Line \\(3\\) (Triangle WXZ has area \\(12 × 7 ÷ 2 = 42\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Triangle WXZ has area \\(12 × 7 ÷ 2 = 42\\) cm²). Doubted the halving in the triangle, but half of base times height is the area of a triangle, so \\(12 × 7 ÷ 2 = 42\\) is correct. The first wrong line comes later.",
        "misconceptionId": "G8-TRIHALF:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a kite from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:r8-A",
        "description": "Chose Line \\(1\\) (The diagonals cross at right angles, so \\(XZ = 12\\) cm is the base of two triangles)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Doubted that the diagonals of a kite cross at right angles, but they do, so XZ is the common base of the two triangles and Line \\(1\\) is correct.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-TRIHALF:r8-B",
        "description": "Chose Line \\(2\\) (The heights of the two triangles are \\(7\\) cm and \\(11\\) cm)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Thought the two heights should both be half of WY, but XZ cuts WY into \\(7\\) cm and \\(11\\) cm, and these parts are the heights, so Line \\(2\\) is correct.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-TRIHALF:r8-D",
        "description": "Chose Line \\(3\\) (Triangle WXZ has area \\(12 × 7 ÷ 2 = 42\\) cm²)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubted the halving in the triangle, but half of base times height is the area of a triangle, so \\(12 × 7 ÷ 2 = 42\\) is correct.",
        "remediation": "The first wrong line comes later."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A rectangular pond is \\(14\\) m by \\(10\\) m, and a path \\(2\\) m wide runs all the way round it. Which line contains the first mistake? Line \\(1\\): Outer rectangle = \\(18\\) m by \\(14\\) m. Line \\(2\\): Area of the pond = \\(14 × 10 = 140\\) m². Line \\(3\\): Area of the path = \\(18 × 14 − 140 = 112\\) m². Line \\(4\\): Paving the path at \\(5\\) rupees per m² costs \\(252 × 5 = 1\\,260\\) rupees.",
    "options": [
      {
        "text": "Line \\(1\\) (= \\(18\\) m by \\(14\\) m)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (= \\(18\\) m by \\(14\\) m). Wondered whether the path width should be added only once, which would give \\(16\\) m by \\(12\\) m. The path lies on both sides, so each length grows by \\(2 × 2 = 4\\) m, \\(14 + 4 = 18\\) and \\(10 + 4 = 14\\), and Line \\(1\\) is right. The first mistake is Line \\(4\\).",
        "misconceptionId": "G8-BASEHEIGHT:r9-A"
      },
      {
        "text": "Line \\(2\\) (= \\(140\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (= \\(140\\) m²). Wondered whether the pond's area should include the path. The pond alone is \\(14 × 10 = 140\\) m², so Line \\(2\\) is right. The first mistake is Line \\(4\\), where the cost was found from the outer area.",
        "misconceptionId": "G8-STEP:r9-B"
      },
      {
        "text": "Line \\(3\\) (= \\(112\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (= \\(112\\) m²). Wondered whether the path should be the outer area less the pond or the pond less the outer area. The path is the outer area less the pond, \\(252 − 140 = 112\\) m², so Line \\(3\\) is right. The first mistake is Line \\(4\\).",
        "misconceptionId": "G8-STEP:r9-C"
      },
      {
        "text": "Line \\(4\\) (= \\(1\\,260\\) rupees)",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) to \\(3\\) are right and the path is \\(112\\) m², but Line \\(4\\) prices the whole outer rectangle, \\(252\\) m², which includes the pond. The paving covers only the path, so the cost is \\(112 × 5 = 560\\) rupees."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in the working for a split shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:r9-A",
        "description": "Chose Line \\(1\\) (= \\(18\\) m by \\(14\\) m)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Wondered whether the path width should be added only once, which would give \\(16\\) m by \\(12\\) m.",
        "remediation": "The path lies on both sides, so each length grows by \\(2 × 2 = 4\\) m, \\(14 + 4 = 18\\) and \\(10 + 4 = 14\\), and Line \\(1\\) is right. The first mistake is Line \\(4\\)."
      },
      {
        "misconceptionId": "G8-STEP:r9-B",
        "description": "Chose Line \\(2\\) (= \\(140\\) m²)",
        "rootCause": "Error Location Misidentified — Wondered whether the pond's area should include the path.",
        "remediation": "The pond alone is \\(14 × 10 = 140\\) m², so Line \\(2\\) is right. The first mistake is Line \\(4\\), where the cost was found from the outer area."
      },
      {
        "misconceptionId": "G8-STEP:r9-C",
        "description": "Chose Line \\(3\\) (= \\(112\\) m²)",
        "rootCause": "Error Location Misidentified — Wondered whether the path should be the outer area less the pond or the pond less the outer area.",
        "remediation": "The path is the outer area less the pond, \\(252 − 140 = 112\\) m², so Line \\(3\\) is right. The first mistake is Line \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "The top of a round stool has area \\(225\\) pi cm². Its rim is to be edged with tape. How long is the tape, in terms of pi?",
    "options": [
      {
        "text": "\\(15\\) pi cm",
        "correct": false,
        "feedback": "Chose \\(15\\) pi cm. Multiplied pi by the radius, \\(15\\), for the length of tape, and left out the factor \\(2\\).",
        "misconceptionId": "G8-VOLLAYER:r10-A"
      },
      {
        "text": "\\(60\\) pi cm",
        "correct": false,
        "feedback": "Chose \\(60\\) pi cm. Doubled the diameter, \\(2 × 30 = 60\\), using the diameter \\(30\\) cm as the radius in \\(2\\) × pi × \\(r\\).",
        "misconceptionId": "G8-HAUNIT:r10-B"
      },
      {
        "text": "\\(30\\) pi cm",
        "correct": true,
        "feedback": "Correct. The radius times itself is \\(225\\), so the radius is \\(15\\) cm, and the distance round is \\(2 × 15 = 30\\) pi cm."
      },
      {
        "text": "\\(225\\) pi cm",
        "correct": false,
        "feedback": "Chose \\(225\\) pi cm. Gave the area's number as the length of tape without finding the radius first.",
        "misconceptionId": "G8-VOLLAYER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for moving between a circumference and an area in terms of pi.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:r10-A",
        "description": "Chose \\(15\\) pi cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied pi by the radius, \\(15\\), for the length of tape, and left out the factor \\(2\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G8-HAUNIT:r10-B",
        "description": "Chose \\(60\\) pi cm",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Doubled the diameter, \\(2 × 30 = 60\\), using the diameter \\(30\\) cm as the radius in \\(2\\) × pi × \\(r\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G8-VOLLAYER:r10-D",
        "description": "Chose \\(225\\) pi cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Gave the area's number as the length of tape without finding the radius first.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "Four claims are made about a set of solids: cube, cuboid, triangular prism, pentagonal prism, square pyramid, triangular pyramid and pentagonal pyramid. Which claim is true for every solid it describes?",
    "options": [
      {
        "text": "Every pyramid has more vertices than faces.",
        "correct": false,
        "feedback": "Chose Every pyramid has more vertices than faces. Counted the triangular faces only, \\(n\\), against the \\(n + 1\\) vertices, but the base is a face too, so a pyramid has \\(n + 1\\) faces as well.",
        "misconceptionId": "G8-SOLIDPARTS:r11-A"
      },
      {
        "text": "Every prism has a number of edges that is a multiple of \\(3\\).",
        "correct": true,
        "feedback": "Correct. A prism with an \\(n\\)-sided end has \\(3n\\) edges, which is a multiple of \\(3\\): \\(12\\), \\(12\\), \\(9\\) and \\(15\\) for the four prisms in the list. Each other statement fails for a solid in the list."
      },
      {
        "text": "Every prism has an odd number of vertices.",
        "correct": false,
        "feedback": "Chose Every prism has an odd number of vertices. Looked at the \\(5\\) vertices of the square pyramid and carried the odd count over to the prisms, but a prism has \\(2n\\) vertices, which is always even.",
        "misconceptionId": "G8-SOLIDPARTS:r11-C"
      },
      {
        "text": "Every solid has fewer faces than vertices.",
        "correct": false,
        "feedback": "Chose Every solid has fewer faces than vertices. Checked the cube, with \\(6\\) faces and \\(8\\) vertices, and decided it holds everywhere, but the square pyramid has \\(5\\) faces and \\(5\\) vertices.",
        "misconceptionId": "G8-SOLIDPARTS:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the statement that is always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:r11-A",
        "description": "Chose Every pyramid has more vertices than faces.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the triangular faces only, \\(n\\), against the \\(n + 1\\) vertices, but the base is a face too, so a pyramid has \\(n + 1\\) faces as well.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r11-C",
        "description": "Chose Every prism has an odd number of vertices.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Looked at the \\(5\\) vertices of the square pyramid and carried the odd count over to the prisms, but a prism has \\(2n\\) vertices, which is always even.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r11-D",
        "description": "Chose Every solid has fewer faces than vertices.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Checked the cube, with \\(6\\) faces and \\(8\\) vertices, and decided it holds everywhere, but the square pyramid has \\(5\\) faces and \\(5\\) vertices.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A cuboid water tank is \\(10\\) m long and \\(6\\) m wide. It is half full when it holds \\(240\\) m³ of water. What is the depth of the tank?",
    "options": [
      {
        "text": "\\(8\\) m",
        "correct": true,
        "feedback": "Correct. The full tank holds \\(2 × 240 = 480\\) m³. Its base area is \\(10 × 6 = 60\\) m², so the depth is \\(480 ÷ 60 = 8\\) m."
      },
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. Divided \\(240\\) by the base area, \\(240 ÷ 60 = 4\\), which is the depth of the water only, but the tank is half full. The full depth is \\(2 × 4 = 8\\) m.",
        "misconceptionId": "G8-VOLLAYER:r12-B"
      },
      {
        "text": "\\(30\\) m",
        "correct": false,
        "feedback": "Chose \\(30\\) m. Added the length and the width, \\(10 + 6 = 16\\), and divided the full volume by it, \\(480 ÷ 16 = 30\\), but the base area is the product \\(60\\) m². \\(480 ÷ 60 = 8\\) m.",
        "misconceptionId": "G8-VOLLAYER:r12-C"
      },
      {
        "text": "\\(48\\) m",
        "correct": false,
        "feedback": "Chose \\(48\\) m. Divided the full volume by the length only, \\(480 ÷ 10 = 48\\), but the width must be divided out too. \\(480 ÷ (10 × 6) = 8\\) m.",
        "misconceptionId": "G8-VOLLAYER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing edge from the volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:r12-B",
        "description": "Chose \\(4\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided \\(240\\) by the base area, \\(240 ÷ 60 = 4\\), which is the depth of the water only, but the tank is half full.",
        "remediation": "The full depth is \\(2 × 4 = 8\\) m."
      },
      {
        "misconceptionId": "G8-VOLLAYER:r12-C",
        "description": "Chose \\(30\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the length and the width, \\(10 + 6 = 16\\), and divided the full volume by it, \\(480 ÷ 16 = 30\\), but the base area is the product \\(60\\) m².",
        "remediation": "\\(480 ÷ 60 = 8\\) m."
      },
      {
        "misconceptionId": "G8-VOLLAYER:r12-D",
        "description": "Chose \\(48\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the full volume by the length only, \\(480 ÷ 10 = 48\\), but the width must be divided out too.",
        "remediation": "\\(480 ÷ (10 × 6) = 8\\) m."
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
  title: "Areas and Solids — Advanced Core",
  subtitle: "Grade 8 · Level 2 · Advanced Core",
  description: "Areas of trapeziums and other quadrilaterals, polygons and fields, circles, arcs and sectors, 3-D shapes drawn in 2-D, and nets and solids — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. A trapezium here is a quadrilateral with at least one pair of parallel sides, and its height is the distance between those sides, not the length of a slanting side. Areas are in cm² or m², and volumes in cm³ or m³. When a question needs pi it tells you the value to use. The sign ° means degrees, AB = 5 cm means the length of side AB is 5 cm, AB ∥ CD means AB and CD are parallel, and ml means millilitres. You do not need a calculator, and you may not use one. Some questions show a figure: read it carefully. A figure is drawn exactly unless the question says it is not drawn to scale.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
