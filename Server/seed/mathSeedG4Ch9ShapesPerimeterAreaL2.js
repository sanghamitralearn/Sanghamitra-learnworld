// Shapes, Perimeter and Area — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch09-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch9ShapesPerimeterAreaL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-9-shapes-perimeter-area";
const CHAPTER_NAME = "Shapes, Perimeter and Area";
const LEVEL = 2;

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
    "question": "A triangular flag has sides of \\(14\\) centimetres, \\(14\\) centimetres and \\(9\\) centimetres. What type of triangle is the flag, and why?",
    "options": [
      {
        "text": "The flag is equilateral, because two of its sides are equal",
        "correct": false,
        "feedback": "Chose equilateral. Saw the pair of equal sides and gave the name for three equal sides, but equilateral needs all three sides equal and the third side is \\(9\\) centimetres.",
        "misconceptionId": "G4-PERIMSIDES:w1-A"
      },
      {
        "text": "The flag is scalene, because two of its sides are equal",
        "correct": false,
        "feedback": "Chose scalene with two equal sides. Swapped the two names, but scalene means no two sides are equal and this flag has two sides of \\(14\\) centimetres.",
        "misconceptionId": "G4-SHAPENAME:w1-B"
      },
      {
        "text": "The flag is isosceles, because exactly two of its sides are equal",
        "correct": true,
        "feedback": "Correct. Two sides are \\(14\\) centimetres and the third is \\(9\\) centimetres, so exactly two sides are equal."
      },
      {
        "text": "The flag is scalene, because its three sides are not all equal",
        "correct": false,
        "feedback": "Chose scalene because the sides are not all equal. Compared the lengths and read \"not all equal\" as scalene, but scalene needs no two equal and two sides here are \\(14\\) centimetres.",
        "misconceptionId": "G4-SHAPENAME:w1-D"
      }
    ],
    "retryHint": "List the three sides and mark which of them have the same length.",
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMSIDES:w1-A",
        "description": "Chose The flag is equilateral, because two of its sides are equal",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Saw the pair of equal sides and gave the name for three equal sides, but equilateral needs all three sides equal and the third side is \\(9\\) centimetres.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-SHAPENAME:w1-B",
        "description": "Chose The flag is scalene, because two of its sides are equal",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Swapped the two names, but scalene means no two sides are equal and this flag has two sides of \\(14\\) centimetres.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:w1-D",
        "description": "Chose The flag is scalene, because its three sides are not all equal",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Compared the lengths and read \"not all equal\" as scalene, but scalene needs no two equal and two sides here are \\(14\\) centimetres.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The cylinder shown is a round tiffin tin standing on its flat end. Which pair of views is right?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 269.177\" width=\"310\" height=\"269.177\" role=\"img\" aria-label=\"A solid with two flat circular ends and one curved side, standing on one end, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two flat circular ends and one curved side, standing on one end, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<ellipse class=\"edge-curve\" cx=\"155\" cy=\"100.149\" rx=\"95\" ry=\"40.149\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\"/>\n<path class=\"edge-curve\" d=\"M 60 169.028 A 95 40.149 0 0 0 250 169.028\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\"/>\n<path class=\"edge-hidden\" d=\"M 60 169.028 A 95 40.149 0 0 1 250 169.028\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<line class=\"silhouette\" x1=\"60\" y1=\"100.149\" x2=\"60\" y2=\"169.028\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"silhouette\" x1=\"250\" y1=\"100.149\" x2=\"250\" y2=\"169.028\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The top view is a circle and the front view is a rectangle",
        "correct": true,
        "feedback": "Correct. From above you see the round lid, a circle, and from the front you see the straight side, a rectangle."
      },
      {
        "text": "The top view is a circle and the front view is a circle",
        "correct": false,
        "feedback": "Chose a circle for both. Matched the round shape of the tin to every view. From the front you see the straight side of the tin, which is a rectangle.",
        "misconceptionId": "G4-VIEWNET:w2-B"
      },
      {
        "text": "The top view is a rectangle and the front view is a rectangle",
        "correct": false,
        "feedback": "Chose a rectangle for both. Matched the straight side to every view. From above you see the flat round lid, which is a circle.",
        "misconceptionId": "G4-VIEWNET:w2-C"
      },
      {
        "text": "The top view is a rectangle and the front view is a circle",
        "correct": false,
        "feedback": "Chose a rectangle from the top and a circle from the front. Swapped the two views, giving the side view to the top. From above you see the round lid, so the top view is the circle.",
        "misconceptionId": "G4-VIEWNET:w2-D"
      }
    ],
    "retryHint": "Look at the lid first, then at the side, and name each flat shape you see.",
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-VIEWNET:w2-B",
        "description": "Chose The top view is a circle and the front view is a circle",
        "rootCause": "View or Net of a Solid Misread — Matched the round shape of the tin to every view.",
        "remediation": "From the front you see the straight side of the tin, which is a rectangle."
      },
      {
        "misconceptionId": "G4-VIEWNET:w2-C",
        "description": "Chose The top view is a rectangle and the front view is a rectangle",
        "rootCause": "View or Net of a Solid Misread — Matched the straight side to every view.",
        "remediation": "From above you see the flat round lid, which is a circle."
      },
      {
        "misconceptionId": "G4-VIEWNET:w2-D",
        "description": "Chose The top view is a rectangle and the front view is a circle",
        "rootCause": "View or Net of a Solid Misread — Swapped the two views, giving the side view to the top.",
        "remediation": "From above you see the round lid, so the top view is the circle."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A window grille panel is a square. How many pairs of parallel sides does a square have?",
    "options": [
      {
        "text": "A square has \\(3\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose A square has \\(3\\) pairs of parallel sides. Counted the \\(2\\) pairs of opposite sides and then one more pair of neighbouring sides. Neighbouring sides meet at a corner, so only \\(2\\) pairs are parallel.",
        "misconceptionId": "G4-WRONGOP:w3-A"
      },
      {
        "text": "A square has \\(1\\) pair of parallel sides",
        "correct": false,
        "feedback": "Chose A square has \\(1\\) pair of parallel sides. Put all four equal sides together into one single pair. Opposite sides pair up two by two, so a square has \\(2\\) pairs.",
        "misconceptionId": "G4-SHAPENAME:w3-B"
      },
      {
        "text": "A square has \\(0\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose A square has \\(0\\) pairs of parallel sides. Said a square has only square corners and so no sides that stay apart. Its opposite sides never meet, so they are parallel.",
        "misconceptionId": "G4-PARPERP:w3-C"
      },
      {
        "text": "A square has \\(2\\) pairs of parallel sides",
        "correct": true,
        "feedback": "Correct. Each side has one opposite side facing it, so the \\(4\\) sides make \\(2\\) pairs of parallel sides."
      }
    ],
    "retryHint": "Match each side with the side facing it across the square, then count the matched pairs.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w3-A",
        "description": "Chose A square has \\(3\\) pairs of parallel sides",
        "rootCause": "Wrong Operation Substituted — Counted the \\(2\\) pairs of opposite sides and then one more pair of neighbouring sides.",
        "remediation": "Neighbouring sides meet at a corner, so only \\(2\\) pairs are parallel."
      },
      {
        "misconceptionId": "G4-SHAPENAME:w3-B",
        "description": "Chose A square has \\(1\\) pair of parallel sides",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Put all four equal sides together into one single pair.",
        "remediation": "Opposite sides pair up two by two, so a square has \\(2\\) pairs."
      },
      {
        "misconceptionId": "G4-PARPERP:w3-C",
        "description": "Chose A square has \\(0\\) pairs of parallel sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Said a square has only square corners and so no sides that stay apart.",
        "remediation": "Its opposite sides never meet, so they are parallel."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "The distance all the way round a rectangular jogging track is \\(56\\) metres. The track is \\(18\\) metres long. How wide is it?",
    "options": [
      {
        "text": "\\(14\\) metres",
        "correct": false,
        "feedback": "Chose \\(14\\) metres. Divided \\(56\\) by \\(4 = 14\\), which would be one side of a square track and not the width.",
        "misconceptionId": "G4-SHAPENAME:w4-A"
      },
      {
        "text": "\\(10\\) metres",
        "correct": true,
        "feedback": "Correct. Half of the distance round is one length plus one width: \\(56 ÷ 2 = 28\\), then \\(28 − 18 = 10\\) metres."
      },
      {
        "text": "\\(20\\) metres",
        "correct": false,
        "feedback": "Chose \\(20\\) metres. Took away the length twice, \\(56 − 18 − 18 = 20\\), and did not halve what was left.",
        "misconceptionId": "G4-STOPPED:w4-C"
      },
      {
        "text": "\\(28\\) metres",
        "correct": false,
        "feedback": "Chose \\(28\\) metres. Halved \\(56\\) to get \\(28\\), which is a length and a width together, and did not take away the length.",
        "misconceptionId": "G4-STOPPED:w4-D"
      }
    ],
    "retryHint": "Half of the distance round is one length plus one width. Take away the length you know.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:w4-A",
        "description": "Chose \\(14\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Divided \\(56\\) by \\(4 = 14\\), which would be one side of a square track and not the width.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-STOPPED:w4-C",
        "description": "Chose \\(20\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away the length twice, \\(56 − 18 − 18 = 20\\), and did not halve what was left.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-STOPPED:w4-D",
        "description": "Chose \\(28\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Halved \\(56\\) to get \\(28\\), which is a length and a width together, and did not take away the length.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "The prism shown is a doorstop on the classroom floor. How many faces does the doorstop have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324.697 289.022\" width=\"324.697\" height=\"289.022\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"132.716\" x2=\"264.697\" y2=\"159.482\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"132.716\" x2=\"209.848\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"132.716\" x2=\"60\" y2=\"202.256\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"264.697\" y1=\"159.482\" x2=\"209.848\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"264.697\" y1=\"159.482\" x2=\"169.697\" y2=\"229.022\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"209.848\" y1=\"60\" x2=\"114.848\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"202.256\" x2=\"169.697\" y2=\"229.022\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"202.256\" x2=\"114.848\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"169.697\" y1=\"229.022\" x2=\"114.848\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The doorstop has \\(6\\) faces.",
        "correct": false,
        "feedback": "Chose \\(6\\) faces. Counted the \\(3\\) rectangles and then added the \\(3\\) sides of one triangular end as faces, but the sides of a triangle are not faces.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-A"
      },
      {
        "text": "The doorstop has \\(3\\) faces.",
        "correct": false,
        "feedback": "Chose \\(3\\) faces. Counted only the \\(3\\) rectangles that join the two ends and did not count the two triangular ends as faces.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-B"
      },
      {
        "text": "The doorstop has \\(9\\) faces.",
        "correct": false,
        "feedback": "Chose \\(9\\) faces. Counted the edges of the doorstop in place of its faces, and a triangular prism has \\(9\\) edges but \\(5\\) faces.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-C"
      },
      {
        "text": "The doorstop has \\(5\\) faces.",
        "correct": true,
        "feedback": "Correct. Two triangular ends and three rectangles make \\(2 + 3 = 5\\) faces."
      }
    ],
    "retryHint": "Count the two triangular ends first, then the rectangles that join them.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-A",
        "description": "Chose The doorstop has \\(6\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(3\\) rectangles and then added the \\(3\\) sides of one triangular end as faces, but the sides of a triangle are not faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-B",
        "description": "Chose The doorstop has \\(3\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the \\(3\\) rectangles that join the two ends and did not count the two triangular ends as faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-C",
        "description": "Chose The doorstop has \\(9\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the edges of the doorstop in place of its faces, and a triangular prism has \\(9\\) edges but \\(5\\) faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "Which unit should be used for the area of a postage stamp?",
    "options": [
      {
        "text": "A stamp is measured in square metres, because that is the unit for any flat surface",
        "correct": false,
        "feedback": "Chose A stamp is measured in square metres, because that is the unit for any flat surface. Chose the unit for large ground and did not match the size of a stamp, which is a few centimetres on a side.",
        "misconceptionId": "G4-PERIMAREA:w6-A"
      },
      {
        "text": "A stamp is measured in centimetres, because the sides are small",
        "correct": false,
        "feedback": "Chose A stamp is measured in centimetres, because the sides are small. Chose a length unit for a surface, but area is counted in square units.",
        "misconceptionId": "G4-SHAPENAME:w6-B"
      },
      {
        "text": "A stamp is measured in square centimetres",
        "correct": true,
        "feedback": "Correct. A stamp covers a small flat surface, so its area is counted in square centimetres."
      },
      {
        "text": "A stamp is measured in metres, because a stamp has straight sides",
        "correct": false,
        "feedback": "Chose A stamp is measured in metres, because a stamp has straight sides. Chose a length unit that is far too long for a stamp and is not a square unit.",
        "misconceptionId": "G4-SHAPENAME:w6-D"
      }
    ],
    "retryHint": "Area is counted in square units; pick the square unit that matches the size of the object.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMAREA:w6-A",
        "description": "Chose A stamp is measured in square metres, because that is the unit for any flat surface",
        "rootCause": "Perimeter and Area Confused — Chose the unit for large ground and did not match the size of a stamp, which is a few centimetres on a side.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-SHAPENAME:w6-B",
        "description": "Chose A stamp is measured in centimetres, because the sides are small",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Chose a length unit for a surface, but area is counted in square units.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:w6-D",
        "description": "Chose A stamp is measured in metres, because a stamp has straight sides",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Chose a length unit that is far too long for a stamp and is not a square unit.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A road signboard is a square. How many square corners does a square signboard have?",
    "options": [
      {
        "text": "A square has \\(4\\) square corners",
        "correct": true,
        "feedback": "Correct. A square has \\(4\\) sides, and a square corner sits where each pair of neighbouring sides meets, so it has \\(4\\) square corners."
      },
      {
        "text": "A square has \\(3\\) square corners",
        "correct": false,
        "feedback": "Chose A square has \\(3\\) square corners. Gave the count for a triangle, which has \\(3\\) corners, instead of a square. A square has \\(4\\) sides, so it has \\(4\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:w7-B"
      },
      {
        "text": "A square has \\(16\\) square corners",
        "correct": false,
        "feedback": "Chose A square has \\(16\\) square corners. Multiplied \\(4\\) corners by the \\(4\\) sides, as if each side had its own set of corners. Each corner is shared by two sides, so there are \\(4\\) corners in all.",
        "misconceptionId": "G4-SOLIDCOUNT:w7-C"
      },
      {
        "text": "A square has \\(2\\) square corners",
        "correct": false,
        "feedback": "Chose A square has \\(2\\) square corners. Counted the \\(2\\) pairs of parallel sides instead of the corners. The corners are the points where sides meet, and a square has \\(4\\).",
        "misconceptionId": "G4-PARPERP:w7-D"
      }
    ],
    "retryHint": "Count the places where two sides meet, going once round the shape.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w7-B",
        "description": "Chose A square has \\(3\\) square corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Gave the count for a triangle, which has \\(3\\) corners, instead of a square.",
        "remediation": "A square has \\(4\\) sides, so it has \\(4\\) corners."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w7-C",
        "description": "Chose A square has \\(16\\) square corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Multiplied \\(4\\) corners by the \\(4\\) sides, as if each side had its own set of corners.",
        "remediation": "Each corner is shared by two sides, so there are \\(4\\) corners in all."
      },
      {
        "misconceptionId": "G4-PARPERP:w7-D",
        "description": "Chose A square has \\(2\\) square corners",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted the \\(2\\) pairs of parallel sides instead of the corners.",
        "remediation": "The corners are the points where sides meet, and a square has \\(4\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A square park has sides of \\(20\\) metres. A fence goes all the way round it, with one gap of \\(3\\) metres left open for a gate. How much fencing is needed?",
    "options": [
      {
        "text": "\\(80\\) metres",
        "correct": false,
        "feedback": "Chose \\(80\\) metres. Multiplied \\(20 × 4 = 80\\) and stopped, so the gate gap stayed inside the fence.",
        "misconceptionId": "G4-STOPPED:w8-A"
      },
      {
        "text": "\\(77\\) metres",
        "correct": true,
        "feedback": "Correct. All the way round is \\(20 × 4 = 80\\) metres, and \\(80 − 3 = 77\\) metres of fence."
      },
      {
        "text": "\\(83\\) metres",
        "correct": false,
        "feedback": "Chose \\(83\\) metres. Added the \\(3\\) metres of gap to \\(80\\), as if the gap were extra fencing.",
        "misconceptionId": "G4-JOINTAKE:w8-C"
      },
      {
        "text": "\\(68\\) metres",
        "correct": false,
        "feedback": "Chose \\(68\\) metres. Took \\(3\\) off every side, \\(20 − 3 = 17\\), then multiplied \\(17 × 4 = 68\\), when the gap comes off only once.",
        "misconceptionId": "G4-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Find the distance all the way round first, then think what the open gap does to the fence.",
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w8-A",
        "description": "Chose \\(80\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied \\(20 × 4 = 80\\) and stopped, so the gate gap stayed inside the fence.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-JOINTAKE:w8-C",
        "description": "Chose \\(83\\) metres",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the \\(3\\) metres of gap to \\(80\\), as if the gap were extra fencing.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w8-D",
        "description": "Chose \\(68\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(3\\) off every side, \\(20 − 3 = 17\\), then multiplied \\(17 × 4 = 68\\), when the gap comes off only once.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
    "question": "A set-square is an isosceles triangle with a perimeter of \\(34\\) centimetres. Its two equal sides are its shorter sides, and its longest side is \\(14\\) centimetres. How long is each of the two equal sides?",
    "options": [
      {
        "text": "\\(20\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(20\\) centimetres. Took \\(14\\) away from \\(34\\) and stopped, but that \\(20\\) centimetres is both equal sides together.",
        "misconceptionId": "G4-SHAPENAME:d1-A"
      },
      {
        "text": "\\(24\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(24\\) centimetres. Added \\(14\\) to \\(34\\) to get \\(48\\) and then shared by \\(2\\), but the longest side must be taken away from the perimeter.",
        "misconceptionId": "G4-OTHER:d1-B"
      },
      {
        "text": "\\(10\\) centimetres",
        "correct": true,
        "feedback": "Correct. Take away the longest side: \\(34 − 14 = 20\\). Share between the two equal sides: \\(20 ÷ 2 = 10\\), so each is \\(10\\) centimetres."
      },
      {
        "text": "\\(17\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(17\\) centimetres. Halved the perimeter, \\(34 ÷ 2\\), without taking the longest side away first.",
        "misconceptionId": "G4-INCOMPLETE:d1-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d1-A",
        "description": "Chose \\(20\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Took \\(14\\) away from \\(34\\) and stopped, but that \\(20\\) centimetres is both equal sides together.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-OTHER:d1-B",
        "description": "Chose \\(24\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(14\\) to \\(34\\) to get \\(48\\) and then shared by \\(2\\), but the longest side must be taken away from the perimeter.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d1-D",
        "description": "Chose \\(17\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved the perimeter, \\(34 ÷ 2\\), without taking the longest side away first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A solid stands on a table. Looking down from the top you see a rectangle. Looking from the front you see a triangle. Which solid is it?",
    "options": [
      {
        "text": "The views come from a cuboid",
        "correct": false,
        "feedback": "Chose the cuboid. Matched the rectangle from the top and stopped there. A cuboid gives a rectangle from the front as well, so it does not give a triangle.",
        "misconceptionId": "G4-VIEWNET:d2-A"
      },
      {
        "text": "The views come from a triangular prism",
        "correct": true,
        "feedback": "Correct. A triangle from the front means a triangular end, and a rectangle from the top means a long rectangular face along it, which is a triangular prism."
      },
      {
        "text": "The views come from a cone",
        "correct": false,
        "feedback": "Chose the cone. Matched the triangle from the front and stopped there. A cone gives a circle from the top, so it does not give a rectangle.",
        "misconceptionId": "G4-VIEWNET:d2-C"
      },
      {
        "text": "The views come from a cylinder",
        "correct": false,
        "feedback": "Chose the cylinder. Remembered that a cylinder gives a rectangle and gave that rectangle to the wrong view. A cylinder gives a circle from the top, so it does not fit.",
        "misconceptionId": "G4-VIEWNET:d2-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-VIEWNET:d2-A",
        "description": "Chose The views come from a cuboid",
        "rootCause": "View or Net of a Solid Misread — Matched the rectangle from the top and stopped there.",
        "remediation": "A cuboid gives a rectangle from the front as well, so it does not give a triangle."
      },
      {
        "misconceptionId": "G4-VIEWNET:d2-C",
        "description": "Chose The views come from a cone",
        "rootCause": "View or Net of a Solid Misread — Matched the triangle from the front and stopped there.",
        "remediation": "A cone gives a circle from the top, so it does not give a rectangle."
      },
      {
        "misconceptionId": "G4-VIEWNET:d2-D",
        "description": "Chose The views come from a cylinder",
        "rootCause": "View or Net of a Solid Misread — Remembered that a cylinder gives a rectangle and gave that rectangle to the wrong view.",
        "remediation": "A cylinder gives a circle from the top, so it does not fit."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Four pieces are cut from notebook paper: a rectangle, a square, a leaning four-sided shape with four equal sides, and a triangle. Which piece has no parallel sides?",
    "options": [
      {
        "text": "The rectangle has no parallel sides",
        "correct": false,
        "feedback": "Chose The rectangle has no parallel sides. Believed that a long side and a short side differ in length, so no two sides stay apart. Opposite sides of a rectangle have the same length and are parallel.",
        "misconceptionId": "G4-PARPERP:d3-A"
      },
      {
        "text": "The square has no parallel sides",
        "correct": false,
        "feedback": "Chose The square has no parallel sides. Took a square to have only square corners and left out its parallel sides. Opposite sides of a square never meet, so it has \\(2\\) pairs.",
        "misconceptionId": "G4-PARPERP:d3-B"
      },
      {
        "text": "The leaning four-sided shape has no parallel sides",
        "correct": false,
        "feedback": "Chose The leaning four-sided shape has no parallel sides. Saw the leaning sides and decided none sit side by side. Opposite sides of the leaning shape stay the same distance apart, so they are parallel.",
        "misconceptionId": "G4-SHAPENAME:d3-C"
      },
      {
        "text": "The triangle has no parallel sides",
        "correct": true,
        "feedback": "Correct. A rectangle, a square and the leaning shape each have sides facing each other, but any two sides of a triangle meet at a corner. So the triangle has no parallel sides."
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d3-A",
        "description": "Chose The rectangle has no parallel sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Believed that a long side and a short side differ in length, so no two sides stay apart.",
        "remediation": "Opposite sides of a rectangle have the same length and are parallel."
      },
      {
        "misconceptionId": "G4-PARPERP:d3-B",
        "description": "Chose The square has no parallel sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took a square to have only square corners and left out its parallel sides.",
        "remediation": "Opposite sides of a square never meet, so it has \\(2\\) pairs."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d3-C",
        "description": "Chose The leaning four-sided shape has no parallel sides",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Saw the leaning sides and decided none sit side by side.",
        "remediation": "Opposite sides of the leaning shape stay the same distance apart, so they are parallel."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A triangular plot of land has a fence of \\(120\\) metres all the way round it. Two of its sides are \\(38\\) metres and \\(45\\) metres. How long is the third side?",
    "options": [
      {
        "text": "\\(37\\) metres",
        "correct": true,
        "feedback": "Correct. The two known sides add to \\(38 + 45 = 83\\), and \\(120 − 83 = 37\\) metres."
      },
      {
        "text": "\\(83\\) metres",
        "correct": false,
        "feedback": "Chose \\(83\\) metres. Added the two known sides, \\(38 + 45 = 83\\), and gave that as the third side instead of taking it away from \\(120\\).",
        "misconceptionId": "G4-OPSWAP:d4-B"
      },
      {
        "text": "\\(82\\) metres",
        "correct": false,
        "feedback": "Chose \\(82\\) metres. Took away only one known side, \\(120 − 38 = 82\\), so the \\(45\\) metres of the other side stayed in.",
        "misconceptionId": "G4-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(40\\) metres",
        "correct": false,
        "feedback": "Chose \\(40\\) metres. Divided \\(120\\) by \\(3 = 40\\), taking the three sides to be equal, when the two known sides are not \\(40\\) metres.",
        "misconceptionId": "G4-PERIMSIDES:d4-D"
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d4-B",
        "description": "Chose \\(83\\) metres",
        "rootCause": "Wrong Operation Substituted — Added the two known sides, \\(38 + 45 = 83\\), and gave that as the third side instead of taking it away from \\(120\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d4-C",
        "description": "Chose \\(82\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only one known side, \\(120 − 38 = 82\\), so the \\(45\\) metres of the other side stayed in.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:d4-D",
        "description": "Chose \\(40\\) metres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Divided \\(120\\) by \\(3 = 40\\), taking the three sides to be equal, when the two known sides are not \\(40\\) metres.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A toy box holds one cuboid block and one triangular prism block. How many corners do the two blocks have in all?",
    "options": [
      {
        "text": "The two blocks have \\(17\\) corners in all.",
        "correct": false,
        "feedback": "Chose \\(17\\). Added the \\(8\\) corners of the cuboid to the \\(9\\) edges of the prism, so the prism's edges were used in place of its corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-A"
      },
      {
        "text": "The two blocks have \\(8\\) corners in all.",
        "correct": false,
        "feedback": "Chose \\(8\\). Counted the \\(8\\) corners of the cuboid block alone and never looked at the prism.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-B"
      },
      {
        "text": "The two blocks have \\(14\\) corners in all.",
        "correct": true,
        "feedback": "Correct. The cuboid has \\(8\\) corners and the prism has \\(3 + 3 = 6\\) corners, so \\(8 + 6 = 14\\) corners."
      },
      {
        "text": "The two blocks have \\(11\\) corners in all.",
        "correct": false,
        "feedback": "Chose \\(11\\). Added \\(8\\) to the \\(3\\) corners of one triangular end, so the corners of the other triangle were never counted.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-A",
        "description": "Chose The two blocks have \\(17\\) corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the \\(8\\) corners of the cuboid to the \\(9\\) edges of the prism, so the prism's edges were used in place of its corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-B",
        "description": "Chose The two blocks have \\(8\\) corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(8\\) corners of the cuboid block alone and never looked at the prism.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-D",
        "description": "Chose The two blocks have \\(11\\) corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added \\(8\\) to the \\(3\\) corners of one triangular end, so the corners of the other triangle were never counted.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "Two village fields are rectangles. Field A is \\(50\\) metres long and \\(30\\) metres wide. Field B is \\(45\\) metres long and \\(36\\) metres wide. How many square metres does the larger field cover?",
    "options": [
      {
        "text": "\\(1500\\) square metres",
        "correct": false,
        "feedback": "Chose \\(1500\\) square metres. Picked Field A because its length is longer, then found \\(50 × 30 = 1500\\) without working out Field B.",
        "misconceptionId": "G4-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(162\\) metres",
        "correct": false,
        "feedback": "Chose \\(162\\) metres. Added the four sides of Field B, \\(45 + 36 + 45 + 36 = 162\\), which is the way round and not the ground covered.",
        "misconceptionId": "G4-OTHER:d6-B"
      },
      {
        "text": "\\(81\\) square metres",
        "correct": false,
        "feedback": "Chose \\(81\\) square metres. Added the two sides of Field B, \\(45 + 36 = 81\\), instead of multiplying them.",
        "misconceptionId": "G4-OPSWAP:d6-C"
      },
      {
        "text": "\\(1620\\) square metres",
        "correct": true,
        "feedback": "Correct. Field A is \\(50 × 30 = 1500\\) and Field B is \\(45 × 36 = 1620\\), and \\(1620\\) is the larger, so the larger field covers \\(1620\\) square metres."
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d6-A",
        "description": "Chose \\(1500\\) square metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked Field A because its length is longer, then found \\(50 × 30 = 1500\\) without working out Field B.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d6-B",
        "description": "Chose \\(162\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the four sides of Field B, \\(45 + 36 + 45 + 36 = 162\\), which is the way round and not the ground covered.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:d6-C",
        "description": "Chose \\(81\\) square metres",
        "rootCause": "Wrong Operation Substituted — Added the two sides of Field B, \\(45 + 36 = 81\\), instead of multiplying them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A road sign is a triangle with sides of \\(12\\) centimetres, \\(20\\) centimetres and \\(12\\) centimetres. What type of triangle is the sign, and why?",
    "options": [
      {
        "text": "The sign is isosceles, because exactly two of its sides are equal",
        "correct": true,
        "feedback": "Correct. The two sides of \\(12\\) centimetres are equal and the \\(20\\) centimetre side is different, so exactly two sides are equal."
      },
      {
        "text": "The sign is equilateral, because it has three sides",
        "correct": false,
        "feedback": "Chose equilateral because it has three sides. Counted the sides and used the three as the name, but equilateral means all three sides are the same length.",
        "misconceptionId": "G4-PERIMSIDES:d7-B"
      },
      {
        "text": "The sign is scalene, because its first two sides are different",
        "correct": false,
        "feedback": "Chose scalene because the first two sides differ. Compared only \\(12\\) and \\(20\\) and stopped, so the equal pair at the two ends was missed.",
        "misconceptionId": "G4-STOPPED:d7-C"
      },
      {
        "text": "The sign is scalene, because one side is much longer than the other two",
        "correct": false,
        "feedback": "Chose scalene because one side is much longer. Looked at the \\(20\\) centimetre side and called the triangle scalene, but the two \\(12\\) centimetre sides are equal.",
        "misconceptionId": "G4-SHAPENAME:d7-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMSIDES:d7-B",
        "description": "Chose The sign is equilateral, because it has three sides",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Counted the sides and used the three as the name, but equilateral means all three sides are the same length.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-STOPPED:d7-C",
        "description": "Chose The sign is scalene, because its first two sides are different",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Compared only \\(12\\) and \\(20\\) and stopped, so the equal pair at the two ends was missed.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d7-D",
        "description": "Chose The sign is scalene, because one side is much longer than the other two",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Looked at the \\(20\\) centimetre side and called the triangle scalene, but the two \\(12\\) centimetre sides are equal.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A chalk box is a cuboid. Its top and bottom are squares and its four sides are long rectangles. How many of the faces in its net are long rectangles?",
    "options": [
      {
        "text": "\\(3\\) long rectangles in the net",
        "correct": false,
        "feedback": "Chose \\(3\\) long rectangles. Shared the \\(6\\) faces equally between the squares and the rectangles, \\(6 ÷ 2 = 3\\). The squares are only \\(2\\) of the \\(6\\), so \\(4\\) are left.",
        "misconceptionId": "G4-SOLIDCOUNT:d8-A"
      },
      {
        "text": "\\(4\\) long rectangles in the net",
        "correct": true,
        "feedback": "Correct. The net has \\(6\\) faces and \\(2\\) are squares, so \\(6 − 2 = 4\\) faces are long rectangles."
      },
      {
        "text": "\\(2\\) long rectangles in the net",
        "correct": false,
        "feedback": "Chose \\(2\\) long rectangles. Counted the pairs of square faces and gave that number to the rectangles. The two squares are one pair, and the other \\(4\\) faces are the long rectangles.",
        "misconceptionId": "G4-SOLIDCOUNT:d8-C"
      },
      {
        "text": "\\(6\\) long rectangles in the net",
        "correct": false,
        "feedback": "Chose \\(6\\) long rectangles. Counted every face of the net as a long rectangle. Two of the six faces are squares, so they are not long rectangles.",
        "misconceptionId": "G4-VIEWNET:d8-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d8-A",
        "description": "Chose \\(3\\) long rectangles in the net",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Shared the \\(6\\) faces equally between the squares and the rectangles, \\(6 ÷ 2 = 3\\).",
        "remediation": "The squares are only \\(2\\) of the \\(6\\), so \\(4\\) are left."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d8-C",
        "description": "Chose \\(2\\) long rectangles in the net",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the pairs of square faces and gave that number to the rectangles.",
        "remediation": "The two squares are one pair, and the other \\(4\\) faces are the long rectangles."
      },
      {
        "misconceptionId": "G4-VIEWNET:d8-D",
        "description": "Chose \\(6\\) long rectangles in the net",
        "rootCause": "View or Net of a Solid Misread — Counted every face of the net as a long rectangle.",
        "remediation": "Two of the six faces are squares, so they are not long rectangles."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Four pairs of lines are described. Which pair is parallel?",
    "options": [
      {
        "text": "Two neighbouring bars of a window grille that run up and down are parallel",
        "correct": true,
        "feedback": "Correct. Two neighbouring bars that run up and down stay the same distance apart and never meet, so they are parallel."
      },
      {
        "text": "Two sides of a triangular road sign are parallel",
        "correct": false,
        "feedback": "Chose Two sides of a triangular road sign are parallel. Took two sides of a triangle to be side by side, but they join at a corner of the sign, so they meet.",
        "misconceptionId": "G4-SOLIDCOUNT:d9-B"
      },
      {
        "text": "The rail of a railway track and a sleeper laid across it are parallel",
        "correct": false,
        "feedback": "Chose The rail of a railway track and a sleeper laid across it are parallel. Used parallel for a rail and a sleeper that meet at a square corner. Those two are perpendicular.",
        "misconceptionId": "G4-PARPERP:d9-C"
      },
      {
        "text": "The top edge and a side edge of a notebook cover are parallel",
        "correct": false,
        "feedback": "Chose The top edge and a side edge of a notebook cover are parallel. Called the top edge and a side edge parallel, but they meet at a square corner of the cover, so they are perpendicular.",
        "misconceptionId": "G4-PARPERP:d9-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d9-B",
        "description": "Chose Two sides of a triangular road sign are parallel",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took two sides of a triangle to be side by side, but they join at a corner of the sign, so they meet.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-PARPERP:d9-C",
        "description": "Chose The rail of a railway track and a sleeper laid across it are parallel",
        "rootCause": "Parallel and Perpendicular Lines Confused — Used parallel for a rail and a sleeper that meet at a square corner.",
        "remediation": "Those two are perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:d9-D",
        "description": "Chose The top edge and a side edge of a notebook cover are parallel",
        "rootCause": "Parallel and Perpendicular Lines Confused — Called the top edge and a side edge parallel, but they meet at a square corner of the cover, so they are perpendicular.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A rangoli has a border with five straight sides. Going round in order, the sides are \\(32\\) centimetres, \\(35\\) centimetres, \\(41\\) centimetres, \\(38\\) centimetres and \\(44\\) centimetres. How long is the border all the way round?",
    "options": [
      {
        "text": "\\(158\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(158\\) centimetres. Added the last four sides, \\(35 + 41 + 38 + 44 = 158\\), and left out the \\(32\\)-centimetre side.",
        "misconceptionId": "G4-INCOMPLETE:d10-A"
      },
      {
        "text": "\\(190\\) centimetres",
        "correct": true,
        "feedback": "Correct. Adding the five sides: \\(32 + 35 + 41 = 108\\) and \\(38 + 44 = 82\\), then \\(108 + 82 = 190\\) centimetres."
      },
      {
        "text": "\\(160\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(160\\) centimetres. Multiplied the shortest side by \\(5\\), \\(32 × 5 = 160\\), as if all five sides were equal.",
        "misconceptionId": "G4-OTHER:d10-C"
      },
      {
        "text": "\\(220\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(220\\) centimetres. Multiplied the longest side by \\(5\\), \\(44 × 5 = 220\\), as if every side were as long as the biggest one.",
        "misconceptionId": "G4-OTHER:d10-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d10-A",
        "description": "Chose \\(158\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the last four sides, \\(35 + 41 + 38 + 44 = 158\\), and left out the \\(32\\)-centimetre side.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d10-C",
        "description": "Chose \\(160\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the shortest side by \\(5\\), \\(32 × 5 = 160\\), as if all five sides were equal.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d10-D",
        "description": "Chose \\(220\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the longest side by \\(5\\), \\(44 × 5 = 220\\), as if every side were as long as the biggest one.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A display block on a festival stall has five flat faces. Two of the faces are triangles and three are rectangles. Which solid is the block?",
    "options": [
      {
        "text": "The block with two triangles and three rectangles is a cuboid.",
        "correct": false,
        "feedback": "Chose the cuboid. Went by the rectangular faces alone and skipped the two triangles, but a cuboid has six faces, all rectangles.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-A"
      },
      {
        "text": "The block with two triangles and three rectangles is a cone.",
        "correct": false,
        "feedback": "Chose the cone. Matched the triangle clue to a pointed top, but a cone has one flat circle and one curved face, and no rectangle.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-B"
      },
      {
        "text": "The block with two triangles and three rectangles is a cylinder.",
        "correct": false,
        "feedback": "Chose the cylinder. Went by the two matching end faces, but a cylinder has circles at its ends and a curved side, not flat rectangles.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-C"
      },
      {
        "text": "The block with two triangles and three rectangles is a triangular prism.",
        "correct": true,
        "feedback": "Correct. Two triangles and three rectangles make \\(5\\) faces, which is a triangular prism."
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-A",
        "description": "Chose The block with two triangles and three rectangles is a cuboid.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Went by the rectangular faces alone and skipped the two triangles, but a cuboid has six faces, all rectangles.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-B",
        "description": "Chose The block with two triangles and three rectangles is a cone.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matched the triangle clue to a pointed top, but a cone has one flat circle and one curved face, and no rectangle.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-C",
        "description": "Chose The block with two triangles and three rectangles is a cylinder.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Went by the two matching end faces, but a cylinder has circles at its ends and a curved side, not flat rectangles.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A hall floor is \\(18\\) metres long and \\(12\\) metres wide. A carpet covers half of the floor. How many square metres does the carpet cover?",
    "options": [
      {
        "text": "\\(216\\) square metres",
        "correct": false,
        "feedback": "Chose \\(216\\) square metres. Multiplied \\(18 × 12 = 216\\) and gave the area of the whole floor, but the carpet covers only half of it.",
        "misconceptionId": "G4-PERIMAREA:d12-A"
      },
      {
        "text": "\\(120\\) square metres",
        "correct": false,
        "feedback": "Chose \\(120\\) square metres. Rounded \\(18\\) up to \\(20\\), found \\(20 × 12 = 240\\) and took half of it, so the rounding was never put right.",
        "misconceptionId": "G4-INCOMPLETE:d12-B"
      },
      {
        "text": "\\(108\\) square metres",
        "correct": true,
        "feedback": "Correct. The floor is \\(18 × 12 = 216\\) square metres and half of \\(216\\) is \\(108\\), so the carpet covers \\(108\\) square metres."
      },
      {
        "text": "\\(60\\) metres",
        "correct": false,
        "feedback": "Chose \\(60\\) metres. Added all four sides, \\(18 + 12 + 18 + 12 = 60\\), which is the way round the floor and not the area the carpet covers.",
        "misconceptionId": "G4-PERIMAREA:d12-D"
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMAREA:d12-A",
        "description": "Chose \\(216\\) square metres",
        "rootCause": "Perimeter and Area Confused — Multiplied \\(18 × 12 = 216\\) and gave the area of the whole floor, but the carpet covers only half of it.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d12-B",
        "description": "Chose \\(120\\) square metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Rounded \\(18\\) up to \\(20\\), found \\(20 × 12 = 240\\) and took half of it, so the rounding was never put right.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-PERIMAREA:d12-D",
        "description": "Chose \\(60\\) metres",
        "rootCause": "Perimeter and Area Confused — Added all four sides, \\(18 + 12 + 18 + 12 = 60\\), which is the way round the floor and not the area the carpet covers.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A notice board is a rectangle. Two triangular pennants hang beside it as separate pieces. How many corners do the three shapes have in all?",
    "options": [
      {
        "text": "\\(7\\) corners",
        "correct": false,
        "feedback": "Chose \\(7\\) corners. Added the \\(4\\) corners of the board to the \\(3\\) corners of one pennant, but there are two pennants.",
        "misconceptionId": "G4-SOLIDCOUNT:d13-A"
      },
      {
        "text": "\\(12\\) corners",
        "correct": false,
        "feedback": "Chose \\(12\\) corners. Gave every shape \\(4\\) corners and worked \\(3 × 4\\), but a triangle has only \\(3\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d13-B"
      },
      {
        "text": "\\(6\\) corners",
        "correct": false,
        "feedback": "Chose \\(6\\) corners. Added the corners of the two pennants, \\(3 + 3\\), and left the board out of the count.",
        "misconceptionId": "G4-SOLIDCOUNT:d13-C"
      },
      {
        "text": "\\(10\\) corners",
        "correct": true,
        "feedback": "Correct. The board has \\(4\\) corners and each pennant has \\(3\\), so \\(4 + 3 + 3 = 10\\) corners."
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d13-A",
        "description": "Chose \\(7\\) corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the \\(4\\) corners of the board to the \\(3\\) corners of one pennant, but there are two pennants.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d13-B",
        "description": "Chose \\(12\\) corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Gave every shape \\(4\\) corners and worked \\(3 × 4\\), but a triangle has only \\(3\\) corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d13-C",
        "description": "Chose \\(6\\) corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the corners of the two pennants, \\(3 + 3\\), and left the board out of the count.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The net shown is made of squares joined edge to edge. Does the net shown fold into a cube, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 312 152\" width=\"312\" height=\"152\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 6 squares in columns 1 to 6.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"false\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 6 squares in columns 1 to 6.</title>\n<polygon class=\"face\" points=\"60,60 92,60 92,92 60,92\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,60 156,60 156,92 124,92\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,60 188,60 188,92 156,92\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"188,60 220,60 220,92 188,92\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"220,60 252,60 252,92 220,92\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "Yes, because it has six squares and a cube has six faces",
        "correct": false,
        "feedback": "Chose yes, six squares. Counted six squares and matched them to the six faces of a cube, then stopped. The count is right but the arrangement is not, because in the row the fifth square lands on the first when it is wrapped round.",
        "misconceptionId": "G4-SHAPENAME:d14-A"
      },
      {
        "text": "Yes, because every square is joined to the next one along an edge",
        "correct": false,
        "feedback": "Chose yes, joined edge to edge. Checked only that each square touches the next one. A net must also wrap round without overlapping, and in this row two squares are left with no free face after four squares.",
        "misconceptionId": "G4-SOLIDCOUNT:d14-B"
      },
      {
        "text": "No, because the squares wrap round and the fifth square lands on the first",
        "correct": true,
        "feedback": "Correct. Four squares wrap round like a belt, and then the fifth square lands on the first, so the row overlaps itself and cannot close the cube."
      },
      {
        "text": "No, because a net of a cube must have its squares in a cross shape",
        "correct": false,
        "feedback": "Chose no, cross shape. Gave the right verdict but a false reason. Other arrangements of six squares fold into a cube too, so the reason is the overlap and not a missing cross.",
        "misconceptionId": "G4-SHAPENAME:d14-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d14-A",
        "description": "Chose Yes, because it has six squares and a cube has six faces",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Six squares.",
        "remediation": "Counted six squares and matched them to the six faces of a cube, then stopped. The count is right but the arrangement is not, because in the row the fifth square lands on the first when it is wrapped round."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d14-B",
        "description": "Chose Yes, because every square is joined to the next one along an edge",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Joined edge to edge.",
        "remediation": "Checked only that each square touches the next one. A net must also wrap round without overlapping, and in this row two squares are left with no free face after four squares."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d14-D",
        "description": "Chose No, because a net of a cube must have its squares in a cross shape",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Cross shape.",
        "remediation": "Gave the right verdict but a false reason. Other arrangements of six squares fold into a cube too, so the reason is the overlap and not a missing cross."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A classroom door is a rectangle, \\(2\\) metres tall and \\(1\\) metre wide. How many pairs of parallel edges and how many square corners does the door have?",
    "options": [
      {
        "text": "The door has \\(2\\) pairs of parallel edges and \\(4\\) square corners",
        "correct": true,
        "feedback": "Correct. The \\(4\\) edges make \\(2\\) opposite pairs, and a square corner sits at each of the \\(4\\) places where edges meet."
      },
      {
        "text": "The door has \\(4\\) pairs of parallel edges and \\(4\\) square corners",
        "correct": false,
        "feedback": "Chose The door has \\(4\\) pairs of parallel edges and \\(4\\) square corners. Counted each of the \\(4\\) edges as its own pair of parallel edges. Two edges make one pair, so \\(4\\) edges give \\(2\\) pairs.",
        "misconceptionId": "G4-PARPERP:d15-B"
      },
      {
        "text": "The door has \\(2\\) pairs of parallel edges and \\(2\\) square corners",
        "correct": false,
        "feedback": "Chose The door has \\(2\\) pairs of parallel edges and \\(2\\) square corners. Counted only the two corners at the top of the door. The bottom corners are square too, so the door has \\(4\\).",
        "misconceptionId": "G4-SOLIDCOUNT:d15-C"
      },
      {
        "text": "The door has \\(1\\) pair of parallel edges and \\(4\\) square corners",
        "correct": false,
        "feedback": "Chose The door has \\(1\\) pair of parallel edges and \\(4\\) square corners. Paired only the two tall edges and ignored the top and bottom edges. Those two face each other as well, so there are \\(2\\) pairs.",
        "misconceptionId": "G4-SOLIDCOUNT:d15-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d15-B",
        "description": "Chose The door has \\(4\\) pairs of parallel edges and \\(4\\) square corners",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted each of the \\(4\\) edges as its own pair of parallel edges.",
        "remediation": "Two edges make one pair, so \\(4\\) edges give \\(2\\) pairs."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d15-C",
        "description": "Chose The door has \\(2\\) pairs of parallel edges and \\(2\\) square corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the two corners at the top of the door.",
        "remediation": "The bottom corners are square too, so the door has \\(4\\)."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d15-D",
        "description": "Chose The door has \\(1\\) pair of parallel edges and \\(4\\) square corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Paired only the two tall edges and ignored the top and bottom edges.",
        "remediation": "Those two face each other as well, so there are \\(2\\) pairs."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A school ground is \\(55\\) metres long and \\(38\\) metres wide. A fence goes all the way round it except for a gate gap of \\(4\\) metres. How long is the fence?",
    "options": [
      {
        "text": "\\(186\\) metres",
        "correct": false,
        "feedback": "Chose \\(186\\) metres. Worked out \\(55 + 38 = 93\\) and doubled it to \\(186\\), but the gate gap was not taken away.",
        "misconceptionId": "G4-OTHER:d16-A"
      },
      {
        "text": "\\(182\\) metres",
        "correct": true,
        "feedback": "Correct. All the way round: \\(55 + 38 = 93\\), doubled is \\(186\\); then \\(186 − 4 = 182\\) metres."
      },
      {
        "text": "\\(190\\) metres",
        "correct": false,
        "feedback": "Chose \\(190\\) metres. Took the doubled total \\(186\\) and added the \\(4\\)-metre gap, as if the gap needed extra fence.",
        "misconceptionId": "G4-OTHER:d16-C"
      },
      {
        "text": "\\(144\\) metres",
        "correct": false,
        "feedback": "Chose \\(144\\) metres. Added \\(55 + 55 + 38 = 148\\), which leaves out a short side, and then took away \\(4\\).",
        "misconceptionId": "G4-PERIMSIDES:d16-D"
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d16-A",
        "description": "Chose \\(186\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Worked out \\(55 + 38 = 93\\) and doubled it to \\(186\\), but the gate gap was not taken away.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d16-C",
        "description": "Chose \\(190\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the doubled total \\(186\\) and added the \\(4\\)-metre gap, as if the gap needed extra fence.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:d16-D",
        "description": "Chose \\(144\\) metres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added \\(55 + 55 + 38 = 148\\), which leaves out a short side, and then took away \\(4\\).",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "The cone shown is a party hat from the toy box. The hat lies on its side on the floor and is pushed, and then it stands on its flat base and is pushed. What does the hat do in each push?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 332.347\" width=\"310\" height=\"332.347\" role=\"img\" aria-label=\"A solid with one flat circular base and one curved side that rises to a point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with one flat circular base and one curved side that rises to a point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<path class=\"edge-curve\" d=\"M 62.618 222.838 A 95 40.149 0 1 0 247.382 222.838\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\"/>\n<path class=\"edge-hidden\" d=\"M 62.618 222.838 A 95 40.149 0 0 1 247.382 222.838\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<line class=\"silhouette\" x1=\"155\" y1=\"60\" x2=\"62.618\" y2=\"222.838\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"silhouette\" x1=\"155\" y1=\"60\" x2=\"247.382\" y2=\"222.838\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The hat slides when it lies on its side and rolls when it stands on its base.",
        "correct": false,
        "feedback": "Chose \"slides on its side, rolls on its base\". Matched each push to the wrong face, because the curved face rolls and the flat face slides.",
        "misconceptionId": "G4-SOLIDCOUNT:d17-A"
      },
      {
        "text": "The hat slides in both pushes.",
        "correct": false,
        "feedback": "Chose \"slides in both\". Counted only the flat base and ignored the curved side that lets a cone roll.",
        "misconceptionId": "G4-SHAPENAME:d17-B"
      },
      {
        "text": "The hat rolls in both pushes.",
        "correct": false,
        "feedback": "Chose \"rolls in both\". Treated the cone as round everywhere, but the flat base cannot roll, and the cone slides when it stands on it.",
        "misconceptionId": "G4-SHAPENAME:d17-C"
      },
      {
        "text": "The hat rolls when it lies on its side and slides when it stands on its base.",
        "correct": true,
        "feedback": "Correct. The curved side turns, so the lying hat rolls, and the flat base rests on the floor, so the standing hat slides."
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d17-A",
        "description": "Chose The hat slides when it lies on its side and rolls when it stands on its base.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Rolls on its base\".",
        "remediation": "Matched each push to the wrong face, because the curved face rolls and the flat face slides."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d17-B",
        "description": "Chose The hat slides in both pushes.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Counted only the flat base and ignored the curved side that lets a cone roll.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d17-C",
        "description": "Chose The hat rolls in both pushes.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Treated the cone as round everywhere, but the flat base cannot roll, and the cone slides when it stands on it.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A rectangular village plot covers \\(1800\\) square metres. It is \\(40\\) metres long. How wide is the plot?",
    "options": [
      {
        "text": "\\(36\\) metres",
        "correct": false,
        "feedback": "Chose \\(36\\) metres. Used \\(50\\) in place of \\(40\\) as the divisor, so \\(1800 ÷ 50 = 36\\) and the plot came out too narrow.",
        "misconceptionId": "G4-OTHER:d18-A"
      },
      {
        "text": "\\(45\\) metres",
        "correct": true,
        "feedback": "Correct. Area ÷ length is \\(1800 ÷ 40 = 45\\), so the plot is \\(45\\) metres wide."
      },
      {
        "text": "\\(1760\\) metres",
        "correct": false,
        "feedback": "Chose \\(1760\\) metres. Subtracted \\(40\\) from \\(1800\\) to get \\(1760\\), but a missing side comes from dividing the area by the other side.",
        "misconceptionId": "G4-OTHER:d18-C"
      },
      {
        "text": "\\(450\\) metres",
        "correct": false,
        "feedback": "Chose \\(450\\) metres. Divided \\(1800\\) by \\(4\\), the tens digit of \\(40\\), instead of by the whole length \\(40\\).",
        "misconceptionId": "G4-WRONGOP:d18-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d18-A",
        "description": "Chose \\(36\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Used \\(50\\) in place of \\(40\\) as the divisor, so \\(1800 ÷ 50 = 36\\) and the plot came out too narrow.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d18-C",
        "description": "Chose \\(1760\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted \\(40\\) from \\(1800\\) to get \\(1760\\), but a missing side comes from dividing the area by the other side.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGOP:d18-D",
        "description": "Chose \\(450\\) metres",
        "rootCause": "Wrong Operation Substituted — Divided \\(1800\\) by \\(4\\), the tens digit of \\(40\\), instead of by the whole length \\(40\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A paper triangle on a string is isosceles. Its two equal sides are \\(15\\) centimetres each and its perimeter is \\(39\\) centimetres. How long is the third side?",
    "options": [
      {
        "text": "\\(9\\) centimetres",
        "correct": true,
        "feedback": "Correct. The two equal sides make \\(15 + 15 = 30\\), so the third side is \\(39 − 30 = 9\\) centimetres."
      },
      {
        "text": "\\(30\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(30\\) centimetres. Added the two equal sides, \\(15 + 15\\), and gave that as the answer without taking it from \\(39\\).",
        "misconceptionId": "G4-SHAPENAME:d19-B"
      },
      {
        "text": "\\(13\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(13\\) centimetres. Shared \\(39\\) by \\(3\\) as if all three sides were equal, but the third side is not the same as the equal sides.",
        "misconceptionId": "G4-PERIMSIDES:d19-C"
      },
      {
        "text": "\\(24\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(24\\) centimetres. Took only one equal side of \\(15\\) away from \\(39\\), but both equal sides are part of the perimeter.",
        "misconceptionId": "G4-SHAPENAME:d19-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d19-B",
        "description": "Chose \\(30\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Added the two equal sides, \\(15 + 15\\), and gave that as the answer without taking it from \\(39\\).",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:d19-C",
        "description": "Chose \\(13\\) centimetres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Shared \\(39\\) by \\(3\\) as if all three sides were equal, but the third side is not the same as the equal sides.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d19-D",
        "description": "Chose \\(24\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Took only one equal side of \\(15\\) away from \\(39\\), but both equal sides are part of the perimeter.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A child looks at a solid from above and from the front. The child draws a circle for the top view and a rectangle for the front view. What did the child look at?",
    "options": [
      {
        "text": "The child looked at a cuboid",
        "correct": false,
        "feedback": "Chose the cuboid. Followed the rectangle drawn for the front and let it settle the whole answer. A cuboid seen from above gives a rectangle, never the circle the child drew.",
        "misconceptionId": "G4-SHAPENAME:d20-A"
      },
      {
        "text": "The child looked at a cone",
        "correct": false,
        "feedback": "Chose the cone. Followed the circle drawn for the top and pictured the pointed shape of a party hat. A cone seen from the front gives a triangle, not the rectangle the child drew.",
        "misconceptionId": "G4-SHAPENAME:d20-B"
      },
      {
        "text": "The child looked at a cylinder",
        "correct": true,
        "feedback": "Correct. A circle from the top and a rectangle from the front come from a cylinder standing on its flat end."
      },
      {
        "text": "The child looked at a sphere",
        "correct": false,
        "feedback": "Chose the sphere. Decided that anything round from above is a ball and so looks round from every side. A sphere seen from the front gives a circle, so it cannot give a rectangle.",
        "misconceptionId": "G4-VIEWNET:d20-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d20-A",
        "description": "Chose The child looked at a cuboid",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Followed the rectangle drawn for the front and let it settle the whole answer.",
        "remediation": "A cuboid seen from above gives a rectangle, never the circle the child drew."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d20-B",
        "description": "Chose The child looked at a cone",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Followed the circle drawn for the top and pictured the pointed shape of a party hat.",
        "remediation": "A cone seen from the front gives a triangle, not the rectangle the child drew."
      },
      {
        "misconceptionId": "G4-VIEWNET:d20-D",
        "description": "Chose The child looked at a sphere",
        "rootCause": "View or Net of a Solid Misread — Decided that anything round from above is a ball and so looks round from every side.",
        "remediation": "A sphere seen from the front gives a circle, so it cannot give a rectangle."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A grille maker cuts four metal plates: a rectangle, a leaning four-sided plate with four equal sides, a triangle with one square corner, and a triangle with sides of \\(7\\) centimetres, \\(7\\) centimetres and \\(10\\) centimetres. Which plate has both parallel sides and square corners?",
    "options": [
      {
        "text": "The triangle with one square corner has both parallel sides and square corners",
        "correct": false,
        "feedback": "Chose The triangle with one square corner has both parallel sides and square corners. Took one square corner to mean that sides stay apart too. Every pair of sides in a triangle meets at a corner, so it has no parallel sides.",
        "misconceptionId": "G4-PARPERP:d21-A"
      },
      {
        "text": "The leaning four-sided plate has both parallel sides and square corners",
        "correct": false,
        "feedback": "Chose The leaning four-sided plate has both parallel sides and square corners. Read four equal sides as a square, so its corners looked square. The leaning plate has parallel sides but its corners are not square.",
        "misconceptionId": "G4-SOLIDCOUNT:d21-B"
      },
      {
        "text": "The triangle with two equal sides has both parallel sides and square corners",
        "correct": false,
        "feedback": "Chose The triangle with two equal sides has both parallel sides and square corners. Treated the two sides of \\(7\\) centimetres as parallel because they match in length. They meet at a corner, and no corner of this triangle is a square corner.",
        "misconceptionId": "G4-PARPERP:d21-C"
      },
      {
        "text": "The rectangle has both parallel sides and square corners",
        "correct": true,
        "feedback": "Correct. Opposite sides of a rectangle stay the same distance apart, and all \\(4\\) corners are square, so it has both."
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d21-A",
        "description": "Chose The triangle with one square corner has both parallel sides and square corners",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took one square corner to mean that sides stay apart too.",
        "remediation": "Every pair of sides in a triangle meets at a corner, so it has no parallel sides."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d21-B",
        "description": "Chose The leaning four-sided plate has both parallel sides and square corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Read four equal sides as a square, so its corners looked square.",
        "remediation": "The leaning plate has parallel sides but its corners are not square."
      },
      {
        "misconceptionId": "G4-PARPERP:d21-C",
        "description": "Chose The triangle with two equal sides has both parallel sides and square corners",
        "rootCause": "Parallel and Perpendicular Lines Confused — Treated the two sides of \\(7\\) centimetres as parallel because they match in length.",
        "remediation": "They meet at a corner, and no corner of this triangle is a square corner."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A wire goes all the way round the edge of a photo frame that is \\(45\\) centimetres long and \\(28\\) centimetres wide. The wire also needs \\(12\\) centimetres more for a hanging loop. How much wire is needed?",
    "options": [
      {
        "text": "\\(134\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(134\\) centimetres. Took the loop away from the edge, \\(146 − 12 = 134\\), when the loop needs extra wire.",
        "misconceptionId": "G4-SOLIDCOUNT:d22-A"
      },
      {
        "text": "\\(146\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(146\\) centimetres. Added \\(45 + 28 = 73\\) and doubled to \\(146\\), which is only the edge, so the loop's \\(12\\) centimetres were left out.",
        "misconceptionId": "G4-SOLIDCOUNT:d22-B"
      },
      {
        "text": "\\(158\\) centimetres",
        "correct": true,
        "feedback": "Correct. Round the frame: \\(45 + 28 = 73\\), doubled is \\(146\\); then \\(146 + 12 = 158\\) centimetres."
      },
      {
        "text": "\\(85\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(85\\) centimetres. Added \\(45 + 28 = 73\\) for only two sides, then \\(73 + 12 = 85\\).",
        "misconceptionId": "G4-INCOMPLETE:d22-D"
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d22-A",
        "description": "Chose \\(134\\) centimetres",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took the loop away from the edge, \\(146 − 12 = 134\\), when the loop needs extra wire.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d22-B",
        "description": "Chose \\(146\\) centimetres",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added \\(45 + 28 = 73\\) and doubled to \\(146\\), which is only the edge, so the loop's \\(12\\) centimetres were left out.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d22-D",
        "description": "Chose \\(85\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(45 + 28 = 73\\) for only two sides, then \\(73 + 12 = 85\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "Two chocolate boxes on the kitchen shelf are both shaped like triangular prisms. How many edges do the two boxes have in all?",
    "options": [
      {
        "text": "The two chocolate boxes have \\(18\\) edges in all.",
        "correct": true,
        "feedback": "Correct. One prism has \\(3 + 3 + 3 = 9\\) edges, so two boxes have \\(2 × 9 = 18\\) edges."
      },
      {
        "text": "The two chocolate boxes have \\(24\\) edges in all.",
        "correct": false,
        "feedback": "Chose \\(24\\). Gave each box the \\(12\\) edges of a cuboid and worked out \\(2 × 12\\), but a triangular prism has fewer faces and so fewer edges.",
        "misconceptionId": "G4-SOLIDCOUNT:d23-B"
      },
      {
        "text": "The two chocolate boxes have \\(12\\) edges in all.",
        "correct": false,
        "feedback": "Chose \\(12\\). Counted the \\(6\\) corners of each box as its edges and added \\(6 + 6\\), but a prism has \\(9\\) edges.",
        "misconceptionId": "G4-SOLIDCOUNT:d23-C"
      },
      {
        "text": "The two chocolate boxes have \\(9\\) edges in all.",
        "correct": false,
        "feedback": "Chose \\(9\\). Found the \\(9\\) edges of one box and did not count the second box.",
        "misconceptionId": "G4-SOLIDCOUNT:d23-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d23-B",
        "description": "Chose The two chocolate boxes have \\(24\\) edges in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Gave each box the \\(12\\) edges of a cuboid and worked out \\(2 × 12\\), but a triangular prism has fewer faces and so fewer edges.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d23-C",
        "description": "Chose The two chocolate boxes have \\(12\\) edges in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(6\\) corners of each box as its edges and added \\(6 + 6\\), but a prism has \\(9\\) edges.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d23-D",
        "description": "Chose The two chocolate boxes have \\(9\\) edges in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Found the \\(9\\) edges of one box and did not count the second box.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "Two notebook covers have the same distance round of \\(80\\) centimetres. One is \\(28\\) centimetres by \\(12\\) centimetres and the other is a square of \\(20\\) centimetres on each side. How much area does the cover with the larger area have?",
    "options": [
      {
        "text": "\\(336\\) square centimetres",
        "correct": false,
        "feedback": "Chose \\(336\\) square centimetres. Chose the long cover because it has the longer side, and found \\(28 × 12 = 336\\) without checking the square one.",
        "misconceptionId": "G4-SHAPENAME:d24-A"
      },
      {
        "text": "\\(400\\) square centimetres",
        "correct": true,
        "feedback": "Correct. The long cover is \\(28 × 12 = 336\\) and the square cover is \\(20 × 20 = 400\\), so the larger area is \\(400\\) square centimetres."
      },
      {
        "text": "\\(80\\) square centimetres",
        "correct": false,
        "feedback": "Chose \\(80\\) square centimetres. Took the same distance round to mean the same area and gave \\(80\\), the distance round, with an area unit.",
        "misconceptionId": "G4-SHAPENAME:d24-C"
      },
      {
        "text": "\\(40\\) square centimetres",
        "correct": false,
        "feedback": "Chose \\(40\\) square centimetres. Added the two sides of the square, \\(20 + 20 = 40\\), instead of multiplying them.",
        "misconceptionId": "G4-SHAPENAME:d24-D"
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d24-A",
        "description": "Chose \\(336\\) square centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Chose the long cover because it has the longer side, and found \\(28 × 12 = 336\\) without checking the square one.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d24-C",
        "description": "Chose \\(80\\) square centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Took the same distance round to mean the same area and gave \\(80\\), the distance round, with an area unit.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d24-D",
        "description": "Chose \\(40\\) square centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Added the two sides of the square, \\(20 + 20 = 40\\), instead of multiplying them.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A triangular pennant has a perimeter of \\(31\\) centimetres. Two of its sides are \\(9\\) centimetres and \\(13\\) centimetres. What type of triangle is the pennant, and why?",
    "options": [
      {
        "text": "The pennant is scalene, because the two sides given are different",
        "correct": false,
        "feedback": "Chose scalene because the two given sides differ. Compared \\(9\\) with \\(13\\) and named the type before finding the third side, so the side of \\(9\\) centimetres that is missing was never found.",
        "misconceptionId": "G4-INCOMPLETE:r1-A"
      },
      {
        "text": "The pennant is isosceles, because its third side works out to \\(9\\) centimetres, the same as one other side",
        "correct": true,
        "feedback": "Correct. The third side is \\(31 − 9 − 13 = 9\\) centimetres, so two sides are \\(9\\) centimetres and one is \\(13\\), and exactly two sides are equal."
      },
      {
        "text": "The pennant is equilateral, because the third side is the same as the first side given",
        "correct": false,
        "feedback": "Chose equilateral because the third side matches the first. Found the third side, \\(9\\) centimetres, saw it match the \\(9\\) centimetre side and stopped before comparing it with \\(13\\).",
        "misconceptionId": "G4-STOPPED:r1-C"
      },
      {
        "text": "The pennant is scalene, because its third side is \\(22\\) centimetres",
        "correct": false,
        "feedback": "Chose scalene because the third side is \\(22\\) centimetres. Added the two given sides, \\(9 + 13\\), and used the total as the third side instead of taking them from the perimeter.",
        "misconceptionId": "G4-WRONGOP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a triangle from three side lengths as equilateral, isosceles or scalene.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r1-A",
        "description": "Chose The pennant is scalene, because the two sides given are different",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared \\(9\\) with \\(13\\) and named the type before finding the third side, so the side of \\(9\\) centimetres that is missing was never found.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STOPPED:r1-C",
        "description": "Chose The pennant is equilateral, because the third side is the same as the first side given",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the third side, \\(9\\) centimetres, saw it match the \\(9\\) centimetre side and stopped before comparing it with \\(13\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:r1-D",
        "description": "Chose The pennant is scalene, because its third side is \\(22\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Added the two given sides, \\(9 + 13\\), and used the total as the third side instead of taking them from the perimeter.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A teacher hides a solid in a bag and says it looks like a circle from above and like a triangle from the front. Which solid is in the bag?",
    "options": [
      {
        "text": "The bag holds a sphere",
        "correct": false,
        "feedback": "Chose the sphere. Took a circle from above as the sign of a ball and never asked what the front would show. A sphere seen from the front gives a circle, so a triangle is impossible.",
        "misconceptionId": "G4-VIEWNET:r2-A"
      },
      {
        "text": "The bag holds a triangular prism",
        "correct": false,
        "feedback": "Chose the triangular prism. Took the triangle as the face at its end and called the top view a circle by mistake. A triangular prism seen from above gives a rectangle, so it cannot give a circle.",
        "misconceptionId": "G4-VIEWNET:r2-B"
      },
      {
        "text": "The bag holds a cylinder",
        "correct": false,
        "feedback": "Chose the cylinder. Pictured a tin with a round lid and read its slanting shadow as the triangle in the front view. A cylinder seen from the front gives a rectangle with straight sides, so it has no triangle.",
        "misconceptionId": "G4-VIEWNET:r2-C"
      },
      {
        "text": "The bag holds a cone",
        "correct": true,
        "feedback": "Correct. A circle from the top means a round base, and a triangle from the front means it narrows to a point, which is a cone."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which solid gives a stated front view and top view.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-VIEWNET:r2-A",
        "description": "Chose The bag holds a sphere",
        "rootCause": "View or Net of a Solid Misread — Took a circle from above as the sign of a ball and never asked what the front would show.",
        "remediation": "A sphere seen from the front gives a circle, so a triangle is impossible."
      },
      {
        "misconceptionId": "G4-VIEWNET:r2-B",
        "description": "Chose The bag holds a triangular prism",
        "rootCause": "View or Net of a Solid Misread — Took the triangle as the face at its end and called the top view a circle by mistake.",
        "remediation": "A triangular prism seen from above gives a rectangle, so it cannot give a circle."
      },
      {
        "misconceptionId": "G4-VIEWNET:r2-C",
        "description": "Chose The bag holds a cylinder",
        "rootCause": "View or Net of a Solid Misread — Pictured a tin with a round lid and read its slanting shadow as the triangle in the front view.",
        "remediation": "A cylinder seen from the front gives a rectangle with straight sides, so it has no triangle."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Four pairs of lines are described. Which pair stays the same distance apart all the way?",
    "options": [
      {
        "text": "Two roads that meet at a fork in the road stay the same distance apart",
        "correct": false,
        "feedback": "Chose Two roads that meet at a fork in the road stay the same distance apart. Treated two roads that start close together as side by side, but they lean towards each other and meet at the junction.",
        "misconceptionId": "G4-PARPERP:r3-A"
      },
      {
        "text": "A rail and the road that crosses it at a square corner stay the same distance apart",
        "correct": false,
        "feedback": "Chose A rail and the road that crosses it at a square corner stay the same distance apart. Counted a rail and the road across it as parallel, but they meet at a square corner, so they are perpendicular.",
        "misconceptionId": "G4-PARPERP:r3-B"
      },
      {
        "text": "The two edges of a straight road stay the same distance apart",
        "correct": true,
        "feedback": "Correct. The two edges of a straight road never meet and stay the same distance apart, so they are parallel."
      },
      {
        "text": "The two sides of a triangular signboard that have the same length stay the same distance apart",
        "correct": false,
        "feedback": "Chose The two sides of a triangular signboard that have the same length stay the same distance apart. Took sides of equal length to be parallel. They still meet at a corner of the signboard, so they are not parallel.",
        "misconceptionId": "G4-PARPERP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking out the pair of parallel lines from four described pairs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:r3-A",
        "description": "Chose Two roads that meet at a fork in the road stay the same distance apart",
        "rootCause": "Parallel and Perpendicular Lines Confused — Treated two roads that start close together as side by side, but they lean towards each other and meet at the junction.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-PARPERP:r3-B",
        "description": "Chose A rail and the road that crosses it at a square corner stay the same distance apart",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted a rail and the road across it as parallel, but they meet at a square corner, so they are perpendicular.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-PARPERP:r3-D",
        "description": "Chose The two sides of a triangular signboard that have the same length stay the same distance apart",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took sides of equal length to be parallel.",
        "remediation": "They still meet at a corner of the signboard, so they are not parallel."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A square pooja mat has sides of \\(32\\) centimetres. A string goes all the way round the edge, and \\(15\\) centimetres more is needed to tie a knot. How much string is needed?",
    "options": [
      {
        "text": "\\(143\\) centimetres",
        "correct": true,
        "feedback": "Correct. Round the mat: \\(32 × 4 = 128\\); then \\(128 + 15 = 143\\) centimetres."
      },
      {
        "text": "\\(111\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(111\\) centimetres. Multiplied \\(32 × 3 = 96\\) for three sides, then added the knot, \\(96 + 15 = 111\\), so one side of the mat was never counted.",
        "misconceptionId": "G4-PERIMSIDES:r4-B"
      },
      {
        "text": "\\(158\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(158\\) centimetres. Added the knot twice, \\(128 + 15 + 15 = 158\\), as if there were a separate knot at each end of the string.",
        "misconceptionId": "G4-DOUBLE:r4-C"
      },
      {
        "text": "\\(113\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(113\\) centimetres. Took the knot away from the edge, \\(128 − 15 = 113\\), when a knot needs more string and not less.",
        "misconceptionId": "G4-SOLIDCOUNT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the wire round a frame plus extra wire for a hanging loop.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMSIDES:r4-B",
        "description": "Chose \\(111\\) centimetres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Multiplied \\(32 × 3 = 96\\) for three sides, then added the knot, \\(96 + 15 = 111\\), so one side of the mat was never counted.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-DOUBLE:r4-C",
        "description": "Chose \\(158\\) centimetres",
        "rootCause": "Number Counted Twice or Left Out — Added the knot twice, \\(128 + 15 + 15 = 158\\), as if there were a separate knot at each end of the string.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r4-D",
        "description": "Chose \\(113\\) centimetres",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took the knot away from the edge, \\(128 − 15 = 113\\), when a knot needs more string and not less.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A tiffin box on the kitchen shelf has six flat faces. Every face is a rectangle, opposite faces are the same size, and no face is a square. Which solid is the tiffin box?",
    "options": [
      {
        "text": "The tiffin box with six rectangles and no square is a cylinder.",
        "correct": false,
        "feedback": "Chose the cylinder. Matched the box to a round tin because both can sit on a shelf, but a cylinder has a curved face and a tiffin box has none.",
        "misconceptionId": "G4-SOLIDCOUNT:r5-A"
      },
      {
        "text": "The tiffin box with six rectangles and no square is a cuboid.",
        "correct": true,
        "feedback": "Correct. Six rectangular faces with no square face make a cuboid, because a cube would have six squares."
      },
      {
        "text": "The tiffin box with six rectangles and no square is a cube.",
        "correct": false,
        "feedback": "Chose the cube. Took six flat faces to mean a cube, but a cube has six squares and this box has no square face.",
        "misconceptionId": "G4-SOLIDCOUNT:r5-C"
      },
      {
        "text": "The tiffin box with six rectangles and no square is a triangular prism.",
        "correct": false,
        "feedback": "Chose the triangular prism. Matched the rectangles to the prism and skipped the count, but a prism has only five faces and two are triangles.",
        "misconceptionId": "G4-SOLIDCOUNT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a solid from the shapes of its faces.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r5-A",
        "description": "Chose The tiffin box with six rectangles and no square is a cylinder.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matched the box to a round tin because both can sit on a shelf, but a cylinder has a curved face and a tiffin box has none.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r5-C",
        "description": "Chose The tiffin box with six rectangles and no square is a cube.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took six flat faces to mean a cube, but a cube has six squares and this box has no square face.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r5-D",
        "description": "Chose The tiffin box with six rectangles and no square is a triangular prism.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matched the rectangles to the prism and skipped the count, but a prism has only five faces and two are triangles.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "Two school playgrounds are rectangles. Playground P is \\(48\\) metres long and \\(25\\) metres wide. Playground Q is \\(40\\) metres long and \\(32\\) metres wide. How many square metres does the larger playground cover?",
    "options": [
      {
        "text": "\\(1280\\) square metres",
        "correct": true,
        "feedback": "Correct. P is \\(48 × 25 = 1200\\) and Q is \\(40 × 32 = 1280\\), and \\(1280\\) is larger."
      },
      {
        "text": "\\(80\\) square metres",
        "correct": false,
        "feedback": "Chose \\(80\\) square metres. Found both areas, \\(1200\\) and \\(1280\\), and then subtracted them to give the difference \\(80\\) instead of the area of the larger.",
        "misconceptionId": "G4-WRONGOP:r6-B"
      },
      {
        "text": "\\(1920\\) square metres",
        "correct": false,
        "feedback": "Chose \\(1920\\) square metres. Multiplied the two lengths, \\(48 × 40 = 1920\\), instead of multiplying length by width in each playground.",
        "misconceptionId": "G4-PERIMAREA:r6-C"
      },
      {
        "text": "\\(1200\\) square metres",
        "correct": false,
        "feedback": "Chose \\(1200\\) square metres. Picked Playground P because its length is longer, then found \\(48 × 25 = 1200\\) and stopped.",
        "misconceptionId": "G4-STOPPED:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two rectangles by their areas and giving the larger area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r6-B",
        "description": "Chose \\(80\\) square metres",
        "rootCause": "Wrong Operation Substituted — Found both areas, \\(1200\\) and \\(1280\\), and then subtracted them to give the difference \\(80\\) instead of the area of the larger.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-PERIMAREA:r6-C",
        "description": "Chose \\(1920\\) square metres",
        "rootCause": "Perimeter and Area Confused — Multiplied the two lengths, \\(48 × 40 = 1920\\), instead of multiplying length by width in each playground.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-STOPPED:r6-D",
        "description": "Chose \\(1200\\) square metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Picked Playground P because its length is longer, then found \\(48 × 25 = 1200\\) and stopped.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A roti is folded into an isosceles triangle. Its two equal sides are \\(12\\) centimetres each and its perimeter is \\(38\\) centimetres. How long is the third side?",
    "options": [
      {
        "text": "\\(26\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(26\\) centimetres. Took one equal side of \\(12\\) away from \\(38\\) and kept the rest, but both equal sides belong to the perimeter.",
        "misconceptionId": "G4-SHAPENAME:r7-A"
      },
      {
        "text": "\\(19\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(19\\) centimetres. Halved the perimeter, \\(38 ÷ 2\\), as if the triangle had two sides in all.",
        "misconceptionId": "G4-SHAPENAME:r7-B"
      },
      {
        "text": "\\(12\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(12\\) centimetres. Gave an equal side as the answer, but the third side of this isosceles triangle is the one that is different.",
        "misconceptionId": "G4-SHAPENAME:r7-C"
      },
      {
        "text": "\\(14\\) centimetres",
        "correct": true,
        "feedback": "Correct. The equal sides make \\(12 + 12 = 24\\), so the third side is \\(38 − 24 = 14\\) centimetres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing side of a triangle from its perimeter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r7-A",
        "description": "Chose \\(26\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Took one equal side of \\(12\\) away from \\(38\\) and kept the rest, but both equal sides belong to the perimeter.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r7-B",
        "description": "Chose \\(19\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Halved the perimeter, \\(38 ÷ 2\\), as if the triangle had two sides in all.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r7-C",
        "description": "Chose \\(12\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Gave an equal side as the answer, but the third side of this isosceles triangle is the one that is different.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The net shown is made of rectangles joined edge to edge, all cut to the sizes a cuboid needs. Does the net shown fold into a cuboid, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 568 344\" width=\"568\" height=\"344\" role=\"img\" aria-label=\"A flat net made of 6 rectangles joined edge to edge. Row by row from the top: row 1 has 1 rectangle in column 1; row 2 has 4 rectangles in columns 1 to 4; row 3 has 1 rectangle in column 3.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"true\">\n<title>A flat net made of 6 rectangles joined edge to edge. Row by row from the top: row 1 has 1 rectangle in column 1; row 2 has 4 rectangles in columns 1 to 4; row 3 has 1 rectangle in column 3.</title>\n<polygon class=\"face\" points=\"60,60 220,60 220,124 60,124\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,124 220,124 220,220 60,220\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"220,124 284,124 284,220 220,220\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"284,124 444,124 444,220 284,220\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"444,124 508,124 508,220 444,220\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"284,220 444,220 444,284 284,284\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "No, because a net of a cuboid must have all its pieces the same size",
        "correct": false,
        "feedback": "Chose no, all pieces the same. Thought a net of a cuboid must have all its pieces the same size. A cuboid has pairs of faces of different sizes, so the pieces of its net are not all equal.",
        "misconceptionId": "G4-VIEWNET:r8-A"
      },
      {
        "text": "No, because both squares must be joined on the same side of the row",
        "correct": false,
        "feedback": "Chose no, same side. Pictured both end pieces joined to one side of the belt. They fold onto the same end and leave the other end open, but here one piece is above the belt and one is below it, so both ends close.",
        "misconceptionId": "G4-OTHER:r8-B"
      },
      {
        "text": "Yes, because four pieces make a belt and one piece closes each end",
        "correct": true,
        "feedback": "Correct. The four rectangles make the belt and one piece closes each end, so all six faces are used."
      },
      {
        "text": "Yes, because it has six pieces and a cuboid has six faces",
        "correct": false,
        "feedback": "Chose yes, six pieces. Counted six pieces and matched them to the six faces, then stopped. The count is right, but the verdict needs the arrangement as well, and the reason given does not say why the pieces close the box.",
        "misconceptionId": "G4-SOLIDCOUNT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling which net folds into a solid by how its pieces wrap round.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-VIEWNET:r8-A",
        "description": "Chose No, because a net of a cuboid must have all its pieces the same size",
        "rootCause": "View or Net of a Solid Misread — All pieces the same.",
        "remediation": "Thought a net of a cuboid must have all its pieces the same size. A cuboid has pairs of faces of different sizes, so the pieces of its net are not all equal."
      },
      {
        "misconceptionId": "G4-OTHER:r8-B",
        "description": "Chose No, because both squares must be joined on the same side of the row",
        "rootCause": "Not Yet Grouped (Grade 4) — Same side.",
        "remediation": "Pictured both end pieces joined to one side of the belt. They fold onto the same end and leave the other end open, but here one piece is above the belt and one is below it, so both ends close."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r8-D",
        "description": "Chose Yes, because it has six pieces and a cuboid has six faces",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Six pieces.",
        "remediation": "Counted six pieces and matched them to the six faces, then stopped. The count is right, but the verdict needs the arrangement as well, and the reason given does not say why the pieces close the box."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Four shapes are stuck on the classroom board: a square, a leaning four-sided shape with four equal sides, a triangle with three equal sides, and a triangle with sides of \\(6\\) centimetres, \\(8\\) centimetres and \\(10\\) centimetres. Which shape has both parallel sides and square corners?",
    "options": [
      {
        "text": "The leaning four-sided shape has both parallel sides and square corners",
        "correct": false,
        "feedback": "Chose The leaning four-sided shape has both parallel sides and square corners. Called the leaning shape a square because all four sides are equal. Its opposite sides are parallel, but its corners are not square.",
        "misconceptionId": "G4-SHAPENAME:r9-A"
      },
      {
        "text": "The triangle with three equal sides has both parallel sides and square corners",
        "correct": false,
        "feedback": "Chose The triangle with three equal sides has both parallel sides and square corners. Thought three equal sides make every pair of sides sit evenly apart. All its sides meet at corners, so none are parallel and no corner is square.",
        "misconceptionId": "G4-SHAPENAME:r9-B"
      },
      {
        "text": "The triangle with sides of different lengths has both parallel sides and square corners",
        "correct": false,
        "feedback": "Chose The triangle with sides of different lengths has both parallel sides and square corners. Reasoned that sides of different lengths lean away from each other and never meet. Any two sides of a triangle meet at a corner, so none are parallel.",
        "misconceptionId": "G4-PARPERP:r9-C"
      },
      {
        "text": "The square has both parallel sides and square corners",
        "correct": true,
        "feedback": "Correct. Opposite sides of a square stay the same distance apart, and all \\(4\\) corners are square, so it has both."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the shape that has both parallel sides and square corners.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r9-A",
        "description": "Chose The leaning four-sided shape has both parallel sides and square corners",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Called the leaning shape a square because all four sides are equal.",
        "remediation": "Its opposite sides are parallel, but its corners are not square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r9-B",
        "description": "Chose The triangle with three equal sides has both parallel sides and square corners",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Thought three equal sides make every pair of sides sit evenly apart.",
        "remediation": "All its sides meet at corners, so none are parallel and no corner is square."
      },
      {
        "misconceptionId": "G4-PARPERP:r9-C",
        "description": "Chose The triangle with sides of different lengths has both parallel sides and square corners",
        "rootCause": "Parallel and Perpendicular Lines Confused — Reasoned that sides of different lengths lean away from each other and never meet.",
        "remediation": "Any two sides of a triangle meet at a corner, so none are parallel."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A rectangular vegetable plot is \\(28\\) metres long and \\(19\\) metres wide. One long side runs along a river and needs no fence. A fence goes along the other three sides. How long is the fence?",
    "options": [
      {
        "text": "\\(94\\) metres",
        "correct": false,
        "feedback": "Chose \\(94\\) metres. Worked out \\(28 + 19 = 47\\) and doubled it to \\(94\\), so the river side was fenced as well.",
        "misconceptionId": "G4-OTHER:r10-A"
      },
      {
        "text": "\\(75\\) metres",
        "correct": false,
        "feedback": "Chose \\(75\\) metres. Took one width off the distance all the way round, \\(94 − 19 = 75\\), instead of the river length.",
        "misconceptionId": "G4-WRONGOP:r10-B"
      },
      {
        "text": "\\(66\\) metres",
        "correct": true,
        "feedback": "Correct. All the way round: \\(28 + 19 = 47\\), doubled is \\(94\\); then \\(94 − 28 = 66\\) metres."
      },
      {
        "text": "\\(56\\) metres",
        "correct": false,
        "feedback": "Chose \\(56\\) metres. Took both widths off the distance all the way round, \\(94 − 19 − 19 = 56\\), and left the river side in.",
        "misconceptionId": "G4-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a fence with a gate gap taken out of the distance all the way round.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r10-A",
        "description": "Chose \\(94\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Worked out \\(28 + 19 = 47\\) and doubled it to \\(94\\), so the river side was fenced as well.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGOP:r10-B",
        "description": "Chose \\(75\\) metres",
        "rootCause": "Wrong Operation Substituted — Took one width off the distance all the way round, \\(94 − 19 = 75\\), instead of the river length.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:r10-D",
        "description": "Chose \\(56\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took both widths off the distance all the way round, \\(94 − 19 − 19 = 56\\), and left the river side in.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A festival lamp stall has a roof shaped like a triangular prism and a gift box shaped like a cube. How many edges do the roof and the gift box have in all?",
    "options": [
      {
        "text": "The roof and the gift box have \\(18\\) edges in all.",
        "correct": false,
        "feedback": "Chose \\(18\\). Gave the gift box \\(9\\) edges as if it were a triangular prism like the roof, and added \\(9 + 9\\), but a cube has \\(12\\) edges.",
        "misconceptionId": "G4-SOLIDCOUNT:r11-A"
      },
      {
        "text": "The roof and the gift box have \\(21\\) edges in all.",
        "correct": true,
        "feedback": "Correct. The roof has \\(3 + 3 + 3 = 9\\) edges and the cube has \\(12\\) edges, so \\(9 + 12 = 21\\) edges."
      },
      {
        "text": "The roof and the gift box have \\(15\\) edges in all.",
        "correct": false,
        "feedback": "Chose \\(15\\). Counted only the \\(3\\) edges of one triangular end for the roof and added the cube's \\(12\\), \\(3 + 12\\), so the lengths joining the two ends were left out.",
        "misconceptionId": "G4-SOLIDCOUNT:r11-C"
      },
      {
        "text": "The roof and the gift box have \\(17\\) edges in all.",
        "correct": false,
        "feedback": "Chose \\(17\\). Took the \\(5\\) faces of the roof as its edges and added \\(5 + 12\\), but the roof has \\(9\\) edges.",
        "misconceptionId": "G4-SOLIDCOUNT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the edges of triangular prism boxes and adding them for more than one box.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r11-A",
        "description": "Chose The roof and the gift box have \\(18\\) edges in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Gave the gift box \\(9\\) edges as if it were a triangular prism like the roof, and added \\(9 + 9\\), but a cube has \\(12\\) edges.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r11-C",
        "description": "Chose The roof and the gift box have \\(15\\) edges in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the \\(3\\) edges of one triangular end for the roof and added the cube's \\(12\\), \\(3 + 12\\), so the lengths joining the two ends were left out.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r11-D",
        "description": "Chose The roof and the gift box have \\(17\\) edges in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took the \\(5\\) faces of the roof as its edges and added \\(5 + 12\\), but the roof has \\(9\\) edges.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "Two school playgrounds have the same distance round of \\(140\\) metres. Playground P is \\(45\\) metres long and \\(25\\) metres wide. Playground Q is \\(40\\) metres long and \\(30\\) metres wide. How much area does the playground with the larger area have?",
    "options": [
      {
        "text": "\\(1200\\) square metres",
        "correct": true,
        "feedback": "Correct. Playground P is \\(45 × 25 = 1125\\) and Playground Q is \\(40 × 30 = 1200\\), so the larger area is \\(1200\\) square metres."
      },
      {
        "text": "\\(1225\\) square metres",
        "correct": false,
        "feedback": "Chose \\(1225\\) square metres. Divided the distance round by \\(4\\), \\(140 ÷ 4 = 35\\), and took each playground as a square, \\(35 × 35 = 1225\\).",
        "misconceptionId": "G4-SHAPENAME:r12-B"
      },
      {
        "text": "\\(1125\\) square metres",
        "correct": false,
        "feedback": "Chose \\(1125\\) square metres. Chose Playground P because it has the longer side, and found \\(45 × 25 = 1125\\) without checking Playground Q.",
        "misconceptionId": "G4-INCOMPLETE:r12-C"
      },
      {
        "text": "\\(1350\\) square metres",
        "correct": false,
        "feedback": "Chose \\(1350\\) square metres. Multiplied the length of Playground P by the width of Playground Q, \\(45 × 30 = 1350\\), which mixes up the two playgrounds.",
        "misconceptionId": "G4-SHAPENAME:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two shapes with the same distance round by their areas.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r12-B",
        "description": "Chose \\(1225\\) square metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Divided the distance round by \\(4\\), \\(140 ÷ 4 = 35\\), and took each playground as a square, \\(35 × 35 = 1225\\).",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r12-C",
        "description": "Chose \\(1125\\) square metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Chose Playground P because it has the longer side, and found \\(45 × 25 = 1125\\) without checking Playground Q.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r12-D",
        "description": "Chose \\(1350\\) square metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Multiplied the length of Playground P by the width of Playground Q, \\(45 × 30 = 1350\\), which mixes up the two playgrounds.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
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
  title: "Shapes, Perimeter and Area — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "2D shapes and triangles, parallel and perpendicular lines, 3D shapes, views and nets, perimeter, and area with mixed problems — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with questions that take two steps instead of one, such as a missing side, a fence with a gate, or a count of edges or corners. It is untimed. Write your working on paper before you choose. Some questions show a picture of a solid, a net or a stack of cubes, and the rest are described in words and by their side lengths. Lengths are in centimetres and metres, and areas in square centimetres and square metres, always written in full.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
