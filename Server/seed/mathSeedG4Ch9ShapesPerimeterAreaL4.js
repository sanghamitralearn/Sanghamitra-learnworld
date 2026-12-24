// Shapes, Perimeter and Area — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch09-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch9ShapesPerimeterAreaL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-9-shapes-perimeter-area";
const CHAPTER_NAME = "Shapes, Perimeter and Area";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "2D shapes and triangles",
  "C2": "Parallel and perpendicular lines",
  "C3": "3D shapes",
  "C4": "Views and nets",
  "C5": "Perimeter",
  "C6": "Area and mixed problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "tier": "S",
    "question": "A rangoli has four equal sides and four square corners. Which name fits the rangoli best?",
    "options": [
      {
        "text": "The rangoli is best called a square",
        "correct": true,
        "feedback": "Correct. Four equal sides and four square corners together make a square."
      },
      {
        "text": "The rangoli is best called a slanted shape with four equal sides",
        "correct": false,
        "feedback": "Chose a slanted shape with four equal sides. Counted the four equal sides and gave the name for equal sides, but a slanted shape has no square corners and this rangoli has them.",
        "misconceptionId": "G4-PARPERP:w1-B"
      },
      {
        "text": "The rangoli is best called a rectangle",
        "correct": false,
        "feedback": "Chose a rectangle. Counted the four square corners and gave the name for square corners, but that name does not say the four sides are equal.",
        "misconceptionId": "G4-PARPERP:w1-C"
      },
      {
        "text": "The rangoli is best called a cube",
        "correct": false,
        "feedback": "Chose a cube. Matched four equal sides and square corners to the square faces of a cube, but a cube is a solid and the rangoli is a flat shape.",
        "misconceptionId": "G4-PARPERP:w1-D"
      }
    ],
    "retryHint": "Check the sides first, then check the corners, and choose the name that uses both.",
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:w1-B",
        "description": "Chose The rangoli is best called a slanted shape with four equal sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted the four equal sides and gave the name for equal sides, but a slanted shape has no square corners and this rangoli has them.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-PARPERP:w1-C",
        "description": "Chose The rangoli is best called a rectangle",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted the four square corners and gave the name for square corners, but that name does not say the four sides are equal.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-PARPERP:w1-D",
        "description": "Chose The rangoli is best called a cube",
        "rootCause": "Parallel and Perpendicular Lines Confused — Matched four equal sides and square corners to the square faces of a cube, but a cube is a solid and the rangoli is a flat shape.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "tier": "S",
    "question": "A tiffin box is a cuboid. Its top and bottom are squares and its four sides are long rectangles. You look straight at one of the long sides. What shape is the front view?",
    "options": [
      {
        "text": "The front view of the tiffin box is a square",
        "correct": false,
        "feedback": "Chose the square. Matched the top and bottom of the box to the front view. The face turned towards you is a long side, which is a rectangle.",
        "misconceptionId": "G4-VIEWNET:w2-A"
      },
      {
        "text": "The front view of the tiffin box is a rectangle",
        "correct": true,
        "feedback": "Correct. The face turned towards you is one of the four long sides, so the front view is a rectangle."
      },
      {
        "text": "The front view of the tiffin box is a square above a rectangle",
        "correct": false,
        "feedback": "Chose a square above a rectangle. Added the top face to the front face as one picture. A front view shows only the face turned towards you, which is the rectangle.",
        "misconceptionId": "G4-SOLIDCOUNT:w2-C"
      },
      {
        "text": "The front view of the tiffin box is two squares",
        "correct": false,
        "feedback": "Chose two squares. Counted the top and the bottom as the faces you see. They are at the top and bottom of the box and are not turned towards you.",
        "misconceptionId": "G4-SOLIDCOUNT:w2-D"
      }
    ],
    "retryHint": "Name the face that is turned towards you, then say how many long sides and short sides it has.",
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-VIEWNET:w2-A",
        "description": "Chose The front view of the tiffin box is a square",
        "rootCause": "View or Net of a Solid Misread — Matched the top and bottom of the box to the front view.",
        "remediation": "The face turned towards you is a long side, which is a rectangle."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w2-C",
        "description": "Chose The front view of the tiffin box is a square above a rectangle",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the top face to the front face as one picture.",
        "remediation": "A front view shows only the face turned towards you, which is the rectangle."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w2-D",
        "description": "Chose The front view of the tiffin box is two squares",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the top and the bottom as the faces you see.",
        "remediation": "They are at the top and bottom of the box and are not turned towards you."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "S",
    "question": "A square signboard has four sides, and each pair of neighbouring sides meets at a square corner. How many pairs of perpendicular sides does the signboard have?",
    "options": [
      {
        "text": "A square has \\(6\\) pairs of perpendicular sides",
        "correct": false,
        "feedback": "Chose A square has \\(6\\) pairs of perpendicular sides. Counted every way of choosing two of the four sides, which also takes in the opposite sides. Opposite sides never meet, so only the \\(4\\) neighbouring pairs are perpendicular.",
        "misconceptionId": "G4-WRONGOP:w3-A"
      },
      {
        "text": "A square has \\(2\\) pairs of perpendicular sides",
        "correct": false,
        "feedback": "Chose A square has \\(2\\) pairs of perpendicular sides. Counted the \\(2\\) pairs of opposite sides, which are the parallel pairs. The perpendicular pairs are the neighbouring sides that meet at the \\(4\\) square corners.",
        "misconceptionId": "G4-PARPERP:w3-B"
      },
      {
        "text": "A square has \\(4\\) pairs of perpendicular sides",
        "correct": true,
        "feedback": "Correct. A pair of neighbouring sides meets at each of the \\(4\\) square corners, so there are \\(4\\) pairs of perpendicular sides."
      },
      {
        "text": "A square has \\(1\\) pair of perpendicular sides",
        "correct": false,
        "feedback": "Chose A square has \\(1\\) pair of perpendicular sides. Put all four sides into one single group. Each square corner joins its own two sides, so the \\(4\\) corners give \\(4\\) pairs.",
        "misconceptionId": "G4-PARPERP:w3-D"
      }
    ],
    "retryHint": "Match each square corner with the two sides that meet there, then count the matched pairs.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w3-A",
        "description": "Chose A square has \\(6\\) pairs of perpendicular sides",
        "rootCause": "Wrong Operation Substituted — Counted every way of choosing two of the four sides, which also takes in the opposite sides.",
        "remediation": "Opposite sides never meet, so only the \\(4\\) neighbouring pairs are perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:w3-B",
        "description": "Chose A square has \\(2\\) pairs of perpendicular sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted the \\(2\\) pairs of opposite sides, which are the parallel pairs.",
        "remediation": "The perpendicular pairs are the neighbouring sides that meet at the \\(4\\) square corners."
      },
      {
        "misconceptionId": "G4-PARPERP:w3-D",
        "description": "Chose A square has \\(1\\) pair of perpendicular sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Put all four sides into one single group.",
        "remediation": "Each square corner joins its own two sides, so the \\(4\\) corners give \\(4\\) pairs."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "tier": "S",
    "question": "A jogging track goes round a rectangle. Its two long sides are \\(26\\) metres each and its two short sides are \\(15\\) metres each. How far is it once all the way round?",
    "options": [
      {
        "text": "\\(104\\) metres",
        "correct": false,
        "feedback": "Chose \\(104\\) metres. Multiplied the long side by \\(4\\), \\(26 × 4 = 104\\), as if all four sides were \\(26\\) metres.",
        "misconceptionId": "G4-OTHER:w4-A"
      },
      {
        "text": "\\(41\\) metres",
        "correct": false,
        "feedback": "Chose \\(41\\) metres. Added one long side and one short side, \\(26 + 15 = 41\\), and left out the other two sides.",
        "misconceptionId": "G4-PERIMSIDES:w4-B"
      },
      {
        "text": "\\(67\\) metres",
        "correct": false,
        "feedback": "Chose \\(67\\) metres. Added \\(26 + 26 + 15 = 67\\), so the second short side was left out.",
        "misconceptionId": "G4-INCOMPLETE:w4-C"
      },
      {
        "text": "\\(82\\) metres",
        "correct": true,
        "feedback": "Correct. Adding all four sides: \\(26 + 26 + 15 + 15 = 82\\) metres."
      }
    ],
    "retryHint": "Write down all four sides of the track and add every one of them.",
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:w4-A",
        "description": "Chose \\(104\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the long side by \\(4\\), \\(26 × 4 = 104\\), as if all four sides were \\(26\\) metres.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:w4-B",
        "description": "Chose \\(41\\) metres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added one long side and one short side, \\(26 + 15 = 41\\), and left out the other two sides.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w4-C",
        "description": "Chose \\(67\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(26 + 26 + 15 = 67\\), so the second short side was left out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "tier": "S",
    "question": "The cube shown is a salt box on the kitchen shelf. How many corners does the salt box have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 379.545 401.887\" width=\"379.545\" height=\"401.887\" role=\"img\" aria-label=\"A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"232.198\" x2=\"319.545\" y2=\"272.347\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"232.198\" x2=\"60\" y2=\"301.738\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"232.198\" x2=\"155\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"272.347\" x2=\"224.545\" y2=\"341.887\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"272.347\" x2=\"319.545\" y2=\"100.149\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"341.887\" x2=\"60\" y2=\"301.738\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"341.887\" x2=\"224.545\" y2=\"169.688\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"301.738\" x2=\"60\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"60\" x2=\"319.545\" y2=\"100.149\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"60\" x2=\"60\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"100.149\" x2=\"224.545\" y2=\"169.688\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"169.688\" x2=\"60\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The salt box has \\(6\\) corners.",
        "correct": false,
        "feedback": "Chose \\(6\\) corners. Counted the faces of the cube instead of its corners, and a cube has \\(6\\) faces but \\(8\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-A"
      },
      {
        "text": "The salt box has \\(12\\) corners.",
        "correct": false,
        "feedback": "Chose \\(12\\) corners. Counted the edges of the cube as corners, and a cube has \\(12\\) edges but \\(8\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-B"
      },
      {
        "text": "The salt box has \\(4\\) corners.",
        "correct": false,
        "feedback": "Chose \\(4\\) corners. Counted the four corners of the square top face and stopped, so the four corners of the face underneath were never added on.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-C"
      },
      {
        "text": "The salt box has \\(8\\) corners.",
        "correct": true,
        "feedback": "Correct. The top has \\(4\\) corners and the bottom has \\(4\\) corners, so \\(4 + 4 = 8\\) corners."
      }
    ],
    "retryHint": "A corner is a point where edges meet, so count the points on the top and then on the bottom.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-A",
        "description": "Chose The salt box has \\(6\\) corners.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the faces of the cube instead of its corners, and a cube has \\(6\\) faces but \\(8\\) corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-B",
        "description": "Chose The salt box has \\(12\\) corners.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the edges of the cube as corners, and a cube has \\(12\\) edges but \\(8\\) corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-C",
        "description": "Chose The salt box has \\(4\\) corners.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the four corners of the square top face and stopped, so the four corners of the face underneath were never added on.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "tier": "S",
    "question": "A rectangular tray is \\(12\\) centimetres wide. It is \\(5\\) centimetres longer than it is wide. How long is the tray?",
    "options": [
      {
        "text": "\\(7\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(7\\) centimetres. Subtracted \\(5\\) from \\(12\\) to get \\(7\\), but longer than the width means the \\(5\\) is added.",
        "misconceptionId": "G4-OTHER:w6-A"
      },
      {
        "text": "\\(17\\) centimetres",
        "correct": true,
        "feedback": "Correct. Length is the width plus the extra, \\(12 + 5 = 17\\), so the tray is \\(17\\) centimetres long."
      },
      {
        "text": "\\(60\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(60\\) centimetres. Multiplied \\(12 × 5 = 60\\), treating the extra \\(5\\) centimetres as a number of times and not as an extra length.",
        "misconceptionId": "G4-WRONGOP:w6-C"
      },
      {
        "text": "\\(24\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(24\\) centimetres. Doubled the width, \\(12 + 12 = 24\\), and ignored the extra \\(5\\) centimetres.",
        "misconceptionId": "G4-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Longer than the width means add the extra length to the width.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:w6-A",
        "description": "Chose \\(7\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted \\(5\\) from \\(12\\) to get \\(7\\), but longer than the width means the \\(5\\) is added.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGOP:w6-C",
        "description": "Chose \\(60\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(12 × 5 = 60\\), treating the extra \\(5\\) centimetres as a number of times and not as an extra length.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w6-D",
        "description": "Chose \\(24\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled the width, \\(12 + 12 = 24\\), and ignored the extra \\(5\\) centimetres.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "tier": "S",
    "question": "A flying toy has a triangular tail with sides of \\(6\\) centimetres, \\(6\\) centimetres and \\(9\\) centimetres. How many sides of the tail are equal?",
    "options": [
      {
        "text": "Exactly \\(2\\) sides of the tail are equal",
        "correct": true,
        "feedback": "Correct. Two sides are \\(6\\) centimetres and the third is \\(9\\) centimetres, so exactly \\(2\\) sides are equal."
      },
      {
        "text": "Exactly \\(1\\) side of the tail is equal",
        "correct": false,
        "feedback": "Chose Exactly \\(1\\) side. Counted only the single \\(9\\) centimetre side that stands out, but equal sides come in a group of two or more.",
        "misconceptionId": "G4-SHAPENAME:w7-B"
      },
      {
        "text": "All \\(3\\) sides of the tail are the same length",
        "correct": false,
        "feedback": "Chose All \\(3\\) sides. Saw the pair of \\(6\\) centimetre sides and counted all three as equal, but the third side is \\(9\\) centimetres.",
        "misconceptionId": "G4-COUNT:w7-C"
      },
      {
        "text": "No sides of the tail are equal",
        "correct": false,
        "feedback": "Chose No sides. Compared \\(6\\) with \\(9\\) first, found them different and stopped, so the second \\(6\\) was never checked.",
        "misconceptionId": "G4-STOPPED:w7-D"
      }
    ],
    "retryHint": "Write the three side lengths and mark the ones that match.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:w7-B",
        "description": "Chose Exactly \\(1\\) side of the tail is equal",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Counted only the single \\(9\\) centimetre side that stands out, but equal sides come in a group of two or more.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-COUNT:w7-C",
        "description": "Chose All \\(3\\) sides of the tail are the same length",
        "rootCause": "Counting Off-By-One — Saw the pair of \\(6\\) centimetre sides and counted all three as equal, but the third side is \\(9\\) centimetres.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-STOPPED:w7-D",
        "description": "Chose No sides of the tail are equal",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Compared \\(6\\) with \\(9\\) first, found them different and stopped, so the second \\(6\\) was never checked.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "tier": "S",
    "question": "A school garden is \\(25\\) metres long and \\(20\\) metres wide. What is its area?",
    "options": [
      {
        "text": "\\(90\\) metres",
        "correct": false,
        "feedback": "Chose \\(90\\) metres. Added all four sides, \\(25 + 20 + 25 + 20 = 90\\), which is the way round and not the area.",
        "misconceptionId": "G4-PERIMAREA:w8-A"
      },
      {
        "text": "\\(45\\) square metres",
        "correct": false,
        "feedback": "Chose \\(45\\) square metres. Added the two sides, \\(25 + 20 = 45\\), instead of multiplying them.",
        "misconceptionId": "G4-OPSWAP:w8-B"
      },
      {
        "text": "\\(500\\) square metres",
        "correct": true,
        "feedback": "Correct. Length × width is \\(25 × 20 = 500\\), so the area is \\(500\\) square metres."
      },
      {
        "text": "\\(600\\) square metres",
        "correct": false,
        "feedback": "Chose \\(600\\) square metres. Rounded \\(25\\) up to \\(30\\) and multiplied \\(30 × 20 = 600\\), which makes the area too large.",
        "misconceptionId": "G4-SHAPENAME:w8-D"
      }
    ],
    "retryHint": "Multiply the length by the width and write square metres.",
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMAREA:w8-A",
        "description": "Chose \\(90\\) metres",
        "rootCause": "Perimeter and Area Confused — Added all four sides, \\(25 + 20 + 25 + 20 = 90\\), which is the way round and not the area.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w8-B",
        "description": "Chose \\(45\\) square metres",
        "rootCause": "Wrong Operation Substituted — Added the two sides, \\(25 + 20 = 45\\), instead of multiplying them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-SHAPENAME:w8-D",
        "description": "Chose \\(600\\) square metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Rounded \\(25\\) up to \\(30\\) and multiplied \\(30 × 20 = 600\\), which makes the area too large.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "tier": "S",
    "question": "A flag has one more side than the triangle on a road sign. How many sides does the flag have?",
    "options": [
      {
        "text": "The flag has \\(3\\) sides",
        "correct": false,
        "feedback": "Chose The flag has \\(3\\) sides. Counted the sides of the triangle and forgot to add the one more side.",
        "misconceptionId": "G4-SHAPENAME:d1-A"
      },
      {
        "text": "The flag has \\(1\\) side",
        "correct": false,
        "feedback": "Chose The flag has \\(1\\) side. Took the words one more as the whole answer, but the flag has one more than the \\(3\\) sides of the triangle.",
        "misconceptionId": "G4-SHAPENAME:d1-B"
      },
      {
        "text": "The flag has \\(7\\) sides",
        "correct": false,
        "feedback": "Chose The flag has \\(7\\) sides. Added the \\(3\\) sides and the \\(3\\) corners of the triangle to the one more, but corners are not sides.",
        "misconceptionId": "G4-SOLIDCOUNT:d1-C"
      },
      {
        "text": "The flag has \\(4\\) sides",
        "correct": true,
        "feedback": "Correct. A triangle has \\(3\\) sides, and one more is \\(3 + 1 = 4\\) sides."
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d1-A",
        "description": "Chose The flag has \\(3\\) sides",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Counted the sides of the triangle and forgot to add the one more side.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d1-B",
        "description": "Chose The flag has \\(1\\) side",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Took the words one more as the whole answer, but the flag has one more than the \\(3\\) sides of the triangle.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d1-C",
        "description": "Chose The flag has \\(7\\) sides",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the \\(3\\) sides and the \\(3\\) corners of the triangle to the one more, but corners are not sides.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "tier": "C",
    "question": "The solid shown is a block with a square top, taller than it is wide, standing on a table. One child looks at it from the top and another looks from the front. Which statement is right?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 249.772 347.043\" width=\"249.772\" height=\"347.043\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"107.5\" y1=\"232.198\" x2=\"189.772\" y2=\"252.273\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"107.5\" y1=\"232.198\" x2=\"60\" y2=\"266.968\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"107.5\" y1=\"232.198\" x2=\"107.5\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"189.772\" y1=\"252.273\" x2=\"142.272\" y2=\"287.043\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"189.772\" y1=\"252.273\" x2=\"189.772\" y2=\"80.074\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"142.272\" y1=\"287.043\" x2=\"60\" y2=\"266.968\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"142.272\" y1=\"287.043\" x2=\"142.272\" y2=\"114.844\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"266.968\" x2=\"60\" y2=\"94.77\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"107.5\" y1=\"60\" x2=\"189.772\" y2=\"80.074\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"107.5\" y1=\"60\" x2=\"60\" y2=\"94.77\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"189.772\" y1=\"80.074\" x2=\"142.272\" y2=\"114.844\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"142.272\" y1=\"114.844\" x2=\"60\" y2=\"94.77\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "Only the top view is a square and the front view is a rectangle",
        "correct": true,
        "feedback": "Correct. The top face is a square, and the front face is as wide as the top but taller, so it is a rectangle."
      },
      {
        "text": "Both views are squares",
        "correct": false,
        "feedback": "Chose both squares. Took a block with one square face to be a cube with square faces all round. The block is taller than it is wide, so its front face is a rectangle.",
        "misconceptionId": "G4-SOLIDCOUNT:d2-B"
      },
      {
        "text": "Only the front view is a square and the top view is a long rectangle",
        "correct": false,
        "feedback": "Chose the front as the square. Swapped the two views and gave the square to the front. The top of the block is the square.",
        "misconceptionId": "G4-VIEWNET:d2-C"
      },
      {
        "text": "Neither view is a square and both views are rectangles",
        "correct": false,
        "feedback": "Chose neither square. Took a tall block to have rectangle faces only and passed over the square top. The top of the block is a square, so one view is a square.",
        "misconceptionId": "G4-SOLIDCOUNT:d2-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d2-B",
        "description": "Chose Both views are squares",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took a block with one square face to be a cube with square faces all round.",
        "remediation": "The block is taller than it is wide, so its front face is a rectangle."
      },
      {
        "misconceptionId": "G4-VIEWNET:d2-C",
        "description": "Chose Only the front view is a square and the top view is a long rectangle",
        "rootCause": "View or Net of a Solid Misread — Swapped the two views and gave the square to the front.",
        "remediation": "The top of the block is the square."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d2-D",
        "description": "Chose Neither view is a square and both views are rectangles",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took a tall block to have rectangle faces only and passed over the square top.",
        "remediation": "The top of the block is a square, so one view is a square."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "T",
    "question": "A triangular plate of a window grille has sides of \\(30\\) centimetres, \\(30\\) centimetres and \\(40\\) centimetres. Dia says the two sides of \\(30\\) centimetres are parallel because they are equal. Which statement is true?",
    "options": [
      {
        "text": "The two sides of \\(30\\) centimetres are parallel, because equal sides stay the same distance apart",
        "correct": false,
        "feedback": "Chose The two sides of \\(30\\) centimetres are parallel, because equal sides stay the same distance apart. Took equal length to mean parallel. Equal sides can still lean together and meet at a corner, as these two do.",
        "misconceptionId": "G4-PARPERP:d3-A"
      },
      {
        "text": "The two sides of \\(30\\) centimetres are not parallel, because they meet at a corner of the plate",
        "correct": true,
        "feedback": "Correct. The two sides of \\(30\\) centimetres meet at a corner of the plate, so they cannot be parallel. A triangle has no parallel sides."
      },
      {
        "text": "The two sides of \\(30\\) centimetres are perpendicular, because they meet at a corner",
        "correct": false,
        "feedback": "Chose The two sides of \\(30\\) centimetres are perpendicular, because they meet at a corner. Called any meeting of two sides a square corner. Nothing says the corner is square, and sides that meet at a slant are neither parallel nor perpendicular.",
        "misconceptionId": "G4-PARPERP:d3-C"
      },
      {
        "text": "Every pair of sides of the plate is parallel, because every side is straight",
        "correct": false,
        "feedback": "Chose Every pair of sides of the plate is parallel, because every side is straight. Treated being straight as enough to be parallel. Parallel sides must never meet, and the sides of a triangle meet at its corners.",
        "misconceptionId": "G4-PARPERP:d3-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d3-A",
        "description": "Chose The two sides of \\(30\\) centimetres are parallel, because equal sides stay the same distance apart",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took equal length to mean parallel.",
        "remediation": "Equal sides can still lean together and meet at a corner, as these two do."
      },
      {
        "misconceptionId": "G4-PARPERP:d3-C",
        "description": "Chose The two sides of \\(30\\) centimetres are perpendicular, because they meet at a corner",
        "rootCause": "Parallel and Perpendicular Lines Confused — Called any meeting of two sides a square corner.",
        "remediation": "Nothing says the corner is square, and sides that meet at a slant are neither parallel nor perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:d3-D",
        "description": "Chose Every pair of sides of the plate is parallel, because every side is straight",
        "rootCause": "Parallel and Perpendicular Lines Confused — Treated being straight as enough to be parallel.",
        "remediation": "Parallel sides must never meet, and the sides of a triangle meet at its corners."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "tier": "H",
    "question": "A rectangular village field has a fence of \\(120\\) metres all the way round it. The field is \\(8\\) metres longer than it is wide. How wide is the field?",
    "options": [
      {
        "text": "\\(30\\) metres",
        "correct": false,
        "feedback": "Chose \\(30\\) metres. Halved \\(120\\) to \\(60\\) and halved again to \\(30\\), as if the field were a square, so the extra \\(8\\) metres of length was never used.",
        "misconceptionId": "G4-SHAPENAME:d4-A"
      },
      {
        "text": "\\(34\\) metres",
        "correct": false,
        "feedback": "Chose \\(34\\) metres. Halved \\(120\\) to \\(60\\), added the \\(8\\), \\(60 + 8 = 68\\), and halved that to \\(34\\), when the extra \\(8\\) must be taken away first.",
        "misconceptionId": "G4-OTHER:d4-B"
      },
      {
        "text": "\\(26\\) metres",
        "correct": true,
        "feedback": "Correct. Half of the fence is a length plus a width: \\(120 ÷ 2 = 60\\). Taking away the extra \\(8\\) leaves two equal widths, \\(60 − 8 = 52\\), and \\(52 ÷ 2 = 26\\) metres."
      },
      {
        "text": "\\(52\\) metres",
        "correct": false,
        "feedback": "Chose \\(52\\) metres. Took the \\(8\\) away from \\(60\\) to get \\(52\\) and gave that as the width, when \\(52\\) is two widths together and still needs sharing.",
        "misconceptionId": "G4-OTHER:d4-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d4-A",
        "description": "Chose \\(30\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Halved \\(120\\) to \\(60\\) and halved again to \\(30\\), as if the field were a square, so the extra \\(8\\) metres of length was never used.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-OTHER:d4-B",
        "description": "Chose \\(34\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Halved \\(120\\) to \\(60\\), added the \\(8\\), \\(60 + 8 = 68\\), and halved that to \\(34\\), when the extra \\(8\\) must be taken away first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d4-D",
        "description": "Chose \\(52\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the \\(8\\) away from \\(60\\) to get \\(52\\) and gave that as the width, when \\(52\\) is two widths together and still needs sharing.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "tier": "C",
    "question": "The cuboid shown is a box of diyas at a festival stall. Anil sticks a gold dot on every corner of the box. He starts with \\(12\\) dots. How many dots are left over?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 271.779 266.069\" width=\"271.779\" height=\"266.069\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"94\" y1=\"152.443\" x2=\"211.779\" y2=\"181.181\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"94\" y1=\"152.443\" x2=\"60\" y2=\"177.331\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"94\" y1=\"152.443\" x2=\"94\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"211.779\" y1=\"181.181\" x2=\"177.779\" y2=\"206.069\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"211.779\" y1=\"181.181\" x2=\"211.779\" y2=\"88.738\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"206.069\" x2=\"60\" y2=\"177.331\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"206.069\" x2=\"177.779\" y2=\"113.626\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"177.331\" x2=\"60\" y2=\"84.888\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"94\" y1=\"60\" x2=\"211.779\" y2=\"88.738\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"94\" y1=\"60\" x2=\"60\" y2=\"84.888\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"211.779\" y1=\"88.738\" x2=\"177.779\" y2=\"113.626\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"113.626\" x2=\"60\" y2=\"84.888\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "No dots are left over from the diya box.",
        "correct": false,
        "feedback": "Chose No dots. Took the \\(12\\) edges as the corners and worked out \\(12 − 12\\), but a cuboid has \\(8\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-A"
      },
      {
        "text": "\\(4\\) dots are left over from the diya box.",
        "correct": true,
        "feedback": "Correct. A cuboid has \\(8\\) corners, so \\(12 − 8 = 4\\) dots are left over."
      },
      {
        "text": "\\(6\\) dots are left over from the diya box.",
        "correct": false,
        "feedback": "Chose \\(6\\) dots. Took the \\(6\\) faces as the corners and worked out \\(12 − 6\\), but a cuboid has \\(8\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-C"
      },
      {
        "text": "\\(8\\) dots are left over from the diya box.",
        "correct": false,
        "feedback": "Chose \\(8\\) dots. Stopped after finding the \\(8\\) corners and gave that as the dots left, without subtracting from \\(12\\).",
        "misconceptionId": "G4-SOLIDCOUNT:d5-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-A",
        "description": "Chose No dots are left over from the diya box.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took the \\(12\\) edges as the corners and worked out \\(12 − 12\\), but a cuboid has \\(8\\) corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-C",
        "description": "Chose \\(6\\) dots are left over from the diya box.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took the \\(6\\) faces as the corners and worked out \\(12 − 6\\), but a cuboid has \\(8\\) corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-D",
        "description": "Chose \\(8\\) dots are left over from the diya box.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Stopped after finding the \\(8\\) corners and gave that as the dots left, without subtracting from \\(12\\).",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "tier": "T",
    "question": "A rectangular garden is \\(20\\) metres wide. The fence all the way round it is \\(100\\) metres long. What is the area of the garden?",
    "options": [
      {
        "text": "\\(500\\) square metres",
        "correct": false,
        "feedback": "Chose \\(500\\) square metres. Divided the distance round by \\(4\\), \\(100 ÷ 4 = 25\\), as if the garden were a square, and multiplied \\(25 × 20 = 500\\).",
        "misconceptionId": "G4-SHAPENAME:d6-A"
      },
      {
        "text": "\\(2000\\) square metres",
        "correct": false,
        "feedback": "Chose \\(2000\\) square metres. Multiplied the two numbers in the stem, \\(100 × 20 = 2000\\), as if the \\(100\\) metres were the missing side.",
        "misconceptionId": "G4-SHAPENAME:d6-B"
      },
      {
        "text": "\\(1000\\) square metres",
        "correct": false,
        "feedback": "Chose \\(1000\\) square metres. Halved the distance round to get \\(50\\) and multiplied \\(50 × 20 = 1000\\), but \\(50\\) is the length plus the width and not the length.",
        "misconceptionId": "G4-SHAPENAME:d6-C"
      },
      {
        "text": "\\(600\\) square metres",
        "correct": true,
        "feedback": "Correct. Length plus width is \\(100 ÷ 2 = 50\\), so the length is \\(50 − 20 = 30\\) metres, and the area is \\(30 × 20 = 600\\) square metres."
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d6-A",
        "description": "Chose \\(500\\) square metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Divided the distance round by \\(4\\), \\(100 ÷ 4 = 25\\), as if the garden were a square, and multiplied \\(25 × 20 = 500\\).",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d6-B",
        "description": "Chose \\(2000\\) square metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Multiplied the two numbers in the stem, \\(100 × 20 = 2000\\), as if the \\(100\\) metres were the missing side.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d6-C",
        "description": "Chose \\(1000\\) square metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Halved the distance round to get \\(50\\) and multiplied \\(50 × 20 = 1000\\), but \\(50\\) is the length plus the width and not the length.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "tier": "S",
    "question": "Four paper badges for a school bag are triangles. Which badge is equilateral?",
    "options": [
      {
        "text": "The badge with sides of \\(7\\) centimetres, \\(7\\) centimetres and \\(7\\) centimetres",
        "correct": true,
        "feedback": "Correct. Equilateral means all three sides match, and \\(7\\), \\(7\\) and \\(7\\) centimetres are all the same."
      },
      {
        "text": "The badge with sides of \\(6\\) centimetres, \\(8\\) centimetres and \\(6\\) centimetres",
        "correct": false,
        "feedback": "Chose the \\(6\\), \\(8\\), \\(6\\) badge. Matched the first and last sides and ignored the \\(8\\) centimetre side between them.",
        "misconceptionId": "G4-INCOMPLETE:d7-B"
      },
      {
        "text": "The badge with sides of \\(5\\) centimetres, \\(5\\) centimetres and \\(8\\) centimetres",
        "correct": false,
        "feedback": "Chose the \\(5\\), \\(5\\), \\(8\\) badge. Compared the first two sides, found them equal and stopped before the \\(8\\) centimetre side.",
        "misconceptionId": "G4-STOPPED:d7-C"
      },
      {
        "text": "The badge with sides of \\(9\\) centimetres, \\(10\\) centimetres and \\(11\\) centimetres",
        "correct": false,
        "feedback": "Chose the \\(9\\), \\(10\\), \\(11\\) badge. Treated sides that are close in size as equal, but equal sides must be exactly the same length.",
        "misconceptionId": "G4-SHAPENAME:d7-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d7-B",
        "description": "Chose The badge with sides of \\(6\\) centimetres, \\(8\\) centimetres and \\(6\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\(8\\), \\(6\\) badge.",
        "remediation": "Matched the first and last sides and ignored the \\(8\\) centimetre side between them."
      },
      {
        "misconceptionId": "G4-STOPPED:d7-C",
        "description": "Chose The badge with sides of \\(5\\) centimetres, \\(5\\) centimetres and \\(8\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — \\(5\\), \\(8\\) badge.",
        "remediation": "Compared the first two sides, found them equal and stopped before the \\(8\\) centimetre side."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d7-D",
        "description": "Chose The badge with sides of \\(9\\) centimetres, \\(10\\) centimetres and \\(11\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — \\(10\\), \\(11\\) badge.",
        "remediation": "Treated sides that are close in size as equal, but equal sides must be exactly the same length."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "tier": "C",
    "question": "A Diwali sweets box is a cuboid with \\(2\\) square faces and \\(4\\) rectangle faces. A die is a cube. A child cuts out the net of each one. How many squares are in the two nets together?",
    "options": [
      {
        "text": "\\(6\\) squares in the two nets together",
        "correct": false,
        "feedback": "Chose \\(6\\) squares. Counted the squares of the die net alone and left out the sweets box. The sweets box net has \\(2\\) squares to add.",
        "misconceptionId": "G4-VIEWNET:d8-A"
      },
      {
        "text": "\\(12\\) squares in the two nets together",
        "correct": false,
        "feedback": "Chose \\(12\\) squares. Added \\(6\\) squares for each net, \\(6 + 6 = 12\\), treating the sweets box like a cube. Only \\(2\\) faces of the sweets box are squares.",
        "misconceptionId": "G4-VIEWNET:d8-B"
      },
      {
        "text": "\\(8\\) squares in the two nets together",
        "correct": true,
        "feedback": "Correct. The sweets box net has \\(2\\) squares and the die net has \\(6\\) squares, so \\(2 + 6 = 8\\) squares in the two nets together."
      },
      {
        "text": "\\(10\\) squares in the two nets together",
        "correct": false,
        "feedback": "Chose \\(10\\) squares. Counted the \\(4\\) rectangles of the sweets box as squares and added the \\(6\\) of the die, \\(4 + 6 = 10\\). A rectangle that is not square is not counted.",
        "misconceptionId": "G4-SHAPENAME:d8-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-VIEWNET:d8-A",
        "description": "Chose \\(6\\) squares in the two nets together",
        "rootCause": "View or Net of a Solid Misread — Counted the squares of the die net alone and left out the sweets box.",
        "remediation": "The sweets box net has \\(2\\) squares to add."
      },
      {
        "misconceptionId": "G4-VIEWNET:d8-B",
        "description": "Chose \\(12\\) squares in the two nets together",
        "rootCause": "View or Net of a Solid Misread — Added \\(6\\) squares for each net, \\(6 + 6 = 12\\), treating the sweets box like a cube.",
        "remediation": "Only \\(2\\) faces of the sweets box are squares."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d8-D",
        "description": "Chose \\(10\\) squares in the two nets together",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Counted the \\(4\\) rectangles of the sweets box as squares and added the \\(6\\) of the die, \\(4 + 6 = 10\\).",
        "remediation": "A rectangle that is not square is not counted."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "S",
    "question": "The top edge of a notebook page and its left edge meet at a square corner. Which statement says what the two edges are, and why?",
    "options": [
      {
        "text": "The top edge and the left edge are parallel, because they stay the same distance apart",
        "correct": false,
        "feedback": "Chose The top edge and the left edge are parallel, because they stay the same distance apart. Gave the reason for parallel lines to two edges that meet. These two edges join at a corner, so they do not stay apart.",
        "misconceptionId": "G4-PARPERP:d9-A"
      },
      {
        "text": "The top edge and the left edge are perpendicular, because they meet at a square corner",
        "correct": true,
        "feedback": "Correct. Edges that meet at a square corner are perpendicular."
      },
      {
        "text": "The top edge and the left edge are parallel, because they meet at a square corner",
        "correct": false,
        "feedback": "Chose The top edge and the left edge are parallel, because they meet at a square corner. Named the pair parallel while giving the reason for perpendicular lines. Edges that meet at a square corner are perpendicular.",
        "misconceptionId": "G4-PARPERP:d9-C"
      },
      {
        "text": "The top edge and the left edge are perpendicular, because they never meet",
        "correct": false,
        "feedback": "Chose The top edge and the left edge are perpendicular, because they never meet. Used the right word with the reason that belongs to parallel lines. These edges meet at a square corner.",
        "misconceptionId": "G4-PARPERP:d9-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d9-A",
        "description": "Chose The top edge and the left edge are parallel, because they stay the same distance apart",
        "rootCause": "Parallel and Perpendicular Lines Confused — Gave the reason for parallel lines to two edges that meet.",
        "remediation": "These two edges join at a corner, so they do not stay apart."
      },
      {
        "misconceptionId": "G4-PARPERP:d9-C",
        "description": "Chose The top edge and the left edge are parallel, because they meet at a square corner",
        "rootCause": "Parallel and Perpendicular Lines Confused — Named the pair parallel while giving the reason for perpendicular lines.",
        "remediation": "Edges that meet at a square corner are perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:d9-D",
        "description": "Chose The top edge and the left edge are perpendicular, because they never meet",
        "rootCause": "Parallel and Perpendicular Lines Confused — Used the right word with the reason that belongs to parallel lines.",
        "remediation": "These edges meet at a square corner."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "tier": "T",
    "question": "A rectangular village field is \\(36\\) metres long and \\(28\\) metres wide. A corner of the field is cut away, a rectangle that is \\(14\\) metres along the long side and \\(10\\) metres along the short side. The field now has six straight sides. How long is the fence all the way round the new field?",
    "options": [
      {
        "text": "\\(128\\) metres",
        "correct": true,
        "feedback": "Correct. The six sides are \\(36\\), \\(18\\), \\(14\\), \\(10\\), \\(22\\) and \\(28\\) metres, which add to \\(128\\) metres. This is the same as the full rectangle: \\(36 + 28 = 64\\), doubled is \\(128\\) metres."
      },
      {
        "text": "\\(104\\) metres",
        "correct": false,
        "feedback": "Chose \\(104\\) metres. Subtracted the cut lengths from the rectangle's distance round, \\(128 − 14 − 10 = 104\\), thinking the cut makes the field smaller all round.",
        "misconceptionId": "G4-SHAPENAME:d10-B"
      },
      {
        "text": "\\(152\\) metres",
        "correct": false,
        "feedback": "Chose \\(152\\) metres. Added the cut lengths to the rectangle's distance round, \\(128 + 14 + 10 = 152\\), thinking the cut adds new fence.",
        "misconceptionId": "G4-SHAPENAME:d10-C"
      },
      {
        "text": "\\(88\\) metres",
        "correct": false,
        "feedback": "Chose \\(88\\) metres. Added only the four sides named in the stem, \\(36 + 28 + 14 + 10 = 88\\), and left out the two sides that were not given.",
        "misconceptionId": "G4-INCOMPLETE:d10-D"
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d10-B",
        "description": "Chose \\(104\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Subtracted the cut lengths from the rectangle's distance round, \\(128 − 14 − 10 = 104\\), thinking the cut makes the field smaller all round.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d10-C",
        "description": "Chose \\(152\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Added the cut lengths to the rectangle's distance round, \\(128 + 14 + 10 = 152\\), thinking the cut adds new fence.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d10-D",
        "description": "Chose \\(88\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the four sides named in the stem, \\(36 + 28 + 14 + 10 = 88\\), and left out the two sides that were not given.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "tier": "C",
    "question": "The prism shown is a pencil box in a school bag. Sneha paints every face of the box blue, except the one face it lies on. How many faces does she paint?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 347.878 329.933\" width=\"347.878\" height=\"329.933\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"123.333\" y1=\"183.424\" x2=\"287.878\" y2=\"223.573\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"123.333\" y1=\"183.424\" x2=\"205.606\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"123.333\" y1=\"183.424\" x2=\"60\" y2=\"229.784\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"287.878\" y1=\"223.573\" x2=\"205.606\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"287.878\" y1=\"223.573\" x2=\"224.545\" y2=\"269.933\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"205.606\" y1=\"60\" x2=\"142.272\" y2=\"106.36\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"229.784\" x2=\"224.545\" y2=\"269.933\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"229.784\" x2=\"142.272\" y2=\"106.36\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"269.933\" x2=\"142.272\" y2=\"106.36\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "Sneha paints only \\(3\\) faces of the pencil box.",
        "correct": false,
        "feedback": "Chose \\(3\\) faces. Counted only the three rectangular faces and left out the two triangular ends.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-A"
      },
      {
        "text": "Sneha paints \\(5\\) faces of the pencil box.",
        "correct": false,
        "feedback": "Chose \\(5\\) faces. Counted all the faces of the prism and did not take away the face the box stands on.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-B"
      },
      {
        "text": "Sneha paints \\(8\\) faces of the pencil box.",
        "correct": false,
        "feedback": "Chose \\(8\\) faces. Took the \\(9\\) edges of the prism for faces and worked out \\(9 − 1\\), but a prism has \\(5\\) faces.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-C"
      },
      {
        "text": "Sneha paints \\(4\\) faces of the pencil box.",
        "correct": true,
        "feedback": "Correct. A triangular prism has \\(2 + 3 = 5\\) faces, and one is not painted, so \\(5 − 1 = 4\\) faces."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-A",
        "description": "Chose Sneha paints only \\(3\\) faces of the pencil box.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the three rectangular faces and left out the two triangular ends.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-B",
        "description": "Chose Sneha paints \\(5\\) faces of the pencil box.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted all the faces of the prism and did not take away the face the box stands on.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-C",
        "description": "Chose Sneha paints \\(8\\) faces of the pencil box.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took the \\(9\\) edges of the prism for faces and worked out \\(9 − 1\\), but a prism has \\(5\\) faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "tier": "H",
    "question": "Garden A is \\(56\\) metres long and \\(45\\) metres wide. Garden B covers the same area as Garden A and is \\(60\\) metres wide. How far is it all the way round Garden B?",
    "options": [
      {
        "text": "\\(202\\) metres",
        "correct": false,
        "feedback": "Chose \\(202\\) metres. Found the distance round Garden A, \\(56 + 45 = 101\\) doubled is \\(202\\), taking the same area to mean the same distance round.",
        "misconceptionId": "G4-OTHER:d12-A"
      },
      {
        "text": "\\(102\\) metres",
        "correct": false,
        "feedback": "Chose \\(102\\) metres. Added only the length and the width of Garden B, \\(42 + 60 = 102\\), and left out the other two sides.",
        "misconceptionId": "G4-PERIMSIDES:d12-B"
      },
      {
        "text": "\\(204\\) metres",
        "correct": true,
        "feedback": "Correct. The area is \\(56 × 45 = 2520\\), so Garden B is \\(2520 ÷ 60 = 42\\) metres long, and the distance round is \\(42 + 60 = 102\\) doubled, which is \\(204\\) metres."
      },
      {
        "text": "\\(232\\) metres",
        "correct": false,
        "feedback": "Chose \\(232\\) metres. Took the length of Garden A as the length of Garden B, \\(56 + 60 = 116\\) doubled is \\(232\\), instead of working out its own length.",
        "misconceptionId": "G4-WRONGOP:d12-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d12-A",
        "description": "Chose \\(202\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Found the distance round Garden A, \\(56 + 45 = 101\\) doubled is \\(202\\), taking the same area to mean the same distance round.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:d12-B",
        "description": "Chose \\(102\\) metres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added only the length and the width of Garden B, \\(42 + 60 = 102\\), and left out the other two sides.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-WRONGOP:d12-D",
        "description": "Chose \\(232\\) metres",
        "rootCause": "Wrong Operation Substituted — Took the length of Garden A as the length of Garden B, \\(56 + 60 = 116\\) doubled is \\(232\\), instead of working out its own length.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "tier": "H",
    "question": "A set-square is a triangle. Its first side is \\(14\\) centimetres. Its second side is \\(4\\) centimetres shorter than the first. Its third side is \\(3\\) centimetres shorter than the first two sides added together. What is its perimeter?",
    "options": [
      {
        "text": "\\(48\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(48\\) centimetres. Used the first two sides added together, \\(24\\), as the third side and forgot to take away the \\(3\\) centimetres.",
        "misconceptionId": "G4-STOPPED:d13-A"
      },
      {
        "text": "\\(31\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(31\\) centimetres. Added the second and third sides, \\(10 + 21\\), and left the first side of \\(14\\) centimetres out of the total.",
        "misconceptionId": "G4-OTHER:d13-B"
      },
      {
        "text": "\\(45\\) centimetres",
        "correct": true,
        "feedback": "Correct. The second side is \\(14 − 4 = 10\\), the third side is \\(14 + 10 − 3 = 21\\), so the perimeter is \\(14 + 10 + 21 = 45\\) centimetres."
      },
      {
        "text": "\\(61\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(61\\) centimetres. Read shorter as longer in the second side, \\(14 + 4 = 18\\), and so worked the third side as \\(29\\) and the total as \\(14 + 18 + 29\\).",
        "misconceptionId": "G4-OTHER:d13-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d13-A",
        "description": "Chose \\(48\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Used the first two sides added together, \\(24\\), as the third side and forgot to take away the \\(3\\) centimetres.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OTHER:d13-B",
        "description": "Chose \\(31\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the second and third sides, \\(10 + 21\\), and left the first side of \\(14\\) centimetres out of the total.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d13-D",
        "description": "Chose \\(61\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Read shorter as longer in the second side, \\(14 + 4 = 18\\), and so worked the third side as \\(29\\) and the total as \\(14 + 18 + 29\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "tier": "T",
    "question": "Meera says the solid shown, a gift box with a square top that is taller than it is wide, is a cube because its top is a square. Is Meera right, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 268.311 354.878\" width=\"268.311\" height=\"354.878\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"114.286\" y1=\"232.198\" x2=\"208.311\" y2=\"255.141\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"114.286\" y1=\"232.198\" x2=\"60\" y2=\"271.935\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"114.286\" y1=\"232.198\" x2=\"114.286\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"208.311\" y1=\"255.141\" x2=\"154.026\" y2=\"294.878\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"208.311\" y1=\"255.141\" x2=\"208.311\" y2=\"82.942\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"154.026\" y1=\"294.878\" x2=\"60\" y2=\"271.935\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"154.026\" y1=\"294.878\" x2=\"154.026\" y2=\"122.679\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"271.935\" x2=\"60\" y2=\"99.737\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"114.286\" y1=\"60\" x2=\"208.311\" y2=\"82.942\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"114.286\" y1=\"60\" x2=\"60\" y2=\"99.737\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"208.311\" y1=\"82.942\" x2=\"154.026\" y2=\"122.679\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"154.026\" y1=\"122.679\" x2=\"60\" y2=\"99.737\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "No, because only the top and bottom are squares and the four sides are rectangles",
        "correct": true,
        "feedback": "Correct. Only the top and bottom are squares, and the box is taller than it is wide, so the four sides are rectangles. It is a cuboid, not a cube."
      },
      {
        "text": "Yes, because a cube has two square faces and four rectangles",
        "correct": false,
        "feedback": "Chose yes, two squares. Gave a cube the faces of a cuboid and said the box fits. A cube has six equal squares, while this box has two squares and four rectangles.",
        "misconceptionId": "G4-SHAPENAME:d14-B"
      },
      {
        "text": "Yes, because a square top means all six faces are squares",
        "correct": false,
        "feedback": "Chose yes, all squares. Decided from the top face alone that the other faces match it. The box is taller than it is wide, so its four sides are rectangles.",
        "misconceptionId": "G4-SHAPENAME:d14-C"
      },
      {
        "text": "No, because the box has four square faces on its sides and two rectangle faces on its top and bottom",
        "correct": false,
        "feedback": "Chose no, four squares. Counted the four side faces as squares and the top and bottom as rectangles. The top and bottom are the squares, and the sides are the rectangles.",
        "misconceptionId": "G4-SHAPENAME:d14-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d14-B",
        "description": "Chose Yes, because a cube has two square faces and four rectangles",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Two squares.",
        "remediation": "Gave a cube the faces of a cuboid and said the box fits. A cube has six equal squares, while this box has two squares and four rectangles."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d14-C",
        "description": "Chose Yes, because a square top means all six faces are squares",
        "rootCause": "Shape Named From Its Look, Not Its Properties — All squares.",
        "remediation": "Decided from the top face alone that the other faces match it. The box is taller than it is wide, so its four sides are rectangles."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d14-D",
        "description": "Chose No, because the box has four square faces on its sides and two rectangle faces on its top and bottom",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Four squares.",
        "remediation": "Counted the four side faces as squares and the top and bottom as rectangles. The top and bottom are the squares, and the sides are the rectangles."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "C",
    "question": "A classroom door and the classroom board are both rectangles. How many square corners do the door and the board have in all?",
    "options": [
      {
        "text": "The door and the board have \\(12\\) square corners in all",
        "correct": false,
        "feedback": "Chose The door and the board have \\(12\\) square corners in all. Added the \\(4\\) sides of the board to the \\(8\\) corners. Only corners are asked for, so the total is \\(8\\).",
        "misconceptionId": "G4-SOLIDCOUNT:d15-A"
      },
      {
        "text": "The door and the board have \\(4\\) square corners in all",
        "correct": false,
        "feedback": "Chose The door and the board have \\(4\\) square corners in all. Counted the corners of only one rectangle and forgot the other. Both have \\(4\\), so the total is \\(8\\).",
        "misconceptionId": "G4-SOLIDCOUNT:d15-B"
      },
      {
        "text": "The door and the board have \\(6\\) square corners in all",
        "correct": false,
        "feedback": "Chose The door and the board have \\(6\\) square corners in all. Counted the \\(4\\) corners of the door and only the \\(2\\) corners at the top of the board. The board has \\(4\\), so the total is \\(8\\).",
        "misconceptionId": "G4-SOLIDCOUNT:d15-C"
      },
      {
        "text": "The door and the board have \\(8\\) square corners in all",
        "correct": true,
        "feedback": "Correct. Each rectangle has \\(4\\) square corners, and \\(4 + 4 = 8\\), so the door and the board have \\(8\\) square corners in all."
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d15-A",
        "description": "Chose The door and the board have \\(12\\) square corners in all",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the \\(4\\) sides of the board to the \\(8\\) corners.",
        "remediation": "Only corners are asked for, so the total is \\(8\\)."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d15-B",
        "description": "Chose The door and the board have \\(4\\) square corners in all",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the corners of only one rectangle and forgot the other.",
        "remediation": "Both have \\(4\\), so the total is \\(8\\)."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d15-C",
        "description": "Chose The door and the board have \\(6\\) square corners in all",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(4\\) corners of the door and only the \\(2\\) corners at the top of the board.",
        "remediation": "The board has \\(4\\), so the total is \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "tier": "S",
    "question": "A fence all the way round a square home garden is \\(84\\) metres long. How long is one side of the garden?",
    "options": [
      {
        "text": "\\(28\\) metres",
        "correct": false,
        "feedback": "Chose \\(28\\) metres. Divided \\(84\\) by \\(3 = 28\\), sharing the fence among only three sides.",
        "misconceptionId": "G4-PERIMSIDES:d16-A"
      },
      {
        "text": "\\(21\\) metres",
        "correct": true,
        "feedback": "Correct. A square has four equal sides, so \\(84 ÷ 4 = 21\\) metres."
      },
      {
        "text": "\\(42\\) metres",
        "correct": false,
        "feedback": "Chose \\(42\\) metres. Divided \\(84\\) by \\(2 = 42\\), which is a length plus a width, as for a rectangle, and not one side of a square.",
        "misconceptionId": "G4-SHAPENAME:d16-C"
      },
      {
        "text": "\\(80\\) metres",
        "correct": false,
        "feedback": "Chose \\(80\\) metres. Subtracted the number of sides, \\(84 − 4 = 80\\), instead of dividing the fence into equal sides.",
        "misconceptionId": "G4-SHAPENAME:d16-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMSIDES:d16-A",
        "description": "Chose \\(28\\) metres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Divided \\(84\\) by \\(3 = 28\\), sharing the fence among only three sides.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d16-C",
        "description": "Chose \\(42\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Divided \\(84\\) by \\(2 = 42\\), which is a length plus a width, as for a rectangle, and not one side of a square.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d16-D",
        "description": "Chose \\(80\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Subtracted the number of sides, \\(84 − 4 = 80\\), instead of dividing the fence into equal sides.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "tier": "H",
    "question": "A festival stall keeps two cube-shaped gift boxes and one lamp cover shaped like a triangular prism. How many more edges than corners do the three solids have in all?",
    "options": [
      {
        "text": "The three solids have \\(11\\) more edges than corners.",
        "correct": true,
        "feedback": "Correct. Edges are \\(12 + 12 + 9 = 33\\) and corners are \\(8 + 8 + 6 = 22\\), so \\(33 − 22 = 11\\) more edges."
      },
      {
        "text": "The three solids have \\(7\\) more edges than corners.",
        "correct": false,
        "feedback": "Chose \\(7\\) more. Left out the second cube and worked out only \\(12 + 9\\) edges less \\(8 + 6\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d17-B"
      },
      {
        "text": "The three solids have \\(33\\) more edges than corners.",
        "correct": false,
        "feedback": "Chose \\(33\\) more. Added up the edges of the three solids and never took away the corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d17-C"
      },
      {
        "text": "The three solids have \\(12\\) more edges than corners in all.",
        "correct": false,
        "feedback": "Chose \\(12\\) more. Gave the lamp cover the cuboid counts of \\(12\\) edges and \\(8\\) corners, so each solid added \\(4\\) and the total was \\(3 × 4\\).",
        "misconceptionId": "G4-SOLIDCOUNT:d17-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d17-B",
        "description": "Chose The three solids have \\(7\\) more edges than corners.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Left out the second cube and worked out only \\(12 + 9\\) edges less \\(8 + 6\\) corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d17-C",
        "description": "Chose The three solids have \\(33\\) more edges than corners.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added up the edges of the three solids and never took away the corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d17-D",
        "description": "Chose The three solids have \\(12\\) more edges than corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Gave the lamp cover the cuboid counts of \\(12\\) edges and \\(8\\) corners, so each solid added \\(4\\) and the total was \\(3 × 4\\).",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "tier": "H",
    "question": "A hall floor is covered with square tiles in \\(14\\) rows of \\(10\\) tiles. The tiles along the edge of the floor are red and all the tiles inside are white. How many tiles are red?",
    "options": [
      {
        "text": "\\(48\\) tiles",
        "correct": false,
        "feedback": "Chose \\(48\\) tiles. Added the four sides, \\(14 + 10 + 14 + 10 = 48\\), which counts each of the four corner tiles twice.",
        "misconceptionId": "G4-SOLIDCOUNT:d18-A"
      },
      {
        "text": "\\(40\\) tiles",
        "correct": false,
        "feedback": "Chose \\(40\\) tiles. Counted only the tiles between the corners, \\(12 + 12 + 8 + 8 = 40\\), and left out the four corner tiles.",
        "misconceptionId": "G4-SOLIDCOUNT:d18-B"
      },
      {
        "text": "\\(44\\) tiles",
        "correct": true,
        "feedback": "Correct. All tiles are \\(14 × 10 = 140\\) and the white inner tiles are \\(12 × 8 = 96\\), so the red tiles are \\(140 − 96 = 44\\)."
      },
      {
        "text": "\\(96\\) tiles",
        "correct": false,
        "feedback": "Chose \\(96\\) tiles. Multiplied the white inner part, \\(12 × 8 = 96\\), which counts the white tiles and not the red ones.",
        "misconceptionId": "G4-COUNT:d18-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d18-A",
        "description": "Chose \\(48\\) tiles",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the four sides, \\(14 + 10 + 14 + 10 = 48\\), which counts each of the four corner tiles twice.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d18-B",
        "description": "Chose \\(40\\) tiles",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the tiles between the corners, \\(12 + 12 + 8 + 8 = 40\\), and left out the four corner tiles.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-COUNT:d18-D",
        "description": "Chose \\(96\\) tiles",
        "rootCause": "Counting Off-By-One — Multiplied the white inner part, \\(12 × 8 = 96\\), which counts the white tiles and not the red ones.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "S",
    "question": "A window grille has one square panel, one rectangular panel and one triangular panel. Which statement is true about the pairs of parallel sides of the three panels?",
    "options": [
      {
        "text": "The square and rectangular panels have \\(2\\) pairs each, and the triangular panel has \\(1\\) pair",
        "correct": false,
        "feedback": "Chose The square and rectangular panels have \\(2\\) pairs each, and the triangular panel has \\(1\\) pair. Paired the two longest sides of the triangle as if they stood side by side. Any two sides of a triangle meet at a corner, so the triangle has no pair.",
        "misconceptionId": "G4-SHAPENAME:d19-A"
      },
      {
        "text": "The rectangular panel has \\(2\\) pairs, the square panel has \\(1\\) pair and the triangular panel has no pair",
        "correct": false,
        "feedback": "Chose The rectangular panel has \\(2\\) pairs, the square panel has \\(1\\) pair and the triangular panel has no pair. Put the four equal sides of the square into one group. Opposite sides pair up, so the square has \\(2\\) pairs, the same as the rectangle.",
        "misconceptionId": "G4-SHAPENAME:d19-B"
      },
      {
        "text": "All three panels have \\(2\\) pairs, because every panel has sides that face each other",
        "correct": false,
        "feedback": "Chose All three panels have \\(2\\) pairs, because every panel has sides that face each other. Gave the triangle the same pairs as the four-sided panels. A triangle has only \\(3\\) sides and each side meets the other two, so it has none.",
        "misconceptionId": "G4-SHAPENAME:d19-C"
      },
      {
        "text": "The square and rectangular panels have \\(2\\) pairs each, and the triangular panel has no pair",
        "correct": true,
        "feedback": "Correct. A square has \\(2\\) pairs of opposite sides, a rectangle has \\(2\\) pairs, and a triangle has none because any two of its sides meet at a corner."
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d19-A",
        "description": "Chose The square and rectangular panels have \\(2\\) pairs each, and the triangular panel has \\(1\\) pair",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Paired the two longest sides of the triangle as if they stood side by side.",
        "remediation": "Any two sides of a triangle meet at a corner, so the triangle has no pair."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d19-B",
        "description": "Chose The rectangular panel has \\(2\\) pairs, the square panel has \\(1\\) pair and the triangular panel has no pair",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Put the four equal sides of the square into one group.",
        "remediation": "Opposite sides pair up, so the square has \\(2\\) pairs, the same as the rectangle."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d19-C",
        "description": "Chose All three panels have \\(2\\) pairs, because every panel has sides that face each other",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Gave the triangle the same pairs as the four-sided panels.",
        "remediation": "A triangle has only \\(3\\) sides and each side meets the other two, so it has none."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "tier": "H",
    "question": "Two square gardens in a park have sides of \\(17\\) metres and \\(13\\) metres. A rectangular lawn in the park has a distance all the way round equal to the distances round the two square gardens added together. The lawn is \\(27\\) metres wide. How long is the lawn?",
    "options": [
      {
        "text": "\\(30\\) metres",
        "correct": false,
        "feedback": "Chose \\(30\\) metres. Divided the total \\(120\\) by \\(4 = 30\\), as if the lawn were a square, and did not use the width.",
        "misconceptionId": "G4-SHAPENAME:d20-A"
      },
      {
        "text": "\\(33\\) metres",
        "correct": true,
        "feedback": "Correct. Square gardens: \\(17 × 4 = 68\\) and \\(13 × 4 = 52\\), which add to \\(120\\). Half is \\(60\\), a length plus a width, and \\(60 − 27 = 33\\) metres."
      },
      {
        "text": "\\(60\\) metres",
        "correct": false,
        "feedback": "Chose \\(60\\) metres. Halved the total to \\(60\\), which is a length and a width together, and did not take away the width.",
        "misconceptionId": "G4-STOPPED:d20-C"
      },
      {
        "text": "\\(93\\) metres",
        "correct": false,
        "feedback": "Chose \\(93\\) metres. Took the width off the whole total, \\(120 − 27 = 93\\), without halving first.",
        "misconceptionId": "G4-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d20-A",
        "description": "Chose \\(30\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Divided the total \\(120\\) by \\(4 = 30\\), as if the lawn were a square, and did not use the width.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-STOPPED:d20-C",
        "description": "Chose \\(60\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Halved the total to \\(60\\), which is a length and a width together, and did not take away the width.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d20-D",
        "description": "Chose \\(93\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the width off the whole total, \\(120 − 27 = 93\\), without halving first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A kitchen shelf holds three cuboid tiffin boxes and one chocolate box shaped like a triangular prism. How many more edges than corners do the four boxes have in all?",
    "options": [
      {
        "text": "The four boxes have \\(22\\) more edges than corners in all.",
        "correct": false,
        "feedback": "Chose \\(22\\) more. Took away the \\(23\\) faces instead of the \\(30\\) corners, so \\(45 − 23\\) gave the answer.",
        "misconceptionId": "G4-SOLIDCOUNT:r1-A"
      },
      {
        "text": "The four boxes have \\(16\\) more edges than corners.",
        "correct": false,
        "feedback": "Chose \\(16\\) more. Gave the chocolate box the cuboid counts too, so each of the four boxes added \\(4\\) and the total was \\(4 × 4\\).",
        "misconceptionId": "G4-SHAPENAME:r1-B"
      },
      {
        "text": "The four boxes have \\(15\\) more edges than corners.",
        "correct": true,
        "feedback": "Correct. Edges are \\(3 × 12 + 9 = 45\\) and corners are \\(3 × 8 + 6 = 30\\), so \\(45 − 30 = 15\\) more edges."
      },
      {
        "text": "The four boxes have \\(12\\) more edges than corners.",
        "correct": false,
        "feedback": "Chose \\(12\\) more. Worked out \\(3 × 4\\) for the tiffin boxes only and left the chocolate box out.",
        "misconceptionId": "G4-INCOMPLETE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many more edges than corners a group of solids has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r1-A",
        "description": "Chose The four boxes have \\(22\\) more edges than corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took away the \\(23\\) faces instead of the \\(30\\) corners, so \\(45 − 23\\) gave the answer.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r1-B",
        "description": "Chose The four boxes have \\(16\\) more edges than corners.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Gave the chocolate box the cuboid counts too, so each of the four boxes added \\(4\\) and the total was \\(4 × 4\\).",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r1-D",
        "description": "Chose The four boxes have \\(12\\) more edges than corners.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out \\(3 × 4\\) for the tiffin boxes only and left the chocolate box out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A carpet has a pattern of small squares in \\(11\\) rows of \\(16\\) squares. The squares along the edge are blue and all the squares inside are cream. How many squares are blue?",
    "options": [
      {
        "text": "\\(54\\) squares",
        "correct": false,
        "feedback": "Chose \\(54\\) squares. Added the four sides, \\(16 + 11 + 16 + 11 = 54\\), which counts each of the four corner squares twice.",
        "misconceptionId": "G4-PERIMAREA:r2-A"
      },
      {
        "text": "\\(32\\) squares",
        "correct": false,
        "feedback": "Chose \\(32\\) squares. Counted only the two long rows, \\(16 + 16 = 32\\), and left out the two short sides.",
        "misconceptionId": "G4-INCOMPLETE:r2-B"
      },
      {
        "text": "\\(26\\) squares",
        "correct": false,
        "feedback": "Chose \\(26\\) squares. Took only one row and one column off the inside, so the inner part came to \\(15 × 10 = 150\\) and \\(176 − 150 = 26\\).",
        "misconceptionId": "G4-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(50\\) squares",
        "correct": true,
        "feedback": "Correct. All squares are \\(16 × 11 = 176\\) and the cream inner squares are \\(14 × 9 = 126\\), so the blue squares are \\(176 − 126 = 50\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the edge tiles by taking the inner tiles away from all the tiles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMAREA:r2-A",
        "description": "Chose \\(54\\) squares",
        "rootCause": "Perimeter and Area Confused — Added the four sides, \\(16 + 11 + 16 + 11 = 54\\), which counts each of the four corner squares twice.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r2-B",
        "description": "Chose \\(32\\) squares",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the two long rows, \\(16 + 16 = 32\\), and left out the two short sides.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r2-C",
        "description": "Chose \\(26\\) squares",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only one row and one column off the inside, so the inner part came to \\(15 × 10 = 150\\) and \\(176 − 150 = 26\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A signboard shop has one square signboard and one rectangular signboard. Which signboard has more pairs of parallel sides?",
    "options": [
      {
        "text": "Neither has more, because the square signboard and the rectangular signboard each have \\(2\\) pairs of parallel sides",
        "correct": true,
        "feedback": "Correct. Both boards have \\(2\\) pairs of opposite sides, so neither has more."
      },
      {
        "text": "The square signboard has more, because each of its \\(4\\) sides makes a pair",
        "correct": false,
        "feedback": "Chose The square signboard has more, because each of its \\(4\\) sides makes a pair. Counted each side as a pair on the square only. Two sides make a pair, so the square has \\(2\\) pairs, the same as the rectangle.",
        "misconceptionId": "G4-SHAPENAME:r3-B"
      },
      {
        "text": "The rectangular signboard has more, because it is bigger",
        "correct": false,
        "feedback": "Chose The rectangular signboard has more, because it is bigger. Compared the size of the boards and not their sides. Size does not change the pairs, and each board has \\(2\\).",
        "misconceptionId": "G4-COMPARE:r3-C"
      },
      {
        "text": "The rectangular signboard has fewer, because only its two long sides are parallel",
        "correct": false,
        "feedback": "Chose The rectangular signboard has fewer, because only its two long sides are parallel. Left out the two short sides. They face each other too, so the rectangle has \\(2\\) pairs, the same as the square.",
        "misconceptionId": "G4-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the pairs of parallel sides of a square and a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r3-B",
        "description": "Chose The square signboard has more, because each of its \\(4\\) sides makes a pair",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Counted each side as a pair on the square only.",
        "remediation": "Two sides make a pair, so the square has \\(2\\) pairs, the same as the rectangle."
      },
      {
        "misconceptionId": "G4-COMPARE:r3-C",
        "description": "Chose The rectangular signboard has more, because it is bigger",
        "rootCause": "Values Not Actually Compared — Compared the size of the boards and not their sides.",
        "remediation": "Size does not change the pairs, and each board has \\(2\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r3-D",
        "description": "Chose The rectangular signboard has fewer, because only its two long sides are parallel",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the two short sides.",
        "remediation": "They face each other too, so the rectangle has \\(2\\) pairs, the same as the square."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A triangle cut from card is stuck on the classroom board. All three of its sides are \\(20\\) centimetres. Esha says the bottom side lies along the bottom edge of the board, so the triangle has a pair of parallel sides. Which statement is true?",
    "options": [
      {
        "text": "One pair of its sides is parallel, because the bottom side lies along the bottom edge of the board",
        "correct": false,
        "feedback": "Chose One pair of its sides is parallel, because the bottom side lies along the bottom edge of the board. Compared a side of the triangle with the edge of the board. Parallel sides must be two sides of the triangle, and any two of them meet at a corner.",
        "misconceptionId": "G4-SOLIDCOUNT:r4-A"
      },
      {
        "text": "No pair of its sides is parallel, because every pair of sides meets at a corner of the triangle",
        "correct": true,
        "feedback": "Correct. Every pair of sides meets at a corner of the triangle, so no two sides stay apart. The triangle has no parallel sides."
      },
      {
        "text": "Every pair of its sides is perpendicular, because every pair meets at a corner",
        "correct": false,
        "feedback": "Chose Every pair of its sides is perpendicular, because every pair meets at a corner. Called every corner a square corner. Nothing says these corners are square, and meeting at a corner does not make lines perpendicular.",
        "misconceptionId": "G4-PARPERP:r4-C"
      },
      {
        "text": "Two of its sides are parallel, because the third side lies across them like a sleeper across two rails",
        "correct": false,
        "feedback": "Chose Two of its sides are parallel, because the third side lies across them like a sleeper across two rails. Pictured the two slanting sides as rails with the bottom side across them. Those two sides lean together and meet at the top corner.",
        "misconceptionId": "G4-PARPERP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding that a triangle has no pair of parallel sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r4-A",
        "description": "Chose One pair of its sides is parallel, because the bottom side lies along the bottom edge of the board",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Compared a side of the triangle with the edge of the board.",
        "remediation": "Parallel sides must be two sides of the triangle, and any two of them meet at a corner."
      },
      {
        "misconceptionId": "G4-PARPERP:r4-C",
        "description": "Chose Every pair of its sides is perpendicular, because every pair meets at a corner",
        "rootCause": "Parallel and Perpendicular Lines Confused — Called every corner a square corner.",
        "remediation": "Nothing says these corners are square, and meeting at a corner does not make lines perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:r4-D",
        "description": "Chose Two of its sides are parallel, because the third side lies across them like a sleeper across two rails",
        "rootCause": "Parallel and Perpendicular Lines Confused — Pictured the two slanting sides as rails with the bottom side across them.",
        "remediation": "Those two sides lean together and meet at the top corner."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A rectangular tray has a ribbon of \\(76\\) centimetres stuck all the way round its edge. The tray is \\(6\\) centimetres longer than it is wide. How wide is the tray?",
    "options": [
      {
        "text": "\\(19\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(19\\) centimetres. Halved \\(76\\) to \\(38\\) and halved again to \\(19\\), as if the tray were a square, so the extra \\(6\\) centimetres was never used.",
        "misconceptionId": "G4-SHAPENAME:r5-A"
      },
      {
        "text": "\\(22\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(22\\) centimetres. Found the width \\(16\\) correctly, then added the extra \\(6\\) and gave the length of the tray when the question asks for the width.",
        "misconceptionId": "G4-WRONGQ:r5-B"
      },
      {
        "text": "\\(35\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(35\\) centimetres. Took the \\(6\\) away from the whole ribbon, \\(76 − 6 = 70\\), and halved that to \\(35\\), before the ribbon had been halved for one length and one width.",
        "misconceptionId": "G4-OTHER:r5-C"
      },
      {
        "text": "\\(16\\) centimetres",
        "correct": true,
        "feedback": "Correct. Half of the ribbon is a length plus a width: \\(76 ÷ 2 = 38\\). Taking away the extra \\(6\\) leaves two equal widths, \\(38 − 6 = 32\\), and \\(32 ÷ 2 = 16\\) centimetres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the width of a rectangle from its perimeter and how much longer it is than it is wide.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r5-A",
        "description": "Chose \\(19\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Halved \\(76\\) to \\(38\\) and halved again to \\(19\\), as if the tray were a square, so the extra \\(6\\) centimetres was never used.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-WRONGQ:r5-B",
        "description": "Chose \\(22\\) centimetres",
        "rootCause": "Wrong Value Reported — Found the width \\(16\\) correctly, then added the extra \\(6\\) and gave the length of the tray when the question asks for the width.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-OTHER:r5-C",
        "description": "Chose \\(35\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the \\(6\\) away from the whole ribbon, \\(76 − 6 = 70\\), and halved that to \\(35\\), before the ribbon had been halved for one length and one width.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "An old school playground is \\(54\\) metres long and \\(50\\) metres wide. A new playground covers the same area and is \\(60\\) metres long. How far is it all the way round the new playground?",
    "options": [
      {
        "text": "\\(228\\) metres",
        "correct": false,
        "feedback": "Chose \\(228\\) metres. Divided the area \\(2700\\) by \\(50\\), the old width, instead of by \\(60\\), got \\(54\\), and doubled \\(60 + 54 = 114\\) to \\(228\\).",
        "misconceptionId": "G4-WRONGOP:r6-A"
      },
      {
        "text": "\\(210\\) metres",
        "correct": true,
        "feedback": "Correct. The area is \\(54 × 50 = 2700\\), so the new width is \\(2700 ÷ 60 = 45\\) metres, and the distance round is \\(60 + 45 = 105\\) doubled, which is \\(210\\) metres."
      },
      {
        "text": "\\(240\\) metres",
        "correct": false,
        "feedback": "Chose \\(240\\) metres. Took the new playground as a square with sides of \\(60\\) metres, so \\(4 × 60 = 240\\), and never worked out its width.",
        "misconceptionId": "G4-SHAPENAME:r6-C"
      },
      {
        "text": "\\(165\\) metres",
        "correct": false,
        "feedback": "Chose \\(165\\) metres. Added \\(60 + 45 + 60 = 165\\), which counts the new length twice and the new width once and leaves out one width.",
        "misconceptionId": "G4-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the distance round of a second plot that covers the same area as the first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r6-A",
        "description": "Chose \\(228\\) metres",
        "rootCause": "Wrong Operation Substituted — Divided the area \\(2700\\) by \\(50\\), the old width, instead of by \\(60\\), got \\(54\\), and doubled \\(60 + 54 = 114\\) to \\(228\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r6-C",
        "description": "Chose \\(240\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Took the new playground as a square with sides of \\(60\\) metres, so \\(4 × 60 = 240\\), and never worked out its width.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-D",
        "description": "Chose \\(165\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(60 + 45 + 60 = 165\\), which counts the new length twice and the new width once and leaves out one width.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A railway track has two rails, and a wooden sleeper is laid across them. The sleeper meets a rail at a square corner. Which statement says what the sleeper and the rail are, and why?",
    "options": [
      {
        "text": "The sleeper and the rail are perpendicular, because they meet at a square corner",
        "correct": true,
        "feedback": "Correct. Lines that meet at a square corner are perpendicular."
      },
      {
        "text": "The sleeper and the rail are parallel, because the sleepers are spaced the same distance apart",
        "correct": false,
        "feedback": "Chose The sleeper and the rail are parallel, because the sleepers are spaced the same distance apart. Used the spacing between sleepers, which is a fact about two sleepers, for a sleeper and a rail. A sleeper and a rail meet, so they are not parallel.",
        "misconceptionId": "G4-PARPERP:r7-B"
      },
      {
        "text": "The sleeper and the rail are perpendicular, because the sleeper is shorter than the rail",
        "correct": false,
        "feedback": "Chose The sleeper and the rail are perpendicular, because the sleeper is shorter than the rail. Gave a length comparison as the reason. Lines are perpendicular because they meet at a square corner, not because one is shorter.",
        "misconceptionId": "G4-PARPERP:r7-C"
      },
      {
        "text": "The sleeper and the rail are parallel, because they meet at a square corner",
        "correct": false,
        "feedback": "Chose The sleeper and the rail are parallel, because they meet at a square corner. Kept the word parallel although the sleeper crosses the rail at a square corner. Two lines that cross that way are perpendicular.",
        "misconceptionId": "G4-PARPERP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming two lines that meet at a square corner as perpendicular.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:r7-B",
        "description": "Chose The sleeper and the rail are parallel, because the sleepers are spaced the same distance apart",
        "rootCause": "Parallel and Perpendicular Lines Confused — Used the spacing between sleepers, which is a fact about two sleepers, for a sleeper and a rail.",
        "remediation": "A sleeper and a rail meet, so they are not parallel."
      },
      {
        "misconceptionId": "G4-PARPERP:r7-C",
        "description": "Chose The sleeper and the rail are perpendicular, because the sleeper is shorter than the rail",
        "rootCause": "Parallel and Perpendicular Lines Confused — Gave a length comparison as the reason.",
        "remediation": "Lines are perpendicular because they meet at a square corner, not because one is shorter."
      },
      {
        "misconceptionId": "G4-PARPERP:r7-D",
        "description": "Chose The sleeper and the rail are parallel, because they meet at a square corner",
        "rootCause": "Parallel and Perpendicular Lines Confused — Kept the word parallel although the sleeper crosses the rail at a square corner.",
        "remediation": "Two lines that cross that way are perpendicular."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A rectangular rangoli is \\(54\\) centimetres long and \\(38\\) centimetres wide. A corner is left empty for a lamp, a rectangle that is \\(18\\) centimetres along the long side and \\(12\\) centimetres along the short side. The coloured shape now has six straight sides. How long is the border all the way round?",
    "options": [
      {
        "text": "\\(154\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(154\\) centimetres. Took the two lamp lengths off the full rectangle's distance round, \\(184 − 18 − 12 = 154\\), expecting the empty corner to shorten the border.",
        "misconceptionId": "G4-SOLIDCOUNT:r8-A"
      },
      {
        "text": "\\(124\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(124\\) centimetres. Subtracted the distance round the empty corner, \\(18 + 12 = 30\\) doubled to \\(60\\), from \\(184\\), which gives \\(124\\).",
        "misconceptionId": "G4-SOLIDCOUNT:r8-B"
      },
      {
        "text": "\\(184\\) centimetres",
        "correct": true,
        "feedback": "Correct. The border is the same as for the full rectangle: \\(54 + 38 = 92\\), and \\(92\\) doubled is \\(184\\) centimetres."
      },
      {
        "text": "\\(244\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(244\\) centimetres. Added the distance round the empty corner, \\(18 + 12 = 30\\) doubled to \\(60\\), onto \\(184\\), which gives \\(244\\).",
        "misconceptionId": "G4-SOLIDCOUNT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the distance round a shape with a corner cut away.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r8-A",
        "description": "Chose \\(154\\) centimetres",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took the two lamp lengths off the full rectangle's distance round, \\(184 − 18 − 12 = 154\\), expecting the empty corner to shorten the border.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r8-B",
        "description": "Chose \\(124\\) centimetres",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Subtracted the distance round the empty corner, \\(18 + 12 = 30\\) doubled to \\(60\\), from \\(184\\), which gives \\(124\\).",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r8-D",
        "description": "Chose \\(244\\) centimetres",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the distance round the empty corner, \\(18 + 12 = 30\\) doubled to \\(60\\), onto \\(184\\), which gives \\(244\\).",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A triangular napkin has a shortest side of \\(10\\) centimetres. Its middle side is \\(5\\) centimetres longer than the shortest side. Its longest side is twice the middle side, less \\(6\\) centimetres. What is its perimeter?",
    "options": [
      {
        "text": "\\(55\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(55\\) centimetres. Doubled the middle side to get \\(30\\) and used it as the longest side, but the \\(6\\) centimetres still has to be taken away.",
        "misconceptionId": "G4-OTHER:r9-A"
      },
      {
        "text": "\\(49\\) centimetres",
        "correct": true,
        "feedback": "Correct. The middle side is \\(10 + 5 = 15\\), the longest side is \\(2 × 15 − 6 = 24\\), so the perimeter is \\(10 + 15 + 24 = 49\\) centimetres."
      },
      {
        "text": "\\(36\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(36\\) centimetres. Read twice the middle side as \\(2\\) more than it, giving a longest side of \\(15 + 2 − 6 = 11\\), and added \\(10 + 15 + 11\\).",
        "misconceptionId": "G4-DOUBLE:r9-C"
      },
      {
        "text": "\\(25\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(25\\) centimetres. Added the shortest and middle sides, \\(10 + 15\\), and stopped without working out the longest side.",
        "misconceptionId": "G4-STOPPED:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a perimeter when sides are defined from other sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r9-A",
        "description": "Chose \\(55\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Doubled the middle side to get \\(30\\) and used it as the longest side, but the \\(6\\) centimetres still has to be taken away.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-DOUBLE:r9-C",
        "description": "Chose \\(36\\) centimetres",
        "rootCause": "Number Counted Twice or Left Out — Read twice the middle side as \\(2\\) more than it, giving a longest side of \\(15 + 2 − 6 = 11\\), and added \\(10 + 15 + 11\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G4-STOPPED:r9-D",
        "description": "Chose \\(25\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the shortest and middle sides, \\(10 + 15\\), and stopped without working out the longest side.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "Rani says the solid shown, a flat tiffin box, is a cube because its lid is a square. Is Rani right, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 379.545 287.088\" width=\"379.545\" height=\"287.088\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"117.399\" x2=\"319.545\" y2=\"157.548\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"117.399\" x2=\"60\" y2=\"186.939\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"117.399\" x2=\"155\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"157.548\" x2=\"224.545\" y2=\"227.088\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"157.548\" x2=\"319.545\" y2=\"100.149\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"227.088\" x2=\"60\" y2=\"186.939\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"227.088\" x2=\"224.545\" y2=\"169.688\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"186.939\" x2=\"60\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"60\" x2=\"319.545\" y2=\"100.149\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"155\" y1=\"60\" x2=\"60\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"319.545\" y1=\"100.149\" x2=\"224.545\" y2=\"169.688\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"224.545\" y1=\"169.688\" x2=\"60\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "Yes, because a cube has two square faces and four rectangles",
        "correct": false,
        "feedback": "Chose yes, two squares. Described the tiffin box correctly but named it with the word cube. A cube has all six faces square, and this box has four rectangle sides.",
        "misconceptionId": "G4-SHAPENAME:r10-A"
      },
      {
        "text": "No, because only the lid is a square and the other five faces are rectangles",
        "correct": false,
        "feedback": "Chose no, one square. Counted the lid as the only square and left out the base. The base matches the lid, so there are two squares.",
        "misconceptionId": "G4-SHAPENAME:r10-B"
      },
      {
        "text": "No, because only the lid and the base are squares and the four sides are rectangles",
        "correct": true,
        "feedback": "Correct. Only the lid and the base are squares, and the box is shorter than the lid is wide, so the four sides are rectangles. It is a cuboid, not a cube."
      },
      {
        "text": "Yes, because a cube is any box whose lid and base match",
        "correct": false,
        "feedback": "Chose yes, matching faces. Compared the lid with the base and found them equal, then stopped. A cube needs all six faces equal, and the four sides here are rectangles.",
        "misconceptionId": "G4-SOLIDCOUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling a cuboid with two square faces from a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r10-A",
        "description": "Chose Yes, because a cube has two square faces and four rectangles",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Two squares.",
        "remediation": "Described the tiffin box correctly but named it with the word cube. A cube has all six faces square, and this box has four rectangle sides."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r10-B",
        "description": "Chose No, because only the lid is a square and the other five faces are rectangles",
        "rootCause": "Shape Named From Its Look, Not Its Properties — One square.",
        "remediation": "Counted the lid as the only square and left out the base. The base matches the lid, so there are two squares."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r10-D",
        "description": "Chose Yes, because a cube is any box whose lid and base match",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matching faces.",
        "remediation": "Compared the lid with the base and found them equal, then stopped. A cube needs all six faces equal, and the four sides here are rectangles."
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
  title: "Shapes, Perimeter and Area — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every shapes, perimeter and area cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
