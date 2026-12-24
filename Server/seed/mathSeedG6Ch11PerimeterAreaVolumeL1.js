// Perimeter, Area and Volume — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-perimeter-area-volume-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch11PerimeterAreaVolumeL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-11-perimeter-area-volume";
const CHAPTER_NAME = "Perimeter, Area and Volume";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Perimeter and area of rectilinear shapes",
  "C2": "Units of area and hectares",
  "C3": "Area of a triangle and compound shapes",
  "C4": "3D shapes, views and nets",
  "C5": "Volume and surface area of cubes and cuboids",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A triangle has sides \\(5\\) cm, \\(6\\) cm and \\(7\\) cm. Find its perimeter.",
    "options": [
      {
        "text": "\\(11\\) cm",
        "correct": false,
        "feedback": "Chose \\(11\\) cm. Added only the first two sides, \\(5 + 6 = 11\\), and stopped before the third one. The perimeter goes all the way round: \\(5 + 6 + 7 = 18\\), so \\(18\\) cm.",
        "misconceptionId": "G6-VOLLAYER:w1-A"
      },
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Multiplied two of the sides, \\(5 × 6 = 30\\), as if finding an area, but a perimeter is a length round the edge. \\(5 + 6 + 7 = 18\\), so \\(18\\) cm.",
        "misconceptionId": "G6-AREAPERIM:w1-B"
      },
      {
        "text": "\\(18\\) cm",
        "correct": true,
        "feedback": "Correct. The perimeter is the distance round the shape: \\(5 + 6 + 7 = 18\\), so \\(18\\) cm."
      },
      {
        "text": "\\(23\\) cm",
        "correct": false,
        "feedback": "Chose \\(23\\) cm. Counted the \\(5\\) cm side twice, \\(5 + 5 + 6 + 7 = 23\\), giving the triangle a fourth side. A triangle has \\(3\\) sides: \\(5 + 6 + 7 = 18\\), so \\(18\\) cm.",
        "misconceptionId": "G6-AREAPERIM:w1-D"
      }
    ],
    "retryHint": "Start at one corner and go once round the shape, writing down each side as you pass it.",
    "backward": "Chapter 10 of this grade, the sides of a polygon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLLAYER:w1-A",
        "description": "Chose \\(11\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added only the first two sides, \\(5 + 6 = 11\\), and stopped before the third one.",
        "remediation": "The perimeter goes all the way round: \\(5 + 6 + 7 = 18\\), so \\(18\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w1-B",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Area and Perimeter Confused — Multiplied two of the sides, \\(5 × 6 = 30\\), as if finding an area, but a perimeter is a length round the edge.",
        "remediation": "\\(5 + 6 + 7 = 18\\), so \\(18\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w1-D",
        "description": "Chose \\(23\\) cm",
        "rootCause": "Area and Perimeter Confused — Counted the \\(5\\) cm side twice, \\(5 + 5 + 6 + 7 = 23\\), giving the triangle a fourth side.",
        "remediation": "A triangle has \\(3\\) sides: \\(5 + 6 + 7 = 18\\), so \\(18\\) cm."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A chalk box is a cuboid. How many vertices does it have?",
    "options": [
      {
        "text": "\\(6\\) vertices",
        "correct": false,
        "feedback": "Chose \\(6\\) vertices. Counted the faces instead of the corners: the box has \\(6\\) flat faces, but a vertex is a corner where edges meet.",
        "misconceptionId": "G6-SOLIDPARTS:w2-A"
      },
      {
        "text": "\\(8\\) vertices",
        "correct": true,
        "feedback": "Correct. A vertex is a corner. The top face has \\(4\\) corners and the bottom face has \\(4\\) more: \\(4 + 4 = 8\\), so \\(8\\) vertices."
      },
      {
        "text": "\\(12\\) vertices",
        "correct": false,
        "feedback": "Chose \\(12\\) vertices. Counted the edges, the lines where two faces meet, instead of the corners where those lines meet; the box has \\(4\\) corners on top and \\(4\\) below.",
        "misconceptionId": "G6-AREAPERIM:w2-C"
      },
      {
        "text": "\\(4\\) vertices",
        "correct": false,
        "feedback": "Chose \\(4\\) vertices. Counted only the corners of the top face, the ones seen from above; the bottom face has \\(4\\) more corners, so \\(4 + 4 = 8\\).",
        "misconceptionId": "G6-SOLIDPARTS:w2-D"
      }
    ],
    "retryHint": "Count the corners round the top face, then the corners round the bottom face.",
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:w2-A",
        "description": "Chose \\(6\\) vertices",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the faces instead of the corners: the box has \\(6\\) flat faces, but a vertex is a corner where edges meet.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w2-C",
        "description": "Chose \\(12\\) vertices",
        "rootCause": "Area and Perimeter Confused — Counted the edges, the lines where two faces meet, instead of the corners where those lines meet; the box has \\(4\\) corners on top and \\(4\\) below.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:w2-D",
        "description": "Chose \\(4\\) vertices",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the corners of the top face, the ones seen from above; the bottom face has \\(4\\) more corners, so \\(4 + 4 = 8\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "A card is \\(20\\) mm by \\(30\\) mm. Find its area in mm².",
    "options": [
      {
        "text": "\\(600\\) mm²",
        "correct": true,
        "feedback": "Correct. The card holds \\(20\\) rows of \\(30\\) squares of \\(1\\) mm², and \\(20 × 30 = 600\\), so its area is \\(600\\) mm²."
      },
      {
        "text": "\\(100\\) mm²",
        "correct": false,
        "feedback": "Chose \\(100\\) mm². Added all four sides, \\(20 + 30 = 50\\) and \\(2 × 50 = 100\\), which is the perimeter, the distance round the card, not the space inside it. The area is \\(20 × 30 = 600\\), so \\(600\\) mm².",
        "misconceptionId": "G6-AREAPERIM:w3-B"
      },
      {
        "text": "\\(50\\) mm²",
        "correct": false,
        "feedback": "Chose \\(50\\) mm². Added the two sides, \\(20 + 30 = 50\\), where the area needs the rows multiplied by the squares in each row. \\(20 × 30 = 600\\), so \\(600\\) mm².",
        "misconceptionId": "G6-AREAPERIM:w3-C"
      },
      {
        "text": "\\(30\\) mm²",
        "correct": false,
        "feedback": "Chose \\(30\\) mm². Counted only one row of \\(1\\) mm squares along the \\(30\\) mm side and stopped there. There are \\(20\\) such rows, and \\(20 × 30 = 600\\), so \\(600\\) mm².",
        "misconceptionId": "G6-VOLLAYER:w3-D"
      }
    ],
    "retryHint": "Count how many \\(1\\) mm squares fit along each side, then think how many rows there are.",
    "backward": "New in this chapter; no Stage 6 source covers units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:w3-B",
        "description": "Chose \\(100\\) mm²",
        "rootCause": "Area and Perimeter Confused — Added all four sides, \\(20 + 30 = 50\\) and \\(2 × 50 = 100\\), which is the perimeter, the distance round the card, not the space inside it.",
        "remediation": "The area is \\(20 × 30 = 600\\), so \\(600\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w3-C",
        "description": "Chose \\(50\\) mm²",
        "rootCause": "Area and Perimeter Confused — Added the two sides, \\(20 + 30 = 50\\), where the area needs the rows multiplied by the squares in each row.",
        "remediation": "\\(20 × 30 = 600\\), so \\(600\\) mm²."
      },
      {
        "misconceptionId": "G6-VOLLAYER:w3-D",
        "description": "Chose \\(30\\) mm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted only one row of \\(1\\) mm squares along the \\(30\\) mm side and stopped there.",
        "remediation": "There are \\(20\\) such rows, and \\(20 × 30 = 600\\), so \\(600\\) mm²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A tray holds \\(5\\) rows of \\(4\\) cubes of \\(1\\) cm³. Total volume?",
    "options": [
      {
        "text": "\\(9\\) cm³",
        "correct": false,
        "feedback": "Chose \\(9\\) cm³. Added the number of rows and the cubes in a row, \\(5 + 4 = 9\\), which counts only one row and one column; every row holds \\(4\\) cubes, and \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-VOLLAYER:w4-A"
      },
      {
        "text": "\\(14\\) cm³",
        "correct": false,
        "feedback": "Chose \\(14\\) cm³. Counted only the cubes around the edge of the tray, \\(4 + 4 + 3 + 3 = 14\\), and missed the \\(6\\) cubes in the middle; \\(14 + 6 = 20\\).",
        "misconceptionId": "G6-AREAPERIM:w4-B"
      },
      {
        "text": "\\(18\\) cm³",
        "correct": false,
        "feedback": "Chose \\(18\\) cm³. Went round the outside of the tray in cube lengths, \\(5 + 4 + 5 + 4 = 18\\), which is its perimeter, not a count of cubes; the tray holds \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-AREAPERIM:w4-C"
      },
      {
        "text": "\\(20\\) cm³",
        "correct": true,
        "feedback": "Correct. \\(5\\) rows of \\(4\\) cubes is \\(5 × 4 = 20\\) cubes, and each cube is \\(1\\) cm³, so the volume is \\(20\\) cm³."
      }
    ],
    "retryHint": "Count the cubes in one row, then count how many rows there are.",
    "backward": "New in this chapter; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLLAYER:w4-A",
        "description": "Chose \\(9\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the number of rows and the cubes in a row, \\(5 + 4 = 9\\), which counts only one row and one column; every row holds \\(4\\) cubes, and \\(5 × 4 = 20\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w4-B",
        "description": "Chose \\(14\\) cm³",
        "rootCause": "Area and Perimeter Confused — Counted only the cubes around the edge of the tray, \\(4 + 4 + 3 + 3 = 14\\), and missed the \\(6\\) cubes in the middle; \\(14 + 6 = 20\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w4-C",
        "description": "Chose \\(18\\) cm³",
        "rootCause": "Area and Perimeter Confused — Went round the outside of the tray in cube lengths, \\(5 + 4 + 5 + 4 = 18\\), which is its perimeter, not a count of cubes; the tray holds \\(5 × 4 = 20\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A rectangle is \\(11\\) cm by \\(7\\) cm. Find its area.",
    "options": [
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Added the two sides, \\(11 + 7 = 18\\), which counts no squares; \\(7\\) rows of \\(11\\) squares make \\(11 × 7 = 77\\).",
        "misconceptionId": "G6-AREAPERIM:w5-A"
      },
      {
        "text": "\\(77\\) cm²",
        "correct": true,
        "feedback": "Correct. Each of the \\(7\\) rows holds \\(11\\) squares of \\(1\\) cm², so \\(11 × 7 = 77\\), and the area is \\(77\\) cm²."
      },
      {
        "text": "\\(36\\) cm²",
        "correct": false,
        "feedback": "Chose \\(36\\) cm². Went round the edge, \\(11 + 7 = 18\\) and \\(2 × 18 = 36\\), which is the perimeter in cm; the squares inside number \\(11 × 7 = 77\\).",
        "misconceptionId": "G6-AREAPERIM:w5-C"
      },
      {
        "text": "\\(70\\) cm²",
        "correct": false,
        "feedback": "Chose \\(70\\) cm². Counted \\(10\\) squares in each row, \\(10 × 7 = 70\\), one short of the \\(11\\) cm length; each row holds \\(11\\), so \\(11 × 7 = 77\\).",
        "misconceptionId": "G6-COUNT:w5-D"
      }
    ],
    "retryHint": "Imagine the rectangle filled with \\(1\\) cm squares: count the rows, and the squares in one row.",
    "backward": "Rectangles are from Chapter 10 of this grade; counting a rectangle's unit squares by rows is from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:w5-A",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the two sides, \\(11 + 7 = 18\\), which counts no squares; \\(7\\) rows of \\(11\\) squares make \\(11 × 7 = 77\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w5-C",
        "description": "Chose \\(36\\) cm²",
        "rootCause": "Area and Perimeter Confused — Went round the edge, \\(11 + 7 = 18\\) and \\(2 × 18 = 36\\), which is the perimeter in cm; the squares inside number \\(11 × 7 = 77\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-COUNT:w5-D",
        "description": "Chose \\(70\\) cm²",
        "rootCause": "Counting Off-By-One — Counted \\(10\\) squares in each row, \\(10 × 7 = 70\\), one short of the \\(11\\) cm length; each row holds \\(11\\), so \\(11 × 7 = 77\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A cuboid has \\(3\\) layers of eight \\(1\\) cm³ cubes. Find its volume.",
    "options": [
      {
        "text": "\\(11\\) cm³",
        "correct": false,
        "feedback": "Chose \\(11\\) cm³. Added the cubes in a layer to the number of layers, \\(8 + 3 = 11\\), but each of the \\(3\\) layers holds \\(8\\) cubes, so there are \\(8 + 8 + 8 = 24\\) cubes.",
        "misconceptionId": "G6-COMPOUND:w6-A"
      },
      {
        "text": "\\(8\\) cm³",
        "correct": false,
        "feedback": "Chose \\(8\\) cm³. Counted the cubes in one layer only and stopped, but the cuboid has \\(3\\) such layers, so \\(8 × 3 = 24\\) cubes, which is \\(24\\) cm³.",
        "misconceptionId": "G6-VOLLAYER:w6-B"
      },
      {
        "text": "\\(24\\) cm³",
        "correct": true,
        "feedback": "Correct. Each layer holds \\(8\\) cubes of \\(1\\) cm³ and there are \\(3\\) layers, so \\(8 × 3 = 24\\) cubes and the volume is \\(24\\) cm³."
      },
      {
        "text": "\\(16\\) cm³",
        "correct": false,
        "feedback": "Chose \\(16\\) cm³. Counted only the top and bottom layers, \\(8 + 8 = 16\\), and missed the middle layer, so the count is \\(8 + 8 + 8 = 24\\) cubes.",
        "misconceptionId": "G6-FACECOUNT:w6-D"
      }
    ],
    "retryHint": "Count the cubes in one layer first, then think how many such layers are stacked.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPOUND:w6-A",
        "description": "Chose \\(11\\) cm³",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the cubes in a layer to the number of layers, \\(8 + 3 = 11\\), but each of the \\(3\\) layers holds \\(8\\) cubes, so there are \\(8 + 8 + 8 = 24\\) cubes.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G6-VOLLAYER:w6-B",
        "description": "Chose \\(8\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted the cubes in one layer only and stopped, but the cuboid has \\(3\\) such layers, so \\(8 × 3 = 24\\) cubes, which is \\(24\\) cm³.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-FACECOUNT:w6-D",
        "description": "Chose \\(16\\) cm³",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only the top and bottom layers, \\(8 + 8 = 16\\), and missed the middle layer, so the count is \\(8 + 8 + 8 = 24\\) cubes.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "How many \\(1\\) m² tiles cover a floor \\(5\\) m by \\(4\\) m?",
    "options": [
      {
        "text": "\\(18\\) tiles",
        "correct": false,
        "feedback": "Chose \\(18\\) tiles. Went round the edge of the floor, \\(5 + 4 = 9\\) and \\(2 × 9 = 18\\), which is its perimeter in metres, not the number of tiles on it. There are \\(4\\) rows of \\(5\\) tiles: \\(5 × 4 = 20\\), so \\(20\\) tiles.",
        "misconceptionId": "G6-WRONGQ:w7-A"
      },
      {
        "text": "\\(14\\) tiles",
        "correct": false,
        "feedback": "Chose \\(14\\) tiles. Counted only the tiles touching the edge of the floor, \\(5 + 5 + 2 + 2 = 14\\), and left out the tiles in the middle. All \\(4\\) rows of \\(5\\) count: \\(5 × 4 = 20\\), so \\(20\\) tiles.",
        "misconceptionId": "G6-AREAPERIM:w7-B"
      },
      {
        "text": "\\(9\\) tiles",
        "correct": false,
        "feedback": "Chose \\(9\\) tiles. Added the length and the width, \\(5 + 4 = 9\\), which counts one row and one column, not the whole floor. There are \\(4\\) rows of \\(5\\): \\(5 × 4 = 20\\), so \\(20\\) tiles.",
        "misconceptionId": "G6-VOLLAYER:w7-C"
      },
      {
        "text": "\\(20\\) tiles",
        "correct": true,
        "feedback": "Correct. Each tile covers \\(1\\) m², and the floor holds \\(4\\) rows of \\(5\\) tiles: \\(5 × 4 = 20\\), so \\(20\\) tiles."
      }
    ],
    "retryHint": "Picture the floor as rows of tiles; count the tiles in one row, then count the rows.",
    "backward": "6Ma1, area by counting unit squares, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:w7-A",
        "description": "Chose \\(18\\) tiles",
        "rootCause": "Wrong Value Reported — Went round the edge of the floor, \\(5 + 4 = 9\\) and \\(2 × 9 = 18\\), which is its perimeter in metres, not the number of tiles on it.",
        "remediation": "There are \\(4\\) rows of \\(5\\) tiles: \\(5 × 4 = 20\\), so \\(20\\) tiles."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w7-B",
        "description": "Chose \\(14\\) tiles",
        "rootCause": "Area and Perimeter Confused — Counted only the tiles touching the edge of the floor, \\(5 + 5 + 2 + 2 = 14\\), and left out the tiles in the middle.",
        "remediation": "All \\(4\\) rows of \\(5\\) count: \\(5 × 4 = 20\\), so \\(20\\) tiles."
      },
      {
        "misconceptionId": "G6-VOLLAYER:w7-C",
        "description": "Chose \\(9\\) tiles",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the length and the width, \\(5 + 4 = 9\\), which counts one row and one column, not the whole floor.",
        "remediation": "There are \\(4\\) rows of \\(5\\): \\(5 × 4 = 20\\), so \\(20\\) tiles."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A candle is a cylinder. How many flat faces does it have?",
    "options": [
      {
        "text": "\\(2\\) flat faces",
        "correct": true,
        "feedback": "Correct. The top and the bottom of the candle are flat, and the side is curved: \\(1 + 1 = 2\\), so \\(2\\) flat faces."
      },
      {
        "text": "\\(3\\) flat faces",
        "correct": false,
        "feedback": "Chose \\(3\\) flat faces. Counted the curved side as a flat face: it bends round the candle, so it is a curved face, and only the ends are flat.",
        "misconceptionId": "G6-SOLIDPARTS:w8-B"
      },
      {
        "text": "\\(1\\) flat face",
        "correct": false,
        "feedback": "Chose \\(1\\) flat face. Counted only the top face, the one seen when the candle stands up; the face it stands on is flat too.",
        "misconceptionId": "G6-COUNT:w8-C"
      },
      {
        "text": "\\(0\\) flat faces",
        "correct": false,
        "feedback": "Chose \\(0\\) flat faces. Treated the whole candle as curved, like a ball; a ball has no flat face, but a candle has a flat end at the top and at the bottom.",
        "misconceptionId": "G6-SOLIDPARTS:w8-D"
      }
    ],
    "retryHint": "Run a finger over the candle and count only the parts that are flat, not the round side.",
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:w8-B",
        "description": "Chose \\(3\\) flat faces",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the curved side as a flat face: it bends round the candle, so it is a curved face, and only the ends are flat.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-COUNT:w8-C",
        "description": "Chose \\(1\\) flat face",
        "rootCause": "Counting Off-By-One — Counted only the top face, the one seen when the candle stands up; the face it stands on is flat too.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:w8-D",
        "description": "Chose \\(0\\) flat faces",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Treated the whole candle as curved, like a ball; a ball has no flat face, but a candle has a flat end at the top and at the bottom.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A photo frame is \\(9\\) cm by \\(5\\) cm. Find its perimeter.",
    "options": [
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Added one length and one width, \\(9 + 5 = 14\\), which goes only half way round the frame. The other two sides count too: \\(9 + 5 = 14\\) and \\(2 × 14 = 28\\), so \\(28\\) cm.",
        "misconceptionId": "G6-AREAUNIT:d1-A"
      },
      {
        "text": "\\(28\\) cm",
        "correct": true,
        "feedback": "Correct. A rectangle has two lengths and two widths: \\(9 + 5 = 14\\) and \\(2 × 14 = 28\\), so the perimeter is \\(28\\) cm."
      },
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Doubled the length alone, \\(9 + 9 = 18\\), and left out both \\(5\\) cm widths of the frame. All four sides count: \\(9 + 9 + 5 + 5 = 28\\), so \\(28\\) cm.",
        "misconceptionId": "G6-VOLLAYER:d1-C"
      },
      {
        "text": "\\(23\\) cm",
        "correct": false,
        "feedback": "Chose \\(23\\) cm. Left out one \\(5\\) cm side, \\(9 + 9 + 5 = 23\\), so only three sides were added. All four sides count: \\(9 + 9 + 5 + 5 = 28\\), so \\(28\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d1-D"
      }
    ],
    "backward": "6Ma1, the perimeter of a rectangle, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d1-A",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added one length and one width, \\(9 + 5 = 14\\), which goes only half way round the frame.",
        "remediation": "The other two sides count too: \\(9 + 5 = 14\\) and \\(2 × 14 = 28\\), so \\(28\\) cm."
      },
      {
        "misconceptionId": "G6-VOLLAYER:d1-C",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Doubled the length alone, \\(9 + 9 = 18\\), and left out both \\(5\\) cm widths of the frame.",
        "remediation": "All four sides count: \\(9 + 9 + 5 + 5 = 28\\), so \\(28\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d1-D",
        "description": "Chose \\(23\\) cm",
        "rootCause": "Area and Perimeter Confused — Left out one \\(5\\) cm side, \\(9 + 9 + 5 = 23\\), so only three sides were added.",
        "remediation": "All four sides count: \\(9 + 9 + 5 + 5 = 28\\), so \\(28\\) cm."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A tin is a cylinder. What shape are its flat faces?",
    "options": [
      {
        "text": "rectangles",
        "correct": false,
        "feedback": "Chose rectangles. Gave the front view of the tin: from the side a tin looks like a rectangle, but its flat faces are its round ends.",
        "misconceptionId": "G6-VIEWNET:d2-A"
      },
      {
        "text": "ovals",
        "correct": false,
        "feedback": "Chose ovals. Described the top as it looks from a slant: a round face seen at an angle looks like an oval, but its true shape is a circle.",
        "misconceptionId": "G6-SLANT:d2-B"
      },
      {
        "text": "a circle and a rectangle",
        "correct": false,
        "feedback": "Chose a circle and a rectangle. Counted the curved face as a flat one: opened out, the side makes a rectangle, but on the tin it is curved, so it is not a flat face.",
        "misconceptionId": "G6-SOLIDPARTS:d2-C"
      },
      {
        "text": "circles",
        "correct": true,
        "feedback": "Correct. A cylinder's flat faces are its two ends, and each end is a circle."
      }
    ],
    "backward": "6Pt4, relating 2D and 3D shapes, from earlier years; circles as shapes from Chapter 10 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VIEWNET:d2-A",
        "description": "Chose rectangles",
        "rootCause": "View or Net Misread (3D Shapes) — Gave the front view of the tin: from the side a tin looks like a rectangle, but its flat faces are its round ends.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-SLANT:d2-B",
        "description": "Chose ovals",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Described the top as it looks from a slant: a round face seen at an angle looks like an oval, but its true shape is a circle.",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d2-C",
        "description": "Chose a circle and a rectangle",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the curved face as a flat one: opened out, the side makes a rectangle, but on the tin it is curved, so it is not a flat face.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Which unit is best for the area of a farm?",
    "options": [
      {
        "text": "mm²",
        "correct": false,
        "feedback": "Chose mm². Picked the smallest unit of area, which suits a tiny shape such as a button, not a farm. A farm is measured in hectares, the unit made for land.",
        "misconceptionId": "G6-AREAUNIT:d3-A"
      },
      {
        "text": "cm²",
        "correct": false,
        "feedback": "Chose cm². Picked a unit that suits a stamp or a page, far too small for a farm. A farm is measured in hectares, the unit made for land.",
        "misconceptionId": "G6-AREAUNIT:d3-B"
      },
      {
        "text": "ha",
        "correct": true,
        "feedback": "Correct. A farm is very large, so its area is given in hectares, and \\(1\\) ha = \\(10\\,000\\) m²."
      },
      {
        "text": "m²",
        "correct": false,
        "feedback": "Chose m². Picked the unit for a room or a garden; a farm in m² needs a huge number of square metres. Hectares keep the number small, so ha is best.",
        "misconceptionId": "G6-AREAUNIT:d3-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers units of area or hectares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d3-A",
        "description": "Chose mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Picked the smallest unit of area, which suits a tiny shape such as a button, not a farm.",
        "remediation": "A farm is measured in hectares, the unit made for land."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d3-B",
        "description": "Chose cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Picked a unit that suits a stamp or a page, far too small for a farm.",
        "remediation": "A farm is measured in hectares, the unit made for land."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d3-D",
        "description": "Chose m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Picked the unit for a room or a garden; a farm in m² needs a huge number of square metres.",
        "remediation": "Hectares keep the number small, so ha is best."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A brick is a cuboid \\(20\\) cm by \\(10\\) cm by \\(7\\) cm. Its volume?",
    "options": [
      {
        "text": "\\(1\\,400\\) cm³",
        "correct": true,
        "feedback": "Correct. The volume is length × width × height: \\(20 × 10 = 200\\) and \\(200 × 7 = 1\\,400\\), so \\(1\\,400\\) cm³."
      },
      {
        "text": "\\(37\\) cm³",
        "correct": false,
        "feedback": "Chose \\(37\\) cm³. Added the three edges, \\(20 + 10 + 7 = 37\\), which is a length, not a volume; a volume multiplies them, \\(20 × 10 = 200\\) and \\(200 × 7 = 1\\,400\\).",
        "misconceptionId": "G6-AREAPERIM:d4-B"
      },
      {
        "text": "\\(200\\) cm³",
        "correct": false,
        "feedback": "Chose \\(200\\) cm³. Multiplied only the length and the width, \\(20 × 10 = 200\\), which is the area of one face; the \\(7\\) cm height is needed too, and \\(200 × 7 = 1\\,400\\).",
        "misconceptionId": "G6-FACECOUNT:d4-C"
      },
      {
        "text": "\\(1\\,200\\) cm³",
        "correct": false,
        "feedback": "Chose \\(1\\,200\\) cm³. Built the brick from layers of \\(200\\) cubes of \\(1\\) cm³ but counted one layer short, \\(200 × 6 = 1\\,200\\); a \\(7\\) cm height holds \\(7\\) layers, and \\(200 × 7 = 1\\,400\\).",
        "misconceptionId": "G6-VOLLAYER:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d4-B",
        "description": "Chose \\(37\\) cm³",
        "rootCause": "Area and Perimeter Confused — Added the three edges, \\(20 + 10 + 7 = 37\\), which is a length, not a volume; a volume multiplies them, \\(20 × 10 = 200\\) and \\(200 × 7 = 1\\,400\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-FACECOUNT:d4-C",
        "description": "Chose \\(200\\) cm³",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Multiplied only the length and the width, \\(20 × 10 = 200\\), which is the area of one face; the \\(7\\) cm height is needed too, and \\(200 × 7 = 1\\,400\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-VOLLAYER:d4-D",
        "description": "Chose \\(1\\,200\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Built the brick from layers of \\(200\\) cubes of \\(1\\) cm³ but counted one layer short, \\(200 × 6 = 1\\,200\\); a \\(7\\) cm height holds \\(7\\) layers, and \\(200 × 7 = 1\\,400\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A flag is a triangle, base \\(5\\) cm, height \\(10\\) cm. Find its area.",
    "options": [
      {
        "text": "\\(50\\) cm²",
        "correct": false,
        "feedback": "Chose \\(50\\) cm². Multiplied \\(5 × 10 = 50\\) and left out the half; that is the rectangle with the same base and height, and the flag is half of it, \\(50 ÷ 2 = 25\\).",
        "misconceptionId": "G6-TRIHALF:d5-A"
      },
      {
        "text": "\\(15\\) cm²",
        "correct": false,
        "feedback": "Chose \\(15\\) cm². Added the base and the height, \\(5 + 10 = 15\\), instead of multiplying; the area needs \\(5 × 10 = 50\\), and half of \\(50\\) is \\(25\\).",
        "misconceptionId": "G6-OPSWAP:d5-B"
      },
      {
        "text": "\\(100\\) cm²",
        "correct": false,
        "feedback": "Chose \\(100\\) cm². Doubled \\(5 × 10 = 50\\) to \\(2 × 50 = 100\\), taking the rectangle to be half of the triangle; it is the triangle that is half of the rectangle, \\(50 ÷ 2 = 25\\).",
        "misconceptionId": "G6-TRIHALF:d5-C"
      },
      {
        "text": "\\(25\\) cm²",
        "correct": true,
        "feedback": "Correct. Base × height is \\(5 × 10 = 50\\), and the triangle is half of that: \\(50 ÷ 2 = 25\\), so \\(25\\) cm²."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d5-A",
        "description": "Chose \\(50\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied \\(5 × 10 = 50\\) and left out the half; that is the rectangle with the same base and height, and the flag is half of it, \\(50 ÷ 2 = 25\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-OPSWAP:d5-B",
        "description": "Chose \\(15\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the base and the height, \\(5 + 10 = 15\\), instead of multiplying; the area needs \\(5 × 10 = 50\\), and half of \\(50\\) is \\(25\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-TRIHALF:d5-C",
        "description": "Chose \\(100\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubled \\(5 × 10 = 50\\) to \\(2 × 50 = 100\\), taking the rectangle to be half of the triangle; it is the triangle that is half of the rectangle, \\(50 ÷ 2 = 25\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A cuboid's base face is \\(14\\) cm², height \\(6\\) cm. Find its volume.",
    "options": [
      {
        "text": "\\(14\\) cm³",
        "correct": false,
        "feedback": "Chose \\(14\\) cm³. Used the base face's area as the volume and left the height out, but each \\(1\\) cm of height adds another layer of \\(14\\) cubes: \\(14 × 6 = 84\\), so \\(84\\) cm³.",
        "misconceptionId": "G6-VOLSA:d6-A"
      },
      {
        "text": "\\(84\\) cm³",
        "correct": true,
        "feedback": "Correct. The base face holds one layer of \\(14\\) cubes of \\(1\\) cm³, and the height of \\(6\\) cm stacks \\(6\\) such layers: \\(14 × 6 = 84\\), so the volume is \\(84\\) cm³."
      },
      {
        "text": "\\(70\\) cm³",
        "correct": false,
        "feedback": "Chose \\(70\\) cm³. Counted \\(5\\) layers of \\(14\\) cubes, \\(14 × 5 = 70\\), one layer short; a height of \\(6\\) cm stacks \\(6\\) layers: \\(14 × 6 = 84\\), so \\(84\\) cm³.",
        "misconceptionId": "G6-VOLLAYER:d6-C"
      },
      {
        "text": "\\(42\\) cm³",
        "correct": false,
        "feedback": "Chose \\(42\\) cm³. Halved the product as for a triangle, \\(14 × 6 = 84\\) and \\(84 ÷ 2 = 42\\), but a cuboid is not half of anything: its volume is the whole \\(84\\) cm³.",
        "misconceptionId": "G6-TRIHALF:d6-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:d6-A",
        "description": "Chose \\(14\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Used the base face's area as the volume and left the height out, but each \\(1\\) cm of height adds another layer of \\(14\\) cubes: \\(14 × 6 = 84\\), so \\(84\\) cm³.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-VOLLAYER:d6-C",
        "description": "Chose \\(70\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted \\(5\\) layers of \\(14\\) cubes, \\(14 × 5 = 70\\), one layer short; a height of \\(6\\) cm stacks \\(6\\) layers: \\(14 × 6 = 84\\), so \\(84\\) cm³.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-TRIHALF:d6-D",
        "description": "Chose \\(42\\) cm³",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the product as for a triangle, \\(14 × 6 = 84\\) and \\(84 ÷ 2 = 42\\), but a cuboid is not half of anything: its volume is the whole \\(84\\) cm³.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A square garden has side \\(6\\) m. What is its area?",
    "options": [
      {
        "text": "\\(36\\) m²",
        "correct": true,
        "feedback": "Correct. A square's area is side × side: \\(6 × 6 = 36\\), so \\(36\\) m²."
      },
      {
        "text": "\\(12\\) m²",
        "correct": false,
        "feedback": "Chose \\(12\\) m². Added the side to itself, \\(6 + 6 = 12\\), instead of multiplying the two sides together. The area is side × side: \\(6 × 6 = 36\\), so \\(36\\) m².",
        "misconceptionId": "G6-OPSWAP:d7-B"
      },
      {
        "text": "\\(24\\) m²",
        "correct": false,
        "feedback": "Chose \\(24\\) m². Multiplied the side by \\(4\\), \\(4 × 6 = 24\\), which is the fence round the garden, its perimeter, not the ground inside it. The area is \\(6 × 6 = 36\\), so \\(36\\) m².",
        "misconceptionId": "G6-AREAPERIM:d7-C"
      },
      {
        "text": "\\(40\\) m²",
        "correct": false,
        "feedback": "Chose \\(40\\) m². Counted \\(6\\) squares along each of the \\(4\\) sides, \\(4 × 6 = 24\\), so each corner square was counted twice, then added the \\(16\\) inside, \\(24 + 16 = 40\\). The area is \\(6 × 6 = 36\\), so \\(36\\) m².",
        "misconceptionId": "G6-SOLIDPARTS:d7-D"
      }
    ],
    "backward": "6Ma1, the area of a square, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d7-B",
        "description": "Chose \\(12\\) m²",
        "rootCause": "Wrong Operation Substituted — Added the side to itself, \\(6 + 6 = 12\\), instead of multiplying the two sides together.",
        "remediation": "The area is side × side: \\(6 × 6 = 36\\), so \\(36\\) m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d7-C",
        "description": "Chose \\(24\\) m²",
        "rootCause": "Area and Perimeter Confused — Multiplied the side by \\(4\\), \\(4 × 6 = 24\\), which is the fence round the garden, its perimeter, not the ground inside it.",
        "remediation": "The area is \\(6 × 6 = 36\\), so \\(36\\) m²."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d7-D",
        "description": "Chose \\(40\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted \\(6\\) squares along each of the \\(4\\) sides, \\(4 × 6 = 24\\), so each corner square was counted twice, then added the \\(16\\) inside, \\(24 + 16 = 40\\).",
        "remediation": "The area is \\(6 × 6 = 36\\), so \\(36\\) m²."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A brick is a cuboid. How many edges does it have?",
    "options": [
      {
        "text": "\\(6\\) edges",
        "correct": false,
        "feedback": "Chose \\(6\\) edges. Counted the faces instead of the edges: a brick has \\(6\\) flat faces, and an edge is a line where two faces meet.",
        "misconceptionId": "G6-SOLIDPARTS:d8-A"
      },
      {
        "text": "\\(10\\) edges",
        "correct": false,
        "feedback": "Chose \\(10\\) edges. Counted \\(4\\) edges round the top, \\(4\\) round the bottom and only the \\(2\\) upright edges that show at the front, \\(4 + 4 + 2 = 10\\), but there are \\(4\\) upright edges: \\(4 + 4 + 4 = 12\\), so \\(12\\) edges.",
        "misconceptionId": "G6-SOLIDPARTS:d8-B"
      },
      {
        "text": "\\(12\\) edges",
        "correct": true,
        "feedback": "Correct. \\(4\\) edges go round the top, \\(4\\) go round the bottom and \\(4\\) go up the sides: \\(4 + 4 + 4 = 12\\), so \\(12\\) edges."
      },
      {
        "text": "\\(8\\) edges",
        "correct": false,
        "feedback": "Chose \\(8\\) edges. Counted the corners instead of the edges: a brick has \\(8\\) corners, which are its vertices, not its edges.",
        "misconceptionId": "G6-SOLIDPARTS:d8-D"
      }
    ],
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:d8-A",
        "description": "Chose \\(6\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the faces instead of the edges: a brick has \\(6\\) flat faces, and an edge is a line where two faces meet.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d8-B",
        "description": "Chose \\(10\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted \\(4\\) edges round the top, \\(4\\) round the bottom and only the \\(2\\) upright edges that show at the front, \\(4 + 4 + 2 = 10\\), but there are \\(4\\) upright edges: \\(4 + 4 + 4 = 12\\), so \\(12\\) edges.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d8-D",
        "description": "Chose \\(8\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the corners instead of the edges: a brick has \\(8\\) corners, which are its vertices, not its edges.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "How many mm² is a stamp of area \\(8\\) cm²?",
    "options": [
      {
        "text": "\\(80\\) mm²",
        "correct": false,
        "feedback": "Chose \\(80\\) mm². Multiplied \\(8\\) by \\(10\\), the factor for a length from cm to mm, but an area has two lengths. \\(1\\) cm² = \\(100\\) mm², and \\(8 × 100 = 800\\), so \\(800\\) mm².",
        "misconceptionId": "G6-AREAUNIT:d9-A"
      },
      {
        "text": "\\(8\\) mm²",
        "correct": false,
        "feedback": "Chose \\(8\\) mm². Changed the unit from cm² to mm² but kept the number \\(8\\), so the area shrank a hundred times. \\(8 × 100 = 800\\), so \\(800\\) mm².",
        "misconceptionId": "G6-AREAUNIT:d9-B"
      },
      {
        "text": "\\(800\\) mm²",
        "correct": true,
        "feedback": "Correct. A \\(1\\) cm square is \\(10\\) mm by \\(10\\) mm, and \\(10 × 10 = 100\\), so \\(1\\) cm² = \\(100\\) mm². Then \\(8 × 100 = 800\\), so \\(800\\) mm²."
      },
      {
        "text": "\\(160\\) mm²",
        "correct": false,
        "feedback": "Chose \\(160\\) mm². Added the two length factors, \\(10 + 10 = 20\\), then \\(8 × 20 = 160\\), where they must be multiplied. \\(10 × 10 = 100\\) and \\(8 × 100 = 800\\), so \\(800\\) mm².",
        "misconceptionId": "G6-AREAUNIT:d9-D"
      }
    ],
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d9-A",
        "description": "Chose \\(80\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied \\(8\\) by \\(10\\), the factor for a length from cm to mm, but an area has two lengths.",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(8 × 100 = 800\\), so \\(800\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d9-B",
        "description": "Chose \\(8\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Changed the unit from cm² to mm² but kept the number \\(8\\), so the area shrank a hundred times.",
        "remediation": "\\(8 × 100 = 800\\), so \\(800\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d9-D",
        "description": "Chose \\(160\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added the two length factors, \\(10 + 10 = 20\\), then \\(8 × 20 = 160\\), where they must be multiplied.",
        "remediation": "\\(10 × 10 = 100\\) and \\(8 × 100 = 800\\), so \\(800\\) mm²."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A cube-shaped water tank has side \\(4\\) m. Find its volume.",
    "options": [
      {
        "text": "\\(12\\) m³",
        "correct": false,
        "feedback": "Chose \\(12\\) m³. Multiplied the side by \\(3\\), \\(4 × 3 = 12\\), as if a cube's volume were \\(3\\) × side; it is side × side × side, \\(4 × 4 = 16\\) and \\(16 × 4 = 64\\).",
        "misconceptionId": "G6-VOLSA:d10-A"
      },
      {
        "text": "\\(16\\) m³",
        "correct": false,
        "feedback": "Chose \\(16\\) m³. Multiplied only two sides, \\(4 × 4 = 16\\), which is the area of the base; the tank is also \\(4\\) m tall, so \\(16 × 4 = 64\\).",
        "misconceptionId": "G6-VOLLAYER:d10-B"
      },
      {
        "text": "\\(48\\) m³",
        "correct": false,
        "feedback": "Chose \\(48\\) m³. Totalled the cube's twelve edges, \\(12 × 4 = 48\\), which is the length of a wire frame, not the space inside; the volume is \\(16 × 4 = 64\\).",
        "misconceptionId": "G6-AREAPERIM:d10-C"
      },
      {
        "text": "\\(64\\) m³",
        "correct": true,
        "feedback": "Correct. A cube's volume is side × side × side: \\(4 × 4 = 16\\) and \\(16 × 4 = 64\\), so \\(64\\) m³."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume; a cube is a cuboid whose edges are all equal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:d10-A",
        "description": "Chose \\(12\\) m³",
        "rootCause": "Volume and Surface Area Confused — Multiplied the side by \\(3\\), \\(4 × 3 = 12\\), as if a cube's volume were \\(3\\) × side; it is side × side × side, \\(4 × 4 = 16\\) and \\(16 × 4 = 64\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-VOLLAYER:d10-B",
        "description": "Chose \\(16\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied only two sides, \\(4 × 4 = 16\\), which is the area of the base; the tank is also \\(4\\) m tall, so \\(16 × 4 = 64\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d10-C",
        "description": "Chose \\(48\\) m³",
        "rootCause": "Area and Perimeter Confused — Totalled the cube's twelve edges, \\(12 × 4 = 48\\), which is the length of a wire frame, not the space inside; the volume is \\(16 × 4 = 64\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A triangle's sides at its right angle are \\(14\\) cm and \\(3\\) cm. Area?",
    "options": [
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Found \\(14 × 3 = 42\\) and gave it as the answer, which is the whole \\(14\\) cm by \\(3\\) cm rectangle; the triangle is half of it, \\(42 ÷ 2 = 21\\).",
        "misconceptionId": "G6-TRIHALF:d11-A"
      },
      {
        "text": "\\(21\\) cm²",
        "correct": true,
        "feedback": "Correct. The two sides at the right angle are the base and the height: \\(14 × 3 = 42\\) and \\(42 ÷ 2 = 21\\), so \\(21\\) cm²."
      },
      {
        "text": "\\(17\\) cm²",
        "correct": false,
        "feedback": "Chose \\(17\\) cm². Summed the two sides, \\(14 + 3 = 17\\), where they should be multiplied and halved: \\(14 × 3 = 42\\) and \\(42 ÷ 2 = 21\\).",
        "misconceptionId": "G6-TRIHALF:d11-C"
      },
      {
        "text": "\\(84\\) cm²",
        "correct": false,
        "feedback": "Chose \\(84\\) cm². Multiplied \\(14 × 3 = 42\\) and then doubled it, \\(2 × 42 = 84\\), as if the triangle held two such rectangles; the triangle is half of one, \\(42 ÷ 2 = 21\\).",
        "misconceptionId": "G6-TRIHALF:d11-D"
      }
    ],
    "backward": "Right angles and right-angled triangles are from Chapter 10 of this grade; the area of a triangle is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d11-A",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found \\(14 × 3 = 42\\) and gave it as the answer, which is the whole \\(14\\) cm by \\(3\\) cm rectangle; the triangle is half of it, \\(42 ÷ 2 = 21\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:d11-C",
        "description": "Chose \\(17\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Summed the two sides, \\(14 + 3 = 17\\), where they should be multiplied and halved: \\(14 × 3 = 42\\) and \\(42 ÷ 2 = 21\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:d11-D",
        "description": "Chose \\(84\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied \\(14 × 3 = 42\\) and then doubled it, \\(2 × 42 = 84\\), as if the triangle held two such rectangles; the triangle is half of one, \\(42 ÷ 2 = 21\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A cube's net: six squares, each of \\(9\\) cm². Find its total area.",
    "options": [
      {
        "text": "a total of \\(54\\) cm²",
        "correct": true,
        "feedback": "Correct. The net has six squares of \\(9\\) cm² each, so \\(6 × 9 = 54\\) and the total area is \\(54\\) cm²."
      },
      {
        "text": "a total of \\(36\\) cm²",
        "correct": false,
        "feedback": "Chose a total of \\(36\\) cm². Counted only the \\(4\\) side squares, \\(4 × 9 = 36\\), and left out the top and bottom, but all six squares count: \\(6 × 9 = 54\\), so \\(54\\) cm².",
        "misconceptionId": "G6-FACECOUNT:d12-B"
      },
      {
        "text": "a total of \\(45\\) cm²",
        "correct": false,
        "feedback": "Chose a total of \\(45\\) cm². Counted \\(5\\) squares instead of \\(6\\), \\(5 × 9 = 45\\), as if the lid were missing, but the net has six squares: \\(6 × 9 = 54\\), so \\(54\\) cm².",
        "misconceptionId": "G6-VIEWNET:d12-C"
      },
      {
        "text": "a total of \\(15\\) cm²",
        "correct": false,
        "feedback": "Chose a total of \\(15\\) cm². Added the number of squares to one square's area, \\(9 + 6 = 15\\), but six squares of \\(9\\) cm² make \\(6 × 9 = 54\\), so \\(54\\) cm².",
        "misconceptionId": "G6-AREAPERIM:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a net.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:d12-B",
        "description": "Chose a total of \\(36\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only the \\(4\\) side squares, \\(4 × 9 = 36\\), and left out the top and bottom, but all six squares count: \\(6 × 9 = 54\\), so \\(54\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-VIEWNET:d12-C",
        "description": "Chose a total of \\(45\\) cm²",
        "rootCause": "View or Net Misread (3D Shapes) — Counted \\(5\\) squares instead of \\(6\\), \\(5 × 9 = 45\\), as if the lid were missing, but the net has six squares: \\(6 × 9 = 54\\), so \\(54\\) cm².",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d12-D",
        "description": "Chose a total of \\(15\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the number of squares to one square's area, \\(9 + 6 = 15\\), but six squares of \\(9\\) cm² make \\(6 × 9 = 54\\), so \\(54\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A regular pentagon has sides of \\(6\\) cm. Find its perimeter.",
    "options": [
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Used \\(4\\) sides, as for a square, \\(4 × 6 = 24\\), but a pentagon has \\(5\\) sides. \\(5 × 6 = 30\\), so \\(30\\) cm.",
        "misconceptionId": "G6-POLYNAME:d13-A"
      },
      {
        "text": "\\(36\\) cm",
        "correct": false,
        "feedback": "Chose \\(36\\) cm. Took the pentagon as having \\(6\\) sides, the count for a hexagon, \\(6 × 6 = 36\\). A pentagon has \\(5\\) equal sides: \\(5 × 6 = 30\\), so \\(30\\) cm.",
        "misconceptionId": "G6-POLYNAME:d13-B"
      },
      {
        "text": "\\(11\\) cm",
        "correct": false,
        "feedback": "Chose \\(11\\) cm. Added the number of sides to the length of a side, \\(5 + 6 = 11\\), instead of adding \\(6\\) cm five times. \\(6 + 6 + 6 + 6 + 6 = 30\\), so \\(30\\) cm.",
        "misconceptionId": "G6-OPSWAP:d13-C"
      },
      {
        "text": "\\(30\\) cm",
        "correct": true,
        "feedback": "Correct. A regular pentagon has \\(5\\) equal sides: \\(5 × 6 = 30\\), so the perimeter is \\(30\\) cm."
      }
    ],
    "backward": "Chapter 10 of this grade, a regular polygon has equal sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:d13-A",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Used \\(4\\) sides, as for a square, \\(4 × 6 = 24\\), but a pentagon has \\(5\\) sides.",
        "remediation": "\\(5 × 6 = 30\\), so \\(30\\) cm."
      },
      {
        "misconceptionId": "G6-POLYNAME:d13-B",
        "description": "Chose \\(36\\) cm",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the pentagon as having \\(6\\) sides, the count for a hexagon, \\(6 × 6 = 36\\).",
        "remediation": "A pentagon has \\(5\\) equal sides: \\(5 × 6 = 30\\), so \\(30\\) cm."
      },
      {
        "misconceptionId": "G6-OPSWAP:d13-C",
        "description": "Chose \\(11\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the number of sides to the length of a side, \\(5 + 6 = 11\\), instead of adding \\(6\\) cm five times.",
        "remediation": "\\(6 + 6 + 6 + 6 + 6 = 30\\), so \\(30\\) cm."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Which solid has one curved face, one circular face and a point?",
    "options": [
      {
        "text": "a cylinder",
        "correct": false,
        "feedback": "Chose a cylinder. Matched the curved face and the circle but not the count: a cylinder has two circular flat faces and no point at all.",
        "misconceptionId": "G6-SOLIDPARTS:d14-A"
      },
      {
        "text": "a cone",
        "correct": true,
        "feedback": "Correct. A cone has a curved face that rises to a point, its vertex, and one flat face, a circle, at its base."
      },
      {
        "text": "a sphere",
        "correct": false,
        "feedback": "Chose a sphere. Matched only the curved face: a sphere is curved all over, with no flat face and no point.",
        "misconceptionId": "G6-SOLIDPARTS:d14-C"
      },
      {
        "text": "a square-based pyramid",
        "correct": false,
        "feedback": "Chose a square-based pyramid. Confused a cone with a pyramid: both rise to a point, but a pyramid's faces are all flat and its base is a square.",
        "misconceptionId": "G6-SOLIDPARTS:d14-D"
      }
    ],
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years; circles from Chapter 10 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:d14-A",
        "description": "Chose a cylinder",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Matched the curved face and the circle but not the count: a cylinder has two circular flat faces and no point at all.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d14-C",
        "description": "Chose a sphere",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Matched only the curved face: a sphere is curved all over, with no flat face and no point.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d14-D",
        "description": "Chose a square-based pyramid",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Confused a cone with a pyramid: both rise to a point, but a pyramid's faces are all flat and its base is a square.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "How many cm² does a \\(3\\) m² mat cover?",
    "options": [
      {
        "text": "\\(30\\,000\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(1\\) m² is \\(100\\) cm by \\(100\\) cm, and \\(100 × 100 = 10\\,000\\), so \\(1\\) \\(m^{2} = 10\\,000\\) cm². Then \\(3 × 10\\,000 = 30\\,000\\), so \\(30\\,000\\) cm²."
      },
      {
        "text": "\\(3\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(3\\,000\\) cm². Took \\(1\\) m² as \\(1\\,000\\) cm², borrowing the \\(1\\,000\\) from \\(1\\) \\(m = 1\\,000\\) mm. \\(1\\) m² is \\(100\\) cm by \\(100\\) cm, so \\(3 × 10\\,000 = 30\\,000\\), so \\(30\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d15-B"
      },
      {
        "text": "\\(300\\) cm²",
        "correct": false,
        "feedback": "Chose \\(300\\) cm². Multiplied \\(3\\) by \\(100\\), the factor for a length from m to cm, which is right for one side only. \\(1\\) \\(m^{2} = 10\\,000\\) cm², and \\(3 × 10\\,000 = 30\\,000\\), so \\(30\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d15-C"
      },
      {
        "text": "\\(90\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(90\\,000\\) cm². Read \\(3\\) m² as a square of side \\(3\\) m, so \\(300 × 300 = 90\\,000\\), but \\(3\\) m² means three squares of \\(1\\) m². \\(3 × 10\\,000 = 30\\,000\\), so \\(30\\,000\\) cm².",
        "misconceptionId": "G6-VIEWNET:d15-D"
      }
    ],
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d15-B",
        "description": "Chose \\(3\\,000\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(1\\) m² as \\(1\\,000\\) cm², borrowing the \\(1\\,000\\) from \\(1\\) \\(m = 1\\,000\\) mm.",
        "remediation": "\\(1\\) m² is \\(100\\) cm by \\(100\\) cm, so \\(3 × 10\\,000 = 30\\,000\\), so \\(30\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d15-C",
        "description": "Chose \\(300\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied \\(3\\) by \\(100\\), the factor for a length from m to cm, which is right for one side only.",
        "remediation": "\\(1\\) \\(m^{2} = 10\\,000\\) cm², and \\(3 × 10\\,000 = 30\\,000\\), so \\(30\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-VIEWNET:d15-D",
        "description": "Chose \\(90\\,000\\) cm²",
        "rootCause": "View or Net Misread (3D Shapes) — Read \\(3\\) m² as a square of side \\(3\\) m, so \\(300 × 300 = 90\\,000\\), but \\(3\\) m² means three squares of \\(1\\) m².",
        "remediation": "\\(3 × 10\\,000 = 30\\,000\\), so \\(30\\,000\\) cm²."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A cube's face has area \\(25\\) cm². Find its surface area.",
    "options": [
      {
        "text": "\\(100\\) cm²",
        "correct": false,
        "feedback": "Chose \\(100\\) cm². Counted \\(4\\) faces, \\(4 × 25 = 100\\), the four sides only; a cube has a top and a bottom as well, \\(6\\) faces in all, and \\(6 × 25 = 150\\).",
        "misconceptionId": "G6-FACECOUNT:d16-A"
      },
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Found the side, \\(5\\) cm, and multiplied it by \\(6\\), \\(6 × 5 = 30\\), which uses an edge instead of a face; each face is \\(25\\) cm², so \\(6 × 25 = 150\\).",
        "misconceptionId": "G6-WRONGOP:d16-B"
      },
      {
        "text": "\\(150\\) cm²",
        "correct": true,
        "feedback": "Correct. A cube has \\(6\\) equal faces, so its surface area is \\(6 × 25 = 150\\), which is \\(150\\) cm²."
      },
      {
        "text": "\\(125\\) cm²",
        "correct": false,
        "feedback": "Chose \\(125\\) cm². Worked out the volume, \\(5 × 5 × 5 = 125\\), the space inside; the surface area adds the six faces, \\(6 × 25 = 150\\).",
        "misconceptionId": "G6-VOLSA:d16-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:d16-A",
        "description": "Chose \\(100\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted \\(4\\) faces, \\(4 × 25 = 100\\), the four sides only; a cube has a top and a bottom as well, \\(6\\) faces in all, and \\(6 × 25 = 150\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-WRONGOP:d16-B",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Wrong Operation Substituted — Found the side, \\(5\\) cm, and multiplied it by \\(6\\), \\(6 × 5 = 30\\), which uses an edge instead of a face; each face is \\(25\\) cm², so \\(6 × 25 = 150\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-VOLSA:d16-D",
        "description": "Chose \\(125\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Worked out the volume, \\(5 × 5 × 5 = 125\\), the space inside; the surface area adds the six faces, \\(6 × 25 = 150\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A triangle has base \\(10\\) cm, height \\(9\\) cm and slant side \\(11\\) cm. Area?",
    "options": [
      {
        "text": "\\(55\\) cm²",
        "correct": false,
        "feedback": "Chose \\(55\\) cm². Used the \\(11\\) cm slant side as the height: \\(10 × 11 = 110\\) and \\(110 ÷ 2 = 55\\); the height is the \\(9\\) cm length, which meets the base at a right angle.",
        "misconceptionId": "G6-SLANT:d17-A"
      },
      {
        "text": "\\(19\\) cm²",
        "correct": false,
        "feedback": "Chose \\(19\\) cm². Joined the base and the height by adding, \\(10 + 9 = 19\\); the area needs \\(10 × 9 = 90\\), then half of it, \\(45\\).",
        "misconceptionId": "G6-TRIHALF:d17-B"
      },
      {
        "text": "\\(90\\) cm²",
        "correct": false,
        "feedback": "Chose \\(90\\) cm². Kept base × height, \\(10 × 9 = 90\\), as the area; a triangle is half of that rectangle, so \\(90 ÷ 2 = 45\\).",
        "misconceptionId": "G6-TRIHALF:d17-C"
      },
      {
        "text": "\\(45\\) cm²",
        "correct": true,
        "feedback": "Correct. The perpendicular height is \\(9\\) cm, not the slant side, so \\(10 × 9 = 90\\) and \\(90 ÷ 2 = 45\\), giving \\(45\\) cm²."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SLANT:d17-A",
        "description": "Chose \\(55\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the \\(11\\) cm slant side as the height: \\(10 × 11 = 110\\) and \\(110 ÷ 2 = 55\\); the height is the \\(9\\) cm length, which meets the base at a right angle.",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G6-TRIHALF:d17-B",
        "description": "Chose \\(19\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Joined the base and the height by adding, \\(10 + 9 = 19\\); the area needs \\(10 × 9 = 90\\), then half of it, \\(45\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:d17-C",
        "description": "Chose \\(90\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Kept base × height, \\(10 × 9 = 90\\), as the area; a triangle is half of that rectangle, so \\(90 ÷ 2 = 45\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Do rectangles with the same area always have the same perimeter?",
    "options": [
      {
        "text": "Yes: \\(6\\) cm by \\(4\\) cm and \\(4\\) cm by \\(6\\) cm both have area \\(24\\) cm² and perimeter \\(20\\) cm",
        "correct": false,
        "feedback": "Chose Yes: \\(6\\) cm by \\(4\\) cm and \\(4\\) cm by \\(6\\) cm both have area \\(24\\) cm² and perimeter \\(20\\) cm. Accepted the claim from one example, and that example is the same rectangle turned round; a claim about every rectangle fails if one pair breaks it, and \\(12\\) cm by \\(2\\) cm does.",
        "misconceptionId": "G6-ALWAYSTRUE:d18-A"
      },
      {
        "text": "Yes: a larger area always needs a longer perimeter, so equal areas give equal perimeters",
        "correct": false,
        "feedback": "Chose Yes: a larger area always needs a longer perimeter, so equal areas give equal perimeters. Treated perimeter and area as rising and falling together, but \\(12\\) cm by \\(2\\) cm and \\(6\\) cm by \\(4\\) cm share an area of \\(24\\) cm² and have perimeters \\(28\\) cm and \\(20\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d18-B"
      },
      {
        "text": "No: \\(12\\) cm by \\(2\\) cm and \\(6\\) cm by \\(4\\) cm both have area \\(24\\) cm², but perimeters \\(28\\) cm and \\(20\\) cm",
        "correct": true,
        "feedback": "Correct. \\(12 × 2 = 24\\) and \\(6 × 4 = 24\\), so both areas are \\(24\\) cm²; but \\(12 + 2 = 14\\) and \\(2 × 14 = 28\\), while \\(6 + 4 = 10\\) and \\(2 × 10 = 20\\), so the perimeters are \\(28\\) cm and \\(20\\) cm. One such pair is enough to answer no."
      },
      {
        "text": "No: \\(6\\) cm by \\(4\\) cm and \\(5\\) cm by \\(5\\) cm both have perimeter \\(20\\) cm, but areas \\(24\\) cm² and \\(25\\) cm²",
        "correct": false,
        "feedback": "Chose No: \\(6\\) cm by \\(4\\) cm and \\(5\\) cm by \\(5\\) cm both have perimeter \\(20\\) cm, but areas \\(24\\) cm² and \\(25\\) cm². Tested a pair the claim is not about: these two have different areas, so they cannot break a claim about rectangles with the same area.",
        "misconceptionId": "G6-COUNTEREX:d18-D"
      }
    ],
    "backward": "6Ma1, the perimeter and area of rectilinear shapes, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d18-A",
        "description": "Chose Yes: \\(6\\) cm by \\(4\\) cm and \\(4\\) cm by \\(6\\) cm both have area \\(24\\) cm² and perimeter \\(20\\) cm",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the claim from one example, and that example is the same rectangle turned round; a claim about every rectangle fails if one pair breaks it, and \\(12\\) cm by \\(2\\) cm does.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d18-B",
        "description": "Chose Yes: a larger area always needs a longer perimeter, so equal areas give equal perimeters",
        "rootCause": "Area and Perimeter Confused — Treated perimeter and area as rising and falling together, but \\(12\\) cm by \\(2\\) cm and \\(6\\) cm by \\(4\\) cm share an area of \\(24\\) cm² and have perimeters \\(28\\) cm and \\(20\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d18-D",
        "description": "Chose No: \\(6\\) cm by \\(4\\) cm and \\(5\\) cm by \\(5\\) cm both have perimeter \\(20\\) cm, but areas \\(24\\) cm² and \\(25\\) cm²",
        "rootCause": "Claim Accepted Without Checking It — Tested a pair the claim is not about: these two have different areas, so they cannot break a claim about rectangles with the same area.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A leaf covers \\(16\\) whole and \\(8\\) half squares of \\(1\\) cm². Area?",
    "options": [
      {
        "text": "\\(24\\) cm²",
        "correct": false,
        "feedback": "Chose \\(24\\) cm². Counted every half square as a whole one, \\(16 + 8 = 24\\), so each half was worth \\(1\\) cm² instead of half of it. Two halves make one square: \\(8 ÷ 2 = 4\\) and \\(16 + 4 = 20\\), so \\(20\\) cm².",
        "misconceptionId": "G6-HALFSQ:d19-A"
      },
      {
        "text": "\\(20\\) cm²",
        "correct": true,
        "feedback": "Correct. Two half squares make one whole square: \\(8 ÷ 2 = 4\\), and \\(16 + 4 = 20\\), so the area is \\(20\\) cm²."
      },
      {
        "text": "\\(4\\) cm²",
        "correct": false,
        "feedback": "Chose \\(4\\) cm². Paired up the \\(8\\) half squares, \\(8 ÷ 2 = 4\\), and then forgot to add the \\(16\\) whole squares. \\(16 + 4 = 20\\), so \\(20\\) cm².",
        "misconceptionId": "G6-HALFSQ:d19-C"
      },
      {
        "text": "\\(12\\) cm²",
        "correct": false,
        "feedback": "Chose \\(12\\) cm². Halved the whole squares as well as the half squares, \\(16 + 8 = 24\\) and \\(24 ÷ 2 = 12\\). Only the halves are halved: \\(8 ÷ 2 = 4\\) and \\(16 + 4 = 20\\), so \\(20\\) cm².",
        "misconceptionId": "G6-HALFSQ:d19-D"
      }
    ],
    "backward": "6Ma2, counting whole and half squares, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFSQ:d19-A",
        "description": "Chose \\(24\\) cm²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Counted every half square as a whole one, \\(16 + 8 = 24\\), so each half was worth \\(1\\) cm² instead of half of it.",
        "remediation": "Two halves make one square: \\(8 ÷ 2 = 4\\) and \\(16 + 4 = 20\\), so \\(20\\) cm²."
      },
      {
        "misconceptionId": "G6-HALFSQ:d19-C",
        "description": "Chose \\(4\\) cm²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Paired up the \\(8\\) half squares, \\(8 ÷ 2 = 4\\), and then forgot to add the \\(16\\) whole squares.",
        "remediation": "\\(16 + 4 = 20\\), so \\(20\\) cm²."
      },
      {
        "misconceptionId": "G6-HALFSQ:d19-D",
        "description": "Chose \\(12\\) cm²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Halved the whole squares as well as the half squares, \\(16 + 8 = 24\\) and \\(24 ÷ 2 = 12\\).",
        "remediation": "Only the halves are halved: \\(8 ÷ 2 = 4\\) and \\(16 + 4 = 20\\), so \\(20\\) cm²."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A box \\(2\\) cm high has a \\(5\\) cm by \\(3\\) cm base. Top view?",
    "options": [
      {
        "text": "a \\(5\\) cm by \\(3\\) cm rectangle",
        "correct": true,
        "feedback": "Correct. Looking straight down, only the top face shows, and it is the same size as the base: a \\(5\\) cm by \\(3\\) cm rectangle."
      },
      {
        "text": "a \\(5\\) cm by \\(2\\) cm rectangle",
        "correct": false,
        "feedback": "Chose a \\(5\\) cm by \\(2\\) cm rectangle. Gave the front view instead of the top view: from the front the box shows its \\(5\\) cm length and its \\(2\\) cm height.",
        "misconceptionId": "G6-VIEWNET:d20-B"
      },
      {
        "text": "a \\(3\\) cm by \\(2\\) cm rectangle",
        "correct": false,
        "feedback": "Chose a \\(3\\) cm by \\(2\\) cm rectangle. Gave the side view: from the end the box shows its \\(3\\) cm width and its \\(2\\) cm height, not its top.",
        "misconceptionId": "G6-VIEWNET:d20-C"
      },
      {
        "text": "three rectangles joined at their edges",
        "correct": false,
        "feedback": "Chose three rectangles joined at their edges. Described the box seen from above one corner, where three faces show; a top view looks straight down and shows only the top face.",
        "misconceptionId": "G6-SOLIDPARTS:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers views; rectangles from Chapter 10 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VIEWNET:d20-B",
        "description": "Chose a \\(5\\) cm by \\(2\\) cm rectangle",
        "rootCause": "View or Net Misread (3D Shapes) — Gave the front view instead of the top view: from the front the box shows its \\(5\\) cm length and its \\(2\\) cm height.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-VIEWNET:d20-C",
        "description": "Chose a \\(3\\) cm by \\(2\\) cm rectangle",
        "rootCause": "View or Net Misread (3D Shapes) — Gave the side view: from the end the box shows its \\(3\\) cm width and its \\(2\\) cm height, not its top.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d20-D",
        "description": "Chose three rectangles joined at their edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Described the box seen from above one corner, where three faces show; a top view looks straight down and shows only the top face.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Write \\(5\\) ha in m².",
    "options": [
      {
        "text": "\\(500\\) m²",
        "correct": false,
        "feedback": "Chose \\(500\\) m². Took one hectare as \\(100\\) m², using the \\(100\\) of its \\(100\\) m side once instead of twice. \\(100 × 100 = 10\\,000\\) and \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:d21-A"
      },
      {
        "text": "\\(5\\,000\\) m²",
        "correct": false,
        "feedback": "Chose \\(5\\,000\\) m². Took one hectare as \\(1\\,000\\) m², a thousand where ten thousand is needed. \\(1\\) ha = \\(10\\,000\\) m², and \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:d21-B"
      },
      {
        "text": "\\(50\\,000\\) m²",
        "correct": true,
        "feedback": "Correct. \\(1\\) ha = \\(10\\,000\\) m², a square \\(100\\) m by \\(100\\) m. Then \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) m²."
      },
      {
        "text": "\\(10\\,000\\) m²",
        "correct": false,
        "feedback": "Chose \\(10\\,000\\) m². Wrote down the size of one hectare, \\(10\\,000\\) m², and stopped before taking it \\(5\\) times. \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:d21-D"
      }
    ],
    "backward": "Chapter 1 of this grade for the comma in \\(50\\,000\\); new in this chapter; no Stage 6 source covers hectares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d21-A",
        "description": "Chose \\(500\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took one hectare as \\(100\\) m², using the \\(100\\) of its \\(100\\) m side once instead of twice.",
        "remediation": "\\(100 × 100 = 10\\,000\\) and \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) m²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d21-B",
        "description": "Chose \\(5\\,000\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took one hectare as \\(1\\,000\\) m², a thousand where ten thousand is needed.",
        "remediation": "\\(1\\) ha = \\(10\\,000\\) m², and \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) m²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d21-D",
        "description": "Chose \\(10\\,000\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Wrote down the size of one hectare, \\(10\\,000\\) m², and stopped before taking it \\(5\\) times.",
        "remediation": "\\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) m²."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A tank of volume \\(6\\) m³ has base area \\(2\\) m². Find its height.",
    "options": [
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. Subtracted the base area from the volume, \\(6 − 2 = 4\\); the volume is the base area times the height, so divide, \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G6-VOLSA:d22-A"
      },
      {
        "text": "\\(12\\) m",
        "correct": false,
        "feedback": "Chose \\(12\\) m. Multiplied the volume by the base area, \\(6 × 2 = 12\\), instead of dividing the volume by it; the height is \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G6-OPSWAP:d22-B"
      },
      {
        "text": "\\(8\\) m",
        "correct": false,
        "feedback": "Chose \\(8\\) m. Added the volume and the base area, \\(6 + 2 = 8\\), two different kinds of measure; the height is how many base layers make \\(6\\) m³, \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G6-VOLSA:d22-C"
      },
      {
        "text": "\\(3\\) m",
        "correct": true,
        "feedback": "Correct. The volume is the base area times the height, so the height is \\(6 ÷ 2 = 3\\), which is \\(3\\) m; check: \\(2 × 3 = 6\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:d22-A",
        "description": "Chose \\(4\\) m",
        "rootCause": "Volume and Surface Area Confused — Subtracted the base area from the volume, \\(6 − 2 = 4\\); the volume is the base area times the height, so divide, \\(6 ÷ 2 = 3\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d22-B",
        "description": "Chose \\(12\\) m",
        "rootCause": "Wrong Operation Substituted — Multiplied the volume by the base area, \\(6 × 2 = 12\\), instead of dividing the volume by it; the height is \\(6 ÷ 2 = 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-VOLSA:d22-C",
        "description": "Chose \\(8\\) m",
        "rootCause": "Volume and Surface Area Confused — Added the volume and the base area, \\(6 + 2 = 8\\), two different kinds of measure; the height is how many base layers make \\(6\\) m³, \\(6 ÷ 2 = 3\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A diagonal cuts an \\(11\\) m by \\(6\\) m rectangle. Each triangle's area?",
    "options": [
      {
        "text": "\\(33\\) m²",
        "correct": true,
        "feedback": "Correct. The rectangle covers \\(11 × 6 = 66\\), and the diagonal cuts it into two equal triangles: \\(66 ÷ 2 = 33\\), so \\(33\\) m²."
      },
      {
        "text": "\\(17\\) m²",
        "correct": false,
        "feedback": "Chose \\(17\\) m². Added the rectangle's sides, \\(11 + 6 = 17\\), which measures no area; the rectangle is \\(11 × 6 = 66\\) and each triangle \\(66 ÷ 2 = 33\\).",
        "misconceptionId": "G6-AREAPERIM:d23-B"
      },
      {
        "text": "\\(66\\) m²",
        "correct": false,
        "feedback": "Chose \\(66\\) m². Gave the area of the whole rectangle, \\(11 × 6 = 66\\); the diagonal splits it into two equal triangles, so each is \\(66 ÷ 2 = 33\\).",
        "misconceptionId": "G6-TRIHALF:d23-C"
      },
      {
        "text": "\\(132\\) m²",
        "correct": false,
        "feedback": "Chose \\(132\\) m². Doubled the rectangle's \\(66\\) to \\(2 × 66 = 132\\), reading two triangles as two rectangles; the diagonal splits the one rectangle in half, \\(66 ÷ 2 = 33\\).",
        "misconceptionId": "G6-TRIHALF:d23-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d23-B",
        "description": "Chose \\(17\\) m²",
        "rootCause": "Area and Perimeter Confused — Added the rectangle's sides, \\(11 + 6 = 17\\), which measures no area; the rectangle is \\(11 × 6 = 66\\) and each triangle \\(66 ÷ 2 = 33\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-TRIHALF:d23-C",
        "description": "Chose \\(66\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Gave the area of the whole rectangle, \\(11 × 6 = 66\\); the diagonal splits it into two equal triangles, so each is \\(66 ÷ 2 = 33\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:d23-D",
        "description": "Chose \\(132\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubled the rectangle's \\(66\\) to \\(2 × 66 = 132\\), reading two triangles as two rectangles; the diagonal splits the one rectangle in half, \\(66 ÷ 2 = 33\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many \\(1\\) m² tiles cover a floor \\(7\\) m by \\(3\\) m?",
    "options": [
      {
        "text": "\\(20\\) tiles",
        "correct": false,
        "feedback": "Chose \\(20\\) tiles. Worked out the perimeter, \\(7 + 3 = 10\\) and \\(2 × 10 = 20\\), but tiles cover the inside of the floor, which is its area: \\(7 × 3 = 21\\) tiles.",
        "misconceptionId": "G6-AREAPERIM:d24-A"
      },
      {
        "text": "\\(21\\) tiles",
        "correct": true,
        "feedback": "Correct. The floor holds \\(3\\) rows of \\(7\\) tiles of \\(1\\) m², so \\(7 × 3 = 21\\) tiles."
      },
      {
        "text": "\\(10\\) tiles",
        "correct": false,
        "feedback": "Chose \\(10\\) tiles. Added the two sides, \\(7 + 3 = 10\\), but the floor has \\(3\\) rows of \\(7\\) tiles each: \\(7 × 3 = 21\\) tiles.",
        "misconceptionId": "G6-AREAPERIM:d24-C"
      },
      {
        "text": "\\(16\\) tiles",
        "correct": false,
        "feedback": "Chose \\(16\\) tiles. Counted only the ring of tiles round the edge, \\(7 + 7 + 3 + 3 = 20\\) and \\(20 − 4 = 16\\) for the \\(4\\) corners counted twice, and left the \\(5\\) inside tiles bare; \\(16 + 5 = 21\\), so the whole floor takes \\(7 × 3 = 21\\) tiles.",
        "misconceptionId": "G6-AREAPERIM:d24-D"
      }
    ],
    "backward": "6Ma1, the area of a rectangle as a count of unit squares, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d24-A",
        "description": "Chose \\(20\\) tiles",
        "rootCause": "Area and Perimeter Confused — Worked out the perimeter, \\(7 + 3 = 10\\) and \\(2 × 10 = 20\\), but tiles cover the inside of the floor, which is its area: \\(7 × 3 = 21\\) tiles.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d24-C",
        "description": "Chose \\(10\\) tiles",
        "rootCause": "Area and Perimeter Confused — Added the two sides, \\(7 + 3 = 10\\), but the floor has \\(3\\) rows of \\(7\\) tiles each: \\(7 × 3 = 21\\) tiles.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d24-D",
        "description": "Chose \\(16\\) tiles",
        "rootCause": "Area and Perimeter Confused — Counted only the ring of tiles round the edge, \\(7 + 7 + 3 + 3 = 20\\) and \\(20 − 4 = 16\\) for the \\(4\\) corners counted twice, and left the \\(5\\) inside tiles bare; \\(16 + 5 = 21\\), so the whole floor takes \\(7 × 3 = 21\\) tiles.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "On a \\(1\\) m² grid, grass half-fills \\(20\\) squares and fills \\(6\\). Area?",
    "options": [
      {
        "text": "\\(26\\) m²",
        "correct": false,
        "feedback": "Chose \\(26\\) m². Took each half square as a full square, \\(6 + 20 = 26\\), so the halves were counted at double their size. \\(20 ÷ 2 = 10\\) and \\(6 + 10 = 16\\), so \\(16\\) m².",
        "misconceptionId": "G6-HALFSQ:r1-A"
      },
      {
        "text": "\\(6\\) m²",
        "correct": false,
        "feedback": "Chose \\(6\\) m². Ignored all \\(20\\) half squares and kept only the \\(6\\) whole ones, though the half-filled squares make up most of the grass. \\(20 ÷ 2 = 10\\) and \\(6 + 10 = 16\\), so \\(16\\) m².",
        "misconceptionId": "G6-HALFSQ:r1-B"
      },
      {
        "text": "\\(23\\) m²",
        "correct": false,
        "feedback": "Chose \\(23\\) m². Halved the whole squares instead of the half squares, \\(6 ÷ 2 = 3\\) and \\(3 + 20 = 23\\), swapping which count is paired up. \\(20 ÷ 2 = 10\\) and \\(6 + 10 = 16\\), so \\(16\\) m².",
        "misconceptionId": "G6-HALFSQ:r1-C"
      },
      {
        "text": "\\(16\\) m²",
        "correct": true,
        "feedback": "Correct. The \\(20\\) half squares pair up into \\(20 ÷ 2 = 10\\) whole squares, and \\(6 + 10 = 16\\), so \\(16\\) m²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an area from whole and half squares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFSQ:r1-A",
        "description": "Chose \\(26\\) m²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Took each half square as a full square, \\(6 + 20 = 26\\), so the halves were counted at double their size.",
        "remediation": "\\(20 ÷ 2 = 10\\) and \\(6 + 10 = 16\\), so \\(16\\) m²."
      },
      {
        "misconceptionId": "G6-HALFSQ:r1-B",
        "description": "Chose \\(6\\) m²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Ignored all \\(20\\) half squares and kept only the \\(6\\) whole ones, though the half-filled squares make up most of the grass.",
        "remediation": "\\(20 ÷ 2 = 10\\) and \\(6 + 10 = 16\\), so \\(16\\) m²."
      },
      {
        "misconceptionId": "G6-HALFSQ:r1-C",
        "description": "Chose \\(23\\) m²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Halved the whole squares instead of the half squares, \\(6 ÷ 2 = 3\\) and \\(3 + 20 = 23\\), swapping which count is paired up.",
        "remediation": "\\(20 ÷ 2 = 10\\) and \\(6 + 10 = 16\\), so \\(16\\) m²."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Four \\(1\\) cm cubes stand one on another. Name the tower's top view.",
    "options": [
      {
        "text": "a \\(1\\) cm by \\(4\\) cm rectangle",
        "correct": false,
        "feedback": "Chose a \\(1\\) cm by \\(4\\) cm rectangle. Gave the front view instead: from the front the tower is \\(1\\) cm wide and \\(4\\) cm tall, but from above only its top shows.",
        "misconceptionId": "G6-VIEWNET:r2-A"
      },
      {
        "text": "a square of side \\(1\\) cm",
        "correct": true,
        "feedback": "Correct. Seen from straight above, the cubes sit one on another, so only the top face of the top cube shows: a square of side \\(1\\) cm."
      },
      {
        "text": "four squares of side \\(1\\) cm",
        "correct": false,
        "feedback": "Chose four squares of side \\(1\\) cm. Counted a square for every cube, but the three lower cubes are hidden under the top cube when the tower is seen from above.",
        "misconceptionId": "G6-VIEWNET:r2-C"
      },
      {
        "text": "a square of side \\(4\\) cm",
        "correct": false,
        "feedback": "Chose a square of side \\(4\\) cm. Used the tower's height for both sides of the view: \\(1 + 1 + 1 + 1 = 4\\) is how tall it is, and its top is still \\(1\\) cm across.",
        "misconceptionId": "G6-VIEWNET:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the top view of a box.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VIEWNET:r2-A",
        "description": "Chose a \\(1\\) cm by \\(4\\) cm rectangle",
        "rootCause": "View or Net Misread (3D Shapes) — Gave the front view instead: from the front the tower is \\(1\\) cm wide and \\(4\\) cm tall, but from above only its top shows.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-VIEWNET:r2-C",
        "description": "Chose four squares of side \\(1\\) cm",
        "rootCause": "View or Net Misread (3D Shapes) — Counted a square for every cube, but the three lower cubes are hidden under the top cube when the tower is seen from above.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-VIEWNET:r2-D",
        "description": "Chose a square of side \\(4\\) cm",
        "rootCause": "View or Net Misread (3D Shapes) — Used the tower's height for both sides of the view: \\(1 + 1 + 1 + 1 = 4\\) is how tall it is, and its top is still \\(1\\) cm across.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "How many hectares is a \\(70\\,000\\) m² farm?",
    "options": [
      {
        "text": "\\(7\\) ha",
        "correct": true,
        "feedback": "Correct. \\(1\\) ha = \\(10\\,000\\) m², so divide: \\(70\\,000 ÷ 10\\,000 = 7\\), so the farm is \\(7\\) ha."
      },
      {
        "text": "\\(70\\,000\\) ha",
        "correct": false,
        "feedback": "Chose \\(70\\,000\\) ha. Swapped the unit to hectares but left the number \\(70\\,000\\) unchanged, so the farm grew ten thousand times. \\(70\\,000 ÷ 10\\,000 = 7\\), so \\(7\\) ha.",
        "misconceptionId": "G6-AREAUNIT:r3-B"
      },
      {
        "text": "\\(700\\) ha",
        "correct": false,
        "feedback": "Chose \\(700\\) ha. Divided \\(70\\,000\\) by \\(100\\), taking one hectare as only \\(100\\) m². \\(1\\) ha = \\(10\\,000\\) m², and \\(70\\,000 ÷ 10\\,000 = 7\\), so \\(7\\) ha.",
        "misconceptionId": "G6-AREAUNIT:r3-C"
      },
      {
        "text": "\\(0.7\\) ha",
        "correct": false,
        "feedback": "Chose \\(0.7\\) ha. Moved the decimal point five places to the left instead of four, removing one zero too many. \\(70\\,000 ÷ 10\\,000 = 7\\), so \\(7\\) ha.",
        "misconceptionId": "G6-AREAUNIT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing between hectares and m².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:r3-B",
        "description": "Chose \\(70\\,000\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Swapped the unit to hectares but left the number \\(70\\,000\\) unchanged, so the farm grew ten thousand times.",
        "remediation": "\\(70\\,000 ÷ 10\\,000 = 7\\), so \\(7\\) ha."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r3-C",
        "description": "Chose \\(700\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(70\\,000\\) by \\(100\\), taking one hectare as only \\(100\\) m².",
        "remediation": "\\(1\\) ha = \\(10\\,000\\) m², and \\(70\\,000 ÷ 10\\,000 = 7\\), so \\(7\\) ha."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r3-D",
        "description": "Chose \\(0.7\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Moved the decimal point five places to the left instead of four, removing one zero too many.",
        "remediation": "\\(70\\,000 ÷ 10\\,000 = 7\\), so \\(7\\) ha."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "How long is a \\(28\\) cm³ bar whose square end face is \\(4\\) cm²?",
    "options": [
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Divided the volume by the side of the square end, \\(2\\) cm, instead of by its area, \\(28 ÷ 2 = 14\\); the end covers \\(4\\) cm², so \\(28 ÷ 4 = 7\\).",
        "misconceptionId": "G6-VOLSA:r4-A"
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Took away the end's area from the volume, \\(28 − 4 = 24\\); the length counts how many end-sized layers make \\(28\\) cm³, so \\(28 ÷ 4 = 7\\).",
        "misconceptionId": "G6-VOLSA:r4-B"
      },
      {
        "text": "\\(7\\) cm",
        "correct": true,
        "feedback": "Correct. The volume is the end's area times the length, so the length is \\(28 ÷ 4 = 7\\), which is \\(7\\) cm; check: \\(4 × 7 = 28\\)."
      },
      {
        "text": "\\(2\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm. Took the bar to be a cube because its end is a square, and gave the end's side, \\(2\\) cm, as its length; the bar is \\(28 ÷ 4 = 7\\) long.",
        "misconceptionId": "G6-VOLLAYER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a tank's height from its volume and its base area; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:r4-A",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Volume and Surface Area Confused — Divided the volume by the side of the square end, \\(2\\) cm, instead of by its area, \\(28 ÷ 2 = 14\\); the end covers \\(4\\) cm², so \\(28 ÷ 4 = 7\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-VOLSA:r4-B",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Volume and Surface Area Confused — Took away the end's area from the volume, \\(28 − 4 = 24\\); the length counts how many end-sized layers make \\(28\\) cm³, so \\(28 ÷ 4 = 7\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-VOLLAYER:r4-D",
        "description": "Chose \\(2\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Took the bar to be a cube because its end is a square, and gave the end's side, \\(2\\) cm, as its length; the bar is \\(28 ÷ 4 = 7\\) long.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A triangle has a \\(13\\) cm by \\(10\\) cm rectangle's base and height. Area?",
    "options": [
      {
        "text": "\\(130\\) cm²",
        "correct": false,
        "feedback": "Chose \\(130\\) cm². Gave the rectangle's own area, \\(13 × 10 = 130\\), leaving out the half; a triangle with the same base and height covers half of it, \\(130 ÷ 2 = 65\\).",
        "misconceptionId": "G6-TRIHALF:r5-A"
      },
      {
        "text": "\\(65\\) cm²",
        "correct": true,
        "feedback": "Correct. The rectangle covers \\(13 × 10 = 130\\), and a triangle with the same base and height is half of it: \\(130 ÷ 2 = 65\\), so \\(65\\) cm²."
      },
      {
        "text": "\\(46\\) cm²",
        "correct": false,
        "feedback": "Chose \\(46\\) cm². Worked out the rectangle's perimeter, \\(13 + 10 = 23\\) and \\(2 × 23 = 46\\), in place of its area; the rectangle covers \\(13 × 10 = 130\\), and the triangle half of it, \\(65\\).",
        "misconceptionId": "G6-TRIHALF:r5-C"
      },
      {
        "text": "\\(195\\) cm²",
        "correct": false,
        "feedback": "Chose \\(195\\) cm². Added the triangle to the rectangle, \\(130 + 65 = 195\\), as if both shapes together were asked for; only the triangle is wanted, \\(130 ÷ 2 = 65\\).",
        "misconceptionId": "G6-COMPOUND:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a diagonal cutting a rectangle into two equal triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:r5-A",
        "description": "Chose \\(130\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Gave the rectangle's own area, \\(13 × 10 = 130\\), leaving out the half; a triangle with the same base and height covers half of it, \\(130 ÷ 2 = 65\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:r5-C",
        "description": "Chose \\(46\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Worked out the rectangle's perimeter, \\(13 + 10 = 23\\) and \\(2 × 23 = 46\\), in place of its area; the rectangle covers \\(13 × 10 = 130\\), and the triangle half of it, \\(65\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-COMPOUND:r5-D",
        "description": "Chose \\(195\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the triangle to the rectangle, \\(130 + 65 = 195\\), as if both shapes together were asked for; only the triangle is wanted, \\(130 ÷ 2 = 65\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many \\(1\\) m² tiles pave a square courtyard of side \\(9\\) m?",
    "options": [
      {
        "text": "\\(72\\) tiles",
        "correct": false,
        "feedback": "Chose \\(72\\) tiles. Counted \\(8\\) rows of \\(9\\) tiles, \\(9 × 8 = 72\\), one row short; a square courtyard of side \\(9\\) m has \\(9\\) rows of \\(9\\) tiles: \\(9 × 9 = 81\\) tiles.",
        "misconceptionId": "G6-VOLLAYER:r6-A"
      },
      {
        "text": "\\(9\\) tiles",
        "correct": false,
        "feedback": "Chose \\(9\\) tiles. Counted one row of tiles along one side and stopped, but there are \\(9\\) such rows: \\(9 × 9 = 81\\) tiles.",
        "misconceptionId": "G6-VOLLAYER:r6-B"
      },
      {
        "text": "\\(36\\) tiles",
        "correct": false,
        "feedback": "Chose \\(36\\) tiles. Worked out the perimeter of the square, \\(4 × 9 = 36\\), which is a length round the edge; the tiles cover the area: \\(9 × 9 = 81\\) tiles.",
        "misconceptionId": "G6-AREAPERIM:r6-C"
      },
      {
        "text": "\\(81\\) tiles",
        "correct": true,
        "feedback": "Correct. A square of side \\(9\\) m holds \\(9\\) rows of \\(9\\) tiles of \\(1\\) m², so \\(9 × 9 = 81\\) tiles."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the \\(1\\) m² tiles on a rectangular floor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLLAYER:r6-A",
        "description": "Chose \\(72\\) tiles",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted \\(8\\) rows of \\(9\\) tiles, \\(9 × 8 = 72\\), one row short; a square courtyard of side \\(9\\) m has \\(9\\) rows of \\(9\\) tiles: \\(9 × 9 = 81\\) tiles.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-VOLLAYER:r6-B",
        "description": "Chose \\(9\\) tiles",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted one row of tiles along one side and stopped, but there are \\(9\\) such rows: \\(9 × 9 = 81\\) tiles.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r6-C",
        "description": "Chose \\(36\\) tiles",
        "rootCause": "Area and Perimeter Confused — Worked out the perimeter of the square, \\(4 × 9 = 36\\), which is a length round the edge; the tiles cover the area: \\(9 × 9 = 81\\) tiles.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A card is \\(7\\) cm long and \\(4\\) cm wide. Find its area.",
    "options": [
      {
        "text": "\\(22\\) cm²",
        "correct": false,
        "feedback": "Chose \\(22\\) cm². Went round the card's edge, \\(7 + 4 = 11\\) and \\(2 × 11 = 22\\), and gave its perimeter, the length of its border, as the area. The area is \\(7 × 4 = 28\\), so \\(28\\) cm².",
        "misconceptionId": "G6-AREAPERIM:r7-A"
      },
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Counted only the \\(1\\) cm squares along the edge of the card, \\(7 + 7 + 2 + 2 = 18\\), and missed the squares in the middle. All \\(4\\) rows of \\(7\\) count: \\(7 × 4 = 28\\), so \\(28\\) cm².",
        "misconceptionId": "G6-AREAPERIM:r7-B"
      },
      {
        "text": "\\(28\\) cm²",
        "correct": true,
        "feedback": "Correct. The card holds \\(4\\) rows of \\(7\\) squares of \\(1\\) cm²: \\(7 × 4 = 28\\), so its area is \\(28\\) cm²."
      },
      {
        "text": "\\(49\\) cm²",
        "correct": false,
        "feedback": "Chose \\(49\\) cm². Used the \\(7\\) cm length for both sides, \\(7 × 7 = 49\\), as if the card were a square. Its width is \\(4\\) cm: \\(7 × 4 = 28\\), so \\(28\\) cm².",
        "misconceptionId": "G6-REARRANGE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the area of a square garden.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:r7-A",
        "description": "Chose \\(22\\) cm²",
        "rootCause": "Area and Perimeter Confused — Went round the card's edge, \\(7 + 4 = 11\\) and \\(2 × 11 = 22\\), and gave its perimeter, the length of its border, as the area.",
        "remediation": "The area is \\(7 × 4 = 28\\), so \\(28\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r7-B",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Area and Perimeter Confused — Counted only the \\(1\\) cm squares along the edge of the card, \\(7 + 7 + 2 + 2 = 18\\), and missed the squares in the middle.",
        "remediation": "All \\(4\\) rows of \\(7\\) count: \\(7 × 4 = 28\\), so \\(28\\) cm²."
      },
      {
        "misconceptionId": "G6-REARRANGE:r7-D",
        "description": "Chose \\(49\\) cm²",
        "rootCause": "Inverse Operations Applied in Wrong Order — Used the \\(7\\) cm length for both sides, \\(7 × 7 = 49\\), as if the card were a square.",
        "remediation": "Its width is \\(4\\) cm: \\(7 × 4 = 28\\), so \\(28\\) cm²."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "How many edges does a tent shaped like a triangular prism have?",
    "options": [
      {
        "text": "\\(9\\) edges",
        "correct": true,
        "feedback": "Correct. Each triangular end has \\(3\\) edges, and \\(3\\) long edges join the two ends: \\(3 + 3 + 3 = 9\\), so \\(9\\) edges."
      },
      {
        "text": "\\(6\\) edges",
        "correct": false,
        "feedback": "Chose \\(6\\) edges. Counted only the edges round the two triangular ends, \\(3 + 3 = 6\\), and left out the \\(3\\) long edges that join the ends.",
        "misconceptionId": "G6-SOLIDPARTS:r8-B"
      },
      {
        "text": "\\(12\\) edges",
        "correct": false,
        "feedback": "Chose \\(12\\) edges. Gave the tent a box's count: a cuboid has \\(12\\) edges, but a triangular prism has triangle ends with only \\(3\\) edges each.",
        "misconceptionId": "G6-AREAPERIM:r8-C"
      },
      {
        "text": "\\(5\\) edges",
        "correct": false,
        "feedback": "Chose \\(5\\) edges. Counted the faces instead of the edges: the tent has \\(2\\) triangles and \\(3\\) rectangles, \\(2 + 3 = 5\\) faces, and an edge is a line where two faces meet.",
        "misconceptionId": "G6-SOLIDPARTS:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the edges of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:r8-B",
        "description": "Chose \\(6\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the edges round the two triangular ends, \\(3 + 3 = 6\\), and left out the \\(3\\) long edges that join the ends.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r8-C",
        "description": "Chose \\(12\\) edges",
        "rootCause": "Area and Perimeter Confused — Gave the tent a box's count: a cuboid has \\(12\\) edges, but a triangular prism has triangle ends with only \\(3\\) edges each.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:r8-D",
        "description": "Chose \\(5\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the faces instead of the edges: the tent has \\(2\\) triangles and \\(3\\) rectangles, \\(2 + 3 = 5\\) faces, and an edge is a line where two faces meet.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Which area is the same as \\(7\\) m²?",
    "options": [
      {
        "text": "\\(700\\) cm²",
        "correct": false,
        "feedback": "Chose \\(700\\) cm². Multiplied \\(7\\) by \\(100\\), the factor for one length from m to cm, but a square metre has two lengths. \\(100 × 100 = 10\\,000\\) and \\(7 × 10\\,000 = 70\\,000\\), so \\(70\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:r9-A"
      },
      {
        "text": "\\(10\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(10\\,000\\) cm². Gave the number of cm² in one square metre and stopped before taking it \\(7\\) times. \\(7 × 10\\,000 = 70\\,000\\), so \\(70\\,000\\) cm².",
        "misconceptionId": "G6-WRONGOP:r9-B"
      },
      {
        "text": "\\(70\\,000\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(1\\) m² is \\(100\\) cm by \\(100\\) cm, and \\(100 × 100 = 10\\,000\\), so \\(1\\) \\(m^{2} = 10\\,000\\) cm². Then \\(7 × 10\\,000 = 70\\,000\\), so \\(70\\,000\\) cm²."
      },
      {
        "text": "\\(1\\,400\\) cm²",
        "correct": false,
        "feedback": "Chose \\(1\\,400\\) cm². Added the two length factors, \\(100 + 100 = 200\\), then \\(7 × 200 = 1\\,400\\), where they must be multiplied. \\(100 × 100 = 10\\,000\\) and \\(7 × 10\\,000 = 70\\,000\\), so \\(70\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing m² to cm².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:r9-A",
        "description": "Chose \\(700\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied \\(7\\) by \\(100\\), the factor for one length from m to cm, but a square metre has two lengths.",
        "remediation": "\\(100 × 100 = 10\\,000\\) and \\(7 × 10\\,000 = 70\\,000\\), so \\(70\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-WRONGOP:r9-B",
        "description": "Chose \\(10\\,000\\) cm²",
        "rootCause": "Wrong Operation Substituted — Gave the number of cm² in one square metre and stopped before taking it \\(7\\) times.",
        "remediation": "\\(7 × 10\\,000 = 70\\,000\\), so \\(70\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r9-D",
        "description": "Chose \\(1\\,400\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added the two length factors, \\(100 + 100 = 200\\), then \\(7 × 200 = 1\\,400\\), where they must be multiplied.",
        "remediation": "\\(100 × 100 = 10\\,000\\) and \\(7 × 10\\,000 = 70\\,000\\), so \\(70\\,000\\) cm²."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A room is \\(7\\) m long, \\(5\\) m wide and \\(4\\) m high. Its volume?",
    "options": [
      {
        "text": "\\(16\\) m³",
        "correct": false,
        "feedback": "Chose \\(16\\) m³. Added the length, the width and the height, \\(7 + 5 + 4 = 16\\), which is a length; the space inside is \\(7 × 5 = 35\\) and \\(35 × 4 = 140\\).",
        "misconceptionId": "G6-AREAPERIM:r10-A"
      },
      {
        "text": "\\(140\\) m³",
        "correct": true,
        "feedback": "Correct. The volume is length × width × height: \\(7 × 5 = 35\\) and \\(35 × 4 = 140\\), so \\(140\\) m³."
      },
      {
        "text": "\\(166\\) m³",
        "correct": false,
        "feedback": "Chose \\(166\\) m³. Worked out the area of the six faces, \\(35 + 28 + 20 = 83\\) and \\(2 × 83 = 166\\), and gave that surface area as the volume; the space inside is \\(35 × 4 = 140\\).",
        "misconceptionId": "G6-VOLSA:r10-C"
      },
      {
        "text": "\\(39\\) m³",
        "correct": false,
        "feedback": "Chose \\(39\\) m³. Multiplied two edges and then added the third, \\(7 × 5 = 35\\) and \\(35 + 4 = 39\\); all three edges are multiplied, \\(35 × 4 = 140\\).",
        "misconceptionId": "G6-SOLIDPARTS:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the volume of a brick from its three edges; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:r10-A",
        "description": "Chose \\(16\\) m³",
        "rootCause": "Area and Perimeter Confused — Added the length, the width and the height, \\(7 + 5 + 4 = 16\\), which is a length; the space inside is \\(7 × 5 = 35\\) and \\(35 × 4 = 140\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-VOLSA:r10-C",
        "description": "Chose \\(166\\) m³",
        "rootCause": "Volume and Surface Area Confused — Worked out the area of the six faces, \\(35 + 28 + 20 = 83\\) and \\(2 × 83 = 166\\), and gave that surface area as the volume; the space inside is \\(35 × 4 = 140\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:r10-D",
        "description": "Chose \\(39\\) m³",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Multiplied two edges and then added the third, \\(7 × 5 = 35\\) and \\(35 + 4 = 39\\); all three edges are multiplied, \\(35 × 4 = 140\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "Sail: slant side \\(10\\) m, base \\(18\\) m, height \\(9\\) m. Find its area.",
    "options": [
      {
        "text": "\\(90\\) m²",
        "correct": false,
        "feedback": "Chose \\(90\\) m². Used the \\(10\\) m slant side as the height: \\(18 × 10 = 180\\) and \\(180 ÷ 2 = 90\\); the height is the \\(9\\) m length, which meets the base at a right angle.",
        "misconceptionId": "G6-SLANT:r11-A"
      },
      {
        "text": "\\(37\\) m²",
        "correct": false,
        "feedback": "Chose \\(37\\) m². Added every length given, \\(18 + 9 + 10 = 37\\), which measures no area; the height is not a side, and the area is half of \\(18 × 9\\).",
        "misconceptionId": "G6-TRIHALF:r11-B"
      },
      {
        "text": "\\(45\\) m²",
        "correct": false,
        "feedback": "Chose \\(45\\) m². Paired the slant side with the height, \\(10 × 9 = 90\\) and \\(90 ÷ 2 = 45\\), leaving out the base; the base is the \\(18\\) m side, and the height stands on it.",
        "misconceptionId": "G6-SLANT:r11-C"
      },
      {
        "text": "\\(81\\) m²",
        "correct": true,
        "feedback": "Correct. The perpendicular height is \\(9\\) m, not the slant side, so \\(18 × 9 = 162\\) and \\(162 ÷ 2 = 81\\), giving \\(81\\) m²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a triangle with a slant side given.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SLANT:r11-A",
        "description": "Chose \\(90\\) m²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the \\(10\\) m slant side as the height: \\(18 × 10 = 180\\) and \\(180 ÷ 2 = 90\\); the height is the \\(9\\) m length, which meets the base at a right angle.",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G6-TRIHALF:r11-B",
        "description": "Chose \\(37\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added every length given, \\(18 + 9 + 10 = 37\\), which measures no area; the height is not a side, and the area is half of \\(18 × 9\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-SLANT:r11-C",
        "description": "Chose \\(45\\) m²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Paired the slant side with the height, \\(10 × 9 = 90\\) and \\(90 ÷ 2 = 45\\), leaving out the base; the base is the \\(18\\) m side, and the height stands on it.",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Does a rectangle with a longer perimeter always have a larger area?",
    "options": [
      {
        "text": "No: \\(10\\) cm by \\(1\\) cm has perimeter \\(22\\) cm and area \\(10\\) cm², but \\(5\\) cm by \\(4\\) cm has \\(18\\) cm and \\(20\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(10 + 1 = 11\\) and \\(2 × 11 = 22\\), so the long thin rectangle has perimeter \\(22\\) cm and area \\(10 × 1 = 10\\), which is \\(10\\) cm²; \\(5 + 4 = 9\\) and \\(2 × 9 = 18\\), so the other has perimeter \\(18\\) cm but area \\(5 × 4 = 20\\), which is \\(20\\) cm². The longer perimeter has the smaller area, so the answer is no."
      },
      {
        "text": "No: a square of side \\(5\\) cm has area \\(25\\) cm², more than its perimeter of \\(20\\) cm",
        "correct": false,
        "feedback": "Chose No: a square of side \\(5\\) cm has area \\(25\\) cm², more than its perimeter of \\(20\\) cm. Compared an area with a perimeter as if they were the same kind of measure; the claim compares two rectangles, and one square on its own cannot test it.",
        "misconceptionId": "G6-AREAPERIM:r12-B"
      },
      {
        "text": "Yes: \\(3\\) cm by \\(2\\) cm has perimeter \\(10\\) cm and area \\(6\\) cm², and \\(6\\) cm by \\(4\\) cm has \\(20\\) cm and \\(24\\) cm²",
        "correct": false,
        "feedback": "Chose Yes: \\(3\\) cm by \\(2\\) cm has perimeter \\(10\\) cm and area \\(6\\) cm², and \\(6\\) cm by \\(4\\) cm has \\(20\\) cm and \\(24\\) cm². Accepted the claim from one example that fits it; a claim about every rectangle needs a search for a pair that breaks it, and \\(10\\) cm by \\(1\\) cm against \\(5\\) cm by \\(4\\) cm does.",
        "misconceptionId": "G6-ALWAYSTRUE:r12-C"
      },
      {
        "text": "Yes: \\(10\\) cm by \\(1\\) cm has perimeter \\(22\\) cm and area \\(22\\) cm², more than \\(20\\) cm² for \\(5\\) cm by \\(4\\) cm",
        "correct": false,
        "feedback": "Chose Yes: \\(10\\) cm by \\(1\\) cm has perimeter \\(22\\) cm and area \\(22\\) cm², more than \\(20\\) cm² for \\(5\\) cm by \\(4\\) cm. Added the four sides for the area as well, \\(10 + 1 + 10 + 1 = 22\\), which is the perimeter again; the area is \\(10 × 1 = 10\\), so \\(10\\) cm², less than \\(20\\) cm².",
        "misconceptionId": "G6-AREAPERIM:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing whether rectangles with equal areas share a perimeter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:r12-B",
        "description": "Chose No: a square of side \\(5\\) cm has area \\(25\\) cm², more than its perimeter of \\(20\\) cm",
        "rootCause": "Area and Perimeter Confused — Compared an area with a perimeter as if they were the same kind of measure; the claim compares two rectangles, and one square on its own cannot test it.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:r12-C",
        "description": "Chose Yes: \\(3\\) cm by \\(2\\) cm has perimeter \\(10\\) cm and area \\(6\\) cm², and \\(6\\) cm by \\(4\\) cm has \\(20\\) cm and \\(24\\) cm²",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the claim from one example that fits it; a claim about every rectangle needs a search for a pair that breaks it, and \\(10\\) cm by \\(1\\) cm against \\(5\\) cm by \\(4\\) cm does.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r12-D",
        "description": "Chose Yes: \\(10\\) cm by \\(1\\) cm has perimeter \\(22\\) cm and area \\(22\\) cm², more than \\(20\\) cm² for \\(5\\) cm by \\(4\\) cm",
        "rootCause": "Area and Perimeter Confused — Added the four sides for the area as well, \\(10 + 1 + 10 + 1 = 22\\), which is the perimeter again; the area is \\(10 × 1 = 10\\), so \\(10\\) cm², less than \\(20\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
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
  title: "Perimeter, Area and Volume — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Perimeter and area of rectilinear shapes, units of area and hectares, the area of a triangle and compound shapes, 3D shapes, views and nets, volume and surface area of cubes and cuboids, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: the perimeter and area of shapes made of rectangles, units of area and hectares, the area of a triangle and of shapes made of rectangles and triangles, 3D shapes with their views and nets, the volume and surface area of cubes and cuboids, and problems that need two of these at once. Write your working on paper before you choose. Areas are measured in square units, written mm², cm² and m², and in hectares, written ha; volumes in cubic units, written mm³, cm³ and m³. Where a question uses letters, l, w and h stand for a length, a width and a height, b for a base, and V for a volume; each question says so. A large number is written with a comma between the thousands and the hundreds. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
