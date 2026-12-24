// Shapes, Perimeter and Area — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch09-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch9ShapesPerimeterAreaL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-9-shapes-perimeter-area";
const CHAPTER_NAME = "Shapes, Perimeter and Area";
const LEVEL = 3;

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
    "question": "A flag has four equal sides and four square corners. Meena says the flag is also a rectangle. Is she right, and why?",
    "options": [
      {
        "text": "No, because a rectangle must have two long sides and two short sides",
        "correct": false,
        "feedback": "Chose No, a rectangle needs two long and two short sides. Held that unequal sides are required, but a rectangle only needs four square corners and equal opposite sides.",
        "misconceptionId": "G4-SHAPENAME:w1-A"
      },
      {
        "text": "Yes, because any shape with four sides is a rectangle",
        "correct": false,
        "feedback": "Chose Yes, any four-sided shape. Counted four sides and stopped, but a rectangle also needs four square corners, so this reason would make a slanted shape with no square corners a rectangle.",
        "misconceptionId": "G4-PARPERP:w1-B"
      },
      {
        "text": "Yes, because a rectangle has four square corners and the flag has four square corners",
        "correct": true,
        "feedback": "Correct. A rectangle has four sides and four square corners, and this flag has both, so a square is a rectangle with four equal sides."
      },
      {
        "text": "No, because only a slanted shape with no square corners has four equal sides",
        "correct": false,
        "feedback": "Chose No, only a slanted shape has four equal sides. Gave four equal sides to the slanted shape alone, but the flag also has four equal sides with square corners.",
        "misconceptionId": "G4-SHAPENAME:w1-D"
      }
    ],
    "retryHint": "Ask what a rectangle needs, then check whether the flag has all of it.",
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:w1-A",
        "description": "Chose No, because a rectangle must have two long sides and two short sides",
        "rootCause": "Shape Named From Its Look, Not Its Properties — A rectangle needs two long and two short sides.",
        "remediation": "Held that unequal sides are required, but a rectangle only needs four square corners and equal opposite sides."
      },
      {
        "misconceptionId": "G4-PARPERP:w1-B",
        "description": "Chose Yes, because any shape with four sides is a rectangle",
        "rootCause": "Parallel and Perpendicular Lines Confused — Any four-sided shape.",
        "remediation": "Counted four sides and stopped, but a rectangle also needs four square corners, so this reason would make a slanted shape with no square corners a rectangle."
      },
      {
        "misconceptionId": "G4-SHAPENAME:w1-D",
        "description": "Chose No, because only a slanted shape with no square corners has four equal sides",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Only a slanted shape has four equal sides.",
        "remediation": "Gave four equal sides to the slanted shape alone, but the flag also has four equal sides with square corners."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A chocolate box is shaped like a triangular prism. Its two ends are triangles and its other three faces are rectangles. How many faces are in the net of the chocolate box?",
    "options": [
      {
        "text": "\\(3\\) faces in the net of the chocolate box",
        "correct": false,
        "feedback": "Chose \\(3\\) faces. Counted only the rectangles along the box and left out the two triangular ends. The ends are faces of the net too, so \\(2\\) more are added.",
        "misconceptionId": "G4-SHAPENAME:w2-A"
      },
      {
        "text": "\\(6\\) faces in the net of the chocolate box",
        "correct": false,
        "feedback": "Chose \\(6\\) faces. Counted the \\(6\\) corners of the prism and used that number for faces. A corner is a point, not a face, and the net has one piece for each face.",
        "misconceptionId": "G4-SOLIDCOUNT:w2-B"
      },
      {
        "text": "\\(9\\) faces in the net of the chocolate box",
        "correct": false,
        "feedback": "Chose \\(9\\) faces. Counted the \\(9\\) edges of the prism and used that number for faces. An edge is a line where two faces meet, and the net has one piece for each face.",
        "misconceptionId": "G4-SOLIDCOUNT:w2-C"
      },
      {
        "text": "\\(5\\) faces in the net of the chocolate box",
        "correct": true,
        "feedback": "Correct. The net has \\(2\\) triangles and \\(3\\) rectangles, so \\(2 + 3 = 5\\) faces."
      }
    ],
    "retryHint": "Count the triangles first, then the rectangles, and join the two counts.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:w2-A",
        "description": "Chose \\(3\\) faces in the net of the chocolate box",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Counted only the rectangles along the box and left out the two triangular ends.",
        "remediation": "The ends are faces of the net too, so \\(2\\) more are added."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w2-B",
        "description": "Chose \\(6\\) faces in the net of the chocolate box",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(6\\) corners of the prism and used that number for faces.",
        "remediation": "A corner is a point, not a face, and the net has one piece for each face."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w2-C",
        "description": "Chose \\(9\\) faces in the net of the chocolate box",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(9\\) edges of the prism and used that number for faces.",
        "remediation": "An edge is a line where two faces meet, and the net has one piece for each face."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A straight road crosses a railway track and meets it at a square corner. Which sentence is true?",
    "options": [
      {
        "text": "The road and the track are perpendicular",
        "correct": true,
        "feedback": "Correct. The road meets the track at a square corner, so the road and the track are perpendicular."
      },
      {
        "text": "The road and the track are parallel",
        "correct": false,
        "feedback": "Chose The road and the track are parallel. Used parallel for a road and a track that meet at a square corner. Two lines that meet like that are perpendicular.",
        "misconceptionId": "G4-PARPERP:w3-B"
      },
      {
        "text": "The two rails of the track are perpendicular",
        "correct": false,
        "feedback": "Chose The two rails of the track are perpendicular. Called the two rails perpendicular, but they run side by side and never meet. That makes them parallel.",
        "misconceptionId": "G4-PARPERP:w3-C"
      },
      {
        "text": "Two neighbouring sleepers laid across the track are perpendicular",
        "correct": false,
        "feedback": "Chose Two neighbouring sleepers laid across the track are perpendicular. Called two sleepers perpendicular because each one crosses the rails at a square corner. The two sleepers stay the same distance apart, so they are parallel to each other.",
        "misconceptionId": "G4-PARPERP:w3-D"
      }
    ],
    "retryHint": "For each pair, ask whether the lines meet at a square corner or stay the same distance apart.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:w3-B",
        "description": "Chose The road and the track are parallel",
        "rootCause": "Parallel and Perpendicular Lines Confused — Used parallel for a road and a track that meet at a square corner.",
        "remediation": "Two lines that meet like that are perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:w3-C",
        "description": "Chose The two rails of the track are perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Called the two rails perpendicular, but they run side by side and never meet.",
        "remediation": "That makes them parallel."
      },
      {
        "misconceptionId": "G4-PARPERP:w3-D",
        "description": "Chose Two neighbouring sleepers laid across the track are perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Called two sleepers perpendicular because each one crosses the rails at a square corner.",
        "remediation": "The two sleepers stay the same distance apart, so they are parallel to each other."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A rectangular park is \\(30\\) metres long and \\(20\\) metres wide. A fence all the way round it costs ₹ \\(40\\) for each metre. What is the cost of the fence?",
    "options": [
      {
        "text": "₹ \\(3\\),\\(200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\),\\(200\\). Added \\(30 + 30 + 20 = 80\\) for three sides and multiplied \\(80 × 40 = 3200\\), so one side was left unpriced.",
        "misconceptionId": "G4-PERIMSIDES:w4-A"
      },
      {
        "text": "₹ \\(4\\),\\(000\\)",
        "correct": true,
        "feedback": "Correct. \\(30 + 20 = 50\\), doubled is \\(100\\) metres of fence; then \\(100 × 40\\) = ₹ \\(4\\),\\(000\\)."
      },
      {
        "text": "₹ \\(140\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(140\\). Found \\(100\\) metres round, then added the rate, \\(100 + 40 = 140\\), instead of multiplying.",
        "misconceptionId": "G4-OPSWAP:w4-C"
      },
      {
        "text": "₹ \\(2\\),\\(000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\),\\(000\\). Multiplied \\(30 + 20 = 50\\) by \\(40 = 2000\\), which prices only two sides.",
        "misconceptionId": "G4-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "Find the length of fence all the way round first, then multiply by the cost for each metre.",
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMSIDES:w4-A",
        "description": "Chose ₹ \\(3\\),\\(200\\)",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added \\(30 + 30 + 20 = 80\\) for three sides and multiplied \\(80 × 40 = 3200\\), so one side was left unpriced.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-OPSWAP:w4-C",
        "description": "Chose ₹ \\(140\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(100\\) metres round, then added the rate, \\(100 + 40 = 140\\), instead of multiplying.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w4-D",
        "description": "Chose ₹ \\(2\\),\\(000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(30 + 20 = 50\\) by \\(40 = 2000\\), which prices only two sides.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A ball of wool on the kitchen shelf is a sphere. How can the ball of wool move?",
    "options": [
      {
        "text": "The ball of wool, a sphere, rolls on its curved face and slides on its flat face.",
        "correct": false,
        "feedback": "Chose \"rolls and slides\". Copied the answer for a tin, but a sphere has no flat face for the sliding part.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-A"
      },
      {
        "text": "The ball of wool, a sphere, slides and cannot roll.",
        "correct": false,
        "feedback": "Chose \"slides and cannot roll\". Matched the wool to a flat-faced block, but a sphere has no flat face to slide on.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-B"
      },
      {
        "text": "The ball of wool, a sphere, rolls and has no flat face to slide on.",
        "correct": true,
        "feedback": "Correct. A sphere has one curved face and no flat face, so it only rolls."
      },
      {
        "text": "The ball of wool, a sphere, neither rolls nor slides.",
        "correct": false,
        "feedback": "Chose \"neither\". Thought the wool is too soft to move, but any sphere rolls on its curved face.",
        "misconceptionId": "G4-SOLIDCOUNT:w5-D"
      }
    ],
    "retryHint": "Ask whether a sphere has any flat face, and what a curved face does on a table.",
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-A",
        "description": "Chose The ball of wool, a sphere, rolls on its curved face and slides on its flat face.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Copied the answer for a tin, but a sphere has no flat face for the sliding part.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-B",
        "description": "Chose The ball of wool, a sphere, slides and cannot roll.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Matched the wool to a flat-faced block, but a sphere has no flat face to slide on.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w5-D",
        "description": "Chose The ball of wool, a sphere, neither rolls nor slides.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Thought the wool is too soft to move, but any sphere rolls on its curved face.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A floor mat covers \\(2400\\) square centimetres. It is \\(60\\) centimetres long. How wide is the mat?",
    "options": [
      {
        "text": "\\(2460\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(2460\\) centimetres. Added \\(2400\\) and \\(60\\) to get \\(2460\\), instead of dividing the area by the length.",
        "misconceptionId": "G4-OPSWAP:w6-A"
      },
      {
        "text": "\\(48\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(48\\) centimetres. Divided \\(2400\\) by \\(50\\), rounding \\(60\\) down to \\(50\\), which makes the answer too large.",
        "misconceptionId": "G4-OTHER:w6-B"
      },
      {
        "text": "\\(2340\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(2340\\) centimetres. Subtracted \\(60\\) from \\(2400\\) to get \\(2340\\), instead of dividing the area by the length.",
        "misconceptionId": "G4-OPSWAP:w6-C"
      },
      {
        "text": "\\(40\\) centimetres",
        "correct": true,
        "feedback": "Correct. Area ÷ length is \\(2400 ÷ 60 = 40\\), so the mat is \\(40\\) centimetres wide."
      }
    ],
    "retryHint": "A missing side is the area divided by the side you know.",
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w6-A",
        "description": "Chose \\(2460\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Added \\(2400\\) and \\(60\\) to get \\(2460\\), instead of dividing the area by the length.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:w6-B",
        "description": "Chose \\(48\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided \\(2400\\) by \\(50\\), rounding \\(60\\) down to \\(50\\), which makes the answer too large.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:w6-C",
        "description": "Chose \\(2340\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(60\\) from \\(2400\\) to get \\(2340\\), instead of dividing the area by the length.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "The prism shown is a cake box at a bakery. How many corners does the cake box have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 304.621 343.697\" width=\"304.621\" height=\"343.697\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"107.5\" y1=\"215.47\" x2=\"244.621\" y2=\"248.927\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"107.5\" y1=\"215.47\" x2=\"176.06\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"107.5\" y1=\"215.47\" x2=\"60\" y2=\"250.24\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"244.621\" y1=\"248.927\" x2=\"176.06\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"244.621\" y1=\"248.927\" x2=\"197.121\" y2=\"283.697\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"176.06\" y1=\"60\" x2=\"128.56\" y2=\"94.77\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"250.24\" x2=\"197.121\" y2=\"283.697\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"250.24\" x2=\"128.56\" y2=\"94.77\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"197.121\" y1=\"283.697\" x2=\"128.56\" y2=\"94.77\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The cake box has \\(6\\) corners.",
        "correct": true,
        "feedback": "Correct. Each triangular end has \\(3\\) corners and there are two ends, so \\(3 + 3 = 6\\) corners."
      },
      {
        "text": "The cake box has \\(9\\) corners.",
        "correct": false,
        "feedback": "Chose \\(9\\). Counted the edges of the cake box as corners, and a triangular prism has \\(9\\) edges but \\(6\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:w7-B"
      },
      {
        "text": "The cake box has \\(3\\) corners.",
        "correct": false,
        "feedback": "Chose \\(3\\). Counted the \\(3\\) corners of the triangular front and never added the \\(3\\) at the back.",
        "misconceptionId": "G4-SOLIDCOUNT:w7-C"
      },
      {
        "text": "The cake box has \\(5\\) corners.",
        "correct": false,
        "feedback": "Chose \\(5\\). Counted the faces of the cake box in place of its corners, and a triangular prism has \\(5\\) faces but \\(6\\) corners.",
        "misconceptionId": "G4-SOLIDCOUNT:w7-D"
      }
    ],
    "retryHint": "Count the corners on one triangular end, then on the other end.",
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:w7-B",
        "description": "Chose The cake box has \\(9\\) corners.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the edges of the cake box as corners, and a triangular prism has \\(9\\) edges but \\(6\\) corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w7-C",
        "description": "Chose The cake box has \\(3\\) corners.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(3\\) corners of the triangular front and never added the \\(3\\) at the back.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:w7-D",
        "description": "Chose The cake box has \\(5\\) corners.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the faces of the cake box in place of its corners, and a triangular prism has \\(5\\) faces but \\(6\\) corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A rectangular plot has a distance round of \\(180\\) metres. It is \\(50\\) metres long. How wide is the plot?",
    "options": [
      {
        "text": "\\(80\\) metres",
        "correct": false,
        "feedback": "Chose \\(80\\) metres. Took away both lengths, \\(180 − 50 − 50 = 80\\), which is the two widths together, and did not halve it to get one width.",
        "misconceptionId": "G4-STOPPED:w8-A"
      },
      {
        "text": "\\(40\\) metres",
        "correct": true,
        "feedback": "Correct. Length plus width is \\(180 ÷ 2 = 90\\), so the width is \\(90 − 50 = 40\\) metres."
      },
      {
        "text": "\\(45\\) metres",
        "correct": false,
        "feedback": "Chose \\(45\\) metres. Divided the distance round by \\(4\\), \\(180 ÷ 4 = 45\\), as if the plot were a square and not a rectangle.",
        "misconceptionId": "G4-SHAPENAME:w8-C"
      },
      {
        "text": "\\(130\\) metres",
        "correct": false,
        "feedback": "Chose \\(130\\) metres. Subtracted the length once, \\(180 − 50 = 130\\), but that still holds the other length and both widths.",
        "misconceptionId": "G4-OTHER:w8-D"
      }
    ],
    "retryHint": "Halve the distance round to get a length plus a width, then take away the length.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w8-A",
        "description": "Chose \\(80\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away both lengths, \\(180 − 50 − 50 = 80\\), which is the two widths together, and did not halve it to get one width.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-SHAPENAME:w8-C",
        "description": "Chose \\(45\\) metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Divided the distance round by \\(4\\), \\(180 ÷ 4 = 45\\), as if the plot were a square and not a rectangle.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-OTHER:w8-D",
        "description": "Chose \\(130\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the length once, \\(180 − 50 = 130\\), but that still holds the other length and both widths.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "A rangoli has four equal sides, but its corners are not square corners. Ravi says it must be a square. Is Ravi right, and why?",
    "options": [
      {
        "text": "Yes, because a shape with four equal sides is always a square",
        "correct": false,
        "feedback": "Chose Yes, four equal sides always make a square. Counted the equal sides and stopped, but a square also needs square corners and this rangoli has none.",
        "misconceptionId": "G4-SHAPENAME:d1-A"
      },
      {
        "text": "No, because a square also needs four square corners",
        "correct": true,
        "feedback": "Correct. Four equal sides are not enough, because a square needs four square corners as well, which this rangoli lacks, so it is not a square."
      },
      {
        "text": "Yes, because it has four sides and four corners like a square",
        "correct": false,
        "feedback": "Chose Yes, four sides and four corners. Matched the number of sides and corners only, but many shapes have four of each without being squares.",
        "misconceptionId": "G4-SOLIDCOUNT:d1-C"
      },
      {
        "text": "No, because a square has two long sides and two short sides",
        "correct": false,
        "feedback": "Chose No, a square has two long and two short sides. Gave a square the sides of a rectangle, but a square has four equal sides.",
        "misconceptionId": "G4-SHAPENAME:d1-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d1-A",
        "description": "Chose Yes, because a shape with four equal sides is always a square",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Four equal sides always make a square.",
        "remediation": "Counted the equal sides and stopped, but a square also needs square corners and this rangoli has none."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d1-C",
        "description": "Chose Yes, because it has four sides and four corners like a square",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Four sides and four corners.",
        "remediation": "Matched the number of sides and corners only, but many shapes have four of each without being squares."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d1-D",
        "description": "Chose No, because a square has two long sides and two short sides",
        "rootCause": "Shape Named From Its Look, Not Its Properties — A square has two long and two short sides.",
        "remediation": "Gave a square the sides of a rectangle, but a square has four equal sides."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "The stack shown is built like steps. You look at it from the front. How many square faces do you see?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 249.904 285\" width=\"249.904\" height=\"285\" role=\"img\" aria-label=\"An isometric picture of unit cubes stacked on a base grid of 1 row by 4 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 4 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: the only row: 3, 3, 2, 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An isometric picture of unit cubes stacked on a base grid of 1 row by 4 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 4 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: the only row: 3, 3, 2, 1.</title>\n<polygon class=\"face-front\" points=\"60,165 85.981,180 85.981,150 60,135\" fill=\"#b7bbc0\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,180 111.962,195 111.962,165 85.981,150\" fill=\"#b7bbc0\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,135 85.981,150 85.981,120 60,105\" fill=\"#b7bbc0\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,195 137.942,210 137.942,180 111.962,165\" fill=\"#b7bbc0\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,150 111.962,165 111.962,135 85.981,120\" fill=\"#b7bbc0\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"85.981,60 111.962,75 85.981,90 60,75\" fill=\"#e4e5e7\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,105 85.981,120 85.981,90 60,75\" fill=\"#b7bbc0\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"163.923,165 189.904,180 163.923,195 137.942,180\" fill=\"#e4e5e7\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"137.942,210 163.923,225 163.923,195 137.942,180\" fill=\"#b7bbc0\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"189.904,210 163.923,225 163.923,195 189.904,180\" fill=\"#838a93\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"137.942,120 163.923,135 137.942,150 111.962,135\" fill=\"#e4e5e7\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,165 137.942,180 137.942,150 111.962,135\" fill=\"#b7bbc0\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,165 137.942,180 137.942,150 163.923,135\" fill=\"#838a93\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,75 137.942,90 111.962,105 85.981,90\" fill=\"#e4e5e7\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,120 111.962,135 111.962,105 85.981,90\" fill=\"#b7bbc0\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"137.942,120 111.962,135 111.962,105 137.942,90\" fill=\"#838a93\" stroke=\"#1d2a3a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(9\\) squares in the view",
        "correct": true,
        "feedback": "Correct. Each row shows one front face for each cube: \\(4 + 3 + 2 = 9\\) squares in the view."
      },
      {
        "text": "\\(12\\) squares in the view",
        "correct": false,
        "feedback": "Chose \\(12\\) squares. Multiplied the longest row by the three rows, \\(4 × 3 = 12\\), as if the steps were a full wall. The upper rows are shorter, so squares are missing.",
        "misconceptionId": "G4-SHAPENAME:d2-B"
      },
      {
        "text": "\\(3\\) squares in the view",
        "correct": false,
        "feedback": "Chose \\(3\\) squares. Counted the rows of the steps instead of the squares. Each row shows more than one square.",
        "misconceptionId": "G4-SHAPENAME:d2-C"
      },
      {
        "text": "\\(4\\) squares in the view",
        "correct": false,
        "feedback": "Chose \\(4\\) squares. Counted only the bottom row, which is the longest row. The two rows above also show their front faces.",
        "misconceptionId": "G4-INCOMPLETE:d2-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d2-B",
        "description": "Chose \\(12\\) squares in the view",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Multiplied the longest row by the three rows, \\(4 × 3 = 12\\), as if the steps were a full wall.",
        "remediation": "The upper rows are shorter, so squares are missing."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d2-C",
        "description": "Chose \\(3\\) squares in the view",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Counted the rows of the steps instead of the squares.",
        "remediation": "Each row shows more than one square."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d2-D",
        "description": "Chose \\(4\\) squares in the view",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the bottom row, which is the longest row.",
        "remediation": "The two rows above also show their front faces."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A flat shape on a notebook page has four sides. All four sides are equal and all four corners are square. Which sentence about the shape is true?",
    "options": [
      {
        "text": "It is a four-sided shape with equal sides that is not a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "correct": false,
        "feedback": "Chose It is a four-sided shape with equal sides that is not a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular. Stopped at the equal sides and ruled out a square. The four square corners also make it a square, so it is a square.",
        "misconceptionId": "G4-SHAPENAME:d3-A"
      },
      {
        "text": "It is a rectangle that is not a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "correct": false,
        "feedback": "Chose It is a rectangle that is not a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular. Named the shape from its four square corners and ignored its equal sides. All four sides are equal, so it is a square.",
        "misconceptionId": "G4-PARPERP:d3-B"
      },
      {
        "text": "It is a square, so neighbouring sides are parallel and opposite sides are perpendicular",
        "correct": false,
        "feedback": "Chose It is a square, so neighbouring sides are parallel and opposite sides are perpendicular. Swapped the two words, so the sides that meet at square corners were called parallel. Neighbouring sides are perpendicular and opposite sides are parallel.",
        "misconceptionId": "G4-PARPERP:d3-C"
      },
      {
        "text": "It is a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "correct": true,
        "feedback": "Correct. Four equal sides and four square corners make a square. Its opposite sides are parallel, giving \\(2\\) pairs, and neighbouring sides meet at square corners, so they are perpendicular."
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d3-A",
        "description": "Chose It is a four-sided shape with equal sides that is not a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Stopped at the equal sides and ruled out a square.",
        "remediation": "The four square corners also make it a square, so it is a square."
      },
      {
        "misconceptionId": "G4-PARPERP:d3-B",
        "description": "Chose It is a rectangle that is not a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Named the shape from its four square corners and ignored its equal sides.",
        "remediation": "All four sides are equal, so it is a square."
      },
      {
        "misconceptionId": "G4-PARPERP:d3-C",
        "description": "Chose It is a square, so neighbouring sides are parallel and opposite sides are perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Swapped the two words, so the sides that meet at square corners were called parallel.",
        "remediation": "Neighbouring sides are perpendicular and opposite sides are parallel."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A home garden is \\(28\\) metres long and \\(19\\) metres wide. A fence is put all the way round it at ₹ \\(35\\) for each metre. How much does the fence cost?",
    "options": [
      {
        "text": "₹ \\(1\\),\\(645\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\),\\(645\\). Multiplied \\(28 + 19 = 47\\) by \\(35 = 1645\\), which prices only two sides of the garden.",
        "misconceptionId": "G4-INCOMPLETE:d4-A"
      },
      {
        "text": "₹ \\(2\\),\\(625\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\),\\(625\\). Added \\(28 + 28 + 19 = 75\\) and multiplied by \\(35 = 2625\\), so one short side was not priced.",
        "misconceptionId": "G4-OTHER:d4-B"
      },
      {
        "text": "₹ \\(3\\),\\(290\\)",
        "correct": true,
        "feedback": "Correct. \\(28 + 19 = 47\\), doubled is \\(94\\) metres of fence; then \\(94 × 35\\) = ₹ \\(3\\),\\(290\\)."
      },
      {
        "text": "₹ \\(129\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(129\\). Found \\(94\\) metres round, then added the rate, \\(94 + 35 = 129\\), instead of multiplying the length by the rate.",
        "misconceptionId": "G4-OPSWAP:d4-D"
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "In Chapter 12 several measures are combined in one problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d4-A",
        "description": "Chose ₹ \\(1\\),\\(645\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(28 + 19 = 47\\) by \\(35 = 1645\\), which prices only two sides of the garden.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d4-B",
        "description": "Chose ₹ \\(2\\),\\(625\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(28 + 28 + 19 = 75\\) and multiplied by \\(35 = 2625\\), so one short side was not priced.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:d4-D",
        "description": "Chose ₹ \\(129\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(94\\) metres round, then added the rate, \\(94 + 35 = 129\\), instead of multiplying the length by the rate.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A toy box holds two cube blocks and one triangular prism block. How many faces and corners do the three blocks have in all?",
    "options": [
      {
        "text": "The three blocks have \\(40\\) faces and corners in all.",
        "correct": false,
        "feedback": "Chose \\(40\\). Gave the prism \\(6\\) faces like a cube, so \\(3 × 6 = 18\\) faces, and added the \\(22\\) corners, but a prism has \\(5\\) faces.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-A"
      },
      {
        "text": "The three blocks have \\(28\\) faces and corners in all.",
        "correct": false,
        "feedback": "Chose \\(28\\). Added the faces and corners of the two cubes, \\(12 + 16\\), and left the prism block out.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-B"
      },
      {
        "text": "The three blocks have \\(39\\) faces and corners in all.",
        "correct": true,
        "feedback": "Correct. Faces are \\(2 × 6 + 5 = 17\\) and corners are \\(2 × 8 + 6 = 22\\), so \\(17 + 22 = 39\\)."
      },
      {
        "text": "The three blocks have \\(17\\) faces and corners in all.",
        "correct": false,
        "feedback": "Chose \\(17\\). Added the faces of the three blocks, \\(12 + 5\\), and stopped without adding any corners.",
        "misconceptionId": "G4-SOLIDCOUNT:d5-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-A",
        "description": "Chose The three blocks have \\(40\\) faces and corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Gave the prism \\(6\\) faces like a cube, so \\(3 × 6 = 18\\) faces, and added the \\(22\\) corners, but a prism has \\(5\\) faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-B",
        "description": "Chose The three blocks have \\(28\\) faces and corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the faces and corners of the two cubes, \\(12 + 16\\), and left the prism block out.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d5-D",
        "description": "Chose The three blocks have \\(17\\) faces and corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Added the faces of the three blocks, \\(12 + 5\\), and stopped without adding any corners.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A village plot covers \\(2400\\) square metres and is \\(40\\) metres long. A fence goes round all four sides at ₹ \\(60\\) for each metre. What does the fence cost?",
    "options": [
      {
        "text": "₹ \\(12\\),\\(000\\)",
        "correct": true,
        "feedback": "Correct. Width is \\(2400 ÷ 40 = 60\\) metres, the distance round is \\(40 + 60 = 100\\) doubled, which is \\(200\\) metres, and \\(200 × 60 = 12\\),\\(000\\) rupees."
      },
      {
        "text": "₹ \\(1\\),\\(44\\),\\(000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\),\\(44\\),\\(000\\). Multiplied the area by the rate, \\(2400 × 60 = 1\\),\\(44\\),\\(000\\), but the fence is paid for by the metre round the plot and not by the square metre.",
        "misconceptionId": "G4-PERIMAREA:d6-B"
      },
      {
        "text": "₹ \\(6\\),\\(000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(6\\),\\(000\\). Added only the length and the width, \\(40 + 60 = 100\\), and multiplied by \\(60\\) so the other two sides were left unpaid.",
        "misconceptionId": "G4-PERIMSIDES:d6-C"
      },
      {
        "text": "₹ \\(9\\),\\(600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(9\\),\\(600\\). Added three sides, \\(40 + 60 + 60 = 160\\), and left one length unfenced before multiplying by \\(60\\).",
        "misconceptionId": "G4-PERIMSIDES:d6-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "In Chapter 12 several measures are combined in one problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMAREA:d6-B",
        "description": "Chose ₹ \\(1\\),\\(44\\),\\(000\\)",
        "rootCause": "Perimeter and Area Confused — Multiplied the area by the rate, \\(2400 × 60 = 1\\),\\(44\\),\\(000\\), but the fence is paid for by the metre round the plot and not by the square metre.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:d6-C",
        "description": "Chose ₹ \\(6\\),\\(000\\)",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added only the length and the width, \\(40 + 60 = 100\\), and multiplied by \\(60\\) so the other two sides were left unpaid.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:d6-D",
        "description": "Chose ₹ \\(9\\),\\(600\\)",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added three sides, \\(40 + 60 + 60 = 160\\), and left one length unfenced before multiplying by \\(60\\).",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A model road sign is an isosceles triangle. Two of its sides are \\(14\\) centimetres and \\(6\\) centimetres, and the two equal sides are the longer ones. What is its perimeter?",
    "options": [
      {
        "text": "\\(20\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(20\\) centimetres. Added the two sides given, \\(14 + 6\\), and left out the second equal side.",
        "misconceptionId": "G4-INCOMPLETE:d7-A"
      },
      {
        "text": "\\(34\\) centimetres",
        "correct": true,
        "feedback": "Correct. The equal sides are both \\(14\\) centimetres, so the perimeter is \\(14 + 14 + 6 = 34\\) centimetres."
      },
      {
        "text": "\\(26\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(26\\) centimetres. Took the \\(6\\) centimetre side as the equal pair and added \\(6 + 6 + 14\\), but the stem says the equal sides are the longer ones.",
        "misconceptionId": "G4-SHAPENAME:d7-C"
      },
      {
        "text": "\\(28\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(28\\) centimetres. Added the two equal sides, \\(14 + 14\\), and left out the \\(6\\) centimetre side.",
        "misconceptionId": "G4-SHAPENAME:d7-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d7-A",
        "description": "Chose \\(20\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the two sides given, \\(14 + 6\\), and left out the second equal side.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d7-C",
        "description": "Chose \\(26\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Took the \\(6\\) centimetre side as the equal pair and added \\(6 + 6 + 14\\), but the stem says the equal sides are the longer ones.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d7-D",
        "description": "Chose \\(28\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Added the two equal sides, \\(14 + 14\\), and left out the \\(6\\) centimetre side.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A tiffin box is a cuboid with \\(2\\) square faces and \\(4\\) rectangle faces. A child has already cut \\(3\\) rectangle pieces and \\(1\\) square piece for its net. How many more pieces must she cut?",
    "options": [
      {
        "text": "\\(2\\) squares more in the net",
        "correct": false,
        "feedback": "Chose \\(2\\) squares. Subtracted \\(4\\) from \\(6\\) to get \\(2\\) pieces and called both pieces squares. The squares needed are only \\(1\\), so the other piece is a rectangle.",
        "misconceptionId": "G4-SHAPENAME:d8-A"
      },
      {
        "text": "\\(1\\) square and \\(3\\) rectangles more in the net",
        "correct": false,
        "feedback": "Chose \\(1\\) square and \\(3\\) rectangles. Subtracted her \\(1\\) cut square from the \\(4\\) rectangles needed, \\(4 − 1 = 3\\). The cut square is not a rectangle piece, so \\(4 − 3 = 1\\) rectangle is left.",
        "misconceptionId": "G4-SHAPENAME:d8-B"
      },
      {
        "text": "\\(2\\) squares and \\(1\\) rectangle more in the net",
        "correct": false,
        "feedback": "Chose \\(2\\) squares and \\(1\\) rectangle. Ignored the square she had already cut and kept the full \\(2\\) squares. Subtracting the cut square leaves \\(1\\).",
        "misconceptionId": "G4-SHAPENAME:d8-C"
      },
      {
        "text": "\\(1\\) square and \\(1\\) rectangle more in the net",
        "correct": true,
        "feedback": "Correct. Squares needed: \\(2 − 1 = 1\\). Rectangles needed: \\(4 − 3 = 1\\). So she cuts \\(1\\) square and \\(1\\) rectangle."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d8-A",
        "description": "Chose \\(2\\) squares more in the net",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Subtracted \\(4\\) from \\(6\\) to get \\(2\\) pieces and called both pieces squares.",
        "remediation": "The squares needed are only \\(1\\), so the other piece is a rectangle."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d8-B",
        "description": "Chose \\(1\\) square and \\(3\\) rectangles more in the net",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Subtracted her \\(1\\) cut square from the \\(4\\) rectangles needed, \\(4 − 1 = 3\\).",
        "remediation": "The cut square is not a rectangle piece, so \\(4 − 3 = 1\\) rectangle is left."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d8-C",
        "description": "Chose \\(2\\) squares and \\(1\\) rectangle more in the net",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Ignored the square she had already cut and kept the full \\(2\\) squares.",
        "remediation": "Subtracting the cut square leaves \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A window grille frame is a square. Mina says that the sides of a square are only parallel and never perpendicular. Is Mina right, and why?",
    "options": [
      {
        "text": "Yes, because all four sides of a square are equal, so every pair stays the same distance apart",
        "correct": false,
        "feedback": "Chose Yes, because all four sides of a square are equal, so every pair stays the same distance apart. Took equal length to mean parallel for every pair. Neighbouring sides meet at square corners, so they are perpendicular.",
        "misconceptionId": "G4-PARPERP:d9-A"
      },
      {
        "text": "Yes, because a square has \\(2\\) pairs of parallel sides, so none of its sides can meet at a square corner",
        "correct": false,
        "feedback": "Chose Yes, because a square has \\(2\\) pairs of parallel sides, so none of its sides can meet at a square corner. Assumed that having parallel sides rules out square corners. A square has both, so the claim is wrong.",
        "misconceptionId": "G4-PARPERP:d9-B"
      },
      {
        "text": "No, because a square has no parallel sides at all, only sides that meet at square corners",
        "correct": false,
        "feedback": "Chose No, because a square has no parallel sides at all, only sides that meet at square corners. Rejected the claim for the wrong reason by dropping the parallel sides. Opposite sides never meet, so a square does have parallel sides.",
        "misconceptionId": "G4-PARPERP:d9-C"
      },
      {
        "text": "No, because a square has \\(2\\) pairs of parallel sides and its neighbouring sides meet at square corners",
        "correct": true,
        "feedback": "Correct. Opposite sides are parallel, which gives \\(2\\) pairs, and neighbouring sides meet at square corners, so they are perpendicular. Mina is wrong."
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d9-A",
        "description": "Chose Yes, because all four sides of a square are equal, so every pair stays the same distance apart",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took equal length to mean parallel for every pair.",
        "remediation": "Neighbouring sides meet at square corners, so they are perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:d9-B",
        "description": "Chose Yes, because a square has \\(2\\) pairs of parallel sides, so none of its sides can meet at a square corner",
        "rootCause": "Parallel and Perpendicular Lines Confused — Assumed that having parallel sides rules out square corners.",
        "remediation": "A square has both, so the claim is wrong."
      },
      {
        "misconceptionId": "G4-PARPERP:d9-C",
        "description": "Chose No, because a square has no parallel sides at all, only sides that meet at square corners",
        "rootCause": "Parallel and Perpendicular Lines Confused — Rejected the claim for the wrong reason by dropping the parallel sides.",
        "remediation": "Opposite sides never meet, so a square does have parallel sides."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A village field has five sides. Four of the sides are \\(14\\) metres, \\(17\\) metres, \\(15\\) metres and \\(17\\) metres. The distance all the way round the field is \\(91\\) metres. A wall along the fifth side costs ₹ \\(80\\) for each metre. What does the wall on the fifth side cost?",
    "options": [
      {
        "text": "₹ \\(2\\),\\(560\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\),\\(560\\). Subtracted \\(91 − 63\\) column by column without borrowing, \\(9 − 6 = 3\\) and \\(3 − 1 = 2\\), so the side came out as \\(32\\) metres, and then multiplied \\(32 × 80 = 2560\\).",
        "misconceptionId": "G4-INCOMPLETE:d10-A"
      },
      {
        "text": "₹ \\(5\\),\\(040\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\),\\(040\\). Multiplied the four known sides, \\(63 × 80 = 5040\\), which prices those sides and not the fifth.",
        "misconceptionId": "G4-OTHER:d10-B"
      },
      {
        "text": "₹ \\(2\\),\\(240\\)",
        "correct": true,
        "feedback": "Correct. The four sides add to \\(14 + 17 + 15 + 17 = 63\\). The fifth side is \\(91 − 63 = 28\\) metres, and \\(28 × 80\\) = ₹ \\(2\\),\\(240\\)."
      },
      {
        "text": "₹ \\(7\\),\\(280\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(7\\),\\(280\\). Multiplied the whole distance round, \\(91 × 80 = 7280\\), which prices all five sides instead of the fifth only.",
        "misconceptionId": "G4-INCOMPLETE:d10-D"
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d10-A",
        "description": "Chose ₹ \\(2\\),\\(560\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(91 − 63\\) column by column without borrowing, \\(9 − 6 = 3\\) and \\(3 − 1 = 2\\), so the side came out as \\(32\\) metres, and then multiplied \\(32 × 80 = 2560\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d10-B",
        "description": "Chose ₹ \\(5\\),\\(040\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the four known sides, \\(63 × 80 = 5040\\), which prices those sides and not the fifth.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d10-D",
        "description": "Chose ₹ \\(7\\),\\(280\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the whole distance round, \\(91 × 80 = 7280\\), which prices all five sides instead of the fifth only.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "Ravi has a cube-shaped eraser and a cuboid pencil box in his school bag. He says that a cube and a cuboid have the same number of faces, edges and corners. Is Ravi right, and why?",
    "options": [
      {
        "text": "Yes, because both have \\(6\\) faces, \\(12\\) edges and \\(8\\) corners.",
        "correct": true,
        "feedback": "Correct. A cube has \\(6\\) faces, \\(12\\) edges and \\(8\\) corners, and a cuboid has the same \\(6\\), \\(12\\) and \\(8\\)."
      },
      {
        "text": "No, because a cuboid has rectangle faces and a cube has square faces, so the counts must differ.",
        "correct": false,
        "feedback": "Chose \"No, the face shapes differ\". Compared the shapes of the faces instead of counting them, but square or rectangle faces do not change how many faces there are.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-B"
      },
      {
        "text": "Yes, because every face of both solids is a square.",
        "correct": false,
        "feedback": "Chose \"Yes, all squares\". Reached the right verdict from a false reason, because a cuboid has rectangle faces and only a cube has all squares.",
        "misconceptionId": "G4-SHAPENAME:d11-C"
      },
      {
        "text": "No, because a cube has \\(12\\) edges but a cuboid has only \\(8\\), one for each corner.",
        "correct": false,
        "feedback": "Chose \"No, a cuboid has only \\(8\\) edges\". Counted the \\(8\\) corners and called them edges, but a cuboid has \\(12\\) edges.",
        "misconceptionId": "G4-SOLIDCOUNT:d11-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-B",
        "description": "Chose No, because a cuboid has rectangle faces and a cube has square faces, so the counts must differ.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — The face shapes differ\".",
        "remediation": "Compared the shapes of the faces instead of counting them, but square or rectangle faces do not change how many faces there are."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d11-C",
        "description": "Chose Yes, because every face of both solids is a square.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — All squares\".",
        "remediation": "Reached the right verdict from a false reason, because a cuboid has rectangle faces and only a cube has all squares."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d11-D",
        "description": "Chose No, because a cube has \\(12\\) edges but a cuboid has only \\(8\\), one for each corner.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — A cuboid has only \\(8\\) edges\".",
        "remediation": "Counted the \\(8\\) corners and called them edges, but a cuboid has \\(12\\) edges."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A school playground is \\(60\\) metres long and \\(45\\) metres wide. A child runs once all the way round it. Which pair gives the distance round and the area?",
    "options": [
      {
        "text": "The distance round is \\(2700\\) metres and the area is \\(210\\) square metres",
        "correct": false,
        "feedback": "Chose The distance round is \\(2700\\) metres and the area is \\(210\\) square metres. Multiplied for the distance and added for the area, so the distance round and the area were swapped.",
        "misconceptionId": "G4-SHAPENAME:d12-A"
      },
      {
        "text": "The distance round is \\(210\\) metres and the area is \\(2700\\) square metres",
        "correct": true,
        "feedback": "Correct. Distance round is \\(60 + 45 = 105\\) doubled, which is \\(210\\) metres, and area is \\(60 × 45 = 2700\\) square metres."
      },
      {
        "text": "The distance round is \\(105\\) metres and the area is \\(2700\\) square metres",
        "correct": false,
        "feedback": "Chose The distance round is \\(105\\) metres and the area is \\(2700\\) square metres. Added only the length and the width, \\(60 + 45 = 105\\), for the distance round and left out the other two sides.",
        "misconceptionId": "G4-PERIMSIDES:d12-C"
      },
      {
        "text": "The distance round is \\(210\\) metres and the area is \\(105\\) square metres",
        "correct": false,
        "feedback": "Chose The distance round is \\(210\\) metres and the area is \\(105\\) square metres. Added the length and the width, \\(60 + 45 = 105\\), for the area, instead of multiplying them.",
        "misconceptionId": "G4-OPSWAP:d12-D"
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d12-A",
        "description": "Chose The distance round is \\(2700\\) metres and the area is \\(210\\) square metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Multiplied for the distance and added for the area, so the distance round and the area were swapped.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:d12-C",
        "description": "Chose The distance round is \\(105\\) metres and the area is \\(2700\\) square metres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added only the length and the width, \\(60 + 45 = 105\\), for the distance round and left out the other two sides.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-OPSWAP:d12-D",
        "description": "Chose The distance round is \\(210\\) metres and the area is \\(105\\) square metres",
        "rootCause": "Wrong Operation Substituted — Added the length and the width, \\(60 + 45 = 105\\), for the area, instead of multiplying them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "Meena has a set-square with sides of \\(8\\) centimetres, \\(8\\) centimetres and \\(13\\) centimetres. She says, \"It is equilateral, so the perimeter is \\(8 × 3 = 24\\) centimetres.\" What are the true type and perimeter?",
    "options": [
      {
        "text": "Scalene, with a perimeter of \\(29\\) centimetres",
        "correct": false,
        "feedback": "Chose scalene with \\(29\\) centimetres. Added the three sides correctly but swapped the names, calling a triangle with two equal sides scalene.",
        "misconceptionId": "G4-PERIMSIDES:d13-A"
      },
      {
        "text": "Isosceles, with a perimeter of \\(21\\) centimetres",
        "correct": false,
        "feedback": "Chose isosceles with \\(21\\) centimetres. Named the type correctly but added only \\(8 + 13\\) and left out the second \\(8\\) centimetre side.",
        "misconceptionId": "G4-INCOMPLETE:d13-B"
      },
      {
        "text": "Isosceles, with a perimeter of \\(29\\) centimetres",
        "correct": true,
        "feedback": "Correct. Two sides are \\(8\\) centimetres and one is \\(13\\), so it is isosceles, and \\(8 + 8 + 13 = 29\\) centimetres."
      },
      {
        "text": "Equilateral, with a perimeter of \\(24\\) centimetres",
        "correct": false,
        "feedback": "Chose equilateral with \\(24\\) centimetres. Trusted Meena's working, \\(8 × 3\\), without checking that the third side is \\(13\\) centimetres.",
        "misconceptionId": "G4-INCOMPLETE:d13-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERIMSIDES:d13-A",
        "description": "Chose Scalene, with a perimeter of \\(29\\) centimetres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Added the three sides correctly but swapped the names, calling a triangle with two equal sides scalene.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d13-B",
        "description": "Chose Isosceles, with a perimeter of \\(21\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named the type correctly but added only \\(8 + 13\\) and left out the second \\(8\\) centimetre side.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d13-D",
        "description": "Chose Equilateral, with a perimeter of \\(24\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Trusted Meena's working, \\(8 × 3\\), without checking that the third side is \\(13\\) centimetres.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A child has \\(9\\) equal squares. She uses \\(2\\) of them for a card and joins all the squares that are left edge to edge. She says the joined squares fold into one die with none left over. Is she right, and why?",
    "options": [
      {
        "text": "Yes, because she has \\(9\\) squares and a die needs only \\(6\\)",
        "correct": false,
        "feedback": "Chose yes. Compared the whole \\(9\\) squares with the \\(6\\) faces and forgot the \\(2\\) squares used for the card. Only \\(9 − 2 = 7\\) squares are left, which is one too many.",
        "misconceptionId": "G4-SOLIDCOUNT:d14-A"
      },
      {
        "text": "No, a die has \\(6\\) faces, so its net has \\(6\\) squares, not \\(7\\)",
        "correct": true,
        "feedback": "Correct. The squares left are \\(9 − 2 = 7\\), and a die has \\(6\\) faces, so its net has \\(6\\) squares. One square would be left over."
      },
      {
        "text": "No, a die has \\(8\\) corners, so its net needs \\(8\\) squares",
        "correct": false,
        "feedback": "Chose the corners. Counted the \\(8\\) corners of the die and used that as the number of faces. A face is a flat side, and a die has \\(6\\) of them.",
        "misconceptionId": "G4-SOLIDCOUNT:d14-C"
      },
      {
        "text": "No, a die has \\(12\\) edges, so its net needs \\(12\\) squares",
        "correct": false,
        "feedback": "Chose the edges. Counted the \\(12\\) edges of the die and used that as the number of faces. Each square of the net is a face, so the net has \\(6\\) squares.",
        "misconceptionId": "G4-SOLIDCOUNT:d14-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d14-A",
        "description": "Chose Yes, because she has \\(9\\) squares and a die needs only \\(6\\)",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Compared the whole \\(9\\) squares with the \\(6\\) faces and forgot the \\(2\\) squares used for the card.",
        "remediation": "Only \\(9 − 2 = 7\\) squares are left, which is one too many."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d14-C",
        "description": "Chose No, a die has \\(8\\) corners, so its net needs \\(8\\) squares",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(8\\) corners of the die and used that as the number of faces.",
        "remediation": "A face is a flat side, and a die has \\(6\\) of them."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d14-D",
        "description": "Chose No, a die has \\(12\\) edges, so its net needs \\(12\\) squares",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted the \\(12\\) edges of the die and used that as the number of faces.",
        "remediation": "Each square of the net is a face, so the net has \\(6\\) squares."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Aman looked at a ruler. He said: The two long edges meet at a square corner, so they are perpendicular. A short end and a long edge stay the same distance apart, so they are parallel. What did Aman get wrong?",
    "options": [
      {
        "text": "He swapped the two words both times: the long edges are parallel and a short end meets a long edge at a square corner",
        "correct": true,
        "feedback": "Correct. The long edges stay the same distance apart, so they are parallel. A short end meets a long edge at a square corner, so those two are perpendicular. Both sentences swap the words."
      },
      {
        "text": "Only his first sentence is wrong, because a short end and a long edge are parallel as he said",
        "correct": false,
        "feedback": "Chose Only his first sentence is wrong, because a short end and a long edge are parallel as he said. Corrected the long edges but kept his second sentence. A short end meets a long edge at a square corner, so that sentence is wrong too.",
        "misconceptionId": "G4-SOLIDCOUNT:d15-B"
      },
      {
        "text": "Only his second sentence is wrong, because the two long edges are perpendicular as he said",
        "correct": false,
        "feedback": "Chose Only his second sentence is wrong, because the two long edges are perpendicular as he said. Corrected the short end but kept his first sentence. The long edges never meet, so that sentence is wrong too.",
        "misconceptionId": "G4-PARPERP:d15-C"
      },
      {
        "text": "Nothing is wrong, because every pair of edges on a ruler meets at a corner of the ruler",
        "correct": false,
        "feedback": "Chose Nothing is wrong, because every pair of edges on a ruler meets at a corner of the ruler. Accepted Aman because edges touch at the ends of the ruler. The two long edges never touch, so they are parallel.",
        "misconceptionId": "G4-SOLIDCOUNT:d15-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d15-B",
        "description": "Chose Only his first sentence is wrong, because a short end and a long edge are parallel as he said",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Corrected the long edges but kept his second sentence.",
        "remediation": "A short end meets a long edge at a square corner, so that sentence is wrong too."
      },
      {
        "misconceptionId": "G4-PARPERP:d15-C",
        "description": "Chose Only his second sentence is wrong, because the two long edges are perpendicular as he said",
        "rootCause": "Parallel and Perpendicular Lines Confused — Corrected the short end but kept his first sentence.",
        "remediation": "The long edges never meet, so that sentence is wrong too."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d15-D",
        "description": "Chose Nothing is wrong, because every pair of edges on a ruler meets at a corner of the ruler",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Accepted Aman because edges touch at the ends of the ruler.",
        "remediation": "The two long edges never touch, so they are parallel."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A jogging track goes round a rectangular lawn that is \\(24\\) metres long and \\(17\\) metres wide. Ravi jogs \\(2\\) times all the way round the edge of the lawn and then walks one more length of \\(24\\) metres. How far does he go in all?",
    "options": [
      {
        "text": "\\(246\\) metres",
        "correct": false,
        "feedback": "Chose \\(246\\) metres. Counted the extra length as a third round, \\(82 × 3 = 246\\).",
        "misconceptionId": "G4-COUNT:d16-A"
      },
      {
        "text": "\\(164\\) metres",
        "correct": false,
        "feedback": "Chose \\(164\\) metres. Found one round of \\(82\\) and doubled it to \\(164\\), but the extra length of \\(24\\) was not added.",
        "misconceptionId": "G4-OTHER:d16-B"
      },
      {
        "text": "\\(106\\) metres",
        "correct": false,
        "feedback": "Chose \\(106\\) metres. Counted a round as only \\(24 + 17 = 41\\), so two rounds came to \\(82\\), and then added \\(24\\).",
        "misconceptionId": "G4-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(188\\) metres",
        "correct": true,
        "feedback": "Correct. One round: \\(24 + 17 = 41\\), doubled is \\(82\\). Two rounds: \\(82 × 2 = 164\\). Then \\(164 + 24 = 188\\) metres."
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d16-A",
        "description": "Chose \\(246\\) metres",
        "rootCause": "Counting Off-By-One — Counted the extra length as a third round, \\(82 × 3 = 246\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-OTHER:d16-B",
        "description": "Chose \\(164\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Found one round of \\(82\\) and doubled it to \\(164\\), but the extra length of \\(24\\) was not added.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d16-C",
        "description": "Chose \\(106\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted a round as only \\(24 + 17 = 41\\), so two rounds came to \\(82\\), and then added \\(24\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "Tara says that a lamp cover at a festival stall, shaped like a triangular prism, has \\(6\\) faces, because she counted its corners. Which line gives the correct number of faces and edges?",
    "options": [
      {
        "text": "A triangular prism has \\(5\\) faces and \\(9\\) edges.",
        "correct": true,
        "feedback": "Correct. Two triangles and three rectangles make \\(5\\) faces, and \\(3 + 3 + 3 = 9\\) edges."
      },
      {
        "text": "A triangular prism has \\(5\\) faces and \\(6\\) edges.",
        "correct": false,
        "feedback": "Chose \\(5\\) faces and \\(6\\) edges. Gave the prism \\(6\\) edges by counting its corners as edges, though the prism has \\(9\\) edges.",
        "misconceptionId": "G4-SOLIDCOUNT:d17-B"
      },
      {
        "text": "A triangular prism has \\(6\\) faces and \\(9\\) edges.",
        "correct": false,
        "feedback": "Chose \\(6\\) faces and \\(9\\) edges. Kept Tara's count of \\(6\\) faces, which is the \\(6\\) corners, and fixed only the edges.",
        "misconceptionId": "G4-SOLIDCOUNT:d17-C"
      },
      {
        "text": "A triangular prism has \\(9\\) faces and \\(5\\) edges.",
        "correct": false,
        "feedback": "Chose \\(9\\) faces and \\(5\\) edges. Swapped the two counts, putting the edges in the place of the faces.",
        "misconceptionId": "G4-SOLIDCOUNT:d17-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d17-B",
        "description": "Chose A triangular prism has \\(5\\) faces and \\(6\\) edges.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Gave the prism \\(6\\) edges by counting its corners as edges, though the prism has \\(9\\) edges.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d17-C",
        "description": "Chose A triangular prism has \\(6\\) faces and \\(9\\) edges.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Kept Tara's count of \\(6\\) faces, which is the \\(6\\) corners, and fixed only the edges.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d17-D",
        "description": "Chose A triangular prism has \\(9\\) faces and \\(5\\) edges.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Swapped the two counts, putting the edges in the place of the faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "Asha says that two floor mats with the same distance round always cover the same area. Mat P is \\(70\\) centimetres long and \\(30\\) centimetres wide. Mat Q is a square of \\(50\\) centimetres on each side. Is Asha right, and why?",
    "options": [
      {
        "text": "No, because the square mat has the longer distance round, \\(200\\) against \\(100\\)",
        "correct": false,
        "feedback": "Chose No, because the square mat has the longer distance round, \\(200\\) against \\(100\\). Added \\(70 + 30 = 100\\) for the long mat but \\(4 × 50 = 200\\) for the square mat, so the long mat's two other sides were left out.",
        "misconceptionId": "G4-SHAPENAME:d18-A"
      },
      {
        "text": "Yes, because both mats have a distance round of \\(200\\) centimetres",
        "correct": false,
        "feedback": "Chose Yes, because both mats have a distance round of \\(200\\) centimetres. Added the sides to find both distances round, \\(200\\) each, and then took equal distances round to mean equal areas, which was never checked.",
        "misconceptionId": "G4-INCOMPLETE:d18-B"
      },
      {
        "text": "Yes, because \\(70 + 30\\) and \\(50 + 50\\) both make \\(100\\)",
        "correct": false,
        "feedback": "Chose Yes, because \\(70 + 30\\) and \\(50 + 50\\) both make \\(100\\). Added the length and width of each mat to get \\(100\\) each, and then took that to mean the areas match, without multiplying.",
        "misconceptionId": "G4-INCOMPLETE:d18-C"
      },
      {
        "text": "No, because the areas are \\(2100\\) square centimetres and \\(2500\\) square centimetres",
        "correct": true,
        "feedback": "Correct. Both mats go \\(2 × 100 = 200\\) centimetres round, but \\(70 × 30 = 2100\\) and \\(50 × 50 = 2500\\), so equal distances round can have different areas."
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d18-A",
        "description": "Chose No, because the square mat has the longer distance round, \\(200\\) against \\(100\\)",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Added \\(70 + 30 = 100\\) for the long mat but \\(4 × 50 = 200\\) for the square mat, so the long mat's two other sides were left out.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d18-B",
        "description": "Chose Yes, because both mats have a distance round of \\(200\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the sides to find both distances round, \\(200\\) each, and then took equal distances round to mean equal areas, which was never checked.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d18-C",
        "description": "Chose Yes, because \\(70 + 30\\) and \\(50 + 50\\) both make \\(100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the length and width of each mat to get \\(100\\) each, and then took that to mean the areas match, without multiplying.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A flag maker has four paper triangles. Which triangle is the odd one out by its type?",
    "options": [
      {
        "text": "The triangle with sides of \\(7\\) centimetres, \\(7\\) centimetres and \\(11\\) centimetres",
        "correct": false,
        "feedback": "Chose the \\(7\\), \\(7\\) and \\(11\\) triangle. Looked for the odd side and not the odd type, spotting the \\(11\\) that differs from the two equal sides, but the \\(9\\), \\(12\\), \\(12\\) and \\(10\\), \\(10\\), \\(5\\) triangles have such a side too.",
        "misconceptionId": "G4-SHAPENAME:d19-A"
      },
      {
        "text": "The triangle with sides of \\(12\\) centimetres, \\(12\\) centimetres and \\(12\\) centimetres",
        "correct": true,
        "feedback": "Correct. The \\(7\\), \\(7\\), \\(11\\) triangle, the \\(9\\), \\(12\\), \\(12\\) triangle and the \\(10\\), \\(10\\), \\(5\\) triangle each have exactly two equal sides, but \\(12\\), \\(12\\), \\(12\\) has all three equal, so it is equilateral."
      },
      {
        "text": "The triangle with sides of \\(9\\) centimetres, \\(12\\) centimetres and \\(12\\) centimetres",
        "correct": false,
        "feedback": "Chose the \\(9\\), \\(12\\), \\(12\\) triangle. Compared only the first two sides, \\(9\\) and \\(12\\), and called it scalene.",
        "misconceptionId": "G4-SHAPENAME:d19-C"
      },
      {
        "text": "The triangle with sides of \\(10\\) centimetres, \\(10\\) centimetres and \\(5\\) centimetres",
        "correct": false,
        "feedback": "Chose the \\(10\\), \\(10\\), \\(5\\) triangle. Saw the short third side of \\(5\\) and called it scalene, but two sides of \\(10\\) are equal.",
        "misconceptionId": "G4-SHAPENAME:d19-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHAPENAME:d19-A",
        "description": "Chose The triangle with sides of \\(7\\) centimetres, \\(7\\) centimetres and \\(11\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — \\(7\\) and \\(11\\) triangle.",
        "remediation": "Looked for the odd side and not the odd type, spotting the \\(11\\) that differs from the two equal sides, but the \\(9\\), \\(12\\), \\(12\\) and \\(10\\), \\(10\\), \\(5\\) triangles have such a side too."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d19-C",
        "description": "Chose The triangle with sides of \\(9\\) centimetres, \\(12\\) centimetres and \\(12\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — \\(12\\), \\(12\\) triangle.",
        "remediation": "Compared only the first two sides, \\(9\\) and \\(12\\), and called it scalene."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d19-D",
        "description": "Chose The triangle with sides of \\(10\\) centimetres, \\(10\\) centimetres and \\(5\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — \\(10\\), \\(5\\) triangle.",
        "remediation": "Saw the short third side of \\(5\\) and called it scalene, but two sides of \\(10\\) are equal."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "Kabir says that a tent looks the same from the front as from the top. The tent is a triangular prism that stands on a rectangular face, with a triangular end facing the front. Which statement is true about the views of the tent?",
    "options": [
      {
        "text": "The front view is a rectangle and the top view is a triangle",
        "correct": false,
        "feedback": "Chose a rectangle from the front and a triangle from the top. Swapped the two views and gave the view of the long face to the front. The triangle is the end that faces the front.",
        "misconceptionId": "G4-VIEWNET:d20-A"
      },
      {
        "text": "The front view and the top view are both triangles",
        "correct": false,
        "feedback": "Chose a triangle for both. Matched the triangular ends to every view, as Kabir did. From above you see a long rectangular face, not a triangle.",
        "misconceptionId": "G4-VIEWNET:d20-B"
      },
      {
        "text": "The front view is a triangle and the top view is a rectangle",
        "correct": true,
        "feedback": "Correct. The end facing the front is a triangle, and looking down you see the long sloping face, which is a rectangle. So the views are not the same."
      },
      {
        "text": "The front view and the top view are both rectangles",
        "correct": false,
        "feedback": "Chose a rectangle for both. Matched the three rectangular faces to every view. The front shows the triangular end, so the front view is a triangle.",
        "misconceptionId": "G4-VIEWNET:d20-D"
      }
    ],
    "backward": "Naming shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-VIEWNET:d20-A",
        "description": "Chose The front view is a rectangle and the top view is a triangle",
        "rootCause": "View or Net of a Solid Misread — Swapped the two views and gave the view of the long face to the front.",
        "remediation": "The triangle is the end that faces the front."
      },
      {
        "misconceptionId": "G4-VIEWNET:d20-B",
        "description": "Chose The front view and the top view are both triangles",
        "rootCause": "View or Net of a Solid Misread — Matched the triangular ends to every view, as Kabir did.",
        "remediation": "From above you see a long rectangular face, not a triangle."
      },
      {
        "misconceptionId": "G4-VIEWNET:d20-D",
        "description": "Chose The front view and the top view are both rectangles",
        "rootCause": "View or Net of a Solid Misread — Matched the three rectangular faces to every view.",
        "remediation": "The front shows the triangular end, so the front view is a triangle."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "The classroom door is a rectangle. Ria says that each side of the door is perpendicular to two sides and parallel to one side. Is Ria right, and why?",
    "options": [
      {
        "text": "Yes, because each side meets all three other sides at square corners",
        "correct": false,
        "feedback": "Chose Yes, because each side meets all three other sides at square corners. Gave the right verdict with a wrong reason by counting the opposite side as a square corner too. The opposite side never meets it, so it is parallel.",
        "misconceptionId": "G4-PARPERP:d21-A"
      },
      {
        "text": "Yes, because each side meets its two neighbouring sides at square corners and faces one parallel side",
        "correct": true,
        "feedback": "Correct. Each side meets its two neighbours at square corners, so it is perpendicular to \\(2\\) sides. The side facing it is parallel, so it is parallel to \\(1\\) side. Ria is right."
      },
      {
        "text": "No, because each side is parallel to the opposite side and also to both neighbouring sides",
        "correct": false,
        "feedback": "Chose No, because each side is parallel to the opposite side and also to both neighbouring sides. Counted the neighbouring sides as parallel as well. They meet at square corners, so they are perpendicular.",
        "misconceptionId": "G4-PARPERP:d21-C"
      },
      {
        "text": "No, because neighbouring sides never meet, so each side is parallel to two sides",
        "correct": false,
        "feedback": "Chose No, because neighbouring sides never meet, so each side is parallel to two sides. Thought sides that sit next to each other stay apart. Neighbouring sides meet at the corners of the door.",
        "misconceptionId": "G4-PARPERP:d21-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:d21-A",
        "description": "Chose Yes, because each side meets all three other sides at square corners",
        "rootCause": "Parallel and Perpendicular Lines Confused — Gave the right verdict with a wrong reason by counting the opposite side as a square corner too.",
        "remediation": "The opposite side never meets it, so it is parallel."
      },
      {
        "misconceptionId": "G4-PARPERP:d21-C",
        "description": "Chose No, because each side is parallel to the opposite side and also to both neighbouring sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted the neighbouring sides as parallel as well.",
        "remediation": "They meet at square corners, so they are perpendicular."
      },
      {
        "misconceptionId": "G4-PARPERP:d21-D",
        "description": "Chose No, because neighbouring sides never meet, so each side is parallel to two sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Thought sides that sit next to each other stay apart.",
        "remediation": "Neighbouring sides meet at the corners of the door."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A school has a square playground with sides of \\(28\\) metres and a rectangular playground \\(40\\) metres long and \\(14\\) metres wide. Asha says the rectangular playground needs more fence than the square one. Is Asha right, and why?",
    "options": [
      {
        "text": "No, because the square playground needs \\(112\\) metres of fence and the rectangular playground needs \\(108\\) metres.",
        "correct": true,
        "feedback": "Correct. Square: \\(28 × 4 = 112\\) metres. Rectangle: \\(40 + 14 = 54\\), doubled is \\(108\\) metres. \\(108\\) is less than \\(112\\), so Asha is not right."
      },
      {
        "text": "Yes, because the rectangular playground has the longest side, \\(40\\) metres, and a longer side means more fence.",
        "correct": false,
        "feedback": "Chose Yes, because the rectangular playground has the longest side, \\(40\\) metres, and a longer side means more fence. Compared only the longest side, \\(40\\) with \\(28\\), and did not work out the distance all the way round either playground.",
        "misconceptionId": "G4-INCOMPLETE:d22-B"
      },
      {
        "text": "Yes, because the two sides of the rectangle, \\(40\\) and \\(14\\), add to \\(54\\) metres, which is more than a side of \\(28\\) metres.",
        "correct": false,
        "feedback": "Chose Yes, because the two sides of the rectangle, \\(40\\) and \\(14\\), add to \\(54\\) metres, which is more than a side of \\(28\\) metres. Added \\(40 + 14 = 54\\) for two sides of the rectangle and compared it with a single side of the square, \\(28\\), so the square was never counted all the way round.",
        "misconceptionId": "G4-SHAPENAME:d22-C"
      },
      {
        "text": "No, because the square playground covers more flat ground, \\(784\\) square metres, than the rectangular one, \\(560\\) square metres.",
        "correct": false,
        "feedback": "Chose No, because the square playground covers more flat ground, \\(784\\) square metres, than the rectangular one, \\(560\\) square metres. Multiplied \\(28 × 28 = 784\\) and \\(40 × 14 = 560\\), which are areas, and more flat ground does not show how much fence goes round.",
        "misconceptionId": "G4-SHAPENAME:d22-D"
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d22-B",
        "description": "Chose Yes, because the rectangular playground has the longest side, \\(40\\) metres, and a longer side means more fence.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared only the longest side, \\(40\\) with \\(28\\), and did not work out the distance all the way round either playground.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d22-C",
        "description": "Chose Yes, because the two sides of the rectangle, \\(40\\) and \\(14\\), add to \\(54\\) metres, which is more than a side of \\(28\\) metres.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Added \\(40 + 14 = 54\\) for two sides of the rectangle and compared it with a single side of the square, \\(28\\), so the square was never counted all the way round.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:d22-D",
        "description": "Chose No, because the square playground covers more flat ground, \\(784\\) square metres, than the rectangular one, \\(560\\) square metres.",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Multiplied \\(28 × 28 = 784\\) and \\(40 × 14 = 560\\), which are areas, and more flat ground does not show how much fence goes round.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "A stationery shop in a school market sells \\(2\\) geometry boxes shaped like cuboids and \\(2\\) pencil boxes shaped like triangular prisms. How many faces and corners do the four boxes have in all?",
    "options": [
      {
        "text": "The four boxes have \\(56\\) faces and corners in all.",
        "correct": false,
        "feedback": "Chose \\(56\\). Gave all four boxes the \\(6\\) faces and \\(8\\) corners of a cuboid, so \\(4 × 6 + 4 × 8 = 56\\).",
        "misconceptionId": "G4-SOLIDCOUNT:d23-A"
      },
      {
        "text": "The four boxes have \\(28\\) faces and corners in all.",
        "correct": false,
        "feedback": "Chose \\(28\\). Counted only the corners, \\(2 × 8 + 2 × 6\\), and never added the faces.",
        "misconceptionId": "G4-SOLIDCOUNT:d23-B"
      },
      {
        "text": "The four boxes have \\(50\\) faces and corners in all.",
        "correct": true,
        "feedback": "Correct. Faces are \\(2 × 6 + 2 × 5 = 22\\) and corners are \\(2 × 8 + 2 × 6 = 28\\), so \\(22 + 28 = 50\\)."
      },
      {
        "text": "The four boxes have \\(58\\) faces and corners in all.",
        "correct": false,
        "feedback": "Chose \\(58\\). Took the \\(9\\) edges of each prism for its faces, so the faces came to \\(2 × 6 + 2 × 9 = 30\\) and the corners to \\(28\\).",
        "misconceptionId": "G4-SOLIDCOUNT:d23-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:d23-A",
        "description": "Chose The four boxes have \\(56\\) faces and corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Gave all four boxes the \\(6\\) faces and \\(8\\) corners of a cuboid, so \\(4 × 6 + 4 × 8 = 56\\).",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d23-B",
        "description": "Chose The four boxes have \\(28\\) faces and corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the corners, \\(2 × 8 + 2 × 6\\), and never added the faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:d23-D",
        "description": "Chose The four boxes have \\(58\\) faces and corners in all.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Took the \\(9\\) edges of each prism for its faces, so the faces came to \\(2 × 6 + 2 × 9 = 30\\) and the corners to \\(28\\).",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A classroom floor needs \\(16\\) rows of \\(12\\) square tiles. The school already has \\(22\\) tiles left from an earlier job, so it buys only the rest. Each tile costs ₹ \\(80\\). How much does the school pay?",
    "options": [
      {
        "text": "₹ \\(15\\),\\(360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(15\\),\\(360\\). Multiplied all \\(192\\) tiles by \\(80\\) and never took away the \\(22\\) tiles the school already has.",
        "misconceptionId": "G4-STOPPED:d24-A"
      },
      {
        "text": "₹ \\(17\\),\\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(17\\),\\(120\\). Added the \\(22\\) tiles to the \\(192\\), getting \\(214\\), instead of taking them away, and then multiplied by \\(80\\).",
        "misconceptionId": "G4-JOINTAKE:d24-B"
      },
      {
        "text": "₹ \\(1\\),\\(760\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\),\\(760\\). Multiplied the \\(22\\) tiles in the store by \\(80\\), which is the value of the tiles already owned and not the cost of the rest.",
        "misconceptionId": "G4-OTHER:d24-C"
      },
      {
        "text": "₹ \\(13\\),\\(600\\)",
        "correct": true,
        "feedback": "Correct. The floor needs \\(16 × 12 = 192\\) tiles, the school buys \\(192 − 22 = 170\\) tiles, and \\(170 × 80 = 13\\),\\(600\\) rupees."
      }
    ],
    "backward": "Multiplying by a two-digit number, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d24-A",
        "description": "Chose ₹ \\(15\\),\\(360\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied all \\(192\\) tiles by \\(80\\) and never took away the \\(22\\) tiles the school already has.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d24-B",
        "description": "Chose ₹ \\(17\\),\\(120\\)",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the \\(22\\) tiles to the \\(192\\), getting \\(214\\), instead of taking them away, and then multiplied by \\(80\\).",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-OTHER:d24-C",
        "description": "Chose ₹ \\(1\\),\\(760\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the \\(22\\) tiles in the store by \\(80\\), which is the value of the tiles already owned and not the cost of the rest.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "Ravi sews a triangular badge. Two of its sides are \\(11\\) centimetres each, and its third side is \\(5\\) centimetres longer than each of them. Ravi says, \"All three sides are the same, so the perimeter is \\(11 × 3 = 33\\) centimetres.\" What are the true type and perimeter?",
    "options": [
      {
        "text": "Equilateral, with a perimeter of \\(33\\) centimetres",
        "correct": false,
        "feedback": "Chose equilateral with \\(33\\) centimetres. Accepted Ravi's claim that all sides are \\(11\\) and kept his \\(11 × 3\\), without using the \\(5\\) centimetres longer.",
        "misconceptionId": "G4-INCOMPLETE:r1-A"
      },
      {
        "text": "Isosceles, with a perimeter of \\(27\\) centimetres",
        "correct": false,
        "feedback": "Chose isosceles with \\(27\\) centimetres. Took the third side as \\(5\\) centimetres and added \\(11 + 11 + 5\\), but \\(5\\) is only how much longer it is than \\(11\\).",
        "misconceptionId": "G4-INCOMPLETE:r1-B"
      },
      {
        "text": "Isosceles, with a perimeter of \\(43\\) centimetres",
        "correct": false,
        "feedback": "Chose isosceles with \\(43\\) centimetres. Gave the longer side to two places and added \\(11 + 16 + 16\\), but the two equal sides are the ones of \\(11\\) centimetres.",
        "misconceptionId": "G4-SHAPENAME:r1-C"
      },
      {
        "text": "Isosceles, with a perimeter of \\(38\\) centimetres",
        "correct": true,
        "feedback": "Correct. The third side is \\(11 + 5 = 16\\), so two sides are \\(11\\) and one is \\(16\\), which is isosceles, and \\(11 + 11 + 16 = 38\\) centimetres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the type and perimeter of a triangle when a child's working is wrong.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r1-A",
        "description": "Chose Equilateral, with a perimeter of \\(33\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Accepted Ravi's claim that all sides are \\(11\\) and kept his \\(11 × 3\\), without using the \\(5\\) centimetres longer.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r1-B",
        "description": "Chose Isosceles, with a perimeter of \\(27\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the third side as \\(5\\) centimetres and added \\(11 + 11 + 5\\), but \\(5\\) is only how much longer it is than \\(11\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r1-C",
        "description": "Chose Isosceles, with a perimeter of \\(43\\) centimetres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Gave the longer side to two places and added \\(11 + 16 + 16\\), but the two equal sides are the ones of \\(11\\) centimetres.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "A Diwali sweets box is a cuboid with \\(2\\) square faces and \\(4\\) rectangle faces. Anil has cut \\(2\\) rectangle pieces and \\(1\\) square piece for its net. How many more pieces must he cut?",
    "options": [
      {
        "text": "\\(3\\) rectangles more in the net",
        "correct": false,
        "feedback": "Chose \\(3\\) rectangles. Subtracted the \\(3\\) pieces cut from \\(6\\) faces to get \\(3\\) and called all of them rectangles. One of the pieces still needed is a square.",
        "misconceptionId": "G4-SOLIDCOUNT:r2-A"
      },
      {
        "text": "\\(1\\) square and \\(2\\) rectangles more in the net",
        "correct": true,
        "feedback": "Correct. Squares needed: \\(2 − 1 = 1\\). Rectangles needed: \\(4 − 2 = 2\\). So he cuts \\(1\\) square and \\(2\\) rectangles."
      },
      {
        "text": "\\(1\\) square and \\(4\\) rectangles more in the net",
        "correct": false,
        "feedback": "Chose \\(1\\) square and \\(4\\) rectangles. Took away the cut square but left the \\(4\\) rectangles untouched. The \\(2\\) rectangles already cut come off too, so \\(4 − 2 = 2\\) are needed.",
        "misconceptionId": "G4-SHAPENAME:r2-C"
      },
      {
        "text": "\\(2\\) squares and \\(4\\) rectangles more in the net",
        "correct": false,
        "feedback": "Chose \\(2\\) squares and \\(4\\) rectangles. Wrote down the full set of faces and took nothing away for the pieces already cut. Three pieces are done, so fewer are needed.",
        "misconceptionId": "G4-SOLIDCOUNT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out how many pieces of each kind a net still needs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r2-A",
        "description": "Chose \\(3\\) rectangles more in the net",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Subtracted the \\(3\\) pieces cut from \\(6\\) faces to get \\(3\\) and called all of them rectangles.",
        "remediation": "One of the pieces still needed is a square."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r2-C",
        "description": "Chose \\(1\\) square and \\(4\\) rectangles more in the net",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Took away the cut square but left the \\(4\\) rectangles untouched.",
        "remediation": "The \\(2\\) rectangles already cut come off too, so \\(4 − 2 = 2\\) are needed."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r2-D",
        "description": "Chose \\(2\\) squares and \\(4\\) rectangles more in the net",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Wrote down the full set of faces and took nothing away for the pieces already cut.",
        "remediation": "Three pieces are done, so fewer are needed."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A window grille panel has four sides. Opposite sides are equal, the two long sides are longer than the two short sides, and all four corners are square. Which sentence about the panel is true?",
    "options": [
      {
        "text": "It is a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "correct": false,
        "feedback": "Chose It is a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular. Named the panel a square because all four corners are square. Its sides are not all equal, so it is a rectangle.",
        "misconceptionId": "G4-SOLIDCOUNT:r3-A"
      },
      {
        "text": "It is a four-sided shape with four equal sides, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "correct": false,
        "feedback": "Chose It is a four-sided shape with four equal sides, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular. Took the equal opposite sides to mean that all four sides are equal. The long sides here are longer than the short sides, so the sides are not all equal.",
        "misconceptionId": "G4-WRONGOP:r3-B"
      },
      {
        "text": "It is a rectangle, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "correct": true,
        "feedback": "Correct. Opposite sides equal with four square corners make a rectangle. Its opposite sides are parallel, giving \\(2\\) pairs, and neighbouring sides are perpendicular."
      },
      {
        "text": "It is a rectangle, so it has \\(4\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "correct": false,
        "feedback": "Chose It is a rectangle, so it has \\(4\\) pairs of parallel sides and neighbouring sides are perpendicular. Counted each of the four sides as its own pair. A pair needs two sides, so four sides make \\(2\\) pairs of parallel sides.",
        "misconceptionId": "G4-COUNT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out the parallel and perpendicular sides of a shape described by its sides and corners.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r3-A",
        "description": "Chose It is a square, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Named the panel a square because all four corners are square.",
        "remediation": "Its sides are not all equal, so it is a rectangle."
      },
      {
        "misconceptionId": "G4-WRONGOP:r3-B",
        "description": "Chose It is a four-sided shape with four equal sides, so it has \\(2\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "rootCause": "Wrong Operation Substituted — Took the equal opposite sides to mean that all four sides are equal.",
        "remediation": "The long sides here are longer than the short sides, so the sides are not all equal."
      },
      {
        "misconceptionId": "G4-COUNT:r3-D",
        "description": "Chose It is a rectangle, so it has \\(4\\) pairs of parallel sides and neighbouring sides are perpendicular",
        "rootCause": "Counting Off-By-One — Counted each of the four sides as its own pair.",
        "remediation": "A pair needs two sides, so four sides make \\(2\\) pairs of parallel sides."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "A rope fence goes all the way round a school ground and is \\(148\\) metres long in all. Four stretches of the fence are already up, of \\(23\\) metres, \\(31\\) metres, \\(27\\) metres and \\(9\\) metres. The last stretch is still to be built at ₹ \\(45\\) for each metre. What does the last stretch cost?",
    "options": [
      {
        "text": "₹ \\(2\\),\\(610\\)",
        "correct": true,
        "feedback": "Correct. The four stretches add to \\(23 + 31 + 27 + 9 = 90\\). The last stretch is \\(148 − 90 = 58\\) metres, and \\(58 × 45\\) = ₹ \\(2\\),\\(610\\)."
      },
      {
        "text": "₹ \\(3\\),\\(015\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\),\\(015\\). Added only three of the built stretches, \\(23 + 31 + 27 = 81\\), so \\(148 − 81 = 67\\) metres came out for the last stretch, and \\(67 × 45 = 3015\\).",
        "misconceptionId": "G4-INCOMPLETE:r4-B"
      },
      {
        "text": "₹ \\(4\\),\\(050\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\),\\(050\\). Multiplied the four stretches already up, \\(90 × 45 = 4050\\), which prices the fence that is built and not the last stretch.",
        "misconceptionId": "G4-OTHER:r4-C"
      },
      {
        "text": "₹ \\(10\\),\\(710\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\),\\(710\\). Added the built stretches to the total, \\(148 + 90 = 238\\) metres, instead of taking them away, and multiplied \\(238 × 45 = 10\\,710\\).",
        "misconceptionId": "G4-JOINTAKE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the fifth side of a field from the distance all the way round and then pricing it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r4-B",
        "description": "Chose ₹ \\(3\\),\\(015\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only three of the built stretches, \\(23 + 31 + 27 = 81\\), so \\(148 − 81 = 67\\) metres came out for the last stretch, and \\(67 × 45 = 3015\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:r4-C",
        "description": "Chose ₹ \\(4\\),\\(050\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the four stretches already up, \\(90 × 45 = 4050\\), which prices the fence that is built and not the last stretch.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r4-D",
        "description": "Chose ₹ \\(10\\),\\(710\\)",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the built stretches to the total, \\(148 + 90 = 238\\) metres, instead of taking them away, and multiplied \\(238 × 45 = 10\\,710\\).",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "Meena puts a cube-shaped salt box and a cuboid tiffin box on the kitchen shelf. She says that both have more corners than faces, but fewer corners than edges. Is Meena right, and why?",
    "options": [
      {
        "text": "Yes, because both have \\(8\\) corners, which is more than \\(6\\) faces and fewer than \\(12\\) edges.",
        "correct": true,
        "feedback": "Correct. Each has \\(8\\) corners, which is more than \\(6\\) faces and fewer than \\(12\\) edges."
      },
      {
        "text": "No, because both have \\(6\\) corners, the same as their faces.",
        "correct": false,
        "feedback": "Chose \"No, \\(6\\) corners\". Took the \\(6\\) faces as the corners, though a corner is a point where edges meet and a cuboid has \\(8\\).",
        "misconceptionId": "G4-SOLIDCOUNT:r5-B"
      },
      {
        "text": "Yes, because both have \\(12\\) corners, as many as their edges, which is more than the \\(6\\) faces.",
        "correct": false,
        "feedback": "Chose \"Yes, \\(12\\) corners\". Counted the \\(12\\) edges as corners and so reached the right verdict from a wrong count.",
        "misconceptionId": "G4-SOLIDCOUNT:r5-C"
      },
      {
        "text": "No, because the cube has \\(8\\) corners and the cuboid has \\(12\\), as it is longer.",
        "correct": false,
        "feedback": "Chose \"No, a cuboid has \\(12\\) corners\". Thought a longer box needs more corners, but stretching a box does not add corners.",
        "misconceptionId": "G4-SOLIDCOUNT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about a cube and a cuboid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r5-B",
        "description": "Chose No, because both have \\(6\\) corners, the same as their faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — \\(6\\) corners\".",
        "remediation": "Took the \\(6\\) faces as the corners, though a corner is a point where edges meet and a cuboid has \\(8\\)."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r5-C",
        "description": "Chose Yes, because both have \\(12\\) corners, as many as their edges, which is more than the \\(6\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — \\(12\\) corners\".",
        "remediation": "Counted the \\(12\\) edges as corners and so reached the right verdict from a wrong count."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r5-D",
        "description": "Chose No, because the cube has \\(8\\) corners and the cuboid has \\(12\\), as it is longer.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — A cuboid has \\(12\\) corners\".",
        "remediation": "Thought a longer box needs more corners, but stretching a box does not add corners."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "Ravi says that two village fields with the same distance round must cover the same area. Field P is \\(50\\) metres long and \\(20\\) metres wide. Field Q is \\(40\\) metres long and \\(30\\) metres wide. Is Ravi right, and why?",
    "options": [
      {
        "text": "Yes, because both fields are \\(140\\) metres all the way round",
        "correct": false,
        "feedback": "Chose Yes, because both fields are \\(140\\) metres all the way round. Worked out \\(70\\) doubled for each field and stopped at \\(140\\) metres each, so the areas were never found.",
        "misconceptionId": "G4-STOPPED:r6-A"
      },
      {
        "text": "No, because the areas are \\(1000\\) square metres and \\(1200\\) square metres",
        "correct": true,
        "feedback": "Correct. Each field is \\(70\\) doubled, \\(140\\) metres, all the way round, but \\(50 × 20 = 1000\\) and \\(40 × 30 = 1200\\), so the same distance round can give different areas."
      },
      {
        "text": "Yes, because each field covers \\(140\\) square metres",
        "correct": false,
        "feedback": "Chose Yes, because each field covers \\(140\\) square metres. Used the distance round, \\(140\\), as the area of each field, so the way round and the ground covered were mixed up.",
        "misconceptionId": "G4-SHAPENAME:r6-C"
      },
      {
        "text": "No, because Field P has the longer side, \\(50\\) against \\(40\\), so it covers more",
        "correct": false,
        "feedback": "Chose No, because Field P has the longer side, \\(50\\) against \\(40\\), so it covers more. Compared only the two long sides and never multiplied length by width, which makes Field Q larger at \\(1200\\).",
        "misconceptionId": "G4-PERIMAREA:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim that equal distance round means equal area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r6-A",
        "description": "Chose Yes, because both fields are \\(140\\) metres all the way round",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Worked out \\(70\\) doubled for each field and stopped at \\(140\\) metres each, so the areas were never found.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-SHAPENAME:r6-C",
        "description": "Chose Yes, because each field covers \\(140\\) square metres",
        "rootCause": "Shape Named From Its Look, Not Its Properties — Used the distance round, \\(140\\), as the area of each field, so the way round and the ground covered were mixed up.",
        "remediation": "Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square."
      },
      {
        "misconceptionId": "G4-PERIMAREA:r6-D",
        "description": "Chose No, because Field P has the longer side, \\(50\\) against \\(40\\), so it covers more",
        "rootCause": "Perimeter and Area Confused — Compared only the two long sides and never multiplied length by width, which makes Field Q larger at \\(1200\\).",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "2D shapes and triangles",
    "question": "A signal flag is an isosceles triangle. Its two equal sides are \\(18\\) centimetres each, and its third side is \\(7\\) centimetres shorter than each of them. What is its perimeter?",
    "options": [
      {
        "text": "\\(43\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(43\\) centimetres. Used the \\(7\\) centimetres as the third side and added \\(18 + 18 + 7\\), but \\(7\\) is only how much shorter that side is.",
        "misconceptionId": "G4-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(54\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(54\\) centimetres. Treated all three sides as \\(18\\) centimetres and added \\(18 × 3\\), but the third side is shorter than the equal sides.",
        "misconceptionId": "G4-PERIMSIDES:r7-B"
      },
      {
        "text": "\\(47\\) centimetres",
        "correct": true,
        "feedback": "Correct. The third side is \\(18 − 7 = 11\\), so the perimeter is \\(18 + 18 + 11 = 47\\) centimetres."
      },
      {
        "text": "\\(40\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(40\\) centimetres. Took the \\(11\\) centimetre side as the equal pair and added \\(11 + 11 + 18\\), but the stem says the \\(18\\) centimetre sides are equal.",
        "misconceptionId": "G4-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the perimeter of an isosceles triangle when the equal sides are the longer ones.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r7-A",
        "description": "Chose \\(43\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the \\(7\\) centimetres as the third side and added \\(18 + 18 + 7\\), but \\(7\\) is only how much shorter that side is.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-PERIMSIDES:r7-B",
        "description": "Chose \\(54\\) centimetres",
        "rootCause": "Perimeter With Sides Missing (Not All the Way Round) — Treated all three sides as \\(18\\) centimetres and added \\(18 × 3\\), but the third side is shorter than the equal sides.",
        "remediation": "Go all the way round the shape and add every side: a rectangle has two lengths and two widths."
      },
      {
        "misconceptionId": "G4-OTHER:r7-D",
        "description": "Chose \\(40\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the \\(11\\) centimetre side as the equal pair and added \\(11 + 11 + 18\\), but the stem says the \\(18\\) centimetre sides are equal.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Views and nets",
    "question": "Dev has \\(10\\) paper rectangles. He gives \\(2\\) of them to a friend and joins all the rest edge to edge. He says the joined rectangles fold into one cuboid box with none left over. Is he right, and why?",
    "options": [
      {
        "text": "Yes, because every face of a cuboid is a rectangle and all his pieces are rectangles",
        "correct": false,
        "feedback": "Chose yes. Checked only the shape of the pieces and never counted them. After giving \\(2\\) away he has \\(10 − 2 = 8\\) rectangles, and a cuboid net needs \\(6\\).",
        "misconceptionId": "G4-INCOMPLETE:r8-A"
      },
      {
        "text": "No, a cuboid net has \\(3\\) rectangles, one for each pair of equal faces",
        "correct": false,
        "feedback": "Chose the three pairs. Counted each pair of equal faces once, \\(6 ÷ 2 = 3\\). Every face of the net is its own piece, so the net has \\(6\\) rectangles.",
        "misconceptionId": "G4-SOLIDCOUNT:r8-B"
      },
      {
        "text": "No, a cuboid net has \\(4\\) rectangles, one for each long side",
        "correct": false,
        "feedback": "Chose the four long sides. Counted only the faces that go round the box and left out the top and the bottom. Those two faces are rectangles too, so the net has \\(4 + 2 = 6\\).",
        "misconceptionId": "G4-SOLIDCOUNT:r8-C"
      },
      {
        "text": "No, a cuboid has \\(6\\) faces, so its net has \\(6\\) rectangles, not \\(8\\)",
        "correct": true,
        "feedback": "Correct. The rectangles left are \\(10 − 2 = 8\\), and a cuboid has \\(6\\) faces, so its net has \\(6\\) rectangles. Two would be left over."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing whether a set of equal pieces can make a net with the right number of faces.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r8-A",
        "description": "Chose Yes, because every face of a cuboid is a rectangle and all his pieces are rectangles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the shape of the pieces and never counted them.",
        "remediation": "After giving \\(2\\) away he has \\(10 − 2 = 8\\) rectangles, and a cuboid net needs \\(6\\)."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r8-B",
        "description": "Chose No, a cuboid net has \\(3\\) rectangles, one for each pair of equal faces",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted each pair of equal faces once, \\(6 ÷ 2 = 3\\).",
        "remediation": "Every face of the net is its own piece, so the net has \\(6\\) rectangles."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r8-C",
        "description": "Chose No, a cuboid net has \\(4\\) rectangles, one for each long side",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Counted only the faces that go round the box and left out the top and the bottom.",
        "remediation": "Those two faces are rectangles too, so the net has \\(4 + 2 = 6\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A classroom blackboard is a rectangle. Neel says that each side of the blackboard is perpendicular to two sides and parallel to one side, so the board has \\(2\\) pairs of parallel sides. Is Neel right, and why?",
    "options": [
      {
        "text": "Yes, because each side faces one parallel side, so the \\(4\\) sides make \\(2\\) pairs of parallel sides",
        "correct": true,
        "feedback": "Correct. Each side faces exactly one parallel side, and \\(2\\) sides make one pair, so \\(4\\) sides make \\(2\\) pairs of parallel sides. Neel is right."
      },
      {
        "text": "Yes, because every side is perpendicular to all three other sides, so the \\(4\\) sides make \\(2\\) pairs",
        "correct": false,
        "feedback": "Chose Yes, because every side is perpendicular to all three other sides, so the \\(4\\) sides make \\(2\\) pairs. Gave the right verdict with a wrong reason, since the opposite side is parallel and not perpendicular. Each side is perpendicular to only two sides.",
        "misconceptionId": "G4-PARPERP:r9-B"
      },
      {
        "text": "No, because each side has one parallel side, so the \\(4\\) sides make \\(4\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose No, because each side has one parallel side, so the \\(4\\) sides make \\(4\\) pairs of parallel sides. Counted one pair for every side. Each pair is made of two sides, so \\(4\\) sides make \\(2\\) pairs.",
        "misconceptionId": "G4-COUNT:r9-C"
      },
      {
        "text": "No, because a rectangle has only \\(1\\) pair of parallel sides, the two long sides",
        "correct": false,
        "feedback": "Chose No, because a rectangle has only \\(1\\) pair of parallel sides, the two long sides. Counted only the long sides as parallel. The two short sides face each other too, so there are \\(2\\) pairs.",
        "misconceptionId": "G4-PARPERP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about how each side of a rectangle is parallel or perpendicular to the others.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARPERP:r9-B",
        "description": "Chose Yes, because every side is perpendicular to all three other sides, so the \\(4\\) sides make \\(2\\) pairs",
        "rootCause": "Parallel and Perpendicular Lines Confused — Gave the right verdict with a wrong reason, since the opposite side is parallel and not perpendicular.",
        "remediation": "Each side is perpendicular to only two sides."
      },
      {
        "misconceptionId": "G4-COUNT:r9-C",
        "description": "Chose No, because each side has one parallel side, so the \\(4\\) sides make \\(4\\) pairs of parallel sides",
        "rootCause": "Counting Off-By-One — Counted one pair for every side.",
        "remediation": "Each pair is made of two sides, so \\(4\\) sides make \\(2\\) pairs."
      },
      {
        "misconceptionId": "G4-PARPERP:r9-D",
        "description": "Chose No, because a rectangle has only \\(1\\) pair of parallel sides, the two long sides",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted only the long sides as parallel.",
        "remediation": "The two short sides face each other too, so there are \\(2\\) pairs."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Perimeter",
    "question": "Two village fields each cover \\(1200\\) square metres. One is \\(48\\) metres long and \\(25\\) metres wide. The other is \\(40\\) metres long and \\(30\\) metres wide. Meena says both fields need the same length of fence all the way round. Is Meena right, and why?",
    "options": [
      {
        "text": "No, because the first field has the longest side, \\(48\\) metres, and the field with the longest side always needs more fence.",
        "correct": false,
        "feedback": "Chose No, because the first field has the longest side, \\(48\\) metres, and the field with the longest side always needs more fence. Picked the field with the single longest side, \\(48\\) metres, and gave a verdict from that without adding up the sides of either field.",
        "misconceptionId": "G4-INCOMPLETE:r10-A"
      },
      {
        "text": "Yes, because both fields cover \\(1200\\) square metres, and the same flat ground needs the same length of fence.",
        "correct": false,
        "feedback": "Chose Yes, because both fields cover \\(1200\\) square metres, and the same flat ground needs the same length of fence. Treated the equal flat ground, \\(48 × 25 = 1200\\) and \\(40 × 30 = 1200\\), as if it meant equal fence, but area is the surface covered and not the distance round.",
        "misconceptionId": "G4-PERIMAREA:r10-B"
      },
      {
        "text": "No, because the first field needs \\(146\\) metres of fence and the second field needs \\(140\\) metres.",
        "correct": true,
        "feedback": "Correct. First field: \\(48 + 25 = 73\\), doubled is \\(146\\) metres. Second field: \\(40 + 30 = 70\\), doubled is \\(140\\) metres. \\(146\\) is more than \\(140\\), so Meena is not right."
      },
      {
        "text": "Yes, because both fields have four sides, and four sides always make the same distance all the way round.",
        "correct": false,
        "feedback": "Chose Yes, because both fields have four sides, and four sides always make the same distance all the way round. Counted four sides on each field and stopped there, so the different side lengths were never used.",
        "misconceptionId": "G4-PERIMAREA:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the fence needed for two enclosures.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r10-A",
        "description": "Chose No, because the first field has the longest side, \\(48\\) metres, and the field with the longest side always needs more fence.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the field with the single longest side, \\(48\\) metres, and gave a verdict from that without adding up the sides of either field.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-PERIMAREA:r10-B",
        "description": "Chose Yes, because both fields cover \\(1200\\) square metres, and the same flat ground needs the same length of fence.",
        "rootCause": "Perimeter and Area Confused — Treated the equal flat ground, \\(48 × 25 = 1200\\) and \\(40 × 30 = 1200\\), as if it meant equal fence, but area is the surface covered and not the distance round.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      },
      {
        "misconceptionId": "G4-PERIMAREA:r10-D",
        "description": "Chose Yes, because both fields have four sides, and four sides always make the same distance all the way round.",
        "rootCause": "Perimeter and Area Confused — Counted four sides on each field and stopped there, so the different side lengths were never used.",
        "remediation": "Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "3D shapes",
    "question": "Dev says that the prism shown, a wooden wedge in the toy box, has \\(9\\) corners, because he counted its edges. Which line gives the correct number of corners and faces?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256.136 259.133\" width=\"256.136\" height=\"259.133\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"119.556\" x2=\"196.136\" y2=\"129.593\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"119.556\" x2=\"175.568\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"155\" y1=\"119.556\" x2=\"60\" y2=\"189.095\" stroke=\"#1d2a3a\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"196.136\" y1=\"129.593\" x2=\"175.568\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"196.136\" y1=\"129.593\" x2=\"101.136\" y2=\"199.133\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"175.568\" y1=\"60\" x2=\"80.568\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"189.095\" x2=\"101.136\" y2=\"199.133\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"189.095\" x2=\"80.568\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"101.136\" y1=\"199.133\" x2=\"80.568\" y2=\"129.54\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "The wedge has \\(9\\) corners and \\(5\\) faces.",
        "correct": false,
        "feedback": "Chose \\(9\\) corners and \\(5\\) faces. Kept Dev's count of \\(9\\), which is the number of edges, and fixed nothing.",
        "misconceptionId": "G4-SOLIDCOUNT:r11-A"
      },
      {
        "text": "The wedge has \\(6\\) corners and \\(5\\) faces.",
        "correct": true,
        "feedback": "Correct. Each triangular end has \\(3\\) corners, so \\(3 + 3 = 6\\) corners, and two triangles with three rectangles make \\(5\\) faces."
      },
      {
        "text": "The wedge has \\(6\\) corners and \\(6\\) faces.",
        "correct": false,
        "feedback": "Chose \\(6\\) corners and \\(6\\) faces. Gave the wedge \\(6\\) faces like a cuboid, but a prism has two triangles and three rectangles, which is \\(5\\) faces.",
        "misconceptionId": "G4-SOLIDCOUNT:r11-C"
      },
      {
        "text": "The wedge has \\(3\\) corners and \\(5\\) faces.",
        "correct": false,
        "feedback": "Chose \\(3\\) corners and \\(5\\) faces. Fixed Dev by giving the wedge the \\(3\\) corners of a triangle, so the corners of the other triangular end were never added on.",
        "misconceptionId": "G4-SOLIDCOUNT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a prism's real counts after a child mixed up faces, edges and corners.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SOLIDCOUNT:r11-A",
        "description": "Chose The wedge has \\(9\\) corners and \\(5\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Kept Dev's count of \\(9\\), which is the number of edges, and fixed nothing.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r11-C",
        "description": "Chose The wedge has \\(6\\) corners and \\(6\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Gave the wedge \\(6\\) faces like a cuboid, but a prism has two triangles and three rectangles, which is \\(5\\) faces.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      },
      {
        "misconceptionId": "G4-SOLIDCOUNT:r11-D",
        "description": "Chose The wedge has \\(3\\) corners and \\(5\\) faces.",
        "rootCause": "Faces, Edges, Sides or Corners Miscounted — Fixed Dev by giving the wedge the \\(3\\) corners of a triangle, so the corners of the other triangular end were never added on.",
        "remediation": "Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Area and mixed problems",
    "question": "A school verandah floor needs \\(14\\) rows of \\(15\\) square tiles. The store already holds \\(30\\) tiles, so only the rest are bought. Each tile costs ₹ \\(70\\). How much is paid for the tiles bought?",
    "options": [
      {
        "text": "₹ \\(14\\),\\(700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(14\\),\\(700\\). Multiplied all \\(210\\) tiles by \\(70\\) and ignored the \\(30\\) tiles already in the store.",
        "misconceptionId": "G4-INCOMPLETE:r12-A"
      },
      {
        "text": "₹ \\(10\\),\\(500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\),\\(500\\). Took the \\(30\\) tiles away twice, \\(210 − 30 − 30 = 150\\), and then multiplied by \\(70\\).",
        "misconceptionId": "G4-DOUBLE:r12-B"
      },
      {
        "text": "₹ \\(8\\),\\(050\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8\\),\\(050\\). Added the ones instead of multiplying them, \\(140 + 5 = 145\\) tiles, then took away \\(30\\) and multiplied the \\(115\\) tiles left by \\(70\\).",
        "misconceptionId": "G4-OPSWAP:r12-C"
      },
      {
        "text": "₹ \\(12\\),\\(600\\)",
        "correct": true,
        "feedback": "Correct. The floor needs \\(14 × 15 = 210\\) tiles, the store gives \\(30\\), and \\(180 × 70 = 12\\),\\(600\\) rupees are paid for the \\(180\\) tiles bought."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the cost of the tiles that must be bought after the tiles already held are taken away.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r12-A",
        "description": "Chose ₹ \\(14\\),\\(700\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied all \\(210\\) tiles by \\(70\\) and ignored the \\(30\\) tiles already in the store.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-DOUBLE:r12-B",
        "description": "Chose ₹ \\(10\\),\\(500\\)",
        "rootCause": "Number Counted Twice or Left Out — Took the \\(30\\) tiles away twice, \\(210 − 30 − 30 = 150\\), and then multiplied by \\(70\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G4-OPSWAP:r12-C",
        "description": "Chose ₹ \\(8\\),\\(050\\)",
        "rootCause": "Wrong Operation Substituted — Added the ones instead of multiplying them, \\(140 + 5 = 145\\) tiles, then took away \\(30\\) and multiplied the \\(115\\) tiles left by \\(70\\).",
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
  title: "Shapes, Perimeter and Area — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "2D shapes and triangles, parallel and perpendicular lines, 3D shapes, views and nets, perimeter, and area with mixed problems — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working backwards from a perimeter or an area to a missing side, combining perimeter with the cost of a fence, and testing whether a statement about a shape is true. Many questions join two ideas, so write your working before you choose. It is untimed. Some questions show a picture of a solid, a net or a stack of cubes, and the rest are described in words and by their side lengths. Lengths are in centimetres and metres, and areas in square centimetres and square metres, always written in full.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
