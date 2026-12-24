// Area, Volume and Surface Area — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-area-volume-surface-area-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch9AreaVolumeSurfaceAreaL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-9-area-volume-surface-area";
const CHAPTER_NAME = "Area, Volume and Surface Area";
const LEVEL = 4;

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
    "tier": "C",
    "question": "A path \\(2\\) m by \\(15\\) m is paved at ₹\\(40\\) per m². Find the cost.",
    "options": [
      {
        "text": "₹\\(1200\\)",
        "correct": true,
        "feedback": "Correct. The area is \\(2 × 15 = 30\\) m², and \\(30 × 40 =\\) ₹\\(1200\\)."
      },
      {
        "text": "₹\\(600\\)",
        "correct": false,
        "feedback": "Chose ₹\\(600\\). Priced the length alone \\((15 × 40 = 600)\\) and left out the width of \\(2\\) m; the path is \\(2 × 15 = 30\\) m², so the cost is \\(30 × 40 =\\) ₹\\(1200\\).",
        "misconceptionId": "G7-VOLLAYER:w1-B"
      },
      {
        "text": "₹\\(1360\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1360\\). Priced the distance round the path \\((2 + 15 + 2 + 15 = 34)\\) at ₹\\(40\\) for each unit of length, \\(34 × 40 = 1360\\); the rate is for each m² of area, so use \\(2 × 15 = 30\\) m² and \\(30 × 40 =\\) ₹\\(1200\\).",
        "misconceptionId": "G7-AREAPERIM:w1-C"
      },
      {
        "text": "₹\\(680\\)",
        "correct": false,
        "feedback": "Chose ₹\\(680\\). Added the two sides \\((2 + 15 = 17)\\) and priced that, \\(17 × 40 = 680\\); the rate is for area, so use \\(2 × 15 = 30\\) m² and \\(30 × 40 =\\) ₹\\(1200\\).",
        "misconceptionId": "G7-AREAPERIM:w1-D"
      }
    ],
    "retryHint": "First find the area of the path in m², then multiply by the cost of one m².",
    "backward": "Extended here beyond Stage 8: the area of a rectangular path and its cost.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:w1-B",
        "description": "Chose ₹\\(600\\)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Priced the length alone \\((15 × 40 = 600)\\) and left out the width of \\(2\\) m; the path is \\(2 × 15 = 30\\) m², so the cost is \\(30 × 40 =\\) ₹\\(1200\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w1-C",
        "description": "Chose ₹\\(1360\\)",
        "rootCause": "Area and Perimeter Confused — Priced the distance round the path \\((2 + 15 + 2 + 15 = 34)\\) at ₹\\(40\\) for each unit of length, \\(34 × 40 = 1360\\); the rate is for each m² of area, so use \\(2 × 15 = 30\\) m² and \\(30 × 40 =\\) ₹\\(1200\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w1-D",
        "description": "Chose ₹\\(680\\)",
        "rootCause": "Area and Perimeter Confused — Added the two sides \\((2 + 15 = 17)\\) and priced that, \\(17 × 40 = 680\\); the rate is for area, so use \\(2 × 15 = 30\\) m² and \\(30 × 40 =\\) ₹\\(1200\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "tier": "H",
    "question": "\\(5\\) courts of \\(30\\) m by \\(40\\) m, \\(8\\) lawns of \\(25\\) m by \\(20\\) m. Total in ha?",
    "options": [
      {
        "text": "\\(10\\) ha",
        "correct": false,
        "feedback": "Chose \\(10\\) ha. Divided \\(10000\\) by \\(1000\\), taking \\(1\\) ha as \\(1000\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(10000 ÷ 10000 = 1\\).",
        "misconceptionId": "G7-AREAUNIT:w2-A"
      },
      {
        "text": "\\(1\\) ha",
        "correct": true,
        "feedback": "Correct. \\(30 × 40 = 1200\\) m², so \\(5\\) courts are \\(5 × 1200 = 6000\\) m²; \\(25 × 20 = 500\\) m², so \\(8\\) lawns are \\(8 × 500 = 4000\\) m²; \\(6000 + 4000 = 10000\\) m², and \\(10000 ÷ 10000 = 1\\) ha."
      },
      {
        "text": "\\(100\\) ha",
        "correct": false,
        "feedback": "Chose \\(100\\) ha. Divided \\(10000\\) by \\(100\\), taking \\(1\\) ha as \\(100\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(10000 ÷ 10000 = 1\\).",
        "misconceptionId": "G7-AREAUNIT:w2-C"
      },
      {
        "text": "\\(1000\\) ha",
        "correct": false,
        "feedback": "Chose \\(1000\\) ha. Divided \\(10000\\) by \\(10\\) and wrote the result as hectares; \\(1\\) ha is \\(10000\\) m², so \\(10000 ÷ 10000 = 1\\).",
        "misconceptionId": "G7-AREAUNIT:w2-D"
      }
    ],
    "retryHint": "Find the area of one court and one lawn, multiply by how many there are, add, then change m² to hectares.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:w2-A",
        "description": "Chose \\(10\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(10000\\) by \\(1000\\), taking \\(1\\) ha as \\(1000\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(10000 ÷ 10000 = 1\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:w2-C",
        "description": "Chose \\(100\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(10000\\) by \\(100\\), taking \\(1\\) ha as \\(100\\) m²; \\(1\\) ha is \\(10000\\) m², so \\(10000 ÷ 10000 = 1\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:w2-D",
        "description": "Chose \\(1000\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Divided \\(10000\\) by \\(10\\) and wrote the result as hectares; \\(1\\) ha is \\(10000\\) m², so \\(10000 ÷ 10000 = 1\\).",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "tier": "S",
    "question": "A triangle shares base and parallels with a \\(92\\) m² parallelogram. Find its area.",
    "options": [
      {
        "text": "\\(92\\) m²",
        "correct": false,
        "feedback": "Chose \\(92\\) m². Took the triangle's area as equal to the parallelogram's because they share a base and parallels. The triangle fills only half: \\(92 ÷ 2 = 46\\) m².",
        "misconceptionId": "G7-BASEHEIGHT:w3-A"
      },
      {
        "text": "\\(184\\) m²",
        "correct": false,
        "feedback": "Chose \\(184\\) m². Doubled the parallelogram's area, \\(2 × 92 = 184\\) m², instead of halving it. A triangle is half of the parallelogram: \\(92 ÷ 2 = 46\\) m².",
        "misconceptionId": "G7-OPSWAP:w3-B"
      },
      {
        "text": "\\(46\\) m²",
        "correct": true,
        "feedback": "Correct. A triangle on the same base and between the same parallels is half of the parallelogram: \\(92 ÷ 2 = 46\\) m²."
      },
      {
        "text": "\\(23\\) m²",
        "correct": false,
        "feedback": "Chose \\(23\\) m². Halved twice, \\(92 ÷ 2 = 46\\) and \\(46 ÷ 2 = 23\\) m². One halving is enough: \\(92 ÷ 2 = 46\\) m².",
        "misconceptionId": "G7-TRIHALF:w3-D"
      }
    ],
    "retryHint": "Ask what fraction of the parallelogram a triangle with the same base and height fills.",
    "backward": "No Stage 7 source covers a triangle and a parallelogram on one base between the same parallels; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BASEHEIGHT:w3-A",
        "description": "Chose \\(92\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Took the triangle's area as equal to the parallelogram's because they share a base and parallels.",
        "remediation": "The triangle fills only half: \\(92 ÷ 2 = 46\\) m²."
      },
      {
        "misconceptionId": "G7-OPSWAP:w3-B",
        "description": "Chose \\(184\\) m²",
        "rootCause": "Wrong Operation Substituted — Doubled the parallelogram's area, \\(2 × 92 = 184\\) m², instead of halving it.",
        "remediation": "A triangle is half of the parallelogram: \\(92 ÷ 2 = 46\\) m²."
      },
      {
        "misconceptionId": "G7-TRIHALF:w3-D",
        "description": "Chose \\(23\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved twice, \\(92 ÷ 2 = 46\\) and \\(46 ÷ 2 = 23\\) m².",
        "remediation": "One halving is enough: \\(92 ÷ 2 = 46\\) m²."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "tier": "S",
    "question": "The end of a prism has area \\(20\\) cm². Its volume is \\(360\\) cm³. Find its length.",
    "options": [
      {
        "text": "\\(36\\) cm",
        "correct": false,
        "feedback": "Chose \\(36\\) cm. Halved the end's area, \\(20 ÷ 2 = 10\\), as for a triangle, then divided \\(360 ÷ 10 = 36\\). The area \\(20\\) cm² is already the end's whole area, so \\(360 ÷ 20 = 18\\) cm.",
        "misconceptionId": "G7-TRIHALF:w4-A"
      },
      {
        "text": "\\(340\\) cm",
        "correct": false,
        "feedback": "Chose \\(340\\) cm. Subtracted the area from the volume, \\(360 − 20 = 340\\), but volume is area times length, so the length is found by dividing: \\(360 ÷ 20 = 18\\) cm.",
        "misconceptionId": "G7-VOLSA:w4-B"
      },
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Gave the end's area back as the length. The area is \\(20\\) cm², a different measure; the length is the volume divided by it: \\(360 ÷ 20 = 18\\) cm.",
        "misconceptionId": "G7-VOLLAYER:w4-C"
      },
      {
        "text": "\\(18\\) cm",
        "correct": true,
        "feedback": "Correct. Volume is the end's area times the length, so the length is \\(360 ÷ 20 = 18\\) cm."
      }
    ],
    "retryHint": "The volume is the end's area times the length; work backwards from it.",
    "backward": "No Stage 7 source covers the volume of a triangular prism; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:w4-A",
        "description": "Chose \\(36\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the end's area, \\(20 ÷ 2 = 10\\), as for a triangle, then divided \\(360 ÷ 10 = 36\\).",
        "remediation": "The area \\(20\\) cm² is already the end's whole area, so \\(360 ÷ 20 = 18\\) cm."
      },
      {
        "misconceptionId": "G7-VOLSA:w4-B",
        "description": "Chose \\(340\\) cm",
        "rootCause": "Volume and Surface Area Confused — Subtracted the area from the volume, \\(360 − 20 = 340\\), but volume is area times length, so the length is found by dividing: \\(360 ÷ 20 = 18\\) cm.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w4-C",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Gave the end's area back as the length.",
        "remediation": "The area is \\(20\\) cm², a different measure; the length is the volume divided by it: \\(360 ÷ 20 = 18\\) cm."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "tier": "C",
    "question": "A rectangle \\(11\\) m by \\(9\\) m has a \\(12\\) m² triangle cut out. Find the area left.",
    "options": [
      {
        "text": "\\(111\\) m²",
        "correct": false,
        "feedback": "Chose \\(111\\) m². Added the cut-out to the rectangle \\((99 + 12 = 111)\\) instead of taking it away; the area left is \\(99 − 12 = 87\\).",
        "misconceptionId": "G7-OPSWAP:w5-A"
      },
      {
        "text": "\\(90\\) m²",
        "correct": false,
        "feedback": "Chose \\(90\\) m². Took the rectangle's height \\(9\\) m away instead of the triangle's area \\((99 − 9 = 90)\\); the cut-out is \\(12\\) m², so \\(99 − 12 = 87\\).",
        "misconceptionId": "G7-BASEHEIGHT:w5-B"
      },
      {
        "text": "\\(75\\) m²",
        "correct": false,
        "feedback": "Chose \\(75\\) m². Took the \\(12\\) m² away twice \\((99 − 12 − 12 = 75)\\); the triangle is cut out once, so \\(99 − 12 = 87\\).",
        "misconceptionId": "G7-COMPOUND:w5-C"
      },
      {
        "text": "\\(87\\) m²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(11 × 9 = 99\\) m², and \\(99 − 12 = 87\\) m²."
      }
    ],
    "retryHint": "Find the rectangle's area first, then take the triangle's area away from it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w5-A",
        "description": "Chose \\(111\\) m²",
        "rootCause": "Wrong Operation Substituted — Added the cut-out to the rectangle \\((99 + 12 = 111)\\) instead of taking it away; the area left is \\(99 − 12 = 87\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:w5-B",
        "description": "Chose \\(90\\) m²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Took the rectangle's height \\(9\\) m away instead of the triangle's area \\((99 − 9 = 90)\\); the cut-out is \\(12\\) m², so \\(99 − 12 = 87\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      },
      {
        "misconceptionId": "G7-COMPOUND:w5-C",
        "description": "Chose \\(75\\) m²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took the \\(12\\) m² away twice \\((99 − 12 − 12 = 75)\\); the triangle is cut out once, so \\(99 − 12 = 87\\).",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "tier": "C",
    "question": "A prism's ends are \\(12\\) cm² each; its three rectangles total \\(110\\) cm². Find its surface area.",
    "options": [
      {
        "text": "\\(110\\) cm²",
        "correct": false,
        "feedback": "Chose \\(110\\) cm². Gave the three rectangles only; the two ends are faces too, so \\(2 × 12 = 24\\) and \\(110 + 24 = 134\\) cm².",
        "misconceptionId": "G7-PRISMENDS:w6-A"
      },
      {
        "text": "\\(134\\) cm²",
        "correct": true,
        "feedback": "Correct. The two ends are \\(2 × 12 = 24\\) cm², so the surface area is \\(110 + 24 = 134\\) cm²."
      },
      {
        "text": "\\(122\\) cm²",
        "correct": false,
        "feedback": "Chose \\(122\\) cm². Added one end, \\(110 + 12 = 122\\) cm²; there are two ends, so \\(110 + 2 × 12 = 134\\) cm².",
        "misconceptionId": "G7-PRISMENDS:w6-C"
      },
      {
        "text": "\\(244\\) cm²",
        "correct": false,
        "feedback": "Chose \\(244\\) cm². Doubled the rectangles as if they came in pairs, \\(2 × 110 + 24 = 244\\) cm²; the \\(110\\) cm² already covers all three, so the total is \\(110 + 24 = 134\\) cm².",
        "misconceptionId": "G7-TRIHALF:w6-D"
      }
    ],
    "retryHint": "Count the faces: how many ends and how many rectangles?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRISMENDS:w6-A",
        "description": "Chose \\(110\\) cm²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Gave the three rectangles only; the two ends are faces too, so \\(2 × 12 = 24\\) and \\(110 + 24 = 134\\) cm².",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      },
      {
        "misconceptionId": "G7-PRISMENDS:w6-C",
        "description": "Chose \\(122\\) cm²",
        "rootCause": "Prism Ends Miscounted (Surface Area Faces) — Added one end, \\(110 + 12 = 122\\) cm²; there are two ends, so \\(110 + 2 × 12 = 134\\) cm².",
        "remediation": "A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces."
      },
      {
        "misconceptionId": "G7-TRIHALF:w6-D",
        "description": "Chose \\(244\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Doubled the rectangles as if they came in pairs, \\(2 × 110 + 24 = 244\\) cm²; the \\(110\\) cm² already covers all three, so the total is \\(110 + 24 = 134\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "tier": "C",
    "question": "Which rectangle has the greater area: \\(10\\) m by \\(4\\) m or \\(12\\) m by \\(2\\) m?",
    "options": [
      {
        "text": "\\(10\\) m by \\(4\\) m, area \\(40\\) m²",
        "correct": true,
        "feedback": "Correct. The areas are \\(10 × 4 = 40\\) m² and \\(12 × 2 = 24\\) m², and \\(40\\) is greater than \\(24\\), so the \\(10\\) m by \\(4\\) m rectangle has the greater area."
      },
      {
        "text": "Same area, \\(28\\) m² each",
        "correct": false,
        "feedback": "Chose Same area, \\(28\\) m² each. Took the equal perimeters (\\(2 × 14 = 28\\) m for both) to mean equal areas; the areas are \\(10 × 4 = 40\\) m² and \\(12 × 2 = 24\\) m².",
        "misconceptionId": "G7-AREAPERIM:w7-B"
      },
      {
        "text": "\\(10\\) m by \\(4\\) m, area \\(14\\) m²",
        "correct": false,
        "feedback": "Chose \\(10\\) m by \\(4\\) m, area \\(14\\) m². Picked the right rectangle but added its sides \\((10 + 4 = 14)\\) to get the area; the area is \\(10 × 4 = 40\\) m².",
        "misconceptionId": "G7-RECTSQUARE:w7-C"
      },
      {
        "text": "\\(12\\) m by \\(2\\) m, area \\(24\\) m²",
        "correct": false,
        "feedback": "Chose \\(12\\) m by \\(2\\) m, area \\(24\\) m². Picked the rectangle with the longer side and ignored the product; \\(12 × 2 = 24\\) m² is less than \\(10 × 4 = 40\\) m².",
        "misconceptionId": "G7-INCOMPLETE:w7-D"
      }
    ],
    "retryHint": "Work out the area of each rectangle by multiplying its two sides, then compare the two areas.",
    "backward": "No Stage 7 source covers the perimeter of a rectilinear shape, and area against perimeter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:w7-B",
        "description": "Chose Same area, \\(28\\) m² each",
        "rootCause": "Area and Perimeter Confused — Took the equal perimeters (\\(2 × 14 = 28\\) m for both) to mean equal areas; the areas are \\(10 × 4 = 40\\) m² and \\(12 × 2 = 24\\) m².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-RECTSQUARE:w7-C",
        "description": "Chose \\(10\\) m by \\(4\\) m, area \\(14\\) m²",
        "rootCause": "Area Found From One Side Only (Rectangle Area) — Picked the right rectangle but added its sides \\((10 + 4 = 14)\\) to get the area; the area is \\(10 × 4 = 40\\) m².",
        "remediation": "A rectangle's area is length × width; squaring one side only works for a square."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w7-D",
        "description": "Chose \\(12\\) m by \\(2\\) m, area \\(24\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the rectangle with the longer side and ignored the product; \\(12 × 2 = 24\\) m² is less than \\(10 × 4 = 40\\) m².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Volume",
    "tier": "C",
    "question": "A cube has volume \\(343\\) cm³. Find the area of one face.",
    "options": [
      {
        "text": "\\(7\\) cm²",
        "correct": false,
        "feedback": "Chose \\(7\\) cm². Found the edge, \\(7 × 7 × 7 = 343\\), and stopped; the area of a face is \\(7 × 7 = 49\\) cm².",
        "misconceptionId": "G7-AREAPERIM:w8-A"
      },
      {
        "text": "\\(98\\) cm²",
        "correct": false,
        "feedback": "Chose \\(98\\) cm². Found two faces, \\(2 × 49 = 98\\) cm²; only one face is asked, \\(7 × 7 = 49\\) cm².",
        "misconceptionId": "G7-FACECOUNT:w8-B"
      },
      {
        "text": "\\(49\\) cm²",
        "correct": true,
        "feedback": "Correct. The edge is \\(7\\) cm because \\(7 × 7 × 7 = 343\\), so one face is \\(7 × 7 = 49\\) cm²."
      },
      {
        "text": "\\(294\\) cm²",
        "correct": false,
        "feedback": "Chose \\(294\\) cm². Found all six faces, \\(6 × 49 = 294\\) cm²; one face is \\(7 × 7 = 49\\) cm².",
        "misconceptionId": "G7-VOLSA:w8-D"
      }
    ],
    "retryHint": "Find the edge first: which whole number times itself three times is \\(343\\)?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:w8-A",
        "description": "Chose \\(7\\) cm²",
        "rootCause": "Area and Perimeter Confused — Found the edge, \\(7 × 7 × 7 = 343\\), and stopped; the area of a face is \\(7 × 7 = 49\\) cm².",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-FACECOUNT:w8-B",
        "description": "Chose \\(98\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Found two faces, \\(2 × 49 = 98\\) cm²; only one face is asked, \\(7 × 7 = 49\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-VOLSA:w8-D",
        "description": "Chose \\(294\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Found all six faces, \\(6 × 49 = 294\\) cm²; one face is \\(7 × 7 = 49\\) cm².",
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
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "tier": "S",
    "question": "A rectangle is \\(10\\) m wide and \\(5\\) m longer than wide. Find its perimeter.",
    "options": [
      {
        "text": "\\(40\\) m",
        "correct": false,
        "feedback": "Chose \\(40\\) m. Took the rectangle to be a square of side \\(10\\) m \\((4 × 10 = 40)\\) and ignored that it is \\(5\\) m longer; the length is \\(10 + 5 = 15\\) m, so the perimeter is \\(2 × (10 + 15) = 50\\) m.",
        "misconceptionId": "G7-AREAPERIM:d1-A"
      },
      {
        "text": "\\(150\\) m²",
        "correct": false,
        "feedback": "Chose \\(150\\) m². Multiplied the width by the length \\((10 × 15 = 150)\\), which gives the area; the perimeter adds the sides, \\(10 + 15 + 10 + 15 = 50\\) m.",
        "misconceptionId": "G7-AREAPERIM:d1-B"
      },
      {
        "text": "\\(25\\) m",
        "correct": false,
        "feedback": "Chose \\(25\\) m. Added the width and the length once \\((10 + 15 = 25)\\) and did not double; both pairs of sides count, so the perimeter is \\(2 × 25 = 50\\) m.",
        "misconceptionId": "G7-AREAPERIM:d1-C"
      },
      {
        "text": "\\(50\\) m",
        "correct": true,
        "feedback": "Correct. The length is \\(10 + 5 = 15\\) m, so the perimeter is \\(2 × (10 + 15) = 50\\) m."
      }
    ],
    "backward": "No Stage 7 source covers the perimeter of a rectilinear shape, and area against perimeter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:d1-A",
        "description": "Chose \\(40\\) m",
        "rootCause": "Area and Perimeter Confused — Took the rectangle to be a square of side \\(10\\) m \\((4 × 10 = 40)\\) and ignored that it is \\(5\\) m longer; the length is \\(10 + 5 = 15\\) m, so the perimeter is \\(2 × (10 + 15) = 50\\) m.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d1-B",
        "description": "Chose \\(150\\) m²",
        "rootCause": "Area and Perimeter Confused — Multiplied the width by the length \\((10 × 15 = 150)\\), which gives the area; the perimeter adds the sides, \\(10 + 15 + 10 + 15 = 50\\) m.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d1-C",
        "description": "Chose \\(25\\) m",
        "rootCause": "Area and Perimeter Confused — Added the width and the length once \\((10 + 15 = 25)\\) and did not double; both pairs of sides count, so the perimeter is \\(2 × 25 = 50\\) m.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "tier": "S",
    "question": "Which is greater: \\(4\\) ha or \\(30000\\) m²?",
    "options": [
      {
        "text": "\\(4\\) ha is greater: \\(4\\) ha is \\(40000\\) m²",
        "correct": true,
        "feedback": "Correct. \\(1\\) ha = \\(10000\\) m², so \\(4\\) ha is \\(4 × 10000 = 40000\\) m², which is more than \\(30000\\) m²."
      },
      {
        "text": "They are equal: \\(30000\\) m² is \\(4\\) ha",
        "correct": false,
        "feedback": "Chose They are equal: \\(30000\\) m² is \\(4\\) ha. Counted the zeros of \\(30000\\) (four) and matched them to \\(4\\) ha; \\(30000\\) m² is \\(3\\) ha, and \\(4\\) ha is more.",
        "misconceptionId": "G7-AREAUNIT:d2-B"
      },
      {
        "text": "\\(30000\\) m² is greater: \\(30000\\) is more than \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(30000\\) m² is greater: \\(30000\\) is more than \\(4\\). Compared the numbers \\(30000\\) and \\(4\\) without changing the units; \\(4\\) ha is \\(4 × 10000 = 40000\\) m², which is more than \\(30000\\) m².",
        "misconceptionId": "G7-AREAUNIT:d2-C"
      },
      {
        "text": "\\(30000\\) m² is greater: \\(4\\) ha is \\(4000\\) m²",
        "correct": false,
        "feedback": "Chose \\(30000\\) m² is greater: \\(4\\) ha is \\(4000\\) m². Took \\(1\\) ha as \\(1000\\) m² \\((4 × 1000 = 4000)\\); \\(1\\) ha is \\(10000\\) m², so \\(4\\) ha is \\(40000\\) m², which is more than \\(30000\\) m².",
        "misconceptionId": "G7-AREAUNIT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers the choice between two areas in mixed units; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:d2-B",
        "description": "Chose They are equal: \\(30000\\) m² is \\(4\\) ha",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Counted the zeros of \\(30000\\) (four) and matched them to \\(4\\) ha; \\(30000\\) m² is \\(3\\) ha, and \\(4\\) ha is more.",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d2-C",
        "description": "Chose \\(30000\\) m² is greater: \\(30000\\) is more than \\(4\\)",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Compared the numbers \\(30000\\) and \\(4\\) without changing the units; \\(4\\) ha is \\(4 × 10000 = 40000\\) m², which is more than \\(30000\\) m².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d2-D",
        "description": "Chose \\(30000\\) m² is greater: \\(4\\) ha is \\(4000\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took \\(1\\) ha as \\(1000\\) m² \\((4 × 1000 = 4000)\\); \\(1\\) ha is \\(10000\\) m², so \\(4\\) ha is \\(40000\\) m², which is more than \\(30000\\) m².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "tier": "T",
    "question": "Parallelogram: base \\(14\\) cm, height \\(6\\) cm, slant \\(9\\) cm. Which step is first wrong? Step 1: \\(h = 9\\) cm, \\(b = 14\\) cm. Step 2: \\(14 × 9 = 126\\) cm². Step 3: So the area is \\(126\\) cm².",
    "options": [
      {
        "text": "Step 2: \\(14 × 9 = 126\\) cm²",
        "correct": false,
        "feedback": "Chose Step 2: \\(14 × 9 = 126\\) cm². Blamed the multiplication, but \\(14 × 9 = 126\\) is true arithmetic. The fault is earlier, in the length used as the height: \\(14 × 6 = 84\\) cm².",
        "misconceptionId": "G7-LINEJUDGE:d3-A"
      },
      {
        "text": "Step 1: \\(h = 9\\) cm, \\(b = 14\\) cm",
        "correct": true,
        "feedback": "Correct. Step 1 takes the slant side \\(9\\) cm as the height. The height is the perpendicular \\(6\\) cm, so the area is \\(14 × 6 = 84\\) cm²."
      },
      {
        "text": "Step 3: So the area is \\(126\\) cm²",
        "correct": false,
        "feedback": "Chose Step 3: So the area is \\(126\\) cm². Blamed the last line because it holds the answer. Step 3 only repeats Step 2's value, so the first fault is in Step 1.",
        "misconceptionId": "G7-LINEJUDGE:d3-C"
      },
      {
        "text": "No step is wrong: \\(14 × 9 = 126\\) cm²",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(14 × 9 = 126\\) cm². Checked only that \\(14 × 9 = 126\\) and did not ask which length is the height. The slant side \\(9\\) cm is not the height, and \\(14 × 6 = 84\\) cm².",
        "misconceptionId": "G7-VOLLAYER:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers checking written working on a parallelogram's area; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEJUDGE:d3-A",
        "description": "Chose Step 2: \\(14 × 9 = 126\\) cm²",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the multiplication, but \\(14 × 9 = 126\\) is true arithmetic.",
        "remediation": "The fault is earlier, in the length used as the height: \\(14 × 6 = 84\\) cm²."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:d3-C",
        "description": "Chose Step 3: So the area is \\(126\\) cm²",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the last line because it holds the answer.",
        "remediation": "Step 3 only repeats Step 2's value, so the first fault is in Step 1."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d3-D",
        "description": "Chose No step is wrong: \\(14 × 9 = 126\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Checked only that \\(14 × 9 = 126\\) and did not ask which length is the height.",
        "remediation": "The slant side \\(9\\) cm is not the height, and \\(14 × 6 = 84\\) cm²."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Volume",
    "tier": "H",
    "question": "Which step is first wrong in finding the volume of a triangular prism? Step 1: The end is a triangle with base \\(12\\) cm and height \\(5\\) cm. Step 2: The end's area is \\(12 × 5 = 60\\) cm². Step 3: The prism is \\(9\\) cm long, so the volume is \\(60 × 9\\). Step 4: So the volume is \\(540\\) cm³.",
    "options": [
      {
        "text": "Step 4: So the volume is \\(540\\) cm³",
        "correct": false,
        "feedback": "Chose Step 4: So the volume is \\(540\\) cm³. Re-multiplied \\(60 × 9\\) and got \\(450\\), so \\(540\\) looked wrong; \\(60 × 9 = 540\\), so the line follows correctly from step \\(2\\) and the fault comes earlier.",
        "misconceptionId": "G7-LINEJUDGE:d4-A"
      },
      {
        "text": "Step 3: The prism is \\(9\\) cm long, so the volume is \\(60 × 9\\)",
        "correct": false,
        "feedback": "Chose Step 3: The prism is \\(9\\) cm long, so the volume is \\(60 × 9\\). Wanted the sloping side as well, thinking the length needs a third measure; but the volume of a prism is the end's area times its length, so \\(60 × 9\\) is the right step and the fault comes earlier.",
        "misconceptionId": "G7-VOLSA:d4-B"
      },
      {
        "text": "Step 2: The end's area is \\(12 × 5 = 60\\) cm²",
        "correct": true,
        "feedback": "Correct. A triangle's area is half the base times the height: \\(\\frac{1}{2} × 12 × 5 = 30\\) cm², not \\(12 × 5 = 60\\) cm², so step two is the first wrong step; then \\(30 × 9 = 270\\) cm³."
      },
      {
        "text": "Step 1: The end is a triangle with base \\(12\\) cm and height \\(5\\) cm",
        "correct": false,
        "feedback": "Chose Step 1: The end is a triangle with base \\(12\\) cm and height \\(5\\) cm. Took \\(12\\) cm as a sloping side, but the working names it the base and \\(5\\) cm the height, which is a fine way to describe the end; the fault comes later.",
        "misconceptionId": "G7-VOLLAYER:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a volume; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEJUDGE:d4-A",
        "description": "Chose Step 4: So the volume is \\(540\\) cm³",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Re-multiplied \\(60 × 9\\) and got \\(450\\), so \\(540\\) looked wrong; \\(60 × 9 = 540\\), so the line follows correctly from step \\(2\\) and the fault comes earlier.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-VOLSA:d4-B",
        "description": "Chose Step 3: The prism is \\(9\\) cm long, so the volume is \\(60 × 9\\)",
        "rootCause": "Volume and Surface Area Confused — Wanted the sloping side as well, thinking the length needs a third measure; but the volume of a prism is the end's area times its length, so \\(60 × 9\\) is the right step and the fault comes earlier.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d4-D",
        "description": "Chose Step 1: The end is a triangle with base \\(12\\) cm and height \\(5\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Took \\(12\\) cm as a sloping side, but the working names it the base and \\(5\\) cm the height, which is a fine way to describe the end; the fault comes later.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "tier": "C",
    "question": "The whole shape is \\(161\\) cm². Find the area of the shaded triangle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 590.0 512.0\" width=\"590.0\" height=\"512.0\" role=\"img\" aria-label=\"A shape made of a rectangle 6 cm wide and 14 cm tall with a triangle added on its right edge. The triangle's base is the whole right edge of the rectangle, and its apex lies to the right of the lower end of that edge, so the triangle has a right angle at that end. The triangle part is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 6 cm wide and 14 cm tall with a triangle added on its right edge. The triangle's base is the whole right edge of the rectangle, and its apex lies to the right of the lower end of that edge, so the triangle has a right angle at that end. The triangle part is shaded.</title>\n<path class=\"shade\" d=\"M 516.0 438.0 L 230.0 74.0 L 230.0 438.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 438.0 L 516.0 438.0 L 230.0 74.0 L 74.0 74.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"230.0\" y1=\"438.0\" x2=\"230.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"464.0\" x2=\"230.0\" y2=\"464.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"460.0\" x2=\"74.0\" y2=\"468.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"230.0\" y1=\"460.0\" x2=\"230.0\" y2=\"468.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"152.0\" y=\"481.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 cm</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"438.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"438.0\" x2=\"52.0\" y2=\"438.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"260.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(84\\) cm²",
        "correct": false,
        "feedback": "Chose \\(84\\) cm². Gave the rectangle's area \\((6 × 14 = 84)\\) as the answer; the triangle is what is left of the whole, \\(161 − 84 = 77\\).",
        "misconceptionId": "G7-BASEHEIGHT:d5-A"
      },
      {
        "text": "\\(77\\) cm²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(6 × 14 = 84\\) cm², so the triangle is \\(161 − 84 = 77\\) cm²."
      },
      {
        "text": "\\(245\\) cm²",
        "correct": false,
        "feedback": "Chose \\(245\\) cm². Added the rectangle to the whole \\((161 + 84 = 245)\\) instead of taking it away; the triangle is \\(161 − 84 = 77\\).",
        "misconceptionId": "G7-WRONGQ:d5-C"
      },
      {
        "text": "\\(38.5\\) cm²",
        "correct": false,
        "feedback": "Chose \\(38.5\\) cm². Took the rectangle from the whole \\((161 − 84 = 77)\\) and then halved it \\((77 ÷ 2 = 38.5)\\), as if the triangle's half were still to take; the \\(77\\) is already the triangle.",
        "misconceptionId": "G7-TRIHALF:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers the area of one part of a trapezium split into a rectangle and a triangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BASEHEIGHT:d5-A",
        "description": "Chose \\(84\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Gave the rectangle's area \\((6 × 14 = 84)\\) as the answer; the triangle is what is left of the whole, \\(161 − 84 = 77\\).",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      },
      {
        "misconceptionId": "G7-WRONGQ:d5-C",
        "description": "Chose \\(245\\) cm²",
        "rootCause": "Wrong Value Reported — Added the rectangle to the whole \\((161 + 84 = 245)\\) instead of taking it away; the triangle is \\(161 − 84 = 77\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-TRIHALF:d5-D",
        "description": "Chose \\(38.5\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the rectangle from the whole \\((161 − 84 = 77)\\) and then halved it \\((77 ÷ 2 = 38.5)\\), as if the triangle's half were still to take; the \\(77\\) is already the triangle.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "tier": "T",
    "question": "The sloping sides of each triangular end are \\(5\\) cm. Which step is first wrong? Step 1: Each triangular end: \\(\\frac{1}{2} × 6 × 4 = 12\\) cm². Step 2: The three rectangles: \\((6 + 5 + 5) × 12 = 192\\) cm². Step 3: Total: \\(12 + 192 = 204\\) cm².<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 297.272 269.084\" width=\"297.272\" height=\"269.084\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the triangular end is labelled 6 cm. The dashed line from the top corner of the triangular end straight down to its base is labelled 4 cm. The bottom edge of the right-hand side is labelled 12 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the triangular end is labelled 6 cm. The dashed line from the top corner of the triangular end straight down to its base is labelled 4 cm. The bottom edge of the right-hand side is labelled 12 cm.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"107.362\" x2=\"237.272\" y2=\"127.437\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"107.362\" x2=\"196.136\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"107.362\" x2=\"60\" y2=\"176.902\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"237.272\" y1=\"127.437\" x2=\"196.136\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"237.272\" y1=\"127.437\" x2=\"142.272\" y2=\"196.976\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"196.136\" y1=\"60\" x2=\"101.136\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"176.902\" x2=\"142.272\" y2=\"196.976\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"176.902\" x2=\"101.136\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"142.272\" y1=\"196.976\" x2=\"101.136\" y2=\"129.54\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"dim-line\" x1=\"101.136\" y1=\"129.54\" x2=\"101.136\" y2=\"186.939\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/>\n<text class=\"dim-label\" x=\"97.075\" y=\"203.584\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"dim-label\" x=\"204.163\" y=\"181.866\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">12 cm</text>\n<text class=\"dim-label\" x=\"125.126\" y=\"158.239\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 1: Each triangular end: \\(\\frac{1}{2} × 6 × 4 = 12\\) cm²",
        "correct": false,
        "feedback": "Chose Step 1: Each triangular end: \\(\\frac{1}{2} × 6 × 4 = 12\\) cm². Took the triangle to need the whole \\(6 × 4 = 24\\) cm², so the half looked like a slip; a triangle is half of its base multiplied by its height, so \\(\\frac{1}{2} × 6 × 4 = 12\\) cm² is right.",
        "misconceptionId": "G7-TRIHALF:d6-A"
      },
      {
        "text": "Step 2: The three rectangles: \\((6 + 5 + 5) × 12 = 192\\) cm²",
        "correct": false,
        "feedback": "Chose Step 2: The three rectangles: \\((6 + 5 + 5) × 12 = 192\\) cm². Read the shortcut of adding the widths first as a mistake and expected three separate products; \\(6 × 12 = 72\\), \\(5 × 12 = 60\\) and \\(5 × 12 = 60\\) also give \\(192\\) cm², so the step is right.",
        "misconceptionId": "G7-BASEHEIGHT:d6-B"
      },
      {
        "text": "No step is wrong: the total is \\(12 + 192 = 204\\) cm²",
        "correct": false,
        "feedback": "Chose No step is wrong: the total is \\(12 + 192 = 204\\) cm². Trusted the total because it follows from the two lines above; it adds only one triangular end, and the second end, another \\(12\\) cm², is missing.",
        "misconceptionId": "G7-LINEJUDGE:d6-C"
      },
      {
        "text": "Step 3: Total: \\(12 + 192 = 204\\) cm²",
        "correct": true,
        "feedback": "Correct. The prism has two triangular ends, so Step 3 should add \\(2 × 12 = 24\\) and give \\(24 + 192 = 216\\) cm², not \\(12 + 192 = 204\\) cm²."
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a surface-area working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d6-A",
        "description": "Chose Step 1: Each triangular end: \\(\\frac{1}{2} × 6 × 4 = 12\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the triangle to need the whole \\(6 × 4 = 24\\) cm², so the half looked like a slip; a triangle is half of its base multiplied by its height, so \\(\\frac{1}{2} × 6 × 4 = 12\\) cm² is right.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d6-B",
        "description": "Chose Step 2: The three rectangles: \\((6 + 5 + 5) × 12 = 192\\) cm²",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Read the shortcut of adding the widths first as a mistake and expected three separate products; \\(6 × 12 = 72\\), \\(5 × 12 = 60\\) and \\(5 × 12 = 60\\) also give \\(192\\) cm², so the step is right.",
        "remediation": "Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:d6-C",
        "description": "Chose No step is wrong: the total is \\(12 + 192 = 204\\) cm²",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Trusted the total because it follows from the two lines above; it adds only one triangular end, and the second end, another \\(12\\) cm², is missing.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "tier": "S",
    "question": "Which working gives the area of the L-shape?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 538.0 408.0\" width=\"538.0\" height=\"408.0\" role=\"img\" aria-label=\"An L-shape from a rectangle 15 m wide and 10 m tall with a rectangle 7 m by 5 m cut from its top left corner.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An L-shape from a rectangle 15 m wide and 10 m tall with a rectangle 7 m by 5 m cut from its top left corner.</title>\n<path class=\"outline\" d=\"M 74.0 334.0 L 464.0 334.0 L 464.0 74.0 L 256.0 74.0 L 256.0 204.0 L 74.0 204.0 L 74.0 334.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"dim\" x1=\"74.0\" y1=\"360.0\" x2=\"464.0\" y2=\"360.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"356.0\" x2=\"74.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"464.0\" y1=\"356.0\" x2=\"464.0\" y2=\"364.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"269.0\" y=\"376.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15 m</text>\n<line class=\"dim\" x1=\"490.0\" y1=\"334.0\" x2=\"490.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"486.0\" y1=\"334.0\" x2=\"494.0\" y2=\"334.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"486.0\" y1=\"74.0\" x2=\"494.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"490.0\" y=\"208.0\" text-anchor=\"start\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 m</text>\n<line class=\"dim\" x1=\"74.0\" y1=\"48.0\" x2=\"256.0\" y2=\"48.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"74.0\" y1=\"44.0\" x2=\"74.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"256.0\" y1=\"44.0\" x2=\"256.0\" y2=\"52.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"165.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7 m</text>\n<line class=\"dim\" x1=\"48.0\" y1=\"204.0\" x2=\"48.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"204.0\" x2=\"52.0\" y2=\"204.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" x1=\"44.0\" y1=\"74.0\" x2=\"52.0\" y2=\"74.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" x=\"48.0\" y=\"143.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5 m</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(15 × 10 − 7 × 5 = 115\\) m²",
        "correct": true,
        "feedback": "Correct. The whole rectangle is \\(15 × 10 = 150\\) m² and the cut corner is \\(7 × 5 = 35\\) m², so the area is \\(150 − 35 = 115\\) m²."
      },
      {
        "text": "\\(15 × 10 − 7 − 5 = 138\\) m²",
        "correct": false,
        "feedback": "Chose \\(15 × 10 − 7 − 5 = 138\\) m². Subtracted the cut's sides, \\(7\\) and \\(5\\), instead of its area; the cut is \\(7 × 5 = 35\\) m², so the working is \\(15 × 10 − 7 × 5 = 115\\) m².",
        "misconceptionId": "G7-WRONGOP:d7-B"
      },
      {
        "text": "\\((15 − 7) × (10 − 5) = 40\\) m²",
        "correct": false,
        "feedback": "Chose \\((15 − 7) × (10 − 5) = 40\\) m². Multiplied the two differences (\\(15 − 7 = 8\\) and \\(10 − 5 = 5\\)), which gives only the corner where the two arms of the L overlap; the whole L is \\(150 − 35 = 115\\) m².",
        "misconceptionId": "G7-SOLIDPARTS:d7-C"
      },
      {
        "text": "\\(15 × 10 = 150\\) m²",
        "correct": false,
        "feedback": "Chose \\(15 × 10 = 150\\) m². Multiplied the full width by the full height and ignored the cut corner; the cut is \\(7 × 5 = 35\\) m² and must be taken away, so the area is \\(150 − 35 = 115\\) m².",
        "misconceptionId": "G7-SOLIDPARTS:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers the area of an L-shape; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d7-B",
        "description": "Chose \\(15 × 10 − 7 − 5 = 138\\) m²",
        "rootCause": "Wrong Operation Substituted — Subtracted the cut's sides, \\(7\\) and \\(5\\), instead of its area; the cut is \\(7 × 5 = 35\\) m², so the working is \\(15 × 10 − 7 × 5 = 115\\) m².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:d7-C",
        "description": "Chose \\((15 − 7) × (10 − 5) = 40\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Multiplied the two differences (\\(15 − 7 = 8\\) and \\(10 − 5 = 5\\)), which gives only the corner where the two arms of the L overlap; the whole L is \\(150 − 35 = 115\\) m².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:d7-D",
        "description": "Chose \\(15 × 10 = 150\\) m²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Multiplied the full width by the full height and ignored the cut corner; the cut is \\(7 × 5 = 35\\) m² and must be taken away, so the area is \\(150 − 35 = 115\\) m².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "tier": "C",
    "question": "Road A is \\(20\\) miles. Road B is \\(16\\) km longer. \\(1\\) mile = \\(1.6\\) km. Find B in km.",
    "options": [
      {
        "text": "\\(36\\) km",
        "correct": false,
        "feedback": "Chose \\(36\\) km. Added \\(20\\) and \\(16\\) without changing the miles to km \\((20 + 16 = 36)\\); A is \\(20 × 1.6 = 32\\) km, so B is \\(32 + 16 = 48\\).",
        "misconceptionId": "G7-HAUNIT:d8-A"
      },
      {
        "text": "\\(32\\) km",
        "correct": false,
        "feedback": "Chose \\(32\\) km. Changed A to km \\((20 × 1.6 = 32)\\) and stopped, leaving out the extra \\(16\\) km; B is \\(32 + 16 = 48\\).",
        "misconceptionId": "G7-HAUNIT:d8-B"
      },
      {
        "text": "\\(48\\) km",
        "correct": true,
        "feedback": "Correct. A is \\(20 × 1.6 = 32\\) km, and B is \\(32 + 16 = 48\\) km."
      },
      {
        "text": "\\(46\\) km",
        "correct": false,
        "feedback": "Chose \\(46\\) km. Used \\(3\\) km for every \\(2\\) miles (\\(20 ÷ 2 = 10\\), \\(10 × 3 = 30\\), \\(30 + 16 = 46\\)); \\(1\\) mile is \\(1.6\\) km, so A is \\(32\\) km and B is \\(48\\).",
        "misconceptionId": "G7-HAUNIT:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers the conversion of miles to kilometres; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HAUNIT:d8-A",
        "description": "Chose \\(36\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Added \\(20\\) and \\(16\\) without changing the miles to km \\((20 + 16 = 36)\\); A is \\(20 × 1.6 = 32\\) km, so B is \\(32 + 16 = 48\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:d8-B",
        "description": "Chose \\(32\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Changed A to km \\((20 × 1.6 = 32)\\) and stopped, leaving out the extra \\(16\\) km; B is \\(32 + 16 = 48\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      },
      {
        "misconceptionId": "G7-HAUNIT:d8-D",
        "description": "Chose \\(46\\) km",
        "rootCause": "Unit Conversion Error (Hectares and Miles) — Used \\(3\\) km for every \\(2\\) miles (\\(20 ÷ 2 = 10\\), \\(10 × 3 = 30\\), \\(30 + 16 = 46\\)); \\(1\\) mile is \\(1.6\\) km, so A is \\(32\\) km and B is \\(48\\).",
        "remediation": "1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "tier": "H",
    "question": "Triangle: base \\(33\\) cm, height \\(8\\) cm. Equal-area parallelogram: base \\(12\\) cm. Find its height.",
    "options": [
      {
        "text": "\\(22\\) cm",
        "correct": false,
        "feedback": "Chose \\(22\\) cm. Divided the triangle's product without halving it, \\(33 × 8 = 264\\) and \\(264 ÷ 12 = 22\\) cm. The triangle's area is half of that, \\(264 ÷ 2 = 132\\) cm², and \\(132 ÷ 12 = 11\\) cm.",
        "misconceptionId": "G7-TRIHALF:d9-A"
      },
      {
        "text": "\\(11\\) cm",
        "correct": true,
        "feedback": "Correct. The triangle has \\(33 × 8 ÷ 2 = 264 ÷ 2 = 132\\) cm², so the parallelogram's height is \\(132 ÷ 12 = 11\\) cm."
      },
      {
        "text": "\\(44\\) cm",
        "correct": false,
        "feedback": "Chose \\(44\\) cm. Doubled the product instead of halving it, \\(2 × 264 = 528\\) and \\(528 ÷ 12 = 44\\) cm. The triangle's area is \\(264 ÷ 2 = 132\\) cm², and \\(132 ÷ 12 = 11\\) cm.",
        "misconceptionId": "G7-OPSWAP:d9-C"
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Gave the triangle's height as the parallelogram's height. Equal area does not mean equal height: \\(132 ÷ 12 = 11\\) cm.",
        "misconceptionId": "G7-SLANT:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers a height found by equating a triangle's area with a parallelogram's; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d9-A",
        "description": "Chose \\(22\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Divided the triangle's product without halving it, \\(33 × 8 = 264\\) and \\(264 ÷ 12 = 22\\) cm.",
        "remediation": "The triangle's area is half of that, \\(264 ÷ 2 = 132\\) cm², and \\(132 ÷ 12 = 11\\) cm."
      },
      {
        "misconceptionId": "G7-OPSWAP:d9-C",
        "description": "Chose \\(44\\) cm",
        "rootCause": "Wrong Operation Substituted — Doubled the product instead of halving it, \\(2 × 264 = 528\\) and \\(528 ÷ 12 = 44\\) cm.",
        "remediation": "The triangle's area is \\(264 ÷ 2 = 132\\) cm², and \\(132 ÷ 12 = 11\\) cm."
      },
      {
        "misconceptionId": "G7-SLANT:d9-D",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Gave the triangle's height as the parallelogram's height.",
        "remediation": "Equal area does not mean equal height: \\(132 ÷ 12 = 11\\) cm."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Volume",
    "tier": "T",
    "question": "Prism \\(8\\) cm long, on rectangular face. End: base \\(10\\) cm, height \\(12\\) cm, side \\(13\\) cm. Find volume.",
    "options": [
      {
        "text": "\\(480\\) cm³",
        "correct": true,
        "feedback": "Correct. Whichever face it lies on, the volume is the end's area times the length: \\(\\frac{1}{2} × 10 × 12 = 60\\), then \\(60 × 8 = 480\\) cm³."
      },
      {
        "text": "\\(520\\) cm³",
        "correct": false,
        "feedback": "Chose \\(520\\) cm³. Used the sloping side \\(13\\) cm as the height, \\(\\frac{1}{2} × 10 × 13 = 65\\), then \\(65 × 8 = 520\\). The height is \\(12\\) cm: \\(\\frac{1}{2} × 10 × 12 = 60\\) and \\(60 × 8 = 480\\) cm³.",
        "misconceptionId": "G7-SLANT:d10-B"
      },
      {
        "text": "\\(960\\) cm³",
        "correct": false,
        "feedback": "Chose \\(960\\) cm³. Multiplied the face it lies on, \\(10 × 8 = 80\\), by the height \\(12\\), as for a box: \\(80 × 12 = 960\\). A prism is half that box: the volume is \\(\\frac{1}{2} × 10 × 12 × 8 = 480\\) cm³.",
        "misconceptionId": "G7-VOLLAYER:d10-C"
      },
      {
        "text": "\\(68\\) cm³",
        "correct": false,
        "feedback": "Chose \\(68\\) cm³. Found the end's area, \\(\\frac{1}{2} × 10 × 12 = 60\\), and added the length, \\(60 + 8 = 68\\), rather than multiplying. The volume is \\(60 × 8 = 480\\) cm³.",
        "misconceptionId": "G7-WRONGQ:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the volume of a triangular prism; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:d10-B",
        "description": "Chose \\(520\\) cm³",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the sloping side \\(13\\) cm as the height, \\(\\frac{1}{2} × 10 × 13 = 65\\), then \\(65 × 8 = 520\\).",
        "remediation": "The height is \\(12\\) cm: \\(\\frac{1}{2} × 10 × 12 = 60\\) and \\(60 × 8 = 480\\) cm³."
      },
      {
        "misconceptionId": "G7-VOLLAYER:d10-C",
        "description": "Chose \\(960\\) cm³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the face it lies on, \\(10 × 8 = 80\\), by the height \\(12\\), as for a box: \\(80 × 12 = 960\\).",
        "remediation": "A prism is half that box: the volume is \\(\\frac{1}{2} × 10 × 12 × 8 = 480\\) cm³."
      },
      {
        "misconceptionId": "G7-WRONGQ:d10-D",
        "description": "Chose \\(68\\) cm³",
        "rootCause": "Wrong Value Reported — Found the end's area, \\(\\frac{1}{2} × 10 × 12 = 60\\), and added the length, \\(60 + 8 = 68\\), rather than multiplying.",
        "remediation": "The volume is \\(60 × 8 = 480\\) cm³."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "tier": "C",
    "question": "Meena says \\(14 × 10 + 14 × 6 = 224\\) cm². Is she right, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512.0 564.0\" width=\"512.0\" height=\"564.0\" role=\"img\" aria-label=\"A shape made of a rectangle 14 cm wide and 10 cm tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the middle of that edge. The triangle's perpendicular height is 6 cm, drawn as a dashed line from the apex with a right-angle mark. The whole shape is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A shape made of a rectangle 14 cm wide and 10 cm tall with a triangle added on its top edge. The triangle's base is the whole top edge of the rectangle, and its apex lies above the middle of that edge. The triangle's perpendicular height is 6 cm, drawn as a dashed line from the apex with a right-angle mark. The whole shape is shaded.</title>\n<path class=\"shade\" d=\"M 74.0 490.0 L 438.0 490.0 L 438.0 230.0 L 256.0 74.0 L 74.0 230.0 Z\" fill=\"#6b7280\" fill-opacity=\"0.28\" stroke=\"none\"/>\n<path class=\"outline\" d=\"M 74.0 490.0 L 438.0 490.0 L 438.0 230.0 L 256.0 74.0 L 74.0 230.0 Z\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"seam\" x1=\"74.0\" y1=\"230.0\" x2=\"438.0\" y2=\"230.0\" stroke=\"#6b7280\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n<line class=\"dim\" data-key=\"w\" x1=\"74.0\" y1=\"516.0\" x2=\"438.0\" y2=\"516.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"74.0\" y1=\"512.0\" x2=\"74.0\" y2=\"520.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"w\" x1=\"438.0\" y1=\"512.0\" x2=\"438.0\" y2=\"520.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"w\" x=\"256.0\" y=\"533.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14 cm</text>\n<line class=\"dim\" data-key=\"h\" x1=\"48.0\" y1=\"490.0\" x2=\"48.0\" y2=\"230.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"490.0\" x2=\"52.0\" y2=\"490.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<line class=\"tick\" data-key=\"h\" x1=\"44.0\" y1=\"230.0\" x2=\"52.0\" y2=\"230.0\" stroke=\"#6b7280\" stroke-width=\"1\"/>\n<text class=\"dimlabel\" data-key=\"h\" x=\"42.0\" y=\"364.0\" text-anchor=\"end\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10 cm</text>\n<line class=\"altitude\" data-key=\"height\" x1=\"256.0\" y1=\"74.0\" x2=\"256.0\" y2=\"230.0\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<path class=\"right-angle\" d=\"M 256.0 219.0 L 267.0 219.0 L 267.0 230.0\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<text class=\"altlabel\" data-key=\"height\" x=\"278.6\" y=\"155.9\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "Yes: the shape is a rectangle and a triangle added together",
        "correct": false,
        "feedback": "Chose Yes: the shape is a rectangle and a triangle added together. Accepted the working because the shape is a rectangle with a triangle on top; the pieces are right, but the triangle is half of \\(14 × 6 = 84\\), which is \\(42\\), so the area is \\(140 + 42 = 182\\).",
        "misconceptionId": "G7-ALWAYSTRUE:d11-A"
      },
      {
        "text": "No: the triangle is cut out, so the area is \\(14 × 10 − \\frac{1}{2} × 14 × 6 = 98\\) cm²",
        "correct": false,
        "feedback": "Chose No: the triangle is cut out, so the area is \\(14 × 10 − \\frac{1}{2} × 14 × 6 = 98\\) cm². Took the triangle away from the rectangle \\((140 − 42 = 98)\\) instead of adding it; the triangle sits on top of the rectangle, so the area is \\(140 + 42 = 182\\).",
        "misconceptionId": "G7-OPSWAP:d11-B"
      },
      {
        "text": "No: the triangle is not part of the area, so the area is \\(14 × 10 = 140\\) cm²",
        "correct": false,
        "feedback": "Chose No: the triangle is not part of the area, so the area is \\(14 × 10 = 140\\) cm². Found only the rectangle \\((14 × 10 = 140)\\) and left out the triangle on top; the triangle adds \\(\\frac{1}{2} × 14 × 6 = 42\\), so the area is \\(140 + 42 = 182\\).",
        "misconceptionId": "G7-INCOMPLETE:d11-C"
      },
      {
        "text": "No: the triangle needs a half, so the area is \\(14 × 10 + \\frac{1}{2} × 14 × 6 = 182\\) cm²",
        "correct": true,
        "feedback": "Correct. The rectangle is \\(14 × 10 = 140\\) cm² and the triangle is \\(14 × 6 ÷ 2 = 42\\) cm², so the area is \\(140 + 42 = 182\\) cm², not \\(224\\) cm²."
      }
    ],
    "backward": "No Stage 7 source covers the area of a shape made of a rectangle and a triangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ALWAYSTRUE:d11-A",
        "description": "Chose Yes: the shape is a rectangle and a triangle added together",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the working because the shape is a rectangle with a triangle on top; the pieces are right, but the triangle is half of \\(14 × 6 = 84\\), which is \\(42\\), so the area is \\(140 + 42 = 182\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G7-OPSWAP:d11-B",
        "description": "Chose No: the triangle is cut out, so the area is \\(14 × 10 − \\frac{1}{2} × 14 × 6 = 98\\) cm²",
        "rootCause": "Wrong Operation Substituted — Took the triangle away from the rectangle \\((140 − 42 = 98)\\) instead of adding it; the triangle sits on top of the rectangle, so the area is \\(140 + 42 = 182\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-C",
        "description": "Chose No: the triangle is not part of the area, so the area is \\(14 × 10 = 140\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the rectangle \\((14 × 10 = 140)\\) and left out the triangle on top; the triangle adds \\(\\frac{1}{2} × 14 × 6 = 42\\), so the area is \\(140 + 42 = 182\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Surface area",
    "tier": "S",
    "question": "A cube's edge \\(5\\) cm becomes \\(10\\) cm. How many times as large is its surface area?",
    "options": [
      {
        "text": "\\(2\\) times as large: \\(150\\) cm² becomes \\(300\\) cm²",
        "correct": false,
        "feedback": "Chose \\(2\\) times as large: \\(150\\) cm² becomes \\(300\\) cm². Doubled the area because the edge doubled, \\(2 × 150 = 300\\) cm²; every face has two lengths in it, so each face grows \\(2 × 2 = 4\\) times and the total is \\(4 × 150 = 600\\) cm².",
        "misconceptionId": "G7-AREAUNIT:d12-A"
      },
      {
        "text": "\\(6\\) times as large: \\(150\\) cm² becomes \\(900\\) cm²",
        "correct": false,
        "feedback": "Chose \\(6\\) times as large: \\(150\\) cm² becomes \\(900\\) cm². Multiplied by the number of faces, \\(6 × 150 = 900\\) cm²; the cube still has \\(6\\) faces, but each face is \\(4\\) times as large, so \\(4 × 150 = 600\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d12-B"
      },
      {
        "text": "\\(4\\) times as large: \\(150\\) cm² becomes \\(600\\) cm²",
        "correct": true,
        "feedback": "Correct. The new faces are \\(10 × 10 = 100\\) cm² each, so the area is \\(6 × 100 = 600\\) cm², and \\(600 ÷ 150 = 4\\) times the old \\(6 × 25 = 150\\) cm²."
      },
      {
        "text": "\\(8\\) times as large: \\(150\\) cm² becomes \\(1200\\) cm²",
        "correct": false,
        "feedback": "Chose \\(8\\) times as large: \\(150\\) cm² becomes \\(1200\\) cm². Cubed the doubling, \\(2 × 2 × 2 = 8\\), which is the change in volume; the surface area is made of faces with two lengths each, \\(2 × 2 = 4\\), so \\(4 × 150 = 600\\) cm².",
        "misconceptionId": "G7-AREAUNIT:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers how the surface area of a cube changes when its edge doubles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAUNIT:d12-A",
        "description": "Chose \\(2\\) times as large: \\(150\\) cm² becomes \\(300\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Doubled the area because the edge doubled, \\(2 × 150 = 300\\) cm²; every face has two lengths in it, so each face grows \\(2 × 2 = 4\\) times and the total is \\(4 × 150 = 600\\) cm².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d12-B",
        "description": "Chose \\(6\\) times as large: \\(150\\) cm² becomes \\(900\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Multiplied by the number of faces, \\(6 × 150 = 900\\) cm²; the cube still has \\(6\\) faces, but each face is \\(4\\) times as large, so \\(4 × 150 = 600\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-AREAUNIT:d12-D",
        "description": "Chose \\(8\\) times as large: \\(150\\) cm² becomes \\(1200\\) cm²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Cubed the doubling, \\(2 × 2 × 2 = 8\\), which is the change in volume; the surface area is made of faces with two lengths each, \\(2 × 2 = 4\\), so \\(4 × 150 = 600\\) cm².",
        "remediation": "1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "tier": "H",
    "question": "Floor \\(14\\) m by \\(10\\) m, corner \\(6\\) m by \\(4\\) m cut out. First wrong step? Step 1: Whole floor: \\(14 × 10 = 140\\) m². Step 2: Corner: \\(6 + 4 = 10\\) m². Step 3: Area left: \\(140 − 10 = 130\\) m².",
    "options": [
      {
        "text": "Step 1: Whole floor: \\(14 × 10 = 140\\) m²",
        "correct": false,
        "feedback": "Chose Step 1: Whole floor: \\(14 × 10 = 140\\) m². Doubted the product because the floor has a corner cut out; the whole \\(14\\) m by \\(10\\) m rectangle is \\(140\\) m² before anything is taken away, so Step 1 is right.",
        "misconceptionId": "G7-STEP:d13-A"
      },
      {
        "text": "Step 3: Area left: \\(140 − 10 = 130\\) m²",
        "correct": false,
        "feedback": "Chose Step 3: Area left: \\(140 − 10 = 130\\) m². Blamed the subtraction, thinking the corner should be added back \\((140 + 10 = 150)\\); a cut-out corner is taken away, so \\(140\\) minus the corner is the right operation and the fault lies earlier.",
        "misconceptionId": "G7-LINEJUDGE:d13-B"
      },
      {
        "text": "Step 2: Corner: \\(6 + 4 = 10\\) m²",
        "correct": true,
        "feedback": "Correct. The corner is a rectangle, so its area is \\(6 × 4 = 24\\) m² and not \\(6 + 4 = 10\\) m²; the area left is \\(140 − 24 = 116\\) m²."
      },
      {
        "text": "No step is wrong: the area left is \\(130\\) m²",
        "correct": false,
        "feedback": "Chose No step is wrong: the area left is \\(130\\) m². Accepted \\(6 + 4 = 10\\) m² as the corner's area because the numbers looked small; the corner is a rectangle, so its area is \\(6 × 4 = 24\\) m², and the area left is \\(140 − 24 = 116\\) m².",
        "misconceptionId": "G7-ALWAYSTRUE:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in an area or perimeter argument; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d13-A",
        "description": "Chose Step 1: Whole floor: \\(14 × 10 = 140\\) m²",
        "rootCause": "Error Location Misidentified — Doubted the product because the floor has a corner cut out; the whole \\(14\\) m by \\(10\\) m rectangle is \\(140\\) m² before anything is taken away, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:d13-B",
        "description": "Chose Step 3: Area left: \\(140 − 10 = 130\\) m²",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the subtraction, thinking the corner should be added back \\((140 + 10 = 150)\\); a cut-out corner is taken away, so \\(140\\) minus the corner is the right operation and the fault lies earlier.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:d13-D",
        "description": "Chose No step is wrong: the area left is \\(130\\) m²",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted \\(6 + 4 = 10\\) m² as the corner's area because the numbers looked small; the corner is a rectangle, so its area is \\(6 × 4 = 24\\) m², and the area left is \\(140 − 24 = 116\\) m².",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "tier": "T",
    "question": "Change \\(3\\) m² to cm². Which step is first wrong? Step 1: \\(100\\) cm = \\(1\\) m. Step 2: \\(1\\) \\(m^{2} = 100\\) cm². Step 3: \\(3 × 100 = 300\\) cm².",
    "options": [
      {
        "text": "Step 2: \\(1\\) \\(m^{2} = 100\\) cm²",
        "correct": true,
        "feedback": "Correct. A square metre is \\(100\\) cm by \\(100\\) cm, so \\(1\\) \\(m^{2} = 100 × 100 = 10000\\) cm², not \\(100\\) cm²; Step 2 is the first wrong step."
      },
      {
        "text": "Step 1: \\(100\\) cm = \\(1\\) m",
        "correct": false,
        "feedback": "Chose Step 1: \\(100\\) cm = \\(1\\) m. Read \\(100\\) cm = \\(1\\) m as a claim about areas and rejected it; it is the right length fact, so Step 1 is right.",
        "misconceptionId": "G7-STEP:d14-B"
      },
      {
        "text": "Step 3: \\(3 × 100 = 300\\) cm²",
        "correct": false,
        "feedback": "Chose Step 3: \\(3 × 100 = 300\\) cm². Rechecked \\(3 × 100 = 300\\) and rejected it; the multiplication is true as written, and the fault is the factor in Step 2, since \\(3 × 10000 = 30000\\).",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "No step is wrong: \\(3\\) \\(m^{2} = 300\\) cm²",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(3\\) \\(m^{2} = 300\\) cm². Accepted the length factor \\(100\\) as the area factor (\\(3 × 100 = 300\\) cm²); a square metre holds \\(100 × 100 = 10000\\) cm², so Step 2 is wrong.",
        "misconceptionId": "G7-STEP:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in a conversion of units; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d14-B",
        "description": "Chose Step 1: \\(100\\) cm = \\(1\\) m",
        "rootCause": "Error Location Misidentified — Read \\(100\\) cm = \\(1\\) m as a claim about areas and rejected it; it is the right length fact, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 3: \\(3 × 100 = 300\\) cm²",
        "rootCause": "Error Location Misidentified — Rechecked \\(3 × 100 = 300\\) and rejected it; the multiplication is true as written, and the fault is the factor in Step 2, since \\(3 × 10000 = 30000\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-D",
        "description": "Chose No step is wrong: \\(3\\) \\(m^{2} = 300\\) cm²",
        "rootCause": "Error Location Misidentified — Accepted the length factor \\(100\\) as the area factor (\\(3 × 100 = 300\\) cm²); a square metre holds \\(100 × 100 = 10000\\) cm², so Step 2 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "tier": "C",
    "question": "A triangle's height is half its base of \\(22\\) cm. Find its area.",
    "options": [
      {
        "text": "\\(242\\) cm²",
        "correct": false,
        "feedback": "Chose \\(242\\) cm². Multiplied the base by the height, \\(22 × 11 = 242\\) cm², and stopped. A triangle is half of that product: \\(242 ÷ 2 = 121\\) cm².",
        "misconceptionId": "G7-VOLLAYER:d15-A"
      },
      {
        "text": "\\(110\\) cm²",
        "correct": false,
        "feedback": "Chose \\(110\\) cm². Halved the base twice for the height, \\(22 ÷ 2 = 11\\) and \\(11 ÷ 2 = 5.5\\), kept \\(5\\), and multiplied \\(22 × 5 = 110\\) cm². The height is \\(11\\) cm, so the area is \\(22 × 11 ÷ 2 = 121\\) cm².",
        "misconceptionId": "G7-TRIHALF:d15-B"
      },
      {
        "text": "\\(484\\) cm²",
        "correct": false,
        "feedback": "Chose \\(484\\) cm². Used the base \\(22\\) cm as the height too, \\(22 × 22 = 484\\) cm², and did not halve. The height is \\(22 ÷ 2 = 11\\) cm and the area is \\(22 × 11 ÷ 2 = 121\\) cm².",
        "misconceptionId": "G7-SLANT:d15-C"
      },
      {
        "text": "\\(121\\) cm²",
        "correct": true,
        "feedback": "Correct. The height is \\(22 ÷ 2 = 11\\) cm, so the area is \\(22 × 11 ÷ 2 = 242 ÷ 2 = 121\\) cm²."
      }
    ],
    "backward": "No Stage 7 source covers a triangle's height given as half its base; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:d15-A",
        "description": "Chose \\(242\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Multiplied the base by the height, \\(22 × 11 = 242\\) cm², and stopped.",
        "remediation": "A triangle is half of that product: \\(242 ÷ 2 = 121\\) cm²."
      },
      {
        "misconceptionId": "G7-TRIHALF:d15-B",
        "description": "Chose \\(110\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the base twice for the height, \\(22 ÷ 2 = 11\\) and \\(11 ÷ 2 = 5.5\\), kept \\(5\\), and multiplied \\(22 × 5 = 110\\) cm².",
        "remediation": "The height is \\(11\\) cm, so the area is \\(22 × 11 ÷ 2 = 121\\) cm²."
      },
      {
        "misconceptionId": "G7-SLANT:d15-C",
        "description": "Chose \\(484\\) cm²",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the base \\(22\\) cm as the height too, \\(22 × 22 = 484\\) cm², and did not halve.",
        "remediation": "The height is \\(22 ÷ 2 = 11\\) cm and the area is \\(22 × 11 ÷ 2 = 121\\) cm²."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Volume",
    "tier": "S",
    "question": "A cube's edge is doubled. Its volume becomes how many times as large?",
    "options": [
      {
        "text": "\\(2\\) times as large",
        "correct": false,
        "feedback": "Chose \\(2\\) times as large. Doubled the volume because the edge doubled, but a volume multiplies three edges: an edge of \\(3\\) cm gives \\(27\\) cm³ and an edge of \\(6\\) cm gives \\(216\\) cm³, not \\(54\\) cm³.",
        "misconceptionId": "G7-VOLSA:d16-A"
      },
      {
        "text": "\\(8\\) times as large",
        "correct": true,
        "feedback": "Correct. Each of the three edges doubles, so the volume is \\(2 × 2 × 2 = 8\\) times as large: an edge of \\(3\\) cm gives \\(27\\) cm³, an edge of \\(6\\) cm gives \\(216\\) cm³, and \\(27 × 8 = 216\\)."
      },
      {
        "text": "\\(4\\) times as large",
        "correct": false,
        "feedback": "Chose \\(4\\) times as large. Multiplied the factor twice, \\(2 × 2 = 4\\), which is how much a face grows; a volume has three edges. An edge of \\(3\\) cm gives \\(27\\) cm³ and \\(6\\) cm gives \\(216\\) cm³, not \\(108\\) cm³.",
        "misconceptionId": "G7-SOLIDPARTS:d16-C"
      },
      {
        "text": "\\(6\\) times as large",
        "correct": false,
        "feedback": "Chose \\(6\\) times as large. Added the factor three times, \\(2 + 2 + 2 = 6\\), instead of multiplying it. An edge of \\(3\\) cm gives \\(27\\) cm³ and \\(6\\) cm gives \\(216\\) cm³, and \\(27 × 6 = 162\\) is too small.",
        "misconceptionId": "G7-OPSWAP:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers how the volume of a cube changes with its edge; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLSA:d16-A",
        "description": "Chose \\(2\\) times as large",
        "rootCause": "Volume and Surface Area Confused — Doubled the volume because the edge doubled, but a volume multiplies three edges: an edge of \\(3\\) cm gives \\(27\\) cm³ and an edge of \\(6\\) cm gives \\(216\\) cm³, not \\(54\\) cm³.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:d16-C",
        "description": "Chose \\(4\\) times as large",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Multiplied the factor twice, \\(2 × 2 = 4\\), which is how much a face grows; a volume has three edges.",
        "remediation": "An edge of \\(3\\) cm gives \\(27\\) cm³ and \\(6\\) cm gives \\(216\\) cm³, not \\(108\\) cm³."
      },
      {
        "misconceptionId": "G7-OPSWAP:d16-D",
        "description": "Chose \\(6\\) times as large",
        "rootCause": "Wrong Operation Substituted — Added the factor three times, \\(2 + 2 + 2 = 6\\), instead of multiplying it.",
        "remediation": "An edge of \\(3\\) cm gives \\(27\\) cm³ and \\(6\\) cm gives \\(216\\) cm³, and \\(27 × 6 = 162\\) is too small."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "tier": "H",
    "question": "Trapezium: parallel sides \\(8\\) cm, \\(20\\) cm; \\(h = 9\\) cm; slant side \\(15\\) cm. First wrong step? Step 1: Add the parallel sides: \\(8 + 20 = 28\\). Step 2: Multiply by the slant side: \\(28 × 15 = 420\\). Step 3: Halve it: \\(420 ÷ 2 = 210\\) cm².",
    "options": [
      {
        "text": "Step 2: multiply by the slant side, \\(28 × 15 = 420\\)",
        "correct": true,
        "feedback": "Correct. The height is the perpendicular \\(9\\) cm, not the slant side \\(15\\) cm, so Step 2 should be \\(28 × 9 = 252\\) and the area \\(252 ÷ 2 = 126\\) cm²."
      },
      {
        "text": "Step 1: add the parallel sides, \\(8 + 20 = 28\\)",
        "correct": false,
        "feedback": "Chose Step 1: add the parallel sides, \\(8 + 20 = 28\\). Thought the parallel sides should be multiplied rather than added; the sum \\(8 + 20 = 28\\) is right, and the slip comes in the next line.",
        "misconceptionId": "G7-WRONGQ:d17-B"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Trusted every line because each calculation is true as arithmetic; but Step 2 multiplies by the slant side \\(15\\) cm, and the height is the perpendicular \\(9\\) cm, so the area is \\(28 × 9 ÷ 2 = 126\\) cm².",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "Step 3: halve it, \\(420 ÷ 2 = 210\\) cm²",
        "correct": false,
        "feedback": "Chose Step 3: halve it, \\(420 ÷ 2 = 210\\) cm². Blamed the last line because \\(210\\) looks too large; halving \\(420\\) is right, and the slip is earlier: \\(28 × 9 = 252\\) and \\(252 ÷ 2 = 126\\).",
        "misconceptionId": "G7-LINEJUDGE:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in the area of a trapezium; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d17-B",
        "description": "Chose Step 1: add the parallel sides, \\(8 + 20 = 28\\)",
        "rootCause": "Wrong Value Reported — Thought the parallel sides should be multiplied rather than added; the sum \\(8 + 20 = 28\\) is right, and the slip comes in the next line.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Trusted every line because each calculation is true as arithmetic; but Step 2 multiplies by the slant side \\(15\\) cm, and the height is the perpendicular \\(9\\) cm, so the area is \\(28 × 9 ÷ 2 = 126\\) cm².",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:d17-D",
        "description": "Chose Step 3: halve it, \\(420 ÷ 2 = 210\\) cm²",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the last line because \\(210\\) looks too large; halving \\(420\\) is right, and the slip is earlier: \\(28 × 9 = 252\\) and \\(252 ÷ 2 = 126\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Surface area",
    "tier": "H",
    "question": "A \\(5\\) cm cube is centred on an \\(8\\) cm cube's face. Find the whole outside area.",
    "options": [
      {
        "text": "\\(434\\) cm²",
        "correct": false,
        "feedback": "Chose \\(434\\) cm². Took the hidden \\(50\\) cm² off twice, \\(534 − 50 − 50 = 434\\) cm²; the touching faces are removed once, so \\(534 − 50 = 484\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d18-A"
      },
      {
        "text": "\\(509\\) cm²",
        "correct": false,
        "feedback": "Chose \\(509\\) cm². Took off the touching \\(25\\) cm² once, \\(534 − 25 = 509\\) cm²; two faces touch, the top of the big cube and the bottom of the small one, so \\(534 − 50 = 484\\) cm².",
        "misconceptionId": "G7-FACECOUNT:d18-B"
      },
      {
        "text": "\\(484\\) cm²",
        "correct": true,
        "feedback": "Correct. The cubes have \\(6 × 64 = 384\\) cm² and \\(6 × 25 = 150\\) cm²; the top of the big cube and the bottom of the small cube touch and are hidden, \\(25 + 25 = 50\\), so \\(384 + 150 − 50 = 484\\) cm²."
      },
      {
        "text": "\\(534\\) cm²",
        "correct": false,
        "feedback": "Chose \\(534\\) cm². Added the two cubes' surface areas, \\(6 × 64 + 6 × 25 = 384 + 150 = 534\\) cm², without taking off the faces that now touch; the two hidden faces are \\(25 + 25 = 50\\), so \\(534 − 50 = 484\\) cm².",
        "misconceptionId": "G7-VOLSA:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the surface area of two cubes stacked together; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:d18-A",
        "description": "Chose \\(434\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the hidden \\(50\\) cm² off twice, \\(534 − 50 − 50 = 434\\) cm²; the touching faces are removed once, so \\(534 − 50 = 484\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d18-B",
        "description": "Chose \\(509\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took off the touching \\(25\\) cm² once, \\(534 − 25 = 509\\) cm²; two faces touch, the top of the big cube and the bottom of the small one, so \\(534 − 50 = 484\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-VOLSA:d18-D",
        "description": "Chose \\(534\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Added the two cubes' surface areas, \\(6 × 64 + 6 × 25 = 384 + 150 = 534\\) cm², without taking off the faces that now touch; the two hidden faces are \\(25 + 25 = 50\\), so \\(534 − 50 = 484\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "tier": "H",
    "question": "Same base \\(14\\) m, same parallels: parallelogram exceeds triangle by \\(112\\) m². Find distance between parallels.",
    "options": [
      {
        "text": "\\(8\\) m",
        "correct": false,
        "feedback": "Chose \\(8\\) m. Took \\(112\\) m² as the parallelogram's area and divided by the base, \\(112 ÷ 14 = 8\\) m. The difference is the triangle's area, which is half of base times distance, so \\(2 × 112 ÷ 14 = 16\\) m.",
        "misconceptionId": "G7-PERIMEXPR:d19-A"
      },
      {
        "text": "\\(7\\) m",
        "correct": false,
        "feedback": "Chose \\(7\\) m. Halved the base, \\(14 ÷ 2 = 7\\) m, and gave it as the distance. The distance comes from the areas: \\(2 × 112 ÷ 14 = 16\\) m.",
        "misconceptionId": "G7-TRIHALF:d19-B"
      },
      {
        "text": "\\(32\\) m",
        "correct": false,
        "feedback": "Chose \\(32\\) m. Doubled twice, \\(4 × 112 ÷ 14 = 32\\) m, as if the difference were a quarter of the parallelogram. The difference is the triangle's whole area, so double once: \\(2 × 112 ÷ 14 = 16\\) m.",
        "misconceptionId": "G7-BASEHEIGHT:d19-C"
      },
      {
        "text": "\\(16\\) m",
        "correct": true,
        "feedback": "Correct. The parallelogram is twice the triangle, so the difference equals the triangle's area, \\(112\\) m². The distance is \\(2 × 112 ÷ 14 = 224 ÷ 14 = 16\\) m."
      }
    ],
    "backward": "No Stage 7 source covers the distance between parallels found from the difference of two areas on one base; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:d19-A",
        "description": "Chose \\(8\\) m",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took \\(112\\) m² as the parallelogram's area and divided by the base, \\(112 ÷ 14 = 8\\) m.",
        "remediation": "The difference is the triangle's area, which is half of base times distance, so \\(2 × 112 ÷ 14 = 16\\) m."
      },
      {
        "misconceptionId": "G7-TRIHALF:d19-B",
        "description": "Chose \\(7\\) m",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the base, \\(14 ÷ 2 = 7\\) m, and gave it as the distance.",
        "remediation": "The distance comes from the areas: \\(2 × 112 ÷ 14 = 16\\) m."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:d19-C",
        "description": "Chose \\(32\\) m",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Doubled twice, \\(4 × 112 ÷ 14 = 32\\) m, as if the difference were a quarter of the parallelogram.",
        "remediation": "The difference is the triangle's whole area, so double once: \\(2 × 112 ÷ 14 = 16\\) m."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Volume",
    "tier": "H",
    "question": "Cubes of edge \\(3\\) cm and \\(2\\) cm are cut from two corners. Find the volume left.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 381.525 291.01\" width=\"381.525\" height=\"291.01\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 10 cm. The bottom edge of the right-hand face is labelled 6 cm. The vertical edge on the right of the picture is labelled 5 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 10 cm. The bottom edge of the right-hand face is labelled 6 cm. The vertical edge on the right of the picture is labelled 5 cm.</title>\n<line class=\"edge-hidden\" x1=\"117\" y1=\"146.099\" x2=\"281.545\" y2=\"186.248\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"117\" y1=\"146.099\" x2=\"60\" y2=\"187.823\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"117\" y1=\"146.099\" x2=\"117\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"281.545\" y1=\"186.248\" x2=\"224.545\" y2=\"227.972\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"281.545\" y1=\"186.248\" x2=\"281.545\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"227.972\" x2=\"60\" y2=\"187.823\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"227.972\" x2=\"224.545\" y2=\"141.873\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"187.823\" x2=\"60\" y2=\"101.724\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"117\" y1=\"60\" x2=\"281.545\" y2=\"100.149\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"117\" y1=\"60\" x2=\"60\" y2=\"101.724\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"281.545\" y1=\"100.149\" x2=\"224.545\" y2=\"141.873\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"141.873\" x2=\"60\" y2=\"101.724\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"137.975\" y=\"225.51\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"dim-label\" x=\"265.97\" y=\"224.767\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"dim-label\" x=\"305.535\" y=\"143.198\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">5 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(273\\) cm³",
        "correct": false,
        "feedback": "Chose \\(273\\) cm³. Took away only the larger cube, \\(300 − 27 = 273\\), and forgot the \\(2\\) cm cube. Take both away: \\(300 − 27 − 8 = 265\\) cm³.",
        "misconceptionId": "G7-COMPOUND:d20-A"
      },
      {
        "text": "\\(265\\) cm³",
        "correct": true,
        "feedback": "Correct. The cuboid holds \\(10 × 6 × 5 = 300\\) cm³, the cubes remove \\(3 × 3 × 3 = 27\\) and \\(2 × 2 × 2 = 8\\), so \\(300 − 27 − 8 = 265\\) cm³."
      },
      {
        "text": "\\(287\\) cm³",
        "correct": false,
        "feedback": "Chose \\(287\\) cm³. Subtracted the squares of the edges, \\(300 − 9 − 4 = 287\\), which are face areas, not volumes. The cubes hold \\(3 × 3 × 3 = 27\\) and \\(2 × 2 × 2 = 8\\), so \\(300 − 27 − 8 = 265\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:d20-C"
      },
      {
        "text": "\\(175\\) cm³",
        "correct": false,
        "feedback": "Chose \\(175\\) cm³. Added the edges to make one cube of edge \\(5\\) cm and took away \\(5 × 5 × 5 = 125\\), so \\(300 − 125 = 175\\). The cubes stay separate: \\(27 + 8 = 35\\) is removed, and \\(300 − 35 = 265\\) cm³.",
        "misconceptionId": "G7-SOLIDPARTS:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers the volume of a compound solid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPOUND:d20-A",
        "description": "Chose \\(273\\) cm³",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away only the larger cube, \\(300 − 27 = 273\\), and forgot the \\(2\\) cm cube.",
        "remediation": "Take both away: \\(300 − 27 − 8 = 265\\) cm³."
      },
      {
        "misconceptionId": "G7-AREAPERIM:d20-C",
        "description": "Chose \\(287\\) cm³",
        "rootCause": "Area and Perimeter Confused — Subtracted the squares of the edges, \\(300 − 9 − 4 = 287\\), which are face areas, not volumes.",
        "remediation": "The cubes hold \\(3 × 3 × 3 = 27\\) and \\(2 × 2 × 2 = 8\\), so \\(300 − 27 − 8 = 265\\) cm³."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:d20-D",
        "description": "Chose \\(175\\) cm³",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Added the edges to make one cube of edge \\(5\\) cm and took away \\(5 × 5 × 5 = 125\\), so \\(300 − 125 = 175\\).",
        "remediation": "The cubes stay separate: \\(27 + 8 = 35\\) is removed, and \\(300 − 35 = 265\\) cm³."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Trapezium and compound areas",
    "question": "A plot has parallel sides \\(12\\) m, \\(18\\) m; \\(h = 4\\) m; slant side \\(5\\) m. First wrong step? Step 1: Subtract the parallel sides: \\(18 − 12 = 6\\). Step 2: Multiply by the height: \\(6 × 4 = 24\\). Step 3: Halve it: \\(24 ÷ 2 = 12\\) m².",
    "options": [
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Took the difference \\(6\\) as the base because the longer side overhangs by \\(6\\); the average of the parallel sides is needed, so \\(30 × 4 ÷ 2 = 60\\) m².",
        "misconceptionId": "G7-PERIMEXPR:r1-A"
      },
      {
        "text": "Step 2: multiply by the height, \\(6 × 4 = 24\\)",
        "correct": false,
        "feedback": "Chose Step 2: multiply by the height, \\(6 × 4 = 24\\). Blamed the product because \\(24\\) looks too small for a plot; \\(6 × 4 = 24\\) is true, and the slip is Step 1: the sum \\(12 + 18 = 30\\) gives \\(30 × 4 = 120\\), then \\(60\\).",
        "misconceptionId": "G7-STEP:r1-B"
      },
      {
        "text": "Step 1: subtract the parallel sides, \\(18 − 12 = 6\\)",
        "correct": true,
        "feedback": "Correct. The area needs the sum of the parallel sides, \\(12 + 18 = 30\\), not their difference; then \\(30 × 4 = 120\\) and \\(120 ÷ 2 = 60\\) m²."
      },
      {
        "text": "Step 3: halve it, \\(24 ÷ 2 = 12\\) m²",
        "correct": false,
        "feedback": "Chose Step 3: halve it, \\(24 ÷ 2 = 12\\) m². Thought a half belongs only to a triangle, so the halving seemed wrong; a trapezium also needs it, and the slip is Step 1: \\(30 × 4 = 120\\), \\(120 ÷ 2 = 60\\).",
        "misconceptionId": "G7-STEP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in the area of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:r1-A",
        "description": "Chose No step is wrong",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took the difference \\(6\\) as the base because the longer side overhangs by \\(6\\); the average of the parallel sides is needed, so \\(30 × 4 ÷ 2 = 60\\) m².",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G7-STEP:r1-B",
        "description": "Chose Step 2: multiply by the height, \\(6 × 4 = 24\\)",
        "rootCause": "Error Location Misidentified — Blamed the product because \\(24\\) looks too small for a plot; \\(6 × 4 = 24\\) is true, and the slip is Step 1: the sum \\(12 + 18 = 30\\) gives \\(30 × 4 = 120\\), then \\(60\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r1-D",
        "description": "Chose Step 3: halve it, \\(24 ÷ 2 = 12\\) m²",
        "rootCause": "Error Location Misidentified — Thought a half belongs only to a triangle, so the halving seemed wrong; a trapezium also needs it, and the slip is Step 1: \\(30 × 4 = 120\\), \\(120 ÷ 2 = 60\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "Ravi glues a \\(3\\) cm cube on the middle of the \\(8\\) cm by \\(6\\) cm top of a \\(4\\) cm high block. Find the whole outside area.",
    "options": [
      {
        "text": "\\(235\\) cm²",
        "correct": false,
        "feedback": "Chose \\(235\\) cm². Left out the cube's top, \\(208 − 9 + 4 × 9 = 235\\) cm²; the cube's top is on show too, \\(9\\) cm², so \\(208 − 9 + 5 × 9 = 244\\) cm².",
        "misconceptionId": "G7-INCOMPLETE:r2-A"
      },
      {
        "text": "\\(280\\) cm²",
        "correct": false,
        "feedback": "Chose \\(280\\) cm². Added the touching faces instead of removing them, \\(208 + 54 + 18 = 280\\) cm²; they are hidden and not part of the outside, so \\(208 + 54 − 18 = 244\\) cm².",
        "misconceptionId": "G7-FACECOUNT:r2-B"
      },
      {
        "text": "\\(262\\) cm²",
        "correct": false,
        "feedback": "Chose \\(262\\) cm². Added the block's and the cube's surface areas, \\(208 + 54 = 262\\) cm², without taking off the faces that now touch; the two hidden faces are \\(9 + 9 = 18\\), so \\(262 − 18 = 244\\) cm².",
        "misconceptionId": "G7-VOLSA:r2-C"
      },
      {
        "text": "\\(244\\) cm²",
        "correct": true,
        "feedback": "Correct. The block has \\(2 × (48 + 32 + 24) = 208\\) cm² and the cube \\(6 × 9 = 54\\) cm²; the two touching faces are hidden, \\(9 + 9 = 18\\), so \\(208 + 54 − 18 = 244\\) cm²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the surface area of two cubes stacked together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r2-A",
        "description": "Chose \\(235\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the cube's top, \\(208 − 9 + 4 × 9 = 235\\) cm²; the cube's top is on show too, \\(9\\) cm², so \\(208 − 9 + 5 × 9 = 244\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r2-B",
        "description": "Chose \\(280\\) cm²",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Added the touching faces instead of removing them, \\(208 + 54 + 18 = 280\\) cm²; they are hidden and not part of the outside, so \\(208 + 54 − 18 = 244\\) cm².",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-VOLSA:r2-C",
        "description": "Chose \\(262\\) cm²",
        "rootCause": "Volume and Surface Area Confused — Added the block's and the cube's surface areas, \\(208 + 54 = 262\\) cm², without taking off the faces that now touch; the two hidden faces are \\(9 + 9 = 18\\), so \\(262 − 18 = 244\\) cm².",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "A parallelogram bed and a triangular bed share a \\(12\\) m base and parallels. Their areas add to \\(648\\) m². Find the distance between the parallels.",
    "options": [
      {
        "text": "\\(36\\) m",
        "correct": true,
        "feedback": "Correct. The triangle is half the parallelogram, so the total is \\(3\\) halves of it: the triangle is \\(648 ÷ 3 = 216\\) m² and the parallelogram is \\(2 × 216 = 432\\) m². The distance is \\(432 ÷ 12 = 36\\) m."
      },
      {
        "text": "\\(27\\) m",
        "correct": false,
        "feedback": "Chose \\(27\\) m. Took the triangle as a second parallelogram, so one bed is \\(648 ÷ 2 = 324\\) m² and \\(324 ÷ 12 = 27\\) m. The triangle is only half the parallelogram: the parallelogram is \\(432\\) m² and \\(432 ÷ 12 = 36\\) m.",
        "misconceptionId": "G7-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(54\\) m",
        "correct": false,
        "feedback": "Chose \\(54\\) m. Took \\(648\\) m² as the parallelogram's area alone and divided by the base, \\(648 ÷ 12 = 54\\) m. The triangle is inside the total, so the triangle is \\(648 ÷ 3 = 216\\) m², the parallelogram \\(2 × 216 = 432\\) m², and \\(432 ÷ 12 = 36\\) m.",
        "misconceptionId": "G7-PERIMEXPR:r3-C"
      },
      {
        "text": "\\(18\\) m",
        "correct": false,
        "feedback": "Chose \\(18\\) m. Found the triangle as a third of the total, \\(648 ÷ 3 = 216\\) m², but divided it by the base without doubling, \\(216 ÷ 12 = 18\\) m. The parallelogram is twice the triangle, \\(2 × 216 = 432\\) m², and \\(432 ÷ 12 = 36\\) m.",
        "misconceptionId": "G7-VOLLAYER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the distance between parallels found from the sum of two areas on one base.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r3-B",
        "description": "Chose \\(27\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the triangle as a second parallelogram, so one bed is \\(648 ÷ 2 = 324\\) m² and \\(324 ÷ 12 = 27\\) m.",
        "remediation": "The triangle is only half the parallelogram: the parallelogram is \\(432\\) m² and \\(432 ÷ 12 = 36\\) m."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:r3-C",
        "description": "Chose \\(54\\) m",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took \\(648\\) m² as the parallelogram's area alone and divided by the base, \\(648 ÷ 12 = 54\\) m.",
        "remediation": "The triangle is inside the total, so the triangle is \\(648 ÷ 3 = 216\\) m², the parallelogram \\(2 × 216 = 432\\) m², and \\(432 ÷ 12 = 36\\) m."
      },
      {
        "misconceptionId": "G7-VOLLAYER:r3-D",
        "description": "Chose \\(18\\) m",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Found the triangle as a third of the total, \\(648 ÷ 3 = 216\\) m², but divided it by the base without doubling, \\(216 ÷ 12 = 18\\) m.",
        "remediation": "The parallelogram is twice the triangle, \\(2 × 216 = 432\\) m², and \\(432 ÷ 12 = 36\\) m."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "Parallelogram ABCD: \\(AB = 16\\) cm, \\(AD = 6\\) cm, height \\(5\\) cm. Which step is first wrong? Step 1: \\(b = 16\\) cm, \\(h = 5\\) cm. Step 2: \\(16 × 5 = 80\\) cm². Step 3: Halve it: \\(80 ÷ 2 = 40\\) cm².",
    "options": [
      {
        "text": "Step 1: \\(b = 16\\) cm, \\(h = 5\\) cm",
        "correct": false,
        "feedback": "Chose Step 1: \\(b = 16\\) cm, \\(h = 5\\) cm. Doubted the base because \\(16\\) cm looked too long beside the height \\(5\\) cm. A base can be longer than the height, so Step 1 is right, and the fault is the halving in Step 3: \\(16 × 5 = 80\\) cm².",
        "misconceptionId": "G7-LINEJUDGE:r4-A"
      },
      {
        "text": "Step 3: Halve it: \\(80 ÷ 2 = 40\\) cm²",
        "correct": true,
        "feedback": "Correct. Step 3 halves the product, which is the rule for a triangle. A parallelogram is the full base times height, so the area is \\(16 × 5 = 80\\) cm²."
      },
      {
        "text": "Step 2: \\(16 × 5 = 80\\) cm²",
        "correct": false,
        "feedback": "Chose Step 2: \\(16 × 5 = 80\\) cm². Blamed the product because \\(80\\) looked too big beside the sides \\(16\\) cm and \\(6\\) cm. But \\(16 × 5 = 80\\) is true arithmetic; the fault is the halving in Step 3.",
        "misconceptionId": "G7-LINEJUDGE:r4-C"
      },
      {
        "text": "No step is wrong: \\(80 ÷ 2 = 40\\) cm²",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(80 ÷ 2 = 40\\) cm². Accepted the halving because the arithmetic \\(80 ÷ 2 = 40\\) is true. A parallelogram is not halved, so the area is \\(80\\) cm² and Step 3 is wrong.",
        "misconceptionId": "G7-ALWAYSTRUE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking written working on a parallelogram's area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEJUDGE:r4-A",
        "description": "Chose Step 1: \\(b = 16\\) cm, \\(h = 5\\) cm",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the base because \\(16\\) cm looked too long beside the height \\(5\\) cm.",
        "remediation": "A base can be longer than the height, so Step 1 is right, and the fault is the halving in Step 3: \\(16 × 5 = 80\\) cm²."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:r4-C",
        "description": "Chose Step 2: \\(16 × 5 = 80\\) cm²",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the product because \\(80\\) looked too big beside the sides \\(16\\) cm and \\(6\\) cm.",
        "remediation": "But \\(16 × 5 = 80\\) is true arithmetic; the fault is the halving in Step 3."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:r4-D",
        "description": "Chose No step is wrong: \\(80 ÷ 2 = 40\\) cm²",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the halving because the arithmetic \\(80 ÷ 2 = 40\\) is true.",
        "remediation": "A parallelogram is not halved, so the area is \\(80\\) cm² and Step 3 is wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Which step is first wrong in finding the volume of a triangular tent? Step 1: The end has base \\(18\\) m, height \\(12\\) m and sloping sides \\(15\\) m. Step 2: The end's area is \\(\\frac{1}{2} × 18 × 15 = 135\\) m². Step 3: The tent is \\(7\\) m long, so the volume is \\(135 × 7\\). Step 4: So the volume is \\(945\\) m³.",
    "options": [
      {
        "text": "Step 4: So the volume is \\(945\\) m³",
        "correct": false,
        "feedback": "Chose Step 4: So the volume is \\(945\\) m³. Compared \\(945\\) with the end's area \\(135\\) and thought multiplying by \\(7\\) should give less; but \\(135 × 7 = 945\\) is right, so the fault comes earlier.",
        "misconceptionId": "G7-VOLLAYER:r5-A"
      },
      {
        "text": "Step 1: The end has base \\(18\\) m, height \\(12\\) m and sloping sides \\(15\\) m",
        "correct": false,
        "feedback": "Chose Step 1: The end has base \\(18\\) m, height \\(12\\) m and sloping sides \\(15\\) m. Doubted that the height \\(12\\) m is shorter than the sloping side \\(15\\) m; but a height is perpendicular, so it is shorter than a slant, and the fault comes later.",
        "misconceptionId": "G7-LINEJUDGE:r5-B"
      },
      {
        "text": "Step 3: The tent is \\(7\\) m long, so the volume is \\(135 × 7\\)",
        "correct": false,
        "feedback": "Chose Step 3: The tent is \\(7\\) m long, so the volume is \\(135 × 7\\). Thought the length \\(7\\) m should be added to the area, \\(135 + 7\\); but the volume is the end's area times the length, so \\(135 × 7\\) is the right operation and the fault comes earlier.",
        "misconceptionId": "G7-VOLSA:r5-C"
      },
      {
        "text": "Step 2: The end's area is \\(\\frac{1}{2} × 18 × 15 = 135\\) m²",
        "correct": true,
        "feedback": "Correct. The height of the end is \\(12\\) m, not the sloping side \\(15\\) m, so the area is \\(\\frac{1}{2} × 18 × 12 = 108\\) m², not \\(\\frac{1}{2} × 18 × 15 = 135\\) m², and step two is the first wrong step; then \\(108 × 7 = 756\\) m³."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a volume.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:r5-A",
        "description": "Chose Step 4: So the volume is \\(945\\) m³",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Compared \\(945\\) with the end's area \\(135\\) and thought multiplying by \\(7\\) should give less; but \\(135 × 7 = 945\\) is right, so the fault comes earlier.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:r5-B",
        "description": "Chose Step 1: The end has base \\(18\\) m, height \\(12\\) m and sloping sides \\(15\\) m",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted that the height \\(12\\) m is shorter than the sloping side \\(15\\) m; but a height is perpendicular, so it is shorter than a slant, and the fault comes later.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-VOLSA:r5-C",
        "description": "Chose Step 3: The tent is \\(7\\) m long, so the volume is \\(135 × 7\\)",
        "rootCause": "Volume and Surface Area Confused — Thought the length \\(7\\) m should be added to the area, \\(135 + 7\\); but the volume is the end's area times the length, so \\(135 × 7\\) is the right operation and the fault comes earlier.",
        "remediation": "Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Surface area",
    "question": "The slant height of each triangular face is \\(5\\) cm. Which step is first wrong? Step 1: Each triangle: \\(\\frac{1}{2} × 6 × 5 = 15\\) cm². Step 2: The four triangles: \\(4 × 15 = 60\\) cm². Step 3: Total surface area: \\(60\\) cm².<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 379.545 291.714\" width=\"379.545\" height=\"291.714\" role=\"img\" aria-label=\"A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 6 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed. The bottom edge of the left-hand face is labelled 6 cm.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"119.955\" x2=\"319.545\" y2=\"160.104\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"119.955\" x2=\"60\" y2=\"189.494\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"119.955\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"160.104\" x2=\"224.545\" y2=\"229.643\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"160.104\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"229.643\" x2=\"60\" y2=\"189.494\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"229.643\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"189.494\" x2=\"189.772\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"dim-label\" x=\"138.211\" y=\"226.214\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 1: Each triangle: \\(\\frac{1}{2} × 6 × 5 = 15\\) cm²",
        "correct": false,
        "feedback": "Chose Step 1: Each triangle: \\(\\frac{1}{2} × 6 × 5 = 15\\) cm². Doubted the slant height \\(5\\) cm as the triangle's height and wanted the height of the pyramid; the slant height is the height of each sloping face, so \\(\\frac{1}{2} × 6 × 5 = 15\\) cm² is right.",
        "misconceptionId": "G7-LINEJUDGE:r6-A"
      },
      {
        "text": "Step 3: Total surface area: \\(60\\) cm²",
        "correct": true,
        "feedback": "Correct. A square pyramid has a base as well as four triangles, so Step 3 should add the base \\(6 × 6 = 36\\) cm² and give \\(36 + 60 = 96\\) cm², not \\(60\\) cm²."
      },
      {
        "text": "Step 2: The four triangles: \\(4 × 15 = 60\\) cm²",
        "correct": false,
        "feedback": "Chose Step 2: The four triangles: \\(4 × 15 = 60\\) cm². Thought a square pyramid has more than four sloping faces; it has four triangles, so \\(4 × 15 = 60\\) cm² is right.",
        "misconceptionId": "G7-TRIHALF:r6-C"
      },
      {
        "text": "No step is wrong: the total surface area is \\(60\\) cm²",
        "correct": false,
        "feedback": "Chose No step is wrong: the total surface area is \\(60\\) cm². Trusted the total because the first two steps are right; the square base, \\(6 × 6 = 36\\) cm², has not been added, so the total is \\(36 + 60 = 96\\) cm².",
        "misconceptionId": "G7-ALWAYSTRUE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a surface-area working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEJUDGE:r6-A",
        "description": "Chose Step 1: Each triangle: \\(\\frac{1}{2} × 6 × 5 = 15\\) cm²",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the slant height \\(5\\) cm as the triangle's height and wanted the height of the pyramid; the slant height is the height of each sloping face, so \\(\\frac{1}{2} × 6 × 5 = 15\\) cm² is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-TRIHALF:r6-C",
        "description": "Chose Step 2: The four triangles: \\(4 × 15 = 60\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Thought a square pyramid has more than four sloping faces; it has four triangles, so \\(4 × 15 = 60\\) cm² is right.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:r6-D",
        "description": "Chose No step is wrong: the total surface area is \\(60\\) cm²",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted the total because the first two steps are right; the square base, \\(6 × 6 = 36\\) cm², has not been added, so the total is \\(36 + 60 = 96\\) cm².",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Triangles, parallelograms and rhombi",
    "question": "A triangular flag has base \\(24\\) cm, height \\(14\\) cm. A banner, a parallelogram of equal area, has base \\(8\\) cm, slant side \\(29\\) cm. Find the banner's height.",
    "options": [
      {
        "text": "\\(21\\) cm",
        "correct": true,
        "feedback": "Correct. The flag has \\(24 × 14 ÷ 2 = 336 ÷ 2 = 168\\) cm², so the banner's height is \\(168 ÷ 8 = 21\\) cm; the slant side \\(29\\) cm is not used."
      },
      {
        "text": "\\(29\\) cm",
        "correct": false,
        "feedback": "Chose \\(29\\) cm. Gave the slant side as the banner's height. The slant side is not perpendicular to the base; the height comes from the area, \\(168 ÷ 8 = 21\\) cm, where the flag is \\(24 × 14 ÷ 2 = 168\\) cm².",
        "misconceptionId": "G7-SLANT:r7-B"
      },
      {
        "text": "\\(42\\) cm",
        "correct": false,
        "feedback": "Chose \\(42\\) cm. Used the flag's full product \\(24 × 14 = 336\\) cm² as its area, then \\(336 ÷ 8 = 42\\) cm. The flag fills only half of that, \\(336 ÷ 2 = 168\\) cm², and \\(168 ÷ 8 = 21\\) cm.",
        "misconceptionId": "G7-TRIHALF:r7-C"
      },
      {
        "text": "\\(7\\) cm",
        "correct": false,
        "feedback": "Chose \\(7\\) cm. Divided the area by the flag's base instead of the banner's, \\(168 ÷ 24 = 7\\) cm. The banner's height uses the banner's own base \\(8\\) cm: \\(168 ÷ 8 = 21\\) cm.",
        "misconceptionId": "G7-BASEHEIGHT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a height found by equating a triangle's area with a parallelogram's.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:r7-B",
        "description": "Chose \\(29\\) cm",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Gave the slant side as the banner's height.",
        "remediation": "The slant side is not perpendicular to the base; the height comes from the area, \\(168 ÷ 8 = 21\\) cm, where the flag is \\(24 × 14 ÷ 2 = 168\\) cm²."
      },
      {
        "misconceptionId": "G7-TRIHALF:r7-C",
        "description": "Chose \\(42\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Used the flag's full product \\(24 × 14 = 336\\) cm² as its area, then \\(336 ÷ 8 = 42\\) cm.",
        "remediation": "The flag fills only half of that, \\(336 ÷ 2 = 168\\) cm², and \\(168 ÷ 8 = 21\\) cm."
      },
      {
        "misconceptionId": "G7-BASEHEIGHT:r7-D",
        "description": "Chose \\(7\\) cm",
        "rootCause": "Wrong Base or Height Chosen (Area of a Triangle or Parallelogram) — Divided the area by the flag's base instead of the banner's, \\(168 ÷ 24 = 7\\) cm.",
        "remediation": "The banner's height uses the banner's own base \\(8\\) cm: \\(168 ÷ 8 = 21\\) cm."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Volume",
    "question": "Wedge on its triangle end, \\(9\\) cm tall: base \\(12\\) cm, height \\(8\\) cm, side \\(10\\) cm. Find volume.",
    "options": [
      {
        "text": "\\(540\\) cm³",
        "correct": false,
        "feedback": "Chose \\(540\\) cm³. Used the sloping side \\(10\\) cm as the height, \\(\\frac{1}{2} × 12 × 10 = 60\\), then \\(60 × 9 = 540\\). The height is \\(8\\) cm: \\(\\frac{1}{2} × 12 × 8 = 48\\) and \\(48 × 9 = 432\\) cm³.",
        "misconceptionId": "G7-SLANT:r8-A"
      },
      {
        "text": "\\(288\\) cm³",
        "correct": false,
        "feedback": "Chose \\(288\\) cm³. Multiplied the distance round the end by the \\(9\\) cm it stands, \\((10 + 12 + 10) × 9 = 288\\), which is the area of the three rectangular faces. The volume is the end's area times the length: \\(48 × 9 = 432\\) cm³.",
        "misconceptionId": "G7-AREAPERIM:r8-B"
      },
      {
        "text": "\\(432\\) cm³",
        "correct": true,
        "feedback": "Correct. Whichever face it stands on, the volume is the end's area times the length: \\(\\frac{1}{2} × 12 × 8 = 48\\), then \\(48 × 9 = 432\\) cm³."
      },
      {
        "text": "\\(576\\) cm³",
        "correct": false,
        "feedback": "Chose \\(576\\) cm³. Took the \\(12\\) cm base of the triangle as the length of the prism, \\(48 × 12 = 576\\), but the length is the \\(9\\) cm it stands. Multiply the end's area by it: \\(48 × 9 = 432\\) cm³.",
        "misconceptionId": "G7-SOLIDPARTS:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the volume of a triangular prism.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:r8-A",
        "description": "Chose \\(540\\) cm³",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the sloping side \\(10\\) cm as the height, \\(\\frac{1}{2} × 12 × 10 = 60\\), then \\(60 × 9 = 540\\).",
        "remediation": "The height is \\(8\\) cm: \\(\\frac{1}{2} × 12 × 8 = 48\\) and \\(48 × 9 = 432\\) cm³."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r8-B",
        "description": "Chose \\(288\\) cm³",
        "rootCause": "Area and Perimeter Confused — Multiplied the distance round the end by the \\(9\\) cm it stands, \\((10 + 12 + 10) × 9 = 288\\), which is the area of the three rectangular faces.",
        "remediation": "The volume is the end's area times the length: \\(48 × 9 = 432\\) cm³."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:r8-D",
        "description": "Chose \\(576\\) cm³",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took the \\(12\\) cm base of the triangle as the length of the prism, \\(48 × 12 = 576\\), but the length is the \\(9\\) cm it stands.",
        "remediation": "Multiply the end's area by it: \\(48 × 9 = 432\\) cm³."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Perimeter and area of rectilinear shapes and paths",
    "question": "Lawn \\(18\\) m by \\(12\\) m, corner \\(8\\) m by \\(5\\) m removed. First wrong step? Step 1: Whole lawn: \\(18 × 12 = 216\\) m². Step 2: Corner: \\(8 × 5 ÷ 2 = 20\\) m². Step 3: Area left: \\(216 − 20 = 196\\) m².",
    "options": [
      {
        "text": "Step 1: Whole lawn: \\(18 × 12 = 216\\) m²",
        "correct": false,
        "feedback": "Chose Step 1: Whole lawn: \\(18 × 12 = 216\\) m². Doubted the whole lawn because \\(216\\) looked too large once a corner is cut away, and halved it \\((216 ÷ 2 = 108)\\); the whole lawn is \\(18 × 12 = 216\\) m² before anything is taken away, so Step 1 is right.",
        "misconceptionId": "G7-STEP:r9-A"
      },
      {
        "text": "Step 2: Corner: \\(8 × 5 ÷ 2 = 20\\) m²",
        "correct": true,
        "feedback": "Correct. The corner is a rectangle, so its area is \\(8 × 5 = 40\\) m² with no halving; the area left is \\(216 − 40 = 176\\) m²."
      },
      {
        "text": "Step 3: Area left: \\(216 − 20 = 196\\) m²",
        "correct": false,
        "feedback": "Chose Step 3: Area left: \\(216 − 20 = 196\\) m². Blamed the subtraction, thinking the corner should be added back \\((216 + 20 = 236)\\); a removed corner is taken away, so \\(216\\) minus the corner is the right operation and the fault lies earlier.",
        "misconceptionId": "G7-LINEJUDGE:r9-C"
      },
      {
        "text": "No step is wrong: the area left is \\(196\\) m²",
        "correct": false,
        "feedback": "Chose No step is wrong: the area left is \\(196\\) m². Accepted the halved product \\(8 × 5 ÷ 2 = 20\\) m² because a cut corner looks like a triangle; the corner is a rectangle, so its area is \\(8 × 5 = 40\\) m², and the area left is \\(216 − 40 = 176\\) m².",
        "misconceptionId": "G7-ALWAYSTRUE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in an area or perimeter argument.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r9-A",
        "description": "Chose Step 1: Whole lawn: \\(18 × 12 = 216\\) m²",
        "rootCause": "Error Location Misidentified — Doubted the whole lawn because \\(216\\) looked too large once a corner is cut away, and halved it \\((216 ÷ 2 = 108)\\); the whole lawn is \\(18 × 12 = 216\\) m² before anything is taken away, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:r9-C",
        "description": "Chose Step 3: Area left: \\(216 − 20 = 196\\) m²",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the subtraction, thinking the corner should be added back \\((216 + 20 = 236)\\); a removed corner is taken away, so \\(216\\) minus the corner is the right operation and the fault lies earlier.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:r9-D",
        "description": "Chose No step is wrong: the area left is \\(196\\) m²",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the halved product \\(8 × 5 ÷ 2 = 20\\) m² because a cut corner looks like a triangle; the corner is a rectangle, so its area is \\(8 × 5 = 40\\) m², and the area left is \\(216 − 40 = 176\\) m².",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Units of area and distance",
    "question": "Change \\(6\\) ha to m². Which step is first wrong? Step 1: \\(1\\) ha is a square of side \\(100\\) m. Step 2: \\(1\\) ha = \\(100\\) m². Step 3: \\(6 × 100 = 600\\) m².",
    "options": [
      {
        "text": "Step 1: \\(1\\) ha is a square of side \\(100\\) m",
        "correct": false,
        "feedback": "Chose Step 1: \\(1\\) ha is a square of side \\(100\\) m. Took a hectare to be a square of side \\(1000\\) m and rejected the \\(100\\) m side; a square \\(100\\) m by \\(100\\) m is exactly \\(1\\) ha, so Step 1 is right.",
        "misconceptionId": "G7-STEP:r10-A"
      },
      {
        "text": "Step 3: \\(6 × 100 = 600\\) m²",
        "correct": false,
        "feedback": "Chose Step 3: \\(6 × 100 = 600\\) m². Judged \\(600\\) m² too small for \\(6\\) ha and blamed the last line; \\(6 × 100 = 600\\) is true as written, and the fault is the \\(100\\) of Step 2, since \\(6 × 10000 = 60000\\) m².",
        "misconceptionId": "G7-STEP:r10-B"
      },
      {
        "text": "Step 2: \\(1\\) ha = \\(100\\) m²",
        "correct": true,
        "feedback": "Correct. The square has side \\(100\\) m, so its area is \\(100 × 100 = 10000\\) m², not \\(100\\) m²; Step 2 is the first wrong step."
      },
      {
        "text": "No step is wrong: \\(6\\) ha = \\(600\\) m²",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(6\\) ha = \\(600\\) m². Took the side of the square, \\(100\\) m, as its area (\\(1\\) ha = \\(100\\) m²); the area is \\(100 × 100 = 10000\\) m², so \\(6\\) ha = \\(60000\\) m².",
        "misconceptionId": "G7-AREAUNIT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a conversion of units.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r10-A",
        "description": "Chose Step 1: \\(1\\) ha is a square of side \\(100\\) m",
        "rootCause": "Error Location Misidentified — Took a hectare to be a square of side \\(1000\\) m and rejected the \\(100\\) m side; a square \\(100\\) m by \\(100\\) m is exactly \\(1\\) ha, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r10-B",
        "description": "Chose Step 3: \\(6 × 100 = 600\\) m²",
        "rootCause": "Error Location Misidentified — Judged \\(600\\) m² too small for \\(6\\) ha and blamed the last line; \\(6 × 100 = 600\\) is true as written, and the fault is the \\(100\\) of Step 2, since \\(6 × 10000 = 60000\\) m².",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-AREAUNIT:r10-D",
        "description": "Chose No step is wrong: \\(6\\) ha = \\(600\\) m²",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Took the side of the square, \\(100\\) m, as its area (\\(1\\) ha = \\(100\\) m²); the area is \\(100 × 100 = 10000\\) m², so \\(6\\) ha = \\(60000\\) m².",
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
  title: "Area, Volume and Surface Area — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every area, volume and surface area cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it. In this chapter points, corners and shapes are named with capital letters, a length is written with its unit (cm, m, km, miles), an area with cm², m² or ha, a volume with cm³ or m³, and the letter x stands for a number. Where a question writes h, b, l, a, A or V, they stand for a height, a base or breadth, a length, a parallel side, an area and a volume, and ∥ means parallel. Where a formula or a conversion is needed, the question gives it. Some questions show a picture of a shape or a solid. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1800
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
