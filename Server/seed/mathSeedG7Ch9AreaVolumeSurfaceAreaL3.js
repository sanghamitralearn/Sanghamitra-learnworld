// Area, Volume and Surface Area — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-area-volume-surface-area-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch9AreaVolumeSurfaceAreaL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-9-area-volume-surface-area";
const CHAPTER_NAME = "Area, Volume and Surface Area";
const LEVEL = 3;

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
    "question": "\\(1\\) ft = \\(12\\) in. A mat is a square of side \\(5\\) ft. Perimeter in inches?",
    "options": [
      {
        "text": "\\(20\\) in",
        "correct": false,
        "feedback": "Chose \\(20\\) in. Added the four sides in feet \\((5 + 5 + 5 + 5 = 20)\\) and wrote the number as inches without converting; \\(20\\) ft is \\(20 × 12 = 240\\) in.",
        "misconceptionId": "G7-FACECOUNT:w1-A"
      },
      {
        "text": "\\(60\\) in",
        "correct": false,
        "feedback": "Chose \\(60\\) in. Changed one side to inches \\((5 × 12 = 60)\\) and did not add the four sides; the perimeter is \\(4 × 60 = 240\\) in.",
        "misconceptionId": "G7-AREAPERIM:w1-B"
      },
      {
        "text": "\\(240\\) in",
        "correct": true,
        "feedback": "Correct. A side is \\(5 × 12 = 60\\) in, so the perimeter is \\(4 × 60 = 240\\) in."
      },
      {
        "text": "\\(180\\) in",
        "correct": false,
        "feedback": "Chose \\(180\\) in. Added three sides of \\(60\\) in \\((60 + 60 + 60 = 180)\\) and left out the fourth; four sides give \\(4 × 60 = 240\\) in.",
        "misconceptionId": "G7-AREAPERIM:w1-D"
      }
    ],
    "retryHint": "Change one side from feet to inches first, then add up the four equal sides.",
    "backward": "No Stage 7 source covers the perimeter of a rectilinear shape, and area against perimeter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:w1-A",
        "description": "Chose \\(20\\) in",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the four sides in feet \\((5 + 5 + 5 + 5 = 20)\\) and wrote the number as inches without converting; \\(20\\) ft is \\(20 × 12 = 240\\) in.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w1-B",
        "description": "Chose \\(60\\) in",
        "rootCause": "Area and Perimeter Confused — Changed one side to inches \\((5 × 12 = 60)\\) and did not add the four sides; the perimeter is \\(4 × 60 = 240\\) in.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w1-D",
        "description": "Chose \\(180\\) in",
        "rootCause": "Area and Perimeter Confused — Added three sides of \\(60\\) in \\((60 + 60 + 60 = 180)\\) and left out the fourth; four sides give \\(4 × 60 = 240\\) in.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A cyclist rides \\(10\\) miles, then \\(8\\) km. \\(1\\) mile = \\(1.6\\) km. Total in km?",
    "options": [
      {
        "text": "\\(18\\) km",
        "correct": false,
        "feedback": "Chose \\(18\\) km. Added \\(10\\) and \\(8\\) without changing the miles to km \\((10 + 8 = 18)\\); \\(10\\) miles is \\(10 × 1.6 = 16\\) km, so \\(16 + 8 = 24\\).",
        "misconceptionId": "G7-HAUNIT:w2-A"
      },
      {
        "text": "\\(15\\) km",
        "correct": false,
        "feedback": "Chose \\(15\\) km. Changed the \\(8\\) km to \\(5\\) miles and added \\(10 + 5 = 15\\), then called it km; in km the total is \\(16 + 8 = 24\\).",
        "misconceptionId": "G7-HAUNIT:w2-B"
      },
      {
        "text": "\\(16\\) km",
        "correct": false,
        "feedback": "Chose \\(16\\) km. Converted the \\(10\\) miles \\((10 × 1.6 = 16)\\) and left out the \\(8\\) km leg; both legs count, so \\(16 + 8 = 24\\).",
        "misconceptionId": "G7-HAUNIT:w2-C"
      },
      {
        "text": "\\(24\\) km",
        "correct": true,
        "feedback": "Correct. \\(10\\) miles is \\(10 × 1.6 = 16\\) km, and \\(16 + 8 = 24\\) km."
      }
    ],
    "retryHint": "Change the miles to km using the stated factor first, then add the other leg.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:w2-A",
        "description": "Chose \\(18\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Added \\(10\\) and \\(8\\) without changing the miles to km \\((10 + 8 = 18)\\); \\(10\\) miles is \\(10 × 1.6 = 16\\) km, so \\(16 + 8 = 24\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:w2-B",
        "description": "Chose \\(15\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Changed the \\(8\\) km to \\(5\\) miles and added \\(10 + 5 = 15\\), then called it km; in km the total is \\(16 + 8 = 24\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:w2-C",
        "description": "Chose \\(16\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Converted the \\(10\\) miles \\((10 × 1.6 = 16)\\) and left out the \\(8\\) km leg; both legs count, so \\(16 + 8 = 24\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Parallelogram: base \\(15\\) m, area \\(90\\) m², slant side \\(10\\) m. Find the height.",
    "options": [
      {
        "text": "\\(6\\) m",
        "correct": true,
        "feedback": "Correct. Area is base times height, so the height is \\(90 ÷ 15 = 6\\) m."
      },
      {
        "text": "\\(3\\) m",
        "correct": false,
        "feedback": "Chose \\(3\\) m. Halved as for a triangle, \\(90 ÷ 15 ÷ 2 = 3\\) m. A parallelogram's area is the whole base times height: \\(90 ÷ 15 = 6\\) m.",
        "misconceptionId": "G7-TRIHALF:w3-B"
      },
      {
        "text": "\\(9\\) m",
        "correct": false,
        "feedback": "Chose \\(9\\) m. Divided the area by the slant side, \\(90 ÷ 10 = 9\\) m. The area is base times height, so divide by the base \\(15\\) m: \\(90 ÷ 15 = 6\\) m.",
        "misconceptionId": "G7-SLANT:w3-C"
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. Gave the slant side as the height. The slant side is not the height; divide the area by the base: \\(90 ÷ 15 = 6\\) m.",
        "misconceptionId": "G7-SLANT:w3-D"
      }
    ],
    "retryHint": "Area is base times height, so divide the area by the base, not by a slant side.",
    "backward": "No Stage 7 source covers a parallelogram's height found from its area; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:w3-B",
        "description": "Chose \\(3\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved as for a triangle, \\(90 ÷ 15 ÷ 2 = 3\\) m.",
        "remediation": "A parallelogram's area is the whole base times height: \\(90 ÷ 15 = 6\\) m."
      },
      {
        "misconceptionId": "G7-SLANT:w3-C",
        "description": "Chose \\(9\\) m",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Divided the area by the slant side, \\(90 ÷ 10 = 9\\) m.",
        "remediation": "The area is base times height, so divide by the base \\(15\\) m: \\(90 ÷ 15 = 6\\) m."
      },
      {
        "misconceptionId": "G7-SLANT:w3-D",
        "description": "Chose \\(10\\) m",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Gave the slant side as the height.",
        "remediation": "The slant side is not the height; divide the area by the base: \\(90 ÷ 15 = 6\\) m."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "A pool has floor area \\(36\\) m² and water \\(4\\) m deep. Find the volume of water.",
    "options": [
      {
        "text": "\\(40\\) m³",
        "correct": false,
        "feedback": "Chose \\(40\\) m³. Added the floor area and the depth, \\(36 + 4 = 40\\), but layers are counted by multiplying: \\(36 × 4 = 144\\) m³.",
        "misconceptionId": "G7-VOLLAYER:w4-A"
      },
      {
        "text": "\\(144\\) m³",
        "correct": true,
        "feedback": "Correct. Four layers of \\(1\\) m, each holding \\(36\\) m³, give \\(36 × 4 = 144\\) m³."
      },
      {
        "text": "\\(9\\) m³",
        "correct": false,
        "feedback": "Chose \\(9\\) m³. Divided the floor area by the depth, \\(36 ÷ 4 = 9\\), but the layers are counted by multiplying: \\(36 × 4 = 144\\) m³.",
        "misconceptionId": "G7-VOLLAYER:w4-C"
      },
      {
        "text": "\\(32\\) m³",
        "correct": false,
        "feedback": "Chose \\(32\\) m³. Subtracted the depth from the floor area, \\(36 − 4 = 32\\), which mixes an area with a length. Multiply them: \\(36 × 4 = 144\\) m³.",
        "misconceptionId": "G7-VOLLAYER:w4-D"
      }
    ],
    "retryHint": "Think of \\(4\\) layers, each \\(1\\) m deep, over the whole floor.",
    "backward": "No Stage 7 source covers volume as layers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:w4-A",
        "description": "Chose \\(40\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the floor area and the depth, \\(36 + 4 = 40\\), but layers are counted by multiplying: \\(36 × 4 = 144\\) m³.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w4-C",
        "description": "Chose \\(9\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the floor area by the depth, \\(36 ÷ 4 = 9\\), but the layers are counted by multiplying: \\(36 × 4 = 144\\) m³.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w4-D",
        "description": "Chose \\(32\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Subtracted the depth from the floor area, \\(36 − 4 = 32\\), which mixes an area with a length.",
        "remediation": "Multiply them: \\(36 × 4 = 144\\) m³."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "A plot is a trapezium, AB ∥ DC, \\(DC = 11\\) m, \\(h = 8\\) m, \\(A = 152\\) m². Find AB.",
    "options": [
      {
        "text": "\\(38\\) m",
        "correct": false,
        "feedback": "Chose \\(38\\) m. Doubled the average of the sides to get their sum \\((19 × 2 = 38)\\) and gave that as AB; AB is the sum less DC, \\(38 − 11 = 27\\).",
        "misconceptionId": "G7-TRAPBACK:w5-A"
      },
      {
        "text": "\\(19\\) m",
        "correct": false,
        "feedback": "Chose \\(19\\) m. Divided the area by the height \\((152 ÷ 8 = 19)\\), which is the average of the parallel sides, and gave it as AB; the sum is \\(2 × 19 = 38\\), so \\(AB = 38 − 11 = 27\\).",
        "misconceptionId": "G7-VOLLAYER:w5-B"
      },
      {
        "text": "\\(27\\) m",
        "correct": true,
        "feedback": "Correct. The area \\(152\\) divided by the height \\(8\\) gives the average, \\(152 ÷ 8 = 19\\); the sum is \\(2 × 19 = 38\\), and \\(AB = 38 − 11 = 27\\) m."
      },
      {
        "text": "\\(49\\) m",
        "correct": false,
        "feedback": "Chose \\(49\\) m. Added DC to the sum of the parallel sides \\((38 + 11 = 49)\\) instead of taking it away; \\(AB = 38 − 11 = 27\\).",
        "misconceptionId": "G7-OPSWAP:w5-D"
      }
    ],
    "retryHint": "Double the area and divide by the height to get the sum of the two parallel sides, then take away the side you know.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRAPBACK:w5-A",
        "description": "Chose \\(38\\) m",
        "rootCause": "Parallel Sides Total Not Recovered (Trapezium Area) — Doubled the average of the sides to get their sum \\((19 × 2 = 38)\\) and gave that as AB; AB is the sum less DC, \\(38 − 11 = 27\\).",
        "remediation": "Area ÷ height gives the average of the parallel sides; double it for their sum, then take away the known side."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w5-B",
        "description": "Chose \\(19\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the area by the height \\((152 ÷ 8 = 19)\\), which is the average of the parallel sides, and gave it as AB; the sum is \\(2 × 19 = 38\\), so \\(AB = 38 − 11 = 27\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-D",
        "description": "Chose \\(49\\) m",
        "rootCause": "Wrong Operation Substituted — Added DC to the sum of the parallel sides \\((38 + 11 = 49)\\) instead of taking it away; \\(AB = 38 − 11 = 27\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A cuboid has pairs of faces of \\(20\\) cm², \\(12\\) cm² and \\(15\\) cm². Find its surface area.",
    "options": [
      {
        "text": "\\(47\\) cm²",
        "correct": false,
        "feedback": "Chose \\(47\\) cm². Added the three faces, \\(20 + 12 + 15 = 47\\) cm², and did not count the matching face of each pair; doubling gives \\(2 × 47 = 94\\) cm².",
        "misconceptionId": "G7-FACECOUNT:w6-A"
      },
      {
        "text": "\\(64\\) cm²",
        "correct": false,
        "feedback": "Chose \\(64\\) cm². Doubled two of the pairs, \\(2 × (20 + 12) = 64\\) cm², and left out the pair of \\(15\\) cm² faces; all three pairs count, so \\(2 × 47 = 94\\) cm².",
        "misconceptionId": "G7-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(188\\) cm²",
        "correct": false,
        "feedback": "Chose \\(188\\) cm². Doubled the total twice, \\(4 × 47 = 188\\) cm²; each pair is already counted by one doubling, so the total is \\(2 × 47 = 94\\) cm².",
        "misconceptionId": "G7-FACECOUNT:w6-C"
      },
      {
        "text": "\\(94\\) cm²",
        "correct": true,
        "feedback": "Correct. Each pair is counted twice, so the total is \\(2 × (20 + 12 + 15) = 2 × 47 = 94\\) cm²."
      }
    ],
    "retryHint": "Add the three face areas first, then count each pair twice.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:w6-A",
        "description": "Chose \\(47\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the three faces, \\(20 + 12 + 15 = 47\\) cm², and did not count the matching face of each pair; doubling gives \\(2 × 47 = 94\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w6-B",
        "description": "Chose \\(64\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled two of the pairs, \\(2 × (20 + 12) = 64\\) cm², and left out the pair of \\(15\\) cm² faces; all three pairs count, so \\(2 × 47 = 94\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-FACECOUNT:w6-C",
        "description": "Chose \\(188\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Doubled the total twice, \\(4 × 47 = 188\\) cm²; each pair is already counted by one doubling, so the total is \\(2 × 47 = 94\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "A window pane is a trapezium, AB ∥ DC, \\(AB = 28\\) cm, \\(h = 5\\) cm, \\(A = 125\\) cm². Find DC.",
    "options": [
      {
        "text": "\\(22\\) cm",
        "correct": true,
        "feedback": "Correct. The area \\(125\\) divided by the height \\(5\\) gives the average, \\(125 ÷ 5 = 25\\); the sum is \\(2 × 25 = 50\\), and \\(DC = 50 − 28 = 22\\) cm."
      },
      {
        "text": "\\(50\\) cm",
        "correct": false,
        "feedback": "Chose \\(50\\) cm. Doubled the average of the sides to get their sum \\((25 × 2 = 50)\\) and gave that as DC; DC is the sum less AB, \\(50 − 28 = 22\\).",
        "misconceptionId": "G7-TRAPBACK:w7-B"
      },
      {
        "text": "\\(25\\) cm",
        "correct": false,
        "feedback": "Chose \\(25\\) cm. Divided the area by the height \\((125 ÷ 5 = 25)\\), which is the average of the parallel sides, and gave it as DC; the sum is \\(2 × 25 = 50\\), so \\(DC = 50 − 28 = 22\\).",
        "misconceptionId": "G7-VOLLAYER:w7-C"
      },
      {
        "text": "\\(78\\) cm",
        "correct": false,
        "feedback": "Chose \\(78\\) cm. Added AB to the sum of the parallel sides \\((50 + 28 = 78)\\) instead of taking it away; \\(DC = 50 − 28 = 22\\).",
        "misconceptionId": "G7-OPSWAP:w7-D"
      }
    ],
    "retryHint": "Work out the sum of the two parallel sides from the area and the height, then take away the side you know.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRAPBACK:w7-B",
        "description": "Chose \\(50\\) cm",
        "rootCause": "Parallel Sides Total Not Recovered (Trapezium Area) — Doubled the average of the sides to get their sum \\((25 × 2 = 50)\\) and gave that as DC; DC is the sum less AB, \\(50 − 28 = 22\\).",
        "remediation": "Area ÷ height gives the average of the parallel sides; double it for their sum, then take away the known side."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w7-C",
        "description": "Chose \\(25\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the area by the height \\((125 ÷ 5 = 25)\\), which is the average of the parallel sides, and gave it as DC; the sum is \\(2 × 25 = 50\\), so \\(DC = 50 − 28 = 22\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-OPSWAP:w7-D",
        "description": "Chose \\(78\\) cm",
        "rootCause": "Wrong Operation Substituted — Added AB to the sum of the parallel sides \\((50 + 28 = 78)\\) instead of taking it away; \\(DC = 50 − 28 = 22\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A closed box has outer area \\(194\\) cm². Remove its \\(30\\) cm² lid. New outer area?",
    "options": [
      {
        "text": "\\(134\\) cm²",
        "correct": false,
        "feedback": "Chose \\(134\\) cm². Took away both the lid and the base, \\(194 − 30 − 30 = 134\\) cm²; only the lid is removed, so \\(194 − 30 = 164\\) cm².",
        "misconceptionId": "G7-COMPOUND:w8-A"
      },
      {
        "text": "\\(164\\) cm²",
        "correct": true,
        "feedback": "Correct. The open box has one face fewer, the lid, so its surface is \\(194 − 30 = 164\\) cm²."
      },
      {
        "text": "\\(224\\) cm²",
        "correct": false,
        "feedback": "Chose \\(224\\) cm². Added the lid, \\(194 + 30 = 224\\) cm², instead of removing it; taking it away gives \\(194 − 30 = 164\\) cm².",
        "misconceptionId": "G7-FACECOUNT:w8-C"
      },
      {
        "text": "\\(194\\) cm²",
        "correct": false,
        "feedback": "Chose \\(194\\) cm². Gave back the closed box's area; the lid's \\(30\\) cm² is no longer on the surface, so \\(194 − 30 = 164\\) cm².",
        "misconceptionId": "G7-FACECOUNT:w8-D"
      }
    ],
    "retryHint": "Think about which face is gone and what that does to the total.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPOUND:w8-A",
        "description": "Chose \\(134\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away both the lid and the base, \\(194 − 30 − 30 = 134\\) cm²; only the lid is removed, so \\(194 − 30 = 164\\) cm².",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G7-FACECOUNT:w8-C",
        "description": "Chose \\(224\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the lid, \\(194 + 30 = 224\\) cm², instead of removing it; taking it away gives \\(194 − 30 = 164\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:w8-D",
        "description": "Chose \\(194\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Gave back the closed box's area; the lid's \\(30\\) cm² is no longer on the surface, so \\(194 − 30 = 164\\) cm².",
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
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "The path outside the garden is paved at ₹\\(30\\) per m². Find the cost.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512.0 434.0\" width=\"512.0\" height=\"434.0\" role=\"img\" aria-label=\"A rectangular garden 10 m by 7 m with a path 2 m wide all the way around it.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangular garden 10 m by 7 m with a path 2 m wide all the way around it.</title>\n<path class=\"shade\" d=\"M 74.0 360.0 L 438.0 360.0 L 438.0 74.0 L 74.0 74.0 L 74.0 360.0 Z M 126.0 308.0 L 386.0 308.0 L 386.0 126.0 L 126.0 126.0 L 126.0 308.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 360.0 L 438.0 360.0 L 438.0 74.0 L 74.0 74.0 L 74.0 360.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"inner\" d=\"M 126.0 308.0 L 386.0 308.0 L 386.0 126.0 L 126.0 126.0 L 126.0 308.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"none\"/>\n<line class=\"dim\" x1=\"126.0\" y1=\"334.0\" x2=\"386.0\" y2=\"334.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"126.0\" y1=\"330.0\" x2=\"126.0\" y2=\"338.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"386.0\" y1=\"330.0\" x2=\"386.0\" y2=\"338.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"256.0\" y=\"350.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 m</text>\n<line class=\"dim\" x1=\"100.0\" y1=\"308.0\" x2=\"100.0\" y2=\"126.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"96.0\" y1=\"308.0\" x2=\"104.0\" y2=\"308.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"96.0\" y1=\"126.0\" x2=\"104.0\" y2=\"126.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"100.0\" y=\"221.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7 m</text>\n<line class=\"dim\" x1=\"74.0\" y1=\"48.0\" x2=\"126.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"44.0\" x2=\"74.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"126.0\" y1=\"44.0\" x2=\"126.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"100.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2 m</text>\n</svg></div>",
    "options": [
      {
        "text": "₹\\(4620\\)",
        "correct": false,
        "feedback": "Chose ₹\\(4620\\). Priced the whole outer rectangle (\\(14 × 11 = 154\\) m², and \\(154 × 30 = 4620\\)) without taking away the garden; the path is \\(154 − 70 = 84\\) m², which costs \\(84 × 30 =\\) ₹\\(2520\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-A"
      },
      {
        "text": "₹\\(2520\\)",
        "correct": true,
        "feedback": "Correct. The outer rectangle is \\((10 + 4) × (7 + 4) = 14 × 11 = 154\\) m², so the path is \\(154 − 70 = 84\\) m², and \\(84 × 30 =\\) ₹\\(2520\\)."
      },
      {
        "text": "₹\\(2040\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2040\\). Multiplied the distance round the garden \\((10 + 7 + 10 + 7 = 34)\\) by the path width \\(2\\) to get \\(68\\) m², which misses the four \\(2\\) m by \\(2\\) m corners \\((4 × 4 = 16)\\); the path is \\(68 + 16 = 84\\) m², and \\(84 × 30 =\\) ₹\\(2520\\).",
        "misconceptionId": "G7-AREAPERIM:d1-C"
      },
      {
        "text": "₹\\(1140\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1140\\). Added the path width once to each side of the garden (\\(12 × 9 = 108\\), then \\(108 − 70 = 38\\) m², and \\(38 × 30 = 1140\\)); the path lies on both sides, so the path is \\(154 − 70 = 84\\) m² and costs ₹\\(2520\\).",
        "misconceptionId": "G7-BASEHEIGHT:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the area of a rectangular path and its cost.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d1-A",
        "description": "Chose ₹\\(4620\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Priced the whole outer rectangle (\\(14 × 11 = 154\\) m², and \\(154 × 30 = 4620\\)) without taking away the garden; the path is \\(154 − 70 = 84\\) m², which costs \\(84 × 30 =\\) ₹\\(2520\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d1-C",
        "description": "Chose ₹\\(2040\\)",
        "rootCause": "Area and Perimeter Confused — Multiplied the distance round the garden \\((10 + 7 + 10 + 7 = 34)\\) by the path width \\(2\\) to get \\(68\\) m², which misses the four \\(2\\) m by \\(2\\) m corners \\((4 × 4 = 16)\\); the path is \\(68 + 16 = 84\\) m², and \\(84 × 30 =\\) ₹\\(2520\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d1-D",
        "description": "Chose ₹\\(1140\\)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Added the path width once to each side of the garden (\\(12 × 9 = 108\\), then \\(108 − 70 = 38\\) m², and \\(38 × 30 = 1140\\)); the path lies on both sides, so the path is \\(154 − 70 = 84\\) m² and costs ₹\\(2520\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "\\(10\\) plots of \\(25\\) m by \\(40\\) m, \\(20\\) plots of \\(20\\) m by \\(25\\) m. Total in ha?",
    "options": [
      {
        "text": "\\(2\\) ha",
        "correct": true,
        "feedback": "Correct. \\(25 × 40 = 1000\\) m², so \\(10\\) plots are \\(10 × 1000 = 10000\\) m²; \\(20 × 25 = 500\\) m², so \\(20\\) plots are \\(20 × 500 = 10000\\) m²; \\(10000 + 10000 = 20000\\) m², and \\(20000 ÷ 10000 = 2\\) ha."
      },
      {
        "text": "\\(1\\) ha",
        "correct": false,
        "feedback": "Chose \\(1\\) ha. Found only the \\(10\\) larger plots (\\(10 × 1000 = 10000\\) m²) and left out the smaller ones; both kinds count, so \\(10000 + 10000 = 20000\\) m², which is \\(2\\) ha.",
        "misconceptionId": "G7-AREAUNIT:d2-B"
      },
      {
        "text": "\\(20\\) ha",
        "correct": false,
        "feedback": "Chose \\(20\\) ha. Divided \\(20000\\) by \\(1000\\), taking \\(1\\) ha as \\(1000\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(20000 ÷ 10000 = 2\\).",
        "misconceptionId": "G7-AREAUNIT:d2-C"
      },
      {
        "text": "\\(3\\) ha",
        "correct": false,
        "feedback": "Chose \\(3\\) ha. Used \\(25\\) m by \\(40\\) m for all \\(30\\) plots (\\(30 × 1000 = 30000\\) m²); the \\(20\\) smaller plots are \\(20 × 25 = 500\\) m² each, so the total is \\(20000\\) m², which is \\(2\\) ha.",
        "misconceptionId": "G7-AREAUNIT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion between m² and hectares; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:d2-B",
        "description": "Chose \\(1\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Found only the \\(10\\) larger plots (\\(10 × 1000 = 10000\\) m²) and left out the smaller ones; both kinds count, so \\(10000 + 10000 = 20000\\) m², which is \\(2\\) ha.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d2-C",
        "description": "Chose \\(20\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(20000\\) by \\(1000\\), taking \\(1\\) ha as \\(1000\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(20000 ÷ 10000 = 2\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d2-D",
        "description": "Chose \\(3\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Used \\(25\\) m by \\(40\\) m for all \\(30\\) plots (\\(30 × 1000 = 30000\\) m²); the \\(20\\) smaller plots are \\(20 × 25 = 500\\) m² each, so the total is \\(20000\\) m², which is \\(2\\) ha.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Parallelogram and triangle share base \\(14\\) m and parallels \\(600\\) cm apart. Add their areas in m².",
    "options": [
      {
        "text": "\\(168\\) m²",
        "correct": false,
        "feedback": "Chose \\(168\\) m². Treated the triangle as a second parallelogram, \\(84 + 84 = 168\\) m². The triangle on the same base and parallels is half of \\(14 × 6 = 84\\) m², which is \\(42\\) m², so the total is \\(84 + 42 = 126\\) m².",
        "misconceptionId": "G7-TRIHALF:d3-A"
      },
      {
        "text": "\\(1260\\) m²",
        "correct": false,
        "feedback": "Chose \\(1260\\) m². Read \\(600\\) cm as \\(60\\) m, so the parallelogram became \\(14 × 60 = 840\\) m² and the triangle \\(840 ÷ 2 = 420\\) m². Since \\(600\\) cm = \\(6\\) m, the areas are \\(14 × 6 = 84\\) m² and \\(42\\) m², and the total is \\(126\\) m².",
        "misconceptionId": "G7-HAUNIT:d3-B"
      },
      {
        "text": "\\(105\\) m²",
        "correct": false,
        "feedback": "Chose \\(105\\) m². Took the triangle as a quarter of the parallelogram, \\(84 ÷ 4 = 21\\) m², then \\(84 + 21 = 105\\) m². The triangle is a half: \\(84 ÷ 2 = 42\\) m², so the total is \\(84 + 42 = 126\\) m².",
        "misconceptionId": "G7-BASEHEIGHT:d3-C"
      },
      {
        "text": "\\(126\\) m²",
        "correct": true,
        "feedback": "Correct. \\(600\\) cm = \\(6\\) m, so the parallelogram is \\(14 × 6 = 84\\) m² and the triangle on the same base and parallels is \\(84 ÷ 2 = 42\\) m². The total is \\(84 + 42 = 126\\) m²."
      }
    ],
    "backward": "No Stage 7 source covers a triangle and a parallelogram on one base between the same parallels; new at Stage 8.",
    "forward": "Level 4 D19 works back from the difference of two such areas to the gap.",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d3-A",
        "description": "Chose \\(168\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Treated the triangle as a second parallelogram, \\(84 + 84 = 168\\) m².",
        "remediation": "The triangle on the same base and parallels is half of \\(14 × 6 = 84\\) m², which is \\(42\\) m², so the total is \\(84 + 42 = 126\\) m²."
      },
      {
        "misconceptionId": "G7-HAUNIT:d3-B",
        "description": "Chose \\(1260\\) m²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Read \\(600\\) cm as \\(60\\) m, so the parallelogram became \\(14 × 60 = 840\\) m² and the triangle \\(840 ÷ 2 = 420\\) m².",
        "remediation": "Since \\(600\\) cm = \\(6\\) m, the areas are \\(14 × 6 = 84\\) m² and \\(42\\) m², and the total is \\(126\\) m²."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d3-C",
        "description": "Chose \\(105\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Took the triangle as a quarter of the parallelogram, \\(84 ÷ 4 = 21\\) m², then \\(84 + 21 = 105\\) m².",
        "remediation": "The triangle is a half: \\(84 ÷ 2 = 42\\) m², so the total is \\(84 + 42 = 126\\) m²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "A prism's triangle end has base \\(16\\) cm, height \\(15\\) cm; volume \\(960\\) cm³. Find its length.",
    "options": [
      {
        "text": "\\(60\\) cm",
        "correct": false,
        "feedback": "Chose \\(60\\) cm. Divided the volume by the base only, \\(960 ÷ 16 = 60\\), which leaves the height and the half unused. The end's area is \\(\\frac{1}{2} × 16 × 15 = 120\\), so \\(960 ÷ 120 = 8\\) cm.",
        "misconceptionId": "G7-TRIHALF:d4-A"
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Used \\(16 × 15 = 240\\) as the end's area, without the half, and divided \\(960 ÷ 240 = 4\\). The end is a triangle: \\(\\frac{1}{2} × 16 × 15 = 120\\), so the length is \\(960 ÷ 120 = 8\\) cm.",
        "misconceptionId": "G7-TRIHALF:d4-B"
      },
      {
        "text": "\\(8\\) cm",
        "correct": true,
        "feedback": "Correct. The end's area is \\(\\frac{1}{2} × 16 × 15 = 120\\) cm², and the volume is area times length, so the length is \\(960 ÷ 120 = 8\\) cm."
      },
      {
        "text": "\\(64\\) cm",
        "correct": false,
        "feedback": "Chose \\(64\\) cm. Divided the volume by the height only, \\(960 ÷ 15 = 64\\), which leaves the base and the half unused. The end's area is \\(\\frac{1}{2} × 16 × 15 = 120\\), so \\(960 ÷ 120 = 8\\) cm.",
        "misconceptionId": "G7-TRIHALF:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers the volume of a triangular prism; new at Stage 8.",
    "forward": "Level 4 D10 uses the prism's volume again.",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d4-A",
        "description": "Chose \\(60\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the volume by the base only, \\(960 ÷ 16 = 60\\), which leaves the height and the half unused.",
        "remediation": "The end's area is \\(\\frac{1}{2} × 16 × 15 = 120\\), so \\(960 ÷ 120 = 8\\) cm."
      },
      {
        "misconceptionId": "G7-TRIHALF:d4-B",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Used \\(16 × 15 = 240\\) as the end's area, without the half, and divided \\(960 ÷ 240 = 4\\).",
        "remediation": "The end is a triangle: \\(\\frac{1}{2} × 16 × 15 = 120\\), so the length is \\(960 ÷ 120 = 8\\) cm."
      },
      {
        "misconceptionId": "G7-TRIHALF:d4-D",
        "description": "Chose \\(64\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the volume by the height only, \\(960 ÷ 15 = 64\\), which leaves the base and the half unused.",
        "remediation": "The end's area is \\(\\frac{1}{2} × 16 × 15 = 120\\), so \\(960 ÷ 120 = 8\\) cm."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "Tara cuts a triangle, base \\(6\\) cm and height \\(5\\) cm, from a trapezium card with parallel sides \\(14\\) cm, \\(22\\) cm and \\(h = 9\\) cm. Find the area left.",
    "options": [
      {
        "text": "\\(309\\) cm²",
        "correct": false,
        "feedback": "Chose \\(309\\) cm². Added the parallel sides and multiplied by the height without halving (\\(14 + 22 = 36\\), \\(36 × 9 = 324\\)), then took off the triangle \\((324 − 15 = 309)\\); halve the sum first, \\(36 ÷ 2 = 18\\), \\(18 × 9 = 162\\), and \\(162 − 15 = 147\\).",
        "misconceptionId": "G7-TRIHALF:d5-A"
      },
      {
        "text": "\\(132\\) cm²",
        "correct": false,
        "feedback": "Chose \\(132\\) cm². Took the triangle as base times height without halving \\((6 × 5 = 30)\\) and subtracted it from the card \\((162 − 30 = 132)\\); the triangle is \\(30 ÷ 2 = 15\\), so \\(162 − 15 = 147\\).",
        "misconceptionId": "G7-TRIHALF:d5-B"
      },
      {
        "text": "\\(147\\) cm²",
        "correct": true,
        "feedback": "Correct. The card is \\((14 + 22) ÷ 2 × 9 = 18 × 9 = 162\\) cm², the triangle is \\(6 × 5 ÷ 2 = 15\\) cm², and \\(162 − 15 = 147\\) cm²."
      },
      {
        "text": "\\(183\\) cm²",
        "correct": false,
        "feedback": "Chose \\(183\\) cm². Used only the longer parallel side as the base of the card (\\(22 × 9 = 198\\), \\(198 − 15 = 183\\)); the base is the average \\((14 + 22) ÷ 2 = 18\\), so \\(18 × 9 = 162\\) and \\(162 − 15 = 147\\).",
        "misconceptionId": "G7-PERIMEXPR:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers the area of a shape with a triangle cut out; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d5-A",
        "description": "Chose \\(309\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving (\\(14 + 22 = 36\\), \\(36 × 9 = 324\\)), then took off the triangle \\((324 − 15 = 309)\\); halve the sum first, \\(36 ÷ 2 = 18\\), \\(18 × 9 = 162\\), and \\(162 − 15 = 147\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-TRIHALF:d5-B",
        "description": "Chose \\(132\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the triangle as base times height without halving \\((6 × 5 = 30)\\) and subtracted it from the card \\((162 − 30 = 132)\\); the triangle is \\(30 ÷ 2 = 15\\), so \\(162 − 15 = 147\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d5-D",
        "description": "Chose \\(183\\) cm²",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Used only the longer parallel side as the base of the card (\\(22 × 9 = 198\\), \\(198 − 15 = 183\\)); the base is the average \\((14 + 22) ÷ 2 = 18\\), so \\(18 × 9 = 162\\) and \\(162 − 15 = 147\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "Each triangle has height \\(4\\) cm. Find the surface area of the solid this net makes.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 681.38 856\" width=\"681.38\" height=\"856\" role=\"img\" aria-label=\"A flat net made of 3 rectangles side by side in one row, all the same height, with a triangle joined to the top of the first rectangle and a triangle joined to its bottom. The top edge of the first rectangle from the left is labelled 6 cm. The top edge of the second rectangle from the left is labelled 5 cm. The top edge of the third rectangle from the left is labelled 5 cm. The left edge of the first rectangle from the left is labelled 15 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A flat net made of 3 rectangles side by side in one row, all the same height, with a triangle joined to the top of the first rectangle and a triangle joined to its bottom. The top edge of the first rectangle from the left is labelled 6 cm. The top edge of the second rectangle from the left is labelled 5 cm. The top edge of the third rectangle from the left is labelled 5 cm. The left edge of the first rectangle from the left is labelled 15 cm.</title>\n<polygon class=\"face\" points=\"109.38,188 301.38,188 301.38,668 109.38,668\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"301.38,188 461.38,188 461.38,668 301.38,668\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"461.38,188 621.38,188 621.38,668 461.38,668\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"109.38,188 301.38,188 205.38,60\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"109.38,668 301.38,668 205.38,796\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"dim-label\" x=\"205.38\" y=\"198.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">6 cm</text>\n<text class=\"dim-label\" x=\"381.38\" y=\"173.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">5 cm</text>\n<text class=\"dim-label\" x=\"541.38\" y=\"173.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">5 cm</text>\n<text class=\"dim-label\" x=\"80.19\" y=\"428\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">15 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(264\\) cm²",
        "correct": true,
        "feedback": "Correct. The three rectangles are \\((6 + 5 + 5) × 15 = 16 × 15 = 240\\) cm² and the two triangles are \\(2 × (\\frac{1}{2} × 6 × 4) = 24\\) cm², so \\(240 + 24 = 264\\) cm²."
      },
      {
        "text": "\\(174\\) cm²",
        "correct": false,
        "feedback": "Chose \\(174\\) cm². Added the two \\(5\\) cm wide rectangles and the triangles, \\(2 × 75 + 24 = 174\\) cm², and left out the \\(6\\) cm wide rectangle of \\(6 × 15 = 90\\) cm²; all three rectangles count, so \\(90 + 150 + 24 = 264\\) cm².",
        "misconceptionId": "G7-PRISMENDS:d6-B"
      },
      {
        "text": "\\(288\\) cm²",
        "correct": false,
        "feedback": "Chose \\(288\\) cm². Found each triangle as \\(6 × 4 = 24\\) cm² without the half, so \\(240 + 2 × 24 = 288\\) cm²; a triangle is half of that, \\(\\frac{1}{2} × 6 × 4 = 12\\) cm², so the total is \\(240 + 24 = 264\\) cm².",
        "misconceptionId": "G7-TRIHALF:d6-C"
      },
      {
        "text": "\\(294\\) cm²",
        "correct": false,
        "feedback": "Chose \\(294\\) cm². Took all three rectangles as \\(6\\) cm wide, \\(3 × (6 × 15) = 270\\) cm², so \\(270 + 24 = 294\\) cm²; the two sloping ones are \\(5\\) cm wide, so the rectangles are \\((6 + 5 + 5) × 15 = 240\\) and the total is \\(264\\) cm².",
        "misconceptionId": "G7-PRISMENDS:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers the surface area of a prism from its net; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRISMENDS:d6-B",
        "description": "Chose \\(174\\) cm²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Added the two \\(5\\) cm wide rectangles and the triangles, \\(2 × 75 + 24 = 174\\) cm², and left out the \\(6\\) cm wide rectangle of \\(6 × 15 = 90\\) cm²; all three rectangles count, so \\(90 + 150 + 24 = 264\\) cm².",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      },
      {
        "misconceptionId": "G7-TRIHALF:d6-C",
        "description": "Chose \\(288\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found each triangle as \\(6 × 4 = 24\\) cm² without the half, so \\(240 + 2 × 24 = 288\\) cm²; a triangle is half of that, \\(\\frac{1}{2} × 6 × 4 = 12\\) cm², so the total is \\(240 + 24 = 264\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-PRISMENDS:d6-D",
        "description": "Chose \\(294\\) cm²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Took all three rectangles as \\(6\\) cm wide, \\(3 × (6 × 15) = 270\\) cm², so \\(270 + 24 = 294\\) cm²; the two sloping ones are \\(5\\) cm wide, so the rectangles are \\((6 + 5 + 5) × 15 = 240\\) and the total is \\(264\\) cm².",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "A square and a rectangle \\(35\\) m long each have perimeter \\(80\\) m. Find the area difference.",
    "options": [
      {
        "text": "\\(400\\) m²",
        "correct": false,
        "feedback": "Chose \\(400\\) m². Found the square's area only (\\(80 ÷ 4 = 20\\) and \\(20 × 20 = 400\\)) and stopped; the rectangle's width is \\(80 ÷ 2 − 35 = 5\\) m, so its area is \\(35 × 5 = 175\\) m² and the difference is \\(400 − 175 = 225\\) m².",
        "misconceptionId": "G7-BASEHEIGHT:d7-A"
      },
      {
        "text": "\\(225\\) m²",
        "correct": true,
        "feedback": "Correct. The square has side \\(80 ÷ 4 = 20\\) m and area \\(400\\) m²; the rectangle has width \\(80 ÷ 2 − 35 = 5\\) m and area \\(35 × 5 = 175\\) m²; the difference is \\(400 − 175 = 225\\) m²."
      },
      {
        "text": "\\(300\\) m²",
        "correct": false,
        "feedback": "Chose \\(300\\) m². Gave the rectangle the square's side of \\(20\\) m as its width, so its area came out as \\(35 × 20 = 700\\) m² and the difference as \\(700 − 400 = 300\\) m²; the width is \\(80 ÷ 2 − 35 = 5\\) m, so the area is \\(35 × 5 = 175\\) m² and the difference is \\(400 − 175 = 225\\) m².",
        "misconceptionId": "G7-BASEHEIGHT:d7-C"
      },
      {
        "text": "\\(175\\) m²",
        "correct": false,
        "feedback": "Chose \\(175\\) m². Found the rectangle's area only \\((35 × 5 = 175)\\) and stopped; the square has side \\(80 ÷ 4 = 20\\) m and area \\(20 × 20 = 400\\) m², so the difference is \\(400 − 175 = 225\\) m².",
        "misconceptionId": "G7-INCOMPLETE:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers the perimeter of a rectilinear shape, and area against perimeter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BASEHEIGHT:d7-A",
        "description": "Chose \\(400\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Found the square's area only (\\(80 ÷ 4 = 20\\) and \\(20 × 20 = 400\\)) and stopped; the rectangle's width is \\(80 ÷ 2 − 35 = 5\\) m, so its area is \\(35 × 5 = 175\\) m² and the difference is \\(400 − 175 = 225\\) m².",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d7-C",
        "description": "Chose \\(300\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Gave the rectangle the square's side of \\(20\\) m as its width, so its area came out as \\(35 × 20 = 700\\) m² and the difference as \\(700 − 400 = 300\\) m²; the width is \\(80 ÷ 2 − 35 = 5\\) m, so the area is \\(35 × 5 = 175\\) m² and the difference is \\(400 − 175 = 225\\) m².",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d7-D",
        "description": "Chose \\(175\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the rectangle's area only \\((35 × 5 = 175)\\) and stopped; the square has side \\(80 ÷ 4 = 20\\) m and area \\(20 × 20 = 400\\) m², so the difference is \\(400 − 175 = 225\\) m².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "\\(1\\) mile = \\(1.6\\) km. Tej rides \\(10\\) miles an hour for \\(4\\) hours. Ria rides \\(8\\) km an hour for \\(9\\) hours. Ria goes how many km farther than Tej?",
    "options": [
      {
        "text": "\\(56\\) km",
        "correct": false,
        "feedback": "Chose \\(56\\) km. Took only Tej's first hour (\\(10 × 1.6 = 16\\) km) and subtracted it from Ria's \\(72\\) km \\((72 − 16 = 56)\\); Tej rides \\(4\\) hours, so \\(64\\) km, and \\(72 − 64 = 8\\).",
        "misconceptionId": "G7-HAUNIT:d8-A"
      },
      {
        "text": "\\(32\\) km",
        "correct": false,
        "feedback": "Chose \\(32\\) km. Found Tej's \\(40\\) miles \\((10 × 4 = 40)\\) and subtracted it from Ria's \\(72\\) km without changing units \\((72 − 40 = 32)\\); \\(40\\) miles is \\(40 × 1.6 = 64\\) km, so \\(72 − 64 = 8\\).",
        "misconceptionId": "G7-HAUNIT:d8-B"
      },
      {
        "text": "\\(136\\) km",
        "correct": false,
        "feedback": "Chose \\(136\\) km. Added the two distances \\((64 + 72 = 136)\\) instead of finding the difference; \"farther\" asks for \\(72 − 64 = 8\\).",
        "misconceptionId": "G7-WRONGQ:d8-C"
      },
      {
        "text": "\\(8\\) km",
        "correct": true,
        "feedback": "Correct. Tej: \\(10 × 4 = 40\\) miles, and \\(40 × 1.6 = 64\\) km. Ria: \\(8 × 9 = 72\\) km. Ria goes \\(72 − 64 = 8\\) km farther."
      }
    ],
    "backward": "No Stage 7 source covers the comparison of two distances in mixed units; new at Stage 8.",
    "forward": "Level 4 D8 uses a distance in miles and km again.",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:d8-A",
        "description": "Chose \\(56\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Took only Tej's first hour (\\(10 × 1.6 = 16\\) km) and subtracted it from Ria's \\(72\\) km \\((72 − 16 = 56)\\); Tej rides \\(4\\) hours, so \\(64\\) km, and \\(72 − 64 = 8\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:d8-B",
        "description": "Chose \\(32\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Found Tej's \\(40\\) miles \\((10 × 4 = 40)\\) and subtracted it from Ria's \\(72\\) km without changing units \\((72 − 40 = 32)\\); \\(40\\) miles is \\(40 × 1.6 = 64\\) km, so \\(72 − 64 = 8\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-WRONGQ:d8-C",
        "description": "Chose \\(136\\) km",
        "rootCause": "Wrong Value Reported — Added the two distances \\((64 + 72 = 136)\\) instead of finding the difference; \"farther\" asks for \\(72 − 64 = 8\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Parallelogram: base \\(16\\) cm, height \\(9\\) cm. Triangle of equal area: height \\(8\\) cm. Find its base.",
    "options": [
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Divided the area by the height, \\(144 ÷ 8 = 18\\) cm, forgetting that a triangle's area is only half of base times height. Double first: \\(2 × 144 ÷ 8 = 36\\) cm.",
        "misconceptionId": "G7-TRIHALF:d9-A"
      },
      {
        "text": "\\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(32\\) cm. Used the parallelogram's height \\(9\\) cm for the triangle too, \\(2 × 144 ÷ 9 = 32\\) cm. The triangle's own height is \\(8\\) cm: \\(2 × 144 ÷ 8 = 36\\) cm.",
        "misconceptionId": "G7-BASEHEIGHT:d9-B"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Took equal area to mean equal base and gave the parallelogram's base. The triangle has the smaller height \\(8\\) cm, so its base must be longer: \\(2 × 144 ÷ 8 = 36\\) cm.",
        "misconceptionId": "G7-BASEHEIGHT:d9-C"
      },
      {
        "text": "\\(36\\) cm",
        "correct": true,
        "feedback": "Correct. The parallelogram has \\(16 × 9 = 144\\) cm². A triangle's area is half of base times height, so its base is \\(2 × 144 ÷ 8 = 288 ÷ 8 = 36\\) cm."
      }
    ],
    "backward": "No Stage 7 source covers a triangle's base found from the area of a parallelogram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d9-A",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the area by the height, \\(144 ÷ 8 = 18\\) cm, forgetting that a triangle's area is only half of base times height.",
        "remediation": "Double first: \\(2 × 144 ÷ 8 = 36\\) cm."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d9-B",
        "description": "Chose \\(32\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used the parallelogram's height \\(9\\) cm for the triangle too, \\(2 × 144 ÷ 9 = 32\\) cm.",
        "remediation": "The triangle's own height is \\(8\\) cm: \\(2 × 144 ÷ 8 = 36\\) cm."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d9-C",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Took equal area to mean equal base and gave the parallelogram's base.",
        "remediation": "The triangle has the smaller height \\(8\\) cm, so its base must be longer: \\(2 × 144 ÷ 8 = 36\\) cm."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "This square-based cuboid and a \\(4\\) cm cube together hold \\(592\\) cm³. Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 180.939 325.206\" width=\"180.939\" height=\"325.206\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled x. The figure is not drawn to scale.</title>\n<line class=\"edge-hidden\" x1=\"81.594\" y1=\"232.198\" x2=\"101.539\" y2=\"237.065\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"81.594\" y1=\"232.198\" x2=\"70.079\" y2=\"240.628\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"81.594\" y1=\"232.198\" x2=\"81.594\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"101.539\" y1=\"237.065\" x2=\"90.024\" y2=\"245.494\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"101.539\" y1=\"237.065\" x2=\"101.539\" y2=\"64.867\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"90.024\" y1=\"245.494\" x2=\"70.079\" y2=\"240.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"90.024\" y1=\"245.494\" x2=\"90.024\" y2=\"73.296\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"70.079\" y1=\"240.628\" x2=\"70.079\" y2=\"68.429\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"81.594\" y1=\"60\" x2=\"101.539\" y2=\"64.867\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"81.594\" y1=\"60\" x2=\"70.079\" y2=\"68.429\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"101.539\" y1=\"64.867\" x2=\"90.024\" y2=\"73.296\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"90.024\" y1=\"73.296\" x2=\"70.079\" y2=\"68.429\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"75.99\" y=\"259.706\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n<text class=\"dim-label\" x=\"115.239\" y=\"150.966\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 41\\) cm",
        "correct": false,
        "feedback": "Chose \\(x = 41\\) cm. Added the cube's volume, \\(592 + 64 = 656\\), instead of taking it away, then divided \\(656 ÷ 16 = 41\\). The cube is part of the total: \\(592 − 64 = 528\\), and \\(528 ÷ 16 = 33\\).",
        "misconceptionId": "G7-OPSWAP:d10-A"
      },
      {
        "text": "\\(x = 31\\) cm",
        "correct": false,
        "feedback": "Chose \\(x = 31\\) cm. Took the cube's surface area, \\(6 × 4 × 4 = 96\\), as its volume, \\(592 − 96 = 496\\), then divided \\(496 ÷ 16 = 31\\). The cube's volume is \\(4 × 4 × 4 = 64\\), so \\(528 ÷ 16 = 33\\).",
        "misconceptionId": "G7-VOLSA:d10-B"
      },
      {
        "text": "\\(x = 33\\) cm",
        "correct": true,
        "feedback": "Correct. The cube holds \\(4 × 4 × 4 = 64\\) cm³, so the cuboid holds \\(592 − 64 = 528\\) cm³; its base is \\(4 × 4 = 16\\), so \\(x = 528 ÷ 16 = 33\\) cm."
      },
      {
        "text": "\\(x = 37\\) cm",
        "correct": false,
        "feedback": "Chose \\(x = 37\\) cm. Divided the whole \\(592\\) cm³ by the base \\(4 × 4 = 16\\), \\(592 ÷ 16 = 37\\), and never took the cube away. Subtract it first: \\(592 − 64 = 528\\) and \\(528 ÷ 16 = 33\\).",
        "misconceptionId": "G7-PERIMEXPR:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the volume of a compound solid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d10-A",
        "description": "Chose \\(x = 41\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the cube's volume, \\(592 + 64 = 656\\), instead of taking it away, then divided \\(656 ÷ 16 = 41\\).",
        "remediation": "The cube is part of the total: \\(592 − 64 = 528\\), and \\(528 ÷ 16 = 33\\)."
      },
      {
        "misconceptionId": "G7-VOLSA:d10-B",
        "description": "Chose \\(x = 31\\) cm",
        "rootCause": "Volume and Surface Area Confused — Took the cube's surface area, \\(6 × 4 × 4 = 96\\), as its volume, \\(592 − 96 = 496\\), then divided \\(496 ÷ 16 = 31\\).",
        "remediation": "The cube's volume is \\(4 × 4 × 4 = 64\\), so \\(528 ÷ 16 = 33\\)."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d10-D",
        "description": "Chose \\(x = 37\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Divided the whole \\(592\\) cm³ by the base \\(4 × 4 = 16\\), \\(592 ÷ 16 = 37\\), and never took the cube away.",
        "remediation": "Subtract it first: \\(592 − 64 = 528\\) and \\(528 ÷ 16 = 33\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "Painting the wall costs ₹\\(9600\\) at ₹\\(40\\) per m². Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460.0 746.0\" width=\"460.0\" height=\"746.0\" role=\"img\" aria-label=\"A shape made of a rectangle 12 m wide and x m tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the middle of that edge. The triangle's perpendicular height is 6 m, drawn as a dashed line from the apex with a right-angle mark. The whole shape is shaded. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 12 m wide and x m tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the middle of that edge. The triangle's perpendicular height is 6 m, drawn as a dashed line from the apex with a right-angle mark. The whole shape is shaded. The figure is not drawn to scale.</title>\n<path class=\"shade\" d=\"M 74.0 672.0 L 386.0 672.0 L 386.0 230.0 L 230.0 74.0 L 74.0 230.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 672.0 L 386.0 672.0 L 386.0 230.0 L 230.0 74.0 L 74.0 230.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"74.0\" y1=\"230.0\" x2=\"386.0\" y2=\"230.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"698.0\" x2=\"386.0\" y2=\"698.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"694.0\" x2=\"74.0\" y2=\"702.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"386.0\" y1=\"694.0\" x2=\"386.0\" y2=\"702.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"230.0\" y=\"715.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12 m</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"672.0\" x2=\"48.0\" y2=\"230.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"672.0\" x2=\"52.0\" y2=\"672.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"230.0\" x2=\"52.0\" y2=\"230.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"455.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">x m</text>\n<line class=\"altitude\" data-key=\"height\" x1=\"230.0\" y1=\"74.0\" x2=\"230.0\" y2=\"230.0\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<path class=\"right-angle\" d=\"M 230.0 219.0 L 241.0 219.0 L 241.0 230.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"height\" x=\"248.7\" y=\"155.9\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(17\\) m",
        "correct": true,
        "feedback": "Correct. The area is \\(9600 ÷ 40 = 240\\) m²; the triangle is \\(12 × 6 ÷ 2 = 36\\) m², the rectangle is \\(240 − 36 = 204\\) m², and \\(204 ÷ 12 = 17\\) m."
      },
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. Divided the whole area by the width \\((240 ÷ 12 = 20)\\) and left out the triangle on top; the triangle is \\(12 × 6 ÷ 2 = 36\\) m², so the rectangle is \\(240 − 36 = 204\\) m² and \\(204 ÷ 12 = 17\\).",
        "misconceptionId": "G7-BASEHEIGHT:d11-B"
      },
      {
        "text": "\\(34\\) m",
        "correct": false,
        "feedback": "Chose \\(34\\) m. Divided the rectangle's area \\((240 − 36 = 204)\\) by the triangle's height \\(6\\) instead of the width \\(12\\) \\((204 ÷ 6 = 34)\\); \\(204 ÷ 12 = 17\\).",
        "misconceptionId": "G7-SLANT:d11-C"
      },
      {
        "text": "\\(14\\) m",
        "correct": false,
        "feedback": "Chose \\(14\\) m. Took the triangle as base times height without halving \\((12 × 6 = 72)\\) after finding the area \\(9600 ÷ 40 = 240\\), so \\((240 − 72) ÷ 12 = 14\\); the triangle is half of \\(72\\), which is \\(36\\), so \\((240 − 36) ÷ 12 = 17\\).",
        "misconceptionId": "G7-TRIHALF:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing side from a compound area and a cost per square metre; new at Stage 8.",
    "forward": "Level 4 D17 asks for the first wrong step in a trapezium working.",
    "misconceptions": [
      {
        "misconceptionId": "G7-BASEHEIGHT:d11-B",
        "description": "Chose \\(20\\) m",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Divided the whole area by the width \\((240 ÷ 12 = 20)\\) and left out the triangle on top; the triangle is \\(12 × 6 ÷ 2 = 36\\) m², so the rectangle is \\(240 − 36 = 204\\) m² and \\(204 ÷ 12 = 17\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      },
      {
        "misconceptionId": "G7-SLANT:d11-C",
        "description": "Chose \\(34\\) m",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Divided the rectangle's area \\((240 − 36 = 204)\\) by the triangle's height \\(6\\) instead of the width \\(12\\) \\((204 ÷ 6 = 34)\\); \\(204 ÷ 12 = 17\\).",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G7-TRIHALF:d11-D",
        "description": "Chose \\(14\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the triangle as base times height without halving \\((12 × 6 = 72)\\) after finding the area \\(9600 ÷ 40 = 240\\), so \\((240 − 72) ÷ 12 = 14\\); the triangle is half of \\(72\\), which is \\(36\\), so \\((240 − 36) ÷ 12 = 17\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "Two cubes have volumes \\(8\\) cm³ and \\(125\\) cm³. Find the sum of their surface areas.",
    "options": [
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Multiplied each edge by \\(6\\), \\(6 × 2 + 6 × 5 = 42\\) cm², without squaring; each face is the edge multiplied by itself, so \\(6 × 4 + 6 × 25 = 24 + 150 = 174\\) cm².",
        "misconceptionId": "G7-RECTSQUARE:d12-A"
      },
      {
        "text": "\\(174\\) cm²",
        "correct": true,
        "feedback": "Correct. The edges are \\(2\\) cm and \\(5\\) cm, since \\(2 × 2 × 2 = 8\\) and \\(5 × 5 × 5 = 125\\); the surface areas are \\(6 × 4 = 24\\) and \\(6 × 25 = 150\\), so \\(24 + 150 = 174\\) cm²."
      },
      {
        "text": "\\(145\\) cm²",
        "correct": false,
        "feedback": "Chose \\(145\\) cm². Counted five faces of each cube, \\(5 × 4 + 5 × 25 = 145\\) cm²; a cube has \\(6\\) faces, so \\(6 × 4 + 6 × 25 = 174\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d12-C"
      },
      {
        "text": "\\(294\\) cm²",
        "correct": false,
        "feedback": "Chose \\(294\\) cm². Added the two edges first and then squared, \\(6 × (2 + 5) × (2 + 5) = 6 × 49 = 294\\) cm²; each cube has its own faces, so \\(6 × 2 × 2 + 6 × 5 × 5 = 24 + 150 = 174\\) cm².",
        "misconceptionId": "G7-SOLIDPARTS:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers the surface area of a cube found from its volume; new at Stage 8.",
    "forward": "Level 4 D18 finds the surface area of one cube stacked on another.",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECTSQUARE:d12-A",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Area Found From One Side Only (Rectangle Area) — Multiplied each edge by \\(6\\), \\(6 × 2 + 6 × 5 = 42\\) cm², without squaring; each face is the edge multiplied by itself, so \\(6 × 4 + 6 × 25 = 24 + 150 = 174\\) cm².",
        "remediation": "A rectangle's area is length × width; squaring one side only works for a square."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d12-C",
        "description": "Chose \\(145\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted five faces of each cube, \\(5 × 4 + 5 × 25 = 145\\) cm²; a cube has \\(6\\) faces, so \\(6 × 4 + 6 × 25 = 174\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:d12-D",
        "description": "Chose \\(294\\) cm²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Added the two edges first and then squared, \\(6 × (2 + 5) × (2 + 5) = 6 × 49 = 294\\) cm²; each cube has its own faces, so \\(6 × 2 × 2 + 6 × 5 × 5 = 24 + 150 = 174\\) cm².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "The shape has perimeter \\(74\\) m. Find its area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 668.0 460.0\" width=\"668.0\" height=\"460.0\" role=\"img\" aria-label=\"A shape made of a rectangle 20 m wide and 12 m tall with a rectangle cut out of its top edge. The cut-out rectangle is on the top edge, centred along it, and is 6 m wide along the edge and x m deep. Its opening is drawn as a dashed line. The whole shape is shaded. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 20 m wide and 12 m tall with a rectangle cut out of its top edge. The cut-out rectangle is on the top edge, centred along it, and is 6 m wide along the edge and x m deep. Its opening is drawn as a dashed line. The whole shape is shaded. The figure is not drawn to scale.</title>\n<path class=\"shade\" d=\"M 74.0 386.0 L 594.0 386.0 L 594.0 74.0 L 412.0 74.0 L 412.0 204.0 L 256.0 204.0 L 256.0 74.0 L 74.0 74.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 386.0 L 594.0 386.0 L 594.0 74.0 L 412.0 74.0 L 412.0 204.0 L 256.0 204.0 L 256.0 74.0 L 74.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"256.0\" y1=\"74.0\" x2=\"412.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"412.0\" x2=\"594.0\" y2=\"412.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"408.0\" x2=\"74.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"594.0\" y1=\"408.0\" x2=\"594.0\" y2=\"416.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"334.0\" y=\"429.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20 m</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"386.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"386.0\" x2=\"52.0\" y2=\"386.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"234.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12 m</text>\n<line class=\"dim\" data-key=\"width\" x1=\"256.0\" y1=\"48.0\" x2=\"412.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"width\" x1=\"256.0\" y1=\"44.0\" x2=\"256.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"width\" x1=\"412.0\" y1=\"44.0\" x2=\"412.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"width\" x=\"334.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 m</text>\n<text class=\"altlabel\" data-key=\"depth\" x=\"274.7\" y=\"142.9\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">x m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(240\\) m²",
        "correct": false,
        "feedback": "Chose \\(240\\) m². Found the whole rectangle \\((20 × 12 = 240)\\) and did not take away the notch; the perimeter gives \\(2x = 74 − 64 = 10\\) and \\(x = 5\\), so the notch is \\(6 × 5 = 30\\) m² and the area is \\(240 − 30 = 210\\) m².",
        "misconceptionId": "G7-TRIHALF:d13-A"
      },
      {
        "text": "\\(180\\) m²",
        "correct": false,
        "feedback": "Chose \\(180\\) m². Took the extra \\(10\\) m of perimeter \\((74 − 64 = 10)\\) as the notch's depth and did not halve it, so the notch came out as \\(6 × 10 = 60\\) m² and \\(240 − 60 = 180\\); the notch has two depth sides, so \\(x = 10 ÷ 2 = 5\\), the notch is \\(6 × 5 = 30\\) m², and the area is \\(240 − 30 = 210\\) m².",
        "misconceptionId": "G7-TRIHALF:d13-B"
      },
      {
        "text": "\\(210\\) m²",
        "correct": true,
        "feedback": "Correct. The whole rectangle has perimeter \\(2 × (20 + 12) = 64\\) m and the notch adds two depths, so \\(2x = 74 − 64 = 10\\) and \\(x = 5\\); the area is \\(20 × 12 − 6 × 5 = 240 − 30 = 210\\) m²."
      },
      {
        "text": "\\(270\\) m²",
        "correct": false,
        "feedback": "Chose \\(270\\) m². Found \\(x = 5\\) and the notch \\(6 × 5 = 30\\) m² but added it to the whole rectangle \\((240 + 30 = 270)\\); a notch is cut away, so the area is \\(240 − 30 = 210\\) m².",
        "misconceptionId": "G7-WRONGQ:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers the area of a compound shape made of rectangles; new at Stage 8.",
    "forward": "Level 4 D7 takes a cut-out away in a working.",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d13-A",
        "description": "Chose \\(240\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the whole rectangle \\((20 × 12 = 240)\\) and did not take away the notch; the perimeter gives \\(2x = 74 − 64 = 10\\) and \\(x = 5\\), so the notch is \\(6 × 5 = 30\\) m² and the area is \\(240 − 30 = 210\\) m².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-TRIHALF:d13-B",
        "description": "Chose \\(180\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the extra \\(10\\) m of perimeter \\((74 − 64 = 10)\\) as the notch's depth and did not halve it, so the notch came out as \\(6 × 10 = 60\\) m² and \\(240 − 60 = 180\\); the notch has two depth sides, so \\(x = 10 ÷ 2 = 5\\), the notch is \\(6 × 5 = 30\\) m², and the area is \\(240 − 30 = 210\\) m².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-WRONGQ:d13-D",
        "description": "Chose \\(270\\) m²",
        "rootCause": "Wrong Value Reported — Found \\(x = 5\\) and the notch \\(6 × 5 = 30\\) m² but added it to the whole rectangle \\((240 + 30 = 270)\\); a notch is cut away, so the area is \\(240 − 30 = 210\\) m².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A \\(48\\) m² floor has a \\(30000\\) cm² rug and a separate \\(2\\) m² mat on it. Find the bare area in m².",
    "options": [
      {
        "text": "\\(45\\) m²",
        "correct": false,
        "feedback": "Chose \\(45\\) m². Changed the rug to \\(3\\) m² and took away only that \\((48 − 3 = 45)\\), leaving out the mat; the mat covers \\(2\\) m² too, so \\(48 − 5 = 43\\).",
        "misconceptionId": "G7-COMPOUND:d14-A"
      },
      {
        "text": "\\(43\\) m²",
        "correct": true,
        "feedback": "Correct. \\(30000 ÷ 10000 = 3\\) m² for the rug, \\(3 + 2 = 5\\) m² covered, and \\(48 − 5 = 43\\) m²."
      },
      {
        "text": "\\(53\\) m²",
        "correct": false,
        "feedback": "Chose \\(53\\) m². Added the rug and the mat to the floor \\((48 + 5 = 53)\\) instead of taking them away; the bare part is \\(48 − 5 = 43\\).",
        "misconceptionId": "G7-WRONGOP:d14-C"
      },
      {
        "text": "\\(16\\) m²",
        "correct": false,
        "feedback": "Chose \\(16\\) m². Divided the rug by \\(1000\\) (\\(30000 ÷ 1000 = 30\\) m²) and took away \\(30 + 2 = 32\\) \\((48 − 32 = 16)\\); \\(1\\) m² is \\(10000\\) cm², so the rug is \\(3\\) m² and \\(48 − 5 = 43\\).",
        "misconceptionId": "G7-COMPOUND:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion between cm² and m²; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPOUND:d14-A",
        "description": "Chose \\(45\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Changed the rug to \\(3\\) m² and took away only that \\((48 − 3 = 45)\\), leaving out the mat; the mat covers \\(2\\) m² too, so \\(48 − 5 = 43\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G7-WRONGOP:d14-C",
        "description": "Chose \\(53\\) m²",
        "rootCause": "Wrong Operation Substituted — Added the rug and the mat to the floor \\((48 + 5 = 53)\\) instead of taking them away; the bare part is \\(48 − 5 = 43\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-COMPOUND:d14-D",
        "description": "Chose \\(16\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Divided the rug by \\(1000\\) (\\(30000 ÷ 1000 = 30\\) m²) and took away \\(30 + 2 = 32\\) \\((48 − 32 = 16)\\); \\(1\\) m² is \\(10000\\) cm², so the rug is \\(3\\) m² and \\(48 − 5 = 43\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Each shape's base and area are given. Which has the greatest height?",
    "options": [
      {
        "text": "Triangle: area \\(120\\) cm², base \\(16\\) cm",
        "correct": true,
        "feedback": "Correct. Heights: parallelogram \\(72 ÷ 6 = 12\\) cm and \\(150 ÷ 15 = 10\\) cm; triangle \\(2 × 120 ÷ 16 = 15\\) cm and \\(2 × 108 ÷ 24 = 9\\) cm. The greatest is \\(15\\) cm."
      },
      {
        "text": "Parallelogram: area \\(150\\) cm², base \\(15\\) cm",
        "correct": false,
        "feedback": "Chose Parallelogram: area \\(150\\) cm², base \\(15\\) cm. Picked the greatest area, \\(150\\) cm², without finding any height. Its height is only \\(150 ÷ 15 = 10\\) cm, which is less than \\(2 × 120 ÷ 16 = 15\\) cm.",
        "misconceptionId": "G7-BASEHEIGHT:d15-B"
      },
      {
        "text": "Parallelogram: area \\(72\\) cm², base \\(6\\) cm",
        "correct": false,
        "feedback": "Chose Parallelogram: area \\(72\\) cm², base \\(6\\) cm. Divided each area by its base and forgot a triangle's doubling, so the triangle gave \\(120 ÷ 16 = 7.5\\) and \\(72 ÷ 6 = 12\\) looked greatest. The triangle's height is \\(2 × 120 ÷ 16 = 15\\) cm, which is more than \\(12\\) cm.",
        "misconceptionId": "G7-BASEHEIGHT:d15-C"
      },
      {
        "text": "Triangle: area \\(108\\) cm², base \\(24\\) cm",
        "correct": false,
        "feedback": "Chose Triangle: area \\(108\\) cm², base \\(24\\) cm. Picked the longest base, \\(24\\) cm, thinking a longer base means a greater height. Its height is \\(2 × 108 ÷ 24 = 9\\) cm, which is less than \\(2 × 120 ÷ 16 = 15\\) cm.",
        "misconceptionId": "G7-BASEHEIGHT:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing the missing heights of a triangle and a parallelogram from their areas; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BASEHEIGHT:d15-B",
        "description": "Chose Parallelogram: area \\(150\\) cm², base \\(15\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Picked the greatest area, \\(150\\) cm², without finding any height.",
        "remediation": "Its height is only \\(150 ÷ 15 = 10\\) cm, which is less than \\(2 × 120 ÷ 16 = 15\\) cm."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d15-C",
        "description": "Chose Parallelogram: area \\(72\\) cm², base \\(6\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Divided each area by its base and forgot a triangle's doubling, so the triangle gave \\(120 ÷ 16 = 7.5\\) and \\(72 ÷ 6 = 12\\) looked greatest.",
        "remediation": "The triangle's height is \\(2 × 120 ÷ 16 = 15\\) cm, which is more than \\(12\\) cm."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d15-D",
        "description": "Chose Triangle: area \\(108\\) cm², base \\(24\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Picked the longest base, \\(24\\) cm, thinking a longer base means a greater height.",
        "remediation": "Its height is \\(2 × 108 ÷ 24 = 9\\) cm, which is less than \\(2 × 120 ÷ 16 = 15\\) cm."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Sand from a \\(6\\) cm cube fills this box part way. Find the gap above it.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 252.471 337.53\" width=\"252.471\" height=\"337.53\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 9 cm. The bottom edge of the right-hand face is labelled 3 cm. The vertical edge on the right of the picture is labelled 21 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 9 cm. The bottom edge of the right-hand face is labelled 3 cm. The vertical edge on the right of the picture is labelled 21 cm.</title>\n<line class=\"edge-hidden\" x1=\"73.571\" y1=\"232.198\" x2=\"144.091\" y2=\"249.405\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"73.571\" y1=\"232.198\" x2=\"60\" y2=\"242.133\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"73.571\" y1=\"232.198\" x2=\"73.571\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"144.091\" y1=\"249.405\" x2=\"130.519\" y2=\"259.339\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"144.091\" y1=\"249.405\" x2=\"144.091\" y2=\"77.207\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"130.519\" y1=\"259.339\" x2=\"60\" y2=\"242.133\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"130.519\" y1=\"259.339\" x2=\"130.519\" y2=\"87.141\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"242.133\" x2=\"60\" y2=\"69.934\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"73.571\" y1=\"60\" x2=\"144.091\" y2=\"77.207\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"73.571\" y1=\"60\" x2=\"60\" y2=\"69.934\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"144.091\" y1=\"77.207\" x2=\"130.519\" y2=\"87.141\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"130.519\" y1=\"87.141\" x2=\"60\" y2=\"69.934\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"91.198\" y=\"267.381\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">9 cm</text>\n<text class=\"dim-label\" x=\"150.23\" y=\"272.03\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">3 cm</text>\n<text class=\"dim-label\" x=\"172.281\" y=\"163.306\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">21 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Divided the cube's volume by the base area, \\(216 ÷ 27 = 8\\), which is the depth of the sand, not the gap above it. The gap is \\(21 − 8 = 13\\) cm.",
        "misconceptionId": "G7-VOLSA:d16-A"
      },
      {
        "text": "\\(3\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm. Added the two base edges, \\(9 + 3 = 12\\), and used the sum as the base, \\(216 ÷ 12 = 18\\), then \\(21 − 18 = 3\\). The base area is \\(9 × 3 = 27\\), so \\(216 ÷ 27 = 8\\) and \\(21 − 8 = 13\\) cm.",
        "misconceptionId": "G7-AREAPERIM:d16-B"
      },
      {
        "text": "\\(15\\) cm",
        "correct": false,
        "feedback": "Chose \\(15\\) cm. Took the cube's edge, \\(6\\) cm, as the depth of the sand, \\(21 − 6 = 15\\). The depth comes from the volume: \\(6 × 6 × 6 = 216\\), \\(216 ÷ 27 = 8\\), and \\(21 − 8 = 13\\) cm.",
        "misconceptionId": "G7-AREAPERIM:d16-C"
      },
      {
        "text": "\\(13\\) cm",
        "correct": true,
        "feedback": "Correct. The cube holds \\(6 × 6 × 6 = 216\\) cm³ and the base is \\(9 × 3 = 27\\), so the sand is \\(216 ÷ 27 = 8\\) cm deep and the gap is \\(21 − 8 = 13\\) cm."
      }
    ],
    "backward": "No Stage 7 source covers volume as layers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLSA:d16-A",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Volume and Surface Area Confused — Divided the cube's volume by the base area, \\(216 ÷ 27 = 8\\), which is the depth of the sand, not the gap above it.",
        "remediation": "The gap is \\(21 − 8 = 13\\) cm."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d16-B",
        "description": "Chose \\(3\\) cm",
        "rootCause": "Area and Perimeter Confused — Added the two base edges, \\(9 + 3 = 12\\), and used the sum as the base, \\(216 ÷ 12 = 18\\), then \\(21 − 18 = 3\\).",
        "remediation": "The base area is \\(9 × 3 = 27\\), so \\(216 ÷ 27 = 8\\) and \\(21 − 8 = 13\\) cm."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d16-C",
        "description": "Chose \\(15\\) cm",
        "rootCause": "Area and Perimeter Confused — Took the cube's edge, \\(6\\) cm, as the depth of the sand, \\(21 − 6 = 15\\).",
        "remediation": "The depth comes from the volume: \\(6 × 6 × 6 = 216\\), \\(216 ÷ 27 = 8\\), and \\(21 − 8 = 13\\) cm."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "The shape has area \\(64\\) cm². Which working finds the value of \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 720.0 252.0\" width=\"720.0\" height=\"252.0\" role=\"img\" aria-label=\"A shape made of a rectangle 10 cm wide and 4 cm tall with a triangle added on its right edge. The triangle's base is the whole right edge of the rectangle, and its apex lies to the right of the lower end of that edge, so the triangle has a right angle at that end. The triangle's perpendicular height is x cm: it is the side at the lower end, marked with a right angle. The whole shape is shaded. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 10 cm wide and 4 cm tall with a triangle added on its right edge. The triangle's base is the whole right edge of the rectangle, and its apex lies to the right of the lower end of that edge, so the triangle has a right angle at that end. The triangle's perpendicular height is x cm: it is the side at the lower end, marked with a right angle. The whole shape is shaded. The figure is not drawn to scale.</title>\n<path class=\"shade\" d=\"M 74.0 178.0 L 646.0 178.0 L 334.0 74.0 L 74.0 74.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 178.0 L 646.0 178.0 L 334.0 74.0 L 74.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"334.0\" y1=\"178.0\" x2=\"334.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"204.0\" x2=\"334.0\" y2=\"204.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"200.0\" x2=\"74.0\" y2=\"208.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"334.0\" y1=\"200.0\" x2=\"334.0\" y2=\"208.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"204.0\" y=\"221.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 cm</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"178.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"178.0\" x2=\"52.0\" y2=\"178.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"130.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4 cm</text>\n<path class=\"right-angle\" d=\"M 345.0 178.0 L 345.0 167.0 L 334.0 167.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"height\" x=\"490.0\" y=\"194.4\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">x cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\((64 − 10 × 4) × 2 ÷ 4 = 12\\) cm",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(10 × 4 = 40\\) cm², so the triangle is \\(64 − 40 = 24\\) cm²; with base \\(4\\) cm its height is \\(24 × 2 ÷ 4 = 12\\) cm."
      },
      {
        "text": "\\((64 − 10 × 4) ÷ 4 = 6\\) cm",
        "correct": false,
        "feedback": "Chose \\((64 − 10 × 4) ÷ 4 = 6\\) cm. Found the triangle's area \\((64 − 40 = 24)\\) and divided by its base \\(4\\) without doubling \\((24 ÷ 4 = 6)\\); a triangle is half of base times height, so the height is \\(24 × 2 ÷ 4 = 12\\).",
        "misconceptionId": "G7-TRIHALF:d17-B"
      },
      {
        "text": "\\(64 × 2 ÷ 4 = 32\\) cm",
        "correct": false,
        "feedback": "Chose \\(64 × 2 ÷ 4 = 32\\) cm. Treated the whole shape as the triangle and left out the rectangle \\((64 × 2 ÷ 4 = 32)\\); take the rectangle \\(10 × 4 = 40\\) off first, then \\(24 × 2 ÷ 4 = 12\\).",
        "misconceptionId": "G7-COMPOUND:d17-C"
      },
      {
        "text": "\\(64 − 10 × 4 = 24\\) cm",
        "correct": false,
        "feedback": "Chose \\(64 − 10 × 4 = 24\\) cm. Stopped at the triangle's area \\((64 − 40 = 24)\\) and gave it as the height; the height is \\(24 × 2 ÷ 4 = 12\\).",
        "misconceptionId": "G7-SLANT:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing height from the area of a rectangle with a triangle added; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d17-B",
        "description": "Chose \\((64 − 10 × 4) ÷ 4 = 6\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the triangle's area \\((64 − 40 = 24)\\) and divided by its base \\(4\\) without doubling \\((24 ÷ 4 = 6)\\); a triangle is half of base times height, so the height is \\(24 × 2 ÷ 4 = 12\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-COMPOUND:d17-C",
        "description": "Chose \\(64 × 2 ÷ 4 = 32\\) cm",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Treated the whole shape as the triangle and left out the rectangle \\((64 × 2 ÷ 4 = 32)\\); take the rectangle \\(10 × 4 = 40\\) off first, then \\(24 × 2 ÷ 4 = 12\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G7-SLANT:d17-D",
        "description": "Chose \\(64 − 10 × 4 = 24\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Stopped at the triangle's area \\((64 − 40 = 24)\\) and gave it as the height; the height is \\(24 × 2 ÷ 4 = 12\\).",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "Walls and ceiling are painted, except a \\(1\\) m by \\(2\\) m door. Find the area painted.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 373.125 255.603\" width=\"373.125\" height=\"255.603\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 10 m. The bottom edge of the right-hand face is labelled 6 m. The vertical edge on the right of the picture is labelled 3 m.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 10 m. The bottom edge of the right-hand face is labelled 6 m. The vertical edge on the right of the picture is labelled 3 m.</title>\n<line class=\"edge-hidden\" x1=\"117\" y1=\"111.66\" x2=\"281.545\" y2=\"151.808\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"117\" y1=\"111.66\" x2=\"60\" y2=\"153.383\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"117\" y1=\"111.66\" x2=\"117\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"281.545\" y1=\"151.808\" x2=\"224.545\" y2=\"193.532\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"281.545\" y1=\"151.808\" x2=\"281.545\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"193.532\" x2=\"60\" y2=\"153.383\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"193.532\" x2=\"224.545\" y2=\"141.873\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"153.383\" x2=\"60\" y2=\"101.724\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"117\" y1=\"60\" x2=\"281.545\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"117\" y1=\"60\" x2=\"60\" y2=\"101.724\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"281.545\" y1=\"100.149\" x2=\"224.545\" y2=\"141.873\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"141.873\" x2=\"60\" y2=\"101.724\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"138.211\" y=\"190.103\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 m</text>\n<text class=\"dim-label\" x=\"264.505\" y=\"188.326\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 m</text>\n<text class=\"dim-label\" x=\"301.335\" y=\"125.979\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">3 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(94\\) m²",
        "correct": false,
        "feedback": "Chose \\(94\\) m². Found the four walls less the door, \\(96 − 2 = 94\\) m², and left out the ceiling; the ceiling is \\(10 × 6 = 60\\) m², so \\(94 + 60 = 154\\) m².",
        "misconceptionId": "G7-FACECOUNT:d18-A"
      },
      {
        "text": "\\(214\\) m²",
        "correct": false,
        "feedback": "Chose \\(214\\) m². Added all six faces, \\(2 × (60 + 30 + 18) = 216\\) m², and took off the door, \\(216 − 2 = 214\\) m²; the floor is not painted, so the area is \\(60 + 96 − 2 = 154\\) m².",
        "misconceptionId": "G7-VOLSA:d18-B"
      },
      {
        "text": "\\(156\\) m²",
        "correct": false,
        "feedback": "Chose \\(156\\) m². Added the ceiling and the walls, \\(60 + 96 = 156\\) m², and did not take away the door; the door is \\(1 × 2 = 2\\) m² and is not painted, so \\(156 − 2 = 154\\) m².",
        "misconceptionId": "G7-COMPOUND:d18-C"
      },
      {
        "text": "\\(154\\) m²",
        "correct": true,
        "feedback": "Correct. The ceiling is \\(10 × 6 = 60\\) m², the four walls are \\(2 × 10 × 3 + 2 × 6 × 3 = 60 + 36 = 96\\) m², and the door is \\(1 × 2 = 2\\) m², so \\(60 + 96 − 2 = 154\\) m²."
      }
    ],
    "backward": "No Stage 7 source covers the area to be painted from the faces of a cuboid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:d18-A",
        "description": "Chose \\(94\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Found the four walls less the door, \\(96 − 2 = 94\\) m², and left out the ceiling; the ceiling is \\(10 × 6 = 60\\) m², so \\(94 + 60 = 154\\) m².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-VOLSA:d18-B",
        "description": "Chose \\(214\\) m²",
        "rootCause": "Volume and Surface Area Confused — Added all six faces, \\(2 × (60 + 30 + 18) = 216\\) m², and took off the door, \\(216 − 2 = 214\\) m²; the floor is not painted, so the area is \\(60 + 96 − 2 = 154\\) m².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G7-COMPOUND:d18-C",
        "description": "Chose \\(156\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the ceiling and the walls, \\(60 + 96 = 156\\) m², and did not take away the door; the door is \\(1 × 2 = 2\\) m² and is not painted, so \\(156 − 2 = 154\\) m².",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "A rectangle has area \\(350\\) cm² and perimeter \\(90\\) cm. Find its longer side.",
    "options": [
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Found both sides (\\(35\\) cm and \\(10\\) cm) and gave the shorter one; the question asks for the longer side, which is \\(35\\) cm.",
        "misconceptionId": "G7-WRONGQ:d19-A"
      },
      {
        "text": "\\(35\\) cm",
        "correct": true,
        "feedback": "Correct. The length plus the width is \\(90 ÷ 2 = 45\\) cm, and the pair with product \\(350\\) is \\(35\\) and \\(10\\) (\\(35 + 10 = 45\\), \\(35 × 10 = 350\\)), so the longer side is \\(35\\) cm."
      },
      {
        "text": "\\(45\\) cm",
        "correct": false,
        "feedback": "Chose \\(45\\) cm. Halved the perimeter \\((90 ÷ 2 = 45)\\) and gave that as a side; it is the length plus the width, and the pair that adds to \\(45\\) and multiplies to \\(350\\) is \\(35\\) and \\(10\\).",
        "misconceptionId": "G7-TRIHALF:d19-C"
      },
      {
        "text": "\\(30\\) cm",
        "correct": false,
        "feedback": "Chose \\(30\\) cm. Used \\(30\\) and \\(15\\), which add to the half-perimeter \\(45\\), without checking the area; \\(30 × 15 = 450\\), not \\(350\\), so the sides are \\(35\\) and \\(10\\).",
        "misconceptionId": "G7-TRIHALF:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing side of a rectangle from its area or perimeter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d19-A",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Wrong Value Reported — Found both sides (\\(35\\) cm and \\(10\\) cm) and gave the shorter one; the question asks for the longer side, which is \\(35\\) cm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-TRIHALF:d19-C",
        "description": "Chose \\(45\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the perimeter \\((90 ÷ 2 = 45)\\) and gave that as a side; it is the length plus the width, and the pair that adds to \\(45\\) and multiplies to \\(350\\) is \\(35\\) and \\(10\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-TRIHALF:d19-D",
        "description": "Chose \\(30\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Used \\(30\\) and \\(15\\), which add to the half-perimeter \\(45\\), without checking the area; \\(30 × 15 = 450\\), not \\(350\\), so the sides are \\(35\\) and \\(10\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "\\(5\\) miles = \\(8\\) km. A route is \\(35\\) miles. Ravi rides \\(16\\) km each hour for \\(3\\) hours. Miles left?",
    "options": [
      {
        "text": "\\(30\\) miles",
        "correct": false,
        "feedback": "Chose \\(30\\) miles. Converted the \\(48\\) km ridden to miles \\((48 ÷ 8 × 5 = 30)\\) and gave that as the answer; \\(30\\) miles are ridden, so \\(35 − 30 = 5\\) miles are left.",
        "misconceptionId": "G7-HAUNIT:d20-A"
      },
      {
        "text": "\\(25\\) miles",
        "correct": false,
        "feedback": "Chose \\(25\\) miles. Used one hour only (\\(16\\) km is \\(2\\) lots of \\(8\\) km, \\(2 × 5 = 10\\) miles, \\(35 − 10 = 25\\)); the ride lasts \\(3\\) hours, so \\(48\\) km is \\(30\\) miles and \\(35 − 30 = 5\\).",
        "misconceptionId": "G7-HAUNIT:d20-B"
      },
      {
        "text": "\\(5\\) miles",
        "correct": true,
        "feedback": "Correct. \\(16 × 3 = 48\\) km, which is \\(48 ÷ 8 = 6\\) lots of \\(8\\) km, so \\(6 × 5 = 30\\) miles ridden, and \\(35 − 30 = 5\\) miles left."
      },
      {
        "text": "\\(29\\) miles",
        "correct": false,
        "feedback": "Chose \\(29\\) miles. Found the \\(6\\) lots of \\(8\\) km \\((48 ÷ 8 = 6)\\) and took them from \\(35\\) as miles \\((35 − 6 = 29)\\) without multiplying by \\(5\\); \\(6\\) lots are \\(30\\) miles, so \\(35 − 30 = 5\\).",
        "misconceptionId": "G7-HAUNIT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion of kilometres to miles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:d20-A",
        "description": "Chose \\(30\\) miles",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Converted the \\(48\\) km ridden to miles \\((48 ÷ 8 × 5 = 30)\\) and gave that as the answer; \\(30\\) miles are ridden, so \\(35 − 30 = 5\\) miles are left.",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:d20-B",
        "description": "Chose \\(25\\) miles",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Used one hour only (\\(16\\) km is \\(2\\) lots of \\(8\\) km, \\(2 × 5 = 10\\) miles, \\(35 − 10 = 25\\)); the ride lasts \\(3\\) hours, so \\(48\\) km is \\(30\\) miles and \\(35 − 30 = 5\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:d20-D",
        "description": "Chose \\(29\\) miles",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Found the \\(6\\) lots of \\(8\\) km \\((48 ÷ 8 = 6)\\) and took them from \\(35\\) as miles \\((35 − 6 = 29)\\) without multiplying by \\(5\\); \\(6\\) lots are \\(30\\) miles, so \\(35 − 30 = 5\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Triangle ABD has area \\(108\\) cm². Find the perimeter of the parallelogram.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 421.266 249.266\" width=\"421.266\" height=\"249.266\" role=\"img\" aria-label=\"A parallelogram ABCD; sides labelled: DA is 20 cm; a dashed diagonal BD; a dashed height from D perpendicular to AB, labelled 12 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A parallelogram ABCD; sides labelled: DA is 20 cm; a dashed diagonal BD; a dashed height from D perpendicular to AB, labelled 12 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"78.033,171.433 218.433,171.433 343.233,77.833 202.833,77.833\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"218.433\" y1=\"171.433\" x2=\"202.833\" y2=\"77.833\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"height\" x1=\"202.833\" y1=\"77.833\" x2=\"202.833\" y2=\"171.433\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 202.833 159.473 L 190.873 159.473 L 190.873 171.433\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"121.944\" y=\"99.982\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">20 cm</text>\n<text class=\"height-label\" x=\"234.653\" y=\"124.633\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">12 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"175.544\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"222.544\" y=\"183.766\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"355.566\" y=\"73.722\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"198.722\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(58\\) cm",
        "correct": false,
        "feedback": "Chose \\(58\\) cm. Divided the area by the height, \\(108 ÷ 12 = 9\\) cm, for AB and forgot the triangle's half, then \\(2 × (9 + 20) = 58\\) cm. Double first: \\(AB = 2 × 108 ÷ 12 = 18\\) cm, and \\(2 × (18 + 20) = 76\\) cm.",
        "misconceptionId": "G7-VOLLAYER:d21-A"
      },
      {
        "text": "\\(76\\) cm",
        "correct": true,
        "feedback": "Correct. Triangle ABD has base AB and height \\(12\\) cm, so \\(AB = 2 × 108 ÷ 12 = 216 ÷ 12 = 18\\) cm. The perimeter is \\(2 × (18 + 20) = 2 × 38 = 76\\) cm."
      },
      {
        "text": "\\(56\\) cm",
        "correct": false,
        "feedback": "Chose \\(56\\) cm. Added \\(AB = 18\\) cm twice but \\(AD = 20\\) cm only once, \\(18 + 18 + 20 = 56\\) cm. Both pairs of sides count: \\(2 × (18 + 20) = 76\\) cm.",
        "misconceptionId": "G7-INCOMPLETE:d21-C"
      },
      {
        "text": "\\(38\\) cm",
        "correct": false,
        "feedback": "Chose \\(38\\) cm. Added the two neighbouring sides, \\(18 + 20 = 38\\) cm, and stopped half way round. The perimeter is double that: \\(2 × 38 = 76\\) cm.",
        "misconceptionId": "G7-PERIMEXPR:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers a base found from the area of a triangle cut off by a diagonal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:d21-A",
        "description": "Chose \\(58\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the area by the height, \\(108 ÷ 12 = 9\\) cm, for AB and forgot the triangle's half, then \\(2 × (9 + 20) = 58\\) cm.",
        "remediation": "Double first: \\(AB = 2 × 108 ÷ 12 = 18\\) cm, and \\(2 × (18 + 20) = 76\\) cm."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d21-C",
        "description": "Chose \\(56\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(AB = 18\\) cm twice but \\(AD = 20\\) cm only once, \\(18 + 18 + 20 = 56\\) cm.",
        "remediation": "Both pairs of sides count: \\(2 × (18 + 20) = 76\\) cm."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d21-D",
        "description": "Chose \\(38\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Added the two neighbouring sides, \\(18 + 20 = 38\\) cm, and stopped half way round.",
        "remediation": "The perimeter is double that: \\(2 × 38 = 76\\) cm."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "The cuboid's volume is one third of a \\(12\\) cm cube's. Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 233.642 340.927\" width=\"233.642\" height=\"340.927\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 8 cm. The bottom edge of the right-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 8 cm. The bottom edge of the right-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled x. The figure is not drawn to scale.</title>\n<line class=\"edge-hidden\" x1=\"81.111\" y1=\"232.198\" x2=\"154.242\" y2=\"250.042\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"81.111\" y1=\"232.198\" x2=\"60\" y2=\"247.652\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"81.111\" y1=\"232.198\" x2=\"81.111\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"154.242\" y1=\"250.042\" x2=\"133.131\" y2=\"265.496\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"154.242\" y1=\"250.042\" x2=\"154.242\" y2=\"77.844\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"133.131\" y1=\"265.496\" x2=\"60\" y2=\"247.652\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"133.131\" y1=\"265.496\" x2=\"133.131\" y2=\"93.297\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"247.652\" x2=\"60\" y2=\"75.453\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"81.111\" y1=\"60\" x2=\"154.242\" y2=\"77.844\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"81.111\" y1=\"60\" x2=\"60\" y2=\"75.453\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"154.242\" y1=\"77.844\" x2=\"133.131\" y2=\"93.297\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"133.131\" y1=\"93.297\" x2=\"60\" y2=\"75.453\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"92.504\" y=\"273.219\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"dim-label\" x=\"156.612\" y=\"275.427\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n<text class=\"dim-label\" x=\"167.942\" y=\"163.943\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 18\\) cm",
        "correct": true,
        "feedback": "Correct. The cube holds \\(12 × 12 × 12 = 1728\\) cm³, a third is \\(1728 ÷ 3 = 576\\) cm³, and the base is \\(8 × 4 = 32\\), so \\(x = 576 ÷ 32 = 18\\) cm."
      },
      {
        "text": "\\(x = 54\\) cm",
        "correct": false,
        "feedback": "Chose \\(x = 54\\) cm. Divided the cube's whole volume by the base, \\(1728 ÷ 32 = 54\\), and never took a third. The cuboid holds \\(1728 ÷ 3 = 576\\), so \\(x = 576 ÷ 32 = 18\\).",
        "misconceptionId": "G7-VOLLAYER:d22-B"
      },
      {
        "text": "\\(x = 9\\) cm",
        "correct": false,
        "feedback": "Chose \\(x = 9\\) cm. Took the cube's surface area, \\(6 × 12 × 12 = 864\\), as its volume, then a third, \\(864 ÷ 3 = 288\\), and \\(288 ÷ 32 = 9\\). The volume is \\(12 × 12 × 12 = 1728\\), a third is \\(576\\), and \\(576 ÷ 32 = 18\\).",
        "misconceptionId": "G7-VOLSA:d22-C"
      },
      {
        "text": "\\(x = 12\\) cm",
        "correct": false,
        "feedback": "Chose \\(x = 12\\) cm. Copied the cube's edge, \\(12\\) cm, as the height, as if a third of the volume kept the same height; the bases differ. The cube holds \\(12 × 12 × 12 = 1728\\), a third is \\(576\\), and \\(576 ÷ 32 = 18\\).",
        "misconceptionId": "G7-SLANT:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing edge from a volume; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:d22-B",
        "description": "Chose \\(x = 54\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the cube's whole volume by the base, \\(1728 ÷ 32 = 54\\), and never took a third.",
        "remediation": "The cuboid holds \\(1728 ÷ 3 = 576\\), so \\(x = 576 ÷ 32 = 18\\)."
      },
      {
        "misconceptionId": "G7-VOLSA:d22-C",
        "description": "Chose \\(x = 9\\) cm",
        "rootCause": "Volume and Surface Area Confused — Took the cube's surface area, \\(6 × 12 × 12 = 864\\), as its volume, then a third, \\(864 ÷ 3 = 288\\), and \\(288 ÷ 32 = 9\\).",
        "remediation": "The volume is \\(12 × 12 × 12 = 1728\\), a third is \\(576\\), and \\(576 ÷ 32 = 18\\)."
      },
      {
        "misconceptionId": "G7-SLANT:d22-D",
        "description": "Chose \\(x = 12\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Copied the cube's edge, \\(12\\) cm, as the height, as if a third of the volume kept the same height; the bases differ.",
        "remediation": "The cube holds \\(12 × 12 × 12 = 1728\\), a third is \\(576\\), and \\(576 ÷ 32 = 18\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "\\(A = (a + b) ÷ 2 × h\\). A rectangle \\(4\\) cm wide has the same area. Find its length.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310.324 213.145\" width=\"310.324\" height=\"213.145\" role=\"img\" aria-label=\"A trapezium ABCD; sides labelled: AB is 22 cm; CD is 14 cm; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled 6 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A trapezium ABCD; sides labelled: AB is 22 cm; CD is 14 cm; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled 6 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"77.162,127.845 233.162,127.845 204.798,85.3 105.525,85.3\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.547 123.712 L 155.162 127.845 L 148.547 131.979\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.547 81.167 L 155.162 85.3 L 148.547 89.433\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"105.525\" y1=\"85.3\" x2=\"105.525\" y2=\"127.845\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 117.485 127.845 L 117.485 115.885 L 105.525 115.885\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"155.162\" y=\"147.645\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">22 cm</text>\n<text class=\"side-label\" x=\"155.162\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">14 cm</text>\n<text class=\"height-label\" x=\"125.545\" y=\"106.573\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"133.98\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"244.624\" y=\"133.98\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"210.932\" y=\"73.838\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"99.391\" y=\"73.838\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(54\\) cm",
        "correct": false,
        "feedback": "Chose \\(54\\) cm. Added the parallel sides and multiplied by the height without halving \\(((22 + 14) × 6 = 216)\\), then divided by the width \\((216 ÷ 4 = 54)\\); the area is \\(108\\), so the length is \\(108 ÷ 4 = 27\\).",
        "misconceptionId": "G7-TRIHALF:d23-A"
      },
      {
        "text": "\\(33\\) cm",
        "correct": false,
        "feedback": "Chose \\(33\\) cm. Used only the longer parallel side for the area \\((22 × 6 = 132)\\) and divided by the width \\((132 ÷ 4 = 33)\\); the area uses the average \\(18\\), so it is \\(18 × 6 = 108\\) and \\(108 ÷ 4 = 27\\).",
        "misconceptionId": "G7-BASEHEIGHT:d23-B"
      },
      {
        "text": "\\(27\\) cm",
        "correct": true,
        "feedback": "Correct. The trapezium is \\((22 + 14) ÷ 2 × 6 = 18 × 6 = 108\\) cm², and the rectangle's length is \\(108 ÷ 4 = 27\\) cm."
      },
      {
        "text": "\\(21\\) cm",
        "correct": false,
        "feedback": "Chose \\(21\\) cm. Used only the shorter parallel side for the area \\((14 × 6 = 84)\\) and divided by the width \\((84 ÷ 4 = 21)\\); the area uses the average \\(18\\), so it is \\(18 × 6 = 108\\) and \\(108 ÷ 4 = 27\\).",
        "misconceptionId": "G7-BASEHEIGHT:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing side from a trapezium area equal to a rectangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d23-A",
        "description": "Chose \\(54\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving \\(((22 + 14) × 6 = 216)\\), then divided by the width \\((216 ÷ 4 = 54)\\); the area is \\(108\\), so the length is \\(108 ÷ 4 = 27\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d23-B",
        "description": "Chose \\(33\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used only the longer parallel side for the area \\((22 × 6 = 132)\\) and divided by the width \\((132 ÷ 4 = 33)\\); the area uses the average \\(18\\), so it is \\(18 × 6 = 108\\) and \\(108 ÷ 4 = 27\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d23-D",
        "description": "Chose \\(21\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used only the shorter parallel side for the area \\((14 × 6 = 84)\\) and divided by the width \\((84 ÷ 4 = 21)\\); the area uses the average \\(18\\), so it is \\(18 × 6 = 108\\) and \\(108 ÷ 4 = 27\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "The total surface area is \\(736\\) cm². Find the height of the cuboid.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 269.262 352.076\" width=\"269.262\" height=\"352.076\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 8 cm. The bottom edge of the right-hand face is labelled 8 cm. The vertical edge on the right of the picture is labelled x cm. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 8 cm. The bottom edge of the right-hand face is labelled 8 cm. The vertical edge on the right of the picture is labelled x cm. The figure is not drawn to scale.</title>\n<line class=\"edge-hidden\" x1=\"100\" y1=\"232.198\" x2=\"169.282\" y2=\"249.103\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"100\" y1=\"232.198\" x2=\"60\" y2=\"261.478\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"100\" y1=\"232.198\" x2=\"100\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"169.282\" y1=\"249.103\" x2=\"129.282\" y2=\"278.383\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"169.282\" y1=\"249.103\" x2=\"169.282\" y2=\"76.905\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"129.282\" y1=\"278.383\" x2=\"60\" y2=\"261.478\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"129.282\" y1=\"278.383\" x2=\"129.282\" y2=\"106.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"261.478\" x2=\"60\" y2=\"89.28\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"100\" y1=\"60\" x2=\"169.282\" y2=\"76.905\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"100\" y1=\"60\" x2=\"60\" y2=\"89.28\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"169.282\" y1=\"76.905\" x2=\"129.282\" y2=\"106.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"129.282\" y1=\"106.185\" x2=\"60\" y2=\"89.28\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"90.58\" y=\"286.576\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"dim-label\" x=\"162.207\" y=\"281.401\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"dim-label\" x=\"193.272\" y=\"163.004\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(21\\) cm",
        "correct": false,
        "feedback": "Chose \\(21\\) cm. Took away one \\(8 × 8 = 64\\) cm² base only, \\(736 − 64 = 672\\), and divided by \\(2 × (8 + 8) = 32\\), giving \\(672 ÷ 32 = 21\\) cm; both bases come off, \\(736 − 128 = 608\\), and \\(608 ÷ 32 = 19\\) cm.",
        "misconceptionId": "G7-COMPOUND:d24-A"
      },
      {
        "text": "\\(23\\) cm",
        "correct": false,
        "feedback": "Chose \\(23\\) cm. Divided the whole surface by \\(32\\) without taking the two bases away, \\(736 ÷ 32 = 23\\) cm; the two bases are \\(2 × 64 = 128\\) cm² and are not part of the four sides, so \\(608 ÷ 32 = 19\\) cm.",
        "misconceptionId": "G7-FACECOUNT:d24-B"
      },
      {
        "text": "\\(38\\) cm",
        "correct": false,
        "feedback": "Chose \\(38\\) cm. Divided the sides' area by \\(8 + 8 = 16\\) instead of \\(2 × (8 + 8) = 32\\), \\(608 ÷ 16 = 38\\) cm; the four sides go round the box once, \\(2 × 16 = 32\\), so \\(608 ÷ 32 = 19\\) cm.",
        "misconceptionId": "G7-FACECOUNT:d24-C"
      },
      {
        "text": "\\(19\\) cm",
        "correct": true,
        "feedback": "Correct. The two bases are \\(2 × 8 × 8 = 128\\) cm², so the four sides are \\(736 − 128 = 608\\) cm²; they wrap round \\(2 × (8 + 8) = 32\\) cm, so the height is \\(608 ÷ 32 = 19\\) cm."
      }
    ],
    "backward": "No Stage 7 source covers a missing edge of a cuboid from its surface area; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPOUND:d24-A",
        "description": "Chose \\(21\\) cm",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away one \\(8 × 8 = 64\\) cm² base only, \\(736 − 64 = 672\\), and divided by \\(2 × (8 + 8) = 32\\), giving \\(672 ÷ 32 = 21\\) cm; both bases come off, \\(736 − 128 = 608\\), and \\(608 ÷ 32 = 19\\) cm.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d24-B",
        "description": "Chose \\(23\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Divided the whole surface by \\(32\\) without taking the two bases away, \\(736 ÷ 32 = 23\\) cm; the two bases are \\(2 × 64 = 128\\) cm² and are not part of the four sides, so \\(608 ÷ 32 = 19\\) cm.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d24-C",
        "description": "Chose \\(38\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Divided the sides' area by \\(8 + 8 = 16\\) instead of \\(2 × (8 + 8) = 32\\), \\(608 ÷ 16 = 38\\) cm; the four sides go round the box once, \\(2 × 16 = 32\\), so \\(608 ÷ 32 = 19\\) cm.",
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
    "question": "A tray top is \\(300\\) cm². It is \\(20\\) cm longer than wide. Find its longer side.",
    "options": [
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Found both sides (\\(30\\) cm and \\(10\\) cm) and gave the shorter one; the question asks for the longer side, which is \\(30\\) cm.",
        "misconceptionId": "G7-WRONGQ:r1-A"
      },
      {
        "text": "\\(15\\) cm",
        "correct": false,
        "feedback": "Chose \\(15\\) cm. Divided the area by the difference \\((300 ÷ 20 = 15)\\), as if the \\(20\\) cm were the other side; the sides are the pair with product \\(300\\) and difference \\(20\\), which is \\(30\\) and \\(10\\).",
        "misconceptionId": "G7-PAIRS:r1-B"
      },
      {
        "text": "\\(25\\) cm",
        "correct": false,
        "feedback": "Chose \\(25\\) cm. Used \\(25\\) and \\(12\\), whose product is \\(300\\), without checking the difference; \\(25 − 12 = 13\\) and not \\(20\\), so the sides are \\(30\\) and \\(10\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(30\\) cm",
        "correct": true,
        "feedback": "Correct. The pair with product \\(300\\) and difference \\(20\\) is \\(30\\) and \\(10\\) (\\(30 × 10 = 300\\), \\(30 − 10 = 20\\)), so the longer side is \\(30\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing side of a rectangle from its area or perimeter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r1-A",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Wrong Value Reported — Found both sides (\\(30\\) cm and \\(10\\) cm) and gave the shorter one; the question asks for the longer side, which is \\(30\\) cm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PAIRS:r1-B",
        "description": "Chose \\(15\\) cm",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Divided the area by the difference \\((300 ÷ 20 = 15)\\), as if the \\(20\\) cm were the other side; the sides are the pair with product \\(300\\) and difference \\(20\\), which is \\(30\\) and \\(10\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-C",
        "description": "Chose \\(25\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(25\\) and \\(12\\), whose product is \\(300\\), without checking the difference; \\(25 − 12 = 13\\) and not \\(20\\), so the sides are \\(30\\) and \\(10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "\\(5\\) miles = \\(8\\) km. A trail is \\(65\\) miles. Meera cycles \\(32\\) km, then \\(15\\) miles. Miles left?",
    "options": [
      {
        "text": "\\(18\\) miles",
        "correct": false,
        "feedback": "Chose \\(18\\) miles. Used the \\(32\\) km as \\(32\\) miles (\\(32 + 15 = 47\\), \\(65 − 47 = 18\\)) without converting; \\(32\\) km is \\(4\\) lots of \\(8\\) km, so \\(20\\) miles, and \\(20 + 15 = 35\\), \\(65 − 35 = 30\\).",
        "misconceptionId": "G7-HAUNIT:r2-A"
      },
      {
        "text": "\\(30\\) miles",
        "correct": true,
        "feedback": "Correct. \\(32 ÷ 8 = 4\\) lots of \\(8\\) km, so \\(4 × 5 = 20\\) miles; \\(20 + 15 = 35\\) miles ridden, and \\(65 − 35 = 30\\) miles left."
      },
      {
        "text": "\\(35\\) miles",
        "correct": false,
        "feedback": "Chose \\(35\\) miles. Stopped at the total ridden, \\(20 + 15 = 35\\), without taking it from the trail; the question is how far is left, \\(65 − 35 = 30\\).",
        "misconceptionId": "G7-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(46\\) miles",
        "correct": false,
        "feedback": "Chose \\(46\\) miles. Counted the \\(32\\) km as \\(4\\) (the number of \\(8\\) km lots), added the \\(15\\) to get \\(19\\) and took that from \\(65\\); each lot is \\(5\\) miles, so the km leg is \\(20\\) and \\(65 − 35 = 30\\).",
        "misconceptionId": "G7-HAUNIT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the conversion of kilometres to miles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:r2-A",
        "description": "Chose \\(18\\) miles",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Used the \\(32\\) km as \\(32\\) miles (\\(32 + 15 = 47\\), \\(65 − 47 = 18\\)) without converting; \\(32\\) km is \\(4\\) lots of \\(8\\) km, so \\(20\\) miles, and \\(20 + 15 = 35\\), \\(65 − 35 = 30\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r2-C",
        "description": "Chose \\(35\\) miles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped at the total ridden, \\(20 + 15 = 35\\), without taking it from the trail; the question is how far is left, \\(65 − 35 = 30\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-HAUNIT:r2-D",
        "description": "Chose \\(46\\) miles",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Counted the \\(32\\) km as \\(4\\) (the number of \\(8\\) km lots), added the \\(15\\) to get \\(19\\) and took that from \\(65\\); each lot is \\(5\\) miles, so the km leg is \\(20\\) and \\(65 − 35 = 30\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "A ribbon runs round parallelogram ABCD. Triangle ABC has area \\(120\\) cm². Find the ribbon length.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 364.563 246.233\" width=\"364.563\" height=\"246.233\" role=\"img\" aria-label=\"A parallelogram ABCD; sides labelled: DA is 13 cm; a dashed diagonal AC; a dashed height from D perpendicular to AB, labelled 12 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A parallelogram ABCD; sides labelled: DA is 13 cm; a dashed diagonal AC; a dashed height from D perpendicular to AB, labelled 12 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"93.046,169.917 249.046,169.917 288.046,76.317 132.046,76.317\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"93.046\" y1=\"169.917\" x2=\"288.046\" y2=\"76.317\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"height\" x1=\"132.046\" y1=\"76.317\" x2=\"132.046\" y2=\"169.917\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 144.006 169.917 L 144.006 157.957 L 132.046 157.957\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"80.19\" y=\"109.635\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">13 cm</text>\n<text class=\"height-label\" x=\"156.066\" y=\"113.757\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">12 cm</text>\n<text class=\"vertex\" x=\"82.229\" y=\"177.128\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"256.257\" y=\"180.733\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"298.863\" y=\"69.106\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"124.835\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(46\\) cm",
        "correct": false,
        "feedback": "Chose \\(46\\) cm. Divided the area by the height, \\(120 ÷ 12 = 10\\) cm, for AB and forgot the triangle's half, then \\(2 × (10 + 13) = 46\\) cm. Double first: \\(AB = 2 × 120 ÷ 12 = 20\\) cm, and \\(2 × (20 + 13) = 66\\) cm.",
        "misconceptionId": "G7-VOLLAYER:r3-A"
      },
      {
        "text": "\\(64\\) cm",
        "correct": false,
        "feedback": "Chose \\(64\\) cm. Used the height \\(12\\) cm in place of the side AD, \\(2 × (20 + 12) = 64\\) cm. The ribbon runs along \\(AD = 13\\) cm and the height is not a side: \\(2 × (20 + 13) = 66\\) cm.",
        "misconceptionId": "G7-VOLLAYER:r3-B"
      },
      {
        "text": "\\(66\\) cm",
        "correct": true,
        "feedback": "Correct. Triangle ABC has base AB and height \\(12\\) cm, so \\(AB = 2 × 120 ÷ 12 = 240 ÷ 12 = 20\\) cm. The ribbon is \\(2 × (20 + 13) = 2 × 33 = 66\\) cm."
      },
      {
        "text": "\\(80\\) cm",
        "correct": false,
        "feedback": "Chose \\(80\\) cm. Treated all four sides as equal to \\(AB = 20\\) cm, \\(4 × 20 = 80\\) cm. A parallelogram has two sides of each length: \\(2 × (20 + 13) = 66\\) cm.",
        "misconceptionId": "G7-FACECOUNT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a base found from a triangle's area and then the perimeter of a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:r3-A",
        "description": "Chose \\(46\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Divided the area by the height, \\(120 ÷ 12 = 10\\) cm, for AB and forgot the triangle's half, then \\(2 × (10 + 13) = 46\\) cm.",
        "remediation": "Double first: \\(AB = 2 × 120 ÷ 12 = 20\\) cm, and \\(2 × (20 + 13) = 66\\) cm."
      },
      {
        "misconceptionId": "G7-VOLLAYER:r3-B",
        "description": "Chose \\(64\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Used the height \\(12\\) cm in place of the side AD, \\(2 × (20 + 12) = 64\\) cm.",
        "remediation": "The ribbon runs along \\(AD = 13\\) cm and the height is not a side: \\(2 × (20 + 13) = 66\\) cm."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r3-D",
        "description": "Chose \\(80\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Treated all four sides as equal to \\(AB = 20\\) cm, \\(4 × 20 = 80\\) cm.",
        "remediation": "A parallelogram has two sides of each length: \\(2 × (20 + 13) = 66\\) cm."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "A \\(14\\) m cube has twice the volume of this tank. Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 204.286 335.78\" width=\"204.286\" height=\"335.78\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 7 m. The bottom edge of the right-hand face is labelled 7 m. The vertical edge on the right of the picture is labelled x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 7 m. The bottom edge of the right-hand face is labelled 7 m. The vertical edge on the right of the picture is labelled x. The figure is not drawn to scale.</title>\n<line class=\"edge-hidden\" x1=\"83.75\" y1=\"232.198\" x2=\"124.886\" y2=\"242.236\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"83.75\" y1=\"232.198\" x2=\"60\" y2=\"249.583\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"83.75\" y1=\"232.198\" x2=\"83.75\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"124.886\" y1=\"242.236\" x2=\"101.136\" y2=\"259.621\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"124.886\" y1=\"242.236\" x2=\"124.886\" y2=\"70.037\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"101.136\" y1=\"259.621\" x2=\"60\" y2=\"249.583\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"101.136\" y1=\"259.621\" x2=\"101.136\" y2=\"87.422\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"249.583\" x2=\"60\" y2=\"77.385\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"83.75\" y1=\"60\" x2=\"124.886\" y2=\"70.037\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"83.75\" y1=\"60\" x2=\"60\" y2=\"77.385\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"124.886\" y1=\"70.037\" x2=\"101.136\" y2=\"87.422\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"101.136\" y1=\"87.422\" x2=\"60\" y2=\"77.385\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"76.743\" y=\"270.28\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">7 m</text>\n<text class=\"dim-label\" x=\"124.471\" y=\"266.584\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">7 m</text>\n<text class=\"dim-label\" x=\"138.586\" y=\"156.136\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 28\\) m",
        "correct": true,
        "feedback": "Correct. The cube holds \\(14 × 14 × 14 = 2744\\) m³, the tank holds half, \\(2744 ÷ 2 = 1372\\) m³, and the base is \\(7 × 7 = 49\\), so \\(x = 1372 ÷ 49 = 28\\) m."
      },
      {
        "text": "\\(x = 56\\) m",
        "correct": false,
        "feedback": "Chose \\(x = 56\\) m. Divided the cube's whole volume by the base, \\(2744 ÷ 49 = 56\\), and never took the half. The tank holds \\(2744 ÷ 2 = 1372\\), so \\(x = 1372 ÷ 49 = 28\\).",
        "misconceptionId": "G7-TRIHALF:r4-B"
      },
      {
        "text": "\\(x = 7\\) m",
        "correct": false,
        "feedback": "Chose \\(x = 7\\) m. Halved the cube's edge instead of its volume, \\(14 ÷ 2 = 7\\), so a cube of \\(7\\) m holds \\(7 × 7 × 7 = 343\\) and \\(343 ÷ 49 = 7\\). Half the volume is \\(2744 ÷ 2 = 1372\\), and \\(1372 ÷ 49 = 28\\).",
        "misconceptionId": "G7-TRIHALF:r4-C"
      },
      {
        "text": "\\(x = 98\\) m",
        "correct": false,
        "feedback": "Chose \\(x = 98\\) m. Added the two base edges, \\(7 + 7 = 14\\), and used the sum as the base, \\(1372 ÷ 14 = 98\\). The base is the product \\(7 × 7 = 49\\), so \\(x = 1372 ÷ 49 = 28\\).",
        "misconceptionId": "G7-AREAPERIM:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing edge from a volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r4-B",
        "description": "Chose \\(x = 56\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the cube's whole volume by the base, \\(2744 ÷ 49 = 56\\), and never took the half.",
        "remediation": "The tank holds \\(2744 ÷ 2 = 1372\\), so \\(x = 1372 ÷ 49 = 28\\)."
      },
      {
        "misconceptionId": "G7-TRIHALF:r4-C",
        "description": "Chose \\(x = 7\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the cube's edge instead of its volume, \\(14 ÷ 2 = 7\\), so a cube of \\(7\\) m holds \\(7 × 7 × 7 = 343\\) and \\(343 ÷ 49 = 7\\).",
        "remediation": "Half the volume is \\(2744 ÷ 2 = 1372\\), and \\(1372 ÷ 49 = 28\\)."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r4-D",
        "description": "Chose \\(x = 98\\) m",
        "rootCause": "Area and Perimeter Confused — Added the two base edges, \\(7 + 7 = 14\\), and used the sum as the base, \\(1372 ÷ 14 = 98\\).",
        "remediation": "The base is the product \\(7 × 7 = 49\\), so \\(x = 1372 ÷ 49 = 28\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "\\(A = (a + b) ÷ 2 × h\\). A rectangle \\(10\\) m long has the same area as the plot. Find its width.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310.324 209.6\" width=\"310.324\" height=\"209.6\" role=\"img\" aria-label=\"A trapezium ABCD; sides labelled: AB is 24 m; CD is 16 m; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled 6 m, with a right-angle square where it meets AB. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A trapezium ABCD; sides labelled: AB is 24 m; CD is 16 m; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled 6 m, with a right-angle square where it meets AB. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"77.162,124.3 233.162,124.3 207.162,85.3 103.162,85.3\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.547 120.167 L 155.162 124.3 L 148.547 128.433\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.547 81.167 L 155.162 85.3 L 148.547 89.433\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"103.162\" y1=\"85.3\" x2=\"103.162\" y2=\"124.3\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 115.122 124.3 L 115.122 112.34 L 103.162 112.34\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"155.162\" y=\"144.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">24 m</text>\n<text class=\"side-label\" x=\"155.162\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">16 m</text>\n<text class=\"height-label\" x=\"119.182\" y=\"100.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 m</text>\n<text class=\"vertex\" x=\"65.7\" y=\"130.434\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"244.624\" y=\"130.434\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"213.296\" y=\"73.838\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"97.028\" y=\"73.838\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) m",
        "correct": true,
        "feedback": "Correct. The plot is \\((24 + 16) ÷ 2 × 6 = 20 × 6 = 120\\) m², and the rectangle's width is \\(120 ÷ 10 = 12\\) m."
      },
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. Divided the area \\(120\\) by the plot's height \\(6\\) \\((120 ÷ 6 = 20)\\) instead of the rectangle's length \\(10\\); the rectangle's width is \\(120 ÷ 10 = 12\\).",
        "misconceptionId": "G7-BASEHEIGHT:r5-B"
      },
      {
        "text": "\\(24\\) m",
        "correct": false,
        "feedback": "Chose \\(24\\) m. Added the parallel sides and multiplied by the height without halving \\(((24 + 16) × 6 = 240)\\), then divided by the length \\((240 ÷ 10 = 24)\\); the area is \\(120\\), so the width is \\(120 ÷ 10 = 12\\).",
        "misconceptionId": "G7-TRIHALF:r5-C"
      },
      {
        "text": "\\(5\\) m",
        "correct": false,
        "feedback": "Chose \\(5\\) m. Divided the area \\(120\\) by the longer parallel side \\(24\\) \\((120 ÷ 24 = 5)\\) instead of the rectangle's length \\(10\\); the rectangle's width is \\(120 ÷ 10 = 12\\).",
        "misconceptionId": "G7-BASEHEIGHT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing side from a trapezium area equal to a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BASEHEIGHT:r5-B",
        "description": "Chose \\(20\\) m",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Divided the area \\(120\\) by the plot's height \\(6\\) \\((120 ÷ 6 = 20)\\) instead of the rectangle's length \\(10\\); the rectangle's width is \\(120 ÷ 10 = 12\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      },
      {
        "misconceptionId": "G7-TRIHALF:r5-C",
        "description": "Chose \\(24\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving \\(((24 + 16) × 6 = 240)\\), then divided by the length \\((240 ÷ 10 = 24)\\); the area is \\(120\\), so the width is \\(120 ÷ 10 = 12\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:r5-D",
        "description": "Chose \\(5\\) m",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Divided the area \\(120\\) by the longer parallel side \\(24\\) \\((120 ÷ 24 = 5)\\) instead of the rectangle's length \\(10\\); the rectangle's width is \\(120 ÷ 10 = 12\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "A closed box has surface area \\(648\\) cm². Find the height of the box.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 341.733 364.671\" width=\"341.733\" height=\"364.671\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 12 cm. The bottom edge of the right-hand face is labelled 6 cm. The vertical edge on the right of the picture is labelled x cm. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 12 cm. The bottom edge of the right-hand face is labelled 6 cm. The vertical edge on the right of the picture is labelled x cm. The figure is not drawn to scale.</title>\n<line class=\"edge-hidden\" x1=\"100.714\" y1=\"232.198\" x2=\"241.753\" y2=\"266.612\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"100.714\" y1=\"232.198\" x2=\"60\" y2=\"262.001\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"100.714\" y1=\"232.198\" x2=\"100.714\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"241.753\" y1=\"266.612\" x2=\"201.038\" y2=\"296.414\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"241.753\" y1=\"266.612\" x2=\"241.753\" y2=\"94.413\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"201.038\" y1=\"296.414\" x2=\"60\" y2=\"262.001\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"201.038\" y1=\"296.414\" x2=\"201.038\" y2=\"124.216\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"262.001\" x2=\"60\" y2=\"89.803\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"100.714\" y1=\"60\" x2=\"241.753\" y2=\"94.413\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"100.714\" y1=\"60\" x2=\"60\" y2=\"89.803\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"241.753\" y1=\"94.413\" x2=\"201.038\" y2=\"124.216\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"201.038\" y1=\"124.216\" x2=\"60\" y2=\"89.803\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"126.222\" y=\"296.82\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">12 cm</text>\n<text class=\"dim-label\" x=\"234.321\" y=\"299.171\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"dim-label\" x=\"265.743\" y=\"180.512\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Took away one \\(12 × 6 = 72\\) cm² base only, \\(648 − 72 = 576\\), and divided by \\(36\\), \\(576 ÷ 36 = 16\\) cm; both bases come off, \\(648 − 144 = 504\\), and \\(504 ÷ 36 = 14\\) cm.",
        "misconceptionId": "G7-COMPOUND:r6-A"
      },
      {
        "text": "\\(14\\) cm",
        "correct": true,
        "feedback": "Correct. The two bases are \\(2 × 12 × 6 = 144\\) cm², so the four sides are \\(648 − 144 = 504\\) cm²; they wrap round \\(2 × (12 + 6) = 36\\) cm, so the height is \\(504 ÷ 36 = 14\\) cm."
      },
      {
        "text": "\\(21\\) cm",
        "correct": false,
        "feedback": "Chose \\(21\\) cm. Counted only the two long walls, \\(2 × 12 = 24\\), and divided the sides' area by it, \\(504 ÷ 24 = 21\\) cm; the four walls go round \\(2 × (12 + 6) = 36\\) cm, so \\(504 ÷ 36 = 14\\) cm.",
        "misconceptionId": "G7-FACECOUNT:r6-C"
      },
      {
        "text": "\\(42\\) cm",
        "correct": false,
        "feedback": "Chose \\(42\\) cm. Counted only the two short walls, \\(2 × 6 = 12\\), and divided the sides' area by it, \\(504 ÷ 12 = 42\\) cm; all four walls count, so \\(504 ÷ 36 = 14\\) cm.",
        "misconceptionId": "G7-FACECOUNT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing edge of a cuboid from its surface area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPOUND:r6-A",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away one \\(12 × 6 = 72\\) cm² base only, \\(648 − 72 = 576\\), and divided by \\(36\\), \\(576 ÷ 36 = 16\\) cm; both bases come off, \\(648 − 144 = 504\\), and \\(504 ÷ 36 = 14\\) cm.",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r6-C",
        "description": "Chose \\(21\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only the two long walls, \\(2 × 12 = 24\\), and divided the sides' area by it, \\(504 ÷ 24 = 21\\) cm; the four walls go round \\(2 × (12 + 6) = 36\\) cm, so \\(504 ÷ 36 = 14\\) cm.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r6-D",
        "description": "Chose \\(42\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted only the two short walls, \\(2 × 6 = 12\\), and divided the sides' area by it, \\(504 ÷ 12 = 42\\) cm; all four walls count, so \\(504 ÷ 36 = 14\\) cm.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "The yard shown has perimeter \\(94\\) m. Find its area.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 798.0 564.0\" width=\"798.0\" height=\"564.0\" role=\"img\" aria-label=\"A shape made of a rectangle 25 m wide and 16 m tall with a rectangle cut out of its left edge. The cut-out rectangle is on the left edge, centred along it, and is 5 m wide along the edge and x m deep. Its opening is drawn as a dashed line. The whole shape is shaded. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 25 m wide and 16 m tall with a rectangle cut out of its left edge. The cut-out rectangle is on the left edge, centred along it, and is 5 m wide along the edge and x m deep. Its opening is drawn as a dashed line. The whole shape is shaded. The figure is not drawn to scale.</title>\n<path class=\"shade\" d=\"M 74.0 490.0 L 724.0 490.0 L 724.0 74.0 L 74.0 74.0 L 74.0 217.0 L 230.0 217.0 L 230.0 347.0 L 74.0 347.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 490.0 L 724.0 490.0 L 724.0 74.0 L 74.0 74.0 L 74.0 217.0 L 230.0 217.0 L 230.0 347.0 L 74.0 347.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"74.0\" y1=\"347.0\" x2=\"74.0\" y2=\"217.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"516.0\" x2=\"724.0\" y2=\"516.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"512.0\" x2=\"74.0\" y2=\"520.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"724.0\" y1=\"512.0\" x2=\"724.0\" y2=\"520.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"399.0\" y=\"533.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25 m</text>\n<line class=\"dim\" data-key=\"h\" x1=\"750.0\" y1=\"490.0\" x2=\"750.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"746.0\" y1=\"490.0\" x2=\"754.0\" y2=\"490.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"746.0\" y1=\"74.0\" x2=\"754.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"756.0\" y=\"286.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16 m</text>\n<line class=\"dim\" data-key=\"width\" x1=\"48.0\" y1=\"347.0\" x2=\"48.0\" y2=\"217.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"width\" x1=\"44.0\" y1=\"347.0\" x2=\"52.0\" y2=\"347.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"width\" x1=\"44.0\" y1=\"217.0\" x2=\"52.0\" y2=\"217.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"width\" x=\"42.0\" y=\"286.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5 m</text>\n<text class=\"altlabel\" data-key=\"depth\" x=\"152.0\" y=\"338.4\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">x m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(400\\) m²",
        "correct": false,
        "feedback": "Chose \\(400\\) m². Found the whole rectangle \\((25 × 16 = 400)\\) and did not take away the notch; the perimeter gives \\(2x = 94 − 82 = 12\\) and \\(x = 6\\), so the notch is \\(5 × 6 = 30\\) m² and the area is \\(400 − 30 = 370\\) m².",
        "misconceptionId": "G7-TRIHALF:r7-A"
      },
      {
        "text": "\\(388\\) m²",
        "correct": false,
        "feedback": "Chose \\(388\\) m². Took the extra \\(12\\) m of perimeter \\((94 − 82 = 12)\\) straight off the area \\((400 − 12 = 388)\\); that \\(12\\) m is two depths, so \\(x = 6\\), the notch is \\(5 × 6 = 30\\) m², and the area is \\(400 − 30 = 370\\) m².",
        "misconceptionId": "G7-AREAPERIM:r7-B"
      },
      {
        "text": "\\(370\\) m²",
        "correct": true,
        "feedback": "Correct. The whole rectangle has perimeter \\(2 × (25 + 16) = 82\\) m and the notch adds two depths, so \\(2x = 94 − 82 = 12\\) and \\(x = 6\\); the area is \\(25 × 16 − 5 × 6 = 400 − 30 = 370\\) m²."
      },
      {
        "text": "\\(375\\) m²",
        "correct": false,
        "feedback": "Chose \\(375\\) m². Took the notch's depth to be its width of \\(5\\) m and removed a square (\\(5 × 5 = 25\\), and \\(400 − 25 = 375\\)); the perimeter gives \\(94 − 82 = 12 = 2x\\), so \\(x = 6\\) and the notch is \\(5 × 6 = 30\\) m².",
        "misconceptionId": "G7-AREAPERIM:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a compound shape made of rectangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r7-A",
        "description": "Chose \\(400\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the whole rectangle \\((25 × 16 = 400)\\) and did not take away the notch; the perimeter gives \\(2x = 94 − 82 = 12\\) and \\(x = 6\\), so the notch is \\(5 × 6 = 30\\) m² and the area is \\(400 − 30 = 370\\) m².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r7-B",
        "description": "Chose \\(388\\) m²",
        "rootCause": "Area and Perimeter Confused — Took the extra \\(12\\) m of perimeter \\((94 − 82 = 12)\\) straight off the area \\((400 − 12 = 388)\\); that \\(12\\) m is two depths, so \\(x = 6\\), the notch is \\(5 × 6 = 30\\) m², and the area is \\(400 − 30 = 370\\) m².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r7-D",
        "description": "Chose \\(375\\) m²",
        "rootCause": "Area and Perimeter Confused — Took the notch's depth to be its width of \\(5\\) m and removed a square (\\(5 × 5 = 25\\), and \\(400 − 25 = 375\\)); the perimeter gives \\(94 − 82 = 12 = 2x\\), so \\(x = 6\\) and the notch is \\(5 × 6 = 30\\) m².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "A \\(60\\) m² wall has a \\(3\\) m² chart and two posters of \\(20000\\) cm² each. Find the bare wall in m².",
    "options": [
      {
        "text": "\\(7\\) m²",
        "correct": false,
        "feedback": "Chose \\(7\\) m². Added the posters' \\(4\\) m² and the chart's \\(3\\) m² \\((4 + 3 = 7)\\) and gave the covered area; the bare wall is what is left, \\(60 − 7 = 53\\).",
        "misconceptionId": "G7-FACECOUNT:r8-A"
      },
      {
        "text": "\\(55\\) m²",
        "correct": false,
        "feedback": "Chose \\(55\\) m². Counted only one poster \\((60 − 2 − 3 = 55)\\); there are two posters, so \\(4 + 3 = 7\\) m² is covered and \\(60 − 7 = 53\\).",
        "misconceptionId": "G7-COUNT:r8-B"
      },
      {
        "text": "\\(17\\) m²",
        "correct": false,
        "feedback": "Chose \\(17\\) m². Divided \\(20000\\) by \\(1000\\) to get \\(20\\) m² a poster (\\(2 × 20 = 40\\), \\(40 + 3 = 43\\), \\(60 − 43 = 17\\)); \\(1\\) m² is \\(10000\\) cm², so a poster is \\(2\\) m² and \\(60 − 7 = 53\\).",
        "misconceptionId": "G7-HAUNIT:r8-C"
      },
      {
        "text": "\\(53\\) m²",
        "correct": true,
        "feedback": "Correct. \\(20000 ÷ 10000 = 2\\) m² a poster, \\(2 × 2 = 4\\) m² for two, \\(4 + 3 = 7\\) m² covered, and \\(60 − 7 = 53\\) m²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the conversion between cm² and m².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:r8-A",
        "description": "Chose \\(7\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the posters' \\(4\\) m² and the chart's \\(3\\) m² \\((4 + 3 = 7)\\) and gave the covered area; the bare wall is what is left, \\(60 − 7 = 53\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-COUNT:r8-B",
        "description": "Chose \\(55\\) m²",
        "rootCause": "Counting Off-By-One — Counted only one poster \\((60 − 2 − 3 = 55)\\); there are two posters, so \\(4 + 3 = 7\\) m² is covered and \\(60 − 7 = 53\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-HAUNIT:r8-C",
        "description": "Chose \\(17\\) m²",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Divided \\(20000\\) by \\(1000\\) to get \\(20\\) m² a poster (\\(2 × 20 = 40\\), \\(40 + 3 = 43\\), \\(60 − 43 = 17\\)); \\(1\\) m² is \\(10000\\) cm², so a poster is \\(2\\) m² and \\(60 − 7 = 53\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Which piece has the greatest perpendicular height?",
    "options": [
      {
        "text": "Tile: parallelogram, area \\(120\\) cm², base \\(8\\) cm, slant \\(20\\) cm",
        "correct": true,
        "feedback": "Correct. Heights: triangle \\(2 × 104 ÷ 16 = 13\\) cm; parallelograms \\(144 ÷ 12 = 12\\) cm, \\(70 ÷ 7 = 10\\) cm and \\(120 ÷ 8 = 15\\) cm. The greatest is \\(15\\) cm."
      },
      {
        "text": "Tile: parallelogram, area \\(144\\) cm², base \\(12\\) cm, slant \\(16\\) cm",
        "correct": false,
        "feedback": "Chose Tile: parallelogram, area \\(144\\) cm², base \\(12\\) cm, slant \\(16\\) cm. Picked the piece with the most area, \\(144\\) cm², and did not work out its height. That height is \\(144 ÷ 12 = 12\\) cm, which is less than \\(120 ÷ 8 = 15\\) cm.",
        "misconceptionId": "G7-BASEHEIGHT:r9-B"
      },
      {
        "text": "Tile: parallelogram, area \\(70\\) cm², base \\(7\\) cm, slant \\(14\\) cm",
        "correct": false,
        "feedback": "Chose Tile: parallelogram, area \\(70\\) cm², base \\(7\\) cm, slant \\(14\\) cm. Reasoned that a smaller base gives a larger quotient and so chose the narrowest tile, ignoring that the areas differ. Its height is \\(70 ÷ 7 = 10\\) cm, which is less than \\(120 ÷ 8 = 15\\) cm.",
        "misconceptionId": "G7-BASEHEIGHT:r9-C"
      },
      {
        "text": "Sail: triangle, area \\(104\\) cm², base \\(16\\) cm",
        "correct": false,
        "feedback": "Chose Sail: triangle, area \\(104\\) cm², base \\(16\\) cm. Divided each tile's area by its slant side instead of its base: \\(144 ÷ 16 = 9\\), \\(70 ÷ 14 = 5\\) and \\(120 ÷ 20 = 6\\), so the sail's \\(13\\) cm looked greatest. With the bases, \\(120 ÷ 8 = 15\\) cm is more than \\(2 × 104 ÷ 16 = 13\\) cm.",
        "misconceptionId": "G7-SLANT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the missing heights of a triangle and a parallelogram from their areas.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BASEHEIGHT:r9-B",
        "description": "Chose Tile: parallelogram, area \\(144\\) cm², base \\(12\\) cm, slant \\(16\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Picked the piece with the most area, \\(144\\) cm², and did not work out its height.",
        "remediation": "That height is \\(144 ÷ 12 = 12\\) cm, which is less than \\(120 ÷ 8 = 15\\) cm."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:r9-C",
        "description": "Chose Tile: parallelogram, area \\(70\\) cm², base \\(7\\) cm, slant \\(14\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Reasoned that a smaller base gives a larger quotient and so chose the narrowest tile, ignoring that the areas differ.",
        "remediation": "Its height is \\(70 ÷ 7 = 10\\) cm, which is less than \\(120 ÷ 8 = 15\\) cm."
      },
      {
        "misconceptionId": "G7-SLANT:r9-D",
        "description": "Chose Sail: triangle, area \\(104\\) cm², base \\(16\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Divided each tile's area by its slant side instead of its base: \\(144 ÷ 16 = 9\\), \\(70 ÷ 14 = 5\\) and \\(120 ÷ 20 = 6\\), so the sail's \\(13\\) cm looked greatest.",
        "remediation": "With the bases, \\(120 ÷ 8 = 15\\) cm is more than \\(2 × 104 ÷ 16 = 13\\) cm."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Rice from an \\(8\\) cm cube is poured in. Find the empty height above it.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 215.051 327.158\" width=\"215.051\" height=\"327.158\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 8 cm. The bottom edge of the right-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled 39 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 8 cm. The bottom edge of the right-hand face is labelled 4 cm. The vertical edge on the right of the picture is labelled 39 cm.</title>\n<line class=\"edge-hidden\" x1=\"72.919\" y1=\"232.198\" x2=\"106.671\" y2=\"240.434\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"72.919\" y1=\"232.198\" x2=\"63.175\" y2=\"239.331\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"72.919\" y1=\"232.198\" x2=\"72.919\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.671\" y1=\"240.434\" x2=\"96.928\" y2=\"247.566\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.671\" y1=\"240.434\" x2=\"106.671\" y2=\"68.236\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"96.928\" y1=\"247.566\" x2=\"63.175\" y2=\"239.331\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"96.928\" y1=\"247.566\" x2=\"96.928\" y2=\"75.368\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"63.175\" y1=\"239.331\" x2=\"63.175\" y2=\"67.132\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"72.919\" y1=\"60\" x2=\"106.671\" y2=\"68.236\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"72.919\" y1=\"60\" x2=\"63.175\" y2=\"67.132\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.671\" y1=\"68.236\" x2=\"96.928\" y2=\"75.368\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"96.928\" y1=\"75.368\" x2=\"63.175\" y2=\"67.132\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"75.99\" y=\"260.094\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"dim-label\" x=\"114.725\" y=\"261.658\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n<text class=\"dim-label\" x=\"134.861\" y=\"154.335\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">39 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Divided the cube's volume by the base area, \\(512 ÷ 32 = 16\\), which is the depth of the rice, not the empty height above it. The gap is \\(39 − 16 = 23\\) cm.",
        "misconceptionId": "G7-VOLSA:r10-A"
      },
      {
        "text": "\\(27\\) cm",
        "correct": false,
        "feedback": "Chose \\(27\\) cm. Took the cube's surface area, \\(6 × 8 × 8 = 384\\), as its volume, \\(384 ÷ 32 = 12\\), and \\(39 − 12 = 27\\). The volume is \\(8 × 8 × 8 = 512\\), so the depth is \\(512 ÷ 32 = 16\\) and \\(39 − 16 = 23\\) cm.",
        "misconceptionId": "G7-VOLSA:r10-B"
      },
      {
        "text": "\\(23\\) cm",
        "correct": true,
        "feedback": "Correct. The cube holds \\(8 × 8 × 8 = 512\\) cm³ and the base is \\(8 × 4 = 32\\), so the rice is \\(512 ÷ 32 = 16\\) cm deep and the empty height is \\(39 − 16 = 23\\) cm."
      },
      {
        "text": "\\(37\\) cm",
        "correct": false,
        "feedback": "Chose \\(37\\) cm. Took one face of the cube, \\(8 × 8 = 64\\), as its volume, \\(64 ÷ 32 = 2\\), and \\(39 − 2 = 37\\). The volume is \\(8 × 8 × 8 = 512\\), so the depth is \\(512 ÷ 32 = 16\\) and \\(39 − 16 = 23\\) cm.",
        "misconceptionId": "G7-FACECOUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for volume as layers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLSA:r10-A",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Volume and Surface Area Confused — Divided the cube's volume by the base area, \\(512 ÷ 32 = 16\\), which is the depth of the rice, not the empty height above it.",
        "remediation": "The gap is \\(39 − 16 = 23\\) cm."
      },
      {
        "misconceptionId": "G7-VOLSA:r10-B",
        "description": "Chose \\(27\\) cm",
        "rootCause": "Volume and Surface Area Confused — Took the cube's surface area, \\(6 × 8 × 8 = 384\\), as its volume, \\(384 ÷ 32 = 12\\), and \\(39 − 12 = 27\\).",
        "remediation": "The volume is \\(8 × 8 × 8 = 512\\), so the depth is \\(512 ÷ 32 = 16\\) and \\(39 − 16 = 23\\) cm."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r10-D",
        "description": "Chose \\(37\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took one face of the cube, \\(8 × 8 = 64\\), as its volume, \\(64 ÷ 32 = 2\\), and \\(39 − 2 = 37\\).",
        "remediation": "The volume is \\(8 × 8 × 8 = 512\\), so the depth is \\(512 ÷ 32 = 16\\) and \\(39 − 16 = 23\\) cm."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "The plot has area \\(105\\) m². Which working finds the value of \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 304.0 694.0\" width=\"304.0\" height=\"694.0\" role=\"img\" aria-label=\"A shape made of a rectangle 6 m wide and 14 m tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the left end of that edge, so the triangle has a right angle at that end. The triangle's perpendicular height is x m: it is the side at the left end, marked with a right angle. The whole shape is shaded. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 6 m wide and 14 m tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the left end of that edge, so the triangle has a right angle at that end. The triangle's perpendicular height is x m: it is the side at the left end, marked with a right angle. The whole shape is shaded. The figure is not drawn to scale.</title>\n<path class=\"shade\" d=\"M 74.0 620.0 L 230.0 620.0 L 230.0 256.0 L 74.0 74.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 620.0 L 230.0 620.0 L 230.0 256.0 L 74.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"74.0\" y1=\"256.0\" x2=\"230.0\" y2=\"256.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"646.0\" x2=\"230.0\" y2=\"646.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"642.0\" x2=\"74.0\" y2=\"650.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"230.0\" y1=\"642.0\" x2=\"230.0\" y2=\"650.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"152.0\" y=\"663.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 m</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"620.0\" x2=\"48.0\" y2=\"256.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"620.0\" x2=\"52.0\" y2=\"620.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"256.0\" x2=\"52.0\" y2=\"256.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"442.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 m</text>\n<path class=\"right-angle\" d=\"M 74.0 245.0 L 85.0 245.0 L 85.0 256.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"height\" x=\"92.7\" y=\"168.9\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">x m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\((105 − 6 × 14) × 2 ÷ 14 = 3\\) m",
        "correct": false,
        "feedback": "Chose \\((105 − 6 × 14) × 2 ÷ 14 = 3\\) m. Divided the doubled triangle \\((21 × 2 = 42)\\) by the rectangle's side \\(14\\) instead of the triangle's base \\(6\\) \\((42 ÷ 14 = 3)\\); the base on the rectangle's top is \\(6\\), so \\(42 ÷ 6 = 7\\).",
        "misconceptionId": "G7-TRIHALF:r11-A"
      },
      {
        "text": "\\((105 − 6 × 14) × 2 ÷ 6 = 7\\) m",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(6 × 14 = 84\\) m², so the triangle is \\(105 − 84 = 21\\) m²; with base \\(6\\) m its height is \\(21 × 2 ÷ 6 = 7\\) m."
      },
      {
        "text": "\\((105 − 6 × 14 ÷ 2) × 2 ÷ 6 = 21\\) m",
        "correct": false,
        "feedback": "Chose \\((105 − 6 × 14 ÷ 2) × 2 ÷ 6 = 21\\) m. Halved the rectangle before taking it off (\\(6 × 14 ÷ 2 = 42\\), \\(105 − 42 = 63\\), \\(63 × 2 ÷ 6 = 21\\)); the whole rectangle \\(6 × 14 = 84\\) comes off, \\(105 − 84 = 21\\).",
        "misconceptionId": "G7-TRIHALF:r11-C"
      },
      {
        "text": "\\((105 + 6 × 14) × 2 ÷ 6 = 63\\) m",
        "correct": false,
        "feedback": "Chose \\((105 + 6 × 14) × 2 ÷ 6 = 63\\) m. Added the rectangle to the area \\((105 + 84 = 189)\\) instead of taking it off; the triangle is \\(105 − 84 = 21\\) and \\(21 × 2 ÷ 6 = 7\\).",
        "misconceptionId": "G7-WRONGOP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing height from the area of a rectangle with a triangle added.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r11-A",
        "description": "Chose \\((105 − 6 × 14) × 2 ÷ 14 = 3\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the doubled triangle \\((21 × 2 = 42)\\) by the rectangle's side \\(14\\) instead of the triangle's base \\(6\\) \\((42 ÷ 14 = 3)\\); the base on the rectangle's top is \\(6\\), so \\(42 ÷ 6 = 7\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-TRIHALF:r11-C",
        "description": "Chose \\((105 − 6 × 14 ÷ 2) × 2 ÷ 6 = 21\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the rectangle before taking it off (\\(6 × 14 ÷ 2 = 42\\), \\(105 − 42 = 63\\), \\(63 × 2 ÷ 6 = 21\\)); the whole rectangle \\(6 × 14 = 84\\) comes off, \\(105 − 84 = 21\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-WRONGOP:r11-D",
        "description": "Chose \\((105 + 6 × 14) × 2 ÷ 6 = 63\\) m",
        "rootCause": "Wrong Operation Substituted — Added the rectangle to the area \\((105 + 84 = 189)\\) instead of taking it off; the triangle is \\(105 − 84 = 21\\) and \\(21 × 2 ÷ 6 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "Meena wraps this box on every face except the base, leaving a \\(2\\) cm by \\(4\\) cm window on the top bare. Find the area wrapped.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 377.303 279.156\" width=\"377.303\" height=\"279.156\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 9 cm. The bottom edge of the right-hand face is labelled 5 cm. The vertical edge on the right of the picture is labelled 4 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 9 cm. The bottom edge of the right-hand face is labelled 5 cm. The vertical edge on the right of the picture is labelled 4 cm.</title>\n<line class=\"edge-hidden\" x1=\"112.778\" y1=\"136.533\" x2=\"277.323\" y2=\"176.681\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"112.778\" y1=\"136.533\" x2=\"60\" y2=\"175.166\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"112.778\" y1=\"136.533\" x2=\"112.778\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"277.323\" y1=\"176.681\" x2=\"224.545\" y2=\"215.315\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"277.323\" y1=\"176.681\" x2=\"277.323\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"215.315\" x2=\"60\" y2=\"175.166\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"215.315\" x2=\"224.545\" y2=\"138.782\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"175.166\" x2=\"60\" y2=\"98.633\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"112.778\" y1=\"60\" x2=\"277.323\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"112.778\" y1=\"60\" x2=\"60\" y2=\"98.633\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"277.323\" y1=\"100.149\" x2=\"224.545\" y2=\"138.782\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"138.782\" x2=\"60\" y2=\"98.633\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"138.211\" y=\"211.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">9 cm</text>\n<text class=\"dim-label\" x=\"263.859\" y=\"213.656\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">5 cm</text>\n<text class=\"dim-label\" x=\"301.313\" y=\"138.415\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(109\\) cm²",
        "correct": false,
        "feedback": "Chose \\(109\\) cm². Left out the two \\(5 × 4\\) end faces, \\(45 + 72 − 8 = 109\\) cm²; all four sides are wrapped, so \\(45 + 112 − 8 = 149\\) cm².",
        "misconceptionId": "G7-FACECOUNT:r12-A"
      },
      {
        "text": "\\(165\\) cm²",
        "correct": false,
        "feedback": "Chose \\(165\\) cm². Added the window, \\(157 + 8 = 165\\) cm², instead of taking it away; the bare window is not wrapped, so \\(157 − 8 = 149\\) cm².",
        "misconceptionId": "G7-OPSWAP:r12-B"
      },
      {
        "text": "\\(157\\) cm²",
        "correct": false,
        "feedback": "Chose \\(157\\) cm². Added the top and the four sides, \\(45 + 112 = 157\\) cm², and did not take out the window; the bare window is \\(2 × 4 = 8\\) cm², so \\(157 − 8 = 149\\) cm².",
        "misconceptionId": "G7-FACECOUNT:r12-C"
      },
      {
        "text": "\\(149\\) cm²",
        "correct": true,
        "feedback": "Correct. The top is \\(9 × 5 = 45\\) cm² and the four sides are \\(2 × 9 × 4 + 2 × 5 × 4 = 72 + 40 = 112\\) cm², so \\(45 + 112 = 157\\) cm²; the window is \\(2 × 4 = 8\\) cm², so \\(157 − 8 = 149\\) cm²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area to be painted from the faces of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:r12-A",
        "description": "Chose \\(109\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Left out the two \\(5 × 4\\) end faces, \\(45 + 72 − 8 = 109\\) cm²; all four sides are wrapped, so \\(45 + 112 − 8 = 149\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-OPSWAP:r12-B",
        "description": "Chose \\(165\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the window, \\(157 + 8 = 165\\) cm², instead of taking it away; the bare window is not wrapped, so \\(157 − 8 = 149\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r12-C",
        "description": "Chose \\(157\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the top and the four sides, \\(45 + 112 = 157\\) cm², and did not take out the window; the bare window is \\(2 × 4 = 8\\) cm², so \\(157 − 8 = 149\\) cm².",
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
  title: "Area, Volume and Surface Area — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Perimeter and area of rectilinear shapes and paths, triangles, parallelograms and rhombi, trapezium and compound areas, units of area and distance, volume, and surface area — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from a result to the number that made it, joining two ideas in one question, and choosing the working that fits. Many join two, so write your working before you choose. It is untimed. In this chapter points, corners and shapes are named with capital letters, a length is written with its unit (cm, m, km, miles), an area with cm², m² or ha, a volume with cm³ or m³, and the letter x stands for a number. Where a question writes h, b, l, a, A or V, they stand for a height, a base or breadth, a length, a parallel side, an area and a volume, and ∥ means parallel. Where a formula or a conversion is needed, the question gives it. Some questions show a picture of a shape or a solid. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
