// Angles, Symmetry and Position — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch10-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch10AnglesSymmetryPositionL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-10-angles-symmetry-position";
const CHAPTER_NAME = "Angles, Symmetry and Position";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Angle types and estimating",
  "C2": "Measuring angles and angles on a line",
  "C3": "Line symmetry",
  "C4": "Rotational symmetry and regular polygons",
  "C5": "Coordinates",
  "C6": "Reflection and translation"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Zoya stands at the top of the park slide facing the steps. She makes a quarter turn to her right, and then she turns \\(15\\) degrees further the same way. A quarter turn is \\(90\\) degrees. How big is her whole turn, and what type of angle is it?",
    "options": [
      {
        "text": "\\(90\\) degrees, a right angle",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Stopped at the quarter turn and treated the extra \\(15\\) degrees as too small to change anything. Those \\(15\\) degrees carry the turn past a right angle.",
        "misconceptionId": "G4-ROTSYM:w1-A"
      },
      {
        "text": "\\(180\\) degrees, a straight line",
        "correct": false,
        "feedback": "Chose \\(180\\) degrees. Counted her two separate turns as two quarter turns, which would make a half turn, instead of adding \\(90\\) degrees and \\(15\\) degrees. The second part of her turn is only \\(15\\) degrees.",
        "misconceptionId": "G4-ROTSYM:w1-B"
      },
      {
        "text": "\\(105\\) degrees, an obtuse angle",
        "correct": true,
        "feedback": "Correct. \\(90\\) degrees and \\(15\\) degrees make \\(105\\) degrees, which is past a right angle and short of a straight line, so the turn is obtuse."
      },
      {
        "text": "\\(75\\) degrees, an acute angle",
        "correct": false,
        "feedback": "Chose \\(75\\) degrees. Took the \\(15\\) degrees away from the quarter turn instead of turning on through it in the same direction. Turning further makes the angle bigger, not smaller.",
        "misconceptionId": "G4-ROTSYM:w1-D"
      }
    ],
    "retryHint": "Add the extra turn to the quarter turn first, then set the total against \\(90\\) degrees and \\(180\\) degrees.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:w1-A",
        "description": "Chose \\(90\\) degrees, a right angle",
        "rootCause": "Order of Rotational Symmetry Miscounted — Stopped at the quarter turn and treated the extra \\(15\\) degrees as too small to change anything.",
        "remediation": "Those \\(15\\) degrees carry the turn past a right angle."
      },
      {
        "misconceptionId": "G4-ROTSYM:w1-B",
        "description": "Chose \\(180\\) degrees, a straight line",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted her two separate turns as two quarter turns, which would make a half turn, instead of adding \\(90\\) degrees and \\(15\\) degrees.",
        "remediation": "The second part of her turn is only \\(15\\) degrees."
      },
      {
        "misconceptionId": "G4-ROTSYM:w1-D",
        "description": "Chose \\(75\\) degrees, an acute angle",
        "rootCause": "Order of Rotational Symmetry Miscounted — Took the \\(15\\) degrees away from the quarter turn instead of turning on through it in the same direction.",
        "remediation": "Turning further makes the angle bigger, not smaller."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "A full turn is \\(360\\) degrees. A tile in a wall pattern has every side the same length, and the smallest turn that fits it onto its own outline is \\(60\\) degrees. Which shape is the tile, and how many sides has it?",
    "options": [
      {
        "text": "An equilateral triangle, with \\(3\\) equal sides.",
        "correct": false,
        "feedback": "Chose \\(3\\) equal sides. Shared \\(180\\) degrees by \\(60\\) degrees instead of sharing the full turn of \\(360\\) degrees by \\(60\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:w2-A"
      },
      {
        "text": "A regular shape with \\(7\\) equal sides.",
        "correct": false,
        "feedback": "Chose \\(7\\) equal sides. Counted the six turns of \\(60\\) degrees that bring the tile round and then added the position it starts in to that count, giving seven sides instead of six.",
        "misconceptionId": "G4-ROTSYM:w2-B"
      },
      {
        "text": "A regular pentagon, with \\(5\\) equal sides.",
        "correct": false,
        "feedback": "Chose \\(5\\) equal sides. Took the first turn of \\(60\\) degrees out of the full turn and shared the \\(300\\) that were left by \\(60\\), so the starting position was dropped from the count.",
        "misconceptionId": "G4-ROTSYM:w2-C"
      },
      {
        "text": "A regular hexagon, with \\(6\\) equal sides.",
        "correct": true,
        "feedback": "Correct. \\(360\\) degrees shared by \\(60\\) degrees is \\(6\\), so six turns of \\(60\\) degrees bring the tile round and the tile has \\(6\\) equal sides."
      }
    ],
    "retryHint": "Count how many turns of \\(60\\) degrees it takes to come all the way back round, then give the tile one side for each turn.",
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:w2-A",
        "description": "Chose An equilateral triangle, with \\(3\\) equal sides.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared \\(180\\) degrees by \\(60\\) degrees instead of sharing the full turn of \\(360\\) degrees by \\(60\\) degrees.",
        "remediation": "Angles together on a straight line add up to 180 degrees: take the angles you know away from 180."
      },
      {
        "misconceptionId": "G4-ROTSYM:w2-B",
        "description": "Chose A regular shape with \\(7\\) equal sides.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the six turns of \\(60\\) degrees that bring the tile round and then added the position it starts in to that count, giving seven sides instead of six.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:w2-C",
        "description": "Chose A regular pentagon, with \\(5\\) equal sides.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Took the first turn of \\(60\\) degrees out of the full turn and shared the \\(300\\) that were left by \\(60\\), so the starting position was dropped from the count.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Angles that lie together on a straight line add up to \\(180\\) degrees. Arjun writes four pairs of angles in his notebook. Which pair of his could lie together on one straight line?",
    "options": [
      {
        "text": "\\(65\\) degrees and \\(115\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(65\\) and \\(115\\) make \\(180\\) degrees, and no other pair here totals \\(180\\) degrees."
      },
      {
        "text": "\\(50\\) degrees and \\(140\\) degrees",
        "correct": false,
        "feedback": "Chose \\(50\\) degrees and \\(140\\) degrees. Checked only that one angle is under a right angle and one over it, without adding them; \\(50\\) and \\(140\\) make \\(190\\), which overshoots a straight line. The total has to be exactly \\(180\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:w3-B"
      },
      {
        "text": "\\(85\\) degrees and \\(85\\) degrees",
        "correct": false,
        "feedback": "Chose \\(85\\) degrees and \\(85\\) degrees. Hunted for two equal angles, taking equality to be the rule for a straight line; \\(85\\) and \\(85\\) make \\(170\\) degrees. Two equal angles fill a line only when each one is \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:w3-C"
      },
      {
        "text": "\\(35\\) degrees and \\(55\\) degrees",
        "correct": false,
        "feedback": "Chose \\(35\\) degrees and \\(55\\) degrees. Added the pair to \\(90\\) degrees and treated a right angle as the whole straight line. A straight line holds \\(180\\) degrees, which \\(65\\) and \\(115\\) fill exactly.",
        "misconceptionId": "G4-ANGLELINE:w3-D"
      }
    ],
    "retryHint": "Add each pair and keep the one whose total is exactly \\(180\\) degrees; a total of \\(90\\) degrees fills only a right angle.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:w3-B",
        "description": "Chose \\(50\\) degrees and \\(140\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Checked only that one angle is under a right angle and one over it, without adding them; \\(50\\) and \\(140\\) make \\(190\\), which overshoots a straight line.",
        "remediation": "The total has to be exactly \\(180\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:w3-C",
        "description": "Chose \\(85\\) degrees and \\(85\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Hunted for two equal angles, taking equality to be the rule for a straight line; \\(85\\) and \\(85\\) make \\(170\\) degrees.",
        "remediation": "Two equal angles fill a line only when each one is \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:w3-D",
        "description": "Chose \\(35\\) degrees and \\(55\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Added the pair to \\(90\\) degrees and treated a right angle as the whole straight line.",
        "remediation": "A straight line holds \\(180\\) degrees, which \\(65\\) and \\(115\\) fill exactly."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "On a treasure hunt Rohan is told that the chest is \\(2\\) steps across and \\(9\\) steps up from the start corner, and he writes the chest's place as (\\(9\\), \\(2\\)). The first number says how far across and the second how far up. What did Rohan do wrong?",
    "options": [
      {
        "text": "He counted the start corner itself as his first step in each direction, so both of his numbers are one too big.",
        "correct": false,
        "feedback": "Chose the start corner counted as a step. Counting the corner as a step would have given \\(3\\) across and \\(10\\) up, which is not what Rohan wrote.",
        "misconceptionId": "G4-COUNT:w4-A"
      },
      {
        "text": "He wrote the up count in front of the across count, so his two numbers sit the wrong way round.",
        "correct": true,
        "feedback": "Correct. The chest is \\(2\\) across and \\(9\\) up, so the pair should be (\\(2\\), \\(9\\)), and Rohan has put the \\(9\\) in the across place and the \\(2\\) in the up place."
      },
      {
        "text": "He counted only the grid lines between the corner and the chest going up, so his up number is one too small.",
        "correct": false,
        "feedback": "Chose the lines between counted. Leaving out the chest's own line going up would have given \\(2\\) across and \\(8\\) up, so neither of Rohan's numbers came from that.",
        "misconceptionId": "G4-INCOMPLETE:w4-C"
      },
      {
        "text": "He added his two counts together and wrote the total as one of the numbers.",
        "correct": false,
        "feedback": "Chose the counts added. Adding \\(2\\) and \\(9\\) makes \\(11\\), and no \\(11\\) appears anywhere in what Rohan wrote.",
        "misconceptionId": "G4-WRONGOP:w4-D"
      }
    ],
    "retryHint": "Write the pair for \\(2\\) steps across and \\(9\\) steps up yourself, then hold it against what Rohan wrote and see which number moved where.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:w4-A",
        "description": "Chose He counted the start corner itself as his first step in each direction, so both of his numbers are one too big.",
        "rootCause": "Counting Off-By-One — Counting the corner as a step would have given \\(3\\) across and \\(10\\) up, which is not what Rohan wrote.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w4-C",
        "description": "Chose He counted only the grid lines between the corner and the chest going up, so his up number is one too small.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out the chest's own line going up would have given \\(2\\) across and \\(8\\) up, so neither of Rohan's numbers came from that.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:w4-D",
        "description": "Chose He added his two counts together and wrote the total as one of the numbers.",
        "rootCause": "Wrong Operation Substituted — Adding \\(2\\) and \\(9\\) makes \\(11\\), and no \\(11\\) appears anywhere in what Rohan wrote.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A rangoli is coloured on a \\(6\\) by \\(6\\) squared grid. The pattern is the same on both sides of the vertical middle line and the same on both sides of the horizontal middle line, and both of those lines run between squares, not through them. One quarter of the grid has \\(5\\) coloured squares in it. How many coloured squares are in the whole rangoli?",
    "options": [
      {
        "text": "The whole rangoli has \\(10\\) coloured squares.",
        "correct": false,
        "feedback": "Chose \\(10\\) squares. Doubled the quarter for the vertical middle line and then stopped, so the horizontal middle line was never used to fill the other two quarters.",
        "misconceptionId": "G4-STOPPED:w5-A"
      },
      {
        "text": "The whole rangoli has \\(15\\) coloured squares.",
        "correct": false,
        "feedback": "Chose \\(15\\) squares. Copied the quarter across the vertical line and across the horizontal line, filling three quarters in all, and left the quarter diagonally opposite empty.",
        "misconceptionId": "G4-WRONGOP:w5-B"
      },
      {
        "text": "The whole rangoli has \\(20\\) coloured squares.",
        "correct": true,
        "feedback": "Correct. The two middle lines cut the grid into \\(4\\) quarters that match, and \\(4\\) fives make \\(20\\) coloured squares."
      },
      {
        "text": "The whole rangoli has \\(5\\) coloured squares.",
        "correct": false,
        "feedback": "Chose \\(5\\) squares. Gave the count for one quarter as the count for the whole rangoli, since every quarter carries the same pattern.",
        "misconceptionId": "G4-CARRY:w5-D"
      }
    ],
    "retryHint": "Count how many matching quarters the two middle lines cut the grid into, then give every quarter the same number of coloured squares.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w5-A",
        "description": "Chose The whole rangoli has \\(10\\) coloured squares.",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Doubled the quarter for the vertical middle line and then stopped, so the horizontal middle line was never used to fill the other two quarters.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:w5-B",
        "description": "Chose The whole rangoli has \\(15\\) coloured squares.",
        "rootCause": "Wrong Operation Substituted — Copied the quarter across the vertical line and across the horizontal line, filling three quarters in all, and left the quarter diagonally opposite empty.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-CARRY:w5-D",
        "description": "Chose The whole rangoli has \\(5\\) coloured squares.",
        "rootCause": "Carry Missed or Doubled When Adding — Gave the count for one quarter as the count for the whole rangoli, since every quarter carries the same pattern.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A robot toy stands at the point R on a floor grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(10\\) up, shown in the picture, and the vertical mirror line shown is the grid line \\(5\\) steps across. The first number says how far across and the second how far up. The robot's place is first reflected in the mirror line, and that reflection is then slid \\(5\\) steps up. Which pair tells where it finishes?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 348\" width=\"447\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 10; point R at (2, 3); a broken straight line labelled mirror line passes through (5, 0) and (5, 10).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 10; point R at (2, 3); a broken straight line labelled mirror line passes through (5, 0) and (5, 10).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"382\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,314 379,309 379,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"174\" y1=\"314\" x2=\"174\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"180\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"90\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"222\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(2\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(8\\)). Slid the robot \\(5\\) steps up and never carried it across the mirror line, so only the second of the two moves was made and the across number stayed at \\(2\\).",
        "misconceptionId": "G4-REFLECT:w6-A"
      },
      {
        "text": "(\\(5\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(8\\)). Moved the robot the \\(3\\) steps as far as the mirror line rather than the same distance beyond it, and then slid that place \\(5\\) steps up.",
        "misconceptionId": "G4-REFLECT:w6-B"
      },
      {
        "text": "(\\(8\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(3\\)). Reflected the robot across the mirror line correctly and then stopped, leaving out the slide of \\(5\\) steps up that the second move asks for.",
        "misconceptionId": "G4-REFLECT:w6-C"
      },
      {
        "text": "(\\(8\\), \\(8\\))",
        "correct": true,
        "feedback": "Correct. R is \\(5 − 2 = 3\\) steps from the mirror line, so the reflection is at \\(5 + 3 = 8\\) across and \\(3\\) up; sliding that \\(5\\) steps up gives \\(3 + 5 = 8\\), so the robot finishes at (\\(8\\), \\(8\\))."
      }
    ],
    "retryHint": "Do the two moves one at a time: count the steps from the robot to the mirror line and the same number past it, write that pair down, and only then count upwards.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:w6-A",
        "description": "Chose (\\(2\\), \\(8\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Slid the robot \\(5\\) steps up and never carried it across the mirror line, so only the second of the two moves was made and the across number stayed at \\(2\\).",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:w6-B",
        "description": "Chose (\\(5\\), \\(8\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Moved the robot the \\(3\\) steps as far as the mirror line rather than the same distance beyond it, and then slid that place \\(5\\) steps up.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:w6-C",
        "description": "Chose (\\(8\\), \\(3\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Reflected the robot across the mirror line correctly and then stopped, leaving out the slide of \\(5\\) steps up that the second move asks for.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Kabir writes on the school board that both diagonals of a rectangle fold it into halves that fit, so a rectangle which is not a square has \\(4\\) lines of symmetry. Is Kabir right, and why?",
    "options": [
      {
        "text": "No, because a rectangle has \\(2\\) lines of symmetry, and a diagonal cuts it into equal halves that do not fit when folded.",
        "correct": true,
        "feedback": "Correct. The two folds through the middles of opposite sides work, but a fold along a diagonal lays a long side onto a short side, so a rectangle has \\(2\\) lines of symmetry."
      },
      {
        "text": "Yes, because any line that cuts a shape into two halves of equal size is a line of symmetry.",
        "correct": false,
        "feedback": "Chose Yes from equal halves. Used equal size as the whole test for a fold line, which lets both diagonals in and gives \\(4\\), yet halves of equal size need not fit on top of each other.",
        "misconceptionId": "G4-SYMLINE:w7-B"
      },
      {
        "text": "No, because a rectangle which is not a square has no line of symmetry at all.",
        "correct": false,
        "feedback": "Chose No with none at all. Threw out the diagonals and then threw out the two middle lines with them, leaving the rectangle with no working fold whatever.",
        "misconceptionId": "G4-SYMLINE:w7-C"
      },
      {
        "text": "Yes, because a rectangle has \\(4\\) corners, and each corner of a shape gives one line of symmetry.",
        "correct": false,
        "feedback": "Chose Yes from the corners. Gave the rectangle one line of symmetry for each of its \\(4\\) corners, a counting rule that happens to work for a square and fails for every other rectangle.",
        "misconceptionId": "G4-SYMLINE:w7-D"
      }
    ],
    "retryHint": "Test each line by folding the rectangle along it in your head, and ask whether the two halves land on top of each other, not just whether they are the same size.",
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:w7-B",
        "description": "Chose Yes, because any line that cuts a shape into two halves of equal size is a line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Used equal size as the whole test for a fold line, which lets both diagonals in and gives \\(4\\), yet halves of equal size need not fit on top of each other.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:w7-C",
        "description": "Chose No, because a rectangle which is not a square has no line of symmetry at all.",
        "rootCause": "Lines of Symmetry Miscounted — Threw out the diagonals and then threw out the two middle lines with them, leaving the rectangle with no working fold whatever.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:w7-D",
        "description": "Chose Yes, because a rectangle has \\(4\\) corners, and each corner of a shape gives one line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Gave the rectangle one line of symmetry for each of its \\(4\\) corners, a counting rule that happens to work for a square and fails for every other rectangle.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "At the dot A on Kavya's kolam two angles meet along a straight line, and the one on the left of A measures \\(80\\) degrees. The dot A is \\(3\\) steps to the left of a vertical mirror line, so its matching dot is \\(3\\) steps to the right of that line. A reflection keeps every angle exactly the same size. What does the angle on the left of the matching dot measure?",
    "options": [
      {
        "text": "\\(10\\) degrees",
        "correct": false,
        "feedback": "Chose \\(10\\) degrees. Took the \\(80\\) degrees away from \\(90\\) degrees instead of from \\(180\\) degrees, using a right angle where the two angles in fact lie along a straight line.",
        "misconceptionId": "G4-ANGLELINE:w8-A"
      },
      {
        "text": "\\(100\\) degrees",
        "correct": true,
        "feedback": "Correct. Angles meeting along a straight line add up to \\(180\\) degrees, so the angle on the right of A is \\(180 − 80 = 100\\) degrees. A reflection in a vertical mirror line swaps left and right, so that angle lands on the left of the matching dot, the same size as before."
      },
      {
        "text": "\\(80\\) degrees",
        "correct": false,
        "feedback": "Chose \\(80\\) degrees. Gave the angle on the left of A without swapping sides, but a reflection in a vertical mirror line carries that angle to the right of the matching dot, not the left.",
        "misconceptionId": "G4-REFLECT:w8-C"
      },
      {
        "text": "\\(160\\) degrees",
        "correct": false,
        "feedback": "Chose \\(160\\) degrees. Doubled the \\(80\\) degrees rather than taking it away from the \\(180\\) degrees of a straight line, which counts the first angle twice over.",
        "misconceptionId": "G4-ANGLELINE:w8-D"
      }
    ],
    "retryHint": "Work out the second angle at A first, remembering what two angles along a straight line add up to, and then ask which side of the matching dot a vertical mirror line sends it to.",
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:w8-A",
        "description": "Chose \\(10\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took the \\(80\\) degrees away from \\(90\\) degrees instead of from \\(180\\) degrees, using a right angle where the two angles in fact lie along a straight line.",
        "remediation": "Angles together on a straight line add up to 180 degrees: take the angles you know away from 180."
      },
      {
        "misconceptionId": "G4-REFLECT:w8-C",
        "description": "Chose \\(80\\) degrees",
        "rootCause": "Reflection or Translation Moved Wrongly — Gave the angle on the left of A without swapping sides, but a reflection in a vertical mirror line carries that angle to the right of the matching dot, not the left.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-ANGLELINE:w8-D",
        "description": "Chose \\(160\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Doubled the \\(80\\) degrees rather than taking it away from the \\(180\\) degrees of a straight line, which counts the first angle twice over.",
        "remediation": "Angles together on a straight line add up to 180 degrees: take the angles you know away from 180."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Ishaan is naming the angles he can find on the park see-saw. He says, \"Every angle that is bigger than a right angle is obtuse.\" A right angle is \\(90\\) degrees and a straight line is \\(180\\) degrees. Is Ishaan right, and why?",
    "options": [
      {
        "text": "Yes, because any angle over \\(90\\) degrees has to be obtuse, whatever its size",
        "correct": false,
        "feedback": "Chose Yes. Tested the claim against the lower limit of \\(90\\) degrees only and never tried an angle as large as a straight line. An angle of \\(180\\) degrees breaks the claim.",
        "misconceptionId": "G4-ANGLELINE:d1-A"
      },
      {
        "text": "No, because a straight line of \\(180\\) degrees is bigger than a right angle and is not obtuse",
        "correct": true,
        "feedback": "Correct. An obtuse angle is over \\(90\\) degrees and under \\(180\\) degrees, so the straight line of \\(180\\) degrees beats a right angle without being obtuse, and the claim breaks."
      },
      {
        "text": "Yes, because obtuse means bigger than a right angle, and nothing else needs checking",
        "correct": false,
        "feedback": "Chose Yes. Repeated the first half of the meaning of obtuse and left out the part that keeps the angle under a straight line. Both limits are needed before an angle can be called obtuse.",
        "misconceptionId": "G4-ANGLELINE:d1-C"
      },
      {
        "text": "No, because an angle of exactly \\(90\\) degrees is bigger than a right angle and is not obtuse",
        "correct": false,
        "feedback": "Chose No. Looked for a counter-example and offered \\(90\\) degrees, which is equal to a right angle and not bigger than it. The size that really breaks the claim is \\(180\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d1-D"
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d1-A",
        "description": "Chose Yes, because any angle over \\(90\\) degrees has to be obtuse, whatever its size",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Tested the claim against the lower limit of \\(90\\) degrees only and never tried an angle as large as a straight line.",
        "remediation": "An angle of \\(180\\) degrees breaks the claim."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d1-C",
        "description": "Chose Yes, because obtuse means bigger than a right angle, and nothing else needs checking",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Repeated the first half of the meaning of obtuse and left out the part that keeps the angle under a straight line.",
        "remediation": "Both limits are needed before an angle can be called obtuse."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d1-D",
        "description": "Chose No, because an angle of exactly \\(90\\) degrees is bigger than a right angle and is not obtuse",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Looked for a counter-example and offered \\(90\\) degrees, which is equal to a right angle and not bigger than it.",
        "remediation": "The size that really breaks the claim is \\(180\\) degrees."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "A full turn is \\(360\\) degrees. A square window grille has four equal sides, and a regular shape fits onto its own outline in as many positions as it has sides, counting the position it starts in. Tara writes that the grille fits onto its own outline in \\(2\\) positions, and that \\(360\\) shared by \\(2\\) makes the smallest turn \\(180\\) degrees. Where did Tara go wrong?",
    "options": [
      {
        "text": "She counted \\(2\\) positions for a square grille whose four equal sides give it \\(4\\) positions, so the smallest turn is \\(90\\) degrees and not \\(180\\) degrees.",
        "correct": true,
        "feedback": "Correct. Four equal sides let a quarter turn match as well as a half turn, so the grille fits in \\(4\\) positions, and \\(360\\) degrees shared by \\(4\\) gives \\(90\\) degrees where Tara shared by \\(2\\)."
      },
      {
        "text": "She shared \\(360\\) degrees by the grille's \\(4\\) fold lines instead of by its positions.",
        "correct": false,
        "feedback": "Chose the fold lines shared out. Shared \\(360\\) degrees by the grille's \\(4\\) fold lines, which gives \\(90\\) degrees and not the \\(180\\) degrees Tara wrote, so her count was never a count of fold lines.",
        "misconceptionId": "G4-ANGLELINE:d2-B"
      },
      {
        "text": "She shared a half turn of \\(180\\) degrees among the grille's positions instead of a full turn of \\(360\\) degrees.",
        "correct": false,
        "feedback": "Chose the half turn shared out. Shared \\(180\\) degrees among \\(4\\) positions, which comes to \\(45\\) degrees, nothing like Tara's answer; she did begin from a full turn, and it was her \\(2\\) that was wrong.",
        "misconceptionId": "G4-ANGLELINE:d2-C"
      },
      {
        "text": "She left the position the grille starts in out of her count of positions.",
        "correct": false,
        "feedback": "Chose the starting position left out. Dropped the starting position to leave \\(3\\) positions, and \\(360\\) degrees shared by \\(3\\) is \\(120\\) degrees, so that slip is not the one Tara made either.",
        "misconceptionId": "G4-ROTSYM:d2-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d2-B",
        "description": "Chose She shared \\(360\\) degrees by the grille's \\(4\\) fold lines instead of by its positions.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared \\(360\\) degrees by the grille's \\(4\\) fold lines, which gives \\(90\\) degrees and not the \\(180\\) degrees Tara wrote, so her count was never a count of fold lines.",
        "remediation": "Angles together on a straight line add up to 180 degrees: take the angles you know away from 180."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d2-C",
        "description": "Chose She shared a half turn of \\(180\\) degrees among the grille's positions instead of a full turn of \\(360\\) degrees.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared \\(180\\) degrees among \\(4\\) positions, which comes to \\(45\\) degrees, nothing like Tara's answer; she did begin from a full turn, and it was her \\(2\\) that was wrong.",
        "remediation": "Angles together on a straight line add up to 180 degrees: take the angles you know away from 180."
      },
      {
        "misconceptionId": "G4-ROTSYM:d2-D",
        "description": "Chose She left the position the grille starts in out of her count of positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Dropped the starting position to leave \\(3\\) positions, and \\(360\\) degrees shared by \\(3\\) is \\(120\\) degrees, so that slip is not the one Tara made either.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A book lies open on a desk with one cover pressed down flat, so the desk runs straight away from the spine on both sides. The two angles at the spine are called \\(x\\) and \\(y\\). The angle \\(y\\) is \\(100\\) degrees bigger than the angle \\(x\\), and the two lie together on a straight line, so they add up to \\(180\\) degrees. How big is the angle \\(y\\)?",
    "options": [
      {
        "text": "\\(40\\) degrees",
        "correct": false,
        "feedback": "Chose \\(40\\) degrees. Worked out the smaller angle, \\(x\\), and stopped at that. The \\(100\\) degrees of difference is still to be added, which brings \\(y\\) to \\(140\\) degrees.",
        "misconceptionId": "G4-STOPPED:d3-A"
      },
      {
        "text": "\\(130\\) degrees",
        "correct": false,
        "feedback": "Chose \\(130\\) degrees. Took the \\(100\\) degrees off the \\(180\\) to leave \\(80\\), then added half of the difference, \\(50\\), to that \\(80\\). The \\(80\\) is shared first, giving \\(40\\) for \\(x\\), and \\(y\\) is \\(40\\) and \\(100\\) more.",
        "misconceptionId": "G4-ANGLELINE:d3-B"
      },
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Shared the \\(180\\) degrees into two equal angles and left the \\(100\\) degrees of difference out of the working. Equal angles are right angles, but here \\(y\\) is \\(100\\) degrees bigger, so \\(y\\) is \\(140\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d3-C"
      },
      {
        "text": "\\(140\\) degrees",
        "correct": true,
        "feedback": "Correct. Taking the \\(100\\) degrees of difference off the \\(180\\) leaves \\(80\\) for two equal shares, so \\(x\\) is \\(40\\) and \\(y\\) is \\(40\\) and \\(100\\) more, which is \\(140\\) degrees."
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d3-A",
        "description": "Chose \\(40\\) degrees",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Worked out the smaller angle, \\(x\\), and stopped at that.",
        "remediation": "The \\(100\\) degrees of difference is still to be added, which brings \\(y\\) to \\(140\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d3-B",
        "description": "Chose \\(130\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took the \\(100\\) degrees off the \\(180\\) to leave \\(80\\), then added half of the difference, \\(50\\), to that \\(80\\).",
        "remediation": "The \\(80\\) is shared first, giving \\(40\\) for \\(x\\), and \\(y\\) is \\(40\\) and \\(100\\) more."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d3-C",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared the \\(180\\) degrees into two equal angles and left the \\(100\\) degrees of difference out of the working.",
        "remediation": "Equal angles are right angles, but here \\(y\\) is \\(100\\) degrees bigger, so \\(y\\) is \\(140\\) degrees."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "On a kolam dot grid the corner dot is at the bottom left. Ananya says that the dot \\(4\\) steps across and \\(7\\) steps up and the dot \\(9\\) steps across and \\(7\\) steps up are in the same row, and that it is \\(13\\) steps along the row from one to the other. The first number says how far across and the second how far up. Is Ananya right, and why?",
    "options": [
      {
        "text": "Yes, because both dots are \\(7\\) steps up, and the two across counts \\(4\\) and \\(9\\) add up to \\(13\\) steps.",
        "correct": false,
        "feedback": "Chose the counts added. Added the two across numbers, \\(4 + 9 = 13\\), where a gap along a row needs the smaller across number taken from the bigger.",
        "misconceptionId": "G4-COORD:d4-A"
      },
      {
        "text": "No, because the two dots are in the same column, and the gap along the column is \\(5\\) steps.",
        "correct": false,
        "feedback": "Chose the same column. Matched the two dots by their equal up numbers and called that a column, when dots sharing an up number lie along a row.",
        "misconceptionId": "G4-COORD:d4-B"
      },
      {
        "text": "No, because the two dots are in the same row, but the gap along the row is \\(5\\) steps and not \\(13\\) steps.",
        "correct": true,
        "feedback": "Correct. Both dots are \\(7\\) up, so they share a row, and the gap is \\(9 − 4 = 5\\) steps, which makes her distance wrong."
      },
      {
        "text": "No, because the two dots are in the same row, but the gap is \\(6\\) steps once the dot you start from is counted.",
        "correct": false,
        "feedback": "Chose \\(6\\) steps. Counted the dot at the start of the journey as a step as well as the \\(5\\) gaps, which makes one step too many.",
        "misconceptionId": "G4-COUNT:d4-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d4-A",
        "description": "Chose Yes, because both dots are \\(7\\) steps up, and the two across counts \\(4\\) and \\(9\\) add up to \\(13\\) steps.",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the two across numbers, \\(4 + 9 = 13\\), where a gap along a row needs the smaller across number taken from the bigger.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d4-B",
        "description": "Chose No, because the two dots are in the same column, and the gap along the column is \\(5\\) steps.",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Matched the two dots by their equal up numbers and called that a column, when dots sharing an up number lie along a row.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COUNT:d4-D",
        "description": "Chose No, because the two dots are in the same row, but the gap is \\(6\\) steps once the dot you start from is counted.",
        "rootCause": "Counting Off-By-One — Counted the dot at the start of the journey as a step as well as the \\(5\\) gaps, which makes one step too many.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A window grille is the rectangle ABCD, which is not a square, with its corners named in order round the edge. The picture shows two dashed lines on the grille. Vihaan says the grille has \\(4\\) lines of symmetry, counting the two dashed lines together with the two lines through the middles of opposite sides. Where does Vihaan go wrong?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 316.634 238.528\" width=\"316.634\" height=\"238.528\" role=\"img\" aria-label=\"A rectangle ABCD with four sides; a dashed line through A and C; a second dashed line through B and D.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangle ABCD with four sides; a dashed line through A and C; a second dashed line through B and D.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"80.317,163.835 236.317,163.835 236.317,74.692 80.317,74.692\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"60\" y1=\"175.445\" x2=\"256.634\" y2=\"63.083\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mirror\" x1=\"256.634\" y1=\"175.445\" x2=\"60\" y2=\"63.083\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"71.125\" y=\"173.028\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"245.509\" y=\"173.028\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"245.509\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"71.125\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "He counts the two lines through the middles of opposite sides, but a fold along either of those lands one half of the grille off the other.",
        "correct": false,
        "feedback": "Chose the middle lines. Named the wrong pair as the fault, since those two lines are the rectangle's real folds and each of them does lay one half exactly on the other.",
        "misconceptionId": "G4-COORD:d5-A"
      },
      {
        "text": "He counts \\(4\\) lines, and a rectangle does have \\(4\\), so his count is right and only his reason needs mending.",
        "correct": false,
        "feedback": "Chose the count as right. Carried the square's four folds across to the rectangle, so the total looked sound and only the wording seemed to need repair.",
        "misconceptionId": "G4-SYMLINE:d5-B"
      },
      {
        "text": "He counts the two dashed lines joining opposite corners, but a fold along either one lands a long side on a short side, so the halves do not fit.",
        "correct": true,
        "feedback": "Correct. The two dashed lines are the diagonals, and folding along a diagonal of a rectangle sends a long side onto a short side, so only the two middle lines are folds."
      },
      {
        "text": "He counts \\(4\\) lines when a rectangle which is not a square has only \\(1\\), the line through the middles of its longer pair of sides.",
        "correct": false,
        "feedback": "Chose \\(1\\) line. Allowed only the fold through the middles of the longer sides and threw out the other middle line, which also lays the two halves on each other.",
        "misconceptionId": "G4-SYMLINE:d5-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d5-A",
        "description": "Chose He counts the two lines through the middles of opposite sides, but a fold along either of those lands one half of the grille off the other.",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Named the wrong pair as the fault, since those two lines are the rectangle's real folds and each of them does lay one half exactly on the other.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-SYMLINE:d5-B",
        "description": "Chose He counts \\(4\\) lines, and a rectangle does have \\(4\\), so his count is right and only his reason needs mending.",
        "rootCause": "Lines of Symmetry Miscounted — Carried the square's four folds across to the rectangle, so the total looked sound and only the wording seemed to need repair.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d5-D",
        "description": "Chose He counts \\(4\\) lines when a rectangle which is not a square has only \\(1\\), the line through the middles of its longer pair of sides.",
        "rootCause": "Lines of Symmetry Miscounted — Allowed only the fold through the middles of the longer sides and threw out the other middle line, which also lays the two halves on each other.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "Ishaan starts with the point P shown in the picture, on a studio floor grid that runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(12\\) up. The first number says how far across and the second how far up. He reflects P in the horizontal mirror line shown, the grid line \\(7\\) steps up, and then slides that reflection \\(2\\) steps to the right. He writes his answer as (\\(5\\), \\(7\\)). What went wrong?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 404\" width=\"391\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 12; point P at (3, 5); a broken straight line labelled mirror line passes through (0, 7) and (10, 7).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 12; point P at (3, 5); a broken straight line labelled mirror line passes through (0, 7) and (10, 7).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"326\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,370 323,365 323,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"308\" y=\"168\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"118\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"222\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "He brought the point only as far as the mirror line instead of the same distance past it.",
        "correct": true,
        "feedback": "Correct. P is \\(7 − 5 = 2\\) steps below the mirror line, so the reflection is \\(2\\) steps above it, at \\(7 + 2 = 9\\) up; sliding \\(2\\) to the right gives (\\(5\\), \\(9\\)), while Ishaan stopped the point on the line at \\(7\\)."
      },
      {
        "text": "He added the \\(2\\) steps of the slide to the up number instead of the across number.",
        "correct": false,
        "feedback": "Chose the up number. Checked the wrong half of his working: adding the \\(2\\) to the up number gives (\\(3\\), \\(11\\)), and Ishaan's across number did change, so this is not where he went astray.",
        "misconceptionId": "G4-COORD:d6-B"
      },
      {
        "text": "He slid the reflection \\(2\\) steps to the left instead of \\(2\\) steps to the right.",
        "correct": false,
        "feedback": "Chose the left-hand slide. Pictured the slide going the other way, which would have given (\\(1\\), \\(9\\)), but Ishaan's across number of \\(5\\) is \\(2\\) more than P's \\(3\\), so his slide was the right way.",
        "misconceptionId": "G4-REFLECT:d6-C"
      },
      {
        "text": "He counted the point's own grid line as the first of the \\(2\\) steps of the slide.",
        "correct": false,
        "feedback": "Chose the miscounted slide. Blamed the slide for one lost step, which would have given (\\(4\\), \\(9\\)), yet Ishaan moved a full \\(2\\) steps across and it is his up number of \\(7\\) that is wrong.",
        "misconceptionId": "G4-REFLECT:d6-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d6-B",
        "description": "Chose He added the \\(2\\) steps of the slide to the up number instead of the across number.",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Checked the wrong half of his working: adding the \\(2\\) to the up number gives (\\(3\\), \\(11\\)), and Ishaan's across number did change, so this is not where he went astray.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-REFLECT:d6-C",
        "description": "Chose He slid the reflection \\(2\\) steps to the left instead of \\(2\\) steps to the right.",
        "rootCause": "Reflection or Translation Moved Wrongly — Pictured the slide going the other way, which would have given (\\(1\\), \\(9\\)), but Ishaan's across number of \\(5\\) is \\(2\\) more than P's \\(3\\), so his slide was the right way.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d6-D",
        "description": "Chose He counted the point's own grid line as the first of the \\(2\\) steps of the slide.",
        "rootCause": "Reflection or Translation Moved Wrongly — Blamed the slide for one lost step, which would have given (\\(4\\), \\(9\\)), yet Ishaan moved a full \\(2\\) steps across and it is his up number of \\(7\\) that is wrong.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "At \\(6\\) o'clock Dev looks at the classroom clock and writes: \"The hands make an angle of \\(180\\) degrees. \\(180\\) degrees is bigger than the \\(90\\) degrees of a right angle, so the angle is obtuse.\" An obtuse angle is bigger than a right angle and smaller than a straight line. Where does Dev go wrong?",
    "options": [
      {
        "text": "His size is wrong: at \\(6\\) o'clock the hands make a right angle, so the angle is \\(90\\) degrees",
        "correct": false,
        "feedback": "Chose the size. Swapped the \\(6\\) o'clock angle for the \\(90\\) degrees of \\(3\\) o'clock, when at \\(6\\) o'clock the two hands point opposite ways. His \\(180\\) degrees is correct; it is the name he gives it that is not.",
        "misconceptionId": "G4-ANGLESIZE:d7-A"
      },
      {
        "text": "His type is wrong: he checked only that \\(180\\) degrees is over \\(90\\) degrees, and \\(180\\) degrees is a straight line, not obtuse",
        "correct": true,
        "feedback": "Correct. \\(180\\) degrees passes the first test and fails the second: an obtuse angle must stay under a straight line, and \\(180\\) degrees is exactly a straight line."
      },
      {
        "text": "His comparison is wrong: \\(180\\) degrees should be set against a full turn of \\(360\\) degrees, which makes the angle acute",
        "correct": false,
        "feedback": "Chose the comparison. Set \\(180\\) degrees against a full turn instead of against a straight line and called the angle small for being less than the whole way round. The type is decided by \\(90\\) degrees and \\(180\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d7-C"
      },
      {
        "text": "Nothing is wrong: \\(180\\) degrees is obtuse because it is bigger than a right angle",
        "correct": false,
        "feedback": "Chose nothing is wrong. Agreed with the written working by using the lower limit on its own, just as it does. An obtuse angle must also stop short of a straight line.",
        "misconceptionId": "G4-ANGLELINE:d7-D"
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d7-A",
        "description": "Chose His size is wrong: at \\(6\\) o'clock the hands make a right angle, so the angle is \\(90\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Swapped the \\(6\\) o'clock angle for the \\(90\\) degrees of \\(3\\) o'clock, when at \\(6\\) o'clock the two hands point opposite ways.",
        "remediation": "His \\(180\\) degrees is correct; it is the name he gives it that is not."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d7-C",
        "description": "Chose His comparison is wrong: \\(180\\) degrees should be set against a full turn of \\(360\\) degrees, which makes the angle acute",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Set \\(180\\) degrees against a full turn instead of against a straight line and called the angle small for being less than the whole way round.",
        "remediation": "The type is decided by \\(90\\) degrees and \\(180\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d7-D",
        "description": "Chose Nothing is wrong: \\(180\\) degrees is obtuse because it is bigger than a right angle",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Agreed with the written working by using the lower limit on its own, just as it does.",
        "remediation": "An obtuse angle must also stop short of a straight line."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "A stop sign has eight equal sides. A regular shape has as many lines of symmetry as it has sides, and in one full turn it fits onto its own outline in as many positions as it has sides, counting the position it starts in. Rohan adds the number of lines of symmetry to the number of positions. What total does he get?",
    "options": [
      {
        "text": "\\(24\\) in all: \\(8\\) lines of symmetry, \\(8\\) positions and the \\(8\\) corners as well.",
        "correct": false,
        "feedback": "Chose \\(24\\) in all. Added the sign's eight corners to the lines and the positions, although the question puts together only the lines of symmetry and the positions.",
        "misconceptionId": "G4-ROTSYM:d8-A"
      },
      {
        "text": "\\(8\\) in all: the lines of symmetry and the positions are the same eight things counted once.",
        "correct": false,
        "feedback": "Chose \\(8\\) in all. Took a line of symmetry and a position to be one and the same thing, so the eight sides were counted once rather than once as lines and once as positions. A fold line is a line the sign folds along; a position is a place the sign comes to as it turns.",
        "misconceptionId": "G4-ROTSYM:d8-B"
      },
      {
        "text": "\\(15\\) in all: \\(8\\) lines of symmetry and \\(7\\) positions.",
        "correct": false,
        "feedback": "Chose \\(15\\) in all. Left the starting position out of the count of positions, giving seven, and added that seven to the \\(8\\) lines of symmetry.",
        "misconceptionId": "G4-ROTSYM:d8-C"
      },
      {
        "text": "\\(16\\) in all: \\(8\\) lines of symmetry and \\(8\\) positions.",
        "correct": true,
        "feedback": "Correct. Eight equal sides give \\(8\\) lines of symmetry and \\(8\\) positions, and \\(8\\) added to \\(8\\) makes \\(16\\) in all."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d8-A",
        "description": "Chose \\(24\\) in all: \\(8\\) lines of symmetry, \\(8\\) positions and the \\(8\\) corners as well.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Added the sign's eight corners to the lines and the positions, although the question puts together only the lines of symmetry and the positions.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d8-B",
        "description": "Chose \\(8\\) in all: the lines of symmetry and the positions are the same eight things counted once.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Took a line of symmetry and a position to be one and the same thing, so the eight sides were counted once rather than once as lines and once as positions.",
        "remediation": "A fold line is a line the sign folds along; a position is a place the sign comes to as it turns."
      },
      {
        "misconceptionId": "G4-ROTSYM:d8-C",
        "description": "Chose \\(15\\) in all: \\(8\\) lines of symmetry and \\(7\\) positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Left the starting position out of the count of positions, giving seven, and added that seven to the \\(8\\) lines of symmetry.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Two angles lie together on one straight line, so they add up to \\(180\\) degrees. An acute angle is smaller than a right angle of \\(90\\) degrees, and an obtuse angle is bigger than a right angle but smaller than a straight line. Which of these is true about such a pair of angles?",
    "options": [
      {
        "text": "Both of them can be obtuse, because \\(95\\) degrees and \\(95\\) degrees are each bigger than a right angle.",
        "correct": false,
        "feedback": "Chose the pair of obtuse angles. Checked that each angle passes \\(90\\) degrees but never added them; \\(95\\) and \\(95\\) make \\(190\\), more than a straight line holds. Only one of the two angles can pass \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d9-A"
      },
      {
        "text": "Both of them can be acute, because \\(80\\) degrees and \\(80\\) degrees are each smaller than a right angle.",
        "correct": false,
        "feedback": "Chose the pair of acute angles. Tested each angle against a right angle and stopped there; \\(80\\) and \\(80\\) make \\(160\\) degrees, so \\(20\\) degrees of the line is still empty. Two angles under \\(90\\) degrees can never reach \\(180\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d9-B"
      },
      {
        "text": "If one of them is a right angle, the other one must be obtuse.",
        "correct": false,
        "feedback": "Chose the right angle with an obtuse angle. Expected the second angle to be the bigger one once the first is \\(90\\) degrees; \\(180\\) take away \\(90\\) leaves \\(90\\) degrees, which is a right angle and not obtuse. A right angle pairs with a right angle.",
        "misconceptionId": "G4-ANGLELINE:d9-C"
      },
      {
        "text": "If one of them is obtuse, the other one must be acute.",
        "correct": true,
        "feedback": "Correct. An obtuse angle is more than \\(90\\) degrees, so what is left of the \\(180\\) degrees is less than \\(90\\) degrees, which makes the other angle acute."
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d9-A",
        "description": "Chose Both of them can be obtuse, because \\(95\\) degrees and \\(95\\) degrees are each bigger than a right angle.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Checked that each angle passes \\(90\\) degrees but never added them; \\(95\\) and \\(95\\) make \\(190\\), more than a straight line holds.",
        "remediation": "Only one of the two angles can pass \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d9-B",
        "description": "Chose Both of them can be acute, because \\(80\\) degrees and \\(80\\) degrees are each smaller than a right angle.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Tested each angle against a right angle and stopped there; \\(80\\) and \\(80\\) make \\(160\\) degrees, so \\(20\\) degrees of the line is still empty.",
        "remediation": "Two angles under \\(90\\) degrees can never reach \\(180\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d9-C",
        "description": "Chose If one of them is a right angle, the other one must be obtuse.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Expected the second angle to be the bigger one once the first is \\(90\\) degrees; \\(180\\) take away \\(90\\) leaves \\(90\\) degrees, which is a right angle and not obtuse.",
        "remediation": "A right angle pairs with a right angle."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "On a school ground map the corner of the field is at the bottom left. The water tap is at (\\(2\\), \\(3\\)), the sandpit is at (\\(9\\), \\(3\\)) and the flag is at (\\(9\\), \\(8\\)). The first number says how far across and the second how far up. Dev walks along the grid lines from the water tap to the sandpit, and then straight on to the flag. How many steps does he walk altogether?",
    "options": [
      {
        "text": "\\(14\\) steps altogether",
        "correct": false,
        "feedback": "Chose \\(14\\) steps altogether. Counted the grid lines standing along each part of the walk, \\(8\\) and \\(6\\), rather than the gaps between them, which adds one step to each part.",
        "misconceptionId": "G4-GRIDCOUNT:d10-A"
      },
      {
        "text": "\\(7\\) steps altogether",
        "correct": false,
        "feedback": "Chose \\(7\\) steps altogether. Stopped the walk at the sandpit and handed in the first part only, leaving the climb from the sandpit to the flag out of the total.",
        "misconceptionId": "G4-STOPPED:d10-B"
      },
      {
        "text": "\\(12\\) steps altogether",
        "correct": true,
        "feedback": "Correct. The first part of the walk is \\(9 − 2 = 7\\) steps across one row, the second is \\(8 − 3 = 5\\) steps up one column, and \\(7 + 5 = 12\\) steps."
      },
      {
        "text": "\\(13\\) steps altogether",
        "correct": false,
        "feedback": "Chose \\(13\\) steps altogether. Counted the sandpit, where the walk turns the corner, as a step of its own on top of the \\(7\\) steps and the \\(5\\) steps, but the turn happens at a point and crosses no gap.",
        "misconceptionId": "G4-ROTSYM:d10-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:d10-A",
        "description": "Chose \\(14\\) steps altogether",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines standing along each part of the walk, \\(8\\) and \\(6\\), rather than the gaps between them, which adds one step to each part.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-STOPPED:d10-B",
        "description": "Chose \\(7\\) steps altogether",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Stopped the walk at the sandpit and handed in the first part only, leaving the climb from the sandpit to the flag out of the total.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-ROTSYM:d10-D",
        "description": "Chose \\(13\\) steps altogether",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the sandpit, where the walk turns the corner, as a step of its own on top of the \\(7\\) steps and the \\(5\\) steps, but the turn happens at a point and crosses no gap.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A kolam is coloured on an \\(8\\) by \\(8\\) squared grid. The vertical middle line and the horizontal middle line of the grid are both lines of symmetry of the pattern, and both of them run between squares, not through them. The top left quarter of the grid holds \\(7\\) coloured squares. Meera has so far coloured \\(19\\) squares on the whole grid. How many more squares must she colour to finish the kolam?",
    "options": [
      {
        "text": "Meera must colour \\(9\\) more squares.",
        "correct": true,
        "feedback": "Correct. The four matching quarters hold \\(4\\) sevens, which is \\(28\\) squares in the finished kolam, and \\(28\\) take away \\(19\\) leaves \\(9\\) still to colour."
      },
      {
        "text": "Meera must colour \\(21\\) more squares.",
        "correct": false,
        "feedback": "Chose \\(21\\) squares. Took the \\(7\\) squares of the top left quarter away from the \\(28\\) of the whole kolam, instead of taking away the \\(19\\) squares already coloured.",
        "misconceptionId": "G4-OPSWAP:d11-B"
      },
      {
        "text": "Meera must colour \\(28\\) more squares.",
        "correct": false,
        "feedback": "Chose \\(28\\) squares. Worked out the whole kolam as \\(4\\) sevens and gave that as the answer, leaving the \\(19\\) squares already coloured out of the sum.",
        "misconceptionId": "G4-OTHER:d11-C"
      },
      {
        "text": "Meera must colour \\(12\\) more squares.",
        "correct": false,
        "feedback": "Chose \\(12\\) squares. Took the quarter's \\(7\\) away from the \\(19\\) already coloured, which answers how many coloured squares lie outside the top left quarter.",
        "misconceptionId": "G4-OTHER:d11-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d11-B",
        "description": "Chose Meera must colour \\(21\\) more squares.",
        "rootCause": "Wrong Operation Substituted — Took the \\(7\\) squares of the top left quarter away from the \\(28\\) of the whole kolam, instead of taking away the \\(19\\) squares already coloured.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:d11-C",
        "description": "Chose Meera must colour \\(28\\) more squares.",
        "rootCause": "Not Yet Grouped (Grade 4) — Worked out the whole kolam as \\(4\\) sevens and gave that as the answer, leaving the \\(19\\) squares already coloured out of the sum.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d11-D",
        "description": "Chose Meera must colour \\(12\\) more squares.",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the quarter's \\(7\\) away from the \\(19\\) already coloured, which answers how many coloured squares lie outside the top left quarter.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "On the village map grid shown in the picture, which runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(8\\) up, a hut stands at the point H, and a canal runs along the vertical mirror line shown, the grid line \\(7\\) steps across. The first number says how far across and the second how far up. A second hut is built at the reflection of H in the canal. From that second hut a path goes \\(2\\) steps to the left and then \\(4\\) steps up to a water pump. At which pair is the water pump?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 292\" width=\"447\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 8; point H at (2, 2); a broken straight line labelled mirror line passes through (7, 0) and (7, 8).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 8; point H at (2, 2); a broken straight line labelled mirror line passes through (7, 0) and (7, 8).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"230\" y1=\"258\" x2=\"230\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"236\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-H\" cx=\"90\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">H</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(0\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(6\\)). Followed the path from the first hut and never crossed the canal at all, going \\(2\\) steps left to the edge of the map and then \\(4\\) steps up.",
        "misconceptionId": "G4-OTHER:d12-A"
      },
      {
        "text": "(\\(10\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. H is \\(7 − 2 = 5\\) steps from the canal, so the second hut is at \\(7 + 5 = 12\\) across and \\(2\\) up; \\(2\\) steps left give \\(10\\) across, and \\(4\\) steps up give \\(2 + 4 = 6\\), so the pump is at (\\(10\\), \\(6\\))."
      },
      {
        "text": "(\\(12\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(12\\), \\(6\\)). Reflected the hut correctly and then went \\(4\\) steps up, but left out the \\(2\\) steps to the left that come first along the path.",
        "misconceptionId": "G4-REFLECT:d12-C"
      },
      {
        "text": "(\\(5\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(6\\)). Placed the second hut on the canal itself, using the \\(5\\) steps from H to the canal once instead of twice, and then walked the path from there.",
        "misconceptionId": "G4-WRONGOP:d12-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d12-A",
        "description": "Chose (\\(0\\), \\(6\\))",
        "rootCause": "Not Yet Grouped (Grade 4) — Followed the path from the first hut and never crossed the canal at all, going \\(2\\) steps left to the edge of the map and then \\(4\\) steps up.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-REFLECT:d12-C",
        "description": "Chose (\\(12\\), \\(6\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Reflected the hut correctly and then went \\(4\\) steps up, but left out the \\(2\\) steps to the left that come first along the path.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-WRONGOP:d12-D",
        "description": "Chose (\\(5\\), \\(6\\))",
        "rootCause": "Wrong Operation Substituted — Placed the second hut on the canal itself, using the \\(5\\) steps from H to the canal once instead of twice, and then walked the path from there.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Sneha props open the classroom window, and the picture shows the angle between the window and the wall. The angle sits exactly halfway between a right angle of \\(90\\) degrees and a straight line of \\(180\\) degrees. Which estimate is best, and what type of angle is it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 257.593 176.993\" width=\"257.593\" height=\"176.993\" role=\"img\" aria-label=\"2 rays from one point, drawn in order round the point; no angle is marked.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 rays from one point, drawn in order round the point; no angle is marked.</title>\n<line class=\"ray\" x1=\"116.993\" y1=\"116.993\" x2=\"197.593\" y2=\"116.993\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"116.993\" y1=\"116.993\" x2=\"60\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(45\\) degrees, an acute angle",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Halved the right angle rather than looking for the size that is halfway from the right angle to the straight line. Halfway between \\(90\\) degrees and \\(180\\) degrees is well above \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d13-A"
      },
      {
        "text": "\\(110\\) degrees, an obtuse angle",
        "correct": false,
        "feedback": "Chose \\(110\\) degrees. Counted on a short way from the right angle, treating \"halfway\" as a little past \\(90\\) degrees. Halfway is a whole \\(45\\) degrees past \\(90\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:d13-B"
      },
      {
        "text": "\\(135\\) degrees, an obtuse angle",
        "correct": true,
        "feedback": "Correct. Halfway from \\(90\\) degrees to \\(180\\) degrees is \\(45\\) degrees past \\(90\\) degrees, so \\(135\\) degrees, which is over a right angle and under a straight line and so obtuse."
      },
      {
        "text": "\\(170\\) degrees, an obtuse angle",
        "correct": false,
        "feedback": "Chose \\(170\\) degrees. Read \"halfway\" as almost all the way up to the straight line. \\(170\\) degrees is only \\(10\\) degrees from \\(180\\) degrees, which is nothing like halfway.",
        "misconceptionId": "G4-ANGLELINE:d13-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d13-A",
        "description": "Chose \\(45\\) degrees, an acute angle",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Halved the right angle rather than looking for the size that is halfway from the right angle to the straight line.",
        "remediation": "Halfway between \\(90\\) degrees and \\(180\\) degrees is well above \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d13-B",
        "description": "Chose \\(110\\) degrees, an obtuse angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Counted on a short way from the right angle, treating \"halfway\" as a little past \\(90\\) degrees.",
        "remediation": "Halfway is a whole \\(45\\) degrees past \\(90\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d13-D",
        "description": "Chose \\(170\\) degrees, an obtuse angle",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Read \"halfway\" as almost all the way up to the straight line.",
        "remediation": "\\(170\\) degrees is only \\(10\\) degrees from \\(180\\) degrees, which is nothing like halfway."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Ishaan makes this claim: every shape that fits onto its own outline after a turn smaller than a full turn also has a line of symmetry. Is his claim true, and why?",
    "options": [
      {
        "text": "Yes. A shape that fits onto its own outline after a turn can always be folded in half along a line through the dot at its centre.",
        "correct": false,
        "feedback": "Chose Yes with a fold through the centre. Took every turn that fits a shape onto its outline to promise a fold line through the centre as well, but a bent-vane pinwheel turns onto itself and still folds nowhere.",
        "misconceptionId": "G4-ROTSYM:d14-A"
      },
      {
        "text": "No. The block capital letter Z fits onto its own outline after a half turn and has no line of symmetry.",
        "correct": true,
        "feedback": "Correct. A half turn brings the Z's top bar to the bottom and its bottom bar to the top, so the letter matches its outline, and no fold lays one half of the Z on the other."
      },
      {
        "text": "No. A regular hexagon fits onto its own outline after a turn of \\(60\\) degrees and has no line of symmetry.",
        "correct": false,
        "feedback": "Chose No with the hexagon. Took a shape that fits onto its outline after a turn to be a shape without fold lines, yet a regular hexagon folds along \\(6\\) lines, so it cannot show the claim to be false.",
        "misconceptionId": "G4-ROTSYM:d14-C"
      },
      {
        "text": "Yes. A pinwheel with \\(4\\) equal bent vanes fits onto its own outline after a quarter turn, and each vane folds onto the vane opposite it.",
        "correct": false,
        "feedback": "Chose Yes with the pinwheel. Folded one vane onto the vane opposite it, but the two vanes bend in opposite directions once the toy is folded over, so the halves do not lie on each other.",
        "misconceptionId": "G4-SYMLINE:d14-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d14-A",
        "description": "Chose Yes. A shape that fits onto its own outline after a turn can always be folded in half along a line through the dot at its centre.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Took every turn that fits a shape onto its outline to promise a fold line through the centre as well, but a bent-vane pinwheel turns onto itself and still folds nowhere.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d14-C",
        "description": "Chose No. A regular hexagon fits onto its own outline after a turn of \\(60\\) degrees and has no line of symmetry.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Took a shape that fits onto its outline after a turn to be a shape without fold lines, yet a regular hexagon folds along \\(6\\) lines, so it cannot show the claim to be false.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-SYMLINE:d14-D",
        "description": "Chose Yes. A pinwheel with \\(4\\) equal bent vanes fits onto its own outline after a quarter turn, and each vane folds onto the vane opposite it.",
        "rootCause": "Lines of Symmetry Miscounted — Folded one vane onto the vane opposite it, but the two vanes bend in opposite directions once the toy is folded over, so the halves do not lie on each other.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Dev opens a folding chair out until its back and its seat are almost in one straight line. The seat's metal bar runs straight away from the joint on both sides, and the two angles at the joint are called \\(x\\) and \\(y\\). Dev measures \\(x\\): one arm lies along the \\(0\\) mark of the outer scale, which counts \\(0\\) to \\(180\\) from the left, and the other arm lies \\(2\\) small steps past the \\(170\\) mark of that scale, the small steps counting one degree each. Angles on a straight line add up to \\(180\\) degrees. How big is the angle \\(y\\), to the nearest \\(5\\) degrees?",
    "options": [
      {
        "text": "\\(10\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(170\\) and \\(2\\) more make \\(172\\), which is nearer to \\(170\\) than to \\(175\\), and \\(180\\) take away \\(170\\) leaves \\(10\\) degrees."
      },
      {
        "text": "\\(5\\) degrees",
        "correct": false,
        "feedback": "Chose \\(5\\) degrees. Rounded the reading of \\(172\\) up to \\(175\\) before subtracting, as though a reading always climbs to the next mark. \\(172\\) is nearer to \\(170\\), so \\(y\\) is \\(180\\) take away \\(170\\), which is \\(10\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d15-B"
      },
      {
        "text": "\\(15\\) degrees",
        "correct": false,
        "feedback": "Chose \\(15\\) degrees. Counted the \\(2\\) small steps back from the \\(170\\) mark instead of past it, reading \\(168\\) and rounding that to \\(165\\). The steps are counted onwards, so the reading is \\(172\\).",
        "misconceptionId": "G4-WRONGOP:d15-C"
      },
      {
        "text": "\\(170\\) degrees",
        "correct": false,
        "feedback": "Chose \\(170\\) degrees. Gave the angle \\(x\\) that was measured rather than the angle \\(y\\) beside it on the bar. The two angles share \\(180\\) degrees, so \\(y\\) is what is left when \\(170\\) is taken away.",
        "misconceptionId": "G4-WRONGQ:d15-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d15-B",
        "description": "Chose \\(5\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Rounded the reading of \\(172\\) up to \\(175\\) before subtracting, as though a reading always climbs to the next mark.",
        "remediation": "\\(172\\) is nearer to \\(170\\), so \\(y\\) is \\(180\\) take away \\(170\\), which is \\(10\\) degrees."
      },
      {
        "misconceptionId": "G4-WRONGOP:d15-C",
        "description": "Chose \\(15\\) degrees",
        "rootCause": "Wrong Operation Substituted — Counted the \\(2\\) small steps back from the \\(170\\) mark instead of past it, reading \\(168\\) and rounding that to \\(165\\).",
        "remediation": "The steps are counted onwards, so the reading is \\(172\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d15-D",
        "description": "Chose \\(170\\) degrees",
        "rootCause": "Wrong Value Reported — Gave the angle \\(x\\) that was measured rather than the angle \\(y\\) beside it on the bar.",
        "remediation": "The two angles share \\(180\\) degrees, so \\(y\\) is what is left when \\(170\\) is taken away."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a library shelf grid with three corners of a rectangular reading mat, marked P, Q and R. The mat's sides run along the grid lines. The first number says how far across and the second how far up. How many steps is it all the way round the mat?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 236\" width=\"335\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 6; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; point R is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 6; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture; point R is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"270\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,202 267,197 267,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"192\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"202\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) steps all the way round",
        "correct": false,
        "feedback": "Chose \\(8\\) steps all the way round. Multiplied the two side lengths, \\(4 × 2 = 8\\), which measures the squares the mat covers and not the way round its edge.",
        "misconceptionId": "G4-OTHER:d16-A"
      },
      {
        "text": "\\(6\\) steps all the way round",
        "correct": false,
        "feedback": "Chose \\(6\\) steps all the way round. Added one long side and one short side, \\(4 + 2\\), and stopped there, so the two sides opposite them were never walked.",
        "misconceptionId": "G4-STOPPED:d16-B"
      },
      {
        "text": "\\(16\\) steps all the way round",
        "correct": false,
        "feedback": "Chose \\(16\\) steps all the way round. Counted the grid lines along each side rather than the steps between them, making the sides \\(5\\) and \\(3\\), and \\(5 + 3 + 5 + 3 = 16\\).",
        "misconceptionId": "G4-GRIDCOUNT:d16-C"
      },
      {
        "text": "\\(12\\) steps all the way round",
        "correct": true,
        "feedback": "Correct. The fourth corner sits above Q and to the right of R, so the mat is \\(4\\) steps along the bottom and \\(2\\) steps up the side, and \\(4 + 2 + 4 + 2 = 12\\) steps."
      }
    ],
    "backward": "Perimeter of a rectangle, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d16-A",
        "description": "Chose \\(8\\) steps all the way round",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the two side lengths, \\(4 × 2 = 8\\), which measures the squares the mat covers and not the way round its edge.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STOPPED:d16-B",
        "description": "Chose \\(6\\) steps all the way round",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added one long side and one short side, \\(4 + 2\\), and stopped there, so the two sides opposite them were never walked.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d16-C",
        "description": "Chose \\(16\\) steps all the way round",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines along each side rather than the steps between them, making the sides \\(5\\) and \\(3\\), and \\(5 + 3 + 5 + 3 = 16\\).",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A kolam is laid on the square ABCD, with its corners named in order round the edge. The picture shows one dashed line on the square. Ananya says that this dashed line is a line of symmetry, since it cuts the square into two parts. Is Ananya right, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 317.859 305.385\" width=\"317.859\" height=\"305.385\" role=\"img\" aria-label=\"A square ABCD with four sides; a dashed line through A and the midpoint of BC.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A square ABCD with four sides; a dashed line through A and the midpoint of BC.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"80.93,230.692 236.93,230.692 236.93,74.692 80.93,74.692\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"60\" y1=\"241.157\" x2=\"257.859\" y2=\"142.228\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"71.737\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"246.122\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"246.122\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"71.737\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "No, because the line runs from a corner to the middle of a side, while a square's folds through a corner all reach the opposite corner.",
        "correct": true,
        "feedback": "Correct. A square folds along its two middle lines and its two corner to corner lines, and a line from a corner to the middle of a side is neither, so a fold along it leaves part of the square sticking out."
      },
      {
        "text": "Yes, because every line that starts at a corner of a square is a line of symmetry of it.",
        "correct": false,
        "feedback": "Chose Yes from the corner. Took any line setting out from a corner of a square to be a fold line, a rule that holds only for the line reaching the far corner.",
        "misconceptionId": "G4-SYMLINE:d17-B"
      },
      {
        "text": "Yes, because the line goes right across the square from edge to edge, and any line that does so folds it in half.",
        "correct": false,
        "feedback": "Chose Yes from edge to edge. Used going right across as the test for a fold, which would make every line crossing the square a line of symmetry of it.",
        "misconceptionId": "G4-SYMLINE:d17-C"
      },
      {
        "text": "No, because a square has no line of symmetry passing through any of its corners.",
        "correct": false,
        "feedback": "Chose No from the corners. Remembered the square's two middle lines as its only folds and so barred every line through a corner, yet both corner to corner lines are folds.",
        "misconceptionId": "G4-SYMLINE:d17-D"
      }
    ],
    "backward": "Sides and corners of shapes, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d17-B",
        "description": "Chose Yes, because every line that starts at a corner of a square is a line of symmetry of it.",
        "rootCause": "Lines of Symmetry Miscounted — Took any line setting out from a corner of a square to be a fold line, a rule that holds only for the line reaching the far corner.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d17-C",
        "description": "Chose Yes, because the line goes right across the square from edge to edge, and any line that does so folds it in half.",
        "rootCause": "Lines of Symmetry Miscounted — Used going right across as the test for a fold, which would make every line crossing the square a line of symmetry of it.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d17-D",
        "description": "Chose No, because a square has no line of symmetry passing through any of its corners.",
        "rootCause": "Lines of Symmetry Miscounted — Remembered the square's two middle lines as its only folds and so barred every line through a corner, yet both corner to corner lines are folds.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A robot toy stands at the point R shown in the picture, on a floor grid that runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(8\\) up, and it faces to the right along its row. The first number says how far across and the second how far up. The robot slides \\(4\\) steps forward. It then makes a quarter turn to its left, a turn of \\(90\\) degrees, so that it faces up its column, and slides \\(3\\) steps forward. Which pair gives the place where the robot stops?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 292\" width=\"391\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 8; point R at (3, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 8; point R at (3, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"326\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,258 323,253 323,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"118\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(10\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(10\\), \\(2\\)). Added both slides to the across number, \\(3 + 4 + 3\\), as though the quarter turn made no difference, but after the turn the robot travels up its column.",
        "misconceptionId": "G4-REFLECT:d18-A"
      },
      {
        "text": "(\\(6\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(6\\)). Made the quarter turn before the first slide instead of between the two slides, going \\(4\\) steps up and then \\(3\\) steps to the right.",
        "misconceptionId": "G4-REFLECT:d18-B"
      },
      {
        "text": "(\\(6\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(5\\)). Counted the grid line the robot starts on as the first of the \\(4\\) steps forward, so it travelled only \\(3\\) steps before turning and finished one line to the left.",
        "misconceptionId": "G4-GRIDCOUNT:d18-C"
      },
      {
        "text": "(\\(7\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. Sliding \\(4\\) steps to the right takes the robot from (\\(3\\), \\(2\\)) to \\(3 + 4 = 7\\) across, and after the quarter turn the \\(3\\) steps forward are \\(3\\) steps up, giving \\(2 + 3 = 5\\), so it stops at (\\(7\\), \\(5\\))."
      }
    ],
    "backward": "Left and right turns, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d18-A",
        "description": "Chose (\\(10\\), \\(2\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Added both slides to the across number, \\(3 + 4 + 3\\), as though the quarter turn made no difference, but after the turn the robot travels up its column.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d18-B",
        "description": "Chose (\\(6\\), \\(6\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Made the quarter turn before the first slide instead of between the two slides, going \\(4\\) steps up and then \\(3\\) steps to the right.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d18-C",
        "description": "Chose (\\(6\\), \\(5\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid line the robot starts on as the first of the \\(4\\) steps forward, so it travelled only \\(3\\) steps before turning and finished one line to the left.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Tara stands at the signpost by the park gate facing east. She makes a quarter turn to her right, and after that she makes a half turn. A quarter turn is a right angle of \\(90\\) degrees and a half turn is \\(180\\) degrees. Which way is she facing at the end, and how big is her whole turn?",
    "options": [
      {
        "text": "South, and the whole turn is \\(1\\) right angle",
        "correct": false,
        "feedback": "Chose south with \\(1\\) right angle. Stopped after the quarter turn, which brings her from east round to south, and left the half turn out of both answers. The half turn carries her on from south to north.",
        "misconceptionId": "G4-ROTSYM:d19-A"
      },
      {
        "text": "North, and the whole turn is \\(3\\) right angles",
        "correct": true,
        "feedback": "Correct. From east, a quarter turn to the right gives south, and a half turn from south gives north; \\(90\\) degrees and \\(180\\) degrees together are three right angles."
      },
      {
        "text": "East, and the whole turn is \\(4\\) right angles",
        "correct": false,
        "feedback": "Chose east with \\(4\\) right angles. Put the quarter turn and the half turn together as though they made a whole turn back to the start. A quarter turn and a half turn come to three quarter turns, not four.",
        "misconceptionId": "G4-ROTSYM:d19-C"
      },
      {
        "text": "North, and the whole turn is \\(2\\) right angles",
        "correct": false,
        "feedback": "Chose north with \\(2\\) right angles. Tracked the directions correctly but counted only the \\(2\\) right angles of the half turn. The quarter turn adds one more right angle to the total.",
        "misconceptionId": "G4-ROTSYM:d19-D"
      }
    ],
    "backward": "Left and right turns, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d19-A",
        "description": "Chose South, and the whole turn is \\(1\\) right angle",
        "rootCause": "Order of Rotational Symmetry Miscounted — Stopped after the quarter turn, which brings her from east round to south, and left the half turn out of both answers.",
        "remediation": "The half turn carries her on from south to north."
      },
      {
        "misconceptionId": "G4-ROTSYM:d19-C",
        "description": "Chose East, and the whole turn is \\(4\\) right angles",
        "rootCause": "Order of Rotational Symmetry Miscounted — Put the quarter turn and the half turn together as though they made a whole turn back to the start.",
        "remediation": "A quarter turn and a half turn come to three quarter turns, not four."
      },
      {
        "misconceptionId": "G4-ROTSYM:d19-D",
        "description": "Chose North, and the whole turn is \\(2\\) right angles",
        "rootCause": "Order of Rotational Symmetry Miscounted — Tracked the directions correctly but counted only the \\(2\\) right angles of the half turn.",
        "remediation": "The quarter turn adds one more right angle to the total."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "A full turn is \\(360\\) degrees. A rangoli border tile has every side the same length and \\(4\\) lines of symmetry. A regular shape fits onto its own outline in as many positions as it has sides, counting the position it starts in. What is the smallest turn that fits the tile onto its own outline, and what is the tile called?",
    "options": [
      {
        "text": "\\(180\\) degrees, and the tile is a square.",
        "correct": false,
        "feedback": "Chose \\(180\\) degrees with a square. Shared \\(360\\) degrees by the two halves that one fold line cuts the tile into, rather than by the four positions in which the tile fits onto its own outline.",
        "misconceptionId": "G4-ROTSYM:d20-A"
      },
      {
        "text": "\\(45\\) degrees, and the tile is a regular octagon.",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees with a regular octagon. Took each of the \\(4\\) lines of symmetry to run from one corner to the corner opposite it, which needs eight corners, and then shared \\(360\\) degrees by \\(8\\). Two of a square's fold lines cross its sides instead of its corners.",
        "misconceptionId": "G4-ROTSYM:d20-B"
      },
      {
        "text": "\\(90\\) degrees, and the tile is a square.",
        "correct": true,
        "feedback": "Correct. \\(4\\) lines of symmetry mean \\(4\\) equal sides and so \\(4\\) positions, and \\(360\\) degrees shared by \\(4\\) gives a smallest turn of \\(90\\) degrees for a square."
      },
      {
        "text": "\\(120\\) degrees, and the tile is an equilateral triangle.",
        "correct": false,
        "feedback": "Chose \\(120\\) degrees with an equilateral triangle. Counted one of the \\(4\\) lines of symmetry as the point where the lines cross rather than as a line, leaving three lines and a three-sided tile, and shared \\(360\\) degrees by \\(3\\).",
        "misconceptionId": "G4-ROTSYM:d20-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d20-A",
        "description": "Chose \\(180\\) degrees, and the tile is a square.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Shared \\(360\\) degrees by the two halves that one fold line cuts the tile into, rather than by the four positions in which the tile fits onto its own outline.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d20-B",
        "description": "Chose \\(45\\) degrees, and the tile is a regular octagon.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Took each of the \\(4\\) lines of symmetry to run from one corner to the corner opposite it, which needs eight corners, and then shared \\(360\\) degrees by \\(8\\).",
        "remediation": "Two of a square's fold lines cross its sides instead of its corners."
      },
      {
        "misconceptionId": "G4-ROTSYM:d20-D",
        "description": "Chose \\(120\\) degrees, and the tile is an equilateral triangle.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted one of the \\(4\\) lines of symmetry as the point where the lines cross rather than as a line, leaving three lines and a three-sided tile, and shared \\(360\\) degrees by \\(3\\).",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A main road runs straight. A lane and a bus bay leave it at the same place on the same side, so three angles lie together on the road and add up to \\(180\\) degrees. The angle between the road and the lane is \\(70\\) degrees, and the angle between the lane and the bus bay is \\(45\\) degrees. Kabir says the angle between the bus bay and the road on the far side is \\(110\\) degrees. Where did Kabir go wrong?",
    "options": [
      {
        "text": "He shared the \\(180\\) degrees between the three angles instead of using the angles he was given.",
        "correct": false,
        "feedback": "Chose the equal sharing. Shared \\(180\\) degrees three ways, which gives \\(60\\) degrees and not the \\(110\\) degrees Kabir wrote. Kabir used a subtraction, and the angle he missed out was the \\(45\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d21-A"
      },
      {
        "text": "He left the \\(45\\) degrees out and took only the \\(70\\) degrees away from \\(180\\) degrees.",
        "correct": true,
        "feedback": "Correct. \\(180\\) take away \\(70\\) is exactly the \\(110\\) degrees Kabir wrote, so the \\(45\\) degrees never entered his working; the angle is \\(180\\) take away \\(115\\), which is \\(65\\) degrees."
      },
      {
        "text": "He added the two given angles together and gave their total.",
        "correct": false,
        "feedback": "Chose the total of the two angles. Added \\(70\\) and \\(45\\) to make \\(115\\) degrees, which is close to Kabir's answer but not equal to it. Kabir took one angle from \\(180\\) instead of adding anything.",
        "misconceptionId": "G4-ANGLESIZE:d21-C"
      },
      {
        "text": "He took the \\(45\\) degrees away from \\(180\\) degrees and left the \\(70\\) degrees in place.",
        "correct": false,
        "feedback": "Chose the missing \\(70\\) degrees. Took \\(45\\) from \\(180\\), which gives \\(135\\) degrees, so this is not the route to Kabir's \\(110\\) degrees. It was the \\(45\\) degrees, not the \\(70\\) degrees, that he never used.",
        "misconceptionId": "G4-ANGLELINE:d21-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d21-A",
        "description": "Chose He shared the \\(180\\) degrees between the three angles instead of using the angles he was given.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared \\(180\\) degrees three ways, which gives \\(60\\) degrees and not the \\(110\\) degrees Kabir wrote.",
        "remediation": "Kabir used a subtraction, and the angle he missed out was the \\(45\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d21-C",
        "description": "Chose He added the two given angles together and gave their total.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Added \\(70\\) and \\(45\\) to make \\(115\\) degrees, which is close to Kabir's answer but not equal to it.",
        "remediation": "Kabir took one angle from \\(180\\) instead of adding anything."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d21-D",
        "description": "Chose He took the \\(45\\) degrees away from \\(180\\) degrees and left the \\(70\\) degrees in place.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took \\(45\\) from \\(180\\), which gives \\(135\\) degrees, so this is not the route to Kabir's \\(110\\) degrees.",
        "remediation": "It was the \\(45\\) degrees, not the \\(70\\) degrees, that he never used."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a village map on a grid, with the start corner at the bottom left. The well is at point W and the water tank is at point T, and the two are in the same row. A new tap is put exactly halfway between them, in the same row. The first number says how far across and the second how far up. Which of these pairs is the tap?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 236\" width=\"447\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 6; point W is plotted at a grid point, for its coordinates to be read from the picture; point T is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 6; point W is plotted at a grid point, for its coordinates to be read from the picture; point T is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-W\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">W</text>\n<circle class=\"pt\" id=\"pt-T\" cx=\"314\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(6\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. The row keeps the up number \\(3\\), the gap is \\(10 − 2 = 8\\) steps, half of \\(8\\) is \\(4\\), and \\(2 + 4 = 6\\), so the tap is at (\\(6\\), \\(3\\))."
      },
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(3\\)). Halved the \\(8\\) steps correctly to get \\(4\\), then counted those \\(4\\) steps from the start corner instead of from the well.",
        "misconceptionId": "G4-WRONGOP:d22-B"
      },
      {
        "text": "(\\(5\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(3\\)). Halved the water tank's own across number, \\(10\\), and used \\(5\\) as the across number, which ignores where the well stands.",
        "misconceptionId": "G4-COORD:d22-C"
      },
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(6\\)). Found the halfway place correctly and then wrote its up number in front of its across number.",
        "misconceptionId": "G4-COORD:d22-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d22-B",
        "description": "Chose (\\(4\\), \\(3\\))",
        "rootCause": "Wrong Operation Substituted — Halved the \\(8\\) steps correctly to get \\(4\\), then counted those \\(4\\) steps from the start corner instead of from the well.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-COORD:d22-C",
        "description": "Chose (\\(5\\), \\(3\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Halved the water tank's own across number, \\(10\\), and used \\(5\\) as the across number, which ignores where the well stands.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d22-D",
        "description": "Chose (\\(3\\), \\(6\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Found the halfway place correctly and then wrote its up number in front of its across number.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Arjun colours half of a butterfly pattern on squared paper. His half has \\(11\\) coloured squares, and \\(2\\) of those squares lie on the vertical mirror line. He says the whole butterfly has \\(22\\) coloured squares, since he doubles the \\(11\\). Where does Arjun go wrong, and what is the right count?",
    "options": [
      {
        "text": "He makes no mistake, and the whole butterfly has \\(22\\) coloured squares.",
        "correct": false,
        "feedback": "Chose \\(22\\) squares with no mistake. Accepted doubling as the whole method, so the \\(2\\) squares standing on the mirror line were each given a partner they do not have.",
        "misconceptionId": "G4-REFLECT:d23-A"
      },
      {
        "text": "He doubles the \\(11\\) when he should have added the \\(2\\) to it, and the whole butterfly has \\(13\\) coloured squares.",
        "correct": false,
        "feedback": "Chose \\(13\\) squares. Added the \\(2\\) squares on the mirror line to the \\(11\\) instead of carrying the \\(9\\) off the line across, which leaves most of the far half empty.",
        "misconceptionId": "G4-REFLECT:d23-B"
      },
      {
        "text": "He counts the \\(2\\) squares on the mirror line twice, and the whole butterfly has \\(20\\) coloured squares.",
        "correct": true,
        "feedback": "Correct. The \\(9\\) squares off the line come twice and the \\(2\\) on the line come once, so \\(9\\) and \\(9\\) and \\(2\\) make \\(20\\) coloured squares."
      },
      {
        "text": "He takes the \\(2\\) squares on the mirror line out of the pattern, and the whole butterfly has \\(18\\) coloured squares.",
        "correct": false,
        "feedback": "Chose \\(18\\) squares. Dropped the \\(2\\) squares on the mirror line from the pattern and doubled only the \\(9\\) that lie off it, so the middle column lost its colour.",
        "misconceptionId": "G4-REFLECT:d23-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d23-A",
        "description": "Chose He makes no mistake, and the whole butterfly has \\(22\\) coloured squares.",
        "rootCause": "Reflection or Translation Moved Wrongly — Accepted doubling as the whole method, so the \\(2\\) squares standing on the mirror line were each given a partner they do not have.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d23-B",
        "description": "Chose He doubles the \\(11\\) when he should have added the \\(2\\) to it, and the whole butterfly has \\(13\\) coloured squares.",
        "rootCause": "Reflection or Translation Moved Wrongly — Added the \\(2\\) squares on the mirror line to the \\(11\\) instead of carrying the \\(9\\) off the line across, which leaves most of the far half empty.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d23-D",
        "description": "Chose He takes the \\(2\\) squares on the mirror line out of the pattern, and the whole butterfly has \\(18\\) coloured squares.",
        "rootCause": "Reflection or Translation Moved Wrongly — Dropped the \\(2\\) squares on the mirror line from the pattern and doubled only the \\(9\\) that lie off it, so the middle column lost its colour.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "The surface of a still lake lies along the horizontal mirror line shown in the picture, the grid line \\(5\\) steps up, on a grid that runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(12\\) up. A triangle with corners A, B and C stands on the bank above it. The first number says how far across and the second how far up. Tara says that in the water the matching corner of A is at (\\(3\\), \\(2\\)), and that the triangle in the water is the same size as the one on the bank but turned the other way round. Is Tara right, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 404\" width=\"391\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 12; point A at (3, 8); point B at (7, 8); point C at (3, 6); a broken straight line labelled mirror line passes through (0, 5) and (10, 5); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 12; point A at (3, 8); point B at (7, 8); point C at (3, 6); a broken straight line labelled mirror line passes through (0, 5) and (10, 5); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"118,146 230,146 118,202\" fill=\"#1f4fa3\" fill-opacity=\"0.16\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"326\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,370 323,365 323,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"308\" y=\"224\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"230\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"118\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"220\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "No. The matching corner is at (\\(7\\), \\(8\\)), because reflecting in the water line changes how far across a corner is.",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(8\\)). Reflected the across number instead of the up number, counting \\(3\\) past the \\(5\\) of the water line to reach \\(7\\), but a horizontal mirror line leaves the across number alone.",
        "misconceptionId": "G4-REFLECT:d24-A"
      },
      {
        "text": "Yes. The matching corner is there, and the triangle keeps its size and comes out turned over because the water line is parallel to the bottom edge of the grid.",
        "correct": false,
        "feedback": "Chose the parallel reason. Agreed with Tara but gave the wrong ground for what the water does: a reflection keeps a shape the same size and turns it over whichever way the mirror line runs, not because the line is parallel to an edge.",
        "misconceptionId": "G4-REFLECT:d24-B"
      },
      {
        "text": "No. The matching corner is at (\\(3\\), \\(5\\)), because the triangle comes down only as far as the water line.",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(5\\)). Counted the \\(3\\) steps from A down to the water once and stopped there, so the corner would sit on the surface instead of \\(3\\) steps beneath it.",
        "misconceptionId": "G4-STOPPED:d24-C"
      },
      {
        "text": "Yes. A is \\(3\\) steps above the water line, so the matching corner is \\(3\\) steps below it, and a reflection keeps every length while turning the shape the other way round.",
        "correct": true,
        "feedback": "Correct. A is \\(8 − 5 = 3\\) steps above the water, so its matching corner is \\(5 − 3 = 2\\) up, at (\\(3\\), \\(2\\)); every side keeps its length and the triangle in the water is turned the other way round, so both of Tara's statements hold."
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d24-A",
        "description": "Chose No. The matching corner is at (\\(7\\), \\(8\\)), because reflecting in the water line changes how far across a corner is.",
        "rootCause": "Reflection or Translation Moved Wrongly — \\(8\\)).",
        "remediation": "Reflected the across number instead of the up number, counting \\(3\\) past the \\(5\\) of the water line to reach \\(7\\), but a horizontal mirror line leaves the across number alone."
      },
      {
        "misconceptionId": "G4-REFLECT:d24-B",
        "description": "Chose Yes. The matching corner is there, and the triangle keeps its size and comes out turned over because the water line is parallel to the bottom edge of the grid.",
        "rootCause": "Reflection or Translation Moved Wrongly — Agreed with Tara but gave the wrong ground for what the water does: a reflection keeps a shape the same size and turns it over whichever way the mirror line runs, not because the line is parallel to an edge.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-STOPPED:d24-C",
        "description": "Chose No. The matching corner is at (\\(3\\), \\(5\\)), because the triangle comes down only as far as the water line.",
        "rootCause": "Last Step Missing (Stopped Too Soon) — \\(5\\)).",
        "remediation": "Counted the \\(3\\) steps from A down to the water once and stopped there, so the corner would sit on the surface instead of \\(3\\) steps beneath it."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "The picture shows the angle between the flap of Meera's school bag and the back of the bag. The flap has gone past halfway from a right angle of \\(90\\) degrees towards a straight line of \\(180\\) degrees, but it is not nearly flat yet. Which estimate is best, and what type of angle is it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 270.402 160.3\" width=\"270.402\" height=\"160.3\" role=\"img\" aria-label=\"2 rays from one point, drawn in order round the point; no angle is marked.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 rays from one point, drawn in order round the point; no angle is marked.</title>\n<line class=\"ray\" x1=\"129.802\" y1=\"100.3\" x2=\"210.402\" y2=\"100.3\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"100.3\" x2=\"60\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(45\\) degrees, an acute angle",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Split the right angle itself in two, reading \"halfway\" as half of \\(90\\) degrees and not as half of the way on from \\(90\\) degrees to \\(180\\) degrees. The flap is already open past a right angle.",
        "misconceptionId": "G4-ANGLELINE:r1-A"
      },
      {
        "text": "\\(175\\) degrees, an obtuse angle",
        "correct": false,
        "feedback": "Chose \\(175\\) degrees. Read \"past halfway\" as lying almost flat against the back of the bag. \\(175\\) degrees is \\(5\\) degrees from a straight line, which the question rules out.",
        "misconceptionId": "G4-ANGLESIZE:r1-B"
      },
      {
        "text": "\\(125\\) degrees, an obtuse angle",
        "correct": false,
        "feedback": "Chose \\(125\\) degrees. Stopped a little below halfway when the question puts the flap past it. \\(125\\) degrees is under \\(135\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:r1-C"
      },
      {
        "text": "\\(150\\) degrees, an obtuse angle",
        "correct": true,
        "feedback": "Correct. Halfway from \\(90\\) degrees to \\(180\\) degrees is \\(135\\) degrees, and \\(150\\) degrees is the one estimate that is past that and still clearly short of flat, which makes it obtuse."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing an estimate of an angle from a comparison with a right angle and a straight line and then naming its type.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:r1-A",
        "description": "Chose \\(45\\) degrees, an acute angle",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Split the right angle itself in two, reading \"halfway\" as half of \\(90\\) degrees and not as half of the way on from \\(90\\) degrees to \\(180\\) degrees.",
        "remediation": "The flap is already open past a right angle."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r1-B",
        "description": "Chose \\(175\\) degrees, an obtuse angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Read \"past halfway\" as lying almost flat against the back of the bag.",
        "remediation": "\\(175\\) degrees is \\(5\\) degrees from a straight line, which the question rules out."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r1-C",
        "description": "Chose \\(125\\) degrees, an obtuse angle",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Stopped a little below halfway when the question puts the flap past it.",
        "remediation": "\\(125\\) degrees is under \\(135\\) degrees."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Meera folds a paper star that is a regular hexagon with six equal sides. She counts the fold lines that lay one half of the star exactly on the other, and then she counts the positions in which the star fits onto its own outline in one full turn, counting the position it starts in. How many does she count in all?",
    "options": [
      {
        "text": "\\(36\\) in all: the \\(6\\) fold lines multiplied by the \\(6\\) positions.",
        "correct": false,
        "feedback": "Chose \\(36\\) in all. Multiplied the \\(6\\) fold lines by the \\(6\\) positions, although two counts are put together by adding them, not by multiplying them.",
        "misconceptionId": "G4-ROTSYM:r2-A"
      },
      {
        "text": "\\(12\\) in all: \\(6\\) fold lines and \\(6\\) positions.",
        "correct": true,
        "feedback": "Correct. Six equal sides give \\(6\\) fold lines and \\(6\\) positions, and \\(6\\) added to \\(6\\) makes \\(12\\) in all."
      },
      {
        "text": "\\(18\\) in all: \\(12\\) fold lines and \\(6\\) positions.",
        "correct": false,
        "feedback": "Chose \\(18\\) in all. Counted two fold lines for every side of the star, giving twelve, and added the \\(6\\) positions to that; each fold line of the star serves two sides at once.",
        "misconceptionId": "G4-ROTSYM:r2-C"
      },
      {
        "text": "\\(11\\) in all: \\(6\\) fold lines and \\(5\\) positions.",
        "correct": false,
        "feedback": "Chose \\(11\\) in all. Counted the positions as the five turns that move the star, dropping the position it starts in, and added those five to the \\(6\\) fold lines.",
        "misconceptionId": "G4-ROTSYM:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding the lines of symmetry of a regular shape to the number of positions in which it fits onto its own outline.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:r2-A",
        "description": "Chose \\(36\\) in all: the \\(6\\) fold lines multiplied by the \\(6\\) positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Multiplied the \\(6\\) fold lines by the \\(6\\) positions, although two counts are put together by adding them, not by multiplying them.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r2-C",
        "description": "Chose \\(18\\) in all: \\(12\\) fold lines and \\(6\\) positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted two fold lines for every side of the star, giving twelve, and added the \\(6\\) positions to that; each fold line of the star serves two sides at once.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r2-D",
        "description": "Chose \\(11\\) in all: \\(6\\) fold lines and \\(5\\) positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the positions as the five turns that move the star, dropping the position it starts in, and added those five to the \\(6\\) fold lines.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A narrow service lane leaves a straight main road at a very sharp angle. The two angles between the lane and the road are called \\(x\\) and \\(y\\). The angle \\(y\\) is \\(160\\) degrees bigger than the angle \\(x\\), and the two lie together on the straight road, so they add up to \\(180\\) degrees. How big is the angle \\(y\\)?",
    "options": [
      {
        "text": "\\(10\\) degrees",
        "correct": false,
        "feedback": "Chose \\(10\\) degrees. Stopped at the smaller angle, which is what the equal share of the \\(20\\) degrees gives. The \\(160\\) degrees of difference still has to be added, bringing \\(y\\) to \\(170\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:r3-A"
      },
      {
        "text": "\\(160\\) degrees",
        "correct": false,
        "feedback": "Chose \\(160\\) degrees. Handed back the difference between the two angles as though it were the angle itself. The difference only says how much bigger \\(y\\) is, and \\(y\\) comes out as \\(170\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:r3-B"
      },
      {
        "text": "\\(170\\) degrees",
        "correct": true,
        "feedback": "Correct. Taking the \\(160\\) degrees of difference off the \\(180\\) leaves \\(20\\) for two equal shares, so \\(x\\) is \\(10\\) and \\(y\\) is \\(10\\) and \\(160\\) more, which is \\(170\\) degrees."
      },
      {
        "text": "\\(20\\) degrees",
        "correct": false,
        "feedback": "Chose \\(20\\) degrees. Took the \\(160\\) degrees off the \\(180\\) degrees and gave what was left without sharing it or adding the difference back. Those \\(20\\) degrees are shared into two 10s first, and \\(y\\) is \\(10\\) and \\(160\\) more.",
        "misconceptionId": "G4-ANGLELINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the bigger of two angles on a straight line when one of them is a given number of degrees bigger than the other.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:r3-A",
        "description": "Chose \\(10\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Stopped at the smaller angle, which is what the equal share of the \\(20\\) degrees gives.",
        "remediation": "The \\(160\\) degrees of difference still has to be added, bringing \\(y\\) to \\(170\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r3-B",
        "description": "Chose \\(160\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Handed back the difference between the two angles as though it were the angle itself.",
        "remediation": "The difference only says how much bigger \\(y\\) is, and \\(y\\) comes out as \\(170\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r3-D",
        "description": "Chose \\(20\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took the \\(160\\) degrees off the \\(180\\) degrees and gave what was left without sharing it or adding the difference back.",
        "remediation": "Those \\(20\\) degrees are shared into two 10s first, and \\(y\\) is \\(10\\) and \\(160\\) more."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a classroom seating plan with three corners of a rectangular mat of cushions, marked J, K and L, and the door corner at the bottom left. The mat's sides run along the grid lines. The first number says how far across and the second how far up. How many steps is it all the way round the mat?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 307 320\" width=\"307\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 7 and up from 0 to 9; point J is plotted at a grid point, for its coordinates to be read from the picture; point K is plotted at a grid point, for its coordinates to be read from the picture; point L is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 7 and up from 0 to 9; point J is plotted at a grid point, for its coordinates to be read from the picture; point K is plotted at a grid point, for its coordinates to be read from the picture; point L is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"242\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,286 239,281 239,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"296\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"29\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-J\" cx=\"62\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">J</text>\n<circle class=\"pt\" id=\"pt-K\" cx=\"146\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">K</text>\n<circle class=\"pt\" id=\"pt-L\" cx=\"62\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">L</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) steps all the way round",
        "correct": true,
        "feedback": "Correct. The missing corner lies above K and to the right of L, so the mat is \\(3\\) steps along the bottom and \\(2\\) steps up the side, and \\(3 + 2 + 3 + 2 = 10\\) steps."
      },
      {
        "text": "\\(14\\) steps all the way round",
        "correct": false,
        "feedback": "Chose \\(14\\) steps all the way round. Counted the grid lines along each side instead of the steps, making the sides \\(4\\) and \\(3\\), and \\(4 + 3 + 4 + 3 = 14\\).",
        "misconceptionId": "G4-GRIDCOUNT:r4-B"
      },
      {
        "text": "\\(7\\) steps all the way round",
        "correct": false,
        "feedback": "Chose \\(7\\) steps all the way round. Walked only three sides of the mat, \\(3 + 2 + 2\\), and left out the side facing the door corner.",
        "misconceptionId": "G4-INCOMPLETE:r4-C"
      },
      {
        "text": "\\(6\\) steps all the way round",
        "correct": false,
        "feedback": "Chose \\(6\\) steps all the way round. Doubled the long side, \\(3 + 3\\), and left the two short sides out of the journey altogether.",
        "misconceptionId": "G4-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the fourth corner of a rectangle on a grid and then the number of steps all the way round it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:r4-B",
        "description": "Chose \\(14\\) steps all the way round",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines along each side instead of the steps, making the sides \\(4\\) and \\(3\\), and \\(4 + 3 + 4 + 3 = 14\\).",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r4-C",
        "description": "Chose \\(7\\) steps all the way round",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Walked only three sides of the mat, \\(3 + 2 + 2\\), and left out the side facing the door corner.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:r4-D",
        "description": "Chose \\(6\\) steps all the way round",
        "rootCause": "Not Yet Grouped (Grade 4) — Doubled the long side, \\(3 + 3\\), and left the two short sides out of the journey altogether.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A paper-cut Diwali decoration is made from a \\(6\\) by \\(6\\) squared grid. The vertical middle line and the horizontal middle line of the grid are both lines of symmetry of the cut pattern, and both of them run between squares, not through them. One quarter of the grid has \\(4\\) cut squares in it. How many squares of the whole grid are left uncut?",
    "options": [
      {
        "text": "The grid has \\(20\\) squares that are left uncut.",
        "correct": true,
        "feedback": "Correct. The four matching quarters hold \\(4\\) fours, which is \\(16\\) cut squares, and the grid holds \\(6\\) sixes, which is \\(36\\) squares, so \\(36\\) take away \\(16\\) leaves \\(20\\) uncut."
      },
      {
        "text": "The grid has \\(16\\) squares that are left uncut.",
        "correct": false,
        "feedback": "Chose \\(16\\) squares. Worked out the cut squares of the whole grid as \\(4\\) fours and offered that count, although the question asks for the squares left alone.",
        "misconceptionId": "G4-SYMLINE:r5-B"
      },
      {
        "text": "The grid has \\(32\\) squares that are left uncut.",
        "correct": false,
        "feedback": "Chose \\(32\\) squares. Took away only the \\(4\\) cut squares of the one quarter from the \\(36\\) squares of the grid, leaving the other three quarters of the pattern uncounted.",
        "misconceptionId": "G4-SYMLINE:r5-C"
      },
      {
        "text": "The grid has \\(28\\) squares that are left uncut.",
        "correct": false,
        "feedback": "Chose \\(28\\) squares. Doubled the quarter's \\(4\\) to get \\(8\\) cut squares, as though the pattern had one line of symmetry rather than two, and took \\(8\\) from \\(36\\).",
        "misconceptionId": "G4-SYMLINE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building the whole of a pattern with two lines of symmetry from one quarter and then settling a second count from it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:r5-B",
        "description": "Chose The grid has \\(16\\) squares that are left uncut.",
        "rootCause": "Lines of Symmetry Miscounted — Worked out the cut squares of the whole grid as \\(4\\) fours and offered that count, although the question asks for the squares left alone.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r5-C",
        "description": "Chose The grid has \\(32\\) squares that are left uncut.",
        "rootCause": "Lines of Symmetry Miscounted — Took away only the \\(4\\) cut squares of the one quarter from the \\(36\\) squares of the grid, leaving the other three quarters of the pattern uncounted.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r5-D",
        "description": "Chose The grid has \\(28\\) squares that are left uncut.",
        "rootCause": "Lines of Symmetry Miscounted — Doubled the quarter's \\(4\\) to get \\(8\\) cut squares, as though the pattern had one line of symmetry rather than two, and took \\(8\\) from \\(36\\).",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "Vihaan starts with the kolam dot D shown in the picture, on a dot grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(10\\) up. The first number says how far across and the second how far up. He reflects D in the vertical mirror line shown, the grid line \\(7\\) steps across, and then slides that reflection \\(3\\) steps down. He writes his answer as (\\(4\\), \\(3\\)). What went wrong?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 348\" width=\"447\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 10; point D at (4, 6); a broken straight line labelled mirror line passes through (7, 0) and (7, 10).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 10; point D at (4, 6); a broken straight line labelled mirror line passes through (7, 0) and (7, 10).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"382\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,314 379,309 379,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"230\" y1=\"314\" x2=\"230\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"236\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "He brought the dot only as far as the mirror line instead of the same distance past it.",
        "correct": false,
        "feedback": "Chose the stop at the line. Would have given (\\(7\\), \\(3\\)), which does show the dot on the mirror line, but Vihaan's across number of \\(4\\) is the dot's own and never reached the line at all.",
        "misconceptionId": "G4-REFLECT:r6-A"
      },
      {
        "text": "He slid the dot \\(3\\) steps down but left it on its own side of the mirror line.",
        "correct": true,
        "feedback": "Correct. D is \\(7 − 4 = 3\\) steps from the mirror line, so the reflection is at \\(7 + 3 = 10\\) across; sliding \\(3\\) steps down gives \\(6 − 3 = 3\\) up, that is (\\(10\\), \\(3\\)), while Vihaan kept the across number at \\(4\\)."
      },
      {
        "text": "He wrote his two numbers the other way round.",
        "correct": false,
        "feedback": "Chose the swapped pair. Turning the right answer round gives (\\(3\\), \\(10\\)), and Vihaan's second number of \\(3\\) is exactly the right one, so his numbers are in the right order.",
        "misconceptionId": "G4-COORD:r6-C"
      },
      {
        "text": "He slid the dot \\(3\\) steps up instead of \\(3\\) steps down.",
        "correct": false,
        "feedback": "Chose the upward slide. Would have given (\\(10\\), \\(9\\)), with the dot carried above its starting row, yet Vihaan's up number of \\(3\\) is \\(3\\) lower than the dot's \\(6\\), so his slide went the right way.",
        "misconceptionId": "G4-REFLECT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the step a child got wrong when a reflection was followed by a slide.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:r6-A",
        "description": "Chose He brought the dot only as far as the mirror line instead of the same distance past it.",
        "rootCause": "Reflection or Translation Moved Wrongly — Would have given (\\(7\\), \\(3\\)), which does show the dot on the mirror line, but Vihaan's across number of \\(4\\) is the dot's own and never reached the line at all.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-COORD:r6-C",
        "description": "Chose He wrote his two numbers the other way round.",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Turning the right answer round gives (\\(3\\), \\(10\\)), and Vihaan's second number of \\(3\\) is exactly the right one, so his numbers are in the right order.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-REFLECT:r6-D",
        "description": "Chose He slid the dot \\(3\\) steps up instead of \\(3\\) steps down.",
        "rootCause": "Reflection or Translation Moved Wrongly — Would have given (\\(10\\), \\(9\\)), with the dot carried above its starting row, yet Vihaan's up number of \\(3\\) is \\(3\\) lower than the dot's \\(6\\), so his slide went the right way.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Meera stands in the classroom doorway, facing west along the corridor. She makes a quarter turn to her right, and then one more quarter turn to her right. A quarter turn is a right angle of \\(90\\) degrees. Which way is she facing at the end, and how big is her whole turn?",
    "options": [
      {
        "text": "North, and her whole turn is \\(1\\) right angle",
        "correct": false,
        "feedback": "Chose north with \\(1\\) right angle. Gave the direction and the size reached halfway through, when only one of the two turns had been made. The question asks where she is after both of them.",
        "misconceptionId": "G4-ROTSYM:r7-A"
      },
      {
        "text": "West, and her whole turn is \\(4\\) right angles",
        "correct": false,
        "feedback": "Chose west with \\(4\\) right angles. Counted one right angle for each compass direction named on the way round, which comes to four and lands her back on west. There are only two turns, so only two right angles.",
        "misconceptionId": "G4-ANGLESIZE:r7-B"
      },
      {
        "text": "East, and her whole turn is \\(2\\) right angles",
        "correct": true,
        "feedback": "Correct. From west, a quarter turn to the right gives north and another gives east, and two right angles of \\(90\\) degrees make up her whole turn."
      },
      {
        "text": "North, and her whole turn is \\(2\\) right angles",
        "correct": false,
        "feedback": "Chose north with \\(2\\) right angles. Added both quarter turns into the total but followed only the first of them round the compass. The second turn moves her on from north to east.",
        "misconceptionId": "G4-ROTSYM:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for tracking the direction faced after two turns and adding those turns up in right angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:r7-A",
        "description": "Chose North, and her whole turn is \\(1\\) right angle",
        "rootCause": "Order of Rotational Symmetry Miscounted — Gave the direction and the size reached halfway through, when only one of the two turns had been made.",
        "remediation": "The question asks where she is after both of them."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r7-B",
        "description": "Chose West, and her whole turn is \\(4\\) right angles",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Counted one right angle for each compass direction named on the way round, which comes to four and lands her back on west.",
        "remediation": "There are only two turns, so only two right angles."
      },
      {
        "misconceptionId": "G4-ROTSYM:r7-D",
        "description": "Chose North, and her whole turn is \\(2\\) right angles",
        "rootCause": "Order of Rotational Symmetry Miscounted — Added both quarter turns into the total but followed only the first of them round the compass.",
        "remediation": "The second turn moves her on from north to east."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Diya makes this claim: every shape that has a line of symmetry also fits onto its own outline after a turn smaller than a full turn. Is her claim true, and why?",
    "options": [
      {
        "text": "Yes. A shape with a line of symmetry has two halves that match, and turning one half onto the other fits the shape onto its own outline.",
        "correct": false,
        "feedback": "Chose Yes with the matching halves. Treated the fold that lays one half on the other as a turn, but a fold flips a shape over while a turn keeps it the same way up.",
        "misconceptionId": "G4-ROTSYM:r8-A"
      },
      {
        "text": "Yes. The block capital letter T has a line of symmetry, and a half turn of the T gives the same letter again.",
        "correct": false,
        "feedback": "Chose Yes with the letter T. Turned the T a half turn and read its bar as still lying across the top; a half turn carries the bar to the bottom, where the letter no longer matches its outline.",
        "misconceptionId": "G4-ROTSYM:r8-B"
      },
      {
        "text": "No. The block capital letter H has two lines of symmetry and fits onto its own outline only after a full turn.",
        "correct": false,
        "feedback": "Chose No with the letter H. Allowed the H only a full turn, yet a half turn swaps its two upright strokes and the letter matches its outline, so the H cannot show the claim to be false.",
        "misconceptionId": "G4-ROTSYM:r8-C"
      },
      {
        "text": "No. An isosceles triangle with exactly two equal sides has \\(1\\) line of symmetry and fits onto its own outline only after a full turn.",
        "correct": true,
        "feedback": "Correct. The isosceles triangle folds along the line through the corner between its two equal sides, and every turn smaller than a full turn lifts those two sides off the outline."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim that ties fitting onto itself after a turn to having a line of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:r8-A",
        "description": "Chose Yes. A shape with a line of symmetry has two halves that match, and turning one half onto the other fits the shape onto its own outline.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Treated the fold that lays one half on the other as a turn, but a fold flips a shape over while a turn keeps it the same way up.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r8-B",
        "description": "Chose Yes. The block capital letter T has a line of symmetry, and a half turn of the T gives the same letter again.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Turned the T a half turn and read its bar as still lying across the top; a half turn carries the bar to the bottom, where the letter no longer matches its outline.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r8-C",
        "description": "Chose No. The block capital letter H has two lines of symmetry and fits onto its own outline only after a full turn.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Allowed the H only a full turn, yet a half turn swaps its two upright strokes and the letter matches its outline, so the H cannot show the claim to be false.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Ananya lays her ruler and her pencil on a straight line in her notebook so that both meet the line at the same place, on the same side, making three angles that lie together on the line and add up to \\(180\\) degrees. The angle between the line and the ruler is \\(55\\) degrees, and the angle between the ruler and the pencil is \\(20\\) degrees. Ananya says the angle between the pencil and the line on the far side is \\(75\\) degrees. Where did Ananya go wrong?",
    "options": [
      {
        "text": "She added the two given angles together and gave their total as the third angle.",
        "correct": true,
        "feedback": "Correct. \\(55\\) and \\(20\\) make exactly the \\(75\\) degrees Ananya wrote, so she added where she should have subtracted; the angle is \\(180\\) take away \\(75\\), which is \\(105\\) degrees."
      },
      {
        "text": "She left the \\(20\\) degrees out and took only the \\(55\\) degrees away from \\(180\\) degrees.",
        "correct": false,
        "feedback": "Chose the missing \\(20\\) degrees. Took \\(55\\) from \\(180\\), which gives \\(125\\) degrees, so this cannot be how Ananya reached \\(75\\) degrees. She never subtracted at all.",
        "misconceptionId": "G4-ANGLELINE:r9-B"
      },
      {
        "text": "She shared the \\(180\\) degrees between the three angles instead of using the angles she was given.",
        "correct": false,
        "feedback": "Chose the equal sharing. Split \\(180\\) degrees three ways to get \\(60\\) degrees, which is not the answer Ananya wrote down. Her working used both given angles, but joined them instead of taking them off.",
        "misconceptionId": "G4-ANGLELINE:r9-C"
      },
      {
        "text": "She took the two given angles away from \\(90\\) degrees instead of from \\(180\\) degrees.",
        "correct": false,
        "feedback": "Chose the right angle as the total. Took \\(55\\) and \\(20\\) from \\(90\\), which leaves \\(15\\) degrees, nothing like the \\(75\\) degrees Ananya wrote. Her \\(75\\) came from putting the two angles together, not from any subtraction.",
        "misconceptionId": "G4-ANGLESIZE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where a child went wrong in filling a straight line with three angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:r9-B",
        "description": "Chose She left the \\(20\\) degrees out and took only the \\(55\\) degrees away from \\(180\\) degrees.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took \\(55\\) from \\(180\\), which gives \\(125\\) degrees, so this cannot be how Ananya reached \\(75\\) degrees.",
        "remediation": "She never subtracted at all."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r9-C",
        "description": "Chose She shared the \\(180\\) degrees between the three angles instead of using the angles she was given.",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Split \\(180\\) degrees three ways to get \\(60\\) degrees, which is not the answer Ananya wrote down.",
        "remediation": "Her working used both given angles, but joined them instead of taking them off."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r9-D",
        "description": "Chose She took the two given angles away from \\(90\\) degrees instead of from \\(180\\) degrees.",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Took \\(55\\) and \\(20\\) from \\(90\\), which leaves \\(15\\) degrees, nothing like the \\(75\\) degrees Ananya wrote.",
        "remediation": "Her \\(75\\) came from putting the two angles together, not from any subtraction."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a park map on a grid, with the gate corner at the bottom left. The drinking tap is at point G and the duck pond is at point D, and the two are in the same column. A lamp post is put exactly halfway between them, in the same column. The first number says how far across and the second how far up. What is the pair for the lamp post?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 404\" width=\"335\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 12; point G is plotted at a grid point, for its coordinates to be read from the picture; point D is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 12; point G is plotted at a grid point, for its coordinates to be read from the picture; point D is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"270\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,370 267,365 267,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-G\" cx=\"174\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"360\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">G</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"174\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(6\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(5\\)). Worked out the halfway place and then wrote its up number at the front of the pair, so the two numbers changed places.",
        "misconceptionId": "G4-COORD:r10-A"
      },
      {
        "text": "(\\(5\\), \\(12\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(12\\)). Added the two up numbers, \\(1 + 11 = 12\\), and never halved anything, so the answer landed beyond the duck pond.",
        "misconceptionId": "G4-COORD:r10-B"
      },
      {
        "text": "(\\(5\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. The column keeps the across number \\(5\\), the gap is \\(11 − 1 = 10\\) steps, half of \\(10\\) is \\(5\\), and \\(1 + 5 = 6\\), so the lamp post is at (\\(5\\), \\(6\\))."
      },
      {
        "text": "(\\(5\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(7\\)). Counted the \\(5\\) halfway steps starting on the line above the drinking tap, which pushes the lamp post one line too high.",
        "misconceptionId": "G4-ANGLESIZE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the point exactly halfway between two points on one row or column.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:r10-A",
        "description": "Chose (\\(6\\), \\(5\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Worked out the halfway place and then wrote its up number at the front of the pair, so the two numbers changed places.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:r10-B",
        "description": "Chose (\\(5\\), \\(12\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the two up numbers, \\(1 + 11 = 12\\), and never halved anything, so the answer landed beyond the duck pond.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r10-D",
        "description": "Chose (\\(5\\), \\(7\\))",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Counted the \\(5\\) halfway steps starting on the line above the drinking tap, which pushes the lamp post one line too high.",
        "remediation": "Compare the angle with a right angle (90 degrees): smaller is acute, between 90 and 180 is obtuse."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Kavya cuts a decoration in the shape of the equilateral triangle ABC, whose three sides are the same length and whose corners are named in order round the edge. One dashed line lies across the decoration in the picture. Kavya says a fold along that line would make the two halves fit exactly. Is Kavya right, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275.507 255.8\" width=\"275.507\" height=\"255.8\" role=\"img\" aria-label=\"A regular triangle ABC with three sides; a dashed line through the centre, horizontal.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A regular triangle ABC with three sides; a dashed line through the centre, horizontal.</title>\n<polygon class=\"shape\" data-names=\"ABC\" points=\"76.958,183.8 198.548,183.8 137.753,78.5\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"73.823\" y1=\"148.7\" x2=\"201.683\" y2=\"148.7\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"190.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"209.807\" y=\"190.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"137.753\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "Yes, because the line passes through the middle of the triangle, and every line through the middle of a shape folds it in half.",
        "correct": false,
        "feedback": "Chose Yes from the middle. Treated any line through the middle of a shape as a fold line, which is true of a square's middle lines but not of a line lying across an equilateral triangle.",
        "misconceptionId": "G4-SYMLINE:r11-A"
      },
      {
        "text": "No, because the line misses all three corners, while the only folds of an equilateral triangle run from a corner to the middle of the opposite side.",
        "correct": true,
        "feedback": "Correct. Each fold of an equilateral triangle starts at a corner and ends at the middle of the side opposite, and a line reaching no corner leaves a sharp point hanging outside the other half."
      },
      {
        "text": "Yes, because an equilateral triangle has three lines of symmetry, so a line lying across it is bound to be one of them.",
        "correct": false,
        "feedback": "Chose Yes from the count. Knew the triangle has three folds and assumed the line shown had to be one of the three, without ever checking where its two ends sit.",
        "misconceptionId": "G4-SYMLINE:r11-C"
      },
      {
        "text": "No, because an equilateral triangle has only one line of symmetry, the fold from its top corner.",
        "correct": false,
        "feedback": "Chose No with one line. Gave the equilateral triangle the single fold of an isosceles triangle, and so lost the folds coming from its other two corners.",
        "misconceptionId": "G4-SYMLINE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim that a dashed line on a shape is a line of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:r11-A",
        "description": "Chose Yes, because the line passes through the middle of the triangle, and every line through the middle of a shape folds it in half.",
        "rootCause": "Lines of Symmetry Miscounted — Treated any line through the middle of a shape as a fold line, which is true of a square's middle lines but not of a line lying across an equilateral triangle.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r11-C",
        "description": "Chose Yes, because an equilateral triangle has three lines of symmetry, so a line lying across it is bound to be one of them.",
        "rootCause": "Lines of Symmetry Miscounted — Knew the triangle has three folds and assumed the line shown had to be one of the three, without ever checking where its two ends sit.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r11-D",
        "description": "Chose No, because an equilateral triangle has only one line of symmetry, the fold from its top corner.",
        "rootCause": "Lines of Symmetry Miscounted — Gave the equilateral triangle the single fold of an isosceles triangle, and so lost the folds coming from its other two corners.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A studio mirror stands along the vertical mirror line shown in the picture, the grid line \\(5\\) steps across, on a floor grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(8\\) up. A card cut as a triangle with corners P, Q and S stands in front of it. The first number says how far across and the second how far up. Dev says that in the mirror the corner P is at (\\(8\\), \\(3\\)) and that the card in the mirror is the same size and the same way round as the real one. Is Dev right, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 292\" width=\"447\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 8; point P at (2, 3); point Q at (4, 3); point S at (2, 6); a broken straight line labelled mirror line passes through (5, 0) and (5, 8); the object shape with vertices P, Q, S is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 8; point P at (2, 3); point Q at (4, 3); point S at (2, 6); a broken straight line labelled mirror line passes through (5, 0) and (5, 8); the object shape with vertices P, Q, S is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"90,174 146,174 90,90\" fill=\"#1f4fa3\" fill-opacity=\"0.16\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"174\" y1=\"258\" x2=\"174\" y2=\"34\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"180\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"192\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"146\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "No. P is in the mirror at (\\(10\\), \\(3\\)), because the new across number is the mirror line's number \\(5\\) counted twice.",
        "correct": false,
        "feedback": "Chose (\\(10\\), \\(3\\)). Doubled the mirror line's number \\(5\\) to reach \\(10\\), instead of counting P's own \\(3\\) steps on past the line, so the corner lands too far from the mirror.",
        "misconceptionId": "G4-REFLECT:r12-A"
      },
      {
        "text": "No. P is in the mirror at (\\(5\\), \\(3\\)), because the corner reaches only as far as the mirror line itself.",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(3\\)). Halted the corner on the mirror line, having used the \\(3\\) steps from P to the line once rather than twice, so the card would be squashed flat against the mirror.",
        "misconceptionId": "G4-REFLECT:r12-B"
      },
      {
        "text": "Yes. P is in the mirror at (\\(8\\), \\(3\\)), and a reflection leaves a card the same size and the same way round as it was.",
        "correct": false,
        "feedback": "Chose the full agreement. Accepted every part of Dev's claim, and the place of P is right, but a shape in a mirror is turned the other way round, which is the one thing a slide would not do.",
        "misconceptionId": "G4-REFLECT:r12-C"
      },
      {
        "text": "No. P is in the mirror at (\\(8\\), \\(3\\)), but the card in the mirror is turned the other way round, not the same way round.",
        "correct": true,
        "feedback": "Correct. P is \\(5 − 2 = 3\\) steps from the mirror, so in the mirror it is at \\(5 + 3 = 8\\) across and \\(3\\) up; the card keeps its size, but a reflection always turns a shape the other way round, so Dev's second statement fails."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about where a reflected shape lands and whether it keeps its size and its way round.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:r12-A",
        "description": "Chose No. P is in the mirror at (\\(10\\), \\(3\\)), because the new across number is the mirror line's number \\(5\\) counted twice.",
        "rootCause": "Reflection or Translation Moved Wrongly — \\(3\\)).",
        "remediation": "Doubled the mirror line's number \\(5\\) to reach \\(10\\), instead of counting P's own \\(3\\) steps on past the line, so the corner lands too far from the mirror."
      },
      {
        "misconceptionId": "G4-REFLECT:r12-B",
        "description": "Chose No. P is in the mirror at (\\(5\\), \\(3\\)), because the corner reaches only as far as the mirror line itself.",
        "rootCause": "Reflection or Translation Moved Wrongly — \\(3\\)).",
        "remediation": "Halted the corner on the mirror line, having used the \\(3\\) steps from P to the line once rather than twice, so the card would be squashed flat against the mirror."
      },
      {
        "misconceptionId": "G4-REFLECT:r12-C",
        "description": "Chose Yes. P is in the mirror at (\\(8\\), \\(3\\)), and a reflection leaves a card the same size and the same way round as it was.",
        "rootCause": "Reflection or Translation Moved Wrongly — Accepted every part of Dev's claim, and the place of P is right, but a shape in a mirror is turned the other way round, which is the one thing a slide would not do.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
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
  title: "Angles, Symmetry and Position — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Angle types and estimating, measuring angles and angles on a line, line symmetry, rotational symmetry and regular polygons, coordinates, and reflection and translation — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working out a missing angle on a straight line, reflecting a point and then sliding it, and testing whether a statement about symmetry is true. Many questions join two ideas, so write your working before you choose. It is untimed. Many questions have a picture to look at, and the rest are described in words. Angles are written in degrees, for example 65 degrees, and a position on a grid is written as a pair such as (3, 4): the first number says how far across and the second how far up.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
