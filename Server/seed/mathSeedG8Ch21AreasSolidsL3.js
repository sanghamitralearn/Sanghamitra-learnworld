// Areas and Solids — Grade 8, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch21-areas-solids-level-3.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch21AreasSolidsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-21-areas-solids";
const CHAPTER_NAME = "Areas and Solids";
const LEVEL = 3;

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
    "question": "A badge is a rectangle \\(9\\) cm by \\(6\\) cm with a right triangle of base \\(4\\) cm and height \\(6\\) cm joined along one \\(6\\) cm side. What is the area of the whole badge?",
    "options": [
      {
        "text": "\\(54\\) cm²",
        "correct": false,
        "feedback": "Chose \\(54\\) cm². Found the rectangle only, \\(9 × 6 = 54\\), and left out the triangle. The triangle adds \\(4 × 6 ÷ 2 = 12\\) cm², so the badge is \\(66\\) cm².",
        "misconceptionId": "G8-INCOMPLETE:w1-A"
      },
      {
        "text": "\\(78\\) cm²",
        "correct": false,
        "feedback": "Chose \\(78\\) cm². Found the triangle as base times height without halving, \\(4 × 6 = 24\\), and added it to the rectangle, \\(54 + 24 = 78\\). The triangle is half of \\(24\\), which is \\(12\\) cm², so the badge is \\(66\\) cm².",
        "misconceptionId": "G8-TRIHALF:w1-B"
      },
      {
        "text": "\\(66\\) cm²",
        "correct": true,
        "feedback": "Correct. Rectangle = \\(9 × 6 = 54\\) cm² and triangle = \\(4 × 6 ÷ 2 = 12\\) cm², so the badge = \\(54 + 12 = 66\\) cm²."
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Took the triangle away from the rectangle instead of adding it, so \\(54 − 12 = 42\\). The triangle is joined on, so it adds: \\(54 + 12 = 66\\) cm².",
        "misconceptionId": "G8-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Split the badge into its two simple pieces, find the area of each piece on its own, and then decide whether the two areas are added or subtracted.",
    "backward": "Stage 7 7Gg.05, the area of a triangle and of compound shapes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w1-A",
        "description": "Chose \\(54\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the rectangle only, \\(9 × 6 = 54\\), and left out the triangle.",
        "remediation": "The triangle adds \\(4 × 6 ÷ 2 = 12\\) cm², so the badge is \\(66\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:w1-B",
        "description": "Chose \\(78\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the triangle as base times height without halving, \\(4 × 6 = 24\\), and added it to the rectangle, \\(54 + 24 = 78\\).",
        "remediation": "The triangle is half of \\(24\\), which is \\(12\\) cm², so the badge is \\(66\\) cm²."
      },
      {
        "misconceptionId": "G8-OPSWAP:w1-D",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Wrong Operation Substituted — Took the triangle away from the rectangle instead of adding it, so \\(54 − 12 = 42\\).",
        "remediation": "The triangle is joined on, so it adds: \\(54 + 12 = 66\\) cm²."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A kite-shaped garden bed has its diagonals meeting at E, with \\(AE = 8\\) m, \\(EC = 5\\) m and \\(BD = 14\\) m. What is the area of the bed?",
    "options": [
      {
        "text": "\\(182\\) m²",
        "correct": false,
        "feedback": "Chose \\(182\\) m². Multiplied the diagonals and stopped, \\(13 × 14 = 182\\), without halving. The area is \\(13 × 14 ÷ 2 = 91\\) m².",
        "misconceptionId": "G8-TRIHALF:w2-A"
      },
      {
        "text": "\\(27\\) m²",
        "correct": false,
        "feedback": "Chose \\(27\\) m². Added the lengths given, \\(8 + 5 + 14 = 27\\), instead of multiplying the diagonals and halving. The area is \\(13 × 14 ÷ 2 = 91\\) m².",
        "misconceptionId": "G8-OPSWAP:w2-B"
      },
      {
        "text": "\\(56\\) m²",
        "correct": false,
        "feedback": "Chose \\(56\\) m². Used \\(AE = 8\\) m as the whole diagonal, \\(8 × 14 ÷ 2 = 56\\), and left EC out. The whole diagonal is \\(8 + 5 = 13\\) m, so the area is \\(13 × 14 ÷ 2 = 91\\) m².",
        "misconceptionId": "G8-BASEHEIGHT:w2-C"
      },
      {
        "text": "\\(91\\) m²",
        "correct": true,
        "feedback": "Correct. The diagonal \\(AC = 8 + 5 = 13\\) m, so the area is \\(13 × 14 ÷ 2 = 91\\) m²."
      }
    ],
    "retryHint": "Find the whole length of the diagonal that is in two parts. Then use both diagonals to find the area.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a kite from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:w2-A",
        "description": "Chose \\(182\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the diagonals and stopped, \\(13 × 14 = 182\\), without halving.",
        "remediation": "The area is \\(13 × 14 ÷ 2 = 91\\) m²."
      },
      {
        "misconceptionId": "G8-OPSWAP:w2-B",
        "description": "Chose \\(27\\) m²",
        "rootCause": "Wrong Operation Substituted — Added the lengths given, \\(8 + 5 + 14 = 27\\), instead of multiplying the diagonals and halving.",
        "remediation": "The area is \\(13 × 14 ÷ 2 = 91\\) m²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:w2-C",
        "description": "Chose \\(56\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used \\(AE = 8\\) m as the whole diagonal, \\(8 × 14 ÷ 2 = 56\\), and left EC out.",
        "remediation": "The whole diagonal is \\(8 + 5 = 13\\) m, so the area is \\(13 × 14 ÷ 2 = 91\\) m²."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A rectangular tile is \\(10\\) cm by \\(7\\) cm. A triangular notch with base \\(7\\) cm and depth \\(4\\) cm is cut from one long edge. What is the area of the tile that is left?",
    "options": [
      {
        "text": "\\(56\\) cm²",
        "correct": true,
        "feedback": "Correct. The tile has area \\(10 × 7 = 70\\) cm² and the notch has area ½ × \\(7 × 4 = 14\\) cm², so the tile left is \\(70 − 14 = 56\\) cm²."
      },
      {
        "text": "\\(70\\) cm²",
        "correct": false,
        "feedback": "Chose \\(70\\) cm². Found the area of the whole tile, \\(10 × 7 = 70\\) cm², and forgot the notch. The notch has area ½ × \\(7 × 4 = 14\\) cm², so \\(70 − 14 = 56\\) cm² is left.",
        "misconceptionId": "G8-COMPOUND:w3-B"
      },
      {
        "text": "\\(84\\) cm²",
        "correct": false,
        "feedback": "Chose \\(84\\) cm². Added the notch's area to the tile's area, \\(70 + 14 = 84\\), instead of taking it away. The notch is removed, so the tile left is \\(70 − 14 = 56\\) cm².",
        "misconceptionId": "G8-OPSWAP:w3-C"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Took the notch as \\(7 × 4 = 28\\) cm² without halving, so \\(70 − 28 = 42\\) cm². A triangle is half of base times depth, ½ × \\(7 × 4 = 14\\) cm², so the tile left is \\(70 − 14 = 56\\) cm².",
        "misconceptionId": "G8-TRIHALF:w3-D"
      }
    ],
    "retryHint": "Find the area of the whole tile and the area of the notch separately before you combine them.",
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPOUND:w3-B",
        "description": "Chose \\(70\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Found the area of the whole tile, \\(10 × 7 = 70\\) cm², and forgot the notch.",
        "remediation": "The notch has area ½ × \\(7 × 4 = 14\\) cm², so \\(70 − 14 = 56\\) cm² is left."
      },
      {
        "misconceptionId": "G8-OPSWAP:w3-C",
        "description": "Chose \\(84\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the notch's area to the tile's area, \\(70 + 14 = 84\\), instead of taking it away.",
        "remediation": "The notch is removed, so the tile left is \\(70 − 14 = 56\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:w3-D",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the notch as \\(7 × 4 = 28\\) cm² without halving, so \\(70 − 28 = 42\\) cm².",
        "remediation": "A triangle is half of base times depth, ½ × \\(7 × 4 = 14\\) cm², so the tile left is \\(70 − 14 = 56\\) cm²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A garden sprinkler waters a sector of a circle of radius \\(6\\) m as it turns through \\(60^{\\circ}\\). Leave your answer in terms of pi. What is the area it waters?",
    "options": [
      {
        "text": "\\(2\\) pi m²",
        "correct": false,
        "feedback": "Chose \\(2\\) pi m². Found the length of the arc, a sixth of \\(12\\) pi, \\(12 ÷ 6 = 2\\), instead of the area.",
        "misconceptionId": "G8-VOLLAYER:w4-A"
      },
      {
        "text": "\\(6\\) pi m²",
        "correct": true,
        "feedback": "Correct. The whole circle has area \\(6 × 6 = 36\\) pi, and a \\(60^{\\circ}\\) sector is \\(\\frac{1}{6}\\) of it, \\(36 ÷ 6 = 6\\), so \\(6\\) pi m²."
      },
      {
        "text": "\\(36\\) pi m²",
        "correct": false,
        "feedback": "Chose \\(36\\) pi m². Used the whole circle, \\(6 × 6 = 36\\), ignoring that the sprinkler turns through only \\(60^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:w4-C"
      },
      {
        "text": "\\(216\\) pi m²",
        "correct": false,
        "feedback": "Chose \\(216\\) pi m². Multiplied the circle's area by \\(360 ÷ 60 = 6\\), \\(36 × 6 = 216\\), so inverted the fraction instead of dividing by \\(6\\).",
        "misconceptionId": "G8-OPSWAP:w4-D"
      }
    ],
    "retryHint": "Picture the watered part as a slice of a whole circle and write down its radius before you start.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a sector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:w4-A",
        "description": "Chose \\(2\\) pi m²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Found the length of the arc, a sixth of \\(12\\) pi, \\(12 ÷ 6 = 2\\), instead of the area.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w4-C",
        "description": "Chose \\(36\\) pi m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the whole circle, \\(6 × 6 = 36\\), ignoring that the sprinkler turns through only \\(60^{\\circ}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-OPSWAP:w4-D",
        "description": "Chose \\(216\\) pi m²",
        "rootCause": "Wrong Operation Substituted — Multiplied the circle's area by \\(360 ÷ 60 = 6\\), \\(36 × 6 = 216\\), so inverted the fraction instead of dividing by \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "A stack has a back row of \\(2\\), \\(0\\) and \\(3\\) cubes and a front row of \\(1\\), \\(2\\) and \\(0\\) cubes. How many squares does the top view of the stack show?",
    "options": [
      {
        "text": "\\(7\\) squares",
        "correct": false,
        "feedback": "Chose \\(7\\) squares. Added the tallest stack in each column, \\(2 + 2 + 3 = 7\\), which gives the front view instead of the top view.",
        "misconceptionId": "G8-VIEWNET:w5-A"
      },
      {
        "text": "\\(5\\) squares",
        "correct": false,
        "feedback": "Chose \\(5\\) squares. Added the tallest stack in each row, \\(3 + 2 = 5\\), which gives the side view instead of the top view.",
        "misconceptionId": "G8-VIEWNET:w5-B"
      },
      {
        "text": "\\(4\\) squares",
        "correct": true,
        "feedback": "Correct. Looked from above, the back row has \\(2\\) occupied cells and the front row has \\(2\\), so \\(2 + 2 = 4\\) squares."
      },
      {
        "text": "\\(8\\) squares",
        "correct": false,
        "feedback": "Chose \\(8\\) squares. Counted every cube, \\(2 + 3 + 1 + 2 = 8\\), but each occupied cell shows only one square from above.",
        "misconceptionId": "G8-VIEWNET:w5-D"
      }
    ],
    "retryHint": "Draw the \\(2\\) by \\(3\\) grid and write each column's number of cubes in its own place.",
    "backward": "Stage 8 8Gg.07, front, side and top views of a solid built from cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VIEWNET:w5-A",
        "description": "Chose \\(7\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Added the tallest stack in each column, \\(2 + 2 + 3 = 7\\), which gives the front view instead of the top view.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G8-VIEWNET:w5-B",
        "description": "Chose \\(5\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Added the tallest stack in each row, \\(3 + 2 = 5\\), which gives the side view instead of the top view.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G8-VIEWNET:w5-D",
        "description": "Chose \\(8\\) squares",
        "rootCause": "View or Net Misread (3D Shapes) — Counted every cube, \\(2 + 3 + 1 + 2 = 8\\), but each occupied cell shows only one square from above.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A tent roof is a square pyramid with base side \\(10\\) m. Each of its four triangular faces has slant height \\(7\\) m. What is the total area of canvas on the four faces?",
    "options": [
      {
        "text": "\\(35\\) m²",
        "correct": false,
        "feedback": "Chose \\(35\\) m². Found the area of one triangular face, \\(10 × 7 ÷ 2 = 35\\), and stopped, but the roof has four such faces. \\(4 × 35 = 140\\) m².",
        "misconceptionId": "G8-OTHER:w6-A"
      },
      {
        "text": "\\(70\\) m²",
        "correct": false,
        "feedback": "Chose \\(70\\) m². Multiplied the base side by the slant height, \\(10 × 7 = 70\\), for one face without halving. A face is \\(35\\) m² and four faces give \\(140\\) m².",
        "misconceptionId": "G8-SLANT:w6-B"
      },
      {
        "text": "\\(280\\) m²",
        "correct": false,
        "feedback": "Chose \\(280\\) m². Multiplied the base side by the slant height for each of the four faces, \\(4 × 10 × 7 = 280\\), without halving each triangle. Halving gives \\(4 × 35 = 140\\) m².",
        "misconceptionId": "G8-SLANT:w6-C"
      },
      {
        "text": "\\(140\\) m²",
        "correct": true,
        "feedback": "Correct. Each face has area \\(10 × 7 ÷ 2 = 35\\) m², and there are four faces, so \\(4 × 35 = 140\\) m²."
      }
    ],
    "retryHint": "Find the area of one triangular face first, then think how many such faces the roof has.",
    "backward": "Stage 9 Chapter 14, the surface area of a pyramid from its net.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w6-A",
        "description": "Chose \\(35\\) m²",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the area of one triangular face, \\(10 × 7 ÷ 2 = 35\\), and stopped, but the roof has four such faces.",
        "remediation": "\\(4 × 35 = 140\\) m²."
      },
      {
        "misconceptionId": "G8-SLANT:w6-B",
        "description": "Chose \\(70\\) m²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the base side by the slant height, \\(10 × 7 = 70\\), for one face without halving.",
        "remediation": "A face is \\(35\\) m² and four faces give \\(140\\) m²."
      },
      {
        "misconceptionId": "G8-SLANT:w6-C",
        "description": "Chose \\(280\\) m²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Multiplied the base side by the slant height for each of the four faces, \\(4 × 10 × 7 = 280\\), without halving each triangle.",
        "remediation": "Halving gives \\(4 × 35 = 140\\) m²."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A rectangular pond is \\(9\\) m by \\(5\\) m. A path \\(1\\) m wide runs all the way round it. What is the area of the path?",
    "options": [
      {
        "text": "\\(32\\) m²",
        "correct": true,
        "feedback": "Correct. The outer rectangle is \\((9 + 2) × (5 + 2) = 11 × 7 = 77\\) m² and the pond is \\(9 × 5 = 45\\) m², so the path is \\(77 − 45 = 32\\) m²."
      },
      {
        "text": "\\(28\\) m²",
        "correct": false,
        "feedback": "Chose \\(28\\) m². Multiplied the pond's perimeter by the path width, \\(2 × (9 + 5) × 1 = 28\\) m², which leaves out the four \\(1\\) m by \\(1\\) m corners. The corners add \\(4\\) m², so the path is \\(28 + 4 = 32\\) m².",
        "misconceptionId": "G8-AREAPERIM:w7-B"
      },
      {
        "text": "\\(77\\) m²",
        "correct": false,
        "feedback": "Chose \\(77\\) m². Used the area of the whole outer rectangle, \\(11 × 7 = 77\\) m², and did not take away the pond. The pond is \\(9 × 5 = 45\\) m², so the path is \\(77 − 45 = 32\\) m².",
        "misconceptionId": "G8-COMPOUND:w7-C"
      },
      {
        "text": "\\(15\\) m²",
        "correct": false,
        "feedback": "Chose \\(15\\) m². Added the path width once to each length, so the outer rectangle was \\(10\\) m by \\(6\\) m and the path was \\(10 × 6 − 9 × 5 = 15\\) m². The path lies on both sides, so each length grows by \\(2\\) m and the path is \\(11 × 7 − 45 = 32\\) m².",
        "misconceptionId": "G8-BASEHEIGHT:w7-D"
      }
    ],
    "retryHint": "Draw the pond with the path round it, and work out how long and how wide the outer edge of the path is.",
    "backward": "Stage 7 7Gg.05 covers the area of a compound shape made from rectangles and triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:w7-B",
        "description": "Chose \\(28\\) m²",
        "rootCause": "Area and Perimeter Confused — Multiplied the pond's perimeter by the path width, \\(2 × (9 + 5) × 1 = 28\\) m², which leaves out the four \\(1\\) m by \\(1\\) m corners.",
        "remediation": "The corners add \\(4\\) m², so the path is \\(28 + 4 = 32\\) m²."
      },
      {
        "misconceptionId": "G8-COMPOUND:w7-C",
        "description": "Chose \\(77\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Used the area of the whole outer rectangle, \\(11 × 7 = 77\\) m², and did not take away the pond.",
        "remediation": "The pond is \\(9 × 5 = 45\\) m², so the path is \\(77 − 45 = 32\\) m²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:w7-D",
        "description": "Chose \\(15\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Added the path width once to each length, so the outer rectangle was \\(10\\) m by \\(6\\) m and the path was \\(10 × 6 − 9 × 5 = 15\\) m².",
        "remediation": "The path lies on both sides, so each length grows by \\(2\\) m and the path is \\(11 × 7 − 45 = 32\\) m²."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A box with no lid is cut from card as one net. Its base is \\(9\\) cm by \\(5\\) cm and its height is \\(2\\) cm. What is the area of the net?",
    "options": [
      {
        "text": "\\(56\\) cm²",
        "correct": false,
        "feedback": "Chose \\(56\\) cm². Found the four sides only, \\(2 × (9 + 5) × 2 = 56\\), and left out the base, but the net also holds the base. \\(56 + 45 = 101\\) cm².",
        "misconceptionId": "G8-VIEWNET:w8-A"
      },
      {
        "text": "\\(101\\) cm²",
        "correct": true,
        "feedback": "Correct. The base is \\(9 × 5 = 45\\) cm² and the four sides are \\(2 × (9 + 5) × 2 = 56\\) cm², so the net has area \\(45 + 56 = 101\\) cm²."
      },
      {
        "text": "\\(90\\) cm²",
        "correct": false,
        "feedback": "Chose \\(90\\) cm². Multiplied the three edges, \\(9 × 5 × 2 = 90\\), which is the volume in cm³ and not an area. The net has area \\(45 + 56 = 101\\) cm².",
        "misconceptionId": "G8-AREAPERIM:w8-C"
      },
      {
        "text": "\\(146\\) cm²",
        "correct": false,
        "feedback": "Chose \\(146\\) cm². Added a lid as well as a base, \\(2 × 45 + 56 = 146\\), but this box has no lid. The net has area \\(45 + 56 = 101\\) cm².",
        "misconceptionId": "G8-FACECOUNT:w8-D"
      }
    ],
    "retryHint": "List the faces the box has, then find the area of each kind of face and add them.",
    "backward": "Stage 7 7Gg.07, the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VIEWNET:w8-A",
        "description": "Chose \\(56\\) cm²",
        "rootCause": "View or Net Misread (3D Shapes) — Found the four sides only, \\(2 × (9 + 5) × 2 = 56\\), and left out the base, but the net also holds the base.",
        "remediation": "\\(56 + 45 = 101\\) cm²."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w8-C",
        "description": "Chose \\(90\\) cm²",
        "rootCause": "Area and Perimeter Confused — Multiplied the three edges, \\(9 × 5 × 2 = 90\\), which is the volume in cm³ and not an area.",
        "remediation": "The net has area \\(45 + 56 = 101\\) cm²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:w8-D",
        "description": "Chose \\(146\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added a lid as well as a base, \\(2 × 45 + 56 = 146\\), but this box has no lid.",
        "remediation": "The net has area \\(45 + 56 = 101\\) cm²."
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
    "question": "The figure shows the metal plate ABCD before a rectangular hole \\(4\\) cm by \\(3\\) cm is cut out of it. What is the area of the plate that is left?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 309.201 229.1\" width=\"309.201\" height=\"229.1\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 24 cm; CD is 16 cm; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled 9 cm, with a right-angle square where it meets AB.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 24 cm; CD is 16 cm; AB and CD each marked with one arrow; a dashed height from D perpendicular to AB, labelled 9 cm, with a right-angle square where it meets AB.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.6,143.8 232.6,143.8 206.6,85.3 102.6,85.3\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 147.986 139.667 L 154.6 143.8 L 147.986 147.933\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 147.986 81.167 L 154.6 85.3 L 147.986 89.433\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<line class=\"height\" x1=\"102.6\" y1=\"85.3\" x2=\"102.6\" y2=\"143.8\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 114.56 143.8 L 114.56 131.84 L 102.6 131.84\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"154.6\" y=\"163.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">24 cm</text>\n<text class=\"side-label\" x=\"154.6\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">16 cm</text>\n<text class=\"height-label\" x=\"122.62\" y=\"114.55\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">9 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"150.884\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"243.501\" y=\"150.884\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"213.684\" y=\"74.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"95.517\" y=\"74.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(180\\) cm²",
        "correct": false,
        "feedback": "Chose \\(180\\) cm². Found the area of the plate, \\((24 + 16) × 9 ÷ 2 = 180\\), and stopped, ignoring the hole. The hole of \\(4 × 3 = 12\\) cm² must be taken away, so \\(180 − 12 = 168\\) cm² is left.",
        "misconceptionId": "G8-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(168\\) cm²",
        "correct": true,
        "feedback": "Correct. Plate = \\((24 + 16) × 9 ÷ 2 = 180\\) cm² and hole = \\(4 × 3 = 12\\) cm², so the area left = \\(180 − 12 = 168\\) cm²."
      },
      {
        "text": "\\(192\\) cm²",
        "correct": false,
        "feedback": "Chose \\(192\\) cm². Added the hole to the plate instead of taking it away, so \\(180 + 12 = 192\\). A hole removes metal, so the area left is \\(180 − 12 = 168\\) cm².",
        "misconceptionId": "G8-OPSWAP:d1-C"
      },
      {
        "text": "\\(348\\) cm²",
        "correct": false,
        "feedback": "Chose \\(348\\) cm². Added the parallel sides and multiplied by the height without halving, \\(40 × 9 = 360\\), and then took off the hole, \\(360 − 12 = 348\\). The plate is half of \\(360\\), \\(180\\) cm², so \\(168\\) cm² is left.",
        "misconceptionId": "G8-TRIHALF:d1-D"
      }
    ],
    "backward": "Stage 8 8Gg.04, the area of a trapezium, and Stage 7 7Gg.05, compound shapes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d1-A",
        "description": "Chose \\(180\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the area of the plate, \\((24 + 16) × 9 ÷ 2 = 180\\), and stopped, ignoring the hole.",
        "remediation": "The hole of \\(4 × 3 = 12\\) cm² must be taken away, so \\(180 − 12 = 168\\) cm² is left."
      },
      {
        "misconceptionId": "G8-OPSWAP:d1-C",
        "description": "Chose \\(192\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the hole to the plate instead of taking it away, so \\(180 + 12 = 192\\).",
        "remediation": "A hole removes metal, so the area left is \\(180 − 12 = 168\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:d1-D",
        "description": "Chose \\(348\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the height without halving, \\(40 × 9 = 360\\), and then took off the hole, \\(360 − 12 = 348\\).",
        "remediation": "The plate is half of \\(360\\), \\(180\\) cm², so \\(168\\) cm² is left."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "In the figure, rhombus ABCD has \\(AB = 10\\) cm, \\(AC = 16\\) cm and \\(BD = 12\\) cm. A trapezium has parallel sides AB and \\(18\\) cm and a height of \\(8\\) cm. By how many cm² is the area of the trapezium greater than the area of the rhombus?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 351.879 310.96\" width=\"351.879\" height=\"310.96\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 10 cm; dashed diagonals AC and BD; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 10 cm; dashed diagonals AC and BD; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.1,225.66 232.1,225.66 275.779,75.9 119.779,75.9\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"76.1\" y1=\"225.66\" x2=\"275.779\" y2=\"75.9\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"232.1\" y1=\"225.66\" x2=\"119.779\" y2=\"75.9\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 166.372 157.956 L 173.548 167.524 L 183.116 160.348\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"154.1\" y=\"245.46\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"233.46\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.9\" y=\"236.06\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"286.179\" y=\"68.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"111.979\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) cm²",
        "correct": true,
        "feedback": "Correct. Rhombus: \\(16 × 12 ÷ 2 = 96\\) cm². Trapezium: \\((10 + 18) × 8 ÷ 2 = 112\\) cm². The trapezium is greater by \\(112 − 96 = 16\\) cm²."
      },
      {
        "text": "\\(80\\) cm²",
        "correct": false,
        "feedback": "Chose \\(80\\) cm². Took the rhombus as the product of its diagonals, \\(16 × 12 = 192\\), and then found \\(192 − 112 = 80\\). The rhombus area is half that product, \\(96\\) cm², so the difference is \\(112 − 96 = 16\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:d2-B"
      },
      {
        "text": "\\(12\\) cm²",
        "correct": false,
        "feedback": "Chose \\(12\\) cm². Took the rhombus as side times side, \\(10 × 10 = 100\\), and then found \\(112 − 100 = 12\\). A rhombus is not found from its side alone: its area is \\(16 × 12 ÷ 2 = 96\\) cm², so the difference is \\(112 − 96 = 16\\) cm².",
        "misconceptionId": "G8-WRONGOP:d2-C"
      },
      {
        "text": "\\(208\\) cm²",
        "correct": false,
        "feedback": "Chose \\(208\\) cm². Added the two areas, \\(96 + 112 = 208\\), when the question asks how much greater one is than the other. The difference is \\(112 − 96 = 16\\) cm².",
        "misconceptionId": "G8-WRONGQ:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a rhombus from its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BASEHEIGHT:d2-B",
        "description": "Chose \\(80\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Took the rhombus as the product of its diagonals, \\(16 × 12 = 192\\), and then found \\(192 − 112 = 80\\).",
        "remediation": "The rhombus area is half that product, \\(96\\) cm², so the difference is \\(112 − 96 = 16\\) cm²."
      },
      {
        "misconceptionId": "G8-WRONGOP:d2-C",
        "description": "Chose \\(12\\) cm²",
        "rootCause": "Wrong Operation Substituted — Took the rhombus as side times side, \\(10 × 10 = 100\\), and then found \\(112 − 100 = 12\\).",
        "remediation": "A rhombus is not found from its side alone: its area is \\(16 × 12 ÷ 2 = 96\\) cm², so the difference is \\(112 − 96 = 16\\) cm²."
      },
      {
        "misconceptionId": "G8-WRONGQ:d2-D",
        "description": "Chose \\(208\\) cm²",
        "rootCause": "Wrong Value Reported — Added the two areas, \\(96 + 112 = 208\\), when the question asks how much greater one is than the other.",
        "remediation": "The difference is \\(112 − 96 = 16\\) cm²."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "In the figure, a hall plan is a rectangle with a trapezium-shaped end. Find the total area of the hall.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 564.0 512.0\" width=\"564.0\" height=\"512.0\" role=\"img\" aria-label=\"A shape made of a rectangle 16 m wide and 9 m tall with a trapezium added on its top edge. The trapezium's longer parallel side is the whole top edge of the rectangle; its shorter parallel side lies above it, centred, marked 4 m. The trapezium's perpendicular height is 5 m, drawn as a dashed line between the parallel sides with a right-angle mark.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 16 m wide and 9 m tall with a trapezium added on its top edge. The trapezium's longer parallel side is the whole top edge of the rectangle; its shorter parallel side lies above it, centred, marked 4 m. The trapezium's perpendicular height is 5 m, drawn as a dashed line between the parallel sides with a right-angle mark.</title>\n<path class=\"outline\" d=\"M 74.0 438.0 L 490.0 438.0 L 490.0 204.0 L 334.0 74.0 L 230.0 74.0 L 74.0 204.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"74.0\" y1=\"204.0\" x2=\"490.0\" y2=\"204.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"464.0\" x2=\"490.0\" y2=\"464.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"460.0\" x2=\"74.0\" y2=\"468.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"490.0\" y1=\"460.0\" x2=\"490.0\" y2=\"468.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"282.0\" y=\"481.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16 m</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"438.0\" x2=\"48.0\" y2=\"204.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"438.0\" x2=\"52.0\" y2=\"438.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"204.0\" x2=\"52.0\" y2=\"204.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"325.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9 m</text>\n<line class=\"dim\" data-key=\"top\" x1=\"230.0\" y1=\"48.0\" x2=\"334.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"top\" x1=\"230.0\" y1=\"44.0\" x2=\"230.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"top\" x1=\"334.0\" y1=\"44.0\" x2=\"334.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"top\" x=\"282.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4 m</text>\n<line class=\"altitude\" data-key=\"height\" x1=\"230.0\" y1=\"74.0\" x2=\"230.0\" y2=\"204.0\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<path class=\"right-angle\" d=\"M 230.0 193.0 L 241.0 193.0 L 241.0 204.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"height\" x=\"248.7\" y=\"142.9\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(244\\) m²",
        "correct": false,
        "feedback": "Chose \\(244\\) m². Found the trapezium as \\((16 + 4) × 5 = 100\\) m² without halving, then added the rectangle, \\(144 + 100 = 244\\) m². A trapezium is half of the sum of the parallel sides times the height, ½ × \\(20 × 5 = 50\\) m², so the hall is \\(144 + 50 = 194\\) m².",
        "misconceptionId": "G8-TRIHALF:d3-A"
      },
      {
        "text": "\\(154\\) m²",
        "correct": false,
        "feedback": "Chose \\(154\\) m². Used only the shorter parallel side, ½ × \\(4 × 5 = 10\\) m², for the trapezium and added the rectangle, \\(144 + 10 = 154\\) m². Both parallel sides count, ½ × \\((16 + 4) × 5 = 50\\) m², so the hall is \\(144 + 50 = 194\\) m².",
        "misconceptionId": "G8-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(144\\) m²",
        "correct": false,
        "feedback": "Chose \\(144\\) m². Found the area of the rectangle, \\(16 × 9 = 144\\) m², and left out the trapezium. The trapezium adds ½ × \\((16 + 4) × 5 = 50\\) m², so the hall is \\(144 + 50 = 194\\) m².",
        "misconceptionId": "G8-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(194\\) m²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(16 × 9 = 144\\) m² and the trapezium is ½ × \\((16 + 4) × 5 = 50\\) m², so the hall is \\(144 + 50 = 194\\) m²."
      }
    ],
    "backward": "Stage 7 7Gg.05 covers compound shapes made from rectangles and triangles; Stage 8 8Gg.04 covers the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d3-A",
        "description": "Chose \\(244\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the trapezium as \\((16 + 4) × 5 = 100\\) m² without halving, then added the rectangle, \\(144 + 100 = 244\\) m².",
        "remediation": "A trapezium is half of the sum of the parallel sides times the height, ½ × \\(20 × 5 = 50\\) m², so the hall is \\(144 + 50 = 194\\) m²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d3-B",
        "description": "Chose \\(154\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the shorter parallel side, ½ × \\(4 × 5 = 10\\) m², for the trapezium and added the rectangle, \\(144 + 10 = 154\\) m².",
        "remediation": "Both parallel sides count, ½ × \\((16 + 4) × 5 = 50\\) m², so the hall is \\(144 + 50 = 194\\) m²."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d3-C",
        "description": "Chose \\(144\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the area of the rectangle, \\(16 × 9 = 144\\) m², and left out the trapezium.",
        "remediation": "The trapezium adds ½ × \\((16 + 4) × 5 = 50\\) m², so the hall is \\(144 + 50 = 194\\) m²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "In the figure, the shaded sector of radius \\(7\\) cm and angle \\(180^{\\circ}\\) is cut from a rectangular sheet \\(20\\) cm by \\(10\\) cm. Take pi = \\(\\frac{22}{7}\\). What is the area of the sheet that is left?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"330\" height=\"190\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 190\" role=\"img\" aria-label=\"A rectangular sheet 20 cm by 10 cm with a shaded semicircle of radius 7 cm on the middle of its bottom edge.\" data-kind=\"circle\" data-shade=\"sector\">\n<rect x=\"30\" y=\"30\" width=\"240\" height=\"120\" fill=\"#f3f4f6\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<path class=\"shade sector\" fill=\"#bfdbfe\" stroke=\"#1d4ed8\" stroke-width=\"2\" d=\"M 66 150 A 84 84 0 0 1 234 150 Z\"/>\n<circle cx=\"150\" cy=\"150\" r=\"2.5\" fill=\"#1f2937\"/>\n<line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text x=\"156\" y=\"112\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\">7 cm</text>\n<text x=\"150\" y=\"172\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">20 cm</text>\n<text x=\"278\" y=\"94\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\">10 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(46\\) cm²",
        "correct": false,
        "feedback": "Chose \\(46\\) cm². Took the whole circle, \\(\\frac{22}{7} × 7 × 7 = 154\\), off the sheet, \\(200 − 154 = 46\\), ignoring that only the \\(180^{\\circ}\\) sector was cut.",
        "misconceptionId": "G8-INCOMPLETE:d4-A"
      },
      {
        "text": "\\(178\\) cm²",
        "correct": false,
        "feedback": "Chose \\(178\\) cm². Used the arc length, \\(\\frac{22}{7} × 7 = 22\\), as the sector's area, giving \\(200 − 22 = 178\\) instead of \\(200 − 77\\).",
        "misconceptionId": "G8-WRONGOP:d4-B"
      },
      {
        "text": "\\(123\\) cm²",
        "correct": true,
        "feedback": "Correct. The sector is half the circle, \\(\\frac{22}{7} × 7 × 7 ÷ 2 = 77\\) cm², the sheet is \\(20 × 10 = 200\\) cm², and \\(200 − 77 = 123\\) cm²."
      },
      {
        "text": "\\(277\\) cm²",
        "correct": false,
        "feedback": "Chose \\(277\\) cm². Added the sector to the sheet, \\(200 + 77 = 277\\), instead of taking it away.",
        "misconceptionId": "G8-OPSWAP:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the area of a sector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d4-A",
        "description": "Chose \\(46\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the whole circle, \\(\\frac{22}{7} × 7 × 7 = 154\\), off the sheet, \\(200 − 154 = 46\\), ignoring that only the \\(180^{\\circ}\\) sector was cut.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-WRONGOP:d4-B",
        "description": "Chose \\(178\\) cm²",
        "rootCause": "Wrong Operation Substituted — Used the arc length, \\(\\frac{22}{7} × 7 = 22\\), as the sector's area, giving \\(200 − 22 = 178\\) instead of \\(200 − 77\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-OPSWAP:d4-D",
        "description": "Chose \\(277\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the sector to the sheet, \\(200 + 77 = 277\\), instead of taking it away.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "A net on squared paper folds into a closed prism with \\(10\\) vertices and \\(15\\) edges. Apart from the two ends, every face is a rectangle \\(3\\) squares long and \\(2\\) squares wide. How many squares do these rectangles cover altogether?",
    "options": [
      {
        "text": "\\(18\\) squares",
        "correct": false,
        "feedback": "Chose \\(18\\) squares. Used F + \\(V\\) = E, so F = \\(15 − 10 = 5\\), which leaves \\(3\\) rectangles and \\(3 × 6 = 18\\) squares, but Euler's relation is F + \\(V\\) = E + \\(2\\).",
        "misconceptionId": "G8-SQUARE:d5-A"
      },
      {
        "text": "\\(36\\) squares",
        "correct": false,
        "feedback": "Chose \\(36\\) squares. Took away only one end, so \\(7 − 1 = 6\\) rectangles and \\(6 × 6 = 36\\) squares, but the prism has two ends that are not rectangles.",
        "misconceptionId": "G8-SOLIDPARTS:d5-B"
      },
      {
        "text": "\\(30\\) squares",
        "correct": true,
        "feedback": "Correct. F + \\(10 = 15 + 2 = 17\\) gives F = \\(7\\) faces, so \\(7 − 2 = 5\\) rectangles, and each covers \\(3 × 2 = 6\\) squares, so \\(5 × 6 = 30\\) squares."
      },
      {
        "text": "\\(42\\) squares",
        "correct": false,
        "feedback": "Chose \\(42\\) squares. Treated all \\(7\\) faces as rectangles, \\(7 × 6 = 42\\) squares, but the two ends are not rectangles.",
        "misconceptionId": "G8-FACECOUNT:d5-D"
      }
    ],
    "backward": "Stage 8 8Gg.05, Euler's formula for faces, edges and vertices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SQUARE:d5-A",
        "description": "Chose \\(18\\) squares",
        "rootCause": "Square Number Confused — Used F + \\(V\\) = E, so F = \\(15 − 10 = 5\\), which leaves \\(3\\) rectangles and \\(3 × 6 = 18\\) squares, but Euler's relation is F + \\(V\\) = E + \\(2\\).",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d5-B",
        "description": "Chose \\(36\\) squares",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took away only one end, so \\(7 − 1 = 6\\) rectangles and \\(6 × 6 = 36\\) squares, but the prism has two ends that are not rectangles.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d5-D",
        "description": "Chose \\(42\\) squares",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Treated all \\(7\\) faces as rectangles, \\(7 × 6 = 42\\) squares, but the two ends are not rectangles.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "Three columns of \\(1\\) cm cubes stand in a row, glued face to face, with \\(1\\), \\(2\\) and \\(2\\) cubes from left to right. What is the total surface area of the solid, including its bottom?",
    "options": [
      {
        "text": "\\(20\\) cm²",
        "correct": true,
        "feedback": "Correct. The top view has \\(3\\) squares, the front view \\(1 + 2 + 2 = 5\\) squares and the side view \\(2\\) squares. Each view has an equal opposite one, so the area is \\(2 × (3 + 5 + 2) = 20\\) cm²."
      },
      {
        "text": "\\(10\\) cm²",
        "correct": false,
        "feedback": "Chose \\(10\\) cm². Counted only the squares seen from the top, the front and one side, \\(3 + 5 + 2 = 10\\), but the back, the bottom and the other side are just as exposed. Doubling gives \\(2 × 10 = 20\\) cm².",
        "misconceptionId": "G8-WORKBACK:d6-B"
      },
      {
        "text": "\\(25\\) cm²",
        "correct": false,
        "feedback": "Chose \\(25\\) cm². Counted six faces on each of the \\(5\\) cubes, \\(5 × 6 = 30\\), and took away the \\(5\\) glued joins once, \\(30 − 5 = 25\\), but each join hides two faces. \\(30 − 10 = 20\\) cm².",
        "misconceptionId": "G8-COMPOUND:d6-C"
      },
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Counted six faces on each of the \\(5\\) cubes, \\(5 × 6 = 30\\), forgetting that glued faces are hidden. The \\(5\\) joins hide \\(10\\) faces, so \\(30 − 10 = 20\\) cm².",
        "misconceptionId": "G8-FACECOUNT:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the surface area of a solid built from cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d6-B",
        "description": "Chose \\(10\\) cm²",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted only the squares seen from the top, the front and one side, \\(3 + 5 + 2 = 10\\), but the back, the bottom and the other side are just as exposed.",
        "remediation": "Doubling gives \\(2 × 10 = 20\\) cm²."
      },
      {
        "misconceptionId": "G8-COMPOUND:d6-C",
        "description": "Chose \\(25\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Counted six faces on each of the \\(5\\) cubes, \\(5 × 6 = 30\\), and took away the \\(5\\) glued joins once, \\(30 − 5 = 25\\), but each join hides two faces.",
        "remediation": "\\(30 − 10 = 20\\) cm²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d6-D",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted six faces on each of the \\(5\\) cubes, \\(5 × 6 = 30\\), forgetting that glued faces are hidden.",
        "remediation": "The \\(5\\) joins hide \\(10\\) faces, so \\(30 − 10 = 20\\) cm²."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "A plot is a rectangle \\(20\\) m by \\(15\\) m with a trapezium added along one \\(15\\) m side. The trapezium has parallel sides \\(15\\) m and \\(25\\) m and is \\(12\\) m wide. Levelling costs \\(10\\) rupees per m². What is the total cost, in rupees?",
    "options": [
      {
        "text": "\\(3\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,000\\). Costed only the rectangle, \\(20 × 15 × 10 = 3\\,000\\). The trapezium is part of the plot, \\(240\\) m², so it costs \\(2\\,400\\) more and the total is \\(5\\,400\\).",
        "misconceptionId": "G8-INCOMPLETE:d7-A"
      },
      {
        "text": "\\(5\\,400\\)",
        "correct": true,
        "feedback": "Correct. Rectangle = \\(20 × 15 = 300\\) m² and trapezium = \\((15 + 25) × 12 ÷ 2 = 240\\) m², so the plot is \\(540\\) m² and the cost = \\(540 × 10 = 5\\,400\\) rupees."
      },
      {
        "text": "\\(540\\)",
        "correct": false,
        "feedback": "Chose \\(540\\). Added the two areas, \\(300 + 240 = 540\\) m², and stopped. That is the area and not the cost; the cost is \\(540 × 10 = 5\\,400\\) rupees.",
        "misconceptionId": "G8-OTHER:d7-C"
      },
      {
        "text": "\\(7\\,800\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,800\\). Added the parallel sides and multiplied by the width without halving, \\(40 × 12 = 480\\) m², so \\((300 + 480) × 10 = 7\\,800\\). The trapezium is half of \\(480\\), \\(240\\) m², so the cost is \\(5\\,400\\) rupees.",
        "misconceptionId": "G8-TRIHALF:d7-D"
      }
    ],
    "backward": "Stage 8 8Gg.04 for the trapezium; extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a cost at a rate per m².",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d7-A",
        "description": "Chose \\(3\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Costed only the rectangle, \\(20 × 15 × 10 = 3\\,000\\).",
        "remediation": "The trapezium is part of the plot, \\(240\\) m², so it costs \\(2\\,400\\) more and the total is \\(5\\,400\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d7-C",
        "description": "Chose \\(540\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the two areas, \\(300 + 240 = 540\\) m², and stopped.",
        "remediation": "That is the area and not the cost; the cost is \\(540 × 10 = 5\\,400\\) rupees."
      },
      {
        "misconceptionId": "G8-TRIHALF:d7-D",
        "description": "Chose \\(7\\,800\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the parallel sides and multiplied by the width without halving, \\(40 × 12 = 480\\) m², so \\((300 + 480) × 10 = 7\\,800\\).",
        "remediation": "The trapezium is half of \\(480\\), \\(240\\) m², so the cost is \\(5\\,400\\) rupees."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A field is quadrilateral ABCD plus triangle CDE. In ABCD the diagonal \\(AC = 12\\) m, and B and D are \\(4\\) m and \\(3\\) m from AC, on opposite sides. In CDE, \\(CD = 10\\) m and E is \\(5\\) m from CD. What is the area of the whole field?",
    "options": [
      {
        "text": "\\(92\\) m²",
        "correct": false,
        "feedback": "Chose \\(92\\) m². Found the triangle as base times height without halving, \\(10 × 5 = 50\\), and added the quadrilateral's \\(42\\) m². The triangle is half of that, \\(25\\) m², so the field is \\(42 + 25 = 67\\) m².",
        "misconceptionId": "G8-TRIHALF:d8-A"
      },
      {
        "text": "\\(49\\) m²",
        "correct": false,
        "feedback": "Chose \\(49\\) m². Found only one triangle of ABCD, \\(12 × 4 ÷ 2 = 24\\), and added the triangle CDE, \\(24 + 25 = 49\\). ABCD needs both triangles, \\(24 + 18 = 42\\), so the field is \\(42 + 25 = 67\\) m².",
        "misconceptionId": "G8-COMPOUND:d8-B"
      },
      {
        "text": "\\(42\\) m²",
        "correct": false,
        "feedback": "Chose \\(42\\) m². Found the area of ABCD, \\(12 × (4 + 3) ÷ 2 = 42\\), and left triangle CDE out. The field includes CDE, \\(10 × 5 ÷ 2 = 25\\) m², so the area is \\(42 + 25 = 67\\) m².",
        "misconceptionId": "G8-OTHER:d8-C"
      },
      {
        "text": "\\(67\\) m²",
        "correct": true,
        "feedback": "Correct. ABCD: \\(12 × (4 + 3) ÷ 2 = 42\\) m². Triangle CDE: \\(10 × 5 ÷ 2 = 25\\) m². The whole field is \\(42 + 25 = 67\\) m²."
      }
    ],
    "backward": "Stage 7 7Gg.05, the area of a triangle; splitting a quadrilateral by a diagonal and its offsets, and a field into parts, is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d8-A",
        "description": "Chose \\(92\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the triangle as base times height without halving, \\(10 × 5 = 50\\), and added the quadrilateral's \\(42\\) m².",
        "remediation": "The triangle is half of that, \\(25\\) m², so the field is \\(42 + 25 = 67\\) m²."
      },
      {
        "misconceptionId": "G8-COMPOUND:d8-B",
        "description": "Chose \\(49\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Found only one triangle of ABCD, \\(12 × 4 ÷ 2 = 24\\), and added the triangle CDE, \\(24 + 25 = 49\\).",
        "remediation": "ABCD needs both triangles, \\(24 + 18 = 42\\), so the field is \\(42 + 25 = 67\\) m²."
      },
      {
        "misconceptionId": "G8-OTHER:d8-C",
        "description": "Chose \\(42\\) m²",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the area of ABCD, \\(12 × (4 + 3) ÷ 2 = 42\\), and left triangle CDE out.",
        "remediation": "The field includes CDE, \\(10 × 5 ÷ 2 = 25\\) m², so the area is \\(42 + 25 = 67\\) m²."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "In the figure, the shaded metal plate is a rectangle with a quarter circle cut from one corner. Take pi = \\(\\frac{22}{7}\\). Find the area of the plate.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1188.0 928.0\" width=\"1188.0\" height=\"928.0\" role=\"img\" aria-label=\"A rectangle 40 cm wide and 30 cm tall with a quarter circle of radius 14 cm cut from its top right corner.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangle 40 cm wide and 30 cm tall with a quarter circle of radius 14 cm cut from its top right corner.</title>\n<path class=\"shade\" d=\"M 74.0 74.0 L 74.0 854.0 L 1114.0 854.0 L 1114.0 438.0 A 364.0 364.0 0 0 1 750.0 74.0 L 74.0 74.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 74.0 L 74.0 854.0 L 1114.0 854.0 L 1114.0 438.0 A 364.0 364.0 0 0 1 750.0 74.0 L 74.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"880.0\" x2=\"1114.0\" y2=\"880.0\" stroke=\"#6b7280\" stroke-width=\"1.5\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"876.0\" x2=\"74.0\" y2=\"884.0\" stroke=\"#6b7280\" stroke-width=\"1.5\"/>\n<line class=\"tick\" x1=\"1114.0\" y1=\"876.0\" x2=\"1114.0\" y2=\"884.0\" stroke=\"#6b7280\" stroke-width=\"1.5\"/>\n<text class=\"dimlabel\" x=\"594.0\" y=\"896.0\" text-anchor=\"middle\" font-size=\"20\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40 cm</text>\n<line class=\"dim\" x1=\"48.0\" y1=\"854.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1.5\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"854.0\" x2=\"52.0\" y2=\"854.0\" stroke=\"#6b7280\" stroke-width=\"1.5\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1.5\"/>\n<text class=\"dimlabel\" x=\"86.0\" y=\"468.0\" text-anchor=\"start\" font-size=\"20\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30 cm</text>\n<line class=\"dim\" x1=\"1126.0\" y1=\"426.0\" x2=\"1126.0\" y2=\"62.0\" stroke=\"#6b7280\" stroke-width=\"1.5\"/>\n<line class=\"tick\" x1=\"1122.0\" y1=\"426.0\" x2=\"1130.0\" y2=\"426.0\" stroke=\"#6b7280\" stroke-width=\"1.5\"/>\n<line class=\"tick\" x1=\"1122.0\" y1=\"62.0\" x2=\"1130.0\" y2=\"62.0\" stroke=\"#6b7280\" stroke-width=\"1.5\"/>\n<text class=\"dimlabel\" x=\"1126.0\" y=\"248.0\" text-anchor=\"middle\" font-size=\"20\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(1\\,354\\) cm²",
        "correct": false,
        "feedback": "Chose \\(1\\,354\\) cm². Added the quarter circle to the rectangle, \\(1\\,200 + 154 = 1\\,354\\), instead of taking it away. The quarter circle is cut out, so the plate is \\(1\\,200 − 154 = 1\\,046\\) cm².",
        "misconceptionId": "G8-OPSWAP:d9-A"
      },
      {
        "text": "\\(584\\) cm²",
        "correct": false,
        "feedback": "Chose \\(584\\) cm². Took the whole circle, \\(22 ÷ 7 × 14 × 14 = 616\\) cm², away from the rectangle as \\(1\\,200 − 616 = 584\\) instead of only a quarter of it. A quarter of \\(616\\) is \\(616 ÷ 4 = 154\\) cm², so the plate is \\(1\\,200 − 154 = 1\\,046\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:d9-B"
      },
      {
        "text": "\\(892\\) cm²",
        "correct": false,
        "feedback": "Chose \\(892\\) cm². Took half of the circle, \\(616 ÷ 2 = 308\\) cm², away from the rectangle as \\(1\\,200 − 308 = 892\\) instead of a quarter. A quarter of \\(616\\) is \\(154\\) cm², so the plate is \\(1\\,200 − 154 = 1\\,046\\) cm².",
        "misconceptionId": "G8-TRIHALF:d9-C"
      },
      {
        "text": "\\(1\\,046\\) cm²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(40 × 30 = 1\\,200\\) cm² and the quarter circle is \\(22 ÷ 7 × 14 × 14 ÷ 4 = 154\\) cm², so the plate is \\(1\\,200 − 154 = 1\\,046\\) cm²."
      }
    ],
    "backward": "Stage 9 Chapter 7 covers the area of a circle with pi stated; taking a quarter of it is extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a sector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d9-A",
        "description": "Chose \\(1\\,354\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the quarter circle to the rectangle, \\(1\\,200 + 154 = 1\\,354\\), instead of taking it away.",
        "remediation": "The quarter circle is cut out, so the plate is \\(1\\,200 − 154 = 1\\,046\\) cm²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d9-B",
        "description": "Chose \\(584\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Took the whole circle, \\(22 ÷ 7 × 14 × 14 = 616\\) cm², away from the rectangle as \\(1\\,200 − 616 = 584\\) instead of only a quarter of it.",
        "remediation": "A quarter of \\(616\\) is \\(616 ÷ 4 = 154\\) cm², so the plate is \\(1\\,200 − 154 = 1\\,046\\) cm²."
      },
      {
        "misconceptionId": "G8-TRIHALF:d9-C",
        "description": "Chose \\(892\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took half of the circle, \\(616 ÷ 2 = 308\\) cm², away from the rectangle as \\(1\\,200 − 308 = 892\\) instead of a quarter.",
        "remediation": "A quarter of \\(616\\) is \\(154\\) cm², so the plate is \\(1\\,200 − 154 = 1\\,046\\) cm²."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "In the figure, a hall wall is a rectangle \\(14\\) m wide and \\(8\\) m tall with a semicircle on its top edge. Paint costs \\(20\\) rupees per m². Take pi = \\(\\frac{22}{7}\\). What is the cost, in rupees, of painting the whole wall?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512.0 538.0\" width=\"512.0\" height=\"538.0\" role=\"img\" aria-label=\"A shape made of a rectangle 14 m wide and 8 m tall with a semicircle on its top edge.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 14 m wide and 8 m tall with a semicircle on its top edge.</title>\n<path class=\"outline\" d=\"M 74.0 464.0 L 438.0 464.0 L 438.0 256.0 A 182.0 182.0 0 0 0 74.0 256.0 L 74.0 464.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"490.0\" x2=\"438.0\" y2=\"490.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"486.0\" x2=\"74.0\" y2=\"494.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"438.0\" y1=\"486.0\" x2=\"438.0\" y2=\"494.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"256.0\" y=\"506.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 m</text>\n<line class=\"dim\" x1=\"464.0\" y1=\"464.0\" x2=\"464.0\" y2=\"256.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"460.0\" y1=\"464.0\" x2=\"468.0\" y2=\"464.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"460.0\" y1=\"256.0\" x2=\"468.0\" y2=\"256.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"464.0\" y=\"364.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\,240\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,240\\). Painted only the rectangle, \\(14 × 8 = 112\\) m², and \\(112 × 20 = 2\\,240\\), leaving out the semicircle.",
        "misconceptionId": "G8-INCOMPLETE:d10-A"
      },
      {
        "text": "\\(5\\,320\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,320\\). Added the whole circle, \\(\\frac{22}{7} × 7 × 7 = 154\\), to the rectangle, \\(112 + 154 = 266\\), and \\(266 × 20 = 5\\,320\\), instead of using half the circle.",
        "misconceptionId": "G8-WRONGOP:d10-B"
      },
      {
        "text": "\\(3\\,780\\)",
        "correct": true,
        "feedback": "Correct. The semicircle has radius \\(14 ÷ 2 = 7\\) m, so its area is \\(\\frac{22}{7} × 7 × 7 ÷ 2 = 77\\) m², the rectangle is \\(14 × 8 = 112\\) m², the wall is \\(112 + 77 = 189\\) m², and \\(189 × 20 = 3\\,780\\) rupees."
      },
      {
        "text": "\\(8\\,400\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,400\\). Used the width \\(14\\) m as the radius of the semicircle, \\(\\frac{22}{7} × 14 × 14 ÷ 2 = 308\\) m², so the wall came to \\(112 + 308 = 420\\) m² and \\(420 × 20 = 8\\,400\\).",
        "misconceptionId": "G8-FACECOUNT:d10-D"
      }
    ],
    "backward": "Stage 9 Chapter 7, the area of a compound shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d10-A",
        "description": "Chose \\(2\\,240\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Painted only the rectangle, \\(14 × 8 = 112\\) m², and \\(112 × 20 = 2\\,240\\), leaving out the semicircle.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-WRONGOP:d10-B",
        "description": "Chose \\(5\\,320\\)",
        "rootCause": "Wrong Operation Substituted — Added the whole circle, \\(\\frac{22}{7} × 7 × 7 = 154\\), to the rectangle, \\(112 + 154 = 266\\), and \\(266 × 20 = 5\\,320\\), instead of using half the circle.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d10-D",
        "description": "Chose \\(8\\,400\\)",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Used the width \\(14\\) m as the radius of the semicircle, \\(\\frac{22}{7} × 14 × 14 ÷ 2 = 308\\) m², so the wall came to \\(112 + 308 = 420\\) m² and \\(420 × 20 = 8\\,400\\).",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "Each statement below is about cubes with whole-number edges up to \\(6\\) cm. Which statement is always true?",
    "options": [
      {
        "text": "Every cube whose edges total \\(60\\) cm has surface area \\(150\\) cm².",
        "correct": true,
        "feedback": "Correct. A cube has \\(12\\) edges, so the edge is \\(60 ÷ 12 = 5\\) cm and the surface area is \\(6 × 5 × 5 = 150\\) cm². Each other statement fails for the cube it describes."
      },
      {
        "text": "Every cube with surface area \\(54\\) cm² has edges totalling \\(24\\) cm.",
        "correct": false,
        "feedback": "Chose Every cube with surface area \\(54\\) cm² has edges totalling \\(24\\) cm. Found the edge \\(3\\) cm correctly but counted \\(8\\) edges, the number of corners, so \\(8 × 3 = 24\\), when a cube has \\(12\\) edges and \\(12 × 3 = 36\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d11-B"
      },
      {
        "text": "Every cube whose edges total \\(48\\) cm has volume \\(48\\) cm³.",
        "correct": false,
        "feedback": "Chose Every cube whose edges total \\(48\\) cm has volume \\(48\\) cm³. Found the edge \\(48 ÷ 12 = 4\\) cm correctly but multiplied it by \\(12\\), \\(4 × 12 = 48\\), instead of cubing it, when the volume is \\(4 × 4 × 4 = 64\\) cm³.",
        "misconceptionId": "G8-VOLSA:d11-C"
      },
      {
        "text": "Every cube whose edges total \\(36\\) cm has surface area \\(18\\) cm².",
        "correct": false,
        "feedback": "Chose Every cube whose edges total \\(36\\) cm has surface area \\(18\\) cm². Found the edge \\(36 ÷ 12 = 3\\) cm correctly but took the surface area as \\(6 × 3 = 18\\), using the edge and not its square, when it is \\(6 × 3 × 3 = 54\\) cm².",
        "misconceptionId": "G8-VOLSA:d11-D"
      }
    ],
    "backward": "Stage 8 8Gg.05, the edges of a solid, and Stage 7 7Gg.07, the surface area of a cube; the claim form is extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers judging a claim about cube measures.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d11-B",
        "description": "Chose Every cube with surface area \\(54\\) cm² has edges totalling \\(24\\) cm.",
        "rootCause": "Area and Perimeter Confused — Found the edge \\(3\\) cm correctly but counted \\(8\\) edges, the number of corners, so \\(8 × 3 = 24\\), when a cube has \\(12\\) edges and \\(12 × 3 = 36\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-VOLSA:d11-C",
        "description": "Chose Every cube whose edges total \\(48\\) cm has volume \\(48\\) cm³.",
        "rootCause": "Volume and Surface Area Confused — Found the edge \\(48 ÷ 12 = 4\\) cm correctly but multiplied it by \\(12\\), \\(4 × 12 = 48\\), instead of cubing it, when the volume is \\(4 × 4 × 4 = 64\\) cm³.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G8-VOLSA:d11-D",
        "description": "Chose Every cube whose edges total \\(36\\) cm has surface area \\(18\\) cm².",
        "rootCause": "Volume and Surface Area Confused — Found the edge \\(36 ÷ 12 = 3\\) cm correctly but took the surface area as \\(6 × 3 = 18\\), using the edge and not its square, when it is \\(6 × 3 × 3 = 54\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A box with no lid is cut from card as one net. Its base is \\(12\\) cm by \\(6\\) cm and the whole net has area \\(360\\) cm². What is the height of the box?",
    "options": [
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Took away two bases, \\(360 − 144 = 216\\), as for a closed box, and divided by the distance round the base, \\(216 ÷ 36 = 6\\), but this box has no lid, so the net holds only one base. \\(288 ÷ 36 = 8\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d12-A"
      },
      {
        "text": "\\(8\\) cm",
        "correct": true,
        "feedback": "Correct. The base is \\(12 × 6 = 72\\) cm², so the four sides have \\(360 − 72 = 288\\) cm². The distance round the base is \\(2 × (12 + 6) = 36\\) cm, so the height is \\(288 ÷ 36 = 8\\) cm."
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Divided the whole net by the distance round the base, \\(360 ÷ 36 = 10\\), without taking off the base first. The four sides are \\(288\\) cm², which give \\(288 ÷ 36 = 8\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d12-C"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Divided the four sides by \\(12 + 6 = 18\\) instead of by the distance round, \\(288 ÷ 18 = 16\\), but all four sides are covered. \\(288 ÷ 36 = 8\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d12-D"
      }
    ],
    "backward": "Stage 7 7Gg.07, the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d12-A",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Area and Perimeter Confused — Took away two bases, \\(360 − 144 = 216\\), as for a closed box, and divided by the distance round the base, \\(216 ÷ 36 = 6\\), but this box has no lid, so the net holds only one base.",
        "remediation": "\\(288 ÷ 36 = 8\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d12-C",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Area and Perimeter Confused — Divided the whole net by the distance round the base, \\(360 ÷ 36 = 10\\), without taking off the base first.",
        "remediation": "The four sides are \\(288\\) cm², which give \\(288 ÷ 36 = 8\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d12-D",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Area and Perimeter Confused — Divided the four sides by \\(12 + 6 = 18\\) instead of by the distance round, \\(288 ÷ 18 = 16\\), but all four sides are covered.",
        "remediation": "\\(288 ÷ 36 = 8\\) cm."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "The end wall of a shed is a right trapezium with vertical sides \\(5\\) m and \\(11\\) m, which are \\(8\\) m apart. The sloping roof is a rectangle as long as the shed, \\(12\\) m. What is the area of the roof?",
    "options": [
      {
        "text": "\\(72\\) m²",
        "correct": false,
        "feedback": "Chose \\(72\\) m². Took the difference of the wall heights, \\(11 − 5 = 6\\) m, as the width of the roof, so \\(6 × 12 = 72\\). That is only one leg of the right triangle; the slope is its hypotenuse, \\(10\\) m, and the roof is \\(120\\) m².",
        "misconceptionId": "G8-FACECOUNT:d13-A"
      },
      {
        "text": "\\(96\\) m²",
        "correct": false,
        "feedback": "Chose \\(96\\) m². Took the \\(8\\) m distance between the walls as the width of the roof, so \\(8 × 12 = 96\\). That is the level run, and the slope is longer, \\(10\\) m, so the roof is \\(10 × 12 = 120\\) m².",
        "misconceptionId": "G8-FACECOUNT:d13-B"
      },
      {
        "text": "\\(120\\) m²",
        "correct": true,
        "feedback": "Correct. The legs are \\(11 − 5 = 6\\) m and \\(8\\) m, which is twice the triple \\(3\\), \\(4\\), \\(5\\), so the slope is \\(10\\) m and the roof = \\(10 × 12 = 120\\) m²."
      },
      {
        "text": "\\(168\\) m²",
        "correct": false,
        "feedback": "Chose \\(168\\) m². Added the two legs, \\(6 + 8 = 14\\) m, as the slope, so \\(14 × 12 = 168\\). The slope is the hypotenuse of the right triangle, \\(10\\) m, so the roof is \\(10 × 12 = 120\\) m².",
        "misconceptionId": "G8-OTHER:d13-D"
      }
    ],
    "backward": "Stage 9 Chapter 5, Pythagoras' theorem with whole-number triples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:d13-A",
        "description": "Chose \\(72\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the difference of the wall heights, \\(11 − 5 = 6\\) m, as the width of the roof, so \\(6 × 12 = 72\\).",
        "remediation": "That is only one leg of the right triangle; the slope is its hypotenuse, \\(10\\) m, and the roof is \\(120\\) m²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d13-B",
        "description": "Chose \\(96\\) m²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the \\(8\\) m distance between the walls as the width of the roof, so \\(8 × 12 = 96\\).",
        "remediation": "That is the level run, and the slope is longer, \\(10\\) m, so the roof is \\(10 × 12 = 120\\) m²."
      },
      {
        "misconceptionId": "G8-OTHER:d13-D",
        "description": "Chose \\(168\\) m²",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the two legs, \\(6 + 8 = 14\\) m, as the slope, so \\(14 × 12 = 168\\).",
        "remediation": "The slope is the hypotenuse of the right triangle, \\(10\\) m, so the roof is \\(10 × 12 = 120\\) m²."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A box has an identical rhombus as its top and bottom. In a larger box, one diagonal of \\(8\\) cm stays and the other is tripled, and the top and bottom together have area \\(312\\) cm². What was the other diagonal in the first box?",
    "options": [
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Treated \\(312\\) cm² as the area of one rhombus, so the other diagonal would be \\(312 × 2 ÷ 8 = 78\\) cm, and then divided by \\(3\\), \\(78 ÷ 3 = 26\\). The box has two such faces, so the larger box's diagonal is \\(312 ÷ 8 = 39\\) cm and the first box's is \\(39 ÷ 3 = 13\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d14-A"
      },
      {
        "text": "\\(13\\) cm",
        "correct": true,
        "feedback": "Correct. Two faces of area \\(8\\) × D ÷ \\(2\\) each total \\(8\\) × D = \\(312\\), so the larger box has D = \\(312 ÷ 8 = 39\\) cm. That diagonal was tripled, so the first box had \\(39 ÷ 3 = 13\\) cm."
      },
      {
        "text": "\\(52\\) cm",
        "correct": false,
        "feedback": "Chose \\(52\\) cm. Divided \\(312\\) by the two faces and by \\(3\\), \\(312 ÷ 6 = 52\\), and never used the \\(8\\) cm diagonal. The two faces together give \\(312 ÷ 8 = 39\\) cm for the larger box, and \\(39 ÷ 3 = 13\\) cm for the first.",
        "misconceptionId": "G8-FACECOUNT:d14-C"
      },
      {
        "text": "\\(39\\) cm",
        "correct": false,
        "feedback": "Chose \\(39\\) cm. Found the other diagonal of the larger box, \\(312 ÷ 8 = 39\\), and stopped. That diagonal was tripled, so the first box had \\(39 ÷ 3 = 13\\) cm.",
        "misconceptionId": "G8-BASEHEIGHT:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how the area changes when a diagonal is scaled.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d14-A",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Area and Perimeter Confused — Treated \\(312\\) cm² as the area of one rhombus, so the other diagonal would be \\(312 × 2 ÷ 8 = 78\\) cm, and then divided by \\(3\\), \\(78 ÷ 3 = 26\\).",
        "remediation": "The box has two such faces, so the larger box's diagonal is \\(312 ÷ 8 = 39\\) cm and the first box's is \\(39 ÷ 3 = 13\\) cm."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d14-C",
        "description": "Chose \\(52\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Divided \\(312\\) by the two faces and by \\(3\\), \\(312 ÷ 6 = 52\\), and never used the \\(8\\) cm diagonal.",
        "remediation": "The two faces together give \\(312 ÷ 8 = 39\\) cm for the larger box, and \\(39 ÷ 3 = 13\\) cm for the first."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d14-D",
        "description": "Chose \\(39\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Found the other diagonal of the larger box, \\(312 ÷ 8 = 39\\), and stopped.",
        "remediation": "That diagonal was tripled, so the first box had \\(39 ÷ 3 = 13\\) cm."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A farm plot is a rhombus with diagonals \\(400\\) m and \\(700\\) m. A rectangular pond \\(100\\) m by \\(300\\) m lies inside it. How many hectares of the plot are not pond?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. In blocks of \\(100\\) m by \\(100\\) m, the rhombus is ½ × \\(4 × 7 = 14\\) hectares and the pond is \\(1 × 3 = 3\\) hectares, so \\(14 − 3 = 11\\) hectares are not pond."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Added the pond to the plot, \\(14 + 3 = 17\\) hectares, instead of taking it away. The pond is part of the plot's \\(14\\) hectares, so \\(14 − 3 = 11\\) hectares are not pond.",
        "misconceptionId": "G8-OPSWAP:d15-B"
      },
      {
        "text": "\\(110\\)",
        "correct": false,
        "feedback": "Chose \\(110\\). Took one hectare as \\(1\\,000\\) m², which makes the plot \\(140\\) and the pond \\(30\\), and \\(140 − 30 = 110\\). A hectare is \\(100\\) m by \\(100\\) m, so the plot is ½ × \\(4 × 7 = 14\\) hectares, the pond is \\(1 × 3 = 3\\) hectares, and \\(14 − 3 = 11\\).",
        "misconceptionId": "G8-AREAUNIT:d15-C"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Found the rhombus as \\(14\\) hectares and did not take away the pond. The pond is \\(1 × 3 = 3\\) hectares, so \\(14 − 3 = 11\\) hectares are not pond.",
        "misconceptionId": "G8-AREAUNIT:d15-D"
      }
    ],
    "backward": "Stage 7 7Gg.04 covers hectares and converting between them; the area of a rhombus from its diagonals is extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d15-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Wrong Operation Substituted — Added the pond to the plot, \\(14 + 3 = 17\\) hectares, instead of taking it away.",
        "remediation": "The pond is part of the plot's \\(14\\) hectares, so \\(14 − 3 = 11\\) hectares are not pond."
      },
      {
        "misconceptionId": "G8-AREAUNIT:d15-C",
        "description": "Chose \\(110\\)",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took one hectare as \\(1\\,000\\) m², which makes the plot \\(140\\) and the pond \\(30\\), and \\(140 − 30 = 110\\).",
        "remediation": "A hectare is \\(100\\) m by \\(100\\) m, so the plot is ½ × \\(4 × 7 = 14\\) hectares, the pond is \\(1 × 3 = 3\\) hectares, and \\(14 − 3 = 11\\)."
      },
      {
        "misconceptionId": "G8-AREAUNIT:d15-D",
        "description": "Chose \\(14\\)",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Found the rhombus as \\(14\\) hectares and did not take away the pond.",
        "remediation": "The pond is \\(1 × 3 = 3\\) hectares, so \\(14 − 3 = 11\\) hectares are not pond."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A square tile has side \\(12\\) cm. A circle of the largest possible size is painted on it. Leave your answer in terms of pi. What is the area of the tile that is not painted?",
    "options": [
      {
        "text": "\\(144 − 12\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(144 − 12\\) pi cm². Used the circumference formula for the circle, \\(2 × 6 = 12\\), instead of its area, \\(6 × 6 = 36\\), and took that from the tile.",
        "misconceptionId": "G8-WRONGOP:d16-A"
      },
      {
        "text": "\\(144 + 36\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(144 + 36\\) pi cm². Added the circle to the tile instead of taking it away; the part not painted is the tile minus the circle.",
        "misconceptionId": "G8-OPSWAP:d16-B"
      },
      {
        "text": "\\(144 − 72\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(144 − 72\\) pi cm². Multiplied the radius \\(6\\) by the diameter \\(12\\), \\(6 × 12 = 72\\), mixing the two, instead of squaring the radius.",
        "misconceptionId": "G8-OPSWAP:d16-C"
      },
      {
        "text": "\\(144 − 36\\) pi cm²",
        "correct": true,
        "feedback": "Correct. The largest circle has diameter \\(12\\) cm, so its radius is \\(6\\) cm and its area is \\(6 × 6 = 36\\) pi; the square is \\(12 × 12 = 144\\), so the part not painted is \\(144 − 36\\) pi cm²."
      }
    ],
    "backward": "Stage 9 Chapter 7, the area of a circle and of a compound shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d16-A",
        "description": "Chose \\(144 − 12\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Used the circumference formula for the circle, \\(2 × 6 = 12\\), instead of its area, \\(6 × 6 = 36\\), and took that from the tile.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-OPSWAP:d16-B",
        "description": "Chose \\(144 + 36\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Added the circle to the tile instead of taking it away; the part not painted is the tile minus the circle.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-OPSWAP:d16-C",
        "description": "Chose \\(144 − 72\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the radius \\(6\\) by the diameter \\(12\\), \\(6 × 12 = 72\\), mixing the two, instead of squaring the radius.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "A block of \\(60\\) unit cubes, each of side \\(1\\) cm, forms a cuboid \\(5\\) cm long and \\(4\\) cm wide. The whole outside is painted at \\(4\\) rupees for each cm². What is the cost of the paint in rupees?",
    "options": [
      {
        "text": "\\(376\\)",
        "correct": true,
        "feedback": "Correct. The height is \\(60 ÷ (5 × 4) = 3\\) cm, the area is \\(2 × (5 × 4 + 4 × 3 + 3 × 5) = 2 × (20 + 12 + 15) = 94\\) cm², and the cost is \\(94 × 4 = 376\\) rupees."
      },
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). Costed only the four walls, \\(54 × 4 = 216\\), and left out the top and the bottom.",
        "misconceptionId": "G8-FACECOUNT:d17-B"
      },
      {
        "text": "\\(296\\)",
        "correct": false,
        "feedback": "Chose \\(296\\). Left out the bottom face, so \\(74 × 4 = 296\\), but the whole outside includes the bottom.",
        "misconceptionId": "G8-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(188\\)",
        "correct": false,
        "feedback": "Chose \\(188\\). Added the three different face areas once, \\(20 + 12 + 15 = 47\\), and costed that, \\(47 × 4 = 188\\), but each face area appears twice on a cuboid.",
        "misconceptionId": "G8-DOUBLE:d17-D"
      }
    ],
    "backward": "Stage 7 7Gg.07, the volume and the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:d17-B",
        "description": "Chose \\(216\\)",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Costed only the four walls, \\(54 × 4 = 216\\), and left out the top and the bottom.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d17-C",
        "description": "Chose \\(296\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the bottom face, so \\(74 × 4 = 296\\), but the whole outside includes the bottom.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-DOUBLE:d17-D",
        "description": "Chose \\(188\\)",
        "rootCause": "Number Counted Twice or Left Out — Added the three different face areas once, \\(20 + 12 + 15 = 47\\), and costed that, \\(47 × 4 = 188\\), but each face area appears twice on a cuboid.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "A closed card box is \\(10\\) cm long, \\(6\\) cm wide and \\(4\\) cm high. A rectangular window \\(5\\) cm by \\(3\\) cm is cut out of its lid. What is the area of card left on the surface of the box?",
    "options": [
      {
        "text": "\\(218\\) cm²",
        "correct": false,
        "feedback": "Chose \\(218\\) cm². Took the \\(5\\) by \\(3\\) window out of the lid and out of the base as well, \\(248 − 15 − 15 = 218\\), but only the lid has a window. \\(248 − 15 = 233\\) cm².",
        "misconceptionId": "G8-FACECOUNT:d18-A"
      },
      {
        "text": "\\(263\\) cm²",
        "correct": false,
        "feedback": "Chose \\(263\\) cm². Added the window area to the total, \\(248 + 15 = 263\\), but a cut-out removes card. Taking it away gives \\(248 − 15 = 233\\) cm².",
        "misconceptionId": "G8-BASEHEIGHT:d18-B"
      },
      {
        "text": "\\(248\\) cm²",
        "correct": false,
        "feedback": "Chose \\(248\\) cm². Found the area of the whole closed box, \\(2 × (60 + 24 + 40) = 248\\), and did not take the window out. Removing \\(15\\) cm² leaves \\(233\\) cm².",
        "misconceptionId": "G8-OTHER:d18-C"
      },
      {
        "text": "\\(233\\) cm²",
        "correct": true,
        "feedback": "Correct. The whole box has area \\(2 × (60 + 24 + 40) = 248\\) cm². The window is \\(5 × 3 = 15\\) cm², so the card left is \\(248 − 15 = 233\\) cm²."
      }
    ],
    "backward": "Stage 7 7Gg.07, the surface area of a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:d18-A",
        "description": "Chose \\(218\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the \\(5\\) by \\(3\\) window out of the lid and out of the base as well, \\(248 − 15 − 15 = 218\\), but only the lid has a window.",
        "remediation": "\\(248 − 15 = 233\\) cm²."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d18-B",
        "description": "Chose \\(263\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Added the window area to the total, \\(248 + 15 = 263\\), but a cut-out removes card.",
        "remediation": "Taking it away gives \\(248 − 15 = 233\\) cm²."
      },
      {
        "misconceptionId": "G8-OTHER:d18-C",
        "description": "Chose \\(248\\) cm²",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the area of the whole closed box, \\(2 × (60 + 24 + 40) = 248\\), and did not take the window out.",
        "remediation": "Removing \\(15\\) cm² leaves \\(233\\) cm²."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "Which line contains the first mistake? Working: Task: A learner finds the area of a right trapezium with parallel sides \\(20\\) cm and \\(12\\) cm and height \\(9\\) cm by splitting it into a rectangle and a triangle. Line \\(1\\): The rectangle is \\(12\\) cm by \\(9\\) cm, so its area is \\(12 × 9 = 108\\) cm². Line \\(2\\): The triangle has base \\(20 − 12 = 8\\) cm and height \\(9\\) cm. Line \\(3\\): The triangle has area \\(8 × 9 = 72\\) cm². Line \\(4\\): The trapezium has area \\(108 + 72 = 180\\) cm².",
    "options": [
      {
        "text": "Line \\(1\\) (The rectangle is \\(12\\) cm by \\(9\\) cm, so its area is \\(12 × 9 = 108\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The rectangle is \\(12\\) cm by \\(9\\) cm, so its area is \\(12 × 9 = 108\\) cm²). Doubted the rectangle because the shape is a trapezium. The piece next to the shorter parallel side is a rectangle \\(12\\) cm by \\(9\\) cm, so \\(12 × 9 = 108\\) and line \\(1\\) is true.",
        "misconceptionId": "G8-REPEAT:d19-A"
      },
      {
        "text": "Line \\(3\\) (The triangle has area \\(8 × 9 = 72\\) cm²)",
        "correct": true,
        "feedback": "Correct. The area of a triangle is half the base times the height, so \\(8 × 9 ÷ 2 = 36\\) cm², not \\(72\\). Line \\(3\\) is the first false line, and the trapezium is \\(108 + 36 = 144\\) cm²."
      },
      {
        "text": "Line \\(2\\) (The triangle has base \\(20 − 12 = 8\\) cm and height \\(9\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (The triangle has base \\(20 − 12 = 8\\) cm and height \\(9\\) cm). Doubted the base of the triangle. The triangle sticks out beyond the shorter side by \\(20 − 12 = 8\\) cm, so line \\(2\\) is true.",
        "misconceptionId": "G8-PERIMEXPR:d19-C"
      },
      {
        "text": "Line \\(4\\) (The trapezium has area \\(108 + 72 = 180\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The trapezium has area \\(108 + 72 = 180\\) cm²). Placed the mistake one line late. Line \\(4\\) adds the two areas as printed, and \\(108 + 72 = 180\\), so the error is already in line \\(3\\).",
        "misconceptionId": "G8-WRONGOP:d19-D"
      }
    ],
    "backward": "Stage 7 7Gg.05, the area of a triangle and of compound shapes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEAT:d19-A",
        "description": "Chose Line \\(1\\) (The rectangle is \\(12\\) cm by \\(9\\) cm, so its area is \\(12 × 9 = 108\\) cm²)",
        "rootCause": "Repeating Pattern Position Miscounted — Doubted the rectangle because the shape is a trapezium.",
        "remediation": "The piece next to the shorter parallel side is a rectangle \\(12\\) cm by \\(9\\) cm, so \\(12 × 9 = 108\\) and line \\(1\\) is true."
      },
      {
        "misconceptionId": "G8-PERIMEXPR:d19-C",
        "description": "Chose Line \\(2\\) (The triangle has base \\(20 − 12 = 8\\) cm and height \\(9\\) cm)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Doubted the base of the triangle.",
        "remediation": "The triangle sticks out beyond the shorter side by \\(20 − 12 = 8\\) cm, so line \\(2\\) is true."
      },
      {
        "misconceptionId": "G8-WRONGOP:d19-D",
        "description": "Chose Line \\(4\\) (The trapezium has area \\(108 + 72 = 180\\) cm²)",
        "rootCause": "Wrong Operation Substituted — Placed the mistake one line late.",
        "remediation": "Line \\(4\\) adds the two areas as printed, and \\(108 + 72 = 180\\), so the error is already in line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A rhombus has diagonals \\(12\\) cm and \\(9\\) cm, and the \\(12\\) cm diagonal is then tripled. A learner finds how much the area grows. Which line contains the first mistake? Line \\(1\\): First area = \\(12 × 9 ÷ 2 = 54\\) cm². Line \\(2\\): The \\(12\\) cm diagonal becomes \\(36\\) cm. Line \\(3\\): New area = \\(54 × 3 × 3 = 486\\) cm². Line \\(4\\): The area grows by \\(486 − 54 = 432\\) cm².",
    "options": [
      {
        "text": "Line \\(1\\) (First area = \\(12 × 9 ÷ 2 = 54\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (First area = \\(12 × 9 ÷ 2 = 54\\) cm²). Doubted the first area, but half of \\(12 × 9\\) is \\(54\\), so Line \\(1\\) is correct. The first wrong line comes later.",
        "misconceptionId": "G8-TRIHALF:d20-A"
      },
      {
        "text": "Line \\(2\\) (The \\(12\\) cm diagonal becomes \\(36\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (The \\(12\\) cm diagonal becomes \\(36\\) cm). Doubted the new diagonal, but \\(3 × 12 = 36\\) is correct for a tripled diagonal. The first wrong line comes later.",
        "misconceptionId": "G8-BASEHEIGHT:d20-B"
      },
      {
        "text": "Line \\(3\\) (New area = \\(54 × 3 × 3 = 486\\) cm²)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) triples the area twice, but tripling one diagonal triples the area once: \\(54 × 3 = 162\\) cm², or \\(36 × 9 ÷ 2 = 162\\) cm². Line \\(4\\) follows from Line \\(3\\), so Line \\(3\\) is the first mistake, and the true growth is \\(162 − 54 = 108\\) cm²."
      },
      {
        "text": "Line \\(4\\) (The area grows by \\(486 − 54 = 432\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The area grows by \\(486 − 54 = 432\\) cm²). Blamed the subtraction, one line late, but \\(486 − 54 = 432\\) is correct for the \\(486\\) cm² written in Line \\(3\\). The wrong area was already written in Line \\(3\\).",
        "misconceptionId": "G8-UNITS:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how the area changes when a diagonal is scaled.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d20-A",
        "description": "Chose Line \\(1\\) (First area = \\(12 × 9 ÷ 2 = 54\\) cm²)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubted the first area, but half of \\(12 × 9\\) is \\(54\\), so Line \\(1\\) is correct.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:d20-B",
        "description": "Chose Line \\(2\\) (The \\(12\\) cm diagonal becomes \\(36\\) cm)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Doubted the new diagonal, but \\(3 × 12 = 36\\) is correct for a tripled diagonal.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-UNITS:d20-D",
        "description": "Chose Line \\(4\\) (The area grows by \\(486 − 54 = 432\\) cm²)",
        "rootCause": "Unit Conversion Error — Blamed the subtraction, one line late, but \\(486 − 54 = 432\\) is correct for the \\(486\\) cm² written in Line \\(3\\).",
        "remediation": "The wrong area was already written in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A field lies along a straight side \\(AE = 50\\) m. Its field-book gives perpendicular offsets: \\(10\\) m at A, \\(12\\) m at \\(15\\) m from A, \\(8\\) m at \\(35\\) m from A, and \\(0\\) m at E. Find the area of the field.",
    "options": [
      {
        "text": "\\(485\\) m²",
        "correct": false,
        "feedback": "Chose \\(485\\) m². Found the end triangle as \\(15 × 8 = 120\\) m² without halving, so the total was \\(165 + 200 + 120 = 485\\) m². A triangle is half of base times height, ½ × \\(15 × 8 = 60\\) m², so the field is \\(165 + 200 + 60 = 425\\) m².",
        "misconceptionId": "G8-TRIHALF:d21-A"
      },
      {
        "text": "\\(425\\) m²",
        "correct": true,
        "feedback": "Correct. The first trapezium has area ½ × \\((10 + 12) × 15 = 165\\) m², the second has area ½ × \\((12 + 8) × 20 = 200\\) m² and the end triangle has area ½ × \\(15 × 8 = 60\\) m², so the field is \\(165 + 200 + 60 = 425\\) m²."
      },
      {
        "text": "\\(565\\) m²",
        "correct": false,
        "feedback": "Chose \\(565\\) m². Used the whole \\(50\\) m as the end triangle's base, ½ × \\(50 × 8 = 200\\) m², instead of the \\(15\\) m stretch from \\(35\\) m to E, so the total was \\(165 + 200 + 200 = 565\\) m². The triangle is ½ × \\(15 × 8 = 60\\) m², so the field is \\(165 + 200 + 60 = 425\\) m².",
        "misconceptionId": "G8-PRISMENDS:d21-C"
      },
      {
        "text": "\\(790\\) m²",
        "correct": false,
        "feedback": "Chose \\(790\\) m². Left out the half for both trapeziums, \\(22 × 15 = 330\\) m² and \\(20 × 20 = 400\\) m², and added the triangle, \\(330 + 400 + 60 = 790\\) m². A trapezium is half of the sum of the parallel sides times its width, so they are \\(165\\) m² and \\(200\\) m².",
        "misconceptionId": "G8-TRIHALF:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers a field-book of offsets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d21-A",
        "description": "Chose \\(485\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found the end triangle as \\(15 × 8 = 120\\) m² without halving, so the total was \\(165 + 200 + 120 = 485\\) m².",
        "remediation": "A triangle is half of base times height, ½ × \\(15 × 8 = 60\\) m², so the field is \\(165 + 200 + 60 = 425\\) m²."
      },
      {
        "misconceptionId": "G8-PRISMENDS:d21-C",
        "description": "Chose \\(565\\) m²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Used the whole \\(50\\) m as the end triangle's base, ½ × \\(50 × 8 = 200\\) m², instead of the \\(15\\) m stretch from \\(35\\) m to E, so the total was \\(165 + 200 + 200 = 565\\) m².",
        "remediation": "The triangle is ½ × \\(15 × 8 = 60\\) m², so the field is \\(165 + 200 + 60 = 425\\) m²."
      },
      {
        "misconceptionId": "G8-TRIHALF:d21-D",
        "description": "Chose \\(790\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Left out the half for both trapeziums, \\(22 × 15 = 330\\) m² and \\(20 × 20 = 400\\) m², and added the triangle, \\(330 + 400 + 60 = 790\\) m².",
        "remediation": "A trapezium is half of the sum of the parallel sides times its width, so they are \\(165\\) m² and \\(200\\) m²."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "In the figure, a ring-shaped gasket with outer radius \\(11\\) cm and inner radius \\(4\\) cm is cut from a rectangular sheet \\(30\\) cm by \\(25\\) cm. Leave your answer in terms of pi. What area of the sheet is not part of the gasket?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"320\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 260\" role=\"img\" aria-label=\"A rectangular sheet 30 cm by 25 cm with a shaded ring of outer radius 11 cm and inner radius 4 cm at its centre.\" data-kind=\"circle\" data-shade=\"ring\">\n<rect x=\"30\" y=\"20\" width=\"240\" height=\"200\" fill=\"#f3f4f6\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<path class=\"shade\" fill-rule=\"evenodd\" fill=\"#bfdbfe\" d=\"M 62 120 A 88 88 0 1 0 238 120 A 88 88 0 1 0 62 120 Z M 118 120 A 32 32 0 1 0 182 120 A 32 32 0 1 0 118 120 Z\"/>\n<circle cx=\"150\" cy=\"120\" r=\"88\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle cx=\"150\" cy=\"120\" r=\"32\" fill=\"#ffffff\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle cx=\"150\" cy=\"120\" r=\"2.5\" fill=\"#1f2937\"/>\n<line x1=\"150\" y1=\"120\" x2=\"232.69\" y2=\"89.9\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text x=\"200\" y=\"96\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">11 cm</text>\n<line x1=\"150\" y1=\"120\" x2=\"119.93\" y2=\"130.94\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text x=\"150\" y=\"110\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">4 cm</text>\n<text x=\"150\" y=\"242\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">30 cm</text>\n<text x=\"276\" y=\"124\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\">25 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(750 − 105\\) pi cm²",
        "correct": true,
        "feedback": "Correct. The outer circle is \\(11 × 11 = 121\\) pi and the hole is \\(4 × 4 = 16\\) pi, so the gasket is \\(121 − 16 = 105\\) pi; the sheet is \\(30 × 25 = 750\\), so the part that is not gasket is \\(750 − 105\\) pi cm²."
      },
      {
        "text": "\\(750 − 49\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(750 − 49\\) pi cm². Squared the difference of the radii, \\(11 − 4 = 7\\) and \\(7 × 7 = 49\\), instead of subtracting the areas of the two circles.",
        "misconceptionId": "G8-OPSWAP:d22-B"
      },
      {
        "text": "\\(750 − 121\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(750 − 121\\) pi cm². Took the whole outer circle, \\(11 × 11 = 121\\), as the gasket and forgot to take out the hole before subtracting from the sheet.",
        "misconceptionId": "G8-RINGAREA:d22-C"
      },
      {
        "text": "\\(750 − 137\\) pi cm²",
        "correct": false,
        "feedback": "Chose \\(750 − 137\\) pi cm². Added the two circle areas, \\(121 + 16 = 137\\), instead of subtracting the hole from the outer circle.",
        "misconceptionId": "G8-OPSWAP:d22-D"
      }
    ],
    "backward": "Stage 9 Chapter 7, the area of a circle and of a compound shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d22-B",
        "description": "Chose \\(750 − 49\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Squared the difference of the radii, \\(11 − 4 = 7\\) and \\(7 × 7 = 49\\), instead of subtracting the areas of the two circles.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-RINGAREA:d22-C",
        "description": "Chose \\(750 − 121\\) pi cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the whole outer circle, \\(11 × 11 = 121\\), as the gasket and forgot to take out the hole before subtracting from the sheet.",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G8-OPSWAP:d22-D",
        "description": "Chose \\(750 − 137\\) pi cm²",
        "rootCause": "Wrong Operation Substituted — Added the two circle areas, \\(121 + 16 = 137\\), instead of subtracting the hole from the outer circle.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "A learner finds the faces, edges and vertices of a hexagonal prism and then checks Euler's relation. Which line contains the first mistake? Line \\(1\\): Faces = \\(6 + 2 = 8\\). Line \\(2\\): Edges = \\(6 + 6 = 12\\). Line \\(3\\): Vertices = \\(2 × 6 = 12\\). Line \\(4\\): F + \\(V\\) − E = \\(8 + 12 − 12 = 8\\).",
    "options": [
      {
        "text": "Line \\(1\\) (Faces = \\(6 + 2 = 8\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Faces = \\(6 + 2 = 8\\)). Doubted the faces, but the \\(6\\) side faces and the \\(2\\) ends are \\(8\\) faces, so this line is right.",
        "misconceptionId": "G8-FACECOUNT:d23-A"
      },
      {
        "text": "Line \\(3\\) (Vertices = \\(2 × 6 = 12\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Vertices = \\(2 × 6 = 12\\)). Placed the mistake one line late, but each hexagon has \\(6\\) corners, so \\(12\\) vertices is right. Line \\(3\\) follows correctly from the solid, and the real mistake is earlier.",
        "misconceptionId": "G8-SOLIDPARTS:d23-B"
      },
      {
        "text": "Line \\(2\\) (Edges = \\(6 + 6 = 12\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) counts only one hexagon and the \\(6\\) sloping edges, and misses the second hexagon, so the edges are \\(6 + 6 + 6 = 18\\)."
      },
      {
        "text": "Line \\(4\\) (F + \\(V\\) − E = \\(8 + 12 − 12 = 8\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (F + \\(V\\) − E = \\(8 + 12 − 12 = 8\\)). Blamed the final check, but \\(8 + 12 − 12 = 8\\) follows from the earlier lines. The relation fails to give \\(2\\) only because Line \\(2\\) is wrong.",
        "misconceptionId": "G8-FENCEPOST:d23-D"
      }
    ],
    "backward": "Stage 8 8Gg.05, faces, edges and vertices of a prism or a pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:d23-A",
        "description": "Chose Line \\(1\\) (Faces = \\(6 + 2 = 8\\))",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Doubted the faces, but the \\(6\\) side faces and the \\(2\\) ends are \\(8\\) faces, so this line is right.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d23-B",
        "description": "Chose Line \\(3\\) (Vertices = \\(2 × 6 = 12\\))",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Placed the mistake one line late, but each hexagon has \\(6\\) corners, so \\(12\\) vertices is right.",
        "remediation": "Line \\(3\\) follows correctly from the solid, and the real mistake is earlier."
      },
      {
        "misconceptionId": "G8-FENCEPOST:d23-D",
        "description": "Chose Line \\(4\\) (F + \\(V\\) − E = \\(8 + 12 − 12 = 8\\))",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Blamed the final check, but \\(8 + 12 − 12 = 8\\) follows from the earlier lines.",
        "remediation": "The relation fails to give \\(2\\) only because Line \\(2\\) is wrong."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "The net in the figure folds into a square pyramid roof with base side \\(10\\) m and vertical height \\(12\\) m. Covering costs \\(25\\) rupees for each m². What is the cost of covering its four triangular faces?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" data-labels-scaled=\"1\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1272 1272\" width=\"1272\" height=\"1272\" role=\"img\" aria-label=\"A flat net made of 1 square with a triangle joined to each of its 4 sides. The top edge of the square is labelled 10 m.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A flat net made of 1 square with a triangle joined to each of its 4 sides. The top edge of the square is labelled 10 m.</title>\n<polygon class=\"face\" points=\"476,476 796,476 796,796 476,796\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"476,476 796,476 636,60\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"796,476 796,796 1212,636\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"476,796 796,796 636,1212\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"476,476 476,796 60,636\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"dim-label\" x=\"636\" y=\"486.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"22\" fill=\"#1f2937\">10 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(260\\)",
        "correct": false,
        "feedback": "Chose \\(260\\). Found the area of the four faces, \\(4 × 65 = 260\\), and stopped, but the question asks for the cost. At \\(25\\) rupees for each m², \\(260 × 25 = 6\\,500\\).",
        "misconceptionId": "G8-WRONGQ:d24-A"
      },
      {
        "text": "\\(1\\,625\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,625\\). Priced one triangular face, \\(65 × 25 = 1\\,625\\), and left out the other three, but all four faces are covered. \\(4 × 1\\,625 = 6\\,500\\).",
        "misconceptionId": "G8-FACECOUNT:d24-B"
      },
      {
        "text": "\\(6\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,000\\). Used the vertical height \\(12\\) m as the slant height, \\(4 × 10 × 12 ÷ 2 = 240\\) m², and \\(240 × 25 = 6\\,000\\), but the slant height is the longer sloping side, \\(13\\) m. Each face is \\(65\\) m².",
        "misconceptionId": "G8-SLANT:d24-C"
      },
      {
        "text": "\\(6\\,500\\)",
        "correct": true,
        "feedback": "Correct. Half the base is \\(5\\) m and the vertical height is \\(12\\) m, so the slant height is \\(13\\) m by the triple \\(5\\), \\(12\\), \\(13\\). One face is \\(10 × 13 ÷ 2 = 65\\) m², four faces are \\(4 × 65 = 260\\) m², and the cost is \\(260 × 25 = 6\\,500\\) rupees."
      }
    ],
    "backward": "Stage 9 Chapter 14, the surface area of a pyramid from its net; Stage 9 Chapter 5, Pythagoras' theorem with whole-number triples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:d24-A",
        "description": "Chose \\(260\\)",
        "rootCause": "Wrong Value Reported — Found the area of the four faces, \\(4 × 65 = 260\\), and stopped, but the question asks for the cost.",
        "remediation": "At \\(25\\) rupees for each m², \\(260 × 25 = 6\\,500\\)."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d24-B",
        "description": "Chose \\(1\\,625\\)",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Priced one triangular face, \\(65 × 25 = 1\\,625\\), and left out the other three, but all four faces are covered.",
        "remediation": "\\(4 × 1\\,625 = 6\\,500\\)."
      },
      {
        "misconceptionId": "G8-SLANT:d24-C",
        "description": "Chose \\(6\\,000\\)",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the vertical height \\(12\\) m as the slant height, \\(4 × 10 × 12 ÷ 2 = 240\\) m², and \\(240 × 25 = 6\\,000\\), but the slant height is the longer sloping side, \\(13\\) m.",
        "remediation": "Each face is \\(65\\) m²."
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
    "question": "A plot is an \\(18\\) m by \\(10\\) m rectangle with a trapezium added along a \\(10\\) m side. The trapezium has parallel sides \\(10\\) m and \\(20\\) m and width \\(9\\) m. Levelling the whole plot cost \\(7\\,560\\) rupees. What is the cost per m², in rupees?",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Found the trapezium as a rectangle on its longer side, \\(20 × 9 = 180\\) m², so the plot is \\(360\\) m² and \\(7\\,560 ÷ 360 = 21\\). The trapezium is \\((10 + 20) × 9 ÷ 2 = 135\\) m², so the plot is \\(315\\) m² and the rate is \\(24\\).",
        "misconceptionId": "G8-SECTORFRAC:r1-A"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Divided the cost by the rectangle alone, \\(18 × 10 = 180\\) m², so \\(7\\,560 ÷ 180 = 42\\). The trapezium was levelled too, so the plot is \\(315\\) m² and the rate is \\(24\\).",
        "misconceptionId": "G8-OTHER:r1-B"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Divided the cost by the trapezium alone, \\(135\\) m², so \\(7\\,560 ÷ 135 = 56\\). The rectangle was levelled too, so the plot is \\(315\\) m² and the rate is \\(24\\).",
        "misconceptionId": "G8-OTHER:r1-C"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. Rectangle = \\(18 × 10 = 180\\) m² and trapezium = \\((10 + 20) × 9 ÷ 2 = 135\\) m², so the plot is \\(315\\) m² and the rate = \\(7\\,560 ÷ 315 = 24\\) rupees per m²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the cost of a plot made of a rectangle and a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SECTORFRAC:r1-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Sector Part of the Circle Left Out (Circle Area) — Found the trapezium as a rectangle on its longer side, \\(20 × 9 = 180\\) m², so the plot is \\(360\\) m² and \\(7\\,560 ÷ 360 = 21\\).",
        "remediation": "The trapezium is \\((10 + 20) × 9 ÷ 2 = 135\\) m², so the plot is \\(315\\) m² and the rate is \\(24\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r1-B",
        "description": "Chose \\(42\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided the cost by the rectangle alone, \\(18 × 10 = 180\\) m², so \\(7\\,560 ÷ 180 = 42\\).",
        "remediation": "The trapezium was levelled too, so the plot is \\(315\\) m² and the rate is \\(24\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r1-C",
        "description": "Chose \\(56\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided the cost by the trapezium alone, \\(135\\) m², so \\(7\\,560 ÷ 135 = 56\\).",
        "remediation": "The rectangle was levelled too, so the plot is \\(315\\) m² and the rate is \\(24\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A park PQRS has a diagonal \\(PR = 14\\) m, and Q and S are \\(6\\) m and \\(4\\) m from PR, on opposite sides. A rectangular pond \\(3\\) m by \\(4\\) m lies inside it. What is the area of the park not covered by the pond?",
    "options": [
      {
        "text": "\\(63\\) m²",
        "correct": false,
        "feedback": "Chose \\(63\\) m². Took the pond's area as \\(3 + 4 = 7\\), adding its sides instead of multiplying them, and found \\(70 − 7 = 63\\). The pond covers \\(3 × 4 = 12\\) m², so \\(70 − 12 = 58\\) m² is left.",
        "misconceptionId": "G8-OPSWAP:r2-A"
      },
      {
        "text": "\\(58\\) m²",
        "correct": true,
        "feedback": "Correct. The park PQRS has area \\(14 × (6 + 4) ÷ 2 = 70\\) m² and the pond covers \\(3 × 4 = 12\\) m², so the area not covered is \\(70 − 12 = 58\\) m²."
      },
      {
        "text": "\\(64\\) m²",
        "correct": false,
        "feedback": "Chose \\(64\\) m². Halved the pond's area as for a triangle, \\(3 × 4 ÷ 2 = 6\\), and found \\(70 − 6 = 64\\). A rectangle needs no halving: the pond covers \\(12\\) m², so \\(70 − 12 = 58\\) m² is left.",
        "misconceptionId": "G8-TRIHALF:r2-C"
      },
      {
        "text": "\\(82\\) m²",
        "correct": false,
        "feedback": "Chose \\(82\\) m². Added the pond to the park, \\(70 + 12 = 82\\), instead of taking it away. The area not covered is \\(70 − 12 = 58\\) m².",
        "misconceptionId": "G8-OPSWAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a field from a diagonal and offsets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:r2-A",
        "description": "Chose \\(63\\) m²",
        "rootCause": "Wrong Operation Substituted — Took the pond's area as \\(3 + 4 = 7\\), adding its sides instead of multiplying them, and found \\(70 − 7 = 63\\).",
        "remediation": "The pond covers \\(3 × 4 = 12\\) m², so \\(70 − 12 = 58\\) m² is left."
      },
      {
        "misconceptionId": "G8-TRIHALF:r2-C",
        "description": "Chose \\(64\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the pond's area as for a triangle, \\(3 × 4 ÷ 2 = 6\\), and found \\(70 − 6 = 64\\).",
        "remediation": "A rectangle needs no halving: the pond covers \\(12\\) m², so \\(70 − 12 = 58\\) m² is left."
      },
      {
        "misconceptionId": "G8-OPSWAP:r2-D",
        "description": "Chose \\(82\\) m²",
        "rootCause": "Wrong Operation Substituted — Added the pond to the park, \\(70 + 12 = 82\\), instead of taking it away.",
        "remediation": "The area not covered is \\(70 − 12 = 58\\) m²."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "In the figure, the quarter circle is a pond cut from a rectangular lawn. Take pi = \\(\\frac{22}{7}\\). By how many square metres is the grass area larger than the pond area?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" data-labels-scaled=\"1\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1032.0 720.0\" width=\"1032.0\" height=\"720.0\" role=\"img\" aria-label=\"A rectangle 34 m wide and 22 m tall with a quarter circle of radius 14 m cut from its bottom right corner.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangle 34 m wide and 22 m tall with a quarter circle of radius 14 m cut from its bottom right corner.</title>\n<path class=\"shade\" d=\"M 958.0 74.0 L 74.0 74.0 L 74.0 646.0 L 594.0 646.0 A 364.0 364.0 0 0 1 958.0 282.0 L 958.0 74.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 958.0 74.0 L 74.0 74.0 L 74.0 646.0 L 594.0 646.0 A 364.0 364.0 0 0 1 958.0 282.0 L 958.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"672.0\" x2=\"958.0\" y2=\"672.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"668.0\" x2=\"74.0\" y2=\"676.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"958.0\" y1=\"668.0\" x2=\"958.0\" y2=\"676.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"516.0\" y=\"688.0\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34 m</text>\n<line class=\"dim\" x1=\"48.0\" y1=\"646.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"646.0\" x2=\"52.0\" y2=\"646.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"48.0\" y=\"364.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22 m</text>\n<line class=\"dim\" x1=\"606.0\" y1=\"634.0\" x2=\"970.0\" y2=\"634.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"606.0\" y1=\"630.0\" x2=\"606.0\" y2=\"638.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"970.0\" y1=\"630.0\" x2=\"970.0\" y2=\"638.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"788.0\" y=\"638.0\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(594\\) m²",
        "correct": false,
        "feedback": "Chose \\(594\\) m². Found the grass area, \\(748 − 154 = 594\\) m², and stopped without taking away the pond area. The grass is larger than the pond by \\(594 − 154 = 440\\) m².",
        "misconceptionId": "G8-INCOMPLETE:r3-A"
      },
      {
        "text": "\\(748\\) m²",
        "correct": false,
        "feedback": "Chose \\(748\\) m². Added the pond back to the grass, \\(594 + 154 = 748\\) m², which is the whole rectangle, instead of taking the pond away from it. The difference is \\(594 − 154 = 440\\) m².",
        "misconceptionId": "G8-TRIHALF:r3-B"
      },
      {
        "text": "\\(440\\) m²",
        "correct": true,
        "feedback": "Correct. The lawn rectangle is \\(34 × 22 = 748\\) m² and the quarter-circle pond is \\(22 ÷ 7 × 14 × 14 ÷ 4 = 154\\) m², so the grass is \\(748 − 154 = 594\\) m² and it exceeds the pond by \\(594 − 154 = 440\\) m²."
      },
      {
        "text": "\\(704\\) m²",
        "correct": false,
        "feedback": "Chose \\(704\\) m². Used the arc length of the pond, \\(2 × 22 ÷ 7 × 14 ÷ 4 = 22\\) m, as its area, so the grass became \\(748 − 22 = 726\\) m² and the difference \\(726 − 22 = 704\\) m². The pond's area is \\(22 ÷ 7 × 14 × 14 ÷ 4 = 154\\) m², so the difference is \\(594 − 154 = 440\\) m².",
        "misconceptionId": "G8-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a rectangle with a curved piece cut out.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r3-A",
        "description": "Chose \\(594\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the grass area, \\(748 − 154 = 594\\) m², and stopped without taking away the pond area.",
        "remediation": "The grass is larger than the pond by \\(594 − 154 = 440\\) m²."
      },
      {
        "misconceptionId": "G8-TRIHALF:r3-B",
        "description": "Chose \\(748\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the pond back to the grass, \\(594 + 154 = 748\\) m², which is the whole rectangle, instead of taking the pond away from it.",
        "remediation": "The difference is \\(594 − 154 = 440\\) m²."
      },
      {
        "misconceptionId": "G8-OTHER:r3-D",
        "description": "Chose \\(704\\) m²",
        "rootCause": "Not Yet Grouped (Grade 8) — Used the arc length of the pond, \\(2 × 22 ÷ 7 × 14 ÷ 4 = 22\\) m, as its area, so the grass became \\(748 − 22 = 726\\) m² and the difference \\(726 − 22 = 704\\) m².",
        "remediation": "The pond's area is \\(22 ÷ 7 × 14 × 14 ÷ 4 = 154\\) m², so the difference is \\(594 − 154 = 440\\) m²."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A courtyard has a semicircular end on one side, as the figure shows. Its rectangle is \\(14\\) m by \\(11\\) m. Paving all of it cost \\(8\\,316\\) rupees. Take pi = \\(\\frac{22}{7}\\). Find the paving rate in rupees for each m².<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512.0 616.0\" width=\"512.0\" height=\"616.0\" role=\"img\" aria-label=\"A shape made of a rectangle 14 m wide and 11 m tall with a semicircle on its top edge.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 14 m wide and 11 m tall with a semicircle on its top edge.</title>\n<path class=\"outline\" d=\"M 74.0 542.0 L 438.0 542.0 L 438.0 256.0 A 182.0 182.0 0 0 0 74.0 256.0 L 74.0 542.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"568.0\" x2=\"438.0\" y2=\"568.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"564.0\" x2=\"74.0\" y2=\"572.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"438.0\" y1=\"564.0\" x2=\"438.0\" y2=\"572.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"256.0\" y=\"584.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 m</text>\n<line class=\"dim\" x1=\"464.0\" y1=\"542.0\" x2=\"464.0\" y2=\"256.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"460.0\" y1=\"542.0\" x2=\"468.0\" y2=\"542.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"460.0\" y1=\"256.0\" x2=\"468.0\" y2=\"256.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"464.0\" y=\"403.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. The semicircle has radius \\(14 ÷ 2 = 7\\) m, so it covers \\(\\frac{22}{7} × 7 × 7 ÷ 2 = 77\\) m²; the rectangle covers \\(14 × 11 = 154\\) m²; the courtyard is \\(154 + 77 = 231\\) m², and the rate is \\(8\\,316 ÷ 231 = 36\\) rupees per m²."
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). Shared the cost over the semicircular end alone, \\(\\frac{22}{7} × 7 × 7 ÷ 2 = 77\\) m², so \\(8\\,316 ÷ 77 = 108\\), and left the rectangle out of the paved area.",
        "misconceptionId": "G8-PRISMENDS:r4-B"
      },
      {
        "text": "\\(594\\)",
        "correct": false,
        "feedback": "Chose \\(594\\). Divided the cost by the width only, \\(8\\,316 ÷ 14 = 594\\), as if the paved area were a single length rather than \\(231\\) m².",
        "misconceptionId": "G8-WRONGQ:r4-C"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Used the width \\(14\\) m as the radius of the semicircle, \\(\\frac{22}{7} × 14 × 14 ÷ 2 = 308\\) m², so the area looked like \\(154 + 308 = 462\\) m² and \\(8\\,316 ÷ 462 = 18\\).",
        "misconceptionId": "G8-BASEHEIGHT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the cost of a rectangle with a semicircle on one side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRISMENDS:r4-B",
        "description": "Chose \\(108\\)",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Shared the cost over the semicircular end alone, \\(\\frac{22}{7} × 7 × 7 ÷ 2 = 77\\) m², so \\(8\\,316 ÷ 77 = 108\\), and left the rectangle out of the paved area.",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      },
      {
        "misconceptionId": "G8-WRONGQ:r4-C",
        "description": "Chose \\(594\\)",
        "rootCause": "Wrong Value Reported — Divided the cost by the width only, \\(8\\,316 ÷ 14 = 594\\), as if the paved area were a single length rather than \\(231\\) m².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-BASEHEIGHT:r4-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Used the width \\(14\\) m as the radius of the semicircle, \\(\\frac{22}{7} × 14 × 14 ÷ 2 = 308\\) m², so the area looked like \\(154 + 308 = 462\\) m² and \\(8\\,316 ÷ 462 = 18\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "For cubes with whole-number edges from \\(1\\) cm to \\(6\\) cm, four comparisons are made between their measures. Which comparison is true for every one of these cubes?",
    "options": [
      {
        "text": "The surface area in cm² is at least the volume in cm³.",
        "correct": true,
        "feedback": "Correct. For a cube of edge \\(1\\) to \\(6\\) cm, the surface area (\\(6\\) times the edge squared) is at least the volume (the edge cubed): the pairs are \\(6\\) and \\(1\\), \\(24\\) and \\(8\\), \\(54\\) and \\(27\\), \\(96\\) and \\(64\\), \\(150\\) and \\(125\\), and \\(216\\) and \\(216\\). Each other comparison fails for a cube in the range."
      },
      {
        "text": "The surface area in cm² is more than the edge total in cm.",
        "correct": false,
        "feedback": "Chose The surface area in cm² is more than the edge total in cm. Checked the \\(3\\) cm cube, where \\(6 × 9 = 54\\) is more than \\(12 × 3 = 36\\), and assumed every size agrees, but the \\(1\\) cm cube has surface area \\(6\\) and edge total \\(12\\).",
        "misconceptionId": "G8-VOLSA:r5-B"
      },
      {
        "text": "The volume in cm³ is at most the edge total in cm.",
        "correct": false,
        "feedback": "Chose The volume in cm³ is at most the edge total in cm. Checked the \\(1\\), \\(2\\) and \\(3\\) cm cubes and stopped, but the \\(4\\) cm cube has volume \\(64\\) and edge total \\(48\\).",
        "misconceptionId": "G8-VOLSA:r5-C"
      },
      {
        "text": "The volume in cm³ is at least the surface area in cm².",
        "correct": false,
        "feedback": "Chose The volume in cm³ is at least the surface area in cm². Reasoned that cubing gives bigger numbers than squaring, but the \\(1\\) cm cube has volume \\(1\\) and surface area \\(6\\).",
        "misconceptionId": "G8-VOLSA:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the claim that is always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLSA:r5-B",
        "description": "Chose The surface area in cm² is more than the edge total in cm.",
        "rootCause": "Volume and Surface Area Confused — Checked the \\(3\\) cm cube, where \\(6 × 9 = 54\\) is more than \\(12 × 3 = 36\\), and assumed every size agrees, but the \\(1\\) cm cube has surface area \\(6\\) and edge total \\(12\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G8-VOLSA:r5-C",
        "description": "Chose The volume in cm³ is at most the edge total in cm.",
        "rootCause": "Volume and Surface Area Confused — Checked the \\(1\\), \\(2\\) and \\(3\\) cm cubes and stopped, but the \\(4\\) cm cube has volume \\(64\\) and edge total \\(48\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G8-VOLSA:r5-D",
        "description": "Chose The volume in cm³ is at least the surface area in cm².",
        "rootCause": "Volume and Surface Area Confused — Reasoned that cubing gives bigger numbers than squaring, but the \\(1\\) cm cube has volume \\(1\\) and surface area \\(6\\).",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "Cubes of \\(1\\) cm are glued face to face on a \\(2\\) by \\(2\\) base. The back row has columns of \\(1\\) and \\(1\\) cubes, the front row \\(2\\) and \\(3\\) cubes. What is the total surface area, including the bottom?",
    "options": [
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Counted the four sides only, front \\(5\\) + back \\(5\\) + left \\(4\\) + right \\(4 = 18\\), and left out the top and the bottom. They add \\(4 + 4 = 8\\), so \\(18 + 8 = 26\\) cm².",
        "misconceptionId": "G8-FACECOUNT:r6-A"
      },
      {
        "text": "\\(26\\) cm²",
        "correct": true,
        "feedback": "Correct. The top view has \\(4\\) squares, the front view \\(2 + 3 = 5\\) squares and the side view \\(1 + 3 = 4\\) squares. Each view has an equal opposite one, so the area is \\(2 × (4 + 5 + 4) = 26\\) cm²."
      },
      {
        "text": "\\(22\\) cm²",
        "correct": false,
        "feedback": "Chose \\(22\\) cm². Counted the top and the four sides but forgot the bottom, \\(4 + 5 + 5 + 4 + 4 = 22\\). The \\(4\\) squares of the bottom give \\(22 + 4 = 26\\) cm².",
        "misconceptionId": "G8-FACECOUNT:r6-C"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Counted six faces on each of the \\(7\\) cubes, \\(7 × 6 = 42\\), forgetting that glued faces are hidden. The \\(8\\) joins hide \\(16\\) faces, so \\(42 − 16 = 26\\) cm².",
        "misconceptionId": "G8-FACECOUNT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the surface area of a solid built from cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:r6-A",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted the four sides only, front \\(5\\) + back \\(5\\) + left \\(4\\) + right \\(4 = 18\\), and left out the top and the bottom.",
        "remediation": "They add \\(4 + 4 = 8\\), so \\(18 + 8 = 26\\) cm²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:r6-C",
        "description": "Chose \\(22\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted the top and the four sides but forgot the bottom, \\(4 + 5 + 5 + 4 + 4 = 22\\).",
        "remediation": "The \\(4\\) squares of the bottom give \\(22 + 4 = 26\\) cm²."
      },
      {
        "misconceptionId": "G8-FACECOUNT:r6-D",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted six faces on each of the \\(7\\) cubes, \\(7 × 6 = 42\\), forgetting that glued faces are hidden.",
        "remediation": "The \\(8\\) joins hide \\(16\\) faces, so \\(42 − 16 = 26\\) cm²."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Trapezium",
    "question": "Which line contains the first mistake? Working: Task: A trapezium plot has parallel sides \\(40\\) m and \\(20\\) m and is \\(10\\) m wide. Levelling costs \\(8\\) rupees per m². A learner finds the cost. Line \\(1\\): The longer parallel side is \\(40\\) m and the width is \\(10\\) m. Line \\(2\\): The area is \\(40 × 10 = 400\\) m². Line \\(3\\): The cost is \\(400 × 8 = 3\\,200\\) rupees. Line \\(4\\): So the plot costs \\(3\\,200\\) rupees.",
    "options": [
      {
        "text": "Line \\(1\\) (The longer parallel side is \\(40\\) m and the width is \\(10\\) m)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The longer parallel side is \\(40\\) m and the width is \\(10\\) m). Doubted the lengths quoted from the task. The task gives \\(40\\) m and \\(10\\) m, so line \\(1\\) is true.",
        "misconceptionId": "G8-VOLLAYER:r7-A"
      },
      {
        "text": "Line \\(3\\) (The cost is \\(400 × 8 = 3\\,200\\) rupees)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (The cost is \\(400 × 8 = 3\\,200\\) rupees). Doubted the multiplication by the rate. Area times rate is the right way to cost, and \\(400 × 8 = 3\\,200\\), so line \\(3\\) is true given line \\(2\\).",
        "misconceptionId": "G8-WRONGOP:r7-B"
      },
      {
        "text": "Line \\(2\\) (The area is \\(40 × 10 = 400\\) m²)",
        "correct": true,
        "feedback": "Correct. A trapezium needs both parallel sides: the area is \\((40 + 20) × 10 ÷ 2 = 300\\) m², and \\(40 × 10 = 400\\) is a rectangle round the plot. Line \\(2\\) is the first false line."
      },
      {
        "text": "Line \\(4\\) (So the plot costs \\(3\\,200\\) rupees)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the plot costs \\(3\\,200\\) rupees). Placed the mistake two lines late. Line \\(4\\) repeats the cost from line \\(3\\), so it is true as printed and the error is already in line \\(2\\).",
        "misconceptionId": "G8-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first mistake in a trapezium area chain.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:r7-A",
        "description": "Chose Line \\(1\\) (The longer parallel side is \\(40\\) m and the width is \\(10\\) m)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Doubted the lengths quoted from the task.",
        "remediation": "The task gives \\(40\\) m and \\(10\\) m, so line \\(1\\) is true."
      },
      {
        "misconceptionId": "G8-WRONGOP:r7-B",
        "description": "Chose Line \\(3\\) (The cost is \\(400 × 8 = 3\\,200\\) rupees)",
        "rootCause": "Wrong Operation Substituted — Doubted the multiplication by the rate.",
        "remediation": "Area times rate is the right way to cost, and \\(400 × 8 = 3\\,200\\), so line \\(3\\) is true given line \\(2\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r7-D",
        "description": "Chose Line \\(4\\) (So the plot costs \\(3\\,200\\) rupees)",
        "rootCause": "Not Yet Grouped (Grade 8) — Placed the mistake two lines late.",
        "remediation": "Line \\(4\\) repeats the cost from line \\(3\\), so it is true as printed and the error is already in line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Other quadrilaterals",
    "question": "A stained-glass parallelogram has base \\(15\\) cm, slanting side \\(9\\) cm and height \\(6\\) cm, and its base is doubled. Stained glass costs \\(2\\) rupees for each cm². A learner finds the change from a \\(1\\,000\\)-rupee note for the new glass. Which line contains the first mistake? Line \\(1\\): The area uses the \\(6\\) cm height, not the \\(9\\) cm slanting side, so it is \\(15 × 6 = 90\\) cm². Line \\(2\\): Doubling the base doubles the base and the area, so the new area is \\(90 × 2 × 2 = 360\\) cm². Line \\(3\\): The stained glass costs \\(360 × 2 = 720\\) rupees. Line \\(4\\): The change is \\(1\\,000 − 720 = 280\\) rupees.",
    "options": [
      {
        "text": "Line \\(1\\) (The area uses the \\(6\\) cm height, not the \\(9\\) cm slanting side, so it is \\(15 × 6 = 90\\) cm²)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The area uses the \\(6\\) cm height, not the \\(9\\) cm slanting side, so it is \\(15 × 6 = 90\\) cm²). Suspected that the \\(9\\) cm slanting side belongs in the area, but the area uses the perpendicular height, so \\(15 × 6 = 90\\) is correct. The first wrong line comes later.",
        "misconceptionId": "G8-SLANT:r8-A"
      },
      {
        "text": "Line \\(4\\) (The change is \\(1\\,000 − 720 = 280\\) rupees)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The change is \\(1\\,000 − 720 = 280\\) rupees). Suspected that the change should be found the other way round, but taking the cost from the note, \\(1\\,000 − 720 = 280\\), is correct. The error began earlier, in the area.",
        "misconceptionId": "G8-PERIMEXPR:r8-B"
      },
      {
        "text": "Line \\(3\\) (The stained glass costs \\(360 × 2 = 720\\) rupees)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (The stained glass costs \\(360 × 2 = 720\\) rupees). Suspected that the price should be added and not multiplied, but \\(360 × 2 = 720\\) is the cost of the \\(360\\) cm² written in Line \\(2\\). The wrong area was already written in Line \\(2\\).",
        "misconceptionId": "G8-OTHER:r8-C"
      },
      {
        "text": "Line \\(2\\) (Doubling the base doubles the base and the area, so the new area is \\(90 × 2 × 2 = 360\\) cm²)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) doubles the area twice, but doubling the base doubles the area once: \\(90 × 2 = 180\\) cm². Lines \\(3\\) and \\(4\\) follow from Line \\(2\\), so Line \\(2\\) is the first mistake, and the true cost is \\(180 × 2 = 360\\) rupees and the change \\(1\\,000 − 360 = 640\\) rupees."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a rhombus scaling working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SLANT:r8-A",
        "description": "Chose Line \\(1\\) (The area uses the \\(6\\) cm height, not the \\(9\\) cm slanting side, so it is \\(15 × 6 = 90\\) cm²)",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Suspected that the \\(9\\) cm slanting side belongs in the area, but the area uses the perpendicular height, so \\(15 × 6 = 90\\) is correct.",
        "remediation": "The first wrong line comes later."
      },
      {
        "misconceptionId": "G8-PERIMEXPR:r8-B",
        "description": "Chose Line \\(4\\) (The change is \\(1\\,000 − 720 = 280\\) rupees)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Suspected that the change should be found the other way round, but taking the cost from the note, \\(1\\,000 − 720 = 280\\), is correct.",
        "remediation": "The error began earlier, in the area."
      },
      {
        "misconceptionId": "G8-OTHER:r8-C",
        "description": "Chose Line \\(3\\) (The stained glass costs \\(360 × 2 = 720\\) rupees)",
        "rootCause": "Not Yet Grouped (Grade 8) — Suspected that the price should be added and not multiplied, but \\(360 × 2 = 720\\) is the cost of the \\(360\\) cm² written in Line \\(2\\).",
        "remediation": "The wrong area was already written in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Polygons and fields",
    "question": "A surveyor measures a field's edge from a straight road AE, \\(40\\) m long, at right angles: \\(x\\) m at A, \\(12\\) m at \\(10\\) m, \\(10\\) m at \\(30\\) m, \\(0\\) m at E. The field covers \\(430\\) m². Find \\(x\\).",
    "options": [
      {
        "text": "\\(20\\) m",
        "correct": true,
        "feedback": "Correct. The second trapezium is ½ × \\((12 + 10) × 20 = 220\\) m² and the end triangle is ½ × \\(10 × 10 = 50\\) m², so the first trapezium is \\(430 − 220 − 50 = 160\\) m². Then ½ × \\((x + 12) × 10 = 160\\) gives \\(x + 12 = 32\\), so \\(x = 20\\) m."
      },
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. Divided the \\(160\\) m² left for the first trapezium by its width, \\(160 ÷ 10 = 16\\), without undoing the half, and then took away \\(12\\) to get \\(16 − 12 = 4\\). The sum of the parallel sides is \\(160 ÷ 5 = 32\\), so \\(x = 32 − 12 = 20\\) m.",
        "misconceptionId": "G8-TRIHALF:r9-B"
      },
      {
        "text": "\\(32\\) m",
        "correct": false,
        "feedback": "Chose \\(32\\) m. Took away the two known pieces, \\(430 − 220 − 50 = 160\\) m², and divided by half the width, \\(160 ÷ 5 = 32\\), which is the sum of the parallel sides and not \\(x\\). Taking away the \\(12\\) m distance gives \\(x = 32 − 12 = 20\\) m.",
        "misconceptionId": "G8-COMPOUND:r9-C"
      },
      {
        "text": "\\(44\\) m",
        "correct": false,
        "feedback": "Chose \\(44\\) m. Found the sum of the parallel sides, \\(160 ÷ 5 = 32\\), and then added the \\(12\\) m distance, \\(32 + 12 = 44\\), where it should have been subtracted. Since \\(x + 12 = 32\\), \\(x = 32 − 12 = 20\\) m.",
        "misconceptionId": "G8-FENCEPOST:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for splitting a field-book field into trapeziums and a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:r9-B",
        "description": "Chose \\(4\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the \\(160\\) m² left for the first trapezium by its width, \\(160 ÷ 10 = 16\\), without undoing the half, and then took away \\(12\\) to get \\(16 − 12 = 4\\).",
        "remediation": "The sum of the parallel sides is \\(160 ÷ 5 = 32\\), so \\(x = 32 − 12 = 20\\) m."
      },
      {
        "misconceptionId": "G8-COMPOUND:r9-C",
        "description": "Chose \\(32\\) m",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away the two known pieces, \\(430 − 220 − 50 = 160\\) m², and divided by half the width, \\(160 ÷ 5 = 32\\), which is the sum of the parallel sides and not \\(x\\).",
        "remediation": "Taking away the \\(12\\) m distance gives \\(x = 32 − 12 = 20\\) m."
      },
      {
        "misconceptionId": "G8-FENCEPOST:r9-D",
        "description": "Chose \\(44\\) m",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Found the sum of the parallel sides, \\(160 ÷ 5 = 32\\), and then added the \\(12\\) m distance, \\(32 + 12 = 44\\), where it should have been subtracted.",
        "remediation": "Since \\(x + 12 = 32\\), \\(x = 32 − 12 = 20\\) m."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Circle, arc and sector",
    "question": "A circular coaster of radius \\(7\\) cm sits exactly inside a square mat. Take pi = \\(\\frac{22}{7}\\). What is the area of the mat that the coaster does not cover?",
    "options": [
      {
        "text": "\\(154\\) cm²",
        "correct": false,
        "feedback": "Chose \\(154\\) cm². Found the coaster's area, \\(\\frac{22}{7} × 7 × 7 = 154\\), and gave that instead of taking it from the mat's area.",
        "misconceptionId": "G8-WRONGOP:r10-A"
      },
      {
        "text": "\\(49\\) cm²",
        "correct": false,
        "feedback": "Chose \\(49\\) cm². Replaced pi by \\(3\\), \\(3 × 7 × 7 = 147\\) and \\(196 − 147 = 49\\), though the stem says to take pi = \\(\\frac{22}{7}\\).",
        "misconceptionId": "G8-PIVALUE:r10-B"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": true,
        "feedback": "Correct. The mat has side \\(2 × 7 = 14\\) cm, so its area is \\(14 × 14 = 196\\) cm², the coaster covers \\(\\frac{22}{7} × 7 × 7 = 154\\) cm², and \\(196 − 154 = 42\\) cm²."
      },
      {
        "text": "\\(350\\) cm²",
        "correct": false,
        "feedback": "Chose \\(350\\) cm². Added the coaster to the mat, \\(196 + 154 = 350\\), instead of subtracting it.",
        "misconceptionId": "G8-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area left when a circle is taken from a square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r10-A",
        "description": "Chose \\(154\\) cm²",
        "rootCause": "Wrong Operation Substituted — Found the coaster's area, \\(\\frac{22}{7} × 7 × 7 = 154\\), and gave that instead of taking it from the mat's area.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-PIVALUE:r10-B",
        "description": "Chose \\(49\\) cm²",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Replaced pi by \\(3\\), \\(3 × 7 × 7 = 147\\) and \\(196 − 147 = 49\\), though the stem says to take pi = \\(\\frac{22}{7}\\).",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      },
      {
        "misconceptionId": "G8-OPSWAP:r10-D",
        "description": "Chose \\(350\\) cm²",
        "rootCause": "Wrong Operation Substituted — Added the coaster to the mat, \\(196 + 154 = 350\\), instead of subtracting it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "3-D in 2-D",
    "question": "A learner folds a net of \\(2\\) triangles and \\(3\\) rectangles into a closed solid, in which every edge is shared by two faces, and finds its vertices. Which line contains the first mistake? Line \\(1\\): F = \\(2 + 3 = 5\\). Line \\(2\\): Face sides = \\(2 × 3 + 3 × 4 = 18\\). Line \\(3\\): E = \\(18 × 2 = 36\\). Line \\(4\\): \\(V = 36 + 2 − 5 = 33\\).",
    "options": [
      {
        "text": "Line \\(1\\) (F = \\(2 + 3 = 5\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (F = \\(2 + 3 = 5\\)). Doubted the count of faces, but the net has \\(2\\) triangles and \\(3\\) rectangles, which are \\(5\\) faces, so this line is right.",
        "misconceptionId": "G8-VIEWNET:r11-A"
      },
      {
        "text": "Line \\(3\\) (E = \\(18 × 2 = 36\\))",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) doubles the \\(18\\) face sides, but each edge is a side of two faces, so the sides count every edge twice and E = \\(18 ÷ 2 = 9\\)."
      },
      {
        "text": "Line \\(2\\) (Face sides = \\(2 × 3 + 3 × 4 = 18\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Face sides = \\(2 × 3 + 3 × 4 = 18\\)). Thought the rectangles should add fewer sides, but \\(2 × 3 = 6\\) and \\(3 × 4 = 12\\) make \\(18\\) sides, so this line is right.",
        "misconceptionId": "G8-OTHER:r11-C"
      },
      {
        "text": "Line \\(4\\) \\((V = 36 + 2 − 5 = 33)\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) \\((V = 36 + 2 − 5 = 33)\\). Placed the mistake one line late at the last step, but \\(36 + 2 − 5 = 33\\) follows from the lines above it. The wrong edge count is in Line \\(3\\).",
        "misconceptionId": "G8-STEPCOUNT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a count of a prism.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VIEWNET:r11-A",
        "description": "Chose Line \\(1\\) (F = \\(2 + 3 = 5\\))",
        "rootCause": "View or Net Misread (3D Shapes) — Doubted the count of faces, but the net has \\(2\\) triangles and \\(3\\) rectangles, which are \\(5\\) faces, so this line is right.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G8-OTHER:r11-C",
        "description": "Chose Line \\(2\\) (Face sides = \\(2 × 3 + 3 × 4 = 18\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Thought the rectangles should add fewer sides, but \\(2 × 3 = 6\\) and \\(3 × 4 = 12\\) make \\(18\\) sides, so this line is right.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r11-D",
        "description": "Chose Line \\(4\\) \\((V = 36 + 2 − 5 = 33)\\)",
        "rootCause": "Counting Pattern Step Misapplied — Placed the mistake one line late at the last step, but \\(36 + 2 − 5 = 33\\) follows from the lines above it.",
        "remediation": "The wrong edge count is in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Nets and solids",
    "question": "The net in the figure folds into a pavilion roof with a square base \\(16\\) m wide and a peak \\(15\\) m above its centre. Any two of its four sloping faces are re-covered at \\(10\\) rupees for each m². What is the cost?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1720 1720\" width=\"1720\" height=\"1720\" role=\"img\" aria-label=\"A flat net made of 1 square with a triangle joined to each of its 4 sides. The left edge of the square is labelled 16 m.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A flat net made of 1 square with a triangle joined to each of its 4 sides. The left edge of the square is labelled 16 m.</title>\n<polygon class=\"face\" points=\"604,604 1116,604 1116,1116 604,1116\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"604,604 1116,604 860,60\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"1116,604 1116,1116 1660,860\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"604,1116 1116,1116 860,1660\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"604,604 604,1116 60,860\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n<text class=\"dim-label\" x=\"624\" y=\"860\" text-anchor=\"start\" dominant-baseline=\"central\" font-size=\"34\" fill=\"#1f2937\">16 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\,560\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,560\\). Used the base side \\(16\\) m as the slant height, \\(2 × 16 × 16 ÷ 2 = 256\\) m², and \\(256 × 10 = 2\\,560\\), but the slant height is the sloping side of the face, not the base. It is \\(17\\) m.",
        "misconceptionId": "G8-SLANT:r12-A"
      },
      {
        "text": "\\(5\\,440\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,440\\). Priced all four faces, \\(4 × 136 = 544\\) m² and \\(544 × 10 = 5\\,440\\), but only two of the faces are re-covered. \\(2 × 136 × 10 = 2\\,720\\).",
        "misconceptionId": "G8-FACECOUNT:r12-B"
      },
      {
        "text": "\\(3\\,680\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,680\\). Added half the base and the height, \\(8 + 15 = 23\\), and used it as the slant height, \\(2 × 16 × 23 ÷ 2 = 368\\) m², and \\(368 × 10 = 3\\,680\\), but that sum is not the sloping side. The slant height is \\(17\\) m.",
        "misconceptionId": "G8-SLANT:r12-C"
      },
      {
        "text": "\\(2\\,720\\)",
        "correct": true,
        "feedback": "Correct. Half the base is \\(8\\) m and the height is \\(15\\) m, so the slant height is \\(17\\) m by the triple \\(8\\), \\(15\\), \\(17\\). One face is \\(16 × 17 ÷ 2 = 136\\) m², two faces are \\(2 × 136 = 272\\) m², and the cost is \\(272 × 10 = 2\\,720\\) rupees."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the triangular faces of a square pyramid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SLANT:r12-A",
        "description": "Chose \\(2\\,560\\)",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the base side \\(16\\) m as the slant height, \\(2 × 16 × 16 ÷ 2 = 256\\) m², and \\(256 × 10 = 2\\,560\\), but the slant height is the sloping side of the face, not the base.",
        "remediation": "It is \\(17\\) m."
      },
      {
        "misconceptionId": "G8-FACECOUNT:r12-B",
        "description": "Chose \\(5\\,440\\)",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Priced all four faces, \\(4 × 136 = 544\\) m² and \\(544 × 10 = 5\\,440\\), but only two of the faces are re-covered.",
        "remediation": "\\(2 × 136 × 10 = 2\\,720\\)."
      },
      {
        "misconceptionId": "G8-SLANT:r12-C",
        "description": "Chose \\(3\\,680\\)",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Added half the base and the height, \\(8 + 15 = 23\\), and used it as the slant height, \\(2 × 16 × 23 ÷ 2 = 368\\) m², and \\(368 × 10 = 3\\,680\\), but that sum is not the sloping side.",
        "remediation": "The slant height is \\(17\\) m."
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
  title: "Areas and Solids — Synthesis",
  subtitle: "Grade 8 · Level 3 · Synthesis",
  description: "Areas of trapeziums and other quadrilaterals, polygons and fields, circles, arcs and sectors, 3-D shapes drawn in 2-D, and nets and solids — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including finding the first mistake in a worked solution and deciding which statement about solids is always, or not always, true. Many questions join two ideas, so write your working before you choose. It is untimed. A trapezium here is a quadrilateral with at least one pair of parallel sides, and its height is the distance between those sides, not the length of a slanting side. Areas are in cm² or m², and volumes in cm³ or m³. When a question needs pi it tells you the value to use. The sign ° means degrees, AB = 5 cm means the length of side AB is 5 cm, AB ∥ CD means AB and CD are parallel, and ml means millilitres. You do not need a calculator, and you may not use one. Some questions show a figure: read it carefully. A figure is drawn exactly unless the question says it is not drawn to scale.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
