// Perimeter, Area and Volume — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-perimeter-area-volume-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch11PerimeterAreaVolumeL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-11-perimeter-area-volume";
const CHAPTER_NAME = "Perimeter, Area and Volume";
const LEVEL = 2;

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
    "question": "A square field has side \\(13\\) m. What is its perimeter?",
    "options": [
      {
        "text": "\\(26\\) m",
        "correct": false,
        "feedback": "Chose \\(26\\) m. Added just two sides of the field, \\(13 + 13 = 26\\), which reaches only half way round it. A square has \\(4\\) equal sides: \\(4 × 13 = 52\\), so \\(52\\) m.",
        "misconceptionId": "G6-PERIMEXPR:w1-A"
      },
      {
        "text": "\\(169\\) m²",
        "correct": false,
        "feedback": "Chose \\(169\\) m². Multiplied the side by itself, \\(13 × 13 = 169\\), which is the field's area, not the length round it. \\(4 × 13 = 52\\), so \\(52\\) m.",
        "misconceptionId": "G6-WRONGQ:w1-B"
      },
      {
        "text": "\\(52\\) m",
        "correct": true,
        "feedback": "Correct. A square has \\(4\\) equal sides: \\(4 × 13 = 52\\), so the perimeter is \\(52\\) m."
      },
      {
        "text": "\\(39\\) m",
        "correct": false,
        "feedback": "Chose \\(39\\) m. Added three sides, \\(13 + 13 + 13 = 39\\), and left the fourth side out. \\(13 + 13 + 13 + 13 = 52\\), so \\(52\\) m.",
        "misconceptionId": "G6-AREAPERIM:w1-D"
      }
    ],
    "retryHint": "Walk round the field in your mind and add each side as you reach it.",
    "backward": "6Ma1, the perimeter of a square, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERIMEXPR:w1-A",
        "description": "Chose \\(26\\) m",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Added just two sides of the field, \\(13 + 13 = 26\\), which reaches only half way round it.",
        "remediation": "A square has \\(4\\) equal sides: \\(4 × 13 = 52\\), so \\(52\\) m."
      },
      {
        "misconceptionId": "G6-WRONGQ:w1-B",
        "description": "Chose \\(169\\) m²",
        "rootCause": "Wrong Value Reported — Multiplied the side by itself, \\(13 × 13 = 169\\), which is the field's area, not the length round it.",
        "remediation": "\\(4 × 13 = 52\\), so \\(52\\) m."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w1-D",
        "description": "Chose \\(39\\) m",
        "rootCause": "Area and Perimeter Confused — Added three sides, \\(13 + 13 + 13 = 39\\), and left the fourth side out.",
        "remediation": "\\(13 + 13 + 13 + 13 = 52\\), so \\(52\\) m."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A ramp is a triangular prism. What shapes are its faces?",
    "options": [
      {
        "text": "\\(2\\) triangles and \\(3\\) rectangles",
        "correct": true,
        "feedback": "Correct. The two ends are triangles, and each of a triangle's \\(3\\) sides gives a rectangle joining the ends: \\(2 + 3 = 5\\) faces."
      },
      {
        "text": "\\(5\\) triangles",
        "correct": false,
        "feedback": "Chose \\(5\\) triangles. Gave every face a pyramid's shape: a pyramid's sloping faces are triangles, but a prism's faces between its ends are rectangles.",
        "misconceptionId": "G6-SOLIDPARTS:w2-B"
      },
      {
        "text": "\\(2\\) triangles and \\(2\\) rectangles",
        "correct": false,
        "feedback": "Chose \\(2\\) triangles and \\(2\\) rectangles. Counted only the faces seen, leaving out the face the ramp rests on; that bottom face is a third rectangle.",
        "misconceptionId": "G6-VOLLAYER:w2-C"
      },
      {
        "text": "\\(3\\) triangles and \\(2\\) rectangles",
        "correct": false,
        "feedback": "Chose \\(3\\) triangles and \\(2\\) rectangles. Swapped the numbers of the two shapes: a prism has a triangle at each of its \\(2\\) ends and \\(3\\) rectangles joining them.",
        "misconceptionId": "G6-SOLIDPARTS:w2-D"
      }
    ],
    "retryHint": "Name the shape of the two end faces first, then the shape of the faces that join them.",
    "backward": "6Pt4, relating 2D and 3D shapes, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:w2-B",
        "description": "Chose \\(5\\) triangles",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Gave every face a pyramid's shape: a pyramid's sloping faces are triangles, but a prism's faces between its ends are rectangles.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-VOLLAYER:w2-C",
        "description": "Chose \\(2\\) triangles and \\(2\\) rectangles",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted only the faces seen, leaving out the face the ramp rests on; that bottom face is a third rectangle.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:w2-D",
        "description": "Chose \\(3\\) triangles and \\(2\\) rectangles",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Swapped the numbers of the two shapes: a prism has a triangle at each of its \\(2\\) ends and \\(3\\) rectangles joining them.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Which unit is best for the area of a classroom floor?",
    "options": [
      {
        "text": "mm²",
        "correct": false,
        "feedback": "Chose mm². Picked the smallest unit of area, which suits a tiny shape, so the floor would need a huge count. A classroom floor is given in m².",
        "misconceptionId": "G6-AREAUNIT:w3-A"
      },
      {
        "text": "cm²",
        "correct": false,
        "feedback": "Chose cm². Picked a unit that suits a book cover, far too small for a floor. A classroom floor is given in m², a square \\(1\\) m by \\(1\\) m.",
        "misconceptionId": "G6-AREAUNIT:w3-B"
      },
      {
        "text": "ha",
        "correct": false,
        "feedback": "Chose ha. Picked the unit for a farm or a park, which would make the floor a tiny part of one hectare. A classroom floor is given in m².",
        "misconceptionId": "G6-AREAUNIT:w3-C"
      },
      {
        "text": "m²",
        "correct": true,
        "feedback": "Correct. A classroom floor is a few metres long and wide, so its area is counted in squares of \\(1\\) m²."
      }
    ],
    "retryHint": "Imagine covering the floor with squares of each unit, then pick the one that gives a sensible number.",
    "backward": "New in this chapter; no Stage 6 source covers units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:w3-A",
        "description": "Chose mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Picked the smallest unit of area, which suits a tiny shape, so the floor would need a huge count.",
        "remediation": "A classroom floor is given in m²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:w3-B",
        "description": "Chose cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Picked a unit that suits a book cover, far too small for a floor.",
        "remediation": "A classroom floor is given in m², a square \\(1\\) m by \\(1\\) m."
      },
      {
        "misconceptionId": "G6-AREAUNIT:w3-C",
        "description": "Chose ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Picked the unit for a farm or a park, which would make the floor a tiny part of one hectare.",
        "remediation": "A classroom floor is given in m²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A cube-shaped box has edges of \\(5\\) cm. What volume of sand fills it?",
    "options": [
      {
        "text": "\\(15\\) cm³",
        "correct": false,
        "feedback": "Chose \\(15\\) cm³. Multiplied the edge by \\(3\\), \\(3 × 5 = 15\\), one edge for each direction added up; the sand fills \\(5\\) layers of \\(5 × 5 = 25\\) cubes, and \\(25 × 5 = 125\\).",
        "misconceptionId": "G6-VOLLAYER:w4-A"
      },
      {
        "text": "\\(125\\) cm³",
        "correct": true,
        "feedback": "Correct. One layer of \\(1\\) cm cubes is \\(5 × 5 = 25\\), and there are \\(5\\) layers, \\(25 × 5 = 125\\), so \\(125\\) cm³."
      },
      {
        "text": "\\(25\\) cm³",
        "correct": false,
        "feedback": "Chose \\(25\\) cm³. Found one layer of \\(1\\) cm cubes, \\(5 × 5 = 25\\), and stopped; the box is \\(5\\) layers tall, so \\(25 × 5 = 125\\).",
        "misconceptionId": "G6-VOLLAYER:w4-C"
      },
      {
        "text": "\\(150\\) cm³",
        "correct": false,
        "feedback": "Chose \\(150\\) cm³. Worked out the area of the six faces, \\(6 × 25 = 150\\), which covers the outside of the box; the sand fills the inside, \\(25 × 5 = 125\\).",
        "misconceptionId": "G6-VOLSA:w4-D"
      }
    ],
    "retryHint": "Picture the box filled with \\(1\\) cm cubes: count one layer first, then the layers.",
    "backward": "Earlier in this chapter for the volume of a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLLAYER:w4-A",
        "description": "Chose \\(15\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the edge by \\(3\\), \\(3 × 5 = 15\\), one edge for each direction added up; the sand fills \\(5\\) layers of \\(5 × 5 = 25\\) cubes, and \\(25 × 5 = 125\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-VOLLAYER:w4-C",
        "description": "Chose \\(25\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Found one layer of \\(1\\) cm cubes, \\(5 × 5 = 25\\), and stopped; the box is \\(5\\) layers tall, so \\(25 × 5 = 125\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-VOLSA:w4-D",
        "description": "Chose \\(150\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Worked out the area of the six faces, \\(6 × 25 = 150\\), which covers the outside of the box; the sand fills the inside, \\(25 × 5 = 125\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "Find the area of a roof gable, a triangle with base \\(18\\) m and height \\(5\\) m.",
    "options": [
      {
        "text": "\\(90\\) m²",
        "correct": false,
        "feedback": "Chose \\(90\\) m². Multiplied \\(18 × 5 = 90\\) and gave the whole product; the gable is half of an \\(18\\) m by \\(5\\) m rectangle, so \\(90 ÷ 2 = 45\\).",
        "misconceptionId": "G6-TRIHALF:w5-A"
      },
      {
        "text": "\\(180\\) m²",
        "correct": false,
        "feedback": "Chose \\(180\\) m². Doubled the product, \\(2 × 90 = 180\\), in place of halving it; a triangle is half of its rectangle, \\(90 ÷ 2 = 45\\).",
        "misconceptionId": "G6-TRIHALF:w5-B"
      },
      {
        "text": "\\(23\\) m²",
        "correct": false,
        "feedback": "Chose \\(23\\) m². Added \\(18 + 5 = 23\\) in place of multiplying; the area needs \\(18 × 5 = 90\\), then half of it, \\(45\\).",
        "misconceptionId": "G6-TRIHALF:w5-C"
      },
      {
        "text": "\\(45\\) m²",
        "correct": true,
        "feedback": "Correct. \\(18 × 5 = 90\\) and \\(90 ÷ 2 = 45\\), so the gable covers \\(45\\) m²."
      }
    ],
    "retryHint": "Imagine the rectangle with the same base and height around the gable, and compare the gable with it.",
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:w5-A",
        "description": "Chose \\(90\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied \\(18 × 5 = 90\\) and gave the whole product; the gable is half of an \\(18\\) m by \\(5\\) m rectangle, so \\(90 ÷ 2 = 45\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:w5-B",
        "description": "Chose \\(180\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubled the product, \\(2 × 90 = 180\\), in place of halving it; a triangle is half of its rectangle, \\(90 ÷ 2 = 45\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:w5-C",
        "description": "Chose \\(23\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added \\(18 + 5 = 23\\) in place of multiplying; the area needs \\(18 × 5 = 90\\), then half of it, \\(45\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A tank's bottom face is \\(8\\) m² and its depth \\(3\\) m. What is its volume?",
    "options": [
      {
        "text": "\\(8\\) m³",
        "correct": false,
        "feedback": "Chose \\(8\\) m³. Used the bottom face's area as the volume and left the depth out, but the tank holds \\(3\\) layers \\(1\\) m deep, each of \\(8\\) cubes of \\(1\\) m³: \\(8 × 3 = 24\\), so \\(24\\) m³.",
        "misconceptionId": "G6-VOLSA:w6-A"
      },
      {
        "text": "\\(16\\) m³",
        "correct": false,
        "feedback": "Chose \\(16\\) m³. Counted \\(2\\) layers of \\(8\\) cubes, \\(8 × 2 = 16\\), one layer short; a depth of \\(3\\) m is \\(3\\) layers: \\(8 × 3 = 24\\), so \\(24\\) m³.",
        "misconceptionId": "G6-VOLLAYER:w6-B"
      },
      {
        "text": "\\(24\\) m³",
        "correct": true,
        "feedback": "Correct. Each \\(1\\) m of depth is one layer of \\(8\\) cubes of \\(1\\) m³, and there are \\(3\\) layers: \\(8 × 3 = 24\\), so the volume is \\(24\\) m³."
      },
      {
        "text": "\\(12\\) m³",
        "correct": false,
        "feedback": "Chose \\(12\\) m³. Halved the product as for a triangle, \\(8 × 3 = 24\\) and \\(24 ÷ 2 = 12\\), but the tank is a whole cuboid: its volume is \\(24\\) m³.",
        "misconceptionId": "G6-TRIHALF:w6-D"
      }
    ],
    "retryHint": "Picture the tank filled in layers \\(1\\) m deep; count the \\(1\\) m³ cubes in one layer, then the layers.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:w6-A",
        "description": "Chose \\(8\\) m³",
        "rootCause": "Volume and Surface Area Confused — Used the bottom face's area as the volume and left the depth out, but the tank holds \\(3\\) layers \\(1\\) m deep, each of \\(8\\) cubes of \\(1\\) m³: \\(8 × 3 = 24\\), so \\(24\\) m³.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-VOLLAYER:w6-B",
        "description": "Chose \\(16\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted \\(2\\) layers of \\(8\\) cubes, \\(8 × 2 = 16\\), one layer short; a depth of \\(3\\) m is \\(3\\) layers: \\(8 × 3 = 24\\), so \\(24\\) m³.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-TRIHALF:w6-D",
        "description": "Chose \\(12\\) m³",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the product as for a triangle, \\(8 × 3 = 24\\) and \\(24 ÷ 2 = 12\\), but the tank is a whole cuboid: its volume is \\(24\\) m³.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Write \\(9\\) cm² in mm².",
    "options": [
      {
        "text": "\\(900\\) mm²",
        "correct": true,
        "feedback": "Correct. A \\(1\\) cm square is \\(10\\) mm by \\(10\\) mm, and \\(10 × 10 = 100\\), so \\(1\\) cm² = \\(100\\) mm². Then \\(9 × 100 = 900\\), so \\(900\\) mm²."
      },
      {
        "text": "\\(180\\) mm²",
        "correct": false,
        "feedback": "Chose \\(180\\) mm². Added the two length factors, \\(10 + 10 = 20\\), then \\(9 × 20 = 180\\), where they must be multiplied. \\(9 × 100 = 900\\), so \\(900\\) mm².",
        "misconceptionId": "G6-AREAUNIT:w7-B"
      },
      {
        "text": "\\(90\\) mm²",
        "correct": false,
        "feedback": "Chose \\(90\\) mm². Multiplied \\(9\\) by \\(10\\), the factor for a single length from cm to mm. \\(1\\) cm² = \\(100\\) mm², and \\(9 × 100 = 900\\), so \\(900\\) mm².",
        "misconceptionId": "G6-AREAUNIT:w7-C"
      },
      {
        "text": "\\(8\\,100\\) mm²",
        "correct": false,
        "feedback": "Chose \\(8\\,100\\) mm². Read \\(9\\) cm² as a square of side \\(9\\) cm, so \\(90 × 90 = 8\\,100\\), but \\(9\\) cm² is nine squares of \\(1\\) cm². \\(9 × 100 = 900\\), so \\(900\\) mm².",
        "misconceptionId": "G6-VIEWNET:w7-D"
      }
    ],
    "retryHint": "Think how many \\(1\\) mm squares fit along one side of a \\(1\\) cm square, and how many rows of them there are.",
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:w7-B",
        "description": "Chose \\(180\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added the two length factors, \\(10 + 10 = 20\\), then \\(9 × 20 = 180\\), where they must be multiplied.",
        "remediation": "\\(9 × 100 = 900\\), so \\(900\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:w7-C",
        "description": "Chose \\(90\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied \\(9\\) by \\(10\\), the factor for a single length from cm to mm.",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(9 × 100 = 900\\), so \\(900\\) mm²."
      },
      {
        "misconceptionId": "G6-VIEWNET:w7-D",
        "description": "Chose \\(8\\,100\\) mm²",
        "rootCause": "View or Net Misread (3D Shapes) — Read \\(9\\) cm² as a square of side \\(9\\) cm, so \\(90 × 90 = 8\\,100\\), but \\(9\\) cm² is nine squares of \\(1\\) cm².",
        "remediation": "\\(9 × 100 = 900\\), so \\(900\\) mm²."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "Each face of a wooden cube has area \\(9\\) cm². What is its surface area?",
    "options": [
      {
        "text": "\\(27\\) cm²",
        "correct": false,
        "feedback": "Chose \\(27\\) cm². Counted \\(3\\) faces, \\(3 × 9 = 27\\), only the ones seen at once; a cube has \\(6\\) faces, and \\(6 × 9 = 54\\).",
        "misconceptionId": "G6-FACECOUNT:w8-A"
      },
      {
        "text": "\\(54\\) cm²",
        "correct": true,
        "feedback": "Correct. A cube has \\(6\\) equal faces, so \\(6 × 9 = 54\\), which is \\(54\\) cm²."
      },
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Used the side, \\(3\\) cm, instead of the face, \\(6 × 3 = 18\\); each face is \\(9\\) cm², so \\(6 × 9 = 54\\).",
        "misconceptionId": "G6-WRONGOP:w8-C"
      },
      {
        "text": "\\(36\\) cm²",
        "correct": false,
        "feedback": "Chose \\(36\\) cm². Counted \\(4\\) faces, \\(4 × 9 = 36\\), leaving out the top and the bottom; with all \\(6\\) faces it is \\(54\\).",
        "misconceptionId": "G6-FACECOUNT:w8-D"
      }
    ],
    "retryHint": "Count the faces of the cube, then think about what each face adds.",
    "backward": "Earlier in this chapter for the surface area of a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:w8-A",
        "description": "Chose \\(27\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted \\(3\\) faces, \\(3 × 9 = 27\\), only the ones seen at once; a cube has \\(6\\) faces, and \\(6 × 9 = 54\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-WRONGOP:w8-C",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Wrong Operation Substituted — Used the side, \\(3\\) cm, instead of the face, \\(6 × 3 = 18\\); each face is \\(9\\) cm², so \\(6 × 9 = 54\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-FACECOUNT:w8-D",
        "description": "Chose \\(36\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted \\(4\\) faces, \\(4 × 9 = 36\\), leaving out the top and the bottom; with all \\(6\\) faces it is \\(54\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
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
    "question": "A rangoli covers \\(14\\) whole and \\(4\\) half squares, each \\(4\\) cm². What is its area?",
    "options": [
      {
        "text": "\\(72\\) cm²",
        "correct": false,
        "feedback": "Chose \\(72\\) cm². Treated each half square as a whole one, \\(14 + 4 = 18\\) and \\(18 × 4 = 72\\), so the halves counted double. \\(4 ÷ 2 = 2\\), \\(14 + 2 = 16\\) and \\(16 × 4 = 64\\), so \\(64\\) cm².",
        "misconceptionId": "G6-HALFSQ:d1-A"
      },
      {
        "text": "\\(56\\) cm²",
        "correct": false,
        "feedback": "Chose \\(56\\) cm². Dropped the \\(4\\) half squares and used only the whole ones, \\(14 × 4 = 56\\). The halves add \\(2\\) squares: \\(14 + 2 = 16\\) and \\(16 × 4 = 64\\), so \\(64\\) cm².",
        "misconceptionId": "G6-HALFSQ:d1-B"
      },
      {
        "text": "\\(64\\) cm²",
        "correct": true,
        "feedback": "Correct. The \\(4\\) halves make \\(4 ÷ 2 = 2\\) squares, so there are \\(14 + 2 = 16\\) squares, and each is \\(4\\) cm²: \\(16 × 4 = 64\\), so \\(64\\) cm²."
      },
      {
        "text": "\\(16\\) cm²",
        "correct": false,
        "feedback": "Chose \\(16\\) cm². Counted the squares correctly, \\(14 + 2 = 16\\), but took each square as \\(1\\) cm² instead of \\(4\\) cm². \\(16 × 4 = 64\\), so \\(64\\) cm².",
        "misconceptionId": "G6-COUNT:d1-D"
      }
    ],
    "backward": "6Ma2, counting whole and half squares, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFSQ:d1-A",
        "description": "Chose \\(72\\) cm²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Treated each half square as a whole one, \\(14 + 4 = 18\\) and \\(18 × 4 = 72\\), so the halves counted double.",
        "remediation": "\\(4 ÷ 2 = 2\\), \\(14 + 2 = 16\\) and \\(16 × 4 = 64\\), so \\(64\\) cm²."
      },
      {
        "misconceptionId": "G6-HALFSQ:d1-B",
        "description": "Chose \\(56\\) cm²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Dropped the \\(4\\) half squares and used only the whole ones, \\(14 × 4 = 56\\).",
        "remediation": "The halves add \\(2\\) squares: \\(14 + 2 = 16\\) and \\(16 × 4 = 64\\), so \\(64\\) cm²."
      },
      {
        "misconceptionId": "G6-COUNT:d1-D",
        "description": "Chose \\(16\\) cm²",
        "rootCause": "Counting Off-By-One — Counted the squares correctly, \\(14 + 2 = 16\\), but took each square as \\(1\\) cm² instead of \\(4\\) cm².",
        "remediation": "\\(16 × 4 = 64\\), so \\(64\\) cm²."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Which statement about cubes and cuboids is true?",
    "options": [
      {
        "text": "Every cuboid is also a cube.",
        "correct": false,
        "feedback": "Chose Every cuboid is also a cube. Turned the fact round: a cuboid's faces are rectangles, and a \\(5\\) cm by \\(3\\) cm rectangle is not a square, so most cuboids are not cubes.",
        "misconceptionId": "G6-ROUND:d2-A"
      },
      {
        "text": "Every cube is also a cuboid.",
        "correct": true,
        "feedback": "Correct. A cuboid has \\(6\\) rectangular faces meeting at right angles. A cube's \\(6\\) faces are squares, and every square is a rectangle, so every cube is a cuboid."
      },
      {
        "text": "A cube cannot be a cuboid, as its faces are squares.",
        "correct": false,
        "feedback": "Chose A cube cannot be a cuboid, as its faces are squares. Kept cubes apart from cuboids: a cuboid has \\(6\\) rectangular faces, and a square is a rectangle, so a cube is a cuboid.",
        "misconceptionId": "G6-SOLIDPARTS:d2-C"
      },
      {
        "text": "A cuboid has \\(12\\) edges, but a cube has only \\(9\\).",
        "correct": false,
        "feedback": "Chose A cuboid has \\(12\\) edges, but a cube has only \\(9\\). Counted only the cube's edges seen from one corner: \\(9\\) show and \\(3\\) are hidden at the back, so a cube has \\(12\\) edges, the same as a cuboid.",
        "misconceptionId": "G6-AREAPERIM:d2-D"
      }
    ],
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years; squares and rectangles from Chapter 10 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d2-A",
        "description": "Chose Every cuboid is also a cube.",
        "rootCause": "Rounding or Significant Figures Error — Turned the fact round: a cuboid's faces are rectangles, and a \\(5\\) cm by \\(3\\) cm rectangle is not a square, so most cuboids are not cubes.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d2-C",
        "description": "Chose A cube cannot be a cuboid, as its faces are squares.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Kept cubes apart from cuboids: a cuboid has \\(6\\) rectangular faces, and a square is a rectangle, so a cube is a cuboid.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d2-D",
        "description": "Chose A cuboid has \\(12\\) edges, but a cube has only \\(9\\).",
        "rootCause": "Area and Perimeter Confused — Counted only the cube's edges seen from one corner: \\(9\\) show and \\(3\\) are hidden at the back, so a cube has \\(12\\) edges, the same as a cuboid.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Two stamps each have area \\(2.4\\) cm². Find their total area in mm².",
    "options": [
      {
        "text": "\\(48\\) mm²",
        "correct": false,
        "feedback": "Chose \\(48\\) mm². Multiplied the total \\(4.8\\) cm² by \\(10\\), the factor for a single length from cm to mm. \\(1\\) cm² = \\(100\\) mm², and \\(4.8 × 100 = 480\\), so \\(480\\) mm².",
        "misconceptionId": "G6-AREAUNIT:d3-A"
      },
      {
        "text": "\\(240\\) mm²",
        "correct": false,
        "feedback": "Chose \\(240\\) mm². Changed one stamp, \\(2.4 × 100 = 240\\), and left out the second stamp. \\(2.4 + 2.4 = 4.8\\) and \\(4.8 × 100 = 480\\), so \\(480\\) mm².",
        "misconceptionId": "G6-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(408\\) mm²",
        "correct": false,
        "feedback": "Chose \\(408\\) mm². Changed the \\(4\\) cm² of the total to \\(400\\) mm² but kept the \\(8\\) after the point as \\(8\\) mm², so \\(400 + 8 = 408\\). The \\(0.8\\) cm² is \\(80\\) mm², and \\(400 + 80 = 480\\), so \\(480\\) mm².",
        "misconceptionId": "G6-AREAUNIT:d3-C"
      },
      {
        "text": "\\(480\\) mm²",
        "correct": true,
        "feedback": "Correct. \\(2.4 + 2.4 = 4.8\\), so the stamps cover \\(4.8\\) cm². A \\(1\\) cm square is \\(10\\) mm by \\(10\\) mm, so \\(1\\) cm² = \\(100\\) mm², and \\(4.8 × 100 = 480\\), so \\(480\\) mm²."
      }
    ],
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d3-A",
        "description": "Chose \\(48\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied the total \\(4.8\\) cm² by \\(10\\), the factor for a single length from cm to mm.",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(4.8 × 100 = 480\\), so \\(480\\) mm²."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-B",
        "description": "Chose \\(240\\) mm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed one stamp, \\(2.4 × 100 = 240\\), and left out the second stamp.",
        "remediation": "\\(2.4 + 2.4 = 4.8\\) and \\(4.8 × 100 = 480\\), so \\(480\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d3-C",
        "description": "Chose \\(408\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Changed the \\(4\\) cm² of the total to \\(400\\) mm² but kept the \\(8\\) after the point as \\(8\\) mm², so \\(400 + 8 = 408\\).",
        "remediation": "The \\(0.8\\) cm² is \\(80\\) mm², and \\(400 + 80 = 480\\), so \\(480\\) mm²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A gift box is a cube of side \\(7\\) cm. Find its surface area.",
    "options": [
      {
        "text": "\\(294\\) cm²",
        "correct": true,
        "feedback": "Correct. One face is \\(7 × 7 = 49\\), and a cube has \\(6\\) equal faces, so \\(6 × 49 = 294\\), which is \\(294\\) cm²."
      },
      {
        "text": "\\(49\\) cm²",
        "correct": false,
        "feedback": "Chose \\(49\\) cm². Found the area of one face, \\(7 × 7 = 49\\), and stopped there; the box has six such faces to wrap, so \\(6 × 49 = 294\\).",
        "misconceptionId": "G6-FACECOUNT:d4-B"
      },
      {
        "text": "\\(343\\) cm²",
        "correct": false,
        "feedback": "Chose \\(343\\) cm². Worked out the volume, \\(7 × 7 × 7 = 343\\), which measures the space inside the box; the paper covers the faces, \\(6 × 49 = 294\\).",
        "misconceptionId": "G6-VOLSA:d4-C"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Multiplied the side by \\(6\\) without finding a face's area, \\(6 × 7 = 42\\); each face is \\(7 × 7 = 49\\), and \\(6 × 49 = 294\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers surface area; the area of a square is from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:d4-B",
        "description": "Chose \\(49\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Found the area of one face, \\(7 × 7 = 49\\), and stopped there; the box has six such faces to wrap, so \\(6 × 49 = 294\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-VOLSA:d4-C",
        "description": "Chose \\(343\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Worked out the volume, \\(7 × 7 × 7 = 343\\), which measures the space inside the box; the paper covers the faces, \\(6 × 49 = 294\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-D",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the side by \\(6\\) without finding a face's area, \\(6 × 7 = 42\\); each face is \\(7 × 7 = 49\\), and \\(6 × 49 = 294\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A label is a triangle of area \\(36\\) cm² and base \\(8\\) cm. What is its height?",
    "options": [
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Doubled the area and halved the base as well: \\(2 × 36 = 72\\) and \\(8 ÷ 2 = 4\\), so \\(72 ÷ 4 = 18\\); the half is used once only, \\(72 ÷ 8 = 9\\).",
        "misconceptionId": "G6-TRIHALF:d5-A"
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Subtracted the base from the area, \\(36 − 8 = 28\\), as if the area were base + height; the area is half of base × height, so \\(72 ÷ 8 = 9\\).",
        "misconceptionId": "G6-TRIHALF:d5-B"
      },
      {
        "text": "\\(9\\) cm",
        "correct": true,
        "feedback": "Correct. The rectangle with the same base and height has twice the area, \\(2 × 36 = 72\\), so the height is \\(72 ÷ 8 = 9\\), giving \\(9\\) cm."
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Treated \\(36\\) as a perimeter, \\(36 ÷ 2 = 18\\) and \\(18 − 8 = 10\\), as for a rectangle's missing side; \\(36\\) cm² is an area, so the height is \\(72 ÷ 8 = 9\\).",
        "misconceptionId": "G6-AREAPERIM:d5-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d5-A",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubled the area and halved the base as well: \\(2 × 36 = 72\\) and \\(8 ÷ 2 = 4\\), so \\(72 ÷ 4 = 18\\); the half is used once only, \\(72 ÷ 8 = 9\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:d5-B",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Subtracted the base from the area, \\(36 − 8 = 28\\), as if the area were base + height; the area is half of base × height, so \\(72 ÷ 8 = 9\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d5-D",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Area and Perimeter Confused — Treated \\(36\\) as a perimeter, \\(36 ÷ 2 = 18\\) and \\(18 − 8 = 10\\), as for a rectangle's missing side; \\(36\\) cm² is an area, so the height is \\(72 ÷ 8 = 9\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A farm of \\(60\\,000\\) m² sells a \\(20\\,000\\) m² plot. How many hectares are left?",
    "options": [
      {
        "text": "\\(40\\) ha",
        "correct": false,
        "feedback": "Chose \\(40\\) ha. Took \\(1\\) ha as \\(1\\,000\\) m² in the second step, \\(40\\,000 ÷ 1\\,000 = 40\\), but a hectare is a \\(100\\) m by \\(100\\) m square, \\(10\\,000\\) m²: \\(40\\,000 ÷ 10\\,000 = 4\\), so \\(4\\) ha.",
        "misconceptionId": "G6-AREAUNIT:d6-A"
      },
      {
        "text": "\\(8\\) ha",
        "correct": false,
        "feedback": "Chose \\(8\\) ha. Added the plot to the farm, \\(60\\,000 + 20\\,000 = 80\\,000\\), which is \\(8\\) ha, but a plot that is sold is taken away: \\(60\\,000 − 20\\,000 = 40\\,000\\), which is \\(4\\) ha.",
        "misconceptionId": "G6-AREAUNIT:d6-B"
      },
      {
        "text": "\\(6\\) ha",
        "correct": false,
        "feedback": "Chose \\(6\\) ha. Converted the whole farm, \\(60\\,000 ÷ 10\\,000 = 6\\), and forgot to take away the plot that was sold; \\(60\\,000 − 20\\,000 = 40\\,000\\) and \\(40\\,000 ÷ 10\\,000 = 4\\), so \\(4\\) ha.",
        "misconceptionId": "G6-AREAUNIT:d6-C"
      },
      {
        "text": "\\(4\\) ha",
        "correct": true,
        "feedback": "Correct. \\(60\\,000 − 20\\,000 = 40\\,000\\), so \\(40\\,000\\) m² are left; \\(1\\) ha = \\(10\\,000\\) m², and \\(40\\,000 ÷ 10\\,000 = 4\\), so \\(4\\) ha."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers hectares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d6-A",
        "description": "Chose \\(40\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(1\\) ha as \\(1\\,000\\) m² in the second step, \\(40\\,000 ÷ 1\\,000 = 40\\), but a hectare is a \\(100\\) m by \\(100\\) m square, \\(10\\,000\\) m²: \\(40\\,000 ÷ 10\\,000 = 4\\), so \\(4\\) ha.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d6-B",
        "description": "Chose \\(8\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added the plot to the farm, \\(60\\,000 + 20\\,000 = 80\\,000\\), which is \\(8\\) ha, but a plot that is sold is taken away: \\(60\\,000 − 20\\,000 = 40\\,000\\), which is \\(4\\) ha.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d6-C",
        "description": "Chose \\(6\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Converted the whole farm, \\(60\\,000 ÷ 10\\,000 = 6\\), and forgot to take away the plot that was sold; \\(60\\,000 − 20\\,000 = 40\\,000\\) and \\(40\\,000 ÷ 10\\,000 = 4\\), so \\(4\\) ha.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A square tile has area \\(64\\) cm². What is its perimeter?",
    "options": [
      {
        "text": "\\(32\\) cm",
        "correct": true,
        "feedback": "Correct. \\(8 × 8 = 64\\), so each side is \\(8\\) cm, and the perimeter is \\(4 × 8 = 32\\), so \\(32\\) cm."
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Found the side correctly, \\(8 × 8 = 64\\), and stopped there; the question asks for the perimeter. \\(4 × 8 = 32\\), so \\(32\\) cm.",
        "misconceptionId": "G6-WRONGQ:d7-B"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Divided the area by \\(4\\), \\(64 ÷ 4 = 16\\), the step that finds a side from a perimeter, not from an area. \\(8 × 8 = 64\\), so the side is \\(8\\) cm, and \\(4 × 8 = 32\\), so \\(32\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d7-C"
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Added three sides of \\(8\\) cm, \\(8 + 8 + 8 = 24\\), after finding the side correctly. A square has four sides: \\(4 × 8 = 32\\), so \\(32\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d7-D"
      }
    ],
    "backward": "6Ma1, a side from the area of a square, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d7-B",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Wrong Value Reported — Found the side correctly, \\(8 × 8 = 64\\), and stopped there; the question asks for the perimeter.",
        "remediation": "\\(4 × 8 = 32\\), so \\(32\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d7-C",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Area and Perimeter Confused — Divided the area by \\(4\\), \\(64 ÷ 4 = 16\\), the step that finds a side from a perimeter, not from an area.",
        "remediation": "\\(8 × 8 = 64\\), so the side is \\(8\\) cm, and \\(4 × 8 = 32\\), so \\(32\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d7-D",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Area and Perimeter Confused — Added three sides of \\(8\\) cm, \\(8 + 8 + 8 = 24\\), after finding the side correctly.",
        "remediation": "A square has four sides: \\(4 × 8 = 32\\), so \\(32\\) cm."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A row of \\(4\\) squares has another above the second. What completes a cube's net?",
    "options": [
      {
        "text": "nothing, as the \\(5\\) squares already fold to a cube",
        "correct": false,
        "feedback": "Chose nothing, as the \\(5\\) squares already fold to a cube. Stopped at \\(5\\) squares: a cube has \\(6\\) faces, so \\(5\\) squares fold up with one face left open.",
        "misconceptionId": "G6-VIEWNET:d8-A"
      },
      {
        "text": "one square below any square of the row",
        "correct": true,
        "feedback": "Correct. The row of \\(4\\) wraps round as \\(4\\) sides and the square above folds over as the top: \\(4 + 1 = 5\\) faces. The sixth must fold under as the bottom, so it goes below any square of the row: \\(5 + 1 = 6\\)."
      },
      {
        "text": "one square above another square of the row",
        "correct": false,
        "feedback": "Chose one square above another square of the row. Put both extra squares on the same side of the row: each folds over towards the top, so the second lands on a face already covered and the bottom is left open.",
        "misconceptionId": "G6-VIEWNET:d8-C"
      },
      {
        "text": "one square on the end of the row",
        "correct": false,
        "feedback": "Chose one square on the end of the row. Made a row of \\(5\\): rolled up, the fifth square wraps round onto the first, so the bottom is left open.",
        "misconceptionId": "G6-VIEWNET:d8-D"
      }
    ],
    "backward": "6Gs4, representing 3D shapes in 2D, including nets, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VIEWNET:d8-A",
        "description": "Chose nothing, as the \\(5\\) squares already fold to a cube",
        "rootCause": "View or Net Misread (3D Shapes) — Stopped at \\(5\\) squares: a cube has \\(6\\) faces, so \\(5\\) squares fold up with one face left open.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-VIEWNET:d8-C",
        "description": "Chose one square above another square of the row",
        "rootCause": "View or Net Misread (3D Shapes) — Put both extra squares on the same side of the row: each folds over towards the top, so the second lands on a face already covered and the bottom is left open.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-VIEWNET:d8-D",
        "description": "Chose one square on the end of the row",
        "rootCause": "View or Net Misread (3D Shapes) — Made a row of \\(5\\): rolled up, the fifth square wraps round onto the first, so the bottom is left open.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "A label covers \\(1\\,900\\) mm². What is its area in cm²?",
    "options": [
      {
        "text": "\\(19\\) cm²",
        "correct": true,
        "feedback": "Correct. A \\(1\\) cm square is \\(10\\) mm by \\(10\\) mm, and \\(10 × 10 = 100\\), so \\(1\\) cm² = \\(100\\) mm². Then \\(1\\,900 ÷ 100 = 19\\), so \\(19\\) cm²."
      },
      {
        "text": "\\(190\\) cm²",
        "correct": false,
        "feedback": "Chose \\(190\\) cm². Divided \\(1\\,900\\) by \\(10\\), the factor for a single length from mm to cm. \\(1\\) cm² = \\(100\\) mm², and \\(1\\,900 ÷ 100 = 19\\), so \\(19\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d9-B"
      },
      {
        "text": "\\(95\\) cm²",
        "correct": false,
        "feedback": "Chose \\(95\\) cm². Divided by \\(20\\) after adding the two length factors, \\(10 + 10 = 20\\), and \\(1\\,900 ÷ 20 = 95\\). The factors multiply, \\(10 × 10 = 100\\), and \\(1\\,900 ÷ 100 = 19\\), so \\(19\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d9-C"
      },
      {
        "text": "\\(1.9\\) cm²",
        "correct": false,
        "feedback": "Chose \\(1.9\\) cm². Divided \\(1\\,900\\) by \\(1\\,000\\), as if \\(1\\) cm² were \\(1\\,000\\) mm². \\(1\\) cm² = \\(100\\) mm², and \\(1\\,900 ÷ 100 = 19\\), so \\(19\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d9-D"
      }
    ],
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d9-B",
        "description": "Chose \\(190\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(1\\,900\\) by \\(10\\), the factor for a single length from mm to cm.",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(1\\,900 ÷ 100 = 19\\), so \\(19\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d9-C",
        "description": "Chose \\(95\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided by \\(20\\) after adding the two length factors, \\(10 + 10 = 20\\), and \\(1\\,900 ÷ 20 = 95\\).",
        "remediation": "The factors multiply, \\(10 × 10 = 100\\), and \\(1\\,900 ÷ 100 = 19\\), so \\(19\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d9-D",
        "description": "Chose \\(1.9\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(1\\,900\\) by \\(1\\,000\\), as if \\(1\\) cm² were \\(1\\,000\\) mm².",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(1\\,900 ÷ 100 = 19\\), so \\(19\\) cm²."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A wooden block \\(4\\) cm wide and \\(2\\) cm thick has volume \\(120\\) cm³. How long is it?",
    "options": [
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Added the width and the thickness, \\(4 + 2 = 6\\), then divided, \\(120 ÷ 6 = 20\\); the end face multiplies them, \\(4 × 2 = 8\\), and \\(120 ÷ 8 = 15\\).",
        "misconceptionId": "G6-VOLLAYER:d10-A"
      },
      {
        "text": "\\(15\\) cm",
        "correct": true,
        "feedback": "Correct. The end is \\(4 × 2 = 8\\), and the volume is the end's area times the length, so the length is \\(120 ÷ 8 = 15\\), which is \\(15\\) cm; check: \\(8 × 15 = 120\\)."
      },
      {
        "text": "\\(30\\) cm",
        "correct": false,
        "feedback": "Chose \\(30\\) cm. Divided by the width alone, \\(120 ÷ 4 = 30\\), and never used the thickness; dividing by the \\(2\\) cm thickness too gives \\(30 ÷ 2 = 15\\).",
        "misconceptionId": "G6-VOLLAYER:d10-C"
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Shared the volume by the width, \\(120 ÷ 4 = 30\\), then took away the thickness, \\(30 − 2 = 28\\), subtracting where it should divide; \\(30 ÷ 2 = 15\\).",
        "misconceptionId": "G6-VOLSA:d10-D"
      }
    ],
    "backward": "Chapter 7 of this grade, a formula with letters: with length l, width w and height h, the volume \\(V = l × w × h\\); no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLLAYER:d10-A",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the width and the thickness, \\(4 + 2 = 6\\), then divided, \\(120 ÷ 6 = 20\\); the end face multiplies them, \\(4 × 2 = 8\\), and \\(120 ÷ 8 = 15\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-VOLLAYER:d10-C",
        "description": "Chose \\(30\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided by the width alone, \\(120 ÷ 4 = 30\\), and never used the thickness; dividing by the \\(2\\) cm thickness too gives \\(30 ÷ 2 = 15\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-VOLSA:d10-D",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Volume and Surface Area Confused — Shared the volume by the width, \\(120 ÷ 4 = 30\\), then took away the thickness, \\(30 − 2 = 28\\), subtracting where it should divide; \\(30 ÷ 2 = 15\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A \\(5\\) m high triangle tops a \\(10\\) m by \\(4\\) m rectangle. Find the total area.",
    "options": [
      {
        "text": "\\(90\\) m²",
        "correct": false,
        "feedback": "Chose \\(90\\) m². Added the triangle without halving it: \\(10 × 5 = 50\\) and \\(40 + 50 = 90\\); the triangle is half of \\(50\\), which is \\(25\\), and \\(40 + 25 = 65\\).",
        "misconceptionId": "G6-TRIHALF:d11-A"
      },
      {
        "text": "\\(15\\) m²",
        "correct": false,
        "feedback": "Chose \\(15\\) m². Took the triangle away from the rectangle, \\(40 − 25 = 15\\), but it sits on top along the \\(10\\) m side and adds to the shape: \\(40 + 25 = 65\\).",
        "misconceptionId": "G6-COMPOUND:d11-B"
      },
      {
        "text": "\\(55\\) m²",
        "correct": false,
        "feedback": "Chose \\(55\\) m². Counted the triangle as its base plus its height, \\(10 + 5 = 15\\), then \\(40 + 15 = 55\\); the triangle covers \\(50 ÷ 2 = 25\\).",
        "misconceptionId": "G6-COUNT:d11-C"
      },
      {
        "text": "\\(65\\) m²",
        "correct": true,
        "feedback": "Correct. Rectangle \\(10 × 4 = 40\\); triangle \\(10 × 5 = 50\\) and \\(50 ÷ 2 = 25\\); together \\(40 + 25 = 65\\), so \\(65\\) m²."
      }
    ],
    "backward": "6Ma3, the area of compound shapes split into rectangles, from earlier years, for the rectangle; the triangle's area is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d11-A",
        "description": "Chose \\(90\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the triangle without halving it: \\(10 × 5 = 50\\) and \\(40 + 50 = 90\\); the triangle is half of \\(50\\), which is \\(25\\), and \\(40 + 25 = 65\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-COMPOUND:d11-B",
        "description": "Chose \\(15\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took the triangle away from the rectangle, \\(40 − 25 = 15\\), but it sits on top along the \\(10\\) m side and adds to the shape: \\(40 + 25 = 65\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G6-COUNT:d11-C",
        "description": "Chose \\(55\\) m²",
        "rootCause": "Counting Off-By-One — Counted the triangle as its base plus its height, \\(10 + 5 = 15\\), then \\(40 + 15 = 55\\); the triangle covers \\(50 ÷ 2 = 25\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: a cube of side \\(4\\) cm has volume \\(64\\) cm³ and surface area \\(64\\) cm².",
    "options": [
      {
        "text": "True: each is side × side × side, and \\(4 × 4 × 4 = 64\\)",
        "correct": false,
        "feedback": "Chose True: each is side × side × side, and \\(4 × 4 × 4 = 64\\). Worked out the surface area as if it were the volume; the surface area covers six square faces: \\(4 × 4 = 16\\) and \\(6 × 16 = 96\\), so \\(96\\) cm², not \\(64\\) cm².",
        "misconceptionId": "G6-VOLSA:d12-A"
      },
      {
        "text": "True: four faces of \\(16\\) cm² make the \\(64\\) cm² of surface",
        "correct": false,
        "feedback": "Chose True: four faces of \\(16\\) cm² make the \\(64\\) cm² of surface. Counted the surface area with \\(4\\) faces, \\(4 × 16 = 64\\), as if the top and bottom were open; a closed cube has six faces: \\(6 × 16 = 96\\), so \\(96\\) cm², not \\(64\\) cm².",
        "misconceptionId": "G6-VOLSA:d12-B"
      },
      {
        "text": "False: the surface area is \\(96\\) cm², six faces of \\(16\\) cm²",
        "correct": true,
        "feedback": "Correct. The volume is right: \\(4 × 4 × 4 = 64\\), so \\(64\\) cm³. Each face is \\(4 × 4 = 16\\), so \\(16\\) cm², and six faces give \\(6 × 16 = 96\\), so the surface area is \\(96\\) cm², not \\(64\\) cm²."
      },
      {
        "text": "False: the surface area is \\(16\\) cm², the area of one face",
        "correct": false,
        "feedback": "Chose False: the surface area is \\(16\\) cm², the area of one face. Counted only one face, \\(4 × 4 = 16\\), but a cube has six equal faces: \\(6 × 16 = 96\\), so \\(96\\) cm².",
        "misconceptionId": "G6-FACECOUNT:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume or surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:d12-A",
        "description": "Chose True: each is side × side × side, and \\(4 × 4 × 4 = 64\\)",
        "rootCause": "Volume and Surface Area Confused — Worked out the surface area as if it were the volume; the surface area covers six square faces: \\(4 × 4 = 16\\) and \\(6 × 16 = 96\\), so \\(96\\) cm², not \\(64\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-VOLSA:d12-B",
        "description": "Chose True: four faces of \\(16\\) cm² make the \\(64\\) cm² of surface",
        "rootCause": "Volume and Surface Area Confused — Counted the surface area with \\(4\\) faces, \\(4 × 16 = 64\\), as if the top and bottom were open; a closed cube has six faces: \\(6 × 16 = 96\\), so \\(96\\) cm², not \\(64\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-FACECOUNT:d12-D",
        "description": "Chose False: the surface area is \\(16\\) cm², the area of one face",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only one face, \\(4 × 4 = 16\\), but a cube has six equal faces: \\(6 × 16 = 96\\), so \\(96\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A rectangle has perimeter \\(48\\) cm and length \\(14\\) cm. What is its width?",
    "options": [
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Shared the perimeter equally among four sides, \\(48 ÷ 4 = 12\\), as if the rectangle were a square. Its length is \\(14\\) cm, so \\(48 ÷ 2 = 24\\) and \\(24 − 14 = 10\\), so \\(10\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d13-A"
      },
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Took both lengths away, \\(48 − 14 − 14 = 20\\), and stopped, but \\(20\\) cm is the two widths together. \\(20 ÷ 2 = 10\\), so \\(10\\) cm.",
        "misconceptionId": "G6-PERIMEXPR:d13-B"
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Halved the perimeter, \\(48 ÷ 2 = 24\\), and gave that as the width, but \\(24\\) cm is the length and the width together. \\(24 − 14 = 10\\), so \\(10\\) cm.",
        "misconceptionId": "G6-TRIHALF:d13-C"
      },
      {
        "text": "\\(10\\) cm",
        "correct": true,
        "feedback": "Correct. One length and one width make half the perimeter: \\(48 ÷ 2 = 24\\), and \\(24 − 14 = 10\\), so the width is \\(10\\) cm."
      }
    ],
    "backward": "6Ma1, a missing side from the perimeter, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d13-A",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Area and Perimeter Confused — Shared the perimeter equally among four sides, \\(48 ÷ 4 = 12\\), as if the rectangle were a square.",
        "remediation": "Its length is \\(14\\) cm, so \\(48 ÷ 2 = 24\\) and \\(24 − 14 = 10\\), so \\(10\\) cm."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:d13-B",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took both lengths away, \\(48 − 14 − 14 = 20\\), and stopped, but \\(20\\) cm is the two widths together.",
        "remediation": "\\(20 ÷ 2 = 10\\), so \\(10\\) cm."
      },
      {
        "misconceptionId": "G6-TRIHALF:d13-C",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the perimeter, \\(48 ÷ 2 = 24\\), and gave that as the width, but \\(24\\) cm is the length and the width together.",
        "remediation": "\\(24 − 14 = 10\\), so \\(10\\) cm."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "How many more edges does a triangular prism have than a tetrahedron?",
    "options": [
      {
        "text": "\\(1\\) edge",
        "correct": false,
        "feedback": "Chose \\(1\\) edge. Compared the faces instead of the edges: \\(5 − 4 = 1\\) is the difference in the number of faces.",
        "misconceptionId": "G6-SOLIDPARTS:d14-A"
      },
      {
        "text": "\\(15\\) edges",
        "correct": false,
        "feedback": "Chose \\(15\\) edges. Added the two counts instead of finding the difference: \\(9 + 6 = 15\\) is how many edges the two solids have together.",
        "misconceptionId": "G6-SOLIDPARTS:d14-B"
      },
      {
        "text": "\\(3\\) edges",
        "correct": true,
        "feedback": "Correct. A triangular prism has \\(9\\) edges and a tetrahedron has \\(6\\): \\(9 − 6 = 3\\), so \\(3\\) more edges."
      },
      {
        "text": "\\(2\\) edges",
        "correct": false,
        "feedback": "Chose \\(2\\) edges. Subtracted the corner counts by mistake: \\(6 − 4 = 2\\) is the difference in the number of vertices, not edges.",
        "misconceptionId": "G6-SOLIDPARTS:d14-D"
      }
    ],
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:d14-A",
        "description": "Chose \\(1\\) edge",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Compared the faces instead of the edges: \\(5 − 4 = 1\\) is the difference in the number of faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d14-B",
        "description": "Chose \\(15\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Added the two counts instead of finding the difference: \\(9 + 6 = 15\\) is how many edges the two solids have together.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d14-D",
        "description": "Chose \\(2\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Subtracted the corner counts by mistake: \\(6 − 4 = 2\\) is the difference in the number of vertices, not edges.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "How much larger is \\(9\\) m² than \\(75\\,000\\) cm², in cm²?",
    "options": [
      {
        "text": "\\(15\\,000\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(1\\) \\(m^{2} = 10\\,000\\) cm², and \\(9 × 10\\,000 = 90\\,000\\), so \\(9\\) m² is \\(90\\,000\\) cm². Then \\(90\\,000 − 75\\,000 = 15\\,000\\), so \\(15\\,000\\) cm²."
      },
      {
        "text": "\\(74\\,100\\) cm²",
        "correct": false,
        "feedback": "Chose \\(74\\,100\\) cm². Changed \\(9\\) m² with the length factor, \\(9 × 100 = 900\\), then \\(75\\,000 − 900 = 74\\,100\\). \\(9 × 10\\,000 = 90\\,000\\) and \\(90\\,000 − 75\\,000 = 15\\,000\\), so \\(15\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d15-B"
      },
      {
        "text": "\\(74\\,991\\) cm²",
        "correct": false,
        "feedback": "Chose \\(74\\,991\\) cm². Subtracted the two numbers as printed, \\(75\\,000 − 9 = 74\\,991\\), without changing them to one unit. \\(9\\) m² is \\(90\\,000\\) cm², and \\(90\\,000 − 75\\,000 = 15\\,000\\), so \\(15\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d15-C"
      },
      {
        "text": "\\(66\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(66\\,000\\) cm². Took \\(9\\) m² as \\(9\\,000\\) cm², using \\(1\\,000\\) for each m², then \\(75\\,000 − 9\\,000 = 66\\,000\\). \\(1\\) \\(m^{2} = 10\\,000\\) cm², so \\(9\\) m² is \\(90\\,000\\) cm² and \\(90\\,000 − 75\\,000 = 15\\,000\\).",
        "misconceptionId": "G6-AREAUNIT:d15-D"
      }
    ],
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d15-B",
        "description": "Chose \\(74\\,100\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Changed \\(9\\) m² with the length factor, \\(9 × 100 = 900\\), then \\(75\\,000 − 900 = 74\\,100\\).",
        "remediation": "\\(9 × 10\\,000 = 90\\,000\\) and \\(90\\,000 − 75\\,000 = 15\\,000\\), so \\(15\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d15-C",
        "description": "Chose \\(74\\,991\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Subtracted the two numbers as printed, \\(75\\,000 − 9 = 74\\,991\\), without changing them to one unit.",
        "remediation": "\\(9\\) m² is \\(90\\,000\\) cm², and \\(90\\,000 − 75\\,000 = 15\\,000\\), so \\(15\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d15-D",
        "description": "Chose \\(66\\,000\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(9\\) m² as \\(9\\,000\\) cm², using \\(1\\,000\\) for each m², then \\(75\\,000 − 9\\,000 = 66\\,000\\).",
        "remediation": "\\(1\\) \\(m^{2} = 10\\,000\\) cm², so \\(9\\) m² is \\(90\\,000\\) cm² and \\(90\\,000 − 75\\,000 = 15\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A sweet box is a cuboid \\(6\\) cm by \\(5\\) cm by \\(3\\) cm. Find its surface area.",
    "options": [
      {
        "text": "\\(63\\) cm²",
        "correct": false,
        "feedback": "Chose \\(63\\) cm². Added one face of each pair, \\(30 + 18 + 15 = 63\\); every face of a cuboid has an equal opposite face, so the total is \\(2 × 63 = 126\\).",
        "misconceptionId": "G6-FACECOUNT:d16-A"
      },
      {
        "text": "\\(126\\) cm²",
        "correct": true,
        "feedback": "Correct. The faces are \\(6 × 5 = 30\\), \\(6 × 3 = 18\\) and \\(5 × 3 = 15\\), two of each: \\(30 + 18 + 15 = 63\\) and \\(2 × 63 = 126\\), so \\(126\\) cm²."
      },
      {
        "text": "\\(180\\) cm²",
        "correct": false,
        "feedback": "Chose \\(180\\) cm². Took all six faces to be the largest one, \\(6 × 30 = 180\\), as on a cube; the box has three different pairs, \\(2 × 63 = 126\\).",
        "misconceptionId": "G6-FACECOUNT:d16-C"
      },
      {
        "text": "\\(56\\) cm²",
        "correct": false,
        "feedback": "Chose \\(56\\) cm². Added the twelve edges, \\(6 + 5 + 3 = 14\\) and \\(4 × 14 = 56\\), which measures the edges, a length; the faces give \\(2 × 63 = 126\\).",
        "misconceptionId": "G6-AREAPERIM:d16-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers surface area; the area of a rectangle is from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:d16-A",
        "description": "Chose \\(63\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added one face of each pair, \\(30 + 18 + 15 = 63\\); every face of a cuboid has an equal opposite face, so the total is \\(2 × 63 = 126\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-FACECOUNT:d16-C",
        "description": "Chose \\(180\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took all six faces to be the largest one, \\(6 × 30 = 180\\), as on a cube; the box has three different pairs, \\(2 × 63 = 126\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d16-D",
        "description": "Chose \\(56\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the twelve edges, \\(6 + 5 + 3 = 14\\) and \\(4 × 14 = 56\\), which measures the edges, a length; the faces give \\(2 × 63 = 126\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "Cut a triangle, base \\(5\\) cm, height \\(4\\) cm, from a \\(9\\) cm by \\(7\\) cm card: what remains?",
    "options": [
      {
        "text": "\\(43\\) cm²",
        "correct": false,
        "feedback": "Chose \\(43\\) cm². Took away all of \\(5 × 4 = 20\\), leaving out the triangle's half: \\(63 − 20 = 43\\); the triangle is \\(20 ÷ 2 = 10\\), so \\(63 − 10 = 53\\).",
        "misconceptionId": "G6-COMPOUND:d17-A"
      },
      {
        "text": "\\(54\\) cm²",
        "correct": false,
        "feedback": "Chose \\(54\\) cm². Subtracted the base plus the height, \\(5 + 4 = 9\\), so \\(63 − 9 = 54\\); the triangle's area is \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G6-VOLLAYER:d17-B"
      },
      {
        "text": "\\(73\\) cm²",
        "correct": false,
        "feedback": "Chose \\(73\\) cm². Added the triangle, \\(63 + 10 = 73\\), though it is cut away; the card loses it: \\(63 − 10 = 53\\).",
        "misconceptionId": "G6-COMPOUND:d17-C"
      },
      {
        "text": "\\(53\\) cm²",
        "correct": true,
        "feedback": "Correct. Card \\(9 × 7 = 63\\); triangle \\(5 × 4 = 20\\) and \\(20 ÷ 2 = 10\\); left \\(63 − 10 = 53\\), so \\(53\\) cm²."
      }
    ],
    "backward": "6Ma3, the area of compound shapes split into rectangles, from earlier years, for taking a part away; the triangle's area is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPOUND:d17-A",
        "description": "Chose \\(43\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away all of \\(5 × 4 = 20\\), leaving out the triangle's half: \\(63 − 20 = 43\\); the triangle is \\(20 ÷ 2 = 10\\), so \\(63 − 10 = 53\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G6-VOLLAYER:d17-B",
        "description": "Chose \\(54\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Subtracted the base plus the height, \\(5 + 4 = 9\\), so \\(63 − 9 = 54\\); the triangle's area is \\(20 ÷ 2 = 10\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-COMPOUND:d17-C",
        "description": "Chose \\(73\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the triangle, \\(63 + 10 = 73\\), though it is cut away; the card loses it: \\(63 − 10 = 53\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A rectangle has area \\(54\\) m² and length \\(9\\) m. What is its perimeter?",
    "options": [
      {
        "text": "a perimeter of \\(15\\) m",
        "correct": false,
        "feedback": "Chose a perimeter of \\(15\\) m. Added one length and one width, \\(9 + 6 = 15\\), which goes only half way round; the perimeter has two of each: \\(2 × 15 = 30\\), so \\(30\\) m.",
        "misconceptionId": "G6-AREAPERIM:d18-A"
      },
      {
        "text": "a perimeter of \\(30\\) m",
        "correct": true,
        "feedback": "Correct. The width is \\(54 ÷ 9 = 6\\), so \\(6\\) m, because \\(9 × 6 = 54\\); then \\(9 + 6 = 15\\) and \\(2 × 15 = 30\\), so the perimeter is \\(30\\) m."
      },
      {
        "text": "a perimeter of \\(18\\) m",
        "correct": false,
        "feedback": "Chose a perimeter of \\(18\\) m. Added only the two lengths, \\(9 + 9 = 18\\), and left out the two widths; the width is \\(54 ÷ 9 = 6\\), and \\(9 + 6 = 15\\) and \\(2 × 15 = 30\\), so \\(30\\) m.",
        "misconceptionId": "G6-AREAUNIT:d18-C"
      },
      {
        "text": "a perimeter of \\(6\\) m",
        "correct": false,
        "feedback": "Chose a perimeter of \\(6\\) m. Divided the area by the length, \\(54 ÷ 9 = 6\\), and stopped at the width; the perimeter still needs \\(9 + 6 = 15\\) and \\(2 × 15 = 30\\), so \\(30\\) m.",
        "misconceptionId": "G6-AREAPERIM:d18-D"
      }
    ],
    "backward": "6Ma1, a side from the area and the perimeter of a rectangle, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d18-A",
        "description": "Chose a perimeter of \\(15\\) m",
        "rootCause": "Area and Perimeter Confused — Added one length and one width, \\(9 + 6 = 15\\), which goes only half way round; the perimeter has two of each: \\(2 × 15 = 30\\), so \\(30\\) m.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d18-C",
        "description": "Chose a perimeter of \\(18\\) m",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added only the two lengths, \\(9 + 9 = 18\\), and left out the two widths; the width is \\(54 ÷ 9 = 6\\), and \\(9 + 6 = 15\\) and \\(2 × 15 = 30\\), so \\(30\\) m.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d18-D",
        "description": "Chose a perimeter of \\(6\\) m",
        "rootCause": "Area and Perimeter Confused — Divided the area by the length, \\(54 ÷ 9 = 6\\), and stopped at the width; the perimeter still needs \\(9 + 6 = 15\\) and \\(2 × 15 = 30\\), so \\(30\\) m.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A \\(10\\) m by \\(8\\) m plot with a \\(4\\) m by \\(3\\) m corner removed has what area?",
    "options": [
      {
        "text": "\\(68\\) m²",
        "correct": true,
        "feedback": "Correct. Take the corner away from the whole rectangle: \\(10 × 8 = 80\\), \\(4 × 3 = 12\\) and \\(80 − 12 = 68\\), so \\(68\\) m²."
      },
      {
        "text": "\\(80\\) m²",
        "correct": false,
        "feedback": "Chose \\(80\\) m². Worked out the whole rectangle, \\(10 × 8 = 80\\), and forgot that the \\(4\\) m by \\(3\\) m corner is missing. \\(4 × 3 = 12\\) and \\(80 − 12 = 68\\), so \\(68\\) m².",
        "misconceptionId": "G6-TRIHALF:d19-B"
      },
      {
        "text": "\\(92\\) m²",
        "correct": false,
        "feedback": "Chose \\(92\\) m². Added the cut corner on instead of taking it away, \\(80 + 12 = 92\\). The corner is gone: \\(10 × 8 = 80\\), \\(4 × 3 = 12\\) and \\(80 − 12 = 68\\), so \\(68\\) m².",
        "misconceptionId": "G6-OPSWAP:d19-C"
      },
      {
        "text": "\\(73\\) m²",
        "correct": false,
        "feedback": "Chose \\(73\\) m². Added the corner's sides, \\(4 + 3 = 7\\), and took that away, \\(80 − 7 = 73\\), instead of the corner's area. The corner covers \\(4 × 3 = 12\\), and \\(80 − 12 = 68\\), so \\(68\\) m².",
        "misconceptionId": "G6-SOLIDPARTS:d19-D"
      }
    ],
    "backward": "6Ma3, the area of a compound shape split into rectangles, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d19-B",
        "description": "Chose \\(80\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Worked out the whole rectangle, \\(10 × 8 = 80\\), and forgot that the \\(4\\) m by \\(3\\) m corner is missing.",
        "remediation": "\\(4 × 3 = 12\\) and \\(80 − 12 = 68\\), so \\(68\\) m²."
      },
      {
        "misconceptionId": "G6-OPSWAP:d19-C",
        "description": "Chose \\(92\\) m²",
        "rootCause": "Wrong Operation Substituted — Added the cut corner on instead of taking it away, \\(80 + 12 = 92\\).",
        "remediation": "The corner is gone: \\(10 × 8 = 80\\), \\(4 × 3 = 12\\) and \\(80 − 12 = 68\\), so \\(68\\) m²."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d19-D",
        "description": "Chose \\(73\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Added the corner's sides, \\(4 + 3 = 7\\), and took that away, \\(80 − 7 = 73\\), instead of the corner's area.",
        "remediation": "The corner covers \\(4 × 3 = 12\\), and \\(80 − 12 = 68\\), so \\(68\\) m²."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Name the top view of \\(3\\) cubes in a row, one stacked on the middle.",
    "options": [
      {
        "text": "\\(1\\) square",
        "correct": false,
        "feedback": "Chose \\(1\\) square. Counted only the top layer: the stacked cube covers the middle square, but the two end cubes show from above as well.",
        "misconceptionId": "G6-VIEWNET:d20-A"
      },
      {
        "text": "\\(4\\) squares in a row",
        "correct": false,
        "feedback": "Chose \\(4\\) squares in a row. Counted all the cubes as squares: \\(3 + 1 = 4\\), but the stacked cube hides the middle cube's top, so the two make one square.",
        "misconceptionId": "G6-COUNT:d20-B"
      },
      {
        "text": "\\(3\\) squares in a row",
        "correct": true,
        "feedback": "Correct. From above, the row of \\(3\\) cubes covers \\(3\\) squares in a line, and the stacked cube sits over the middle square, adding no new square."
      },
      {
        "text": "\\(3\\) squares in a row with \\(1\\) above the middle",
        "correct": false,
        "feedback": "Chose \\(3\\) squares in a row with \\(1\\) above the middle. Gave the front view instead of the top view: from the front the stacked cube shows above the middle, but from above it covers it.",
        "misconceptionId": "G6-VIEWNET:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers views; squares from Chapter 10 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VIEWNET:d20-A",
        "description": "Chose \\(1\\) square",
        "rootCause": "View or Net Misread (3D Shapes) — Counted only the top layer: the stacked cube covers the middle square, but the two end cubes show from above as well.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-COUNT:d20-B",
        "description": "Chose \\(4\\) squares in a row",
        "rootCause": "Counting Off-By-One — Counted all the cubes as squares: \\(3 + 1 = 4\\), but the stacked cube hides the middle cube's top, so the two make one square.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-VIEWNET:d20-D",
        "description": "Chose \\(3\\) squares in a row with \\(1\\) above the middle",
        "rootCause": "View or Net Misread (3D Shapes) — Gave the front view instead of the top view: from the front the stacked cube shows above the middle, but from above it covers it.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "A \\(6\\) ha farm has \\(2.5\\) ha of forest. How many m² is the rest?",
    "options": [
      {
        "text": "\\(3\\,500\\) m²",
        "correct": false,
        "feedback": "Chose \\(3\\,500\\) m². Multiplied the \\(3.5\\) ha left by \\(1\\,000\\), taking each hectare as \\(1\\,000\\) m². \\(1\\) ha = \\(10\\,000\\) m², and \\(3.5 × 10\\,000 = 35\\,000\\), so \\(35\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:d21-A"
      },
      {
        "text": "\\(60\\,000\\) m²",
        "correct": false,
        "feedback": "Chose \\(60\\,000\\) m². Changed the whole farm, \\(6 × 10\\,000 = 60\\,000\\), and did not take away the forest. \\(6 − 2.5 = 3.5\\) and \\(3.5 × 10\\,000 = 35\\,000\\), so \\(35\\,000\\) m².",
        "misconceptionId": "G6-COMPOUND:d21-B"
      },
      {
        "text": "\\(350\\) m²",
        "correct": false,
        "feedback": "Chose \\(350\\) m². Multiplied the \\(3.5\\) ha left by \\(100\\), taking one hectare as \\(100\\) m². A hectare is \\(100\\) m by \\(100\\) m, so \\(10\\,000\\) m², and \\(3.5 × 10\\,000 = 35\\,000\\), so \\(35\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:d21-C"
      },
      {
        "text": "\\(35\\,000\\) m²",
        "correct": true,
        "feedback": "Correct. \\(6 − 2.5 = 3.5\\), so \\(3.5\\) ha is not forest. \\(1\\) ha = \\(10\\,000\\) m², and \\(3.5 × 10\\,000 = 35\\,000\\), so the rest is \\(35\\,000\\) m²."
      }
    ],
    "backward": "Chapter 1 of this grade for the comma in \\(35\\,000\\); new in this chapter; no Stage 6 source covers hectares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d21-A",
        "description": "Chose \\(3\\,500\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied the \\(3.5\\) ha left by \\(1\\,000\\), taking each hectare as \\(1\\,000\\) m².",
        "remediation": "\\(1\\) ha = \\(10\\,000\\) m², and \\(3.5 × 10\\,000 = 35\\,000\\), so \\(35\\,000\\) m²."
      },
      {
        "misconceptionId": "G6-COMPOUND:d21-B",
        "description": "Chose \\(60\\,000\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Changed the whole farm, \\(6 × 10\\,000 = 60\\,000\\), and did not take away the forest.",
        "remediation": "\\(6 − 2.5 = 3.5\\) and \\(3.5 × 10\\,000 = 35\\,000\\), so \\(35\\,000\\) m²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d21-C",
        "description": "Chose \\(350\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied the \\(3.5\\) ha left by \\(100\\), taking one hectare as \\(100\\) m².",
        "remediation": "A hectare is \\(100\\) m by \\(100\\) m, so \\(10\\,000\\) m², and \\(3.5 × 10\\,000 = 35\\,000\\), so \\(35\\,000\\) m²."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A \\(2\\) cm cube tops a \\(5\\) cm by \\(4\\) cm by \\(3\\) cm cuboid. Find the total volume.",
    "options": [
      {
        "text": "\\(60\\) cm³",
        "correct": false,
        "feedback": "Chose \\(60\\) cm³. Found the cuboid's volume, \\(5 × 4 × 3 = 60\\), and left out the cube sitting on it; adding the cube, \\(60 + 8 = 68\\).",
        "misconceptionId": "G6-VOLSA:d22-A"
      },
      {
        "text": "\\(66\\) cm³",
        "correct": false,
        "feedback": "Chose \\(66\\) cm³. Took the cube's volume as \\(3\\) × side, \\(3 × 2 = 6\\), and \\(60 + 6 = 66\\); a cube's volume is \\(2 × 2 × 2 = 8\\), so \\(60 + 8 = 68\\).",
        "misconceptionId": "G6-VOLSA:d22-B"
      },
      {
        "text": "\\(68\\) cm³",
        "correct": true,
        "feedback": "Correct. The cube is \\(2 × 2 × 2 = 8\\) and the cuboid is \\(5 × 4 × 3 = 60\\); the two volumes add, \\(60 + 8 = 68\\), so \\(68\\) cm³."
      },
      {
        "text": "\\(120\\) cm³",
        "correct": false,
        "feedback": "Chose \\(120\\) cm³. Multiplied all four numbers in the question, \\(2 × 5 × 4 × 3 = 120\\), as if they were edges of one solid; the two solids' volumes are added, \\(8 + 60 = 68\\).",
        "misconceptionId": "G6-VOLLAYER:d22-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:d22-A",
        "description": "Chose \\(60\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Found the cuboid's volume, \\(5 × 4 × 3 = 60\\), and left out the cube sitting on it; adding the cube, \\(60 + 8 = 68\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-VOLSA:d22-B",
        "description": "Chose \\(66\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Took the cube's volume as \\(3\\) × side, \\(3 × 2 = 6\\), and \\(60 + 6 = 66\\); a cube's volume is \\(2 × 2 × 2 = 8\\), so \\(60 + 8 = 68\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-VOLLAYER:d22-D",
        "description": "Chose \\(120\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied all four numbers in the question, \\(2 × 5 × 4 × 3 = 120\\), as if they were edges of one solid; the two solids' volumes are added, \\(8 + 60 = 68\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A \\(3\\) cm height splits a triangle's base into \\(4\\) cm and \\(18\\) cm. What is its area?",
    "options": [
      {
        "text": "\\(33\\) cm²",
        "correct": true,
        "feedback": "Correct. The base is the whole side, \\(4 + 18 = 22\\), and the height is \\(3\\) cm, so \\(22 × 3 = 66\\) and \\(66 ÷ 2 = 33\\), giving \\(33\\) cm²."
      },
      {
        "text": "\\(66\\) cm²",
        "correct": false,
        "feedback": "Chose \\(66\\) cm². Found the base \\(4 + 18 = 22\\) and multiplied \\(22 × 3 = 66\\) without halving; the triangle is half of that, \\(33\\).",
        "misconceptionId": "G6-TRIHALF:d23-B"
      },
      {
        "text": "\\(27\\) cm²",
        "correct": false,
        "feedback": "Chose \\(27\\) cm². Used only the \\(18\\) cm part as the base: \\(18 × 3 = 54\\) and \\(54 ÷ 2 = 27\\); the base is the whole side, \\(4 + 18 = 22\\).",
        "misconceptionId": "G6-PERIMEXPR:d23-C"
      },
      {
        "text": "\\(25\\) cm²",
        "correct": false,
        "feedback": "Chose \\(25\\) cm². Added the base and the height, \\(22 + 3 = 25\\), instead of multiplying and halving: \\(22 × 3 = 66\\) and \\(66 ÷ 2 = 33\\).",
        "misconceptionId": "G6-OPSWAP:d23-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d23-B",
        "description": "Chose \\(66\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the base \\(4 + 18 = 22\\) and multiplied \\(22 × 3 = 66\\) without halving; the triangle is half of that, \\(33\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:d23-C",
        "description": "Chose \\(27\\) cm²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Used only the \\(18\\) cm part as the base: \\(18 × 3 = 54\\) and \\(54 ÷ 2 = 27\\); the base is the whole side, \\(4 + 18 = 22\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G6-OPSWAP:d23-D",
        "description": "Chose \\(25\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the base and the height, \\(22 + 3 = 25\\), instead of multiplying and halving: \\(22 × 3 = 66\\) and \\(66 ÷ 2 = 33\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A cuboid \\(8\\) cm long has square ends of side \\(3\\) cm. What is its volume?",
    "options": [
      {
        "text": "\\(24\\) cm³",
        "correct": false,
        "feedback": "Chose \\(24\\) cm³. Multiplied only two of the edges, \\(3 × 8 = 24\\), but the end is a square, so its area is \\(3 × 3 = 9\\) and the volume is \\(9 × 8 = 72\\), so \\(72\\) cm³.",
        "misconceptionId": "G6-AREAPERIM:d24-A"
      },
      {
        "text": "\\(72\\) cm³",
        "correct": true,
        "feedback": "Correct. Each square end has area \\(3 × 3 = 9\\), so \\(9\\) cm², and the length of \\(8\\) cm stacks \\(8\\) layers of it: \\(9 × 8 = 72\\), so the volume is \\(72\\) cm³."
      },
      {
        "text": "\\(9\\) cm³",
        "correct": false,
        "feedback": "Chose \\(9\\) cm³. Found the end's area, \\(3 × 3 = 9\\), and used it as the volume, leaving the \\(8\\) cm length out; \\(9 × 8 = 72\\), so \\(72\\) cm³.",
        "misconceptionId": "G6-VOLSA:d24-C"
      },
      {
        "text": "\\(64\\) cm³",
        "correct": false,
        "feedback": "Chose \\(64\\) cm³. Squared the length instead of the end's side, \\(8 × 8 = 64\\), but the square ends have side \\(3\\) cm: \\(3 × 3 = 9\\) and \\(9 × 8 = 72\\), so \\(72\\) cm³.",
        "misconceptionId": "G6-FACECOUNT:d24-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d24-A",
        "description": "Chose \\(24\\) cm³",
        "rootCause": "Area and Perimeter Confused — Multiplied only two of the edges, \\(3 × 8 = 24\\), but the end is a square, so its area is \\(3 × 3 = 9\\) and the volume is \\(9 × 8 = 72\\), so \\(72\\) cm³.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-VOLSA:d24-C",
        "description": "Chose \\(9\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Found the end's area, \\(3 × 3 = 9\\), and used it as the volume, leaving the \\(8\\) cm length out; \\(9 × 8 = 72\\), so \\(72\\) cm³.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-FACECOUNT:d24-D",
        "description": "Chose \\(64\\) cm³",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Squared the length instead of the end's side, \\(8 × 8 = 64\\), but the square ends have side \\(3\\) cm: \\(3 × 3 = 9\\) and \\(9 × 8 = 72\\), so \\(72\\) cm³.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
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
    "question": "Two rooms, \\(9\\) m by \\(4\\) m and \\(4\\) m by \\(2\\) m, are joined. Find the floor area.",
    "options": [
      {
        "text": "\\(36\\) m²",
        "correct": false,
        "feedback": "Chose \\(36\\) m². Found only the larger room, \\(9 × 4 = 36\\), and left the \\(4\\) m by \\(2\\) m room off the floor. Both rooms count: \\(4 × 2 = 8\\) and \\(36 + 8 = 44\\), so \\(44\\) m².",
        "misconceptionId": "G6-COMPARE:r1-A"
      },
      {
        "text": "\\(44\\) m²",
        "correct": true,
        "feedback": "Correct. Find each room and add: \\(9 × 4 = 36\\), \\(4 × 2 = 8\\) and \\(36 + 8 = 44\\), so \\(44\\) m²."
      },
      {
        "text": "\\(19\\) m²",
        "correct": false,
        "feedback": "Chose \\(19\\) m². Added all four lengths, \\(9 + 4 + 4 + 2 = 19\\), instead of multiplying each room's length by its width. \\(36 + 8 = 44\\), so \\(44\\) m².",
        "misconceptionId": "G6-OPSWAP:r1-C"
      },
      {
        "text": "\\(28\\) m²",
        "correct": false,
        "feedback": "Chose \\(28\\) m². Took the small room away from the large one, \\(36 − 8 = 28\\), as if it were cut out, but joined rooms add. \\(36 + 8 = 44\\), so \\(44\\) m².",
        "misconceptionId": "G6-COMPOUND:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the area of a plot with a corner cut off.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r1-A",
        "description": "Chose \\(36\\) m²",
        "rootCause": "Values Not Actually Compared — Found only the larger room, \\(9 × 4 = 36\\), and left the \\(4\\) m by \\(2\\) m room off the floor.",
        "remediation": "Both rooms count: \\(4 × 2 = 8\\) and \\(36 + 8 = 44\\), so \\(44\\) m²."
      },
      {
        "misconceptionId": "G6-OPSWAP:r1-C",
        "description": "Chose \\(19\\) m²",
        "rootCause": "Wrong Operation Substituted — Added all four lengths, \\(9 + 4 + 4 + 2 = 19\\), instead of multiplying each room's length by its width.",
        "remediation": "\\(36 + 8 = 44\\), so \\(44\\) m²."
      },
      {
        "misconceptionId": "G6-COMPOUND:r1-D",
        "description": "Chose \\(28\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took the small room away from the large one, \\(36 − 8 = 28\\), as if it were cut out, but joined rooms add.",
        "remediation": "\\(36 + 8 = 44\\), so \\(44\\) m²."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Five cubes: four in a square, one on top. What does the top view show?",
    "options": [
      {
        "text": "\\(3\\) squares, with one corner of the square empty",
        "correct": false,
        "feedback": "Chose \\(3\\) squares, with one corner of the square empty. Left out the square under the top cube, as if that cube hid it; from above, the top cube's face shows in that square's place, so the view still has \\(4\\) squares.",
        "misconceptionId": "G6-VIEWNET:r2-A"
      },
      {
        "text": "the top, the front and a side of the stack at once",
        "correct": false,
        "feedback": "Chose the top, the front and a side of the stack at once. Imagined the stack from above one corner, where three sides show together; a top view looks straight down and shows only what faces up.",
        "misconceptionId": "G6-AREAPERIM:r2-B"
      },
      {
        "text": "\\(5\\) squares, one for each cube",
        "correct": false,
        "feedback": "Chose \\(5\\) squares, one for each cube. Counted every cube as a square, \\(4 + 1 = 5\\), but the cube on top lies over a cube below, so from above the two show as one square.",
        "misconceptionId": "G6-VIEWNET:r2-C"
      },
      {
        "text": "\\(4\\) squares in a \\(2\\) by \\(2\\) square",
        "correct": true,
        "feedback": "Correct. From above, the four cubes on the table make a \\(2\\) by \\(2\\) square, and the cube on top sits over one of those squares, adding no new one: \\(2 × 2 = 4\\), so \\(4\\) squares."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the top view of a stack of cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VIEWNET:r2-A",
        "description": "Chose \\(3\\) squares, with one corner of the square empty",
        "rootCause": "View or Net Misread (3D Shapes) — Left out the square under the top cube, as if that cube hid it; from above, the top cube's face shows in that square's place, so the view still has \\(4\\) squares.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r2-B",
        "description": "Chose the top, the front and a side of the stack at once",
        "rootCause": "Area and Perimeter Confused — Imagined the stack from above one corner, where three sides show together; a top view looks straight down and shows only what faces up.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-VIEWNET:r2-C",
        "description": "Chose \\(5\\) squares, one for each cube",
        "rootCause": "View or Net Misread (3D Shapes) — Counted every cube as a square, \\(4 + 1 = 5\\), but the cube on top lies over a cube below, so from above the two show as one square.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Two plots are \\(25\\,000\\) m² and \\(20\\,000\\) m². How many hectares are they together?",
    "options": [
      {
        "text": "\\(45\\) ha",
        "correct": false,
        "feedback": "Chose \\(45\\) ha. Divided the total \\(45\\,000\\) by \\(1\\,000\\), taking one hectare as \\(1\\,000\\) m². \\(1\\) ha = \\(10\\,000\\) m², and \\(45\\,000 ÷ 10\\,000 = 4.5\\), so \\(4.5\\) ha.",
        "misconceptionId": "G6-AREAUNIT:r3-A"
      },
      {
        "text": "\\(45\\,000\\) ha",
        "correct": false,
        "feedback": "Chose \\(45\\,000\\) ha. Added the plots, \\(25\\,000 + 20\\,000 = 45\\,000\\), then wrote ha without dividing, so only the unit changed. \\(45\\,000 ÷ 10\\,000 = 4.5\\), so \\(4.5\\) ha.",
        "misconceptionId": "G6-AREAUNIT:r3-B"
      },
      {
        "text": "\\(4.5\\) ha",
        "correct": true,
        "feedback": "Correct. \\(25\\,000 + 20\\,000 = 45\\,000\\), so \\(45\\,000\\) m² together. \\(1\\) ha = \\(10\\,000\\) m², and \\(45\\,000 ÷ 10\\,000 = 4.5\\), so \\(4.5\\) ha."
      },
      {
        "text": "\\(2.5\\) ha",
        "correct": false,
        "feedback": "Chose \\(2.5\\) ha. Changed only the first plot, \\(25\\,000 ÷ 10\\,000 = 2.5\\), and left out the \\(20\\,000\\) m² plot. \\(45\\,000 ÷ 10\\,000 = 4.5\\), so \\(4.5\\) ha.",
        "misconceptionId": "G6-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing between hectares and m².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:r3-A",
        "description": "Chose \\(45\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided the total \\(45\\,000\\) by \\(1\\,000\\), taking one hectare as \\(1\\,000\\) m².",
        "remediation": "\\(1\\) ha = \\(10\\,000\\) m², and \\(45\\,000 ÷ 10\\,000 = 4.5\\), so \\(4.5\\) ha."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r3-B",
        "description": "Chose \\(45\\,000\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added the plots, \\(25\\,000 + 20\\,000 = 45\\,000\\), then wrote ha without dividing, so only the unit changed.",
        "remediation": "\\(45\\,000 ÷ 10\\,000 = 4.5\\), so \\(4.5\\) ha."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-D",
        "description": "Chose \\(2.5\\) ha",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed only the first plot, \\(25\\,000 ÷ 10\\,000 = 2.5\\), and left out the \\(20\\,000\\) m² plot.",
        "remediation": "\\(45\\,000 ÷ 10\\,000 = 4.5\\), so \\(4.5\\) ha."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A \\(6\\) cm by \\(5\\) cm by \\(4\\) cm block loses a \\(2\\) cm cube. What volume is left?",
    "options": [
      {
        "text": "\\(112\\) cm³",
        "correct": true,
        "feedback": "Correct. The block is \\(6 × 5 × 4 = 120\\) and the cube is \\(2 × 2 × 2 = 8\\); cutting it out leaves \\(120 − 8 = 112\\), so \\(112\\) cm³."
      },
      {
        "text": "\\(96\\) cm³",
        "correct": false,
        "feedback": "Chose \\(96\\) cm³. Took away the area of the cube's six faces, \\(6 × 4 = 24\\) and \\(120 − 24 = 96\\); it is the cube's volume, \\(2 × 2 × 2 = 8\\), that is removed, leaving \\(112\\).",
        "misconceptionId": "G6-VOLSA:r4-B"
      },
      {
        "text": "\\(128\\) cm³",
        "correct": false,
        "feedback": "Chose \\(128\\) cm³. Added the cube's volume instead of taking it away, \\(120 + 8 = 128\\); a piece cut out is subtracted, \\(120 − 8 = 112\\).",
        "misconceptionId": "G6-OPSWAP:r4-C"
      },
      {
        "text": "\\(114\\) cm³",
        "correct": false,
        "feedback": "Chose \\(114\\) cm³. Took the cube's volume as the sum of its edges, \\(2 + 2 + 2 = 6\\), and \\(120 − 6 = 114\\); the cube's volume multiplies, \\(2 × 2 × 2 = 8\\), and \\(120 − 8 = 112\\).",
        "misconceptionId": "G6-AREAPERIM:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the volume of a cube and a cuboid joined; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:r4-B",
        "description": "Chose \\(96\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Took away the area of the cube's six faces, \\(6 × 4 = 24\\) and \\(120 − 24 = 96\\); it is the cube's volume, \\(2 × 2 × 2 = 8\\), that is removed, leaving \\(112\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r4-C",
        "description": "Chose \\(128\\) cm³",
        "rootCause": "Wrong Operation Substituted — Added the cube's volume instead of taking it away, \\(120 + 8 = 128\\); a piece cut out is subtracted, \\(120 − 8 = 112\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r4-D",
        "description": "Chose \\(114\\) cm³",
        "rootCause": "Area and Perimeter Confused — Took the cube's volume as the sum of its edges, \\(2 + 2 + 2 = 6\\), and \\(120 − 6 = 114\\); the cube's volume multiplies, \\(2 × 2 × 2 = 8\\), and \\(120 − 8 = 112\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "Find a sail's area: its \\(7\\) m height cuts its base into \\(6\\) m and \\(8\\) m.",
    "options": [
      {
        "text": "\\(56\\) m²",
        "correct": false,
        "feedback": "Chose \\(56\\) m². Took the height to meet the base at its middle, so doubled the \\(8\\) m part to \\(16\\) m: \\(16 × 7 = 112\\) and \\(112 ÷ 2 = 56\\); the base is the two parts added, \\(6 + 8 = 14\\).",
        "misconceptionId": "G6-VOLLAYER:r5-A"
      },
      {
        "text": "\\(49\\) m²",
        "correct": true,
        "feedback": "Correct. The base is the whole side, \\(6 + 8 = 14\\), and the height is \\(7\\) m, so \\(14 × 7 = 98\\) and \\(98 ÷ 2 = 49\\), giving \\(49\\) m²."
      },
      {
        "text": "\\(28\\) m²",
        "correct": false,
        "feedback": "Chose \\(28\\) m². Used only the \\(8\\) m part as the base: \\(8 × 7 = 56\\) and \\(56 ÷ 2 = 28\\); the height splits the base, so the base is \\(6 + 8 = 14\\).",
        "misconceptionId": "G6-VOLLAYER:r5-C"
      },
      {
        "text": "\\(24\\) m²",
        "correct": false,
        "feedback": "Chose \\(24\\) m². Multiplied the two parts of the base, \\(6 × 8 = 48\\) and \\(48 ÷ 2 = 24\\), as if they were the base and the height; the height is the \\(7\\) m line, and the base is \\(6 + 8 = 14\\).",
        "misconceptionId": "G6-VOLLAYER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a triangle whose height splits its base into two parts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLLAYER:r5-A",
        "description": "Chose \\(56\\) m²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Took the height to meet the base at its middle, so doubled the \\(8\\) m part to \\(16\\) m: \\(16 × 7 = 112\\) and \\(112 ÷ 2 = 56\\); the base is the two parts added, \\(6 + 8 = 14\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-VOLLAYER:r5-C",
        "description": "Chose \\(28\\) m²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Used only the \\(8\\) m part as the base: \\(8 × 7 = 56\\) and \\(56 ÷ 2 = 28\\); the height splits the base, so the base is \\(6 + 8 = 14\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-VOLLAYER:r5-D",
        "description": "Chose \\(24\\) m²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the two parts of the base, \\(6 × 8 = 48\\) and \\(48 ÷ 2 = 24\\), as if they were the base and the height; the height is the \\(7\\) m line, and the base is \\(6 + 8 = 14\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A rectangular garden of area \\(21\\) m² is \\(3\\) m wide. How much fencing goes round it?",
    "options": [
      {
        "text": "a perimeter of \\(20\\) m",
        "correct": true,
        "feedback": "Correct. The length is \\(21 ÷ 3 = 7\\), so \\(7\\) m, because \\(7 × 3 = 21\\); then \\(7 + 3 = 10\\) and \\(2 × 10 = 20\\), so the fencing is \\(20\\) m."
      },
      {
        "text": "a perimeter of \\(17\\) m",
        "correct": false,
        "feedback": "Chose a perimeter of \\(17\\) m. Added only three sides, \\(7 + 7 + 3 = 17\\), as if one end stood against a wall; the fence goes all the way round: \\(7 + 3 = 10\\) and \\(2 × 10 = 20\\), so \\(20\\) m.",
        "misconceptionId": "G6-AREAPERIM:r6-B"
      },
      {
        "text": "a perimeter of \\(28\\) m",
        "correct": false,
        "feedback": "Chose a perimeter of \\(28\\) m. Took the garden as a square of side \\(7\\) m, \\(4 × 7 = 28\\), but it is only \\(3\\) m wide: its length is \\(21 ÷ 3 = 7\\), and \\(7 + 3 = 10\\) and \\(2 × 10 = 20\\), so \\(20\\) m.",
        "misconceptionId": "G6-VIEWNET:r6-C"
      },
      {
        "text": "a perimeter of \\(10\\) m",
        "correct": false,
        "feedback": "Chose a perimeter of \\(10\\) m. Added one length and one width, \\(7 + 3 = 10\\), which goes only half way round; the fence needs two of each: \\(2 × 10 = 20\\), so \\(20\\) m.",
        "misconceptionId": "G6-AREAUNIT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a rectangle's width from its area and then its perimeter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:r6-B",
        "description": "Chose a perimeter of \\(17\\) m",
        "rootCause": "Area and Perimeter Confused — Added only three sides, \\(7 + 7 + 3 = 17\\), as if one end stood against a wall; the fence goes all the way round: \\(7 + 3 = 10\\) and \\(2 × 10 = 20\\), so \\(20\\) m.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-VIEWNET:r6-C",
        "description": "Chose a perimeter of \\(28\\) m",
        "rootCause": "View or Net Misread (3D Shapes) — Took the garden as a square of side \\(7\\) m, \\(4 × 7 = 28\\), but it is only \\(3\\) m wide: its length is \\(21 ÷ 3 = 7\\), and \\(7 + 3 = 10\\) and \\(2 × 10 = 20\\), so \\(20\\) m.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r6-D",
        "description": "Chose a perimeter of \\(10\\) m",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added one length and one width, \\(7 + 3 = 10\\), which goes only half way round; the fence needs two of each: \\(2 × 10 = 20\\), so \\(20\\) m.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A pentagon's sides total \\(50\\) cm; four are \\(7\\) cm, \\(8\\) cm, \\(11\\) cm, \\(12\\) cm. Find the fifth side.",
    "options": [
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Shared the perimeter equally among the five sides, \\(50 ÷ 5 = 10\\), as if the pentagon were regular, but its sides differ. \\(7 + 8 + 11 + 12 = 38\\) and \\(50 − 38 = 12\\), so \\(12\\) cm.",
        "misconceptionId": "G6-AREAPERIM:r7-A"
      },
      {
        "text": "\\(19\\) cm",
        "correct": false,
        "feedback": "Chose \\(19\\) cm. Left the \\(7\\) cm side out of the sum, \\(8 + 11 + 12 = 31\\) and \\(50 − 31 = 19\\), so only three known sides were taken away. All four count: \\(7 + 8 + 11 + 12 = 38\\) and \\(50 − 38 = 12\\), so \\(12\\) cm.",
        "misconceptionId": "G6-COMPOUND:r7-B"
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Found the gap, \\(7 + 8 + 11 + 12 = 38\\) and \\(50 − 38 = 12\\), then halved it, \\(12 ÷ 2 = 6\\), as for a rectangle's two equal widths. Only one side is missing, so \\(12\\) cm.",
        "misconceptionId": "G6-TRIHALF:r7-C"
      },
      {
        "text": "\\(12\\) cm",
        "correct": true,
        "feedback": "Correct. Add the four known sides and take them from the perimeter: \\(7 + 8 + 11 + 12 = 38\\) and \\(50 − 38 = 12\\), so the fifth side is \\(12\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a rectangle's width from its perimeter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:r7-A",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Area and Perimeter Confused — Shared the perimeter equally among the five sides, \\(50 ÷ 5 = 10\\), as if the pentagon were regular, but its sides differ.",
        "remediation": "\\(7 + 8 + 11 + 12 = 38\\) and \\(50 − 38 = 12\\), so \\(12\\) cm."
      },
      {
        "misconceptionId": "G6-COMPOUND:r7-B",
        "description": "Chose \\(19\\) cm",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Left the \\(7\\) cm side out of the sum, \\(8 + 11 + 12 = 31\\) and \\(50 − 31 = 19\\), so only three known sides were taken away.",
        "remediation": "All four count: \\(7 + 8 + 11 + 12 = 38\\) and \\(50 − 38 = 12\\), so \\(12\\) cm."
      },
      {
        "misconceptionId": "G6-TRIHALF:r7-C",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the gap, \\(7 + 8 + 11 + 12 = 38\\) and \\(50 − 38 = 12\\), then halved it, \\(12 ÷ 2 = 6\\), as for a rectangle's two equal widths.",
        "remediation": "Only one side is missing, so \\(12\\) cm."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Can two rows of \\(3\\) squares, one above the other, fold to a cube?",
    "options": [
      {
        "text": "Yes: it has \\(6\\) squares, one for each face.",
        "correct": false,
        "feedback": "Chose Yes: it has \\(6\\) squares, one for each face. Counted the squares and stopped: \\(6\\) is the right number, but the arrangement decides, and folded, these \\(6\\) squares cover only \\(4\\) faces.",
        "misconceptionId": "G6-VIEWNET:r8-A"
      },
      {
        "text": "No: a cube's net must have a row of \\(4\\) squares.",
        "correct": false,
        "feedback": "Chose No: a cube's net must have a row of \\(4\\) squares. Kept a false rule for the right answer: some cube nets have no row of \\(4\\), such as two rows of \\(3\\) joined by one edge, the end of one row under the start of the other.",
        "misconceptionId": "G6-AREAPERIM:r8-B"
      },
      {
        "text": "No: some squares land on the same face, leaving faces open.",
        "correct": true,
        "feedback": "Correct. In two rows of \\(3\\), four squares meet at one point, but only \\(3\\) faces of a cube meet at a corner. Folded, two pairs of squares land on the same faces: \\(6 − 2 = 4\\) faces covered, so \\(6 − 4 = 2\\) faces are left open."
      },
      {
        "text": "Yes: each row of \\(3\\) folds round to make half of the cube.",
        "correct": false,
        "feedback": "Chose Yes: each row of \\(3\\) folds round to make half of the cube. Imagined each row bending into a \\(3\\)-sided half; the rows are joined along their long sides, so both halves bend the same way and cannot close round each other.",
        "misconceptionId": "G6-TRIHALF:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which plan of squares folds to a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VIEWNET:r8-A",
        "description": "Chose Yes: it has \\(6\\) squares, one for each face.",
        "rootCause": "View or Net Misread (3D Shapes) — Counted the squares and stopped: \\(6\\) is the right number, but the arrangement decides, and folded, these \\(6\\) squares cover only \\(4\\) faces.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r8-B",
        "description": "Chose No: a cube's net must have a row of \\(4\\) squares.",
        "rootCause": "Area and Perimeter Confused — Kept a false rule for the right answer: some cube nets have no row of \\(4\\), such as two rows of \\(3\\) joined by one edge, the end of one row under the start of the other.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-TRIHALF:r8-D",
        "description": "Chose Yes: each row of \\(3\\) folds round to make half of the cube.",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Imagined each row bending into a \\(3\\)-sided half; the rows are joined along their long sides, so both halves bend the same way and cannot close round each other.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Two farms are \\(5\\) ha and \\(39\\,000\\) m². What is the difference in m²?",
    "options": [
      {
        "text": "\\(34\\,000\\) m²",
        "correct": false,
        "feedback": "Chose \\(34\\,000\\) m². Took \\(5\\) ha as \\(5\\,000\\) m², counting a hectare as \\(1\\,000\\) m², then \\(39\\,000 − 5\\,000 = 34\\,000\\). \\(5 × 10\\,000 = 50\\,000\\) and \\(50\\,000 − 39\\,000 = 11\\,000\\), so \\(11\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:r9-A"
      },
      {
        "text": "\\(1.1\\) m²",
        "correct": false,
        "feedback": "Chose \\(1.1\\) m². Worked in hectares, \\(39\\,000 ÷ 10\\,000 = 3.9\\) and \\(5 − 3.9 = 1.1\\), which is \\(1.1\\) ha, then wrote m² without changing back. \\(1.1 × 10\\,000 = 11\\,000\\), so \\(11\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:r9-B"
      },
      {
        "text": "\\(89\\,000\\) m²",
        "correct": false,
        "feedback": "Chose \\(89\\,000\\) m². Added the two farms, \\(50\\,000 + 39\\,000 = 89\\,000\\), where the difference needs a subtraction. \\(50\\,000 − 39\\,000 = 11\\,000\\), so \\(11\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:r9-C"
      },
      {
        "text": "\\(11\\,000\\) m²",
        "correct": true,
        "feedback": "Correct. \\(1\\) ha = \\(10\\,000\\) m², and \\(5 × 10\\,000 = 50\\,000\\), so \\(5\\) ha is \\(50\\,000\\) m². Then \\(50\\,000 − 39\\,000 = 11\\,000\\), so \\(11\\,000\\) m²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how much larger one area is than another in a different unit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:r9-A",
        "description": "Chose \\(34\\,000\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(5\\) ha as \\(5\\,000\\) m², counting a hectare as \\(1\\,000\\) m², then \\(39\\,000 − 5\\,000 = 34\\,000\\).",
        "remediation": "\\(5 × 10\\,000 = 50\\,000\\) and \\(50\\,000 − 39\\,000 = 11\\,000\\), so \\(11\\,000\\) m²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r9-B",
        "description": "Chose \\(1.1\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Worked in hectares, \\(39\\,000 ÷ 10\\,000 = 3.9\\) and \\(5 − 3.9 = 1.1\\), which is \\(1.1\\) ha, then wrote m² without changing back.",
        "remediation": "\\(1.1 × 10\\,000 = 11\\,000\\), so \\(11\\,000\\) m²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r9-C",
        "description": "Chose \\(89\\,000\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added the two farms, \\(50\\,000 + 39\\,000 = 89\\,000\\), where the difference needs a subtraction.",
        "remediation": "\\(50\\,000 − 39\\,000 = 11\\,000\\), so \\(11\\,000\\) m²."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A cuboid is \\(7\\) m long and has \\(3\\) m square ends. Find its surface area.",
    "options": [
      {
        "text": "\\(78\\) m²",
        "correct": false,
        "feedback": "Chose \\(78\\) m². Counted the square end four times and the long face twice, \\(4 × 9 = 36\\) and \\(2 × 21 = 42\\), \\(36 + 42 = 78\\); there are two square ends and four long faces, \\(18 + 84 = 102\\).",
        "misconceptionId": "G6-FACECOUNT:r10-A"
      },
      {
        "text": "\\(126\\) m²",
        "correct": false,
        "feedback": "Chose \\(126\\) m². Took all six faces as \\(7\\) m by \\(3\\) m, \\(6 × 21 = 126\\), missing that the two ends are \\(3\\) m squares of \\(9\\) m²; \\(18 + 84 = 102\\).",
        "misconceptionId": "G6-FACECOUNT:r10-B"
      },
      {
        "text": "\\(102\\) m²",
        "correct": true,
        "feedback": "Correct. The two ends are \\(3 × 3 = 9\\) each, \\(2 × 9 = 18\\); the four long faces are \\(7 × 3 = 21\\) each, \\(4 × 21 = 84\\); \\(18 + 84 = 102\\), so \\(102\\) m²."
      },
      {
        "text": "\\(84\\) m²",
        "correct": false,
        "feedback": "Chose \\(84\\) m². Wrapped only the four long faces, \\(4 × 21 = 84\\), leaving out the two square ends; adding them, \\(84 + 18 = 102\\).",
        "misconceptionId": "G6-FACECOUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the surface area of a box from its three edges; no Stage 6 source covers surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:r10-A",
        "description": "Chose \\(78\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted the square end four times and the long face twice, \\(4 × 9 = 36\\) and \\(2 × 21 = 42\\), \\(36 + 42 = 78\\); there are two square ends and four long faces, \\(18 + 84 = 102\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-FACECOUNT:r10-B",
        "description": "Chose \\(126\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took all six faces as \\(7\\) m by \\(3\\) m, \\(6 × 21 = 126\\), missing that the two ends are \\(3\\) m squares of \\(9\\) m²; \\(18 + 84 = 102\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-FACECOUNT:r10-D",
        "description": "Chose \\(84\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Wrapped only the four long faces, \\(4 × 21 = 84\\), leaving out the two square ends; adding them, \\(84 + 18 = 102\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A \\(15\\) cm by \\(5\\) cm rectangle ends in a \\(4\\) cm high triangle. What is its area?",
    "options": [
      {
        "text": "\\(105\\) cm²",
        "correct": false,
        "feedback": "Chose \\(105\\) cm². Put the triangle on the \\(15\\) cm side: \\(15 × 4 = 60\\) and \\(60 ÷ 2 = 30\\), so \\(75 + 30 = 105\\); the triangle stands on the \\(5\\) cm end, so its base is \\(5\\) cm.",
        "misconceptionId": "G6-COMPOUND:r11-A"
      },
      {
        "text": "\\(85\\) cm²",
        "correct": true,
        "feedback": "Correct. Rectangle \\(15 × 5 = 75\\); the triangle on the \\(5\\) cm end is \\(5 × 4 = 20\\) and \\(20 ÷ 2 = 10\\); total \\(75 + 10 = 85\\), so \\(85\\) cm²."
      },
      {
        "text": "\\(80\\) cm²",
        "correct": false,
        "feedback": "Chose \\(80\\) cm². Halved the triangle twice, \\(20 ÷ 2 = 10\\) and \\(10 ÷ 2 = 5\\), then \\(75 + 5 = 80\\); the triangle is half of \\(5 × 4\\) once only, which is \\(10\\).",
        "misconceptionId": "G6-TRIHALF:r11-C"
      },
      {
        "text": "\\(95\\) cm²",
        "correct": false,
        "feedback": "Chose \\(95\\) cm². Joined the triangle's whole \\(5 × 4 = 20\\) to the rectangle, \\(75 + 20 = 95\\), leaving out the half; the triangle covers \\(10\\).",
        "misconceptionId": "G6-TRIHALF:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a rectangle with a triangle on one side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPOUND:r11-A",
        "description": "Chose \\(105\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Put the triangle on the \\(15\\) cm side: \\(15 × 4 = 60\\) and \\(60 ÷ 2 = 30\\), so \\(75 + 30 = 105\\); the triangle stands on the \\(5\\) cm end, so its base is \\(5\\) cm.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G6-TRIHALF:r11-C",
        "description": "Chose \\(80\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the triangle twice, \\(20 ÷ 2 = 10\\) and \\(10 ÷ 2 = 5\\), then \\(75 + 5 = 80\\); the triangle is half of \\(5 × 4\\) once only, which is \\(10\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:r11-D",
        "description": "Chose \\(95\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Joined the triangle's whole \\(5 × 4 = 20\\) to the rectangle, \\(75 + 20 = 95\\), leaving out the half; the triangle covers \\(10\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A cupboard door is \\(2\\) m by \\(1\\) m. What is its area in cm²?",
    "options": [
      {
        "text": "\\(20\\,000\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(2 × 1 = 2\\), so the area is \\(2\\) m²; \\(1\\) \\(m^{2} = 10\\,000\\) cm², and \\(2 × 10\\,000 = 20\\,000\\), so \\(20\\,000\\) cm²."
      },
      {
        "text": "\\(30\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\,000\\) cm². Added the sides instead of multiplying them, \\(2 + 1 = 3\\), and converted that, \\(3 × 10\\,000 = 30\\,000\\); the area is \\(2 × 1 = 2\\), so \\(2\\) m², and \\(2 × 10\\,000 = 20\\,000\\), so \\(20\\,000\\) cm².",
        "misconceptionId": "G6-OPSWAP:r12-B"
      },
      {
        "text": "\\(2\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(2\\,000\\) cm². Took \\(1\\) m² as \\(1\\,000\\) cm², \\(2 × 1\\,000 = 2\\,000\\), but \\(100 × 100 = 10\\,000\\), so \\(1\\) m² is \\(10\\,000\\) cm² and the door is \\(2 × 10\\,000 = 20\\,000\\), so \\(20\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:r12-C"
      },
      {
        "text": "\\(200\\) cm²",
        "correct": false,
        "feedback": "Chose \\(200\\) cm². Converted the area with the length factor, \\(2 × 100 = 200\\), but \\(1\\) m² is a square \\(100\\) cm by \\(100\\) cm, and \\(100 × 100 = 10\\,000\\), so \\(1\\) m² is \\(10\\,000\\) cm² and \\(2 × 10\\,000 = 20\\,000\\), so \\(20\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out an area and then changing its unit, a farm's land in hectares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r12-B",
        "description": "Chose \\(30\\,000\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the sides instead of multiplying them, \\(2 + 1 = 3\\), and converted that, \\(3 × 10\\,000 = 30\\,000\\); the area is \\(2 × 1 = 2\\), so \\(2\\) m², and \\(2 × 10\\,000 = 20\\,000\\), so \\(20\\,000\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r12-C",
        "description": "Chose \\(2\\,000\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(1\\) m² as \\(1\\,000\\) cm², \\(2 × 1\\,000 = 2\\,000\\), but \\(100 × 100 = 10\\,000\\), so \\(1\\) m² is \\(10\\,000\\) cm² and the door is \\(2 × 10\\,000 = 20\\,000\\), so \\(20\\,000\\) cm².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r12-D",
        "description": "Chose \\(200\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Converted the area with the length factor, \\(2 × 100 = 200\\), but \\(1\\) m² is a square \\(100\\) cm by \\(100\\) cm, and \\(100 × 100 = 10\\,000\\), so \\(1\\) m² is \\(10\\,000\\) cm² and \\(2 × 10\\,000 = 20\\,000\\), so \\(20\\,000\\) cm².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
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
  title: "Perimeter, Area and Volume — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Perimeter and area of rectilinear shapes, units of area and hectares, the area of a triangle and compound shapes, 3D shapes, views and nets, volume and surface area of cubes and cuboids, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
