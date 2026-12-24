// Area, Volume and Surface Area — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-area-volume-surface-area-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch9AreaVolumeSurfaceAreaL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-9-area-volume-surface-area";
const CHAPTER_NAME = "Area, Volume and Surface Area";
const LEVEL = 1;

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
    "question": "How many \\(1\\) m squares tile a \\(5\\) m by \\(4\\) m mat?",
    "options": [
      {
        "text": "\\(18\\) squares",
        "correct": false,
        "feedback": "Chose \\(18\\) squares. Added the four sides \\((5 + 4 + 5 + 4 = 18)\\), which gives the distance round the mat and not the squares inside it; the mat holds \\(4\\) rows of \\(5\\) squares, so \\(4 × 5 = 20\\).",
        "misconceptionId": "G7-AREAPERIM:w1-A"
      },
      {
        "text": "\\(25\\) squares",
        "correct": false,
        "feedback": "Chose \\(25\\) squares. Multiplied the longer side by itself \\((5 × 5 = 25)\\), as if the mat were square; the mat is \\(5\\) m by \\(4\\) m, so it holds \\(5 × 4 = 20\\) squares.",
        "misconceptionId": "G7-RECTSQUARE:w1-B"
      },
      {
        "text": "\\(20\\) squares",
        "correct": true,
        "feedback": "Correct. The mat holds \\(4\\) rows of \\(5\\) squares, so \\(4 × 5 = 20\\) squares."
      },
      {
        "text": "\\(9\\) squares",
        "correct": false,
        "feedback": "Chose \\(9\\) squares. Added the two sides \\((5 + 4 = 9)\\) instead of multiplying them; the squares fill \\(4\\) rows of \\(5\\), so \\(5 × 4 = 20\\).",
        "misconceptionId": "G7-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Picture the mat as rows of \\(1\\) m squares, then find how many rows there are and how many squares sit in each row.",
    "backward": "No Stage 7 source covers the area and perimeter of a rectangle or a square; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:w1-A",
        "description": "Chose \\(18\\) squares",
        "rootCause": "Area and Perimeter Confused — Added the four sides \\((5 + 4 + 5 + 4 = 18)\\), which gives the distance round the mat and not the squares inside it; the mat holds \\(4\\) rows of \\(5\\) squares, so \\(4 × 5 = 20\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-RECTSQUARE:w1-B",
        "description": "Chose \\(25\\) squares",
        "rootCause": "Area Found From One Side Only (Rectangle Area) — Multiplied the longer side by itself \\((5 × 5 = 25)\\), as if the mat were square; the mat is \\(5\\) m by \\(4\\) m, so it holds \\(5 × 4 = 20\\) squares.",
        "remediation": "A rectangle's area is length × width; squaring one side only works for a square."
      },
      {
        "misconceptionId": "G7-OPSWAP:w1-D",
        "description": "Chose \\(9\\) squares",
        "rootCause": "Wrong Operation Substituted — Added the two sides \\((5 + 4 = 9)\\) instead of multiplying them; the squares fill \\(4\\) rows of \\(5\\), so \\(5 × 4 = 20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "How many mm are in \\(4\\) cm?",
    "options": [
      {
        "text": "\\(4\\) mm",
        "correct": false,
        "feedback": "Chose \\(4\\) mm. Left the \\(4\\) unchanged and only changed the unit name; each cm is \\(10\\) mm, so \\(4 × 10 = 40\\).",
        "misconceptionId": "G7-HAUNIT:w2-A"
      },
      {
        "text": "\\(40\\) mm",
        "correct": true,
        "feedback": "Correct. \\(1\\) cm is \\(10\\) mm, so \\(4\\) cm is \\(4 × 10 = 40\\) mm."
      },
      {
        "text": "\\(400\\) mm",
        "correct": false,
        "feedback": "Chose \\(400\\) mm. Multiplied by \\(100\\) \\((4 × 100 = 400)\\), using the factor for areas; a length uses \\(10\\), so \\(4 × 10 = 40\\).",
        "misconceptionId": "G7-FACTORS:w2-C"
      },
      {
        "text": "\\(14\\) mm",
        "correct": false,
        "feedback": "Chose \\(14\\) mm. Added \\(10\\) to the \\(4\\) \\((4 + 10 = 14)\\) instead of multiplying; \\(4\\) cm is \\(4\\) lots of \\(10\\) mm, so \\(4 × 10 = 40\\).",
        "misconceptionId": "G7-OPSWAP:w2-D"
      }
    ],
    "retryHint": "Each centimetre is made of \\(10\\) millimetres; multiply the number of centimetres by it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:w2-A",
        "description": "Chose \\(4\\) mm",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Left the \\(4\\) unchanged and only changed the unit name; each cm is \\(10\\) mm, so \\(4 × 10 = 40\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-FACTORS:w2-C",
        "description": "Chose \\(400\\) mm",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied by \\(100\\) \\((4 × 100 = 400)\\), using the factor for areas; a length uses \\(10\\), so \\(4 × 10 = 40\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-D",
        "description": "Chose \\(14\\) mm",
        "rootCause": "Wrong Operation Substituted — Added \\(10\\) to the \\(4\\) \\((4 + 10 = 14)\\) instead of multiplying; \\(4\\) cm is \\(4\\) lots of \\(10\\) mm, so \\(4 × 10 = 40\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "A rectangle is \\(6\\) cm by \\(7\\) cm. Find half of its area.",
    "options": [
      {
        "text": "\\(21\\) cm²",
        "correct": true,
        "feedback": "Correct. The area is \\(6 × 7 = 42\\) cm², and half of it is \\(42 ÷ 2 = 21\\) cm²."
      },
      {
        "text": "\\(13\\) cm²",
        "correct": false,
        "feedback": "Chose \\(13\\) cm². Added the two sides, \\(6 + 7 = 13\\) cm², instead of multiplying them. The area is \\(6 × 7 = 42\\) cm² and half of it is \\(42 ÷ 2 = 21\\) cm².",
        "misconceptionId": "G7-OPSWAP:w3-B"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Multiplied the sides, \\(6 × 7 = 42\\) cm², and stopped. The question asks for half of the area: \\(42 ÷ 2 = 21\\) cm².",
        "misconceptionId": "G7-WRONGQ:w3-C"
      },
      {
        "text": "\\(26\\) cm²",
        "correct": false,
        "feedback": "Chose \\(26\\) cm². Added all four sides, \\(6 + 7 + 6 + 7 = 26\\) cm², which is the perimeter, not the area. The area is \\(6 × 7 = 42\\) cm² and half of it is \\(21\\) cm².",
        "misconceptionId": "G7-AREAPERIM:w3-D"
      }
    ],
    "retryHint": "Find the area of the rectangle first, then take half of that number.",
    "backward": "No Stage 7 source covers halving the area of a rectangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w3-B",
        "description": "Chose \\(13\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the two sides, \\(6 + 7 = 13\\) cm², instead of multiplying them.",
        "remediation": "The area is \\(6 × 7 = 42\\) cm² and half of it is \\(42 ÷ 2 = 21\\) cm²."
      },
      {
        "misconceptionId": "G7-WRONGQ:w3-C",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Wrong Value Reported — Multiplied the sides, \\(6 × 7 = 42\\) cm², and stopped.",
        "remediation": "The question asks for half of the area: \\(42 ÷ 2 = 21\\) cm²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w3-D",
        "description": "Chose \\(26\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added all four sides, \\(6 + 7 + 6 + 7 = 26\\) cm², which is the perimeter, not the area.",
        "remediation": "The area is \\(6 × 7 = 42\\) cm² and half of it is \\(21\\) cm²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "A flat block is \\(5\\) cm by \\(3\\) cm by \\(1\\) cm. Find its volume.",
    "options": [
      {
        "text": "\\(8\\) cm³",
        "correct": false,
        "feedback": "Chose \\(8\\) cm³. Added the two base edges, \\(5 + 3 = 8\\), and ignored the height; a volume multiplies all three edges: \\(5 × 3 × 1 = 15\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:w4-A"
      },
      {
        "text": "\\(9\\) cm³",
        "correct": false,
        "feedback": "Chose \\(9\\) cm³. Added the three edges, \\(5 + 3 + 1 = 9\\), but a volume multiplies them: \\(5 × 3 × 1 = 15\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:w4-B"
      },
      {
        "text": "\\(16\\) cm³",
        "correct": false,
        "feedback": "Chose \\(16\\) cm³. Doubled the sum of the base edges, \\(2 × (5 + 3) = 16\\), which is the distance round the floor, not a volume. Multiply the edges: \\(5 × 3 × 1 = 15\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:w4-C"
      },
      {
        "text": "\\(15\\) cm³",
        "correct": true,
        "feedback": "Correct. Multiply the three edges: \\(5 × 3 × 1 = 15\\) cm³."
      }
    ],
    "retryHint": "Picture one layer of \\(1\\) cm cubes on the floor, then count the layers.",
    "backward": "No Stage 7 source covers the volume of a cuboid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:w4-A",
        "description": "Chose \\(8\\) cm³",
        "rootCause": "Area and Perimeter Confused — Added the two base edges, \\(5 + 3 = 8\\), and ignored the height; a volume multiplies all three edges: \\(5 × 3 × 1 = 15\\) cm³.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w4-B",
        "description": "Chose \\(9\\) cm³",
        "rootCause": "Area and Perimeter Confused — Added the three edges, \\(5 + 3 + 1 = 9\\), but a volume multiplies them: \\(5 × 3 × 1 = 15\\) cm³.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w4-C",
        "description": "Chose \\(16\\) cm³",
        "rootCause": "Area and Perimeter Confused — Doubled the sum of the base edges, \\(2 × (5 + 3) = 16\\), which is the distance round the floor, not a volume.",
        "remediation": "Multiply the edges: \\(5 × 3 × 1 = 15\\) cm³."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "What length is halfway between \\(4\\) cm and \\(10\\) cm?",
    "options": [
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Added the two lengths \\((4 + 10 = 14)\\) and stopped; halfway is that total split in two, \\(14 ÷ 2 = 7\\).",
        "misconceptionId": "G7-AREAUNIT:w5-A"
      },
      {
        "text": "\\(7\\) cm",
        "correct": true,
        "feedback": "Correct. Added the two lengths, \\(4 + 10 = 14\\), and halved it, \\(14 ÷ 2 = 7\\)."
      },
      {
        "text": "\\(3\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm. Halved the difference \\(((10 − 4) ÷ 2 = 3)\\), which is the gap from either end to the middle; add it to \\(4\\) to reach the middle, \\(4 + 3 = 7\\).",
        "misconceptionId": "G7-TRIHALF:w5-C"
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Subtracted the lengths \\((10 − 4 = 6)\\), which is the distance between them; halfway is \\(14 ÷ 2 = 7\\).",
        "misconceptionId": "G7-VOLLAYER:w5-D"
      }
    ],
    "retryHint": "Add the two lengths, then split the total into two equal parts.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:w5-A",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Added the two lengths \\((4 + 10 = 14)\\) and stopped; halfway is that total split in two, \\(14 ÷ 2 = 7\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-TRIHALF:w5-C",
        "description": "Chose \\(3\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the difference \\(((10 − 4) ÷ 2 = 3)\\), which is the gap from either end to the middle; add it to \\(4\\) to reach the middle, \\(4 + 3 = 7\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w5-D",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Subtracted the lengths \\((10 − 4 = 6)\\), which is the distance between them; halfway is \\(14 ÷ 2 = 7\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A cube has edge \\(8\\) cm. Find the area of one face.",
    "options": [
      {
        "text": "\\(16\\) cm²",
        "correct": false,
        "feedback": "Chose \\(16\\) cm². Added the two sides of the square face, \\(8 + 8 = 16\\), instead of multiplying them; the area is \\(8 × 8 = 64\\) cm².",
        "misconceptionId": "G7-OPSWAP:w6-A"
      },
      {
        "text": "\\(32\\) cm²",
        "correct": false,
        "feedback": "Chose \\(32\\) cm². Found the distance round the face, \\(4 × 8 = 32\\), which is its perimeter; the area is \\(8 × 8 = 64\\) cm².",
        "misconceptionId": "G7-AREAPERIM:w6-B"
      },
      {
        "text": "\\(64\\) cm²",
        "correct": true,
        "feedback": "Correct. Each face is a square of side \\(8\\) cm, so its area is \\(8 × 8 = 64\\) cm²."
      },
      {
        "text": "\\(48\\) cm²",
        "correct": false,
        "feedback": "Chose \\(48\\) cm². Multiplied the edge by the \\(6\\) faces, \\(6 × 8 = 48\\), instead of squaring it; the area of one face is \\(8 × 8 = 64\\) cm².",
        "misconceptionId": "G7-OPSWAP:w6-D"
      }
    ],
    "retryHint": "Multiply the two sides of one square face.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w6-A",
        "description": "Chose \\(16\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the two sides of the square face, \\(8 + 8 = 16\\), instead of multiplying them; the area is \\(8 × 8 = 64\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w6-B",
        "description": "Chose \\(32\\) cm²",
        "rootCause": "Area and Perimeter Confused — Found the distance round the face, \\(4 × 8 = 32\\), which is its perimeter; the area is \\(8 × 8 = 64\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-OPSWAP:w6-D",
        "description": "Chose \\(48\\) cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the edge by the \\(6\\) faces, \\(6 × 8 = 48\\), instead of squaring it; the area of one face is \\(8 × 8 = 64\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "How long is a fence round a \\(12\\) m by \\(8\\) m field?",
    "options": [
      {
        "text": "\\(96\\) m²",
        "correct": false,
        "feedback": "Chose \\(96\\) m². Multiplied the two sides \\((12 × 8 = 96)\\), which is the area inside the fence; the fence runs along the edge, so add all four sides: \\(12 + 8 + 12 + 8 = 40\\).",
        "misconceptionId": "G7-AREAPERIM:w7-A"
      },
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. Added only the length and the width \\((12 + 8 = 20)\\) and stopped; the fence passes along four sides, so it is \\(2 × 20 = 40\\) m.",
        "misconceptionId": "G7-FACECOUNT:w7-B"
      },
      {
        "text": "\\(32\\) m",
        "correct": false,
        "feedback": "Chose \\(32\\) m. Added three sides \\((12 + 8 + 12 = 32)\\) and left out the last one; the fourth side is \\(8\\) m, so \\(32 + 8 = 40\\) m.",
        "misconceptionId": "G7-AREAPERIM:w7-C"
      },
      {
        "text": "\\(40\\) m",
        "correct": true,
        "feedback": "Correct. The fence runs along all four sides: \\(12 + 8 + 12 + 8 = 40\\) m."
      }
    ],
    "retryHint": "Walk once round the field, write down the length of each of the four sides in turn, then add them.",
    "backward": "No Stage 7 source covers the area and perimeter of a rectangle or a square; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:w7-A",
        "description": "Chose \\(96\\) m²",
        "rootCause": "Area and Perimeter Confused — Multiplied the two sides \\((12 × 8 = 96)\\), which is the area inside the fence; the fence runs along the edge, so add all four sides: \\(12 + 8 + 12 + 8 = 40\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-FACECOUNT:w7-B",
        "description": "Chose \\(20\\) m",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added only the length and the width \\((12 + 8 = 20)\\) and stopped; the fence passes along four sides, so it is \\(2 × 20 = 40\\) m.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w7-C",
        "description": "Chose \\(32\\) m",
        "rootCause": "Area and Perimeter Confused — Added three sides \\((12 + 8 + 12 = 32)\\) and left out the last one; the fourth side is \\(8\\) m, so \\(32 + 8 = 40\\) m.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "\\(2\\) plots each have area \\(10000\\) m². Find the total area.",
    "options": [
      {
        "text": "\\(20000\\) m²",
        "correct": true,
        "feedback": "Correct. \\(2\\) plots of \\(10000\\) m² make \\(2 × 10000 = 20000\\) m²."
      },
      {
        "text": "\\(200\\) m²",
        "correct": false,
        "feedback": "Chose \\(200\\) m². Multiplied \\(2\\) by \\(100\\) \\((2 × 100 = 200)\\), using too few zeros; \\(2 × 10000 = 20000\\).",
        "misconceptionId": "G7-HAUNIT:w8-B"
      },
      {
        "text": "\\(10000\\) m²",
        "correct": false,
        "feedback": "Chose \\(10000\\) m². Gave the area of one plot as the total; there are \\(2\\) plots, so \\(2 × 10000 = 20000\\).",
        "misconceptionId": "G7-HAUNIT:w8-C"
      },
      {
        "text": "\\(2000\\) m²",
        "correct": false,
        "feedback": "Chose \\(2000\\) m². Multiplied \\(2\\) by \\(1000\\) \\((2 × 1000 = 2000)\\), dropping a zero; each plot has \\(10000\\), so \\(2 × 10000 = 20000\\).",
        "misconceptionId": "G7-HAUNIT:w8-D"
      }
    ],
    "retryHint": "Multiply the number of plots by the area of one plot; count the zeros of \\(10000\\) carefully.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:w8-B",
        "description": "Chose \\(200\\) m²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Multiplied \\(2\\) by \\(100\\) \\((2 × 100 = 200)\\), using too few zeros; \\(2 × 10000 = 20000\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:w8-C",
        "description": "Chose \\(10000\\) m²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Gave the area of one plot as the total; there are \\(2\\) plots, so \\(2 × 10000 = 20000\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:w8-D",
        "description": "Chose \\(2000\\) m²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Multiplied \\(2\\) by \\(1000\\) \\((2 × 1000 = 2000)\\), dropping a zero; each plot has \\(10000\\), so \\(2 × 10000 = 20000\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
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
    "question": "Find the area of a rectangle \\(10\\) m by \\(3\\) m.",
    "options": [
      {
        "text": "\\(13\\) m",
        "correct": false,
        "feedback": "Chose \\(13\\) m. Added the length and the width \\((10 + 3 = 13)\\) instead of multiplying them; the area is \\(10 × 3 = 30\\) m².",
        "misconceptionId": "G7-OPSWAP:d1-A"
      },
      {
        "text": "\\(30\\) m²",
        "correct": true,
        "feedback": "Correct. The area is the length times the width: \\(10 × 3 = 30\\) m²."
      },
      {
        "text": "\\(26\\) m",
        "correct": false,
        "feedback": "Chose \\(26\\) m. Added all four sides \\((10 + 3 + 10 + 3 = 26)\\), which gives the perimeter; the area multiplies two sides, \\(10 × 3 = 30\\) m².",
        "misconceptionId": "G7-AREAPERIM:d1-C"
      },
      {
        "text": "\\(15\\) m²",
        "correct": false,
        "feedback": "Chose \\(15\\) m². Multiplied \\(10 × 3 = 30\\) and then halved it, as for a triangle; a rectangle keeps the whole product, \\(10 × 3 = 30\\) m².",
        "misconceptionId": "G7-TRIHALF:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers the area and perimeter of a rectangle or a square; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d1-A",
        "description": "Chose \\(13\\) m",
        "rootCause": "Wrong Operation Substituted — Added the length and the width \\((10 + 3 = 13)\\) instead of multiplying them; the area is \\(10 × 3 = 30\\) m².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d1-C",
        "description": "Chose \\(26\\) m",
        "rootCause": "Area and Perimeter Confused — Added all four sides \\((10 + 3 + 10 + 3 = 26)\\), which gives the perimeter; the area multiplies two sides, \\(10 × 3 = 30\\) m².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-TRIHALF:d1-D",
        "description": "Chose \\(15\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied \\(10 × 3 = 30\\) and then halved it, as for a triangle; a rectangle keeps the whole product, \\(10 × 3 = 30\\) m².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A rug has area \\(30000\\) cm². Find its area in m².",
    "options": [
      {
        "text": "\\(300\\) m²",
        "correct": false,
        "feedback": "Chose \\(300\\) m². Divided by \\(100\\), the factor for lengths; \\(1\\) m² is \\(100 × 100 = 10000\\) cm², so \\(30000 ÷ 10000 = 3\\).",
        "misconceptionId": "G7-HAUNIT:d2-A"
      },
      {
        "text": "\\(4\\) m²",
        "correct": false,
        "feedback": "Chose \\(4\\) m². Counted the four zeros of \\(30000\\) and gave that count as the area; the zeros do not give the area, \\(30000 ÷ 10000 = 3\\).",
        "misconceptionId": "G7-AREAPERIM:d2-B"
      },
      {
        "text": "\\(30\\) m²",
        "correct": false,
        "feedback": "Chose \\(30\\) m². Divided by \\(1000\\), dropping a zero from the factor \\((30000 ÷ 1000 = 30)\\); the factor is \\(10000\\), so \\(30000 ÷ 10000 = 3\\).",
        "misconceptionId": "G7-HAUNIT:d2-C"
      },
      {
        "text": "\\(3\\) m²",
        "correct": true,
        "feedback": "Correct. \\(1\\) \\(m^{2} = 10000\\) cm², so \\(30000 ÷ 10000 = 3\\) m²."
      }
    ],
    "backward": "No Stage 7 source covers the conversion between cm² and m²; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:d2-A",
        "description": "Chose \\(300\\) m²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Divided by \\(100\\), the factor for lengths; \\(1\\) m² is \\(100 × 100 = 10000\\) cm², so \\(30000 ÷ 10000 = 3\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d2-B",
        "description": "Chose \\(4\\) m²",
        "rootCause": "Area and Perimeter Confused — Counted the four zeros of \\(30000\\) and gave that count as the area; the zeros do not give the area, \\(30000 ÷ 10000 = 3\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-HAUNIT:d2-C",
        "description": "Chose \\(30\\) m²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Divided by \\(1000\\), dropping a zero from the factor \\((30000 ÷ 1000 = 30)\\); the factor is \\(10000\\), so \\(30000 ÷ 10000 = 3\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "A triangle has base \\(14\\) cm and height \\(8\\) cm. Find its area.",
    "options": [
      {
        "text": "\\(112\\) cm²",
        "correct": false,
        "feedback": "Chose \\(112\\) cm². Multiplied the base by the height, \\(14 × 8 = 112\\) cm², and stopped. A triangle is half of that product: \\(112 ÷ 2 = 56\\) cm².",
        "misconceptionId": "G7-VOLLAYER:d3-A"
      },
      {
        "text": "\\(44\\) cm²",
        "correct": false,
        "feedback": "Chose \\(44\\) cm². Added the base and the height and doubled, \\((14 + 8) × 2 = 44\\) cm², which is a perimeter-style sum and not an area. Multiply and halve instead: \\(14 × 8 ÷ 2 = 56\\) cm².",
        "misconceptionId": "G7-AREAPERIM:d3-B"
      },
      {
        "text": "\\(56\\) cm²",
        "correct": true,
        "feedback": "Correct. A triangle is half of base times height: \\(14 × 8 ÷ 2 = 112 ÷ 2 = 56\\) cm²."
      },
      {
        "text": "\\(28\\) cm²",
        "correct": false,
        "feedback": "Chose \\(28\\) cm². Halved both the base and the height, \\(14 ÷ 2 = 7\\) and \\(8 ÷ 2 = 4\\), then \\(7 × 4 = 28\\) cm². Only one halving is needed: \\(14 × 8 ÷ 2 = 56\\) cm².",
        "misconceptionId": "G7-TRIHALF:d3-D"
      }
    ],
    "backward": "The area of a triangle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:d3-A",
        "description": "Chose \\(112\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the base by the height, \\(14 × 8 = 112\\) cm², and stopped.",
        "remediation": "A triangle is half of that product: \\(112 ÷ 2 = 56\\) cm²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d3-B",
        "description": "Chose \\(44\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the base and the height and doubled, \\((14 + 8) × 2 = 44\\) cm², which is a perimeter-style sum and not an area.",
        "remediation": "Multiply and halve instead: \\(14 × 8 ÷ 2 = 56\\) cm²."
      },
      {
        "misconceptionId": "G7-TRIHALF:d3-D",
        "description": "Chose \\(28\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved both the base and the height, \\(14 ÷ 2 = 7\\) and \\(8 ÷ 2 = 4\\), then \\(7 × 4 = 28\\) cm².",
        "remediation": "Only one halving is needed: \\(14 × 8 ÷ 2 = 56\\) cm²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Find the volume of the cuboid.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 403.691 334.968\" width=\"403.691\" height=\"334.968\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 6 cm. The bottom edge of the right-hand face is labelled 5 cm. The vertical edge on the right of the picture is labelled 4 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 6 cm. The bottom edge of the right-hand face is labelled 5 cm. The vertical edge on the right of the picture is labelled 4 cm.</title>\n<line class=\"edge-hidden\" x1=\"139.167\" y1=\"174.799\" x2=\"303.711\" y2=\"214.948\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"139.167\" y1=\"174.799\" x2=\"60\" y2=\"232.749\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"139.167\" y1=\"174.799\" x2=\"139.167\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"303.711\" y1=\"214.948\" x2=\"224.545\" y2=\"272.897\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"303.711\" y1=\"214.948\" x2=\"303.711\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"272.897\" x2=\"60\" y2=\"232.749\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"272.897\" x2=\"224.545\" y2=\"158.098\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"232.749\" x2=\"60\" y2=\"117.95\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"139.167\" y1=\"60\" x2=\"303.711\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"139.167\" y1=\"60\" x2=\"60\" y2=\"117.95\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"303.711\" y1=\"100.149\" x2=\"224.545\" y2=\"158.098\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"158.098\" x2=\"60\" y2=\"117.95\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"138.211\" y=\"269.468\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"dim-label\" x=\"277.053\" y=\"261.58\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">5 cm</text>\n<text class=\"dim-label\" x=\"327.701\" y=\"157.548\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(120\\) cm³",
        "correct": true,
        "feedback": "Correct. Multiply the three edges: \\(6 × 5 × 4 = 120\\) cm³."
      },
      {
        "text": "\\(15\\) cm³",
        "correct": false,
        "feedback": "Chose \\(15\\) cm³. Added the three edges, \\(6 + 5 + 4 = 15\\), but a volume multiplies them: \\(6 × 5 × 4 = 120\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:d4-B"
      },
      {
        "text": "\\(30\\) cm³",
        "correct": false,
        "feedback": "Chose \\(30\\) cm³. Multiplied only the length and breadth, \\(6 × 5 = 30\\), which is the base, and left out the height. Multiply by the height too: \\(30 × 4 = 120\\) cm³.",
        "misconceptionId": "G7-VOLLAYER:d4-C"
      },
      {
        "text": "\\(148\\) cm³",
        "correct": false,
        "feedback": "Chose \\(148\\) cm³. Added the areas of the three pairs of faces, \\(2 × (30 + 24 + 20) = 148\\), which is the surface area, not the volume. The volume is \\(6 × 5 × 4 = 120\\) cm³.",
        "misconceptionId": "G7-VOLSA:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers the volume of a cuboid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:d4-B",
        "description": "Chose \\(15\\) cm³",
        "rootCause": "Area and Perimeter Confused — Added the three edges, \\(6 + 5 + 4 = 15\\), but a volume multiplies them: \\(6 × 5 × 4 = 120\\) cm³.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d4-C",
        "description": "Chose \\(30\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied only the length and breadth, \\(6 × 5 = 30\\), which is the base, and left out the height.",
        "remediation": "Multiply by the height too: \\(30 × 4 = 120\\) cm³."
      },
      {
        "misconceptionId": "G7-VOLSA:d4-D",
        "description": "Chose \\(148\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Added the areas of the three pairs of faces, \\(2 × (30 + 24 + 20) = 148\\), which is the surface area, not the volume.",
        "remediation": "The volume is \\(6 × 5 × 4 = 120\\) cm³."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "\\(A = (a + b) ÷ 2 × h\\). Parallel sides \\(6\\) cm and \\(10\\) cm, \\(h = 9\\) cm. Find the area.",
    "options": [
      {
        "text": "\\(54\\) cm²",
        "correct": false,
        "feedback": "Chose \\(54\\) cm². Used only the shorter parallel side \\((6 × 9 = 54)\\); the average of both sides is \\((6 + 10) ÷ 2 = 8\\), so \\(8 × 9 = 72\\).",
        "misconceptionId": "G7-INCOMPLETE:d5-A"
      },
      {
        "text": "\\(144\\) cm²",
        "correct": false,
        "feedback": "Chose \\(144\\) cm². Added the parallel sides and multiplied by the height without halving (\\(6 + 10 = 16\\), \\(16 × 9 = 144\\)); halve the sum first, \\(16 ÷ 2 = 8\\), then \\(8 × 9 = 72\\).",
        "misconceptionId": "G7-TRIHALF:d5-B"
      },
      {
        "text": "\\(90\\) cm²",
        "correct": false,
        "feedback": "Chose \\(90\\) cm². Used only the longer parallel side as the base \\((10 × 9 = 90)\\), as for a rectangle; the base is the average of both parallel sides, \\((6 + 10) ÷ 2 = 8\\), so \\(8 × 9 = 72\\).",
        "misconceptionId": "G7-PERIMEXPR:d5-C"
      },
      {
        "text": "\\(72\\) cm²",
        "correct": true,
        "feedback": "Correct. \\((6 + 10) ÷ 2 = 8\\), then \\(8 × 9 = 72\\) cm²."
      }
    ],
    "backward": "No Stage 7 source covers the area of a trapezium; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d5-A",
        "description": "Chose \\(54\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the shorter parallel side \\((6 × 9 = 54)\\); the average of both sides is \\((6 + 10) ÷ 2 = 8\\), so \\(8 × 9 = 72\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TRIHALF:d5-B",
        "description": "Chose \\(144\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving (\\(6 + 10 = 16\\), \\(16 × 9 = 144\\)); halve the sum first, \\(16 ÷ 2 = 8\\), then \\(8 × 9 = 72\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d5-C",
        "description": "Chose \\(90\\) cm²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Used only the longer parallel side as the base \\((10 × 9 = 90)\\), as for a rectangle; the base is the average of both parallel sides, \\((6 + 10) ÷ 2 = 8\\), so \\(8 × 9 = 72\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A cube has edge \\(7\\) cm. Find its total surface area.",
    "options": [
      {
        "text": "\\(49\\) cm²",
        "correct": false,
        "feedback": "Chose \\(49\\) cm². Found the area of one face, \\(7 × 7 = 49\\) cm², and stopped; the cube has \\(6\\) faces, so the total is \\(6 × 49 = 294\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d6-A"
      },
      {
        "text": "\\(294\\) cm²",
        "correct": true,
        "feedback": "Correct. Each face is \\(7 × 7 = 49\\) cm² and a cube has \\(6\\) faces, so \\(6 × 49 = 294\\) cm²."
      },
      {
        "text": "\\(147\\) cm²",
        "correct": false,
        "feedback": "Chose \\(147\\) cm². Counted only three faces, \\(3 × 49 = 147\\) cm²; the other three faces count too, so \\(6 × 49 = 294\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d6-C"
      },
      {
        "text": "\\(343\\) cm²",
        "correct": false,
        "feedback": "Chose \\(343\\) cm². Multiplied the edge three times, \\(7 × 7 × 7 = 343\\), which is the volume; the surface area is \\(6\\) faces of \\(49\\) cm², \\(6 × 49 = 294\\) cm².",
        "misconceptionId": "G7-VOLSA:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers the total surface area of a cube; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:d6-A",
        "description": "Chose \\(49\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Found the area of one face, \\(7 × 7 = 49\\) cm², and stopped; the cube has \\(6\\) faces, so the total is \\(6 × 49 = 294\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d6-C",
        "description": "Chose \\(147\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only three faces, \\(3 × 49 = 147\\) cm²; the other three faces count too, so \\(6 × 49 = 294\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-VOLSA:d6-D",
        "description": "Chose \\(343\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Multiplied the edge three times, \\(7 × 7 × 7 = 343\\), which is the volume; the surface area is \\(6\\) faces of \\(49\\) cm², \\(6 × 49 = 294\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "Find the perimeter of a square of side \\(5\\) cm.",
    "options": [
      {
        "text": "\\(20\\) cm",
        "correct": true,
        "feedback": "Correct. A square has four equal sides, so the perimeter is \\(5 × 4 = 20\\) cm."
      },
      {
        "text": "\\(15\\) cm",
        "correct": false,
        "feedback": "Chose \\(15\\) cm. Added three sides \\((5 + 5 + 5 = 15)\\) and left out the fourth; a square has four equal sides, so \\(5 × 4 = 20\\) cm.",
        "misconceptionId": "G7-AREAPERIM:d7-B"
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Added two sides \\((5 + 5 = 10)\\) and stopped; the perimeter needs all four sides, so \\(5 × 4 = 20\\) cm.",
        "misconceptionId": "G7-AREAPERIM:d7-C"
      },
      {
        "text": "\\(25\\) cm²",
        "correct": false,
        "feedback": "Chose \\(25\\) cm². Multiplied the side by itself \\((5 × 5 = 25)\\), which gives the area inside the square; the perimeter is the distance round it, \\(5 + 5 + 5 + 5 = 20\\) cm.",
        "misconceptionId": "G7-AREAPERIM:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers the area and perimeter of a rectangle or a square; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:d7-B",
        "description": "Chose \\(15\\) cm",
        "rootCause": "Area and Perimeter Confused — Added three sides \\((5 + 5 + 5 = 15)\\) and left out the fourth; a square has four equal sides, so \\(5 × 4 = 20\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d7-C",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Area and Perimeter Confused — Added two sides \\((5 + 5 = 10)\\) and stopped; the perimeter needs all four sides, so \\(5 × 4 = 20\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d7-D",
        "description": "Chose \\(25\\) cm²",
        "rootCause": "Area and Perimeter Confused — Multiplied the side by itself \\((5 × 5 = 25)\\), which gives the area inside the square; the perimeter is the distance round it, \\(5 + 5 + 5 + 5 = 20\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A farm plot has area \\(50000\\) m². Find its area in ha.",
    "options": [
      {
        "text": "\\(500\\) ha",
        "correct": false,
        "feedback": "Chose \\(500\\) ha. Divided by \\(100\\), as if \\(1\\) ha were \\(100\\) m² \\((50000 ÷ 100 = 500)\\); \\(1\\) ha is \\(10000\\) m², so \\(50000 ÷ 10000 = 5\\).",
        "misconceptionId": "G7-AREAUNIT:d8-A"
      },
      {
        "text": "\\(50\\) ha",
        "correct": false,
        "feedback": "Chose \\(50\\) ha. Divided by \\(1000\\), taking \\(1\\) ha as \\(1000\\) m² \\((50000 ÷ 1000 = 50)\\); \\(1\\) ha is \\(10000\\) m², so \\(50000 ÷ 10000 = 5\\).",
        "misconceptionId": "G7-AREAUNIT:d8-B"
      },
      {
        "text": "\\(5\\) ha",
        "correct": true,
        "feedback": "Correct. \\(1\\) ha = \\(10000\\) m², so \\(50000 ÷ 10000 = 5\\) ha."
      },
      {
        "text": "\\(50000\\) ha",
        "correct": false,
        "feedback": "Chose \\(50000\\) ha. Left the number as it was and only changed the unit name; a hectare is much larger than a square metre, so \\(50000 ÷ 10000 = 5\\).",
        "misconceptionId": "G7-AREAUNIT:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion between m² and hectares; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:d8-A",
        "description": "Chose \\(500\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided by \\(100\\), as if \\(1\\) ha were \\(100\\) m² \\((50000 ÷ 100 = 500)\\); \\(1\\) ha is \\(10000\\) m², so \\(50000 ÷ 10000 = 5\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d8-B",
        "description": "Chose \\(50\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided by \\(1000\\), taking \\(1\\) ha as \\(1000\\) m² \\((50000 ÷ 1000 = 50)\\); \\(1\\) ha is \\(10000\\) m², so \\(50000 ÷ 10000 = 5\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d8-D",
        "description": "Chose \\(50000\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Left the number as it was and only changed the unit name; a hectare is much larger than a square metre, so \\(50000 ÷ 10000 = 5\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Which length is the height for base AB?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 395.266 225.533\" width=\"395.266\" height=\"225.533\" role=\"img\" aria-label=\"A parallelogram ABCD; sides labelled: AB is 15 cm; DA is 10 cm; a dashed height from D perpendicular to AB, labelled 6 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A parallelogram ABCD; sides labelled: AB is 15 cm; DA is 10 cm; a dashed height from D perpendicular to AB, labelled 6 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"78.033,140.233 234.033,140.233 317.233,77.833 161.233,77.833\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"161.233\" y1=\"77.833\" x2=\"161.233\" y2=\"140.233\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 161.233 128.273 L 149.273 128.273 L 149.273 140.233\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"156.033\" y=\"160.033\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">15 cm</text>\n<text class=\"side-label\" x=\"101.144\" y=\"84.382\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"height-label\" x=\"181.253\" y=\"109.033\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"144.344\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"238.144\" y=\"152.566\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"329.566\" y=\"73.722\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"157.122\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Read the slant side \\(AD = 10\\) cm as the height. A height is perpendicular to the base AB, and AD is not; the dashed perpendicular is \\(6\\) cm.",
        "misconceptionId": "G7-SLANT:d9-A"
      },
      {
        "text": "\\(25\\) cm",
        "correct": false,
        "feedback": "Chose \\(25\\) cm. Added the two sides, \\(15 + 10 = 25\\) cm, which is neither a side nor a perpendicular. The height is the dashed perpendicular to AB: \\(6\\) cm.",
        "misconceptionId": "G7-AREAPERIM:d9-B"
      },
      {
        "text": "\\(6\\) cm",
        "correct": true,
        "feedback": "Correct. The height on base AB is the dashed perpendicular from D, \\(6\\) cm; the slant side \\(AD = 10\\) cm is not a height."
      },
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Subtracted the two sides, \\(15 − 10 = 5\\) cm, as if the height were the difference of the sides. The height is the dashed perpendicular to AB: \\(6\\) cm.",
        "misconceptionId": "G7-VOLLAYER:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the height of a parallelogram against its slant side; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:d9-A",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Read the slant side \\(AD = 10\\) cm as the height.",
        "remediation": "A height is perpendicular to the base AB, and AD is not; the dashed perpendicular is \\(6\\) cm."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d9-B",
        "description": "Chose \\(25\\) cm",
        "rootCause": "Area and Perimeter Confused — Added the two sides, \\(15 + 10 = 25\\) cm, which is neither a side nor a perpendicular.",
        "remediation": "The height is the dashed perpendicular to AB: \\(6\\) cm."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d9-D",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Subtracted the two sides, \\(15 − 10 = 5\\) cm, as if the height were the difference of the sides.",
        "remediation": "The height is the dashed perpendicular to AB: \\(6\\) cm."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "A cube has edge \\(7\\) cm. Find its volume.",
    "options": [
      {
        "text": "\\(49\\) cm³",
        "correct": false,
        "feedback": "Chose \\(49\\) cm³. Multiplied only two edges, \\(7 × 7 = 49\\), the area of one face. Multiply by the third edge: \\(49 × 7 = 343\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:d10-A"
      },
      {
        "text": "\\(21\\) cm³",
        "correct": false,
        "feedback": "Chose \\(21\\) cm³. Multiplied the edge by \\(3\\), \\(3 × 7 = 21\\), as if three edges were added; the three equal edges are multiplied together: \\(7 × 7 × 7 = 343\\) cm³.",
        "misconceptionId": "G7-SOLIDPARTS:d10-B"
      },
      {
        "text": "\\(294\\) cm³",
        "correct": false,
        "feedback": "Chose \\(294\\) cm³. Multiplied \\(6 × 7 × 7 = 294\\), counting the area of all six faces, which gives the surface area. The volume is \\(7 × 7 × 7 = 343\\) cm³.",
        "misconceptionId": "G7-VOLSA:d10-C"
      },
      {
        "text": "\\(343\\) cm³",
        "correct": true,
        "feedback": "Correct. A cube has three equal edges: \\(7 × 7 × 7 = 343\\) cm³."
      }
    ],
    "backward": "No Stage 7 source covers the volume of a cube; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:d10-A",
        "description": "Chose \\(49\\) cm³",
        "rootCause": "Area and Perimeter Confused — Multiplied only two edges, \\(7 × 7 = 49\\), the area of one face.",
        "remediation": "Multiply by the third edge: \\(49 × 7 = 343\\) cm³."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:d10-B",
        "description": "Chose \\(21\\) cm³",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Multiplied the edge by \\(3\\), \\(3 × 7 = 21\\), as if three edges were added; the three equal edges are multiplied together: \\(7 × 7 × 7 = 343\\) cm³.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-VOLSA:d10-C",
        "description": "Chose \\(294\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Multiplied \\(6 × 7 × 7 = 294\\), counting the area of all six faces, which gives the surface area.",
        "remediation": "The volume is \\(7 × 7 × 7 = 343\\) cm³."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "Trapezium area? Parallel sides \\(16\\) cm, \\(6\\) cm; height \\(12\\) cm; slant side \\(13\\) cm.",
    "options": [
      {
        "text": "\\(96\\) cm²",
        "correct": false,
        "feedback": "Chose \\(96\\) cm². Multiplied the two parallel sides \\((16 × 6 = 96)\\) and never used the height; the area is the average \\((16 + 6) ÷ 2 = 11\\) times the height \\(12\\), which is \\(132\\).",
        "misconceptionId": "G7-VOLLAYER:d11-A"
      },
      {
        "text": "\\(132\\) cm²",
        "correct": true,
        "feedback": "Correct. \\((16 + 6) ÷ 2 = 11\\), then \\(11 × 12 = 132\\) cm², using the perpendicular height \\(12\\) cm and not the slant side \\(13\\) cm."
      },
      {
        "text": "\\(264\\) cm²",
        "correct": false,
        "feedback": "Chose \\(264\\) cm². Added the parallel sides and multiplied by the height without halving (\\(16 + 6 = 22\\), \\(22 × 12 = 264\\)); halve the sum first, \\(22 ÷ 2 = 11\\), then \\(11 × 12 = 132\\).",
        "misconceptionId": "G7-TRIHALF:d11-C"
      },
      {
        "text": "\\(143\\) cm²",
        "correct": false,
        "feedback": "Chose \\(143\\) cm². Multiplied the average of the parallel sides by the slant side \\(13\\) cm (\\((16 + 6) ÷ 2 = 11\\), \\(11 × 13 = 143\\)); the height is the perpendicular \\(12\\) cm, so \\(11 × 12 = 132\\).",
        "misconceptionId": "G7-SLANT:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers the area of a trapezium; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:d11-A",
        "description": "Chose \\(96\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the two parallel sides \\((16 × 6 = 96)\\) and never used the height; the area is the average \\((16 + 6) ÷ 2 = 11\\) times the height \\(12\\), which is \\(132\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-TRIHALF:d11-C",
        "description": "Chose \\(264\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving (\\(16 + 6 = 22\\), \\(22 × 12 = 264\\)); halve the sum first, \\(22 ÷ 2 = 11\\), then \\(11 × 12 = 132\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-SLANT:d11-D",
        "description": "Chose \\(143\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the average of the parallel sides by the slant side \\(13\\) cm (\\((16 + 6) ÷ 2 = 11\\), \\(11 × 13 = 143\\)); the height is the perpendicular \\(12\\) cm, so \\(11 × 12 = 132\\).",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "Find the area of the top and bottom faces together.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 405.953 320.224\" width=\"405.953\" height=\"320.224\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 7 cm. The bottom edge of the right-hand face is labelled 6 cm. The vertical edge on the right of the picture is labelled 4 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 7 cm. The bottom edge of the right-hand face is labelled 6 cm. The vertical edge on the right of the picture is labelled 4 cm.</title>\n<line class=\"edge-hidden\" x1=\"141.429\" y1=\"158.399\" x2=\"305.973\" y2=\"198.548\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"141.429\" y1=\"158.399\" x2=\"60\" y2=\"218.005\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"141.429\" y1=\"158.399\" x2=\"141.429\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"305.973\" y1=\"198.548\" x2=\"224.545\" y2=\"258.153\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"305.973\" y1=\"198.548\" x2=\"305.973\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"258.153\" x2=\"60\" y2=\"218.005\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"258.153\" x2=\"224.545\" y2=\"159.754\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"218.005\" x2=\"60\" y2=\"119.605\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"141.429\" y1=\"60\" x2=\"305.973\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"141.429\" y1=\"60\" x2=\"60\" y2=\"119.605\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"305.973\" y1=\"100.149\" x2=\"224.545\" y2=\"159.754\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"159.754\" x2=\"60\" y2=\"119.605\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"138.211\" y=\"254.724\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">7 cm</text>\n<text class=\"dim-label\" x=\"278.184\" y=\"246.008\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"dim-label\" x=\"329.963\" y=\"149.348\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(84\\) cm²",
        "correct": true,
        "feedback": "Correct. The top is \\(7 × 6 = 42\\) cm² and the bottom is the same, so \\(42 + 42 = 84\\) cm²."
      },
      {
        "text": "\\(94\\) cm²",
        "correct": false,
        "feedback": "Chose \\(94\\) cm². Added the three different faces shown, \\(42 + 28 + 24 = 94\\) cm²; only the top and bottom were asked, and they come to \\(42 + 42 = 84\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d12-B"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Found one face, \\(7 × 6 = 42\\) cm², and left out the second; the bottom is the same size, so \\(42 + 42 = 84\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d12-C"
      },
      {
        "text": "\\(168\\) cm²",
        "correct": false,
        "feedback": "Chose \\(168\\) cm². Multiplied all three edges, \\(7 × 6 × 4 = 168\\), which is the volume; the two faces are \\(2 × 42 = 84\\) cm².",
        "misconceptionId": "G7-AREAPERIM:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers the equal pairs of faces of a cuboid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:d12-B",
        "description": "Chose \\(94\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the three different faces shown, \\(42 + 28 + 24 = 94\\) cm²; only the top and bottom were asked, and they come to \\(42 + 42 = 84\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d12-C",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Found one face, \\(7 × 6 = 42\\) cm², and left out the second; the bottom is the same size, so \\(42 + 42 = 84\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d12-D",
        "description": "Chose \\(168\\) cm²",
        "rootCause": "Area and Perimeter Confused — Multiplied all three edges, \\(7 × 6 × 4 = 168\\), which is the volume; the two faces are \\(2 × 42 = 84\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "A \\(30\\) m² floor is \\(6\\) m long. How wide is it?",
    "options": [
      {
        "text": "\\(180\\) m",
        "correct": false,
        "feedback": "Chose \\(180\\) m. Multiplied the area by the length \\((30 × 6 = 180)\\); the area is the length times the width, so the width is found by dividing, \\(30 ÷ 6 = 5\\) m.",
        "misconceptionId": "G7-VOLLAYER:d13-A"
      },
      {
        "text": "\\(24\\) m",
        "correct": false,
        "feedback": "Chose \\(24\\) m. Subtracted the length from the area \\((30 − 6 = 24)\\), but the area is a product, so the width is \\(30 ÷ 6 = 5\\) m.",
        "misconceptionId": "G7-VOLLAYER:d13-B"
      },
      {
        "text": "\\(36\\) m",
        "correct": false,
        "feedback": "Chose \\(36\\) m. Added the length to the area \\((30 + 6 = 36)\\), but the area is a product of the length and the width, so the width is \\(30 ÷ 6 = 5\\) m.",
        "misconceptionId": "G7-VOLLAYER:d13-C"
      },
      {
        "text": "\\(5\\) m",
        "correct": true,
        "feedback": "Correct. The area is the length times the width, so the width is \\(30 ÷ 6 = 5\\) m."
      }
    ],
    "backward": "No Stage 7 source covers a missing side of a rectangle from its area or perimeter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:d13-A",
        "description": "Chose \\(180\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the area by the length \\((30 × 6 = 180)\\); the area is the length times the width, so the width is found by dividing, \\(30 ÷ 6 = 5\\) m.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d13-B",
        "description": "Chose \\(24\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Subtracted the length from the area \\((30 − 6 = 24)\\), but the area is a product, so the width is \\(30 ÷ 6 = 5\\) m.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d13-C",
        "description": "Chose \\(36\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the length to the area \\((30 + 6 = 36)\\), but the area is a product of the length and the width, so the width is \\(30 ÷ 6 = 5\\) m.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A badge has area \\(300\\) mm². Find its area in cm².",
    "options": [
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Divided by \\(10\\), the factor for lengths \\((300 ÷ 10 = 30)\\); \\(1\\) cm² is \\(10 × 10 = 100\\) mm², so \\(300 ÷ 100 = 3\\).",
        "misconceptionId": "G7-HAUNIT:d14-A"
      },
      {
        "text": "\\(3\\) cm²",
        "correct": true,
        "feedback": "Correct. \\(1\\) cm² = \\(100\\) mm², so \\(300 ÷ 100 = 3\\) cm²."
      },
      {
        "text": "\\(30000\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30000\\) cm². Multiplied by \\(100\\) \\((300 × 100 = 30000)\\) instead of dividing; a cm² is bigger than a mm², so the number gets smaller: \\(300 ÷ 100 = 3\\).",
        "misconceptionId": "G7-OPSWAP:d14-C"
      },
      {
        "text": "\\(300\\) cm²",
        "correct": false,
        "feedback": "Chose \\(300\\) cm². Left the number as it was and only changed the unit name; \\(1\\) cm² is \\(100\\) mm², so \\(300 ÷ 100 = 3\\).",
        "misconceptionId": "G7-HAUNIT:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion between mm² and cm²; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:d14-A",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Divided by \\(10\\), the factor for lengths \\((300 ÷ 10 = 30)\\); \\(1\\) cm² is \\(10 × 10 = 100\\) mm², so \\(300 ÷ 100 = 3\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-OPSWAP:d14-C",
        "description": "Chose \\(30000\\) cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(100\\) \\((300 × 100 = 30000)\\) instead of dividing; a cm² is bigger than a mm², so the number gets smaller: \\(300 ÷ 100 = 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-HAUNIT:d14-D",
        "description": "Chose \\(300\\) cm²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Left the number as it was and only changed the unit name; \\(1\\) cm² is \\(100\\) mm², so \\(300 ÷ 100 = 3\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "\\(AD = 12\\) cm is the height on base BC. Find the area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 253.643 297.502\" width=\"253.643\" height=\"297.502\" role=\"img\" aria-label=\"A triangle ABC; sides labelled: BC is 21 cm; a dashed line from A to D on the opposite side, with a right-angle square where it meets that side.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; sides labelled: BC is 21 cm; a dashed line from A to D on the opposite side, with a right-angle square where it meets that side.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"74.526,222.457 171.097,222.457 111.097,78.457\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"cevian\" x1=\"74.526\" y1=\"222.457\" x2=\"156.811\" y2=\"188.171\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 152.211 177.131 L 141.171 181.731 L 145.771 192.771\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"173.453\" y=\"136.976\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">21 cm</text>\n<text class=\"vertex\" x=\"168.811\" y=\"183.171\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">D</text>\n<text class=\"vertex\" x=\"65.7\" y=\"232.002\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"180.665\" y=\"231.257\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"110.043\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(126\\) cm²",
        "correct": true,
        "feedback": "Correct. Base \\(BC = 21\\) cm and height \\(AD = 12\\) cm, so the area is \\(21 × 12 ÷ 2 = 252 ÷ 2 = 126\\) cm²."
      },
      {
        "text": "\\(252\\) cm²",
        "correct": false,
        "feedback": "Chose \\(252\\) cm². Multiplied the base by the height, \\(21 × 12 = 252\\) cm², and stopped. A triangle is half of that product: \\(252 ÷ 2 = 126\\) cm².",
        "misconceptionId": "G7-VOLLAYER:d15-B"
      },
      {
        "text": "\\(120\\) cm²",
        "correct": false,
        "feedback": "Chose \\(120\\) cm². Halved the base \\(21\\) and kept only \\(10\\), dropping the \\(0.5\\), then \\(10 × 12 = 120\\) cm². Half of \\(21\\) is \\(10.5\\), so \\(10.5 × 12 = 126\\) cm².",
        "misconceptionId": "G7-TRIHALF:d15-C"
      },
      {
        "text": "\\(66\\) cm²",
        "correct": false,
        "feedback": "Chose \\(66\\) cm². Added the base and the height and doubled, \\((21 + 12) × 2 = 66\\) cm², which is a perimeter-style sum and not an area. Multiply and halve instead: \\(21 × 12 ÷ 2 = 126\\) cm².",
        "misconceptionId": "G7-AREAPERIM:d15-D"
      }
    ],
    "backward": "The area of a triangle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:d15-B",
        "description": "Chose \\(252\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the base by the height, \\(21 × 12 = 252\\) cm², and stopped.",
        "remediation": "A triangle is half of that product: \\(252 ÷ 2 = 126\\) cm²."
      },
      {
        "misconceptionId": "G7-TRIHALF:d15-C",
        "description": "Chose \\(120\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the base \\(21\\) and kept only \\(10\\), dropping the \\(0.5\\), then \\(10 × 12 = 120\\) cm².",
        "remediation": "Half of \\(21\\) is \\(10.5\\), so \\(10.5 × 12 = 126\\) cm²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d15-D",
        "description": "Chose \\(66\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the base and the height and doubled, \\((21 + 12) × 2 = 66\\) cm², which is a perimeter-style sum and not an area.",
        "remediation": "Multiply and halve instead: \\(21 × 12 ÷ 2 = 126\\) cm²."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "A tank is \\(5\\) m by \\(4\\) m by \\(3\\) m. Find its volume.",
    "options": [
      {
        "text": "\\(12\\) m³",
        "correct": false,
        "feedback": "Chose \\(12\\) m³. Added the three edges, \\(5 + 4 + 3 = 12\\), but a volume multiplies them: \\(5 × 4 × 3 = 60\\) m³.",
        "misconceptionId": "G7-AREAPERIM:d16-A"
      },
      {
        "text": "\\(20\\) m³",
        "correct": false,
        "feedback": "Chose \\(20\\) m³. Multiplied the length and breadth only, \\(5 × 4 = 20\\), and never used the height. Multiply by the height: \\(20 × 3 = 60\\) m³.",
        "misconceptionId": "G7-VOLLAYER:d16-B"
      },
      {
        "text": "\\(60\\) m³",
        "correct": true,
        "feedback": "Correct. Multiply the three edges: \\(5 × 4 × 3 = 60\\) m³."
      },
      {
        "text": "\\(47\\) m³",
        "correct": false,
        "feedback": "Chose \\(47\\) m³. Added the areas of the three different faces, \\(20 + 15 + 12 = 47\\), instead of multiplying the three edges. The volume is \\(5 × 4 × 3 = 60\\) m³.",
        "misconceptionId": "G7-OPSWAP:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers the volume of a cuboid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:d16-A",
        "description": "Chose \\(12\\) m³",
        "rootCause": "Area and Perimeter Confused — Added the three edges, \\(5 + 4 + 3 = 12\\), but a volume multiplies them: \\(5 × 4 × 3 = 60\\) m³.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d16-B",
        "description": "Chose \\(20\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the length and breadth only, \\(5 × 4 = 20\\), and never used the height.",
        "remediation": "Multiply by the height: \\(20 × 3 = 60\\) m³."
      },
      {
        "misconceptionId": "G7-OPSWAP:d16-D",
        "description": "Chose \\(47\\) m³",
        "rootCause": "Wrong Operation Substituted — Added the areas of the three different faces, \\(20 + 15 + 12 = 47\\), instead of multiplying the three edges.",
        "remediation": "The volume is \\(5 × 4 × 3 = 60\\) m³."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "Find the area of the shaded triangle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 538.0 460.0\" width=\"538.0\" height=\"460.0\" role=\"img\" aria-label=\"A shape made of a rectangle 8 cm wide and 12 cm tall with a triangle added on its right edge. The triangle's base is the whole right edge of the rectangle, and its apex lies to the right of the lower end of that edge, so the triangle has a right angle at that end. The triangle's perpendicular height is 7 cm: it is the side at the lower end, marked with a right angle. The triangle part is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 8 cm wide and 12 cm tall with a triangle added on its right edge. The triangle's base is the whole right edge of the rectangle, and its apex lies to the right of the lower end of that edge, so the triangle has a right angle at that end. The triangle's perpendicular height is 7 cm: it is the side at the lower end, marked with a right angle. The triangle part is shaded.</title>\n<path class=\"shade\" d=\"M 464.0 386.0 L 282.0 74.0 L 282.0 386.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 386.0 L 464.0 386.0 L 282.0 74.0 L 74.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"282.0\" y1=\"386.0\" x2=\"282.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"412.0\" x2=\"282.0\" y2=\"412.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"408.0\" x2=\"74.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"282.0\" y1=\"408.0\" x2=\"282.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"178.0\" y=\"429.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8 cm</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"386.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"386.0\" x2=\"52.0\" y2=\"386.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"234.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12 cm</text>\n<path class=\"right-angle\" d=\"M 293.0 386.0 L 293.0 375.0 L 282.0 375.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"height\" x=\"373.0\" y=\"402.4\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(48\\) cm²",
        "correct": false,
        "feedback": "Chose \\(48\\) cm². Took the rectangle's width \\(8\\) cm as the triangle's base \\((\\frac{1}{2} × 8 × 12 = 48)\\); the triangle's base is the \\(12\\) cm edge and its height is \\(7\\) cm, so \\(\\frac{1}{2} × 12 × 7 = 42\\).",
        "misconceptionId": "G7-HAUNIT:d17-A"
      },
      {
        "text": "\\(84\\) cm²",
        "correct": false,
        "feedback": "Chose \\(84\\) cm². Multiplied the triangle's base and height without halving \\((12 × 7 = 84)\\); a triangle is half of that, \\(84 ÷ 2 = 42\\).",
        "misconceptionId": "G7-TRIHALF:d17-B"
      },
      {
        "text": "\\(138\\) cm²",
        "correct": false,
        "feedback": "Chose \\(138\\) cm². Added the rectangle \\((8 × 12 = 96)\\) to the triangle \\((42)\\) and answered with the whole shape, \\(96 + 42 = 138\\); only the shaded triangle is asked, \\(12 × 7 ÷ 2 = 42\\).",
        "misconceptionId": "G7-COMPOUND:d17-C"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": true,
        "feedback": "Correct. The triangle has base \\(12\\) cm and perpendicular height \\(7\\) cm, so \\(12 × 7 ÷ 2 = 42\\) cm²."
      }
    ],
    "backward": "No Stage 7 source covers the area of one part of a trapezium split into a rectangle and a triangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:d17-A",
        "description": "Chose \\(48\\) cm²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Took the rectangle's width \\(8\\) cm as the triangle's base \\((\\frac{1}{2} × 8 × 12 = 48)\\); the triangle's base is the \\(12\\) cm edge and its height is \\(7\\) cm, so \\(\\frac{1}{2} × 12 × 7 = 42\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-TRIHALF:d17-B",
        "description": "Chose \\(84\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the triangle's base and height without halving \\((12 × 7 = 84)\\); a triangle is half of that, \\(84 ÷ 2 = 42\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-COMPOUND:d17-C",
        "description": "Chose \\(138\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the rectangle \\((8 × 12 = 96)\\) to the triangle \\((42)\\) and answered with the whole shape, \\(96 + 42 = 138\\); only the shaded triangle is asked, \\(12 × 7 ÷ 2 = 42\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A cube's total surface area is \\(54\\) cm². Find one face's area.",
    "options": [
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Divided by \\(3\\), \\(54 ÷ 3 = 18\\), as if only three faces were counted; a cube has \\(6\\) equal faces, so one face is \\(54 ÷ 6 = 9\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d18-A"
      },
      {
        "text": "\\(27\\) cm²",
        "correct": false,
        "feedback": "Chose \\(27\\) cm². Halved the total, \\(54 ÷ 2 = 27\\), as if the cube had two faces; it has \\(6\\) equal faces, so one face is \\(54 ÷ 6 = 9\\) cm².",
        "misconceptionId": "G7-TRIHALF:d18-B"
      },
      {
        "text": "\\(9\\) cm²",
        "correct": true,
        "feedback": "Correct. All \\(6\\) faces of a cube are equal, so one face is \\(54 ÷ 6 = 9\\) cm²."
      },
      {
        "text": "\\(48\\) cm²",
        "correct": false,
        "feedback": "Chose \\(48\\) cm². Subtracted the \\(6\\) faces, \\(54 − 6 = 48\\) cm², instead of sharing the total out; one face is a sixth of the total, \\(54 ÷ 6 = 9\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers one face of a cube from its surface area; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:d18-A",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Divided by \\(3\\), \\(54 ÷ 3 = 18\\), as if only three faces were counted; a cube has \\(6\\) equal faces, so one face is \\(54 ÷ 6 = 9\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-TRIHALF:d18-B",
        "description": "Chose \\(27\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the total, \\(54 ÷ 2 = 27\\), as if the cube had two faces; it has \\(6\\) equal faces, so one face is \\(54 ÷ 6 = 9\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d18-D",
        "description": "Chose \\(48\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Subtracted the \\(6\\) faces, \\(54 − 6 = 48\\) cm², instead of sharing the total out; one face is a sixth of the total, \\(54 ÷ 6 = 9\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "Find the area of the rectangle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 337.172 191.192\" width=\"337.172\" height=\"191.192\" role=\"img\" aria-label=\"A rectangle ABCD; sides labelled: AB is 15 cm; BC is 3 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangle ABCD; sides labelled: AB is 15 cm; BC is 3 cm.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"74.892,105.892 230.892,105.892 230.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"side-label\" x=\"152.892\" y=\"125.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">15 cm</text>\n<text class=\"side-label\" x=\"261.182\" y=\"90.292\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">3 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"115.085\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.085\" y=\"115.085\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"240.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(225\\) cm²",
        "correct": false,
        "feedback": "Chose \\(225\\) cm². Multiplied the length by itself \\((15 × 15 = 225)\\), as if the rectangle were a square of side \\(15\\) cm; the width is \\(3\\) cm, so the area is \\(15 × 3 = 45\\) cm².",
        "misconceptionId": "G7-VIEWNET:d19-A"
      },
      {
        "text": "\\(45\\) cm²",
        "correct": true,
        "feedback": "Correct. The area is the length times the width: \\(15 × 3 = 45\\) cm²."
      },
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Added the length and the width \\((15 + 3 = 18)\\) instead of multiplying them; the area is \\(15 × 3 = 45\\) cm².",
        "misconceptionId": "G7-OPSWAP:d19-C"
      },
      {
        "text": "\\(36\\) cm",
        "correct": false,
        "feedback": "Chose \\(36\\) cm. Added all four sides \\((15 + 3 + 15 + 3 = 36)\\), which gives the perimeter; the area multiplies two sides, \\(15 × 3 = 45\\) cm².",
        "misconceptionId": "G7-AREAPERIM:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers the area and perimeter of a rectangle or a square; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VIEWNET:d19-A",
        "description": "Chose \\(225\\) cm²",
        "rootCause": "View or Net Misread (3D Shapes) — Multiplied the length by itself \\((15 × 15 = 225)\\), as if the rectangle were a square of side \\(15\\) cm; the width is \\(3\\) cm, so the area is \\(15 × 3 = 45\\) cm².",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-OPSWAP:d19-C",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the length and the width \\((15 + 3 = 18)\\) instead of multiplying them; the area is \\(15 × 3 = 45\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d19-D",
        "description": "Chose \\(36\\) cm",
        "rootCause": "Area and Perimeter Confused — Added all four sides \\((15 + 3 + 15 + 3 = 36)\\), which gives the perimeter; the area multiplies two sides, \\(15 × 3 = 45\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "\\(1\\) ft = \\(12\\) in. A rope is \\(4\\) ft long. How many inches?",
    "options": [
      {
        "text": "\\(48\\) in",
        "correct": true,
        "feedback": "Correct. \\(1\\) ft = \\(12\\) in, so \\(4\\) ft is \\(4 × 12 = 48\\) in."
      },
      {
        "text": "\\(52\\) in",
        "correct": false,
        "feedback": "Chose \\(52\\) in. Multiplied \\(4\\) by \\(12\\) and then added the \\(4\\) again \\((48 + 4 = 52)\\); the \\(4\\) ft is already counted, so \\(4 × 12 = 48\\).",
        "misconceptionId": "G7-WORKBACK:d20-B"
      },
      {
        "text": "\\(16\\) in",
        "correct": false,
        "feedback": "Chose \\(16\\) in. Added \\(12\\) to the \\(4\\) \\((4 + 12 = 16)\\) instead of multiplying; \\(4\\) ft is \\(4\\) lots of \\(12\\) in, so \\(4 × 12 = 48\\).",
        "misconceptionId": "G7-OPSWAP:d20-C"
      },
      {
        "text": "\\(40\\) in",
        "correct": false,
        "feedback": "Chose \\(40\\) in. Multiplied by \\(10\\) \\((4 × 10 = 40)\\) instead of \\(12\\); \\(1\\) ft is \\(12\\) in, so \\(4 × 12 = 48\\).",
        "misconceptionId": "G7-WRONGOP:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion of feet to inches; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:d20-B",
        "description": "Chose \\(52\\) in",
        "rootCause": "Inverse Operation Not Used When Working Back — Multiplied \\(4\\) by \\(12\\) and then added the \\(4\\) again \\((48 + 4 = 52)\\); the \\(4\\) ft is already counted, so \\(4 × 12 = 48\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-OPSWAP:d20-C",
        "description": "Chose \\(16\\) in",
        "rootCause": "Wrong Operation Substituted — Added \\(12\\) to the \\(4\\) \\((4 + 12 = 16)\\) instead of multiplying; \\(4\\) ft is \\(4\\) lots of \\(12\\) in, so \\(4 × 12 = 48\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d20-D",
        "description": "Chose \\(40\\) in",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(10\\) \\((4 × 10 = 40)\\) instead of \\(12\\); \\(1\\) ft is \\(12\\) in, so \\(4 × 12 = 48\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Find the area of the parallelogram.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 413.839 221.857\" width=\"413.839\" height=\"221.857\" role=\"img\" aria-label=\"A parallelogram ABCD; sides labelled: AB is 16 cm; DA is 12 cm; a dashed height from D perpendicular to AB, labelled 6 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A parallelogram ABCD; sides labelled: AB is 16 cm; DA is 12 cm; a dashed height from D perpendicular to AB, labelled 6 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"78.257,136.557 234.257,136.557 335.582,78.057 179.582,78.057\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"179.582\" y1=\"78.057\" x2=\"179.582\" y2=\"136.557\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 179.582 124.597 L 167.622 124.597 L 167.622 136.557\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"156.257\" y=\"156.357\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">16 cm</text>\n<text class=\"side-label\" x=\"114.34\" y=\"82.055\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">12 cm</text>\n<text class=\"height-label\" x=\"199.602\" y=\"107.307\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"139.922\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"237.622\" y=\"149.114\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"348.139\" y=\"74.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"176.217\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(192\\) cm²",
        "correct": false,
        "feedback": "Chose \\(192\\) cm². Multiplied the base by the slant side, \\(16 × 12 = 192\\) cm². The height is the dashed perpendicular, \\(6\\) cm, so the area is \\(16 × 6 = 96\\) cm².",
        "misconceptionId": "G7-SLANT:d21-A"
      },
      {
        "text": "\\(72\\) cm²",
        "correct": false,
        "feedback": "Chose \\(72\\) cm². Multiplied the slant side by the height, \\(12 × 6 = 72\\) cm². The base \\(AB = 16\\) cm goes with that height: \\(16 × 6 = 96\\) cm².",
        "misconceptionId": "G7-SLANT:d21-B"
      },
      {
        "text": "\\(96\\) cm²",
        "correct": true,
        "feedback": "Correct. Base \\(AB = 16\\) cm times the perpendicular height \\(6\\) cm gives \\(16 × 6 = 96\\) cm²."
      },
      {
        "text": "\\(48\\) cm²",
        "correct": false,
        "feedback": "Chose \\(48\\) cm². Halved the product as for a triangle, \\(16 × 6 ÷ 2 = 48\\) cm². A parallelogram is the whole product of base and height: \\(16 × 6 = 96\\) cm².",
        "misconceptionId": "G7-TRIHALF:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers the area of a parallelogram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:d21-A",
        "description": "Chose \\(192\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the base by the slant side, \\(16 × 12 = 192\\) cm².",
        "remediation": "The height is the dashed perpendicular, \\(6\\) cm, so the area is \\(16 × 6 = 96\\) cm²."
      },
      {
        "misconceptionId": "G7-SLANT:d21-B",
        "description": "Chose \\(72\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the slant side by the height, \\(12 × 6 = 72\\) cm².",
        "remediation": "The base \\(AB = 16\\) cm goes with that height: \\(16 × 6 = 96\\) cm²."
      },
      {
        "misconceptionId": "G7-TRIHALF:d21-D",
        "description": "Chose \\(48\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the product as for a triangle, \\(16 × 6 ÷ 2 = 48\\) cm².",
        "remediation": "A parallelogram is the whole product of base and height: \\(16 × 6 = 96\\) cm²."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Find the volume of the cube.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 392.204 372.215\" width=\"392.204\" height=\"372.215\" role=\"img\" aria-label=\"A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The vertical edge on the right of the picture is labelled 5 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The vertical edge on the right of the picture is labelled 5 cm.</title>\n<line class=\"edge-hidden\" x1=\"145\" y1=\"214.072\" x2=\"292.224\" y2=\"249.995\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"145\" y1=\"214.072\" x2=\"60\" y2=\"276.292\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"145\" y1=\"214.072\" x2=\"145\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"292.224\" y1=\"249.995\" x2=\"207.224\" y2=\"312.215\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"292.224\" y1=\"249.995\" x2=\"292.224\" y2=\"95.923\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"312.215\" x2=\"60\" y2=\"276.292\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"312.215\" x2=\"207.224\" y2=\"158.142\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"276.292\" x2=\"60\" y2=\"122.22\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"145\" y1=\"60\" x2=\"292.224\" y2=\"95.923\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"145\" y1=\"60\" x2=\"60\" y2=\"122.22\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"292.224\" y1=\"95.923\" x2=\"207.224\" y2=\"158.142\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"158.142\" x2=\"60\" y2=\"122.22\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"316.214\" y=\"172.959\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">5 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(15\\) cm³",
        "correct": false,
        "feedback": "Chose \\(15\\) cm³. Took three times the edge, \\(3 × 5 = 15\\), instead of the product of three edges: \\(5 × 5 × 5 = 125\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:d22-A"
      },
      {
        "text": "\\(150\\) cm³",
        "correct": false,
        "feedback": "Chose \\(150\\) cm³. Found the area of all six faces, \\(6 × 5 × 5 = 150\\), which is the surface area, not the volume: \\(5 × 5 × 5 = 125\\) cm³.",
        "misconceptionId": "G7-VOLSA:d22-B"
      },
      {
        "text": "\\(25\\) cm³",
        "correct": false,
        "feedback": "Chose \\(25\\) cm³. Squared the edge, \\(5 × 5 = 25\\), the area of one face, and stopped. Multiply by the third edge: \\(25 × 5 = 125\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:d22-C"
      },
      {
        "text": "\\(125\\) cm³",
        "correct": true,
        "feedback": "Correct. A cube has three equal edges: \\(5 × 5 × 5 = 125\\) cm³."
      }
    ],
    "backward": "No Stage 7 source covers the volume of a cube; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:d22-A",
        "description": "Chose \\(15\\) cm³",
        "rootCause": "Area and Perimeter Confused — Took three times the edge, \\(3 × 5 = 15\\), instead of the product of three edges: \\(5 × 5 × 5 = 125\\) cm³.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-VOLSA:d22-B",
        "description": "Chose \\(150\\) cm³",
        "rootCause": "Volume and Surface Area Confused — Found the area of all six faces, \\(6 × 5 × 5 = 150\\), which is the surface area, not the volume: \\(5 × 5 × 5 = 125\\) cm³.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d22-C",
        "description": "Chose \\(25\\) cm³",
        "rootCause": "Area and Perimeter Confused — Squared the edge, \\(5 × 5 = 25\\), the area of one face, and stopped.",
        "remediation": "Multiply by the third edge: \\(25 × 5 = 125\\) cm³."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "\\(A = (a + b) ÷ 2 × h\\). Trapezium ABCD, AB ∥ DC, \\(AB = 17\\) cm, \\(DC = 11\\) cm, \\(AD = 10\\) cm, height \\(BC = 8\\) cm. Find the area.",
    "options": [
      {
        "text": "\\(112\\) cm²",
        "correct": true,
        "feedback": "Correct. \\((17 + 11) ÷ 2 = 14\\), then \\(14 × 8 = 112\\) cm²; the height is the perpendicular \\(8\\) cm, not the slant side \\(10\\) cm."
      },
      {
        "text": "\\(224\\) cm²",
        "correct": false,
        "feedback": "Chose \\(224\\) cm². Added the parallel sides and multiplied by the height without halving (\\(17 + 11 = 28\\), \\(28 × 8 = 224\\)); halve the sum first, \\(28 ÷ 2 = 14\\), then \\(14 × 8 = 112\\).",
        "misconceptionId": "G7-TRIHALF:d23-B"
      },
      {
        "text": "\\(140\\) cm²",
        "correct": false,
        "feedback": "Chose \\(140\\) cm². Multiplied the average of the parallel sides by the slant side \\(10\\) cm \\((14 × 10 = 140)\\); the height is the perpendicular \\(8\\) cm, so \\(14 × 8 = 112\\).",
        "misconceptionId": "G7-SLANT:d23-C"
      },
      {
        "text": "\\(46\\) cm²",
        "correct": false,
        "feedback": "Chose \\(46\\) cm². Added all four sides \\((17 + 11 + 10 + 8 = 46)\\), which is the perimeter; the area uses the average \\((17 + 11) ÷ 2 = 14\\) and the height \\(8\\), so \\(14 × 8 = 112\\).",
        "misconceptionId": "G7-AREAPERIM:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers the area of a trapezium; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d23-B",
        "description": "Chose \\(224\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving (\\(17 + 11 = 28\\), \\(28 × 8 = 224\\)); halve the sum first, \\(28 ÷ 2 = 14\\), then \\(14 × 8 = 112\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-SLANT:d23-C",
        "description": "Chose \\(140\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the average of the parallel sides by the slant side \\(10\\) cm \\((14 × 10 = 140)\\); the height is the perpendicular \\(8\\) cm, so \\(14 × 8 = 112\\).",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d23-D",
        "description": "Chose \\(46\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added all four sides \\((17 + 11 + 10 + 8 = 46)\\), which is the perimeter; the area uses the average \\((17 + 11) ÷ 2 = 14\\) and the height \\(8\\), so \\(14 × 8 = 112\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A square pyramid's sloping faces are each \\(26\\) cm². Find their total area.",
    "options": [
      {
        "text": "\\(26\\) cm²",
        "correct": false,
        "feedback": "Chose \\(26\\) cm². Gave the area of a single sloping face; a square pyramid has \\(4\\) of them, so \\(4 × 26 = 104\\) cm².",
        "misconceptionId": "G7-SOLIDPARTS:d24-A"
      },
      {
        "text": "\\(104\\) cm²",
        "correct": true,
        "feedback": "Correct. A square pyramid has \\(4\\) sloping faces, so the total is \\(4 × 26 = 104\\) cm²."
      },
      {
        "text": "\\(78\\) cm²",
        "correct": false,
        "feedback": "Chose \\(78\\) cm². Counted three sloping faces, \\(3 × 26 = 78\\) cm², like the three sides of a triangle; a square pyramid has \\(4\\) sloping faces, so \\(4 × 26 = 104\\) cm².",
        "misconceptionId": "G7-AREAPERIM:d24-C"
      },
      {
        "text": "\\(130\\) cm²",
        "correct": false,
        "feedback": "Chose \\(130\\) cm². Counted five faces, \\(5 × 26 = 130\\) cm², by adding the square base; the base is not a sloping face, so only \\(4\\) count, \\(4 × 26 = 104\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers the sloping faces of a square pyramid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLIDPARTS:d24-A",
        "description": "Chose \\(26\\) cm²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Gave the area of a single sloping face; a square pyramid has \\(4\\) of them, so \\(4 × 26 = 104\\) cm².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d24-C",
        "description": "Chose \\(78\\) cm²",
        "rootCause": "Area and Perimeter Confused — Counted three sloping faces, \\(3 × 26 = 78\\) cm², like the three sides of a triangle; a square pyramid has \\(4\\) sloping faces, so \\(4 × 26 = 104\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d24-D",
        "description": "Chose \\(130\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted five faces, \\(5 × 26 = 130\\) cm², by adding the square base; the base is not a sloping face, so only \\(4\\) count, \\(4 × 26 = 104\\) cm².",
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
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "A mat is shown. What is its area?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 345.572 284.792\" width=\"345.572\" height=\"284.792\" role=\"img\" aria-label=\"A rectangle ABCD; sides labelled: AB is 25 cm; BC is 20 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangle ABCD; sides labelled: AB is 25 cm; BC is 20 cm.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"74.892,199.492 230.892,199.492 230.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"side-label\" x=\"152.892\" y=\"219.292\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">25 cm</text>\n<text class=\"side-label\" x=\"265.382\" y=\"137.092\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">20 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"208.685\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.085\" y=\"208.685\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"240.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(250\\) cm²",
        "correct": false,
        "feedback": "Chose \\(250\\) cm². Multiplied the two sides \\((25 × 20 = 500)\\) and then halved it, as for a triangle; a rectangle keeps the whole product, \\(25 × 20 = 500\\) cm².",
        "misconceptionId": "G7-TRIHALF:r1-A"
      },
      {
        "text": "\\(90\\) cm",
        "correct": false,
        "feedback": "Chose \\(90\\) cm. Added all four sides \\((25 + 20 + 25 + 20 = 90)\\), which gives the perimeter; the area multiplies two sides, \\(25 × 20 = 500\\) cm².",
        "misconceptionId": "G7-AREAPERIM:r1-B"
      },
      {
        "text": "\\(400\\) cm²",
        "correct": false,
        "feedback": "Chose \\(400\\) cm². Multiplied the shorter side by itself \\((20 × 20 = 400)\\), as if the mat were a square; the sides are \\(25\\) cm and \\(20\\) cm, so the area is \\(25 × 20 = 500\\) cm².",
        "misconceptionId": "G7-RECTSQUARE:r1-C"
      },
      {
        "text": "\\(500\\) cm²",
        "correct": true,
        "feedback": "Correct. The area is the length times the width: \\(25 × 20 = 500\\) cm²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area and perimeter of a rectangle or a square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r1-A",
        "description": "Chose \\(250\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the two sides \\((25 × 20 = 500)\\) and then halved it, as for a triangle; a rectangle keeps the whole product, \\(25 × 20 = 500\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r1-B",
        "description": "Chose \\(90\\) cm",
        "rootCause": "Area and Perimeter Confused — Added all four sides \\((25 + 20 + 25 + 20 = 90)\\), which gives the perimeter; the area multiplies two sides, \\(25 × 20 = 500\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-RECTSQUARE:r1-C",
        "description": "Chose \\(400\\) cm²",
        "rootCause": "Area Found From One Side Only (Rectangle Area) — Multiplied the shorter side by itself \\((20 × 20 = 400)\\), as if the mat were a square; the sides are \\(25\\) cm and \\(20\\) cm, so the area is \\(25 × 20 = 500\\) cm².",
        "remediation": "A rectangle's area is length × width; squaring one side only works for a square."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "\\(1\\) ft = \\(12\\) in. A ribbon is \\(9\\) ft long. How many inches?",
    "options": [
      {
        "text": "\\(90\\) in",
        "correct": false,
        "feedback": "Chose \\(90\\) in. Multiplied by \\(10\\) \\((9 × 10 = 90)\\) instead of \\(12\\); \\(1\\) ft is \\(12\\) in, so \\(9 × 12 = 108\\).",
        "misconceptionId": "G7-WRONGOP:r2-A"
      },
      {
        "text": "\\(108\\) in",
        "correct": true,
        "feedback": "Correct. \\(1\\) ft = \\(12\\) in, so \\(9\\) ft is \\(9 × 12 = 108\\) in."
      },
      {
        "text": "\\(120\\) in",
        "correct": false,
        "feedback": "Chose \\(120\\) in. Counted \\(10\\) lots of \\(12\\) in \\((10 × 12 = 120)\\) for the \\(9\\) ft, taking one lot too many; \\(9\\) ft is \\(9\\) lots, so \\(9 × 12 = 108\\).",
        "misconceptionId": "G7-COUNT:r2-C"
      },
      {
        "text": "\\(96\\) in",
        "correct": false,
        "feedback": "Chose \\(96\\) in. Counted \\(8\\) lots of \\(12\\) in \\((8 × 12 = 96)\\) for the \\(9\\) ft, missing one lot; \\(9\\) ft is \\(9\\) lots, so \\(9 × 12 = 108\\).",
        "misconceptionId": "G7-COUNT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the conversion of feet to inches.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r2-A",
        "description": "Chose \\(90\\) in",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(10\\) \\((9 × 10 = 90)\\) instead of \\(12\\); \\(1\\) ft is \\(12\\) in, so \\(9 × 12 = 108\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-COUNT:r2-C",
        "description": "Chose \\(120\\) in",
        "rootCause": "Counting Off-By-One — Counted \\(10\\) lots of \\(12\\) in \\((10 × 12 = 120)\\) for the \\(9\\) ft, taking one lot too many; \\(9\\) ft is \\(9\\) lots, so \\(9 × 12 = 108\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:r2-D",
        "description": "Chose \\(96\\) in",
        "rootCause": "Counting Off-By-One — Counted \\(8\\) lots of \\(12\\) in \\((8 × 12 = 96)\\) for the \\(9\\) ft, missing one lot; \\(9\\) ft is \\(9\\) lots, so \\(9 × 12 = 108\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "A parallelogram tile is shown. Find the area it covers.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391.775 270.587\" width=\"391.775\" height=\"270.587\" role=\"img\" aria-label=\"A parallelogram ABCD; sides labelled: AB is 15 cm; DA is 13 cm; a dashed height from B perpendicular to DA, labelled 12 cm, with a right-angle square where it meets DA.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A parallelogram ABCD; sides labelled: AB is 15 cm; DA is 13 cm; a dashed height from B perpendicular to DA, labelled 12 cm, with a right-angle square where it meets DA.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"77.328,185.287 233.328,185.287 314.448,77.128 158.448,77.128\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"233.328\" y1=\"185.287\" x2=\"133.488\" y2=\"110.407\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 126.312 119.975 L 135.88 127.151 L 143.056 117.583\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"155.328\" y=\"205.087\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">15 cm</text>\n<text class=\"side-label\" x=\"90.886\" y=\"110.956\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">13 cm</text>\n<text class=\"height-label\" x=\"197.604\" y=\"128.919\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">12 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"191.101\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.141\" y=\"196.915\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"326.075\" y=\"71.314\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"152.634\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(156\\) cm²",
        "correct": true,
        "feedback": "Correct. The dashed height \\(12\\) cm meets side AD, so \\(AD = 13\\) cm is the base that goes with it: \\(13 × 12 = 156\\) cm²."
      },
      {
        "text": "\\(180\\) cm²",
        "correct": false,
        "feedback": "Chose \\(180\\) cm². Multiplied side \\(AB = 15\\) cm by the height, \\(15 × 12 = 180\\) cm². The dashed height lands on AD, so the base is \\(AD = 13\\) cm: \\(13 × 12 = 156\\) cm².",
        "misconceptionId": "G7-VOLLAYER:r3-B"
      },
      {
        "text": "\\(56\\) cm²",
        "correct": false,
        "feedback": "Chose \\(56\\) cm². Added the lengths of all four sides, \\(15 + 13 + 15 + 13 = 56\\) cm, and so found the perimeter. The area is the base times its own height: \\(13 × 12 = 156\\) cm².",
        "misconceptionId": "G7-AREAPERIM:r3-C"
      },
      {
        "text": "\\(25\\) cm²",
        "correct": false,
        "feedback": "Chose \\(25\\) cm². Added the base \\(13\\) cm and the height \\(12\\) cm, \\(13 + 12 = 25\\) cm, and gave that sum as the area. The area is \\(13 × 12 = 156\\) cm².",
        "misconceptionId": "G7-AREAPERIM:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a parallelogram from its base and perpendicular height.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:r3-B",
        "description": "Chose \\(180\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied side \\(AB = 15\\) cm by the height, \\(15 × 12 = 180\\) cm².",
        "remediation": "The dashed height lands on AD, so the base is \\(AD = 13\\) cm: \\(13 × 12 = 156\\) cm²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r3-C",
        "description": "Chose \\(56\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the lengths of all four sides, \\(15 + 13 + 15 + 13 = 56\\) cm, and so found the perimeter.",
        "remediation": "The area is the base times its own height: \\(13 × 12 = 156\\) cm²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r3-D",
        "description": "Chose \\(25\\) cm²",
        "rootCause": "Area and Perimeter Confused — Added the base \\(13\\) cm and the height \\(12\\) cm, \\(13 + 12 = 25\\) cm, and gave that sum as the area.",
        "remediation": "The area is \\(13 × 12 = 156\\) cm²."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "This net folds into a cube. Find the volume of the cube.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 248 236\" width=\"248\" height=\"236\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 1 square in column 2; row 2 has 4 squares in columns 1 to 4; row 3 has 1 square in column 2. The bottom edge of the square in row 3, column 2 is labelled 8 m.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"true\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 1 square in column 2; row 2 has 4 squares in columns 1 to 4; row 3 has 1 square in column 2. The bottom edge of the square in row 3, column 2 is labelled 8 m.</title>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,92 92,92 92,124 60,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,92 124,92 124,124 92,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,92 156,92 156,124 124,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,92 188,92 188,124 156,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,124 124,124 124,156 92,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"dim-label\" x=\"108\" y=\"170.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">8 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(48\\) m³",
        "correct": false,
        "feedback": "Chose \\(48\\) m³. Multiplied the number of squares by the edge, \\(6 × 8 = 48\\), which counts faces, not volume. The volume multiplies three edges: \\(8 × 8 × 8 = 512\\) m³.",
        "misconceptionId": "G7-AREAPERIM:r4-A"
      },
      {
        "text": "\\(384\\) m³",
        "correct": false,
        "feedback": "Chose \\(384\\) m³. Added up all six squares of the net, \\(6 × 8 × 8 = 384\\), which is the surface area. The volume is \\(8 × 8 × 8 = 512\\) m³.",
        "misconceptionId": "G7-VOLSA:r4-B"
      },
      {
        "text": "\\(512\\) m³",
        "correct": true,
        "feedback": "Correct. Folded up, the net has three equal edges of \\(8\\) m: \\(8 × 8 × 8 = 512\\) m³."
      },
      {
        "text": "\\(256\\) m³",
        "correct": false,
        "feedback": "Chose \\(256\\) m³. Added the areas of the four squares in the middle row of the net, \\(4 × 8 × 8 = 256\\), which is the four walls. The volume is \\(8 × 8 × 8 = 512\\) m³.",
        "misconceptionId": "G7-VIEWNET:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the volume of a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:r4-A",
        "description": "Chose \\(48\\) m³",
        "rootCause": "Area and Perimeter Confused — Multiplied the number of squares by the edge, \\(6 × 8 = 48\\), which counts faces, not volume.",
        "remediation": "The volume multiplies three edges: \\(8 × 8 × 8 = 512\\) m³."
      },
      {
        "misconceptionId": "G7-VOLSA:r4-B",
        "description": "Chose \\(384\\) m³",
        "rootCause": "Volume and Surface Area Confused — Added up all six squares of the net, \\(6 × 8 × 8 = 384\\), which is the surface area.",
        "remediation": "The volume is \\(8 × 8 × 8 = 512\\) m³."
      },
      {
        "misconceptionId": "G7-VIEWNET:r4-D",
        "description": "Chose \\(256\\) m³",
        "rootCause": "View or Net Misread (3D Shapes) — Added the areas of the four squares in the middle row of the net, \\(4 × 8 × 8 = 256\\), which is the four walls.",
        "remediation": "The volume is \\(8 × 8 × 8 = 512\\) m³."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "\\(A = (a + b) ÷ 2 × h\\). Trapezium bed, parallel sides \\(16\\) m and \\(6\\) m, \\(h = 7\\) m. Find the area.",
    "options": [
      {
        "text": "\\(154\\) m²",
        "correct": false,
        "feedback": "Chose \\(154\\) m². Added the parallel sides and multiplied by the height without halving (\\(16 + 6 = 22\\), \\(22 × 7 = 154\\)); halve the sum first, \\(22 ÷ 2 = 11\\), then \\(11 × 7 = 77\\).",
        "misconceptionId": "G7-TRIHALF:r5-A"
      },
      {
        "text": "\\(77\\) m²",
        "correct": true,
        "feedback": "Correct. \\((16 + 6) ÷ 2 = 11\\), then \\(11 × 7 = 77\\) m²."
      },
      {
        "text": "\\(96\\) m²",
        "correct": false,
        "feedback": "Chose \\(96\\) m². Multiplied the two parallel sides \\((16 × 6 = 96)\\) and never used the height; the area is the average \\((16 + 6) ÷ 2 = 11\\) times the height \\(7\\), which is \\(77\\).",
        "misconceptionId": "G7-VOLLAYER:r5-C"
      },
      {
        "text": "\\(42\\) m²",
        "correct": false,
        "feedback": "Chose \\(42\\) m². Used only the shorter parallel side as the base \\((6 × 7 = 42)\\); the base is the average of both parallel sides, \\(11\\), so \\(11 × 7 = 77\\).",
        "misconceptionId": "G7-PERIMEXPR:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r5-A",
        "description": "Chose \\(154\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving (\\(16 + 6 = 22\\), \\(22 × 7 = 154\\)); halve the sum first, \\(22 ÷ 2 = 11\\), then \\(11 × 7 = 77\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-VOLLAYER:r5-C",
        "description": "Chose \\(96\\) m²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the two parallel sides \\((16 × 6 = 96)\\) and never used the height; the area is the average \\((16 + 6) ÷ 2 = 11\\) times the height \\(7\\), which is \\(77\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:r5-D",
        "description": "Chose \\(42\\) m²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Used only the shorter parallel side as the base \\((6 × 7 = 42)\\); the base is the average of both parallel sides, \\(11\\), so \\(11 × 7 = 77\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A square pyramid's sloping faces are each \\(31\\) cm². Find their total area.",
    "options": [
      {
        "text": "\\(35\\) cm²",
        "correct": false,
        "feedback": "Chose \\(35\\) cm². Added the \\(4\\) sloping faces to the area, \\(4 + 31 = 35\\), instead of multiplying; the total is \\(4 × 31 = 124\\) cm².",
        "misconceptionId": "G7-OPSWAP:r6-A"
      },
      {
        "text": "\\(62\\) cm²",
        "correct": false,
        "feedback": "Chose \\(62\\) cm². Counted two faces, \\(2 × 31 = 62\\) cm², as only the front and back show; a square pyramid has \\(4\\) sloping faces, so \\(4 × 31 = 124\\) cm².",
        "misconceptionId": "G7-SOLIDPARTS:r6-B"
      },
      {
        "text": "\\(155\\) cm²",
        "correct": false,
        "feedback": "Chose \\(155\\) cm². Counted five faces, \\(5 × 31 = 155\\) cm², by adding the square base; the base is not a sloping face, so only \\(4\\) count, \\(4 × 31 = 124\\) cm².",
        "misconceptionId": "G7-FACECOUNT:r6-C"
      },
      {
        "text": "\\(124\\) cm²",
        "correct": true,
        "feedback": "Correct. A square pyramid has \\(4\\) sloping faces, so the total is \\(4 × 31 = 124\\) cm²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the sloping faces of a square pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r6-A",
        "description": "Chose \\(35\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) sloping faces to the area, \\(4 + 31 = 35\\), instead of multiplying; the total is \\(4 × 31 = 124\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:r6-B",
        "description": "Chose \\(62\\) cm²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted two faces, \\(2 × 31 = 62\\) cm², as only the front and back show; a square pyramid has \\(4\\) sloping faces, so \\(4 × 31 = 124\\) cm².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r6-C",
        "description": "Chose \\(155\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted five faces, \\(5 × 31 = 155\\) cm², by adding the square base; the base is not a sloping face, so only \\(4\\) count, \\(4 × 31 = 124\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "A mat is \\(20\\) m long and \\(16\\) m wide. Find its area.",
    "options": [
      {
        "text": "\\(256\\) m²",
        "correct": false,
        "feedback": "Chose \\(256\\) m². Multiplied the shorter side by itself \\((16 × 16 = 256)\\), as if the mat were a square; the sides are \\(20\\) m and \\(16\\) m, so the area is \\(20 × 16 = 320\\) m².",
        "misconceptionId": "G7-RECTSQUARE:r7-A"
      },
      {
        "text": "\\(400\\) m²",
        "correct": false,
        "feedback": "Chose \\(400\\) m². Multiplied the longer side by itself \\((20 × 20 = 400)\\), as if the mat were a square; the sides are \\(20\\) m and \\(16\\) m, so the area is \\(20 × 16 = 320\\) m².",
        "misconceptionId": "G7-RECTSQUARE:r7-B"
      },
      {
        "text": "\\(320\\) m²",
        "correct": true,
        "feedback": "Correct. The area is the length times the width: \\(20 × 16 = 320\\) m²."
      },
      {
        "text": "\\(36\\) m",
        "correct": false,
        "feedback": "Chose \\(36\\) m. Added the length and the width \\((20 + 16 = 36)\\) instead of multiplying them; the area is \\(20 × 16 = 320\\) m².",
        "misconceptionId": "G7-OPSWAP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area and perimeter of a rectangle or a square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECTSQUARE:r7-A",
        "description": "Chose \\(256\\) m²",
        "rootCause": "Area Found From One Side Only (Rectangle Area) — Multiplied the shorter side by itself \\((16 × 16 = 256)\\), as if the mat were a square; the sides are \\(20\\) m and \\(16\\) m, so the area is \\(20 × 16 = 320\\) m².",
        "remediation": "A rectangle's area is length × width; squaring one side only works for a square."
      },
      {
        "misconceptionId": "G7-RECTSQUARE:r7-B",
        "description": "Chose \\(400\\) m²",
        "rootCause": "Area Found From One Side Only (Rectangle Area) — Multiplied the longer side by itself \\((20 × 20 = 400)\\), as if the mat were a square; the sides are \\(20\\) m and \\(16\\) m, so the area is \\(20 × 16 = 320\\) m².",
        "remediation": "A rectangle's area is length × width; squaring one side only works for a square."
      },
      {
        "misconceptionId": "G7-OPSWAP:r7-D",
        "description": "Chose \\(36\\) m",
        "rootCause": "Wrong Operation Substituted — Added the length and the width \\((20 + 16 = 36)\\) instead of multiplying them; the area is \\(20 × 16 = 320\\) m².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A banner has area \\(80000\\) cm². Find its area in m².",
    "options": [
      {
        "text": "\\(8\\) m²",
        "correct": true,
        "feedback": "Correct. \\(1\\) \\(m^{2} = 10000\\) cm², so \\(80000 ÷ 10000 = 8\\) m²."
      },
      {
        "text": "\\(4\\) m²",
        "correct": false,
        "feedback": "Chose \\(4\\) m². Counted the four zeros of \\(80000\\) and gave that count as the area; the zeros do not give the area, \\(80000 ÷ 10000 = 8\\).",
        "misconceptionId": "G7-AREAPERIM:r8-B"
      },
      {
        "text": "\\(8000\\) m²",
        "correct": false,
        "feedback": "Chose \\(8000\\) m². Divided by \\(10\\) \\((80000 ÷ 10 = 8000)\\), using the factor between mm and cm; \\(1\\) m² is \\(10000\\) cm², so \\(80000 ÷ 10000 = 8\\).",
        "misconceptionId": "G7-HAUNIT:r8-C"
      },
      {
        "text": "\\(80000\\) m²",
        "correct": false,
        "feedback": "Chose \\(80000\\) m². Kept the number \\(80000\\) and only changed the unit name; \\(1\\) m² is \\(10000\\) cm², so \\(80000 ÷ 10000 = 8\\).",
        "misconceptionId": "G7-AREAUNIT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the conversion between cm² and m².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:r8-B",
        "description": "Chose \\(4\\) m²",
        "rootCause": "Area and Perimeter Confused — Counted the four zeros of \\(80000\\) and gave that count as the area; the zeros do not give the area, \\(80000 ÷ 10000 = 8\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-HAUNIT:r8-C",
        "description": "Chose \\(8000\\) m²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Divided by \\(10\\) \\((80000 ÷ 10 = 8000)\\), using the factor between mm and cm; \\(1\\) m² is \\(10000\\) cm², so \\(80000 ÷ 10000 = 8\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-AREAUNIT:r8-D",
        "description": "Chose \\(80000\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Kept the number \\(80000\\) and only changed the unit name; \\(1\\) m² is \\(10000\\) cm², so \\(80000 ÷ 10000 = 8\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Triangular sail: base \\(12\\) cm, height \\(11\\) cm, slant side \\(13\\) cm. Find its area.",
    "options": [
      {
        "text": "\\(132\\) cm²",
        "correct": false,
        "feedback": "Chose \\(132\\) cm². Took the whole product of base and height, \\(12 × 11 = 132\\) cm², as the area. A triangle fills only half of it: \\(132 ÷ 2 = 66\\) cm².",
        "misconceptionId": "G7-AREAPERIM:r9-A"
      },
      {
        "text": "\\(78\\) cm²",
        "correct": false,
        "feedback": "Chose \\(78\\) cm². Used the slant side \\(13\\) cm as the height and halved, \\(12 × 13 ÷ 2 = 78\\) cm². The height is the perpendicular \\(11\\) cm: \\(12 × 11 ÷ 2 = 66\\) cm².",
        "misconceptionId": "G7-SLANT:r9-B"
      },
      {
        "text": "\\(66\\) cm²",
        "correct": true,
        "feedback": "Correct. A triangle is half of base times height, and the slant side is not used: \\(12 × 11 ÷ 2 = 132 ÷ 2 = 66\\) cm²."
      },
      {
        "text": "\\(23\\) cm²",
        "correct": false,
        "feedback": "Chose \\(23\\) cm². Worked out \\(12 + 11 = 23\\) cm from the two lengths and reported that sum as the area. Multiply and halve: \\(12 × 11 ÷ 2 = 66\\) cm².",
        "misconceptionId": "G7-AREAPERIM:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a triangle from its base and height.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:r9-A",
        "description": "Chose \\(132\\) cm²",
        "rootCause": "Area and Perimeter Confused — Took the whole product of base and height, \\(12 × 11 = 132\\) cm², as the area.",
        "remediation": "A triangle fills only half of it: \\(132 ÷ 2 = 66\\) cm²."
      },
      {
        "misconceptionId": "G7-SLANT:r9-B",
        "description": "Chose \\(78\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the slant side \\(13\\) cm as the height and halved, \\(12 × 13 ÷ 2 = 78\\) cm².",
        "remediation": "The height is the perpendicular \\(11\\) cm: \\(12 × 11 ÷ 2 = 66\\) cm²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r9-D",
        "description": "Chose \\(23\\) cm²",
        "rootCause": "Area and Perimeter Confused — Worked out \\(12 + 11 = 23\\) cm from the two lengths and reported that sum as the area.",
        "remediation": "Multiply and halve: \\(12 × 11 ÷ 2 = 66\\) cm²."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "The tank is \\(8\\) m long. Find its volume.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 363.625 306.314\" width=\"363.625\" height=\"306.314\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the right-hand face is labelled 4 m. The vertical edge on the right of the picture is labelled 5 m.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the right-hand face is labelled 4 m. The vertical edge on the right of the picture is labelled 5 m.</title>\n<line class=\"edge-hidden\" x1=\"107.5\" y1=\"167.624\" x2=\"272.045\" y2=\"207.773\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"107.5\" y1=\"167.624\" x2=\"60\" y2=\"202.394\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"107.5\" y1=\"167.624\" x2=\"107.5\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"272.045\" y1=\"207.773\" x2=\"224.545\" y2=\"242.543\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"272.045\" y1=\"207.773\" x2=\"272.045\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"242.543\" x2=\"60\" y2=\"202.394\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"242.543\" x2=\"224.545\" y2=\"134.919\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"202.394\" x2=\"60\" y2=\"94.77\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"107.5\" y1=\"60\" x2=\"272.045\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"107.5\" y1=\"60\" x2=\"60\" y2=\"94.77\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"272.045\" y1=\"100.149\" x2=\"224.545\" y2=\"134.919\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"134.919\" x2=\"60\" y2=\"94.77\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"259.755\" y=\"240.814\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 m</text>\n<text class=\"dim-label\" x=\"291.835\" y=\"153.961\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">5 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(184\\) m³",
        "correct": false,
        "feedback": "Chose \\(184\\) m³. Added the areas of the three pairs of faces, \\(2 × (32 + 40 + 20) = 184\\), which is the surface area, not the volume. The volume is \\(8 × 4 × 5 = 160\\) m³.",
        "misconceptionId": "G7-VOLSA:r10-A"
      },
      {
        "text": "\\(160\\) m³",
        "correct": true,
        "feedback": "Correct. Multiply the three edges: \\(8 × 4 × 5 = 160\\) m³."
      },
      {
        "text": "\\(120\\) m³",
        "correct": false,
        "feedback": "Chose \\(120\\) m³. Multiplied the distance round the floor by the height, \\(2 × (8 + 4) × 5 = 120\\), which is the area of the four walls. The volume is \\(8 × 4 × 5 = 160\\) m³.",
        "misconceptionId": "G7-AREAPERIM:r10-C"
      },
      {
        "text": "\\(37\\) m³",
        "correct": false,
        "feedback": "Chose \\(37\\) m³. Multiplied two edges and added the third, \\(8 × 4 + 5 = 37\\), but all three edges are multiplied: \\(8 × 4 × 5 = 160\\) m³.",
        "misconceptionId": "G7-SOLIDPARTS:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the volume of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLSA:r10-A",
        "description": "Chose \\(184\\) m³",
        "rootCause": "Volume and Surface Area Confused — Added the areas of the three pairs of faces, \\(2 × (32 + 40 + 20) = 184\\), which is the surface area, not the volume.",
        "remediation": "The volume is \\(8 × 4 × 5 = 160\\) m³."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r10-C",
        "description": "Chose \\(120\\) m³",
        "rootCause": "Area and Perimeter Confused — Multiplied the distance round the floor by the height, \\(2 × (8 + 4) × 5 = 120\\), which is the area of the four walls.",
        "remediation": "The volume is \\(8 × 4 × 5 = 160\\) m³."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:r10-D",
        "description": "Chose \\(37\\) m³",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Multiplied two edges and added the third, \\(8 × 4 + 5 = 37\\), but all three edges are multiplied: \\(8 × 4 × 5 = 160\\) m³.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "\\(A = (a + b) ÷ 2 × h\\). Parallel sides \\(5\\) cm, \\(11\\) cm, \\(h = 4\\) cm, slant side \\(5\\) cm. Find the area.",
    "options": [
      {
        "text": "\\(64\\) cm²",
        "correct": false,
        "feedback": "Chose \\(64\\) cm². Added the parallel sides and multiplied by the height without halving (\\(5 + 11 = 16\\), \\(16 × 4 = 64\\)); halve the sum first, \\(16 ÷ 2 = 8\\), then \\(8 × 4 = 32\\).",
        "misconceptionId": "G7-TRIHALF:r11-A"
      },
      {
        "text": "\\(55\\) cm²",
        "correct": false,
        "feedback": "Chose \\(55\\) cm². Multiplied the two parallel sides \\((5 × 11 = 55)\\) and never used the height; the area is the average \\((5 + 11) ÷ 2 = 8\\) times the height \\(4\\), which is \\(32\\).",
        "misconceptionId": "G7-VOLLAYER:r11-B"
      },
      {
        "text": "\\(40\\) cm²",
        "correct": false,
        "feedback": "Chose \\(40\\) cm². Multiplied the average of the parallel sides by the slant side \\(5\\) cm \\((8 × 5 = 40)\\); the height is \\(4\\) cm, so \\(8 × 4 = 32\\).",
        "misconceptionId": "G7-SLANT:r11-C"
      },
      {
        "text": "\\(32\\) cm²",
        "correct": true,
        "feedback": "Correct. \\((5 + 11) ÷ 2 = 8\\), then \\(8 × 4 = 32\\) cm², using the height \\(4\\) cm and not the slant side."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r11-A",
        "description": "Chose \\(64\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving (\\(5 + 11 = 16\\), \\(16 × 4 = 64\\)); halve the sum first, \\(16 ÷ 2 = 8\\), then \\(8 × 4 = 32\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-VOLLAYER:r11-B",
        "description": "Chose \\(55\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the two parallel sides \\((5 × 11 = 55)\\) and never used the height; the area is the average \\((5 + 11) ÷ 2 = 8\\) times the height \\(4\\), which is \\(32\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-SLANT:r11-C",
        "description": "Chose \\(40\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the average of the parallel sides by the slant side \\(5\\) cm \\((8 × 5 = 40)\\); the height is \\(4\\) cm, so \\(8 × 4 = 32\\).",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A cube-shaped box has no lid. Edge \\(12\\) cm. Find its outside area.",
    "options": [
      {
        "text": "\\(720\\) cm²",
        "correct": true,
        "feedback": "Correct. One face is \\(12 × 12 = 144\\) cm² and with no lid there are \\(5\\) faces, so \\(5 × 144 = 720\\) cm²."
      },
      {
        "text": "\\(576\\) cm²",
        "correct": false,
        "feedback": "Chose \\(576\\) cm². Counted four faces, \\(4 × 144 = 576\\) cm², the walls round the box but not the base; the open box has \\(5\\) faces, so \\(5 × 144 = 720\\) cm².",
        "misconceptionId": "G7-FACECOUNT:r12-B"
      },
      {
        "text": "\\(864\\) cm²",
        "correct": false,
        "feedback": "Chose \\(864\\) cm². Counted all six faces, \\(6 × 144 = 864\\) cm², including the lid that is not there; with no lid there are \\(5\\) faces, so \\(5 × 144 = 720\\) cm².",
        "misconceptionId": "G7-VOLSA:r12-C"
      },
      {
        "text": "\\(1728\\) cm²",
        "correct": false,
        "feedback": "Chose \\(1728\\) cm². Multiplied the edge three times, \\(12 × 12 × 12 = 1728\\), which is the volume; the outside is \\(5\\) faces of \\(144\\) cm², so \\(5 × 144 = 720\\) cm².",
        "misconceptionId": "G7-VOLSA:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the surface area of a cube; here the box has no lid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:r12-B",
        "description": "Chose \\(576\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted four faces, \\(4 × 144 = 576\\) cm², the walls round the box but not the base; the open box has \\(5\\) faces, so \\(5 × 144 = 720\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-VOLSA:r12-C",
        "description": "Chose \\(864\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Counted all six faces, \\(6 × 144 = 864\\) cm², including the lid that is not there; with no lid there are \\(5\\) faces, so \\(5 × 144 = 720\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G7-VOLSA:r12-D",
        "description": "Chose \\(1728\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Multiplied the edge three times, \\(12 × 12 × 12 = 1728\\), which is the volume; the outside is \\(5\\) faces of \\(144\\) cm², so \\(5 × 144 = 720\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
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
  title: "Area, Volume and Surface Area — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Perimeter and area of rectilinear shapes and paths, triangles, parallelograms and rhombi, trapezium and compound areas, units of area and distance, volume, and surface area — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: the area and perimeter of rectangular shapes and paths, triangles, parallelograms and rhombi, trapezia and compound shapes, units of area and distance, volume, and surface area. Write your working on paper before you choose. In this chapter points, corners and shapes are named with capital letters, a length is written with its unit (cm, m, km, miles), an area with cm², m² or ha, a volume with cm³ or m³, and the letter x stands for a number. Where a question writes h, b, l, a, A or V, they stand for a height, a base or breadth, a length, a parallel side, an area and a volume, and ∥ means parallel. Where a formula or a conversion is needed, the question gives it. Some questions show a picture of a shape or a solid. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
