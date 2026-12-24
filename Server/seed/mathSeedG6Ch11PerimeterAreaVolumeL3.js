// Perimeter, Area and Volume — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-perimeter-area-volume-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch11PerimeterAreaVolumeL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-11-perimeter-area-volume";
const CHAPTER_NAME = "Perimeter, Area and Volume";
const LEVEL = 3;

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
    "question": "A pond covers \\(6\\) whole and \\(4\\) half squares, each \\(9\\) m². What is its area?",
    "options": [
      {
        "text": "\\(54\\) m²",
        "correct": false,
        "feedback": "Chose \\(54\\) m². Left out the \\(4\\) half squares and used only the whole ones, \\(6 × 9 = 54\\). The halves add \\(2\\) squares: \\(6 + 2 = 8\\) and \\(8 × 9 = 72\\), so \\(72\\) m².",
        "misconceptionId": "G6-HALFSQ:w1-A"
      },
      {
        "text": "\\(18\\) m²",
        "correct": false,
        "feedback": "Chose \\(18\\) m². Paired the half squares, \\(4 ÷ 2 = 2\\), and worked out only those, \\(2 × 9 = 18\\), leaving out the \\(6\\) whole squares. \\(8 × 9 = 72\\), so \\(72\\) m².",
        "misconceptionId": "G6-HALFSQ:w1-B"
      },
      {
        "text": "\\(72\\) m²",
        "correct": true,
        "feedback": "Correct. \\(4 ÷ 2 = 2\\), so the pond covers \\(6 + 2 = 8\\) squares, and \\(8 × 9 = 72\\), so \\(72\\) m²."
      },
      {
        "text": "\\(8\\) m²",
        "correct": false,
        "feedback": "Chose \\(8\\) m². Counted the squares correctly, \\(6 + 2 = 8\\), but wrote the count as the area, as if each square were \\(1\\) m². Each square is \\(9\\) m²: \\(8 × 9 = 72\\), so \\(72\\) m².",
        "misconceptionId": "G6-AREAPERIM:w1-D"
      }
    ],
    "retryHint": "First pair up the half squares, then remember how much ground each square stands for.",
    "backward": "6Ma2, counting whole and half squares, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFSQ:w1-A",
        "description": "Chose \\(54\\) m²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Left out the \\(4\\) half squares and used only the whole ones, \\(6 × 9 = 54\\).",
        "remediation": "The halves add \\(2\\) squares: \\(6 + 2 = 8\\) and \\(8 × 9 = 72\\), so \\(72\\) m²."
      },
      {
        "misconceptionId": "G6-HALFSQ:w1-B",
        "description": "Chose \\(18\\) m²",
        "rootCause": "Half Cells Counted Wrongly (Area by Counting) — Paired the half squares, \\(4 ÷ 2 = 2\\), and worked out only those, \\(2 × 9 = 18\\), leaving out the \\(6\\) whole squares.",
        "remediation": "\\(8 × 9 = 72\\), so \\(72\\) m²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w1-D",
        "description": "Chose \\(8\\) m²",
        "rootCause": "Area and Perimeter Confused — Counted the squares correctly, \\(6 + 2 = 8\\), but wrote the count as the area, as if each square were \\(1\\) m².",
        "remediation": "Each square is \\(9\\) m²: \\(8 × 9 = 72\\), so \\(72\\) m²."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A party hat is a cone. Which of these is true about it?",
    "options": [
      {
        "text": "A cone has \\(2\\) flat faces.",
        "correct": false,
        "feedback": "Chose A cone has \\(2\\) flat faces. Counted the curved face as flat: a cone's sloping side is curved, so only its round base is flat.",
        "misconceptionId": "G6-SOLIDPARTS:w2-A"
      },
      {
        "text": "A cone has \\(5\\) vertices, like a pyramid.",
        "correct": false,
        "feedback": "Chose A cone has \\(5\\) vertices, like a pyramid. Gave a cone a square-based pyramid's corners: a pyramid has \\(5\\) vertices, but a cone rises to a single point.",
        "misconceptionId": "G6-SOLIDPARTS:w2-B"
      },
      {
        "text": "A cone has \\(3\\) faces, like a cylinder.",
        "correct": false,
        "feedback": "Chose A cone has \\(3\\) faces, like a cylinder. Gave a cone a cylinder's faces: a cylinder has \\(2\\) flat ends and a curved side, but a cone has only \\(1\\) flat end and a curved side.",
        "misconceptionId": "G6-SOLIDPARTS:w2-C"
      },
      {
        "text": "A cone has one flat face, which is a circle.",
        "correct": true,
        "feedback": "Correct. A cone has one curved face and one flat face, its base, which is a circle."
      }
    ],
    "retryHint": "Count the flat faces and the curved faces of the solid separately, then test each statement.",
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:w2-A",
        "description": "Chose A cone has \\(2\\) flat faces.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the curved face as flat: a cone's sloping side is curved, so only its round base is flat.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:w2-B",
        "description": "Chose A cone has \\(5\\) vertices, like a pyramid.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Gave a cone a square-based pyramid's corners: a pyramid has \\(5\\) vertices, but a cone rises to a single point.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:w2-C",
        "description": "Chose A cone has \\(3\\) faces, like a cylinder.",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Gave a cone a cylinder's faces: a cylinder has \\(2\\) flat ends and a curved side, but a cone has only \\(1\\) flat end and a curved side.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Write \\(2.7\\) cm² in mm².",
    "options": [
      {
        "text": "\\(270\\) mm²",
        "correct": true,
        "feedback": "Correct. \\(1\\) cm² = \\(100\\) mm², a square \\(10\\) mm by \\(10\\) mm. Then \\(2.7 × 100 = 270\\), so \\(270\\) mm²."
      },
      {
        "text": "\\(27\\) mm²",
        "correct": false,
        "feedback": "Chose \\(27\\) mm². Moved the decimal point one place, as for a length in cm, which multiplies by \\(10\\) only. \\(1\\) cm² = \\(100\\) mm², and \\(2.7 × 100 = 270\\), so \\(270\\) mm².",
        "misconceptionId": "G6-AREAUNIT:w3-B"
      },
      {
        "text": "\\(207\\) mm²",
        "correct": false,
        "feedback": "Chose \\(207\\) mm². Changed \\(2\\) cm² to \\(200\\) mm² and kept the \\(7\\) after the point as \\(7\\) mm². The \\(0.7\\) cm² is \\(70\\) mm², and \\(200 + 70 = 270\\), so \\(270\\) mm².",
        "misconceptionId": "G6-AREAUNIT:w3-C"
      },
      {
        "text": "\\(2\\,700\\) mm²",
        "correct": false,
        "feedback": "Chose \\(2\\,700\\) mm². Multiplied \\(2.7\\) by \\(1\\,000\\), the factor of \\(1\\) \\(m = 1\\,000\\) mm. \\(1\\) cm² = \\(100\\) mm², and \\(2.7 × 100 = 270\\), so \\(270\\) mm².",
        "misconceptionId": "G6-AREAUNIT:w3-D"
      }
    ],
    "retryHint": "Split \\(2.7\\) cm² into \\(2\\) cm² and \\(0.7\\) cm², change each part to mm² with the same factor, then add.",
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:w3-B",
        "description": "Chose \\(27\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Moved the decimal point one place, as for a length in cm, which multiplies by \\(10\\) only.",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(2.7 × 100 = 270\\), so \\(270\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:w3-C",
        "description": "Chose \\(207\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Changed \\(2\\) cm² to \\(200\\) mm² and kept the \\(7\\) after the point as \\(7\\) mm².",
        "remediation": "The \\(0.7\\) cm² is \\(70\\) mm², and \\(200 + 70 = 270\\), so \\(270\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:w3-D",
        "description": "Chose \\(2\\,700\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied \\(2.7\\) by \\(1\\,000\\), the factor of \\(1\\) \\(m = 1\\,000\\) mm.",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(2.7 × 100 = 270\\), so \\(270\\) mm²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A cube of side \\(9\\) cm is painted on every face. Find the total area painted.",
    "options": [
      {
        "text": "\\(54\\) cm²",
        "correct": false,
        "feedback": "Chose \\(54\\) cm². Multiplied the side by \\(6\\), \\(6 × 9 = 54\\), which uses an edge instead of a face; each face is \\(9 × 9 = 81\\), and \\(6 × 81 = 486\\).",
        "misconceptionId": "G6-WRONGOP:w4-A"
      },
      {
        "text": "\\(486\\) cm²",
        "correct": true,
        "feedback": "Correct. One face is \\(9 × 9 = 81\\), and a cube has \\(6\\) faces, so \\(6 × 81 = 486\\), which is \\(486\\) cm²."
      },
      {
        "text": "\\(324\\) cm²",
        "correct": false,
        "feedback": "Chose \\(324\\) cm². Painted \\(4\\) faces, \\(4 × 81 = 324\\), and left the top and the bottom bare; every face is painted, \\(6 × 81 = 486\\).",
        "misconceptionId": "G6-FACECOUNT:w4-C"
      },
      {
        "text": "\\(729\\) cm²",
        "correct": false,
        "feedback": "Chose \\(729\\) cm². Worked out the volume, \\(81 × 9 = 729\\), which measures the inside; the paint covers the faces, \\(6 × 81 = 486\\).",
        "misconceptionId": "G6-VOLSA:w4-D"
      }
    ],
    "retryHint": "Find the area of one face first, then think how many faces get paint.",
    "backward": "Earlier in this chapter for the surface area of a cube from its side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w4-A",
        "description": "Chose \\(54\\) cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the side by \\(6\\), \\(6 × 9 = 54\\), which uses an edge instead of a face; each face is \\(9 × 9 = 81\\), and \\(6 × 81 = 486\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-FACECOUNT:w4-C",
        "description": "Chose \\(324\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Painted \\(4\\) faces, \\(4 × 81 = 324\\), and left the top and the bottom bare; every face is painted, \\(6 × 81 = 486\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-VOLSA:w4-D",
        "description": "Chose \\(729\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Worked out the volume, \\(81 × 9 = 729\\), which measures the inside; the paint covers the faces, \\(6 × 81 = 486\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A triangular sail of \\(26\\) m² stands \\(4\\) m high. How long is its base?",
    "options": [
      {
        "text": "\\(26\\) m",
        "correct": false,
        "feedback": "Chose \\(26\\) m. Doubled the area and halved the height as well: \\(2 × 26 = 52\\) and \\(4 ÷ 2 = 2\\), so \\(52 ÷ 2 = 26\\); one of these is enough, \\(52 ÷ 4 = 13\\).",
        "misconceptionId": "G6-TRIHALF:w5-A"
      },
      {
        "text": "\\(22\\) m",
        "correct": false,
        "feedback": "Chose \\(22\\) m. Subtracted \\(26 − 4 = 22\\), as if the area were base + height; the area is half of base × height, so \\(52 ÷ 4 = 13\\).",
        "misconceptionId": "G6-TRIHALF:w5-B"
      },
      {
        "text": "\\(13\\) m",
        "correct": true,
        "feedback": "Correct. A rectangle with the same base and height would cover \\(2 × 26 = 52\\), so the base is \\(52 ÷ 4 = 13\\), giving \\(13\\) m."
      },
      {
        "text": "\\(9\\) m",
        "correct": false,
        "feedback": "Chose \\(9\\) m. Treated \\(26\\) as a perimeter, \\(26 ÷ 2 = 13\\) and \\(13 − 4 = 9\\), as for a rectangle's missing side; \\(26\\) m² is an area, so the base is \\(52 ÷ 4 = 13\\).",
        "misconceptionId": "G6-AREAPERIM:w5-D"
      }
    ],
    "retryHint": "Ask what a rectangle with the same base and height would cover, then find its missing side.",
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:w5-A",
        "description": "Chose \\(26\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubled the area and halved the height as well: \\(2 × 26 = 52\\) and \\(4 ÷ 2 = 2\\), so \\(52 ÷ 2 = 26\\); one of these is enough, \\(52 ÷ 4 = 13\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:w5-B",
        "description": "Chose \\(22\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Subtracted \\(26 − 4 = 22\\), as if the area were base + height; the area is half of base × height, so \\(52 ÷ 4 = 13\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w5-D",
        "description": "Chose \\(9\\) m",
        "rootCause": "Area and Perimeter Confused — Treated \\(26\\) as a perimeter, \\(26 ÷ 2 = 13\\) and \\(13 − 4 = 9\\), as for a rectangle's missing side; \\(26\\) m² is an area, so the base is \\(52 ÷ 4 = 13\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "True or false: a cuboid \\(5\\) cm by \\(3\\) cm by \\(2\\) cm has surface area \\(30\\) cm².",
    "options": [
      {
        "text": "True: \\(5 × 3 × 2 = 30\\)",
        "correct": false,
        "feedback": "Chose True: \\(5 × 3 × 2 = 30\\). Worked out the volume, which is \\(30\\) cm³, instead of the area of the faces; the faces give \\(15 + 10 + 6 = 31\\) and \\(2 × 31 = 62\\), so \\(62\\) cm².",
        "misconceptionId": "G6-VOLSA:w6-A"
      },
      {
        "text": "False: its three different faces make \\(31\\) cm²",
        "correct": false,
        "feedback": "Chose False: its three different faces make \\(31\\) cm². Counted each pair of faces once, \\(15 + 10 + 6 = 31\\), but a cuboid has two of each face: \\(2 × 31 = 62\\), so \\(62\\) cm².",
        "misconceptionId": "G6-FACECOUNT:w6-B"
      },
      {
        "text": "True: its top and bottom faces make \\(30\\) cm²",
        "correct": false,
        "feedback": "Chose True: its top and bottom faces make \\(30\\) cm². Counted only the top and bottom, \\(15 + 15 = 30\\), and left out the four side faces; all six faces give \\(15 + 10 + 6 = 31\\) and \\(2 × 31 = 62\\), so \\(62\\) cm².",
        "misconceptionId": "G6-FACECOUNT:w6-C"
      },
      {
        "text": "False: its six faces make \\(62\\) cm²",
        "correct": true,
        "feedback": "Correct. The faces are \\(5 × 3 = 15\\), \\(5 × 2 = 10\\) and \\(3 × 2 = 6\\), two of each: \\(15 + 10 + 6 = 31\\) and \\(2 × 31 = 62\\), so the surface area is \\(62\\) cm², not \\(30\\) cm²."
      }
    ],
    "retryHint": "List the faces in pairs, find the area of one face from each pair, then count how many of each there are.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:w6-A",
        "description": "Chose True: \\(5 × 3 × 2 = 30\\)",
        "rootCause": "Volume and Surface Area Confused — Worked out the volume, which is \\(30\\) cm³, instead of the area of the faces; the faces give \\(15 + 10 + 6 = 31\\) and \\(2 × 31 = 62\\), so \\(62\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-FACECOUNT:w6-B",
        "description": "Chose False: its three different faces make \\(31\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted each pair of faces once, \\(15 + 10 + 6 = 31\\), but a cuboid has two of each face: \\(2 × 31 = 62\\), so \\(62\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-FACECOUNT:w6-C",
        "description": "Chose True: its top and bottom faces make \\(30\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only the top and bottom, \\(15 + 15 = 30\\), and left out the four side faces; all six faces give \\(15 + 10 + 6 = 31\\) and \\(2 × 31 = 62\\), so \\(62\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A \\(9\\) m square lawn has a triangular bed, base \\(8\\) m, \\(2\\) m high: what grass remains?",
    "options": [
      {
        "text": "\\(73\\) m²",
        "correct": true,
        "feedback": "Correct. Lawn \\(9 × 9 = 81\\); bed \\(8 × 2 = 16\\) and \\(16 ÷ 2 = 8\\); grass \\(81 − 8 = 73\\), so \\(73\\) m²."
      },
      {
        "text": "\\(65\\) m²",
        "correct": false,
        "feedback": "Chose \\(65\\) m². Took away \\(8 × 2 = 16\\), the bed before halving: \\(81 − 16 = 65\\); the bed is \\(16 ÷ 2 = 8\\), so \\(81 − 8 = 73\\).",
        "misconceptionId": "G6-TRIHALF:w7-B"
      },
      {
        "text": "\\(89\\) m²",
        "correct": false,
        "feedback": "Chose \\(89\\) m². Added the bed to the lawn, \\(81 + 8 = 89\\), though the bed takes grass away: \\(81 − 8 = 73\\).",
        "misconceptionId": "G6-COMPOUND:w7-C"
      },
      {
        "text": "\\(71\\) m²",
        "correct": false,
        "feedback": "Chose \\(71\\) m². Took away the base plus the height, \\(8 + 2 = 10\\), so \\(81 − 10 = 71\\); the bed covers \\(16 ÷ 2 = 8\\).",
        "misconceptionId": "G6-COMPOUND:w7-D"
      }
    ],
    "retryHint": "Find what the whole lawn covers, then what the bed covers, and decide whether to add or take away.",
    "backward": "6Ma3, the area of compound shapes split into rectangles, from earlier years, for taking a part away; the triangle's area is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:w7-B",
        "description": "Chose \\(65\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took away \\(8 × 2 = 16\\), the bed before halving: \\(81 − 16 = 65\\); the bed is \\(16 ÷ 2 = 8\\), so \\(81 − 8 = 73\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-COMPOUND:w7-C",
        "description": "Chose \\(89\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the bed to the lawn, \\(81 + 8 = 89\\), though the bed takes grass away: \\(81 − 8 = 73\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G6-COMPOUND:w7-D",
        "description": "Chose \\(71\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away the base plus the height, \\(8 + 2 = 10\\), so \\(81 − 10 = 71\\); the bed covers \\(16 ÷ 2 = 8\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A brick's face is \\(12\\) cm by \\(6\\) cm; it is \\(5\\) cm thick. What is its volume?",
    "options": [
      {
        "text": "\\(72\\) cm³",
        "correct": false,
        "feedback": "Chose \\(72\\) cm³. Found the face's area, \\(12 × 6 = 72\\), and used it as the volume, leaving the \\(5\\) cm thickness out; \\(72 × 5 = 360\\), so \\(360\\) cm³.",
        "misconceptionId": "G6-VOLSA:w8-A"
      },
      {
        "text": "\\(360\\) cm³",
        "correct": true,
        "feedback": "Correct. The face has area \\(12 × 6 = 72\\), so \\(72\\) cm², and the brick is \\(5\\) layers of it: \\(72 × 5 = 360\\), so the volume is \\(360\\) cm³."
      },
      {
        "text": "\\(23\\) cm³",
        "correct": false,
        "feedback": "Chose \\(23\\) cm³. Added the three edges, \\(12 + 6 + 5 = 23\\), but a volume multiplies them: \\(12 × 6 = 72\\) and \\(72 × 5 = 360\\), so \\(360\\) cm³.",
        "misconceptionId": "G6-AREAPERIM:w8-C"
      },
      {
        "text": "\\(324\\) cm³",
        "correct": false,
        "feedback": "Chose \\(324\\) cm³. Worked out the surface area, \\(72 + 60 + 30 = 162\\) and \\(2 × 162 = 324\\), which is \\(324\\) cm² of faces, not the space inside; \\(72 × 5 = 360\\), so \\(360\\) cm³.",
        "misconceptionId": "G6-VOLSA:w8-D"
      }
    ],
    "retryHint": "Find the area of the \\(12\\) cm by \\(6\\) cm face first, then think of the brick as layers \\(1\\) cm thick.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLSA:w8-A",
        "description": "Chose \\(72\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Found the face's area, \\(12 × 6 = 72\\), and used it as the volume, leaving the \\(5\\) cm thickness out; \\(72 × 5 = 360\\), so \\(360\\) cm³.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-AREAPERIM:w8-C",
        "description": "Chose \\(23\\) cm³",
        "rootCause": "Area and Perimeter Confused — Added the three edges, \\(12 + 6 + 5 = 23\\), but a volume multiplies them: \\(12 × 6 = 72\\) and \\(72 × 5 = 360\\), so \\(360\\) cm³.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-VOLSA:w8-D",
        "description": "Chose \\(324\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Worked out the surface area, \\(72 + 60 + 30 = 162\\) and \\(2 × 162 = 324\\), which is \\(324\\) cm² of faces, not the space inside; \\(72 × 5 = 360\\), so \\(360\\) cm³.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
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
    "question": "A cube has surface area \\(150\\) cm². Find the perimeter of one face.",
    "options": [
      {
        "text": "\\(25\\) cm",
        "correct": false,
        "feedback": "Chose \\(25\\) cm. Found one face's area, \\(150 ÷ 6 = 25\\), and gave that number as the perimeter, putting an area in a length unit. The side is \\(5\\) cm, since \\(5 × 5 = 25\\), and \\(4 × 5 = 20\\), so \\(20\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d1-A"
      },
      {
        "text": "\\(20\\) cm",
        "correct": true,
        "feedback": "Correct. A cube has \\(6\\) equal square faces: \\(150 ÷ 6 = 25\\), so one face is \\(25\\) cm²; \\(5 × 5 = 25\\), so a side is \\(5\\) cm; \\(4 × 5 = 20\\), so the perimeter is \\(20\\) cm."
      },
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Found the side of a face, \\(5\\) cm, and stopped; the perimeter goes round all four sides of the face. \\(4 × 5 = 20\\), so \\(20\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d1-C"
      },
      {
        "text": "\\(100\\) cm",
        "correct": false,
        "feedback": "Chose \\(100\\) cm. Took the face's area, \\(25\\), as its side and went round four times, \\(4 × 25 = 100\\). A face of \\(25\\) cm² has side \\(5\\) cm: \\(4 × 5 = 20\\), so \\(20\\) cm.",
        "misconceptionId": "G6-AREAPERIM:d1-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the surface area of a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d1-A",
        "description": "Chose \\(25\\) cm",
        "rootCause": "Area and Perimeter Confused — Found one face's area, \\(150 ÷ 6 = 25\\), and gave that number as the perimeter, putting an area in a length unit.",
        "remediation": "The side is \\(5\\) cm, since \\(5 × 5 = 25\\), and \\(4 × 5 = 20\\), so \\(20\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d1-C",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Area and Perimeter Confused — Found the side of a face, \\(5\\) cm, and stopped; the perimeter goes round all four sides of the face.",
        "remediation": "\\(4 × 5 = 20\\), so \\(20\\) cm."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d1-D",
        "description": "Chose \\(100\\) cm",
        "rootCause": "Area and Perimeter Confused — Took the face's area, \\(25\\), as its side and went round four times, \\(4 × 25 = 100\\).",
        "remediation": "A face of \\(25\\) cm² has side \\(5\\) cm: \\(4 × 5 = 20\\), so \\(20\\) cm."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A cuboid is \\(6\\) cm by \\(3\\) cm by \\(3\\) cm. How many of its faces measure \\(18\\) cm²?",
    "options": [
      {
        "text": "\\(4\\) faces",
        "correct": true,
        "feedback": "Correct. The faces come in \\(3\\) pairs: \\(6\\) cm by \\(3\\) cm, \\(6\\) cm by \\(3\\) cm and \\(3\\) cm by \\(3\\) cm. \\(6 × 3 = 18\\) and \\(3 × 3 = 9\\), so two pairs have area \\(18\\) cm²: \\(2 + 2 = 4\\) faces."
      },
      {
        "text": "\\(2\\) faces",
        "correct": false,
        "feedback": "Chose \\(2\\) faces. Stopped at the first pair: the \\(6\\) cm by \\(3\\) cm top and bottom have area \\(18\\) cm², but the front and back are also \\(6\\) cm by \\(3\\) cm, so they match too.",
        "misconceptionId": "G6-FACECOUNT:d2-B"
      },
      {
        "text": "\\(6\\) faces",
        "correct": false,
        "feedback": "Chose \\(6\\) faces. Matched faces by one edge only: every face has a \\(3\\) cm edge, but the two square ends are \\(3\\) cm by \\(3\\) cm, and \\(3 × 3 = 9\\), not \\(18\\).",
        "misconceptionId": "G6-AREAPERIM:d2-C"
      },
      {
        "text": "\\(1\\) face",
        "correct": false,
        "feedback": "Chose \\(1\\) face. Counted only the top face; a cuboid's faces come in equal pairs, and here two pairs, \\(4\\) faces, are \\(6\\) cm by \\(3\\) cm.",
        "misconceptionId": "G6-FACECOUNT:d2-D"
      }
    ],
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years, used here with the area of a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:d2-B",
        "description": "Chose \\(2\\) faces",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Stopped at the first pair: the \\(6\\) cm by \\(3\\) cm top and bottom have area \\(18\\) cm², but the front and back are also \\(6\\) cm by \\(3\\) cm, so they match too.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d2-C",
        "description": "Chose \\(6\\) faces",
        "rootCause": "Area and Perimeter Confused — Matched faces by one edge only: every face has a \\(3\\) cm edge, but the two square ends are \\(3\\) cm by \\(3\\) cm, and \\(3 × 3 = 9\\), not \\(18\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-FACECOUNT:d2-D",
        "description": "Chose \\(1\\) face",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only the top face; a cuboid's faces come in equal pairs, and here two pairs, \\(4\\) faces, are \\(6\\) cm by \\(3\\) cm.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "A square plot has perimeter \\(12\\) m. How many cm² does it cover?",
    "options": [
      {
        "text": "\\(900\\) cm²",
        "correct": false,
        "feedback": "Chose \\(900\\) cm². Found the area \\(9\\) m², then multiplied by \\(100\\), the factor for one length from m to cm. \\(1\\) \\(m^{2} = 10\\,000\\) cm², and \\(9 × 10\\,000 = 90\\,000\\), so \\(90\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d3-A"
      },
      {
        "text": "\\(9\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(9\\,000\\) cm². Found \\(9\\) m² and then took \\(1\\) m² as \\(1\\,000\\) cm², borrowing the \\(1\\,000\\) of \\(1\\) \\(m = 1\\,000\\) mm. \\(9 × 10\\,000 = 90\\,000\\), so \\(90\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d3-B"
      },
      {
        "text": "\\(30\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\,000\\) cm². Took the side, \\(12 ÷ 4 = 3\\), as the area \\(3\\) m², then \\(3 × 10\\,000 = 30\\,000\\). The area is \\(3 × 3 = 9\\), so \\(9\\) m², and \\(9 × 10\\,000 = 90\\,000\\), so \\(90\\,000\\) cm².",
        "misconceptionId": "G6-AREAPERIM:d3-C"
      },
      {
        "text": "\\(90\\,000\\) cm²",
        "correct": true,
        "feedback": "Correct. The side is \\(12 ÷ 4 = 3\\), so \\(3\\) m. The area is \\(3 × 3 = 9\\), so \\(9\\) m². \\(1\\) \\(m^{2} = 10\\,000\\) cm², and \\(9 × 10\\,000 = 90\\,000\\), so \\(90\\,000\\) cm²."
      }
    ],
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d3-A",
        "description": "Chose \\(900\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Found the area \\(9\\) m², then multiplied by \\(100\\), the factor for one length from m to cm.",
        "remediation": "\\(1\\) \\(m^{2} = 10\\,000\\) cm², and \\(9 × 10\\,000 = 90\\,000\\), so \\(90\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d3-B",
        "description": "Chose \\(9\\,000\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Found \\(9\\) m² and then took \\(1\\) m² as \\(1\\,000\\) cm², borrowing the \\(1\\,000\\) of \\(1\\) \\(m = 1\\,000\\) mm.",
        "remediation": "\\(9 × 10\\,000 = 90\\,000\\), so \\(90\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d3-C",
        "description": "Chose \\(30\\,000\\) cm²",
        "rootCause": "Area and Perimeter Confused — Took the side, \\(12 ÷ 4 = 3\\), as the area \\(3\\) m², then \\(3 × 10\\,000 = 30\\,000\\).",
        "remediation": "The area is \\(3 × 3 = 9\\), so \\(9\\) m², and \\(9 × 10\\,000 = 90\\,000\\), so \\(90\\,000\\) cm²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "How much paper covers a box with faces \\(7\\) cm by \\(5\\) cm and \\(7\\) cm by \\(2\\) cm?",
    "options": [
      {
        "text": "\\(98\\) cm²",
        "correct": false,
        "feedback": "Chose \\(98\\) cm². Doubled only the two faces given, \\(35 + 14 = 49\\) and \\(2 × 49 = 98\\); a cuboid has a third pair of faces, \\(5\\) cm by \\(2\\) cm, of \\(10\\) cm² each, so \\(98 + 20 = 118\\).",
        "misconceptionId": "G6-FACECOUNT:d4-A"
      },
      {
        "text": "\\(108\\) cm²",
        "correct": false,
        "feedback": "Chose \\(108\\) cm². Counted the two given faces twice but the third face once, \\(70 + 28 + 10 = 108\\); the \\(5\\) cm by \\(2\\) cm face has an equal opposite face too, so \\(108 + 10 = 118\\).",
        "misconceptionId": "G6-VOLLAYER:d4-B"
      },
      {
        "text": "\\(118\\) cm²",
        "correct": true,
        "feedback": "Correct. The two faces share the \\(7\\) cm edge, so the edges are \\(7\\) cm, \\(5\\) cm and \\(2\\) cm and the third face is \\(5 × 2 = 10\\). The faces \\(35\\), \\(14\\) and \\(10\\) come in pairs: \\(35 + 14 + 10 = 59\\) and \\(2 × 59 = 118\\), so \\(118\\) cm²."
      },
      {
        "text": "\\(59\\) cm²",
        "correct": false,
        "feedback": "Chose \\(59\\) cm². Added one face of each pair, \\(35 + 14 + 10 = 59\\), and stopped; every face has an equal opposite face, so \\(2 × 59 = 118\\).",
        "misconceptionId": "G6-FACECOUNT:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers surface area; the faces of a cuboid in three equal pairs are from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:d4-A",
        "description": "Chose \\(98\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Doubled only the two faces given, \\(35 + 14 = 49\\) and \\(2 × 49 = 98\\); a cuboid has a third pair of faces, \\(5\\) cm by \\(2\\) cm, of \\(10\\) cm² each, so \\(98 + 20 = 118\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-VOLLAYER:d4-B",
        "description": "Chose \\(108\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted the two given faces twice but the third face once, \\(70 + 28 + 10 = 108\\); the \\(5\\) cm by \\(2\\) cm face has an equal opposite face too, so \\(108 + 10 = 118\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-FACECOUNT:d4-D",
        "description": "Chose \\(59\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added one face of each pair, \\(35 + 14 + 10 = 59\\), and stopped; every face has an equal opposite face, so \\(2 × 59 = 118\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A square, perimeter \\(24\\) m, and a \\(7\\) m high triangle share a side: find their area.",
    "options": [
      {
        "text": "\\(78\\) m²",
        "correct": false,
        "feedback": "Chose \\(78\\) m². Added the triangle without halving it: \\(6 × 7 = 42\\) and \\(36 + 42 = 78\\); the triangle is \\(42 ÷ 2 = 21\\), so \\(36 + 21 = 57\\).",
        "misconceptionId": "G6-TRIHALF:d5-A"
      },
      {
        "text": "\\(45\\) m²",
        "correct": false,
        "feedback": "Chose \\(45\\) m². Used the perimeter as the square's area, \\(24 + 21 = 45\\); the perimeter gives the side, \\(24 ÷ 4 = 6\\), and the square covers \\(6 × 6 = 36\\).",
        "misconceptionId": "G6-AREAPERIM:d5-B"
      },
      {
        "text": "\\(57\\) m²",
        "correct": true,
        "feedback": "Correct. Each side is \\(24 ÷ 4 = 6\\), so the square covers \\(6 × 6 = 36\\). The triangle stands on a whole \\(6\\) m side: \\(6 × 7 = 42\\) and \\(42 ÷ 2 = 21\\). Total \\(36 + 21 = 57\\), so \\(57\\) m²."
      },
      {
        "text": "\\(49\\) m²",
        "correct": false,
        "feedback": "Chose \\(49\\) m². Counted the triangle as its base plus its height, \\(6 + 7 = 13\\), so \\(36 + 13 = 49\\); the triangle covers \\(42 ÷ 2 = 21\\).",
        "misconceptionId": "G6-COUNT:d5-D"
      }
    ],
    "backward": "6Ma1, a side of a square from its perimeter, from earlier years; the triangle's area is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d5-A",
        "description": "Chose \\(78\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the triangle without halving it: \\(6 × 7 = 42\\) and \\(36 + 42 = 78\\); the triangle is \\(42 ÷ 2 = 21\\), so \\(36 + 21 = 57\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d5-B",
        "description": "Chose \\(45\\) m²",
        "rootCause": "Area and Perimeter Confused — Used the perimeter as the square's area, \\(24 + 21 = 45\\); the perimeter gives the side, \\(24 ÷ 4 = 6\\), and the square covers \\(6 × 6 = 36\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-COUNT:d5-D",
        "description": "Chose \\(49\\) m²",
        "rootCause": "Counting Off-By-One — Counted the triangle as its base plus its height, \\(6 + 7 = 13\\), so \\(36 + 13 = 49\\); the triangle covers \\(42 ÷ 2 = 21\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many cm² is a \\(4\\) m by \\(3\\) m mat less a \\(2\\) m square corner?",
    "options": [
      {
        "text": "\\(80\\,000\\) cm²",
        "correct": true,
        "feedback": "Correct. The whole mat is \\(4 × 3 = 12\\) and the corner is \\(2 × 2 = 4\\), so \\(12 − 4 = 8\\), which is \\(8\\) m²; \\(1\\) \\(m^{2} = 10\\,000\\) cm², and \\(8 × 10\\,000 = 80\\,000\\), so \\(80\\,000\\) cm²."
      },
      {
        "text": "\\(8\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(8\\,000\\) cm². Took \\(1\\) m² as \\(1\\,000\\) cm², \\(8 × 1\\,000 = 8\\,000\\), but \\(100 × 100 = 10\\,000\\), so \\(8 × 10\\,000 = 80\\,000\\) and the mat is \\(80\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d6-B"
      },
      {
        "text": "\\(800\\) cm²",
        "correct": false,
        "feedback": "Chose \\(800\\) cm². Converted the area with the length factor in the second step, \\(8 × 100 = 800\\), but \\(1\\) m² is \\(100\\) cm by \\(100\\) cm, which is \\(10\\,000\\) cm²: \\(8 × 10\\,000 = 80\\,000\\), so \\(80\\,000\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d6-C"
      },
      {
        "text": "\\(20\\,000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(20\\,000\\) cm². Took \\(2\\) m off both sides of the mat, \\(4 − 2 = 2\\) and \\(3 − 2 = 1\\), which leaves only the small rectangle beside the cut, \\(2 × 1 = 2\\); the cut removes \\(4\\) m² from \\(12\\) m², leaving \\(8\\) m², which is \\(80\\,000\\) cm².",
        "misconceptionId": "G6-INCOMPLETE:d6-D"
      }
    ],
    "backward": "6Ma3, the area of a compound shape split into rectangles, from earlier years; 6Ml2, converting metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d6-B",
        "description": "Chose \\(8\\,000\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(1\\) m² as \\(1\\,000\\) cm², \\(8 × 1\\,000 = 8\\,000\\), but \\(100 × 100 = 10\\,000\\), so \\(8 × 10\\,000 = 80\\,000\\) and the mat is \\(80\\,000\\) cm².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d6-C",
        "description": "Chose \\(800\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Converted the area with the length factor in the second step, \\(8 × 100 = 800\\), but \\(1\\) m² is \\(100\\) cm by \\(100\\) cm, which is \\(10\\,000\\) cm²: \\(8 × 10\\,000 = 80\\,000\\), so \\(80\\,000\\) cm².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-D",
        "description": "Chose \\(20\\,000\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(2\\) m off both sides of the mat, \\(4 − 2 = 2\\) and \\(3 − 2 = 1\\), which leaves only the small rectangle beside the cut, \\(2 × 1 = 2\\); the cut removes \\(4\\) m² from \\(12\\) m², leaving \\(8\\) m², which is \\(80\\,000\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "A \\(10\\) cm by \\(8\\) cm cuboid frame uses \\(96\\) cm of wire. How tall is it?",
    "options": [
      {
        "text": "\\(3\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm. Shared the \\(24\\) cm left for the heights among \\(8\\), the number of vertices, \\(24 ÷ 8 = 3\\), but a cuboid has only \\(4\\) upright edges. \\(24 ÷ 4 = 6\\), so \\(6\\) cm.",
        "misconceptionId": "G6-SOLIDPARTS:d7-A"
      },
      {
        "text": "\\(6\\) cm",
        "correct": true,
        "feedback": "Correct. A cuboid has \\(12\\) edges, \\(4\\) of each length: \\(96 ÷ 4 = 24\\), so one length, one width and one height make \\(24\\) cm; \\(24 − 10 = 14\\) and \\(14 − 8 = 6\\), so the height is \\(6\\) cm."
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Took the four lengths and four widths away, \\(96 − 40 − 32 = 24\\), and stopped; \\(24\\) cm is all four heights together. \\(24 ÷ 4 = 6\\), so \\(6\\) cm.",
        "misconceptionId": "G6-COMPOUND:d7-C"
      },
      {
        "text": "\\(30\\) cm",
        "correct": false,
        "feedback": "Chose \\(30\\) cm. Used only \\(2\\) edges of each length, as round a rectangle, \\(96 − 20 − 16 = 60\\) and \\(60 ÷ 2 = 30\\). A cuboid frame has \\(4\\) of each: \\(96 − 40 − 32 = 24\\) and \\(24 ÷ 4 = 6\\), so \\(6\\) cm.",
        "misconceptionId": "G6-INCOMPLETE:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the total edge length of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:d7-A",
        "description": "Chose \\(3\\) cm",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Shared the \\(24\\) cm left for the heights among \\(8\\), the number of vertices, \\(24 ÷ 8 = 3\\), but a cuboid has only \\(4\\) upright edges.",
        "remediation": "\\(24 ÷ 4 = 6\\), so \\(6\\) cm."
      },
      {
        "misconceptionId": "G6-COMPOUND:d7-C",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took the four lengths and four widths away, \\(96 − 40 − 32 = 24\\), and stopped; \\(24\\) cm is all four heights together.",
        "remediation": "\\(24 ÷ 4 = 6\\), so \\(6\\) cm."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d7-D",
        "description": "Chose \\(30\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only \\(2\\) edges of each length, as round a rectangle, \\(96 − 20 − 16 = 60\\) and \\(60 ÷ 2 = 30\\).",
        "remediation": "A cuboid frame has \\(4\\) of each: \\(96 − 40 − 32 = 24\\) and \\(24 ÷ 4 = 6\\), so \\(6\\) cm."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Squares of side \\(2\\) cm form a \\(28\\) cm² plan. Can it fold into a cube?",
    "options": [
      {
        "text": "Yes: \\(6\\) squares of \\(4\\) cm² fit inside \\(28\\) cm².",
        "correct": false,
        "feedback": "Chose Yes: \\(6\\) squares of \\(4\\) cm² fit inside \\(28\\) cm². Checked only that \\(6 × 4 = 24\\) is less than \\(28\\); the plan uses all \\(28\\) cm², so it has \\(28 ÷ 4 = 7\\) squares, not \\(6\\).",
        "misconceptionId": "G6-INCOMPLETE:d8-A"
      },
      {
        "text": "No: it has \\(14\\) squares, but a cube has \\(6\\) faces.",
        "correct": false,
        "feedback": "Chose No: it has \\(14\\) squares, but a cube has \\(6\\) faces. Divided by \\(2\\), the side of each square, not by its area: \\(28 ÷ 2 = 14\\). But \\(2 × 2 = 4\\), so each square is \\(4\\) cm², and \\(28 ÷ 4 = 7\\).",
        "misconceptionId": "G6-FACECOUNT:d8-B"
      },
      {
        "text": "Yes: \\(7\\) squares fold to a cube, with one square overlapping.",
        "correct": false,
        "feedback": "Chose Yes: \\(7\\) squares fold to a cube, with one square overlapping. Accepted a net with \\(7\\) squares: folding leaves one square with no face of its own, so \\(7\\) squares are never a cube's net.",
        "misconceptionId": "G6-ALWAYSTRUE:d8-C"
      },
      {
        "text": "No: it has \\(7\\) squares, but a cube has \\(6\\) faces.",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 = 4\\), so each square is \\(4\\) cm², and \\(28 ÷ 4 = 7\\), so the plan has \\(7\\) squares. A cube has \\(6\\) faces and its net has exactly \\(6\\) squares, so \\(7\\) squares cannot fold into a cube."
      }
    ],
    "backward": "6Gs4, representing 3D shapes in 2D, including nets, from earlier years; new in this chapter; no Stage 6 source covers the area of a net.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d8-A",
        "description": "Chose Yes: \\(6\\) squares of \\(4\\) cm² fit inside \\(28\\) cm².",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only that \\(6 × 4 = 24\\) is less than \\(28\\); the plan uses all \\(28\\) cm², so it has \\(28 ÷ 4 = 7\\) squares, not \\(6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FACECOUNT:d8-B",
        "description": "Chose No: it has \\(14\\) squares, but a cube has \\(6\\) faces.",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Divided by \\(2\\), the side of each square, not by its area: \\(28 ÷ 2 = 14\\).",
        "remediation": "But \\(2 × 2 = 4\\), so each square is \\(4\\) cm², and \\(28 ÷ 4 = 7\\)."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:d8-C",
        "description": "Chose Yes: \\(7\\) squares fold to a cube, with one square overlapping.",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted a net with \\(7\\) squares: folding leaves one square with no face of its own, so \\(7\\) squares are never a cube's net.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Meena changes \\(6\\) m² to cm². Line \\(1\\): \\(1\\) \\(m = 100\\) cm Line \\(2\\): \\(1\\) \\(m^{2} = 100\\) cm² Line \\(3\\): \\(6 × 100 = 600\\) Line \\(4\\): \\(6\\) \\(m^{2} = 600\\) cm² Which line contains the first mistake?",
    "options": [
      {
        "text": "Line \\(1\\) (\\(1\\) \\(m = 100\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(1\\) \\(m = 100\\) cm). Doubted the length fact in Line \\(1\\), but \\(1\\) \\(m = 100\\) cm is true, as in Chapter 1 of this grade. The first wrong line is Line \\(2\\), which uses that length factor for an area.",
        "misconceptionId": "G6-LINEJUDGE:d9-A"
      },
      {
        "text": "Line \\(4\\) (\\(6\\) \\(m^{2} = 600\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(6\\) \\(m^{2} = 600\\) cm²). Marked the last line because its answer is wrong, but it only follows Line \\(2\\). Line \\(2\\) is the first wrong line: \\(1\\) m² is \\(10\\,000\\) cm².",
        "misconceptionId": "G6-INCOMPLETE:d9-B"
      },
      {
        "text": "Line \\(3\\) \\((6 × 100 = 600)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((6 × 100 = 600)\\). Checked the product in Line \\(3\\) and called it wrong, but \\(6 × 100 = 600\\) is true. The mistake is the factor \\(100\\) itself, which first appears in Line \\(2\\).",
        "misconceptionId": "G6-FACTORS:d9-C"
      },
      {
        "text": "Line \\(2\\) (\\(1\\) \\(m^{2} = 100\\) cm²)",
        "correct": true,
        "feedback": "Correct. A \\(1\\) m square is \\(100\\) cm by \\(100\\) cm, and \\(100 × 100 = 10\\,000\\), so \\(1\\) \\(m^{2} = 10\\,000\\) cm²; Line \\(2\\) uses the length factor \\(100\\) for an area. Meena should get \\(6 × 10\\,000 = 60\\,000\\), so \\(60\\,000\\) cm²."
      }
    ],
    "backward": "6Ml2, converting between metric units of length, from earlier years, extended here to units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d9-A",
        "description": "Chose Line \\(1\\) (\\(1\\) \\(m = 100\\) cm)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the length fact in Line \\(1\\), but \\(1\\) \\(m = 100\\) cm is true, as in Chapter 1 of this grade.",
        "remediation": "The first wrong line is Line \\(2\\), which uses that length factor for an area."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d9-B",
        "description": "Chose Line \\(4\\) (\\(6\\) \\(m^{2} = 600\\) cm²)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Marked the last line because its answer is wrong, but it only follows Line \\(2\\).",
        "remediation": "Line \\(2\\) is the first wrong line: \\(1\\) m² is \\(10\\,000\\) cm²."
      },
      {
        "misconceptionId": "G6-FACTORS:d9-C",
        "description": "Chose Line \\(3\\) \\((6 × 100 = 600)\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Checked the product in Line \\(3\\) and called it wrong, but \\(6 × 100 = 600\\) is true.",
        "remediation": "The mistake is the factor \\(100\\) itself, which first appears in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A toy step is \\(5\\) cm deep; its end is an \\(8\\) cm by \\(6\\) cm rectangle with a \\(4\\) cm by \\(2\\) cm corner cut. What is its volume?",
    "options": [
      {
        "text": "\\(240\\) cm³",
        "correct": false,
        "feedback": "Chose \\(240\\) cm³. Multiplied the whole rectangle by the depth, \\(48 × 5 = 240\\), leaving the cut corner in; the end is \\(48 − 8 = 40\\), and \\(40 × 5 = 200\\).",
        "misconceptionId": "G6-TRIHALF:d10-A"
      },
      {
        "text": "\\(180\\) cm³",
        "correct": false,
        "feedback": "Chose \\(180\\) cm³. Took away the corner's perimeter instead of its area, \\(4 + 2 + 4 + 2 = 12\\) and \\(48 − 12 = 36\\), then \\(36 × 5 = 180\\); the corner covers \\(4 × 2 = 8\\), so \\(40 × 5 = 200\\).",
        "misconceptionId": "G6-AREAPERIM:d10-B"
      },
      {
        "text": "\\(200\\) cm³",
        "correct": true,
        "feedback": "Correct. The end is \\(8 × 6 = 48\\) less \\(4 × 2 = 8\\), so \\(48 − 8 = 40\\), an end of \\(40\\) cm². Each \\(1\\) cm of depth holds \\(40\\) cubes of \\(1\\) cm³, so \\(40 × 5 = 200\\), which is \\(200\\) cm³."
      },
      {
        "text": "\\(40\\) cm³",
        "correct": false,
        "feedback": "Chose \\(40\\) cm³. Found the area of the end, \\(48 − 8 = 40\\), and gave it as the volume without using the \\(5\\) cm depth; \\(40 × 5 = 200\\).",
        "misconceptionId": "G6-VOLSA:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume; the area of a rectangle with a corner cut away is from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d10-A",
        "description": "Chose \\(240\\) cm³",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the whole rectangle by the depth, \\(48 × 5 = 240\\), leaving the cut corner in; the end is \\(48 − 8 = 40\\), and \\(40 × 5 = 200\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d10-B",
        "description": "Chose \\(180\\) cm³",
        "rootCause": "Area and Perimeter Confused — Took away the corner's perimeter instead of its area, \\(4 + 2 + 4 + 2 = 12\\) and \\(48 − 12 = 36\\), then \\(36 × 5 = 180\\); the corner covers \\(4 × 2 = 8\\), so \\(40 × 5 = 200\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-VOLSA:d10-D",
        "description": "Chose \\(40\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Found the area of the end, \\(48 − 8 = 40\\), and gave it as the volume without using the \\(5\\) cm depth; \\(40 × 5 = 200\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A \\(5\\) m high triangle tops a \\(10\\) m square. Which line contains the first mistake? Line \\(1\\): square = \\(10 × 10 = 100\\) Line \\(2\\): triangle = \\(10 × 5 = 50\\) Line \\(3\\): total = \\(100 + 50 = 150\\) Line \\(4\\): area = \\(150\\) m²",
    "options": [
      {
        "text": "Line \\(2\\) (triangle = \\(10 × 5 = 50\\))",
        "correct": true,
        "feedback": "Correct. The triangle stands on the \\(10\\) m top with height \\(5\\) m, so it is half of \\(10 × 5 = 50\\), which is \\(50 ÷ 2 = 25\\); Line \\(2\\) leaves out the half. The shape covers \\(100 + 25 = 125\\), so \\(125\\) m²."
      },
      {
        "text": "Line \\(1\\) (square = \\(10 × 10 = 100\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (square = \\(10 × 10 = 100\\)). Mixed up area and perimeter for the square, expecting \\(4 × 10 = 40\\); a square of side \\(10\\) m covers \\(10 × 10 = 100\\), so Line \\(1\\) is right.",
        "misconceptionId": "G6-AREAPERIM:d11-B"
      },
      {
        "text": "Line \\(3\\) (total = \\(100 + 50 = 150\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (total = \\(100 + 50 = 150\\)). Expected the triangle to be taken away, \\(100 − 50 = 50\\); the triangle sits on top and adds to the square, so adding is right, and the error is the \\(50\\) itself.",
        "misconceptionId": "G6-COMPOUND:d11-C"
      },
      {
        "text": "Line \\(4\\) (area = \\(150\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (area = \\(150\\) m²). Expected the whole shape to be halved at the end, \\(150 ÷ 2 = 75\\), because a triangle is part of it; only the triangle is halved, and that half is already missing in Line \\(2\\).",
        "misconceptionId": "G6-TRIHALF:d11-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d11-B",
        "description": "Chose Line \\(1\\) (square = \\(10 × 10 = 100\\))",
        "rootCause": "Area and Perimeter Confused — Mixed up area and perimeter for the square, expecting \\(4 × 10 = 40\\); a square of side \\(10\\) m covers \\(10 × 10 = 100\\), so Line \\(1\\) is right.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-COMPOUND:d11-C",
        "description": "Chose Line \\(3\\) (total = \\(100 + 50 = 150\\))",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Expected the triangle to be taken away, \\(100 − 50 = 50\\); the triangle sits on top and adds to the square, so adding is right, and the error is the \\(50\\) itself.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G6-TRIHALF:d11-D",
        "description": "Chose Line \\(4\\) (area = \\(150\\) m²)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Expected the whole shape to be halved at the end, \\(150 ÷ 2 = 75\\), because a triangle is part of it; only the triangle is halved, and that half is already missing in Line \\(2\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Do cuboids with the same volume always have the same surface area?",
    "options": [
      {
        "text": "Yes: \\(4\\) cm by \\(2\\) cm by \\(1\\) cm and \\(2\\) cm by \\(4\\) cm by \\(1\\) cm both have \\(8\\) cm³ and \\(28\\) cm²",
        "correct": false,
        "feedback": "Chose Yes: \\(4\\) cm by \\(2\\) cm by \\(1\\) cm and \\(2\\) cm by \\(4\\) cm by \\(1\\) cm both have \\(8\\) cm³ and \\(28\\) cm². Accepted the claim from one example, and that example is one cuboid turned round; the cube of side \\(2\\) cm also holds \\(8\\) cm³ but has a surface area of \\(24\\) cm².",
        "misconceptionId": "G6-ALWAYSTRUE:d12-A"
      },
      {
        "text": "No: \\(2\\) cm by \\(2\\) cm by \\(2\\) cm and \\(4\\) cm by \\(2\\) cm by \\(1\\) cm both have \\(8\\) cm³, but surface areas \\(24\\) cm² and \\(28\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 × 2 = 8\\) and \\(4 × 2 × 1 = 8\\), so both volumes are \\(8\\) cm³. The cube has six faces of \\(2 × 2 = 4\\), and \\(6 × 4 = 24\\), so \\(24\\) cm²; the other has \\(8 + 4 + 2 = 14\\) and \\(2 × 14 = 28\\), so \\(28\\) cm². Equal volumes, different surface areas: the answer is no."
      },
      {
        "text": "Yes: a larger volume always has a larger surface area, so equal volumes match",
        "correct": false,
        "feedback": "Chose Yes: a larger volume always has a larger surface area, so equal volumes match. Treated volume and surface area as rising and falling together, but the cube of side \\(2\\) cm and the \\(4\\) cm by \\(2\\) cm by \\(1\\) cm cuboid share \\(8\\) cm³ and have \\(24\\) cm² and \\(28\\) cm².",
        "misconceptionId": "G6-VOLSA:d12-C"
      },
      {
        "text": "No: a cube of side \\(2\\) cm has \\(24\\) cm², but \\(4\\) cm by \\(2\\) cm by \\(1\\) cm has only \\(14\\) cm²",
        "correct": false,
        "feedback": "Chose No: a cube of side \\(2\\) cm has \\(24\\) cm², but \\(4\\) cm by \\(2\\) cm by \\(1\\) cm has only \\(14\\) cm². Counted only three faces of the cuboid, \\(8 + 4 + 2 = 14\\); it has two of each, \\(2 × 14 = 28\\), so \\(28\\) cm², and the verdict needs that true value.",
        "misconceptionId": "G6-FACECOUNT:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume or surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d12-A",
        "description": "Chose Yes: \\(4\\) cm by \\(2\\) cm by \\(1\\) cm and \\(2\\) cm by \\(4\\) cm by \\(1\\) cm both have \\(8\\) cm³ and \\(28\\) cm²",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the claim from one example, and that example is one cuboid turned round; the cube of side \\(2\\) cm also holds \\(8\\) cm³ but has a surface area of \\(24\\) cm².",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-VOLSA:d12-C",
        "description": "Chose Yes: a larger volume always has a larger surface area, so equal volumes match",
        "rootCause": "Volume and Surface Area Confused — Treated volume and surface area as rising and falling together, but the cube of side \\(2\\) cm and the \\(4\\) cm by \\(2\\) cm by \\(1\\) cm cuboid share \\(8\\) cm³ and have \\(24\\) cm² and \\(28\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G6-FACECOUNT:d12-D",
        "description": "Chose No: a cube of side \\(2\\) cm has \\(24\\) cm², but \\(4\\) cm by \\(2\\) cm by \\(1\\) cm has only \\(14\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only three faces of the cuboid, \\(8 + 4 + 2 = 14\\); it has two of each, \\(2 × 14 = 28\\), so \\(28\\) cm², and the verdict needs that true value.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "Raju fences a \\(12\\) m by \\(9\\) m plot with a \\(4\\) m by \\(3\\) m corner cut off. Which line contains the first mistake? Line \\(1\\): \\(12 + 9 = 21\\). Line \\(2\\): \\(2 × 21 = 42\\). Line \\(3\\): \\(42 − 4 − 3 = 35\\). Line \\(4\\): Raju needs \\(35\\) m of fence.",
    "options": [
      {
        "text": "Line \\(1\\) \\((12 + 9 = 21)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((12 + 9 = 21)\\). Doubted adding the full \\(12\\) m and \\(9\\) m once a corner is missing, but cutting a corner does not shorten the outside: the two notch edges, \\(4\\) m and \\(3\\) m, replace the parts removed. Line \\(1\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:d13-A"
      },
      {
        "text": "Line \\(2\\) \\((2 × 21 = 42)\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((2 × 21 = 42)\\). Expected the fence to need more than a plain rectangle's \\(2 × 21 = 42\\), but the notch edges only replace the \\(4\\) m and \\(3\\) m cut from the outer sides. Line \\(2\\) is right.",
        "misconceptionId": "G6-SOLIDPARTS:d13-B"
      },
      {
        "text": "Line \\(3\\) \\((42 − 4 − 3 = 35)\\)",
        "correct": true,
        "feedback": "Correct. The cut removes \\(4\\) m and \\(3\\) m from the outer sides but adds two notch edges of \\(4\\) m and \\(3\\) m, so the fence is still \\(2 × 21 = 42\\), so \\(42\\) m. Line \\(3\\) takes away edges that are still there, so it is the first wrong line."
      },
      {
        "text": "Line \\(4\\) (Raju needs \\(35\\) m of fence)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Raju needs \\(35\\) m of fence). Spotted that \\(35\\) m is wrong and blamed the line that states it, but Line \\(4\\) only copies the \\(35\\) from Line \\(3\\). The first mistake is in Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:d13-D"
      }
    ],
    "backward": "6Ma3, the perimeter of a compound shape by adding its outside edges, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d13-A",
        "description": "Chose Line \\(1\\) \\((12 + 9 = 21)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted adding the full \\(12\\) m and \\(9\\) m once a corner is missing, but cutting a corner does not shorten the outside: the two notch edges, \\(4\\) m and \\(3\\) m, replace the parts removed.",
        "remediation": "Line \\(1\\) is right."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:d13-B",
        "description": "Chose Line \\(2\\) \\((2 × 21 = 42)\\)",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Expected the fence to need more than a plain rectangle's \\(2 × 21 = 42\\), but the notch edges only replace the \\(4\\) m and \\(3\\) m cut from the outer sides.",
        "remediation": "Line \\(2\\) is right."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d13-D",
        "description": "Chose Line \\(4\\) (Raju needs \\(35\\) m of fence)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Spotted that \\(35\\) m is wrong and blamed the line that states it, but Line \\(4\\) only copies the \\(35\\) from Line \\(3\\).",
        "remediation": "The first mistake is in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Name the solid with \\(4\\) cm edges whose faces have perimeters \\(16\\) cm, \\(12\\) cm, \\(12\\) cm, \\(12\\) cm, \\(12\\) cm.",
    "options": [
      {
        "text": "a cube",
        "correct": false,
        "feedback": "Chose a cube. Read every face as a square: the \\(16\\) cm face has \\(16 ÷ 4 = 4\\) sides, but each \\(12\\) cm face has \\(12 ÷ 4 = 3\\) sides, so four faces are triangles.",
        "misconceptionId": "G6-FACECOUNT:d14-A"
      },
      {
        "text": "a square-based pyramid",
        "correct": true,
        "feedback": "Correct. The \\(16\\) cm face has \\(16 ÷ 4 = 4\\) sides, a square, and each \\(12\\) cm face has \\(12 ÷ 4 = 3\\) sides, a triangle. One square and \\(4\\) triangles, \\(1 + 4 = 5\\) faces, make a square-based pyramid."
      },
      {
        "text": "a triangular prism",
        "correct": false,
        "feedback": "Chose a triangular prism. Matched the face shapes without their numbers: with \\(4\\) cm edges a triangular prism has \\(3\\) square faces of perimeter \\(16\\) cm and only \\(2\\) triangles.",
        "misconceptionId": "G6-AREAPERIM:d14-C"
      },
      {
        "text": "a tetrahedron",
        "correct": false,
        "feedback": "Chose a tetrahedron. Named the solid from its four triangles and left out the \\(16\\) cm face: \\(16 ÷ 4 = 4\\) sides, so that face is a square base.",
        "misconceptionId": "G6-TRIHALF:d14-D"
      }
    ],
    "backward": "6Gs2, identifying and describing the properties of 3D shapes, faces, edges and vertices, from earlier years; regular polygons from Chapter 10 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:d14-A",
        "description": "Chose a cube",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Read every face as a square: the \\(16\\) cm face has \\(16 ÷ 4 = 4\\) sides, but each \\(12\\) cm face has \\(12 ÷ 4 = 3\\) sides, so four faces are triangles.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d14-C",
        "description": "Chose a triangular prism",
        "rootCause": "Area and Perimeter Confused — Matched the face shapes without their numbers: with \\(4\\) cm edges a triangular prism has \\(3\\) square faces of perimeter \\(16\\) cm and only \\(2\\) triangles.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-TRIHALF:d14-D",
        "description": "Chose a tetrahedron",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Named the solid from its four triangles and left out the \\(16\\) cm face: \\(16 ÷ 4 = 4\\) sides, so that face is a square base.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "A flag is a triangle, base \\(30\\) mm, height \\(20\\) mm. Find its area in cm².",
    "options": [
      {
        "text": "\\(3\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(30 × 20 = 600\\) and \\(600 ÷ 2 = 300\\), so the area is \\(300\\) mm². \\(1\\) cm² = \\(100\\) mm², and \\(300 ÷ 100 = 3\\), so \\(3\\) cm²."
      },
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Changed only the base to \\(3\\) cm and kept the height as \\(20\\), so \\(3 × 20 = 60\\) and \\(60 ÷ 2 = 30\\), mixing cm with mm. In mm, \\(30 × 20 = 600\\) and \\(600 ÷ 2 = 300\\), so \\(300\\) mm², and \\(300 ÷ 100 = 3\\), so \\(3\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d15-B"
      },
      {
        "text": "\\(6\\) cm²",
        "correct": false,
        "feedback": "Chose \\(6\\) cm². Multiplied base by height, \\(30 × 20 = 600\\), and forgot to halve before \\(600 ÷ 100 = 6\\). The triangle is half of that: \\(600 ÷ 2 = 300\\), so \\(300\\) mm², and \\(300 ÷ 100 = 3\\), so \\(3\\) cm².",
        "misconceptionId": "G6-TRIHALF:d15-C"
      },
      {
        "text": "\\(0.3\\) cm²",
        "correct": false,
        "feedback": "Chose \\(0.3\\) cm². Divided \\(300\\) mm² by \\(1\\,000\\), as if \\(1\\) cm² were \\(1\\,000\\) mm². \\(1\\) cm² = \\(100\\) mm², and \\(300 ÷ 100 = 3\\), so \\(3\\) cm².",
        "misconceptionId": "G6-AREAUNIT:d15-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle or units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:d15-B",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Changed only the base to \\(3\\) cm and kept the height as \\(20\\), so \\(3 × 20 = 60\\) and \\(60 ÷ 2 = 30\\), mixing cm with mm.",
        "remediation": "In mm, \\(30 × 20 = 600\\) and \\(600 ÷ 2 = 300\\), so \\(300\\) mm², and \\(300 ÷ 100 = 3\\), so \\(3\\) cm²."
      },
      {
        "misconceptionId": "G6-TRIHALF:d15-C",
        "description": "Chose \\(6\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied base by height, \\(30 × 20 = 600\\), and forgot to halve before \\(600 ÷ 100 = 6\\).",
        "remediation": "The triangle is half of that: \\(600 ÷ 2 = 300\\), so \\(300\\) mm², and \\(300 ÷ 100 = 3\\), so \\(3\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d15-D",
        "description": "Chose \\(0.3\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(300\\) mm² by \\(1\\,000\\), as if \\(1\\) cm² were \\(1\\,000\\) mm².",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², and \\(300 ÷ 100 = 3\\), so \\(3\\) cm²."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A box is \\(8\\) cm by \\(5\\) cm by \\(3\\) cm. Which line contains the first mistake? Line \\(1\\): top \\(8 × 5 = 40\\). Line \\(2\\): front \\(8 × 3 = 24\\), end \\(8 × 5 = 40\\). Line \\(3\\): \\(40 + 24 + 40 = 104\\). Line \\(4\\): surface area \\(2 × 104 = 208\\), so \\(208\\) cm².",
    "options": [
      {
        "text": "Line \\(1\\) (top \\(8 × 5 = 40\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (top \\(8 × 5 = 40\\)). Expected the top to use all three edges, as a volume does; but a face is a rectangle with two edges, and \\(8 × 5 = 40\\) is the top's area.",
        "misconceptionId": "G6-AREAPERIM:d16-A"
      },
      {
        "text": "Line \\(4\\) (surface area \\(2 × 104 = 208\\), so \\(208\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (surface area \\(2 × 104 = 208\\), so \\(208\\) cm²). Judged the doubling wrong; but every face of a cuboid has an equal opposite face, so doubling is right, and Line \\(4\\) only carries Line \\(3\\)'s sum.",
        "misconceptionId": "G6-LINEJUDGE:d16-B"
      },
      {
        "text": "Line \\(3\\) \\((40 + 24 + 40 = 104)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((40 + 24 + 40 = 104)\\). Spotted \\(40\\) twice in the sum and blamed the adding; but the sum is correct for the numbers Line \\(2\\) gives, so the mistake came earlier.",
        "misconceptionId": "G6-LINEJUDGE:d16-C"
      },
      {
        "text": "Line \\(2\\) (front \\(8 × 3 = 24\\), end \\(8 × 5 = 40\\))",
        "correct": true,
        "feedback": "Correct. The end of the box is \\(5\\) cm by \\(3\\) cm, so it is \\(5 × 3 = 15\\), not \\(8 × 5\\) again, which is the top. Then \\(40 + 24 + 15 = 79\\) and \\(2 × 79 = 158\\), so \\(158\\) cm²; Lines \\(3\\) and \\(4\\) follow from the wrong Line \\(2\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:d16-A",
        "description": "Chose Line \\(1\\) (top \\(8 × 5 = 40\\))",
        "rootCause": "Area and Perimeter Confused — Expected the top to use all three edges, as a volume does; but a face is a rectangle with two edges, and \\(8 × 5 = 40\\) is the top's area.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d16-B",
        "description": "Chose Line \\(4\\) (surface area \\(2 × 104 = 208\\), so \\(208\\) cm²)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Judged the doubling wrong; but every face of a cuboid has an equal opposite face, so doubling is right, and Line \\(4\\) only carries Line \\(3\\)'s sum.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d16-C",
        "description": "Chose Line \\(3\\) \\((40 + 24 + 40 = 104)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Spotted \\(40\\) twice in the sum and blamed the adding; but the sum is correct for the numbers Line \\(2\\) gives, so the mistake came earlier.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A triangle, base \\(18\\) m, matches a \\(15\\) m by \\(3\\) m rectangle's area. What is its height?",
    "options": [
      {
        "text": "\\(5\\) m",
        "correct": true,
        "feedback": "Correct. The rectangle covers \\(15 × 3 = 45\\), so the triangle covers \\(45\\) m² too. The rectangle on the same base and height covers \\(2 × 45 = 90\\), so the height is \\(90 ÷ 18 = 5\\), giving \\(5\\) m."
      },
      {
        "text": "\\(27\\) m",
        "correct": false,
        "feedback": "Chose \\(27\\) m. Subtracted the base from the area, \\(45 − 18 = 27\\), as if the triangle's area were base + height; working back needs \\(2 × 45 = 90\\) and \\(90 ÷ 18 = 5\\).",
        "misconceptionId": "G6-TRIHALF:d17-B"
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. Doubled the area and halved the base too: \\(2 × 45 = 90\\) and \\(18 ÷ 2 = 9\\), so \\(90 ÷ 9 = 10\\); the half is used once, \\(90 ÷ 18 = 5\\).",
        "misconceptionId": "G6-TRIHALF:d17-C"
      },
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. Used the rectangle's perimeter in place of its area: \\(15 + 3 = 18\\) and \\(2 × 18 = 36\\), then \\(2 × 36 = 72\\) and \\(72 ÷ 18 = 4\\); the rectangle's area is \\(15 × 3 = 45\\).",
        "misconceptionId": "G6-AREAPERIM:d17-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d17-B",
        "description": "Chose \\(27\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Subtracted the base from the area, \\(45 − 18 = 27\\), as if the triangle's area were base + height; working back needs \\(2 × 45 = 90\\) and \\(90 ÷ 18 = 5\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:d17-C",
        "description": "Chose \\(10\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubled the area and halved the base too: \\(2 × 45 = 90\\) and \\(18 ÷ 2 = 9\\), so \\(90 ÷ 9 = 10\\); the half is used once, \\(90 ÷ 18 = 5\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d17-D",
        "description": "Chose \\(4\\) m",
        "rootCause": "Area and Perimeter Confused — Used the rectangle's perimeter in place of its area: \\(15 + 3 = 18\\) and \\(2 × 18 = 36\\), then \\(2 × 36 = 72\\) and \\(72 ÷ 18 = 4\\); the rectangle's area is \\(15 × 3 = 45\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A wall \\(6\\) m wide and \\(3\\) m high has a triangle across its top rising \\(3\\) m to a central peak. How many \\(1\\) m² tiles cover it?",
    "options": [
      {
        "text": "\\(36\\) tiles",
        "correct": false,
        "feedback": "Chose \\(36\\) tiles. Forgot the triangle's half in the compound shape and carried it into the tile count, \\(6 × 3 = 18\\) and \\(18 + 18 = 36\\); the triangle is half of \\(6 × 3\\): \\(18 ÷ 2 = 9\\), so \\(18 + 9 = 27\\) tiles.",
        "misconceptionId": "G6-TRIHALF:d18-A"
      },
      {
        "text": "\\(18\\) tiles",
        "correct": false,
        "feedback": "Chose \\(18\\) tiles. Counted the rectangle only, \\(6 × 3 = 18\\), and left the triangle bare; the triangle adds \\(18 ÷ 2 = 9\\), so \\(18 + 9 = 27\\) tiles.",
        "misconceptionId": "G6-COUNT:d18-B"
      },
      {
        "text": "\\(21\\) tiles",
        "correct": false,
        "feedback": "Chose \\(21\\) tiles. Added the triangle's height instead of its area, \\(18 + 3 = 21\\), but the triangle covers half of \\(6 × 3\\): \\(18 ÷ 2 = 9\\), so \\(18 + 9 = 27\\) tiles.",
        "misconceptionId": "G6-SLANT:d18-C"
      },
      {
        "text": "\\(27\\) tiles",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(6 × 3 = 18\\), so \\(18\\) m². The triangle's base is the whole \\(6\\) m top and its height is \\(3\\) m: \\(6 × 3 = 18\\) and \\(18 ÷ 2 = 9\\), so \\(9\\) m². Together \\(18 + 9 = 27\\), so \\(27\\) tiles of \\(1\\) m²: with the peak above the middle, each sloping edge cuts tiles exactly in half, and the halves pair up."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle; the rectangle as a count of \\(1\\) m² tiles is 6Ma1, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d18-A",
        "description": "Chose \\(36\\) tiles",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Forgot the triangle's half in the compound shape and carried it into the tile count, \\(6 × 3 = 18\\) and \\(18 + 18 = 36\\); the triangle is half of \\(6 × 3\\): \\(18 ÷ 2 = 9\\), so \\(18 + 9 = 27\\) tiles.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-COUNT:d18-B",
        "description": "Chose \\(18\\) tiles",
        "rootCause": "Counting Off-By-One — Counted the rectangle only, \\(6 × 3 = 18\\), and left the triangle bare; the triangle adds \\(18 ÷ 2 = 9\\), so \\(18 + 9 = 27\\) tiles.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-SLANT:d18-C",
        "description": "Chose \\(21\\) tiles",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Added the triangle's height instead of its area, \\(18 + 3 = 21\\), but the triangle covers half of \\(6 × 3\\): \\(18 ÷ 2 = 9\\), so \\(18 + 9 = 27\\) tiles.",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "Two lawns cover \\(60\\) m². One is \\(12\\) m by \\(3\\) m. Find the \\(6\\) m long lawn's width.",
    "options": [
      {
        "text": "\\(2\\) m",
        "correct": false,
        "feedback": "Chose \\(2\\) m. Divided the \\(24\\) m² left by \\(12\\), the first lawn's length, \\(24 ÷ 12 = 2\\), but the second lawn is \\(6\\) m long. \\(24 ÷ 6 = 4\\), so \\(4\\) m.",
        "misconceptionId": "G6-OTHER:d19-A"
      },
      {
        "text": "\\(4\\) m",
        "correct": true,
        "feedback": "Correct. Work back: \\(12 × 3 = 36\\), so the second lawn covers \\(60 − 36 = 24\\) m², and \\(24 ÷ 6 = 4\\), so it is \\(4\\) m wide."
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. Divided the whole \\(60\\) m² by \\(6\\), \\(60 ÷ 6 = 10\\), without first taking away the \\(36\\) m² of the other lawn. \\(60 − 36 = 24\\) and \\(24 ÷ 6 = 4\\), so \\(4\\) m.",
        "misconceptionId": "G6-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(24\\) m",
        "correct": false,
        "feedback": "Chose \\(24\\) m. Found the second lawn's area, \\(60 − 36 = 24\\), and gave it as the missing side, an area written as a length. \\(24 ÷ 6 = 4\\), so \\(4\\) m.",
        "misconceptionId": "G6-AREAPERIM:d19-D"
      }
    ],
    "backward": "6Ma3, the area of a compound shape, and 6Ma1, a side from an area, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d19-A",
        "description": "Chose \\(2\\) m",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided the \\(24\\) m² left by \\(12\\), the first lawn's length, \\(24 ÷ 12 = 2\\), but the second lawn is \\(6\\) m long.",
        "remediation": "\\(24 ÷ 6 = 4\\), so \\(4\\) m."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-C",
        "description": "Chose \\(10\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the whole \\(60\\) m² by \\(6\\), \\(60 ÷ 6 = 10\\), without first taking away the \\(36\\) m² of the other lawn.",
        "remediation": "\\(60 − 36 = 24\\) and \\(24 ÷ 6 = 4\\), so \\(4\\) m."
      },
      {
        "misconceptionId": "G6-AREAPERIM:d19-D",
        "description": "Chose \\(24\\) m",
        "rootCause": "Area and Perimeter Confused — Found the second lawn's area, \\(60 − 36 = 24\\), and gave it as the missing side, an area written as a length.",
        "remediation": "\\(24 ÷ 6 = 4\\), so \\(4\\) m."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Arjun lays \\(2\\) cm toy cubes in a \\(4\\) by \\(3\\) layer and stacks \\(5\\) more on top. How many \\(1\\) cm squares cover the top view?",
    "options": [
      {
        "text": "\\(12\\) squares",
        "correct": false,
        "feedback": "Chose \\(12\\) squares. Counted one square for each cube of the layer, \\(4 × 3 = 12\\), but each cube is \\(2\\) cm across, so its top holds \\(2 × 2 = 4\\) squares of \\(1\\) cm.",
        "misconceptionId": "G6-VOLLAYER:d20-A"
      },
      {
        "text": "\\(53\\) squares",
        "correct": false,
        "feedback": "Chose \\(53\\) squares. Found the layer's \\(48\\) squares and then added \\(1\\) for each of the \\(5\\) cubes on top, \\(48 + 5 = 53\\), but those cubes sit over the layer and add no new squares to the view.",
        "misconceptionId": "G6-VIEWNET:d20-B"
      },
      {
        "text": "\\(48\\) squares",
        "correct": true,
        "feedback": "Correct. The \\(5\\) cubes on top sit over the layer, so the top view is the layer's \\(4\\) by \\(3\\) rectangle of cubes. \\(4 × 2 = 8\\) and \\(3 × 2 = 6\\) make it \\(8\\) cm by \\(6\\) cm, and \\(8 × 6 = 48\\), so \\(48\\) squares."
      },
      {
        "text": "\\(24\\) squares",
        "correct": false,
        "feedback": "Chose \\(24\\) squares. Doubled for the \\(2\\) cm cubes instead of finding each top's area: \\(4 × 3 = 12\\) and \\(12 × 2 = 24\\), but each cube's top holds \\(2 × 2 = 4\\) squares, so \\(12 × 4 = 48\\).",
        "misconceptionId": "G6-WRONGOP:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers views.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VOLLAYER:d20-A",
        "description": "Chose \\(12\\) squares",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted one square for each cube of the layer, \\(4 × 3 = 12\\), but each cube is \\(2\\) cm across, so its top holds \\(2 × 2 = 4\\) squares of \\(1\\) cm.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-VIEWNET:d20-B",
        "description": "Chose \\(53\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Found the layer's \\(48\\) squares and then added \\(1\\) for each of the \\(5\\) cubes on top, \\(48 + 5 = 53\\), but those cubes sit over the layer and add no new squares to the view.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-WRONGOP:d20-D",
        "description": "Chose \\(24\\) squares",
        "rootCause": "Wrong Operation Substituted — Doubled for the \\(2\\) cm cubes instead of finding each top's area: \\(4 × 3 = 12\\) and \\(12 × 2 = 24\\), but each cube's top holds \\(2 × 2 = 4\\) squares, so \\(12 × 4 = 48\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Ravi's tile is \\(3\\) cm by \\(2\\) cm. Meena's sticker is a triangle with base \\(20\\) mm and perpendicular height \\(15\\) mm. How many mm² larger is the tile?",
    "options": [
      {
        "text": "\\(300\\) mm²",
        "correct": false,
        "feedback": "Chose \\(300\\) mm². Forgot to halve for the triangle and used \\(20 × 15 = 300\\), then \\(600 − 300 = 300\\). The sticker is \\(300 ÷ 2 = 150\\), so \\(150\\) mm², and \\(600 − 150 = 450\\), so \\(450\\) mm².",
        "misconceptionId": "G6-TRIHALF:d21-A"
      },
      {
        "text": "\\(450\\) mm²",
        "correct": true,
        "feedback": "Correct. \\(3 × 2 = 6\\), so the tile is \\(6\\) cm², and \\(6 × 100 = 600\\), so \\(600\\) mm². \\(20 × 15 = 300\\) and \\(300 ÷ 2 = 150\\), so the sticker is \\(150\\) mm². \\(600 − 150 = 450\\), so \\(450\\) mm²."
      },
      {
        "text": "\\(90\\) mm²",
        "correct": false,
        "feedback": "Chose \\(90\\) mm². Changed the tile's \\(6\\) cm² with the length factor, \\(6 × 10 = 60\\), then \\(150 − 60 = 90\\). \\(1\\) cm² = \\(100\\) mm², so the tile is \\(600\\) mm², and \\(600 − 150 = 450\\), so \\(450\\) mm².",
        "misconceptionId": "G6-AREAUNIT:d21-C"
      },
      {
        "text": "\\(144\\) mm²",
        "correct": false,
        "feedback": "Chose \\(144\\) mm². Subtracted \\(6\\) cm² from \\(150\\) mm² as plain numbers, \\(150 − 6 = 144\\), without one unit. The tile is \\(6 × 100 = 600\\), so \\(600\\) mm², and \\(600 − 150 = 450\\), so \\(450\\) mm².",
        "misconceptionId": "G6-AREAUNIT:d21-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle or units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d21-A",
        "description": "Chose \\(300\\) mm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Forgot to halve for the triangle and used \\(20 × 15 = 300\\), then \\(600 − 300 = 300\\).",
        "remediation": "The sticker is \\(300 ÷ 2 = 150\\), so \\(150\\) mm², and \\(600 − 150 = 450\\), so \\(450\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d21-C",
        "description": "Chose \\(90\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Changed the tile's \\(6\\) cm² with the length factor, \\(6 × 10 = 60\\), then \\(150 − 60 = 90\\).",
        "remediation": "\\(1\\) cm² = \\(100\\) mm², so the tile is \\(600\\) mm², and \\(600 − 150 = 450\\), so \\(450\\) mm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:d21-D",
        "description": "Chose \\(144\\) mm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Subtracted \\(6\\) cm² from \\(150\\) mm² as plain numbers, \\(150 − 6 = 144\\), without one unit.",
        "remediation": "The tile is \\(6 × 100 = 600\\), so \\(600\\) mm², and \\(600 − 150 = 450\\), so \\(450\\) mm²."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "Find a box's surface area: volume \\(105\\) cm³, base edges \\(5\\) cm and \\(3\\) cm.",
    "options": [
      {
        "text": "\\(142\\) cm²",
        "correct": true,
        "feedback": "Correct. The base is \\(5 × 3 = 15\\), so the height is \\(105 ÷ 15 = 7\\). The faces are \\(15\\), \\(5 × 7 = 35\\) and \\(3 × 7 = 21\\), two of each: \\(15 + 35 + 21 = 71\\) and \\(2 × 71 = 142\\), so \\(142\\) cm²."
      },
      {
        "text": "\\(112\\) cm²",
        "correct": false,
        "feedback": "Chose \\(112\\) cm². Found the height, \\(105 ÷ 15 = 7\\), but added only the four sides, \\(35 + 35 + 21 + 21 = 112\\), leaving out the base and the top; \\(112 + 30 = 142\\).",
        "misconceptionId": "G6-FACECOUNT:d22-B"
      },
      {
        "text": "\\(90\\) cm²",
        "correct": false,
        "feedback": "Chose \\(90\\) cm². Multiplied the base by \\(6\\), \\(6 × 15 = 90\\), as if every face were the base, as on a cube; the box is \\(7\\) cm high, so its sides are \\(5 × 7 = 35\\) and \\(3 × 7 = 21\\), and \\(2 × 71 = 142\\).",
        "misconceptionId": "G6-PERIMEXPR:d22-C"
      },
      {
        "text": "\\(590\\) cm²",
        "correct": false,
        "feedback": "Chose \\(590\\) cm². Divided the volume by one edge of the base, \\(105 ÷ 3 = 35\\), and took \\(35\\) cm as the height, so \\(15 + 175 + 105 = 295\\) and \\(2 × 295 = 590\\); the height is \\(105 ÷ 15 = 7\\), which gives \\(2 × 71 = 142\\).",
        "misconceptionId": "G6-SLANT:d22-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers volume or surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACECOUNT:d22-B",
        "description": "Chose \\(112\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Found the height, \\(105 ÷ 15 = 7\\), but added only the four sides, \\(35 + 35 + 21 + 21 = 112\\), leaving out the base and the top; \\(112 + 30 = 142\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G6-PERIMEXPR:d22-C",
        "description": "Chose \\(90\\) cm²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Multiplied the base by \\(6\\), \\(6 × 15 = 90\\), as if every face were the base, as on a cube; the box is \\(7\\) cm high, so its sides are \\(5 × 7 = 35\\) and \\(3 × 7 = 21\\), and \\(2 × 71 = 142\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G6-SLANT:d22-D",
        "description": "Chose \\(590\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Divided the volume by one edge of the base, \\(105 ÷ 3 = 35\\), and took \\(35\\) cm as the height, so \\(15 + 175 + 105 = 295\\) and \\(2 × 295 = 590\\); the height is \\(105 ÷ 15 = 7\\), which gives \\(2 × 71 = 142\\).",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A triangle, base \\(3\\) cm, height \\(4\\) cm, is cut from a \\(10\\) cm by \\(7\\) cm by \\(5\\) cm box's smallest face. How many cm² are left on it?",
    "options": [
      {
        "text": "\\(44\\) cm²",
        "correct": false,
        "feedback": "Chose \\(44\\) cm². Used the \\(10\\) cm by \\(5\\) cm face, \\(10 × 5 = 50\\), then \\(50 − 6 = 44\\); the smallest face is \\(7\\) cm by \\(5\\) cm, which covers \\(35\\).",
        "misconceptionId": "G6-COMPOUND:d23-A"
      },
      {
        "text": "\\(23\\) cm²",
        "correct": false,
        "feedback": "Chose \\(23\\) cm². Took away the triangle unhalved, \\(3 × 4 = 12\\), so \\(35 − 12 = 23\\); the triangle is half of \\(12\\), which is \\(6\\).",
        "misconceptionId": "G6-TRIHALF:d23-B"
      },
      {
        "text": "\\(29\\) cm²",
        "correct": true,
        "feedback": "Correct. The faces are \\(10 × 7 = 70\\), \\(10 × 5 = 50\\) and \\(7 × 5 = 35\\), so the smallest is \\(35\\). The triangle is \\(3 × 4 = 12\\) and \\(12 ÷ 2 = 6\\), leaving \\(35 − 6 = 29\\), so \\(29\\) cm²."
      },
      {
        "text": "\\(41\\) cm²",
        "correct": false,
        "feedback": "Chose \\(41\\) cm². Added the triangle to the face, \\(35 + 6 = 41\\), though it is cut away: \\(35 − 6 = 29\\).",
        "misconceptionId": "G6-COMPOUND:d23-D"
      }
    ],
    "backward": "6Pt4, the faces of a cuboid are rectangles, from earlier years; the triangle's area is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPOUND:d23-A",
        "description": "Chose \\(44\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Used the \\(10\\) cm by \\(5\\) cm face, \\(10 × 5 = 50\\), then \\(50 − 6 = 44\\); the smallest face is \\(7\\) cm by \\(5\\) cm, which covers \\(35\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G6-TRIHALF:d23-B",
        "description": "Chose \\(23\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took away the triangle unhalved, \\(3 × 4 = 12\\), so \\(35 − 12 = 23\\); the triangle is half of \\(12\\), which is \\(6\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-COMPOUND:d23-D",
        "description": "Chose \\(41\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the triangle to the face, \\(35 + 6 = 41\\), though it is cut away: \\(35 − 6 = 29\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A triangle has base \\(7\\) m and height \\(2\\) m. Which line contains the first mistake? Line \\(1\\): \\(7 × 2 = 14\\). Line \\(2\\): \\(14 ÷ 2 = 7\\), so \\(7\\) m². Line \\(3\\): \\(1\\) \\(m^{2} = 1\\,000\\) cm². Line \\(4\\): \\(7 × 1\\,000 = 7\\,000\\), so \\(7\\,000\\) cm².",
    "options": [
      {
        "text": "Line \\(1\\) \\((7 × 2 = 14)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((7 × 2 = 14)\\). Expected the half to be taken before multiplying, but base times height first and half of it next gives the same area; \\(7 × 2 = 14\\) is right.",
        "misconceptionId": "G6-TRIHALF:d24-A"
      },
      {
        "text": "Line \\(2\\) (\\(14 ÷ 2 = 7\\), so \\(7\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(14 ÷ 2 = 7\\), so \\(7\\) m²). Expected a triangle's area to be base times height with no half, but a triangle is half of the \\(7\\) m by \\(2\\) m rectangle round it, so \\(14 ÷ 2 = 7\\), which is \\(7\\) m², is right.",
        "misconceptionId": "G6-TRIHALF:d24-B"
      },
      {
        "text": "Line \\(4\\) (\\(7 × 1\\,000 = 7\\,000\\), so \\(7\\,000\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(7 × 1\\,000 = 7\\,000\\), so \\(7\\,000\\) cm²). Blamed the last line for the wrong answer, but \\(7 × 1\\,000 = 7\\,000\\) is a true product of what Line \\(3\\) gave; the wrong factor came first, in Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:d24-C"
      },
      {
        "text": "Line \\(3\\) (\\(1\\) \\(m^{2} = 1\\,000\\) cm²)",
        "correct": true,
        "feedback": "Correct. \\(1\\) m² is a square \\(100\\) cm by \\(100\\) cm, and \\(100 × 100 = 10\\,000\\), so \\(1\\) \\(m^{2} = 10\\,000\\) cm²; Line \\(3\\) used \\(1\\,000\\). Lines \\(1\\) and \\(2\\) are right, and \\(7 × 10\\,000 = 70\\,000\\), so the triangle is \\(70\\,000\\) cm²."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the area of a triangle or units of area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:d24-A",
        "description": "Chose Line \\(1\\) \\((7 × 2 = 14)\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Expected the half to be taken before multiplying, but base times height first and half of it next gives the same area; \\(7 × 2 = 14\\) is right.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:d24-B",
        "description": "Chose Line \\(2\\) (\\(14 ÷ 2 = 7\\), so \\(7\\) m²)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Expected a triangle's area to be base times height with no half, but a triangle is half of the \\(7\\) m by \\(2\\) m rectangle round it, so \\(14 ÷ 2 = 7\\), which is \\(7\\) m², is right.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d24-C",
        "description": "Chose Line \\(4\\) (\\(7 × 1\\,000 = 7\\,000\\), so \\(7\\,000\\) cm²)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the last line for the wrong answer, but \\(7 × 1\\,000 = 7\\,000\\) is a true product of what Line \\(3\\) gave; the wrong factor came first, in Line \\(3\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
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
    "question": "A \\(10\\) cm square card loses a \\(3\\) cm corner square. Which line contains the first mistake? Line \\(1\\): \\(10 + 10 = 20\\). Line \\(2\\): \\(20 + 3 = 23\\). Line \\(3\\): \\(2 × 23 = 46\\). Line \\(4\\): The card's perimeter is \\(46\\) cm.",
    "options": [
      {
        "text": "Line \\(1\\) \\((10 + 10 = 20)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((10 + 10 = 20)\\). Expected the working to start with the card's area, \\(10 × 10\\), mixing up area and perimeter; a perimeter adds sides, and two full \\(10\\) cm sides make half the way round. Line \\(1\\) is right.",
        "misconceptionId": "G6-AREAPERIM:r1-A"
      },
      {
        "text": "Line \\(4\\) (The card's perimeter is \\(46\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The card's perimeter is \\(46\\) cm). Saw that \\(46\\) cm is wrong and blamed the line that states it, but Line \\(4\\) only copies the \\(46\\) from Line \\(3\\). The first mistake is in Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:r1-B"
      },
      {
        "text": "Line \\(3\\) \\((2 × 23 = 46)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((2 × 23 = 46)\\). Doubted doubling, since a notched card has no equal pairs of sides, but going half way round and doubling still works for its outside edge. The extra \\(3\\) cm came in Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:r1-C"
      },
      {
        "text": "Line \\(2\\) \\((20 + 3 = 23)\\)",
        "correct": true,
        "feedback": "Correct. The cut takes \\(3\\) cm off two outer sides and adds two \\(3\\) cm notch edges, so the edge is still \\(4 × 10 = 40\\), so \\(40\\) cm. Line \\(2\\) adds a \\(3\\) cm edge that only replaces a part already counted, so it is the first wrong line."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in the fence round a plot with a corner cut off.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:r1-A",
        "description": "Chose Line \\(1\\) \\((10 + 10 = 20)\\)",
        "rootCause": "Area and Perimeter Confused — Expected the working to start with the card's area, \\(10 × 10\\), mixing up area and perimeter; a perimeter adds sides, and two full \\(10\\) cm sides make half the way round.",
        "remediation": "Line \\(1\\) is right."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r1-B",
        "description": "Chose Line \\(4\\) (The card's perimeter is \\(46\\) cm)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Saw that \\(46\\) cm is wrong and blamed the line that states it, but Line \\(4\\) only copies the \\(46\\) from Line \\(3\\).",
        "remediation": "The first mistake is in Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r1-C",
        "description": "Chose Line \\(3\\) \\((2 × 23 = 46)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted doubling, since a notched card has no equal pairs of sides, but going half way round and doubling still works for its outside edge.",
        "remediation": "The extra \\(3\\) cm came in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "A \\(2\\) cm cube on a \\(5\\) cm cube: how many \\(1\\) cm squares fill the top view?",
    "options": [
      {
        "text": "\\(4\\) squares",
        "correct": false,
        "feedback": "Chose \\(4\\) squares. Counted only the small cube on top, \\(2 × 2 = 4\\), but the big cube's top face shows all round it from above.",
        "misconceptionId": "G6-VIEWNET:r2-A"
      },
      {
        "text": "\\(25\\) squares",
        "correct": true,
        "feedback": "Correct. From above, the \\(5\\) cm cube's top is a \\(5\\) cm by \\(5\\) cm square, and the \\(2\\) cm cube sits inside it, adding no new squares: \\(5 × 5 = 25\\), so \\(25\\) squares."
      },
      {
        "text": "\\(21\\) squares",
        "correct": false,
        "feedback": "Chose \\(21\\) squares. Took away the squares under the small cube, \\(25 − 4 = 21\\), as if it hid them; from above, the small cube's top shows in their place, so none is lost.",
        "misconceptionId": "G6-VIEWNET:r2-C"
      },
      {
        "text": "\\(29\\) squares",
        "correct": false,
        "feedback": "Chose \\(29\\) squares. Added the small cube's top to the big cube's top, \\(25 + 4 = 29\\), but the small cube covers part of the big top, so those squares were counted twice.",
        "misconceptionId": "G6-COUNT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the top view of a stack of cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-VIEWNET:r2-A",
        "description": "Chose \\(4\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Counted only the small cube on top, \\(2 × 2 = 4\\), but the big cube's top face shows all round it from above.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-VIEWNET:r2-C",
        "description": "Chose \\(21\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Took away the squares under the small cube, \\(25 − 4 = 21\\), as if it hid them; from above, the small cube's top shows in their place, so none is lost.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G6-COUNT:r2-D",
        "description": "Chose \\(29\\) squares",
        "rootCause": "Counting Off-By-One — Added the small cube's top to the big cube's top, \\(25 + 4 = 29\\), but the small cube covers part of the big top, so those squares were counted twice.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "Asha writes a \\(4.5\\) ha farm in m². Line \\(1\\): \\(1\\) ha = \\(10\\,000\\) m² Line \\(2\\): \\(4\\) ha = \\(40\\,000\\) m² Line \\(3\\): Half a hectare is \\(5\\,000\\) m² Line \\(4\\): The farm is \\(45\\,000\\) cm² Which line contains the first mistake?",
    "options": [
      {
        "text": "Line \\(1\\) (\\(1\\) ha = \\(10\\,000\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(1\\) ha = \\(10\\,000\\) m²). Took a hectare as \\(1\\,000\\) m² and so judged Line \\(1\\) wrong, but a hectare is a square \\(100\\) m by \\(100\\) m and \\(100 × 100 = 10\\,000\\). Line \\(1\\) is true; the first wrong line is Line \\(4\\).",
        "misconceptionId": "G6-AREAUNIT:r3-A"
      },
      {
        "text": "Line \\(2\\) (\\(4\\) ha = \\(40\\,000\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(4\\) ha = \\(40\\,000\\) m²). Took a hectare as \\(100\\) m², using its \\(100\\) m side once, and expected \\(4\\) ha to be \\(400\\) m². \\(4 × 10\\,000 = 40\\,000\\), so Line \\(2\\) is true.",
        "misconceptionId": "G6-AREAUNIT:r3-B"
      },
      {
        "text": "Line \\(4\\) (The farm is \\(45\\,000\\) cm²)",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) to \\(3\\) are true, and \\(40\\,000 + 5\\,000 = 45\\,000\\), so the farm is \\(45\\,000\\) m²; Line \\(4\\) writes cm², mixing up the hectare with \\(1\\) \\(m^{2} = 10\\,000\\) cm²."
      },
      {
        "text": "Line \\(3\\) (Half a hectare is \\(5\\,000\\) m²)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Half a hectare is \\(5\\,000\\) m²). Halved each side of the hectare square, \\(50 × 50 = 2\\,500\\), but that is a quarter of it. Half of \\(10\\,000\\) is \\(5\\,000\\), so Line \\(3\\) is true.",
        "misconceptionId": "G6-TRIHALF:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked area conversion.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAUNIT:r3-A",
        "description": "Chose Line \\(1\\) (\\(1\\) ha = \\(10\\,000\\) m²)",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took a hectare as \\(1\\,000\\) m² and so judged Line \\(1\\) wrong, but a hectare is a square \\(100\\) m by \\(100\\) m and \\(100 × 100 = 10\\,000\\).",
        "remediation": "Line \\(1\\) is true; the first wrong line is Line \\(4\\)."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r3-B",
        "description": "Chose Line \\(2\\) (\\(4\\) ha = \\(40\\,000\\) m²)",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took a hectare as \\(100\\) m², using its \\(100\\) m side once, and expected \\(4\\) ha to be \\(400\\) m².",
        "remediation": "\\(4 × 10\\,000 = 40\\,000\\), so Line \\(2\\) is true."
      },
      {
        "misconceptionId": "G6-TRIHALF:r3-D",
        "description": "Chose Line \\(3\\) (Half a hectare is \\(5\\,000\\) m²)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved each side of the hectare square, \\(50 × 50 = 2\\,500\\), but that is a quarter of it.",
        "remediation": "Half of \\(10\\,000\\) is \\(5\\,000\\), so Line \\(3\\) is true."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "Asha wraps a \\(6\\) cm by \\(4\\) cm by \\(3\\) cm box. Which line contains the first mistake? Line \\(1\\): top and bottom \\(2 × 24 = 48\\). Line \\(2\\): front and back \\(2 × 18 = 36\\). Line \\(3\\): two ends \\(4 × 3 = 12\\). Line \\(4\\): \\(48 + 36 + 12 = 96\\), so \\(96\\) cm².",
    "options": [
      {
        "text": "Line \\(3\\) (two ends \\(4 × 3 = 12\\))",
        "correct": true,
        "feedback": "Correct. Each end is \\(4 × 3 = 12\\), but a box has two ends, so Line \\(3\\) should give \\(2 × 12 = 24\\). Then \\(48 + 36 + 24 = 108\\), so \\(108\\) cm²; Line \\(4\\) only adds up the wrong Line \\(3\\)."
      },
      {
        "text": "Line \\(2\\) (front and back \\(2 × 18 = 36\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (front and back \\(2 × 18 = 36\\)). Took the front as \\(6\\) cm by \\(4\\) cm like the top and expected \\(24\\) for it; but the front stands on the \\(6\\) cm edge and is \\(3\\) cm high, \\(6 × 3 = 18\\), so Line \\(2\\) is right.",
        "misconceptionId": "G6-WORKBACK:r4-B"
      },
      {
        "text": "Line \\(1\\) (top and bottom \\(2 × 24 = 48\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (top and bottom \\(2 × 24 = 48\\)). Went round the top's edges, \\(6 + 4 + 6 + 4 = 20\\), and expected that perimeter in place of \\(24\\); but a face's area is \\(6 × 4 = 24\\), and two such faces make \\(48\\), so Line \\(1\\) is right.",
        "misconceptionId": "G6-AREAPERIM:r4-C"
      },
      {
        "text": "Line \\(4\\) (\\(48 + 36 + 12 = 96\\), so \\(96\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(48 + 36 + 12 = 96\\), so \\(96\\) cm²). Expected the total to be doubled, \\(2 × 96 = 192\\), as when one face of each pair is added; but Lines \\(1\\) and \\(2\\) already count both faces of a pair, so adding is right here.",
        "misconceptionId": "G6-FACECOUNT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first mistake in a worked surface area of a box; no Stage 6 source covers surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:r4-B",
        "description": "Chose Line \\(2\\) (front and back \\(2 × 18 = 36\\))",
        "rootCause": "Inverse Operation Not Used When Working Back — Took the front as \\(6\\) cm by \\(4\\) cm like the top and expected \\(24\\) for it; but the front stands on the \\(6\\) cm edge and is \\(3\\) cm high, \\(6 × 3 = 18\\), so Line \\(2\\) is right.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r4-C",
        "description": "Chose Line \\(1\\) (top and bottom \\(2 × 24 = 48\\))",
        "rootCause": "Area and Perimeter Confused — Went round the top's edges, \\(6 + 4 + 6 + 4 = 20\\), and expected that perimeter in place of \\(24\\); but a face's area is \\(6 × 4 = 24\\), and two such faces make \\(48\\), so Line \\(1\\) is right.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G6-FACECOUNT:r4-D",
        "description": "Chose Line \\(4\\) (\\(48 + 36 + 12 = 96\\), so \\(96\\) cm²)",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Expected the total to be doubled, \\(2 × 96 = 192\\), as when one face of each pair is added; but Lines \\(1\\) and \\(2\\) already count both faces of a pair, so adding is right here.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "On a \\(64\\) m² square sits a \\(3\\) m high triangle. Which line contains the first mistake? Line \\(1\\): side = \\(8\\), since \\(8 × 8 = 64\\) Line \\(2\\): triangle = \\(8 × 3 = 24\\) Line \\(3\\): \\(24 ÷ 2 = 12\\) Line \\(4\\): total = \\(64 − 12 = 52\\)",
    "options": [
      {
        "text": "Line \\(4\\) (total = \\(64 − 12 = 52\\))",
        "correct": true,
        "feedback": "Correct. The triangle sits on the square, outside it, so its \\(12\\) is added: \\(64 + 12 = 76\\), so \\(76\\) m². Lines \\(1\\) to \\(3\\) are right; Line \\(4\\) takes the triangle away."
      },
      {
        "text": "Line \\(2\\) (triangle = \\(8 × 3 = 24\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (triangle = \\(8 × 3 = 24\\)). Expected the half in the same line, so judged \\(8 × 3 = 24\\) wrong as the triangle's area; Line \\(2\\) is only base × height, and Line \\(3\\) halves it.",
        "misconceptionId": "G6-TRIHALF:r5-B"
      },
      {
        "text": "Line \\(3\\) \\((24 ÷ 2 = 12)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((24 ÷ 2 = 12)\\). Believed a triangle covers its whole base × height, so the halving looked wrong; a triangle is half of its rectangle, \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G6-LINEJUDGE:r5-C"
      },
      {
        "text": "Line \\(1\\) (side = \\(8\\), since \\(8 × 8 = 64\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (side = \\(8\\), since \\(8 × 8 = 64\\)). Shared the \\(64\\) among four sides, expecting \\(64 ÷ 4 = 16\\), as if \\(64\\) m² were a perimeter; a square of side \\(8\\) m covers \\(8 × 8 = 64\\), so Line \\(1\\) is right.",
        "misconceptionId": "G6-AREAPERIM:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong line in a worked compound area with a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:r5-B",
        "description": "Chose Line \\(2\\) (triangle = \\(8 × 3 = 24\\))",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Expected the half in the same line, so judged \\(8 × 3 = 24\\) wrong as the triangle's area; Line \\(2\\) is only base × height, and Line \\(3\\) halves it.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r5-C",
        "description": "Chose Line \\(3\\) \\((24 ÷ 2 = 12)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Believed a triangle covers its whole base × height, so the halving looked wrong; a triangle is half of its rectangle, \\(24 ÷ 2 = 12\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r5-D",
        "description": "Chose Line \\(1\\) (side = \\(8\\), since \\(8 × 8 = 64\\))",
        "rootCause": "Area and Perimeter Confused — Shared the \\(64\\) among four sides, expecting \\(64 ÷ 4 = 16\\), as if \\(64\\) m² were a perimeter; a square of side \\(8\\) m covers \\(8 × 8 = 64\\), so Line \\(1\\) is right.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A right-angled triangle has shorter sides \\(30\\) cm and \\(20\\) cm. Which line contains the first mistake? Line \\(1\\): \\(30 × 20 = 600\\). Line \\(2\\): so the area is \\(600\\) cm². Line \\(3\\): \\(1\\) cm² = \\(100\\) mm². Line \\(4\\): \\(600 × 100 = 60\\,000\\), so \\(60\\,000\\) mm².",
    "options": [
      {
        "text": "Line \\(1\\) \\((30 × 20 = 600)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((30 × 20 = 600)\\). Looked for a slant side to use as the height, but in a right-angled triangle the two shorter sides are the base and the height, so \\(30 × 20 = 600\\) is right.",
        "misconceptionId": "G6-SLANT:r6-A"
      },
      {
        "text": "Line \\(2\\) (so the area is \\(600\\) cm²)",
        "correct": true,
        "feedback": "Correct. A right-angled triangle is half of the \\(30\\) cm by \\(20\\) cm rectangle, so Line \\(2\\) forgot the half: \\(600 ÷ 2 = 300\\), so \\(300\\) cm². Line \\(3\\) is right, and \\(300 × 100 = 30\\,000\\), so the area is \\(30\\,000\\) mm²."
      },
      {
        "text": "Line \\(3\\) (\\(1\\) cm² = \\(100\\) mm²)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(1\\) cm² = \\(100\\) mm²). Applied the length factor, \\(1\\) cm = \\(10\\) mm, to the area and expected \\(10\\) mm²; but a \\(1\\) cm square is \\(10\\) mm by \\(10\\) mm, and \\(10 × 10 = 100\\), so Line \\(3\\) is right.",
        "misconceptionId": "G6-AREAUNIT:r6-C"
      },
      {
        "text": "Line \\(4\\) (\\(600 × 100 = 60\\,000\\), so \\(60\\,000\\) mm²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(600 × 100 = 60\\,000\\), so \\(60\\,000\\) mm²). Blamed the line where the large total appears, but \\(600 × 100 = 60\\,000\\) is a true product of what Line \\(2\\) gave; the half was lost earlier, in Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a triangle's area changed to cm².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SLANT:r6-A",
        "description": "Chose Line \\(1\\) \\((30 × 20 = 600)\\)",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Looked for a slant side to use as the height, but in a right-angled triangle the two shorter sides are the base and the height, so \\(30 × 20 = 600\\) is right.",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r6-C",
        "description": "Chose Line \\(3\\) (\\(1\\) cm² = \\(100\\) mm²)",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Applied the length factor, \\(1\\) cm = \\(10\\) mm, to the area and expected \\(10\\) mm²; but a \\(1\\) cm square is \\(10\\) mm by \\(10\\) mm, and \\(10 × 10 = 100\\), so Line \\(3\\) is right.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r6-D",
        "description": "Chose Line \\(4\\) (\\(600 × 100 = 60\\,000\\), so \\(60\\,000\\) mm²)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the line where the large total appears, but \\(600 × 100 = 60\\,000\\) is a true product of what Line \\(2\\) gave; the half was lost earlier, in Line \\(2\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes",
    "question": "An \\(11\\) m by \\(8\\) m plot loses a square corner, leaving \\(52\\) m². Find the square's side.",
    "options": [
      {
        "text": "\\(9\\) m",
        "correct": false,
        "feedback": "Chose \\(9\\) m. Divided the cut's area by \\(4\\), \\(36 ÷ 4 = 9\\), the step for a side from a perimeter, not from an area. \\(6 × 6 = 36\\), so the side is \\(6\\) m.",
        "misconceptionId": "G6-AREAPERIM:r7-A"
      },
      {
        "text": "\\(13\\) m",
        "correct": false,
        "feedback": "Chose \\(13\\) m. Worked from the \\(52\\) m² that is left instead of the cut, and divided it by \\(4\\), \\(52 ÷ 4 = 13\\), as if it were a perimeter. The cut is \\(88 − 52 = 36\\) m², and \\(6 × 6 = 36\\), so \\(6\\) m.",
        "misconceptionId": "G6-AREAPERIM:r7-B"
      },
      {
        "text": "\\(6\\) m",
        "correct": true,
        "feedback": "Correct. Work back: \\(11 × 8 = 88\\), so the square cut off is \\(88 − 52 = 36\\) m², and \\(6 × 6 = 36\\), so its side is \\(6\\) m."
      },
      {
        "text": "\\(18\\) m",
        "correct": false,
        "feedback": "Chose \\(18\\) m. Halved the cut's area, \\(36 ÷ 2 = 18\\), as if the area were side + side, but a square's area is side × side. \\(6 × 6 = 36\\), so \\(6\\) m.",
        "misconceptionId": "G6-TRIHALF:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing side of a compound shape from its area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AREAPERIM:r7-A",
        "description": "Chose \\(9\\) m",
        "rootCause": "Area and Perimeter Confused — Divided the cut's area by \\(4\\), \\(36 ÷ 4 = 9\\), the step for a side from a perimeter, not from an area.",
        "remediation": "\\(6 × 6 = 36\\), so the side is \\(6\\) m."
      },
      {
        "misconceptionId": "G6-AREAPERIM:r7-B",
        "description": "Chose \\(13\\) m",
        "rootCause": "Area and Perimeter Confused — Worked from the \\(52\\) m² that is left instead of the cut, and divided it by \\(4\\), \\(52 ÷ 4 = 13\\), as if it were a perimeter.",
        "remediation": "The cut is \\(88 − 52 = 36\\) m², and \\(6 × 6 = 36\\), so \\(6\\) m."
      },
      {
        "misconceptionId": "G6-TRIHALF:r7-D",
        "description": "Chose \\(18\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the cut's area, \\(36 ÷ 2 = 18\\), as if the area were side + side, but a square's area is side × side.",
        "remediation": "\\(6 × 6 = 36\\), so \\(6\\) m."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "3D shapes, views and nets",
    "question": "Squares of \\(9\\) cm² make a \\(45\\) cm² plan. How many more does a cube net need?",
    "options": [
      {
        "text": "\\(3\\) more squares",
        "correct": false,
        "feedback": "Chose \\(3\\) more squares. Took a cube to have \\(8\\) faces, the number of its vertices: \\(45 ÷ 9 = 5\\) and \\(8 − 5 = 3\\), but a cube has only \\(6\\) faces.",
        "misconceptionId": "G6-SOLIDPARTS:r8-A"
      },
      {
        "text": "\\(7\\) more squares",
        "correct": false,
        "feedback": "Chose \\(7\\) more squares. Gave the cube its \\(12\\) edges as faces: \\(45 ÷ 9 = 5\\) and \\(12 − 5 = 7\\), but a cube has \\(12\\) edges and only \\(6\\) faces.",
        "misconceptionId": "G6-SOLIDPARTS:r8-B"
      },
      {
        "text": "\\(2\\) more squares",
        "correct": false,
        "feedback": "Chose \\(2\\) more squares. Built the net with \\(7\\) squares, one too many: \\(45 ÷ 9 = 5\\) and \\(7 − 5 = 2\\), but a cube's net has exactly \\(6\\) squares, one per face.",
        "misconceptionId": "G6-VIEWNET:r8-C"
      },
      {
        "text": "\\(1\\) more square",
        "correct": true,
        "feedback": "Correct. \\(45 ÷ 9 = 5\\), so the plan has \\(5\\) squares. A cube's net has one square for each of its \\(6\\) faces: \\(6 − 5 = 1\\), so \\(1\\) more square."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the squares of a net from its area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLIDPARTS:r8-A",
        "description": "Chose \\(3\\) more squares",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took a cube to have \\(8\\) faces, the number of its vertices: \\(45 ÷ 9 = 5\\) and \\(8 − 5 = 3\\), but a cube has only \\(6\\) faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-SOLIDPARTS:r8-B",
        "description": "Chose \\(7\\) more squares",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Gave the cube its \\(12\\) edges as faces: \\(45 ÷ 9 = 5\\) and \\(12 − 5 = 7\\), but a cube has \\(12\\) edges and only \\(6\\) faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G6-VIEWNET:r8-C",
        "description": "Chose \\(2\\) more squares",
        "rootCause": "View or Net Misread (3D Shapes) — Built the net with \\(7\\) squares, one too many: \\(45 ÷ 9 = 5\\) and \\(7 − 5 = 2\\), but a cube's net has exactly \\(6\\) squares, one per face.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units of area and hectares",
    "question": "\\(4\\) m² exceeds a triangle, base \\(24\\) cm, height \\(25\\) cm, by how many cm²?",
    "options": [
      {
        "text": "\\(39\\,700\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(4 × 10\\,000 = 40\\,000\\), so \\(4\\) m² is \\(40\\,000\\) cm². \\(24 × 25 = 600\\) and \\(600 ÷ 2 = 300\\), so the triangle is \\(300\\) cm². \\(40\\,000 − 300 = 39\\,700\\), so \\(39\\,700\\) cm²."
      },
      {
        "text": "\\(39\\,400\\) cm²",
        "correct": false,
        "feedback": "Chose \\(39\\,400\\) cm². Forgot to halve for the triangle and used \\(24 × 25 = 600\\), then \\(40\\,000 − 600 = 39\\,400\\). The triangle is \\(600 ÷ 2 = 300\\), so \\(300\\) cm², and \\(40\\,000 − 300 = 39\\,700\\), so \\(39\\,700\\) cm².",
        "misconceptionId": "G6-TRIHALF:r9-B"
      },
      {
        "text": "\\(40\\,300\\) cm²",
        "correct": false,
        "feedback": "Chose \\(40\\,300\\) cm². Added the triangle to the \\(40\\,000\\) cm², \\(40\\,000 + 300 = 40\\,300\\), where \"how many larger\" needs a subtraction. \\(40\\,000 − 300 = 39\\,700\\), so \\(39\\,700\\) cm².",
        "misconceptionId": "G6-COMPOUND:r9-C"
      },
      {
        "text": "\\(3\\,700\\) cm²",
        "correct": false,
        "feedback": "Chose \\(3\\,700\\) cm². Took \\(4\\) m² as \\(4\\,000\\) cm², counting \\(1\\,000\\) cm² in each m², then \\(4\\,000 − 300 = 3\\,700\\). \\(4 × 10\\,000 = 40\\,000\\) and \\(40\\,000 − 300 = 39\\,700\\), so \\(39\\,700\\) cm².",
        "misconceptionId": "G6-AREAUNIT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two worked-out areas given in different units.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:r9-B",
        "description": "Chose \\(39\\,400\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Forgot to halve for the triangle and used \\(24 × 25 = 600\\), then \\(40\\,000 − 600 = 39\\,400\\).",
        "remediation": "The triangle is \\(600 ÷ 2 = 300\\), so \\(300\\) cm², and \\(40\\,000 − 300 = 39\\,700\\), so \\(39\\,700\\) cm²."
      },
      {
        "misconceptionId": "G6-COMPOUND:r9-C",
        "description": "Chose \\(40\\,300\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the triangle to the \\(40\\,000\\) cm², \\(40\\,000 + 300 = 40\\,300\\), where \"how many larger\" needs a subtraction.",
        "remediation": "\\(40\\,000 − 300 = 39\\,700\\), so \\(39\\,700\\) cm²."
      },
      {
        "misconceptionId": "G6-AREAUNIT:r9-D",
        "description": "Chose \\(3\\,700\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(4\\) m² as \\(4\\,000\\) cm², counting \\(1\\,000\\) cm² in each m², then \\(4\\,000 − 300 = 3\\,700\\).",
        "remediation": "\\(4 × 10\\,000 = 40\\,000\\) and \\(40\\,000 − 300 = 39\\,700\\), so \\(39\\,700\\) cm²."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume and surface area of cubes and cuboids",
    "question": "A \\(5\\) cm deep podium's end is two squares, \\(4\\) cm and \\(2\\) cm. What is its volume?",
    "options": [
      {
        "text": "\\(120\\) cm³",
        "correct": false,
        "feedback": "Chose \\(120\\) cm³. Filled in the gap and treated the end as one \\(6\\) cm by \\(4\\) cm rectangle, \\(6 × 4 = 24\\) and \\(24 × 5 = 120\\); the small square is only \\(2\\) cm tall, so the end is \\(16 + 4 = 20\\), and \\(20 × 5 = 100\\).",
        "misconceptionId": "G6-COMPOUND:r10-A"
      },
      {
        "text": "\\(60\\) cm³",
        "correct": false,
        "feedback": "Chose \\(60\\) cm³. Doubled each side instead of multiplying it by itself, \\(4 × 2 = 8\\), then \\(8 + 4 = 12\\) and \\(12 × 5 = 60\\); the big square is \\(4 × 4 = 16\\), so \\(16 + 4 = 20\\) and \\(20 × 5 = 100\\).",
        "misconceptionId": "G6-OPSWAP:r10-B"
      },
      {
        "text": "\\(100\\) cm³",
        "correct": true,
        "feedback": "Correct. The squares are \\(4 × 4 = 16\\) and \\(2 × 2 = 4\\), so the end is \\(16 + 4 = 20\\), an end of \\(20\\) cm². Each \\(1\\) cm of depth holds \\(20\\) cubes of \\(1\\) cm³, so \\(20 × 5 = 100\\), which is \\(100\\) cm³."
      },
      {
        "text": "\\(72\\) cm³",
        "correct": false,
        "feedback": "Chose \\(72\\) cm³. Treated each square as the face of a cube and added the cubes, \\(4 × 4 × 4 = 64\\) and \\(2 × 2 × 2 = 8\\), \\(64 + 8 = 72\\); the podium is \\(5\\) cm deep, so \\(20 × 5 = 100\\).",
        "misconceptionId": "G6-COMPOUND:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the volume of a step from its L-shaped end and its depth; no Stage 6 source covers volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPOUND:r10-A",
        "description": "Chose \\(120\\) cm³",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Filled in the gap and treated the end as one \\(6\\) cm by \\(4\\) cm rectangle, \\(6 × 4 = 24\\) and \\(24 × 5 = 120\\); the small square is only \\(2\\) cm tall, so the end is \\(16 + 4 = 20\\), and \\(20 × 5 = 100\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G6-OPSWAP:r10-B",
        "description": "Chose \\(60\\) cm³",
        "rootCause": "Wrong Operation Substituted — Doubled each side instead of multiplying it by itself, \\(4 × 2 = 8\\), then \\(8 + 4 = 12\\) and \\(12 × 5 = 60\\); the big square is \\(4 × 4 = 16\\), so \\(16 + 4 = 20\\) and \\(20 × 5 = 100\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COMPOUND:r10-D",
        "description": "Chose \\(72\\) cm³",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Treated each square as the face of a cube and added the cubes, \\(4 × 4 × 4 = 64\\) and \\(2 × 2 × 2 = 8\\), \\(64 + 8 = 72\\); the podium is \\(5\\) cm deep, so \\(20 × 5 = 100\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Area of a triangle and compound shapes",
    "question": "A \\(7\\) cm cube's face loses a triangle, base \\(6\\) cm, \\(4\\) cm high. What area is left?",
    "options": [
      {
        "text": "\\(25\\) cm²",
        "correct": false,
        "feedback": "Chose \\(25\\) cm². Took away \\(6 × 4 = 24\\) without halving: \\(49 − 24 = 25\\); the triangle is \\(24 ÷ 2 = 12\\), so \\(49 − 12 = 37\\).",
        "misconceptionId": "G6-TRIHALF:r11-A"
      },
      {
        "text": "\\(37\\) cm²",
        "correct": true,
        "feedback": "Correct. Every face of a cube is a square, here \\(7 × 7 = 49\\). The triangle is \\(6 × 4 = 24\\) and \\(24 ÷ 2 = 12\\), so \\(49 − 12 = 37\\), and \\(37\\) cm² of the face remain."
      },
      {
        "text": "\\(39\\) cm²",
        "correct": false,
        "feedback": "Chose \\(39\\) cm². Removed the base plus the height, \\(6 + 4 = 10\\), so \\(49 − 10 = 39\\); the triangle covers \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G6-VOLLAYER:r11-C"
      },
      {
        "text": "\\(331\\) cm²",
        "correct": false,
        "feedback": "Chose \\(331\\) cm². Worked out the cube's volume, \\(7 × 7 × 7 = 343\\), and took the triangle from it, \\(343 − 12 = 331\\); one face is a \\(7\\) cm square, \\(7 × 7 = 49\\).",
        "misconceptionId": "G6-VOLSA:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a triangle cut from one face of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:r11-A",
        "description": "Chose \\(25\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took away \\(6 × 4 = 24\\) without halving: \\(49 − 24 = 25\\); the triangle is \\(24 ÷ 2 = 12\\), so \\(49 − 12 = 37\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-VOLLAYER:r11-C",
        "description": "Chose \\(39\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Removed the base plus the height, \\(6 + 4 = 10\\), so \\(49 − 10 = 39\\); the triangle covers \\(24 ÷ 2 = 12\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G6-VOLSA:r11-D",
        "description": "Chose \\(331\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Worked out the cube's volume, \\(7 × 7 × 7 = 343\\), and took the triangle from it, \\(343 − 12 = 331\\); one face is a \\(7\\) cm square, \\(7 × 7 = 49\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many \\(1\\) m² tiles cover a \\(10\\) m square under a triangle \\(10\\) m wide, \\(5\\) m high?",
    "options": [
      {
        "text": "\\(150\\) tiles",
        "correct": false,
        "feedback": "Chose \\(150\\) tiles. Forgot the triangle's half and carried it into the tile count, \\(10 × 5 = 50\\) and \\(100 + 50 = 150\\); the triangle is half of \\(50\\), which is \\(25\\), so \\(100 + 25 = 125\\) tiles.",
        "misconceptionId": "G6-TRIHALF:r12-A"
      },
      {
        "text": "\\(75\\) tiles",
        "correct": false,
        "feedback": "Chose \\(75\\) tiles. Halved the whole shape instead of the triangle only, \\(100 + 50 = 150\\) and \\(150 ÷ 2 = 75\\); only the triangle is halved: \\(50 ÷ 2 = 25\\), so \\(100 + 25 = 125\\) tiles.",
        "misconceptionId": "G6-TRIHALF:r12-B"
      },
      {
        "text": "\\(100\\) tiles",
        "correct": false,
        "feedback": "Chose \\(100\\) tiles. Halved the square instead of the triangle, \\(100 ÷ 2 = 50\\) and \\(50 + 50 = 100\\); the square stays whole, \\(10 × 10 = 100\\), and the triangle is \\(50 ÷ 2 = 25\\), so \\(100 + 25 = 125\\) tiles.",
        "misconceptionId": "G6-TRIHALF:r12-C"
      },
      {
        "text": "\\(125\\) tiles",
        "correct": true,
        "feedback": "Correct. The square is \\(10 × 10 = 100\\), so \\(100\\) m². The triangle has base \\(10\\) m along the square's top and height \\(5\\) m: \\(10 × 5 = 50\\) and \\(50 ÷ 2 = 25\\), so \\(25\\) m². Together \\(100 + 25 = 125\\), so \\(125\\) tiles of \\(1\\) m², with tiles cut along the sloping edges."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the tiles on a wall made of a rectangle and a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRIHALF:r12-A",
        "description": "Chose \\(150\\) tiles",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Forgot the triangle's half and carried it into the tile count, \\(10 × 5 = 50\\) and \\(100 + 50 = 150\\); the triangle is half of \\(50\\), which is \\(25\\), so \\(100 + 25 = 125\\) tiles.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:r12-B",
        "description": "Chose \\(75\\) tiles",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the whole shape instead of the triangle only, \\(100 + 50 = 150\\) and \\(150 ÷ 2 = 75\\); only the triangle is halved: \\(50 ÷ 2 = 25\\), so \\(100 + 25 = 125\\) tiles.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G6-TRIHALF:r12-C",
        "description": "Chose \\(100\\) tiles",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the square instead of the triangle, \\(100 ÷ 2 = 50\\) and \\(50 + 50 = 100\\); the square stays whole, \\(10 × 10 = 100\\), and the triangle is \\(50 ÷ 2 = 25\\), so \\(100 + 25 = 125\\) tiles.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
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
  title: "Perimeter, Area and Volume — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Perimeter and area of rectilinear shapes, units of area and hectares, the area of a triangle and compound shapes, 3D shapes, views and nets, volume and surface area of cubes and cuboids, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including working back from an area or a volume to a length; finding the first mistake in a worked solution; and deciding whether a claim holds in every case. Many questions join two ideas, so write your working before you choose. It is untimed. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
