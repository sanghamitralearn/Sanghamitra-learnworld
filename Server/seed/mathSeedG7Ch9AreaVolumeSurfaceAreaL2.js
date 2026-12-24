// Area, Volume and Surface Area — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-area-volume-surface-area-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch9AreaVolumeSurfaceAreaL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-9-area-volume-surface-area";
const CHAPTER_NAME = "Area, Volume and Surface Area";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Perimeter and area of rectilinear shapes and paths",
  "C2": "Triangles, parallelograms and rhombi",
  "C3": "Trapezium and compound areas",
  "C4": "Units of area and distance",
  "C5": "Volume",
  "C6": "Surface area"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "A square tile has perimeter \\(20\\) cm. Find its side.",
    "options": [
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Divided the perimeter by \\(2\\) \\((20 ÷ 2 = 10)\\) instead of by \\(4\\); a square has four equal sides, so one side is \\(20 ÷ 4 = 5\\) cm.",
        "misconceptionId": "G7-AREAPERIM:w1-A"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Subtracted \\(4\\) from the perimeter \\((20 − 4 = 16)\\); the four equal sides share the perimeter, so one side is \\(20 ÷ 4 = 5\\) cm.",
        "misconceptionId": "G7-AREAPERIM:w1-B"
      },
      {
        "text": "\\(5\\) cm",
        "correct": true,
        "feedback": "Correct. The four equal sides add up to \\(20\\) cm, so one side is \\(20 ÷ 4 = 5\\) cm."
      },
      {
        "text": "\\(80\\) cm",
        "correct": false,
        "feedback": "Chose \\(80\\) cm. Multiplied the perimeter by \\(4\\) \\((20 × 4 = 80)\\), which goes the wrong way; four sides add up to \\(20\\) cm, so one side is \\(20 ÷ 4 = 5\\) cm.",
        "misconceptionId": "G7-AREAPERIM:w1-D"
      }
    ],
    "retryHint": "Four equal sides add up to the perimeter, so share the perimeter equally among the four sides.",
    "backward": "No Stage 7 source covers a missing side of a rectangle from its area or perimeter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:w1-A",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Area and Perimeter Confused — Divided the perimeter by \\(2\\) \\((20 ÷ 2 = 10)\\) instead of by \\(4\\); a square has four equal sides, so one side is \\(20 ÷ 4 = 5\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w1-B",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Area and Perimeter Confused — Subtracted \\(4\\) from the perimeter \\((20 − 4 = 16)\\); the four equal sides share the perimeter, so one side is \\(20 ÷ 4 = 5\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w1-D",
        "description": "Chose \\(80\\) cm",
        "rootCause": "Area and Perimeter Confused — Multiplied the perimeter by \\(4\\) \\((20 × 4 = 80)\\), which goes the wrong way; four sides add up to \\(20\\) cm, so one side is \\(20 ÷ 4 = 5\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A plot is \\(3\\) ha. Find its area in m².",
    "options": [
      {
        "text": "\\(30000\\) m²",
        "correct": true,
        "feedback": "Correct. \\(1\\) ha is \\(10000\\) m², so \\(3\\) ha is \\(3 × 10000 = 30000\\) m²."
      },
      {
        "text": "\\(300\\) m²",
        "correct": false,
        "feedback": "Chose \\(300\\) m². Multiplied by \\(100\\) \\((3 × 100 = 300)\\), taking \\(1\\) ha as \\(100\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(3 × 10000 = 30000\\).",
        "misconceptionId": "G7-AREAUNIT:w2-B"
      },
      {
        "text": "\\(30\\) m²",
        "correct": false,
        "feedback": "Chose \\(30\\) m². Multiplied by \\(10\\) \\((3 × 10 = 30)\\), keeping only one zero; \\(1\\) ha is \\(10000\\) m², so \\(3 × 10000 = 30000\\).",
        "misconceptionId": "G7-AREAUNIT:w2-C"
      },
      {
        "text": "\\(3000\\) m²",
        "correct": false,
        "feedback": "Chose \\(3000\\) m². Multiplied by \\(1000\\) \\((3 × 1000 = 3000)\\), taking \\(1\\) ha as \\(1000\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(3 × 10000 = 30000\\).",
        "misconceptionId": "G7-AREAUNIT:w2-D"
      }
    ],
    "retryHint": "A hectare is a square \\(100\\) m by \\(100\\) m; find its area in m², then multiply by the number of hectares.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:w2-B",
        "description": "Chose \\(300\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied by \\(100\\) \\((3 × 100 = 300)\\), taking \\(1\\) ha as \\(100\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(3 × 10000 = 30000\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:w2-C",
        "description": "Chose \\(30\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied by \\(10\\) \\((3 × 10 = 30)\\), keeping only one zero; \\(1\\) ha is \\(10000\\) m², so \\(3 × 10000 = 30000\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:w2-D",
        "description": "Chose \\(3000\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied by \\(1000\\) \\((3 × 1000 = 3000)\\), taking \\(1\\) ha as \\(1000\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(3 × 10000 = 30000\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "\\(AB = 20\\) m, \\(AD = 13\\) m, and the perpendicular from D to AB is \\(11\\) m. Which is the height?",
    "options": [
      {
        "text": "\\(33\\) m",
        "correct": false,
        "feedback": "Chose \\(33\\) m. Added the two sides, \\(20 + 13 = 33\\) m, which is neither a side nor a perpendicular. The height is the perpendicular from D to AB: \\(11\\) m.",
        "misconceptionId": "G7-AREAPERIM:w3-A"
      },
      {
        "text": "\\(13\\) m",
        "correct": false,
        "feedback": "Chose \\(13\\) m. Took the slant side \\(AD = 13\\) m as the height. AD is not perpendicular to AB; the perpendicular from D to AB is \\(11\\) m.",
        "misconceptionId": "G7-SLANT:w3-B"
      },
      {
        "text": "\\(7\\) m",
        "correct": false,
        "feedback": "Chose \\(7\\) m. Subtracted the two sides, \\(20 − 13 = 7\\) m, as if the height were the difference of the sides. The height is the perpendicular from D to AB: \\(11\\) m.",
        "misconceptionId": "G7-VOLLAYER:w3-C"
      },
      {
        "text": "\\(11\\) m",
        "correct": true,
        "feedback": "Correct. The height on base AB is the perpendicular from D to AB, \\(11\\) m; the slant side \\(AD = 13\\) m is not a height."
      }
    ],
    "retryHint": "A height meets the base at a right angle; ask which given length does that.",
    "backward": "No Stage 7 source covers the height of a parallelogram against its slant side; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:w3-A",
        "description": "Chose \\(33\\) m",
        "rootCause": "Area and Perimeter Confused — Added the two sides, \\(20 + 13 = 33\\) m, which is neither a side nor a perpendicular.",
        "remediation": "The height is the perpendicular from D to AB: \\(11\\) m."
      },
      {
        "misconceptionId": "G7-SLANT:w3-B",
        "description": "Chose \\(13\\) m",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Took the slant side \\(AD = 13\\) m as the height.",
        "remediation": "AD is not perpendicular to AB; the perpendicular from D to AB is \\(11\\) m."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w3-C",
        "description": "Chose \\(7\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Subtracted the two sides, \\(20 − 13 = 7\\) m, as if the height were the difference of the sides.",
        "remediation": "The height is the perpendicular from D to AB: \\(11\\) m."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Find the volume of a cube-shaped box of edge \\(4\\) m.",
    "options": [
      {
        "text": "\\(12\\) m³",
        "correct": false,
        "feedback": "Chose \\(12\\) m³. Multiplied the edge by \\(3\\), \\(3 × 4 = 12\\), instead of multiplying three edges together: \\(4 × 4 × 4 = 64\\) m³.",
        "misconceptionId": "G7-OPSWAP:w4-A"
      },
      {
        "text": "\\(64\\) m³",
        "correct": true,
        "feedback": "Correct. Multiply the three equal edges: \\(4 × 4 × 4 = 64\\) m³."
      },
      {
        "text": "\\(16\\) m³",
        "correct": false,
        "feedback": "Chose \\(16\\) m³. Multiplied two edges, \\(4 × 4 = 16\\), the area of one face, and stopped. Multiply by the third edge: \\(16 × 4 = 64\\) m³.",
        "misconceptionId": "G7-AREAPERIM:w4-C"
      },
      {
        "text": "\\(96\\) m³",
        "correct": false,
        "feedback": "Chose \\(96\\) m³. Multiplied \\(6 × 4 × 4 = 96\\), adding up six faces, which is the surface area. The volume is \\(4 × 4 × 4 = 64\\) m³.",
        "misconceptionId": "G7-VOLSA:w4-D"
      }
    ],
    "retryHint": "Multiply the edge by itself, then by the edge again.",
    "backward": "No Stage 7 source covers the volume of a cube; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w4-A",
        "description": "Chose \\(12\\) m³",
        "rootCause": "Wrong Operation Substituted — Multiplied the edge by \\(3\\), \\(3 × 4 = 12\\), instead of multiplying three edges together: \\(4 × 4 × 4 = 64\\) m³.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w4-C",
        "description": "Chose \\(16\\) m³",
        "rootCause": "Area and Perimeter Confused — Multiplied two edges, \\(4 × 4 = 16\\), the area of one face, and stopped.",
        "remediation": "Multiply by the third edge: \\(16 × 4 = 64\\) m³."
      },
      {
        "misconceptionId": "G7-VOLSA:w4-D",
        "description": "Chose \\(96\\) m³",
        "rootCause": "Volume and Surface Area Confused — Multiplied \\(6 × 4 × 4 = 96\\), adding up six faces, which is the surface area.",
        "remediation": "The volume is \\(4 × 4 × 4 = 64\\) m³."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "A wall is a trapezium, AB ∥ DC, \\(AB = 19\\) m, \\(DC = 15\\) m, \\(h = 6\\) m. Find its area.",
    "options": [
      {
        "text": "\\(204\\) m²",
        "correct": false,
        "feedback": "Chose \\(204\\) m². Added the parallel sides and multiplied by the height without halving (\\(19 + 15 = 34\\), \\(34 × 6 = 204\\)); halve the sum first, \\(34 ÷ 2 = 17\\), then \\(17 × 6 = 102\\).",
        "misconceptionId": "G7-TRIHALF:w5-A"
      },
      {
        "text": "\\(285\\) m²",
        "correct": false,
        "feedback": "Chose \\(285\\) m². Multiplied the two parallel sides \\((19 × 15 = 285)\\) and never used the height; the area is the average \\(17\\) times the height \\(6\\), which is \\(102\\).",
        "misconceptionId": "G7-VOLLAYER:w5-B"
      },
      {
        "text": "\\(114\\) m²",
        "correct": false,
        "feedback": "Chose \\(114\\) m². Used only the longer side AB as the base \\((19 × 6 = 114)\\); the base is the average of AB and DC, \\((19 + 15) ÷ 2 = 17\\), so \\(17 × 6 = 102\\).",
        "misconceptionId": "G7-PERIMEXPR:w5-C"
      },
      {
        "text": "\\(102\\) m²",
        "correct": true,
        "feedback": "Correct. \\((19 + 15) ÷ 2 = 17\\), then \\(17 × 6 = 102\\) m²."
      }
    ],
    "retryHint": "Find the average of the two parallel sides first, then multiply it by the height.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:w5-A",
        "description": "Chose \\(204\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving (\\(19 + 15 = 34\\), \\(34 × 6 = 204\\)); halve the sum first, \\(34 ÷ 2 = 17\\), then \\(17 × 6 = 102\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w5-B",
        "description": "Chose \\(285\\) m²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the two parallel sides \\((19 × 15 = 285)\\) and never used the height; the area is the average \\(17\\) times the height \\(6\\), which is \\(102\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:w5-C",
        "description": "Chose \\(114\\) m²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Used only the longer side AB as the base \\((19 × 6 = 114)\\); the base is the average of AB and DC, \\((19 + 15) ÷ 2 = 17\\), so \\(17 × 6 = 102\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A cuboid's top is \\(9\\) cm by \\(3\\) cm. Find the area of its top and bottom.",
    "options": [
      {
        "text": "\\(24\\) cm²",
        "correct": false,
        "feedback": "Chose \\(24\\) cm². Added the sides, \\(9 + 3 = 12\\), and doubled it, \\(2 × 12 = 24\\), instead of multiplying them; one face is \\(9 × 3 = 27\\) cm², so two faces are \\(54\\) cm².",
        "misconceptionId": "G7-OPSWAP:w6-A"
      },
      {
        "text": "\\(27\\) cm²",
        "correct": false,
        "feedback": "Chose \\(27\\) cm². Found one face, \\(9 × 3 = 27\\) cm², and stopped; the bottom is another \\(27\\) cm², so \\(27 + 27 = 54\\) cm².",
        "misconceptionId": "G7-FACECOUNT:w6-B"
      },
      {
        "text": "\\(54\\) cm²",
        "correct": true,
        "feedback": "Correct. The top is \\(9 × 3 = 27\\) cm² and the bottom is the same, so \\(2 × 27 = 54\\) cm²."
      },
      {
        "text": "\\(108\\) cm²",
        "correct": false,
        "feedback": "Chose \\(108\\) cm². Doubled the pair again, \\(2 × 54 = 108\\) cm², counting four faces; only the top and the bottom are asked, \\(2 × 27 = 54\\) cm².",
        "misconceptionId": "G7-FACECOUNT:w6-D"
      }
    ],
    "retryHint": "Find the area of the top rectangle, then count both faces.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w6-A",
        "description": "Chose \\(24\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the sides, \\(9 + 3 = 12\\), and doubled it, \\(2 × 12 = 24\\), instead of multiplying them; one face is \\(9 × 3 = 27\\) cm², so two faces are \\(54\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-FACECOUNT:w6-B",
        "description": "Chose \\(27\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Found one face, \\(9 × 3 = 27\\) cm², and stopped; the bottom is another \\(27\\) cm², so \\(27 + 27 = 54\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:w6-D",
        "description": "Chose \\(108\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Doubled the pair again, \\(2 × 54 = 108\\) cm², counting four faces; only the top and the bottom are asked, \\(2 × 27 = 54\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "A triangle has base \\(17\\) cm and height \\(6\\) cm. Find its area.",
    "options": [
      {
        "text": "\\(51\\) cm²",
        "correct": true,
        "feedback": "Correct. A triangle is half of base times height: \\(17 × 6 ÷ 2 = 102 ÷ 2 = 51\\) cm²."
      },
      {
        "text": "\\(46\\) cm²",
        "correct": false,
        "feedback": "Chose \\(46\\) cm². Added the base and the height and doubled, \\((17 + 6) × 2 = 46\\) cm², which is a perimeter-style sum and not an area. Multiply and halve instead: \\(17 × 6 ÷ 2 = 51\\) cm².",
        "misconceptionId": "G7-AREAPERIM:w7-B"
      },
      {
        "text": "\\(102\\) cm²",
        "correct": false,
        "feedback": "Chose \\(102\\) cm². Multiplied the base by the height, \\(17 × 6 = 102\\) cm², and stopped. A triangle is half of that product: \\(102 ÷ 2 = 51\\) cm².",
        "misconceptionId": "G7-VOLLAYER:w7-C"
      },
      {
        "text": "\\(23\\) cm²",
        "correct": false,
        "feedback": "Chose \\(23\\) cm². Added the base and the height, \\(17 + 6 = 23\\) cm², instead of multiplying them. Multiply and halve: \\(17 × 6 ÷ 2 = 51\\) cm².",
        "misconceptionId": "G7-OPSWAP:w7-D"
      }
    ],
    "retryHint": "Multiply base by height, then ask what part of that product a triangle is.",
    "backward": "The area of a triangle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:w7-B",
        "description": "Chose \\(46\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the base and the height and doubled, \\((17 + 6) × 2 = 46\\) cm², which is a perimeter-style sum and not an area.",
        "remediation": "Multiply and halve instead: \\(17 × 6 ÷ 2 = 51\\) cm²."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w7-C",
        "description": "Chose \\(102\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the base by the height, \\(17 × 6 = 102\\) cm², and stopped.",
        "remediation": "A triangle is half of that product: \\(102 ÷ 2 = 51\\) cm²."
      },
      {
        "misconceptionId": "G7-OPSWAP:w7-D",
        "description": "Chose \\(23\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the base and the height, \\(17 + 6 = 23\\) cm², instead of multiplying them.",
        "remediation": "Multiply and halve: \\(17 × 6 ÷ 2 = 51\\) cm²."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "A cuboid hall has floor area \\(12\\) m² and height \\(4\\) m. Find its volume.",
    "options": [
      {
        "text": "\\(16\\) m³",
        "correct": false,
        "feedback": "Chose \\(16\\) m³. Added the floor area and the height, \\(12 + 4 = 16\\), but a volume multiplies them: \\(12 × 4 = 48\\) m³.",
        "misconceptionId": "G7-VOLLAYER:w8-A"
      },
      {
        "text": "\\(48\\) m³",
        "correct": true,
        "feedback": "Correct. The floor area is one layer \\(1\\) m high, so \\(4\\) layers hold \\(12 × 4 = 48\\) m³."
      },
      {
        "text": "\\(3\\) m³",
        "correct": false,
        "feedback": "Chose \\(3\\) m³. Divided the floor area by the height, \\(12 ÷ 4 = 3\\), but the layers are counted by multiplying: \\(12 × 4 = 48\\) m³.",
        "misconceptionId": "G7-VOLLAYER:w8-C"
      },
      {
        "text": "\\(24\\) m³",
        "correct": false,
        "feedback": "Chose \\(24\\) m³. Halved the product, \\(12 × 4 ÷ 2 = 24\\), as for a triangle; a cuboid keeps the whole product: \\(12 × 4 = 48\\) m³.",
        "misconceptionId": "G7-TRIHALF:w8-D"
      }
    ],
    "retryHint": "The floor area is the first layer, \\(1\\) m high; count the layers.",
    "backward": "No Stage 7 source covers the volume of a cuboid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:w8-A",
        "description": "Chose \\(16\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the floor area and the height, \\(12 + 4 = 16\\), but a volume multiplies them: \\(12 × 4 = 48\\) m³.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w8-C",
        "description": "Chose \\(3\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the floor area by the height, \\(12 ÷ 4 = 3\\), but the layers are counted by multiplying: \\(12 × 4 = 48\\) m³.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-TRIHALF:w8-D",
        "description": "Chose \\(24\\) m³",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the product, \\(12 × 4 ÷ 2 = 24\\), as for a triangle; a cuboid keeps the whole product: \\(12 × 4 = 48\\) m³.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "\\(1\\) ft = \\(12\\) in. A frame is \\(36\\) in by \\(24\\) in. Find its perimeter in ft.",
    "options": [
      {
        "text": "\\(5\\) ft",
        "correct": false,
        "feedback": "Chose \\(5\\) ft. Changed the sides to \\(3\\) ft and \\(2\\) ft and added them once \\((3 + 2 = 5)\\), leaving out the other two sides; the perimeter is \\(2 × 5 = 10\\) ft.",
        "misconceptionId": "G7-AREAPERIM:d1-A"
      },
      {
        "text": "\\(120\\) in",
        "correct": false,
        "feedback": "Chose \\(120\\) in. Added the four sides in inches \\((36 + 24 + 36 + 24 = 120)\\) and did not change the answer to feet; \\(120 ÷ 12 = 10\\) ft.",
        "misconceptionId": "G7-FACECOUNT:d1-B"
      },
      {
        "text": "\\(10\\) ft",
        "correct": true,
        "feedback": "Correct. The perimeter is \\(36 + 24 + 36 + 24 = 120\\) in, and \\(120 ÷ 12 = 10\\) ft."
      },
      {
        "text": "\\(12\\) ft",
        "correct": false,
        "feedback": "Chose \\(12\\) ft. Divided the \\(120\\) in by \\(10\\) \\((120 ÷ 10 = 12)\\), as if a foot were \\(10\\) in; since \\(1\\) ft = \\(12\\) in, the perimeter is \\(120 ÷ 12 = 10\\) ft.",
        "misconceptionId": "G7-AREAPERIM:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers the perimeter of a rectangle with a change of unit from inches to feet; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:d1-A",
        "description": "Chose \\(5\\) ft",
        "rootCause": "Area and Perimeter Confused — Changed the sides to \\(3\\) ft and \\(2\\) ft and added them once \\((3 + 2 = 5)\\), leaving out the other two sides; the perimeter is \\(2 × 5 = 10\\) ft.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d1-B",
        "description": "Chose \\(120\\) in",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the four sides in inches \\((36 + 24 + 36 + 24 = 120)\\) and did not change the answer to feet; \\(120 ÷ 12 = 10\\) ft.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d1-D",
        "description": "Chose \\(12\\) ft",
        "rootCause": "Area and Perimeter Confused — Divided the \\(120\\) in by \\(10\\) \\((120 ÷ 10 = 12)\\), as if a foot were \\(10\\) in; since \\(1\\) ft = \\(12\\) in, the perimeter is \\(120 ÷ 12 = 10\\) ft.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A rider goes \\(20\\) miles, then \\(24\\) km. \\(1\\) mile = \\(1.6\\) km. Total in km?",
    "options": [
      {
        "text": "\\(44\\) km",
        "correct": false,
        "feedback": "Chose \\(44\\) km. Added \\(20\\) and \\(24\\) without changing the miles to km \\((20 + 24 = 44)\\); \\(1\\) mile is \\(1.6\\) km, so \\(20 × 1.6 = 32\\) and \\(32 + 24 = 56\\).",
        "misconceptionId": "G7-HAUNIT:d2-A"
      },
      {
        "text": "\\(56\\) km",
        "correct": true,
        "feedback": "Correct. \\(20\\) miles is \\(20 × 1.6 = 32\\) km, and \\(32 + 24 = 56\\) km."
      },
      {
        "text": "\\(35\\) km",
        "correct": false,
        "feedback": "Chose \\(35\\) km. Changed the \\(24\\) km into miles (\\(24\\) km = \\(15\\) miles) and added \\(20 + 15 = 35\\); the total is wanted in km, so \\(32 + 24 = 56\\).",
        "misconceptionId": "G7-HAUNIT:d2-C"
      },
      {
        "text": "\\(32\\) km",
        "correct": false,
        "feedback": "Chose \\(32\\) km. Converted the miles \\((20 × 1.6 = 32)\\) and left out the \\(24\\) km leg; both legs count, so \\(32 + 24 = 56\\).",
        "misconceptionId": "G7-HAUNIT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion of miles to kilometres; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:d2-A",
        "description": "Chose \\(44\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Added \\(20\\) and \\(24\\) without changing the miles to km \\((20 + 24 = 44)\\); \\(1\\) mile is \\(1.6\\) km, so \\(20 × 1.6 = 32\\) and \\(32 + 24 = 56\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:d2-C",
        "description": "Chose \\(35\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Changed the \\(24\\) km into miles (\\(24\\) km = \\(15\\) miles) and added \\(20 + 15 = 35\\); the total is wanted in km, so \\(32 + 24 = 56\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:d2-D",
        "description": "Chose \\(32\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Converted the miles \\((20 × 1.6 = 32)\\) and left out the \\(24\\) km leg; both legs count, so \\(32 + 24 = 56\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Parallelogram: base \\(13\\) cm, height \\(7\\) cm, slant side \\(8\\) cm. Find its area.",
    "options": [
      {
        "text": "\\(104\\) cm²",
        "correct": false,
        "feedback": "Chose \\(104\\) cm². Multiplied the base by the slant side, \\(13 × 8 = 104\\) cm². The slant side is not the height; the height is \\(7\\) cm, so the area is \\(13 × 7 = 91\\) cm².",
        "misconceptionId": "G7-SLANT:d3-A"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Added all four sides, \\(13 + 8 + 13 + 8 = 42\\) cm², which is the perimeter and not the area. Base times height gives \\(13 × 7 = 91\\) cm².",
        "misconceptionId": "G7-AREAPERIM:d3-B"
      },
      {
        "text": "\\(56\\) cm²",
        "correct": false,
        "feedback": "Chose \\(56\\) cm². Multiplied the slant side by the height, \\(8 × 7 = 56\\) cm². The base \\(13\\) cm goes with the height: \\(13 × 7 = 91\\) cm².",
        "misconceptionId": "G7-SLANT:d3-C"
      },
      {
        "text": "\\(91\\) cm²",
        "correct": true,
        "feedback": "Correct. The height is the perpendicular \\(7\\) cm, not the slant side \\(8\\) cm, so the area is \\(13 × 7 = 91\\) cm²."
      }
    ],
    "backward": "No Stage 7 source covers the area of a parallelogram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:d3-A",
        "description": "Chose \\(104\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the base by the slant side, \\(13 × 8 = 104\\) cm².",
        "remediation": "The slant side is not the height; the height is \\(7\\) cm, so the area is \\(13 × 7 = 91\\) cm²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d3-B",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added all four sides, \\(13 + 8 + 13 + 8 = 42\\) cm², which is the perimeter and not the area.",
        "remediation": "Base times height gives \\(13 × 7 = 91\\) cm²."
      },
      {
        "misconceptionId": "G7-SLANT:d3-C",
        "description": "Chose \\(56\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the slant side by the height, \\(8 × 7 = 56\\) cm².",
        "remediation": "The base \\(13\\) cm goes with the height: \\(13 × 7 = 91\\) cm²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Sand \\(3\\) cm deep fills a \\(6\\) cm by \\(4\\) cm tray. Find the volume of sand.",
    "options": [
      {
        "text": "\\(72\\) cm³",
        "correct": true,
        "feedback": "Correct. One \\(1\\) cm layer holds \\(6 × 4 = 24\\) cm³; \\(3\\) layers hold \\(24 × 3 = 72\\) cm³."
      },
      {
        "text": "\\(24\\) cm³",
        "correct": false,
        "feedback": "Chose \\(24\\) cm³. Multiplied the length and breadth, \\(6 × 4 = 24\\), one layer, and never counted the \\(3\\) layers. Multiply by the depth: \\(24 × 3 = 72\\) cm³.",
        "misconceptionId": "G7-VOLLAYER:d4-B"
      },
      {
        "text": "\\(13\\) cm³",
        "correct": false,
        "feedback": "Chose \\(13\\) cm³. Added the three measures, \\(6 + 4 + 3 = 13\\), but a volume multiplies them: \\(6 × 4 × 3 = 72\\) cm³.",
        "misconceptionId": "G7-WRONGOP:d4-C"
      },
      {
        "text": "\\(60\\) cm³",
        "correct": false,
        "feedback": "Chose \\(60\\) cm³. Multiplied the distance round the tray by the depth, \\(2 × (6 + 4) × 3 = 60\\), which is the area of the four sides. The volume is \\(6 × 4 × 3 = 72\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers volume as layers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:d4-B",
        "description": "Chose \\(24\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the length and breadth, \\(6 × 4 = 24\\), one layer, and never counted the \\(3\\) layers.",
        "remediation": "Multiply by the depth: \\(24 × 3 = 72\\) cm³."
      },
      {
        "misconceptionId": "G7-WRONGOP:d4-C",
        "description": "Chose \\(13\\) cm³",
        "rootCause": "Wrong Operation Substituted — Added the three measures, \\(6 + 4 + 3 = 13\\), but a volume multiplies them: \\(6 × 4 × 3 = 72\\) cm³.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d4-D",
        "description": "Chose \\(60\\) cm³",
        "rootCause": "Area and Perimeter Confused — Multiplied the distance round the tray by the depth, \\(2 × (6 + 4) × 3 = 60\\), which is the area of the four sides.",
        "remediation": "The volume is \\(6 × 4 × 3 = 72\\) cm³."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "\\(A = (a + b) ÷ 2 × h\\). \\(A = 126\\) cm². Find the height.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308.2 304.314\" width=\"308.2\" height=\"304.314\" role=\"img\" aria-label=\"A trapezium ABCD; sides labelled: AB is 14 cm; CD is 7 cm; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled h, with a right-angle square where it meets AB. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A trapezium ABCD; sides labelled: AB is 14 cm; CD is 7 cm; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled h, with a right-angle square where it meets AB. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.1,219.014 232.1,219.014 193.1,85.3 115.1,85.3\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 147.485 214.881 L 154.1 219.014 L 147.485 223.148\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 147.485 81.167 L 154.1 85.3 L 147.485 89.433\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"115.1\" y1=\"85.3\" x2=\"115.1\" y2=\"219.014\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 127.06 219.014 L 127.06 207.054 L 115.1 207.054\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"154.1\" y=\"238.814\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">14 cm</text>\n<text class=\"side-label\" x=\"154.1\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">7 cm</text>\n<text class=\"height-label\" x=\"125.22\" y=\"152.157\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">h</text>\n<text class=\"vertex\" x=\"65.7\" y=\"226.814\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"242.5\" y=\"226.814\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"200.9\" y=\"74.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"107.3\" y=\"74.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Divided the area by the longer side only \\((126 ÷ 14 = 9)\\); the area is the average of both parallel sides times the height, so double it, \\(2 × 126 = 252\\), and divide by \\(14 + 7 = 21\\) to get \\(12\\).",
        "misconceptionId": "G7-VOLLAYER:d5-A"
      },
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Divided the area by the shorter side only \\((126 ÷ 7 = 18)\\); the area is the average of both parallel sides times the height, so \\(2 × 126 = 252\\) and \\(252 ÷ 21 = 12\\).",
        "misconceptionId": "G7-VOLLAYER:d5-B"
      },
      {
        "text": "\\(12\\) cm",
        "correct": true,
        "feedback": "Correct. Double the area, \\(2 × 126 = 252\\), then divide by the sum of the parallel sides, \\(252 ÷ (14 + 7) = 252 ÷ 21 = 12\\) cm."
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Divided the area by the sum of the parallel sides \\((126 ÷ 21 = 6)\\) and skipped the doubling; \\(2 × 126 = 252\\), and \\(252 ÷ 21 = 12\\).",
        "misconceptionId": "G7-UNITS:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers a parallel side or the height of a trapezium from its area; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:d5-A",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the area by the longer side only \\((126 ÷ 14 = 9)\\); the area is the average of both parallel sides times the height, so double it, \\(2 × 126 = 252\\), and divide by \\(14 + 7 = 21\\) to get \\(12\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d5-B",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the area by the shorter side only \\((126 ÷ 7 = 18)\\); the area is the average of both parallel sides times the height, so \\(2 × 126 = 252\\) and \\(252 ÷ 21 = 12\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-UNITS:d5-D",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Unit Conversion Error — Divided the area by the sum of the parallel sides \\((126 ÷ 21 = 6)\\) and skipped the doubling; \\(2 × 126 = 252\\), and \\(252 ÷ 21 = 12\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A cuboid measures \\(9\\) cm by \\(7\\) cm by \\(4\\) cm. Find its total surface area.",
    "options": [
      {
        "text": "\\(127\\) cm²",
        "correct": false,
        "feedback": "Chose \\(127\\) cm². Added the three different faces, \\(63 + 36 + 28 = 127\\) cm², and did not double them; each face has a matching one, so the total is \\(2 × 127 = 254\\) cm².",
        "misconceptionId": "G7-PRISMENDS:d6-A"
      },
      {
        "text": "\\(198\\) cm²",
        "correct": false,
        "feedback": "Chose \\(198\\) cm². Doubled only two of the three kinds of face, \\(2 × (63 + 36) = 198\\) cm², and left out the \\(7 × 4\\) faces; all three pairs count, so \\(2 × 127 = 254\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d6-B"
      },
      {
        "text": "\\(252\\) cm²",
        "correct": false,
        "feedback": "Chose \\(252\\) cm². Multiplied the three edges, \\(9 × 7 × 4 = 252\\), which is the volume; the surface area is \\(2 × (63 + 36 + 28) = 254\\) cm².",
        "misconceptionId": "G7-AREAPERIM:d6-C"
      },
      {
        "text": "\\(254\\) cm²",
        "correct": true,
        "feedback": "Correct. The three kinds of face are \\(9 × 7 = 63\\), \\(9 × 4 = 36\\) and \\(7 × 4 = 28\\) cm², and each comes twice, so \\(2 × (63 + 36 + 28) = 2 × 127 = 254\\) cm²."
      }
    ],
    "backward": "No Stage 7 source covers the total surface area of a cuboid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRISMENDS:d6-A",
        "description": "Chose \\(127\\) cm²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Added the three different faces, \\(63 + 36 + 28 = 127\\) cm², and did not double them; each face has a matching one, so the total is \\(2 × 127 = 254\\) cm².",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d6-B",
        "description": "Chose \\(198\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Doubled only two of the three kinds of face, \\(2 × (63 + 36) = 198\\) cm², and left out the \\(7 × 4\\) faces; all three pairs count, so \\(2 × 127 = 254\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d6-C",
        "description": "Chose \\(252\\) cm²",
        "rootCause": "Area and Perimeter Confused — Multiplied the three edges, \\(9 × 7 × 4 = 252\\), which is the volume; the surface area is \\(2 × (63 + 36 + 28) = 254\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "Find the area of the L-shape.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460.0 408.0\" width=\"460.0\" height=\"408.0\" role=\"img\" aria-label=\"An L-shape from a rectangle 12 m wide and 10 m tall with a rectangle 5 m by 4 m cut from its top right corner.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An L-shape from a rectangle 12 m wide and 10 m tall with a rectangle 5 m by 4 m cut from its top right corner.</title>\n<path class=\"outline\" d=\"M 74.0 334.0 L 386.0 334.0 L 386.0 178.0 L 256.0 178.0 L 256.0 74.0 L 74.0 74.0 L 74.0 334.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"360.0\" x2=\"386.0\" y2=\"360.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"356.0\" x2=\"74.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"386.0\" y1=\"356.0\" x2=\"386.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"230.0\" y=\"376.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12 m</text>\n<line class=\"dim\" x1=\"48.0\" y1=\"334.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"334.0\" x2=\"52.0\" y2=\"334.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"48.0\" y=\"208.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 m</text>\n<line class=\"dim\" x1=\"256.0\" y1=\"48.0\" x2=\"386.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"256.0\" y1=\"44.0\" x2=\"256.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"386.0\" y1=\"44.0\" x2=\"386.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"321.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5 m</text>\n<line class=\"dim\" x1=\"412.0\" y1=\"178.0\" x2=\"412.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"408.0\" y1=\"178.0\" x2=\"416.0\" y2=\"178.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"408.0\" y1=\"74.0\" x2=\"416.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"412.0\" y=\"130.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(100\\) m²",
        "correct": true,
        "feedback": "Correct. The whole rectangle is \\(12 × 10 = 120\\) m² and the cut corner is \\(5 × 4 = 20\\) m², so the area is \\(120 − 20 = 100\\) m²."
      },
      {
        "text": "\\(120\\) m²",
        "correct": false,
        "feedback": "Chose \\(120\\) m². Multiplied the full width by the full height \\((12 × 10 = 120)\\) and ignored the cut corner; the cut is \\(5 × 4 = 20\\) m², so the area is \\(120 − 20 = 100\\) m².",
        "misconceptionId": "G7-SOLIDPARTS:d7-B"
      },
      {
        "text": "\\(44\\) m",
        "correct": false,
        "feedback": "Chose \\(44\\) m. Added the sides of the \\(12\\) m by \\(10\\) m rectangle \\((12 + 10 + 12 + 10 = 44)\\), which gives a perimeter and not an area; the area is \\(120 − 20 = 100\\) m².",
        "misconceptionId": "G7-AREAPERIM:d7-C"
      },
      {
        "text": "\\(111\\) m²",
        "correct": false,
        "feedback": "Chose \\(111\\) m². Subtracted the cut's two sides \\((120 − 5 − 4 = 111)\\) instead of its area; the cut is \\(5 × 4 = 20\\) m², so the area is \\(120 − 20 = 100\\) m².",
        "misconceptionId": "G7-WRONGOP:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers the area of an L-shape; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLIDPARTS:d7-B",
        "description": "Chose \\(120\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Multiplied the full width by the full height \\((12 × 10 = 120)\\) and ignored the cut corner; the cut is \\(5 × 4 = 20\\) m², so the area is \\(120 − 20 = 100\\) m².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d7-C",
        "description": "Chose \\(44\\) m",
        "rootCause": "Area and Perimeter Confused — Added the sides of the \\(12\\) m by \\(10\\) m rectangle \\((12 + 10 + 12 + 10 = 44)\\), which gives a perimeter and not an area; the area is \\(120 − 20 = 100\\) m².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-WRONGOP:d7-D",
        "description": "Chose \\(111\\) m²",
        "rootCause": "Wrong Operation Substituted — Subtracted the cut's two sides \\((120 − 5 − 4 = 111)\\) instead of its area; the cut is \\(5 × 4 = 20\\) m², so the area is \\(120 − 20 = 100\\) m².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A stamp is \\(40\\) mm by \\(20\\) mm. Find its area in cm².",
    "options": [
      {
        "text": "\\(80\\) cm²",
        "correct": false,
        "feedback": "Chose \\(80\\) cm². Divided \\(800\\) mm² by \\(10\\), the length factor \\((800 ÷ 10 = 80)\\); \\(1\\) cm² is \\(100\\) mm², so \\(800 ÷ 100 = 8\\).",
        "misconceptionId": "G7-AREAUNIT:d8-A"
      },
      {
        "text": "\\(8\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(40 × 20 = 800\\) mm², and \\(1\\) cm² = \\(100\\) mm², so \\(800 ÷ 100 = 8\\) cm²."
      },
      {
        "text": "\\(6\\) cm²",
        "correct": false,
        "feedback": "Chose \\(6\\) cm². Changed the sides to \\(4\\) cm and \\(2\\) cm and added them \\((4 + 2 = 6)\\); the area is \\(4 × 2 = 8\\) cm².",
        "misconceptionId": "G7-RECTSQUARE:d8-C"
      },
      {
        "text": "\\(800\\) cm²",
        "correct": false,
        "feedback": "Chose \\(800\\) cm². Multiplied \\(40\\) by \\(20\\) to get \\(800\\) and kept the number, only changing the unit name; \\(800 ÷ 100 = 8\\) cm².",
        "misconceptionId": "G7-AREAUNIT:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion between mm² and cm²; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:d8-A",
        "description": "Chose \\(80\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(800\\) mm² by \\(10\\), the length factor \\((800 ÷ 10 = 80)\\); \\(1\\) cm² is \\(100\\) mm², so \\(800 ÷ 100 = 8\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-RECTSQUARE:d8-C",
        "description": "Chose \\(6\\) cm²",
        "rootCause": "Area Found From One Side Only (Rectangle Area) — Changed the sides to \\(4\\) cm and \\(2\\) cm and added them \\((4 + 2 = 6)\\); the area is \\(4 × 2 = 8\\) cm².",
        "remediation": "A rectangle's area is length × width; squaring one side only works for a square."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d8-D",
        "description": "Chose \\(800\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied \\(40\\) by \\(20\\) to get \\(800\\) and kept the number, only changing the unit name; \\(800 ÷ 100 = 8\\) cm².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Rhombus ABCD has diagonals \\(AC = 24\\) cm and \\(BD = 18\\) cm. Find its area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 351.879 310.96\" width=\"351.879\" height=\"310.96\" role=\"img\" aria-label=\"A rhombus ABCD; sides labelled: AB is 15 cm; dashed diagonals AC and BD; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rhombus ABCD; sides labelled: AB is 15 cm; dashed diagonals AC and BD; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.1,225.66 232.1,225.66 275.779,75.9 119.779,75.9\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"76.1\" y1=\"225.66\" x2=\"275.779\" y2=\"75.9\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"232.1\" y1=\"225.66\" x2=\"119.779\" y2=\"75.9\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 166.372 157.956 L 173.548 167.524 L 183.116 160.348\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"154.1\" y=\"245.46\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">15 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"233.46\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.9\" y=\"236.06\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"286.179\" y=\"68.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"111.979\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(216\\) cm²",
        "correct": true,
        "feedback": "Correct. The area of a rhombus is half the product of its diagonals: \\(24 × 18 ÷ 2 = 432 ÷ 2 = 216\\) cm²."
      },
      {
        "text": "\\(108\\) cm²",
        "correct": false,
        "feedback": "Chose \\(108\\) cm². Halved both diagonals, \\(24 ÷ 2 = 12\\) and \\(18 ÷ 2 = 9\\), then \\(12 × 9 = 108\\) cm². Only one halving is needed: \\(24 × 18 ÷ 2 = 216\\) cm².",
        "misconceptionId": "G7-TRIHALF:d9-B"
      },
      {
        "text": "\\(432\\) cm²",
        "correct": false,
        "feedback": "Chose \\(432\\) cm². Multiplied the diagonals, \\(24 × 18 = 432\\) cm², and stopped. A rhombus is half of that product: \\(432 ÷ 2 = 216\\) cm².",
        "misconceptionId": "G7-BASEHEIGHT:d9-C"
      },
      {
        "text": "\\(180\\) cm²",
        "correct": false,
        "feedback": "Chose \\(180\\) cm². Used the side \\(AB = 15\\) cm in place of a diagonal, \\(24 × 15 ÷ 2 = 180\\) cm². Both diagonals are needed: \\(24 × 18 ÷ 2 = 216\\) cm².",
        "misconceptionId": "G7-BASEHEIGHT:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the area of a rhombus from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d9-B",
        "description": "Chose \\(108\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved both diagonals, \\(24 ÷ 2 = 12\\) and \\(18 ÷ 2 = 9\\), then \\(12 × 9 = 108\\) cm².",
        "remediation": "Only one halving is needed: \\(24 × 18 ÷ 2 = 216\\) cm²."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d9-C",
        "description": "Chose \\(432\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Multiplied the diagonals, \\(24 × 18 = 432\\) cm², and stopped.",
        "remediation": "A rhombus is half of that product: \\(432 ÷ 2 = 216\\) cm²."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d9-D",
        "description": "Chose \\(180\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used the side \\(AB = 15\\) cm in place of a diagonal, \\(24 × 15 ÷ 2 = 180\\) cm².",
        "remediation": "Both diagonals are needed: \\(24 × 18 ÷ 2 = 216\\) cm²."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "The volume is \\(60\\) cm³. Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354.624 302.326\" width=\"354.624\" height=\"302.326\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 5 cm. The bottom edge of the right-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 5 cm. The bottom edge of the right-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled x. The figure is not drawn to scale.</title>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"152.443\" x2=\"275.224\" y2=\"188.366\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"152.443\" x2=\"60\" y2=\"202.219\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"152.443\" x2=\"128\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"275.224\" y1=\"188.366\" x2=\"207.224\" y2=\"238.142\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"275.224\" y1=\"188.366\" x2=\"275.224\" y2=\"95.923\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"238.142\" x2=\"60\" y2=\"202.219\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"238.142\" x2=\"207.224\" y2=\"145.698\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"202.219\" x2=\"60\" y2=\"109.776\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"128\" y1=\"60\" x2=\"275.224\" y2=\"95.923\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"128\" y1=\"60\" x2=\"60\" y2=\"109.776\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"275.224\" y1=\"95.923\" x2=\"207.224\" y2=\"145.698\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"145.698\" x2=\"60\" y2=\"109.776\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"129.551\" y=\"236.826\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">5 cm</text>\n<text class=\"dim-label\" x=\"254.15\" y=\"230.911\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n<text class=\"dim-label\" x=\"288.924\" y=\"142.144\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 20\\) cm",
        "correct": false,
        "feedback": "Chose \\(x = 20\\) cm. Multiplied the two known edges, \\(5 × 4 = 20\\), and stopped; that is the base. Divide the volume by it: \\(60 ÷ 20 = 3\\).",
        "misconceptionId": "G7-AREAPERIM:d10-A"
      },
      {
        "text": "\\(x = 3\\) cm",
        "correct": true,
        "feedback": "Correct. The base is \\(5 × 4 = 20\\), so \\(60 ÷ 20 = 3\\) cm."
      },
      {
        "text": "\\(x = 12\\) cm",
        "correct": false,
        "feedback": "Chose \\(x = 12\\) cm. Divided the volume by one edge only, \\(60 ÷ 5 = 12\\), which still holds the other edge: \\(4 × x = 12\\). Divide by that edge too: \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G7-VOLSA:d10-C"
      },
      {
        "text": "\\(x = 15\\) cm",
        "correct": false,
        "feedback": "Chose \\(x = 15\\) cm. Divided the volume by the breadth only, \\(60 ÷ 4 = 15\\), which still holds the length: \\(5 × x = 15\\). Divide by the length too: \\(15 ÷ 5 = 3\\).",
        "misconceptionId": "G7-VOLSA:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing edge from a volume; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:d10-A",
        "description": "Chose \\(x = 20\\) cm",
        "rootCause": "Area and Perimeter Confused — Multiplied the two known edges, \\(5 × 4 = 20\\), and stopped; that is the base.",
        "remediation": "Divide the volume by it: \\(60 ÷ 20 = 3\\)."
      },
      {
        "misconceptionId": "G7-VOLSA:d10-C",
        "description": "Chose \\(x = 12\\) cm",
        "rootCause": "Volume and Surface Area Confused — Divided the volume by one edge only, \\(60 ÷ 5 = 12\\), which still holds the other edge: \\(4 × x = 12\\).",
        "remediation": "Divide by that edge too: \\(12 ÷ 4 = 3\\)."
      },
      {
        "misconceptionId": "G7-VOLSA:d10-D",
        "description": "Chose \\(x = 15\\) cm",
        "rootCause": "Volume and Surface Area Confused — Divided the volume by the breadth only, \\(60 ÷ 4 = 15\\), which still holds the length: \\(5 × x = 15\\).",
        "remediation": "Divide by the length too: \\(15 ÷ 5 = 3\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "Find the area of the whole shape.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 564.0 538.0\" width=\"564.0\" height=\"538.0\" role=\"img\" aria-label=\"A shape made of a rectangle 16 cm wide and 9 cm tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the middle of that edge. The triangle's perpendicular height is 6 cm, drawn as a dashed line from the apex with a right-angle mark. Its left sloping side is marked 10 cm. The whole shape is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 16 cm wide and 9 cm tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the middle of that edge. The triangle's perpendicular height is 6 cm, drawn as a dashed line from the apex with a right-angle mark. Its left sloping side is marked 10 cm. The whole shape is shaded.</title>\n<path class=\"shade\" d=\"M 74.0 464.0 L 490.0 464.0 L 490.0 230.0 L 282.0 74.0 L 74.0 230.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 464.0 L 490.0 464.0 L 490.0 230.0 L 282.0 74.0 L 74.0 230.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"74.0\" y1=\"230.0\" x2=\"490.0\" y2=\"230.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"490.0\" x2=\"490.0\" y2=\"490.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"486.0\" x2=\"74.0\" y2=\"494.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"490.0\" y1=\"486.0\" x2=\"490.0\" y2=\"494.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"282.0\" y=\"507.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16 cm</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"464.0\" x2=\"48.0\" y2=\"230.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"464.0\" x2=\"52.0\" y2=\"464.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"230.0\" x2=\"52.0\" y2=\"230.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"351.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9 cm</text>\n<line class=\"altitude\" data-key=\"height\" x1=\"282.0\" y1=\"74.0\" x2=\"282.0\" y2=\"230.0\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<path class=\"right-angle\" d=\"M 282.0 219.0 L 293.0 219.0 L 293.0 230.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"height\" x=\"304.6\" y=\"155.9\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 cm</text>\n<text class=\"sidelabel\" data-key=\"slant_a\" x=\"163.42\" y=\"136.46\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(240\\) cm²",
        "correct": false,
        "feedback": "Chose \\(240\\) cm². Found the triangle as base times height without halving \\((16 × 6 = 96)\\) and added it to the rectangle \\((144 + 96 = 240)\\); the triangle is half of \\(96\\), which is \\(48\\), so \\(144 + 48 = 192\\).",
        "misconceptionId": "G7-TRIHALF:d11-A"
      },
      {
        "text": "\\(144\\) cm²",
        "correct": false,
        "feedback": "Chose \\(144\\) cm². Found only the rectangle \\((16 × 9 = 144)\\) and left out the triangle on top; the triangle adds \\(\\frac{1}{2} × 16 × 6 = 48\\), so \\(144 + 48 = 192\\).",
        "misconceptionId": "G7-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(224\\) cm²",
        "correct": false,
        "feedback": "Chose \\(224\\) cm². Used the sloping side \\(10\\) cm as the triangle's height (\\(\\frac{1}{2} × 16 × 10 = 80\\), \\(144 + 80 = 224\\)); the height is the perpendicular \\(6\\) cm, so the triangle is \\(\\frac{1}{2} × 16 × 6 = 48\\) and \\(144 + 48 = 192\\).",
        "misconceptionId": "G7-SLANT:d11-C"
      },
      {
        "text": "\\(192\\) cm²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(16 × 9 = 144\\) cm², the triangle is \\(16 × 6 ÷ 2 = 48\\) cm², and \\(144 + 48 = 192\\) cm²."
      }
    ],
    "backward": "No Stage 7 source covers the area of a shape made of a rectangle and a triangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d11-A",
        "description": "Chose \\(240\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the triangle as base times height without halving \\((16 × 6 = 96)\\) and added it to the rectangle \\((144 + 96 = 240)\\); the triangle is half of \\(96\\), which is \\(48\\), so \\(144 + 48 = 192\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-B",
        "description": "Chose \\(144\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the rectangle \\((16 × 9 = 144)\\) and left out the triangle on top; the triangle adds \\(\\frac{1}{2} × 16 × 6 = 48\\), so \\(144 + 48 = 192\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SLANT:d11-C",
        "description": "Chose \\(224\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the sloping side \\(10\\) cm as the triangle's height (\\(\\frac{1}{2} × 16 × 10 = 80\\), \\(144 + 80 = 224\\)); the height is the perpendicular \\(6\\) cm, so the triangle is \\(\\frac{1}{2} × 16 × 6 = 48\\) and \\(144 + 48 = 192\\).",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "Slant height is \\(5\\) cm. Find the total surface area, including the base.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 379.545 241.49\" width=\"379.545\" height=\"241.49\" role=\"img\" aria-label=\"A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 8 cm. The dashed line from the top point straight down to the base is labelled 3 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 8 cm. The dashed line from the top point straight down to the base is labelled 3 cm.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"69.73\" x2=\"319.545\" y2=\"109.879\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"69.73\" x2=\"60\" y2=\"139.27\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"69.73\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"109.879\" x2=\"224.545\" y2=\"179.419\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"109.879\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"179.419\" x2=\"60\" y2=\"139.27\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"179.419\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"139.27\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"dim-line\" x1=\"189.772\" y1=\"60\" x2=\"189.772\" y2=\"124.574\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/>\n<text class=\"dim-label\" x=\"138.211\" y=\"175.99\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"dim-label\" x=\"213.762\" y=\"92.287\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">3 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(80\\) cm²",
        "correct": false,
        "feedback": "Chose \\(80\\) cm². Added only the four sloping faces, \\(4 × 20 = 80\\) cm², and left out the square base; the base \\(8 × 8 = 64\\) cm² counts too, so \\(64 + 80 = 144\\) cm².",
        "misconceptionId": "G7-PERIMEXPR:d12-A"
      },
      {
        "text": "\\(112\\) cm²",
        "correct": false,
        "feedback": "Chose \\(112\\) cm². Used the height \\(3\\) cm of the pyramid in each triangle, \\(\\frac{1}{2} × 8 × 3 = 12\\) cm², so \\(64 + 4 × 12 = 112\\) cm²; a sloping face uses the slant height \\(5\\) cm, \\(\\frac{1}{2} × 8 × 5 = 20\\) cm², so the total is \\(64 + 80 = 144\\) cm².",
        "misconceptionId": "G7-SLANT:d12-B"
      },
      {
        "text": "\\(144\\) cm²",
        "correct": true,
        "feedback": "Correct. The base is \\(8 × 8 = 64\\) cm² and each triangle is \\(\\frac{1}{2} × 8 × 5 = 20\\) cm², so \\(64 + 4 × 20 = 64 + 80 = 144\\) cm²."
      },
      {
        "text": "\\(224\\) cm²",
        "correct": false,
        "feedback": "Chose \\(224\\) cm². Found each triangle as \\(8 × 5 = 40\\) cm² without the half, so \\(64 + 4 × 40 = 224\\) cm²; a triangle is half of that, \\(\\frac{1}{2} × 8 × 5 = 20\\) cm², so the total is \\(64 + 80 = 144\\) cm².",
        "misconceptionId": "G7-TRIHALF:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers the total surface area of a square pyramid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:d12-A",
        "description": "Chose \\(80\\) cm²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Added only the four sloping faces, \\(4 × 20 = 80\\) cm², and left out the square base; the base \\(8 × 8 = 64\\) cm² counts too, so \\(64 + 80 = 144\\) cm².",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G7-SLANT:d12-B",
        "description": "Chose \\(112\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the height \\(3\\) cm of the pyramid in each triangle, \\(\\frac{1}{2} × 8 × 3 = 12\\) cm², so \\(64 + 4 × 12 = 112\\) cm²; a sloping face uses the slant height \\(5\\) cm, \\(\\frac{1}{2} × 8 × 5 = 20\\) cm², so the total is \\(64 + 80 = 144\\) cm².",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G7-TRIHALF:d12-D",
        "description": "Chose \\(224\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found each triangle as \\(8 × 5 = 40\\) cm² without the half, so \\(64 + 4 × 40 = 224\\) cm²; a triangle is half of that, \\(\\frac{1}{2} × 8 × 5 = 20\\) cm², so the total is \\(64 + 80 = 144\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "The path is outside the lawn. Find its area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512.0 408.0\" width=\"512.0\" height=\"408.0\" role=\"img\" aria-label=\"A rectangular lawn 10 m by 6 m with a path 2 m wide all the way around it.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangular lawn 10 m by 6 m with a path 2 m wide all the way around it.</title>\n<path class=\"shade\" d=\"M 74.0 334.0 L 438.0 334.0 L 438.0 74.0 L 74.0 74.0 L 74.0 334.0 Z M 126.0 282.0 L 386.0 282.0 L 386.0 126.0 L 126.0 126.0 L 126.0 282.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 334.0 L 438.0 334.0 L 438.0 74.0 L 74.0 74.0 L 74.0 334.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"inner\" d=\"M 126.0 282.0 L 386.0 282.0 L 386.0 126.0 L 126.0 126.0 L 126.0 282.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"none\"/>\n<line class=\"dim\" x1=\"126.0\" y1=\"308.0\" x2=\"386.0\" y2=\"308.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"126.0\" y1=\"304.0\" x2=\"126.0\" y2=\"312.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"386.0\" y1=\"304.0\" x2=\"386.0\" y2=\"312.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"256.0\" y=\"324.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 m</text>\n<line class=\"dim\" x1=\"100.0\" y1=\"282.0\" x2=\"100.0\" y2=\"126.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"96.0\" y1=\"282.0\" x2=\"104.0\" y2=\"282.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"96.0\" y1=\"126.0\" x2=\"104.0\" y2=\"126.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"100.0\" y=\"208.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 m</text>\n<line class=\"dim\" x1=\"74.0\" y1=\"48.0\" x2=\"126.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"44.0\" x2=\"74.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"126.0\" y1=\"44.0\" x2=\"126.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"100.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(64\\) m²",
        "correct": false,
        "feedback": "Chose \\(64\\) m². Multiplied the distance round the lawn \\((10 + 6 + 10 + 6 = 32)\\) by the path width \\(2\\), which misses the four \\(2\\) m by \\(2\\) m corner squares \\((4 × 4 = 16)\\); the path is \\(64 + 16 = 80\\) m².",
        "misconceptionId": "G7-AREAPERIM:d13-A"
      },
      {
        "text": "\\(140\\) m²",
        "correct": false,
        "feedback": "Chose \\(140\\) m². Found the area of the whole outer rectangle \\((14 × 10 = 140)\\) and did not take away the lawn; the lawn is \\(10 × 6 = 60\\) m², so the path is \\(140 − 60 = 80\\) m².",
        "misconceptionId": "G7-COMPOUND:d13-B"
      },
      {
        "text": "\\(36\\) m²",
        "correct": false,
        "feedback": "Chose \\(36\\) m². Added the path width once to each side of the lawn (\\(12 × 8 = 96\\), then \\(96 − 60 = 36\\)); the path lies on both sides, so the outer rectangle is \\(14 × 10 = 140\\) and the path is \\(140 − 60 = 80\\) m².",
        "misconceptionId": "G7-BASEHEIGHT:d13-C"
      },
      {
        "text": "\\(80\\) m²",
        "correct": true,
        "feedback": "Correct. The outer rectangle is \\((10 + 2 × 2) × (6 + 2 × 2) = 14 × 10 = 140\\) m², so the path is \\(140 − 60 = 80\\) m²."
      }
    ],
    "backward": "Extended here beyond Stage 8: the area of a rectangular path.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:d13-A",
        "description": "Chose \\(64\\) m²",
        "rootCause": "Area and Perimeter Confused — Multiplied the distance round the lawn \\((10 + 6 + 10 + 6 = 32)\\) by the path width \\(2\\), which misses the four \\(2\\) m by \\(2\\) m corner squares \\((4 × 4 = 16)\\); the path is \\(64 + 16 = 80\\) m².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-COMPOUND:d13-B",
        "description": "Chose \\(140\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Found the area of the whole outer rectangle \\((14 × 10 = 140)\\) and did not take away the lawn; the lawn is \\(10 × 6 = 60\\) m², so the path is \\(140 − 60 = 80\\) m².",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d13-C",
        "description": "Chose \\(36\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Added the path width once to each side of the lawn (\\(12 × 8 = 96\\), then \\(96 − 60 = 36\\)); the path lies on both sides, so the outer rectangle is \\(14 × 10 = 140\\) and the path is \\(140 − 60 = 80\\) m².",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "Trails are \\(24\\) km and \\(16\\) km long. \\(5\\) miles = \\(8\\) km. Total in miles?",
    "options": [
      {
        "text": "\\(31\\) miles",
        "correct": false,
        "feedback": "Chose \\(31\\) miles. Changed the \\(24\\) km to \\(15\\) miles and added the \\(16\\) km unchanged \\((15 + 16 = 31)\\); both legs must be in miles: \\(16\\) km is \\(10\\) miles, so \\(15 + 10 = 25\\).",
        "misconceptionId": "G7-HAUNIT:d14-A"
      },
      {
        "text": "\\(64\\) miles",
        "correct": false,
        "feedback": "Chose \\(64\\) miles. Applied the factor the wrong way \\((40 ÷ 5 × 8 = 64)\\); \\(8\\) km is \\(5\\) miles, so \\(40 ÷ 8 × 5 = 25\\).",
        "misconceptionId": "G7-HAUNIT:d14-B"
      },
      {
        "text": "\\(25\\) miles",
        "correct": true,
        "feedback": "Correct. \\(24 + 16 = 40\\) km, and \\(8\\) km is \\(5\\) miles, so \\(40 ÷ 8 = 5\\) lots and \\(5 × 5 = 25\\) miles."
      },
      {
        "text": "\\(40\\) miles",
        "correct": false,
        "feedback": "Chose \\(40\\) miles. Added \\(24\\) and \\(16\\) and kept the number \\((40)\\) while changing the unit to miles; \\(40\\) km is \\(40 ÷ 8 × 5 = 25\\) miles.",
        "misconceptionId": "G7-AREAUNIT:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion of kilometres to miles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:d14-A",
        "description": "Chose \\(31\\) miles",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Changed the \\(24\\) km to \\(15\\) miles and added the \\(16\\) km unchanged \\((15 + 16 = 31)\\); both legs must be in miles: \\(16\\) km is \\(10\\) miles, so \\(15 + 10 = 25\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:d14-B",
        "description": "Chose \\(64\\) miles",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Applied the factor the wrong way \\((40 ÷ 5 × 8 = 64)\\); \\(8\\) km is \\(5\\) miles, so \\(40 ÷ 8 × 5 = 25\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d14-D",
        "description": "Chose \\(40\\) miles",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added \\(24\\) and \\(16\\) and kept the number \\((40)\\) while changing the unit to miles; \\(40\\) km is \\(40 ÷ 8 × 5 = 25\\) miles.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Triangle ABC has area \\(192\\) cm² and \\(BC = 24\\) cm. Find the height AD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 283.152 288.272\" width=\"283.152\" height=\"288.272\" role=\"img\" aria-label=\"A triangle ABC; sides labelled: AB is 20 cm; a dashed line from A to D on the opposite side, with a right-angle square where it meets that side.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; sides labelled: AB is 20 cm; a dashed line from A to D on the opposite side, with a right-angle square where it meets that side.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"76.1,202.972 206.1,202.972 112.5,78.172\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"cevian\" x1=\"76.1\" y1=\"202.972\" x2=\"159.3\" y2=\"140.572\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 152.124 131.004 L 142.556 138.18 L 149.732 147.748\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"141.1\" y=\"222.772\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">20 cm</text>\n<text class=\"vertex\" x=\"169.7\" y=\"132.772\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">D</text>\n<text class=\"vertex\" x=\"65.7\" y=\"210.772\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"217.452\" y=\"209.307\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"109.596\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) cm",
        "correct": true,
        "feedback": "Correct. Area is half of base times height, so the height is \\(2 × 192 ÷ 24 = 384 ÷ 24 = 16\\) cm."
      },
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Used the slant side \\(AB = 20\\) cm as the height. AB is not perpendicular to BC; the height is \\(2 × 192 ÷ 24 = 16\\) cm.",
        "misconceptionId": "G7-SLANT:d15-B"
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Halved the area instead of doubling it, \\(192 ÷ 2 = 96\\), then \\(96 ÷ 24 = 4\\) cm. The half belongs on the other side: \\(2 × 192 ÷ 24 = 16\\) cm.",
        "misconceptionId": "G7-OPSWAP:d15-C"
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Divided the area by the base, \\(192 ÷ 24 = 8\\) cm, forgetting that the area is only half of base times height. Double first: \\(2 × 192 ÷ 24 = 16\\) cm.",
        "misconceptionId": "G7-TRIHALF:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers a triangle's height found from its area; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:d15-B",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the slant side \\(AB = 20\\) cm as the height.",
        "remediation": "AB is not perpendicular to BC; the height is \\(2 × 192 ÷ 24 = 16\\) cm."
      },
      {
        "misconceptionId": "G7-OPSWAP:d15-C",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Wrong Operation Substituted — Halved the area instead of doubling it, \\(192 ÷ 2 = 96\\), then \\(96 ÷ 24 = 4\\) cm.",
        "remediation": "The half belongs on the other side: \\(2 × 192 ÷ 24 = 16\\) cm."
      },
      {
        "misconceptionId": "G7-TRIHALF:d15-D",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the area by the base, \\(192 ÷ 24 = 8\\) cm, forgetting that the area is only half of base times height.",
        "remediation": "Double first: \\(2 × 192 ÷ 24 = 16\\) cm."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "\\(V = A × l\\). End base \\(10\\) cm, height \\(12\\) cm, sloping sides \\(13\\) cm; length \\(7\\) cm. Find volume.",
    "options": [
      {
        "text": "\\(455\\) cm³",
        "correct": false,
        "feedback": "Chose \\(455\\) cm³. Found the end's area with the sloping side as the height, \\(\\frac{1}{2} × 10 × 13 = 65\\), then \\(65 × 7 = 455\\). The height is the perpendicular \\(12\\) cm: \\(\\frac{1}{2} × 10 × 12 = 60\\) and \\(60 × 7 = 420\\) cm³.",
        "misconceptionId": "G7-SLANT:d16-A"
      },
      {
        "text": "\\(420\\) cm³",
        "correct": true,
        "feedback": "Correct. The end's area is \\(\\frac{1}{2} × 10 × 12 = 60\\) cm², so the volume is \\(60 × 7 = 420\\) cm³."
      },
      {
        "text": "\\(60\\) cm³",
        "correct": false,
        "feedback": "Chose \\(60\\) cm³. Found the end's area, \\(\\frac{1}{2} × 10 × 12 = 60\\), and stopped before using the length. Multiply by the length: \\(60 × 7 = 420\\) cm³.",
        "misconceptionId": "G7-VOLLAYER:d16-C"
      },
      {
        "text": "\\(840\\) cm³",
        "correct": false,
        "feedback": "Chose \\(840\\) cm³. Multiplied the end's base and height without halving, \\(10 × 12 = 120\\), then \\(120 × 7 = 840\\). The end is a triangle: \\(\\frac{1}{2} × 10 × 12 = 60\\) and \\(60 × 7 = 420\\) cm³.",
        "misconceptionId": "G7-TRIHALF:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers the volume of a triangular prism; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:d16-A",
        "description": "Chose \\(455\\) cm³",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Found the end's area with the sloping side as the height, \\(\\frac{1}{2} × 10 × 13 = 65\\), then \\(65 × 7 = 455\\).",
        "remediation": "The height is the perpendicular \\(12\\) cm: \\(\\frac{1}{2} × 10 × 12 = 60\\) and \\(60 × 7 = 420\\) cm³."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d16-C",
        "description": "Chose \\(60\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Found the end's area, \\(\\frac{1}{2} × 10 × 12 = 60\\), and stopped before using the length.",
        "remediation": "Multiply by the length: \\(60 × 7 = 420\\) cm³."
      },
      {
        "misconceptionId": "G7-TRIHALF:d16-D",
        "description": "Chose \\(840\\) cm³",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the end's base and height without halving, \\(10 × 12 = 120\\), then \\(120 × 7 = 840\\).",
        "remediation": "The end is a triangle: \\(\\frac{1}{2} × 10 × 12 = 60\\) and \\(60 × 7 = 420\\) cm³."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "\\(A = (a + b) ÷ 2 × h\\). Trapezium ABCD, AB ∥ DC, \\(DC = 9\\) cm, \\(h = 8\\) cm, \\(A = 104\\) cm². Find AB.",
    "options": [
      {
        "text": "\\(35\\) cm",
        "correct": false,
        "feedback": "Chose \\(35\\) cm. Added DC to the sum of the parallel sides \\((26 + 9 = 35)\\) instead of taking it away; \\(AB = 26 − 9 = 17\\).",
        "misconceptionId": "G7-OPSWAP:d17-A"
      },
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. Divided the area by the height \\((104 ÷ 8 = 13)\\), which is the average of the parallel sides, and gave it as AB; the sum is \\(2 × 13 = 26\\), so \\(AB = 26 − 9 = 17\\).",
        "misconceptionId": "G7-VOLLAYER:d17-B"
      },
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Doubled the average of the sides to get their sum \\((13 × 2 = 26)\\) and gave that as AB; AB is the sum less DC, \\(26 − 9 = 17\\).",
        "misconceptionId": "G7-TRAPBACK:d17-C"
      },
      {
        "text": "\\(17\\) cm",
        "correct": true,
        "feedback": "Correct. The area \\(104\\) divided by the height \\(8\\) gives the average of the parallel sides, \\(104 ÷ 8 = 13\\); their sum is \\(2 × 13 = 26\\), and \\(AB = 26 − 9 = 17\\) cm."
      }
    ],
    "backward": "No Stage 7 source covers a parallel side or the height of a trapezium from its area; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d17-A",
        "description": "Chose \\(35\\) cm",
        "rootCause": "Wrong Operation Substituted — Added DC to the sum of the parallel sides \\((26 + 9 = 35)\\) instead of taking it away; \\(AB = 26 − 9 = 17\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d17-B",
        "description": "Chose \\(13\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the area by the height \\((104 ÷ 8 = 13)\\), which is the average of the parallel sides, and gave it as AB; the sum is \\(2 × 13 = 26\\), so \\(AB = 26 − 9 = 17\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-TRAPBACK:d17-C",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Parallel Sides Total Not Recovered (Trapezium Area) — Doubled the average of the sides to get their sum \\((13 × 2 = 26)\\) and gave that as AB; AB is the sum less DC, \\(26 − 9 = 17\\).",
        "remediation": "Area ÷ height gives the average of the parallel sides; double it for their sum, then take away the known side."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "The box has no lid. Find the area of its outside surface.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 366.747 256.159\" width=\"366.747\" height=\"256.159\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 9 cm. The bottom edge of the right-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled 3 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 9 cm. The bottom edge of the right-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled 3 cm.</title>\n<line class=\"edge-hidden\" x1=\"102.222\" y1=\"117.399\" x2=\"266.767\" y2=\"157.548\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"102.222\" y1=\"117.399\" x2=\"60\" y2=\"148.306\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"102.222\" y1=\"117.399\" x2=\"102.222\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"266.767\" y1=\"157.548\" x2=\"224.545\" y2=\"188.455\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"266.767\" y1=\"157.548\" x2=\"266.767\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"188.455\" x2=\"60\" y2=\"148.306\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"188.455\" x2=\"224.545\" y2=\"131.055\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"148.306\" x2=\"60\" y2=\"90.907\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"102.222\" y1=\"60\" x2=\"266.767\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"102.222\" y1=\"60\" x2=\"60\" y2=\"90.907\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"266.767\" y1=\"100.149\" x2=\"224.545\" y2=\"131.055\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"131.055\" x2=\"60\" y2=\"90.907\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"138.211\" y=\"185.026\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">9 cm</text>\n<text class=\"dim-label\" x=\"258.581\" y=\"190.659\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n<text class=\"dim-label\" x=\"290.757\" y=\"128.848\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">3 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(78\\) cm²",
        "correct": false,
        "feedback": "Chose \\(78\\) cm². Added the four sides only, \\(2 × 27 + 2 × 12 = 78\\) cm², and left out the base; the base \\(9 × 4 = 36\\) cm² counts too, so \\(78 + 36 = 114\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d18-A"
      },
      {
        "text": "\\(114\\) cm²",
        "correct": true,
        "feedback": "Correct. The base is \\(9 × 4 = 36\\) cm², the long sides are \\(2 × 27 = 54\\) cm² and the short ends \\(2 × 12 = 24\\) cm², so \\(36 + 54 + 24 = 114\\) cm²."
      },
      {
        "text": "\\(90\\) cm²",
        "correct": false,
        "feedback": "Chose \\(90\\) cm². Added the base and the two long sides, \\(36 + 2 × 27 = 90\\) cm², and left out the two short ends; all four sides count, so \\(36 + 54 + 24 = 114\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d18-C"
      },
      {
        "text": "\\(150\\) cm²",
        "correct": false,
        "feedback": "Chose \\(150\\) cm². Added all six faces, \\(2 × (36 + 27 + 12) = 150\\) cm², counting the lid that is not there; with the lid removed, \\(150 − 36 = 114\\) cm².",
        "misconceptionId": "G7-VOLSA:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the surface area of an open box; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:d18-A",
        "description": "Chose \\(78\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the four sides only, \\(2 × 27 + 2 × 12 = 78\\) cm², and left out the base; the base \\(9 × 4 = 36\\) cm² counts too, so \\(78 + 36 = 114\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d18-C",
        "description": "Chose \\(90\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the base and the two long sides, \\(36 + 2 × 27 = 90\\) cm², and left out the two short ends; all four sides count, so \\(36 + 54 + 24 = 114\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-VOLSA:d18-D",
        "description": "Chose \\(150\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Added all six faces, \\(2 × (36 + 27 + 12) = 150\\) cm², counting the lid that is not there; with the lid removed, \\(150 − 36 = 114\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "A rectangle has perimeter \\(40\\) cm and one side \\(5\\) cm. Find the other side.",
    "options": [
      {
        "text": "\\(15\\) cm",
        "correct": true,
        "feedback": "Correct. The length plus the width is \\(40 ÷ 2 = 20\\) cm, so the other side is \\(20 − 5 = 15\\) cm."
      },
      {
        "text": "\\(30\\) cm",
        "correct": false,
        "feedback": "Chose \\(30\\) cm. Took the known side away twice \\((40 − 5 − 5 = 30)\\) and did not halve; the two unknown sides add to \\(30\\), so one of them is \\(30 ÷ 2 = 15\\) cm.",
        "misconceptionId": "G7-TRIHALF:d19-B"
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Divided the perimeter by the side \\((40 ÷ 5 = 8)\\); the perimeter is not a product, so halve it, \\(40 ÷ 2 = 20\\), and take away the known side: \\(20 − 5 = 15\\) cm.",
        "misconceptionId": "G7-TRIHALF:d19-C"
      },
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Halved the perimeter \\((40 ÷ 2 = 20)\\) and stopped; that is the length plus the width, so take away the known side: \\(20 − 5 = 15\\) cm.",
        "misconceptionId": "G7-TRIHALF:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing side of a rectangle from its area or perimeter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d19-B",
        "description": "Chose \\(30\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the known side away twice \\((40 − 5 − 5 = 30)\\) and did not halve; the two unknown sides add to \\(30\\), so one of them is \\(30 ÷ 2 = 15\\) cm.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-TRIHALF:d19-C",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the perimeter by the side \\((40 ÷ 5 = 8)\\); the perimeter is not a product, so halve it, \\(40 ÷ 2 = 20\\), and take away the known side: \\(20 − 5 = 15\\) cm.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-TRIHALF:d19-D",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the perimeter \\((40 ÷ 2 = 20)\\) and stopped; that is the length plus the width, so take away the known side: \\(20 − 5 = 15\\) cm.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "Rice covers \\(40000\\) m² and maize \\(2\\) ha. Total area in ha?",
    "options": [
      {
        "text": "\\(42\\) ha",
        "correct": false,
        "feedback": "Chose \\(42\\) ha. Divided \\(40000\\) by \\(1000\\), taking \\(1\\) ha as \\(1000\\) m² \\((40)\\), and added \\(2\\); \\(1\\) ha is \\(10000\\) m², so \\(4 + 2 = 6\\).",
        "misconceptionId": "G7-AREAUNIT:d20-A"
      },
      {
        "text": "\\(402\\) ha",
        "correct": false,
        "feedback": "Chose \\(402\\) ha. Divided \\(40000\\) by \\(100\\), taking \\(1\\) ha as \\(100\\) m² \\((400)\\), and added \\(2\\); \\(1\\) ha is \\(10000\\) m², so \\(4 + 2 = 6\\).",
        "misconceptionId": "G7-AREAUNIT:d20-B"
      },
      {
        "text": "\\(6\\) ha",
        "correct": true,
        "feedback": "Correct. \\(40000 ÷ 10000 = 4\\) ha, and \\(4 + 2 = 6\\) ha."
      },
      {
        "text": "\\(8\\) ha",
        "correct": false,
        "feedback": "Chose \\(8\\) ha. Changed \\(40000\\) m² to \\(4\\) ha and multiplied by the \\(2\\) \\((4 × 2 = 8)\\) instead of adding; the areas are joined, so \\(4 + 2 = 6\\).",
        "misconceptionId": "G7-OPSWAP:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion between m² and hectares; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:d20-A",
        "description": "Chose \\(42\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(40000\\) by \\(1000\\), taking \\(1\\) ha as \\(1000\\) m² \\((40)\\), and added \\(2\\); \\(1\\) ha is \\(10000\\) m², so \\(4 + 2 = 6\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d20-B",
        "description": "Chose \\(402\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(40000\\) by \\(100\\), taking \\(1\\) ha as \\(100\\) m² \\((400)\\), and added \\(2\\); \\(1\\) ha is \\(10000\\) m², so \\(4 + 2 = 6\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-OPSWAP:d20-D",
        "description": "Chose \\(8\\) ha",
        "rootCause": "Wrong Operation Substituted — Changed \\(40000\\) m² to \\(4\\) ha and multiplied by the \\(2\\) \\((4 × 2 = 8)\\) instead of adding; the areas are joined, so \\(4 + 2 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "How much greater is the parallelogram's area than the triangle's?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 536 440\" width=\"536\" height=\"440\" role=\"img\" aria-label=\"Two shapes on the same base 9 m long, between two parallel lines 8 m apart: shape A is a parallelogram leaning to the right; shape B is a triangle with its apex above the mid-point of the base.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two shapes on the same base 9 m long, between two parallel lines 8 m apart: shape A is a parallelogram leaning to the right; shape B is a triangle with its apex above the mid-point of the base.</title>\n<line class=\"rule lower\" x1=\"60\" y1=\"324\" x2=\"476\" y2=\"324\" stroke=\"#98a2b3\" stroke-width=\"1.5\" stroke-dasharray=\"7 5\"/>\n<line class=\"rule upper\" x1=\"60\" y1=\"116\" x2=\"476\" y2=\"116\" stroke=\"#98a2b3\" stroke-width=\"1.5\" stroke-dasharray=\"7 5\"/>\n<path class=\"shape shapea\" d=\"M 86 324 L 320 324 L 450 116 L 216 116 Z\" fill=\"rgba(46,111,219,0.14)\" stroke=\"#2e6fdb\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"shape shapeb\" d=\"M 86 324 L 320 324 L 203 116 Z\" fill=\"rgba(194,65,12,0.12)\" stroke=\"#c2410c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim dimbase\" x1=\"86\" y1=\"370\" x2=\"320\" y2=\"370\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<line class=\"tick\" x1=\"86\" y1=\"365\" x2=\"86\" y2=\"375\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<line class=\"tick\" x1=\"320\" y1=\"365\" x2=\"320\" y2=\"375\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<text class=\"dimlabel dimbase\" x=\"203\" y=\"390\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1d2939\">9 m</text>\n<line class=\"dim dimgap\" x1=\"44\" y1=\"324\" x2=\"44\" y2=\"116\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<line class=\"tick\" x1=\"39\" y1=\"324\" x2=\"49\" y2=\"324\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<line class=\"tick\" x1=\"39\" y1=\"116\" x2=\"49\" y2=\"116\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<text class=\"dimlabel dimgap\" x=\"36\" y=\"220\" font-size=\"15\" text-anchor=\"end\" dominant-baseline=\"middle\" fill=\"#1d2939\">8 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(72\\) m²",
        "correct": false,
        "feedback": "Chose \\(72\\) m². Found only the parallelogram's area, \\(9 × 8 = 72\\) m², and gave it. The triangle has \\(9 × 8 ÷ 2 = 36\\) m², so the difference is \\(72 − 36 = 36\\) m².",
        "misconceptionId": "G7-INCOMPLETE:d21-A"
      },
      {
        "text": "\\(34\\) m²",
        "correct": false,
        "feedback": "Chose \\(34\\) m². Added the base and the gap and doubled, \\((9 + 8) × 2 = 34\\) m², which is a perimeter-style sum and not an area. The parallelogram has \\(9 × 8 = 72\\) m² and the triangle \\(72 ÷ 2 = 36\\) m², so the difference is \\(36\\) m².",
        "misconceptionId": "G7-AREAPERIM:d21-B"
      },
      {
        "text": "\\(108\\) m²",
        "correct": false,
        "feedback": "Chose \\(108\\) m². Added the two areas, \\(72 + 36 = 108\\) m², instead of subtracting. The question asks how much greater, so \\(72 − 36 = 36\\) m².",
        "misconceptionId": "G7-OPSWAP:d21-C"
      },
      {
        "text": "\\(36\\) m²",
        "correct": true,
        "feedback": "Correct. The parallelogram has \\(9 × 8 = 72\\) m² and the triangle on the same base and parallels has \\(72 ÷ 2 = 36\\) m², so the difference is \\(72 − 36 = 36\\) m²."
      }
    ],
    "backward": "No Stage 7 source covers a triangle and a parallelogram on one base between the same parallels; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d21-A",
        "description": "Chose \\(72\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the parallelogram's area, \\(9 × 8 = 72\\) m², and gave it.",
        "remediation": "The triangle has \\(9 × 8 ÷ 2 = 36\\) m², so the difference is \\(72 − 36 = 36\\) m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d21-B",
        "description": "Chose \\(34\\) m²",
        "rootCause": "Area and Perimeter Confused — Added the base and the gap and doubled, \\((9 + 8) × 2 = 34\\) m², which is a perimeter-style sum and not an area.",
        "remediation": "The parallelogram has \\(9 × 8 = 72\\) m² and the triangle \\(72 ÷ 2 = 36\\) m², so the difference is \\(36\\) m²."
      },
      {
        "misconceptionId": "G7-OPSWAP:d21-C",
        "description": "Chose \\(108\\) m²",
        "rootCause": "Wrong Operation Substituted — Added the two areas, \\(72 + 36 = 108\\) m², instead of subtracting.",
        "remediation": "The question asks how much greater, so \\(72 − 36 = 36\\) m²."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Prism \\(7\\) cm long; end base \\(14\\) cm, height \\(12\\) cm, sloping side \\(13\\) cm. Find volume.",
    "options": [
      {
        "text": "\\(637\\) cm³",
        "correct": false,
        "feedback": "Chose \\(637\\) cm³. Took the sloping side, \\(13\\) cm, as the height of the end, \\(\\frac{1}{2} × 14 × 13 = 91\\), then \\(91 × 7 = 637\\). The height is the perpendicular \\(12\\) cm: \\(\\frac{1}{2} × 14 × 12 = 84\\) and \\(84 × 7 = 588\\) cm³.",
        "misconceptionId": "G7-SLANT:d22-A"
      },
      {
        "text": "\\(1176\\) cm³",
        "correct": false,
        "feedback": "Chose \\(1176\\) cm³. Multiplied base and height without the half, \\(14 × 12 = 168\\), then \\(168 × 7 = 1176\\). A triangle needs the half: \\(84 × 7 = 588\\) cm³.",
        "misconceptionId": "G7-TRIHALF:d22-B"
      },
      {
        "text": "\\(588\\) cm³",
        "correct": true,
        "feedback": "Correct. The end's area is \\(\\frac{1}{2} × 14 × 12 = 84\\) cm², so the volume is \\(84 × 7 = 588\\) cm³."
      },
      {
        "text": "\\(84\\) cm³",
        "correct": false,
        "feedback": "Chose \\(84\\) cm³. Found the area of the end, \\(\\frac{1}{2} × 14 × 12 = 84\\), and stopped; the volume also needs the length: \\(84 × 7 = 588\\) cm³.",
        "misconceptionId": "G7-VOLSA:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers the volume of a triangular prism; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:d22-A",
        "description": "Chose \\(637\\) cm³",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Took the sloping side, \\(13\\) cm, as the height of the end, \\(\\frac{1}{2} × 14 × 13 = 91\\), then \\(91 × 7 = 637\\).",
        "remediation": "The height is the perpendicular \\(12\\) cm: \\(\\frac{1}{2} × 14 × 12 = 84\\) and \\(84 × 7 = 588\\) cm³."
      },
      {
        "misconceptionId": "G7-TRIHALF:d22-B",
        "description": "Chose \\(1176\\) cm³",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied base and height without the half, \\(14 × 12 = 168\\), then \\(168 × 7 = 1176\\).",
        "remediation": "A triangle needs the half: \\(84 × 7 = 588\\) cm³."
      },
      {
        "misconceptionId": "G7-VOLSA:d22-D",
        "description": "Chose \\(84\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Found the area of the end, \\(\\frac{1}{2} × 14 × 12 = 84\\), and stopped; the volume also needs the length: \\(84 × 7 = 588\\) cm³.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "Find the shaded area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 538.0 460.0\" width=\"538.0\" height=\"460.0\" role=\"img\" aria-label=\"A shape made of a rectangle 15 cm wide and 12 cm tall with a triangle cut out of its top edge. The base of the cut-out triangle lies on the top edge, 8 cm wide, centred, and is drawn as a dashed line; its apex points into the rectangle, lying below the middle of its base. The cut-out is 7 cm deep, drawn as a dashed line from its apex with a right-angle mark. The whole shape is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 15 cm wide and 12 cm tall with a triangle cut out of its top edge. The base of the cut-out triangle lies on the top edge, 8 cm wide, centred, and is drawn as a dashed line; its apex points into the rectangle, lying below the middle of its base. The cut-out is 7 cm deep, drawn as a dashed line from its apex with a right-angle mark. The whole shape is shaded.</title>\n<path class=\"shade\" d=\"M 74.0 386.0 L 464.0 386.0 L 464.0 74.0 L 373.0 74.0 L 269.0 256.0 L 165.0 74.0 L 74.0 74.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 386.0 L 464.0 386.0 L 464.0 74.0 L 373.0 74.0 L 269.0 256.0 L 165.0 74.0 L 74.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"165.0\" y1=\"74.0\" x2=\"373.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"412.0\" x2=\"464.0\" y2=\"412.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"408.0\" x2=\"74.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"464.0\" y1=\"408.0\" x2=\"464.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"269.0\" y=\"429.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15 cm</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"386.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"386.0\" x2=\"52.0\" y2=\"386.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"234.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12 cm</text>\n<line class=\"dim\" data-key=\"width\" x1=\"165.0\" y1=\"48.0\" x2=\"373.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"width\" x1=\"165.0\" y1=\"44.0\" x2=\"165.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"width\" x1=\"373.0\" y1=\"44.0\" x2=\"373.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"width\" x=\"269.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8 cm</text>\n<line class=\"altitude\" data-key=\"depth\" x1=\"269.0\" y1=\"256.0\" x2=\"269.0\" y2=\"74.0\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<path class=\"right-angle\" d=\"M 269.0 85.0 L 280.0 85.0 L 280.0 74.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"depth\" x=\"291.6\" y=\"168.9\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(152\\) cm²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(15 × 12 = 180\\) cm², the cut-out is \\(8 × 7 ÷ 2 = 28\\) cm², and \\(180 − 28 = 152\\) cm²."
      },
      {
        "text": "\\(124\\) cm²",
        "correct": false,
        "feedback": "Chose \\(124\\) cm². Took the cut-out as base times depth without halving \\((8 × 7 = 56)\\) and subtracted it \\((180 − 56 = 124)\\); a triangle is half of \\(56\\), which is \\(28\\), so \\(180 − 28 = 152\\).",
        "misconceptionId": "G7-TRIHALF:d23-B"
      },
      {
        "text": "\\(208\\) cm²",
        "correct": false,
        "feedback": "Chose \\(208\\) cm². Added the cut-out triangle to the rectangle \\((180 + 28 = 208)\\) instead of taking it away; the shaded part is \\(180 − 28 = 152\\).",
        "misconceptionId": "G7-OPSWAP:d23-C"
      },
      {
        "text": "\\(132\\) cm²",
        "correct": false,
        "feedback": "Chose \\(132\\) cm². Used the rectangle's height \\(12\\) cm as the cut-out's depth (\\(\\frac{1}{2} × 8 × 12 = 48\\), \\(180 − 48 = 132\\)); the depth is \\(7\\) cm, so the cut-out is \\(\\frac{1}{2} × 8 × 7 = 28\\) and \\(180 − 28 = 152\\).",
        "misconceptionId": "G7-VOLLAYER:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers the area of a shape with a triangle cut out; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d23-B",
        "description": "Chose \\(124\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the cut-out as base times depth without halving \\((8 × 7 = 56)\\) and subtracted it \\((180 − 56 = 124)\\); a triangle is half of \\(56\\), which is \\(28\\), so \\(180 − 28 = 152\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-OPSWAP:d23-C",
        "description": "Chose \\(208\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the cut-out triangle to the rectangle \\((180 + 28 = 208)\\) instead of taking it away; the shaded part is \\(180 − 28 = 152\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d23-D",
        "description": "Chose \\(132\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Used the rectangle's height \\(12\\) cm as the cut-out's depth (\\(\\frac{1}{2} × 8 × 12 = 48\\), \\(180 − 48 = 132\\)); the depth is \\(7\\) cm, so the cut-out is \\(\\frac{1}{2} × 8 × 7 = 28\\) and \\(180 − 28 = 152\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "Each triangular end has two sloping sides of \\(5\\) cm. Find the total surface area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 313.727 280.564\" width=\"313.727\" height=\"280.564\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the triangular end is labelled 6 cm. The dashed line from the top corner of the triangular end straight down to its base is labelled 4 cm. The bottom edge of the right-hand side is labelled 10 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the triangular end is labelled 6 cm. The dashed line from the top corner of the triangular end straight down to its base is labelled 4 cm. The bottom edge of the right-hand side is labelled 10 cm.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"116.835\" x2=\"253.727\" y2=\"140.924\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"116.835\" x2=\"204.363\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"116.835\" x2=\"60\" y2=\"186.374\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"253.727\" y1=\"140.924\" x2=\"204.363\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"253.727\" y1=\"140.924\" x2=\"158.727\" y2=\"210.464\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"204.363\" y1=\"60\" x2=\"109.363\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"186.374\" x2=\"158.727\" y2=\"210.464\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"186.374\" x2=\"109.363\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"158.727\" y1=\"210.464\" x2=\"109.363\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"dim-line\" x1=\"109.363\" y1=\"129.54\" x2=\"109.363\" y2=\"198.419\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/>\n<text class=\"dim-label\" x=\"105.302\" y=\"215.064\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"dim-label\" x=\"220.617\" y=\"195.353\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"dim-label\" x=\"133.353\" y=\"163.979\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(160\\) cm²",
        "correct": false,
        "feedback": "Chose \\(160\\) cm². Added the three rectangles only, \\((6 + 5 + 5) × 10 = 160\\) cm², and left out the two triangular ends; each end is \\(\\frac{1}{2} × 6 × 4 = 12\\) cm², so the total is \\(160 + 24 = 184\\) cm².",
        "misconceptionId": "G7-PRISMENDS:d24-A"
      },
      {
        "text": "\\(184\\) cm²",
        "correct": true,
        "feedback": "Correct. The three rectangles are \\((6 + 5 + 5) × 10 = 160\\) cm² and the two ends are \\(2 × (\\frac{1}{2} × 6 × 4) = 24\\) cm², so \\(160 + 24 = 184\\) cm²."
      },
      {
        "text": "\\(172\\) cm²",
        "correct": false,
        "feedback": "Chose \\(172\\) cm². Added one triangular end, \\(160 + 12 = 172\\) cm², and forgot the other; there are two ends, \\(2 × 12 = 24\\), so \\(160 + 24 = 184\\) cm².",
        "misconceptionId": "G7-PRISMENDS:d24-C"
      },
      {
        "text": "\\(208\\) cm²",
        "correct": false,
        "feedback": "Chose \\(208\\) cm². Found each end as \\(6 × 4 = 24\\) cm² without the half, so \\(160 + 2 × 24 = 208\\) cm²; a triangle is half of that, \\(\\frac{1}{2} × 6 × 4 = 12\\) cm², so the total is \\(160 + 24 = 184\\) cm².",
        "misconceptionId": "G7-TRIHALF:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers the total surface area of a triangular prism; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRISMENDS:d24-A",
        "description": "Chose \\(160\\) cm²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Added the three rectangles only, \\((6 + 5 + 5) × 10 = 160\\) cm², and left out the two triangular ends; each end is \\(\\frac{1}{2} × 6 × 4 = 12\\) cm², so the total is \\(160 + 24 = 184\\) cm².",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      },
      {
        "misconceptionId": "G7-PRISMENDS:d24-C",
        "description": "Chose \\(172\\) cm²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Added one triangular end, \\(160 + 12 = 172\\) cm², and forgot the other; there are two ends, \\(2 × 12 = 24\\), so \\(160 + 24 = 184\\) cm².",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      },
      {
        "misconceptionId": "G7-TRIHALF:d24-D",
        "description": "Chose \\(208\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found each end as \\(6 × 4 = 24\\) cm² without the half, so \\(160 + 2 × 24 = 208\\) cm²; a triangle is half of that, \\(\\frac{1}{2} × 6 × 4 = 12\\) cm², so the total is \\(160 + 24 = 184\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "A plot has area \\(150\\) m² and width \\(5\\) m. How much fence goes round it?",
    "options": [
      {
        "text": "\\(30\\) m",
        "correct": false,
        "feedback": "Chose \\(30\\) m. Divided the area by the width \\((150 ÷ 5 = 30)\\) to find the length and stopped; the fence goes round all four sides, so it is \\(2 × (30 + 5) = 70\\) m.",
        "misconceptionId": "G7-FACECOUNT:r1-A"
      },
      {
        "text": "\\(70\\) m",
        "correct": true,
        "feedback": "Correct. The length is \\(150 ÷ 5 = 30\\) m, so the fence is \\(2 × (30 + 5) = 70\\) m."
      },
      {
        "text": "\\(60\\) m",
        "correct": false,
        "feedback": "Chose \\(60\\) m. Doubled the length \\((2 × 30 = 60)\\) and left out the two widths; the fence also runs along both \\(5\\) m sides, so it is \\(60 + 2 × 5 = 70\\) m.",
        "misconceptionId": "G7-VOLLAYER:r1-C"
      },
      {
        "text": "\\(35\\) m",
        "correct": false,
        "feedback": "Chose \\(35\\) m. Added the length and the width \\((30 + 5 = 35)\\) and did not double; both pairs of sides need fence, so it is \\(2 × 35 = 70\\) m.",
        "misconceptionId": "G7-VOLLAYER:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing side of a rectangle from its area or perimeter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:r1-A",
        "description": "Chose \\(30\\) m",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Divided the area by the width \\((150 ÷ 5 = 30)\\) to find the length and stopped; the fence goes round all four sides, so it is \\(2 × (30 + 5) = 70\\) m.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-VOLLAYER:r1-C",
        "description": "Chose \\(60\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Doubled the length \\((2 × 30 = 60)\\) and left out the two widths; the fence also runs along both \\(5\\) m sides, so it is \\(60 + 2 × 5 = 70\\) m.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-VOLLAYER:r1-D",
        "description": "Chose \\(35\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the length and the width \\((30 + 5 = 35)\\) and did not double; both pairs of sides need fence, so it is \\(2 × 35 = 70\\) m.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A farm has rice on \\(3\\) ha and a pond of \\(50000\\) m². Total area in ha?",
    "options": [
      {
        "text": "\\(80000\\) ha",
        "correct": false,
        "feedback": "Chose \\(80000\\) ha. Worked in m² \\((30000 + 50000 = 80000)\\) and then called the answer ha; \\(80000\\) m² is \\(80000 ÷ 10000 = 8\\) ha.",
        "misconceptionId": "G7-AREAUNIT:r2-A"
      },
      {
        "text": "\\(2\\) ha",
        "correct": false,
        "feedback": "Chose \\(2\\) ha. Subtracted: \\(5\\) ha for the pond less the \\(3\\) ha of rice is \\(2\\). Rice and pond are both part of the farm, so the whole farm is \\(3 + 5 = 8\\) ha.",
        "misconceptionId": "G7-AREAUNIT:r2-B"
      },
      {
        "text": "\\(35\\) ha",
        "correct": false,
        "feedback": "Chose \\(35\\) ha. Wrote the \\(5\\) ha next to the \\(3\\) ha as the digits \\(3\\) and \\(5\\). Digits placed side by side do not join two areas: \\(3\\) ha and \\(5\\) ha make \\(8\\) ha.",
        "misconceptionId": "G7-AREAUNIT:r2-C"
      },
      {
        "text": "\\(8\\) ha",
        "correct": true,
        "feedback": "Correct. \\(50000 ÷ 10000 = 5\\) ha, and \\(3 + 5 = 8\\) ha."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the conversion between m² and hectares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:r2-A",
        "description": "Chose \\(80000\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Worked in m² \\((30000 + 50000 = 80000)\\) and then called the answer ha; \\(80000\\) m² is \\(80000 ÷ 10000 = 8\\) ha.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:r2-B",
        "description": "Chose \\(2\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Subtracted: \\(5\\) ha for the pond less the \\(3\\) ha of rice is \\(2\\).",
        "remediation": "Rice and pond are both part of the farm, so the whole farm is \\(3 + 5 = 8\\) ha."
      },
      {
        "misconceptionId": "G7-AREAUNIT:r2-C",
        "description": "Chose \\(35\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Wrote the \\(5\\) ha next to the \\(3\\) ha as the digits \\(3\\) and \\(5\\).",
        "remediation": "Digits placed side by side do not join two areas: \\(3\\) ha and \\(5\\) ha make \\(8\\) ha."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "How much less area does the triangle have than the parallelogram?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 432 388\" width=\"432\" height=\"388\" role=\"img\" aria-label=\"Two shapes on the same base 7 m long, between two parallel lines 6 m apart: shape A is a parallelogram leaning to the right; shape B is a triangle with its apex nearer the left-hand end of the base.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two shapes on the same base 7 m long, between two parallel lines 6 m apart: shape A is a parallelogram leaning to the right; shape B is a triangle with its apex nearer the left-hand end of the base.</title>\n<line class=\"rule lower\" x1=\"60\" y1=\"272\" x2=\"372\" y2=\"272\" stroke=\"#98a2b3\" stroke-width=\"1.5\" stroke-dasharray=\"7 5\"/>\n<line class=\"rule upper\" x1=\"60\" y1=\"116\" x2=\"372\" y2=\"116\" stroke=\"#98a2b3\" stroke-width=\"1.5\" stroke-dasharray=\"7 5\"/>\n<path class=\"shape shapea\" d=\"M 86 272 L 268 272 L 346 116 L 164 116 Z\" fill=\"rgba(46,111,219,0.14)\" stroke=\"#2e6fdb\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"shape shapeb\" d=\"M 86 272 L 268 272 L 138 116 Z\" fill=\"rgba(194,65,12,0.12)\" stroke=\"#c2410c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim dimbase\" x1=\"86\" y1=\"318\" x2=\"268\" y2=\"318\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<line class=\"tick\" x1=\"86\" y1=\"313\" x2=\"86\" y2=\"323\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<line class=\"tick\" x1=\"268\" y1=\"313\" x2=\"268\" y2=\"323\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<text class=\"dimlabel dimbase\" x=\"177\" y=\"338\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1d2939\">7 m</text>\n<line class=\"dim dimgap\" x1=\"44\" y1=\"272\" x2=\"44\" y2=\"116\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<line class=\"tick\" x1=\"39\" y1=\"272\" x2=\"49\" y2=\"272\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<line class=\"tick\" x1=\"39\" y1=\"116\" x2=\"49\" y2=\"116\" stroke=\"#1d2939\" stroke-width=\"1.2\"/>\n<text class=\"dimlabel dimgap\" x=\"36\" y=\"194\" font-size=\"15\" text-anchor=\"end\" dominant-baseline=\"middle\" fill=\"#1d2939\">6 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(42\\) m²",
        "correct": false,
        "feedback": "Chose \\(42\\) m². Found only the parallelogram's area, \\(7 × 6 = 42\\) m², and gave it. The triangle has \\(7 × 6 ÷ 2 = 21\\) m², so the difference is \\(42 − 21 = 21\\) m².",
        "misconceptionId": "G7-INCOMPLETE:r3-A"
      },
      {
        "text": "\\(28\\) m²",
        "correct": false,
        "feedback": "Chose \\(28\\) m². Took the triangle as a third of the parallelogram, \\(42 ÷ 3 = 14\\) m², and subtracted: \\(42 − 14 = 28\\) m². A triangle on the same base between the same parallels is a half: \\(42 ÷ 2 = 21\\) m², and \\(42 − 21 = 21\\) m².",
        "misconceptionId": "G7-VOLLAYER:r3-B"
      },
      {
        "text": "\\(21\\) m²",
        "correct": true,
        "feedback": "Correct. The parallelogram has \\(7 × 6 = 42\\) m² and the triangle, wherever its apex is, has \\(42 ÷ 2 = 21\\) m², so the difference is \\(42 − 21 = 21\\) m²."
      },
      {
        "text": "\\(35\\) m²",
        "correct": false,
        "feedback": "Chose \\(35\\) m². Subtracted the base \\(7\\) m from the parallelogram's area, \\(42 − 7 = 35\\) m², and not the triangle's area. The triangle covers \\(42 ÷ 2 = 21\\) m², so the difference is \\(42 − 21 = 21\\) m².",
        "misconceptionId": "G7-PERIMEXPR:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a triangle and a parallelogram on one base between the same parallels.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r3-A",
        "description": "Chose \\(42\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the parallelogram's area, \\(7 × 6 = 42\\) m², and gave it.",
        "remediation": "The triangle has \\(7 × 6 ÷ 2 = 21\\) m², so the difference is \\(42 − 21 = 21\\) m²."
      },
      {
        "misconceptionId": "G7-VOLLAYER:r3-B",
        "description": "Chose \\(28\\) m²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Took the triangle as a third of the parallelogram, \\(42 ÷ 3 = 14\\) m², and subtracted: \\(42 − 14 = 28\\) m².",
        "remediation": "A triangle on the same base between the same parallels is a half: \\(42 ÷ 2 = 21\\) m², and \\(42 − 21 = 21\\) m²."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:r3-D",
        "description": "Chose \\(35\\) m²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Subtracted the base \\(7\\) m from the parallelogram's area, \\(42 − 7 = 35\\) m², and not the triangle's area.",
        "remediation": "The triangle covers \\(42 ÷ 2 = 21\\) m², so the difference is \\(42 − 21 = 21\\) m²."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Shed end: base \\(24\\) m, height \\(16\\) m, sloping sides \\(20\\) m. Length \\(6\\) m. Find volume.",
    "options": [
      {
        "text": "\\(1152\\) m³",
        "correct": true,
        "feedback": "Correct. The end's area is \\(\\frac{1}{2} × 24 × 16 = 192\\) m², so the volume is \\(192 × 6 = 1152\\) m³."
      },
      {
        "text": "\\(384\\) m³",
        "correct": false,
        "feedback": "Chose \\(384\\) m³. Multiplied the distance round the end by the length, \\((20 + 24 + 20) × 6 = 384\\), which is the area of the three rectangular faces. The volume is the end's area times the length: \\(192 × 6 = 1152\\) m³.",
        "misconceptionId": "G7-AREAPERIM:r4-B"
      },
      {
        "text": "\\(960\\) m³",
        "correct": false,
        "feedback": "Chose \\(960\\) m³. Took a sloping side, \\(20\\) m, as the base with \\(16\\) m as its height, \\(\\frac{1}{2} × 20 × 16 = 160\\), then \\(160 × 6 = 960\\). The \\(16\\) m height is perpendicular to the \\(24\\) m base: \\(\\frac{1}{2} × 24 × 16 = 192\\) and \\(192 × 6 = 1152\\) m³.",
        "misconceptionId": "G7-PERIMEXPR:r4-C"
      },
      {
        "text": "\\(1440\\) m³",
        "correct": false,
        "feedback": "Chose \\(1440\\) m³. Used the sloping side, \\(20\\) m, as the height, \\(\\frac{1}{2} × 24 × 20 = 240\\), then \\(240 × 6 = 1440\\). The height is the perpendicular \\(16\\) m: \\(\\frac{1}{2} × 24 × 16 = 192\\) and \\(192 × 6 = 1152\\) m³.",
        "misconceptionId": "G7-SLANT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the volume of a triangular prism.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:r4-B",
        "description": "Chose \\(384\\) m³",
        "rootCause": "Area and Perimeter Confused — Multiplied the distance round the end by the length, \\((20 + 24 + 20) × 6 = 384\\), which is the area of the three rectangular faces.",
        "remediation": "The volume is the end's area times the length: \\(192 × 6 = 1152\\) m³."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:r4-C",
        "description": "Chose \\(960\\) m³",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took a sloping side, \\(20\\) m, as the base with \\(16\\) m as its height, \\(\\frac{1}{2} × 20 × 16 = 160\\), then \\(160 × 6 = 960\\).",
        "remediation": "The \\(16\\) m height is perpendicular to the \\(24\\) m base: \\(\\frac{1}{2} × 24 × 16 = 192\\) and \\(192 × 6 = 1152\\) m³."
      },
      {
        "misconceptionId": "G7-SLANT:r4-D",
        "description": "Chose \\(1440\\) m³",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the sloping side, \\(20\\) m, as the height, \\(\\frac{1}{2} × 24 × 20 = 240\\), then \\(240 × 6 = 1440\\).",
        "remediation": "The height is the perpendicular \\(16\\) m: \\(\\frac{1}{2} × 24 × 16 = 192\\) and \\(192 × 6 = 1152\\) m³."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "A tin sheet is the shaded shape. Find its area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512.0 408.0\" width=\"512.0\" height=\"408.0\" role=\"img\" aria-label=\"A shape made of a rectangle 14 cm wide and 10 cm tall with a triangle cut out of its right edge. The base of the cut-out triangle lies on the right edge, 6 cm wide, centred, and is drawn as a dashed line; its apex points into the rectangle, lying to the left of the middle of its base. The cut-out is 6 cm deep, drawn as a dashed line from its apex with a right-angle mark. The whole shape is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 14 cm wide and 10 cm tall with a triangle cut out of its right edge. The base of the cut-out triangle lies on the right edge, 6 cm wide, centred, and is drawn as a dashed line; its apex points into the rectangle, lying to the left of the middle of its base. The cut-out is 6 cm deep, drawn as a dashed line from its apex with a right-angle mark. The whole shape is shaded.</title>\n<path class=\"shade\" d=\"M 74.0 334.0 L 438.0 334.0 L 438.0 282.0 L 282.0 204.0 L 438.0 126.0 L 438.0 74.0 L 74.0 74.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 334.0 L 438.0 334.0 L 438.0 282.0 L 282.0 204.0 L 438.0 126.0 L 438.0 74.0 L 74.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"438.0\" y1=\"282.0\" x2=\"438.0\" y2=\"126.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"360.0\" x2=\"438.0\" y2=\"360.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"356.0\" x2=\"74.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"438.0\" y1=\"356.0\" x2=\"438.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"256.0\" y=\"377.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 cm</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"334.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"334.0\" x2=\"52.0\" y2=\"334.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"208.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 cm</text>\n<line class=\"dim\" data-key=\"width\" x1=\"464.0\" y1=\"282.0\" x2=\"464.0\" y2=\"126.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"width\" x1=\"460.0\" y1=\"282.0\" x2=\"468.0\" y2=\"282.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"width\" x1=\"460.0\" y1=\"126.0\" x2=\"468.0\" y2=\"126.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"width\" x=\"470.0\" y=\"208.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 cm</text>\n<line class=\"altitude\" data-key=\"depth\" x1=\"282.0\" y1=\"204.0\" x2=\"438.0\" y2=\"204.0\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<path class=\"right-angle\" d=\"M 427.0 204.0 L 427.0 193.0 L 438.0 193.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"depth\" x=\"360.0\" y=\"220.4\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(128\\) cm²",
        "correct": false,
        "feedback": "Chose \\(128\\) cm². Subtracted the cut-out's base and depth as lengths \\((140 − 6 − 6 = 128)\\) instead of taking away its area; the cut-out is \\(6 × 6 ÷ 2 = 18\\) cm², so \\(140 − 18 = 122\\).",
        "misconceptionId": "G7-OPSWAP:r5-A"
      },
      {
        "text": "\\(122\\) cm²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(14 × 10 = 140\\) cm², the cut-out is \\(6 × 6 ÷ 2 = 18\\) cm², and \\(140 − 18 = 122\\) cm²."
      },
      {
        "text": "\\(104\\) cm²",
        "correct": false,
        "feedback": "Chose \\(104\\) cm². Took the cut-out as base times depth without halving \\((6 × 6 = 36)\\) and subtracted it \\((140 − 36 = 104)\\); the triangle is half of \\(36\\), which is \\(18\\), so \\(140 − 18 = 122\\).",
        "misconceptionId": "G7-TRIHALF:r5-C"
      },
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Gave the area of the cut-out triangle \\((6 × 6 ÷ 2 = 18)\\) as the answer; the sheet is the rectangle \\(14 × 10 = 140\\) less the cut-out, \\(140 − 18 = 122\\).",
        "misconceptionId": "G7-BASEHEIGHT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a shape with a triangle cut out.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r5-A",
        "description": "Chose \\(128\\) cm²",
        "rootCause": "Wrong Operation Substituted — Subtracted the cut-out's base and depth as lengths \\((140 − 6 − 6 = 128)\\) instead of taking away its area; the cut-out is \\(6 × 6 ÷ 2 = 18\\) cm², so \\(140 − 18 = 122\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-TRIHALF:r5-C",
        "description": "Chose \\(104\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the cut-out as base times depth without halving \\((6 × 6 = 36)\\) and subtracted it \\((140 − 36 = 104)\\); the triangle is half of \\(36\\), which is \\(18\\), so \\(140 − 18 = 122\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:r5-D",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Gave the area of the cut-out triangle \\((6 × 6 ÷ 2 = 18)\\) as the answer; the sheet is the rectangle \\(14 × 10 = 140\\) less the cut-out, \\(140 − 18 = 122\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "Triangular ends have sloping sides \\(5\\) cm. Find the area of card covering the whole wedge.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 346.636 263.344\" width=\"346.636\" height=\"263.344\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the triangular end is labelled 8 cm. The dashed line from the top corner of the triangular end straight down to its base is labelled 3 cm. The bottom edge of the right-hand side is labelled 10 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the triangular end is labelled 8 cm. The dashed line from the top corner of the triangular end straight down to its base is labelled 3 cm. The bottom edge of the right-hand side is labelled 10 cm.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"95.6\" x2=\"286.636\" y2=\"127.719\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"95.6\" x2=\"220.818\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"95.6\" x2=\"60\" y2=\"165.14\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"286.636\" y1=\"127.719\" x2=\"220.818\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"286.636\" y1=\"127.719\" x2=\"191.636\" y2=\"197.259\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"220.818\" y1=\"60\" x2=\"125.818\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"165.14\" x2=\"191.636\" y2=\"197.259\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"165.14\" x2=\"125.818\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"191.636\" y1=\"197.259\" x2=\"125.818\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"dim-line\" x1=\"125.818\" y1=\"129.54\" x2=\"125.818\" y2=\"181.199\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/>\n<text class=\"dim-label\" x=\"121.757\" y=\"197.844\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"dim-label\" x=\"253.526\" y=\"182.148\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"dim-label\" x=\"149.808\" y=\"155.369\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">3 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(204\\) cm²",
        "correct": true,
        "feedback": "Correct. The three rectangles are \\((8 + 5 + 5) × 10 = 180\\) cm² and the two ends are \\(2 × (\\frac{1}{2} × 8 × 3) = 24\\) cm², so \\(180 + 24 = 204\\) cm²."
      },
      {
        "text": "\\(164\\) cm²",
        "correct": false,
        "feedback": "Chose \\(164\\) cm². Used the end's height \\(3\\) cm for both sloping sides, \\((8 + 3 + 3) × 10 = 140\\) cm², so \\(140 + 24 = 164\\) cm²; the sloping sides are \\(5\\) cm wide, so \\((8 + 5 + 5) × 10 = 180\\) and the total is \\(204\\) cm².",
        "misconceptionId": "G7-VOLLAYER:r6-B"
      },
      {
        "text": "\\(180\\) cm²",
        "correct": false,
        "feedback": "Chose \\(180\\) cm². Covered the three rectangles only, \\((8 + 5 + 5) × 10 = 180\\) cm², and left out the two triangular ends; each end is \\(\\frac{1}{2} × 8 × 3 = 12\\) cm², so the total is \\(180 + 24 = 204\\) cm².",
        "misconceptionId": "G7-PRISMENDS:r6-C"
      },
      {
        "text": "\\(124\\) cm²",
        "correct": false,
        "feedback": "Chose \\(124\\) cm². Left out the \\(8 × 10\\) rectangle the wedge rests on, \\(2 × 5 × 10 = 100\\) cm², so \\(100 + 24 = 124\\) cm²; all three rectangles count, so \\(80 + 100 + 24 = 204\\) cm².",
        "misconceptionId": "G7-PRISMENDS:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the total surface area of a triangular prism.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:r6-B",
        "description": "Chose \\(164\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Used the end's height \\(3\\) cm for both sloping sides, \\((8 + 3 + 3) × 10 = 140\\) cm², so \\(140 + 24 = 164\\) cm²; the sloping sides are \\(5\\) cm wide, so \\((8 + 5 + 5) × 10 = 180\\) and the total is \\(204\\) cm².",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-PRISMENDS:r6-C",
        "description": "Chose \\(180\\) cm²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Covered the three rectangles only, \\((8 + 5 + 5) × 10 = 180\\) cm², and left out the two triangular ends; each end is \\(\\frac{1}{2} × 8 × 3 = 12\\) cm², so the total is \\(180 + 24 = 204\\) cm².",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      },
      {
        "misconceptionId": "G7-PRISMENDS:r6-D",
        "description": "Chose \\(124\\) cm²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Left out the \\(8 × 10\\) rectangle the wedge rests on, \\(2 × 5 × 10 = 100\\) cm², so \\(100 + 24 = 124\\) cm²; all three rectangles count, so \\(80 + 100 + 24 = 204\\) cm².",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "A hall floor has the plan shown. Find its area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 408.0 512.0\" width=\"408.0\" height=\"512.0\" role=\"img\" aria-label=\"An L-shape from a rectangle 10 m wide and 14 m tall with a rectangle 5 m by 10 m cut from its bottom right corner.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An L-shape from a rectangle 10 m wide and 14 m tall with a rectangle 5 m by 10 m cut from its bottom right corner.</title>\n<path class=\"outline\" d=\"M 74.0 438.0 L 204.0 438.0 L 204.0 178.0 L 334.0 178.0 L 334.0 74.0 L 74.0 74.0 L 74.0 438.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"48.0\" x2=\"334.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"44.0\" x2=\"74.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"334.0\" y1=\"44.0\" x2=\"334.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"204.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 m</text>\n<line class=\"dim\" x1=\"48.0\" y1=\"438.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"438.0\" x2=\"52.0\" y2=\"438.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"48.0\" y=\"260.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 m</text>\n<line class=\"dim\" x1=\"204.0\" y1=\"464.0\" x2=\"334.0\" y2=\"464.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"204.0\" y1=\"460.0\" x2=\"204.0\" y2=\"468.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"334.0\" y1=\"460.0\" x2=\"334.0\" y2=\"468.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"269.0\" y=\"481.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5 m</text>\n<line class=\"dim\" x1=\"360.0\" y1=\"438.0\" x2=\"360.0\" y2=\"178.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"356.0\" y1=\"438.0\" x2=\"364.0\" y2=\"438.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"356.0\" y1=\"178.0\" x2=\"364.0\" y2=\"178.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"368.0\" y=\"312.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(140\\) m²",
        "correct": false,
        "feedback": "Chose \\(140\\) m². Multiplied the full width by the full height \\((10 × 14 = 140)\\) and ignored the cut; the cut corner is \\(5 × 10 = 50\\) m², so the area is \\(140 − 50 = 90\\) m².",
        "misconceptionId": "G7-SOLIDPARTS:r7-A"
      },
      {
        "text": "\\(110\\) m²",
        "correct": false,
        "feedback": "Chose \\(110\\) m². Split the plan into a top strip across the full width \\((10 × 4 = 40)\\) and a left strip down the full height \\((5 × 14 = 70)\\) and added them; the strips overlap in a \\(5\\) m by \\(4\\) m corner that was counted twice, so the area is \\(110 − 20 = 90\\) m².",
        "misconceptionId": "G7-SOLIDPARTS:r7-B"
      },
      {
        "text": "\\(40\\) m²",
        "correct": false,
        "feedback": "Chose \\(40\\) m². Found only the top strip across the plan \\((10 × 4 = 40)\\) and stopped; the rest of the floor is the left strip, \\(5 × 14 = 70\\) m², which overlaps the top strip by \\(5 × 4 = 20\\) m², so the area is \\(40 + 70 − 20 = 90\\) m².",
        "misconceptionId": "G7-INCOMPLETE:r7-C"
      },
      {
        "text": "\\(90\\) m²",
        "correct": true,
        "feedback": "Correct. The whole rectangle is \\(10 × 14 = 140\\) m² and the cut corner is \\(5 × 10 = 50\\) m², so the area is \\(140 − 50 = 90\\) m²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of an L-shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLIDPARTS:r7-A",
        "description": "Chose \\(140\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Multiplied the full width by the full height \\((10 × 14 = 140)\\) and ignored the cut; the cut corner is \\(5 × 10 = 50\\) m², so the area is \\(140 − 50 = 90\\) m².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:r7-B",
        "description": "Chose \\(110\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Split the plan into a top strip across the full width \\((10 × 4 = 40)\\) and a left strip down the full height \\((5 × 14 = 70)\\) and added them; the strips overlap in a \\(5\\) m by \\(4\\) m corner that was counted twice, so the area is \\(110 − 20 = 90\\) m².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-C",
        "description": "Chose \\(40\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the top strip across the plan \\((10 × 4 = 40)\\) and stopped; the rest of the floor is the left strip, \\(5 × 14 = 70\\) m², which overlaps the top strip by \\(5 × 4 = 20\\) m², so the area is \\(40 + 70 − 20 = 90\\) m².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A sticker is \\(45\\) mm by \\(40\\) mm. Find its area in cm².",
    "options": [
      {
        "text": "\\(17\\) cm²",
        "correct": false,
        "feedback": "Chose \\(17\\) cm². Doubled the sum of the sides (\\(2 × (45 + 40) = 170\\) mm) and divided by \\(10\\) \\((170 ÷ 10 = 17)\\); the area is \\(45 × 40 = 1800\\) mm², so \\(1800 ÷ 100 = 18\\).",
        "misconceptionId": "G7-HAUNIT:r8-A"
      },
      {
        "text": "\\(1800\\) cm²",
        "correct": false,
        "feedback": "Chose \\(1800\\) cm². Multiplied \\(45\\) by \\(40\\) to get \\(1800\\) and kept the number, only changing the unit name; \\(1800 ÷ 100 = 18\\) cm².",
        "misconceptionId": "G7-AREAUNIT:r8-B"
      },
      {
        "text": "\\(18\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(45 × 40 = 1800\\) mm², and \\(1\\) cm² = \\(100\\) mm², so \\(1800 ÷ 100 = 18\\) cm²."
      },
      {
        "text": "\\(85\\) cm²",
        "correct": false,
        "feedback": "Chose \\(85\\) cm². Added the sides as plain numbers \\((45 + 40 = 85)\\) instead of multiplying; the area is \\(45 × 40 = 1800\\) mm², so \\(1800 ÷ 100 = 18\\).",
        "misconceptionId": "G7-OPSWAP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the conversion between mm² and cm².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:r8-A",
        "description": "Chose \\(17\\) cm²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Doubled the sum of the sides (\\(2 × (45 + 40) = 170\\) mm) and divided by \\(10\\) \\((170 ÷ 10 = 17)\\); the area is \\(45 × 40 = 1800\\) mm², so \\(1800 ÷ 100 = 18\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-AREAUNIT:r8-B",
        "description": "Chose \\(1800\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Multiplied \\(45\\) by \\(40\\) to get \\(1800\\) and kept the number, only changing the unit name; \\(1800 ÷ 100 = 18\\) cm².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-OPSWAP:r8-D",
        "description": "Chose \\(85\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the sides as plain numbers \\((45 + 40 = 85)\\) instead of multiplying; the area is \\(45 × 40 = 1800\\) mm², so \\(1800 ÷ 100 = 18\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Rhombus-shaped plot: diagonals \\(16\\) m and \\(12\\) m. Find its area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 351.879 310.96\" width=\"351.879\" height=\"310.96\" role=\"img\" aria-label=\"A rhombus ABCD; sides labelled: AB is 10 m; dashed diagonals AC and BD; a right-angle square where the diagonals cross. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rhombus ABCD; sides labelled: AB is 10 m; dashed diagonals AC and BD; a right-angle square where the diagonals cross. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.1,225.66 232.1,225.66 275.779,75.9 119.779,75.9\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"76.1\" y1=\"225.66\" x2=\"275.779\" y2=\"75.9\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"232.1\" y1=\"225.66\" x2=\"119.779\" y2=\"75.9\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 166.372 157.956 L 173.548 167.524 L 183.116 160.348\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"154.1\" y=\"245.46\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 m</text>\n<text class=\"vertex\" x=\"65.7\" y=\"233.46\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.9\" y=\"236.06\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"286.179\" y=\"68.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"111.979\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) m²",
        "correct": false,
        "feedback": "Chose \\(40\\) m². Added the four equal sides, \\(10 + 10 + 10 + 10 = 40\\) m, which is the perimeter and not the area. Half the product of the diagonals gives \\(16 × 12 ÷ 2 = 96\\) m².",
        "misconceptionId": "G7-AREAPERIM:r9-A"
      },
      {
        "text": "\\(192\\) m²",
        "correct": false,
        "feedback": "Chose \\(192\\) m². Took the whole product of the diagonals, \\(16 × 12 = 192\\) m², as the area. A rhombus fills only half of it: \\(192 ÷ 2 = 96\\) m².",
        "misconceptionId": "G7-AREAPERIM:r9-B"
      },
      {
        "text": "\\(120\\) m²",
        "correct": false,
        "feedback": "Chose \\(120\\) m². Treated the rhombus as a parallelogram, with the side \\(10\\) m as base and the short diagonal \\(12\\) m as height: \\(10 × 12 = 120\\) m², but a rhombus is half the product of its diagonals: \\(16 × 12 ÷ 2 = 96\\) m².",
        "misconceptionId": "G7-BASEHEIGHT:r9-C"
      },
      {
        "text": "\\(96\\) m²",
        "correct": true,
        "feedback": "Correct. The area of a rhombus is half the product of its diagonals: \\(16 × 12 ÷ 2 = 192 ÷ 2 = 96\\) m²."
      }
    ],
    "backward": "Extended here beyond Stage 8: the area of a rhombus from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:r9-A",
        "description": "Chose \\(40\\) m²",
        "rootCause": "Area and Perimeter Confused — Added the four equal sides, \\(10 + 10 + 10 + 10 = 40\\) m, which is the perimeter and not the area.",
        "remediation": "Half the product of the diagonals gives \\(16 × 12 ÷ 2 = 96\\) m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r9-B",
        "description": "Chose \\(192\\) m²",
        "rootCause": "Area and Perimeter Confused — Took the whole product of the diagonals, \\(16 × 12 = 192\\) m², as the area.",
        "remediation": "A rhombus fills only half of it: \\(192 ÷ 2 = 96\\) m²."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:r9-C",
        "description": "Chose \\(120\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Treated the rhombus as a parallelogram, with the side \\(10\\) m as base and the short diagonal \\(12\\) m as height: \\(10 × 12 = 120\\) m², but a rhombus is half the product of its diagonals: \\(16 × 12 ÷ 2 = 96\\) m².",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "The tank holds \\(234\\) m³. Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 322.524 259.721\" width=\"322.524\" height=\"259.721\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 6 m. The bottom edge of the right-hand face is labelled x. The vertical edge on the right of the picture is labelled 3 m. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 6 m. The bottom edge of the right-hand face is labelled x. The vertical edge on the right of the picture is labelled 3 m. The figure is not drawn to scale.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"99.738\" x2=\"230.944\" y2=\"118.268\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"99.738\" x2=\"60\" y2=\"169.278\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"99.738\" x2=\"155\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"230.944\" y1=\"118.268\" x2=\"135.944\" y2=\"187.808\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"230.944\" y1=\"118.268\" x2=\"230.944\" y2=\"78.53\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"135.944\" y1=\"187.808\" x2=\"60\" y2=\"169.278\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"135.944\" y1=\"187.808\" x2=\"135.944\" y2=\"148.07\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"169.278\" x2=\"60\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"60\" x2=\"230.944\" y2=\"78.53\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"60\" x2=\"60\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"230.944\" y1=\"78.53\" x2=\"135.944\" y2=\"148.07\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"135.944\" y1=\"148.07\" x2=\"60\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"94.146\" y=\"194.221\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 m</text>\n<text class=\"dim-label\" x=\"192.779\" y=\"165.791\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text>\n<text class=\"dim-label\" x=\"250.734\" y=\"98.399\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">3 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 18\\) m",
        "correct": false,
        "feedback": "Chose \\(x = 18\\) m. Multiplied the two known edges, \\(6 × 3 = 18\\), and stopped; that is the area of one face. Divide the volume by it: \\(234 ÷ 18 = 13\\).",
        "misconceptionId": "G7-AREAPERIM:r10-A"
      },
      {
        "text": "\\(x = 26\\) m",
        "correct": false,
        "feedback": "Chose \\(x = 26\\) m. Divided the volume by the sum of the two known edges, \\(234 ÷ (6 + 3) = 26\\), but the edges are multiplied, not added: \\(234 ÷ 18 = 13\\).",
        "misconceptionId": "G7-AREAPERIM:r10-B"
      },
      {
        "text": "\\(x = 13\\) m",
        "correct": true,
        "feedback": "Correct. The product of the known edges is \\(6 × 3 = 18\\), so \\(234 ÷ 18 = 13\\) m."
      },
      {
        "text": "\\(x = 36\\) m",
        "correct": false,
        "feedback": "Chose \\(x = 36\\) m. Divided the volume by the length, \\(234 ÷ 6 = 39\\), then subtracted the height, \\(39 − 3 = 36\\). What remains after dividing by \\(6\\) is the product \\(13 × 3 = 39\\), so divide by \\(3\\): \\(39 ÷ 3 = 13\\).",
        "misconceptionId": "G7-VOLSA:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing edge from a volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:r10-A",
        "description": "Chose \\(x = 18\\) m",
        "rootCause": "Area and Perimeter Confused — Multiplied the two known edges, \\(6 × 3 = 18\\), and stopped; that is the area of one face.",
        "remediation": "Divide the volume by it: \\(234 ÷ 18 = 13\\)."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r10-B",
        "description": "Chose \\(x = 26\\) m",
        "rootCause": "Area and Perimeter Confused — Divided the volume by the sum of the two known edges, \\(234 ÷ (6 + 3) = 26\\), but the edges are multiplied, not added: \\(234 ÷ 18 = 13\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-VOLSA:r10-D",
        "description": "Chose \\(x = 36\\) m",
        "rootCause": "Volume and Surface Area Confused — Divided the volume by the length, \\(234 ÷ 6 = 39\\), then subtracted the height, \\(39 − 3 = 36\\).",
        "remediation": "What remains after dividing by \\(6\\) is the product \\(13 × 3 = 39\\), so divide by \\(3\\): \\(39 ÷ 3 = 13\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "A flag is the shape shown. Find its area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 590.0 460.0\" width=\"590.0\" height=\"460.0\" role=\"img\" aria-label=\"A shape made of a rectangle 10 cm wide and 12 cm tall with a triangle added on its right edge. The triangle's base is the whole right edge of the rectangle, and its apex lies to the right of the middle of that edge. The triangle's perpendicular height is 7 cm, drawn as a dashed line from the apex with a right-angle mark. The whole shape is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 10 cm wide and 12 cm tall with a triangle added on its right edge. The triangle's base is the whole right edge of the rectangle, and its apex lies to the right of the middle of that edge. The triangle's perpendicular height is 7 cm, drawn as a dashed line from the apex with a right-angle mark. The whole shape is shaded.</title>\n<path class=\"shade\" d=\"M 74.0 386.0 L 334.0 386.0 L 516.0 230.0 L 334.0 74.0 L 74.0 74.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 386.0 L 334.0 386.0 L 516.0 230.0 L 334.0 74.0 L 74.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"334.0\" y1=\"386.0\" x2=\"334.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"412.0\" x2=\"334.0\" y2=\"412.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"408.0\" x2=\"74.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"334.0\" y1=\"408.0\" x2=\"334.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"204.0\" y=\"429.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 cm</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"386.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"386.0\" x2=\"52.0\" y2=\"386.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"234.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12 cm</text>\n<line class=\"altitude\" data-key=\"height\" x1=\"516.0\" y1=\"230.0\" x2=\"334.0\" y2=\"230.0\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<path class=\"right-angle\" d=\"M 345.0 230.0 L 345.0 219.0 L 334.0 219.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"height\" x=\"425.0\" y=\"246.4\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(155\\) cm²",
        "correct": false,
        "feedback": "Chose \\(155\\) cm². Used the rectangle's width \\(10\\) cm as the triangle's base (\\(\\frac{1}{2} × 10 × 7 = 35\\), \\(120 + 35 = 155\\)); the triangle's base is the \\(12\\) cm edge, so it is \\(\\frac{1}{2} × 12 × 7 = 42\\) and \\(120 + 42 = 162\\).",
        "misconceptionId": "G7-AREAPERIM:r11-A"
      },
      {
        "text": "\\(162\\) cm²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(10 × 12 = 120\\) cm², the triangle is \\(12 × 7 ÷ 2 = 42\\) cm², and \\(120 + 42 = 162\\) cm²."
      },
      {
        "text": "\\(204\\) cm²",
        "correct": false,
        "feedback": "Chose \\(204\\) cm². Found the triangle as base times height without halving \\((12 × 7 = 84)\\) and added it \\((120 + 84 = 204)\\); half of \\(84\\) is \\(42\\), so \\(120 + 42 = 162\\).",
        "misconceptionId": "G7-TRIHALF:r11-C"
      },
      {
        "text": "\\(78\\) cm²",
        "correct": false,
        "feedback": "Chose \\(78\\) cm². Took the triangle away from the rectangle \\((120 − 42 = 78)\\) instead of adding it; the triangle sits outside the rectangle, so \\(120 + 42 = 162\\).",
        "misconceptionId": "G7-OPSWAP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a shape made of a rectangle and a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:r11-A",
        "description": "Chose \\(155\\) cm²",
        "rootCause": "Area and Perimeter Confused — Used the rectangle's width \\(10\\) cm as the triangle's base (\\(\\frac{1}{2} × 10 × 7 = 35\\), \\(120 + 35 = 155\\)); the triangle's base is the \\(12\\) cm edge, so it is \\(\\frac{1}{2} × 12 × 7 = 42\\) and \\(120 + 42 = 162\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-TRIHALF:r11-C",
        "description": "Chose \\(204\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the triangle as base times height without halving \\((12 × 7 = 84)\\) and added it \\((120 + 84 = 204)\\); half of \\(84\\) is \\(42\\), so \\(120 + 42 = 162\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-OPSWAP:r11-D",
        "description": "Chose \\(78\\) cm²",
        "rootCause": "Wrong Operation Substituted — Took the triangle away from the rectangle \\((120 − 42 = 78)\\) instead of adding it; the triangle sits outside the rectangle, so \\(120 + 42 = 162\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A pyramid gift box has slant height \\(10\\) cm. Find the area of its whole surface.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 379.545 292.681\" width=\"379.545\" height=\"292.681\" role=\"img\" aria-label=\"A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 12 cm. The dashed line from the top point straight down to the base is labelled 8 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 12 cm. The dashed line from the top point straight down to the base is labelled 8 cm.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"119.955\" x2=\"319.545\" y2=\"160.104\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"119.955\" x2=\"60\" y2=\"189.494\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"119.955\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"160.104\" x2=\"224.545\" y2=\"229.643\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"160.104\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"229.643\" x2=\"60\" y2=\"189.494\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"229.643\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"189.494\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"dim-line\" x1=\"189.772\" y1=\"60\" x2=\"189.772\" y2=\"174.799\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/>\n<text class=\"dim-label\" x=\"137.975\" y=\"227.181\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">12 cm</text>\n<text class=\"dim-label\" x=\"213.762\" y=\"117.399\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(384\\) cm²",
        "correct": true,
        "feedback": "Correct. The base is \\(12 × 12 = 144\\) cm² and each triangle is \\(\\frac{1}{2} × 12 × 10 = 60\\) cm², so \\(144 + 4 × 60 = 144 + 240 = 384\\) cm²."
      },
      {
        "text": "\\(336\\) cm²",
        "correct": false,
        "feedback": "Chose \\(336\\) cm². Used the height \\(8\\) cm of the pyramid in each triangle, \\(\\frac{1}{2} × 12 × 8 = 48\\) cm², so \\(144 + 4 × 48 = 144 + 192 = 336\\) cm²; a sloping face uses the slant height \\(10\\) cm, \\(\\frac{1}{2} × 12 × 10 = 60\\) cm², so the total is \\(144 + 240 = 384\\) cm².",
        "misconceptionId": "G7-SLANT:r12-B"
      },
      {
        "text": "\\(340\\) cm²",
        "correct": false,
        "feedback": "Chose \\(340\\) cm². Used the slant height \\(10\\) cm as the edge of the base, \\(10 × 10 = 100\\) cm², so \\(100 + 4 × 60 = 340\\) cm²; the base edge is \\(12\\) cm, so the base is \\(144\\) cm² and the total is \\(144 + 240 = 384\\) cm².",
        "misconceptionId": "G7-SLANT:r12-C"
      },
      {
        "text": "\\(300\\) cm²",
        "correct": false,
        "feedback": "Chose \\(300\\) cm². Treated the base as a fifth triangle, \\(5 × 60 = 300\\) cm²; the base is a square of \\(12 × 12 = 144\\) cm², so \\(144 + 4 × 60 = 384\\) cm².",
        "misconceptionId": "G7-PERIMEXPR:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the total surface area of a square pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:r12-B",
        "description": "Chose \\(336\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the height \\(8\\) cm of the pyramid in each triangle, \\(\\frac{1}{2} × 12 × 8 = 48\\) cm², so \\(144 + 4 × 48 = 144 + 192 = 336\\) cm²; a sloping face uses the slant height \\(10\\) cm, \\(\\frac{1}{2} × 12 × 10 = 60\\) cm², so the total is \\(144 + 240 = 384\\) cm².",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G7-SLANT:r12-C",
        "description": "Chose \\(340\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the slant height \\(10\\) cm as the edge of the base, \\(10 × 10 = 100\\) cm², so \\(100 + 4 × 60 = 340\\) cm²; the base edge is \\(12\\) cm, so the base is \\(144\\) cm² and the total is \\(144 + 240 = 384\\) cm².",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:r12-D",
        "description": "Chose \\(300\\) cm²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Treated the base as a fifth triangle, \\(5 × 60 = 300\\) cm²; the base is a square of \\(12 × 12 = 144\\) cm², so \\(144 + 4 × 60 = 384\\) cm².",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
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
  title: "Area, Volume and Surface Area — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Perimeter and area of rectilinear shapes and paths, triangles, parallelograms and rhombi, trapezium and compound areas, units of area and distance, volume, and surface area — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter points, corners and shapes are named with capital letters, a length is written with its unit (cm, m, km, miles), an area with cm², m² or ha, a volume with cm³ or m³, and the letter x stands for a number. Where a question writes h, b, l, a, A or V, they stand for a height, a base or breadth, a length, a parallel side, an area and a volume, and ∥ means parallel. Where a formula or a conversion is needed, the question gives it. Some questions show a picture of a shape or a solid. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
