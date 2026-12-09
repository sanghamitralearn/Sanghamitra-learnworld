// Lines and Angles — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-lines-angles-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch12LinesAnglesL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-12-lines-angles";
const CHAPTER_NAME = "Lines and Angles";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
  "C2": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
  "C3": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
  "C4": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
  "C5": "Triangle angle sum and exterior angle",
  "C6": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "What value of \\(n\\) makes \\(3(n − 15) = 195\\) a true statement?",
    "options": [
      {
        "text": "\\(80\\)",
        "correct": true,
        "feedback": "Correct. Dividing both sides by \\(3\\) gives \\(n − 15 = 65\\), and adding \\(15\\) gives \\(n = 80\\); checking, \\(3 × (80 − 15) = 3 × 65 = 195\\)."
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). The bracket was divided out to give \\(n − 15 = 65\\), and the \\(15\\) was then taken off instead of added on. To undo \"subtract \\(15\\)\" you add \\(15\\).",
        "misconceptionId": "G9-WRONGOP:w1-B"
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). The dividing by \\(3\\) was done and the bracket was then dropped, so the − \\(15\\) was never undone at all.",
        "misconceptionId": "G9-REARRANGE:w1-C"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). The bracket was expanded as \\(3n − 15\\) rather than \\(3n − 45\\), giving \\(3n = 210\\). The \\(3\\) multiplies both terms inside the bracket.",
        "misconceptionId": "G9-WRONGQ:w1-D"
      }
    ],
    "retryHint": "Either divide by \\(3\\) first or expand the bracket in full, and check your value in the equation as given.",
    "backward": "Solving a linear equation with a bracket in it, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w1-B",
        "description": "Chose \\(50\\)",
        "rootCause": "Wrong Operation Substituted — The bracket was divided out to give \\(n − 15 = 65\\), and the \\(15\\) was then taken off instead of added on.",
        "remediation": "To undo \"subtract \\(15\\)\" you add \\(15\\)."
      },
      {
        "misconceptionId": "G9-REARRANGE:w1-C",
        "description": "Chose \\(65\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — The dividing by \\(3\\) was done and the bracket was then dropped, so the − \\(15\\) was never undone at all.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-WRONGQ:w1-D",
        "description": "Chose \\(70\\)",
        "rootCause": "Wrong Value Reported — The bracket was expanded as \\(3n − 15\\) rather than \\(3n − 45\\), giving \\(3n = 210\\).",
        "remediation": "The \\(3\\) multiplies both terms inside the bracket."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Two angles lie side by side on a straight line. One of them is \\((3x + 10)\\)° and the other is \\((2x)\\)°. Find \\(x\\).",
    "options": [
      {
        "text": "\\(x = 70\\), because the two angles at the point between them come to one full turn: \\(5x + 10 = 360\\), so \\(5x = 350\\) and \\(x = 70\\)",
        "correct": false,
        "feedback": "Chose \\(x = 70\\) from \\(5x + 10 = 360\\). A full turn is the total of all the angles round a point, and these two cover only the half-turn on one side of the line, so their total is \\(180\\)°.",
        "misconceptionId": "G9-ROUND:w2-A"
      },
      {
        "text": "\\(x = 34\\), because the two angles on the straight line add to \\(180\\)°: \\(5x + 10 = 180\\), so \\(5x = 170\\)",
        "correct": true,
        "feedback": "Correct. Side by side on a straight line the two angles add to \\(180\\)°, so \\((3x + 10) + 2x = 180\\), which is \\(5x + 10 = 180\\); then \\(5x = 170\\) and \\(x = 34\\), giving angles of \\(112\\)° and \\(68\\)°."
      },
      {
        "text": "\\(x = 36\\), because the two angles add to \\(180\\)° once the plain number is set aside: \\(5x = 180\\)",
        "correct": false,
        "feedback": "Chose \\(x = 36\\) from \\(5x = 180\\). The \\(10\\) belongs to one of the two angles, so it has to be carried through the equation: the two expressions add to \\(5x + 10\\), and it is that total which comes to \\(180\\)°.",
        "misconceptionId": "G9-OTHER:w2-C"
      },
      {
        "text": "\\(x = 16\\), because the two angles together make up a right angle: \\(5x + 10 = 90\\), so \\(5x = 80\\)",
        "correct": false,
        "feedback": "Chose \\(x = 16\\) from \\(5x + 10 = 90\\). A right angle is the total for two angles making a square corner; angles side by side along a straight line come to two right angles, so the total on the right is \\(180\\)°.",
        "misconceptionId": "G9-OTHER:w2-D"
      }
    ],
    "retryHint": "Write the total the two angles make on the right of your equation before you tidy the left.",
    "backward": "Solving a linear equation in one unknown, from Chapter 6 (Ch6).",
    "forward": "Chapter 14, where the interior angles of a polygon with \\(n\\) sides are totalled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:w2-A",
        "description": "Chose \\(x = 70\\), because the two angles at the point between them come to one full turn: \\(5x + 10 = 360\\), so \\(5x = 350\\) and \\(x = 70\\)",
        "rootCause": "Rounding or Significant Figures Error — A full turn is the total of all the angles round a point, and these two cover only the half-turn on one side of the line, so their total is \\(180\\)°.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-OTHER:w2-C",
        "description": "Chose \\(x = 36\\), because the two angles add to \\(180\\)° once the plain number is set aside: \\(5x = 180\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(10\\) belongs to one of the two angles, so it has to be carried through the equation: the two expressions add to \\(5x + 10\\), and it is that total which comes to \\(180\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w2-D",
        "description": "Chose \\(x = 16\\), because the two angles together make up a right angle: \\(5x + 10 = 90\\), so \\(5x = 80\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — A right angle is the total for two angles making a square corner; angles side by side along a straight line come to two right angles, so the total on the right is \\(180\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "PQ and RS are parallel. A straight line cuts PQ at M, RS at N, P and R on one side of it. Angle PMN = \\(73\\)°. Find MNR, then MNS.",
    "options": [
      {
        "text": "MNR = \\(107\\)° and MNS = \\(107\\)°: MNR is \\(180\\)° − \\(73\\)° = \\(107\\)°, and MNS takes that same size at the same crossing",
        "correct": false,
        "feedback": "Chose \\(107\\)° for both. The first step is right, and its answer was then handed to the second angle as well. Angle MNR and angle MNS lie together along RS, so what they do is total \\(180\\)°.",
        "misconceptionId": "G9-OTHER:w3-A"
      },
      {
        "text": "MNR = \\(73\\)° and MNS = \\(107\\)°: MNR is co-interior with the \\(73\\)° and so equal to it, and MNS is then \\(180\\)° − \\(73\\)° = \\(107\\)°",
        "correct": false,
        "feedback": "Chose \\(73\\)° for MNR. The pair was named right and tested wrong: a co-interior pair totals \\(180\\)° rather than matching. The equal pairs here are the alternate pair and the corresponding pair, and angle MNS is the one that comes to \\(73\\)°.",
        "misconceptionId": "G9-WRONGQ:w3-B"
      },
      {
        "text": "MNR = \\(107\\)° and MNS = \\(73\\)°: MNR is co-interior with the \\(73\\)°, so it is \\(180\\)° − \\(73\\)° = \\(107\\)°, and MNS lies along RS with MNR, so it is \\(180\\)° − \\(107\\)° = \\(73\\)°",
        "correct": true,
        "feedback": "Correct. Angle PMN and angle MNR both lie between PQ and RS and both lie on the same side of MN, so they are co-interior and total two right angles: MNR = \\(180\\)° − \\(73\\)° = \\(107\\)°. Angle MNR and angle MNS lie together along the straight line RS, so MNS = \\(180\\)° − \\(107\\)° = \\(73\\)°."
      },
      {
        "text": "MNR = \\(17\\)° and MNS = \\(163\\)°: MNR is \\(90\\)° − \\(73\\)° = \\(17\\)°, and MNS is \\(180\\)° − \\(17\\)° = \\(163\\)°, so the two come to \\(163\\)° + \\(17\\)° = \\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(17\\)° and \\(163\\)°. The \\(73\\)° was taken from a right angle instead of from a straight angle. Nothing puts a right angle in this figure; the co-interior pair totals \\(180\\)°, so MNR = \\(107\\)°.",
        "misconceptionId": "G9-WRONGOP:w3-D"
      }
    ],
    "retryHint": "Work out which total each of your two steps carries, and check that the second step uses the angle the first one found.",
    "backward": "Co-interior angles at two parallel lines, and angles along a straight line, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w3-A",
        "description": "Chose MNR = \\(107\\)° and MNS = \\(107\\)°: MNR is \\(180\\)° − \\(73\\)° = \\(107\\)°, and MNS takes that same size at the same crossing",
        "rootCause": "Not Yet Grouped (Grade 9) — The first step is right, and its answer was then handed to the second angle as well.",
        "remediation": "Angle MNR and angle MNS lie together along RS, so what they do is total \\(180\\)°."
      },
      {
        "misconceptionId": "G9-WRONGQ:w3-B",
        "description": "Chose MNR = \\(73\\)° and MNS = \\(107\\)°: MNR is co-interior with the \\(73\\)° and so equal to it, and MNS is then \\(180\\)° − \\(73\\)° = \\(107\\)°",
        "rootCause": "Wrong Value Reported — The pair was named right and tested wrong: a co-interior pair totals \\(180\\)° rather than matching.",
        "remediation": "The equal pairs here are the alternate pair and the corresponding pair, and angle MNS is the one that comes to \\(73\\)°."
      },
      {
        "misconceptionId": "G9-WRONGOP:w3-D",
        "description": "Chose MNR = \\(17\\)° and MNS = \\(163\\)°: MNR is \\(90\\)° − \\(73\\)° = \\(17\\)°, and MNS is \\(180\\)° − \\(17\\)° = \\(163\\)°, so the two come to \\(163\\)° + \\(17\\)° = \\(180\\)°",
        "rootCause": "Wrong Operation Substituted — The \\(73\\)° was taken from a right angle instead of from a straight angle.",
        "remediation": "Nothing puts a right angle in this figure; the co-interior pair totals \\(180\\)°, so MNR = \\(107\\)°."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "An angle measures \\(32\\)°. What angle must be put with it to make a right angle, and what angle must be put with it to make a straight angle?",
    "options": [
      {
        "text": "\\(148\\)° and \\(148\\)°",
        "correct": false,
        "feedback": "Chose \\(148\\)° and \\(148\\)°. One total has been used twice over. A straight angle is \\(180\\)° and a right angle is half of it, \\(90\\)°, so the angle put with the \\(32\\)° to make a right angle is \\(90 − 32 = 58\\)°.",
        "misconceptionId": "G9-QUADRATIC:w4-A"
      },
      {
        "text": "\\(58\\)° and \\(122\\)°",
        "correct": false,
        "feedback": "Chose \\(58\\)° and \\(122\\)°. The first of the two is correct; the second was worked out from the \\(58\\)° rather than from the \\(32\\)°, as \\(180 − 58 = 122\\). Both of the angles asked for are put with the \\(32\\)° itself, so the second one is \\(180 − 32\\).",
        "misconceptionId": "G9-WRONGQ:w4-B"
      },
      {
        "text": "\\(58\\)° and \\(328\\)°",
        "correct": false,
        "feedback": "Chose \\(58\\)° and \\(328\\)°. The second total used was the full turn: \\(360 − 32 = 328\\). A full turn of \\(360\\)° is what the angles right round a point come to between them, while a straight angle is the half-turn along one line, so the total to work from for the second angle is \\(180\\)°.",
        "misconceptionId": "G9-ROUND:w4-C"
      },
      {
        "text": "\\(58\\)° and \\(148\\)°",
        "correct": true,
        "feedback": "Correct. A right angle is \\(90\\)°, so the angle that goes with the \\(32\\)° to make one is \\(90 − 32 = 58\\)°; a straight angle is \\(180\\)°, so the angle that goes with the \\(32\\)° to make that is \\(180 − 32 = 148\\)°."
      }
    ],
    "retryHint": "Write down the size of a right angle and the size of a straight angle before you subtract anything.",
    "backward": "The angle that completes a right angle and the angle that completes a straight angle, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where the two opposite angles of a quadrilateral drawn inside a circle are shown to come to \\(180\\)°.",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:w4-A",
        "description": "Chose \\(148\\)° and \\(148\\)°",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — One total has been used twice over.",
        "remediation": "A straight angle is \\(180\\)° and a right angle is half of it, \\(90\\)°, so the angle put with the \\(32\\)° to make a right angle is \\(90 − 32 = 58\\)°."
      },
      {
        "misconceptionId": "G9-WRONGQ:w4-B",
        "description": "Chose \\(58\\)° and \\(122\\)°",
        "rootCause": "Wrong Value Reported — The first of the two is correct; the second was worked out from the \\(58\\)° rather than from the \\(32\\)°, as \\(180 − 58 = 122\\).",
        "remediation": "Both of the angles asked for are put with the \\(32\\)° itself, so the second one is \\(180 − 32\\)."
      },
      {
        "misconceptionId": "G9-ROUND:w4-C",
        "description": "Chose \\(58\\)° and \\(328\\)°",
        "rootCause": "Rounding or Significant Figures Error — The second total used was the full turn: \\(360 − 32 = 328\\).",
        "remediation": "A full turn of \\(360\\)° is what the angles right round a point come to between them, while a straight angle is the half-turn along one line, so the total to work from for the second angle is \\(180\\)°."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "A right angle measures \\(90\\)° and a complete turn measures \\(360\\)°. A spinner is turned through five right angles. Through how many degrees has the spinner been turned?",
    "options": [
      {
        "text": "\\(450\\)°",
        "correct": true,
        "feedback": "Correct. Each right angle is \\(90\\)°, so five of them come to \\(5 × 90 = 450\\)°, which is one complete turn of \\(360\\)° and a further right angle of \\(90\\)°."
      },
      {
        "text": "\\(360\\)°",
        "correct": false,
        "feedback": "The turn has been capped at one complete revolution of \\(360\\)°, which is four right angles. A spinner can be carried on past its starting place, and five right angles come to \\(5 × 90 = 450\\)°.",
        "misconceptionId": "G9-OTHER:w5-B"
      },
      {
        "text": "\\(90\\)°",
        "correct": false,
        "feedback": "This is \\(450 − 360 = 90\\)°, which says where the spinner has come to rest rather than how far it was turned. The question asks for the whole turn, and five right angles make \\(5 × 90 = 450\\)°.",
        "misconceptionId": "G9-WRONGQ:w5-C"
      },
      {
        "text": "\\(540\\)°",
        "correct": false,
        "feedback": "Six right angles have been counted, \\(6 × 90 = 540\\)°. Five were asked for, and \\(5 × 90 = 450\\)°, which is \\(90\\)° less than the figure reached here.",
        "misconceptionId": "G9-COUNT:w5-D"
      }
    ],
    "retryHint": "Multiply the size of one right angle by how many of them there are, and do not stop at a full turn.",
    "backward": "Multiplying a whole number of degrees by a whole number, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w5-B",
        "description": "Chose \\(360\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The turn has been capped at one complete revolution of \\(360\\)°, which is four right angles.",
        "remediation": "A spinner can be carried on past its starting place, and five right angles come to \\(5 × 90 = 450\\)°."
      },
      {
        "misconceptionId": "G9-WRONGQ:w5-C",
        "description": "Chose \\(90\\)°",
        "rootCause": "Wrong Value Reported — This is \\(450 − 360 = 90\\)°, which says where the spinner has come to rest rather than how far it was turned.",
        "remediation": "The question asks for the whole turn, and five right angles make \\(5 × 90 = 450\\)°."
      },
      {
        "misconceptionId": "G9-COUNT:w5-D",
        "description": "Chose \\(540\\)°",
        "rootCause": "Counting Off-By-One — Six right angles have been counted, \\(6 × 90 = 540\\)°.",
        "remediation": "Five were asked for, and \\(5 × 90 = 450\\)°, which is \\(90\\)° less than the figure reached here."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "List every whole number \\(n\\) for which \\(88 &lt; 2n &lt; 94\\).",
    "options": [
      {
        "text": "\\(44\\), \\(45\\), \\(46\\) and \\(47\\), giving \\(2n = 88\\), \\(90\\), \\(92\\) and \\(94\\)",
        "correct": false,
        "feedback": "Chose \\(44\\) to \\(47\\). Both ends were read as allowing equality, but \\(2 × 44 = 88\\) and \\(2 × 47 = 94\\), and the two signs are strict, so neither end value qualifies.",
        "misconceptionId": "G9-SIGN:w6-A"
      },
      {
        "text": "\\(45\\) and \\(46\\), giving \\(2n = 90\\) and \\(92\\)",
        "correct": true,
        "feedback": "Correct. Halving throughout gives \\(44 &lt; n &lt; 47\\), so \\(n\\) lies strictly between \\(44\\) and \\(47\\); the whole numbers there are \\(45\\) and \\(46\\), giving \\(2n = 90\\) and \\(2n = 92\\)."
      },
      {
        "text": "\\(44\\) and \\(45\\), giving \\(2n = 88\\) and \\(90\\)",
        "correct": false,
        "feedback": "Chose \\(44\\) and \\(45\\). The lower end was read as allowing equality; \\(2 × 44 = 88\\), and \\(88 &lt; 88\\) is false, so \\(44\\) is out, while \\(46\\) gives \\(92\\) and does belong.",
        "misconceptionId": "G9-OTHER:w6-C"
      },
      {
        "text": "\\(45\\), \\(46\\) and \\(47\\), giving \\(2n = 90\\), \\(92\\) and \\(94\\)",
        "correct": false,
        "feedback": "Chose \\(45\\) to \\(47\\). The upper end was read as allowing equality; \\(2 × 47 = 94\\), and \\(94 &lt; 94\\) is false, so \\(47\\) is out.",
        "misconceptionId": "G9-OTHER:w6-D"
      }
    ],
    "retryHint": "Halve all three parts of the statement, then test each end value in the original to see whether it survives.",
    "backward": "Solving a double inequality by halving throughout, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w6-A",
        "description": "Chose \\(44\\), \\(45\\), \\(46\\) and \\(47\\), giving \\(2n = 88\\), \\(90\\), \\(92\\) and \\(94\\)",
        "rootCause": "Sign Error (Negative Numbers) — Both ends were read as allowing equality, but \\(2 × 44 = 88\\) and \\(2 × 47 = 94\\), and the two signs are strict, so neither end value qualifies.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:w6-C",
        "description": "Chose \\(44\\) and \\(45\\), giving \\(2n = 88\\) and \\(90\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The lower end was read as allowing equality; \\(2 × 44 = 88\\), and \\(88 &lt; 88\\) is false, so \\(44\\) is out, while \\(46\\) gives \\(92\\) and does belong.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w6-D",
        "description": "Chose \\(45\\), \\(46\\) and \\(47\\), giving \\(2n = 90\\), \\(92\\) and \\(94\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The upper end was read as allowing equality; \\(2 × 47 = 94\\), and \\(94 &lt; 94\\) is false, so \\(47\\) is out.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Two straight lines cross at the point O, and one of the four angles made there is \\(47\\)°. How big are the other three angles?",
    "options": [
      {
        "text": "\\(47\\)°, \\(47\\)° and \\(133\\)°, since the two angles beside the \\(47\\)° one repeat it and the angle opposite it completes a straight line: \\(180\\)° − \\(47\\)° = \\(133\\)°",
        "correct": false,
        "feedback": "Chose \\(47\\)°, \\(47\\)° and \\(133\\)°. The sizes are the right two, handed to the wrong angles: the angles next to the \\(47\\)° one share a straight line with it and so cannot match it, while the one facing it across the crossing does.",
        "misconceptionId": "G9-RATIO:w7-A"
      },
      {
        "text": "\\(133\\)°, \\(133\\)° and \\(133\\)°, since each of the other three angles completes a straight line with the \\(47\\)° angle",
        "correct": false,
        "feedback": "Chose \\(133\\)° three times. Only the two angles next to the \\(47\\)° one lie along a straight line with it; the third of the others faces it across the crossing, and \\(133\\)° three times with the \\(47\\)° would come to \\(446\\)° rather than a full turn.",
        "misconceptionId": "G9-WRONGQ:w7-B"
      },
      {
        "text": "\\(133\\)°, \\(133\\)° and \\(47\\)°, since each angle beside the \\(47\\)° one completes a straight line with it and the angle opposite repeats it",
        "correct": true,
        "feedback": "Correct. Each angle next to the \\(47\\)° one lies with it along a straight line, so each is \\(180\\)° − \\(47\\)° = \\(133\\)°, and the angle across the crossing from the \\(47\\)° one is vertically opposite it, so it is \\(47\\)°; the four come to \\(360\\)°."
      },
      {
        "text": "\\(43\\)°, \\(43\\)° and \\(47\\)°, since each angle beside the \\(47\\)° one completes a right angle with it: \\(90\\)° − \\(47\\)° = \\(43\\)°",
        "correct": false,
        "feedback": "Chose \\(43\\)°, \\(43\\)° and \\(47\\)° from \\(90\\)° − \\(47\\)°. The \\(47\\)° angle and the angle beside it make up a straight line and not a square corner, so what is left beside it is \\(180\\)° − \\(47\\)°.",
        "misconceptionId": "G9-OTHER:w7-D"
      }
    ],
    "retryHint": "Take the four angles in turn and ask which of them share a straight line with the one you are given.",
    "backward": "Vertically opposite angles and angles on a straight line, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where the angles standing on a chord of a circle are compared.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w7-A",
        "description": "Chose \\(47\\)°, \\(47\\)° and \\(133\\)°, since the two angles beside the \\(47\\)° one repeat it and the angle opposite it completes a straight line: \\(180\\)° − \\(47\\)° = \\(133\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — \\(47\\)° and \\(133\\)°.",
        "remediation": "The sizes are the right two, handed to the wrong angles: the angles next to the \\(47\\)° one share a straight line with it and so cannot match it, while the one facing it across the crossing does."
      },
      {
        "misconceptionId": "G9-WRONGQ:w7-B",
        "description": "Chose \\(133\\)°, \\(133\\)° and \\(133\\)°, since each of the other three angles completes a straight line with the \\(47\\)° angle",
        "rootCause": "Wrong Value Reported — Only the two angles next to the \\(47\\)° one lie along a straight line with it; the third of the others faces it across the crossing, and \\(133\\)° three times with the \\(47\\)° would come to \\(446\\)° rather than a full turn.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:w7-D",
        "description": "Chose \\(43\\)°, \\(43\\)° and \\(47\\)°, since each angle beside the \\(47\\)° one completes a right angle with it: \\(90\\)° − \\(47\\)° = \\(43\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(43\\)° and \\(47\\)° from \\(90\\)° − \\(47\\)°.",
        "remediation": "The \\(47\\)° angle and the angle beside it make up a straight line and not a square corner, so what is left beside it is \\(180\\)° − \\(47\\)°."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "EF and GH are parallel. A straight line crosses EF at K and GH at L, with E and G on the same side of it. A student writes down one step: angle FKL = angle KLG. Which reason does that step rest on?",
    "options": [
      {
        "text": "Vertically opposite angles are equal: the two angles are made by the same pair of straight lines crossing each other",
        "correct": false,
        "feedback": "Chose vertically opposite angles. Vertically opposite angles share a vertex, and these two angles are at different points, K and L.",
        "misconceptionId": "G9-RATIO:w8-A"
      },
      {
        "text": "Corresponding angles at two parallel lines are equal: the two angles lie between EF and GH, on the same side of KL",
        "correct": false,
        "feedback": "Chose corresponding angles. A corresponding pair does lie one angle at each crossing, but on the same side of KL, with one above EF and one above GH. These two lie on opposite sides of KL.",
        "misconceptionId": "G9-SIMULT:w8-B"
      },
      {
        "text": "Co-interior angles at two parallel lines are equal: the two angles lie between EF and GH, one at each of the crossings",
        "correct": false,
        "feedback": "Chose co-interior angles. A co-interior pair does lie between EF and GH with one angle at each crossing — but on the same side of KL, and its property is that the two angles total \\(180\\)°, not that they are equal.",
        "misconceptionId": "G9-SIMULT:w8-C"
      },
      {
        "text": "Alternate angles at two parallel lines are equal: the two angles lie between EF and GH, on opposite sides of KL",
        "correct": true,
        "feedback": "Correct. Angle FKL lies between EF and GH on the right of KL, and angle KLG lies between EF and GH on the left of KL, so the two are an alternate pair; alternate angles at two parallel lines are equal, which is what the step claims."
      }
    ],
    "retryHint": "Decide, for each of the two angles, which side of KL it lies on, before you choose a name for the pair.",
    "backward": "Naming the alternate, corresponding and co-interior pairs a transversal makes, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w8-A",
        "description": "Chose Vertically opposite angles are equal: the two angles are made by the same pair of straight lines crossing each other",
        "rootCause": "Ratio Parts or Order Mixed Up — Vertically opposite angles share a vertex, and these two angles are at different points, K and L.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-SIMULT:w8-B",
        "description": "Chose Corresponding angles at two parallel lines are equal: the two angles lie between EF and GH, on the same side of KL",
        "rootCause": "Simultaneous Equations Substitution Error — A corresponding pair does lie one angle at each crossing, but on the same side of KL, with one above EF and one above GH.",
        "remediation": "These two lie on opposite sides of KL."
      },
      {
        "misconceptionId": "G9-SIMULT:w8-C",
        "description": "Chose Co-interior angles at two parallel lines are equal: the two angles lie between EF and GH, one at each of the crossings",
        "rootCause": "Simultaneous Equations Substitution Error — A co-interior pair does lie between EF and GH with one angle at each crossing — but on the same side of KL, and its property is that the two angles total \\(180\\)°, not that they are equal.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "L and M are two straight lines in one plane, and they are not the same line. Each of the four statements below begins from the number of points L and M have in common. Which one of them is true?",
    "options": [
      {
        "text": "If L and M have no point in common at all, then every point of L stands at the same perpendicular distance from M.",
        "correct": true,
        "feedback": "Correct. Two different lines in one plane with no point in common are a parallel pair, and a parallel pair keeps the same distance apart along the whole of its length, so no point of L is nearer to M than any other."
      },
      {
        "text": "If L and M have two points in common, they cross at each of those two points and are two different lines all the same.",
        "correct": false,
        "feedback": "Crossing happens at one point at a time, and two crossings would need two lines through the same pair of points. Only one straight line can be drawn through two given points, so L and M would not be two lines at all.",
        "misconceptionId": "G9-SIMULT:d1-B"
      },
      {
        "text": "If L and M have no point in common within the page, they meet further on, since two straight lines in a plane always meet when produced.",
        "correct": false,
        "feedback": "The parallel case has been left out. Two straight lines in a plane need not meet at all, and producing a parallel pair as far as you like brings them no nearer to meeting.",
        "misconceptionId": "G9-INCOMPLETE:d1-C"
      },
      {
        "text": "If L and M have no point in common, they are parallel, and a parallel pair has one point in common, infinitely far away.",
        "correct": false,
        "feedback": "Parallel lines have no point in common anywhere, which is what the word says. A point infinitely far away is not a point of the plane, so there is nothing there for them to share.",
        "misconceptionId": "G9-RATIO:d1-D"
      }
    ],
    "backward": "That parallel lines never meet and stay the same distance apart, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d1-B",
        "description": "Chose If L and M have two points in common, they cross at each of those two points and are two different lines all the same.",
        "rootCause": "Simultaneous Equations Substitution Error — Crossing happens at one point at a time, and two crossings would need two lines through the same pair of points.",
        "remediation": "Only one straight line can be drawn through two given points, so L and M would not be two lines at all."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d1-C",
        "description": "Chose If L and M have no point in common within the page, they meet further on, since two straight lines in a plane always meet when produced.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The parallel case has been left out.",
        "remediation": "Two straight lines in a plane need not meet at all, and producing a parallel pair as far as you like brings them no nearer to meeting."
      },
      {
        "misconceptionId": "G9-RATIO:d1-D",
        "description": "Chose If L and M have no point in common, they are parallel, and a parallel pair has one point in common, infinitely far away.",
        "rootCause": "Ratio Parts or Order Mixed Up — Parallel lines have no point in common anywhere, which is what the word says.",
        "remediation": "A point infinitely far away is not a point of the plane, so there is nothing there for them to share."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "The figure shows four rays OA, OB, OC and OD drawn from the point O, in that order as you turn anticlockwise. Take each pair of these four rays and measure the angle between them the shorter way round the point. How many of those six angles are obtuse?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 199.376\" width=\"281.2\" height=\"199.376\" role=\"img\" aria-label=\"4 rays from one point, drawn in order round the point; marked: 40° between the first and second rays; 60° between the second and third rays; 80° between the third and fourth rays.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>4 rays from one point, drawn in order round the point; marked: 40° between the first and second rays; 60° between the second and third rays; 80° between the third and fourth rays.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"139.376\" x2=\"221.2\" y2=\"139.376\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"139.376\" x2=\"202.343\" y2=\"87.567\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"139.376\" x2=\"126.604\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"139.376\" x2=\"60\" y2=\"139.376\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 139.376 A 27.3 27.3 0 0 0 161.513 121.827\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.99\" y=\"122.855\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">40°</text>\n<path class=\"angle-arc\" d=\"M 161.513 121.827 A 27.3 27.3 0 0 0 135.859 112.49\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"155.608\" y=\"98.141\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">60°</text>\n<path class=\"angle-arc\" d=\"M 135.859 112.49 A 27.3 27.3 0 0 0 113.3 139.376\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"104.046\" y=\"108.703\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">80°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(1\\) angle",
        "correct": false,
        "feedback": "The angles made with OD have been left out, and OD bounds angles with the other rays just as every arm does. Putting them back adds BOD = \\(140\\)° and AOD = \\(180\\)°, and BOD is the second of the two obtuse angles.",
        "misconceptionId": "G9-BOUNDS:d2-A"
      },
      {
        "text": "\\(2\\) angles",
        "correct": true,
        "feedback": "Correct. The six angles are AOB = \\(40\\)°, BOC = \\(60\\)°, COD = \\(80\\)°, AOC = \\(40 + 60 = 100\\)°, BOD = \\(60 + 80 = 140\\)° and AOD = \\(40 + 60 + 80 = 180\\)°. Of these, \\(100\\)° and \\(140\\)° lie between \\(90\\)° and \\(180\\)°, and \\(180\\)° is a straight angle, so two are obtuse."
      },
      {
        "text": "\\(4\\) angles",
        "correct": false,
        "feedback": "Each obtuse angle has been counted once from each of its two arms, \\(2 × 2 = 4\\). An angle is one angle however many of its arms you choose to start from.",
        "misconceptionId": "G9-COUNT:d2-C"
      },
      {
        "text": "\\(7\\) angles",
        "correct": false,
        "feedback": "The five reflex angles have been counted in as well. Taken the long way round the point, AOB, BOC, COD, AOC and BOD are each more than \\(90\\)°, but an angle past \\(180\\)° is reflex, not obtuse.",
        "misconceptionId": "G9-COUNT:d2-D"
      }
    ],
    "backward": "Adding neighbouring angles at a point to reach the angle between two outer arms, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d2-A",
        "description": "Chose \\(1\\) angle",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — The angles made with OD have been left out, and OD bounds angles with the other rays just as every arm does.",
        "remediation": "Putting them back adds BOD = \\(140\\)° and AOD = \\(180\\)°, and BOD is the second of the two obtuse angles."
      },
      {
        "misconceptionId": "G9-COUNT:d2-C",
        "description": "Chose \\(4\\) angles",
        "rootCause": "Counting Off-By-One — Each obtuse angle has been counted once from each of its two arms, \\(2 × 2 = 4\\).",
        "remediation": "An angle is one angle however many of its arms you choose to start from."
      },
      {
        "misconceptionId": "G9-COUNT:d2-D",
        "description": "Chose \\(7\\) angles",
        "rootCause": "Counting Off-By-One — The five reflex angles have been counted in as well.",
        "remediation": "Taken the long way round the point, AOB, BOC, COD, AOC and BOD are each more than \\(90\\)°, but an angle past \\(180\\)° is reflex, not obtuse."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "A learner describes a figure, all of it drawn in one plane: \"The lines L and M are two different lines. Both of them pass through the point P, and both of them are perpendicular to the line N.\" Can such a figure be drawn?",
    "options": [
      {
        "text": "impossible, because L and M both cross N, and two lines that each cross a third line can never share a point of their own",
        "correct": false,
        "feedback": "The verdict is right and the ground given for it is not: two lines that each cross N can perfectly well meet each other, as any pair of lines crossing N at different places and not parallel does.",
        "misconceptionId": "G9-SIMULT:d3-A"
      },
      {
        "text": "possible, because L and M can each stand at \\(90\\)° to N by crossing it at two different places, and both can be taken through P",
        "correct": false,
        "feedback": "Two different places on N give two different perpendiculars, and those two are parallel to each other, so they share no point at all — P included. Only one perpendicular to N passes through P.",
        "misconceptionId": "G9-RATIO:d3-B"
      },
      {
        "text": "impossible, because through any one point there is exactly one line perpendicular to N, so L and M would have to be the same line",
        "correct": true,
        "feedback": "Correct. There is one perpendicular to N through any given point and no more, so two perpendiculars to N through P are one line counted twice, and the description asks for two different lines."
      },
      {
        "text": "possible, because L, M and N would then be three lines through one point, and any three lines in a plane can be drawn that way",
        "correct": false,
        "feedback": "Three lines in a plane need not pass through one point, and saying that they may does not rescue this figure. What rules it out is that L and M would both have to be the one perpendicular to N through P.",
        "misconceptionId": "G9-OTHER:d3-D"
      }
    ],
    "backward": "What perpendicular means, that the two lines meet at \\(90\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d3-A",
        "description": "Chose impossible, because L and M both cross N, and two lines that each cross a third line can never share a point of their own",
        "rootCause": "Simultaneous Equations Substitution Error — The verdict is right and the ground given for it is not: two lines that each cross N can perfectly well meet each other, as any pair of lines crossing N at different places and not parallel does.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-RATIO:d3-B",
        "description": "Chose possible, because L and M can each stand at \\(90\\)° to N by crossing it at two different places, and both can be taken through P",
        "rootCause": "Ratio Parts or Order Mixed Up — Two different places on N give two different perpendiculars, and those two are parallel to each other, so they share no point at all — P included.",
        "remediation": "Only one perpendicular to N passes through P."
      },
      {
        "misconceptionId": "G9-OTHER:d3-D",
        "description": "Chose possible, because L, M and N would then be three lines through one point, and any three lines in a plane can be drawn that way",
        "rootCause": "Not Yet Grouped (Grade 9) — Three lines in a plane need not pass through one point, and saying that they may does not rescue this figure.",
        "remediation": "What rules it out is that L and M would both have to be the one perpendicular to N through P."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "This figure marks three angles: \\(125\\)°, \\(x\\) and \\(y\\). What relation do the angle marked \\(x\\) and the angle of \\(125\\)° stand in, and what puts them in it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 252.047\" width=\"281.2\" height=\"252.047\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the left; marked: 125° to the right of the crossing; x above the crossing; y below the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the left; marked: 125° to the right of the crossing; x above the crossing; y below the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"126.024\" x2=\"221.2\" y2=\"126.024\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"186.83\" y1=\"192.047\" x2=\"94.37\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 126.024 A 27.3 27.3 0 0 0 124.941 103.661\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"162.337\" y=\"84.268\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">125°</text>\n<path class=\"angle-arc\" d=\"M 124.941 103.661 A 27.3 27.3 0 0 0 113.3 126.024\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"103.438\" y=\"106.678\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 156.259 148.387 A 27.3 27.3 0 0 0 167.9 126.024\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"177.762\" y=\"145.369\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "vertically-opposite: they are two of the four angles the crossing makes and sit across it from each other, so they are equal",
        "correct": false,
        "feedback": "Chose vertically opposite. The angle across the crossing from \\(x\\) is the one marked \\(y\\), and \\(x\\) and \\(y\\) are indeed equal; the \\(125\\)° angle sits next to \\(x\\), not across from it.",
        "misconceptionId": "G9-WRONGOP:d4-A"
      },
      {
        "text": "vertically-opposite: they add to \\(180\\)° between them, and adding to \\(180\\)° is what the opposite pair at a crossing does",
        "correct": false,
        "feedback": "Chose vertically opposite with the wrong property. The \\(125\\)° angle and \\(x\\) do add to \\(180\\)°, which is what a linear pair does; the opposite pair at a crossing is equal instead.",
        "misconceptionId": "G9-SIMULT:d4-B"
      },
      {
        "text": "at-a-point: they are two of the four angles standing at the crossing, so what the two of them share is the full turn of \\(360\\)°",
        "correct": false,
        "feedback": "Chose the angles at a point. All four angles at the crossing do fill the turn, but two of them alone share no total of \\(360\\)°; these two share the \\(180\\)° of the straight line their outer arms make.",
        "misconceptionId": "G9-RATIO:d4-C"
      },
      {
        "text": "linear-pair: they lie side by side at the crossing with their outer arms along one straight line, so they add to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. The \\(125\\)° angle and \\(x\\) share an arm, and their other two arms are the two halves of one straight line, so they are a linear pair and add to \\(180\\)°, making \\(x = 55\\)°."
      }
    ],
    "backward": "The angles on a straight line and the pairs a crossing makes, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d4-A",
        "description": "Chose vertically-opposite: they are two of the four angles the crossing makes and sit across it from each other, so they are equal",
        "rootCause": "Wrong Operation Substituted — The angle across the crossing from \\(x\\) is the one marked \\(y\\), and \\(x\\) and \\(y\\) are indeed equal; the \\(125\\)° angle sits next to \\(x\\), not across from it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIMULT:d4-B",
        "description": "Chose vertically-opposite: they add to \\(180\\)° between them, and adding to \\(180\\)° is what the opposite pair at a crossing does",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(125\\)° angle and \\(x\\) do add to \\(180\\)°, which is what a linear pair does; the opposite pair at a crossing is equal instead.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-RATIO:d4-C",
        "description": "Chose at-a-point: they are two of the four angles standing at the crossing, so what the two of them share is the full turn of \\(360\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — All four angles at the crossing do fill the turn, but two of them alone share no total of \\(360\\)°; these two share the \\(180\\)° of the straight line their outer arms make.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "The three angles marked fill the turn about the point. Find the smallest of the three angles.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 278.375 270.095\" width=\"278.375\" height=\"270.095\" role=\"img\" aria-label=\"3 rays from one point, drawn in order round the point; marked: 2x + 20 between the first and second rays; 3x − 5 between the second and third rays; x + 45 between the last ray and the first. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from one point, drawn in order round the point; marked: 2x + 20 between the first and second rays; 3x − 5 between the second and third rays; x + 45 between the last ray and the first. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"137.775\" y1=\"129.802\" x2=\"218.375\" y2=\"129.802\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.775\" y1=\"129.802\" x2=\"97.475\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.775\" y1=\"129.802\" x2=\"130.75\" y2=\"210.095\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 165.075 129.802 A 27.3 27.3 0 0 0 124.125 106.159\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"163.876\" y=\"84.592\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">2x + 20</text>\n<path class=\"angle-arc\" d=\"M 124.125 106.159 A 27.3 27.3 0 0 0 135.395 156.998\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"82.08\" y=\"142.149\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">3x − 5</text>\n<path class=\"angle-arc\" d=\"M 135.395 156.998 A 27.3 27.3 0 0 0 165.075 129.802\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"173.765\" y=\"169.078\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x + 45</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(95\\)°",
        "correct": true,
        "feedback": "Correct. The three fill the turn, so \\((2x + 20) + (3x − 5) + (x + 45) = 360\\), which is \\(6x + 60 = 360\\), so \\(x = 50\\); the angles are \\(120\\)°, \\(145\\)° and \\(95\\)°, and the smallest is \\(95\\)°."
      },
      {
        "text": "\\(158\\)°",
        "correct": false,
        "feedback": "Chose \\(158\\)°. One expression was left out of the total: \\(5x + 15 = 360\\) gives \\(x = 69\\) and \\(2x + 20 = 158\\). All three angles share the turn, so all three expressions belong in the sum.",
        "misconceptionId": "G9-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(55\\)°",
        "correct": false,
        "feedback": "Chose \\(55\\)°. The three were set to add to \\(180\\)° instead of \\(360\\)°, giving \\(6x + 60 = 180\\) and \\(x = 20\\), whose angles are \\(60\\)°, \\(55\\)° and \\(65\\)°. Angles round a point fill a whole turn.",
        "misconceptionId": "G9-WRONGOP:d5-C"
      },
      {
        "text": "\\(50\\)°",
        "correct": false,
        "feedback": "Chose \\(50\\)°. This is \\(x\\), found correctly from \\(6x + 60 = 360\\). The question asks for an angle, and \\(x\\) is only the letter the three expressions are built from.",
        "misconceptionId": "G9-WRONGQ:d5-D"
      }
    ],
    "backward": "Forming and solving a linear equation from three expressions, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d5-B",
        "description": "Chose \\(158\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — One expression was left out of the total: \\(5x + 15 = 360\\) gives \\(x = 69\\) and \\(2x + 20 = 158\\).",
        "remediation": "All three angles share the turn, so all three expressions belong in the sum."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-C",
        "description": "Chose \\(55\\)°",
        "rootCause": "Wrong Operation Substituted — The three were set to add to \\(180\\)° instead of \\(360\\)°, giving \\(6x + 60 = 180\\) and \\(x = 20\\), whose angles are \\(60\\)°, \\(55\\)° and \\(65\\)°.",
        "remediation": "Angles round a point fill a whole turn."
      },
      {
        "misconceptionId": "G9-WRONGQ:d5-D",
        "description": "Chose \\(50\\)°",
        "rootCause": "Wrong Value Reported — This is \\(x\\), found correctly from \\(6x + 60 = 360\\).",
        "remediation": "The question asks for an angle, and \\(x\\) is only the letter the three expressions are built from."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "A student working on this figure wrote: \"the angle to the right of the crossing is \\(180\\)° − \\(x\\), which comes to \\(62\\)°.\" That is correct. Find \\(x\\) and \\(y\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 262.331\" width=\"281.2\" height=\"262.331\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 62° to the right of the crossing; x above the crossing; y to the left of the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 62° to the right of the crossing; x above the crossing; y to the left of the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"131.166\" x2=\"221.2\" y2=\"131.166\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"102.761\" y1=\"202.331\" x2=\"178.439\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 131.166 A 27.3 27.3 0 0 0 153.417 107.061\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"181.907\" y=\"106.346\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">62°</text>\n<path class=\"angle-arc\" d=\"M 153.417 107.061 A 27.3 27.3 0 0 0 113.3 131.166\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"118.994\" y=\"95.207\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 113.3 131.166 A 27.3 27.3 0 0 0 127.783 155.27\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"104.583\" y=\"152.807\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 62\\)° and \\(y = 118\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 62\\)° and \\(y = 118\\)°. The subtraction was run a second time, handing \\(x\\) the \\(62\\)° the student had already reached, and \\(y\\) was then given what \\(180\\)° leaves. One subtraction returns \\(x\\), and \\(y\\) comes from the pair across the crossing.",
        "misconceptionId": "G9-SIMULT:d6-A"
      },
      {
        "text": "\\(x = 118\\)° and \\(y = 62\\)°",
        "correct": true,
        "feedback": "Correct. The student's step says \\(x\\) and the \\(62\\)° angle add to \\(180\\)°, so \\(x = 180\\)° − \\(62\\)° = \\(118\\)°; and \\(y\\) lies across the crossing from the \\(62\\)° angle, so \\(y = 62\\)°."
      },
      {
        "text": "\\(x = 180\\)° and \\(y = 180\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 180\\)° and \\(y = 180\\)°. The \\(62\\)° was read as standing for the whole straight angle, leaving \\(x\\) the full \\(180\\)°, and \\(y\\) was given the same. A straight angle is both angles on one side of a line together.",
        "misconceptionId": "G9-OTHER:d6-C"
      },
      {
        "text": "\\(x = 242\\)° and \\(y = 62\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 242\\)°. The \\(62\\)° was added to \\(180\\)° instead of taken from it. The student's own step says the two angles come to \\(180\\)°, so \\(x\\) is what remains once \\(62\\)° is removed.",
        "misconceptionId": "G9-WRONGOP:d6-D"
      }
    ],
    "backward": "Angles on a straight line, and the equal pair across a crossing, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d6-A",
        "description": "Chose \\(x = 62\\)° and \\(y = 118\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — The subtraction was run a second time, handing \\(x\\) the \\(62\\)° the student had already reached, and \\(y\\) was then given what \\(180\\)° leaves.",
        "remediation": "One subtraction returns \\(x\\), and \\(y\\) comes from the pair across the crossing."
      },
      {
        "misconceptionId": "G9-OTHER:d6-C",
        "description": "Chose \\(x = 180\\)° and \\(y = 180\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(62\\)° was read as standing for the whole straight angle, leaving \\(x\\) the full \\(180\\)°, and \\(y\\) was given the same.",
        "remediation": "A straight angle is both angles on one side of a line together."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-D",
        "description": "Chose \\(x = 242\\)° and \\(y = 62\\)°",
        "rootCause": "Wrong Operation Substituted — The \\(62\\)° was added to \\(180\\)° instead of taken from it.",
        "remediation": "The student's own step says the two angles come to \\(180\\)°, so \\(x\\) is what remains once \\(62\\)° is removed."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Three angles meet at one point, as the figure shows, and each is a whole number of degrees. The angle marked \\(x\\) is obtuse. What is the largest the smaller of the angles marked \\(y\\) and \\(n\\) can be?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 247.742 265.541\" width=\"247.742\" height=\"265.541\" role=\"img\" aria-label=\"3 rays from one point, drawn in order round the point; marked: x between the first and second rays; y between the second and third rays; n between the last ray and the first.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from one point, drawn in order round the point; marked: x between the first and second rays; y between the second and third rays; n between the last ray and the first.</title>\n<line class=\"ray\" x1=\"107.142\" y1=\"135.739\" x2=\"187.742\" y2=\"135.739\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"107.142\" y1=\"135.739\" x2=\"79.575\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"107.142\" y1=\"135.739\" x2=\"66.842\" y2=\"205.541\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 134.442 135.739 A 27.3 27.3 0 0 0 97.805 110.086\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"131.275\" y=\"101.274\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 97.805 110.086 A 27.3 27.3 0 0 0 93.492 159.382\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"65.7\" y=\"132.114\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 93.492 159.382 A 27.3 27.3 0 0 0 134.442 135.739\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"128.098\" y=\"172.037\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(44\\)°, reached when \\(x\\) is \\(92\\)° and \\(y\\) and \\(n\\) are both \\(44\\)°",
        "correct": false,
        "feedback": "Chose \\(44\\)°. The three angles were set to add to \\(180\\)° rather than \\(360\\)°. Three angles meeting at a point fill the whole turn, so \\(92\\)° + \\(44\\)° + \\(44\\)° leaves most of the turn unaccounted for.",
        "misconceptionId": "G9-WRONGQ:d7-A"
      },
      {
        "text": "\\(120\\)°, reached when all three of the angles are equal at \\(120\\)°",
        "correct": false,
        "feedback": "Chose \\(120\\)°. The turn was shared out equally, which sets aside what the figure says about \\(x\\). Once \\(x\\) is obtuse the other two can take more than a third of the turn each, so \\(120\\)° is not the ceiling.",
        "misconceptionId": "G9-OTHER:d7-B"
      },
      {
        "text": "\\(134\\)°, reached when \\(x\\) is \\(92\\)° and \\(y\\) and \\(n\\) are both \\(134\\)°",
        "correct": true,
        "feedback": "Correct. The three fill the turn, so \\(y + n = 360\\)° − \\(x\\); \\(x\\) obtuse means \\(x &gt; 90\\)°, so \\(y + n &lt; 270\\)° and the smaller of the two is below \\(135\\)°. In whole degrees the largest it can reach is \\(134\\)°, with \\(x = 92\\)° and \\(y = n = 134\\)°, totalling \\(360\\)°."
      },
      {
        "text": "\\(135\\)°, reached when \\(x\\) is \\(90\\)° and \\(y\\) and \\(n\\) are both \\(135\\)°",
        "correct": false,
        "feedback": "Chose \\(135\\)°. The bound \\(135\\)° was treated as reachable, but reaching it needs \\(x = 90\\)°, and a right angle is not obtuse. What is wanted is the largest whole number of degrees strictly below \\(135\\)°.",
        "misconceptionId": "G9-BOUNDS:d7-D"
      }
    ],
    "backward": "Fixing a largest value from an inequality, from Chapter 6, with the largest whole number below a bound, from Chapter 1 (Ch6, Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d7-A",
        "description": "Chose \\(44\\)°, reached when \\(x\\) is \\(92\\)° and \\(y\\) and \\(n\\) are both \\(44\\)°",
        "rootCause": "Wrong Value Reported — The three angles were set to add to \\(180\\)° rather than \\(360\\)°.",
        "remediation": "Three angles meeting at a point fill the whole turn, so \\(92\\)° + \\(44\\)° + \\(44\\)° leaves most of the turn unaccounted for."
      },
      {
        "misconceptionId": "G9-OTHER:d7-B",
        "description": "Chose \\(120\\)°, reached when all three of the angles are equal at \\(120\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The turn was shared out equally, which sets aside what the figure says about \\(x\\).",
        "remediation": "Once \\(x\\) is obtuse the other two can take more than a third of the turn each, so \\(120\\)° is not the ceiling."
      },
      {
        "misconceptionId": "G9-BOUNDS:d7-D",
        "description": "Chose \\(135\\)°, reached when \\(x\\) is \\(90\\)° and \\(y\\) and \\(n\\) are both \\(135\\)°",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — The bound \\(135\\)° was treated as reachable, but reaching it needs \\(x = 90\\)°, and a right angle is not obtuse.",
        "remediation": "What is wanted is the largest whole number of degrees strictly below \\(135\\)°."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "Below are four named reasons. Three can be used somewhere in this figure, whether or not the angles concerned carry marks; one cannot be used in it at all. Which is that one, and what does the figure lack?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 264.886\" width=\"281.2\" height=\"264.886\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 64° to the right of the crossing; x above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 64° to the right of the crossing; x above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"132.443\" x2=\"221.2\" y2=\"132.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"105.267\" y1=\"204.886\" x2=\"175.933\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 132.443 A 27.3 27.3 0 0 0 152.568 107.906\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"181.437\" y=\"106.925\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">64°</text>\n<path class=\"angle-arc\" d=\"M 152.568 107.906 A 27.3 27.3 0 0 0 113.3 132.443\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"118.351\" y=\"96.838\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "linear-pair: nothing in the figure stands in it, since the two marked angles are a corresponding pair, and that is what covers them",
        "correct": false,
        "feedback": "Chose a linear pair. The \\(64\\)° angle and \\(x\\) do form one, since their outer arms make a straight line; calling them corresponding brings in a relation that needs a second crossing this figure does not have.",
        "misconceptionId": "G9-SIMULT:d8-A"
      },
      {
        "text": "at-a-point: nothing in the figure stands in it, since \\(64\\)° and the two angles beside it already account for \\(180\\)°, which is a triangle's angle sum",
        "correct": false,
        "feedback": "Chose the angles at a point. The four angles here come to \\(360\\)°, not \\(180\\)°: \\(64\\)° + \\(116\\)° + \\(64\\)° + \\(116\\)° = \\(360\\)°. There is no triangle in the figure, so no \\(180\\)° sum of that kind arises.",
        "misconceptionId": "G9-AREA:d8-B"
      },
      {
        "text": "vertically-opposite: nothing in the figure stands in it, since neither marked angle has its own opposite marked, so no opposite pair is shown",
        "correct": false,
        "feedback": "Chose vertically opposite. A pair exists whether or not both of its angles carry marks: the angles left and right of the crossing are one opposite pair, and those above and below it are another.",
        "misconceptionId": "G9-SIMULT:d8-C"
      },
      {
        "text": "alternate: nothing in the figure stands in it, since an alternate pair needs two lines cut by a third, with one angle at each of two crossings",
        "correct": true,
        "feedback": "Correct. An alternate pair needs a line crossing two others, with one of the pair at each crossing. This figure has a single crossing of two lines, so nothing in it is alternate, while the other three reasons each hold of angles here."
      }
    ],
    "backward": "What an alternate pair at a transversal needs, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d8-A",
        "description": "Chose linear-pair: nothing in the figure stands in it, since the two marked angles are a corresponding pair, and that is what covers them",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(64\\)° angle and \\(x\\) do form one, since their outer arms make a straight line; calling them corresponding brings in a relation that needs a second crossing this figure does not have.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-AREA:d8-B",
        "description": "Chose at-a-point: nothing in the figure stands in it, since \\(64\\)° and the two angles beside it already account for \\(180\\)°, which is a triangle's angle sum",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The four angles here come to \\(360\\)°, not \\(180\\)°: \\(64\\)° + \\(116\\)° + \\(64\\)° + \\(116\\)° = \\(360\\)°.",
        "remediation": "There is no triangle in the figure, so no \\(180\\)° sum of that kind arises."
      },
      {
        "misconceptionId": "G9-SIMULT:d8-C",
        "description": "Chose vertically-opposite: nothing in the figure stands in it, since neither marked angle has its own opposite marked, so no opposite pair is shown",
        "rootCause": "Simultaneous Equations Substitution Error — A pair exists whether or not both of its angles carry marks: the angles left and right of the crossing are one opposite pair, and those above and below it are another.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Three angles of \\(212\\)°, \\(96\\)° and \\(74\\)° are said to meet at one point, filling the turn between them with no gap and no overlap. Can three angles of these sizes do that?",
    "options": [
      {
        "text": "impossible: \\(212\\)° + \\(96\\)° + \\(74\\)° = \\(382\\)°, which is more than the \\(360\\)° of a full turn, so the three cannot close round one point",
        "correct": true,
        "feedback": "Correct. The angles at a point fill exactly one turn, so they must total \\(360\\)°. Here \\(212\\)° + \\(96\\)° = \\(308\\)° and \\(308\\)° + \\(74\\)° = \\(382\\)°, which is \\(22\\)° more than a full turn, so the three overlap and cannot close."
      },
      {
        "text": "possible: \\(212\\)° is reflex, and a reflex angle may be one of the angles at a point, so the three of them fit round it",
        "correct": false,
        "feedback": "Chose possible because a reflex angle is allowed. A reflex angle can indeed be one of the angles at a point, so nothing is wrong there; what matters is the total, and these three overrun the turn by \\(22\\)°.",
        "misconceptionId": "G9-OTHER:d9-B"
      },
      {
        "text": "impossible: angles meeting at one point have \\(180\\)° to share between them, and \\(212\\)° passes that on its own",
        "correct": false,
        "feedback": "Chose a share of \\(180\\)°. That is the total for angles standing along a straight line, while angles meeting at one point share a full turn of \\(360\\)°. The arrangement does fail, but on its total: \\(212\\)° + \\(96\\)° + \\(74\\)° = \\(382\\)°, which is \\(22\\)° more than one turn.",
        "misconceptionId": "G9-RATIO:d9-C"
      },
      {
        "text": "possible: \\(212\\)° + \\(96\\)° + \\(74\\)° = \\(350\\)°, and \\(350\\)° sits inside the \\(360\\)° of a full turn, so the three fit round the point",
        "correct": false,
        "feedback": "Chose a total of \\(350\\)°. The addition is \\(32\\)° short: \\(212\\)° + \\(96\\)° = \\(308\\)°, and \\(308\\)° + \\(74\\)° = \\(382\\)°. A total below \\(360\\)° would in any case leave a gap at the point rather than fill the turn.",
        "misconceptionId": "G9-WRONGQ:d9-D"
      }
    ],
    "backward": "The angles at a point filling a turn of \\(360\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d9-B",
        "description": "Chose possible: \\(212\\)° is reflex, and a reflex angle may be one of the angles at a point, so the three of them fit round it",
        "rootCause": "Not Yet Grouped (Grade 9) — A reflex angle can indeed be one of the angles at a point, so nothing is wrong there; what matters is the total, and these three overrun the turn by \\(22\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-RATIO:d9-C",
        "description": "Chose impossible: angles meeting at one point have \\(180\\)° to share between them, and \\(212\\)° passes that on its own",
        "rootCause": "Ratio Parts or Order Mixed Up — That is the total for angles standing along a straight line, while angles meeting at one point share a full turn of \\(360\\)°.",
        "remediation": "The arrangement does fail, but on its total: \\(212\\)° + \\(96\\)° + \\(74\\)° = \\(382\\)°, which is \\(22\\)° more than one turn."
      },
      {
        "misconceptionId": "G9-WRONGQ:d9-D",
        "description": "Chose possible: \\(212\\)° + \\(96\\)° + \\(74\\)° = \\(350\\)°, and \\(350\\)° sits inside the \\(360\\)° of a full turn, so the three fit round the point",
        "rootCause": "Wrong Value Reported — The addition is \\(32\\)° short: \\(212\\)° + \\(96\\)° = \\(308\\)°, and \\(308\\)° + \\(74\\)° = \\(382\\)°.",
        "remediation": "A total below \\(360\\)° would in any case leave a gap at the point rather than fill the turn."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "A student writes two lines. First: \\(y = 112\\)°, because \\(y\\) and the \\(68\\)° angle are angles on a straight line at P. Then: \\(x = 112\\)°. Which reason does the second line rest on?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 332.568 297.919\" width=\"332.568\" height=\"297.919\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 68° below P; y to the right of P; x to the right of Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 68° below P; y to the right of P; x to the right of Q.</title>\n<line class=\"ray\" x1=\"60\" y1=\"100.359\" x2=\"231.6\" y2=\"100.359\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"100.968\" y1=\"201.759\" x2=\"272.568\" y2=\"201.759\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"201.378\" y1=\"237.919\" x2=\"131.19\" y2=\"64.198\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 96.225 L 145.8 100.359 L 139.185 104.492\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 180.153 197.625 L 186.768 201.759 L 180.153 205.892\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 156.027 125.671 A 27.3 27.3 0 0 0 173.1 100.359\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.652\" y=\"127.239\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">68°</text>\n<path class=\"angle-arc\" d=\"M 173.1 100.359 A 27.3 27.3 0 0 0 135.573 75.047\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"169.312\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 214.068 201.759 A 27.3 27.3 0 0 0 176.541 176.447\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"210.281\" y=\"166.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Co-interior angles add to \\(180\\)°: \\(y\\) and \\(x\\) both lie between the parallels on the same side of the transversal",
        "correct": false,
        "feedback": "Chose co-interior angles, both between the parallels on one side. \\(y\\) is marked to the right of P, above the upper parallel, so the pair is not inside the parallels; and these two angles come out equal rather than adding to two right angles.",
        "misconceptionId": "G9-WRONGQ:d10-A"
      },
      {
        "text": "Corresponding angles are equal: \\(y\\) and \\(x\\) sit in the same position at the two crossings, one to the right of each",
        "correct": true,
        "feedback": "Correct. \\(y\\) is to the right of P and \\(x\\) is to the right of Q, so each of them sits in the same position at its own crossing: they are a corresponding pair, and a corresponding pair at two parallels is equal, so \\(x = 112\\)°."
      },
      {
        "text": "Angles on a straight line add to \\(180\\)°, which is the reason that stands at P and fixes \\(x\\) in the same way as it fixed \\(y\\)",
        "correct": false,
        "feedback": "Chose angles on a straight line at P. That is the reason the first line rests on, and it works inside the crossing at P, while \\(x\\) is at Q; the second line needs a reason that carries a size from one crossing to the other.",
        "misconceptionId": "G9-OTHER:d10-C"
      },
      {
        "text": "Corresponding angles are equal, taking the transversal and the lower parallel as the pair of parallel lines, cut by the upper parallel",
        "correct": false,
        "feedback": "Chose corresponding angles, with the transversal and the lower parallel as the parallel pair. Corresponding angles need two parallel lines cut by a third line, and the transversal and the lower parallel cross each other at Q, so they are no such pair and the configuration the reason describes is not in the figure.",
        "misconceptionId": "G9-SIMULT:d10-D"
      }
    ],
    "backward": "Writing an angle step down with its reason, from Chapter 11 (Ch11), and the transversal pairs, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where two triangles are shown to be congruent from matching sides and angles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d10-A",
        "description": "Chose Co-interior angles add to \\(180\\)°: \\(y\\) and \\(x\\) both lie between the parallels on the same side of the transversal",
        "rootCause": "Wrong Value Reported — Both between the parallels on one side.",
        "remediation": "\\(y\\) is marked to the right of P, above the upper parallel, so the pair is not inside the parallels; and these two angles come out equal rather than adding to two right angles."
      },
      {
        "misconceptionId": "G9-OTHER:d10-C",
        "description": "Chose Angles on a straight line add to \\(180\\)°, which is the reason that stands at P and fixes \\(x\\) in the same way as it fixed \\(y\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the reason the first line rests on, and it works inside the crossing at P, while \\(x\\) is at Q; the second line needs a reason that carries a size from one crossing to the other.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:d10-D",
        "description": "Chose Corresponding angles are equal, taking the transversal and the lower parallel as the pair of parallel lines, cut by the upper parallel",
        "rootCause": "Simultaneous Equations Substitution Error — With the transversal and the lower parallel as the parallel pair.",
        "remediation": "Corresponding angles need two parallel lines cut by a third line, and the transversal and the lower parallel cross each other at Q, so they are no such pair and the configuration the reason describes is not in the figure."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "The angle below P is \\((3x + 5)\\)° and the angle to the left of Q is \\((x + 43)\\)°. Find \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 316.882 304.186\" width=\"316.882\" height=\"304.186\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (3x + 5)° below P; (x + 43)° to the left of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (3x + 5)° below P; (x + 43)° to the left of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"85.282\" y1=\"97.842\" x2=\"256.882\" y2=\"97.842\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"199.242\" x2=\"231.6\" y2=\"199.242\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"136.365\" y1=\"237.083\" x2=\"180.517\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 164.467 93.708 L 171.082 97.842 L 164.467 101.975\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 195.108 L 145.8 199.242 L 139.185 203.375\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 164.477 124.331 A 27.3 27.3 0 0 0 198.382 97.842\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"207.558\" y=\"144.528\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(3x + 5)°</text>\n<path class=\"angle-arc\" d=\"M 118.5 199.242 A 27.3 27.3 0 0 0 139.196 225.731\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"95.313\" y=\"238.686\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(x + 43)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 19\\): the angle to the right of Q comes to \\(180\\)° − \\((x + 43)\\)°, and that angle with \\((3x + 5)\\)° adds to \\(180\\)°, so \\(2x + 142 = 180\\)",
        "correct": false,
        "feedback": "Chose \\(x = 19\\), with the angle to the right of Q at \\(180\\)° − \\((x + 43)\\)°. The step across the crossing at Q is the wrong way about: those two angles at Q face each other, so they are equal, and treating them as a pair adding to \\(180\\)° undoes the co-interior step that follows it.",
        "misconceptionId": "G9-SIMULT:d11-A"
      },
      {
        "text": "\\(x = 19\\): the two marked angles are equal to each other, so \\(3x + 5 = x + 43\\), which gives \\(2x = 38\\)",
        "correct": false,
        "feedback": "Chose \\(x = 19\\) from \\(3x + 5 = x + 43\\). Setting the two expressions equal treats the pair as a matching one; the angle at Q has first to be carried across its own crossing, and the pair that results lies between the parallels on one side of the transversal, so it adds to \\(180\\)°.",
        "misconceptionId": "G9-SIMULT:d11-B"
      },
      {
        "text": "\\(x = 33\\): the angle to the right of Q is \\((x + 43)\\)° as well, and with \\((3x + 5)\\)° it makes a co-interior pair, so \\(4x + 48 = 180\\)",
        "correct": true,
        "feedback": "Correct. The angle to the left of Q is vertically opposite the angle to the right of Q, so that one is \\((x + 43)\\)° too; it and \\((3x + 5)\\)° lie between the parallels on the same side of the transversal, so \\((3x + 5) + (x + 43) = 180\\), which is \\(4x + 48 = 180\\), so \\(4x = 132\\) and \\(x = 33\\)."
      },
      {
        "text": "\\(x = 104\\): the angle below P works out as \\(104\\)°, and \\(104\\)° is the size the question is after",
        "correct": false,
        "feedback": "Chose \\(x = 104\\), the size of the angle below P. The angle itself does come to \\(104\\)°, since \\(3 × 33 + 5 = 104\\); the question asks for \\(x\\), and \\(3x + 5 = 104\\) gives \\(x = 33\\).",
        "misconceptionId": "G9-WRONGQ:d11-D"
      }
    ],
    "backward": "Solving a linear equation in one unknown, from Chapter 6 (Ch6), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the interior angles of a polygon with \\(n\\) sides are totalled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d11-A",
        "description": "Chose \\(x = 19\\): the angle to the right of Q comes to \\(180\\)° − \\((x + 43)\\)°, and that angle with \\((3x + 5)\\)° adds to \\(180\\)°, so \\(2x + 142 = 180\\)",
        "rootCause": "Simultaneous Equations Substitution Error — With the angle to the right of Q at \\(180\\)° − \\((x + 43)\\)°.",
        "remediation": "The step across the crossing at Q is the wrong way about: those two angles at Q face each other, so they are equal, and treating them as a pair adding to \\(180\\)° undoes the co-interior step that follows it."
      },
      {
        "misconceptionId": "G9-SIMULT:d11-B",
        "description": "Chose \\(x = 19\\): the two marked angles are equal to each other, so \\(3x + 5 = x + 43\\), which gives \\(2x = 38\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Setting the two expressions equal treats the pair as a matching one; the angle at Q has first to be carried across its own crossing, and the pair that results lies between the parallels on one side of the transversal, so it adds to \\(180\\)°.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-WRONGQ:d11-D",
        "description": "Chose \\(x = 104\\): the angle below P works out as \\(104\\)°, and \\(104\\)° is the size the question is after",
        "rootCause": "Wrong Value Reported — The size of the angle below P.",
        "remediation": "The angle itself does come to \\(104\\)°, since \\(3 × 33 + 5 = 104\\); the question asks for \\(x\\), and \\(3x + 5 = 104\\) gives \\(x = 33\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "How many of the other seven angles at the two crossings are equal to the \\(52\\)° angle below P?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370.822 282.865\" width=\"370.822\" height=\"282.865\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 52° below P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 52° below P.</title>\n<line class=\"ray\" x1=\"60\" y1=\"90.732\" x2=\"231.6\" y2=\"90.732\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.222\" y1=\"192.132\" x2=\"310.822\" y2=\"192.132\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"249.033\" y1=\"222.865\" x2=\"121.789\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 86.599 L 145.8 90.732 L 139.185 94.866\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 218.408 187.999 L 225.022 192.132 L 218.408 196.266\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 162.608 112.245 A 27.3 27.3 0 0 0 173.1 90.732\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"189.217\" y=\"111.908\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">52°</text>\n</svg></div>",
    "options": [
      {
        "text": "Four — the angle above P, the angles above and below Q, and the angle to the right of P, which the transversal cuts off beside the \\(52\\)° one",
        "correct": false,
        "feedback": "Chose four, with the angle to the right of P counted in. The angle to the right of P lies along the transversal beside the \\(52\\)° one, so it comes to \\(180\\)° − \\(52\\)° = \\(128\\)° and is not one of the equal angles; the other three named are right.",
        "misconceptionId": "G9-COUNT:d12-A"
      },
      {
        "text": "Seven — all of the others, since the transversal meets the two parallels in just the same way",
        "correct": false,
        "feedback": "Chose seven, all of the others. The transversal does cut both parallels alike, and what that produces is two sizes rather than one: four angles of \\(52\\)° and four of \\(128\\)°.",
        "misconceptionId": "G9-WRONGQ:d12-B"
      },
      {
        "text": "One — the angle above P, vertically opposite the \\(52\\)° one, since the angles at the other crossing come out differently",
        "correct": false,
        "feedback": "Chose one, the angle above P. That angle is \\(52\\)°, so the step inside the crossing at P is right; the parallels carry the size across to the second crossing as well, where the matching angle and the alternate angle are \\(52\\)° too.",
        "misconceptionId": "G9-OTHER:d12-C"
      },
      {
        "text": "Three — the angle above P, and at the other crossing the angle above Q and the angle below Q",
        "correct": true,
        "feedback": "Correct. The angle above P is vertically opposite the \\(52\\)° one, so it is \\(52\\)°; the angle below Q sits in the matching position at the second crossing, so it is \\(52\\)°; and the angle above Q is alternate to the \\(52\\)° one, so it is \\(52\\)° as well. The remaining four angles are each \\(180\\)° − \\(52\\)° = \\(128\\)°."
      }
    ],
    "backward": "The angles a transversal makes with two parallels, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where the angles in the same segment of a circle are compared.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d12-A",
        "description": "Chose Four — the angle above P, the angles above and below Q, and the angle to the right of P, which the transversal cuts off beside the \\(52\\)° one",
        "rootCause": "Counting Off-By-One — With the angle to the right of P counted in.",
        "remediation": "The angle to the right of P lies along the transversal beside the \\(52\\)° one, so it comes to \\(180\\)° − \\(52\\)° = \\(128\\)° and is not one of the equal angles; the other three named are right."
      },
      {
        "misconceptionId": "G9-WRONGQ:d12-B",
        "description": "Chose Seven — all of the others, since the transversal meets the two parallels in just the same way",
        "rootCause": "Wrong Value Reported — All of the others.",
        "remediation": "The transversal does cut both parallels alike, and what that produces is two sizes rather than one: four angles of \\(52\\)° and four of \\(128\\)°."
      },
      {
        "misconceptionId": "G9-OTHER:d12-C",
        "description": "Chose One — the angle above P, vertically opposite the \\(52\\)° one, since the angles at the other crossing come out differently",
        "rootCause": "Not Yet Grouped (Grade 9) — The angle above P.",
        "remediation": "That angle is \\(52\\)°, so the step inside the crossing at P is right; the parallels carry the size across to the second crossing as well, where the matching angle and the alternate angle are \\(52\\)° too."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "Two routes to \\(x\\) are offered. Route \\(1\\): the \\(59\\)° angle and the angle above Q are corresponding, so that angle is \\(59\\)°, and \\(x\\) is vertically opposite it, so \\(x = 59\\)°. Route \\(2\\): \\(x\\) and the \\(59\\)° angle are vertically opposite, so \\(x = 59\\)°. Which route is sound?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352.527 288.259\" width=\"352.527\" height=\"288.259\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 59° above P; x below Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 59° above P; x below Q.</title>\n<line class=\"ray\" x1=\"60\" y1=\"93.43\" x2=\"231.6\" y2=\"93.43\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"120.927\" y1=\"194.83\" x2=\"292.527\" y2=\"194.83\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"226.814\" y1=\"228.259\" x2=\"125.714\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 89.296 L 145.8 93.43 L 139.185 97.563\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 200.112 190.696 L 206.727 194.83 L 200.112 198.963\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 131.739 70.029 A 27.3 27.3 0 0 0 118.5 93.43\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"103.818\" y=\"69.677\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">59°</text>\n<path class=\"angle-arc\" d=\"M 220.788 218.23 A 27.3 27.3 0 0 0 234.027 194.83\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"243.256\" y=\"215.496\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Route \\(1\\) only: above P and above Q are matching positions, so that step is a corresponding pair, and \\(x\\) faces that angle at Q; Route \\(2\\) pairs angles at two different crossings",
        "correct": true,
        "feedback": "Correct. Above P and above Q are matching positions at the two crossings, so that pair is corresponding and the angle above Q is \\(59\\)°; \\(x\\) faces that angle across the crossing at Q, so \\(x = 59\\)°. Route \\(2\\) arrives at the same size by naming a vertically opposite pair, and such a pair shares its vertex, which these two angles do not."
      },
      {
        "text": "Both routes are sound: each of them ends at \\(59\\)°, and both relations they name, corresponding and vertically opposite, do hold somewhere in this figure",
        "correct": false,
        "feedback": "Chose both sound, since each reaches \\(59\\)°. Arriving at the right size is not enough: Route \\(2\\)'s single line rests on a vertically opposite pair whose angles lie at different crossings, so the line does not follow even though its answer agrees.",
        "misconceptionId": "G9-SIMULT:d13-B"
      },
      {
        "text": "Route \\(1\\) only: Route \\(2\\) has to fail, because a single step can never reach an angle at the far crossing, whatever relation it names",
        "correct": false,
        "feedback": "Chose Route \\(1\\) only, because one step cannot reach the far crossing. The verdict is right, the ground is not: corresponding, alternate and co-interior pairs each link an angle at one crossing with an angle at the other in a single step, so the length of a route settles nothing.",
        "misconceptionId": "G9-INCOMPLETE:d13-C"
      },
      {
        "text": "Route \\(2\\) only: it settles \\(x\\) in one line, while Route \\(1\\)'s first step pairs an angle at P with an angle at Q, and a pair that is named at one crossing cannot stretch to the other",
        "correct": false,
        "feedback": "Chose Route \\(2\\) only, reaching the size in one line. The size it reaches is right and the relation it names is wrong: a vertically opposite pair meets at one point, while these two angles sit at P and at Q. A corresponding pair, as in Route \\(1\\), is a relation between the two crossings.",
        "misconceptionId": "G9-SIMULT:d13-D"
      }
    ],
    "backward": "Checking each step of an argument against what licenses it, from Chapter 11 (Ch11), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a construction is justified by the equal lengths the compasses produce.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d13-B",
        "description": "Chose Both routes are sound: each of them ends at \\(59\\)°, and both relations they name, corresponding and vertically opposite, do hold somewhere in this figure",
        "rootCause": "Simultaneous Equations Substitution Error — Since each reaches \\(59\\)°.",
        "remediation": "Arriving at the right size is not enough: Route \\(2\\)'s single line rests on a vertically opposite pair whose angles lie at different crossings, so the line does not follow even though its answer agrees."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d13-C",
        "description": "Chose Route \\(1\\) only: Route \\(2\\) has to fail, because a single step can never reach an angle at the far crossing, whatever relation it names",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because one step cannot reach the far crossing.",
        "remediation": "The verdict is right, the ground is not: corresponding, alternate and co-interior pairs each link an angle at one crossing with an angle at the other in a single step, so the length of a route settles nothing."
      },
      {
        "misconceptionId": "G9-SIMULT:d13-D",
        "description": "Chose Route \\(2\\) only: it settles \\(x\\) in one line, while Route \\(1\\)'s first step pairs an angle at P with an angle at Q, and a pair that is named at one crossing cannot stretch to the other",
        "rootCause": "Simultaneous Equations Substitution Error — Reaching the size in one line.",
        "remediation": "The size it reaches is right and the relation it names is wrong: a vertically opposite pair meets at one point, while these two angles sit at P and at Q. A corresponding pair, as in Route \\(1\\), is a relation between the two crossings."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "Of the four reasons below, three can each be used on some pair of angles in this figure. One of them cannot be used on any pair in it. Which one?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 386.157 278.446\" width=\"386.157\" height=\"278.446\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 47° to the left of P; x above Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 47° to the left of P; x above Q.</title>\n<line class=\"ray\" x1=\"154.557\" y1=\"88.523\" x2=\"326.157\" y2=\"88.523\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"189.923\" x2=\"231.6\" y2=\"189.923\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"119.202\" y1=\"218.446\" x2=\"266.955\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 233.742 84.389 L 240.357 88.523 L 233.742 92.656\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 185.789 L 145.8 189.923 L 139.185 194.056\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 213.057 88.523 A 27.3 27.3 0 0 0 221.738 108.489\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"196.042\" y=\"107.792\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">47°</text>\n<path class=\"angle-arc\" d=\"M 164.419 169.957 A 27.3 27.3 0 0 0 118.5 189.923\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"129.205\" y=\"151.758\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Alternate angles are equal: the three lines of this figure close a triangle, and the angle sum of that triangle settles the angles instead",
        "correct": false,
        "feedback": "Chose alternate angles, with the three lines closing a triangle. Two parallel lines never meet, so no triangle is closed; and the \\(47\\)° angle to the left of P with the angle to the right of Q make an alternate pair, which leaves that reason usable here.",
        "misconceptionId": "G9-SIMULT:d14-A"
      },
      {
        "text": "Co-interior angles for a second transversal add to \\(180\\)°: only one line cuts the two parallels here, so no such pair exists",
        "correct": true,
        "feedback": "Correct. A second co-interior pair would need a second line cutting the two parallels, and the figure is cut by one line only, so that reason has no pair of angles to work on; each of the other three does apply somewhere here."
      },
      {
        "text": "Vertically opposite angles are equal: the two angles marked in this figure sit at different crossings from each other",
        "correct": false,
        "feedback": "Chose vertically opposite angles, with the marked angles at different crossings. The two marked angles are at different crossings, so the reason does not serve that pair, but it holds at each crossing on its own: the angle to the left of P and the angle to the right of P are vertically opposite.",
        "misconceptionId": "G9-SIMULT:d14-C"
      },
      {
        "text": "Co-interior angles add to \\(180\\)°: a co-interior pair needs both of its angles marked, and one angle alone carries a number",
        "correct": false,
        "feedback": "Chose the plain co-interior reason, on the ground that only one angle carries a number. That reason can be used here: the \\(47\\)° angle to the left of P and \\(x\\) above Q both lie between the parallels on one side of the transversal, which is what makes a pair co-interior; and a relation holds between two angles whether either of them carries a number or not.",
        "misconceptionId": "G9-PARTIAL:d14-D"
      }
    ],
    "backward": "The pairs a single transversal creates, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a quadrilateral is sorted by the properties of its sides.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d14-A",
        "description": "Chose Alternate angles are equal: the three lines of this figure close a triangle, and the angle sum of that triangle settles the angles instead",
        "rootCause": "Simultaneous Equations Substitution Error — With the three lines closing a triangle.",
        "remediation": "Two parallel lines never meet, so no triangle is closed; and the \\(47\\)° angle to the left of P with the angle to the right of Q make an alternate pair, which leaves that reason usable here."
      },
      {
        "misconceptionId": "G9-SIMULT:d14-C",
        "description": "Chose Vertically opposite angles are equal: the two angles marked in this figure sit at different crossings from each other",
        "rootCause": "Simultaneous Equations Substitution Error — With the marked angles at different crossings.",
        "remediation": "The two marked angles are at different crossings, so the reason does not serve that pair, but it holds at each crossing on its own: the angle to the left of P and the angle to the right of P are vertically opposite."
      },
      {
        "misconceptionId": "G9-PARTIAL:d14-D",
        "description": "Chose Co-interior angles add to \\(180\\)°: a co-interior pair needs both of its angles marked, and one angle alone carries a number",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — On the ground that only one angle carries a number.",
        "remediation": "That reason can be used here: the \\(47\\)° angle to the left of P and \\(x\\) above Q both lie between the parallels on one side of the transversal, which is what makes a pair co-interior; and a relation holds between two angles whether either of them carries a number or not."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "The sketch marks \\(104\\)° above P, which lies above the upper line, and \\(76\\)° to the right of Q, which lies between the two lines. Take only the marked angles as given. Are the two lines parallel, and what settles it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 316.882 303.482\" width=\"316.882\" height=\"303.482\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 104° above P; 76° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 104° above P; 76° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"85.282\" y1=\"104.24\" x2=\"256.882\" y2=\"104.24\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"205.64\" x2=\"231.6\" y2=\"205.64\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"136.365\" y1=\"243.482\" x2=\"180.517\" y2=\"66.399\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 177.686 77.751 A 27.3 27.3 0 0 0 143.782 104.24\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"140.815\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">104°</text>\n<path class=\"angle-arc\" d=\"M 173.1 205.64 A 27.3 27.3 0 0 0 152.404 179.151\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"183.507\" y=\"176.18\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">76°</text>\n</svg></div>",
    "options": [
      {
        "text": "Parallel: the \\(104\\)° and the \\(76\\)° are corresponding angles, and a corresponding pair makes two lines parallel by totalling \\(180\\)°, which \\(104\\)° + \\(76\\)° = \\(180\\)° confirms",
        "correct": false,
        "feedback": "Chose a corresponding pair. Corresponding angles are a pair that must be equal, and in any case the \\(104\\)° lies above the upper line while the \\(76\\)° lies between the lines, so the two are not corresponding. The \\(180\\)° total belongs to the co-interior pair reached by stepping across P.",
        "misconceptionId": "G9-SIMULT:d15-A"
      },
      {
        "text": "Parallel: the angle vertically opposite the \\(104\\)° lies between the lines beside the \\(76\\)°, and a co-interior pair makes the lines parallel once the two angles are equal",
        "correct": false,
        "feedback": "Chose the right pair and the wrong test. The step across P is sound and the pair is named correctly, but a co-interior pair makes lines parallel by totalling two right angles; equality is the test for the alternate and corresponding pairs. Since \\(104\\)° and \\(76\\)° are not equal, this option's own condition is not even met.",
        "misconceptionId": "G9-SIMULT:d15-B"
      },
      {
        "text": "Parallel: the angle vertically opposite the \\(104\\)° lies between the lines beside the \\(76\\)°, and \\(104\\)° + \\(76\\)° = \\(180\\)°, so that co-interior pair makes the lines parallel",
        "correct": true,
        "feedback": "Correct. The \\(104\\)° above P has an equal angle vertically opposite it, which lies between the two lines on the right of the crossing line — the same side as the \\(76\\)° at Q. That pair is co-interior, \\(104\\)° + \\(76\\)° = \\(180\\)°, and a co-interior pair totalling two right angles makes the two lines parallel."
      },
      {
        "text": "Not parallel: parallel lines make equal angles with a crossing line, and \\(104\\)° and \\(76\\)° are not equal, so these two lines have to meet somewhere",
        "correct": false,
        "feedback": "Chose not parallel. Parallel lines do not make every pair of angles equal: the co-interior pairs total \\(180\\)°. One step across P turns the \\(104\\)° into a co-interior partner for the \\(76\\)°, and \\(104\\)° + \\(76\\)° = \\(180\\)° is exactly what parallelism asks for.",
        "misconceptionId": "G9-SIMULT:d15-D"
      }
    ],
    "backward": "The converse of the co-interior property, available before any parallelism is known, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d15-A",
        "description": "Chose Parallel: the \\(104\\)° and the \\(76\\)° are corresponding angles, and a corresponding pair makes two lines parallel by totalling \\(180\\)°, which \\(104\\)° + \\(76\\)° = \\(180\\)° confirms",
        "rootCause": "Simultaneous Equations Substitution Error — Corresponding angles are a pair that must be equal, and in any case the \\(104\\)° lies above the upper line while the \\(76\\)° lies between the lines, so the two are not corresponding.",
        "remediation": "The \\(180\\)° total belongs to the co-interior pair reached by stepping across P."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-B",
        "description": "Chose Parallel: the angle vertically opposite the \\(104\\)° lies between the lines beside the \\(76\\)°, and a co-interior pair makes the lines parallel once the two angles are equal",
        "rootCause": "Simultaneous Equations Substitution Error — The step across P is sound and the pair is named correctly, but a co-interior pair makes lines parallel by totalling two right angles; equality is the test for the alternate and corresponding pairs.",
        "remediation": "Since \\(104\\)° and \\(76\\)° are not equal, this option's own condition is not even met."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-D",
        "description": "Chose Not parallel: parallel lines make equal angles with a crossing line, and \\(104\\)° and \\(76\\)° are not equal, so these two lines have to meet somewhere",
        "rootCause": "Simultaneous Equations Substitution Error — Parallel lines do not make every pair of angles equal: the co-interior pairs total \\(180\\)°.",
        "remediation": "One step across P turns the \\(104\\)° into a co-interior partner for the \\(76\\)°, and \\(104\\)° + \\(76\\)° = \\(180\\)° is exactly what parallelism asks for."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "\"If two parallel lines are crossed by a straight line, each pair of co-interior angles totals \\(180\\)°\" is true. Which of these is its converse, and does it follow?",
    "options": [
      {
        "text": "If two parallel lines are crossed by a straight line, each pair of co-interior angles totals \\(180\\)° — and that follows from the original, being the very same statement set down again",
        "correct": false,
        "feedback": "Chose the original statement word for word. A converse has to exchange the condition and the conclusion, and nothing here has moved.",
        "misconceptionId": "G9-RATE:d16-A"
      },
      {
        "text": "If a pair of co-interior angles does not total \\(180\\)°, the two lines are not parallel — and that follows, needing no proof",
        "correct": false,
        "feedback": "Chose the contrapositive: the two parts exchanged and both negated. It is true, and it does follow from the original, which is just why it is not the converse — a converse never comes free with the statement it came from.",
        "misconceptionId": "G9-RATE:d16-B"
      },
      {
        "text": "If two lines are not parallel and a straight line crosses them, no pair of co-interior angles totals \\(180\\)° — and that follows, needing no proof of its own",
        "correct": false,
        "feedback": "Chose the inverse: both parts negated and left in their original order. It does not follow from the original either, since an inverse is equivalent to the converse rather than to the statement above, so it waits on the converse's separate proof.",
        "misconceptionId": "G9-WRONGQ:d16-C"
      },
      {
        "text": "If a straight line crosses two lines and a pair of co-interior angles totals \\(180\\)°, then the two lines are parallel — and it does not follow from the original, but needs its own proof",
        "correct": true,
        "feedback": "Correct. The converse exchanges the condition and the conclusion and negates neither: from a co-interior pair totalling \\(180\\)° to the two lines being parallel. The original leaves it undecided, and it is proved separately — Euclid's Proposition \\(28\\), which needs no parallel postulate, where the original direction is Proposition \\(29\\), which does."
      }
    ],
    "backward": "What the converse of a statement is, and that it needs a proof of its own, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d16-A",
        "description": "Chose If two parallel lines are crossed by a straight line, each pair of co-interior angles totals \\(180\\)° — and that follows from the original, being the very same statement set down again",
        "rootCause": "Rate Misread (Speed, Density, Average) — A converse has to exchange the condition and the conclusion, and nothing here has moved.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d16-B",
        "description": "Chose If a pair of co-interior angles does not total \\(180\\)°, the two lines are not parallel — and that follows, needing no proof",
        "rootCause": "Rate Misread (Speed, Density, Average) — It is true, and it does follow from the original, which is just why it is not the converse — a converse never comes free with the statement it came from.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-C",
        "description": "Chose If two lines are not parallel and a straight line crosses them, no pair of co-interior angles totals \\(180\\)° — and that follows, needing no proof of its own",
        "rootCause": "Wrong Value Reported — It does not follow from the original either, since an inverse is equivalent to the converse rather than to the statement above, so it waits on the converse's separate proof.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "In one plane: a is parallel to \\(d\\), t crosses a, b and \\(d\\) making corresponding angles of \\(112\\)° with b and \\(d\\), and c crosses \\(d\\) at \\(64\\)°. Which pair among a, b and c must be parallel, and what gives it?",
    "options": [
      {
        "text": "a and b: the equal \\(112\\)° angles make b parallel to \\(d\\), and a is parallel to \\(d\\), so a and b are each parallel to the same line",
        "correct": true,
        "feedback": "Correct. The corresponding angles t makes with b and with \\(d\\) are both \\(112\\)°, so b is parallel to \\(d\\) by the converse of the corresponding-angle property. a is parallel to \\(d\\) as well, so a and b are two lines parallel to the same line and therefore parallel to each other. The line c crosses \\(d\\), so c is parallel to neither."
      },
      {
        "text": "a and b: the line t crosses both of them, and two lines cut by one crossing line run alongside each other",
        "correct": false,
        "feedback": "Chose the right pair for the wrong reason. One crossing line through two lines settles nothing by itself; it is the angles it makes with them that do. Here those angles have to be used once to reach b parallel to \\(d\\), and then that parallelism carried across to a.",
        "misconceptionId": "G9-SIMULT:d17-B"
      },
      {
        "text": "No pair need be parallel: the equal \\(112\\)° angles tell us only how t meets b and \\(d\\), and a being parallel to \\(d\\) says nothing about b",
        "correct": false,
        "feedback": "Chose the verdict that nothing follows. Equal corresponding angles do more than describe how t meets b and \\(d\\): by the converse of the corresponding-angle property they make b parallel to \\(d\\). Once a and b are both parallel to \\(d\\), they are parallel to each other.",
        "misconceptionId": "G9-OTHER:d17-C"
      },
      {
        "text": "a, b and c are all parallel to one another, because the two \\(112\\)° angles are equal and \\(64\\)° is simply the angle at which c meets \\(d\\)",
        "correct": false,
        "feedback": "Chose all three. The line c crosses \\(d\\), so c meets \\(d\\) and cannot be parallel to it, nor to a or b, which are parallel to \\(d\\). The \\(64\\)° is the angle at that meeting, and it rules c out rather than bringing it in.",
        "misconceptionId": "G9-WRONGQ:d17-D"
      }
    ],
    "backward": "The corresponding-angle converse, and that parallelism carries from one line to a third, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d17-B",
        "description": "Chose a and b: the line t crosses both of them, and two lines cut by one crossing line run alongside each other",
        "rootCause": "Simultaneous Equations Substitution Error — One crossing line through two lines settles nothing by itself; it is the angles it makes with them that do.",
        "remediation": "Here those angles have to be used once to reach b parallel to \\(d\\), and then that parallelism carried across to a."
      },
      {
        "misconceptionId": "G9-OTHER:d17-C",
        "description": "Chose No pair need be parallel: the equal \\(112\\)° angles tell us only how t meets b and \\(d\\), and a being parallel to \\(d\\) says nothing about b",
        "rootCause": "Not Yet Grouped (Grade 9) — Equal corresponding angles do more than describe how t meets b and \\(d\\): by the converse of the corresponding-angle property they make b parallel to \\(d\\).",
        "remediation": "Once a and b are both parallel to \\(d\\), they are parallel to each other."
      },
      {
        "misconceptionId": "G9-WRONGQ:d17-D",
        "description": "Chose a, b and c are all parallel to one another, because the two \\(112\\)° angles are equal and \\(64\\)° is simply the angle at which c meets \\(d\\)",
        "rootCause": "Wrong Value Reported — The line c crosses \\(d\\), so c meets \\(d\\) and cannot be parallel to it, nor to a or b, which are parallel to \\(d\\).",
        "remediation": "The \\(64\\)° is the angle at that meeting, and it rules c out rather than bringing it in."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "In one plane, each of the lines e, \\(f\\) and g is parallel to the line \\(d\\), and the line t crosses \\(d\\) at right angles. Which statement about e, \\(f\\), g and t is true?",
    "options": [
      {
        "text": "Two of e, \\(f\\) and g may still meet each other, since being parallel to \\(d\\) asks each of them only to keep clear of \\(d\\)",
        "correct": false,
        "feedback": "Chose that two of them may still meet. Being parallel to \\(d\\) means more than keeping clear of \\(d\\): two of these lines meeting would put two lines parallel to \\(d\\) through one point.",
        "misconceptionId": "G9-OTHER:d18-A"
      },
      {
        "text": "e, \\(f\\) and g are parallel to one another, and t, which meets \\(d\\) at a right angle, meets each of the three at a right angle too",
        "correct": true,
        "feedback": "Correct. Two lines in a plane parallel to the same line are parallel to each other, and that is applied to one pair at a time — to e and \\(f\\), to \\(f\\) and g, to e and g. Then t crosses \\(d\\) at \\(90\\)°, and each of the three is parallel to \\(d\\), so the angle t makes with each of them corresponds to that \\(90\\)° and is equal to it: t is at right angles to all three."
      },
      {
        "text": "e, \\(f\\) and g are parallel to one another only once it is given as well that they stay the same distance apart",
        "correct": false,
        "feedback": "Chose equal spacing as a further given. Equal spacing is not a given here but a consequence: once two lines are parallel they stay the same distance apart, so nothing has to be added to the parallelism to get it.",
        "misconceptionId": "G9-OTHER:d18-C"
      },
      {
        "text": "The statement for right angles is the one that holds here: two lines each at right angles to \\(d\\) are at right angles to each other, while parallelism to \\(d\\) settles nothing",
        "correct": false,
        "feedback": "Chose the statement for right angles. Two lines each at right angles to \\(d\\) are parallel to each other, not at right angles to each other, since each makes \\(90\\)° with \\(d\\) and the corresponding angles are therefore equal. Parallelism to \\(d\\) settles a good deal: e, \\(f\\) and g are parallel to one another, and t meets each of them at \\(90\\)°.",
        "misconceptionId": "G9-OTHER:d18-D"
      }
    ],
    "backward": "Two lines in a plane parallel to a common line being parallel to each other, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d18-A",
        "description": "Chose Two of e, \\(f\\) and g may still meet each other, since being parallel to \\(d\\) asks each of them only to keep clear of \\(d\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Being parallel to \\(d\\) means more than keeping clear of \\(d\\): two of these lines meeting would put two lines parallel to \\(d\\) through one point.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d18-C",
        "description": "Chose e, \\(f\\) and g are parallel to one another only once it is given as well that they stay the same distance apart",
        "rootCause": "Not Yet Grouped (Grade 9) — Equal spacing is not a given here but a consequence: once two lines are parallel they stay the same distance apart, so nothing has to be added to the parallelism to get it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d18-D",
        "description": "Chose The statement for right angles is the one that holds here: two lines each at right angles to \\(d\\) are at right angles to each other, while parallelism to \\(d\\) settles nothing",
        "rootCause": "Not Yet Grouped (Grade 9) — Two lines each at right angles to \\(d\\) are parallel to each other, not at right angles to each other, since each makes \\(90\\)° with \\(d\\) and the corresponding angles are therefore equal.",
        "remediation": "Parallelism to \\(d\\) settles a good deal: e, \\(f\\) and g are parallel to one another, and t meets each of them at \\(90\\)°."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "The sketch marks \\(62\\)° below P and \\(62\\)° above Q, both between the two lines. Take only the marked angles as given. Asha argues: the lines are parallel, so the two \\(62\\)° angles are equal, and equal angles at the two crossings show the lines are parallel. Bhavin argues: the two \\(62\\)° angles lie between the lines on opposite sides of the crossing line, so they are alternate, and equal alternate angles make two lines parallel. Which argument establishes it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 345.515 290.27\" width=\"345.515\" height=\"290.27\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 62° below P; 62° above Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 62° below P; 62° above Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"94.435\" x2=\"231.6\" y2=\"94.435\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"113.915\" y1=\"195.835\" x2=\"285.515\" y2=\"195.835\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"218.025\" y1=\"230.27\" x2=\"127.491\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 158.617 118.539 A 27.3 27.3 0 0 0 173.1 94.435\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"187.107\" y=\"119.255\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">62°</text>\n<path class=\"angle-arc\" d=\"M 186.899 171.73 A 27.3 27.3 0 0 0 172.415 195.835\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"158.408\" y=\"171.015\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">62°</text>\n</svg></div>",
    "options": [
      {
        "text": "Asha's, which states the parallelism and the equality together, the equality being what settles it",
        "correct": false,
        "feedback": "Chose Asha's. Her first words are that the lines are parallel, which is the thing she set out to prove. An argument that takes its own conclusion as a reason establishes nothing, however true the equality it then reports.",
        "misconceptionId": "G9-OTHER:d19-A"
      },
      {
        "text": "Bhavin's, whose pair lies in matching positions, so what he uses is the corresponding-angle converse",
        "correct": false,
        "feedback": "Chose the right argument and misnamed its pair. A corresponding pair lies on the same side of the crossing line; these two lie on opposite sides, which is what makes them alternate. The argument is sound, but not for the reason given here.",
        "misconceptionId": "G9-SIMULT:d19-B"
      },
      {
        "text": "Bhavin's, whose pair really is alternate, so the converse of the alternate-angle property applies",
        "correct": true,
        "feedback": "Correct. One \\(62\\)° lies to the left of the crossing line and the other to the right, and both lie between the two lines, so the pair is alternate. Equal alternate angles make two lines parallel — Euclid's Proposition \\(27\\), which Ch11 establishes without the parallel postulate — and Bhavin never uses the parallelism he is proving."
      },
      {
        "text": "Neither, since each of them only compares two angles, and equal angles are a consequence of parallelism",
        "correct": false,
        "feedback": "Chose neither. One direction is a property of parallel lines and the other is a test for them, and both are available: Proposition \\(27\\) gives that equal alternate angles make two lines parallel, so Bhavin's single step is enough.",
        "misconceptionId": "G9-OTHER:d19-D"
      }
    ],
    "backward": "The alternate-angle converse, proved without the parallel postulate, and that an argument may not assume what it proves, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d19-A",
        "description": "Chose Asha's, which states the parallelism and the equality together, the equality being what settles it",
        "rootCause": "Not Yet Grouped (Grade 9) — Her first words are that the lines are parallel, which is the thing she set out to prove.",
        "remediation": "An argument that takes its own conclusion as a reason establishes nothing, however true the equality it then reports."
      },
      {
        "misconceptionId": "G9-SIMULT:d19-B",
        "description": "Chose Bhavin's, whose pair lies in matching positions, so what he uses is the corresponding-angle converse",
        "rootCause": "Simultaneous Equations Substitution Error — A corresponding pair lies on the same side of the crossing line; these two lie on opposite sides, which is what makes them alternate.",
        "remediation": "The argument is sound, but not for the reason given here."
      },
      {
        "misconceptionId": "G9-OTHER:d19-D",
        "description": "Chose Neither, since each of them only compares two angles, and equal angles are a consequence of parallelism",
        "rootCause": "Not Yet Grouped (Grade 9) — One direction is a property of parallel lines and the other is a test for them, and both are available: Proposition \\(27\\) gives that equal alternate angles make two lines parallel, so Bhavin's single step is enough.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "In a triangle the three angles are \\((3x + 16)\\)°, \\((4x − 16)\\)° and \\((2x)\\)°. Work out the largest of the three angles.",
    "options": [
      {
        "text": "\\(20\\)°",
        "correct": false,
        "feedback": "Chose \\(20\\)°. This is the value of \\(x\\), the number the three expressions are built from rather than an angle of the triangle; each angle appears only once \\(x\\) has been put back into its own expression.",
        "misconceptionId": "G9-WRONGQ:d20-A"
      },
      {
        "text": "\\(64\\)°",
        "correct": false,
        "feedback": "Chose \\(64\\)°. This is \\((4x − 16)\\)°, the expression carrying the largest multiple of \\(x\\). How big an angle comes out depends on the constant as well as on the multiple, and taking \\(16\\) away pulls this one below the first expression.",
        "misconceptionId": "G9-OTHER:d20-B"
      },
      {
        "text": "\\(144\\)°",
        "correct": false,
        "feedback": "Chose \\(144\\)°. The three expressions were set against \\(360\\) instead of \\(180\\): \\(9x = 360\\) gives \\(x = 40\\) and \\((4x − 16)\\)° = \\(144\\)°. A full turn is the total of the angles round a point, while the angles inside a triangle come to \\(180\\)°.",
        "misconceptionId": "G9-WRONGOP:d20-C"
      },
      {
        "text": "\\(76\\)°",
        "correct": true,
        "feedback": "Correct. The three angles add to \\(180\\)°, so \\((3x + 16) + (4x − 16) + 2x = 180\\), which is \\(9x = 180\\) and \\(x = 20\\). The angles are then \\(76\\)°, \\(64\\)° and \\(40\\)°, and the largest is \\(76\\)°."
      }
    ],
    "backward": "Forming and solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "Chapter 14, where the angles of a four-sided figure are found the same way from a total of \\(360\\)°.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d20-A",
        "description": "Chose \\(20\\)°",
        "rootCause": "Wrong Value Reported — This is the value of \\(x\\), the number the three expressions are built from rather than an angle of the triangle; each angle appears only once \\(x\\) has been put back into its own expression.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:d20-B",
        "description": "Chose \\(64\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — This is \\((4x − 16)\\)°, the expression carrying the largest multiple of \\(x\\).",
        "remediation": "How big an angle comes out depends on the constant as well as on the multiple, and taking \\(16\\) away pulls this one below the first expression."
      },
      {
        "misconceptionId": "G9-WRONGOP:d20-C",
        "description": "Chose \\(144\\)°",
        "rootCause": "Wrong Operation Substituted — The three expressions were set against \\(360\\) instead of \\(180\\): \\(9x = 360\\) gives \\(x = 40\\) and \\((4x − 16)\\)° = \\(144\\)°.",
        "remediation": "A full turn is the total of the angles round a point, while the angles inside a triangle come to \\(180\\)°."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "Each of the three angles of a triangle is a whole number of degrees, and one of the angles is obtuse, which means greater than \\(90\\)°. What is the largest that either of the other two angles can be?",
    "options": [
      {
        "text": "\\(88\\)°",
        "correct": true,
        "feedback": "Correct. The obtuse angle is at least \\(91\\)°, so the other two come to at most \\(180 − 91 = 89\\)° between them. Each of them is at least \\(1\\)°, which leaves at most \\(88\\)° for either one, and the triangle \\(91\\)°, \\(88\\)°, \\(1\\)° reaches it."
      },
      {
        "text": "\\(269\\)°",
        "correct": false,
        "feedback": "Chose \\(269\\)°. The three angles were taken to come to \\(360\\)°, which leaves \\(360 − 91 = 269\\)° once the smallest obtuse angle is used. A full turn is the total of the angles round a point; a triangle's three angles come to \\(180\\)°, so none of them can reach even that.",
        "misconceptionId": "G9-ROUND:d21-B"
      },
      {
        "text": "\\(89\\)°",
        "correct": false,
        "feedback": "Chose \\(89\\)°. For one of the other angles to reach \\(89\\)°, it and the obtuse angle would come to at least \\(91 + 89 = 180\\)°, leaving nothing for the third angle, which must be at least \\(1\\)°. So \\(89\\)° is just out of reach and the degree below it is not.",
        "misconceptionId": "G9-COMPARE:d21-C"
      },
      {
        "text": "\\(91\\)°",
        "correct": false,
        "feedback": "Chose \\(91\\)°. An angle of \\(91\\)° is obtuse in its own right, so the triangle would be carrying two obtuse angles, and those two on their own already pass \\(180\\)°. A triangle has room for only one angle greater than \\(90\\)°.",
        "misconceptionId": "G9-PARTIAL:d21-D"
      }
    ],
    "backward": "Using an inequality to fix a largest value, from Chapter 6 (Ch6), together with whole numbers of degrees, from Chapter 1 (Ch1).",
    "forward": "Chapter 14, where the angles of a four-sided figure are totalled instead.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d21-B",
        "description": "Chose \\(269\\)°",
        "rootCause": "Rounding or Significant Figures Error — The three angles were taken to come to \\(360\\)°, which leaves \\(360 − 91 = 269\\)° once the smallest obtuse angle is used.",
        "remediation": "A full turn is the total of the angles round a point; a triangle's three angles come to \\(180\\)°, so none of them can reach even that."
      },
      {
        "misconceptionId": "G9-COMPARE:d21-C",
        "description": "Chose \\(89\\)°",
        "rootCause": "Values Not Actually Compared — For one of the other angles to reach \\(89\\)°, it and the obtuse angle would come to at least \\(91 + 89 = 180\\)°, leaving nothing for the third angle, which must be at least \\(1\\)°.",
        "remediation": "So \\(89\\)° is just out of reach and the degree below it is not."
      },
      {
        "misconceptionId": "G9-PARTIAL:d21-D",
        "description": "Chose \\(91\\)°",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — An angle of \\(91\\)° is obtuse in its own right, so the triangle would be carrying two obtuse angles, and those two on their own already pass \\(180\\)°.",
        "remediation": "A triangle has room for only one angle greater than \\(90\\)°."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "Each option below offers three angles and says whether a triangle can have them. Which option is right?",
    "options": [
      {
        "text": "\\(52\\)°, \\(61\\)° and \\(57\\)°: yes, since they come to \\(170\\)° and a triangle's angles need only come up to that",
        "correct": false,
        "feedback": "Chose \\(52\\)°, \\(61\\)° and \\(57\\)°, with a total of \\(170\\)°. The addition is right, and that is what settles it against this set: \\(170\\)° falls \\(10\\)° short, and a triangle's angles come to exactly \\(180\\)°, never less.",
        "misconceptionId": "G9-AREA:d22-A"
      },
      {
        "text": "\\(43\\)°, \\(69\\)° and \\(68\\)°: yes, since the three of them come to exactly \\(180\\)° and not one of them is as big as \\(90\\)°",
        "correct": true,
        "feedback": "Correct. \\(43 + 69 + 68 = 180\\), which is what the three angles of a triangle must come to, and with every angle under \\(90\\)° nothing else stands in the way, so such a triangle can be drawn."
      },
      {
        "text": "\\(90\\)°, \\(93\\)° and \\(7\\)°: yes, since a triangle may have a right angle and the other two angles make up the rest",
        "correct": false,
        "feedback": "Chose \\(90\\)°, \\(93\\)° and \\(7\\)°, with a right angle and an obtuse angle together. Two angles of \\(90\\)° or more use up the whole \\(180\\)° between them and leave nothing for the third; these three in fact come to \\(190\\)°, which is \\(10\\)° too many.",
        "misconceptionId": "G9-OTHER:d22-C"
      },
      {
        "text": "\\(37\\)°, \\(58\\)° and \\(85\\)°: no, since three acute angles cannot make a triangle unless two of them are equal",
        "correct": false,
        "feedback": "Chose \\(37\\)°, \\(58\\)° and \\(85\\)°, ruled out for having no two angles equal. Equal angles are not called for anywhere: \\(37 + 58 + 85 = 180\\), so a triangle with these angles exists, and it is a scalene one, with all three angles different.",
        "misconceptionId": "G9-AREA:d22-D"
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the same test is applied to the four angles of a quadrilateral.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d22-A",
        "description": "Chose \\(52\\)°, \\(61\\)° and \\(57\\)°: yes, since they come to \\(170\\)° and a triangle's angles need only come up to that",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — \\(61\\)° and \\(57\\)°, with a total of \\(170\\)°.",
        "remediation": "The addition is right, and that is what settles it against this set: \\(170\\)° falls \\(10\\)° short, and a triangle's angles come to exactly \\(180\\)°, never less."
      },
      {
        "misconceptionId": "G9-OTHER:d22-C",
        "description": "Chose \\(90\\)°, \\(93\\)° and \\(7\\)°: yes, since a triangle may have a right angle and the other two angles make up the rest",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(93\\)° and \\(7\\)°, with a right angle and an obtuse angle together.",
        "remediation": "Two angles of \\(90\\)° or more use up the whole \\(180\\)° between them and leave nothing for the third; these three in fact come to \\(190\\)°, which is \\(10\\)° too many."
      },
      {
        "misconceptionId": "G9-AREA:d22-D",
        "description": "Chose \\(37\\)°, \\(58\\)° and \\(85\\)°: no, since three acute angles cannot make a triangle unless two of them are equal",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — \\(58\\)° and \\(85\\)°, ruled out for having no two angles equal.",
        "remediation": "Equal angles are not called for anywhere: \\(37 + 58 + 85 = 180\\), so a triangle with these angles exists, and it is a scalene one, with all three angles different."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "In the figure the base of triangle ABC is produced beyond B, and the exterior angle there is \\(126\\)°. Of the two interior angles marked \\(x\\) and \\(y\\), the one at C is twice the one at A. Which pair are they?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 179.44\" width=\"273.4\" height=\"179.44\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the right-hand base vertex; marked: x at A; y at C; 126° outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the right-hand base vertex; marked: x at A; y at C; 126° outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"119.44\" x2=\"169.2\" y2=\"119.44\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"119.44\" x2=\"126.015\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"126.015\" y1=\"60\" x2=\"60\" y2=\"119.44\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"119.44\" x2=\"213.4\" y2=\"119.44\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 119.44 A 27.3 27.3 0 0 0 80.288 101.172\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"98.837\" y=\"104.532\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 105.727 78.267 A 27.3 27.3 0 0 0 142.061 82.086\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"121.666\" y=\"101.372\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 196.5 119.44 A 27.3 27.3 0 0 0 153.153 97.354\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"190.521\" y=\"77.595\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">126°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\)° at A and \\(36\\)° at C",
        "correct": false,
        "feedback": "Chose \\(18\\)° at A and \\(36\\)° at C. These two do stand in the ratio asked for, and they come to \\(54\\)°, which is \\(180 − 126\\), the interior angle at B beside the exterior angle. The pair that makes up the exterior angle sits at the other two vertices and comes to \\(126\\)°.",
        "misconceptionId": "G9-RATIO:d23-A"
      },
      {
        "text": "\\(54\\)° at A and \\(72\\)° at C",
        "correct": false,
        "feedback": "Chose \\(54\\)° at A and \\(72\\)° at C. The two do come to \\(126\\)°, and \\(54\\)° is the interior angle at B, the one beside the exterior angle rather than one of the pair away from it; \\(72\\)° is not twice \\(54\\)° either, so the condition given fails as well.",
        "misconceptionId": "G9-WRONGQ:d23-B"
      },
      {
        "text": "\\(42\\)° at A and \\(84\\)° at C",
        "correct": true,
        "feedback": "Correct. The exterior angle is equal to the two interior opposite angles added, so \\(x + y = 126\\), and \\(y = 2x\\) turns that into \\(3x = 126\\), giving \\(x = 42\\) and \\(y = 84\\). As a check, the angle at B is \\(180 − 126 = 54\\)°, and \\(42 + 84 + 54 = 180\\)."
      },
      {
        "text": "\\(60\\)° at A and \\(120\\)° at C",
        "correct": false,
        "feedback": "Chose \\(60\\)° at A and \\(120\\)° at C. These stand in the ratio asked for and come to \\(180\\)°, the total of all three interior angles, which would leave \\(0\\)° at B. What the pair has to come to is the exterior angle, \\(126\\)°.",
        "misconceptionId": "G9-RATIO:d23-D"
      }
    ],
    "backward": "Splitting an angle total into named parts, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a triangle is built from a side and the angles at its ends.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d23-A",
        "description": "Chose \\(18\\)° at A and \\(36\\)° at C",
        "rootCause": "Ratio Parts or Order Mixed Up — These two do stand in the ratio asked for, and they come to \\(54\\)°, which is \\(180 − 126\\), the interior angle at B beside the exterior angle.",
        "remediation": "The pair that makes up the exterior angle sits at the other two vertices and comes to \\(126\\)°."
      },
      {
        "misconceptionId": "G9-WRONGQ:d23-B",
        "description": "Chose \\(54\\)° at A and \\(72\\)° at C",
        "rootCause": "Wrong Value Reported — The two do come to \\(126\\)°, and \\(54\\)° is the interior angle at B, the one beside the exterior angle rather than one of the pair away from it; \\(72\\)° is not twice \\(54\\)° either, so the condition given fails as well.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-RATIO:d23-D",
        "description": "Chose \\(60\\)° at A and \\(120\\)° at C",
        "rootCause": "Ratio Parts or Order Mixed Up — These stand in the ratio asked for and come to \\(180\\)°, the total of all three interior angles, which would leave \\(0\\)° at B.",
        "remediation": "What the pair has to come to is the exterior angle, \\(126\\)°."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "In the figure the base of triangle ABC is produced beyond A, the angle at B is \\(47\\)°, the angle at C is \\(70\\)° and the exterior angle at A is marked \\(x\\). Which reason licenses no step at all in this figure?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320.2 228.18\" width=\"320.2\" height=\"228.18\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the left-hand base vertex; marked: 47° at B; 70° at C; x outside the triangle on the left. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the left-hand base vertex; marked: 47° at B; 70° at C; x outside the triangle on the left. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.2\" y1=\"168.18\" x2=\"260.2\" y2=\"168.18\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"260.2\" y1=\"168.18\" x2=\"159.32\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"159.32\" y1=\"60\" x2=\"104.2\" y2=\"168.18\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.2\" y1=\"168.18\" x2=\"60\" y2=\"168.18\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 241.581 148.214 A 27.3 27.3 0 0 0 232.9 168.18\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"215.885\" y=\"148.911\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">47°</text>\n<path class=\"angle-arc\" d=\"M 146.927 84.324 A 27.3 27.3 0 0 0 177.939 79.966\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"165.11\" y=\"101.195\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">70°</text>\n<path class=\"angle-arc\" d=\"M 116.594 143.856 A 27.3 27.3 0 0 0 76.9 168.18\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"82.272\" y=\"132.397\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "exterior-angle: it cannot be used, because the rule needs the third interior angle and the figure marks only two",
        "correct": false,
        "feedback": "Chose exterior-angle, ruled out for needing the third interior angle. The rule works from the two interior angles away from the vertex, and those are the \\(47\\)° and the \\(70\\)° the figure marks, so it applies at once and makes \\(x\\) their total.",
        "misconceptionId": "G9-OTHER:d24-A"
      },
      {
        "text": "angle-sum: it is of no use while the angle at A is unknown, since \\(x\\) is already fixed by co-interior angles along the produced base",
        "correct": false,
        "feedback": "Chose angle-sum, ruled out while the angle at A is unknown. The angle sum is exactly what finds that angle: \\(180 − 47 − 70 = 63\\)°. The relation offered in its place would need two parallel lines before it meant anything, and the figure draws none.",
        "misconceptionId": "G9-OTHER:d24-B"
      },
      {
        "text": "straight-line: it gives nothing extra, since congruence fixes \\(x\\) once two sides and the angle between them are known",
        "correct": false,
        "feedback": "Chose straight-line, ruled out because congruence is said to settle \\(x\\) already. Angles on a straight line do apply, since \\(x\\) and the angle at A lie along the produced base. Congruence sets one triangle against another, and only one triangle is drawn; it belongs to later work in any case.",
        "misconceptionId": "G9-PARTIAL:d24-C"
      },
      {
        "text": "co-interior: it relates two angles only where a line crosses a pair of parallel lines, and this figure draws none",
        "correct": true,
        "feedback": "Correct. Co-interior angles relate a pair of parallel lines and a line crossing them, and this figure holds a triangle and a produced side with no parallel lines at all, so no step in it can rest on them. The angle sum, angles on a straight line and the exterior-angle rule each do license a step here."
      }
    ],
    "backward": "Which facts a step is allowed to rest on, from Chapter 11 (Ch11).",
    "forward": "Chapter 13, where the criteria for two triangles to be congruent are set out.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d24-A",
        "description": "Chose exterior-angle: it cannot be used, because the rule needs the third interior angle and the figure marks only two",
        "rootCause": "Not Yet Grouped (Grade 9) — Ruled out for needing the third interior angle.",
        "remediation": "The rule works from the two interior angles away from the vertex, and those are the \\(47\\)° and the \\(70\\)° the figure marks, so it applies at once and makes \\(x\\) their total."
      },
      {
        "misconceptionId": "G9-OTHER:d24-B",
        "description": "Chose angle-sum: it is of no use while the angle at A is unknown, since \\(x\\) is already fixed by co-interior angles along the produced base",
        "rootCause": "Not Yet Grouped (Grade 9) — Ruled out while the angle at A is unknown.",
        "remediation": "The angle sum is exactly what finds that angle: \\(180 − 47 − 70 = 63\\)°. The relation offered in its place would need two parallel lines before it meant anything, and the figure draws none."
      },
      {
        "misconceptionId": "G9-PARTIAL:d24-C",
        "description": "Chose straight-line: it gives nothing extra, since congruence fixes \\(x\\) once two sides and the angle between them are known",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Ruled out because congruence is said to settle \\(x\\) already.",
        "remediation": "Angles on a straight line do apply, since \\(x\\) and the angle at A lie along the produced base. Congruence sets one triangle against another, and only one triangle is drawn; it belongs to later work in any case."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Going right round the point, the three angles in this figure measure \\(4x\\)°, \\((3x + 10)\\)° and \\((2x − 10)\\)°. Which value does the smallest of them take?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276.339 242.207\" width=\"276.339\" height=\"242.207\" role=\"img\" aria-label=\"3 rays from one point, drawn in order round the point; marked: 4x between the first and second rays; 3x + 10 between the second and third rays; 2x − 10 between the last ray and the first. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from one point, drawn in order round the point; marked: 4x between the first and second rays; 3x + 10 between the second and third rays; 2x − 10 between the last ray and the first. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"135.739\" y1=\"106.468\" x2=\"216.339\" y2=\"106.468\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"106.468\" x2=\"60\" y2=\"78.901\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"106.468\" x2=\"163.306\" y2=\"182.207\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 163.039 106.468 A 27.3 27.3 0 0 0 110.086 97.131\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"142.963\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">4x</text>\n<path class=\"angle-arc\" d=\"M 110.086 97.131 A 27.3 27.3 0 0 0 145.076 132.122\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"95.595\" y=\"146.612\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">3x + 10</text>\n<path class=\"angle-arc\" d=\"M 145.076 132.122 A 27.3 27.3 0 0 0 163.039 106.468\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"184.054\" y=\"140.299\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">2x − 10</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(70\\)°",
        "correct": true,
        "feedback": "Correct. The three fill the turn, so \\(4x + (3x + 10) + (2x − 10) = 360\\), which is \\(9x = 360\\) and \\(x = 40\\); the angles are \\(160\\)°, \\(130\\)° and \\(70\\)°, and the smallest is \\(70\\)°."
      },
      {
        "text": "\\(30\\)°",
        "correct": false,
        "feedback": "Chose \\(30\\)°. The total was set at \\(180\\)° instead of \\(360\\)°, giving \\(9x = 180\\) and \\(x = 20\\), whose angles are \\(80\\)°, \\(70\\)° and \\(30\\)°. A point carries a full turn, not a straight line.",
        "misconceptionId": "G9-WRONGOP:r1-B"
      },
      {
        "text": "\\(58\\)°",
        "correct": false,
        "feedback": "Chose \\(58\\)°. Two of the three expressions were taken to be equal without anything saying so: \\(4x + 2(3x + 10) = 360\\) gives \\(10x = 340\\) and \\(x = 34\\). Nothing in the figure marks any two of these angles as equal.",
        "misconceptionId": "G9-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(10\\)°",
        "correct": false,
        "feedback": "Chose \\(10\\)°. The three were set to add to \\(90\\)° rather than \\(360\\)°, giving \\(9x = 90\\) and \\(x = 10\\), whose angles are \\(40\\)°, \\(40\\)° and \\(10\\)°. The angles round a point fill a whole turn.",
        "misconceptionId": "G9-WRONGQ:r1-D"
      }
    ],
    "backward": "Gathering like terms and solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r1-B",
        "description": "Chose \\(30\\)°",
        "rootCause": "Wrong Operation Substituted — The total was set at \\(180\\)° instead of \\(360\\)°, giving \\(9x = 180\\) and \\(x = 20\\), whose angles are \\(80\\)°, \\(70\\)° and \\(30\\)°.",
        "remediation": "A point carries a full turn, not a straight line."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r1-C",
        "description": "Chose \\(58\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Two of the three expressions were taken to be equal without anything saying so: \\(4x + 2(3x + 10) = 360\\) gives \\(10x = 340\\) and \\(x = 34\\).",
        "remediation": "Nothing in the figure marks any two of these angles as equal."
      },
      {
        "misconceptionId": "G9-WRONGQ:r1-D",
        "description": "Chose \\(10\\)°",
        "rootCause": "Wrong Value Reported — The three were set to add to \\(90\\)° rather than \\(360\\)°, giving \\(9x = 90\\) and \\(x = 10\\), whose angles are \\(40\\)°, \\(40\\)° and \\(10\\)°.",
        "remediation": "The angles round a point fill a whole turn."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Reading this figure, a student reported the angle on the right of the crossing as \\(57\\)°, got by taking the angle marked \\(x\\) away from \\(180\\)°. The report is right. What are \\(x\\) and \\(y\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 255.194\" width=\"281.2\" height=\"255.194\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 57° to the right of the crossing; x above the crossing; y below the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 57° to the right of the crossing; x above the crossing; y below the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"127.597\" x2=\"221.2\" y2=\"127.597\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"96.702\" y1=\"195.194\" x2=\"184.498\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 127.597 A 27.3 27.3 0 0 0 155.469 104.701\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"183.013\" y=\"104.569\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">57°</text>\n<path class=\"angle-arc\" d=\"M 155.469 104.701 A 27.3 27.3 0 0 0 113.3 127.597\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"120.629\" y=\"90.815\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 125.731 150.493 A 27.3 27.3 0 0 0 167.9 127.597\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"160.571\" y=\"164.378\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 303\\)° and \\(y = 303\\)°",
        "correct": false,
        "feedback": "Chose \\(303\\)° for each. The subtraction was taken from \\(360\\)° rather than \\(180\\)°. The student's own step names \\(180\\)° as the total, and \\(360\\)° is what all four angles at the crossing come to together.",
        "misconceptionId": "G9-WRONGQ:r2-A"
      },
      {
        "text": "\\(x = 123\\)° and \\(y = 123\\)°",
        "correct": true,
        "feedback": "Correct. The student's step says \\(x\\) and the \\(57\\)° angle add to \\(180\\)°, so \\(x = 180\\)° − \\(57\\)° = \\(123\\)°; and \\(y\\) lies across the crossing from \\(x\\), so \\(y = 123\\)° as well."
      },
      {
        "text": "\\(x = 57\\)° and \\(y = 57\\)°",
        "correct": false,
        "feedback": "Chose \\(57\\)° for each. The pair was assumed to be equal, so the student's \\(57\\)° was simply copied back to \\(x\\). The side-by-side pair on a line adds to \\(180\\)°, and is equal only when each angle is \\(90\\)°.",
        "misconceptionId": "G9-SIMULT:r2-C"
      },
      {
        "text": "\\(x = 237\\)° and \\(y = 237\\)°",
        "correct": false,
        "feedback": "Chose \\(237\\)° for each. The \\(57\\)° was added to \\(180\\)° instead of taken from it. The step the student reports is a subtraction, so undoing it means subtracting once, not adding.",
        "misconceptionId": "G9-WRONGOP:r2-D"
      }
    ],
    "backward": "The \\(180\\)° of a straight line and the equality of the opposite pair, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r2-A",
        "description": "Chose \\(x = 303\\)° and \\(y = 303\\)°",
        "rootCause": "Wrong Value Reported — The subtraction was taken from \\(360\\)° rather than \\(180\\)°.",
        "remediation": "The student's own step names \\(180\\)° as the total, and \\(360\\)° is what all four angles at the crossing come to together."
      },
      {
        "misconceptionId": "G9-SIMULT:r2-C",
        "description": "Chose \\(x = 57\\)° and \\(y = 57\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — The pair was assumed to be equal, so the student's \\(57\\)° was simply copied back to \\(x\\).",
        "remediation": "The side-by-side pair on a line adds to \\(180\\)°, and is equal only when each angle is \\(90\\)°."
      },
      {
        "misconceptionId": "G9-WRONGOP:r2-D",
        "description": "Chose \\(x = 237\\)° and \\(y = 237\\)°",
        "rootCause": "Wrong Operation Substituted — The \\(57\\)° was added to \\(180\\)° instead of taken from it.",
        "remediation": "The step the student reports is a subtraction, so undoing it means subtracting once, not adding."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "In the figure three angles fill the turn about the point, every one of them a whole number of degrees, and \\(x\\) is reflex. How large can the smaller of \\(y\\) and \\(n\\) be made?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276.339 246.761\" width=\"276.339\" height=\"246.761\" role=\"img\" aria-label=\"3 rays from one point, drawn in order round the point; marked: y between the first and second rays; n between the second and third rays; x between the last ray and the first.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from one point, drawn in order round the point; marked: y between the first and second rays; n between the second and third rays; x between the last ray and the first.</title>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.293\" x2=\"216.339\" y2=\"140.293\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.293\" x2=\"142.764\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.293\" x2=\"60\" y2=\"112.726\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 163.039 140.293 A 27.3 27.3 0 0 0 138.119 113.097\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"166.866\" y=\"111.771\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 138.119 113.097 A 27.3 27.3 0 0 0 110.086 130.956\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"113.172\" y=\"104.87\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 117.269 133.571 A 19.656 19.656 0 1 0 155.395 140.293\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"128.515\" y=\"181.261\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(120\\)°, reached by giving all three angles an equal share of the turn",
        "correct": false,
        "feedback": "Chose \\(120\\)°. The turn was shared out equally, which sets aside what the figure says about \\(x\\). An equal share would put \\(x\\) at \\(120\\)°, and \\(120\\)° is not reflex.",
        "misconceptionId": "G9-RATIO:r3-A"
      },
      {
        "text": "\\(1\\)°, reached when \\(x\\) is \\(358\\)° and \\(y\\) and \\(n\\) are both \\(1\\)°",
        "correct": false,
        "feedback": "Chose \\(1\\)°. This is the smallest the smaller of the two can be, not the largest: \\(x = 358\\)° with \\(y\\) and \\(n\\) at \\(1\\)° each is a legal figure, but the question asks how large the smaller angle can get.",
        "misconceptionId": "G9-WRONGQ:r3-B"
      },
      {
        "text": "\\(89\\)°, reached when \\(x\\) is \\(182\\)° and \\(y\\) and \\(n\\) are both \\(89\\)°",
        "correct": true,
        "feedback": "Correct. The three fill the turn, so \\(y + n = 360\\)° − \\(x\\); \\(x\\) reflex means \\(x &gt; 180\\)°, so \\(y + n &lt; 180\\)° and the smaller of the two is below \\(90\\)°. In whole degrees the largest it reaches is \\(89\\)°, with \\(x = 182\\)° and \\(y = n = 89\\)°."
      },
      {
        "text": "\\(90\\)°, reached when \\(x\\) is \\(180\\)° and \\(y\\) and \\(n\\) are both \\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. The bound \\(90\\)° was treated as reachable, but reaching it needs \\(x = 180\\)°, which is a straight angle rather than a reflex one. What is wanted is the largest whole number of degrees strictly below \\(90\\)°.",
        "misconceptionId": "G9-WRONGQ:r3-D"
      }
    ],
    "backward": "Reading a largest value off an inequality, from Chapter 6, with the largest whole number below a bound, from Chapter 1 (Ch6, Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:r3-A",
        "description": "Chose \\(120\\)°, reached by giving all three angles an equal share of the turn",
        "rootCause": "Ratio Parts or Order Mixed Up — The turn was shared out equally, which sets aside what the figure says about \\(x\\).",
        "remediation": "An equal share would put \\(x\\) at \\(120\\)°, and \\(120\\)° is not reflex."
      },
      {
        "misconceptionId": "G9-WRONGQ:r3-B",
        "description": "Chose \\(1\\)°, reached when \\(x\\) is \\(358\\)° and \\(y\\) and \\(n\\) are both \\(1\\)°",
        "rootCause": "Wrong Value Reported — This is the smallest the smaller of the two can be, not the largest: \\(x = 358\\)° with \\(y\\) and \\(n\\) at \\(1\\)° each is a legal figure, but the question asks how large the smaller angle can get.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:r3-D",
        "description": "Chose \\(90\\)°, reached when \\(x\\) is \\(180\\)° and \\(y\\) and \\(n\\) are both \\(90\\)°",
        "rootCause": "Wrong Value Reported — The bound \\(90\\)° was treated as reachable, but reaching it needs \\(x = 180\\)°, which is a straight angle rather than a reflex one.",
        "remediation": "What is wanted is the largest whole number of degrees strictly below \\(90\\)°."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "Two lines of working are copied from a learner's book. Line \\(1\\): the angle above Q comes to \\(37\\)°, since it and the \\(143\\)° angle lie along a straight line at Q. Line \\(2\\): \\(x = 143\\)°. On which relation does line \\(2\\) depend?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 426.162 268.342\" width=\"426.162\" height=\"268.342\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 143° to the right of Q; x to the left of P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 143° to the right of Q; x to the left of P.</title>\n<line class=\"ray\" x1=\"60\" y1=\"83.471\" x2=\"231.6\" y2=\"83.471\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"194.562\" y1=\"184.871\" x2=\"366.162\" y2=\"184.871\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"311.509\" y1=\"208.342\" x2=\"114.653\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 79.337 L 145.8 83.471 L 139.185 87.604\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 273.748 180.737 L 280.362 184.871 L 273.748 189.004\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 307.662 184.871 A 27.3 27.3 0 0 0 258.56 168.441\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"294.623\" y=\"142.252\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">143°</text>\n<path class=\"angle-arc\" d=\"M 118.5 83.471 A 27.3 27.3 0 0 0 167.603 99.9\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"132.6\" y=\"122.921\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Alternate angles are equal: \\(x\\) and the \\(143\\)° angle lie on the same side of the transversal, one at each crossing, so the pair comes to \\(180\\)°",
        "correct": false,
        "feedback": "Chose alternate angles, with the two on the same side of the transversal. The name is right and the ground given belongs to the co-interior pair; a pair between the parallels on one side of the transversal adds to \\(180\\)°, which would leave \\(x\\) at \\(37\\)°.",
        "misconceptionId": "G9-SIMULT:r4-A"
      },
      {
        "text": "The two angles at P on either side of the transversal add to \\(180\\)°, which is true of this figure and fixes \\(x\\)",
        "correct": false,
        "feedback": "Chose the two angles at P adding to \\(180\\)°. They do add to \\(180\\)°, since they lie along the transversal at P, but that fact gives neither of them a size on its own, and \\(x\\) has to come from the \\(143\\)° angle at the other crossing.",
        "misconceptionId": "G9-PARTIAL:r4-B"
      },
      {
        "text": "A transversal is a line that cuts two or more other lines, and it is that definition which makes the two angles equal here",
        "correct": false,
        "feedback": "Chose the definition of a transversal. The definition settles which line is the transversal and says nothing about the sizes of the angles it makes; what makes \\(x\\) equal to \\(143\\)° is where the two angles lie in relation to the transversal and the parallels.",
        "misconceptionId": "G9-OTHER:r4-C"
      },
      {
        "text": "Alternate angles are equal: \\(x\\) and the \\(143\\)° angle lie between the parallels, on opposite sides of the transversal",
        "correct": true,
        "feedback": "Correct. \\(x\\) lies between the parallels on one side of the transversal and the \\(143\\)° angle lies between them on the other side, so they are an alternate pair, and an alternate pair at two parallels is equal: \\(x = 143\\)°."
      }
    ],
    "backward": "Naming the relation a step rests on, from Chapter 11 (Ch11), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where an angle in a semicircle is shown to be a right angle.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r4-A",
        "description": "Chose Alternate angles are equal: \\(x\\) and the \\(143\\)° angle lie on the same side of the transversal, one at each crossing, so the pair comes to \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — With the two on the same side of the transversal.",
        "remediation": "The name is right and the ground given belongs to the co-interior pair; a pair between the parallels on one side of the transversal adds to \\(180\\)°, which would leave \\(x\\) at \\(37\\)°."
      },
      {
        "misconceptionId": "G9-PARTIAL:r4-B",
        "description": "Chose The two angles at P on either side of the transversal add to \\(180\\)°, which is true of this figure and fixes \\(x\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — They do add to \\(180\\)°, since they lie along the transversal at P, but that fact gives neither of them a size on its own, and \\(x\\) has to come from the \\(143\\)° angle at the other crossing.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OTHER:r4-C",
        "description": "Chose A transversal is a line that cuts two or more other lines, and it is that definition which makes the two angles equal here",
        "rootCause": "Not Yet Grouped (Grade 9) — The definition settles which line is the transversal and says nothing about the sizes of the angles it makes; what makes \\(x\\) equal to \\(143\\)° is where the two angles lie in relation to the transversal and the parallels.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "The figure marks \\((2x + 9)\\)° above P and \\((x + 36)\\)° to the right of Q. What is \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 307.66 311.216\" width=\"307.66\" height=\"311.216\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (2x + 9)° above P; (x + 36)° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (2x + 9)° above P; (x + 36)° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"76.06\" y1=\"111.296\" x2=\"247.66\" y2=\"111.296\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"212.696\" x2=\"231.6\" y2=\"212.696\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.699\" y1=\"251.216\" x2=\"167.961\" y2=\"72.776\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 155.245 107.163 L 161.86 111.296 L 155.245 115.429\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 208.563 L 145.8 212.696 L 139.185 216.829\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 166.131 84.332 A 27.3 27.3 0 0 0 134.56 111.296\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"122.747\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 9)°</text>\n<path class=\"angle-arc\" d=\"M 173.1 212.696 A 27.3 27.3 0 0 0 150.071 185.732\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"193.957\" y=\"171.566\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(x + 36)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 45\\): the angle below P is \\((2x + 9)\\)° too, being vertically opposite the angle above P, and with \\((x + 36)\\)° it makes a co-interior pair, so \\(3x + 45 = 180\\)",
        "correct": true,
        "feedback": "Correct. The angle below P is vertically opposite the angle above P, so it is \\((2x + 9)\\)° as well; it and the \\((x + 36)\\)° angle at Q lie between the parallels on the same side of the transversal, so \\((2x + 9) + (x + 36) = 180\\), which is \\(3x + 45 = 180\\), so \\(3x = 135\\) and \\(x = 45\\)."
      },
      {
        "text": "\\(x = 60\\): the two expressions share the \\(180\\)° between them once the plain numbers are set aside, so \\(2x + x = 180\\) and \\(x = 60\\)",
        "correct": false,
        "feedback": "Chose \\(x = 60\\) from \\(2x + x = 180\\). The \\(9\\) and the \\(36\\) are parts of the two angles and have to be carried: the two expressions add to \\(3x + 45\\), so it is \\(3x + 45\\) that comes to \\(180\\) and \\(3x\\) that comes to \\(135\\).",
        "misconceptionId": "G9-RATIO:r5-B"
      },
      {
        "text": "\\(x = 27\\): the angle above P and the angle to the right of Q are corresponding angles, so the two expressions are equal, giving \\(2x + 9 = x + 36\\) and \\(x = 27\\)",
        "correct": false,
        "feedback": "Chose \\(x = 27\\) from \\(2x + 9 = x + 36\\), with both angles then reading \\(63\\)°. A corresponding pair sits the same way round at the two crossings, and the angle corresponding to the one above P is the angle above Q rather than the angle to the right of Q; the step across the crossing at P comes first, and the pair it produces lies between the parallels on one side of the transversal, so the two expressions add to \\(180\\)° instead of agreeing.",
        "misconceptionId": "G9-WRONGQ:r5-C"
      },
      {
        "text": "\\(x = 99\\): the angle above P works out as \\(99\\)° once the equation has been solved, and \\(99\\)° is the size the question is after",
        "correct": false,
        "feedback": "Chose \\(x = 99\\), the size of the angle above P. Since \\(2 × 45 + 9 = 99\\), that is the angle itself; what the question asks for is \\(x\\), and \\(2x + 9 = 99\\) gives \\(x = 45\\).",
        "misconceptionId": "G9-WRONGQ:r5-D"
      }
    ],
    "backward": "Forming and solving a linear equation, from Chapter 6 (Ch6), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where the sides of two triangles are matched in pairs.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:r5-B",
        "description": "Chose \\(x = 60\\): the two expressions share the \\(180\\)° between them once the plain numbers are set aside, so \\(2x + x = 180\\) and \\(x = 60\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — The \\(9\\) and the \\(36\\) are parts of the two angles and have to be carried: the two expressions add to \\(3x + 45\\), so it is \\(3x + 45\\) that comes to \\(180\\) and \\(3x\\) that comes to \\(135\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-WRONGQ:r5-C",
        "description": "Chose \\(x = 27\\): the angle above P and the angle to the right of Q are corresponding angles, so the two expressions are equal, giving \\(2x + 9 = x + 36\\) and \\(x = 27\\)",
        "rootCause": "Wrong Value Reported — With both angles then reading \\(63\\)°.",
        "remediation": "A corresponding pair sits the same way round at the two crossings, and the angle corresponding to the one above P is the angle above Q rather than the angle to the right of Q; the step across the crossing at P comes first, and the pair it produces lies between the parallels on one side of the transversal, so the two expressions add to \\(180\\)° instead of agreeing."
      },
      {
        "misconceptionId": "G9-WRONGQ:r5-D",
        "description": "Chose \\(x = 99\\): the angle above P works out as \\(99\\)° once the equation has been solved, and \\(99\\)° is the size the question is after",
        "rootCause": "Wrong Value Reported — The size of the angle above P.",
        "remediation": "Since \\(2 × 45 + 9 = 99\\), that is the angle itself; what the question asks for is \\(x\\), and \\(2x + 9 = 99\\) gives \\(x = 45\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "Here is a true statement: \"If two lines are parallel and a third line crosses both of them, then the corresponding angles at the two crossings are equal.\" Which of these is its converse?",
    "options": [
      {
        "text": "If two lines are not parallel and a third line crosses both of them, then the corresponding angles at the two crossings are not equal",
        "correct": false,
        "feedback": "Chose both parts negated in place, which gives the inverse. An inverse is equivalent to the converse and not to the original, so this sentence needs its own proof exactly as the converse does; it does not come free with the statement above.",
        "misconceptionId": "G9-PROPORTION:r6-A"
      },
      {
        "text": "If a third line crosses two lines and the corresponding angles at the two crossings are equal, then the two lines are parallel",
        "correct": true,
        "feedback": "Correct. The converse exchanges the condition with the conclusion and negates nothing. The condition here has two parts, and the part about a third line crossing sets the scene for both statements, so it stays where it is; what changes places is the parallelism and the equality of the angles."
      },
      {
        "text": "If the corresponding angles at the two crossings are not equal, then the two lines are not parallel and no third line crosses them",
        "correct": false,
        "feedback": "Chose the parts exchanged with every clause of the condition negated, the one about a third line included. That clause only sets the scene and has to stay as it is; negating it produces a sentence about figures the original never spoke of.",
        "misconceptionId": "G9-RATE:r6-C"
      },
      {
        "text": "If the corresponding angles at the two crossings are equal, then a third line crosses the two lines in question",
        "correct": false,
        "feedback": "Chose only part of the condition exchanged. The equality has changed places with the crossing line rather than with the parallelism, so the sentence ends by claiming something that was given at the start.",
        "misconceptionId": "G9-WRONGQ:r6-D"
      }
    ],
    "backward": "Exchanging the condition and the conclusion of a statement, and telling that apart from negating both, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:r6-A",
        "description": "Chose If two lines are not parallel and a third line crosses both of them, then the corresponding angles at the two crossings are not equal",
        "rootCause": "Direct and Inverse Proportion Confused — It gives the inverse.",
        "remediation": "An inverse is equivalent to the converse and not to the original, so this sentence needs its own proof exactly as the converse does; it does not come free with the statement above."
      },
      {
        "misconceptionId": "G9-RATE:r6-C",
        "description": "Chose If the corresponding angles at the two crossings are not equal, then the two lines are not parallel and no third line crosses them",
        "rootCause": "Rate Misread (Speed, Density, Average) — The one about a third line included.",
        "remediation": "That clause only sets the scene and has to stay as it is; negating it produces a sentence about figures the original never spoke of."
      },
      {
        "misconceptionId": "G9-WRONGQ:r6-D",
        "description": "Chose If the corresponding angles at the two crossings are equal, then a third line crosses the two lines in question",
        "rootCause": "Wrong Value Reported — The equality has changed places with the crossing line rather than with the parallelism, so the sentence ends by claiming something that was given at the start.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "Four lines are ruled across one sheet of paper, each parallel to a line \\(d\\) on that sheet, and a line s is ruled across all four. Which statement about s and the four is true?",
    "options": [
      {
        "text": "s cuts three of the four at the same angle, while the fourth is not guaranteed to be cut at that angle as well",
        "correct": false,
        "feedback": "Chose a limit of three lines. The number of lines never enters the argument: it works on two lines and a third that both are parallel to, and four lines offer more such pairs than three, not fewer, so the fourth is cut at that same angle too.",
        "misconceptionId": "G9-OTHER:r7-A"
      },
      {
        "text": "s cuts all four of the ruled lines at the same angle, but only once it is also given that the four of them lie in one plane",
        "correct": false,
        "feedback": "Chose a condition the question already supplies. The four lines are ruled across one sheet, so they lie in one plane from the start; asking for that again demands something already in hand, and both parts of the conclusion were available without it.",
        "misconceptionId": "G9-RATIO:r7-B"
      },
      {
        "text": "s cuts all four of the ruled lines at the same angle, and nothing beyond their being parallel to \\(d\\) is needed to know it",
        "correct": true,
        "feedback": "Correct. Two lines in a plane parallel to the same line are parallel to each other, so the four ruled lines are parallel pair by pair. Then s crosses a set of parallel lines, and the corresponding angles it makes with any two of them are equal, so the angle it cuts is the same at all four. The sheet supplies the one plane, so nothing further is needed."
      },
      {
        "text": "Two of the four may still meet, so s need not cut them all alike: each is asked to keep clear of \\(d\\) and not of its neighbours",
        "correct": false,
        "feedback": "Chose that two may still meet. Keeping clear of \\(d\\) is not all that being parallel to \\(d\\) does. If two of the ruled lines met, two lines through that point would each be parallel to \\(d\\), which one plane does not allow — and it is their being parallel that makes s cut them alike.",
        "misconceptionId": "G9-OTHER:r7-D"
      }
    ],
    "backward": "That lines parallel to one and the same line are parallel to each other, needing only one plane, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r7-A",
        "description": "Chose s cuts three of the four at the same angle, while the fourth is not guaranteed to be cut at that angle as well",
        "rootCause": "Not Yet Grouped (Grade 9) — The number of lines never enters the argument: it works on two lines and a third that both are parallel to, and four lines offer more such pairs than three, not fewer, so the fourth is cut at that same angle too.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-RATIO:r7-B",
        "description": "Chose s cuts all four of the ruled lines at the same angle, but only once it is also given that the four of them lie in one plane",
        "rootCause": "Ratio Parts or Order Mixed Up — The four lines are ruled across one sheet, so they lie in one plane from the start; asking for that again demands something already in hand, and both parts of the conclusion were available without it.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OTHER:r7-D",
        "description": "Chose Two of the four may still meet, so s need not cut them all alike: each is asked to keep clear of \\(d\\) and not of its neighbours",
        "rootCause": "Not Yet Grouped (Grade 9) — Keeping clear of \\(d\\) is not all that being parallel to \\(d\\) does.",
        "remediation": "If two of the ruled lines met, two lines through that point would each be parallel to \\(d\\), which one plane does not allow — and it is their being parallel that makes s cut them alike."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "Three expressions, \\((5x − 20)\\)°, \\((2x + 15)\\)° and \\((3x − 25)\\)°, stand for the three angles of one triangle. How large is the biggest of those angles?",
    "options": [
      {
        "text": "\\(21\\)°",
        "correct": false,
        "feedback": "Chose \\(21\\)°. This is the value of \\(x\\), the number the three expressions are built from rather than an angle of the triangle; the angles appear only once \\(x\\) goes back into each expression.",
        "misconceptionId": "G9-WRONGQ:r8-A"
      },
      {
        "text": "\\(38\\)°",
        "correct": false,
        "feedback": "Chose \\(38\\)°. This is \\((3x − 25)\\)° with \\(x = 21\\), and it is the smallest of the three angles rather than the largest; the expression beginning with \\(5x\\) comes out well above it.",
        "misconceptionId": "G9-WRONGQ:r8-B"
      },
      {
        "text": "\\(95\\)°",
        "correct": false,
        "feedback": "Chose \\(95\\)°. The \\(−20\\) was left out while the three expressions were being added: \\(10x − 10 = 180\\) gives \\(x = 19\\) and \\(5(19) = 95\\). Every constant in the three expressions belongs in the total, and keeping the \\(−20\\) gives \\(10x − 30 = 180\\) instead.",
        "misconceptionId": "G9-INCOMPLETE:r8-C"
      },
      {
        "text": "\\(85\\)°",
        "correct": true,
        "feedback": "Correct. The three angles add to \\(180\\)°, so \\((5x − 20) + (2x + 15) + (3x − 25) = 180\\), which is \\(10x − 30 = 180\\) and \\(x = 21\\). The angles are \\(85\\)°, \\(57\\)° and \\(38\\)°, and the largest is \\(85\\)°."
      }
    ],
    "backward": "Collecting like terms before solving, from Chapter 6 (Ch6).",
    "forward": "Chapter 14, where an unknown angle of a four-sided figure is found from a total of \\(360\\)°.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r8-A",
        "description": "Chose \\(21\\)°",
        "rootCause": "Wrong Value Reported — This is the value of \\(x\\), the number the three expressions are built from rather than an angle of the triangle; the angles appear only once \\(x\\) goes back into each expression.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:r8-B",
        "description": "Chose \\(38\\)°",
        "rootCause": "Wrong Value Reported — This is \\((3x − 25)\\)° with \\(x = 21\\), and it is the smallest of the three angles rather than the largest; the expression beginning with \\(5x\\) comes out well above it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r8-C",
        "description": "Chose \\(95\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The \\(−20\\) was left out while the three expressions were being added: \\(10x − 10 = 180\\) gives \\(x = 19\\) and \\(5(19) = 95\\).",
        "remediation": "Every constant in the three expressions belongs in the total, and keeping the \\(−20\\) gives \\(10x − 30 = 180\\) instead."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "The picture shows triangle ABC with its base running on past B and the angle outside there written as \\(x\\); inside it, \\(41\\)° sits at A and \\(72\\)° at C. Which of the four reasons below has nothing in this picture to rest on?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320.2 219.057\" width=\"320.2\" height=\"219.057\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the right-hand base vertex; marked: 41° at A; 72° at C; x outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the right-hand base vertex; marked: 41° at A; 72° at C; x outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"159.057\" x2=\"216\" y2=\"159.057\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"216\" y1=\"159.057\" x2=\"173.953\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"173.953\" y1=\"60\" x2=\"60\" y2=\"159.057\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"216\" y1=\"159.057\" x2=\"260.2\" y2=\"159.057\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 159.057 A 27.3 27.3 0 0 0 80.604 141.147\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"105.25\" y=\"142.139\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">41°</text>\n<path class=\"angle-arc\" d=\"M 153.349 77.91 A 27.3 27.3 0 0 0 184.62 85.13\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"164.378\" y=\"101.47\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">72°</text>\n<path class=\"angle-arc\" d=\"M 243.3 159.057 A 27.3 27.3 0 0 0 205.333 133.928\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"239.199\" y=\"124.007\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "alternate: it relates two angles only where one line crosses a pair of parallel lines, and this figure draws no parallels",
        "correct": true,
        "feedback": "Correct. Alternate angles relate a pair of parallel lines and a line crossing them, and nothing in this figure is drawn parallel to anything else, so no step can rest on that relation. Each of the other three reasons licenses a step in the figure as it stands."
      },
      {
        "text": "straight-line: it is of no use here, because the angles round B make a full turn of \\(360\\)° and the produced base does not divide it evenly",
        "correct": false,
        "feedback": "Chose straight-line, ruled out because the angles round B were said to make a full turn. Angles on a straight line do apply: \\(x\\) and the angle at B lie along the produced base and come to \\(180\\)° between them. The \\(360\\)° total belongs to the angles all round a point, which is not what any step here needs.",
        "misconceptionId": "G9-ROUND:r9-B"
      },
      {
        "text": "angle-sum: it cannot be used, because the triangle would have to be isosceles before its three angles could be added",
        "correct": false,
        "feedback": "Chose angle-sum, ruled out unless the triangle is isosceles. The three angles of every triangle come to \\(180\\)°, whatever its sides do, and here that gives the angle at B as \\(180 − 41 − 72 = 67\\)°. Nothing in the figure marks two sides or two angles equal in any case.",
        "misconceptionId": "G9-AREA:r9-C"
      },
      {
        "text": "exterior-angle: it gives nothing here, since the rule applies only at the vertex where the two marked angles meet",
        "correct": false,
        "feedback": "Chose exterior-angle, ruled out as applying only where the marked angles meet. The rule is about the vertex the base is produced at: \\(x\\) is equal to the two interior angles away from B, and those are exactly the \\(41\\)° and the \\(72\\)° that are marked.",
        "misconceptionId": "G9-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Which facts a step is allowed to rest on, from Chapter 11 (Ch11).",
    "forward": "Chapter 13, where triangles are compared by the measurements that fix them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r9-B",
        "description": "Chose straight-line: it is of no use here, because the angles round B make a full turn of \\(360\\)° and the produced base does not divide it evenly",
        "rootCause": "Rounding or Significant Figures Error — Ruled out because the angles round B were said to make a full turn.",
        "remediation": "Angles on a straight line do apply: \\(x\\) and the angle at B lie along the produced base and come to \\(180\\)° between them. The \\(360\\)° total belongs to the angles all round a point, which is not what any step here needs."
      },
      {
        "misconceptionId": "G9-AREA:r9-C",
        "description": "Chose angle-sum: it cannot be used, because the triangle would have to be isosceles before its three angles could be added",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Ruled out unless the triangle is isosceles.",
        "remediation": "The three angles of every triangle come to \\(180\\)°, whatever its sides do, and here that gives the angle at B as \\(180 − 41 − 72 = 67\\)°. Nothing in the figure marks two sides or two angles equal in any case."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r9-D",
        "description": "Chose exterior-angle: it gives nothing here, since the rule applies only at the vertex where the two marked angles meet",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ruled out as applying only where the marked angles meet.",
        "remediation": "The rule is about the vertex the base is produced at: \\(x\\) is equal to the two interior angles away from B, and those are exactly the \\(41\\)° and the \\(72\\)° that are marked."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "Some learners are asked what can be claimed about a pair of straight lines L and M lying on one flat sheet. Four of the answers handed in are set out below, and only one of them holds in every case. Which one?",
    "options": [
      {
        "text": "If L and M are perpendicular, they are parallel as well, because the angle between their directions stays \\(90\\)° all along.",
        "correct": false,
        "feedback": "Parallel lines have no point in common and perpendicular lines have one, so no pair can be both. The steady \\(90\\)° is what the crossing produces, and a crossing is what parallel lines never have.",
        "misconceptionId": "G9-SIMULT:r10-A"
      },
      {
        "text": "If L and M are perpendicular, then they meet, and the point where they meet is the only point they have in common.",
        "correct": true,
        "feedback": "Correct. Perpendicular lines make a right angle, which takes a crossing, so they meet; and two different lines with two points in common would be one line, so they meet only once."
      },
      {
        "text": "If L and M pass through one and the same point, they must stand at right angles to each other where they meet.",
        "correct": false,
        "feedback": "Two lines through one point may meet at any angle at all, and a right angle is one case out of many. Nothing but the given angle settles whether a crossing is square.",
        "misconceptionId": "G9-OTHER:r10-C"
      },
      {
        "text": "If L and M are two different lines in a plane, they cross at exactly one point, whether or not that crossing is square.",
        "correct": false,
        "feedback": "The parallel case has been left out again. Two different lines in a plane may have no point in common at all; what is true is that when they do meet, they meet exactly once.",
        "misconceptionId": "G9-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Testing whether a statement holds in every case, and that two points fix one straight line, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r10-A",
        "description": "Chose If L and M are perpendicular, they are parallel as well, because the angle between their directions stays \\(90\\)° all along.",
        "rootCause": "Simultaneous Equations Substitution Error — Parallel lines have no point in common and perpendicular lines have one, so no pair can be both.",
        "remediation": "The steady \\(90\\)° is what the crossing produces, and a crossing is what parallel lines never have."
      },
      {
        "misconceptionId": "G9-OTHER:r10-C",
        "description": "Chose If L and M pass through one and the same point, they must stand at right angles to each other where they meet.",
        "rootCause": "Not Yet Grouped (Grade 9) — Two lines through one point may meet at any angle at all, and a right angle is one case out of many.",
        "remediation": "Nothing but the given angle settles whether a crossing is square."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r10-D",
        "description": "Chose If L and M are two different lines in a plane, they cross at exactly one point, whether or not that crossing is square.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The parallel case has been left out again.",
        "remediation": "Two different lines in a plane may have no point in common at all; what is true is that when they do meet, they meet exactly once."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "A learner describes a figure, all of it drawn in one plane: \"AB is a ray with an end point at A and a second end point at B, and it crosses both of the parallel lines L and M.\" Can such a figure be drawn?",
    "options": [
      {
        "text": "possible, because AB is the part of a line lying between its two end points, and such a part may be called a ray as well as a segment",
        "correct": false,
        "feedback": "A part of a line with two end points is a segment, and segment is the word for it. A ray is named from its single end point, and giving it a second one leaves the word with no work to do.",
        "misconceptionId": "G9-RATIO:r11-A"
      },
      {
        "text": "possible, because two lines called parallel may run at different distances apart in different places, so AB can reach across to both",
        "correct": false,
        "feedback": "Two lines that close up on each other in places are not a parallel pair at all, whatever they are called. In any case what rules this figure out is the second end point given to AB, and not anything about the two parallel lines.",
        "misconceptionId": "G9-SIMULT:r11-B"
      },
      {
        "text": "impossible, because a ray carries one end point only and never a second one, and so AB cannot be called a ray and stop at B as well",
        "correct": true,
        "feedback": "Correct. One end point is all a ray is allowed, and beyond it the ray never stops; an object held in at both A and B is a segment, so no figure answers to the description as it stands."
      },
      {
        "text": "impossible, because a piece that stops at A and at B could never be made long enough to cross two parallel lines, however placed",
        "correct": false,
        "feedback": "The verdict is the right one and the reason given for it is not: a piece with two end points can be as long as you please, and crossing a parallel pair needs only the length between them.",
        "misconceptionId": "G9-SIMULT:r11-D"
      }
    ],
    "backward": "Showing a described thing cannot exist by setting it against the definition it breaks, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:r11-A",
        "description": "Chose possible, because AB is the part of a line lying between its two end points, and such a part may be called a ray as well as a segment",
        "rootCause": "Ratio Parts or Order Mixed Up — A part of a line with two end points is a segment, and segment is the word for it.",
        "remediation": "A ray is named from its single end point, and giving it a second one leaves the word with no work to do."
      },
      {
        "misconceptionId": "G9-SIMULT:r11-B",
        "description": "Chose possible, because two lines called parallel may run at different distances apart in different places, so AB can reach across to both",
        "rootCause": "Simultaneous Equations Substitution Error — Two lines that close up on each other in places are not a parallel pair at all, whatever they are called.",
        "remediation": "In any case what rules this figure out is the second end point given to AB, and not anything about the two parallel lines."
      },
      {
        "misconceptionId": "G9-SIMULT:r11-D",
        "description": "Chose impossible, because a piece that stops at A and at B could never be made long enough to cross two parallel lines, however placed",
        "rootCause": "Simultaneous Equations Substitution Error — The verdict is the right one and the reason given for it is not: a piece with two end points can be as long as you please, and crossing a parallel pair needs only the length between them.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "A learner has to list every angle in this figure that measures the same as the \\(39\\)° angle to the right of Q, leaving that angle itself out. How many angles belong on the list?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 416.819 270.487\" width=\"416.819\" height=\"270.487\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 39° to the right of Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 39° to the right of Q.</title>\n<line class=\"ray\" x1=\"185.219\" y1=\"84.543\" x2=\"356.819\" y2=\"84.543\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"185.943\" x2=\"231.6\" y2=\"185.943\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"115.491\" y1=\"210.487\" x2=\"301.327\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 264.404 80.41 L 271.019 84.543 L 264.404 88.677\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 181.81 L 145.8 185.943 L 139.185 190.077\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 173.1 185.943 A 27.3 27.3 0 0 0 167.016 168.763\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"191.326\" y=\"169.822\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">39°</text>\n</svg></div>",
    "options": [
      {
        "text": "Seven — every other angle in the figure, since the two crossings repeat one and the same set of angles",
        "correct": false,
        "feedback": "Chose seven, every other angle. The two crossings do carry the same set of angles, and that set holds two sizes: \\(39\\)° four times over and \\(141\\)° four times over.",
        "misconceptionId": "G9-WRONGOP:r12-A"
      },
      {
        "text": "One — the angle to the right of P, the corresponding angle, which is the pair the arrows on the parallels give",
        "correct": false,
        "feedback": "Chose one, the corresponding angle to the right of P. The corresponding pair is one route the size travels by, and there are two more: the angle to the left of Q faces the \\(39\\)° one across its crossing, and the angle to the left of P is alternate to it.",
        "misconceptionId": "G9-SIMULT:r12-B"
      },
      {
        "text": "Four — the angle to the left of Q, the two matching angles at P, and the \\(39\\)° angle itself, which is one of the eight angles the figure holds",
        "correct": false,
        "feedback": "Chose four, counting the \\(39\\)° angle in as well. That is the angle the list is told to leave out, so it does not belong on it; the three angles named beside it are the right ones.",
        "misconceptionId": "G9-COUNT:r12-C"
      },
      {
        "text": "Three — the angle to the left of Q, the angle to the right of P and the angle to the left of P",
        "correct": true,
        "feedback": "Correct. The angle to the left of Q faces the \\(39\\)° one across its crossing, the angle to the right of P stands in the matching position at the other crossing, and the angle to the left of P is alternate to it, so three of the seven are \\(39\\)°; the other four are \\(180\\)° − \\(39\\)° = \\(141\\)°."
      }
    ],
    "backward": "The angles a transversal makes with two parallels, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the exterior angles of a polygon are added to one full turn.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r12-A",
        "description": "Chose Seven — every other angle in the figure, since the two crossings repeat one and the same set of angles",
        "rootCause": "Wrong Operation Substituted — Every other angle.",
        "remediation": "The two crossings do carry the same set of angles, and that set holds two sizes: \\(39\\)° four times over and \\(141\\)° four times over."
      },
      {
        "misconceptionId": "G9-SIMULT:r12-B",
        "description": "Chose One — the angle to the right of P, the corresponding angle, which is the pair the arrows on the parallels give",
        "rootCause": "Simultaneous Equations Substitution Error — The corresponding angle to the right of P.",
        "remediation": "The corresponding pair is one route the size travels by, and there are two more: the angle to the left of Q faces the \\(39\\)° one across its crossing, and the angle to the left of P is alternate to it."
      },
      {
        "misconceptionId": "G9-COUNT:r12-C",
        "description": "Chose Four — the angle to the left of Q, the two matching angles at P, and the \\(39\\)° angle itself, which is one of the eight angles the figure holds",
        "rootCause": "Counting Off-By-One — Counting the \\(39\\)° angle in as well.",
        "remediation": "That is the angle the list is told to leave out, so it does not belong on it; the three angles named beside it are the right ones."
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
  title: "Lines and Angles — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Terms and classification, angle pairs at a point and on a line, transversal relations, converses and parallelism tests, triangle angle sum and exterior angle, angle chases with reasons — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The questions now cross from one crossing to another. A transversal cutting two parallel lines makes pairs that are equal and pairs that add to 180 degrees, and telling which is which is most of the work. Every question here takes two or three steps. Read every option to the end: two or three options often share a verdict and differ only in the reason offered for it, and only one of those reasons holds.</p>",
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
