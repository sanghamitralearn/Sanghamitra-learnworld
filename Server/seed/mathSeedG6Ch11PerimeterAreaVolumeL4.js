// Perimeter, Area and Volume — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-perimeter-area-volume-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch11PerimeterAreaVolumeL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-11-perimeter-area-volume";
const CHAPTER_NAME = "Perimeter, Area and Volume";
const LEVEL = 4;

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
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Exactly \\(216\\) cm² of paper covers a cube-shaped box. Find the perimeter of one face.",
    "options": [
      {
        "text": "\\(24\\) cm",
        "correct": true,
        "feedback": "Correct. The box has \\(6\\) equal square faces: \\(216 ÷ 6 = 36\\); \\(6 × 6 = 36\\), so a side is \\(6\\) cm; \\(4 × 6 = 24\\), so \\(24\\) cm."
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Got as far as the side of one face, \\(6\\) cm, and stopped before going round the face. \\(4 × 6 = 24\\), so \\(24\\) cm.",
        "misconceptionId": "G6-FACECOUNT:w1-B"
      },
      {
        "text": "\\(36\\) cm",
        "correct": false,
        "feedback": "Chose \\(36\\) cm. Worked out one face's area, \\(216 ÷ 6 = 36\\), and gave it as the perimeter, as if square centimetres were centimetres. \\(6 × 6 = 36\\), so a side is \\(6\\) cm, and \\(4 × 6 = 24\\), so \\(24\\) cm.",
        "misconceptionId": "G6-AREAPERIM:w1-C"
      },
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Added only three sides of the face, \\(6 + 6 + 6 = 18\\), after finding the side correctly. A face has four sides: \\(4 × 6 = 24\\), so \\(24\\) cm.",
        "misconceptionId": "G6-AREAPERIM:w1-D"
      }
    ],
    "retryHint": "Share the paper among the faces of the box first, then think what side gives one face that area.",
    "backward": "New in this chapter; no Stage 6 source covers the surface area of a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:w1-B",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Got as far as the side of one face, \\(6\\) cm, and stopped before going round the face.",
        "remediation": "\\(4 × 6 = 24\\), so \\(24\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w1-C",
        "description": "Chose \\(36\\) cm",
        "rootCause": "Area and Perimeter Confused — Worked out one face's area, \\(216 ÷ 6 = 36\\), and gave it as the perimeter, as if square centimetres were centimetres.",
        "remediation": "\\(6 × 6 = 36\\), so a side is \\(6\\) cm, and \\(4 × 6 = 24\\), so \\(24\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w1-D",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Area and Perimeter Confused — Added only three sides of the face, \\(6 + 6 + 6 = 18\\), after finding the side correctly.",
        "remediation": "A face has four sides: \\(4 × 6 = 24\\), so \\(24\\) cm."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "tier": "C",
    "question": "Each edge of a dice is \\(2\\) cm. Count its faces of area \\(4\\) cm².",
    "options": [
      {
        "text": "\\(1\\) face",
        "correct": false,
        "feedback": "Chose \\(1\\) face. Counted only the top face; every face of the dice is a \\(2\\) cm by \\(2\\) cm square, so each one has the same area.",
        "misconceptionId": "G6-COUNT:w2-A"
      },
      {
        "text": "\\(6\\) faces",
        "correct": true,
        "feedback": "Correct. Each face is a square of side \\(2\\) cm: \\(2 × 2 = 4\\), so each has area \\(4\\) cm², and a cube has \\(6\\) faces, so \\(6\\) faces."
      },
      {
        "text": "\\(3\\) faces",
        "correct": false,
        "feedback": "Chose \\(3\\) faces. Counted only the \\(3\\) faces seen from one corner; the \\(3\\) hidden faces are the same squares.",
        "misconceptionId": "G6-SOLIDPARTS:w2-C"
      },
      {
        "text": "\\(2\\) faces",
        "correct": false,
        "feedback": "Chose \\(2\\) faces. Took the faces in pairs, as on a cuboid with different edges; a cube's edges are all \\(2\\) cm, so every pair matches.",
        "misconceptionId": "G6-SOLIDPARTS:w2-D"
      }
    ],
    "retryHint": "Work out the area of one face, then ask whether the other faces are the same size.",
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w2-A",
        "description": "Chose \\(1\\) face",
        "rootCause": "Counting Off-By-One — Counted only the top face; every face of the dice is a \\(2\\) cm by \\(2\\) cm square, so each one has the same area.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:w2-C",
        "description": "Chose \\(3\\) faces",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the \\(3\\) faces seen from one corner; the \\(3\\) hidden faces are the same squares.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:w2-D",
        "description": "Chose \\(2\\) faces",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took the faces in pairs, as on a cuboid with different edges; a cube's edges are all \\(2\\) cm, so every pair matches.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "tier": "H",
    "question": "A rectangle has perimeter \\(14\\) cm and length \\(4\\) cm. Find its area in mm².",
    "options": [
      {
        "text": "\\(120\\) mm²",
        "correct": false,
        "feedback": "Chose \\(120\\) mm². Found \\(12\\) cm² and multiplied by \\(10\\), the factor for a single length from cm to mm. \\(1\\) cm² = \\(100\\) mm², and \\(12 × 100 = 1\\,200\\), so \\(1\\,200\\) mm².",
        "misconceptionId": "G6-AREAUNIT:w3-A"
      },
      {
        "text": "\\(1\\,400\\) mm²",
        "correct": false,
        "feedback": "Chose \\(1\\,400\\) mm². Took the perimeter \\(14\\) as if it were the area \\(14\\) cm², then \\(14 × 100 = 1\\,400\\). The width is \\(3\\) cm, the area is \\(4 × 3 = 12\\), so \\(12\\) cm², and \\(12 × 100 = 1\\,200\\), so \\(1\\,200\\) mm².",
        "misconceptionId": "G6-AREAPERIM:w3-B"
      },
      {
        "text": "\\(1\\,200\\) mm²",
        "correct": true,
        "feedback": "Correct. \\(14 ÷ 2 = 7\\) and \\(7 − 4 = 3\\), so the width is \\(3\\) cm. \\(4 × 3 = 12\\), so \\(12\\) cm², and \\(12 × 100 = 1\\,200\\), so \\(1\\,200\\) mm²."
      },
      {
        "text": "\\(700\\) mm²",
        "correct": false,
        "feedback": "Chose \\(700\\) mm². Added the length and width, \\(4 + 3 = 7\\), as if that were the area \\(7\\) cm², then \\(7 × 100 = 700\\). The area is \\(4 × 3 = 12\\), so \\(12\\) cm², and \\(12 × 100 = 1\\,200\\), so \\(1\\,200\\) mm².",
        "misconceptionId": "G6-AREAPERIM:w3-D"
      }
    ],
    "retryHint": "Find the width from the perimeter, then the area in cm², then think how many mm² fill one cm².",
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:w3-A",
        "description": "Chose \\(120\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Found \\(12\\) cm² and multiplied by \\(10\\), the factor for a single length from cm to mm.",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(12 × 100 = 1\\,200\\), so \\(1\\,200\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w3-B",
        "description": "Chose \\(1\\,400\\) mm²",
        "rootCause": "Area and Perimeter Confused — Took the perimeter \\(14\\) as if it were the area \\(14\\) cm², then \\(14 × 100 = 1\\,400\\).",
        "remediation": "The width is \\(3\\) cm, the area is \\(4 × 3 = 12\\), so \\(12\\) cm², and \\(12 × 100 = 1\\,200\\), so \\(1\\,200\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w3-D",
        "description": "Chose \\(700\\) mm²",
        "rootCause": "Area and Perimeter Confused — Added the length and width, \\(4 + 3 = 7\\), as if that were the area \\(7\\) cm², then \\(7 × 100 = 700\\).",
        "remediation": "The area is \\(4 × 3 = 12\\), so \\(12\\) cm², and \\(12 × 100 = 1\\,200\\), so \\(1\\,200\\) mm²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "tier": "C",
    "question": "A box's three different faces are \\(12\\) cm², \\(4\\) cm² and \\(3\\) cm². Find its surface area.",
    "options": [
      {
        "text": "\\(19\\) cm²",
        "correct": false,
        "feedback": "Chose \\(19\\) cm². Added the three different faces once each, \\(12 + 4 + 3 = 19\\); each face has an equal face opposite it, so \\(2 × 19 = 38\\).",
        "misconceptionId": "G6-WRONGOP:w4-A"
      },
      {
        "text": "\\(32\\) cm²",
        "correct": false,
        "feedback": "Chose \\(32\\) cm². Doubled only the two larger faces, \\(2 × 12 = 24\\) and \\(2 × 4 = 8\\), \\(24 + 8 = 32\\), leaving out the \\(3\\) cm² pair; \\(32 + 6 = 38\\).",
        "misconceptionId": "G6-FACECOUNT:w4-B"
      },
      {
        "text": "\\(76\\) cm²",
        "correct": false,
        "feedback": "Chose \\(76\\) cm². Counted each face four times, \\(4 × 19 = 76\\), as if every face had three copies; a box has \\(6\\) faces, two of each size, so \\(38\\).",
        "misconceptionId": "G6-FACECOUNT:w4-C"
      },
      {
        "text": "\\(38\\) cm²",
        "correct": true,
        "feedback": "Correct. A box has six faces in three equal pairs, so \\(12 + 4 + 3 = 19\\) and \\(2 × 19 = 38\\), which is \\(38\\) cm²."
      }
    ],
    "retryHint": "Picture the box turned over: which faces have you not counted yet?",
    "backward": "Earlier in this chapter for the faces of a cuboid in pairs and its surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w4-A",
        "description": "Chose \\(19\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the three different faces once each, \\(12 + 4 + 3 = 19\\); each face has an equal face opposite it, so \\(2 × 19 = 38\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-FACECOUNT:w4-B",
        "description": "Chose \\(32\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Doubled only the two larger faces, \\(2 × 12 = 24\\) and \\(2 × 4 = 8\\), \\(24 + 8 = 32\\), leaving out the \\(3\\) cm² pair; \\(32 + 6 = 38\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-FACECOUNT:w4-C",
        "description": "Chose \\(76\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted each face four times, \\(4 × 19 = 76\\), as if every face had three copies; a box has \\(6\\) faces, two of each size, so \\(38\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "tier": "H",
    "question": "A \\(9\\) cm long rectangle, perimeter \\(30\\) cm, ends in a \\(5\\) cm high triangle: find its area.",
    "options": [
      {
        "text": "\\(84\\) cm²",
        "correct": false,
        "feedback": "Chose \\(84\\) cm². Added the triangle without halving: \\(6 × 5 = 30\\) and \\(54 + 30 = 84\\); the triangle is \\(30 ÷ 2 = 15\\).",
        "misconceptionId": "G6-TRIHALF:w5-A"
      },
      {
        "text": "\\(65\\) cm²",
        "correct": false,
        "feedback": "Chose \\(65\\) cm². Counted the triangle as its base plus its height, \\(6 + 5 = 11\\), so \\(54 + 11 = 65\\); the triangle covers \\(15\\).",
        "misconceptionId": "G6-COUNT:w5-B"
      },
      {
        "text": "\\(39\\) cm²",
        "correct": false,
        "feedback": "Chose \\(39\\) cm². Took the triangle away, \\(54 − 15 = 39\\), though it sits on the end and adds to the shape.",
        "misconceptionId": "G6-COMPOUND:w5-C"
      },
      {
        "text": "\\(69\\) cm²",
        "correct": true,
        "feedback": "Correct. Half the perimeter is \\(30 ÷ 2 = 15\\), so the width is \\(15 − 9 = 6\\) and the rectangle covers \\(9 × 6 = 54\\). The triangle on the \\(6\\) cm end is \\(6 × 5 = 30\\) and \\(30 ÷ 2 = 15\\). Total \\(54 + 15 = 69\\), so \\(69\\) cm²."
      }
    ],
    "retryHint": "Find the rectangle's missing side from its perimeter first, then work out each part's area.",
    "backward": "6Ma1, a missing side from a rectangle's perimeter, from earlier years; the triangle's area is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:w5-A",
        "description": "Chose \\(84\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the triangle without halving: \\(6 × 5 = 30\\) and \\(54 + 30 = 84\\); the triangle is \\(30 ÷ 2 = 15\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-COUNT:w5-B",
        "description": "Chose \\(65\\) cm²",
        "rootCause": "Counting Off-By-One — Counted the triangle as its base plus its height, \\(6 + 5 = 11\\), so \\(54 + 11 = 65\\); the triangle covers \\(15\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-COMPOUND:w5-C",
        "description": "Chose \\(39\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took the triangle away, \\(54 − 15 = 39\\), though it sits on the end and adds to the shape.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "tier": "C",
    "question": "Rectangles \\(2\\) m by \\(2\\) m and \\(2\\) m by \\(1\\) m are joined. Find their area in cm².",
    "options": [
      {
        "text": "\\(600\\) cm²",
        "correct": false,
        "feedback": "Chose \\(600\\) cm². Converted with the length factor, \\(6 × 100 = 600\\), but \\(1\\) m² is \\(100\\) cm by \\(100\\) cm, which is \\(10\\,000\\) cm²: \\(6 × 10\\,000 = 60\\,000\\), so \\(60\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:w6-A"
      },
      {
        "text": "\\(60\\,000\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 = 4\\) and \\(2 × 1 = 2\\), so \\(4 + 2 = 6\\), which is \\(6\\) m²; \\(6 × 10\\,000 = 60\\,000\\), so \\(60\\,000\\) cm²."
      },
      {
        "text": "\\(80\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(80\\,000\\) cm². Multiplied the two areas, \\(4 × 2 = 8\\), instead of adding them; joined pieces add, \\(4 + 2 = 6\\), and \\(6 × 10\\,000 = 60\\,000\\), so \\(60\\,000\\) cm².",
        "misconceptionId": "G6-OPSWAP:w6-C"
      },
      {
        "text": "\\(40\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(40\\,000\\) cm². Worked out only the \\(2\\) m by \\(2\\) m rectangle, \\(2 × 2 = 4\\) and \\(4 × 10\\,000 = 40\\,000\\), and left the joined piece out; \\(4 + 2 = 6\\), so \\(60\\,000\\) cm².",
        "misconceptionId": "G6-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Find each rectangle's area in m² and add them; then picture \\(1\\) m² as a square \\(100\\) cm by \\(100\\) cm.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:w6-A",
        "description": "Chose \\(600\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Converted with the length factor, \\(6 × 100 = 600\\), but \\(1\\) m² is \\(100\\) cm by \\(100\\) cm, which is \\(10\\,000\\) cm²: \\(6 × 10\\,000 = 60\\,000\\), so \\(60\\,000\\) cm².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-OPSWAP:w6-C",
        "description": "Chose \\(80\\,000\\) cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the two areas, \\(4 × 2 = 8\\), instead of adding them; joined pieces add, \\(4 + 2 = 6\\), and \\(6 × 10\\,000 = 60\\,000\\), so \\(60\\,000\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-D",
        "description": "Chose \\(40\\,000\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out only the \\(2\\) m by \\(2\\) m rectangle, \\(2 × 2 = 4\\) and \\(4 × 10\\,000 = 40\\,000\\), and left the joined piece out; \\(4 + 2 = 6\\), so \\(60\\,000\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "tier": "C",
    "question": "A wire frame cube uses \\(96\\) cm of wire. Find the length of one edge.",
    "options": [
      {
        "text": "\\(8\\) cm",
        "correct": true,
        "feedback": "Correct. A cube has \\(12\\) equal edges: \\(96 ÷ 12 = 8\\), so each edge is \\(8\\) cm."
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Shared the wire among \\(8\\), the number of vertices, \\(96 ÷ 8 = 12\\), but the wire runs between the corners. \\(96 ÷ 12 = 8\\), so \\(8\\) cm.",
        "misconceptionId": "G6-SOLIDPARTS:w7-B"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Shared the wire among \\(6\\), the number of faces, \\(96 ÷ 6 = 16\\), but wire runs along edges, not faces. A cube has \\(12\\) edges: \\(96 ÷ 12 = 8\\), so \\(8\\) cm.",
        "misconceptionId": "G6-AREAPERIM:w7-C"
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Counted \\(4\\) edges on each of the \\(6\\) faces, \\(6 × 4 = 24\\), and shared the wire among \\(24\\), \\(96 ÷ 24 = 4\\), but each edge is shared by two faces and was counted twice. \\(96 ÷ 12 = 8\\), so \\(8\\) cm.",
        "misconceptionId": "G6-SOLIDPARTS:w7-D"
      }
    ],
    "retryHint": "Count a cube's edges by going round the top face, then the bottom face, then the upright edges.",
    "backward": "New in this chapter; no Stage 6 source covers the total edge length of a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:w7-B",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Shared the wire among \\(8\\), the number of vertices, \\(96 ÷ 8 = 12\\), but the wire runs between the corners.",
        "remediation": "\\(96 ÷ 12 = 8\\), so \\(8\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w7-C",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Area and Perimeter Confused — Shared the wire among \\(6\\), the number of faces, \\(96 ÷ 6 = 16\\), but wire runs along edges, not faces.",
        "remediation": "A cube has \\(12\\) edges: \\(96 ÷ 12 = 8\\), so \\(8\\) cm."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:w7-D",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted \\(4\\) edges on each of the \\(6\\) faces, \\(6 × 4 = 24\\), and shared the wire among \\(24\\), \\(96 ÷ 24 = 4\\), but each edge is shared by two faces and was counted twice.",
        "remediation": "\\(96 ÷ 12 = 8\\), so \\(8\\) cm."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "tier": "C",
    "question": "Do rectangles with the same perimeter always have the same area?",
    "options": [
      {
        "text": "Yes: \\(4\\) cm by \\(2\\) cm and \\(2\\) cm by \\(4\\) cm both have perimeter \\(12\\) cm and area \\(8\\) cm²",
        "correct": false,
        "feedback": "Chose Yes: \\(4\\) cm by \\(2\\) cm and \\(2\\) cm by \\(4\\) cm both have perimeter \\(12\\) cm and area \\(8\\) cm². Accepted the claim from one example, and that example is one rectangle turned round; \\(5\\) cm by \\(1\\) cm also has perimeter \\(12\\) cm but area \\(5\\) cm².",
        "misconceptionId": "G6-ALWAYSTRUE:w8-A"
      },
      {
        "text": "Yes: the area grows with the perimeter, so equal perimeters give equal areas",
        "correct": false,
        "feedback": "Chose Yes: the area grows with the perimeter, so equal perimeters give equal areas. Treated perimeter and area as rising and falling together, but \\(5\\) cm by \\(1\\) cm and \\(4\\) cm by \\(2\\) cm share a perimeter of \\(12\\) cm and have areas \\(5\\) cm² and \\(8\\) cm².",
        "misconceptionId": "G6-AREAPERIM:w8-B"
      },
      {
        "text": "No: \\(5\\) cm by \\(1\\) cm and \\(4\\) cm by \\(2\\) cm both have perimeter \\(12\\) cm, but areas \\(5\\) cm² and \\(8\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(5 + 1 = 6\\) and \\(2 × 6 = 12\\), and \\(4 + 2 = 6\\) and \\(2 × 6 = 12\\), so both perimeters are \\(12\\) cm; but \\(5 × 1 = 5\\) and \\(4 × 2 = 8\\), so the areas are \\(5\\) cm² and \\(8\\) cm². The answer is no."
      },
      {
        "text": "No: \\(4\\) cm by \\(2\\) cm has area \\(8\\) cm², which is less than its perimeter of \\(12\\) cm",
        "correct": false,
        "feedback": "Chose No: \\(4\\) cm by \\(2\\) cm has area \\(8\\) cm², which is less than its perimeter of \\(12\\) cm. Compared an area with a perimeter as if they were the same kind of measure; the claim needs two rectangles with the same perimeter.",
        "misconceptionId": "G6-AREAPERIM:w8-D"
      }
    ],
    "retryHint": "Try two different rectangles whose length and width add to the same total, and compare their areas.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:w8-A",
        "description": "Chose Yes: \\(4\\) cm by \\(2\\) cm and \\(2\\) cm by \\(4\\) cm both have perimeter \\(12\\) cm and area \\(8\\) cm²",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the claim from one example, and that example is one rectangle turned round; \\(5\\) cm by \\(1\\) cm also has perimeter \\(12\\) cm but area \\(5\\) cm².",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w8-B",
        "description": "Chose Yes: the area grows with the perimeter, so equal perimeters give equal areas",
        "rootCause": "Area and Perimeter Confused — Treated perimeter and area as rising and falling together, but \\(5\\) cm by \\(1\\) cm and \\(4\\) cm by \\(2\\) cm share a perimeter of \\(12\\) cm and have areas \\(5\\) cm² and \\(8\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w8-D",
        "description": "Chose No: \\(4\\) cm by \\(2\\) cm has area \\(8\\) cm², which is less than its perimeter of \\(12\\) cm",
        "rootCause": "Area and Perimeter Confused — Compared an area with a perimeter as if they were the same kind of measure; the claim needs two rectangles with the same perimeter.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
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
    "tier": "S",
    "question": "A square rangoli has side \\(27\\) cm. What is its perimeter?",
    "options": [
      {
        "text": "\\(81\\) cm",
        "correct": false,
        "feedback": "Chose \\(81\\) cm. Went along only three sides, \\(27 + 27 + 27 = 81\\), leaving one side of the border out. A square has four sides: \\(4 × 27 = 108\\), so \\(108\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d1-A"
      },
      {
        "text": "\\(54\\) cm",
        "correct": false,
        "feedback": "Chose \\(54\\) cm. Added one length and one width as for a rectangle, \\(27 + 27 = 54\\), and did not double it. That is half way round: \\(2 × 54 = 108\\), so \\(108\\) cm.",
        "misconceptionId": "G6-AREAUNIT:d1-B"
      },
      {
        "text": "\\(135\\) cm",
        "correct": false,
        "feedback": "Chose \\(135\\) cm. Went round the rangoli and counted the starting side again on arriving back, \\(5 × 27 = 135\\). A square has \\(4\\) sides: \\(4 × 27 = 108\\), so \\(108\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d1-C"
      },
      {
        "text": "\\(108\\) cm",
        "correct": true,
        "feedback": "Correct. A square has \\(4\\) equal sides: \\(4 × 27 = 108\\), so the perimeter is \\(108\\) cm."
      }
    ],
    "backward": "6Ma1, the perimeter of a square, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d1-A",
        "description": "Chose \\(81\\) cm",
        "rootCause": "Area and Perimeter Confused — Went along only three sides, \\(27 + 27 + 27 = 81\\), leaving one side of the border out.",
        "remediation": "A square has four sides: \\(4 × 27 = 108\\), so \\(108\\) cm."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d1-B",
        "description": "Chose \\(54\\) cm",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added one length and one width as for a rectangle, \\(27 + 27 = 54\\), and did not double it.",
        "remediation": "That is half way round: \\(2 × 54 = 108\\), so \\(108\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d1-C",
        "description": "Chose \\(135\\) cm",
        "rootCause": "Area and Perimeter Confused — Went round the rangoli and counted the starting side again on arriving back, \\(5 × 27 = 135\\).",
        "remediation": "A square has \\(4\\) sides: \\(4 × 27 = 108\\), so \\(108\\) cm."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "tier": "C",
    "question": "Which statement about a square-based pyramid and a triangular prism is true?",
    "options": [
      {
        "text": "They have the same number of faces.",
        "correct": true,
        "feedback": "Correct. A square-based pyramid has \\(1\\) square and \\(4\\) triangles: \\(1 + 4 = 5\\) faces. A triangular prism has \\(2\\) triangles and \\(3\\) rectangles: \\(2 + 3 = 5\\) faces."
      },
      {
        "text": "They have the same number of vertices.",
        "correct": false,
        "feedback": "Chose They have the same number of vertices. Gave the pyramid a prism's count of corners: a triangular prism has \\(6\\) vertices, but a square-based pyramid has \\(4 + 1 = 5\\).",
        "misconceptionId": "G6-SOLIDPARTS:d2-B"
      },
      {
        "text": "The prism has no rectangular faces.",
        "correct": false,
        "feedback": "Chose The prism has no rectangular faces. Judged the prism by its name alone: triangular names its two ends, and its other \\(3\\) faces are rectangles.",
        "misconceptionId": "G6-LINEJUDGE:d2-C"
      },
      {
        "text": "The pyramid has more faces than the prism.",
        "correct": false,
        "feedback": "Chose The pyramid has more faces than the prism. Left out the face the prism rests on: counting only the \\(4\\) faces seen, \\(2\\) triangles and \\(2\\) rectangles, makes the pyramid's \\(5\\) look like more.",
        "misconceptionId": "G6-SOLIDPARTS:d2-D"
      }
    ],
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:d2-B",
        "description": "Chose They have the same number of vertices.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Gave the pyramid a prism's count of corners: a triangular prism has \\(6\\) vertices, but a square-based pyramid has \\(4 + 1 = 5\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d2-C",
        "description": "Chose The prism has no rectangular faces.",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Judged the prism by its name alone: triangular names its two ends, and its other \\(3\\) faces are rectangles.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d2-D",
        "description": "Chose The pyramid has more faces than the prism.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Left out the face the prism rests on: counting only the \\(4\\) faces seen, \\(2\\) triangles and \\(2\\) rectangles, makes the pyramid's \\(5\\) look like more.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "tier": "T",
    "question": "Using \\(1\\) \\(m = 100\\) cm, write \\(1.3\\) m² in cm².",
    "options": [
      {
        "text": "\\(130\\) cm²",
        "correct": false,
        "feedback": "Chose \\(130\\) cm². Multiplied \\(1.3\\) by the \\(100\\) given in the question, but that factor is for one length, and an area has two. \\(100 × 100 = 10\\,000\\) and \\(1.3 × 10\\,000 = 13\\,000\\), so \\(13\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d3-A"
      },
      {
        "text": "\\(13\\,000\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(1\\) m² is \\(100\\) cm by \\(100\\) cm, and \\(100 × 100 = 10\\,000\\), so \\(1\\) \\(m^{2} = 10\\,000\\) cm². Then \\(1.3 × 10\\,000 = 13\\,000\\), so \\(13\\,000\\) cm²."
      },
      {
        "text": "\\(1\\,300\\) cm²",
        "correct": false,
        "feedback": "Chose \\(1\\,300\\) cm². Multiplied \\(1.3\\) by \\(1\\,000\\), taking \\(1\\) m² as \\(1\\,000\\) cm². \\(1\\) m² is \\(100\\) cm by \\(100\\) cm, so \\(1.3 × 10\\,000 = 13\\,000\\), so \\(13\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d3-C"
      },
      {
        "text": "\\(16\\,900\\) cm²",
        "correct": false,
        "feedback": "Chose \\(16\\,900\\) cm². Read \\(1.3\\) m² as a square of side \\(1.3\\) m, so \\(130 × 130 = 16\\,900\\), but \\(1.3\\) m² is \\(1.3\\) squares of \\(1\\) m². \\(1.3 × 10\\,000 = 13\\,000\\), so \\(13\\,000\\) cm².",
        "misconceptionId": "G6-VIEWNET:d3-D"
      }
    ],
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d3-A",
        "description": "Chose \\(130\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied \\(1.3\\) by the \\(100\\) given in the question, but that factor is for one length, and an area has two.",
        "remediation": "\\(100 × 100 = 10\\,000\\) and \\(1.3 × 10\\,000 = 13\\,000\\), so \\(13\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d3-C",
        "description": "Chose \\(1\\,300\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied \\(1.3\\) by \\(1\\,000\\), taking \\(1\\) m² as \\(1\\,000\\) cm².",
        "remediation": "\\(1\\) m² is \\(100\\) cm by \\(100\\) cm, so \\(1.3 × 10\\,000 = 13\\,000\\), so \\(13\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-VIEWNET:d3-D",
        "description": "Chose \\(16\\,900\\) cm²",
        "rootCause": "View or Net Misread (3D Shapes) — Read \\(1.3\\) m² as a square of side \\(1.3\\) m, so \\(130 × 130 = 16\\,900\\), but \\(1.3\\) m² is \\(1.3\\) squares of \\(1\\) m².",
        "remediation": "\\(1.3 × 10\\,000 = 13\\,000\\), so \\(13\\,000\\) cm²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "tier": "C",
    "question": "A box \\(7\\) cm high has a square base of perimeter \\(20\\) cm. What is its volume?",
    "options": [
      {
        "text": "\\(140\\) cm³",
        "correct": false,
        "feedback": "Chose \\(140\\) cm³. Used the perimeter as the base area, \\(20 × 7 = 140\\); the base side is \\(20 ÷ 4 = 5\\), so the base area is \\(5 × 5 = 25\\), and \\(25 × 7 = 175\\).",
        "misconceptionId": "G6-AREAPERIM:d4-A"
      },
      {
        "text": "\\(35\\) cm³",
        "correct": false,
        "feedback": "Chose \\(35\\) cm³. Multiplied one side of the base by the height, \\(5 × 7 = 35\\), leaving out the other side of the base; \\(5 × 5 = 25\\) and \\(25 × 7 = 175\\).",
        "misconceptionId": "G6-VOLLAYER:d4-B"
      },
      {
        "text": "\\(175\\) cm³",
        "correct": true,
        "feedback": "Correct. The base side is \\(20 ÷ 4 = 5\\), the base area is \\(5 × 5 = 25\\), and the volume is \\(25 × 7 = 175\\), so \\(175\\) cm³."
      },
      {
        "text": "\\(125\\) cm³",
        "correct": false,
        "feedback": "Chose \\(125\\) cm³. Used the base side for all three edges, \\(5 × 5 × 5 = 125\\), as if the box were a cube; it is \\(7\\) cm high, so \\(25 × 7 = 175\\).",
        "misconceptionId": "G6-AREAPERIM:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume; a square's side from its perimeter is from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d4-A",
        "description": "Chose \\(140\\) cm³",
        "rootCause": "Area and Perimeter Confused — Used the perimeter as the base area, \\(20 × 7 = 140\\); the base side is \\(20 ÷ 4 = 5\\), so the base area is \\(5 × 5 = 25\\), and \\(25 × 7 = 175\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-VOLLAYER:d4-B",
        "description": "Chose \\(35\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied one side of the base by the height, \\(5 × 7 = 35\\), leaving out the other side of the base; \\(5 × 5 = 25\\) and \\(25 × 7 = 175\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d4-D",
        "description": "Chose \\(125\\) cm³",
        "rootCause": "Area and Perimeter Confused — Used the base side for all three edges, \\(5 × 5 × 5 = 125\\), as if the box were a cube; it is \\(7\\) cm high, so \\(25 × 7 = 175\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "tier": "C",
    "question": "A right-angled triangle's shorter sides total \\(21\\) cm; one is \\(14\\) cm. What is its area?",
    "options": [
      {
        "text": "\\(98\\) cm²",
        "correct": false,
        "feedback": "Chose \\(98\\) cm². Multiplied the two sides at the right angle, \\(14 × 7 = 98\\), and left out the half; the triangle is \\(98 ÷ 2 = 49\\).",
        "misconceptionId": "G6-TRIHALF:d5-A"
      },
      {
        "text": "\\(49\\) cm²",
        "correct": true,
        "feedback": "Correct. The two shorter sides meet at the right angle, and the other one is \\(21 − 14 = 7\\). They are the base and the height: \\(14 × 7 = 98\\) and \\(98 ÷ 2 = 49\\), so \\(49\\) cm²."
      },
      {
        "text": "\\(147\\) cm²",
        "correct": false,
        "feedback": "Chose \\(147\\) cm². Used the \\(21\\) cm total as the second side: \\(14 × 21 = 294\\) and \\(294 ÷ 2 = 147\\); the total is both sides together, so the other side is \\(21 − 14 = 7\\).",
        "misconceptionId": "G6-UNITS:d5-C"
      },
      {
        "text": "\\(35\\) cm²",
        "correct": false,
        "feedback": "Chose \\(35\\) cm². Added the two lengths given, \\(14 + 21 = 35\\), which measures no area; the sides are \\(14\\) cm and \\(7\\) cm, so \\(14 × 7 = 98\\), and half of \\(98\\) is \\(49\\).",
        "misconceptionId": "G6-TRIHALF:d5-D"
      }
    ],
    "backward": "Right angles and right-angled triangles are from Chapter 10 of this grade; the area of a triangle is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d5-A",
        "description": "Chose \\(98\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the two sides at the right angle, \\(14 × 7 = 98\\), and left out the half; the triangle is \\(98 ÷ 2 = 49\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-UNITS:d5-C",
        "description": "Chose \\(147\\) cm²",
        "rootCause": "Unit Conversion Error — Used the \\(21\\) cm total as the second side: \\(14 × 21 = 294\\) and \\(294 ÷ 2 = 147\\); the total is both sides together, so the other side is \\(21 − 14 = 7\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G6-TRIHALF:d5-D",
        "description": "Chose \\(35\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the two lengths given, \\(14 + 21 = 35\\), which measures no area; the sides are \\(14\\) cm and \\(7\\) cm, so \\(14 × 7 = 98\\), and half of \\(98\\) is \\(49\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "A square carpet has area \\(40\\,000\\) cm². Find the length of its side in m.",
    "options": [
      {
        "text": "a side of \\(20\\) m",
        "correct": false,
        "feedback": "Chose a side of \\(20\\) m. Converted with the length factor, \\(40\\,000 ÷ 100 = 400\\), so \\(400\\) m², and then \\(20 × 20 = 400\\); but \\(1\\) \\(m^{2} = 10\\,000\\) cm², so \\(40\\,000 ÷ 10\\,000 = 4\\), which is \\(4\\) m², and the side is \\(2\\) m.",
        "misconceptionId": "G6-AREAUNIT:d6-A"
      },
      {
        "text": "a side of \\(4\\) m",
        "correct": false,
        "feedback": "Chose a side of \\(4\\) m. Converted the area correctly, \\(40\\,000 ÷ 10\\,000 = 4\\), then stopped and gave the area as the side; a square of \\(4\\) m² has side \\(2\\) m, because \\(2 × 2 = 4\\).",
        "misconceptionId": "G6-UNITS:d6-B"
      },
      {
        "text": "a side of \\(1\\) m",
        "correct": false,
        "feedback": "Chose a side of \\(1\\) m. Shared the area among the \\(4\\) sides, \\(4 ÷ 4 = 1\\), as if it were a perimeter; a square's area is side × side, and \\(2 × 2 = 4\\), so the side is \\(2\\) m.",
        "misconceptionId": "G6-AREAPERIM:d6-C"
      },
      {
        "text": "a side of \\(2\\) m",
        "correct": true,
        "feedback": "Correct. \\(1\\) \\(m^{2} = 10\\,000\\) cm², so \\(40\\,000 ÷ 10\\,000 = 4\\), which is \\(4\\) m²; a square of \\(4\\) m² has side \\(2\\) m, because \\(2 × 2 = 4\\)."
      }
    ],
    "backward": "6Ml2, converting metric units of length, from earlier years, extended here to units of area; 6Ma1 gives a square's side from its area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d6-A",
        "description": "Chose a side of \\(20\\) m",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Converted with the length factor, \\(40\\,000 ÷ 100 = 400\\), so \\(400\\) m², and then \\(20 × 20 = 400\\); but \\(1\\) \\(m^{2} = 10\\,000\\) cm², so \\(40\\,000 ÷ 10\\,000 = 4\\), which is \\(4\\) m², and the side is \\(2\\) m.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-UNITS:d6-B",
        "description": "Chose a side of \\(4\\) m",
        "rootCause": "Unit Conversion Error — Converted the area correctly, \\(40\\,000 ÷ 10\\,000 = 4\\), then stopped and gave the area as the side; a square of \\(4\\) m² has side \\(2\\) m, because \\(2 × 2 = 4\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d6-C",
        "description": "Chose a side of \\(1\\) m",
        "rootCause": "Area and Perimeter Confused — Shared the area among the \\(4\\) sides, \\(4 ÷ 4 = 1\\), as if it were a perimeter; a square's area is side × side, and \\(2 × 2 = 4\\), so the side is \\(2\\) m.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "tier": "S",
    "question": "Paint fills \\(18\\) squares of \\(1\\) cm² and half-fills \\(12\\) more. What area is covered?",
    "options": [
      {
        "text": "\\(24\\) cm²",
        "correct": true,
        "feedback": "Correct. The \\(12\\) half-filled squares make \\(12 ÷ 2 = 6\\) whole ones, and \\(18 + 6 = 24\\), so \\(24\\) cm²."
      },
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Kept only the \\(18\\) full squares and left out the \\(12\\) half-filled ones, which still hold paint. \\(12 ÷ 2 = 6\\) and \\(18 + 6 = 24\\), so \\(24\\) cm².",
        "misconceptionId": "G6-HALFSQ:d7-B"
      },
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Counted every half-filled square as a full one, \\(18 + 12 = 30\\), so each half was worth \\(1\\) cm². Two halves make one: \\(12 ÷ 2 = 6\\) and \\(18 + 6 = 24\\), so \\(24\\) cm².",
        "misconceptionId": "G6-HALFSQ:d7-C"
      },
      {
        "text": "\\(15\\) cm²",
        "correct": false,
        "feedback": "Chose \\(15\\) cm². Added all the squares, \\(18 + 12 = 30\\), then halved the total, \\(30 ÷ 2 = 15\\), so the full squares were halved too. Only the halves pair up: \\(18 + 6 = 24\\), so \\(24\\) cm².",
        "misconceptionId": "G6-TRIHALF:d7-D"
      }
    ],
    "backward": "6Ma2, estimating an area by counting whole and half squares, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFSQ:d7-B",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Kept only the \\(18\\) full squares and left out the \\(12\\) half-filled ones, which still hold paint.",
        "remediation": "\\(12 ÷ 2 = 6\\) and \\(18 + 6 = 24\\), so \\(24\\) cm²."
      },
      {
        "misconceptionId": "G6-HALFSQ:d7-C",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Counted every half-filled square as a full one, \\(18 + 12 = 30\\), so each half was worth \\(1\\) cm².",
        "remediation": "Two halves make one: \\(12 ÷ 2 = 6\\) and \\(18 + 6 = 24\\), so \\(24\\) cm²."
      },
      {
        "misconceptionId": "G6-TRIHALF:d7-D",
        "description": "Chose \\(15\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added all the squares, \\(18 + 12 = 30\\), then halved the total, \\(30 ÷ 2 = 15\\), so the full squares were halved too.",
        "remediation": "Only the halves pair up: \\(18 + 6 = 24\\), so \\(24\\) cm²."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "tier": "C",
    "question": "Kavya counts a cube's edges and faces. By how many do they differ?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Counted the vertices in place of the edges: \\(8 − 6 = 2\\) compares the cube's \\(8\\) vertices with its \\(6\\) faces.",
        "misconceptionId": "G6-SOLIDPARTS:d8-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Counted only the \\(9\\) edges seen from one corner of the cube: \\(9 − 6 = 3\\), but \\(3\\) more edges are hidden at the back, so there are \\(12\\).",
        "misconceptionId": "G6-SOLIDPARTS:d8-B"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. A cube has \\(4 + 4 + 4 = 12\\) edges and \\(6\\) faces: \\(12 − 6 = 6\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Added the two counts instead of finding the difference: \\(12 + 6 = 18\\) is the edges and faces together.",
        "misconceptionId": "G6-SOLIDPARTS:d8-D"
      }
    ],
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:d8-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the vertices in place of the edges: \\(8 − 6 = 2\\) compares the cube's \\(8\\) vertices with its \\(6\\) faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d8-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the \\(9\\) edges seen from one corner of the cube: \\(9 − 6 = 3\\), but \\(3\\) more edges are hidden at the back, so there are \\(12\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d8-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Added the two counts instead of finding the difference: \\(12 + 6 = 18\\) is the edges and faces together.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "tier": "C",
    "question": "A \\(3\\) ha farm is split into two equal plots. How many m² is each plot?",
    "options": [
      {
        "text": "\\(1\\,500\\) m²",
        "correct": false,
        "feedback": "Chose \\(1\\,500\\) m². Took the farm as \\(3\\,000\\) m², counting a hectare as \\(1\\,000\\) m², then \\(3\\,000 ÷ 2 = 1\\,500\\). \\(3 × 10\\,000 = 30\\,000\\) and \\(30\\,000 ÷ 2 = 15\\,000\\), so \\(15\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:d9-A"
      },
      {
        "text": "\\(15\\,000\\) m²",
        "correct": true,
        "feedback": "Correct. \\(1\\) ha = \\(10\\,000\\) m², and \\(3 × 10\\,000 = 30\\,000\\), so the farm is \\(30\\,000\\) m². Then \\(30\\,000 ÷ 2 = 15\\,000\\), so each plot is \\(15\\,000\\) m²."
      },
      {
        "text": "\\(30\\,000\\) m²",
        "correct": false,
        "feedback": "Chose \\(30\\,000\\) m². Converted the whole farm, \\(3 × 10\\,000 = 30\\,000\\), and stopped before sharing it between the two plots. \\(30\\,000 ÷ 2 = 15\\,000\\), so \\(15\\,000\\) m².",
        "misconceptionId": "G6-WORKBACK:d9-C"
      },
      {
        "text": "\\(150\\) m²",
        "correct": false,
        "feedback": "Chose \\(150\\) m². Took the farm as \\(300\\) m², counting a hectare as \\(100\\) m², then \\(300 ÷ 2 = 150\\). \\(3 × 10\\,000 = 30\\,000\\) and \\(30\\,000 ÷ 2 = 15\\,000\\), so \\(15\\,000\\) m².",
        "misconceptionId": "G6-AREAUNIT:d9-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers hectares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d9-A",
        "description": "Chose \\(1\\,500\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took the farm as \\(3\\,000\\) m², counting a hectare as \\(1\\,000\\) m², then \\(3\\,000 ÷ 2 = 1\\,500\\).",
        "remediation": "\\(3 × 10\\,000 = 30\\,000\\) and \\(30\\,000 ÷ 2 = 15\\,000\\), so \\(15\\,000\\) m²."
      },
      {
        "misconceptionId": "G6-WORKBACK:d9-C",
        "description": "Chose \\(30\\,000\\) m²",
        "rootCause": "Inverse Operation Not Used When Working Back — Converted the whole farm, \\(3 × 10\\,000 = 30\\,000\\), and stopped before sharing it between the two plots.",
        "remediation": "\\(30\\,000 ÷ 2 = 15\\,000\\), so \\(15\\,000\\) m²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d9-D",
        "description": "Chose \\(150\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took the farm as \\(300\\) m², counting a hectare as \\(100\\) m², then \\(300 ÷ 2 = 150\\).",
        "remediation": "\\(3 × 10\\,000 = 30\\,000\\) and \\(30\\,000 ÷ 2 = 15\\,000\\), so \\(15\\,000\\) m²."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "tier": "T",
    "question": "A \\(5\\) m by \\(4\\) m lidless tank is \\(3\\) m high. How much metal sheet makes it?",
    "options": [
      {
        "text": "\\(74\\) m²",
        "correct": true,
        "feedback": "Correct. The base is \\(5 × 4 = 20\\), the long walls are \\(5 × 3 = 15\\) each, \\(2 × 15 = 30\\), and the end walls are \\(4 × 3 = 12\\) each, \\(2 × 12 = 24\\); with no lid, \\(20 + 30 + 24 = 74\\), so \\(74\\) m²."
      },
      {
        "text": "\\(47\\) m²",
        "correct": false,
        "feedback": "Chose \\(47\\) m². Added one face of each pair, \\(20 + 15 + 12 = 47\\); the tank has a base and four walls, \\(20 + 15 + 15 + 12 + 12 = 74\\).",
        "misconceptionId": "G6-FACECOUNT:d10-B"
      },
      {
        "text": "\\(94\\) m²",
        "correct": false,
        "feedback": "Chose \\(94\\) m². Counted all six faces, \\(20 + 15 + 12 = 47\\) and \\(2 × 47 = 94\\), including a lid the tank does not have; taking the \\(20\\) m² top away, \\(94 − 20 = 74\\).",
        "misconceptionId": "G6-VOLSA:d10-C"
      },
      {
        "text": "\\(60\\) m²",
        "correct": false,
        "feedback": "Chose \\(60\\) m². Multiplied the three edges, \\(5 × 4 × 3 = 60\\), which is the volume of water it holds, not the metal; the five faces add to \\(74\\).",
        "misconceptionId": "G6-AREAPERIM:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:d10-B",
        "description": "Chose \\(47\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added one face of each pair, \\(20 + 15 + 12 = 47\\); the tank has a base and four walls, \\(20 + 15 + 15 + 12 + 12 = 74\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-VOLSA:d10-C",
        "description": "Chose \\(94\\) m²",
        "rootCause": "Volume and Surface Area Confused — Counted all six faces, \\(20 + 15 + 12 = 47\\) and \\(2 × 47 = 94\\), including a lid the tank does not have; taking the \\(20\\) m² top away, \\(94 − 20 = 74\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d10-D",
        "description": "Chose \\(60\\) m²",
        "rootCause": "Area and Perimeter Confused — Multiplied the three edges, \\(5 × 4 × 3 = 60\\), which is the volume of water it holds, not the metal; the five faces add to \\(74\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "tier": "H",
    "question": "A \\(13\\) cm by \\(9\\) cm card has \\(4\\) cm high triangles on both ends: find its area.",
    "options": [
      {
        "text": "\\(189\\) cm²",
        "correct": false,
        "feedback": "Chose \\(189\\) cm². Added both triangles without halving: \\(9 × 4 = 36\\), \\(2 × 36 = 72\\) and \\(117 + 72 = 189\\); each triangle is \\(36 ÷ 2 = 18\\).",
        "misconceptionId": "G6-TRIHALF:d11-A"
      },
      {
        "text": "\\(135\\) cm²",
        "correct": false,
        "feedback": "Chose \\(135\\) cm². Added one triangle only, \\(117 + 18 = 135\\); there is a triangle on each of the two \\(9\\) cm ends, \\(2 × 18 = 36\\).",
        "misconceptionId": "G6-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(81\\) cm²",
        "correct": false,
        "feedback": "Chose \\(81\\) cm². Took the two triangles away, \\(117 − 36 = 81\\), though they stand outside the card and add to it.",
        "misconceptionId": "G6-COMPOUND:d11-C"
      },
      {
        "text": "\\(153\\) cm²",
        "correct": true,
        "feedback": "Correct. Card \\(13 × 9 = 117\\). Each triangle stands on a \\(9\\) cm end: \\(9 × 4 = 36\\) and \\(36 ÷ 2 = 18\\), and there are two, \\(2 × 18 = 36\\). Total \\(117 + 36 = 153\\), so \\(153\\) cm²."
      }
    ],
    "backward": "6Ma3, the area of compound shapes split into rectangles, from earlier years, for the rectangle; the triangles' area is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d11-A",
        "description": "Chose \\(189\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added both triangles without halving: \\(9 × 4 = 36\\), \\(2 × 36 = 72\\) and \\(117 + 72 = 189\\); each triangle is \\(36 ÷ 2 = 18\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-B",
        "description": "Chose \\(135\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added one triangle only, \\(117 + 18 = 135\\); there is a triangle on each of the two \\(9\\) cm ends, \\(2 × 18 = 36\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COMPOUND:d11-C",
        "description": "Chose \\(81\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took the two triangles away, \\(117 − 36 = 81\\), though they stand outside the card and add to it.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "True or false: if every edge of a cuboid is doubled, its volume doubles.",
    "options": [
      {
        "text": "True: the edges \\(3\\) cm, \\(2\\) cm and \\(1\\) cm add to \\(6\\) cm, and doubled they add to \\(12\\) cm",
        "correct": false,
        "feedback": "Chose True: the edges \\(3\\) cm, \\(2\\) cm and \\(1\\) cm add to \\(6\\) cm, and doubled they add to \\(12\\) cm. Added the edges as if they made the volume, \\(3 + 2 + 1 = 6\\); the volume multiplies them: \\(3 × 2 × 1 = 6\\) and \\(6 × 4 × 2 = 48\\), so \\(8\\) times as much.",
        "misconceptionId": "G6-VOLSA:d12-A"
      },
      {
        "text": "False: \\(6\\) cm³ becomes \\(24\\) cm³, \\(4\\) times as much, as for an area",
        "correct": false,
        "feedback": "Chose False: \\(6\\) cm³ becomes \\(24\\) cm³, \\(4\\) times as much, as for an area. Doubled only two edges, \\(6 × 4 × 1 = 24\\), the rule for an area; a cuboid has three edges to double: \\(6 × 4 × 2 = 48\\), so \\(8\\) times as much.",
        "misconceptionId": "G6-AREAPERIM:d12-B"
      },
      {
        "text": "False: \\(3\\) cm by \\(2\\) cm by \\(1\\) cm has \\(6\\) cm³, but \\(6\\) cm by \\(4\\) cm by \\(2\\) cm has \\(48\\) cm³, \\(8\\) times as much",
        "correct": true,
        "feedback": "Correct. \\(3 × 2 × 1 = 6\\), so \\(6\\) cm³; doubling every edge gives \\(6 × 4 × 2 = 48\\), so \\(48\\) cm³, and \\(6 × 8 = 48\\), so the volume is \\(8\\) times as much, not \\(2\\) times."
      },
      {
        "text": "True: \\(6\\) cm³ becomes \\(12\\) cm³ when the \\(3\\) cm edge doubles to \\(6\\) cm",
        "correct": false,
        "feedback": "Chose True: \\(6\\) cm³ becomes \\(12\\) cm³ when the \\(3\\) cm edge doubles to \\(6\\) cm. Doubled one edge only, \\(6 × 2 × 1 = 12\\), but the claim doubles every edge: \\(6 × 4 × 2 = 48\\), which is \\(8\\) times \\(6\\) cm³.",
        "misconceptionId": "G6-INCOMPLETE:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:d12-A",
        "description": "Chose True: the edges \\(3\\) cm, \\(2\\) cm and \\(1\\) cm add to \\(6\\) cm, and doubled they add to \\(12\\) cm",
        "rootCause": "Volume and Surface Area Confused — Added the edges as if they made the volume, \\(3 + 2 + 1 = 6\\); the volume multiplies them: \\(3 × 2 × 1 = 6\\) and \\(6 × 4 × 2 = 48\\), so \\(8\\) times as much.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d12-B",
        "description": "Chose False: \\(6\\) cm³ becomes \\(24\\) cm³, \\(4\\) times as much, as for an area",
        "rootCause": "Area and Perimeter Confused — Doubled only two edges, \\(6 × 4 × 1 = 24\\), the rule for an area; a cuboid has three edges to double: \\(6 × 4 × 2 = 48\\), so \\(8\\) times as much.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-D",
        "description": "Chose True: \\(6\\) cm³ becomes \\(12\\) cm³ when the \\(3\\) cm edge doubles to \\(6\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled one edge only, \\(6 × 2 × 1 = 12\\), but the claim doubles every edge: \\(6 × 4 × 2 = 48\\), which is \\(8\\) times \\(6\\) cm³.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "tier": "T",
    "question": "Raju's \\(40\\) m fence goes round a rectangular pen with sides \\(12\\) m and \\(8\\) m. He rebuilds it as a square pen. Find the square pen's area.",
    "options": [
      {
        "text": "\\(400\\) m²",
        "correct": false,
        "feedback": "Chose \\(400\\) m². Halved the fence, \\(40 ÷ 2 = 20\\), and used \\(20\\) m as the side, \\(20 × 20 = 400\\), but half the fence is two sides. \\(40 ÷ 4 = 10\\) and \\(10 × 10 = 100\\), so \\(100\\) m².",
        "misconceptionId": "G6-TRIHALF:d13-A"
      },
      {
        "text": "\\(40\\) m²",
        "correct": false,
        "feedback": "Chose \\(40\\) m². Took the fence length as the area, as if a square's perimeter and area were the same number. \\(40 ÷ 4 = 10\\) and \\(10 × 10 = 100\\), so \\(100\\) m².",
        "misconceptionId": "G6-AREAPERIM:d13-B"
      },
      {
        "text": "\\(100\\) m²",
        "correct": true,
        "feedback": "Correct. The same \\(40\\) m of fence is the square's perimeter, so a side is \\(40 ÷ 4 = 10\\), and the area is \\(10 × 10 = 100\\), so \\(100\\) m²."
      },
      {
        "text": "\\(96\\) m²",
        "correct": false,
        "feedback": "Chose \\(96\\) m². Found the old pen's area, \\(12 × 8 = 96\\), taking it that the same fence always holds the same area. The square pen differs: \\(40 ÷ 4 = 10\\) and \\(10 × 10 = 100\\), so \\(100\\) m².",
        "misconceptionId": "G6-AREAPERIM:d13-D"
      }
    ],
    "backward": "6Ma1, a side from the perimeter and the area of a square, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d13-A",
        "description": "Chose \\(400\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the fence, \\(40 ÷ 2 = 20\\), and used \\(20\\) m as the side, \\(20 × 20 = 400\\), but half the fence is two sides.",
        "remediation": "\\(40 ÷ 4 = 10\\) and \\(10 × 10 = 100\\), so \\(100\\) m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d13-B",
        "description": "Chose \\(40\\) m²",
        "rootCause": "Area and Perimeter Confused — Took the fence length as the area, as if a square's perimeter and area were the same number.",
        "remediation": "\\(40 ÷ 4 = 10\\) and \\(10 × 10 = 100\\), so \\(100\\) m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d13-D",
        "description": "Chose \\(96\\) m²",
        "rootCause": "Area and Perimeter Confused — Found the old pen's area, \\(12 × 8 = 96\\), taking it that the same fence always holds the same area.",
        "remediation": "The square pen differs: \\(40 ÷ 4 = 10\\) and \\(10 × 10 = 100\\), so \\(100\\) m²."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "tier": "T",
    "question": "A square-based pyramid has \\(5\\) faces and \\(5\\) vertices. How many edges does it have?",
    "options": [
      {
        "text": "\\(8\\) edges",
        "correct": true,
        "feedback": "Correct. The square base has \\(4\\) edges, and \\(4\\) sloping edges rise from its corners to the top point: \\(4 + 4 = 8\\), so \\(8\\) edges."
      },
      {
        "text": "\\(4\\) edges",
        "correct": false,
        "feedback": "Chose \\(4\\) edges. Counted only the \\(4\\) sloping edges that meet at the top and left out the \\(4\\) edges round the square base.",
        "misconceptionId": "G6-SOLIDPARTS:d14-B"
      },
      {
        "text": "\\(12\\) edges",
        "correct": false,
        "feedback": "Chose \\(12\\) edges. Gave the pyramid a box's count, as if a square base meant a cuboid; a pyramid has no top face, only \\(1\\) point where its sloping edges meet.",
        "misconceptionId": "G6-SOLIDPARTS:d14-C"
      },
      {
        "text": "\\(5\\) edges",
        "correct": false,
        "feedback": "Chose \\(5\\) edges. Copied the count of faces and vertices, expecting the edges to match them; the base alone has \\(4\\) edges, and \\(4\\) more rise to the top.",
        "misconceptionId": "G6-AREAPERIM:d14-D"
      }
    ],
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:d14-B",
        "description": "Chose \\(4\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the \\(4\\) sloping edges that meet at the top and left out the \\(4\\) edges round the square base.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d14-C",
        "description": "Chose \\(12\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Gave the pyramid a box's count, as if a square base meant a cuboid; a pyramid has no top face, only \\(1\\) point where its sloping edges meet.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d14-D",
        "description": "Chose \\(5\\) edges",
        "rootCause": "Area and Perimeter Confused — Copied the count of faces and vertices, expecting the edges to match them; the base alone has \\(4\\) edges, and \\(4\\) more rise to the top.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "tier": "C",
    "question": "A stamp is \\(30\\) mm by \\(25\\) mm. Find its area in cm².",
    "options": [
      {
        "text": "\\(75\\) cm²",
        "correct": false,
        "feedback": "Chose \\(75\\) cm². Divided \\(750\\) mm² by \\(10\\), the factor for a single length from mm to cm. \\(1\\) cm² = \\(100\\) mm², and \\(750 ÷ 100 = 7.5\\), so \\(7.5\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d15-A"
      },
      {
        "text": "\\(750\\) cm²",
        "correct": false,
        "feedback": "Chose \\(750\\) cm². Wrote cm² beside \\(750\\), the area in mm², without dividing, so only the unit changed. \\(750 ÷ 100 = 7.5\\), so \\(7.5\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d15-B"
      },
      {
        "text": "\\(1.1\\) cm²",
        "correct": false,
        "feedback": "Chose \\(1.1\\) cm². Used the perimeter, \\(30 + 25 = 55\\) and \\(2 × 55 = 110\\), then \\(110 ÷ 100 = 1.1\\). The area is \\(30 × 25 = 750\\), so \\(750\\) mm², and \\(750 ÷ 100 = 7.5\\), so \\(7.5\\) cm².",
        "misconceptionId": "G6-AREAPERIM:d15-C"
      },
      {
        "text": "\\(7.5\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(30 × 25 = 750\\), so \\(750\\) mm². \\(1\\) cm² = \\(100\\) mm², and \\(750 ÷ 100 = 7.5\\), so \\(7.5\\) cm²."
      }
    ],
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d15-A",
        "description": "Chose \\(75\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(750\\) mm² by \\(10\\), the factor for a single length from mm to cm.",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(750 ÷ 100 = 7.5\\), so \\(7.5\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d15-B",
        "description": "Chose \\(750\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Wrote cm² beside \\(750\\), the area in mm², without dividing, so only the unit changed.",
        "remediation": "\\(750 ÷ 100 = 7.5\\), so \\(7.5\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d15-C",
        "description": "Chose \\(1.1\\) cm²",
        "rootCause": "Area and Perimeter Confused — Used the perimeter, \\(30 + 25 = 55\\) and \\(2 × 55 = 110\\), then \\(110 ÷ 100 = 1.1\\).",
        "remediation": "The area is \\(30 × 25 = 750\\), so \\(750\\) mm², and \\(750 ÷ 100 = 7.5\\), so \\(7.5\\) cm²."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "tier": "S",
    "question": "An ice block is a cube with edges of \\(8\\) cm. What is its volume?",
    "options": [
      {
        "text": "\\(24\\) cm³",
        "correct": false,
        "feedback": "Chose \\(24\\) cm³. Multiplied the edge by \\(3\\), \\(3 × 8 = 24\\), as if the volume were \\(3\\) × side; it is side × side × side, \\(8 × 8 = 64\\) and \\(64 × 8 = 512\\).",
        "misconceptionId": "G6-VOLSA:d16-A"
      },
      {
        "text": "\\(512\\) cm³",
        "correct": true,
        "feedback": "Correct. A cube's volume is side × side × side: \\(8 × 8 = 64\\) and \\(64 × 8 = 512\\), so \\(512\\) cm³."
      },
      {
        "text": "\\(384\\) cm³",
        "correct": false,
        "feedback": "Chose \\(384\\) cm³. Worked out the six faces, \\(6 × 64 = 384\\), which is the surface area of the block; the ice fills the inside, \\(64 × 8 = 512\\).",
        "misconceptionId": "G6-VOLSA:d16-C"
      },
      {
        "text": "\\(64\\) cm³",
        "correct": false,
        "feedback": "Chose \\(64\\) cm³. Multiplied only two edges, \\(8 × 8 = 64\\), the area of one face; the block is also \\(8\\) cm tall, so \\(64 × 8 = 512\\).",
        "misconceptionId": "G6-AREAPERIM:d16-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:d16-A",
        "description": "Chose \\(24\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Multiplied the edge by \\(3\\), \\(3 × 8 = 24\\), as if the volume were \\(3\\) × side; it is side × side × side, \\(8 × 8 = 64\\) and \\(64 × 8 = 512\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-VOLSA:d16-C",
        "description": "Chose \\(384\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Worked out the six faces, \\(6 × 64 = 384\\), which is the surface area of the block; the ice fills the inside, \\(64 × 8 = 512\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d16-D",
        "description": "Chose \\(64\\) cm³",
        "rootCause": "Area and Perimeter Confused — Multiplied only two edges, \\(8 × 8 = 64\\), the area of one face; the block is also \\(8\\) cm tall, so \\(64 × 8 = 512\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "tier": "H",
    "question": "A \\(12\\) m by \\(9\\) m garden has a triangular pond, base \\(6\\) m, height \\(5\\) m. Riya finds the grass area. Which line contains the first mistake? Line \\(1\\): garden = \\(12 × 9 = 108\\) Line \\(2\\): \\(6 × 5 = 30\\) Line \\(3\\): pond = \\(30 ÷ 2 = 15\\) Line \\(4\\): grass = \\(108 − 30 = 78\\)",
    "options": [
      {
        "text": "Line \\(4\\) (grass = \\(108 − 30 = 78\\))",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) found the pond as \\(15\\), but Line \\(4\\) takes away the unhalved \\(30\\). The grass covers \\(108 − 15 = 93\\), so \\(93\\) m²."
      },
      {
        "text": "Line \\(2\\) \\((6 × 5 = 30)\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((6 × 5 = 30)\\). Took \\(30\\) to be the pond's area with the half left out, but Line \\(2\\) is only base × height; Line \\(3\\) then halves it, \\(30 ÷ 2 = 15\\).",
        "misconceptionId": "G6-TRIHALF:d17-B"
      },
      {
        "text": "Line \\(3\\) (pond = \\(30 ÷ 2 = 15\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (pond = \\(30 ÷ 2 = 15\\)). Believed a triangle covers its whole base × height, \\(30\\), so the halving looked wrong; a triangle is half of that rectangle, \\(15\\).",
        "misconceptionId": "G6-LINEJUDGE:d17-C"
      },
      {
        "text": "Line \\(1\\) (garden = \\(12 × 9 = 108\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (garden = \\(12 × 9 = 108\\)). Expected the garden's perimeter, \\(12 + 9 = 21\\) and \\(2 × 21 = 42\\), in place of its area; the garden covers \\(12 × 9 = 108\\), so Line \\(1\\) is right.",
        "misconceptionId": "G6-AREAPERIM:d17-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d17-B",
        "description": "Chose Line \\(2\\) \\((6 × 5 = 30)\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took \\(30\\) to be the pond's area with the half left out, but Line \\(2\\) is only base × height; Line \\(3\\) then halves it, \\(30 ÷ 2 = 15\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d17-C",
        "description": "Chose Line \\(3\\) (pond = \\(30 ÷ 2 = 15\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Believed a triangle covers its whole base × height, \\(30\\), so the halving looked wrong; a triangle is half of that rectangle, \\(15\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d17-D",
        "description": "Chose Line \\(1\\) (garden = \\(12 × 9 = 108\\))",
        "rootCause": "Area and Perimeter Confused — Expected the garden's perimeter, \\(12 + 9 = 21\\) and \\(2 × 21 = 42\\), in place of its area; the garden covers \\(12 × 9 = 108\\), so Line \\(1\\) is right.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "tier": "H",
    "question": "A cube's net has a \\(20\\) cm long row of four squares. Find its total area.",
    "options": [
      {
        "text": "a total of \\(125\\) cm²",
        "correct": false,
        "feedback": "Chose a total of \\(125\\) cm². Counted the net's area with \\(5\\) faces, \\(5 × 25 = 125\\), but a cube's net has six squares: \\(6 × 25 = 150\\), so \\(150\\) cm².",
        "misconceptionId": "G6-VIEWNET:d18-A"
      },
      {
        "text": "a total of \\(100\\) cm²",
        "correct": false,
        "feedback": "Chose a total of \\(100\\) cm². Worked out only the row of four squares, \\(20 × 5 = 100\\), and left out the two squares that fold up as the top and bottom; \\(100 + 25 + 25 = 150\\), so \\(150\\) cm².",
        "misconceptionId": "G6-VIEWNET:d18-B"
      },
      {
        "text": "a total of \\(150\\) cm²",
        "correct": true,
        "feedback": "Correct. Four squares in a \\(20\\) cm row give a side of \\(20 ÷ 4 = 5\\), so \\(5\\) cm; each face is \\(5 × 5 = 25\\), so \\(25\\) cm², and a cube's net has six faces: \\(6 × 25 = 150\\), so \\(150\\) cm²."
      },
      {
        "text": "a total of \\(30\\) cm²",
        "correct": false,
        "feedback": "Chose a total of \\(30\\) cm². Multiplied the number of faces by the side, \\(6 × 5 = 30\\), instead of by a face's area; each face is \\(5 × 5 = 25\\), and \\(6 × 25 = 150\\), so \\(150\\) cm².",
        "misconceptionId": "G6-WRONGOP:d18-D"
      }
    ],
    "backward": "6Gs4, nets of 3D shapes, from earlier years, gives the six squares of a cube's net; the area of a net is new in this chapter; no Stage 6 source covers surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VIEWNET:d18-A",
        "description": "Chose a total of \\(125\\) cm²",
        "rootCause": "View or Net Misread (3D Shapes) — Counted the net's area with \\(5\\) faces, \\(5 × 25 = 125\\), but a cube's net has six squares: \\(6 × 25 = 150\\), so \\(150\\) cm².",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-VIEWNET:d18-B",
        "description": "Chose a total of \\(100\\) cm²",
        "rootCause": "View or Net Misread (3D Shapes) — Worked out only the row of four squares, \\(20 × 5 = 100\\), and left out the two squares that fold up as the top and bottom; \\(100 + 25 + 25 = 150\\), so \\(150\\) cm².",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-WRONGOP:d18-D",
        "description": "Chose a total of \\(30\\) cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the number of faces by the side, \\(6 × 5 = 30\\), instead of by a face's area; each face is \\(5 × 5 = 25\\), and \\(6 × 25 = 150\\), so \\(150\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "tier": "H",
    "question": "Find the difference, in m², between \\(0.1\\) ha and a square field of side \\(25\\) m.",
    "options": [
      {
        "text": "\\(525\\) m²",
        "correct": false,
        "feedback": "Chose \\(525\\) m². Took \\(0.1\\) ha as \\(100\\) m², using \\(1\\,000\\) m² for a hectare, then \\(625 − 100 = 525\\). \\(0.1 × 10\\,000 = 1\\,000\\), so \\(1\\,000\\) m², and \\(1\\,000 − 625 = 375\\), so \\(375\\) m².",
        "misconceptionId": "G6-AREAUNIT:d19-A"
      },
      {
        "text": "\\(615\\) m²",
        "correct": false,
        "feedback": "Chose \\(615\\) m². Took \\(0.1\\) ha as \\(10\\) m², using \\(100\\) m² for a hectare, then \\(625 − 10 = 615\\). \\(0.1 × 10\\,000 = 1\\,000\\), so \\(1\\,000\\) m², and \\(1\\,000 − 625 = 375\\), so \\(375\\) m².",
        "misconceptionId": "G6-AREAUNIT:d19-B"
      },
      {
        "text": "\\(900\\) m²",
        "correct": false,
        "feedback": "Chose \\(900\\) m². Used the field's perimeter, \\(4 × 25 = 100\\), as its area, then \\(1\\,000 − 100 = 900\\). The field is \\(25 × 25 = 625\\), so \\(625\\) m², and \\(1\\,000 − 625 = 375\\), so \\(375\\) m².",
        "misconceptionId": "G6-AREAPERIM:d19-C"
      },
      {
        "text": "\\(375\\) m²",
        "correct": true,
        "feedback": "Correct. \\(1\\) ha = \\(10\\,000\\) m², and \\(0.1 × 10\\,000 = 1\\,000\\), so \\(0.1\\) ha is \\(1\\,000\\) m². \\(25 × 25 = 625\\), so the field is \\(625\\) m². \\(1\\,000 − 625 = 375\\), so \\(375\\) m²."
      }
    ],
    "backward": "Chapter 10 of this grade for the square; new in this chapter; no Stage 6 source covers hectares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d19-A",
        "description": "Chose \\(525\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(0.1\\) ha as \\(100\\) m², using \\(1\\,000\\) m² for a hectare, then \\(625 − 100 = 525\\).",
        "remediation": "\\(0.1 × 10\\,000 = 1\\,000\\), so \\(1\\,000\\) m², and \\(1\\,000 − 625 = 375\\), so \\(375\\) m²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d19-B",
        "description": "Chose \\(615\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(0.1\\) ha as \\(10\\) m², using \\(100\\) m² for a hectare, then \\(625 − 10 = 615\\).",
        "remediation": "\\(0.1 × 10\\,000 = 1\\,000\\), so \\(1\\,000\\) m², and \\(1\\,000 − 625 = 375\\), so \\(375\\) m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d19-C",
        "description": "Chose \\(900\\) m²",
        "rootCause": "Area and Perimeter Confused — Used the field's perimeter, \\(4 × 25 = 100\\), as its area, then \\(1\\,000 − 100 = 900\\).",
        "remediation": "The field is \\(25 × 25 = 625\\), so \\(625\\) m², and \\(1\\,000 − 625 = 375\\), so \\(375\\) m²."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "tier": "H",
    "question": "A \\(3\\) cm cube is glued on a \\(5\\) cm cube. Find the solid's surface area.",
    "options": [
      {
        "text": "\\(204\\) cm²",
        "correct": false,
        "feedback": "Chose \\(204\\) cm². Added the two cubes' surface areas, \\(150 + 54 = 204\\), counting the faces where they touch; those faces are inside the solid, so \\(2 × 9 = 18\\) and \\(204 − 18 = 186\\).",
        "misconceptionId": "G6-VOLSA:d20-A"
      },
      {
        "text": "\\(186\\) cm²",
        "correct": true,
        "feedback": "Correct. The big cube is \\(6 × 25 = 150\\) and the small one \\(6 × 9 = 54\\), so \\(150 + 54 = 204\\). Where they touch, \\(9\\) cm² is hidden on each cube, \\(2 × 9 = 18\\), and \\(204 − 18 = 186\\), so \\(186\\) cm²."
      },
      {
        "text": "\\(195\\) cm²",
        "correct": false,
        "feedback": "Chose \\(195\\) cm². Took away the small cube's base only, \\(204 − 9 = 195\\); the \\(3\\) cm by \\(3\\) cm patch it covers on the big cube's top is hidden too, so \\(195 − 9 = 186\\).",
        "misconceptionId": "G6-COMPOUND:d20-C"
      },
      {
        "text": "\\(170\\) cm²",
        "correct": false,
        "feedback": "Chose \\(170\\) cm². Removed the big cube's whole top as well as the small cube's base, \\(25 + 9 = 34\\) and \\(204 − 34 = 170\\); only a \\(3\\) cm by \\(3\\) cm part of the big top is covered, so \\(204 − 18 = 186\\).",
        "misconceptionId": "G6-INCOMPLETE:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:d20-A",
        "description": "Chose \\(204\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Added the two cubes' surface areas, \\(150 + 54 = 204\\), counting the faces where they touch; those faces are inside the solid, so \\(2 × 9 = 18\\) and \\(204 − 18 = 186\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-COMPOUND:d20-C",
        "description": "Chose \\(195\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away the small cube's base only, \\(204 − 9 = 195\\); the \\(3\\) cm by \\(3\\) cm patch it covers on the big cube's top is hidden too, so \\(195 − 9 = 186\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-D",
        "description": "Chose \\(170\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Removed the big cube's whole top as well as the small cube's base, \\(25 + 9 = 34\\) and \\(204 − 34 = 170\\); only a \\(3\\) cm by \\(3\\) cm part of the big top is covered, so \\(204 − 18 = 186\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Using \\(1\\) \\(m = 100\\) cm, find the area in cm² of a \\(5\\) m by \\(1\\) m corridor.",
    "options": [
      {
        "text": "\\(500\\) cm²",
        "correct": false,
        "feedback": "Chose \\(500\\) cm². Found \\(5\\) m², then multiplied by the \\(100\\) given in the question, which is the factor for one length, not for an area. \\(100 × 100 = 10\\,000\\) and \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:r1-A"
      },
      {
        "text": "\\(60\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(60\\,000\\) cm². Added the two sides, \\(5 + 1 = 6\\), as if that were the area \\(6\\) m², then \\(6 × 10\\,000 = 60\\,000\\). The area is \\(5 × 1 = 5\\), so \\(5\\) m², and \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) cm².",
        "misconceptionId": "G6-AREAPERIM:r1-B"
      },
      {
        "text": "\\(50\\,000\\) cm²",
        "correct": true,
        "feedback": "Correct. The sides are \\(5 × 100 = 500\\), so \\(500\\) cm, and \\(1 × 100 = 100\\), so \\(100\\) cm. \\(500 × 100 = 50\\,000\\), so \\(50\\,000\\) cm²."
      },
      {
        "text": "\\(5\\) cm²",
        "correct": false,
        "feedback": "Chose \\(5\\) cm². Found \\(5\\) m² and then wrote cm² beside the same \\(5\\), so only the unit changed. \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing m² to cm² when the printed length factor \\(100\\) is a trap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:r1-A",
        "description": "Chose \\(500\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Found \\(5\\) m², then multiplied by the \\(100\\) given in the question, which is the factor for one length, not for an area.",
        "remediation": "\\(100 × 100 = 10\\,000\\) and \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r1-B",
        "description": "Chose \\(60\\,000\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the two sides, \\(5 + 1 = 6\\), as if that were the area \\(6\\) m², then \\(6 × 10\\,000 = 60\\,000\\).",
        "remediation": "The area is \\(5 × 1 = 5\\), so \\(5\\) m², and \\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r1-D",
        "description": "Chose \\(5\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Found \\(5\\) m² and then wrote cm² beside the same \\(5\\), so only the unit changed.",
        "remediation": "\\(5 × 10\\,000 = 50\\,000\\), so \\(50\\,000\\) cm²."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "Find the total wall area of a room \\(8\\) m long, \\(5\\) m wide and \\(3\\) m high.",
    "options": [
      {
        "text": "\\(96\\) m²",
        "correct": false,
        "feedback": "Chose \\(96\\) m². Took all four walls as \\(8\\) m wide, \\(4 × 24 = 96\\); two of the walls are \\(5\\) m wide, \\(2 × 15 = 30\\), and \\(48 + 30 = 78\\).",
        "misconceptionId": "G6-FACECOUNT:r2-A"
      },
      {
        "text": "\\(64\\) m²",
        "correct": false,
        "feedback": "Chose \\(64\\) m². Added the lengths of the twelve edges, \\(8 + 5 + 3 = 16\\) and \\(4 × 16 = 64\\), which is a length; the walls are \\(48 + 30 = 78\\).",
        "misconceptionId": "G6-AREAPERIM:r2-B"
      },
      {
        "text": "\\(158\\) m²",
        "correct": false,
        "feedback": "Chose \\(158\\) m². Included the floor and the ceiling as well, \\(40 + 24 + 15 = 79\\) and \\(2 × 79 = 158\\); only the walls are asked, \\(158 − 80 = 78\\).",
        "misconceptionId": "G6-FACECOUNT:r2-C"
      },
      {
        "text": "\\(78\\) m²",
        "correct": true,
        "feedback": "Correct. The long walls are \\(8 × 3 = 24\\) each, \\(2 × 24 = 48\\), and the short walls are \\(5 × 3 = 15\\) each, \\(2 × 15 = 30\\); \\(48 + 30 = 78\\), so \\(78\\) m²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of metal for a tank with no lid; no Stage 6 source covers surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:r2-A",
        "description": "Chose \\(96\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took all four walls as \\(8\\) m wide, \\(4 × 24 = 96\\); two of the walls are \\(5\\) m wide, \\(2 × 15 = 30\\), and \\(48 + 30 = 78\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r2-B",
        "description": "Chose \\(64\\) m²",
        "rootCause": "Area and Perimeter Confused — Added the lengths of the twelve edges, \\(8 + 5 + 3 = 16\\) and \\(4 × 16 = 64\\), which is a length; the walls are \\(48 + 30 = 78\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-FACECOUNT:r2-C",
        "description": "Chose \\(158\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Included the floor and the ceiling as well, \\(40 + 24 + 15 = 79\\) and \\(2 × 79 = 158\\); only the walls are asked, \\(158 − 80 = 78\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "Two sides of a square tile add up to \\(8\\) cm. Find the tile's area.",
    "options": [
      {
        "text": "\\(16\\) cm²",
        "correct": true,
        "feedback": "Correct. Each side is \\(8 ÷ 2 = 4\\), so the area is \\(4 × 4 = 16\\), so \\(16\\) cm²."
      },
      {
        "text": "\\(4\\) cm²",
        "correct": false,
        "feedback": "Chose \\(4\\) cm². Divided by \\(4\\) as if \\(8\\) cm were the whole perimeter, \\(8 ÷ 4 = 2\\) and \\(2 × 2 = 4\\), but only two sides make \\(8\\) cm. \\(8 ÷ 2 = 4\\) and \\(4 × 4 = 16\\), so \\(16\\) cm².",
        "misconceptionId": "G6-AREAPERIM:r3-B"
      },
      {
        "text": "\\(8\\) cm²",
        "correct": false,
        "feedback": "Chose \\(8\\) cm². Found the side, \\(8 ÷ 2 = 4\\), then added it to itself, \\(4 + 4 = 8\\), instead of multiplying side by side. \\(4 × 4 = 16\\), so \\(16\\) cm².",
        "misconceptionId": "G6-OPSWAP:r3-C"
      },
      {
        "text": "\\(64\\) cm²",
        "correct": false,
        "feedback": "Chose \\(64\\) cm². Used the \\(8\\) cm as one side, \\(8 × 8 = 64\\), but \\(8\\) cm is two sides together. \\(8 ÷ 2 = 4\\) and \\(4 × 4 = 16\\), so \\(16\\) cm².",
        "misconceptionId": "G6-AREAPERIM:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a square's area from the length of its fence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:r3-B",
        "description": "Chose \\(4\\) cm²",
        "rootCause": "Area and Perimeter Confused — Divided by \\(4\\) as if \\(8\\) cm were the whole perimeter, \\(8 ÷ 4 = 2\\) and \\(2 × 2 = 4\\), but only two sides make \\(8\\) cm.",
        "remediation": "\\(8 ÷ 2 = 4\\) and \\(4 × 4 = 16\\), so \\(16\\) cm²."
      },
      {
        "misconceptionId": "G6-OPSWAP:r3-C",
        "description": "Chose \\(8\\) cm²",
        "rootCause": "Wrong Operation Substituted — Found the side, \\(8 ÷ 2 = 4\\), then added it to itself, \\(4 + 4 = 8\\), instead of multiplying side by side.",
        "remediation": "\\(4 × 4 = 16\\), so \\(16\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r3-D",
        "description": "Chose \\(64\\) cm²",
        "rootCause": "Area and Perimeter Confused — Used the \\(8\\) cm as one side, \\(8 × 8 = 64\\), but \\(8\\) cm is two sides together.",
        "remediation": "\\(8 ÷ 2 = 4\\) and \\(4 × 4 = 16\\), so \\(16\\) cm²."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A sweet box has \\(4\\) faces, all triangles. How many edges does it have?",
    "options": [
      {
        "text": "\\(12\\) edges",
        "correct": false,
        "feedback": "Chose \\(12\\) edges. Counted the \\(3\\) edges of each face separately, \\(4 × 3 = 12\\), but every edge is shared by \\(2\\) faces, so each was counted twice: \\(12 ÷ 2 = 6\\).",
        "misconceptionId": "G6-FACECOUNT:r4-A"
      },
      {
        "text": "\\(6\\) edges",
        "correct": true,
        "feedback": "Correct. Four triangular faces make a triangular-based pyramid. Its base has \\(3\\) edges, and \\(3\\) more rise from its corners to the top point: \\(3 + 3 = 6\\), so \\(6\\) edges."
      },
      {
        "text": "\\(8\\) edges",
        "correct": false,
        "feedback": "Chose \\(8\\) edges. Gave the box a square-based pyramid's count, as if every pyramid had \\(8\\) edges; this one has a triangle base, with \\(3\\) edges round it, not \\(4\\).",
        "misconceptionId": "G6-SOLIDPARTS:r4-C"
      },
      {
        "text": "\\(4\\) edges",
        "correct": false,
        "feedback": "Chose \\(4\\) edges. Copied the number of faces as the number of edges: the box has \\(4\\) faces and \\(4\\) corners, but its base alone has \\(3\\) edges and \\(3\\) more rise to the top.",
        "misconceptionId": "G6-SOLIDPARTS:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the edges of a square-based pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:r4-A",
        "description": "Chose \\(12\\) edges",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted the \\(3\\) edges of each face separately, \\(4 × 3 = 12\\), but every edge is shared by \\(2\\) faces, so each was counted twice: \\(12 ÷ 2 = 6\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:r4-C",
        "description": "Chose \\(8\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Gave the box a square-based pyramid's count, as if every pyramid had \\(8\\) edges; this one has a triangle base, with \\(3\\) edges round it, not \\(4\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:r4-D",
        "description": "Chose \\(4\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Copied the number of faces as the number of edges: the box has \\(4\\) faces and \\(4\\) corners, but its base alone has \\(3\\) edges and \\(3\\) more rise to the top.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "A rug of area \\(60\\,000\\) cm² is \\(2\\) m wide. How long is it in m?",
    "options": [
      {
        "text": "a length of \\(30\\) m",
        "correct": false,
        "feedback": "Chose a length of \\(30\\) m. Took \\(1\\) m² as \\(1\\,000\\) cm², \\(60\\,000 ÷ 1\\,000 = 60\\), so \\(60\\) m², and \\(60 ÷ 2 = 30\\); but \\(1\\) m² is \\(10\\,000\\) cm², so the rug is \\(6\\) m² and \\(6 ÷ 2 = 3\\), so \\(3\\) m.",
        "misconceptionId": "G6-AREAUNIT:r5-A"
      },
      {
        "text": "a length of \\(12\\) m",
        "correct": false,
        "feedback": "Chose a length of \\(12\\) m. Multiplied by the width instead of dividing, \\(6 × 2 = 12\\), which works forwards, not back; the length times \\(2\\) m must give \\(6\\) m², and \\(6 ÷ 2 = 3\\), so \\(3\\) m.",
        "misconceptionId": "G6-OPSWAP:r5-B"
      },
      {
        "text": "a length of \\(6\\) m",
        "correct": false,
        "feedback": "Chose a length of \\(6\\) m. Converted the area, \\(60\\,000 ÷ 10\\,000 = 6\\), then stopped and gave the area as the length; the width still has to be divided out: \\(6 ÷ 2 = 3\\), so \\(3\\) m.",
        "misconceptionId": "G6-VOLLAYER:r5-C"
      },
      {
        "text": "a length of \\(3\\) m",
        "correct": true,
        "feedback": "Correct. \\(1\\) \\(m^{2} = 10\\,000\\) cm², so \\(60\\,000 ÷ 10\\,000 = 6\\), which is \\(6\\) m²; the rug is \\(2\\) m wide, so its length is \\(6 ÷ 2 = 3\\), which is \\(3\\) m, because \\(3 × 2 = 6\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing an area from cm² to m² and working back to a side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:r5-A",
        "description": "Chose a length of \\(30\\) m",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(1\\) m² as \\(1\\,000\\) cm², \\(60\\,000 ÷ 1\\,000 = 60\\), so \\(60\\) m², and \\(60 ÷ 2 = 30\\); but \\(1\\) m² is \\(10\\,000\\) cm², so the rug is \\(6\\) m² and \\(6 ÷ 2 = 3\\), so \\(3\\) m.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-OPSWAP:r5-B",
        "description": "Chose a length of \\(12\\) m",
        "rootCause": "Wrong Operation Substituted — Multiplied by the width instead of dividing, \\(6 × 2 = 12\\), which works forwards, not back; the length times \\(2\\) m must give \\(6\\) m², and \\(6 ÷ 2 = 3\\), so \\(3\\) m.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-VOLLAYER:r5-C",
        "description": "Chose a length of \\(6\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Converted the area, \\(60\\,000 ÷ 10\\,000 = 6\\), then stopped and gave the area as the length; the width still has to be divided out: \\(6 ÷ 2 = 3\\), so \\(3\\) m.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A \\(6\\) m wide tent end is \\(5\\) m tall, with \\(2\\) m walls. What is its area?",
    "options": [
      {
        "text": "\\(27\\) m²",
        "correct": false,
        "feedback": "Chose \\(27\\) m². Used the full \\(5\\) m as the triangle's height: \\(6 × 5 = 30\\) and \\(30 ÷ 2 = 15\\), then \\(12 + 15 = 27\\); the roof rises only \\(5 − 2 = 3\\) above the walls.",
        "misconceptionId": "G6-SLANT:r6-A"
      },
      {
        "text": "\\(21\\) m²",
        "correct": true,
        "feedback": "Correct. The walls part is a rectangle, \\(6 × 2 = 12\\). The roof is a triangle on the \\(6\\) m width, rising \\(5 − 2 = 3\\) above the walls, so \\(6 × 3 = 18\\) and \\(18 ÷ 2 = 9\\). Total \\(12 + 9 = 21\\), so \\(21\\) m²."
      },
      {
        "text": "\\(30\\) m²",
        "correct": false,
        "feedback": "Chose \\(30\\) m². Treated the whole end as a \\(6\\) m by \\(5\\) m rectangle, \\(6 × 5 = 30\\), filling in the sloping roof; only the part up to the \\(2\\) m walls is a rectangle.",
        "misconceptionId": "G6-FACECOUNT:r6-C"
      },
      {
        "text": "\\(15\\) m²",
        "correct": false,
        "feedback": "Chose \\(15\\) m². Treated the whole end as one triangle of base \\(6\\) m and height \\(5\\) m, \\(6 × 5 = 30\\) and \\(30 ÷ 2 = 15\\); the lower \\(2\\) m is a full rectangle, not part of a triangle.",
        "misconceptionId": "G6-COMPOUND:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a rectangle with triangles added on its sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SLANT:r6-A",
        "description": "Chose \\(27\\) m²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the full \\(5\\) m as the triangle's height: \\(6 × 5 = 30\\) and \\(30 ÷ 2 = 15\\), then \\(12 + 15 = 27\\); the roof rises only \\(5 − 2 = 3\\) above the walls.",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G6-FACECOUNT:r6-C",
        "description": "Chose \\(30\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Treated the whole end as a \\(6\\) m by \\(5\\) m rectangle, \\(6 × 5 = 30\\), filling in the sloping roof; only the part up to the \\(2\\) m walls is a rectangle.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-COMPOUND:r6-D",
        "description": "Chose \\(15\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Treated the whole end as one triangle of base \\(6\\) m and height \\(5\\) m, \\(6 × 5 = 30\\) and \\(30 ÷ 2 = 15\\); the lower \\(2\\) m is a full rectangle, not part of a triangle.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A \\(12\\) cm by \\(7\\) cm rectangle's diagonal makes two triangles. Which line contains the first mistake? Line \\(1\\): rectangle = \\(12 × 7 = 84\\) Line \\(2\\): \\(84 ÷ 2 = 42\\) Line \\(3\\): triangle = \\(42 ÷ 2 = 21\\) Line \\(4\\): area = \\(21\\) cm²",
    "options": [
      {
        "text": "Line \\(3\\) (triangle = \\(42 ÷ 2 = 21\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) already halved the rectangle, so each triangle is \\(42\\); Line \\(3\\) halves a second time. One triangle covers \\(84 ÷ 2 = 42\\), so \\(42\\) cm²."
      },
      {
        "text": "Line \\(2\\) \\((84 ÷ 2 = 42)\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((84 ÷ 2 = 42)\\). Expected the diagonal to make four triangles, so looked for \\(84 ÷ 4 = 21\\) at once; one diagonal makes two equal triangles, and \\(84 ÷ 2 = 42\\) is right.",
        "misconceptionId": "G6-TRIHALF:r7-B"
      },
      {
        "text": "Line \\(1\\) (rectangle = \\(12 × 7 = 84\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (rectangle = \\(12 × 7 = 84\\)). Believed a triangle's area cannot start from a rectangle's, so judged \\(12 × 7\\) out of place; each triangle is half of this rectangle, so Line \\(1\\) is the right start.",
        "misconceptionId": "G6-TRIHALF:r7-C"
      },
      {
        "text": "Line \\(4\\) (area = \\(21\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (area = \\(21\\) cm²). Expected the two triangles to be counted together, \\(2 × 21 = 42\\), and so blamed the last line; the error is the second halving, already in Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong line in a worked area with a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:r7-B",
        "description": "Chose Line \\(2\\) \\((84 ÷ 2 = 42)\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Expected the diagonal to make four triangles, so looked for \\(84 ÷ 4 = 21\\) at once; one diagonal makes two equal triangles, and \\(84 ÷ 2 = 42\\) is right.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:r7-C",
        "description": "Chose Line \\(1\\) (rectangle = \\(12 × 7 = 84\\))",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Believed a triangle's area cannot start from a rectangle's, so judged \\(12 × 7\\) out of place; each triangle is half of this rectangle, so Line \\(1\\) is the right start.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r7-D",
        "description": "Chose Line \\(4\\) (area = \\(21\\) cm²)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Expected the two triangles to be counted together, \\(2 × 21 = 42\\), and so blamed the last line; the error is the second halving, already in Line \\(3\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Each square in a cube's net has a perimeter of \\(24\\) cm. Find the net's area.",
    "options": [
      {
        "text": "a total of \\(144\\) cm²",
        "correct": false,
        "feedback": "Chose a total of \\(144\\) cm². Used each square's perimeter as its area, \\(6 × 24 = 144\\), but \\(24\\) cm is the distance round a face; the side is \\(24 ÷ 4 = 6\\), each face is \\(6 × 6 = 36\\), and \\(6 × 36 = 216\\), so \\(216\\) cm².",
        "misconceptionId": "G6-AREAPERIM:r8-A"
      },
      {
        "text": "a total of \\(36\\) cm²",
        "correct": false,
        "feedback": "Chose a total of \\(36\\) cm². Found the area of one face, \\(6 × 6 = 36\\), and stopped there; the net has six such squares: \\(6 × 36 = 216\\), so \\(216\\) cm².",
        "misconceptionId": "G6-VIEWNET:r8-B"
      },
      {
        "text": "a total of \\(216\\) cm²",
        "correct": true,
        "feedback": "Correct. Each square has side \\(24 ÷ 4 = 6\\), so \\(6\\) cm; each face is \\(6 × 6 = 36\\), so \\(36\\) cm², and a cube's net has six faces: \\(6 × 36 = 216\\), so \\(216\\) cm²."
      },
      {
        "text": "a total of \\(108\\) cm²",
        "correct": false,
        "feedback": "Chose a total of \\(108\\) cm². Counted only three faces, \\(3 × 36 = 108\\), one from each pair of opposite faces; a cube's net has six squares: \\(6 × 36 = 216\\), so \\(216\\) cm².",
        "misconceptionId": "G6-VIEWNET:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a cube's net to the side of a face and the net's total area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:r8-A",
        "description": "Chose a total of \\(144\\) cm²",
        "rootCause": "Area and Perimeter Confused — Used each square's perimeter as its area, \\(6 × 24 = 144\\), but \\(24\\) cm is the distance round a face; the side is \\(24 ÷ 4 = 6\\), each face is \\(6 × 6 = 36\\), and \\(6 × 36 = 216\\), so \\(216\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-VIEWNET:r8-B",
        "description": "Chose a total of \\(36\\) cm²",
        "rootCause": "View or Net Misread (3D Shapes) — Found the area of one face, \\(6 × 6 = 36\\), and stopped there; the net has six such squares: \\(6 × 36 = 216\\), so \\(216\\) cm².",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-VIEWNET:r8-D",
        "description": "Chose a total of \\(108\\) cm²",
        "rootCause": "View or Net Misread (3D Shapes) — Counted only three faces, \\(3 × 36 = 108\\), one from each pair of opposite faces; a cube's net has six squares: \\(6 × 36 = 216\\), so \\(216\\) cm².",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "How many mm² larger is an \\(8.5\\) cm² badge than a \\(15\\) mm by \\(30\\) mm stamp?",
    "options": [
      {
        "text": "\\(1\\,300\\) mm²",
        "correct": false,
        "feedback": "Chose \\(1\\,300\\) mm². Added the two areas, \\(850 + 450 = 1\\,300\\), where \"how many larger\" needs a subtraction. \\(850 − 450 = 400\\), so \\(400\\) mm².",
        "misconceptionId": "G6-COMPARE:r9-A"
      },
      {
        "text": "\\(400\\) mm²",
        "correct": true,
        "feedback": "Correct. \\(1\\) cm² = \\(100\\) mm², and \\(8.5 × 100 = 850\\), so the badge is \\(850\\) mm². \\(15 × 30 = 450\\), so the stamp is \\(450\\) mm². \\(850 − 450 = 400\\), so \\(400\\) mm²."
      },
      {
        "text": "\\(441.5\\) mm²",
        "correct": false,
        "feedback": "Chose \\(441.5\\) mm². Subtracted \\(8.5\\) from \\(450\\) as plain numbers, \\(450 − 8.5 = 441.5\\), with one in cm² and one in mm². \\(8.5 × 100 = 850\\), and \\(850 − 450 = 400\\), so \\(400\\) mm².",
        "misconceptionId": "G6-AREAUNIT:r9-C"
      },
      {
        "text": "\\(4\\) mm²",
        "correct": false,
        "feedback": "Chose \\(4\\) mm². Worked in cm², \\(450 ÷ 100 = 4.5\\) and \\(8.5 − 4.5 = 4\\), which is \\(4\\) cm², then wrote mm² without changing back. \\(4 × 100 = 400\\), so \\(400\\) mm².",
        "misconceptionId": "G6-AREAUNIT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the difference between two areas in different units.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r9-A",
        "description": "Chose \\(1\\,300\\) mm²",
        "rootCause": "Values Not Actually Compared — Added the two areas, \\(850 + 450 = 1\\,300\\), where \"how many larger\" needs a subtraction.",
        "remediation": "\\(850 − 450 = 400\\), so \\(400\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r9-C",
        "description": "Chose \\(441.5\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Subtracted \\(8.5\\) from \\(450\\) as plain numbers, \\(450 − 8.5 = 441.5\\), with one in cm² and one in mm².",
        "remediation": "\\(8.5 × 100 = 850\\), and \\(850 − 450 = 400\\), so \\(400\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r9-D",
        "description": "Chose \\(4\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Worked in cm², \\(450 ÷ 100 = 4.5\\) and \\(8.5 − 4.5 = 4\\), which is \\(4\\) cm², then wrote mm² without changing back.",
        "remediation": "\\(4 × 100 = 400\\), so \\(400\\) mm²."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "Meena glues two erasers, each \\(5\\) cm long, \\(3\\) cm wide and \\(1\\) cm thick, at their smallest faces. What is the surface area of the new block?",
    "options": [
      {
        "text": "\\(92\\) cm²",
        "correct": false,
        "feedback": "Chose \\(92\\) cm². Added the two erasers' surface areas, \\(46 + 46 = 92\\), keeping the two faces that are pressed together; each hidden face is \\(3 × 1 = 3\\), so \\(92 − 6 = 86\\).",
        "misconceptionId": "G6-VOLSA:r10-A"
      },
      {
        "text": "\\(62\\) cm²",
        "correct": false,
        "feedback": "Chose \\(62\\) cm². Hid the two large \\(5\\) cm by \\(3\\) cm faces instead of the smallest ones, \\(2 × 15 = 30\\) and \\(92 − 30 = 62\\); the glue joins the \\(3\\) cm by \\(1\\) cm faces, and \\(92 − 6 = 86\\).",
        "misconceptionId": "G6-WRONGOP:r10-B"
      },
      {
        "text": "\\(86\\) cm²",
        "correct": true,
        "feedback": "Correct. The erasers make a block \\(10\\) cm by \\(3\\) cm by \\(1\\) cm, with faces \\(10 × 3 = 30\\), \\(10 × 1 = 10\\) and \\(3 × 1 = 3\\): \\(30 + 10 + 3 = 43\\) and \\(2 × 43 = 86\\), so \\(86\\) cm²."
      },
      {
        "text": "\\(46\\) cm²",
        "correct": false,
        "feedback": "Chose \\(46\\) cm². Worked out one eraser only, \\(15 + 5 + 3 = 23\\) and \\(2 × 23 = 46\\); there are two erasers, and with the two joined faces hidden, \\(92 − 6 = 86\\).",
        "misconceptionId": "G6-FACECOUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the surface area of two cubes glued together; no Stage 6 source covers surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:r10-A",
        "description": "Chose \\(92\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Added the two erasers' surface areas, \\(46 + 46 = 92\\), keeping the two faces that are pressed together; each hidden face is \\(3 × 1 = 3\\), so \\(92 − 6 = 86\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-WRONGOP:r10-B",
        "description": "Chose \\(62\\) cm²",
        "rootCause": "Wrong Operation Substituted — Hid the two large \\(5\\) cm by \\(3\\) cm faces instead of the smallest ones, \\(2 × 15 = 30\\) and \\(92 − 30 = 62\\); the glue joins the \\(3\\) cm by \\(1\\) cm faces, and \\(92 − 6 = 86\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-FACECOUNT:r10-D",
        "description": "Chose \\(46\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Worked out one eraser only, \\(15 + 5 + 3 = 23\\) and \\(2 × 23 = 46\\); there are two erasers, and with the two joined faces hidden, \\(92 − 6 = 86\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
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
  title: "Perimeter, Area and Volume — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 26-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every perimeter, area and volume cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 26 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. You will also meet working back from an area or a volume to a length; finding the first mistake in a worked solution; and deciding whether a statement is true. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1560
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
