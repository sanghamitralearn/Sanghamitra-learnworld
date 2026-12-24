// Shapes, Perimeter and Area — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch09-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch9ShapesPerimeterAreaL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-9-shapes-perimeter-area";
const CHAPTER_NAME = "Shapes, Perimeter and Area";
const LEVEL = 1;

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
    "question": "A roti rolled out flat has one curved side and no corners. Which shape is the roti?",
    "options": [
      {
        "text": "The roti is a square",
        "correct": false,
        "feedback": "Chose The roti is a square. Counted four corners on the edge of the roti, but a square has four straight sides and the roti has none.",
        "misconceptionId": "G4-SOLIDCOUNT:w1-A"
      },
      {
        "text": "The roti is a triangle",
        "correct": false,
        "feedback": "Chose The roti is a triangle. Treated the one curved side as one side of a triangle and added two more to make three, but a triangle has three straight sides and three corners.",
        "misconceptionId": "G4-SOLIDCOUNT:w1-B"
      },
      {
        "text": "The roti is a circle",
        "correct": true,
        "feedback": "Correct. One curved side and no corners describe a circle."
      },
      {
        "text": "The roti is a rectangle",
        "correct": false,
        "feedback": "Chose The roti is a rectangle. Matched the word flat to a rectangle and ignored the one curved side, but a rectangle has four straight sides and four corners.",
        "misconceptionId": "G4-SOLIDCOUNT:w1-D"
      }
    ],
    "retryHint": "Check whether the shape has any straight side or any corner.",
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w1-A",
        "description": "Chose The roti is a square",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted four corners on the edge of the roti, but a square has four straight sides and the roti has none.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w1-B",
        "description": "Chose The roti is a triangle",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Treated the one curved side as one side of a triangle and added two more to make three, but a triangle has three straight sides and three corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w1-D",
        "description": "Chose The roti is a rectangle",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matched the word flat to a rectangle and ignored the one curved side, but a rectangle has four straight sides and four corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The cube shown is a die lying on a table. You look straight down at it. What shape do you see?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352.224 372.215\" width=\"352.224\" height=\"372.215\" role=\"img\" aria-label=\"A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"145\" y1=\"214.072\" x2=\"292.224\" y2=\"249.995\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"145\" y1=\"214.072\" x2=\"60\" y2=\"276.292\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"145\" y1=\"214.072\" x2=\"145\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"292.224\" y1=\"249.995\" x2=\"207.224\" y2=\"312.215\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"292.224\" y1=\"249.995\" x2=\"292.224\" y2=\"95.923\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"312.215\" x2=\"60\" y2=\"276.292\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"312.215\" x2=\"207.224\" y2=\"158.142\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"276.292\" x2=\"60\" y2=\"122.22\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"145\" y1=\"60\" x2=\"292.224\" y2=\"95.923\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"145\" y1=\"60\" x2=\"60\" y2=\"122.22\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"292.224\" y1=\"95.923\" x2=\"207.224\" y2=\"158.142\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"158.142\" x2=\"60\" y2=\"122.22\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The top view of the die is a circle",
        "correct": false,
        "feedback": "Chose the circle. Looked at the round dots painted on the face and named the shape of the dots, not the face. The face itself has four equal straight sides, so it is a square.",
        "misconceptionId": "G4-SOLIDCOUNT:w2-A"
      },
      {
        "text": "The top view of the die is a square",
        "correct": true,
        "feedback": "Correct. Every face of a cube is a square, and looking down you see one face."
      },
      {
        "text": "The top view of the die is a rectangle that is longer than it is wide",
        "correct": false,
        "feedback": "Chose the rectangle. Treated the die like a long box and picked a face with two long sides and two short sides. A cube has all sides equal, so the face is a square.",
        "misconceptionId": "G4-SOLIDCOUNT:w2-C"
      },
      {
        "text": "The top view of the die is two squares",
        "correct": false,
        "feedback": "Chose two squares. Counted the top face and the bottom face together, but a view shows only the face that is turned towards you. You see one square.",
        "misconceptionId": "G4-VIEWNET:w2-D"
      }
    ],
    "retryHint": "Hold a die flat and look straight down at one face; count its straight sides and see whether they are equal.",
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w2-A",
        "description": "Chose The top view of the die is a circle",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Looked at the round dots painted on the face and named the shape of the dots, not the face.",
        "remediation": "The face itself has four equal straight sides, so it is a square."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w2-C",
        "description": "Chose The top view of the die is a rectangle that is longer than it is wide",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Treated the die like a long box and picked a face with two long sides and two short sides.",
        "remediation": "A cube has all sides equal, so the face is a square."
      },
      {
        "misconceptionId": "G4-VIEWNET:w2-D",
        "description": "Chose The top view of the die is two squares",
        "rootCause": "View or Net of a Solid Misread — Counted the top face and the bottom face together, but a view shows only the face that is turned towards you.",
        "remediation": "You see one square."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A classroom door stands straight up from the floor. Which sentence is true?",
    "options": [
      {
        "text": "The door and the floor are perpendicular",
        "correct": true,
        "feedback": "Correct. A door stands up from the floor and meets it at a square corner, so the two are perpendicular."
      },
      {
        "text": "The door and the floor are parallel",
        "correct": false,
        "feedback": "Chose The door and the floor are parallel. Used the word parallel for two lines that meet at a square corner, which swaps the two words. A door meets the floor at a square corner, so the two are perpendicular.",
        "misconceptionId": "G4-PARPERP:w3-B"
      },
      {
        "text": "The floor and the ceiling are perpendicular",
        "correct": false,
        "feedback": "Chose The floor and the ceiling are perpendicular. Called the floor and the ceiling perpendicular, but they lie flat the same distance apart and never meet. Lines like that are parallel.",
        "misconceptionId": "G4-PARPERP:w3-C"
      },
      {
        "text": "The two long edges of a ruler are perpendicular",
        "correct": false,
        "feedback": "Chose The two long edges of a ruler are perpendicular. Matched the word perpendicular to the two long edges of a ruler, but they run side by side and never meet. Those edges are parallel.",
        "misconceptionId": "G4-PARPERP:w3-D"
      }
    ],
    "retryHint": "Ask whether the two lines meet at a square corner or stay the same distance apart and never meet.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:w3-B",
        "description": "Chose The door and the floor are parallel",
        "rootCause": "Parallel and Perpendicular Lines Confused — Used the word parallel for two lines that meet at a square corner, which swaps the two words.",
        "remediation": "A door meets the floor at a square corner, so the two are perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:w3-C",
        "description": "Chose The floor and the ceiling are perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Called the floor and the ceiling perpendicular, but they lie flat the same distance apart and never meet.",
        "remediation": "Lines like that are parallel."
      },
      {
        "misconceptionId": "G4-PARPERP:w3-D",
        "description": "Chose The two long edges of a ruler are perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Matched the word perpendicular to the two long edges of a ruler, but they run side by side and never meet.",
        "remediation": "Those edges are parallel."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A square rangoli has sides of \\(35\\) centimetres. A coloured border goes all the way round it. How long is the border?",
    "options": [
      {
        "text": "\\(70\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(70\\) centimetres. Added only two sides, \\(35 + 35 = 70\\), and left out the other two sides of the square.",
        "misconceptionId": "G4-PERIMSIDES:w4-A"
      },
      {
        "text": "\\(1225\\) square centimetres",
        "correct": false,
        "feedback": "Chose \\(1225\\) square centimetres. Multiplied the side by itself, \\(35 × 35 = 1225\\), which is the flat surface covered and not the distance round.",
        "misconceptionId": "G4-PERIMAREA:w4-B"
      },
      {
        "text": "\\(105\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(105\\) centimetres. Multiplied the side by \\(3\\), \\(35 × 3 = 105\\), so the fourth side was not counted.",
        "misconceptionId": "G4-COUNT:w4-C"
      },
      {
        "text": "\\(140\\) centimetres",
        "correct": true,
        "feedback": "Correct. A square has four equal sides, so \\(35 × 4 = 140\\) centimetres."
      }
    ],
    "retryHint": "Count how many sides the shape has, then add the side that many times.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMSIDES:w4-A",
        "description": "Chose \\(70\\) centimetres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added only two sides, \\(35 + 35 = 70\\), and left out the other two sides of the square.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-PERIMAREA:w4-B",
        "description": "Chose \\(1225\\) square centimetres",
        "rootCause": "Perimeter and Area Confused — Multiplied the side by itself, \\(35 × 35 = 1225\\), which is the flat surface covered and not the distance round.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-COUNT:w4-C",
        "description": "Chose \\(105\\) centimetres",
        "rootCause": "Counting Off-By-One — Multiplied the side by \\(3\\), \\(35 × 3 = 105\\), so the fourth side was not counted.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A ball in the toy box is round all over. It has one curved surface and no flat face. Which solid is the ball?",
    "options": [
      {
        "text": "The toy ball is a cylinder.",
        "correct": false,
        "feedback": "Chose the cylinder. Matched the ball to another solid that rolls, but a cylinder has two flat faces and the ball has none.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-A"
      },
      {
        "text": "The toy ball is a sphere.",
        "correct": true,
        "feedback": "Correct. One curved surface and no flat face is a sphere."
      },
      {
        "text": "The toy ball is a cone.",
        "correct": false,
        "feedback": "Chose the cone. Matched the ball to a rolling solid with a curved surface, but a cone has one flat face and the ball has none.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-C"
      },
      {
        "text": "The toy ball is a cube.",
        "correct": false,
        "feedback": "Chose the cube. Went for the best-known toy block, but a cube has six flat faces and the ball has none.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-D"
      }
    ],
    "retryHint": "Ask how many flat faces the ball has, then ask which solid has none.",
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-A",
        "description": "Chose The toy ball is a cylinder.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matched the ball to another solid that rolls, but a cylinder has two flat faces and the ball has none.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-C",
        "description": "Chose The toy ball is a cone.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matched the ball to a rolling solid with a curved surface, but a cone has one flat face and the ball has none.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-D",
        "description": "Chose The toy ball is a cube.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Went for the best-known toy block, but a cube has six flat faces and the ball has none.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A square coaster has sides of \\(5\\) centimetres. What is its area?",
    "options": [
      {
        "text": "\\(20\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(20\\) centimetres. Added the four sides, \\(5 + 5 + 5 + 5 = 20\\), which is the distance round the coaster and not the flat surface it covers.",
        "misconceptionId": "G4-PERIMAREA:w6-A"
      },
      {
        "text": "\\(10\\) square centimetres",
        "correct": false,
        "feedback": "Chose \\(10\\) square centimetres. Added the side to itself, \\(5 + 5 = 10\\), but area needs the side times the side.",
        "misconceptionId": "G4-WRONGOP:w6-B"
      },
      {
        "text": "\\(25\\) square centimetres",
        "correct": true,
        "feedback": "Correct. Side × side is \\(5 × 5 = 25\\), so the area is \\(25\\) square centimetres."
      },
      {
        "text": "\\(25\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(25\\) centimetres. Multiplied \\(5 × 5 = 25\\) correctly but wrote a length unit, and area is counted in square centimetres.",
        "misconceptionId": "G4-SHAPENAME:w6-D"
      }
    ],
    "retryHint": "Multiply the side by itself, then write square centimetres after the total.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMAREA:w6-A",
        "description": "Chose \\(20\\) centimetres",
        "rootCause": "Perimeter and Area Confused — Added the four sides, \\(5 + 5 + 5 + 5 = 20\\), which is the distance round the coaster and not the flat surface it covers.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w6-B",
        "description": "Chose \\(10\\) square centimetres",
        "rootCause": "Wrong Operation Substituted — Added the side to itself, \\(5 + 5 = 10\\), but area needs the side times the side.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-SHAPENAME:w6-D",
        "description": "Chose \\(25\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Multiplied \\(5 × 5 = 25\\) correctly but wrote a length unit, and area is counted in square centimetres.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A rangoli is drawn as a square. How many corners does the square rangoli have?",
    "options": [
      {
        "text": "The square rangoli has \\(8\\) corners",
        "correct": false,
        "feedback": "Chose The square rangoli has \\(8\\) corners. Counted each corner twice, once for each of the two sides that meet there, but each corner is one point.",
        "misconceptionId": "G4-SOLIDCOUNT:w7-A"
      },
      {
        "text": "The square rangoli has \\(3\\) corners",
        "correct": false,
        "feedback": "Chose The square rangoli has \\(3\\) corners. Counted the corners of a triangle, but a square has four sides and so four corners.",
        "misconceptionId": "G4-SOLIDCOUNT:w7-B"
      },
      {
        "text": "The square rangoli has \\(2\\) corners",
        "correct": false,
        "feedback": "Chose The square rangoli has \\(2\\) corners. Counted only the two corners on the top side and missed the two on the bottom side.",
        "misconceptionId": "G4-SOLIDCOUNT:w7-C"
      },
      {
        "text": "The square rangoli has \\(4\\) corners",
        "correct": true,
        "feedback": "Correct. A square has \\(4\\) sides, and each pair of sides meets at one corner, so there are \\(4\\) corners."
      }
    ],
    "retryHint": "Walk round the shape and count each point where two sides meet once.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w7-A",
        "description": "Chose The square rangoli has \\(8\\) corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted each corner twice, once for each of the two sides that meet there, but each corner is one point.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w7-B",
        "description": "Chose The square rangoli has \\(3\\) corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the corners of a triangle, but a square has four sides and so four corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w7-C",
        "description": "Chose The square rangoli has \\(2\\) corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the two corners on the top side and missed the two on the bottom side.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A die is a cube. Its net is made of flat squares. How many squares are in the net of the die?",
    "options": [
      {
        "text": "\\(6\\) squares in the net of the die",
        "correct": true,
        "feedback": "Correct. A cube has \\(6\\) faces and each face is one square of the net, so the net has \\(6\\) squares."
      },
      {
        "text": "\\(4\\) squares in the net of the die",
        "correct": false,
        "feedback": "Chose \\(4\\) squares. Counted only the four side faces around the die and left out the top and the bottom. A cube has top and bottom faces too, so the net has more.",
        "misconceptionId": "G4-SOLIDCOUNT:w8-B"
      },
      {
        "text": "\\(8\\) squares in the net of the die",
        "correct": false,
        "feedback": "Chose \\(8\\) squares. Counted the corners of the cube and used that number for faces. A cube has \\(8\\) corners but \\(6\\) faces, and the net has one square for each face.",
        "misconceptionId": "G4-SOLIDCOUNT:w8-C"
      },
      {
        "text": "\\(12\\) squares in the net of the die",
        "correct": false,
        "feedback": "Chose \\(12\\) squares. Counted the edges of the cube and used that number for faces. A cube has \\(12\\) edges but \\(6\\) faces, and the net has one square for each face.",
        "misconceptionId": "G4-SOLIDCOUNT:w8-D"
      }
    ],
    "retryHint": "Count the faces of a die with your finger: top, bottom and the four sides.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w8-B",
        "description": "Chose \\(4\\) squares in the net of the die",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the four side faces around the die and left out the top and the bottom.",
        "remediation": "A cube has top and bottom faces too, so the net has more."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w8-C",
        "description": "Chose \\(8\\) squares in the net of the die",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the corners of the cube and used that number for faces.",
        "remediation": "A cube has \\(8\\) corners but \\(6\\) faces, and the net has one square for each face."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w8-D",
        "description": "Chose \\(12\\) squares in the net of the die",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the edges of the cube and used that number for faces.",
        "remediation": "A cube has \\(12\\) edges but \\(6\\) faces, and the net has one square for each face."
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
    "question": "A school flag has four straight sides, two long and two short, and four square corners. Which shape is the flag?",
    "options": [
      {
        "text": "The flag is a square",
        "correct": false,
        "feedback": "Chose The flag is a square. Counted the four square corners and stopped, without checking that a square needs all four sides equal while this flag has two long and two short.",
        "misconceptionId": "G4-PARPERP:d1-A"
      },
      {
        "text": "The flag is a rectangle",
        "correct": true,
        "feedback": "Correct. Four straight sides, two long and two short, with four square corners make a rectangle."
      },
      {
        "text": "The flag is a slanted shape with four equal sides",
        "correct": false,
        "feedback": "Chose The flag is a slanted shape with four equal sides. Counted four sides and took them all as equal, but this flag has two long sides and two short sides and its corners are square.",
        "misconceptionId": "G4-SOLIDCOUNT:d1-C"
      },
      {
        "text": "The flag is a triangle",
        "correct": false,
        "feedback": "Chose The flag is a triangle. Counted three of the four sides and stopped there, so three straight sides gave a triangle, but the flag has four sides.",
        "misconceptionId": "G4-SHAPENAME:d1-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d1-A",
        "description": "Chose The flag is a square",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted the four square corners and stopped, without checking that a square needs all four sides equal while this flag has two long and two short.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d1-C",
        "description": "Chose The flag is a slanted shape with four equal sides",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted four sides and took them all as equal, but this flag has two long sides and two short sides and its corners are square.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d1-D",
        "description": "Chose The flag is a triangle",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Counted three of the four sides and stopped there, so three straight sides gave a triangle, but the flag has four sides.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The cylinder shown is a drum standing on a table on its flat end. You look straight down at it. What shape do you see?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 350.971\" width=\"310\" height=\"350.971\" role=\"img\" aria-label=\"A solid with two flat circular ends and one curved side, standing on one end, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two flat circular ends and one curved side, standing on one end, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<ellipse class=\"edge-curve\" cx=\"155\" cy=\"100.149\" rx=\"95\" ry=\"40.149\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\"/>\n<path class=\"edge-curve\" d=\"M 60 250.822 A 95 40.149 0 0 0 250 250.822\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\"/>\n<path class=\"edge-hidden\" d=\"M 60 250.822 A 95 40.149 0 0 1 250 250.822\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<line class=\"silhouette\" x1=\"60\" y1=\"100.149\" x2=\"60\" y2=\"250.822\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"silhouette\" x1=\"250\" y1=\"100.149\" x2=\"250\" y2=\"250.822\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The top view of the drum is a rectangle",
        "correct": false,
        "feedback": "Chose the rectangle. Looked at the side of the drum from the front instead of down at the lid. From the top the lid has one curved side, so it is a circle.",
        "misconceptionId": "G4-VIEWNET:d2-A"
      },
      {
        "text": "The top view of the drum is two circles",
        "correct": false,
        "feedback": "Chose two circles. Added the lid and the base together as two views. You look from one side only, so you see the lid alone, which is one circle.",
        "misconceptionId": "G4-VIEWNET:d2-B"
      },
      {
        "text": "The top view of the drum is a square",
        "correct": false,
        "feedback": "Chose the square. Matched the drum to a box and gave it the top of a box. A drum has no straight sides on its lid, so the view is a circle.",
        "misconceptionId": "G4-VIEWNET:d2-C"
      },
      {
        "text": "The top view of the drum is a circle",
        "correct": true,
        "feedback": "Correct. The lid of a drum is flat with one curved side and no corners, so from above you see a circle."
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-VIEWNET:d2-A",
        "description": "Chose The top view of the drum is a rectangle",
        "rootCause": "View or Net of a Solid Misread — Looked at the side of the drum from the front instead of down at the lid.",
        "remediation": "From the top the lid has one curved side, so it is a circle."
      },
      {
        "misconceptionId": "G4-VIEWNET:d2-B",
        "description": "Chose The top view of the drum is two circles",
        "rootCause": "View or Net of a Solid Misread — Added the lid and the base together as two views.",
        "remediation": "You look from one side only, so you see the lid alone, which is one circle."
      },
      {
        "misconceptionId": "G4-VIEWNET:d2-C",
        "description": "Chose The top view of the drum is a square",
        "rootCause": "View or Net of a Solid Misread — Matched the drum to a box and gave it the top of a box.",
        "remediation": "A drum has no straight sides on its lid, so the view is a circle."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A classroom blackboard is \\(3\\) metres long and \\(1\\) metre wide. How many pairs of parallel sides does the blackboard have?",
    "options": [
      {
        "text": "The blackboard has \\(1\\) pair of parallel sides",
        "correct": false,
        "feedback": "Chose The blackboard has \\(1\\) pair of parallel sides. Counted only the two long sides as a pair and left out the two short sides, which also face each other. The long sides make one pair and the short sides make another, so \\(2\\) pairs.",
        "misconceptionId": "G4-SOLIDCOUNT:d3-A"
      },
      {
        "text": "The blackboard has \\(4\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose The blackboard has \\(4\\) pairs of parallel sides. Counted each of the \\(4\\) sides as a pair, but a pair needs two sides. The \\(4\\) sides make \\(4 ÷ 2 = 2\\) pairs.",
        "misconceptionId": "G4-COUNT:d3-B"
      },
      {
        "text": "The blackboard has \\(2\\) pairs of parallel sides",
        "correct": true,
        "feedback": "Correct. The \\(2\\) long sides face each other and the \\(2\\) short sides face each other, so there are \\(2\\) pairs of parallel sides."
      },
      {
        "text": "The blackboard has \\(0\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose The blackboard has \\(0\\) pairs of parallel sides. Decided that sides which meet at corners cannot be parallel. Opposite sides never meet and stay the same distance apart, so each opposite pair is parallel.",
        "misconceptionId": "G4-PARPERP:d3-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d3-A",
        "description": "Chose The blackboard has \\(1\\) pair of parallel sides",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the two long sides as a pair and left out the two short sides, which also face each other.",
        "remediation": "The long sides make one pair and the short sides make another, so \\(2\\) pairs."
      },
      {
        "misconceptionId": "G4-COUNT:d3-B",
        "description": "Chose The blackboard has \\(4\\) pairs of parallel sides",
        "rootCause": "Counting Off-By-One — Counted each of the \\(4\\) sides as a pair, but a pair needs two sides.",
        "remediation": "The \\(4\\) sides make \\(4 ÷ 2 = 2\\) pairs."
      },
      {
        "misconceptionId": "G4-PARPERP:d3-D",
        "description": "Chose The blackboard has \\(0\\) pairs of parallel sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Decided that sides which meet at corners cannot be parallel.",
        "remediation": "Opposite sides never meet and stay the same distance apart, so each opposite pair is parallel."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A photo frame is \\(38\\) centimetres long and \\(27\\) centimetres wide. A gold strip is stuck all the way round the edge. How long is the strip?",
    "options": [
      {
        "text": "\\(130\\) centimetres",
        "correct": true,
        "feedback": "Correct. The strip covers two lengths and two widths: \\(38 + 27 = 65\\), then \\(65 + 65 = 130\\) centimetres."
      },
      {
        "text": "\\(103\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(103\\) centimetres. Added \\(38 + 38 + 27 = 103\\), so one of the two short sides was left out.",
        "misconceptionId": "G4-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(65\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(65\\) centimetres. Added the length and the width, \\(38 + 27 = 65\\), which counts only two of the four sides.",
        "misconceptionId": "G4-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(1026\\) square centimetres",
        "correct": false,
        "feedback": "Chose \\(1026\\) square centimetres. Multiplied the length by the width, \\(38 × 27 = 1026\\), which is the flat surface covered and not the strip.",
        "misconceptionId": "G4-PERIMAREA:d4-D"
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d4-B",
        "description": "Chose \\(103\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(38 + 38 + 27 = 103\\), so one of the two short sides was left out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d4-C",
        "description": "Chose \\(65\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the length and the width, \\(38 + 27 = 65\\), which counts only two of the four sides.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-PERIMAREA:d4-D",
        "description": "Chose \\(1026\\) square centimetres",
        "rootCause": "Perimeter and Area Confused — Multiplied the length by the width, \\(38 × 27 = 1026\\), which is the flat surface covered and not the strip.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "The cylinder shown is a tin of ghee from the kitchen shelf. How can the tin move across a table?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 329.446\" width=\"310\" height=\"329.446\" role=\"img\" aria-label=\"A solid with two flat circular ends and one curved side, standing on one end, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two flat circular ends and one curved side, standing on one end, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<ellipse class=\"edge-curve\" cx=\"155\" cy=\"100.149\" rx=\"95\" ry=\"40.149\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\"/>\n<path class=\"edge-curve\" d=\"M 60 229.298 A 95 40.149 0 0 0 250 229.298\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\"/>\n<path class=\"edge-hidden\" d=\"M 60 229.298 A 95 40.149 0 0 1 250 229.298\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<line class=\"silhouette\" x1=\"60\" y1=\"100.149\" x2=\"60\" y2=\"229.298\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"silhouette\" x1=\"250\" y1=\"100.149\" x2=\"250\" y2=\"229.298\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The ghee tin, a cylinder, only rolls, because it is round.",
        "correct": false,
        "feedback": "Chose \"only rolls\". Treated the tin like a ball and forgot that its two flat faces let it stand still and slide.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-A"
      },
      {
        "text": "The ghee tin, a cylinder, rolls on its flat face and slides on its curved face.",
        "correct": false,
        "feedback": "Chose \"rolls on its flat face\". Swapped the two kinds of face, but the curved face is the one that rolls and the flat face is the one that slides.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-B"
      },
      {
        "text": "The ghee tin, a cylinder, only slides, because it has flat faces.",
        "correct": false,
        "feedback": "Chose \"only slides\". Looked at the two flat faces and ignored the curved face, which lets the tin roll on its side.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-C"
      },
      {
        "text": "The ghee tin, a cylinder, rolls on its curved face and slides on its flat face.",
        "correct": true,
        "feedback": "Correct. The curved face turns, so the tin rolls on it, and a flat face rests on the table, so the tin slides on it."
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-A",
        "description": "Chose The ghee tin, a cylinder, only rolls, because it is round.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Treated the tin like a ball and forgot that its two flat faces let it stand still and slide.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-B",
        "description": "Chose The ghee tin, a cylinder, rolls on its flat face and slides on its curved face.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Swapped the two kinds of face, but the curved face is the one that rolls and the flat face is the one that slides.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-C",
        "description": "Chose The ghee tin, a cylinder, only slides, because it has flat faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Looked at the two flat faces and ignored the curved face, which lets the tin roll on its side.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "The floor of a classroom is covered with square tiles in \\(9\\) rows. Each row has \\(12\\) tiles. How many tiles cover the floor?",
    "options": [
      {
        "text": "\\(92\\) tiles",
        "correct": false,
        "feedback": "Chose \\(92\\) tiles. Multiplied \\(9 × 10 = 90\\) and then added only the \\(2\\) ones, \\(90 + 2 = 92\\), so the \\(2\\) ones were never multiplied by \\(9\\).",
        "misconceptionId": "G4-STOPPED:d6-A"
      },
      {
        "text": "\\(108\\) tiles",
        "correct": true,
        "feedback": "Correct. Rows × tiles in a row is \\(9 × 12 = 108\\), so \\(108\\) tiles cover the floor."
      },
      {
        "text": "\\(21\\) tiles",
        "correct": false,
        "feedback": "Chose \\(21\\) tiles. Added the rows and the tiles in a row, \\(9 + 12 = 21\\), instead of multiplying them.",
        "misconceptionId": "G4-OPSWAP:d6-C"
      },
      {
        "text": "\\(42\\) tiles",
        "correct": false,
        "feedback": "Chose \\(42\\) tiles. Added all four sides, \\(9 + 12 + 9 + 12 = 42\\), which counts round the edge and not every tile.",
        "misconceptionId": "G4-SOLIDCOUNT:d6-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d6-A",
        "description": "Chose \\(92\\) tiles",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied \\(9 × 10 = 90\\) and then added only the \\(2\\) ones, \\(90 + 2 = 92\\), so the \\(2\\) ones were never multiplied by \\(9\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OPSWAP:d6-C",
        "description": "Chose \\(21\\) tiles",
        "rootCause": "Wrong Operation Substituted — Added the rows and the tiles in a row, \\(9 + 12 = 21\\), instead of multiplying them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d6-D",
        "description": "Chose \\(42\\) tiles",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added all four sides, \\(9 + 12 + 9 + 12 = 42\\), which counts round the edge and not every tile.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A road sign is shaped like a triangle. How many sides does the triangle have?",
    "options": [
      {
        "text": "The triangle road sign has \\(3\\) sides",
        "correct": true,
        "feedback": "Correct. A triangle has \\(3\\) straight sides."
      },
      {
        "text": "The triangle road sign has \\(4\\) sides",
        "correct": false,
        "feedback": "Chose The triangle road sign has \\(4\\) sides. Gave the \\(4\\) sides of a square, the shape met most often, in place of the \\(3\\) sides of a triangle.",
        "misconceptionId": "G4-SHAPENAME:d7-B"
      },
      {
        "text": "The triangle road sign has \\(6\\) sides",
        "correct": false,
        "feedback": "Chose The triangle road sign has \\(6\\) sides. Added the \\(3\\) sides to the \\(3\\) corners and gave the total, but the question asks for sides only.",
        "misconceptionId": "G4-SOLIDCOUNT:d7-C"
      },
      {
        "text": "The triangle road sign has \\(2\\) sides",
        "correct": false,
        "feedback": "Chose The triangle road sign has \\(2\\) sides. Counted only the two slanting sides and missed the bottom side.",
        "misconceptionId": "G4-INCOMPLETE:d7-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d7-B",
        "description": "Chose The triangle road sign has \\(4\\) sides",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Gave the \\(4\\) sides of a square, the shape met most often, in place of the \\(3\\) sides of a triangle.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d7-C",
        "description": "Chose The triangle road sign has \\(6\\) sides",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the \\(3\\) sides to the \\(3\\) corners and gave the total, but the question asks for sides only.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d7-D",
        "description": "Chose The triangle road sign has \\(2\\) sides",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the two slanting sides and missed the bottom side.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The net shown is a flat piece of card made of squares of the same size joined edge to edge. Folded along the lines, which solid does the net make?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 248 216\" width=\"248\" height=\"216\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 1 square in column 2; row 2 has 4 squares in columns 1 to 4; row 3 has 1 square in column 2. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"true\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 1 square in column 2; row 2 has 4 squares in columns 1 to 4; row 3 has 1 square in column 2. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.</title>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,92 92,92 92,124 60,124\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,92 124,92 124,124 92,124\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,92 156,92 156,124 124,124\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,92 188,92 188,124 156,124\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,124 124,124 124,156 92,156\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"face-label\" x=\"108\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\">a</text>\n<text class=\"face-label\" x=\"76\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\">b</text>\n<text class=\"face-label\" x=\"108\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\">c</text>\n<text class=\"face-label\" x=\"140\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\">d</text>\n<text class=\"face-label\" x=\"172\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\">e</text>\n<text class=\"face-label\" x=\"108\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\">f</text>\n</svg></div>",
    "options": [
      {
        "text": "The net folds into a cuboid that has no square face",
        "correct": false,
        "feedback": "Chose the cuboid. Remembered that a square is a rectangle and picked the solid made of rectangles. Six equal squares give six faces that are all the same, so the solid is a cube and has square faces.",
        "misconceptionId": "G4-SHAPENAME:d8-A"
      },
      {
        "text": "The net folds into a triangular prism",
        "correct": false,
        "feedback": "Chose the triangular prism. Counted six pieces and matched them to a prism with six corners. A triangular prism needs two triangles, and this net has only squares.",
        "misconceptionId": "G4-SOLIDCOUNT:d8-B"
      },
      {
        "text": "The net folds into a cube",
        "correct": true,
        "feedback": "Correct. Six equal squares joined like this fold into six equal faces, and the solid with six equal square faces is a cube."
      },
      {
        "text": "The net folds into a cylinder",
        "correct": false,
        "feedback": "Chose the cylinder. Rolled the joined squares into a tube in the mind and ignored the two flat ends. A cylinder has a curved face, and squares cannot make one.",
        "misconceptionId": "G4-SHAPENAME:d8-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d8-A",
        "description": "Chose The net folds into a cuboid that has no square face",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Remembered that a square is a rectangle and picked the solid made of rectangles.",
        "remediation": "Six equal squares give six faces that are all the same, so the solid is a cube and has square faces."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d8-B",
        "description": "Chose The net folds into a triangular prism",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted six pieces and matched them to a prism with six corners.",
        "remediation": "A triangular prism needs two triangles, and this net has only squares."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d8-D",
        "description": "Chose The net folds into a cylinder",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Rolled the joined squares into a tube in the mind and ignored the two flat ends.",
        "remediation": "A cylinder has a curved face, and squares cannot make one."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A notebook cover is \\(24\\) centimetres long and \\(18\\) centimetres wide. How many square corners does the notebook cover have?",
    "options": [
      {
        "text": "The notebook cover has \\(6\\) square corners",
        "correct": false,
        "feedback": "Chose The notebook cover has \\(6\\) square corners. Added the \\(4\\) corners to the \\(2\\) pairs of parallel sides. The cover has \\(4\\) corners and \\(4\\) is the number asked for.",
        "misconceptionId": "G4-PARPERP:d9-A"
      },
      {
        "text": "The notebook cover has \\(3\\) square corners",
        "correct": false,
        "feedback": "Chose The notebook cover has \\(3\\) square corners. Counted round the cover and forgot the corner where the counting began. Going all the way round gives \\(4\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d9-B"
      },
      {
        "text": "The notebook cover has \\(4\\) square corners",
        "correct": true,
        "feedback": "Correct. A rectangle has a square corner at each place where two sides meet, and it has \\(4\\) sides, so it has \\(4\\) square corners."
      },
      {
        "text": "The notebook cover has \\(8\\) square corners",
        "correct": false,
        "feedback": "Chose The notebook cover has \\(8\\) square corners. Counted the \\(4\\) corners and the \\(4\\) sides together. Sides are not corners, and the cover has \\(4\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d9-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d9-A",
        "description": "Chose The notebook cover has \\(6\\) square corners",
        "rootCause": "Parallel and Perpendicular Lines Confused — Added the \\(4\\) corners to the \\(2\\) pairs of parallel sides.",
        "remediation": "The cover has \\(4\\) corners and \\(4\\) is the number asked for."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d9-B",
        "description": "Chose The notebook cover has \\(3\\) square corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted round the cover and forgot the corner where the counting began.",
        "remediation": "Going all the way round gives \\(4\\) corners."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d9-D",
        "description": "Chose The notebook cover has \\(8\\) square corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(4\\) corners and the \\(4\\) sides together.",
        "remediation": "Sides are not corners, and the cover has \\(4\\) corners."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A flower bed in a park is a regular hexagon, with six equal sides of \\(8\\) metres each. A path goes all the way round the bed. How long is the path?",
    "options": [
      {
        "text": "\\(24\\) metres",
        "correct": false,
        "feedback": "Chose \\(24\\) metres. Added only three sides, \\(8 × 3 = 24\\), so half of the path was left out.",
        "misconceptionId": "G4-PERIMSIDES:d10-A"
      },
      {
        "text": "\\(32\\) metres",
        "correct": false,
        "feedback": "Chose \\(32\\) metres. Multiplied \\(8\\) by \\(4\\), as if the bed were a square, so two of the six sides were left out.",
        "misconceptionId": "G4-SHAPENAME:d10-B"
      },
      {
        "text": "\\(40\\) metres",
        "correct": false,
        "feedback": "Chose \\(40\\) metres. Added five sides, \\(8 × 5 = 40\\), and missed one of the six sides.",
        "misconceptionId": "G4-OTHER:d10-C"
      },
      {
        "text": "\\(48\\) metres",
        "correct": true,
        "feedback": "Correct. A regular hexagon has six equal sides, so \\(8 × 6 = 48\\) metres."
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMSIDES:d10-A",
        "description": "Chose \\(24\\) metres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added only three sides, \\(8 × 3 = 24\\), so half of the path was left out.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d10-B",
        "description": "Chose \\(32\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Multiplied \\(8\\) by \\(4\\), as if the bed were a square, so two of the six sides were left out.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-OTHER:d10-C",
        "description": "Chose \\(40\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added five sides, \\(8 × 5 = 40\\), and missed one of the six sides.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "The cube shown is a rubber eraser in a school bag. How many faces does the eraser have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.779 321.772\" width=\"305.779\" height=\"321.772\" role=\"img\" aria-label=\"A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"183.258\" x2=\"245.779\" y2=\"211.996\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"183.258\" x2=\"60\" y2=\"233.034\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"183.258\" x2=\"128\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"245.779\" y1=\"211.996\" x2=\"177.779\" y2=\"261.772\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"245.779\" y1=\"211.996\" x2=\"245.779\" y2=\"88.738\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"261.772\" x2=\"60\" y2=\"233.034\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"261.772\" x2=\"177.779\" y2=\"138.514\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"233.034\" x2=\"60\" y2=\"109.776\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"128\" y1=\"60\" x2=\"245.779\" y2=\"88.738\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"128\" y1=\"60\" x2=\"60\" y2=\"109.776\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"245.779\" y1=\"88.738\" x2=\"177.779\" y2=\"138.514\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"138.514\" x2=\"60\" y2=\"109.776\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The eraser has \\(8\\) faces.",
        "correct": false,
        "feedback": "Chose \\(8\\) faces. Counted the corners of the cube instead of its faces, and a cube has \\(8\\) corners but \\(6\\) faces.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-A"
      },
      {
        "text": "The eraser has \\(6\\) faces.",
        "correct": true,
        "feedback": "Correct. A cube has a top, a bottom and four sides, which is \\(6\\) faces."
      },
      {
        "text": "The eraser has \\(12\\) faces.",
        "correct": false,
        "feedback": "Chose \\(12\\) faces. Counted the edges of the cube instead of its faces, and a cube has \\(12\\) edges but \\(6\\) faces.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-C"
      },
      {
        "text": "The eraser has \\(4\\) faces.",
        "correct": false,
        "feedback": "Chose \\(4\\) faces. Counted only the four side faces and left out the top and the bottom.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-A",
        "description": "Chose The eraser has \\(8\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the corners of the cube instead of its faces, and a cube has \\(8\\) corners but \\(6\\) faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-C",
        "description": "Chose The eraser has \\(12\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the edges of the cube instead of its faces, and a cube has \\(12\\) edges but \\(6\\) faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-D",
        "description": "Chose The eraser has \\(4\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the four side faces and left out the top and the bottom.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A notebook cover is \\(24\\) centimetres long and \\(18\\) centimetres wide. What is the area of the cover?",
    "options": [
      {
        "text": "\\(432\\) square centimetres",
        "correct": true,
        "feedback": "Correct. Length × width is \\(24 × 18 = 432\\), so the area is \\(432\\) square centimetres."
      },
      {
        "text": "\\(480\\) square centimetres",
        "correct": false,
        "feedback": "Chose \\(480\\) square centimetres. Rounded \\(18\\) up to \\(20\\) and multiplied \\(24 × 20 = 480\\), but never took away the \\(2\\) extra rows of \\(24\\).",
        "misconceptionId": "G4-STOPPED:d12-B"
      },
      {
        "text": "\\(42\\) square centimetres",
        "correct": false,
        "feedback": "Chose \\(42\\) square centimetres. Added the sides, \\(24 + 18 = 42\\), when the area needs length times width.",
        "misconceptionId": "G4-WRONGOP:d12-C"
      },
      {
        "text": "\\(84\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(84\\) centimetres. Added all four sides, \\(24 + 18 + 24 + 18 = 84\\), which is the distance round the cover and not its area.",
        "misconceptionId": "G4-PERIMAREA:d12-D"
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d12-B",
        "description": "Chose \\(480\\) square centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Rounded \\(18\\) up to \\(20\\) and multiplied \\(24 × 20 = 480\\), but never took away the \\(2\\) extra rows of \\(24\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:d12-C",
        "description": "Chose \\(42\\) square centimetres",
        "rootCause": "Wrong Operation Substituted — Added the sides, \\(24 + 18 = 42\\), when the area needs length times width.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-PERIMAREA:d12-D",
        "description": "Chose \\(84\\) centimetres",
        "rootCause": "Perimeter and Area Confused — Added all four sides, \\(24 + 18 + 24 + 18 = 84\\), which is the distance round the cover and not its area.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A wall clock has a flat face with numbers all round it and no straight side. Which shape is the clock face?",
    "options": [
      {
        "text": "The clock face is a triangle",
        "correct": false,
        "feedback": "Chose The clock face is a triangle. Heard no straight side as only a few sides and chose the shape with the fewest sides in the list, but a triangle has three straight sides.",
        "misconceptionId": "G4-SHAPENAME:d13-A"
      },
      {
        "text": "The clock face is a square",
        "correct": false,
        "feedback": "Chose The clock face is a square. Took the numbers \\(12\\), \\(3\\), \\(6\\) and \\(9\\) as four corners, but they are only numbers on a face with no corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d13-B"
      },
      {
        "text": "The clock face is a rectangle",
        "correct": false,
        "feedback": "Chose The clock face is a rectangle. Read numbers all round it as a frame of four sides round the face, but the clue says the face has no straight side.",
        "misconceptionId": "G4-SOLIDCOUNT:d13-C"
      },
      {
        "text": "The clock face is a circle",
        "correct": true,
        "feedback": "Correct. A flat face with no straight side and no corners is a circle."
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d13-A",
        "description": "Chose The clock face is a triangle",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Heard no straight side as only a few sides and chose the shape with the fewest sides in the list, but a triangle has three straight sides.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d13-B",
        "description": "Chose The clock face is a square",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took the numbers \\(12\\), \\(3\\), \\(6\\) and \\(9\\) as four corners, but they are only numbers on a face with no corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d13-C",
        "description": "Chose The clock face is a rectangle",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Read numbers all round it as a frame of four sides round the face, but the clue says the face has no straight side.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A tiffin box is a cuboid. Its net is made of flat rectangles. How many faces are in the net of the tiffin box?",
    "options": [
      {
        "text": "\\(4\\) faces in the net of the tiffin box",
        "correct": false,
        "feedback": "Chose \\(4\\) faces. Counted only the four sides that go round the box and left out the lid and the base. A cuboid has two more faces, so the net has more.",
        "misconceptionId": "G4-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(6\\) faces in the net of the tiffin box",
        "correct": true,
        "feedback": "Correct. A cuboid has \\(6\\) faces, so its net has \\(6\\) faces: \\(3\\) pairs of equal rectangles."
      },
      {
        "text": "\\(8\\) faces in the net of the tiffin box",
        "correct": false,
        "feedback": "Chose \\(8\\) faces. Counted the corners of the box and wrote that number as faces. A cuboid has \\(8\\) corners but \\(6\\) faces.",
        "misconceptionId": "G4-SOLIDCOUNT:d14-C"
      },
      {
        "text": "\\(12\\) faces in the net of the tiffin box",
        "correct": false,
        "feedback": "Chose \\(12\\) faces. Counted the edges of the box and wrote that number as faces. A cuboid has \\(12\\) edges but \\(6\\) faces.",
        "misconceptionId": "G4-SOLIDCOUNT:d14-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d14-A",
        "description": "Chose \\(4\\) faces in the net of the tiffin box",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the four sides that go round the box and left out the lid and the base.",
        "remediation": "A cuboid has two more faces, so the net has more."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d14-C",
        "description": "Chose \\(8\\) faces in the net of the tiffin box",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the corners of the box and wrote that number as faces.",
        "remediation": "A cuboid has \\(8\\) corners but \\(6\\) faces."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d14-D",
        "description": "Chose \\(12\\) faces in the net of the tiffin box",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the edges of the box and wrote that number as faces.",
        "remediation": "A cuboid has \\(12\\) edges but \\(6\\) faces."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A window grille has flat bars running across and upright bars running up and down. Each flat bar meets each upright bar at a square corner. Which sentence is true?",
    "options": [
      {
        "text": "Two neighbouring flat bars of the grille never meet",
        "correct": true,
        "feedback": "Correct. Two neighbouring flat bars run side by side the same distance apart, so they never meet."
      },
      {
        "text": "A flat bar and an upright bar of the grille never meet",
        "correct": false,
        "feedback": "Chose A flat bar and an upright bar of the grille never meet. Said a flat bar and an upright bar stay apart, but each upright bar crosses the flat bars at a square corner, so the two are perpendicular.",
        "misconceptionId": "G4-PARPERP:d15-B"
      },
      {
        "text": "The door and the floor of the classroom never meet",
        "correct": false,
        "feedback": "Chose The door and the floor of the classroom never meet. Thought a door and the floor stay apart, but a door stands on the floor and touches it at a square corner.",
        "misconceptionId": "G4-PARPERP:d15-C"
      },
      {
        "text": "The top edge and a side edge of the board never meet",
        "correct": false,
        "feedback": "Chose The top edge and a side edge of the board never meet. Thought the top edge and a side edge are far apart, but they meet at a square corner of the board.",
        "misconceptionId": "G4-PARPERP:d15-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d15-B",
        "description": "Chose A flat bar and an upright bar of the grille never meet",
        "rootCause": "Parallel and Perpendicular Lines Confused — Said a flat bar and an upright bar stay apart, but each upright bar crosses the flat bars at a square corner, so the two are perpendicular.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-PARPERP:d15-C",
        "description": "Chose The door and the floor of the classroom never meet",
        "rootCause": "Parallel and Perpendicular Lines Confused — Thought a door and the floor stay apart, but a door stands on the floor and touches it at a square corner.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-PARPERP:d15-D",
        "description": "Chose The top edge and a side edge of the board never meet",
        "rootCause": "Parallel and Perpendicular Lines Confused — Thought the top edge and a side edge are far apart, but they meet at a square corner of the board.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A school ground is a square with sides of \\(44\\) metres. A fence is put all the way round it. How long is the fence?",
    "options": [
      {
        "text": "\\(132\\) metres",
        "correct": false,
        "feedback": "Chose \\(132\\) metres. Multiplied \\(44\\) by \\(3 = 132\\), so the fence along the fourth side was forgotten.",
        "misconceptionId": "G4-OTHER:d16-A"
      },
      {
        "text": "\\(88\\) metres",
        "correct": false,
        "feedback": "Chose \\(88\\) metres. Added \\(44 + 44 = 88\\), which is the fence along two sides only.",
        "misconceptionId": "G4-PERIMSIDES:d16-B"
      },
      {
        "text": "\\(176\\) metres",
        "correct": true,
        "feedback": "Correct. A square has four equal sides, so \\(44 × 4 = 176\\) metres."
      },
      {
        "text": "\\(160\\) metres",
        "correct": false,
        "feedback": "Chose \\(160\\) metres. Multiplied only the \\(40\\) by \\(4 = 160\\) and forgot to multiply the \\(4\\) ones, \\(4 × 4 = 16\\).",
        "misconceptionId": "G4-INCOMPLETE:d16-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d16-A",
        "description": "Chose \\(132\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied \\(44\\) by \\(3 = 132\\), so the fence along the fourth side was forgotten.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:d16-B",
        "description": "Chose \\(88\\) metres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added \\(44 + 44 = 88\\), which is the fence along two sides only.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d16-D",
        "description": "Chose \\(160\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(40\\) by \\(4 = 160\\) and forgot to multiply the \\(4\\) ones, \\(4 × 4 = 16\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A tent at a festival stall has the shape shown. Which solid is the tent?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 285.519 296.542\" width=\"285.519\" height=\"296.542\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"149.796\" x2=\"225.519\" y2=\"167.002\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"149.796\" x2=\"190.26\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"149.796\" x2=\"60\" y2=\"219.335\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"225.519\" y1=\"167.002\" x2=\"190.26\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"225.519\" y1=\"167.002\" x2=\"130.519\" y2=\"236.542\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"190.26\" y1=\"60\" x2=\"95.26\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"219.335\" x2=\"130.519\" y2=\"236.542\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"219.335\" x2=\"95.26\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"130.519\" y1=\"236.542\" x2=\"95.26\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The tent is a cone.",
        "correct": false,
        "feedback": "Chose the cone. Matched the pointed look of a roof to a cone, but a cone has a circle at the bottom and no flat triangle.",
        "misconceptionId": "G4-SHAPENAME:d17-A"
      },
      {
        "text": "The tent is a cuboid.",
        "correct": false,
        "feedback": "Chose the cuboid. Matched the long sloping sides to rectangles, but a cuboid has no triangle at its ends.",
        "misconceptionId": "G4-SHAPENAME:d17-B"
      },
      {
        "text": "The tent is a cube.",
        "correct": false,
        "feedback": "Chose the cube. Matched the tent to a plain box, but a cube has square faces only and no triangle.",
        "misconceptionId": "G4-SOLIDCOUNT:d17-C"
      },
      {
        "text": "The tent is a triangular prism.",
        "correct": true,
        "feedback": "Correct. Two triangles with three rectangles joining them make a triangular prism."
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d17-A",
        "description": "Chose The tent is a cone.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Matched the pointed look of a roof to a cone, but a cone has a circle at the bottom and no flat triangle.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d17-B",
        "description": "Chose The tent is a cuboid.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Matched the long sloping sides to rectangles, but a cuboid has no triangle at its ends.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d17-C",
        "description": "Chose The tent is a cube.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matched the tent to a plain box, but a cube has square faces only and no triangle.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A school playground is shaped like a square with sides of \\(25\\) metres. How much ground does it cover?",
    "options": [
      {
        "text": "\\(100\\) metres",
        "correct": false,
        "feedback": "Chose \\(100\\) metres. Added the four sides, \\(25 + 25 + 25 + 25 = 100\\), which is the way round and not the ground covered.",
        "misconceptionId": "G4-OTHER:d18-A"
      },
      {
        "text": "\\(50\\) square metres",
        "correct": false,
        "feedback": "Chose \\(50\\) square metres. Added two sides, \\(25 + 25 = 50\\), instead of multiplying the side by itself.",
        "misconceptionId": "G4-OPSWAP:d18-B"
      },
      {
        "text": "\\(625\\) square metres",
        "correct": true,
        "feedback": "Correct. Side × side is \\(25 × 25 = 625\\), so the playground covers \\(625\\) square metres."
      },
      {
        "text": "\\(500\\) square metres",
        "correct": false,
        "feedback": "Chose \\(500\\) square metres. Multiplied \\(25 × 20 = 500\\) and left out the \\(5\\) ones, so \\(25 × 5\\) was never added.",
        "misconceptionId": "G4-STOPPED:d18-D"
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d18-A",
        "description": "Chose \\(100\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the four sides, \\(25 + 25 + 25 + 25 = 100\\), which is the way round and not the ground covered.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:d18-B",
        "description": "Chose \\(50\\) square metres",
        "rootCause": "Wrong Operation Substituted — Added two sides, \\(25 + 25 = 50\\), instead of multiplying the side by itself.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:d18-D",
        "description": "Chose \\(500\\) square metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied \\(25 × 20 = 500\\) and left out the \\(5\\) ones, so \\(25 × 5\\) was never added.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A paper flag is cut out flat with four straight sides. How many corners does the flag have?",
    "options": [
      {
        "text": "The flag has \\(2\\) corners",
        "correct": false,
        "feedback": "Chose The flag has \\(2\\) corners. Counted only the top and bottom points and missed the two points at the sides.",
        "misconceptionId": "G4-INCOMPLETE:d19-A"
      },
      {
        "text": "The flag has \\(4\\) corners",
        "correct": true,
        "feedback": "Correct. A shape with \\(4\\) straight sides has \\(4\\) corners."
      },
      {
        "text": "The flag has \\(3\\) corners",
        "correct": false,
        "feedback": "Chose The flag has \\(3\\) corners. Counted the top point and the two side points and missed the bottom point.",
        "misconceptionId": "G4-COUNT:d19-C"
      },
      {
        "text": "The flag has \\(8\\) corners",
        "correct": false,
        "feedback": "Chose The flag has \\(8\\) corners. Added the \\(4\\) sides to the \\(4\\) corners, but the question asks for corners only.",
        "misconceptionId": "G4-SOLIDCOUNT:d19-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d19-A",
        "description": "Chose The flag has \\(2\\) corners",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the top and bottom points and missed the two points at the sides.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-COUNT:d19-C",
        "description": "Chose The flag has \\(3\\) corners",
        "rootCause": "Counting Off-By-One — Counted the top point and the two side points and missed the bottom point.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d19-D",
        "description": "Chose The flag has \\(8\\) corners",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the \\(4\\) sides to the \\(4\\) corners, but the question asks for corners only.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The prism shown is a tent lying on one of its rectangular sides, with a triangular end facing you. You stand in front of the tent and look straight at that end. What shape is the front view?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 297.272 264.151\" width=\"297.272\" height=\"264.151\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"114.537\" x2=\"237.272\" y2=\"134.612\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"114.537\" x2=\"196.136\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"114.537\" x2=\"60\" y2=\"184.077\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"237.272\" y1=\"134.612\" x2=\"196.136\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"237.272\" y1=\"134.612\" x2=\"142.272\" y2=\"204.151\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"196.136\" y1=\"60\" x2=\"101.136\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"184.077\" x2=\"142.272\" y2=\"204.151\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"184.077\" x2=\"101.136\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"142.272\" y1=\"204.151\" x2=\"101.136\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The front view of the tent is a triangle",
        "correct": true,
        "feedback": "Correct. The end facing you is a triangular face, so the front view is a triangle."
      },
      {
        "text": "The front view of the tent is a pentagon",
        "correct": false,
        "feedback": "Chose the pentagon. Counted the five faces of the tent and picked a shape with five sides. The view shows only the end that faces you, which has three sides.",
        "misconceptionId": "G4-SOLIDCOUNT:d20-B"
      },
      {
        "text": "The front view of the tent is a square",
        "correct": false,
        "feedback": "Chose the square. Pictured a tent as a box with four equal sides. The end of this tent has three straight sides, so it is a triangle.",
        "misconceptionId": "G4-SHAPENAME:d20-C"
      },
      {
        "text": "The front view of the tent is a rectangle",
        "correct": false,
        "feedback": "Chose the rectangle. Named the shape of the long faces that most of the tent is made of. You are facing a triangular end, so you see a triangle.",
        "misconceptionId": "G4-SOLIDCOUNT:d20-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d20-B",
        "description": "Chose The front view of the tent is a pentagon",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the five faces of the tent and picked a shape with five sides.",
        "remediation": "The view shows only the end that faces you, which has three sides."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d20-C",
        "description": "Chose The front view of the tent is a square",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Pictured a tent as a box with four equal sides.",
        "remediation": "The end of this tent has three straight sides, so it is a triangle."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d20-D",
        "description": "Chose The front view of the tent is a rectangle",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Named the shape of the long faces that most of the tent is made of.",
        "remediation": "You are facing a triangular end, so you see a triangle."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "The printed lines on a notebook page run straight across the page, side by side, the same distance apart. A margin line runs down the page and meets each printed line at a square corner. Which sentence is true?",
    "options": [
      {
        "text": "A printed line and the margin line are parallel",
        "correct": false,
        "feedback": "Chose A printed line and the margin line are parallel. Used parallel for a printed line and the margin line, which meet at a square corner. Lines that meet at a square corner are perpendicular.",
        "misconceptionId": "G4-PARPERP:d21-A"
      },
      {
        "text": "Two neighbouring printed lines are perpendicular",
        "correct": false,
        "feedback": "Chose Two neighbouring printed lines are perpendicular. Used perpendicular for two printed lines that stay the same distance apart. Lines that never meet like that are parallel.",
        "misconceptionId": "G4-PARPERP:d21-B"
      },
      {
        "text": "Two neighbouring printed lines are parallel",
        "correct": true,
        "feedback": "Correct. Neighbouring printed lines stay the same distance apart and never meet, so they are parallel."
      },
      {
        "text": "The floor and the ceiling of a classroom are perpendicular",
        "correct": false,
        "feedback": "Chose The floor and the ceiling of a classroom are perpendicular. Matched perpendicular to the floor and the ceiling, which lie flat and never meet. Those two are parallel.",
        "misconceptionId": "G4-PARPERP:d21-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d21-A",
        "description": "Chose A printed line and the margin line are parallel",
        "rootCause": "Parallel and Perpendicular Lines Confused — Used parallel for a printed line and the margin line, which meet at a square corner.",
        "remediation": "Lines that meet at a square corner are perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:d21-B",
        "description": "Chose Two neighbouring printed lines are perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Used perpendicular for two printed lines that stay the same distance apart.",
        "remediation": "Lines that never meet like that are parallel."
      },
      {
        "misconceptionId": "G4-PARPERP:d21-D",
        "description": "Chose The floor and the ceiling of a classroom are perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Matched perpendicular to the floor and the ceiling, which lie flat and never meet.",
        "remediation": "Those two are parallel."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A village field is \\(56\\) metres long and \\(41\\) metres wide. A farmer ties a rope fence all the way round it. How long is the rope fence?",
    "options": [
      {
        "text": "\\(97\\) metres",
        "correct": false,
        "feedback": "Chose \\(97\\) metres. Added the length and the width, \\(56 + 41 = 97\\), so the rope was counted along only two sides.",
        "misconceptionId": "G4-INCOMPLETE:d22-A"
      },
      {
        "text": "\\(224\\) metres",
        "correct": false,
        "feedback": "Chose \\(224\\) metres. Multiplied the long side by \\(4\\), \\(56 × 4 = 224\\), as if the field were a square with sides of \\(56\\) metres.",
        "misconceptionId": "G4-SHAPENAME:d22-B"
      },
      {
        "text": "\\(153\\) metres",
        "correct": false,
        "feedback": "Chose \\(153\\) metres. Added \\(56 + 56 + 41 = 153\\), so the second short side was not counted.",
        "misconceptionId": "G4-COUNT:d22-C"
      },
      {
        "text": "\\(194\\) metres",
        "correct": true,
        "feedback": "Correct. The rope covers two lengths and two widths: \\(56 + 41 = 97\\), then \\(97 × 2 = 194\\) metres."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d22-A",
        "description": "Chose \\(97\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the length and the width, \\(56 + 41 = 97\\), so the rope was counted along only two sides.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d22-B",
        "description": "Chose \\(224\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Multiplied the long side by \\(4\\), \\(56 × 4 = 224\\), as if the field were a square with sides of \\(56\\) metres.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-COUNT:d22-C",
        "description": "Chose \\(153\\) metres",
        "rootCause": "Counting Off-By-One — Added \\(56 + 56 + 41 = 153\\), so the second short side was not counted.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "The cuboid shown is a matchbox on the kitchen shelf. How many faces does the matchbox have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 318.224 254.883\" width=\"318.224\" height=\"254.883\" role=\"img\" aria-label=\"A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with rectangular faces, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"111\" y1=\"121.629\" x2=\"258.224\" y2=\"157.551\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"111\" y1=\"121.629\" x2=\"60\" y2=\"158.961\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"111\" y1=\"121.629\" x2=\"111\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"258.224\" y1=\"157.551\" x2=\"207.224\" y2=\"194.883\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"258.224\" y1=\"157.551\" x2=\"258.224\" y2=\"95.923\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"194.883\" x2=\"60\" y2=\"158.961\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"194.883\" x2=\"207.224\" y2=\"133.254\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"158.961\" x2=\"60\" y2=\"97.332\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"111\" y1=\"60\" x2=\"258.224\" y2=\"95.923\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"111\" y1=\"60\" x2=\"60\" y2=\"97.332\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"258.224\" y1=\"95.923\" x2=\"207.224\" y2=\"133.254\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"207.224\" y1=\"133.254\" x2=\"60\" y2=\"97.332\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The matchbox has \\(6\\) faces.",
        "correct": true,
        "feedback": "Correct. A cuboid has a top, a bottom, a front, a back and two ends, which is \\(6\\) faces."
      },
      {
        "text": "The matchbox has \\(8\\) faces.",
        "correct": false,
        "feedback": "Chose \\(8\\) faces. Counted the points where edges meet, which are corners, and a cuboid has \\(8\\) corners but \\(6\\) faces.",
        "misconceptionId": "G4-SOLIDCOUNT:d23-B"
      },
      {
        "text": "The matchbox has \\(12\\) faces.",
        "correct": false,
        "feedback": "Chose \\(12\\) faces. Added up the edges of the box and called them faces, but the \\(12\\) edges are lines and the faces are flat sides.",
        "misconceptionId": "G4-SOLIDCOUNT:d23-C"
      },
      {
        "text": "The matchbox has \\(3\\) faces.",
        "correct": false,
        "feedback": "Chose \\(3\\) faces. Counted the three matching pairs as three faces, top with bottom, front with back and one end with the other end, so each pair was counted once.",
        "misconceptionId": "G4-SOLIDCOUNT:d23-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d23-B",
        "description": "Chose The matchbox has \\(8\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the points where edges meet, which are corners, and a cuboid has \\(8\\) corners but \\(6\\) faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d23-C",
        "description": "Chose The matchbox has \\(12\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added up the edges of the box and called them faces, but the \\(12\\) edges are lines and the faces are flat sides.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d23-D",
        "description": "Chose The matchbox has \\(3\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the three matching pairs as three faces, top with bottom, front with back and one end with the other end, so each pair was counted once.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A classroom floor has \\(13\\) rows of square tiles. Each row has \\(14\\) tiles. How many tiles are there?",
    "options": [
      {
        "text": "\\(140\\) tiles",
        "correct": false,
        "feedback": "Chose \\(140\\) tiles. Multiplied \\(14 × 10 = 140\\) and ignored the \\(3\\) extra rows, so \\(14 × 3\\) was never added.",
        "misconceptionId": "G4-STOPPED:d24-A"
      },
      {
        "text": "\\(182\\) tiles",
        "correct": true,
        "feedback": "Correct. Rows × tiles in a row is \\(13 × 14 = 182\\), so there are \\(182\\) tiles."
      },
      {
        "text": "\\(27\\) tiles",
        "correct": false,
        "feedback": "Chose \\(27\\) tiles. Added \\(13 + 14 = 27\\) instead of multiplying the rows by the tiles in a row.",
        "misconceptionId": "G4-OPSWAP:d24-C"
      },
      {
        "text": "\\(54\\) tiles",
        "correct": false,
        "feedback": "Chose \\(54\\) tiles. Added the four sides, \\(13 + 14 + 13 + 14 = 54\\), which counts round the edge and not every tile.",
        "misconceptionId": "G4-SOLIDCOUNT:d24-D"
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d24-A",
        "description": "Chose \\(140\\) tiles",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied \\(14 × 10 = 140\\) and ignored the \\(3\\) extra rows, so \\(14 × 3\\) was never added.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OPSWAP:d24-C",
        "description": "Chose \\(27\\) tiles",
        "rootCause": "Wrong Operation Substituted — Added \\(13 + 14 = 27\\) instead of multiplying the rows by the tiles in a row.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d24-D",
        "description": "Chose \\(54\\) tiles",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the four sides, \\(13 + 14 + 13 + 14 = 54\\), which counts round the edge and not every tile.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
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
    "question": "Going round the edge of a tray, the sides measure \\(40\\) centimetres, \\(25\\) centimetres, \\(40\\) centimetres and \\(25\\) centimetres, and every corner is a square corner. Which shape is the tray?",
    "options": [
      {
        "text": "The tray is a square",
        "correct": false,
        "feedback": "Chose The tray is a square. Matched \\(40\\) with \\(40\\) and \\(25\\) with \\(25\\) and took matching pairs to mean all four sides match, but \\(40\\) and \\(25\\) are different lengths.",
        "misconceptionId": "G4-SHAPENAME:r1-A"
      },
      {
        "text": "The tray is a slanted four-sided shape",
        "correct": false,
        "feedback": "Chose The tray is a slanted four-sided shape. Read equal opposite sides as the sign of a leaning shape, but every corner here is a square corner.",
        "misconceptionId": "G4-PARPERP:r1-B"
      },
      {
        "text": "The tray is a circle",
        "correct": false,
        "feedback": "Chose The tray is a circle. Matched the word round in going round the edge to a round shape, but the four straight sides rule out a circle.",
        "misconceptionId": "G4-SOLIDCOUNT:r1-C"
      },
      {
        "text": "The tray is a rectangle",
        "correct": true,
        "feedback": "Correct. Opposite sides of \\(40\\) and \\(25\\) centimetres with four square corners make a rectangle."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a flat shape from the length of its sides and its corners.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r1-A",
        "description": "Chose The tray is a square",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Matched \\(40\\) with \\(40\\) and \\(25\\) with \\(25\\) and took matching pairs to mean all four sides match, but \\(40\\) and \\(25\\) are different lengths.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-PARPERP:r1-B",
        "description": "Chose The tray is a slanted four-sided shape",
        "rootCause": "Parallel and Perpendicular Lines Confused — Read equal opposite sides as the sign of a leaning shape, but every corner here is a square corner.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r1-C",
        "description": "Chose The tray is a circle",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matched the word round in going round the edge to a round shape, but the four straight sides rule out a circle.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The net shown is a flat card piece for a Diwali sweets box, with squares of the same size joined edge to edge. Folded along the lines, which solid does the card make?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 248 216\" width=\"248\" height=\"216\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 2 squares in columns 1 to 2; row 2 has 3 squares in columns 2 to 4; row 3 has 1 square in column 2.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"true\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 2 squares in columns 1 to 2; row 2 has 3 squares in columns 2 to 4; row 3 has 1 square in column 2.</title>\n<polygon class=\"face\" points=\"60,60 92,60 92,92 60,92\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,92 124,92 124,124 92,124\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,92 156,92 156,124 124,124\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,92 188,92 188,124 156,124\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,124 124,124 124,156 92,156\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The net folds into a cuboid sweets box with long sides and a small top",
        "correct": false,
        "feedback": "Chose the cuboid. Pictured the usual long sweets box and gave the four side faces a longer shape. Six equal squares make six equal faces, so the sides are not longer than the top.",
        "misconceptionId": "G4-SOLIDCOUNT:r2-A"
      },
      {
        "text": "The net folds into a cube-shaped sweets box",
        "correct": true,
        "feedback": "Correct. Six equal squares give six equal faces, and a solid with six equal square faces is a cube."
      },
      {
        "text": "The net folds into a sweets box with \\(8\\) faces, one for each corner",
        "correct": false,
        "feedback": "Chose \\(8\\) faces. Counted the corners of the box and used that number for faces. A box with \\(6\\) equal squares has \\(6\\) faces, not \\(8\\).",
        "misconceptionId": "G4-SOLIDCOUNT:r2-C"
      },
      {
        "text": "The net folds into a sweets box with only \\(5\\) faces, and one square is spare",
        "correct": false,
        "feedback": "Chose \\(5\\) faces. Folded the squares round the sides and then took one away as spare. The box needs a square for the top and a square for the bottom as well, so all six squares are used.",
        "misconceptionId": "G4-SHAPENAME:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which solid a net of six squares folds into.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r2-A",
        "description": "Chose The net folds into a cuboid sweets box with long sides and a small top",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Pictured the usual long sweets box and gave the four side faces a longer shape.",
        "remediation": "Six equal squares make six equal faces, so the sides are not longer than the top."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r2-C",
        "description": "Chose The net folds into a sweets box with \\(8\\) faces, one for each corner",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the corners of the box and used that number for faces.",
        "remediation": "A box with \\(6\\) equal squares has \\(6\\) faces, not \\(8\\)."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r2-D",
        "description": "Chose The net folds into a sweets box with only \\(5\\) faces, and one square is spare",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Folded the squares round the sides and then took one away as spare.",
        "remediation": "The box needs a square for the top and a square for the bottom as well, so all six squares are used."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A window grille has a square frame with sides of \\(1\\) metre each. How many pairs of parallel sides does the frame have?",
    "options": [
      {
        "text": "The frame has \\(2\\) pairs of parallel sides",
        "correct": true,
        "feedback": "Correct. The \\(2\\) upright sides face each other and the \\(2\\) flat sides face each other, so there are \\(2\\) pairs of parallel sides."
      },
      {
        "text": "The frame has \\(4\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose The frame has \\(4\\) pairs of parallel sides. Counted the \\(4\\) square corners as pairs, but corners are not pairs of sides. The frame has \\(2\\) pairs of opposite sides.",
        "misconceptionId": "G4-PARPERP:r3-B"
      },
      {
        "text": "The frame has \\(6\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose The frame has \\(6\\) pairs of parallel sides. Counted every way of choosing two of the four sides, which gives \\(6\\), though neighbouring sides meet and are not parallel. Only opposite sides are parallel, so \\(2\\) pairs.",
        "misconceptionId": "G4-PARPERP:r3-C"
      },
      {
        "text": "The frame has \\(8\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose The frame has \\(8\\) pairs of parallel sides. Added the \\(4\\) sides and the \\(4\\) corners as if each were a pair. Only opposite sides form parallel pairs, so there are \\(2\\) pairs.",
        "misconceptionId": "G4-SOLIDCOUNT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the pairs of parallel sides of a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:r3-B",
        "description": "Chose The frame has \\(4\\) pairs of parallel sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted the \\(4\\) square corners as pairs, but corners are not pairs of sides.",
        "remediation": "The frame has \\(2\\) pairs of opposite sides."
      },
      {
        "misconceptionId": "G4-PARPERP:r3-C",
        "description": "Chose The frame has \\(6\\) pairs of parallel sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted every way of choosing two of the four sides, which gives \\(6\\), though neighbouring sides meet and are not parallel.",
        "remediation": "Only opposite sides are parallel, so \\(2\\) pairs."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r3-D",
        "description": "Chose The frame has \\(8\\) pairs of parallel sides",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the \\(4\\) sides and the \\(4\\) corners as if each were a pair.",
        "remediation": "Only opposite sides form parallel pairs, so there are \\(2\\) pairs."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A home garden has a bed shaped like a regular pentagon, with five equal sides of \\(14\\) metres each. A low wall goes all the way round the bed. How long is the wall?",
    "options": [
      {
        "text": "\\(84\\) metres",
        "correct": false,
        "feedback": "Chose \\(84\\) metres. Multiplied \\(14\\) by \\(6 = 84\\), taking the pentagon for a hexagon and counting a sixth side that is not there.",
        "misconceptionId": "G4-SHAPENAME:r4-A"
      },
      {
        "text": "\\(56\\) metres",
        "correct": false,
        "feedback": "Chose \\(56\\) metres. Counted four sides of \\(14\\) metres, \\(14 × 4 = 56\\), and missed the fifth side.",
        "misconceptionId": "G4-COUNT:r4-B"
      },
      {
        "text": "\\(70\\) metres",
        "correct": true,
        "feedback": "Correct. A regular pentagon has five equal sides, so \\(14 × 5 = 70\\) metres."
      },
      {
        "text": "\\(196\\) square metres",
        "correct": false,
        "feedback": "Chose \\(196\\) square metres. Multiplied \\(14 × 14 = 196\\), which is the flat surface of a square of that side and not the distance round.",
        "misconceptionId": "G4-PERIMAREA:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the perimeter of a regular polygon from one side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r4-A",
        "description": "Chose \\(84\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Multiplied \\(14\\) by \\(6 = 84\\), taking the pentagon for a hexagon and counting a sixth side that is not there.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-COUNT:r4-B",
        "description": "Chose \\(56\\) metres",
        "rootCause": "Counting Off-By-One — Counted four sides of \\(14\\) metres, \\(14 × 4 = 56\\), and missed the fifth side.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-PERIMAREA:r4-D",
        "description": "Chose \\(196\\) square metres",
        "rootCause": "Perimeter and Area Confused — Multiplied \\(14 × 14 = 196\\), which is the flat surface of a square of that side and not the distance round.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A child wants a candle, shaped like a cylinder, to slide across the floor without rolling away. Which part of the candle should rest on the floor?",
    "options": [
      {
        "text": "The candle should rest on only its curved side, because a smooth curve glides best.",
        "correct": false,
        "feedback": "Chose \"only its curved side\". Believed that a smooth curve glides best, but a curved side turns, so the candle would roll instead of sliding.",
        "misconceptionId": "G4-SHAPENAME:r5-A"
      },
      {
        "text": "The candle should rest on one of its flat faces, because a flat face slides and does not roll.",
        "correct": true,
        "feedback": "Correct. A flat face has no curve to turn on, so the candle rests on it and slides, while the curved side would make it roll."
      },
      {
        "text": "The candle should rest on either its curved side or a flat face, because both slide the same.",
        "correct": false,
        "feedback": "Chose \"either part\". Treated the curved side and the flat face as the same, but only a flat face rests flat and slides.",
        "misconceptionId": "G4-SOLIDCOUNT:r5-C"
      },
      {
        "text": "The candle cannot be kept from rolling, because every cylinder rolls whichever part rests on the floor.",
        "correct": false,
        "feedback": "Chose \"it always rolls\". Judged by the round look of a candle that it always rolls, but resting on a flat face stops it turning.",
        "misconceptionId": "G4-SOLIDCOUNT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for saying how a cylinder moves on its curved face and its flat face.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r5-A",
        "description": "Chose The candle should rest on only its curved side, because a smooth curve glides best.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Believed that a smooth curve glides best, but a curved side turns, so the candle would roll instead of sliding.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r5-C",
        "description": "Chose The candle should rest on either its curved side or a flat face, because both slide the same.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Treated the curved side and the flat face as the same, but only a flat face rests flat and slides.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r5-D",
        "description": "Chose The candle cannot be kept from rolling, because every cylinder rolls whichever part rests on the floor.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Judged by the round look of a candle that it always rolls, but resting on a flat face stops it turning.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A vegetable patch in a village is \\(21\\) metres long and \\(14\\) metres wide. What is its area?",
    "options": [
      {
        "text": "\\(280\\) square metres",
        "correct": false,
        "feedback": "Chose \\(280\\) square metres. Rounded \\(21\\) down to \\(20\\) and multiplied \\(20 × 14 = 280\\), so the one extra row of \\(14\\) was never added.",
        "misconceptionId": "G4-STOPPED:r6-A"
      },
      {
        "text": "\\(35\\) square metres",
        "correct": false,
        "feedback": "Chose \\(35\\) square metres. Added the two sides, \\(21 + 14 = 35\\), instead of multiplying length by width.",
        "misconceptionId": "G4-PERIMAREA:r6-B"
      },
      {
        "text": "\\(294\\) metres",
        "correct": false,
        "feedback": "Chose \\(294\\) metres. Multiplied \\(21 × 14 = 294\\) correctly but wrote metres, a length unit, for an area.",
        "misconceptionId": "G4-OTHER:r6-C"
      },
      {
        "text": "\\(294\\) square metres",
        "correct": true,
        "feedback": "Correct. Length × width is \\(21 × 14 = 294\\), so the patch covers \\(294\\) square metres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the area of a rectangle from its length and width.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r6-A",
        "description": "Chose \\(280\\) square metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Rounded \\(21\\) down to \\(20\\) and multiplied \\(20 × 14 = 280\\), so the one extra row of \\(14\\) was never added.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-PERIMAREA:r6-B",
        "description": "Chose \\(35\\) square metres",
        "rootCause": "Perimeter and Area Confused — Added the two sides, \\(21 + 14 = 35\\), instead of multiplying length by width.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-OTHER:r6-C",
        "description": "Chose \\(294\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied \\(21 × 14 = 294\\) correctly but wrote metres, a length unit, for an area.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "Meena traces round the top of a tin lid with her finger. Her finger never moves along a straight line and never turns at a corner. Which shape does she trace?",
    "options": [
      {
        "text": "She traces a rectangle",
        "correct": false,
        "feedback": "Chose She traces a rectangle. Dropped the word never and read the clue as moving along straight lines and turning at corners, which is what a rectangle needs.",
        "misconceptionId": "G4-SOLIDCOUNT:r7-A"
      },
      {
        "text": "She traces a square",
        "correct": false,
        "feedback": "Chose She traces a square. Heard turning at a corner and pictured four equal turns, the way a finger goes round a square, but her finger never turns.",
        "misconceptionId": "G4-SOLIDCOUNT:r7-B"
      },
      {
        "text": "She traces a circle",
        "correct": true,
        "feedback": "Correct. A path with no straight line and no corner is a circle."
      },
      {
        "text": "She traces a triangle",
        "correct": false,
        "feedback": "Chose She traces a triangle. Counted the start, the middle and the end of the path as three turning points, but a smooth path has no turning point.",
        "misconceptionId": "G4-COUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a flat shape that has no straight side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r7-A",
        "description": "Chose She traces a rectangle",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Dropped the word never and read the clue as moving along straight lines and turning at corners, which is what a rectangle needs.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r7-B",
        "description": "Chose She traces a square",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Heard turning at a corner and pictured four equal turns, the way a finger goes round a square, but her finger never turns.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-COUNT:r7-D",
        "description": "Chose She traces a triangle",
        "rootCause": "Counting Off-By-One — Counted the start, the middle and the end of the path as three turning points, but a smooth path has no turning point.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The prism shown is a gift box. It lies on one rectangular face, with a triangular end facing you. What shape is the front view?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324.697 298.588\" width=\"324.697\" height=\"298.588\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"142.283\" x2=\"264.697\" y2=\"169.049\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"142.283\" x2=\"209.848\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"142.283\" x2=\"60\" y2=\"211.823\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"264.697\" y1=\"169.049\" x2=\"209.848\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"264.697\" y1=\"169.049\" x2=\"169.697\" y2=\"238.588\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"209.848\" y1=\"60\" x2=\"114.848\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"211.823\" x2=\"169.697\" y2=\"238.588\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"211.823\" x2=\"114.848\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"169.697\" y1=\"238.588\" x2=\"114.848\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The front view of the gift box is a triangle",
        "correct": true,
        "feedback": "Correct. The end facing you is a triangular face, so the front view is a triangle."
      },
      {
        "text": "The front view of the gift box is a triangle with a rectangle beside it",
        "correct": false,
        "feedback": "Chose a triangle and a rectangle. Joined the end facing you to a long face beside it into one picture. From straight in front you see only the end, which is one triangle.",
        "misconceptionId": "G4-SOLIDCOUNT:r8-B"
      },
      {
        "text": "The front view of the gift box is a rectangle",
        "correct": false,
        "feedback": "Chose the rectangle. Counted the three rectangular faces against the two triangles and went with the larger group. The view depends on the face that faces you, and that face is a triangle.",
        "misconceptionId": "G4-SOLIDCOUNT:r8-C"
      },
      {
        "text": "The front view of the gift box is two triangles",
        "correct": false,
        "feedback": "Chose two triangles. Added the end facing you to the end at the back, as if both could be seen. The back end is hidden behind the front one, so you see one triangle.",
        "misconceptionId": "G4-VIEWNET:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the front view of a tent from the face that faces you.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r8-B",
        "description": "Chose The front view of the gift box is a triangle with a rectangle beside it",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Joined the end facing you to a long face beside it into one picture.",
        "remediation": "From straight in front you see only the end, which is one triangle."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r8-C",
        "description": "Chose The front view of the gift box is a rectangle",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the three rectangular faces against the two triangles and went with the larger group.",
        "remediation": "The view depends on the face that faces you, and that face is a triangle."
      },
      {
        "misconceptionId": "G4-VIEWNET:r8-D",
        "description": "Chose The front view of the gift box is two triangles",
        "rootCause": "View or Net of a Solid Misread — Added the end facing you to the end at the back, as if both could be seen.",
        "remediation": "The back end is hidden behind the front one, so you see one triangle."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A railway track has two rails, and wooden sleepers are laid across them. Which sentence is true?",
    "options": [
      {
        "text": "A rail and a sleeper laid across it never meet",
        "correct": false,
        "feedback": "Chose A rail and a sleeper laid across it never meet. Said a sleeper stays apart from the rail, but it lies across the rail and meets it at a square corner.",
        "misconceptionId": "G4-PARPERP:r9-A"
      },
      {
        "text": "Two roads that meet at a fork in the road never meet",
        "correct": false,
        "feedback": "Chose Two roads that meet at a fork in the road never meet. Treated two roads that run the same way near the junction as parallel, but they join and lean towards each other, so they meet.",
        "misconceptionId": "G4-PARPERP:r9-B"
      },
      {
        "text": "The two rails of the track never meet",
        "correct": true,
        "feedback": "Correct. The two rails run side by side and stay the same distance apart, so they never meet."
      },
      {
        "text": "Two sides of a triangular traffic island never meet",
        "correct": false,
        "feedback": "Chose Two sides of a triangular traffic island never meet. Thought the sides of a triangle sit apart, but any two sides of a triangle meet at a corner.",
        "misconceptionId": "G4-PARPERP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which two lines never meet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:r9-A",
        "description": "Chose A rail and a sleeper laid across it never meet",
        "rootCause": "Parallel and Perpendicular Lines Confused — Said a sleeper stays apart from the rail, but it lies across the rail and meets it at a square corner.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-PARPERP:r9-B",
        "description": "Chose Two roads that meet at a fork in the road never meet",
        "rootCause": "Parallel and Perpendicular Lines Confused — Treated two roads that run the same way near the junction as parallel, but they join and lean towards each other, so they meet.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      },
      {
        "misconceptionId": "G4-PARPERP:r9-D",
        "description": "Chose Two sides of a triangular traffic island never meet",
        "rootCause": "Parallel and Perpendicular Lines Confused — Thought the sides of a triangle sit apart, but any two sides of a triangle meet at a corner.",
        "remediation": "Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A notice board has two long edges of \\(90\\) centimetres and two short edges of \\(60\\) centimetres. Tape is stuck along all four edges. How long is the tape?",
    "options": [
      {
        "text": "\\(360\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(360\\) centimetres. Multiplied the longest edge by four, \\(90 × 4 = 360\\), as if all four edges were as long as the long ones.",
        "misconceptionId": "G4-SOLIDCOUNT:r10-A"
      },
      {
        "text": "\\(300\\) centimetres",
        "correct": true,
        "feedback": "Correct. The tape covers two long edges and two short edges: \\(90 + 60 = 150\\), then \\(150 + 150 = 300\\) centimetres."
      },
      {
        "text": "\\(180\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(180\\) centimetres. Counted the two long edges only, \\(90 + 90 = 180\\), and left both short edges without tape.",
        "misconceptionId": "G4-SOLIDCOUNT:r10-C"
      },
      {
        "text": "\\(150\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(150\\) centimetres. Added one long edge and one short edge, \\(90 + 60 = 150\\), which is only half of the way round.",
        "misconceptionId": "G4-SOLIDCOUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the distance all the way round a rectangle from its length and width.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r10-A",
        "description": "Chose \\(360\\) centimetres",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Multiplied the longest edge by four, \\(90 × 4 = 360\\), as if all four edges were as long as the long ones.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r10-C",
        "description": "Chose \\(180\\) centimetres",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the two long edges only, \\(90 + 90 = 180\\), and left both short edges without tape.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r10-D",
        "description": "Chose \\(150\\) centimetres",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added one long edge and one short edge, \\(90 + 60 = 150\\), which is only half of the way round.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A wooden ramp for toy cars has a triangle on each side. The sloping top, the flat bottom and the upright end of the ramp are all rectangles. Which solid is the ramp?",
    "options": [
      {
        "text": "The ramp is a cone.",
        "correct": false,
        "feedback": "Chose the cone. Followed the slope up to its high end and thought of the point of a cone, but a cone has a circle for its flat face and a curved side.",
        "misconceptionId": "G4-SOLIDCOUNT:r11-A"
      },
      {
        "text": "The ramp is a cuboid.",
        "correct": false,
        "feedback": "Chose the cuboid. Stood the ramp on a rectangle and saw a box, but a cuboid has no triangle at all and this ramp has two.",
        "misconceptionId": "G4-SHAPENAME:r11-B"
      },
      {
        "text": "The ramp is a cylinder.",
        "correct": false,
        "feedback": "Chose the cylinder. Matched the two matching sides to the two ends of a tin, but a cylinder has circles for ends and a curved side.",
        "misconceptionId": "G4-SHAPENAME:r11-C"
      },
      {
        "text": "The ramp is a triangular prism.",
        "correct": true,
        "feedback": "Correct. A triangle on each side with three rectangles between them make a triangular prism."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a triangular prism from its triangular ends.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r11-A",
        "description": "Chose The ramp is a cone.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Followed the slope up to its high end and thought of the point of a cone, but a cone has a circle for its flat face and a curved side.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r11-B",
        "description": "Chose The ramp is a cuboid.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Stood the ramp on a rectangle and saw a box, but a cuboid has no triangle at all and this ramp has two.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r11-C",
        "description": "Chose The ramp is a cylinder.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Matched the two matching sides to the two ends of a tin, but a cylinder has circles for ends and a curved side.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A bedsheet has a printed pattern of small squares in \\(16\\) rows. Each row has \\(12\\) squares. How many squares are printed on it?",
    "options": [
      {
        "text": "\\(192\\) squares",
        "correct": true,
        "feedback": "Correct. Rows × squares in a row is \\(16 × 12 = 192\\), so there are \\(192\\) squares."
      },
      {
        "text": "\\(28\\) squares",
        "correct": false,
        "feedback": "Chose \\(28\\) squares. Added \\(16 + 12 = 28\\) where the rows and the squares in a row should be multiplied.",
        "misconceptionId": "G4-SHAPENAME:r12-B"
      },
      {
        "text": "\\(52\\) squares",
        "correct": false,
        "feedback": "Chose \\(52\\) squares. Doubled \\(16 + 12 = 28\\) to get \\(56\\) and took away \\(4\\) for the corners counted twice, which counts only the squares round the edge and misses every square inside.",
        "misconceptionId": "G4-SOLIDCOUNT:r12-C"
      },
      {
        "text": "\\(180\\) squares",
        "correct": false,
        "feedback": "Chose \\(180\\) squares. Split \\(12\\) into \\(10\\) and \\(2\\) and found \\(16 × 10 = 160\\), but then took \\(2 × 10 = 20\\) for the second part instead of \\(16 × 2\\), so \\(160 + 20 = 180\\).",
        "misconceptionId": "G4-WRONGOP:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the tiles in rows and columns.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:r12-B",
        "description": "Chose \\(28\\) squares",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Added \\(16 + 12 = 28\\) where the rows and the squares in a row should be multiplied.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r12-C",
        "description": "Chose \\(52\\) squares",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Doubled \\(16 + 12 = 28\\) to get \\(56\\) and took away \\(4\\) for the corners counted twice, which counts only the squares round the edge and misses every square inside.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-WRONGOP:r12-D",
        "description": "Chose \\(180\\) squares",
        "rootCause": "Wrong Operation Substituted — Split \\(12\\) into \\(10\\) and \\(2\\) and found \\(16 × 10 = 160\\), but then took \\(2 × 10 = 20\\) for the second part instead of \\(16 × 2\\), so \\(160 + 20 = 180\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
  title: "Shapes, Perimeter and Area — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "2D shapes and triangles, parallel and perpendicular lines, 3D shapes, views and nets, perimeter, and area with mixed problems — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: 2D shapes and triangles, parallel and perpendicular lines, 3D shapes, views and nets, perimeter, and area with mixed problems. Write your working on paper before you choose. Some questions show a picture of a solid, a net or a stack of cubes, and the rest are described in words and by their side lengths. Lengths are in centimetres and metres, and areas in square centimetres and square metres, always written in full.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
