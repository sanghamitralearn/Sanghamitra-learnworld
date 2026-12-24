// Areas and Solids — Grade 8, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch21-areas-solids-level-1.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch21AreasSolidsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-21-areas-solids";
const CHAPTER_NAME = "Areas and Solids";
const LEVEL = 1;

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
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A right triangle has legs \\(6\\) cm and \\(5\\) cm. What is its area?",
    "options": [
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Multiplied the two legs and did not halve the result, so \\(6 × 5 = 30\\). A triangle is half of that rectangle, which is \\(15\\) cm².",
        "misconceptionId": "G8-TRIHALF:w1-A"
      },
      {
        "text": "\\(11\\) cm²",
        "correct": false,
        "feedback": "Chose \\(11\\) cm². Added the two legs instead of multiplying them, so \\(6 + 5 = 11\\). The area needs the product halved, \\(6 × 5 ÷ 2 = 15\\) cm².",
        "misconceptionId": "G8-OPSWAP:w1-B"
      },
      {
        "text": "\\(15\\) cm²",
        "correct": true,
        "feedback": "Correct. The two legs meet at the right angle, so they are the base and the height, and area = \\(6 × 5 ÷ 2 = 15\\) cm²."
      },
      {
        "text": "\\(22\\) cm²",
        "correct": false,
        "feedback": "Chose \\(22\\) cm². Added the two legs and doubled the sum, as for a perimeter, so \\(2 × (6 + 5) = 22\\). The area is \\(6 × 5 ÷ 2 = 15\\) cm².",
        "misconceptionId": "G8-AREAPERIM:w1-D"
      }
    ],
    "retryHint": "Sketch the triangle, mark the right angle, and decide which two sides can act as the base and the height before you calculate.",
    "backward": "Stage 7 7Gg.05, the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:w1-A",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the two legs and did not halve the result, so \\(6 × 5 = 30\\).",
        "remediation": "A triangle is half of that rectangle, which is \\(15\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:w1-B",
        "description": "Chose \\(11\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the two legs instead of multiplying them, so \\(6 + 5 = 11\\).",
        "remediation": "The area needs the product halved, \\(6 × 5 ÷ 2 = 15\\) cm²."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w1-D",
        "description": "Chose \\(22\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the two legs and doubled the sum, as for a perimeter, so \\(2 × (6 + 5) = 22\\).",
        "remediation": "The area is \\(6 × 5 ÷ 2 = 15\\) cm²."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A rectangular sheet is \\(17\\) cm long and \\(4\\) cm wide. It is cut along a diagonal into two triangles. What is the area of one triangle?",
    "options": [
      {
        "text": "\\(68\\) cm²",
        "correct": false,
        "feedback": "Chose \\(68\\) cm². Multiplied the length by the width, \\(17 × 4 = 68\\), which is the whole sheet, and did not share it between the two triangles. One triangle is \\(68 ÷ 2 = 34\\) cm².",
        "misconceptionId": "G8-VOLLAYER:w2-A"
      },
      {
        "text": "\\(34\\) cm²",
        "correct": true,
        "feedback": "Correct. The sheet has area \\(17 × 4 = 68\\) cm² and the diagonal cuts it into two equal triangles, so one triangle is \\(68 ÷ 2 = 34\\) cm²."
      },
      {
        "text": "\\(21\\) cm²",
        "correct": false,
        "feedback": "Chose \\(21\\) cm². Added the length and the width, \\(17 + 4 = 21\\), but an area comes from multiplying. The sheet is \\(17 × 4 = 68\\) cm², so one triangle is \\(68 ÷ 2 = 34\\) cm².",
        "misconceptionId": "G8-VOLLAYER:w2-C"
      },
      {
        "text": "\\(13\\) cm²",
        "correct": false,
        "feedback": "Chose \\(13\\) cm². Subtracted the width from the length, \\(17 − 4 = 13\\), but an area comes from multiplying. The sheet is \\(17 × 4 = 68\\) cm², so one triangle is \\(68 ÷ 2 = 34\\) cm².",
        "misconceptionId": "G8-VOLLAYER:w2-D"
      }
    ],
    "retryHint": "Find the area of the whole rectangle first, then think about how many equal triangles the diagonal makes.",
    "backward": "Stage 7 7Gg.05, the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:w2-A",
        "description": "Chose \\(68\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the length by the width, \\(17 × 4 = 68\\), which is the whole sheet, and did not share it between the two triangles.",
        "remediation": "One triangle is \\(68 ÷ 2 = 34\\) cm²."
      },
      {
        "misconceptionId": "G8-VOLLAYER:w2-C",
        "description": "Chose \\(21\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the length and the width, \\(17 + 4 = 21\\), but an area comes from multiplying.",
        "remediation": "The sheet is \\(17 × 4 = 68\\) cm², so one triangle is \\(68 ÷ 2 = 34\\) cm²."
      },
      {
        "misconceptionId": "G8-VOLLAYER:w2-D",
        "description": "Chose \\(13\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Subtracted the width from the length, \\(17 − 4 = 13\\), but an area comes from multiplying.",
        "remediation": "The sheet is \\(17 × 4 = 68\\) cm², so one triangle is \\(68 ÷ 2 = 34\\) cm²."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A paper flag is a triangle with base \\(14\\) cm and perpendicular height \\(5\\) cm. What is the area of the flag?",
    "options": [
      {
        "text": "\\(35\\) cm²",
        "correct": true,
        "feedback": "Correct. The area of a triangle is half of base times height, so ½ × \\(14 × 5 = 35\\) cm²."
      },
      {
        "text": "\\(70\\) cm²",
        "correct": false,
        "feedback": "Chose \\(70\\) cm². Multiplied the base by the height, \\(14 × 5 = 70\\), and forgot to halve it. A triangle is half of base times height, so the area is ½ × \\(14 × 5 = 35\\) cm².",
        "misconceptionId": "G8-TRIHALF:w3-B"
      },
      {
        "text": "\\(19\\) cm²",
        "correct": false,
        "feedback": "Chose \\(19\\) cm². Added the base and the height, \\(14 + 5 = 19\\), instead of finding an area. The area is half of base times height, ½ × \\(14 × 5 = 35\\) cm².",
        "misconceptionId": "G8-VOLLAYER:w3-C"
      },
      {
        "text": "\\(7\\) cm²",
        "correct": false,
        "feedback": "Chose \\(7\\) cm². Halved the base, \\(14 ÷ 2 = 7\\), and stopped without multiplying by the height. The area is ½ × \\(14 × 5 = 35\\) cm².",
        "misconceptionId": "G8-TRIHALF:w3-D"
      }
    ],
    "retryHint": "Draw the triangle, mark the base and the perpendicular height, and decide which two lengths its area needs.",
    "backward": "Stage 7 7Gg.05 covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:w3-B",
        "description": "Chose \\(70\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the base by the height, \\(14 × 5 = 70\\), and forgot to halve it.",
        "remediation": "A triangle is half of base times height, so the area is ½ × \\(14 × 5 = 35\\) cm²."
      },
      {
        "misconceptionId": "G8-VOLLAYER:w3-C",
        "description": "Chose \\(19\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the base and the height, \\(14 + 5 = 19\\), instead of finding an area.",
        "remediation": "The area is half of base times height, ½ × \\(14 × 5 = 35\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:w3-D",
        "description": "Chose \\(7\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the base, \\(14 ÷ 2 = 7\\), and stopped without multiplying by the height.",
        "remediation": "The area is ½ × \\(14 × 5 = 35\\) cm²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A circular coaster has a diameter of \\(18\\) cm. What is the radius of the coaster?",
    "options": [
      {
        "text": "\\(36\\) cm",
        "correct": false,
        "feedback": "Chose \\(36\\) cm. Doubled the diameter, \\(18 × 2 = 36\\), instead of halving it; the radius is half the diameter.",
        "misconceptionId": "G8-OPSWAP:w4-A"
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Divided the diameter by \\(3\\), \\(18 ÷ 3 = 6\\), instead of by \\(2\\); the radius is half the diameter, \\(9\\) cm.",
        "misconceptionId": "G8-WRONGOP:w4-B"
      },
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Took the diameter as the radius without halving it; the radius is \\(18 ÷ 2 = 9\\) cm.",
        "misconceptionId": "G8-TRIHALF:w4-C"
      },
      {
        "text": "\\(9\\) cm",
        "correct": true,
        "feedback": "Correct. The radius is half the diameter, \\(18 ÷ 2 = 9\\), so \\(9\\) cm."
      }
    ],
    "retryHint": "Sketch the circle, mark its centre, and decide which line from the centre to the edge the question asks for.",
    "backward": "Stage 7 7Gg.03, the radius and the diameter of a circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:w4-A",
        "description": "Chose \\(36\\) cm",
        "rootCause": "Wrong Operation Substituted — Doubled the diameter, \\(18 × 2 = 36\\), instead of halving it; the radius is half the diameter.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-WRONGOP:w4-B",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Wrong Operation Substituted — Divided the diameter by \\(3\\), \\(18 ÷ 3 = 6\\), instead of by \\(2\\); the radius is half the diameter, \\(9\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-TRIHALF:w4-C",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the diameter as the radius without halving it; the radius is \\(18 ÷ 2 = 9\\) cm.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A closed box has the shape of a cuboid. How many flat faces does the box have?",
    "options": [
      {
        "text": "\\(4\\) faces",
        "correct": false,
        "feedback": "Chose \\(4\\) faces. Counted only the four walls of the box and left out the top and the bottom, which are faces too.",
        "misconceptionId": "G8-FACECOUNT:w5-A"
      },
      {
        "text": "\\(6\\) faces",
        "correct": true,
        "feedback": "Correct. The top and the bottom are \\(2\\) faces and the four walls are \\(4\\) more, so \\(2 + 4 = 6\\) faces."
      },
      {
        "text": "\\(8\\) faces",
        "correct": false,
        "feedback": "Chose \\(8\\) faces. Counted the corners of the box instead of its faces, and a cuboid has \\(8\\) corners but only \\(6\\) faces.",
        "misconceptionId": "G8-SOLIDPARTS:w5-C"
      },
      {
        "text": "\\(12\\) faces",
        "correct": false,
        "feedback": "Chose \\(12\\) faces. Counted the edges of the box instead of its faces, and a cuboid has \\(12\\) edges but only \\(6\\) faces.",
        "misconceptionId": "G8-SOLIDPARTS:w5-D"
      }
    ],
    "retryHint": "Picture the top and the bottom of the box first, then walk round the four walls.",
    "backward": "Stage 8 8Gg.05, faces, edges and vertices of a solid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:w5-A",
        "description": "Chose \\(4\\) faces",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only the four walls of the box and left out the top and the bottom, which are faces too.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:w5-C",
        "description": "Chose \\(8\\) faces",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the corners of the box instead of its faces, and a cuboid has \\(8\\) corners but only \\(6\\) faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:w5-D",
        "description": "Chose \\(12\\) faces",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the edges of the box instead of its faces, and a cuboid has \\(12\\) edges but only \\(6\\) faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A cube is made by folding a net of six equal squares. Each square has side \\(14\\) cm. What is the length of one edge of the cube?",
    "options": [
      {
        "text": "\\(84\\) cm",
        "correct": false,
        "feedback": "Chose \\(84\\) cm. Multiplied the number of squares by the side, \\(6 × 14 = 84\\), which adds up six sides. One edge of the cube is one side of one square, so it is \\(14\\) cm.",
        "misconceptionId": "G8-WRONGOP:w6-A"
      },
      {
        "text": "\\(196\\) cm",
        "correct": false,
        "feedback": "Chose \\(196\\) cm. Multiplied the side by itself, \\(14 × 14 = 196\\), which is the area of one square in cm² and not a length. The edge of the cube is \\(14\\) cm.",
        "misconceptionId": "G8-RECTSQUARE:w6-B"
      },
      {
        "text": "\\(14\\) cm",
        "correct": true,
        "feedback": "Correct. Each edge of the cube is one side of a square of the net, so the edge is \\(14\\) cm."
      },
      {
        "text": "\\(56\\) cm",
        "correct": false,
        "feedback": "Chose \\(56\\) cm. Added the four sides of one square, \\(4 × 14 = 56\\), which is the perimeter of the square. One edge of the cube is a single side, \\(14\\) cm.",
        "misconceptionId": "G8-AREAPERIM:w6-D"
      }
    ],
    "retryHint": "Look at one square of the net and ask which part of that square becomes an edge of the cube.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a net folding to a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w6-A",
        "description": "Chose \\(84\\) cm",
        "rootCause": "Wrong Operation Substituted — Multiplied the number of squares by the side, \\(6 × 14 = 84\\), which adds up six sides.",
        "remediation": "One edge of the cube is one side of one square, so it is \\(14\\) cm."
      },
      {
        "misconceptionId": "G8-RECTSQUARE:w6-B",
        "description": "Chose \\(196\\) cm",
        "rootCause": "Area Found From One Side Only (Rectangle Area) — Multiplied the side by itself, \\(14 × 14 = 196\\), which is the area of one square in cm² and not a length.",
        "remediation": "The edge of the cube is \\(14\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w6-D",
        "description": "Chose \\(56\\) cm",
        "rootCause": "Area and Perimeter Confused — Added the four sides of one square, \\(4 × 14 = 56\\), which is the perimeter of the square.",
        "remediation": "One edge of the cube is a single side, \\(14\\) cm."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A rectangular plot is \\(12\\) m long and \\(5\\) m wide. Paving it costs \\(30\\) rupees for each m². What is the cost of paving the whole plot, in rupees?",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Multiplied \\(12\\) by \\(5\\) to get the area and stopped there. That is \\(60\\) m², which is an area and not a cost; the cost is \\(60 × 30 = 1\\,800\\) rupees.",
        "misconceptionId": "G8-OTHER:w7-A"
      },
      {
        "text": "\\(1\\,020\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,020\\). Used the perimeter of the plot instead of its area, so \\(2 × (12 + 5) × 30 = 1\\,020\\). Paving covers the surface, so the area \\(60\\) m² is needed and the cost is \\(1\\,800\\) rupees.",
        "misconceptionId": "G8-AREAPERIM:w7-B"
      },
      {
        "text": "\\(360\\)",
        "correct": false,
        "feedback": "Chose \\(360\\). Used the length only with the rate, so \\(12 × 30 = 360\\). The width \\(5\\) m must be used as well: the area is \\(60\\) m² and the cost is \\(60 × 30 = 1\\,800\\) rupees.",
        "misconceptionId": "G8-VOLLAYER:w7-C"
      },
      {
        "text": "\\(1\\,800\\)",
        "correct": true,
        "feedback": "Correct. Area = \\(12 × 5 = 60\\) m², so cost = \\(60 × 30 = 1\\,800\\) rupees."
      }
    ],
    "retryHint": "First decide what the paving covers and which measurement of the plot that needs, then decide how the price of one unit of area is used.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a cost at a rate per m².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w7-A",
        "description": "Chose \\(60\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(12\\) by \\(5\\) to get the area and stopped there.",
        "remediation": "That is \\(60\\) m², which is an area and not a cost; the cost is \\(60 × 30 = 1\\,800\\) rupees."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w7-B",
        "description": "Chose \\(1\\,020\\)",
        "rootCause": "Area and Perimeter Confused — Used the perimeter of the plot instead of its area, so \\(2 × (12 + 5) × 30 = 1\\,020\\).",
        "remediation": "Paving covers the surface, so the area \\(60\\) m² is needed and the cost is \\(1\\,800\\) rupees."
      },
      {
        "misconceptionId": "G8-VOLLAYER:w7-C",
        "description": "Chose \\(360\\)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Used the length only with the rate, so \\(12 × 30 = 360\\).",
        "remediation": "The width \\(5\\) m must be used as well: the area is \\(60\\) m² and the cost is \\(60 × 30 = 1\\,800\\) rupees."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A circular lid has a radius of \\(6\\) cm. Leave your answer in terms of pi. What is the area of the lid?",
    "options": [
      {
        "text": "\\(36\\) pi cm²",
        "correct": true,
        "feedback": "Correct. The area is pi times the radius times the radius, \\(6 × 6 = 36\\), so \\(36\\) pi cm²."
      },
      {
        "text": "\\(12\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(12\\) pi cm². Doubled the radius, \\(2 × 6 = 12\\), as in the distance round the lid, instead of finding the space inside it with the radius twice.",
        "misconceptionId": "G8-AREAPERIM:w8-B"
      },
      {
        "text": "\\(144\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(144\\) pi cm². Doubled the radius to a diameter, \\(6 × 2 = 12\\), and squared it, \\(12 × 12 = 144\\), instead of squaring the radius \\(6\\).",
        "misconceptionId": "G8-OPSWAP:w8-C"
      },
      {
        "text": "\\(6\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(6\\) pi cm². Multiplied pi by the radius once, giving \\(6\\), and forgot to multiply by the radius again.",
        "misconceptionId": "G8-WORKBACK:w8-D"
      }
    ],
    "retryHint": "Write the radius on a sketch of the lid, then recall which formula measures the space inside a circle.",
    "backward": "Stage 9 Chapter 7, the area of a circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:w8-B",
        "description": "Chose \\(12\\) pi cm²",
        "rootCause": "Area and Perimeter Confused — Doubled the radius, \\(2 × 6 = 12\\), as in the distance round the lid, instead of finding the space inside it with the radius twice.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-OPSWAP:w8-C",
        "description": "Chose \\(144\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Doubled the radius to a diameter, \\(6 × 2 = 12\\), and squared it, \\(12 × 12 = 144\\), instead of squaring the radius \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-WORKBACK:w8-D",
        "description": "Chose \\(6\\) pi cm²",
        "rootCause": "Inverse Operation Not Used When Working Back — Multiplied pi by the radius once, giving \\(6\\), and forgot to multiply by the radius again.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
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
    "question": "A tile is a trapezium with parallel sides \\(7\\) cm and \\(11\\) cm, which are \\(6\\) cm apart. What is the area of the tile?",
    "options": [
      {
        "text": "\\(108\\) cm²",
        "correct": false,
        "feedback": "Chose \\(108\\) cm². Added the parallel sides and multiplied by the height without halving, so \\((7 + 11) × 6 = 108\\). The area is half of that, \\(54\\) cm².",
        "misconceptionId": "G8-TRIHALF:d1-A"
      },
      {
        "text": "\\(54\\) cm²",
        "correct": true,
        "feedback": "Correct. Area = \\((7 + 11) × 6 ÷ 2 = 54\\) cm²."
      },
      {
        "text": "\\(15\\) cm²",
        "correct": false,
        "feedback": "Chose \\(15\\) cm². Took half the sum of the parallel sides and added the height instead of multiplying by it, so \\((7 + 11) ÷ 2 + 6 = 15\\). The half-sum \\(9\\) must be multiplied by the height \\(6\\), which gives \\(54\\) cm².",
        "misconceptionId": "G8-OPSWAP:d1-C"
      },
      {
        "text": "\\(231\\) cm²",
        "correct": false,
        "feedback": "Chose \\(231\\) cm². Multiplied the parallel sides instead of adding them, so \\(7 × 11 × 6 ÷ 2 = 231\\). The two sides must be added, and then \\((7 + 11) × 6 ÷ 2 = 54\\) cm².",
        "misconceptionId": "G8-OPSWAP:d1-D"
      }
    ],
    "backward": "Stage 8 8Gg.04, the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d1-A",
        "description": "Chose \\(108\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving, so \\((7 + 11) × 6 = 108\\).",
        "remediation": "The area is half of that, \\(54\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d1-C",
        "description": "Chose \\(15\\) cm²",
        "rootCause": "Wrong Operation Substituted — Took half the sum of the parallel sides and added the height instead of multiplying by it, so \\((7 + 11) ÷ 2 + 6 = 15\\).",
        "remediation": "The half-sum \\(9\\) must be multiplied by the height \\(6\\), which gives \\(54\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d1-D",
        "description": "Chose \\(231\\) cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the parallel sides instead of adding them, so \\(7 × 11 × 6 ÷ 2 = 231\\).",
        "remediation": "The two sides must be added, and then \\((7 + 11) × 6 ÷ 2 = 54\\) cm²."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "In the figure, the diagonals of rhombus ABCD are \\(AC = 14\\) cm and \\(BD = 10\\) cm. What is the area of the rhombus?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 359.139 299.728\" width=\"359.139\" height=\"299.728\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.278,223.65 232.278,223.65 282.861,76.078 126.861,76.078\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"76.278\" y1=\"223.65\" x2=\"282.861\" y2=\"76.078\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"232.278\" y1=\"223.65\" x2=\"126.861\" y2=\"76.078\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 169.838 156.816 L 176.79 166.548 L 186.522 159.596\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"231.206\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.835\" y=\"234.228\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"293.439\" y=\"68.522\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"119.304\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(140\\) cm²",
        "correct": false,
        "feedback": "Chose \\(140\\) cm². Multiplied the two diagonals and stopped, \\(14 × 10 = 140\\), without halving. The area of a rhombus is half the product of its diagonals: \\(14 × 10 ÷ 2 = 70\\) cm².",
        "misconceptionId": "G8-TRIHALF:d2-A"
      },
      {
        "text": "\\(35\\) cm²",
        "correct": false,
        "feedback": "Chose \\(35\\) cm². Halved one diagonal to \\(7\\) cm and then halved the product as well, \\(7 × 10 ÷ 2 = 35\\), so the halving was done twice. One halving is enough: \\(14 × 10 ÷ 2 = 70\\) cm².",
        "misconceptionId": "G8-TRIHALF:d2-B"
      },
      {
        "text": "\\(24\\) cm²",
        "correct": false,
        "feedback": "Chose \\(24\\) cm². Added the diagonals, \\(14 + 10 = 24\\), instead of multiplying them and halving. The area is \\(14 × 10 ÷ 2 = 70\\) cm².",
        "misconceptionId": "G8-OPSWAP:d2-C"
      },
      {
        "text": "\\(70\\) cm²",
        "correct": true,
        "feedback": "Correct. The area of a rhombus is half the product of its diagonals: \\(14 × 10 ÷ 2 = 70\\) cm²."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a rhombus from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d2-A",
        "description": "Chose \\(140\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the two diagonals and stopped, \\(14 × 10 = 140\\), without halving.",
        "remediation": "The area of a rhombus is half the product of its diagonals: \\(14 × 10 ÷ 2 = 70\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:d2-B",
        "description": "Chose \\(35\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved one diagonal to \\(7\\) cm and then halved the product as well, \\(7 × 10 ÷ 2 = 35\\), so the halving was done twice.",
        "remediation": "One halving is enough: \\(14 × 10 ÷ 2 = 70\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d2-C",
        "description": "Chose \\(24\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the diagonals, \\(14 + 10 = 24\\), instead of multiplying them and halving.",
        "remediation": "The area is \\(14 × 10 ÷ 2 = 70\\) cm²."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "In the figure, a hall plan is a rectangle with a triangular end. Find the total area of the hall.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 408.0 408.0\" width=\"408.0\" height=\"408.0\" role=\"img\" aria-label=\"A shape made of a rectangle 10 m wide and 6 m tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the middle of that edge. The triangle's perpendicular height is 4 m, drawn as a dashed line from the apex with a right-angle mark.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 10 m wide and 6 m tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the middle of that edge. The triangle's perpendicular height is 4 m, drawn as a dashed line from the apex with a right-angle mark.</title>\n<path class=\"outline\" d=\"M 74.0 334.0 L 334.0 334.0 L 334.0 178.0 L 204.0 74.0 L 74.0 178.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"74.0\" y1=\"178.0\" x2=\"334.0\" y2=\"178.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"360.0\" x2=\"334.0\" y2=\"360.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"356.0\" x2=\"74.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"334.0\" y1=\"356.0\" x2=\"334.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"204.0\" y=\"377.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 m</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"334.0\" x2=\"48.0\" y2=\"178.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"334.0\" x2=\"52.0\" y2=\"334.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"178.0\" x2=\"52.0\" y2=\"178.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"260.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 m</text>\n<line class=\"altitude\" data-key=\"height\" x1=\"204.0\" y1=\"74.0\" x2=\"204.0\" y2=\"178.0\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<path class=\"right-angle\" d=\"M 204.0 167.0 L 215.0 167.0 L 215.0 178.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"height\" x=\"222.7\" y=\"129.9\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(100\\) m²",
        "correct": false,
        "feedback": "Chose \\(100\\) m². Found the triangle as \\(10 × 4 = 40\\) m² without halving, then added the rectangle, \\(60 + 40 = 100\\) m². A triangle is half of base times height, so it is \\(20\\) m² and the hall is \\(80\\) m².",
        "misconceptionId": "G8-TRIHALF:d3-A"
      },
      {
        "text": "\\(60\\) m²",
        "correct": false,
        "feedback": "Chose \\(60\\) m². Found the area of the rectangle only, \\(10 × 6 = 60\\) m², and left out the triangular end. The triangle adds ½ × \\(10 × 4 = 20\\) m², so the hall is \\(80\\) m².",
        "misconceptionId": "G8-PRISMENDS:d3-B"
      },
      {
        "text": "\\(80\\) m²",
        "correct": true,
        "feedback": "Correct. The rectangle has area \\(10 × 6 = 60\\) m² and the triangle has area ½ × \\(10 × 4 = 20\\) m², so the hall is \\(60 + 20 = 80\\) m²."
      },
      {
        "text": "\\(74\\) m²",
        "correct": false,
        "feedback": "Chose \\(74\\) m². Added the triangle's base and height, \\(10 + 4 = 14\\), to the rectangle's \\(60\\) m² instead of using the triangle's area. The triangle's area is ½ × \\(10 × 4 = 20\\) m², so the hall is \\(60 + 20 = 80\\) m².",
        "misconceptionId": "G8-COMPOUND:d3-D"
      }
    ],
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d3-A",
        "description": "Chose \\(100\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the triangle as \\(10 × 4 = 40\\) m² without halving, then added the rectangle, \\(60 + 40 = 100\\) m².",
        "remediation": "A triangle is half of base times height, so it is \\(20\\) m² and the hall is \\(80\\) m²."
      },
      {
        "misconceptionId": "G8-PRISMENDS:d3-B",
        "description": "Chose \\(60\\) m²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Found the area of the rectangle only, \\(10 × 6 = 60\\) m², and left out the triangular end.",
        "remediation": "The triangle adds ½ × \\(10 × 4 = 20\\) m², so the hall is \\(80\\) m²."
      },
      {
        "misconceptionId": "G8-COMPOUND:d3-D",
        "description": "Chose \\(74\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the triangle's base and height, \\(10 + 4 = 14\\), to the rectangle's \\(60\\) m² instead of using the triangle's area.",
        "remediation": "The triangle's area is ½ × \\(10 × 4 = 20\\) m², so the hall is \\(60 + 20 = 80\\) m²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A round table top has a radius of \\(21\\) cm. Take pi = \\(\\frac{22}{7}\\). What is the circumference of the table top?",
    "options": [
      {
        "text": "\\(132\\) cm",
        "correct": true,
        "feedback": "Correct. The diameter is \\(2 × 21 = 42\\) cm and the circumference is pi times the diameter, \\(\\frac{22}{7} × 42 = 132\\), so \\(132\\) cm."
      },
      {
        "text": "\\(66\\) cm",
        "correct": false,
        "feedback": "Chose \\(66\\) cm. Multiplied pi by the radius, \\(\\frac{22}{7} × 21 = 66\\), and forgot the factor \\(2\\); the circumference needs \\(2\\) × pi × radius.",
        "misconceptionId": "G8-FACTORS:d4-B"
      },
      {
        "text": "\\(264\\) cm",
        "correct": false,
        "feedback": "Chose \\(264\\) cm. Doubled the diameter again: with the diameter \\(42\\) in \\(2\\) × pi × \\(r\\), \\(\\frac{22}{7} × 42 = 132\\) was doubled to \\(264\\), instead of using the radius \\(21\\).",
        "misconceptionId": "G8-WORKBACK:d4-C"
      },
      {
        "text": "\\(126\\) cm",
        "correct": false,
        "feedback": "Chose \\(126\\) cm. Replaced pi by \\(3\\), \\(2 × 3 × 21 = 126\\), though the stem says to take pi = \\(\\frac{22}{7}\\).",
        "misconceptionId": "G8-PIVALUE:d4-D"
      }
    ],
    "backward": "Stage 8 8Gg.02, the circumference of a circle from pi and the diameter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORS:d4-B",
        "description": "Chose \\(66\\) cm",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied pi by the radius, \\(\\frac{22}{7} × 21 = 66\\), and forgot the factor \\(2\\); the circumference needs \\(2\\) × pi × radius.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G8-WORKBACK:d4-C",
        "description": "Chose \\(264\\) cm",
        "rootCause": "Inverse Operation Not Used When Working Back — Doubled the diameter again: with the diameter \\(42\\) in \\(2\\) × pi × \\(r\\), \\(\\frac{22}{7} × 42 = 132\\) was doubled to \\(264\\), instead of using the radius \\(21\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G8-PIVALUE:d4-D",
        "description": "Chose \\(126\\) cm",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Replaced pi by \\(3\\), \\(2 × 3 × 21 = 126\\), though the stem says to take pi = \\(\\frac{22}{7}\\).",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "The figure shows unit cubes stacked on a grid. How many unit cubes make up the stack?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 249.904 270\" width=\"249.904\" height=\"270\" role=\"img\" aria-label=\"An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 0, 2, 2; front row: 3, 2, 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 0, 2, 2; front row: 3, 2, 1.</title>\n<polygon class=\"face-front\" points=\"60,165 85.981,180 85.981,150 60,135\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"189.904,180 163.923,195 163.923,165 189.904,150\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,180 111.962,195 111.962,165 85.981,150\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"137.942,90 163.923,105 137.942,120 111.962,105\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,135 85.981,150 85.981,120 60,105\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"137.942,150 163.923,165 137.942,180 111.962,165\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,195 137.942,210 137.942,180 111.962,165\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,195 137.942,210 137.942,180 163.923,165\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"163.923,105 189.904,120 163.923,135 137.942,120\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"137.942,150 163.923,165 163.923,135 137.942,120\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"189.904,150 163.923,165 163.923,135 189.904,120\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,105 137.942,120 111.962,135 85.981,120\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,150 111.962,165 111.962,135 85.981,120\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"137.942,150 111.962,165 111.962,135 137.942,120\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"85.981,60 111.962,75 85.981,90 60,75\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,105 85.981,120 85.981,90 60,75\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"111.962,105 85.981,120 85.981,90 111.962,75\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Counted the columns that hold at least one cube, which is \\(5\\) columns, but a column can hold several cubes. Add the heights of the columns instead.",
        "misconceptionId": "G8-COUNT:d5-A"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Added only the front row, \\(3 + 2 + 1 = 6\\), and left out the back row whose cubes stand behind it. The back row adds \\(0 + 2 + 2 = 4\\) more cubes.",
        "misconceptionId": "G8-WORKBACK:d5-B"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Multiplied the \\(5\\) occupied columns by the tallest height, \\(5 × 3 = 15\\), as if every column were \\(3\\) cubes high. The columns have different heights, so add them.",
        "misconceptionId": "G8-BASEHEIGHT:d5-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. Back row \\(0 + 2 + 2 = 4\\) cubes and front row \\(3 + 2 + 1 = 6\\) cubes, so \\(4 + 6 = 10\\) cubes."
      }
    ],
    "backward": "Stage 8 8Gg.07, front, side and top views of a solid built from cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d5-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Counting Off-By-One — Counted the columns that hold at least one cube, which is \\(5\\) columns, but a column can hold several cubes.",
        "remediation": "Add the heights of the columns instead."
      },
      {
        "misconceptionId": "G8-WORKBACK:d5-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added only the front row, \\(3 + 2 + 1 = 6\\), and left out the back row whose cubes stand behind it.",
        "remediation": "The back row adds \\(0 + 2 + 2 = 4\\) more cubes."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d5-C",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Multiplied the \\(5\\) occupied columns by the tallest height, \\(5 × 3 = 15\\), as if every column were \\(3\\) cubes high.",
        "remediation": "The columns have different heights, so add them."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "In the figure, six equal squares are joined edge to edge. Will the figure fold along the joins into a cube, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 184 216\" width=\"184\" height=\"216\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 2 squares in columns 1 to 2; row 2 has 2 squares in columns 1 to 2; row 3 has 2 squares in columns 1 to 2.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"false\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 2 squares in columns 1 to 2; row 2 has 2 squares in columns 1 to 2; row 3 has 2 squares in columns 1 to 2.</title>\n<polygon class=\"face\" points=\"60,60 92,60 92,92 60,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,92 92,92 92,124 60,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,92 124,92 124,124 92,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,124 92,124 92,156 60,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,124 124,124 124,156 92,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "Yes, because it has six squares",
        "correct": false,
        "feedback": "Chose Yes, because it has six squares. Counted the squares and stopped there, but six joined squares do not always make a net of a cube. Four squares meet at a point in the middle of this block, and only \\(3\\) faces meet at a corner of a cube.",
        "misconceptionId": "G8-VIEWNET:d6-A"
      },
      {
        "text": "No, because two squares would land on the same face",
        "correct": true,
        "feedback": "Correct. In the \\(2\\) by \\(3\\) block, four squares meet at a point, but only \\(3\\) faces meet at a corner of a cube. So two squares land on the same face and the figure does not fold into a cube."
      },
      {
        "text": "Yes, because every square is joined to another along an edge",
        "correct": false,
        "feedback": "Chose Yes, because every square is joined to another along an edge. Checked that the squares are joined and stopped there, but joins alone do not decide it. In this block four squares meet at one point, so two squares would land on the same face.",
        "misconceptionId": "G8-SQUARE:d6-C"
      },
      {
        "text": "Yes, because all six squares are the same size",
        "correct": false,
        "feedback": "Chose Yes, because all six squares are the same size. Compared the sizes of the squares, but equal squares can still overlap when folded. In this block four squares meet at a point, and a cube corner takes only \\(3\\) faces.",
        "misconceptionId": "G8-VIEWNET:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a net folding to a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VIEWNET:d6-A",
        "description": "Chose Yes, because it has six squares",
        "rootCause": "View or Net Misread (3D Shapes) — Counted the squares and stopped there, but six joined squares do not always make a net of a cube.",
        "remediation": "Four squares meet at a point in the middle of this block, and only \\(3\\) faces meet at a corner of a cube."
      },
      {
        "misconceptionId": "G8-SQUARE:d6-C",
        "description": "Chose Yes, because every square is joined to another along an edge",
        "rootCause": "Square Number Confused — Checked that the squares are joined and stopped there, but joins alone do not decide it.",
        "remediation": "In this block four squares meet at one point, so two squares would land on the same face."
      },
      {
        "misconceptionId": "G8-VIEWNET:d6-D",
        "description": "Chose Yes, because all six squares are the same size",
        "rootCause": "View or Net Misread (3D Shapes) — Compared the sizes of the squares, but equal squares can still overlap when folded.",
        "remediation": "In this block four squares meet at a point, and a cube corner takes only \\(3\\) faces."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "A trapezium has area \\(60\\) cm², height \\(6\\) cm and one parallel side of \\(8\\) cm. What is the length of the other parallel side?",
    "options": [
      {
        "text": "\\(12\\) cm",
        "correct": true,
        "feedback": "Correct. The sum of the parallel sides = \\(2 × 60 ÷ 6 = 20\\) cm, so the other side = \\(20 − 8 = 12\\) cm."
      },
      {
        "text": "\\(2\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm. Divided the area by the height and took away the known side, so \\(60 ÷ 6 − 8 = 2\\). The halving was forgotten: the sum of the sides is \\(2 × 60 ÷ 6 = 20\\), so the other side is \\(20 − 8 = 12\\) cm.",
        "misconceptionId": "G8-COMPOUND:d7-B"
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Found the sum of the sides, \\(2 × 60 ÷ 6 = 20\\), and then added the known side instead of subtracting it, so \\(20 + 8 = 28\\). The other side is \\(20 − 8 = 12\\) cm.",
        "misconceptionId": "G8-OPSWAP:d7-C"
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Divided the area by the height and stopped, so \\(60 ÷ 6 = 10\\). That is half the sum of the parallel sides, not one side; the sum is \\(20\\), so the other side is \\(20 − 8 = 12\\) cm.",
        "misconceptionId": "G8-VOLLAYER:d7-D"
      }
    ],
    "backward": "Stage 8 8Gg.04 for the area formula; extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers finding a missing parallel side from the area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPOUND:d7-B",
        "description": "Chose \\(2\\) cm",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Divided the area by the height and took away the known side, so \\(60 ÷ 6 − 8 = 2\\).",
        "remediation": "The halving was forgotten: the sum of the sides is \\(2 × 60 ÷ 6 = 20\\), so the other side is \\(20 − 8 = 12\\) cm."
      },
      {
        "misconceptionId": "G8-OPSWAP:d7-C",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Wrong Operation Substituted — Found the sum of the sides, \\(2 × 60 ÷ 6 = 20\\), and then added the known side instead of subtracting it, so \\(20 + 8 = 28\\).",
        "remediation": "The other side is \\(20 − 8 = 12\\) cm."
      },
      {
        "misconceptionId": "G8-VOLLAYER:d7-D",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the area by the height and stopped, so \\(60 ÷ 6 = 10\\).",
        "remediation": "That is half the sum of the parallel sides, not one side; the sum is \\(20\\), so the other side is \\(20 − 8 = 12\\) cm."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "In the figure, ABCD is a parallelogram with \\(AB = 20\\) cm, \\(BC = 10\\) cm and height \\(8\\) cm. What is the area of the parallelogram?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 363.919 224.827\" width=\"363.919\" height=\"224.827\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 20 cm; BC is 10 cm; a dashed height from D perpendicular to AB, labelled 8 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 20 cm; BC is 10 cm; a dashed height from D perpendicular to AB, labelled 8 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"77.328,139.527 233.328,139.527 280.128,77.128 124.128,77.128\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"124.128\" y1=\"77.128\" x2=\"124.128\" y2=\"139.527\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 136.088 139.527 L 136.088 127.567 L 124.128 127.567\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"155.328\" y=\"159.327\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">20 cm</text>\n<text class=\"side-label\" x=\"283.729\" y=\"128.579\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"height-label\" x=\"144.148\" y=\"108.328\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"145.341\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.141\" y=\"151.155\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"291.755\" y=\"71.314\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"118.314\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(200\\) cm²",
        "correct": false,
        "feedback": "Chose \\(200\\) cm². Multiplied the base by the slanting side, \\(20 × 10 = 200\\), but the slanting side is not the height. The height is the perpendicular \\(8\\) cm, so the area is \\(20 × 8 = 160\\) cm².",
        "misconceptionId": "G8-SLANT:d8-A"
      },
      {
        "text": "\\(80\\) cm²",
        "correct": false,
        "feedback": "Chose \\(80\\) cm². Halved the product of base and height, \\(20 × 8 ÷ 2 = 80\\), as for a triangle. A parallelogram needs no halving: \\(20 × 8 = 160\\) cm².",
        "misconceptionId": "G8-TRIHALF:d8-B"
      },
      {
        "text": "\\(160\\) cm²",
        "correct": true,
        "feedback": "Correct. The area of a parallelogram is base times perpendicular height, and the slanting side is not used: \\(20 × 8 = 160\\) cm²."
      },
      {
        "text": "\\(28\\) cm²",
        "correct": false,
        "feedback": "Chose \\(28\\) cm². Added the base and the height, \\(20 + 8 = 28\\), instead of multiplying them. The area is \\(20 × 8 = 160\\) cm².",
        "misconceptionId": "G8-OPSWAP:d8-D"
      }
    ],
    "backward": "Stage 8 8Gg.04, the area of a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SLANT:d8-A",
        "description": "Chose \\(200\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the base by the slanting side, \\(20 × 10 = 200\\), but the slanting side is not the height.",
        "remediation": "The height is the perpendicular \\(8\\) cm, so the area is \\(20 × 8 = 160\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:d8-B",
        "description": "Chose \\(80\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the product of base and height, \\(20 × 8 ÷ 2 = 80\\), as for a triangle.",
        "remediation": "A parallelogram needs no halving: \\(20 × 8 = 160\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d8-D",
        "description": "Chose \\(28\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the base and the height, \\(20 + 8 = 28\\), instead of multiplying them.",
        "remediation": "The area is \\(20 × 8 = 160\\) cm²."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A rectangular field is \\(500\\) m long and \\(400\\) m wide. How many hectares is the area of the field?",
    "options": [
      {
        "text": "\\(200\\)",
        "correct": false,
        "feedback": "Chose \\(200\\). Divided the area in square metres by \\(1\\,000\\) instead of by the square metres in one hectare, which makes the answer ten times too large. A hectare is \\(100\\) m by \\(100\\) m, so the field is \\(5 × 4 = 20\\) hectares.",
        "misconceptionId": "G8-AREAUNIT:d9-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Halved the number of blocks as if the field were a triangle, \\(5 × 4 ÷ 2 = 10\\) hectares. The field is a rectangle, so no halving is needed and \\(5 × 4 = 20\\) hectares.",
        "misconceptionId": "G8-TRIHALF:d9-B"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. A hectare is a square \\(100\\) m by \\(100\\) m, so the field is \\(500 ÷ 100 = 5\\) blocks long and \\(400 ÷ 100 = 4\\) blocks wide, and \\(5 × 4 = 20\\) hectares."
      },
      {
        "text": "\\(2\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,000\\). Took one hectare as only \\(100\\) m² and divided the area by \\(100\\), which makes the answer a hundred times too large. A hectare is \\(100\\) m by \\(100\\) m, so the field is \\(5 × 4 = 20\\) hectares.",
        "misconceptionId": "G8-AREAUNIT:d9-D"
      }
    ],
    "backward": "Stage 7 7Gg.04 covers hectares and converting between them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAUNIT:d9-A",
        "description": "Chose \\(200\\)",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided the area in square metres by \\(1\\,000\\) instead of by the square metres in one hectare, which makes the answer ten times too large.",
        "remediation": "A hectare is \\(100\\) m by \\(100\\) m, so the field is \\(5 × 4 = 20\\) hectares."
      },
      {
        "misconceptionId": "G8-TRIHALF:d9-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the number of blocks as if the field were a triangle, \\(5 × 4 ÷ 2 = 10\\) hectares.",
        "remediation": "The field is a rectangle, so no halving is needed and \\(5 × 4 = 20\\) hectares."
      },
      {
        "misconceptionId": "G8-AREAUNIT:d9-D",
        "description": "Chose \\(2\\,000\\)",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took one hectare as only \\(100\\) m² and divided the area by \\(100\\), which makes the answer a hundred times too large.",
        "remediation": "A hectare is \\(100\\) m by \\(100\\) m, so the field is \\(5 × 4 = 20\\) hectares."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A roti has area \\(48\\) pi cm². A \\(90^{\\circ}\\) sector is cut from it. Leave your answer in terms of pi. What is the area of the sector?",
    "options": [
      {
        "text": "\\(192\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(192\\) pi cm². Multiplied the area by \\(360 ÷ 90 = 4\\), \\(48 × 4 = 192\\), so inverted the fraction instead of dividing by \\(4\\).",
        "misconceptionId": "G8-OPSWAP:d10-A"
      },
      {
        "text": "\\(24\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(24\\) pi cm². Halved the area, \\(48 ÷ 2 = 24\\), as if a \\(90^{\\circ}\\) sector were half the circle; it is a quarter.",
        "misconceptionId": "G8-TRIHALF:d10-B"
      },
      {
        "text": "\\(36\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(36\\) pi cm². Took away the quarter, \\(48 − 12 = 36\\), so gave the three quarters left behind instead of the sector itself.",
        "misconceptionId": "G8-COMPOUND:d10-C"
      },
      {
        "text": "\\(12\\) pi cm²",
        "correct": true,
        "feedback": "Correct. A \\(90^{\\circ}\\) sector is \\(90 ÷ 360 = \\frac{1}{4}\\) of the circle, so its area is \\(48 ÷ 4 = 12\\), that is \\(12\\) pi cm²."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a sector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d10-A",
        "description": "Chose \\(192\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the area by \\(360 ÷ 90 = 4\\), \\(48 × 4 = 192\\), so inverted the fraction instead of dividing by \\(4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-TRIHALF:d10-B",
        "description": "Chose \\(24\\) pi cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the area, \\(48 ÷ 2 = 24\\), as if a \\(90^{\\circ}\\) sector were half the circle; it is a quarter.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G8-COMPOUND:d10-C",
        "description": "Chose \\(36\\) pi cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away the quarter, \\(48 − 12 = 36\\), so gave the three quarters left behind instead of the sector itself.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "In the figure, the front of the stack is the long side of the grid. How many squares does the front view of the stack show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 249.904 255\" width=\"249.904\" height=\"255\" role=\"img\" aria-label=\"An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 0, 0, 3; front row: 1, 3, 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 0, 0, 3; front row: 1, 3, 1.</title>\n<polygon class=\"face-top\" points=\"85.981,105 111.962,120 85.981,135 60,120\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,150 85.981,165 85.981,135 60,120\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"189.904,165 163.923,180 163.923,150 189.904,135\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,165 111.962,180 111.962,150 85.981,135\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"137.942,135 163.923,150 137.942,165 111.962,150\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,180 137.942,195 137.942,165 111.962,150\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,180 137.942,195 137.942,165 163.923,150\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"137.942,135 163.923,150 163.923,120 137.942,105\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"189.904,135 163.923,150 163.923,120 189.904,105\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,135 111.962,150 111.962,120 85.981,105\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"137.942,135 111.962,150 111.962,120 137.942,105\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"163.923,60 189.904,75 163.923,90 137.942,75\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"137.942,105 163.923,120 163.923,90 137.942,75\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"189.904,105 163.923,120 163.923,90 189.904,75\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,60 137.942,75 111.962,90 85.981,75\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,105 111.962,120 111.962,90 85.981,75\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"137.942,105 111.962,120 111.962,90 137.942,75\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) squares",
        "correct": false,
        "feedback": "Chose \\(4\\) squares. Counted the squares of the top view, one for each of the \\(4\\) occupied cells, instead of the squares seen from the front.",
        "misconceptionId": "G8-VIEWNET:d11-A"
      },
      {
        "text": "\\(7\\) squares",
        "correct": true,
        "feedback": "Correct. From the front the tallest stack in each column shows, which is \\(1\\), \\(3\\) and \\(3\\) squares, so \\(1 + 3 + 3 = 7\\) squares."
      },
      {
        "text": "\\(6\\) squares",
        "correct": false,
        "feedback": "Chose \\(6\\) squares. Added the tallest stack in each row, \\(3 + 3 = 6\\), which gives the side view. The front view takes the tallest stack in each column.",
        "misconceptionId": "G8-VIEWNET:d11-C"
      },
      {
        "text": "\\(8\\) squares",
        "correct": false,
        "feedback": "Chose \\(8\\) squares. Counted every cube, \\(3 + 1 + 3 + 1 = 8\\), but a cube behind another cube is hidden in the front view, so cubes are not squares.",
        "misconceptionId": "G8-VIEWNET:d11-D"
      }
    ],
    "backward": "Stage 8 8Gg.07, front, side and top views of a solid built from cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VIEWNET:d11-A",
        "description": "Chose \\(4\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Counted the squares of the top view, one for each of the \\(4\\) occupied cells, instead of the squares seen from the front.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G8-VIEWNET:d11-C",
        "description": "Chose \\(6\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Added the tallest stack in each row, \\(3 + 3 = 6\\), which gives the side view.",
        "remediation": "The front view takes the tallest stack in each column."
      },
      {
        "misconceptionId": "G8-VIEWNET:d11-D",
        "description": "Chose \\(8\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Counted every cube, \\(3 + 1 + 3 + 1 = 8\\), but a cube behind another cube is hidden in the front view, so cubes are not squares.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A brick-shaped chalk box is \\(7\\) cm long, \\(4\\) cm wide and \\(2\\) cm high. What is the volume of the box?",
    "options": [
      {
        "text": "\\(56\\) cm³",
        "correct": true,
        "feedback": "Correct. Volume = \\(7 × 4 × 2 = 56\\) cm³."
      },
      {
        "text": "\\(28\\) cm³",
        "correct": false,
        "feedback": "Chose \\(28\\) cm³. Multiplied only the length and the width, \\(7 × 4 = 28\\), which is the area of the base. The height must be multiplied in as well, \\(28 × 2 = 56\\) cm³.",
        "misconceptionId": "G8-VOLLAYER:d12-B"
      },
      {
        "text": "\\(22\\) cm³",
        "correct": false,
        "feedback": "Chose \\(22\\) cm³. Added the length and the width and then multiplied by the height, \\((7 + 4) × 2 = 22\\), but all three edges must be multiplied. \\(7 × 4 × 2 = 56\\) cm³.",
        "misconceptionId": "G8-SOLIDPARTS:d12-C"
      },
      {
        "text": "\\(100\\) cm³",
        "correct": false,
        "feedback": "Chose \\(100\\) cm³. Added the areas of the three pairs of faces as for a surface area, \\(2 × (28 + 8 + 14) = 100\\), but volume is length times width times height. \\(7 × 4 × 2 = 56\\) cm³.",
        "misconceptionId": "G8-VOLSA:d12-D"
      }
    ],
    "backward": "Stage 7 7Gg.07, the volume of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:d12-B",
        "description": "Chose \\(28\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied only the length and the width, \\(7 × 4 = 28\\), which is the area of the base.",
        "remediation": "The height must be multiplied in as well, \\(28 × 2 = 56\\) cm³."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d12-C",
        "description": "Chose \\(22\\) cm³",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Added the length and the width and then multiplied by the height, \\((7 + 4) × 2 = 22\\), but all three edges must be multiplied.",
        "remediation": "\\(7 × 4 × 2 = 56\\) cm³."
      },
      {
        "misconceptionId": "G8-VOLSA:d12-D",
        "description": "Chose \\(100\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Added the areas of the three pairs of faces as for a surface area, \\(2 × (28 + 8 + 14) = 100\\), but volume is length times width times height.",
        "remediation": "\\(7 × 4 × 2 = 56\\) cm³."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "A trapezium has parallel sides \\(12\\) cm and \\(6\\) cm, a slanting side of \\(10\\) cm and a height of \\(8\\) cm. What is its area?",
    "options": [
      {
        "text": "\\(90\\) cm²",
        "correct": false,
        "feedback": "Chose \\(90\\) cm². Used the slanting side \\(10\\) cm as the height, so \\((12 + 6) ÷ 2 × 10 = 90\\). The height is the perpendicular distance between the parallel sides, \\(8\\) cm, so the area is \\(9 × 8 = 72\\) cm².",
        "misconceptionId": "G8-SLANT:d13-A"
      },
      {
        "text": "\\(96\\) cm²",
        "correct": false,
        "feedback": "Chose \\(96\\) cm². Used only the longer parallel side with the height, so \\(12 × 8 = 96\\). That is the rectangle round the trapezium; both sides are needed, and \\((12 + 6) × 8 ÷ 2 = 72\\) cm².",
        "misconceptionId": "G8-VOLLAYER:d13-B"
      },
      {
        "text": "\\(48\\) cm²",
        "correct": false,
        "feedback": "Chose \\(48\\) cm². Used only the longer parallel side as a triangle, so \\(12 × 8 ÷ 2 = 48\\). A trapezium needs both parallel sides, and \\((12 + 6) × 8 ÷ 2 = 72\\) cm².",
        "misconceptionId": "G8-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(72\\) cm²",
        "correct": true,
        "feedback": "Correct. The height is the perpendicular distance, \\(8\\) cm, and the slanting side is not needed, so area = \\((12 + 6) × 8 ÷ 2 = 72\\) cm²."
      }
    ],
    "backward": "Stage 8 8Gg.04, the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SLANT:d13-A",
        "description": "Chose \\(90\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the slanting side \\(10\\) cm as the height, so \\((12 + 6) ÷ 2 × 10 = 90\\).",
        "remediation": "The height is the perpendicular distance between the parallel sides, \\(8\\) cm, so the area is \\(9 × 8 = 72\\) cm²."
      },
      {
        "misconceptionId": "G8-VOLLAYER:d13-B",
        "description": "Chose \\(96\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Used only the longer parallel side with the height, so \\(12 × 8 = 96\\).",
        "remediation": "That is the rectangle round the trapezium; both sides are needed, and \\((12 + 6) × 8 ÷ 2 = 72\\) cm²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d13-C",
        "description": "Chose \\(48\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the longer parallel side as a triangle, so \\(12 × 8 ÷ 2 = 48\\).",
        "remediation": "A trapezium needs both parallel sides, and \\((12 + 6) × 8 ÷ 2 = 72\\) cm²."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "The shorter diagonal of a kite is \\(8\\) cm and the longer diagonal is twice as long. What is the area of the kite?",
    "options": [
      {
        "text": "\\(128\\) cm²",
        "correct": false,
        "feedback": "Chose \\(128\\) cm². Multiplied the diagonals and stopped, \\(16 × 8 = 128\\), without halving. The area of a kite is half the product of its diagonals: \\(16 × 8 ÷ 2 = 64\\) cm².",
        "misconceptionId": "G8-TRIHALF:d14-A"
      },
      {
        "text": "\\(64\\) cm²",
        "correct": true,
        "feedback": "Correct. The longer diagonal is \\(2 × 8 = 16\\) cm and the area of a kite is half the product of its diagonals: \\(16 × 8 ÷ 2 = 64\\) cm²."
      },
      {
        "text": "\\(24\\) cm²",
        "correct": false,
        "feedback": "Chose \\(24\\) cm². Added the two diagonals, \\(8 + 16 = 24\\), instead of multiplying them and halving. The area is \\(16 × 8 ÷ 2 = 64\\) cm².",
        "misconceptionId": "G8-OPSWAP:d14-C"
      },
      {
        "text": "\\(32\\) cm²",
        "correct": false,
        "feedback": "Chose \\(32\\) cm². Used \\(8\\) cm for both diagonals, \\(8 × 8 ÷ 2 = 32\\), and forgot that the longer one is twice \\(8\\) cm. The longer diagonal is \\(16\\) cm, so the area is \\(16 × 8 ÷ 2 = 64\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a kite from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d14-A",
        "description": "Chose \\(128\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the diagonals and stopped, \\(16 × 8 = 128\\), without halving.",
        "remediation": "The area of a kite is half the product of its diagonals: \\(16 × 8 ÷ 2 = 64\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d14-C",
        "description": "Chose \\(24\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the two diagonals, \\(8 + 16 = 24\\), instead of multiplying them and halving.",
        "remediation": "The area is \\(16 × 8 ÷ 2 = 64\\) cm²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d14-D",
        "description": "Chose \\(32\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used \\(8\\) cm for both diagonals, \\(8 × 8 ÷ 2 = 32\\), and forgot that the longer one is twice \\(8\\) cm.",
        "remediation": "The longer diagonal is \\(16\\) cm, so the area is \\(16 × 8 ÷ 2 = 64\\) cm²."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A rectangular card is \\(15\\) cm by \\(8\\) cm. A rectangle \\(5\\) cm by \\(2\\) cm is cut from one corner. What is the area of the card that is left?",
    "options": [
      {
        "text": "\\(110\\) cm²",
        "correct": true,
        "feedback": "Correct. The card has area \\(15 × 8 = 120\\) cm² and the cut-out has area \\(5 × 2 = 10\\) cm², so the card left is \\(120 − 10 = 110\\) cm²."
      },
      {
        "text": "\\(120\\) cm²",
        "correct": false,
        "feedback": "Chose \\(120\\) cm². Found the area of the whole card, \\(15 × 8 = 120\\) cm², and did not take away the piece cut out. The cut-out has area \\(5 × 2 = 10\\) cm², so \\(120 − 10 = 110\\) cm² is left.",
        "misconceptionId": "G8-COMPOUND:d15-B"
      },
      {
        "text": "\\(106\\) cm²",
        "correct": false,
        "feedback": "Chose \\(106\\) cm². Took away the cut-out's perimeter, \\(2 × (5 + 2) = 14\\), instead of its area. The cut-out's area is \\(5 × 2 = 10\\) cm², so \\(120 − 10 = 110\\) cm² is left.",
        "misconceptionId": "G8-AREAPERIM:d15-C"
      },
      {
        "text": "\\(130\\) cm²",
        "correct": false,
        "feedback": "Chose \\(130\\) cm². Added the cut-out rectangle's area to the card's area, \\(120 + 10 = 130\\), instead of taking it away. The piece is removed, so the card left is \\(120 − 10 = 110\\) cm².",
        "misconceptionId": "G8-OPSWAP:d15-D"
      }
    ],
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPOUND:d15-B",
        "description": "Chose \\(120\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Found the area of the whole card, \\(15 × 8 = 120\\) cm², and did not take away the piece cut out.",
        "remediation": "The cut-out has area \\(5 × 2 = 10\\) cm², so \\(120 − 10 = 110\\) cm² is left."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d15-C",
        "description": "Chose \\(106\\) cm²",
        "rootCause": "Area and Perimeter Confused — Took away the cut-out's perimeter, \\(2 × (5 + 2) = 14\\), instead of its area.",
        "remediation": "The cut-out's area is \\(5 × 2 = 10\\) cm², so \\(120 − 10 = 110\\) cm² is left."
      },
      {
        "misconceptionId": "G8-OPSWAP:d15-D",
        "description": "Chose \\(130\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the cut-out rectangle's area to the card's area, \\(120 + 10 = 130\\), instead of taking it away.",
        "remediation": "The piece is removed, so the card left is \\(120 − 10 = 110\\) cm²."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "In the figure, an arched tile is a rectangle \\(28\\) cm by \\(10\\) cm with a semicircle on top. Take pi = \\(\\frac{22}{7}\\). What is the area of the whole tile?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" data-labels-scaled=\"1\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 876.0 772.0\" width=\"876.0\" height=\"772.0\" role=\"img\" aria-label=\"A shape made of a rectangle 28 cm wide and 10 cm tall with a semicircle on its top edge.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 28 cm wide and 10 cm tall with a semicircle on its top edge.</title>\n<path class=\"outline\" d=\"M 74.0 698.0 L 802.0 698.0 L 802.0 438.0 A 364.0 364.0 0 0 0 74.0 438.0 L 74.0 698.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"724.0\" x2=\"802.0\" y2=\"724.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"720.0\" x2=\"74.0\" y2=\"728.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"802.0\" y1=\"720.0\" x2=\"802.0\" y2=\"728.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"438.0\" y=\"740.0\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28 cm</text>\n<line class=\"dim\" x1=\"828.0\" y1=\"698.0\" x2=\"828.0\" y2=\"438.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"824.0\" y1=\"698.0\" x2=\"832.0\" y2=\"698.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"824.0\" y1=\"438.0\" x2=\"832.0\" y2=\"438.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"828.0\" y=\"572.0\" text-anchor=\"start\" font-size=\"15\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(280\\) cm²",
        "correct": false,
        "feedback": "Chose \\(280\\) cm². Found only the rectangle, \\(28 × 10 = 280\\), and left out the semicircle on top.",
        "misconceptionId": "G8-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(896\\) cm²",
        "correct": false,
        "feedback": "Chose \\(896\\) cm². Added the whole circle, \\(\\frac{22}{7} × 14 × 14 = 616\\), instead of half of it, so \\(280 + 616 = 896\\).",
        "misconceptionId": "G8-TRIHALF:d16-B"
      },
      {
        "text": "\\(588\\) cm²",
        "correct": true,
        "feedback": "Correct. The semicircle has radius \\(28 ÷ 2 = 14\\) cm, so its area is \\(\\frac{22}{7} × 14 × 14 ÷ 2 = 308\\) cm², the rectangle is \\(28 × 10 = 280\\) cm², and the tile is \\(280 + 308 = 588\\) cm²."
      },
      {
        "text": "\\(1\\,512\\) cm²",
        "correct": false,
        "feedback": "Chose \\(1\\,512\\) cm². Used the width \\(28\\) cm as the radius of the semicircle, whose half is \\(\\frac{22}{7} × 28 × 28 ÷ 2 = 1\\,232\\), and added the rectangle, \\(280 + 1\\,232 = 1\\,512\\).",
        "misconceptionId": "G8-HAUNIT:d16-D"
      }
    ],
    "backward": "Stage 9 Chapter 7, the area of a compound shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d16-A",
        "description": "Chose \\(280\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the rectangle, \\(28 × 10 = 280\\), and left out the semicircle on top.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-TRIHALF:d16-B",
        "description": "Chose \\(896\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the whole circle, \\(\\frac{22}{7} × 14 × 14 = 616\\), instead of half of it, so \\(280 + 616 = 896\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G8-HAUNIT:d16-D",
        "description": "Chose \\(1\\,512\\) cm²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Used the width \\(28\\) cm as the radius of the semicircle, whose half is \\(\\frac{22}{7} × 28 × 28 ÷ 2 = 1\\,232\\), and added the rectangle, \\(280 + 1\\,232 = 1\\,512\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "Which of these is the solid in the figure?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 343.796\" width=\"310\" height=\"343.796\" role=\"img\" aria-label=\"A solid with two flat circular ends and one curved side, standing on one end, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two flat circular ends and one curved side, standing on one end, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<ellipse class=\"edge-curve\" cx=\"155\" cy=\"100.149\" rx=\"95\" ry=\"40.149\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<path class=\"edge-curve\" d=\"M 60 243.647 A 95 40.149 0 0 0 250 243.647\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<path class=\"edge-hidden\" d=\"M 60 243.647 A 95 40.149 0 0 1 250 243.647\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<line class=\"silhouette\" x1=\"60\" y1=\"100.149\" x2=\"60\" y2=\"243.647\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"silhouette\" x1=\"250\" y1=\"100.149\" x2=\"250\" y2=\"243.647\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The solid is a cone.",
        "correct": false,
        "feedback": "Chose The solid is a cone. Matched the circular end and the curved side to a cone, but a cone has only one flat end and this solid has two.",
        "misconceptionId": "G8-SOLIDPARTS:d17-A"
      },
      {
        "text": "The solid is a cuboid.",
        "correct": false,
        "feedback": "Chose The solid is a cuboid. Treated the two flat ends as the top and bottom of a box, but a cuboid has only flat faces and this solid has a curved side.",
        "misconceptionId": "G8-SOLIDPARTS:d17-B"
      },
      {
        "text": "The solid is a triangular prism.",
        "correct": false,
        "feedback": "Chose The solid is a triangular prism. Matched two equal ends joined by a side to a prism, but the ends of a triangular prism are triangles and these ends are circles.",
        "misconceptionId": "G8-SOLIDPARTS:d17-C"
      },
      {
        "text": "The solid is a cylinder.",
        "correct": true,
        "feedback": "Correct. Two flat circular ends joined by one curved side make a cylinder."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers naming a solid from its drawing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:d17-A",
        "description": "Chose The solid is a cone.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Matched the circular end and the curved side to a cone, but a cone has only one flat end and this solid has two.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d17-B",
        "description": "Chose The solid is a cuboid.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Treated the two flat ends as the top and bottom of a box, but a cuboid has only flat faces and this solid has a curved side.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d17-C",
        "description": "Chose The solid is a triangular prism.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Matched two equal ends joined by a side to a prism, but the ends of a triangular prism are triangles and these ends are circles.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A closed card box is \\(5\\) cm long, \\(3\\) cm wide and \\(2\\) cm high. What is the total surface area of the box?",
    "options": [
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Multiplied the three edges, \\(5 × 3 × 2 = 30\\), which is the volume in cm³ and not an area. The surface area is \\(2 × (15 + 6 + 10) = 62\\) cm².",
        "misconceptionId": "G8-AREAPERIM:d18-A"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Doubled the faces \\(5\\) by \\(3\\) and \\(3\\) by \\(2\\) but left out the pair of \\(5\\) by \\(2\\) faces, \\(2 × (15 + 6) = 42\\). All three pairs are needed, \\(2 × (15 + 6 + 10) = 62\\) cm².",
        "misconceptionId": "G8-FACECOUNT:d18-B"
      },
      {
        "text": "\\(62\\) cm²",
        "correct": true,
        "feedback": "Correct. The three pairs of faces have areas \\(5 × 3 = 15\\), \\(3 × 2 = 6\\) and \\(5 × 2 = 10\\), so the area is \\(2 × (15 + 6 + 10) = 62\\) cm²."
      },
      {
        "text": "\\(31\\) cm²",
        "correct": false,
        "feedback": "Chose \\(31\\) cm². Added one face of each size, \\(15 + 6 + 10 = 31\\), but every face has an opposite face of the same area. Doubling gives \\(62\\) cm².",
        "misconceptionId": "G8-FACECOUNT:d18-D"
      }
    ],
    "backward": "Stage 7 7Gg.07, the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d18-A",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Area and Perimeter Confused — Multiplied the three edges, \\(5 × 3 × 2 = 30\\), which is the volume in cm³ and not an area.",
        "remediation": "The surface area is \\(2 × (15 + 6 + 10) = 62\\) cm²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d18-B",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Doubled the faces \\(5\\) by \\(3\\) and \\(3\\) by \\(2\\) but left out the pair of \\(5\\) by \\(2\\) faces, \\(2 × (15 + 6) = 42\\).",
        "remediation": "All three pairs are needed, \\(2 × (15 + 6 + 10) = 62\\) cm²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d18-D",
        "description": "Chose \\(31\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added one face of each size, \\(15 + 6 + 10 = 31\\), but every face has an opposite face of the same area.",
        "remediation": "Doubling gives \\(62\\) cm²."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "A trapezium plot has parallel sides \\(16\\) m and \\(24\\) m, which are \\(12\\) m apart. Levelling costs \\(15\\) rupees per m². What is the cost of levelling the whole plot, in rupees?",
    "options": [
      {
        "text": "\\(240\\)",
        "correct": false,
        "feedback": "Chose \\(240\\). Found the area, \\((16 + 24) × 12 ÷ 2 = 240\\) m², and stopped. That is the area and not the cost; the area times \\(15\\) rupees gives \\(240 × 15 = 3\\,600\\).",
        "misconceptionId": "G8-WRONGOP:d19-A"
      },
      {
        "text": "\\(3\\,600\\)",
        "correct": true,
        "feedback": "Correct. Area = \\((16 + 24) × 12 ÷ 2 = 240\\) m², so cost = \\(240 × 15 = 3\\,600\\) rupees."
      },
      {
        "text": "\\(255\\)",
        "correct": false,
        "feedback": "Chose \\(255\\). Added the rate to the area instead of multiplying by it, so \\(240 + 15 = 255\\). The cost of \\(240\\) m² at \\(15\\) rupees for each m² is \\(240 × 15 = 3\\,600\\) rupees.",
        "misconceptionId": "G8-OPSWAP:d19-C"
      },
      {
        "text": "\\(4\\,320\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,320\\). Used only the longer parallel side with the width, so \\(24 × 12 × 15 = 4\\,320\\). Both parallel sides are needed, giving \\(240\\) m² and a cost of \\(240 × 15 = 3\\,600\\) rupees.",
        "misconceptionId": "G8-BASEHEIGHT:d19-D"
      }
    ],
    "backward": "Stage 8 8Gg.04 for the area; extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a cost at a rate per m².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d19-A",
        "description": "Chose \\(240\\)",
        "rootCause": "Wrong Operation Substituted — Found the area, \\((16 + 24) × 12 ÷ 2 = 240\\) m², and stopped.",
        "remediation": "That is the area and not the cost; the area times \\(15\\) rupees gives \\(240 × 15 = 3\\,600\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d19-C",
        "description": "Chose \\(255\\)",
        "rootCause": "Wrong Operation Substituted — Added the rate to the area instead of multiplying by it, so \\(240 + 15 = 255\\).",
        "remediation": "The cost of \\(240\\) m² at \\(15\\) rupees for each m² is \\(240 × 15 = 3\\,600\\) rupees."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d19-D",
        "description": "Chose \\(4\\,320\\)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used only the longer parallel side with the width, so \\(24 × 12 × 15 = 4\\,320\\).",
        "remediation": "Both parallel sides are needed, giving \\(240\\) m² and a cost of \\(240 × 15 = 3\\,600\\) rupees."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A rhombus-shaped tile has diagonals \\(8\\) cm and \\(11\\) cm. A bigger tile keeps the \\(8\\) cm diagonal and doubles the \\(11\\) cm diagonal. What is the area of the bigger tile?",
    "options": [
      {
        "text": "\\(88\\) cm²",
        "correct": true,
        "feedback": "Correct. The doubled diagonal is \\(2 × 11 = 22\\) cm, so the area is \\(8 × 22 ÷ 2 = 88\\) cm², twice the first tile's \\(44\\) cm²."
      },
      {
        "text": "\\(176\\) cm²",
        "correct": false,
        "feedback": "Chose \\(176\\) cm². Multiplied the first area by \\(4\\), \\(44 × 4 = 176\\), as though both diagonals were doubled. Only one diagonal is doubled, so the area doubles: \\(44 × 2 = 88\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:d20-B"
      },
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Added the new diagonals, \\(8 + 22 = 30\\), instead of multiplying them and halving. The area is \\(8 × 22 ÷ 2 = 88\\) cm².",
        "misconceptionId": "G8-OPSWAP:d20-C"
      },
      {
        "text": "\\(44\\) cm²",
        "correct": false,
        "feedback": "Chose \\(44\\) cm². Left the area as it was, \\(8 × 11 ÷ 2 = 44\\), as though doubling one diagonal changed nothing. The new diagonal is \\(22\\) cm, so the area is \\(8 × 22 ÷ 2 = 88\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how the area changes when a diagonal is doubled.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:d20-B",
        "description": "Chose \\(176\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Multiplied the first area by \\(4\\), \\(44 × 4 = 176\\), as though both diagonals were doubled.",
        "remediation": "Only one diagonal is doubled, so the area doubles: \\(44 × 2 = 88\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:d20-C",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the new diagonals, \\(8 + 22 = 30\\), instead of multiplying them and halving.",
        "remediation": "The area is \\(8 × 22 ÷ 2 = 88\\) cm²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d20-D",
        "description": "Chose \\(44\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Left the area as it was, \\(8 × 11 ÷ 2 = 44\\), as though doubling one diagonal changed nothing.",
        "remediation": "The new diagonal is \\(22\\) cm, so the area is \\(8 × 22 ÷ 2 = 88\\) cm²."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "Field ABCD has diagonal \\(AC = 50\\) m, with B and D on opposite sides. Perpendicular offsets: \\(12\\) m to B (\\(20\\) m from A), \\(8\\) m to D (\\(30\\) m from A). Find the area.",
    "options": [
      {
        "text": "\\(48\\) m²",
        "correct": false,
        "feedback": "Chose \\(48\\) m². Took the two offsets as the base and the height of one triangle, ½ × \\(12 × 8 = 48\\) m², and ignored the diagonal. Each triangle has the diagonal \\(50\\) m as its base, so the field is ½ × \\(50 × 12\\) + ½ × \\(50 × 8 = 500\\) m².",
        "misconceptionId": "G8-VOLLAYER:d21-A"
      },
      {
        "text": "\\(300\\) m²",
        "correct": false,
        "feedback": "Chose \\(300\\) m². Found only triangle ABC, ½ × \\(50 × 12 = 300\\) m², and left out triangle ACD. Triangle ACD adds ½ × \\(50 × 8 = 200\\) m², so the field is \\(300 + 200 = 500\\) m².",
        "misconceptionId": "G8-INCOMPLETE:d21-B"
      },
      {
        "text": "\\(500\\) m²",
        "correct": true,
        "feedback": "Correct. The diagonal splits the field into triangle ABC with area ½ × \\(50 × 12 = 300\\) m² and triangle ACD with area ½ × \\(50 × 8 = 200\\) m², so the field is \\(300 + 200 = 500\\) m²."
      },
      {
        "text": "\\(1\\,250\\) m²",
        "correct": false,
        "feedback": "Chose \\(1\\,250\\) m². Used the distances along the diagonal, \\(20\\) and \\(30\\), as the offsets, which gives ½ × \\(50 × (20 + 30) = 1\\,250\\). The offsets are \\(12\\) m and \\(8\\) m, so the field is ½ × \\(50 × (12 + 8) = 500\\) m².",
        "misconceptionId": "G8-BASEHEIGHT:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a field-book of offsets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:d21-A",
        "description": "Chose \\(48\\) m²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Took the two offsets as the base and the height of one triangle, ½ × \\(12 × 8 = 48\\) m², and ignored the diagonal.",
        "remediation": "Each triangle has the diagonal \\(50\\) m as its base, so the field is ½ × \\(50 × 12\\) + ½ × \\(50 × 8 = 500\\) m²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d21-B",
        "description": "Chose \\(300\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only triangle ABC, ½ × \\(50 × 12 = 300\\) m², and left out triangle ACD.",
        "remediation": "Triangle ACD adds ½ × \\(50 × 8 = 200\\) m², so the field is \\(300 + 200 = 500\\) m²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d21-D",
        "description": "Chose \\(1\\,250\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used the distances along the diagonal, \\(20\\) and \\(30\\), as the offsets, which gives ½ × \\(50 × (20 + 30) = 1\\,250\\).",
        "remediation": "The offsets are \\(12\\) m and \\(8\\) m, so the field is ½ × \\(50 × (12 + 8) = 500\\) m²."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A circle is cut into equal sectors of angle \\(45^{\\circ}\\). Meena colours \\(3\\) of them. What angle at the centre is left uncoloured?",
    "options": [
      {
        "text": "\\(135^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(135^{\\circ}\\). Found the angle of the coloured part, \\(3 × 45 = 135\\), instead of the angle that is left over.",
        "misconceptionId": "G8-WRONGOP:d22-A"
      },
      {
        "text": "\\(5^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{\\circ}\\). Counted the sectors left, \\(8 − 3 = 5\\), and wrote that count as an angle instead of finding the angle of those sectors.",
        "misconceptionId": "G8-COUNT:d22-B"
      },
      {
        "text": "\\(315^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(315^{\\circ}\\). Took away only one sector, \\(360 − 45 = 315\\), instead of the three that are coloured.",
        "misconceptionId": "G8-COMPOUND:d22-C"
      },
      {
        "text": "\\(225^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The circle has \\(360 ÷ 45 = 8\\) sectors, so \\(8 − 3 = 5\\) are uncoloured and \\(5 × 45 = 225\\), so \\(225^{\\circ}\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the fraction of a circle from its angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d22-A",
        "description": "Chose \\(135^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Found the angle of the coloured part, \\(3 × 45 = 135\\), instead of the angle that is left over.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-COUNT:d22-B",
        "description": "Chose \\(5^{\\circ}\\)",
        "rootCause": "Counting Off-By-One — Counted the sectors left, \\(8 − 3 = 5\\), and wrote that count as an angle instead of finding the angle of those sectors.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-COMPOUND:d22-C",
        "description": "Chose \\(315^{\\circ}\\)",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away only one sector, \\(360 − 45 = 315\\), instead of the three that are coloured.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "Each end of a prism is a pentagon. How many edges does the prism have?",
    "options": [
      {
        "text": "\\(15\\) edges",
        "correct": true,
        "feedback": "Correct. Each pentagon has \\(5\\) edges, so the two ends give \\(10\\) edges, and \\(5\\) sloping edges join them, so \\(10 + 5 = 15\\) edges."
      },
      {
        "text": "\\(10\\) edges",
        "correct": false,
        "feedback": "Chose \\(10\\) edges. Counted \\(2 × 5\\) for the two pentagons and missed the \\(5\\) sloping edges that join them.",
        "misconceptionId": "G8-SOLIDPARTS:d23-B"
      },
      {
        "text": "\\(17\\) edges",
        "correct": false,
        "feedback": "Chose \\(17\\) edges. Added the \\(7\\) faces and the \\(10\\) vertices to get \\(17\\) and called it the edges, but F + \\(V\\) = E + \\(2\\), so this sum is the edges plus \\(2\\).",
        "misconceptionId": "G8-AREAPERIM:d23-C"
      },
      {
        "text": "\\(5\\) edges",
        "correct": false,
        "feedback": "Chose \\(5\\) edges. Counted only the sloping edges that join the two ends and left out the edges of the two pentagons.",
        "misconceptionId": "G8-SOLIDPARTS:d23-D"
      }
    ],
    "backward": "Stage 8 8Gg.05, faces, edges and vertices of a prism or a pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:d23-B",
        "description": "Chose \\(10\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted \\(2 × 5\\) for the two pentagons and missed the \\(5\\) sloping edges that join them.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d23-C",
        "description": "Chose \\(17\\) edges",
        "rootCause": "Area and Perimeter Confused — Added the \\(7\\) faces and the \\(10\\) vertices to get \\(17\\) and called it the edges, but F + \\(V\\) = E + \\(2\\), so this sum is the edges plus \\(2\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d23-D",
        "description": "Chose \\(5\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the sloping edges that join the two ends and left out the edges of the two pentagons.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "In the figure, the net of a closed box has lettered faces. When the net is folded into the box, which face is opposite face b?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 632 376\" width=\"632\" height=\"376\" role=\"img\" aria-label=\"A flat net made of 6 rectangles joined edge to edge. Row by row from the top: row 1 has 1 rectangle in column 2; row 2 has 4 rectangles in columns 1 to 4; row 3 has 1 rectangle in column 2. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"true\">\n<title>A flat net made of 6 rectangles joined edge to edge. Row by row from the top: row 1 has 1 rectangle in column 2; row 2 has 4 rectangles in columns 1 to 4; row 3 has 1 rectangle in column 2. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.</title>\n<polygon class=\"face\" points=\"156,60 316,60 316,156 156,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,156 156,156 156,220 60,220\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,156 316,156 316,220 156,220\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"316,156 412,156 412,220 316,220\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"412,156 572,156 572,220 412,220\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,220 316,220 316,316 156,316\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"face-label\" x=\"236\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">a</text>\n<text class=\"face-label\" x=\"108\" y=\"188\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">b</text>\n<text class=\"face-label\" x=\"236\" y=\"188\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">c</text>\n<text class=\"face-label\" x=\"364\" y=\"188\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">d</text>\n<text class=\"face-label\" x=\"492\" y=\"188\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">e</text>\n<text class=\"face-label\" x=\"236\" y=\"268\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">f</text>\n</svg></div>",
    "options": [
      {
        "text": "face a",
        "correct": false,
        "feedback": "Chose face a. Picked the face above the row because it is the top of the net, but face a is joined to face c and touches faces b, c, \\(d\\) and e once folded. The face opposite b is face \\(d\\).",
        "misconceptionId": "G8-VIEWNET:d24-A"
      },
      {
        "text": "face \\(d\\)",
        "correct": true,
        "feedback": "Correct. Faces b, c, \\(d\\) and e form a loop of four round the box, so faces b and \\(d\\), two faces apart in the row, are opposite."
      },
      {
        "text": "face c",
        "correct": false,
        "feedback": "Chose face c. Took the face next to b in the row as its opposite, but faces side by side in the net stay neighbours after folding. The face opposite b is face \\(d\\).",
        "misconceptionId": "G8-VIEWNET:d24-C"
      },
      {
        "text": "face e",
        "correct": false,
        "feedback": "Chose face e. Took the face at the far end of the row as the opposite one, but the row closes into a loop, so face e ends up next to face b. The face opposite b is face \\(d\\).",
        "misconceptionId": "G8-PRISMENDS:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the opposite faces in a net.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VIEWNET:d24-A",
        "description": "Chose face a",
        "rootCause": "View or Net Misread (3D Shapes) — Picked the face above the row because it is the top of the net, but face a is joined to face c and touches faces b, c, \\(d\\) and e once folded.",
        "remediation": "The face opposite b is face \\(d\\)."
      },
      {
        "misconceptionId": "G8-VIEWNET:d24-C",
        "description": "Chose face c",
        "rootCause": "View or Net Misread (3D Shapes) — Took the face next to b in the row as its opposite, but faces side by side in the net stay neighbours after folding.",
        "remediation": "The face opposite b is face \\(d\\)."
      },
      {
        "misconceptionId": "G8-PRISMENDS:d24-D",
        "description": "Chose face e",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Took the face at the far end of the row as the opposite one, but the row closes into a loop, so face e ends up next to face b.",
        "remediation": "The face opposite b is face \\(d\\)."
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
    "question": "A plot is a trapezium with parallel sides \\(8\\) m and \\(12\\) m and area \\(180\\) m². What is the distance between its parallel sides?",
    "options": [
      {
        "text": "\\(9\\) m",
        "correct": false,
        "feedback": "Chose \\(9\\) m. Divided the area by the sum of the parallel sides without doubling the area first, so \\(180 ÷ 20 = 9\\). The formula has a half, so the area is doubled first: \\(360 ÷ 20 = 18\\) m.",
        "misconceptionId": "G8-INCOMPLETE:r1-A"
      },
      {
        "text": "\\(30\\) m",
        "correct": false,
        "feedback": "Chose \\(30\\) m. Doubled the area but divided by the longer parallel side only, so \\(2 × 180 ÷ 12 = 30\\). Both parallel sides belong in the sum, so the height is \\(2 × 180 ÷ 20 = 18\\) m.",
        "misconceptionId": "G8-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(36\\) m",
        "correct": false,
        "feedback": "Chose \\(36\\) m. Doubled the area twice, so \\(4 × 180 ÷ 20 = 36\\). The area is doubled once to undo the half, giving \\(360 ÷ 20 = 18\\) m.",
        "misconceptionId": "G8-DOUBLE:r1-C"
      },
      {
        "text": "\\(18\\) m",
        "correct": true,
        "feedback": "Correct. Height = \\(2 × 180 ÷ (8 + 12) = 18\\) m."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing length of a trapezium found from its area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r1-A",
        "description": "Chose \\(9\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the area by the sum of the parallel sides without doubling the area first, so \\(180 ÷ 20 = 9\\).",
        "remediation": "The formula has a half, so the area is doubled first: \\(360 ÷ 20 = 18\\) m."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r1-B",
        "description": "Chose \\(30\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled the area but divided by the longer parallel side only, so \\(2 × 180 ÷ 12 = 30\\).",
        "remediation": "Both parallel sides belong in the sum, so the height is \\(2 × 180 ÷ 20 = 18\\) m."
      },
      {
        "misconceptionId": "G8-DOUBLE:r1-C",
        "description": "Chose \\(36\\) m",
        "rootCause": "Number Counted Twice or Left Out — Doubled the area twice, so \\(4 × 180 ÷ 20 = 36\\).",
        "remediation": "The area is doubled once to undo the half, giving \\(360 ÷ 20 = 18\\) m."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "In the figure, ABCD is a parallelogram with \\(AB = 14\\) cm and \\(BC = 10\\) cm, and the height from D to AB is \\(5\\) cm. What is the perpendicular distance between AD and BC?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 409.014 219.071\" width=\"409.014\" height=\"219.071\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 14 cm; BC is 10 cm; a dashed height from D perpendicular to AB, labelled 5 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 14 cm; BC is 10 cm; a dashed height from D perpendicular to AB, labelled 5 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"78.257,133.771 234.257,133.771 330.757,78.057 174.757,78.057\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"174.757\" y1=\"78.057\" x2=\"174.757\" y2=\"133.771\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 174.757 121.811 L 162.797 121.811 L 162.797 133.771\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"156.257\" y=\"153.571\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">14 cm</text>\n<text class=\"side-label\" x=\"297.086\" y=\"131.166\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"height-label\" x=\"194.777\" y=\"105.914\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">5 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"137.136\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"237.622\" y=\"146.328\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"343.314\" y=\"74.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"171.392\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Found the area as base times slanting side, \\(14 × 10 = 140\\), and divided by the \\(5\\) cm height, \\(140 ÷ 5 = 28\\). The area is base times height, \\(14 × 5 = 70\\) cm², and dividing by the \\(10\\) cm side gives \\(70 ÷ 10 = 7\\) cm.",
        "misconceptionId": "G8-SLANT:r2-A"
      },
      {
        "text": "\\(7\\) cm",
        "correct": true,
        "feedback": "Correct. The area is base times perpendicular height, \\(14 × 5 = 70\\) cm². Taking \\(BC = 10\\) cm as the base, the distance between AD and BC is \\(70 ÷ 10 = 7\\) cm."
      },
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Subtracted the height from the base, \\(14 − 5 = 9\\), which is not a distance between AD and BC. The area is \\(14 × 5 = 70\\) cm², and \\(70 ÷ 10 = 7\\) cm.",
        "misconceptionId": "G8-VOLLAYER:r2-C"
      },
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Assumed that both heights are equal and copied the \\(5\\) cm drawn. Heights on different bases differ: the area is \\(14 × 5 = 70\\) cm², and \\(70 ÷ 10 = 7\\) cm.",
        "misconceptionId": "G8-BASEHEIGHT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a parallelogram from its base and perpendicular height.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SLANT:r2-A",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Found the area as base times slanting side, \\(14 × 10 = 140\\), and divided by the \\(5\\) cm height, \\(140 ÷ 5 = 28\\).",
        "remediation": "The area is base times height, \\(14 × 5 = 70\\) cm², and dividing by the \\(10\\) cm side gives \\(70 ÷ 10 = 7\\) cm."
      },
      {
        "misconceptionId": "G8-VOLLAYER:r2-C",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Subtracted the height from the base, \\(14 − 5 = 9\\), which is not a distance between AD and BC.",
        "remediation": "The area is \\(14 × 5 = 70\\) cm², and \\(70 ÷ 10 = 7\\) cm."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:r2-D",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Assumed that both heights are equal and copied the \\(5\\) cm drawn.",
        "remediation": "Heights on different bases differ: the area is \\(14 × 5 = 70\\) cm², and \\(70 ÷ 10 = 7\\) cm."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A rectangular field has area \\(5\\) hectares and is \\(250\\) m long. How wide is the field?",
    "options": [
      {
        "text": "\\(200\\) m",
        "correct": true,
        "feedback": "Correct. Five hectares is \\(5\\) blocks of \\(100\\) m by \\(100\\) m, so the area in square metres is \\(5 × 100 × 100\\) and the width is \\(5 × 100 × 100 ÷ 250 = 200\\) m."
      },
      {
        "text": "\\(500\\) m",
        "correct": false,
        "feedback": "Chose \\(500\\) m. Took each hectare as a strip \\(100\\) m wide and gave \\(5 × 100 = 500\\) m as the width, ignoring the \\(250\\) m length. The area must equal length times width, so the width is \\(5 × 100 × 100 ÷ 250 = 200\\) m.",
        "misconceptionId": "G8-AREAUNIT:r3-B"
      },
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. Took one hectare as \\(1\\,000\\) m², so the area became \\(5 × 1\\,000 = 5\\,000\\) m² and the width \\(5\\,000 ÷ 250 = 20\\) m. One hectare is \\(100\\) m by \\(100\\) m, so the area is \\(5 × 100 × 100\\) and the width is \\(5 × 100 × 100 ÷ 250 = 200\\) m.",
        "misconceptionId": "G8-AREAUNIT:r3-C"
      },
      {
        "text": "\\(1\\,250\\) m",
        "correct": false,
        "feedback": "Chose \\(1\\,250\\) m. Multiplied the number of hectares by the length, \\(5 × 250 = 1\\,250\\), and gave it as the width. The area in square metres must be divided by the length, so the width is \\(5 × 100 × 100 ÷ 250 = 200\\) m.",
        "misconceptionId": "G8-AREAUNIT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing between hectares and square metres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAUNIT:r3-B",
        "description": "Chose \\(500\\) m",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took each hectare as a strip \\(100\\) m wide and gave \\(5 × 100 = 500\\) m as the width, ignoring the \\(250\\) m length.",
        "remediation": "The area must equal length times width, so the width is \\(5 × 100 × 100 ÷ 250 = 200\\) m."
      },
      {
        "misconceptionId": "G8-AREAUNIT:r3-C",
        "description": "Chose \\(20\\) m",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took one hectare as \\(1\\,000\\) m², so the area became \\(5 × 1\\,000 = 5\\,000\\) m² and the width \\(5\\,000 ÷ 250 = 20\\) m.",
        "remediation": "One hectare is \\(100\\) m by \\(100\\) m, so the area is \\(5 × 100 × 100\\) and the width is \\(5 × 100 × 100 ÷ 250 = 200\\) m."
      },
      {
        "misconceptionId": "G8-AREAUNIT:r3-D",
        "description": "Chose \\(1\\,250\\) m",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied the number of hectares by the length, \\(5 × 250 = 1\\,250\\), and gave it as the width.",
        "remediation": "The area in square metres must be divided by the length, so the width is \\(5 × 100 × 100 ÷ 250 = 200\\) m."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A sector of a round cake tray has angle \\(60^{\\circ}\\) and area \\(10\\) pi cm². Find the area of the whole tray, in terms of pi.",
    "options": [
      {
        "text": "\\(3\\,600\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(3\\,600\\) pi cm². Multiplied the sector's area by \\(360\\), \\(10 × 360 = 3\\,600\\), instead of by \\(360 ÷ 60 = 6\\).",
        "misconceptionId": "G8-WRONGOP:r4-A"
      },
      {
        "text": "\\(600\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(600\\) pi cm². Multiplied the sector's area by its angle, \\(10 × 60 = 600\\), which is not the scale from a sector up to its circle.",
        "misconceptionId": "G8-UNITS:r4-B"
      },
      {
        "text": "\\(60\\) pi cm²",
        "correct": true,
        "feedback": "Correct. A \\(60^{\\circ}\\) sector is \\(60 ÷ 360 = \\frac{1}{6}\\) of the circle, so the whole tray is \\(6 × 10 = 60\\), that is \\(60\\) pi cm²."
      },
      {
        "text": "\\(16\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(16\\) pi cm². Added \\(6\\) to the sector's area, \\(10 + 6 = 16\\), instead of multiplying it by \\(6\\).",
        "misconceptionId": "G8-OPSWAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a sector as a fraction of the circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r4-A",
        "description": "Chose \\(3\\,600\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the sector's area by \\(360\\), \\(10 × 360 = 3\\,600\\), instead of by \\(360 ÷ 60 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-UNITS:r4-B",
        "description": "Chose \\(600\\) pi cm²",
        "rootCause": "Unit Conversion Error — Multiplied the sector's area by its angle, \\(10 × 60 = 600\\), which is not the scale from a sector up to its circle.",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G8-OPSWAP:r4-D",
        "description": "Chose \\(16\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) to the sector's area, \\(10 + 6 = 16\\), instead of multiplying it by \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "The figure shows a stack of unit cubes. How many squares does its side view show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 249.904 255\" width=\"249.904\" height=\"255\" role=\"img\" aria-label=\"An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 0, 0, 2; front row: 3, 1, 0.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 0, 0, 2; front row: 3, 1, 0.</title>\n<polygon class=\"face-front\" points=\"60,165 85.981,180 85.981,150 60,135\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"137.942,180 163.923,195 163.923,165 137.942,150\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"189.904,180 163.923,195 163.923,165 189.904,150\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,135 137.942,150 111.962,165 85.981,150\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,180 111.962,195 111.962,165 85.981,150\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"137.942,180 111.962,195 111.962,165 137.942,150\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,135 85.981,150 85.981,120 60,105\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"111.962,135 85.981,150 85.981,120 111.962,105\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"163.923,105 189.904,120 163.923,135 137.942,120\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"137.942,150 163.923,165 163.923,135 137.942,120\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"189.904,150 163.923,165 163.923,135 189.904,120\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"85.981,60 111.962,75 85.981,90 60,75\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,105 85.981,120 85.981,90 60,75\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"111.962,105 85.981,120 85.981,90 111.962,75\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) squares",
        "correct": false,
        "feedback": "Chose \\(2\\) squares. Counted one square for each of the \\(2\\) rows instead of the height of the tallest stack in each row.",
        "misconceptionId": "G8-VOLLAYER:r5-A"
      },
      {
        "text": "\\(5\\) squares",
        "correct": true,
        "feedback": "Correct. From the side the tallest stack in each row shows, which is \\(2\\) squares for the back row and \\(3\\) for the front row, so \\(2 + 3 = 5\\) squares."
      },
      {
        "text": "\\(3\\) squares",
        "correct": false,
        "feedback": "Chose \\(3\\) squares. Took only the tallest stack of the front row and ignored the back row, whose tallest stack of \\(2\\) also shows in the side view.",
        "misconceptionId": "G8-VIEWNET:r5-C"
      },
      {
        "text": "\\(6\\) squares",
        "correct": false,
        "feedback": "Chose \\(6\\) squares. Added the tallest stack in each column, \\(3 + 1 + 2 = 6\\), which gives the front view. The side view takes the tallest stack in each row.",
        "misconceptionId": "G8-VIEWNET:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the squares of a view of a stack.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:r5-A",
        "description": "Chose \\(2\\) squares",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted one square for each of the \\(2\\) rows instead of the height of the tallest stack in each row.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G8-VIEWNET:r5-C",
        "description": "Chose \\(3\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Took only the tallest stack of the front row and ignored the back row, whose tallest stack of \\(2\\) also shows in the side view.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G8-VIEWNET:r5-D",
        "description": "Chose \\(6\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Added the tallest stack in each column, \\(3 + 1 + 2 = 6\\), which gives the front view.",
        "remediation": "The side view takes the tallest stack in each row."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A water tank has a floor of area \\(10\\) m² and is \\(5\\) m deep. What is the volume of the tank when it is full?",
    "options": [
      {
        "text": "\\(15\\) m³",
        "correct": false,
        "feedback": "Chose \\(15\\) m³. Added the floor area and the depth, \\(10 + 5 = 15\\), but a volume is a product, not a sum. \\(10 × 5 = 50\\) m³.",
        "misconceptionId": "G8-VOLLAYER:r6-A"
      },
      {
        "text": "\\(25\\) m³",
        "correct": false,
        "feedback": "Chose \\(25\\) m³. Divided the product by \\(2\\) as for a triangle, \\(10 × 5 ÷ 2 = 25\\), but a tank is full all the way across its floor. The volume is \\(10 × 5 = 50\\) m³.",
        "misconceptionId": "G8-VOLSA:r6-B"
      },
      {
        "text": "\\(100\\) m³",
        "correct": false,
        "feedback": "Chose \\(100\\) m³. Doubled the product, \\(2 × 10 × 5 = 100\\), as in a surface-area formula, but the volume is counted once. \\(10 × 5 = 50\\) m³.",
        "misconceptionId": "G8-TRIHALF:r6-C"
      },
      {
        "text": "\\(50\\) m³",
        "correct": true,
        "feedback": "Correct. The volume is the floor area times the depth, \\(10 × 5 = 50\\) m³."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the volume of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:r6-A",
        "description": "Chose \\(15\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the floor area and the depth, \\(10 + 5 = 15\\), but a volume is a product, not a sum.",
        "remediation": "\\(10 × 5 = 50\\) m³."
      },
      {
        "misconceptionId": "G8-VOLSA:r6-B",
        "description": "Chose \\(25\\) m³",
        "rootCause": "Volume and Surface Area Confused — Divided the product by \\(2\\) as for a triangle, \\(10 × 5 ÷ 2 = 25\\), but a tank is full all the way across its floor.",
        "remediation": "The volume is \\(10 × 5 = 50\\) m³."
      },
      {
        "misconceptionId": "G8-TRIHALF:r6-C",
        "description": "Chose \\(100\\) m³",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubled the product, \\(2 × 10 × 5 = 100\\), as in a surface-area formula, but the volume is counted once.",
        "remediation": "\\(10 × 5 = 50\\) m³."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "A trapezium plot has parallel sides \\(10\\) m and \\(20\\) m and is \\(8\\) m wide. The whole plot cost \\(5\\,760\\) rupees to level. What is the cost per m², in rupees?",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Divided the cost by the area without halving it, so \\((10 + 20) × 8 = 240\\) and \\(5\\,760 ÷ 240 = 24\\). The area is \\(240 ÷ 2 = 120\\) m², so the rate is \\(5\\,760 ÷ 120 = 48\\).",
        "misconceptionId": "G8-TRIHALF:r7-A"
      },
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). Halved the area a second time, so \\(120 ÷ 2 = 60\\) m² and \\(5\\,760 ÷ 60 = 96\\). The half is already in the area formula, so the area is \\(120\\) m² and the rate is \\(48\\).",
        "misconceptionId": "G8-TRIHALF:r7-B"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. Area = \\((10 + 20) × 8 ÷ 2 = 120\\) m², so rate = \\(5\\,760 ÷ 120 = 48\\) rupees per m²."
      },
      {
        "text": "\\(192\\)",
        "correct": false,
        "feedback": "Chose \\(192\\). Divided the cost by the sum of the parallel sides and forgot the width, so \\(5\\,760 ÷ 30 = 192\\). The area uses the width as well, \\(120\\) m², and the rate is \\(5\\,760 ÷ 120 = 48\\).",
        "misconceptionId": "G8-BASEHEIGHT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the cost of a trapezium plot at a rate per m².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:r7-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the cost by the area without halving it, so \\((10 + 20) × 8 = 240\\) and \\(5\\,760 ÷ 240 = 24\\).",
        "remediation": "The area is \\(240 ÷ 2 = 120\\) m², so the rate is \\(5\\,760 ÷ 120 = 48\\)."
      },
      {
        "misconceptionId": "G8-TRIHALF:r7-B",
        "description": "Chose \\(96\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the area a second time, so \\(120 ÷ 2 = 60\\) m² and \\(5\\,760 ÷ 60 = 96\\).",
        "remediation": "The half is already in the area formula, so the area is \\(120\\) m² and the rate is \\(48\\)."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:r7-D",
        "description": "Chose \\(192\\)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Divided the cost by the sum of the parallel sides and forgot the width, so \\(5\\,760 ÷ 30 = 192\\).",
        "remediation": "The area uses the width as well, \\(120\\) m², and the rate is \\(5\\,760 ÷ 120 = 48\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A kite-shaped cloth has a diagonal of \\(6\\) cm. Its other diagonal is doubled, and the new cloth has area \\(24\\) cm². How long was that diagonal before doubling?",
    "options": [
      {
        "text": "\\(4\\) cm",
        "correct": true,
        "feedback": "Correct. The area is half the product of the diagonals, so the doubled diagonal is \\(24 × 2 ÷ 6 = 8\\) cm, and before doubling it was \\(8 ÷ 2 = 4\\) cm."
      },
      {
        "text": "\\(2\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm. Took the area as the product of the diagonals, \\(24 ÷ 6 = 4\\), and then undid the doubling, \\(4 ÷ 2 = 2\\). The area of a kite is half that product, so the doubled diagonal is \\(24 × 2 ÷ 6 = 8\\) cm and the original is \\(8 ÷ 2 = 4\\) cm.",
        "misconceptionId": "G8-BASEHEIGHT:r8-B"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Doubled the diagonal again instead of undoing the doubling, \\(8 × 2 = 16\\). Undoing a doubling means halving: \\(8 ÷ 2 = 4\\) cm.",
        "misconceptionId": "G8-BASEHEIGHT:r8-C"
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Found the doubled diagonal, \\(24 × 2 ÷ 6 = 8\\), and stopped. That diagonal was doubled, so the original was \\(8 ÷ 2 = 4\\) cm.",
        "misconceptionId": "G8-BASEHEIGHT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a rhombus after one diagonal is doubled.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:r8-B",
        "description": "Chose \\(2\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Took the area as the product of the diagonals, \\(24 ÷ 6 = 4\\), and then undid the doubling, \\(4 ÷ 2 = 2\\).",
        "remediation": "The area of a kite is half that product, so the doubled diagonal is \\(24 × 2 ÷ 6 = 8\\) cm and the original is \\(8 ÷ 2 = 4\\) cm."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:r8-C",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Doubled the diagonal again instead of undoing the doubling, \\(8 × 2 = 16\\).",
        "remediation": "Undoing a doubling means halving: \\(8 ÷ 2 = 4\\) cm."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:r8-D",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Found the doubled diagonal, \\(24 × 2 ÷ 6 = 8\\), and stopped.",
        "remediation": "That diagonal was doubled, so the original was \\(8 ÷ 2 = 4\\) cm."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "Field PQRS has diagonal \\(PR = 40\\) m and area \\(400\\) m². Q and S lie on opposite sides of PR, and Q's perpendicular offset is \\(6\\) m. Find S's offset.",
    "options": [
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. Found the sum of both offsets, \\(400 ÷ 20 = 20\\), and gave it as the offset to S without taking away the \\(6\\) m offset to Q. The sum is \\(20\\) m, so the offset to S is \\(20 − 6 = 14\\) m.",
        "misconceptionId": "G8-XNOTANGLE:r9-A"
      },
      {
        "text": "\\(26\\) m",
        "correct": false,
        "feedback": "Chose \\(26\\) m. Added the known offset to the sum of the offsets, \\(20 + 6 = 26\\), where it should have been subtracted. The offset to S is the sum less the offset to Q, \\(20 − 6 = 14\\) m.",
        "misconceptionId": "G8-TRAPBACK:r9-B"
      },
      {
        "text": "\\(14\\) m",
        "correct": true,
        "feedback": "Correct. The two triangles on the diagonal have area ½ × \\(40 × (6 + s) = 400\\), so \\(6 + s = 400 ÷ 20 = 20\\) and the offset to S is \\(20 − 6 = 14\\) m."
      },
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. Divided the area by the whole diagonal, \\(400 ÷ 40 = 10\\), forgetting that the area is half the diagonal times the sum of the offsets, and then took away \\(6\\) to get \\(10 − 6 = 4\\). Dividing by half the diagonal gives \\(400 ÷ 20 = 20\\), so the offset is \\(20 − 6 = 14\\) m.",
        "misconceptionId": "G8-COMPOUND:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a field from its diagonal and its offsets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-XNOTANGLE:r9-A",
        "description": "Chose \\(20\\) m",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found the sum of both offsets, \\(400 ÷ 20 = 20\\), and gave it as the offset to S without taking away the \\(6\\) m offset to Q.",
        "remediation": "The sum is \\(20\\) m, so the offset to S is \\(20 − 6 = 14\\) m."
      },
      {
        "misconceptionId": "G8-TRAPBACK:r9-B",
        "description": "Chose \\(26\\) m",
        "rootCause": "Parallel Sides Total Not Recovered (Trapezium Area) — Added the known offset to the sum of the offsets, \\(20 + 6 = 26\\), where it should have been subtracted.",
        "remediation": "The offset to S is the sum less the offset to Q, \\(20 − 6 = 14\\) m."
      },
      {
        "misconceptionId": "G8-COMPOUND:r9-D",
        "description": "Chose \\(4\\) m",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Divided the area by the whole diagonal, \\(400 ÷ 40 = 10\\), forgetting that the area is half the diagonal times the sum of the offsets, and then took away \\(6\\) to get \\(10 − 6 = 4\\).",
        "remediation": "Dividing by half the diagonal gives \\(400 ÷ 20 = 20\\), so the offset is \\(20 − 6 = 14\\) m."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A pizza is sliced from the centre into equal sectors of \\(30^{\\circ}\\). Rahul eats slices that fill \\(150^{\\circ}\\) of the pizza. How many sectors are left?",
    "options": [
      {
        "text": "\\(5\\) sectors",
        "correct": false,
        "feedback": "Chose \\(5\\) sectors. Counted the slices Rahul ate, \\(150 ÷ 30 = 5\\), and stopped there instead of finding how many are left.",
        "misconceptionId": "G8-COUNT:r10-A"
      },
      {
        "text": "\\(7\\) sectors",
        "correct": true,
        "feedback": "Correct. The angle left is \\(360 − 150 = 210\\), and \\(210 ÷ 30 = 7\\), so \\(7\\) sectors are left."
      },
      {
        "text": "\\(12\\) sectors",
        "correct": false,
        "feedback": "Chose \\(12\\) sectors. Gave the number of sectors in the whole pizza, \\(360 ÷ 30 = 12\\), without taking away those eaten.",
        "misconceptionId": "G8-INCOMPLETE:r10-C"
      },
      {
        "text": "\\(17\\) sectors",
        "correct": false,
        "feedback": "Chose \\(17\\) sectors. Added the eaten slices to the whole pizza, \\(12 + 5 = 17\\), instead of subtracting them.",
        "misconceptionId": "G8-WRONGQ:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the number of equal sectors in a circle from the angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r10-A",
        "description": "Chose \\(5\\) sectors",
        "rootCause": "Counting Off-By-One — Counted the slices Rahul ate, \\(150 ÷ 30 = 5\\), and stopped there instead of finding how many are left.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r10-C",
        "description": "Chose \\(12\\) sectors",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the number of sectors in the whole pizza, \\(360 ÷ 30 = 12\\), without taking away those eaten.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-WRONGQ:r10-D",
        "description": "Chose \\(17\\) sectors",
        "rootCause": "Wrong Value Reported — Added the eaten slices to the whole pizza, \\(12 + 5 = 17\\), instead of subtracting them.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "A prism has \\(8\\) faces. How many edges does the prism have?",
    "options": [
      {
        "text": "\\(6\\) edges",
        "correct": false,
        "feedback": "Chose \\(6\\) edges. Stopped after finding that each end has \\(6\\) sides, \\(8 − 2 = 6\\), and gave that as the number of edges of the prism.",
        "misconceptionId": "G8-SOLIDPARTS:r11-A"
      },
      {
        "text": "\\(12\\) edges",
        "correct": false,
        "feedback": "Chose \\(12\\) edges. Counted \\(2 × 6\\) for the two ends and missed the \\(6\\) sloping edges that join them.",
        "misconceptionId": "G8-SOLIDPARTS:r11-B"
      },
      {
        "text": "\\(24\\) edges",
        "correct": false,
        "feedback": "Chose \\(24\\) edges. Took the \\(8\\) faces as the \\(8\\) sides of each end and multiplied by \\(3\\), but two of the faces are the ends, so the end has \\(6\\) sides.",
        "misconceptionId": "G8-FACECOUNT:r11-C"
      },
      {
        "text": "\\(18\\) edges",
        "correct": true,
        "feedback": "Correct. Two of the \\(8\\) faces are the ends, so each end has \\(8 − 2 = 6\\) sides, and the prism has \\(3 × 6 = 18\\) edges."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the edges of a prism from its end.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLIDPARTS:r11-A",
        "description": "Chose \\(6\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Stopped after finding that each end has \\(6\\) sides, \\(8 − 2 = 6\\), and gave that as the number of edges of the prism.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r11-B",
        "description": "Chose \\(12\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted \\(2 × 6\\) for the two ends and missed the \\(6\\) sloping edges that join them.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-FACECOUNT:r11-C",
        "description": "Chose \\(24\\) edges",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the \\(8\\) faces as the \\(8\\) sides of each end and multiplied by \\(3\\), but two of the faces are the ends, so the end has \\(6\\) sides.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "In the figure, a closed box is folded from a net with numbered faces. Face \\(1\\) is the lid. Which face is the base?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 536\" width=\"760\" height=\"536\" role=\"img\" aria-label=\"A flat net made of 6 rectangles joined edge to edge. Row by row from the top: row 1 has 1 rectangle in column 3; row 2 has 4 rectangles in columns 1 to 4; row 3 has 1 rectangle in column 2. The faces are labelled with the numbers 1, 2, 3, 4, 5 and 6, from the top row down, left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"true\">\n<title>A flat net made of 6 rectangles joined edge to edge. Row by row from the top: row 1 has 1 rectangle in column 3; row 2 has 4 rectangles in columns 1 to 4; row 3 has 1 rectangle in column 2. The faces are labelled with the numbers 1, 2, 3, 4, 5 and 6, from the top row down, left to right.</title>\n<polygon class=\"face\" points=\"380,60 508,60 508,252 380,252\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,252 188,252 188,348 60,348\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"188,252 380,252 380,348 188,348\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"380,252 508,252 508,348 380,348\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"508,252 700,252 700,348 508,348\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"188,348 380,348 380,476 188,476\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"face-label\" x=\"444\" y=\"156\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">1</text>\n<text class=\"face-label\" x=\"124\" y=\"300\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">2</text>\n<text class=\"face-label\" x=\"284\" y=\"300\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">3</text>\n<text class=\"face-label\" x=\"444\" y=\"300\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">4</text>\n<text class=\"face-label\" x=\"604\" y=\"300\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">5</text>\n<text class=\"face-label\" x=\"284\" y=\"412\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">6</text>\n</svg></div>",
    "options": [
      {
        "text": "face \\(6\\)",
        "correct": true,
        "feedback": "Correct. Faces \\(2\\), \\(3\\), \\(4\\) and \\(5\\) form a loop of four round the box, so the two faces left over, faces \\(1\\) and \\(6\\), sit one on each side of the loop. They are the lid and the base, which are opposite."
      },
      {
        "text": "face \\(2\\)",
        "correct": false,
        "feedback": "Chose face \\(2\\). Took the next number as the base, but face \\(2\\) is part of the loop of four and touches the lid once folded. The base is face \\(6\\).",
        "misconceptionId": "G8-VIEWNET:r12-B"
      },
      {
        "text": "face \\(4\\)",
        "correct": false,
        "feedback": "Chose face \\(4\\). Took the face the lid is joined to as the base, but faces joined by an edge are neighbours after folding. The base is face \\(6\\).",
        "misconceptionId": "G8-VIEWNET:r12-C"
      },
      {
        "text": "face \\(5\\)",
        "correct": false,
        "feedback": "Chose face \\(5\\). Took the face at the right-hand end of the row as the base, but face \\(5\\) is part of the loop and touches the lid once folded. The base is face \\(6\\).",
        "misconceptionId": "G8-VIEWNET:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the opposite face in the net of a box.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VIEWNET:r12-B",
        "description": "Chose face \\(2\\)",
        "rootCause": "View or Net Misread (3D Shapes) — Took the next number as the base, but face \\(2\\) is part of the loop of four and touches the lid once folded.",
        "remediation": "The base is face \\(6\\)."
      },
      {
        "misconceptionId": "G8-VIEWNET:r12-C",
        "description": "Chose face \\(4\\)",
        "rootCause": "View or Net Misread (3D Shapes) — Took the face the lid is joined to as the base, but faces joined by an edge are neighbours after folding.",
        "remediation": "The base is face \\(6\\)."
      },
      {
        "misconceptionId": "G8-VIEWNET:r12-D",
        "description": "Chose face \\(5\\)",
        "rootCause": "View or Net Misread (3D Shapes) — Took the face at the right-hand end of the row as the base, but face \\(5\\) is part of the loop and touches the lid once folded.",
        "remediation": "The base is face \\(6\\)."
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
  title: "Areas and Solids — Core Fluency",
  subtitle: "Grade 8 · Level 1 · Core Fluency",
  description: "Areas of trapeziums and other quadrilaterals, polygons and fields, circles, arcs and sectors, 3-D shapes drawn in 2-D, and nets and solids — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: the area of a trapezium and of other quadrilaterals, polygons and fields, circles, arcs and sectors, solids drawn on paper, and nets, surface area and volume. Write your working on paper before you choose. A trapezium here is a quadrilateral with at least one pair of parallel sides, and its height is the distance between those sides, not the length of a slanting side. Areas are in cm² or m², and volumes in cm³ or m³. When a question needs pi it tells you the value to use. The sign ° means degrees, AB = 5 cm means the length of side AB is 5 cm, AB ∥ CD means AB and CD are parallel, and ml means millilitres. You do not need a calculator, and you may not use one. Some questions show a figure: read it carefully. A figure is drawn exactly unless the question says it is not drawn to scale.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
