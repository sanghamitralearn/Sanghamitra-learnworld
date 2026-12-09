// Lines and Angles — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-lines-angles-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch12LinesAnglesL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-12-lines-angles";
const CHAPTER_NAME = "Lines and Angles";
const LEVEL = 4;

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
    "tier": "S",
    "question": "At O two straight lines intersect, forming four angles there, one of which measures \\(148\\)°. Give the sizes of the remaining three.",
    "options": [
      {
        "text": "\\(32\\)°, \\(148\\)° and \\(32\\)°, the second of them lying straight across O from the \\(148\\)°",
        "correct": true,
        "feedback": "Correct. The two angles beside the \\(148\\)° each make a straight line with it, so each is \\(180\\)° − \\(148\\)° = \\(32\\)°. The fourth is straight across O from the \\(148\\)° and is vertically opposite it, so it is \\(148\\)°. The four come to \\(32\\)° + \\(148\\)° + \\(32\\)° + \\(148\\)° = \\(360\\)°."
      },
      {
        "text": "\\(148\\)°, \\(148\\)° and \\(148\\)°, since all four angles at O are made by the same two lines",
        "correct": false,
        "feedback": "Chose \\(148\\)° three times. One pair of equal angles comes from the crossing, not two: the angle across O matches the \\(148\\)°, while the two beside it complete a straight line with it instead.",
        "misconceptionId": "G9-SIMULT:w1-B"
      },
      {
        "text": "\\(32\\)°, \\(32\\)° and \\(32\\)°, since each of the three makes up a straight line with the \\(148\\)°",
        "correct": false,
        "feedback": "Chose \\(32\\)° three times. Two of the four do come to \\(32\\)°, and the angle straight across O from the \\(148\\)° does not make a straight line with it; it matches it.",
        "misconceptionId": "G9-WRONGOP:w1-C"
      },
      {
        "text": "\\(212\\)°, \\(32\\)° and \\(32\\)°, since the angles round the point O come to \\(360\\)°",
        "correct": false,
        "feedback": "Chose \\(212\\)°. The \\(360\\)° covers all four angles at O, so \\(360\\)° − \\(148\\)° leaves the other three together rather than one of them.",
        "misconceptionId": "G9-WRONGQ:w1-D"
      }
    ],
    "retryHint": "Treat the angles beside the given one and the angle across from it as two different cases.",
    "backward": "The four angles made by two crossing straight lines, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the angles of a quadrilateral are totalled and no two of them need be equal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w1-B",
        "description": "Chose \\(148\\)°, \\(148\\)° and \\(148\\)°, since all four angles at O are made by the same two lines",
        "rootCause": "Simultaneous Equations Substitution Error — One pair of equal angles comes from the crossing, not two: the angle across O matches the \\(148\\)°, while the two beside it complete a straight line with it instead.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-WRONGOP:w1-C",
        "description": "Chose \\(32\\)°, \\(32\\)° and \\(32\\)°, since each of the three makes up a straight line with the \\(148\\)°",
        "rootCause": "Wrong Operation Substituted — Two of the four do come to \\(32\\)°, and the angle straight across O from the \\(148\\)° does not make a straight line with it; it matches it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGQ:w1-D",
        "description": "Chose \\(212\\)°, \\(32\\)° and \\(32\\)°, since the angles round the point O come to \\(360\\)°",
        "rootCause": "Wrong Value Reported — The \\(360\\)° covers all four angles at O, so \\(360\\)° − \\(148\\)° leaves the other three together rather than one of them.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "tier": "S",
    "question": "The parallel lines AB and CD are both met by a single transversal, which passes through the point X on AB and the point Y on CD, and B and D lie to one side of that transversal. Given that angle BXY measures \\(127\\)°, how large is angle XYD?",
    "options": [
      {
        "text": "\\(127\\)°, since angle BXY and angle XYD are corresponding angles at the two parallel lines",
        "correct": false,
        "feedback": "Chose \\(127\\)° by a corresponding pair. Matching positions at the two crossings put one angle between the parallels and one outside them; angle BXY and angle XYD are both between them.",
        "misconceptionId": "G9-SIMULT:w2-A"
      },
      {
        "text": "\\(53\\)°, since angle BXY and angle XYD are the two interior angles on the same side of XY, which add to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. B and D lie on the same side of XY, and both angles lie between the parallels, so the pair is co-interior and adds to \\(180\\)°: angle XYD = \\(180\\)° − \\(127\\)° = \\(53\\)°."
      },
      {
        "text": "\\(127\\)°, since angle BXY and angle XYD are alternate angles between the two parallel lines, and an alternate pair is equal to its partner",
        "correct": false,
        "feedback": "Chose \\(127\\)° by an alternate pair. An alternate pair lies on opposite sides of XY, and B and D are given on the same side of it, so these two are on the same side.",
        "misconceptionId": "G9-SIMULT:w2-C"
      },
      {
        "text": "\\(233\\)°, since the angles round the point Y come to \\(360\\)° in all, and \\(360\\)° − \\(127\\)° leaves \\(233\\)° for angle XYD",
        "correct": false,
        "feedback": "Chose \\(233\\)°. The full turn at Y spans both sides of CD, so \\(360\\)° − \\(127\\)° is not any single angle of this figure.",
        "misconceptionId": "G9-REARRANGE:w2-D"
      }
    ],
    "retryHint": "Decide which side of XY each named angle lies on before choosing between equal and supplementary.",
    "backward": "Naming the co-interior pair at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a quadrilateral with one pair of parallel sides has two of its angles found this way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w2-A",
        "description": "Chose \\(127\\)°, since angle BXY and angle XYD are corresponding angles at the two parallel lines",
        "rootCause": "Simultaneous Equations Substitution Error — Matching positions at the two crossings put one angle between the parallels and one outside them; angle BXY and angle XYD are both between them.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:w2-C",
        "description": "Chose \\(127\\)°, since angle BXY and angle XYD are alternate angles between the two parallel lines, and an alternate pair is equal to its partner",
        "rootCause": "Simultaneous Equations Substitution Error — An alternate pair lies on opposite sides of XY, and B and D are given on the same side of it, so these two are on the same side.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-REARRANGE:w2-D",
        "description": "Chose \\(233\\)°, since the angles round the point Y come to \\(360\\)° in all, and \\(360\\)° − \\(127\\)° leaves \\(233\\)° for angle XYD",
        "rootCause": "Inverse Operations Applied in Wrong Order — The full turn at Y spans both sides of CD, so \\(360\\)° − \\(127\\)° is not any single angle of this figure.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "tier": "S",
    "question": "Two parallel lines are cut by a straight line at X on the upper line and Y on the lower. Take the angle at X below the upper line and right of the crossing line, and the angle at Y above the lower line and right of the crossing line. What relation do the two stand in?",
    "options": [
      {
        "text": "Co-interior: both lie between the two lines and on the same side of the crossing line, so they total \\(180\\)°",
        "correct": true,
        "feedback": "Correct. Both angles lie between the two parallel lines, and both lie to the right of the crossing line, which is what a co-interior pair is; such a pair totals two right angles."
      },
      {
        "text": "Alternate: both of them lie between the two lines, one at each crossing, so the two are equal",
        "correct": false,
        "feedback": "Chose alternate. An alternate pair also lies between the two lines with one angle at each crossing, but on opposite sides of the crossing line. Both of these lie to the right of it.",
        "misconceptionId": "G9-SIMULT:w3-B"
      },
      {
        "text": "Corresponding: both lie on the same side of the crossing line, one at each crossing, so they are equal",
        "correct": false,
        "feedback": "Chose corresponding. A corresponding pair does lie on the same side of the crossing line, one angle at each crossing, but with each angle on the same side of its own line. Here one is below its line and the other above.",
        "misconceptionId": "G9-SIMULT:w3-C"
      },
      {
        "text": "Vertically opposite: the two angles are made by the same pair of lines crossing, so they are equal, as \\(110\\)° and \\(110\\)° would be",
        "correct": false,
        "feedback": "Chose vertically opposite. Vertically opposite angles share a vertex, and these two are at different points, X and Y.",
        "misconceptionId": "G9-RATIO:w3-D"
      }
    ],
    "retryHint": "For each of the two angles, note which side of the crossing line it is on and which side of its own line, then compare the two notes.",
    "backward": "Locating each angle relative to the crossing line and to its own line, then naming the pair, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w3-B",
        "description": "Chose Alternate: both of them lie between the two lines, one at each crossing, so the two are equal",
        "rootCause": "Simultaneous Equations Substitution Error — An alternate pair also lies between the two lines with one angle at each crossing, but on opposite sides of the crossing line.",
        "remediation": "Both of these lie to the right of it."
      },
      {
        "misconceptionId": "G9-SIMULT:w3-C",
        "description": "Chose Corresponding: both lie on the same side of the crossing line, one at each crossing, so they are equal",
        "rootCause": "Simultaneous Equations Substitution Error — A corresponding pair does lie on the same side of the crossing line, one angle at each crossing, but with each angle on the same side of its own line.",
        "remediation": "Here one is below its line and the other above."
      },
      {
        "misconceptionId": "G9-RATIO:w3-D",
        "description": "Chose Vertically opposite: the two angles are made by the same pair of lines crossing, so they are equal, as \\(110\\)° and \\(110\\)° would be",
        "rootCause": "Ratio Parts or Order Mixed Up — Vertically opposite angles share a vertex, and these two are at different points, X and Y.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "tier": "S",
    "question": "In triangle ABC, angle BAC = \\(38\\)° and angle ABC = \\(79\\)°. The side BC is produced beyond C to D. What is angle ACD?",
    "options": [
      {
        "text": "\\(63\\)°, which is the triangle's own angle at C, found by taking \\(38\\)° and \\(79\\)° from \\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(63\\)°. That is angle ACB, the triangle's angle at C, which is the angle next to angle ACD along BCD rather than angle ACD itself.",
        "misconceptionId": "G9-WRONGQ:w4-A"
      },
      {
        "text": "\\(117\\)°, the exterior angle at C being the sum of the two interior angles at A and B",
        "correct": true,
        "feedback": "Correct. An exterior angle of a triangle equals the sum of the two interior opposite angles, and the two angles opposite angle ACD are those at A and B, so angle ACD = \\(38\\)° + \\(79\\)° = \\(117\\)°."
      },
      {
        "text": "\\(142\\)°, the exterior angle at C being the sum of \\(79\\)° and the \\(63\\)° inside the triangle at C",
        "correct": false,
        "feedback": "Chose \\(142\\)°. The angle at C inside the triangle is one of the two the exterior angle is built from only if it is interior opposite, and it is not: it is adjacent to angle ACD. The pair wanted is the one at A and the one at B.",
        "misconceptionId": "G9-INCOMPLETE:w4-C"
      },
      {
        "text": "\\(101\\)°, the exterior angle at C being the sum of \\(38\\)° and the \\(63\\)° inside the triangle at C",
        "correct": false,
        "feedback": "Chose \\(101\\)°. The same slip with the other interior angle brought in: \\(38\\)° belongs in the sum and \\(63\\)° does not, because the angle at C sits next to angle ACD rather than opposite it.",
        "misconceptionId": "G9-WRONGQ:w4-D"
      }
    ],
    "retryHint": "Name the two angles of the triangle that do not touch the angle you want.",
    "backward": "The exterior angle of a triangle equalling the two interior opposite angles added, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a side of a many-sided figure is produced and the angle outside it is used.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w4-A",
        "description": "Chose \\(63\\)°, which is the triangle's own angle at C, found by taking \\(38\\)° and \\(79\\)° from \\(180\\)°",
        "rootCause": "Wrong Value Reported — That is angle ACB, the triangle's angle at C, which is the angle next to angle ACD along BCD rather than angle ACD itself.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w4-C",
        "description": "Chose \\(142\\)°, the exterior angle at C being the sum of \\(79\\)° and the \\(63\\)° inside the triangle at C",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The angle at C inside the triangle is one of the two the exterior angle is built from only if it is interior opposite, and it is not: it is adjacent to angle ACD.",
        "remediation": "The pair wanted is the one at A and the one at B."
      },
      {
        "misconceptionId": "G9-WRONGQ:w4-D",
        "description": "Chose \\(101\\)°, the exterior angle at C being the sum of \\(38\\)° and the \\(63\\)° inside the triangle at C",
        "rootCause": "Wrong Value Reported — The same slip with the other interior angle brought in: \\(38\\)° belongs in the sum and \\(63\\)° does not, because the angle at C sits next to angle ACD rather than opposite it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "tier": "S",
    "question": "Three angles at a point make one complete turn. They are \\((2x + 15)\\)°, \\((3x − 5)\\)° and \\((x + 50)\\)°. Find \\(x\\).",
    "options": [
      {
        "text": "\\(x = 60\\), because the three angles add to \\(360\\)° once the plain numbers are set aside: \\(6x = 360\\)",
        "correct": false,
        "feedback": "Chose \\(x = 60\\) from \\(6x = 360\\). The \\(15\\), the \\(−5\\) and the \\(50\\) are parts of the three angles and stay in the sum, so the left-hand side is \\(6x + 60\\) and it is that which comes to \\(360\\)°.",
        "misconceptionId": "G9-RATIO:w5-A"
      },
      {
        "text": "\\(x = 115\\), because the first of the three angles, \\(2x + 15\\), comes to \\(115\\)° when the three of them fill the turn",
        "correct": false,
        "feedback": "Chose \\(x = 115\\), the size of the first angle. The first angle does come to \\(115\\)°, and \\(115\\) is the value of \\(2x + 15\\) rather than of \\(x\\); the question asks for \\(x\\), which \\(2x + 15 = 115\\) gives as \\(50\\).",
        "misconceptionId": "G9-WRONGQ:w5-B"
      },
      {
        "text": "\\(x = 50\\), because the three angles add to \\(360\\)°: \\(6x + 60 = 360\\), so \\(6x = 300\\)",
        "correct": true,
        "feedback": "Correct. The three angles fill the turn, so \\((2x + 15) + (3x − 5) + (x + 50) = 360\\), which is \\(6x + 60 = 360\\); then \\(6x = 300\\) and \\(x = 50\\), giving angles of \\(115\\)°, \\(145\\)° and \\(100\\)°, and those three do add to \\(360\\)°."
      },
      {
        "text": "\\(x = 20\\), because the three angles add to \\(180\\)° between them: \\(6x + 60 = 180\\), so \\(6x = 120\\) and \\(x = 20\\)",
        "correct": false,
        "feedback": "Chose \\(x = 20\\) from \\(6x + 60 = 180\\). Two right angles is the total for angles laid along a straight line; these three go right round the point, so the total they must reach is a full turn of \\(360\\)°.",
        "misconceptionId": "G9-ROUND:w5-D"
      }
    ],
    "retryHint": "Collect the terms of all three angles before you decide what total they have to reach.",
    "backward": "Forming and solving a linear equation in one unknown, from Chapter 6 (Ch6).",
    "forward": "Chapter 14, where the exterior angles of a polygon are added to one full turn.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w5-A",
        "description": "Chose \\(x = 60\\), because the three angles add to \\(360\\)° once the plain numbers are set aside: \\(6x = 360\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — The \\(15\\), the \\(−5\\) and the \\(50\\) are parts of the three angles and stay in the sum, so the left-hand side is \\(6x + 60\\) and it is that which comes to \\(360\\)°.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-WRONGQ:w5-B",
        "description": "Chose \\(x = 115\\), because the first of the three angles, \\(2x + 15\\), comes to \\(115\\)° when the three of them fill the turn",
        "rootCause": "Wrong Value Reported — The size of the first angle.",
        "remediation": "The first angle does come to \\(115\\)°, and \\(115\\) is the value of \\(2x + 15\\) rather than of \\(x\\); the question asks for \\(x\\), which \\(2x + 15 = 115\\) gives as \\(50\\)."
      },
      {
        "misconceptionId": "G9-ROUND:w5-D",
        "description": "Chose \\(x = 20\\), because the three angles add to \\(180\\)° between them: \\(6x + 60 = 180\\), so \\(6x = 120\\) and \\(x = 20\\)",
        "rootCause": "Rounding or Significant Figures Error — Two right angles is the total for angles laid along a straight line; these three go right round the point, so the total they must reach is a full turn of \\(360\\)°.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "tier": "S",
    "question": "Solve the pair of equations \\(x + y = 150\\) and \\(x − y = 24\\).",
    "options": [
      {
        "text": "\\(x = 75\\) and \\(y = 75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\) and \\(75\\). The first equation was halved and the second was never used; \\(x = y = 75\\) does give a total of \\(150\\), but it makes \\(x − y = 0\\) rather than \\(24\\).",
        "misconceptionId": "G9-WRONGQ:w6-A"
      },
      {
        "text": "\\(x = 174\\) and \\(y = 126\\)",
        "correct": false,
        "feedback": "Chose \\(174\\) and \\(126\\). The two equations were added and subtracted without the halving: \\(150 + 24 = 174\\) and \\(150 − 24 = 126\\). Adding the equations gives \\(2x\\), so a division by \\(2\\) is still owed.",
        "misconceptionId": "G9-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(x = 63\\) and \\(y = 87\\)",
        "correct": false,
        "feedback": "Chose \\(63\\) and \\(87\\). The two values are right and have been swapped: \\(x − y\\) would then be \\(−24\\). The larger of the two belongs to \\(x\\), since \\(x − y\\) is positive.",
        "misconceptionId": "G9-SWAP:w6-C"
      },
      {
        "text": "\\(x = 87\\) and \\(y = 63\\)",
        "correct": true,
        "feedback": "Correct. Adding the two equations gives \\(2x = 174\\), so \\(x = 87\\); then \\(y = 150 − 87 = 63\\). Checking, \\(87 + 63 = 150\\) and \\(87 − 63 = 24\\)."
      }
    ],
    "retryHint": "Add the two equations to remove one letter, and then test both of your values in both equations.",
    "backward": "Solving two equations in two unknowns by elimination, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w6-A",
        "description": "Chose \\(x = 75\\) and \\(y = 75\\)",
        "rootCause": "Wrong Value Reported — The first equation was halved and the second was never used; \\(x = y = 75\\) does give a total of \\(150\\), but it makes \\(x − y = 0\\) rather than \\(24\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w6-B",
        "description": "Chose \\(x = 174\\) and \\(y = 126\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The two equations were added and subtracted without the halving: \\(150 + 24 = 174\\) and \\(150 − 24 = 126\\).",
        "remediation": "Adding the equations gives \\(2x\\), so a division by \\(2\\) is still owed."
      },
      {
        "misconceptionId": "G9-SWAP:w6-C",
        "description": "Chose \\(x = 63\\) and \\(y = 87\\)",
        "rootCause": "Values Swapped (Order Confused) — The two values are right and have been swapped: \\(x − y\\) would then be \\(−24\\).",
        "remediation": "The larger of the two belongs to \\(x\\), since \\(x − y\\) is positive."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "tier": "C",
    "question": "At a crossing made by two straight lines, one angle is \\(5\\) times as big as the angle immediately beside it. Work out all four of the angles there.",
    "options": [
      {
        "text": "\\(30\\)°, \\(150\\)°, \\(30\\)° and \\(150\\)°",
        "correct": true,
        "feedback": "Correct. Two angles next to each other at the crossing lie along a straight line, so one part and five parts come to \\(180\\)°: six parts make \\(180\\)°, one part is \\(30\\)°, and the angles are \\(30\\)° and \\(150\\)°. Each is repeated across the crossing, because vertically opposite angles are equal."
      },
      {
        "text": "\\(36\\)°, \\(144\\)°, \\(36\\)° and \\(144\\)°",
        "correct": false,
        "feedback": "Chose \\(36\\)°, \\(144\\)°, \\(36\\)° and \\(144\\)°. The \\(180\\)° was divided by \\(5\\) rather than by \\(6\\): one part and five parts make six parts in all. These two do come to \\(180\\)°, but \\(144\\) is \\(4\\) times \\(36\\), and the question asks for one angle \\(5\\) times the other.",
        "misconceptionId": "G9-WRONGQ:w7-B"
      },
      {
        "text": "\\(15\\)°, \\(75\\)°, \\(15\\)° and \\(75\\)°",
        "correct": false,
        "feedback": "Chose \\(15\\)°, \\(75\\)°, \\(15\\)° and \\(75\\)°. The two neighbouring angles were taken to make a right angle, so that one part and five parts came to \\(90\\)°. Two angles next to each other at a crossing lie along one of the two straight lines, so they come to \\(180\\)° between them.",
        "misconceptionId": "G9-RATIO:w7-C"
      },
      {
        "text": "\\(30\\)°, \\(150\\)°, \\(90\\)° and \\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(30\\)°, \\(150\\)°, \\(90\\)° and \\(90\\)°. The first two angles are right, and the other two have been made right angles to fill up the full turn of \\(360\\)°. The angle across the crossing from each of the first two is equal to it, which fills the turn as well.",
        "misconceptionId": "G9-OTHER:w7-D"
      }
    ],
    "retryHint": "Decide what the two angles next to each other must come to before you split that total into parts.",
    "backward": "Angles on a straight line and vertically opposite angles, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where angles standing on the same arc of a circle are shown to be equal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w7-B",
        "description": "Chose \\(36\\)°, \\(144\\)°, \\(36\\)° and \\(144\\)°",
        "rootCause": "Wrong Value Reported — The \\(180\\)° was divided by \\(5\\) rather than by \\(6\\): one part and five parts make six parts in all.",
        "remediation": "These two do come to \\(180\\)°, but \\(144\\) is \\(4\\) times \\(36\\), and the question asks for one angle \\(5\\) times the other."
      },
      {
        "misconceptionId": "G9-RATIO:w7-C",
        "description": "Chose \\(15\\)°, \\(75\\)°, \\(15\\)° and \\(75\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — The two neighbouring angles were taken to make a right angle, so that one part and five parts came to \\(90\\)°.",
        "remediation": "Two angles next to each other at a crossing lie along one of the two straight lines, so they come to \\(180\\)° between them."
      },
      {
        "misconceptionId": "G9-OTHER:w7-D",
        "description": "Chose \\(30\\)°, \\(150\\)°, \\(90\\)° and \\(90\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The first two angles are right, and the other two have been made right angles to fill up the full turn of \\(360\\)°.",
        "remediation": "The angle across the crossing from each of the first two is equal to it, which fills the turn as well."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "tier": "S",
    "question": "G lies on WX and H on YZ, the two being parallel, and GH joins them, with W and Y on the same side of GH. Angle WGH = \\(109\\)°. Find angle GHZ, then angle GHY.",
    "options": [
      {
        "text": "GHZ = \\(71\\)° and GHY = \\(109\\)°: GHZ is co-interior with the \\(109\\)°, giving \\(180\\)° − \\(109\\)° = \\(71\\)°, and GHY then takes the \\(109\\)°",
        "correct": false,
        "feedback": "Chose \\(71\\)° for GHZ. The two sizes have been swapped: angle GHZ lies on the far side of GH from angle WGH, which makes it the alternate angle and so equal to it, while angle GHY is the one on the same side and comes to \\(71\\)°.",
        "misconceptionId": "G9-SWAP:w8-A"
      },
      {
        "text": "GHZ = \\(109\\)° and GHY = \\(71\\)°: GHZ is alternate to the \\(109\\)° and so equal to it, and GHY lies along YZ with GHZ, giving \\(180\\)° − \\(109\\)° = \\(71\\)°",
        "correct": true,
        "feedback": "Correct. Angle WGH and angle GHZ lie between WX and YZ on opposite sides of GH, so they are alternate and equal, giving GHZ = \\(109\\)°. Angle GHZ and angle GHY lie together along YZ, so GHY = \\(180\\)° − \\(109\\)° = \\(71\\)°."
      },
      {
        "text": "GHZ = \\(109\\)° and GHY = \\(109\\)°: GHZ is alternate to the \\(109\\)° and so equal to it, and GHY takes that same size over again",
        "correct": false,
        "feedback": "Chose \\(109\\)° for both. The first step is right and its answer was then handed to the second angle too. The two angles at H lie together along YZ, so what they do is total \\(180\\)°.",
        "misconceptionId": "G9-OTHER:w8-C"
      },
      {
        "text": "GHZ = \\(71\\)° and GHY = \\(71\\)°: each of the two angles at H is found by taking the \\(109\\)° from the straight angle at H",
        "correct": false,
        "feedback": "Chose \\(71\\)° for both. Each angle was taken as the supplement of the \\(109\\)°, but only one of the two is: angle GHZ is alternate to the \\(109\\)° and therefore equal to it.",
        "misconceptionId": "G9-PARTIAL:w8-D"
      }
    ],
    "retryHint": "Work out which of the two angles at H lies on the same side of GH as the \\(109\\)°, and which lies on the far side.",
    "backward": "Alternate angles at two parallel lines being equal, and two angles along a straight line totalling \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:w8-A",
        "description": "Chose GHZ = \\(71\\)° and GHY = \\(109\\)°: GHZ is co-interior with the \\(109\\)°, giving \\(180\\)° − \\(109\\)° = \\(71\\)°, and GHY then takes the \\(109\\)°",
        "rootCause": "Values Swapped (Order Confused) — The two sizes have been swapped: angle GHZ lies on the far side of GH from angle WGH, which makes it the alternate angle and so equal to it, while angle GHY is the one on the same side and comes to \\(71\\)°.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-OTHER:w8-C",
        "description": "Chose GHZ = \\(109\\)° and GHY = \\(109\\)°: GHZ is alternate to the \\(109\\)° and so equal to it, and GHY takes that same size over again",
        "rootCause": "Not Yet Grouped (Grade 9) — The first step is right and its answer was then handed to the second angle too.",
        "remediation": "The two angles at H lie together along YZ, so what they do is total \\(180\\)°."
      },
      {
        "misconceptionId": "G9-PARTIAL:w8-D",
        "description": "Chose GHZ = \\(71\\)° and GHY = \\(71\\)°: each of the two angles at H is found by taking the \\(109\\)° from the straight angle at H",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Each angle was taken as the supplement of the \\(109\\)°, but only one of the two is: angle GHZ is alternate to the \\(109\\)° and therefore equal to it.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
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
    "tier": "C",
    "question": "Two straight lines cross at one point, and two of the four angles there are marked \\(x\\) and \\(y\\), as the figure shows. Which statement about the figure is established by the terms used alone, without measuring anything in the drawing?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 262.331\" width=\"281.2\" height=\"262.331\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the left; marked: x above the crossing; y to the right of the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the left; marked: x above the crossing; y to the right of the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"131.166\" x2=\"221.2\" y2=\"131.166\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"178.439\" y1=\"202.331\" x2=\"102.761\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 127.783 107.061 A 27.3 27.3 0 0 0 113.3 131.166\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"104.583\" y=\"109.524\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 167.9 131.166 A 27.3 27.3 0 0 0 127.783 107.061\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"162.206\" y=\"95.207\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y\\) is more than twice \\(x\\), because \\(y\\) is plainly the wider of the two marked openings as the figure has been drawn.",
        "correct": false,
        "feedback": "That is read off the picture rather than from the terms, and a drawing is no evidence of size. The reading is false here as well: doubling the smaller opening already overshoots the larger one.",
        "misconceptionId": "G9-WRONGQ:d1-A"
      },
      {
        "text": "\\(x\\) and \\(y\\) are co-interior angles between a pair of parallel lines, so the two of them add up to \\(180\\)° on that ground.",
        "correct": false,
        "feedback": "The total is right and the ground given for it is not. Co-interior angles need two crossings of a transversal with a parallel pair, and this figure has one crossing and nothing called parallel in it.",
        "misconceptionId": "G9-SIMULT:d1-B"
      },
      {
        "text": "\\(x\\) and \\(y\\) together make a straight angle, because the arms the two of them do not share lie along one straight line.",
        "correct": true,
        "feedback": "Correct. The two marked openings sit side by side along one of the lines: the arm each has to itself runs opposite to the other's, so the pair fills a half turn and comes to \\(180\\)° between them."
      },
      {
        "text": "\\(x\\) is \\(72\\)°, because the opening beside it measures about \\(108\\)° and the two of them together make a straight angle.",
        "correct": false,
        "feedback": "An angle has been measured off the drawing and then used as though it had been given. The terms fix no size for either opening; what they do fix is that the two of them come to \\(180\\)°.",
        "misconceptionId": "G9-OTHER:d1-D"
      }
    ],
    "backward": "That two angles side by side on a straight line add to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d1-A",
        "description": "Chose \\(y\\) is more than twice \\(x\\), because \\(y\\) is plainly the wider of the two marked openings as the figure has been drawn.",
        "rootCause": "Wrong Value Reported — That is read off the picture rather than from the terms, and a drawing is no evidence of size.",
        "remediation": "The reading is false here as well: doubling the smaller opening already overshoots the larger one."
      },
      {
        "misconceptionId": "G9-SIMULT:d1-B",
        "description": "Chose \\(x\\) and \\(y\\) are co-interior angles between a pair of parallel lines, so the two of them add up to \\(180\\)° on that ground.",
        "rootCause": "Simultaneous Equations Substitution Error — The total is right and the ground given for it is not.",
        "remediation": "Co-interior angles need two crossings of a transversal with a parallel pair, and this figure has one crossing and nothing called parallel in it."
      },
      {
        "misconceptionId": "G9-OTHER:d1-D",
        "description": "Chose \\(x\\) is \\(72\\)°, because the opening beside it measures about \\(108\\)° and the two of them together make a straight angle.",
        "rootCause": "Not Yet Grouped (Grade 9) — An angle has been measured off the drawing and then used as though it had been given.",
        "remediation": "The terms fix no size for either opening; what they do fix is that the two of them come to \\(180\\)°."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "tier": "H",
    "question": "Three angles are to be set round one point so that they fill the turn exactly. One of the three is reflex, and the other two are equal to each other. Every angle is a whole number of degrees. Can three such angles exist?",
    "options": [
      {
        "text": "possible: \\(100\\)°, \\(100\\)° and \\(150\\)° meet at the point, an equal pair together with a third angle, and they come to \\(350\\)°",
        "correct": false,
        "feedback": "Chose \\(100\\)°, \\(100\\)° and \\(150\\)°. The total is \\(350\\)°, which leaves a \\(10\\)° gap at the point; and \\(150\\)° is obtuse rather than reflex, so no angle of the set meets the condition the question sets.",
        "misconceptionId": "G9-WRONGQ:d2-A"
      },
      {
        "text": "impossible: a reflex angle such as \\(205\\)° leaves \\(155\\)° for the equal pair, and \\(155\\)° has no whole half, so no such pair exists",
        "correct": false,
        "feedback": "Chose one reflex value and treated it as the only one. The \\(205\\)° does leave an odd \\(155\\)°, which has no whole half; but the reflex angle is ours to pick, and an even leftover works: \\(200\\)° leaves \\(160\\)°, giving \\(80\\)° and \\(80\\)°.",
        "misconceptionId": "G9-PARTIAL:d2-B"
      },
      {
        "text": "possible: \\(110\\)°, \\(110\\)° and \\(200\\)° meet at the point, an equal pair together with a reflex angle larger than \\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(110\\)°, \\(110\\)° and \\(200\\)°. The reflex angle and the equal pair are correctly chosen, but the total is \\(110\\)° + \\(110\\)° + \\(200\\)° = \\(420\\)°, which overruns the turn by \\(60\\)°, so the three would overlap.",
        "misconceptionId": "G9-SIMULT:d2-C"
      },
      {
        "text": "possible: writing \\(x\\) for the reflex angle and \\(y\\) for each of the others, \\(x + 2y = 360\\)° with \\(180\\)° \\(&lt;\\) \\(x &lt; 360\\)° forces \\(y\\) below \\(90\\)°, and \\(x = 200\\)° gives \\(y = 80\\)°",
        "correct": true,
        "feedback": "Correct. The three fill the turn, so \\(x + 2y = 360\\)°, and \\(x\\) reflex means \\(180\\)° \\(&lt;\\) \\(x &lt; 360\\)°, which gives \\(0\\)° \\(&lt;\\) \\(2y &lt; 180\\)° and \\(y &lt; 90\\)°. Any even value of \\(360\\)° − \\(x\\) then works: \\(x = 200\\)° gives \\(y = 80\\)°, and \\(200\\)° + \\(80\\)° + \\(80\\)° = \\(360\\)°."
      }
    ],
    "backward": "The angles at a point filling \\(360\\)°, from Stage 9, with halving a whole number exactly, from Chapter 1 (S9-Ch5, Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d2-A",
        "description": "Chose possible: \\(100\\)°, \\(100\\)° and \\(150\\)° meet at the point, an equal pair together with a third angle, and they come to \\(350\\)°",
        "rootCause": "Wrong Value Reported — \\(100\\)° and \\(150\\)°.",
        "remediation": "The total is \\(350\\)°, which leaves a \\(10\\)° gap at the point; and \\(150\\)° is obtuse rather than reflex, so no angle of the set meets the condition the question sets."
      },
      {
        "misconceptionId": "G9-PARTIAL:d2-B",
        "description": "Chose impossible: a reflex angle such as \\(205\\)° leaves \\(155\\)° for the equal pair, and \\(155\\)° has no whole half, so no such pair exists",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The \\(205\\)° does leave an odd \\(155\\)°, which has no whole half; but the reflex angle is ours to pick, and an even leftover works: \\(200\\)° leaves \\(160\\)°, giving \\(80\\)° and \\(80\\)°.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-SIMULT:d2-C",
        "description": "Chose possible: \\(110\\)°, \\(110\\)° and \\(200\\)° meet at the point, an equal pair together with a reflex angle larger than \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — \\(110\\)° and \\(200\\)°.",
        "remediation": "The reflex angle and the equal pair are correctly chosen, but the total is \\(110\\)° + \\(110\\)° + \\(200\\)° = \\(420\\)°, which overruns the turn by \\(60\\)°, so the three would overlap."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "T",
    "question": "The angle right of the crossing is \\(118\\)°. A student chases round it. Step 1: \\(x = 180\\)° − \\(118\\)° = \\(62\\)°, because \\(x\\) and the \\(118\\)° angle lie side by side along a straight line. Step 2: \\(y = 180\\)° − \\(62\\)° = \\(118\\)°, because \\(y\\) and \\(x\\) are a corresponding pair adding to \\(180\\)°. Which step first does not follow?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 262.331\" width=\"281.2\" height=\"262.331\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the left; marked: 118° to the right of the crossing; x above the crossing; y below the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the left; marked: 118° to the right of the crossing; x above the crossing; y below the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"131.166\" x2=\"221.2\" y2=\"131.166\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"178.439\" y1=\"202.331\" x2=\"102.761\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 131.166 A 27.3 27.3 0 0 0 127.783 107.061\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"165.23\" y=\"90.174\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">118°</text>\n<path class=\"angle-arc\" d=\"M 127.783 107.061 A 27.3 27.3 0 0 0 113.3 131.166\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"104.583\" y=\"109.524\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 153.417 155.27 A 27.3 27.3 0 0 0 167.9 131.166\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"176.617\" y=\"152.807\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "step-\\(2\\): \\(y\\) lies across the crossing from \\(x\\), so \\(y = 62\\)°; and no pair here is corresponding, which needs a third line crossing two others",
        "correct": true,
        "feedback": "Correct. \\(y\\) and \\(x\\) are vertically opposite, so \\(y = x = 62\\)°, not \\(118\\)°; and a corresponding pair needs one angle at each of two crossings made by a third line, which this figure has not got. Step 1 is sound, so step \\(2\\) is the first step to fail."
      },
      {
        "text": "step-\\(1\\): \\(x\\) and the \\(118\\)° angle lie across the crossing from each other, not along one line, so taking \\(118\\)° from \\(180\\)° is wrong",
        "correct": false,
        "feedback": "Chose step \\(1\\). Step 1 is the sound one: \\(x\\) and the \\(118\\)° angle share an arm and their outer arms make one straight line, so they are a linear pair and \\(x = 62\\)° follows.",
        "misconceptionId": "G9-RATIO:d3-B"
      },
      {
        "text": "sound: both steps follow from what the figure gives, so no step of this chase fails at all",
        "correct": false,
        "feedback": "Chose sound. Step 2 cites a relation no pair in this figure stands in, and reaches \\(118\\)° where the angle is in fact \\(62\\)°, so the chase does fail, even though its first step is beyond reproach.",
        "misconceptionId": "G9-SIMULT:d3-C"
      },
      {
        "text": "step-\\(2\\): the \\(118\\)° is right, and the only fault is that the reason should name the angles at a point",
        "correct": false,
        "feedback": "Chose step \\(2\\) with the wrong complaint. The \\(118\\)° is not right: \\(y\\) is \\(62\\)°. And the angles at a point would give a \\(360\\)° total for all four angles, which does not on its own say what \\(y\\) is.",
        "misconceptionId": "G9-STEP:d3-D"
      }
    ],
    "backward": "Testing each line of an argument against what licenses it, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d3-B",
        "description": "Chose step-\\(1\\): \\(x\\) and the \\(118\\)° angle lie across the crossing from each other, not along one line, so taking \\(118\\)° from \\(180\\)° is wrong",
        "rootCause": "Ratio Parts or Order Mixed Up — Step 1 is the sound one: \\(x\\) and the \\(118\\)° angle share an arm and their outer arms make one straight line, so they are a linear pair and \\(x = 62\\)° follows.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-SIMULT:d3-C",
        "description": "Chose sound: both steps follow from what the figure gives, so no step of this chase fails at all",
        "rootCause": "Simultaneous Equations Substitution Error — Step 2 cites a relation no pair in this figure stands in, and reaches \\(118\\)° where the angle is in fact \\(62\\)°, so the chase does fail, even though its first step is beyond reproach.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-STEP:d3-D",
        "description": "Chose step-\\(2\\): the \\(118\\)° is right, and the only fault is that the reason should name the angles at a point",
        "rootCause": "Error Location Misidentified — The \\(118\\)° is not right: \\(y\\) is \\(62\\)°.",
        "remediation": "And the angles at a point would give a \\(360\\)° total for all four angles, which does not on its own say what \\(y\\) is."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "H",
    "question": "The angle above P is \\(n\\)°. A student writes: \\(x = n\\)°, because \\(x\\) and the angle above P are vertically opposite at P; then \\(y = (180 − n)\\)°. Which reason does the second line rest on?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 326.515 295.15\" width=\"326.515\" height=\"295.15\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: n above P; x below P; y to the right of Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: n above P; x below P; y to the right of Q.</title>\n<line class=\"ray\" x1=\"60\" y1=\"96.875\" x2=\"231.6\" y2=\"96.875\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"94.915\" y1=\"198.275\" x2=\"266.515\" y2=\"198.275\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"193.412\" y1=\"235.15\" x2=\"133.103\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 92.742 L 145.8 96.875 L 139.185 101.009\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 174.1 194.142 L 180.715 198.275 L 174.1 202.409\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 136.912 71.063 A 27.3 27.3 0 0 0 118.5 96.875\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"111.498\" y=\"72.408\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 154.688 122.688 A 27.3 27.3 0 0 0 173.1 96.875\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"180.102\" y=\"121.343\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 208.015 198.275 A 27.3 27.3 0 0 0 171.827 172.463\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"205.155\" y=\"164.011\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "Vertically opposite angles are equal, at P, and that is what gives the second line just as it gave the first one",
        "correct": false,
        "feedback": "Chose vertically opposite angles at P. That is the reason behind the first line, and it works inside the crossing at P, while \\(y\\) is at Q; the second line needs a relation that reaches from one crossing to the other.",
        "misconceptionId": "G9-WRONGOP:d4-A"
      },
      {
        "text": "Co-interior angles add to \\(180\\)°: \\(x\\) and \\(y\\) lie between the parallels on the same side of the transversal, so they total two right angles",
        "correct": true,
        "feedback": "Correct. \\(x\\) is below P and \\(y\\) is to the right of Q, so both lie between the two parallels, and both lie on the same side of the transversal: they are a co-interior pair, so \\(x + y = 180\\)° and \\(y = (180 − n)\\)°."
      },
      {
        "text": "Co-interior angles add to \\(180\\)°, taking the transversal and the upper parallel as the pair of parallel lines cut by the lower parallel, so \\(x\\) and \\(y\\) come to \\(180\\)°",
        "correct": false,
        "feedback": "Chose co-interior angles, with the transversal and the upper parallel as the parallel pair. Those two lines meet each other at P, so they are not a pair of parallels, and no co-interior angles arise between a line and a line that crosses it.",
        "misconceptionId": "G9-SIMULT:d4-C"
      },
      {
        "text": "Alternate angles are equal: \\(x\\) and \\(y\\) lie at the two different crossings, so they are equal to each other",
        "correct": false,
        "feedback": "Chose alternate angles, with \\(x\\) and \\(y\\) equal. An alternate pair has one of its angles on each side of the transversal, while \\(x\\) and \\(y\\) lie on the same side of it; and if they were equal the second line would read \\(y = n\\)° rather than \\(y = (180 − n)\\)°.",
        "misconceptionId": "G9-WRONGQ:d4-D"
      }
    ],
    "backward": "Carrying an unknown through an angle chase, from Chapter 11 (Ch11), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the interior angles of a polygon with \\(n\\) sides are totalled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d4-A",
        "description": "Chose Vertically opposite angles are equal, at P, and that is what gives the second line just as it gave the first one",
        "rootCause": "Wrong Operation Substituted — That is the reason behind the first line, and it works inside the crossing at P, while \\(y\\) is at Q; the second line needs a relation that reaches from one crossing to the other.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIMULT:d4-C",
        "description": "Chose Co-interior angles add to \\(180\\)°, taking the transversal and the upper parallel as the pair of parallel lines cut by the lower parallel, so \\(x\\) and \\(y\\) come to \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — With the transversal and the upper parallel as the parallel pair.",
        "remediation": "Those two lines meet each other at P, so they are not a pair of parallels, and no co-interior angles arise between a line and a line that crosses it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d4-D",
        "description": "Chose Alternate angles are equal: \\(x\\) and \\(y\\) lie at the two different crossings, so they are equal to each other",
        "rootCause": "Wrong Value Reported — With \\(x\\) and \\(y\\) equal.",
        "remediation": "An alternate pair has one of its angles on each side of the transversal, while \\(x\\) and \\(y\\) lie on the same side of it; and if they were equal the second line would read \\(y = n\\)° rather than \\(y = (180 − n)\\)°."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "tier": "H",
    "question": "The transversal cuts the parallels at P and at Q, and the only angle marked is \\(x\\), above Q. How many of the seven unmarked angles must come to the same size as \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 304.05 298.819\" width=\"304.05\" height=\"298.819\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x above Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x above Q.</title>\n<line class=\"ray\" x1=\"72.45\" y1=\"98.709\" x2=\"244.05\" y2=\"98.709\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"200.109\" x2=\"231.6\" y2=\"200.109\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"141.047\" y1=\"238.819\" x2=\"163.003\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 151.636 94.576 L 158.25 98.709 L 151.636 102.843\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 195.976 L 145.8 200.109 L 139.185 204.243\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 149.127 173.013 A 27.3 27.3 0 0 0 118.5 200.109\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"117.84\" y=\"168.506\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Seven — all of the others, since the transversal makes the same set of angles at each of the two parallels",
        "correct": false,
        "feedback": "Chose seven, all of the others. The same set of angles does appear at each parallel, and that set holds two sizes: four angles equal to \\(x\\) and four equal to \\(180\\)° − \\(x\\).",
        "misconceptionId": "G9-OTHER:d5-A"
      },
      {
        "text": "Four — the angle below Q, the angle above P, the angle below P, and the angle to the left of Q, which the transversal cuts off next to \\(x\\)",
        "correct": false,
        "feedback": "Chose four, with the angle to the left of Q counted in. The angle to the left of Q sits next to \\(x\\) at the same crossing, so the two of them make a straight angle and it comes to \\(180\\)° − \\(x\\); the three others named are the equal ones.",
        "misconceptionId": "G9-COUNT:d5-B"
      },
      {
        "text": "Three — the angle below Q, facing \\(x\\); the angle above P, corresponding to \\(x\\); and the angle below P, alternate to \\(x\\)",
        "correct": true,
        "feedback": "Correct. The angle below Q faces \\(x\\) across its crossing, so it equals \\(x\\); the angle above P stands in the matching position at the other crossing, so it equals \\(x\\); and the angle below P is alternate to \\(x\\), so it equals \\(x\\) too. Each of the remaining four angles makes a straight line with \\(x\\), so each comes to \\(180\\)° − \\(x\\)."
      },
      {
        "text": "One — the angle below Q, which faces \\(x\\) across its own crossing, while the angles at the other crossing come out differently",
        "correct": false,
        "feedback": "Chose one, the angle below Q. That angle faces \\(x\\) across the crossing at Q and so is equal to it, which accounts for one of three: the parallels carry the size to the other crossing, where the corresponding angle and the alternate angle match \\(x\\) as well.",
        "misconceptionId": "G9-OTHER:d5-D"
      }
    ],
    "backward": "The four angles at each of a transversal's two crossings, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where the angles in the same segment of a circle are compared.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d5-A",
        "description": "Chose Seven — all of the others, since the transversal makes the same set of angles at each of the two parallels",
        "rootCause": "Not Yet Grouped (Grade 9) — All of the others.",
        "remediation": "The same set of angles does appear at each parallel, and that set holds two sizes: four angles equal to \\(x\\) and four equal to \\(180\\)° − \\(x\\)."
      },
      {
        "misconceptionId": "G9-COUNT:d5-B",
        "description": "Chose Four — the angle below Q, the angle above P, the angle below P, and the angle to the left of Q, which the transversal cuts off next to \\(x\\)",
        "rootCause": "Counting Off-By-One — With the angle to the left of Q counted in.",
        "remediation": "The angle to the left of Q sits next to \\(x\\) at the same crossing, so the two of them make a straight angle and it comes to \\(180\\)° − \\(x\\); the three others named are the equal ones."
      },
      {
        "misconceptionId": "G9-OTHER:d5-D",
        "description": "Chose One — the angle below Q, which faces \\(x\\) across its own crossing, while the angles at the other crossing come out differently",
        "rootCause": "Not Yet Grouped (Grade 9) — The angle below Q.",
        "remediation": "That angle faces \\(x\\) across the crossing at Q and so is equal to it, which accounts for one of three: the parallels carry the size to the other crossing, where the corresponding angle and the alternate angle match \\(x\\) as well."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "T",
    "question": "Three steps are listed. Step 1: the angle to the right of Q is \\(62\\)°, corresponding angles. Step 2: \\(y = 118\\)°, angles on a straight line at Q with that angle. Step 3: \\(n = 62\\)°, vertically opposite that angle at Q. In what order may the steps be taken?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 345.515 290.27\" width=\"345.515\" height=\"290.27\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 62° to the right of P; y above Q; n to the left of Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 62° to the right of P; y above Q; n to the left of Q.</title>\n<line class=\"ray\" x1=\"113.915\" y1=\"94.435\" x2=\"285.515\" y2=\"94.435\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"195.835\" x2=\"231.6\" y2=\"195.835\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"127.491\" y1=\"230.27\" x2=\"218.025\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 193.101 90.302 L 199.715 94.435 L 193.101 98.568\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 191.702 L 145.8 195.835 L 139.185 199.968\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 227.015 94.435 A 27.3 27.3 0 0 0 212.532 70.33\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"241.022\" y=\"69.615\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">62°</text>\n<path class=\"angle-arc\" d=\"M 158.617 171.73 A 27.3 27.3 0 0 0 118.5 195.835\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"124.194\" y=\"159.877\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 118.5 195.835 A 27.3 27.3 0 0 0 132.983 219.939\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"109.783\" y=\"217.476\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 1, then step \\(3\\), then step \\(2\\), with step \\(2\\) resting instead on the angle below P, which is alternate to \\(y\\)",
        "correct": false,
        "feedback": "Chose step \\(1\\), step \\(3\\), step \\(2\\), with step \\(2\\) resting on the angle below P. The angle below P is alternate to \\(y\\), so \\(118\\)° would indeed be the size, but no step of this chase ever gives the angle below P a size, so that line rests on something the chase has not reached.",
        "misconceptionId": "G9-STEP:d6-A"
      },
      {
        "text": "Step 1, then step \\(2\\), then step \\(3\\), and in no other order, since the angle along the lower parallel must be found before the one across the crossing",
        "correct": false,
        "feedback": "Chose step \\(1\\), step \\(2\\), step \\(3\\), and no other order. That order is a valid one, and what fails is the claim that it is the only one: steps \\(2\\) and \\(3\\) both draw on the angle step \\(1\\) supplies and neither draws on the other, so they may be taken either way round.",
        "misconceptionId": "G9-STEP:d6-B"
      },
      {
        "text": "Step 2, then step \\(1\\), then step \\(3\\), since \\(118\\)° is the larger of the two sizes in the figure and so is the one to settle first",
        "correct": false,
        "feedback": "Chose step \\(2\\) first. Step 2 works from the angle to the right of Q, and nothing has given that angle a size until step \\(1\\) has been taken, so the opening line of this order uses a value that has not been found.",
        "misconceptionId": "G9-INCOMPLETE:d6-C"
      },
      {
        "text": "Step 1 first, then steps \\(2\\) and \\(3\\) in either order, since each of those two uses only the angle at Q that step \\(1\\) supplies",
        "correct": true,
        "feedback": "Correct. Step 1 is the only step that works from the \\(62\\)° given at P, and steps \\(2\\) and \\(3\\) each work from the angle at Q that step \\(1\\) produces, while neither uses the other; so step \\(1\\) comes first and the remaining two may follow either way round, giving \\(y = 180\\)° − \\(62\\)° = \\(118\\)° and \\(n = 62\\)°."
      }
    ],
    "backward": "Putting the lines of an argument in an order each of them can rest on, from Chapter 11 (Ch11), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a construction is justified by the equal lengths the compasses produce.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d6-A",
        "description": "Chose Step 1, then step \\(3\\), then step \\(2\\), with step \\(2\\) resting instead on the angle below P, which is alternate to \\(y\\)",
        "rootCause": "Error Location Misidentified — Step \\(3\\), step \\(2\\), with step \\(2\\) resting on the angle below P.",
        "remediation": "The angle below P is alternate to \\(y\\), so \\(118\\)° would indeed be the size, but no step of this chase ever gives the angle below P a size, so that line rests on something the chase has not reached."
      },
      {
        "misconceptionId": "G9-STEP:d6-B",
        "description": "Chose Step 1, then step \\(2\\), then step \\(3\\), and in no other order, since the angle along the lower parallel must be found before the one across the crossing",
        "rootCause": "Error Location Misidentified — Step \\(2\\), step \\(3\\), and no other order.",
        "remediation": "That order is a valid one, and what fails is the claim that it is the only one: steps \\(2\\) and \\(3\\) both draw on the angle step \\(1\\) supplies and neither draws on the other, so they may be taken either way round."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d6-C",
        "description": "Chose Step 2, then step \\(1\\), then step \\(3\\), since \\(118\\)° is the larger of the two sizes in the figure and so is the one to settle first",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Step 2 works from the angle to the right of Q, and nothing has given that angle a size until step \\(1\\) has been taken, so the opening line of this order uses a value that has not been found.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "tier": "C",
    "question": "Rhea says: \"If a line crosses two lines, and one angle at the first crossing and one at the second are supplementary, then the two lines are parallel.\" The sketch is her own case: \\(132\\)° below P and \\(48\\)° to the right of Q are supplementary, and the lines are parallel. Which case shows her claim fails?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382.901 279.365\" width=\"382.901\" height=\"279.365\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 132° below P; 48° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 132° below P; 48° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"151.301\" y1=\"88.983\" x2=\"322.901\" y2=\"88.983\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"190.383\" x2=\"231.6\" y2=\"190.383\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"119.704\" y1=\"219.365\" x2=\"263.197\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 218.834 109.271 A 27.3 27.3 0 0 0 264.401 88.983\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"255.925\" y=\"131.261\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">132°</text>\n<path class=\"angle-arc\" d=\"M 173.1 190.383 A 27.3 27.3 0 0 0 164.067 170.095\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"189.944\" y=\"170.728\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">48°</text>\n</svg></div>",
    "options": [
      {
        "text": "Two lines that meet, crossed by a third making \\(70\\)° at one crossing and \\(110\\)° at the other, in matching positions",
        "correct": true,
        "feedback": "Correct. The two angles sit in matching positions at the two crossings, so they are a corresponding pair, and \\(70\\)° + \\(110\\)° = \\(180\\)° meets Rhea's condition. But a corresponding pair makes lines parallel by being equal, and \\(70\\)° is not \\(110\\)°, so these lines meet. The condition is satisfied and the conclusion fails, which is what breaking a claim takes."
      },
      {
        "text": "Two lines that meet, crossed by a third making \\(70\\)° at one crossing and \\(80\\)° at the other, in matching positions",
        "correct": false,
        "feedback": "Chose a case outside her condition. The angles are \\(70\\)° and \\(110\\)° at one crossing and \\(80\\)° and \\(100\\)° at the other, and no one from each crossing totals \\(180\\)°. A case her claim never speaks about cannot break it.",
        "misconceptionId": "G9-OTHER:d7-B"
      },
      {
        "text": "Two lines that do not meet, crossed by a third making \\(70\\)° at one crossing and \\(70\\)° at the other, in matching positions",
        "correct": false,
        "feedback": "Chose the case she is right about. The two \\(70\\)° angles are equal corresponding angles, so the lines are parallel, and a supplementary pair of \\(70\\)° and \\(110\\)° is there as well. A case that agrees with a claim never breaks it.",
        "misconceptionId": "G9-SIMULT:d7-C"
      },
      {
        "text": "Two lines that meet, with vertically opposite angles of \\(120\\)° at one crossing and nothing given at the other",
        "correct": false,
        "feedback": "Chose a case that settles something else — that equal angles at one crossing say nothing about parallelism. Rhea's condition needs one angle from each of the two crossings, and nothing has been given at the second.",
        "misconceptionId": "G9-OTHER:d7-D"
      }
    ],
    "backward": "What it takes to refute a general claim, rather than to illustrate it, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d7-B",
        "description": "Chose Two lines that meet, crossed by a third making \\(70\\)° at one crossing and \\(80\\)° at the other, in matching positions",
        "rootCause": "Not Yet Grouped (Grade 9) — The angles are \\(70\\)° and \\(110\\)° at one crossing and \\(80\\)° and \\(100\\)° at the other, and no one from each crossing totals \\(180\\)°.",
        "remediation": "A case her claim never speaks about cannot break it."
      },
      {
        "misconceptionId": "G9-SIMULT:d7-C",
        "description": "Chose Two lines that do not meet, crossed by a third making \\(70\\)° at one crossing and \\(70\\)° at the other, in matching positions",
        "rootCause": "Simultaneous Equations Substitution Error — The two \\(70\\)° angles are equal corresponding angles, so the lines are parallel, and a supplementary pair of \\(70\\)° and \\(110\\)° is there as well.",
        "remediation": "A case that agrees with a claim never breaks it."
      },
      {
        "misconceptionId": "G9-OTHER:d7-D",
        "description": "Chose Two lines that meet, with vertically opposite angles of \\(120\\)° at one crossing and nothing given at the other",
        "rootCause": "Not Yet Grouped (Grade 9) — Rhea's condition needs one angle from each of the two crossings, and nothing has been given at the second.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "tier": "T",
    "question": "Take only the marked angles as given; the \\(54\\)° lies between the lines. A proof that the lines are parallel: \\((1)\\) the angles at Q along the lower line total \\(180\\)°, so the angle above Q on the left is \\(126\\)°; \\((2)\\) the lines being parallel, the two \\(126\\)° angles above P and above Q are corresponding and so equal; \\((3)\\) the \\(126\\)° above P and the \\(54\\)° at Q lie between the lines on one side of the crossing line, so they are co-interior and total \\(180\\)°, making the lines parallel. Which step is the first that does not follow?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 365.271 300.297\" width=\"365.271\" height=\"300.297\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 126° above P; 54° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 126° above P; 54° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"133.671\" y1=\"107.345\" x2=\"305.271\" y2=\"107.345\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"208.745\" x2=\"231.6\" y2=\"208.745\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"122.876\" y1=\"240.297\" x2=\"242.395\" y2=\"75.793\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 235.518 85.259 A 27.3 27.3 0 0 0 192.171 107.345\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"198.15\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">126°</text>\n<path class=\"angle-arc\" d=\"M 173.1 208.745 A 27.3 27.3 0 0 0 161.847 186.659\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"188.828\" y=\"186.821\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">54°</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 1, whose total needs the two lines to be parallel",
        "correct": false,
        "feedback": "Chose a sound step. Two angles lying together along a straight line total \\(180\\)° at any crossing, parallel lines or not, so step \\(1\\) takes \\(180\\)° − \\(54\\)° = \\(126\\)° without assuming anything it has not got.",
        "misconceptionId": "G9-INCOMPLETE:d8-A"
      },
      {
        "text": "Step 2, which takes the parallelism itself as its reason",
        "correct": true,
        "feedback": "Correct. Step 2 gets the two values right — the corresponding angles above P and above Q are both \\(126\\)° — but its reason is that the lines are parallel, which is the very thing being proved. Nothing before it has established that, and the arrowheads in the sketch are not a given, so step \\(2\\) is the first step that does not follow."
      },
      {
        "text": "Step 3, whose pair is not a co-interior pair at all",
        "correct": false,
        "feedback": "Chose step \\(3\\), which is wrong and is not the first wrong step. The \\(126\\)° lies above the upper line rather than between the two lines, and it lies on the left while the \\(54\\)° lies on the right, so the pair is co-interior on neither count — but step \\(2\\) has already failed.",
        "misconceptionId": "G9-STEP:d8-C"
      },
      {
        "text": "No step fails: every total in it comes to \\(180\\)° as it should",
        "correct": false,
        "feedback": "Chose the proof as sound. Two steps fail: step \\(2\\) reasons from the parallelism it is proving, and step \\(3\\) calls a pair co-interior that is neither between the lines nor on one side. Correct totals do not make a proof.",
        "misconceptionId": "G9-SIMULT:d8-D"
      }
    ],
    "backward": "Spotting a step whose reason is the very thing being proved, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d8-A",
        "description": "Chose Step 1, whose total needs the two lines to be parallel",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Two angles lying together along a straight line total \\(180\\)° at any crossing, parallel lines or not, so step \\(1\\) takes \\(180\\)° − \\(54\\)° = \\(126\\)° without assuming anything it has not got.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-STEP:d8-C",
        "description": "Chose Step 3, whose pair is not a co-interior pair at all",
        "rootCause": "Error Location Misidentified — It is wrong and is not the first wrong step.",
        "remediation": "The \\(126\\)° lies above the upper line rather than between the two lines, and it lies on the left while the \\(54\\)° lies on the right, so the pair is co-interior on neither count — but step \\(2\\) has already failed."
      },
      {
        "misconceptionId": "G9-SIMULT:d8-D",
        "description": "Chose No step fails: every total in it comes to \\(180\\)° as it should",
        "rootCause": "Simultaneous Equations Substitution Error — Two steps fail: step \\(2\\) reasons from the parallelism it is proving, and step \\(3\\) calls a pair co-interior that is neither between the lines nor on one side.",
        "remediation": "Correct totals do not make a proof."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "tier": "T",
    "question": "Take only the marked angles as given, the \\(58\\)° lying between the two lines. First proof: the angle vertically opposite the \\(122\\)° lies between the lines, left of the crossing line, beside the \\(58\\)°; those two are co-interior and \\(122\\)° + \\(58\\)° = \\(180\\)°, so the lines are parallel. Second proof: the \\(58\\)° above Q has a corresponding angle above P on the left, corresponding angles are equal, so that angle is \\(58\\)°, and \\(58\\)° + \\(122\\)° = \\(180\\)° along the upper line, so the lines are parallel. Which proof establishes it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354.962 301.431\" width=\"354.962\" height=\"301.431\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 122° to the right of P; 58° above Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 122° to the right of P; 58° above Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"106.958\" x2=\"231.6\" y2=\"106.958\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"123.362\" y1=\"208.358\" x2=\"294.962\" y2=\"208.358\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"229.829\" y1=\"241.431\" x2=\"125.133\" y2=\"73.884\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 173.1 106.958 A 27.3 27.3 0 0 0 131.333 83.806\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"168.78\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">122°</text>\n<path class=\"angle-arc\" d=\"M 194.695 185.206 A 27.3 27.3 0 0 0 181.862 208.358\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"166.962\" y=\"184.966\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">58°</text>\n</svg></div>",
    "options": [
      {
        "text": "The second, since the \\(58\\)° and the \\(122\\)° are an alternate pair",
        "correct": false,
        "feedback": "Chose an alternate pair. The \\(58\\)° above Q lies between the two lines while the \\(122\\)° lies above the upper line, and an alternate pair has both of its angles between the lines. Nor is that the relation the second proof actually cites.",
        "misconceptionId": "G9-SIMULT:d9-A"
      },
      {
        "text": "The second, whose steps are a corresponding pair and a straight line",
        "correct": false,
        "feedback": "Chose the second proof. Both of its steps are arithmetically right and the first of them is not available: that corresponding angles are equal is a property of parallel lines, so the proof uses its conclusion to get started. And \\(58\\)° + \\(122\\)° = \\(180\\)° along the upper line is a linear pair, true whatever the two lines do.",
        "misconceptionId": "G9-ARITH:d9-B"
      },
      {
        "text": "The first, which uses no property of parallel lines along the way",
        "correct": true,
        "feedback": "Correct. The \\(122\\)° to the right of P has an equal angle vertically opposite it, between the two lines and left of the crossing line. That angle and the \\(58\\)° above Q are co-interior — both between the lines, both left of the crossing line — and \\(122\\)° + \\(58\\)° = \\(180\\)°, so the converse of the co-interior property makes the lines parallel. Vertically opposite angles are equal at any crossing, so nothing has been assumed."
      },
      {
        "text": "Neither, since each of them uses a property of two parallel lines",
        "correct": false,
        "feedback": "Chose neither. The first proof uses vertically opposite angles, equal at every crossing, and then the co-interior test, which is the converse direction and proved in its own right. Neither step needs the lines to be parallel.",
        "misconceptionId": "G9-WRONGOP:d9-D"
      }
    ],
    "backward": "Telling a reason that holds at any crossing from one that needs the lines parallel first, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d9-A",
        "description": "Chose The second, since the \\(58\\)° and the \\(122\\)° are an alternate pair",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(58\\)° above Q lies between the two lines while the \\(122\\)° lies above the upper line, and an alternate pair has both of its angles between the lines.",
        "remediation": "Nor is that the relation the second proof actually cites."
      },
      {
        "misconceptionId": "G9-ARITH:d9-B",
        "description": "Chose The second, whose steps are a corresponding pair and a straight line",
        "rootCause": "Computation Error — Both of its steps are arithmetically right and the first of them is not available: that corresponding angles are equal is a property of parallel lines, so the proof uses its conclusion to get started.",
        "remediation": "And \\(58\\)° + \\(122\\)° = \\(180\\)° along the upper line is a linear pair, true whatever the two lines do."
      },
      {
        "misconceptionId": "G9-WRONGOP:d9-D",
        "description": "Chose Neither, since each of them uses a property of two parallel lines",
        "rootCause": "Wrong Operation Substituted — The first proof uses vertically opposite angles, equal at every crossing, and then the co-interior test, which is the converse direction and proved in its own right.",
        "remediation": "Neither step needs the lines to be parallel."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "tier": "S",
    "question": "The sketch marks the angle below P as \\(x\\) and the angle to the right of Q as \\(y\\); both lie between the two lines, to the right of the crossing line. Take only what is marked as given. Which single given, consistent with the sketch and naming no more than is needed, makes the two lines parallel?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382.901 279.365\" width=\"382.901\" height=\"279.365\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: x below P; y to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: x below P; y to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"88.983\" x2=\"231.6\" y2=\"88.983\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"151.301\" y1=\"190.383\" x2=\"322.901\" y2=\"190.383\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"263.197\" y1=\"219.365\" x2=\"119.704\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 164.067 109.271 A 27.3 27.3 0 0 0 173.1 88.983\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"183.935\" y=\"105.962\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 264.401 190.383 A 27.3 27.3 0 0 0 218.834 170.095\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"254.039\" y=\"152.34\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = y + 180\\)°, putting \\(x\\) the larger by two right angles",
        "correct": false,
        "feedback": "Chose a given no figure satisfies. Each of the four angles at a crossing is less than a straight angle, so \\(x\\) cannot exceed \\(y\\) by two right angles — and a condition nothing can satisfy makes its conclusion true for free, which is why a given consistent with the sketch was asked for.",
        "misconceptionId": "G9-OTHER:d10-A"
      },
      {
        "text": "\\(x = 48\\)° and \\(y = 132\\)°, two values totalling \\(180\\)°",
        "correct": false,
        "feedback": "Chose two values. They do make the lines parallel, since \\(48\\)° + \\(132\\)° = \\(180\\)°, and they say more than the conclusion needs: any pair with that total would serve, so fixing both angles carries information the parallelism never uses.",
        "misconceptionId": "G9-SIMULT:d10-B"
      },
      {
        "text": "\\(x = y\\), which makes the two marked angles match",
        "correct": false,
        "feedback": "Chose \\(x = y\\). That leaves the pair undecided. Two co-interior angles of \\(70\\)° each would be equal and total \\(140\\)°, and lines like that meet. Equality is the test for the alternate and corresponding pairs, not for this one.",
        "misconceptionId": "G9-SIMULT:d10-C"
      },
      {
        "text": "\\(x + y = 180\\)°, the total a co-interior pair needs",
        "correct": true,
        "feedback": "Correct. \\(x\\) and \\(y\\) are co-interior: one at each crossing, both between the two lines, both to the right of the crossing line. A co-interior pair totalling two right angles makes the lines parallel, so \\(x + y = 180\\)° is enough — and it is all that is needed, since no particular value of either angle is called for."
      }
    ],
    "backward": "Reading a condition as an equation many pairs of values satisfy, rather than as one fixed pair, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d10-A",
        "description": "Chose \\(x = y + 180\\)°, putting \\(x\\) the larger by two right angles",
        "rootCause": "Not Yet Grouped (Grade 9) — Each of the four angles at a crossing is less than a straight angle, so \\(x\\) cannot exceed \\(y\\) by two right angles — and a condition nothing can satisfy makes its conclusion true for free, which is why a given consistent with the sketch was asked for.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:d10-B",
        "description": "Chose \\(x = 48\\)° and \\(y = 132\\)°, two values totalling \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — They do make the lines parallel, since \\(48\\)° + \\(132\\)° = \\(180\\)°, and they say more than the conclusion needs: any pair with that total would serve, so fixing both angles carries information the parallelism never uses.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d10-C",
        "description": "Chose \\(x = y\\), which makes the two marked angles match",
        "rootCause": "Simultaneous Equations Substitution Error — That leaves the pair undecided.",
        "remediation": "Two co-interior angles of \\(70\\)° each would be equal and total \\(140\\)°, and lines like that meet. Equality is the test for the alternate and corresponding pairs, not for this one."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "tier": "S",
    "question": "Here is all that is known about one particular triangle: its angles are whole numbers of degrees, one of them is obtuse, meaning over \\(90\\)°, and that obtuse one happens to be a multiple of \\(10\\). Under those conditions, how large can the greater of the two remaining angles be?",
    "options": [
      {
        "text": "\\(79\\)°",
        "correct": true,
        "feedback": "Correct. A multiple of \\(10\\) above \\(90\\) is at least \\(100\\), so the other two come to at most \\(80\\)° between them. The smaller of the two is at least \\(1\\)°, which leaves at most \\(79\\)° for the greater, and the triangle \\(100\\)°, \\(79\\)°, \\(1\\)° reaches it."
      },
      {
        "text": "\\(89\\)°",
        "correct": false,
        "feedback": "Chose \\(89\\)°. The obtuse angle was taken as \\(90\\)°, which is a multiple of \\(10\\) but a right angle rather than an obtuse one; that would leave \\(90\\)° for the other two and \\(89\\)° for the greater. Past \\(90\\)°, the next multiple of \\(10\\) is \\(100\\)°.",
        "misconceptionId": "G9-WRONGQ:d11-B"
      },
      {
        "text": "\\(91\\)°",
        "correct": false,
        "feedback": "Chose \\(91\\)°. An angle of \\(91\\)° is obtuse, so with the obtuse angle already in place the triangle would hold two of them, and no triangle does: the two together would pass \\(180\\)° before the third angle was counted.",
        "misconceptionId": "G9-COUNT:d11-C"
      },
      {
        "text": "\\(259\\)°",
        "correct": false,
        "feedback": "Chose \\(259\\)°. The three angles were taken to come to \\(360\\)°: \\(360 − 100 − 1 = 259\\). A full turn is the total of the angles round a point, while the three angles of a triangle come to \\(180\\)°, so not one of them can reach even that.",
        "misconceptionId": "G9-ROUND:d11-D"
      }
    ],
    "backward": "Using an inequality to fix a largest value, from Chapter 6 (Ch6), together with multiples of a given number, from Chapter 1 (Ch1).",
    "forward": "Chapter 14, where the angles of a four-sided figure are totalled instead.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d11-B",
        "description": "Chose \\(89\\)°",
        "rootCause": "Wrong Value Reported — The obtuse angle was taken as \\(90\\)°, which is a multiple of \\(10\\) but a right angle rather than an obtuse one; that would leave \\(90\\)° for the other two and \\(89\\)° for the greater.",
        "remediation": "Past \\(90\\)°, the next multiple of \\(10\\) is \\(100\\)°."
      },
      {
        "misconceptionId": "G9-COUNT:d11-C",
        "description": "Chose \\(91\\)°",
        "rootCause": "Counting Off-By-One — An angle of \\(91\\)° is obtuse, so with the obtuse angle already in place the triangle would hold two of them, and no triangle does: the two together would pass \\(180\\)° before the third angle was counted.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-ROUND:d11-D",
        "description": "Chose \\(259\\)°",
        "rootCause": "Rounding or Significant Figures Error — The three angles were taken to come to \\(360\\)°: \\(360 − 100 − 1 = 259\\).",
        "remediation": "A full turn is the total of the angles round a point, while the three angles of a triangle come to \\(180\\)°, so not one of them can reach even that."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "tier": "T",
    "question": "In the figure the base of a triangle is produced; \\(x\\) is the exterior angle and \\(y\\) the interior angle at that vertex. A learner claims that the exterior angle of a triangle is always greater than each interior angle of that triangle. Three of the cases below leave the claim standing. Which one breaks it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 190.118\" width=\"273.4\" height=\"190.118\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the right-hand base vertex; marked: y at B; x outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the right-hand base vertex; marked: y at B; x outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"130.118\" x2=\"169.2\" y2=\"130.118\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"130.118\" x2=\"103.814\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"103.814\" y1=\"60\" x2=\"60\" y2=\"130.118\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"130.118\" x2=\"213.4\" y2=\"130.118\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 150.581 110.152 A 27.3 27.3 0 0 0 141.9 130.118\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"130.94\" y=\"113.482\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 196.5 130.118 A 27.3 27.3 0 0 0 150.581 110.152\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"185.795\" y=\"91.953\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "A triangle with angles \\(112\\)°, \\(40\\)° and \\(28\\)°, the base produced at the \\(40\\)° vertex, where \\(x\\) comes to \\(140\\)°",
        "correct": false,
        "feedback": "Chose the triangle with angles \\(112\\)°, \\(40\\)° and \\(28\\)°. Producing the base at the \\(40\\)° vertex gives \\(x = 140\\)°, which stands above \\(112\\)°, above \\(40\\)° and above \\(28\\)°, so this triangle does what the claim says; a case that agrees with a claim cannot show it false.",
        "misconceptionId": "G9-AREA:d12-A"
      },
      {
        "text": "A triangle with a right angle where the base is produced, where \\(x\\) comes to \\(90\\)° as well and so is not greater",
        "correct": true,
        "feedback": "Correct. \\(x\\) and \\(y\\) lie along the produced base, so \\(x = 180 − y\\), and with \\(y\\) a right angle \\(x\\) is \\(90\\)° too. The claim is that the exterior angle is always greater than each interior angle, and \\(90\\)° is equal to \\(90\\)°, not greater, so this one triangle breaks it."
      },
      {
        "text": "A four-sided figure with one side produced, where the exterior angle is below the interior angle beside it",
        "correct": false,
        "feedback": "Chose a four-sided figure with one side produced. What happens at the corner of a quadrilateral neither supports nor breaks a claim made about triangles, so nothing follows from it here; the case offered has to be a triangle.",
        "misconceptionId": "G9-AREA:d12-C"
      },
      {
        "text": "A triangle with \\(35\\)° at the vertex where the base is produced, where \\(x\\) comes to \\(145\\)° and is set against that \\(35\\)°",
        "correct": false,
        "feedback": "Chose the triangle with \\(35\\)° at the produced vertex. The comparison is the right one to make, against the interior angle beside the exterior angle, and here \\(x = 145\\)° against \\(35\\)°, so the claim holds in this triangle. A comparison tells against the claim only where the interior angle at that vertex is a right angle or more.",
        "misconceptionId": "G9-INCOMPLETE:d12-D"
      }
    ],
    "backward": "A single case that breaks a general claim, from Chapter 11 (Ch11).",
    "forward": "Chapter 13, where a construction is carried out from measurements that are given.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d12-A",
        "description": "Chose A triangle with angles \\(112\\)°, \\(40\\)° and \\(28\\)°, the base produced at the \\(40\\)° vertex, where \\(x\\) comes to \\(140\\)°",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — \\(40\\)° and \\(28\\)°.",
        "remediation": "Producing the base at the \\(40\\)° vertex gives \\(x = 140\\)°, which stands above \\(112\\)°, above \\(40\\)° and above \\(28\\)°, so this triangle does what the claim says; a case that agrees with a claim cannot show it false."
      },
      {
        "misconceptionId": "G9-AREA:d12-C",
        "description": "Chose A four-sided figure with one side produced, where the exterior angle is below the interior angle beside it",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — What happens at the corner of a quadrilateral neither supports nor breaks a claim made about triangles, so nothing follows from it here; the case offered has to be a triangle.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d12-D",
        "description": "Chose A triangle with \\(35\\)° at the vertex where the base is produced, where \\(x\\) comes to \\(145\\)° and is set against that \\(35\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The comparison is the right one to make, against the interior angle beside the exterior angle, and here \\(x = 145\\)° against \\(35\\)°, so the claim holds in this triangle.",
        "remediation": "A comparison tells against the claim only where the interior angle at that vertex is a right angle or more."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "C",
    "question": "The chase needs two steps: the first takes the marked \\(49\\)° to \\(y\\), the second takes \\(y\\) on to \\(x\\). State the size of \\(x\\) and name the reason behind each step, in the order the steps occur.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 379.746 280.267\" width=\"379.746\" height=\"280.267\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 49° above Q; y below P; x to the left of P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 49° above Q; y below P; x to the left of P.</title>\n<line class=\"ray\" x1=\"60\" y1=\"89.434\" x2=\"231.6\" y2=\"89.434\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"148.146\" y1=\"190.834\" x2=\"319.746\" y2=\"190.834\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"259.532\" y1=\"220.267\" x2=\"120.214\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 85.3 L 145.8 89.434 L 139.185 93.567\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 227.331 186.7 L 233.946 190.834 L 227.331 194.967\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 216.035 170.23 A 27.3 27.3 0 0 0 206.646 190.834\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"189.977\" y=\"170.796\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">49°</text>\n<path class=\"angle-arc\" d=\"M 163.71 110.037 A 27.3 27.3 0 0 0 173.1 89.434\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"183.807\" y=\"106.754\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 118.5 89.434 A 27.3 27.3 0 0 0 163.71 110.037\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"128.52\" y=\"127.35\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 131\\)°, by an alternate pair between the parallels to reach \\(y\\), then vertically opposite angles at P to reach \\(x\\)",
        "correct": false,
        "feedback": "Chose \\(131\\)° with a vertically opposite pair second. \\(x\\) and \\(y\\) sit next to each other at P and share a ray, so they are a linear pair; the angle vertically opposite \\(y\\) is the one above P, which is not \\(x\\).",
        "misconceptionId": "G9-RATIO:d13-A"
      },
      {
        "text": "\\(x = 131\\)°, by the angles on a straight line at P to reach \\(y\\), then an alternate pair between the parallels to reach \\(x\\)",
        "correct": false,
        "feedback": "Chose \\(131\\)° with the reasons the other way round. The value is right and the order is not: it is the move from Q to P that the alternate pair licenses, and the move from \\(y\\) to \\(x\\) that the straight line at P licenses.",
        "misconceptionId": "G9-SIMULT:d13-B"
      },
      {
        "text": "\\(x = 131\\)°, by an alternate pair between the parallels to reach \\(y\\), then the angles on a straight line at P to reach \\(x\\)",
        "correct": true,
        "feedback": "Correct. The \\(49\\)° angle is above Q and \\(y\\) is below P, so both lie between the parallels and on opposite sides of the transversal: an alternate pair, equal, so \\(y = 49\\)°. Then \\(x\\) and \\(y\\) share the ray running left along the upper parallel, a linear pair, so \\(x = 180\\)° − \\(49\\)° = \\(131\\)°."
      },
      {
        "text": "\\(x = 49\\)°, by an alternate pair between the parallels, which carries the \\(49\\)° up to P, where the chase ends",
        "correct": false,
        "feedback": "Chose \\(49\\)°. That is \\(y\\), the value the first step delivers, offered as the finished answer. \\(x\\) is the angle to the left of P, which the second step reaches from \\(y\\).",
        "misconceptionId": "G9-OTHER:d13-D"
      }
    ],
    "backward": "Naming the alternate pair at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a pair of equal angles is named before two triangles are matched on it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d13-A",
        "description": "Chose \\(x = 131\\)°, by an alternate pair between the parallels to reach \\(y\\), then vertically opposite angles at P to reach \\(x\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — \\(x\\) and \\(y\\) sit next to each other at P and share a ray, so they are a linear pair; the angle vertically opposite \\(y\\) is the one above P, which is not \\(x\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-SIMULT:d13-B",
        "description": "Chose \\(x = 131\\)°, by the angles on a straight line at P to reach \\(y\\), then an alternate pair between the parallels to reach \\(x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The value is right and the order is not: it is the move from Q to P that the alternate pair licenses, and the move from \\(y\\) to \\(x\\) that the straight line at P licenses.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:d13-D",
        "description": "Chose \\(x = 49\\)°, by an alternate pair between the parallels, which carries the \\(49\\)° up to P, where the chase ends",
        "rootCause": "Not Yet Grouped (Grade 9) — That is \\(y\\), the value the first step delivers, offered as the finished answer.",
        "remediation": "\\(x\\) is the angle to the left of P, which the second step reaches from \\(y\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "C",
    "question": "The chase uses two steps: finding angle ABC, and then finding \\(x\\). Which ordering, with its reasons, is valid?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 274.585 221.973\" width=\"274.585\" height=\"221.973\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the right-hand base vertex; marked: 54° at A; 109° outside the triangle on the right; x at C. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the right-hand base vertex; marked: 54° at A; 109° outside the triangle on the right; x at C. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"161.973\" x2=\"169.2\" y2=\"161.973\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"161.973\" x2=\"134.088\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"134.088\" y1=\"60\" x2=\"60\" y2=\"161.973\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"161.973\" x2=\"213.4\" y2=\"161.973\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 161.973 A 27.3 27.3 0 0 0 76.047 139.887\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"103.028\" y=\"140.05\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">54°</text>\n<path class=\"angle-arc\" d=\"M 196.5 161.973 A 27.3 27.3 0 0 0 160.312 136.16\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"197.485\" y=\"122.319\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">109°</text>\n<path class=\"angle-arc\" d=\"M 118.041 82.086 A 27.3 27.3 0 0 0 142.976 85.813\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"127.939\" y=\"101.143\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "First angle ABC = \\(180\\)° − \\(54\\)° − \\(x\\), since the three angles add to \\(180\\)°; then \\(x = 55\\)°, since \\(x\\) and the \\(109\\)° angle lie on that straight line",
        "correct": false,
        "feedback": "Chose to start from the unknown. Writing angle ABC in terms of \\(x\\) and then reading \\(x\\) off the straight line puts \\(x\\) at B, where it is not: \\(x\\) is the angle at C, and the angle that completes the straight line with the \\(109\\)° is angle ABC.",
        "misconceptionId": "G9-OTHER:d14-A"
      },
      {
        "text": "First \\(x = 55\\)°, since the three angles of the triangle add to \\(180\\)°; then angle ABC = \\(71\\)°, since it and the \\(109\\)° angle lie on the straight line through the base",
        "correct": false,
        "feedback": "Chose the angle sum first. It needs two of the triangle's three angles and only the \\(54\\)° is given at that point, so \\(x\\) cannot be found until angle ABC is. The two steps are not independent of each other.",
        "misconceptionId": "G9-INCOMPLETE:d14-B"
      },
      {
        "text": "First angle ABC = \\(71\\)°, since the three angles of the triangle add to \\(180\\)°; then \\(x = 55\\)°, since \\(x\\) and the \\(109\\)° angle lie on the straight line through the base",
        "correct": false,
        "feedback": "Chose the right order with the reasons exchanged. Angle ABC comes from the straight line at B and not from the angle sum, and \\(x\\) comes from the angle sum and not from the straight line: \\(x\\) is at C and the \\(109\\)° is at B, so the two of them lie on no straight line together.",
        "misconceptionId": "G9-RATE:d14-C"
      },
      {
        "text": "First angle ABC = \\(71\\)°, since it and the \\(109\\)° angle lie on the straight line through the base; then \\(x = 55\\)°, since the three angles of the triangle add to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. The \\(109\\)° angle and angle ABC are the two angles at B on one side of the produced base, so angle ABC = \\(180\\)° − \\(109\\)° = \\(71\\)°. With two angles of the triangle now in hand, the angle sum gives \\(x = 180\\)° − \\(54\\)° − \\(71\\)° = \\(55\\)°."
      }
    ],
    "backward": "The three angles of a triangle adding to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a figure's angles are found in an order the earlier steps make possible.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d14-A",
        "description": "Chose First angle ABC = \\(180\\)° − \\(54\\)° − \\(x\\), since the three angles add to \\(180\\)°; then \\(x = 55\\)°, since \\(x\\) and the \\(109\\)° angle lie on that straight line",
        "rootCause": "Not Yet Grouped (Grade 9) — Writing angle ABC in terms of \\(x\\) and then reading \\(x\\) off the straight line puts \\(x\\) at B, where it is not: \\(x\\) is the angle at C, and the angle that completes the straight line with the \\(109\\)° is angle ABC.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d14-B",
        "description": "Chose First \\(x = 55\\)°, since the three angles of the triangle add to \\(180\\)°; then angle ABC = \\(71\\)°, since it and the \\(109\\)° angle lie on the straight line through the base",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It needs two of the triangle's three angles and only the \\(54\\)° is given at that point, so \\(x\\) cannot be found until angle ABC is.",
        "remediation": "The two steps are not independent of each other."
      },
      {
        "misconceptionId": "G9-RATE:d14-C",
        "description": "Chose First angle ABC = \\(71\\)°, since the three angles of the triangle add to \\(180\\)°; then \\(x = 55\\)°, since \\(x\\) and the \\(109\\)° angle lie on the straight line through the base",
        "rootCause": "Rate Misread (Speed, Density, Average) — Angle ABC comes from the straight line at B and not from the angle sum, and \\(x\\) comes from the angle sum and not from the straight line: \\(x\\) is at C and the \\(109\\)° is at B, so the two of them lie on no straight line together.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "H",
    "question": "Here is a learner's chase, step by step. \\((1)\\) \\(y = 180\\)° − \\(38\\)° = \\(142\\)°, because \\(y\\) and the \\(38\\)° angle together fill one side of the upper parallel at P. \\((2)\\) \\(n = 180\\)° − \\(142\\)° = \\(38\\)°, because \\(n\\) and \\(y\\) are corresponding angles. \\((3)\\) \\(x = 180\\)° − \\(38\\)° = \\(142\\)°, because \\(x\\) and \\(n\\) lie together on a straight line at Q. Which is the first step that fails, if any?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 421.386 269.422\" width=\"421.386\" height=\"269.422\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 38° to the right of P; y below P; n above Q; x to the left of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 38° to the right of P; y below P; n above Q; x to the left of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"189.786\" y1=\"84.011\" x2=\"361.386\" y2=\"84.011\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"185.411\" x2=\"231.6\" y2=\"185.411\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"115.068\" y1=\"209.422\" x2=\"306.319\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 268.971 79.877 L 275.586 84.011 L 268.971 88.144\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 181.277 L 145.8 185.411 L 139.185 189.544\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 302.886 84.011 A 27.3 27.3 0 0 0 297.099 67.203\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"321.243\" y=\"68.29\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">38°</text>\n<path class=\"angle-arc\" d=\"M 254.073 100.818 A 27.3 27.3 0 0 0 302.886 84.011\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"289.13\" y=\"123.344\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 167.313 168.603 A 27.3 27.3 0 0 0 118.5 185.411\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"132.256\" y=\"146.077\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 118.5 185.411 A 27.3 27.3 0 0 0 124.287 202.218\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"106.466\" y=\"198.954\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Step \\((2)\\), which calls \\(n\\) and \\(y\\) corresponding although they lie on opposite sides of the transversal, so \\(n\\) equals \\(y\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) is below P and \\(n\\) is above Q, so both are between the parallels and on opposite sides of the transversal: they are alternate, not corresponding, and an alternate pair is equal, so \\(n = y = 142\\)°. The step both names the wrong relation and reports \\(38\\)° where \\(142\\)° belongs, and it is the first line to fail."
      },
      {
        "text": "Step \\((3)\\), which puts \\(x\\) and \\(n\\) together on a straight line at Q and so takes \\(x\\) to be \\(180\\)° − \\(n\\)",
        "correct": false,
        "feedback": "Chose step \\((3)\\). \\(x\\) is to the left of Q and \\(n\\) is above Q, so they share the ray running left along the lower parallel and are a linear pair: the step follows exactly as written. What it is working from is a value step \\((2)\\) had already got wrong.",
        "misconceptionId": "G9-RATIO:d15-B"
      },
      {
        "text": "Step \\((1)\\), whose \\(142\\)° is right but whose reason names no relation between a pair of angles",
        "correct": false,
        "feedback": "Chose step \\((1)\\). The reason does name a relation, in words rather than by its title: \\(y\\) and the \\(38\\)° angle are the two angles at P on one side of the upper parallel, which is what a linear pair is, and \\(180\\)° − \\(38\\)° = \\(142\\)° is right. A reason spelled out is not a reason missing.",
        "misconceptionId": "G9-WRONGQ:d15-C"
      },
      {
        "text": "No step fails: every line of the chase carries a reason, and the chase reaches a value for \\(x\\)",
        "correct": false,
        "feedback": "Chose that no step fails. Every line does carry a reason, which is why each has to be weighed: step \\((2)\\) names a relation its pair does not stand in, and the \\(142\\)° the chase ends on is wrong, since \\(x\\) is \\(38\\)°.",
        "misconceptionId": "G9-SIMULT:d15-D"
      }
    ],
    "backward": "Telling an alternate pair from a corresponding pair at a transversal, from Chapter 11 (Ch11).",
    "forward": "Chapter 13, where a proof is read line by line and the first unsupported line is the one that stops it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d15-B",
        "description": "Chose Step \\((3)\\), which puts \\(x\\) and \\(n\\) together on a straight line at Q and so takes \\(x\\) to be \\(180\\)° − \\(n\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — \\(x\\) is to the left of Q and \\(n\\) is above Q, so they share the ray running left along the lower parallel and are a linear pair: the step follows exactly as written.",
        "remediation": "What it is working from is a value step \\((2)\\) had already got wrong."
      },
      {
        "misconceptionId": "G9-WRONGQ:d15-C",
        "description": "Chose Step \\((1)\\), whose \\(142\\)° is right but whose reason names no relation between a pair of angles",
        "rootCause": "Wrong Value Reported — The reason does name a relation, in words rather than by its title: \\(y\\) and the \\(38\\)° angle are the two angles at P on one side of the upper parallel, which is what a linear pair is, and \\(180\\)° − \\(38\\)° = \\(142\\)° is right.",
        "remediation": "A reason spelled out is not a reason missing."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-D",
        "description": "Chose No step fails: every line of the chase carries a reason, and the chase reaches a value for \\(x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Every line does carry a reason, which is why each has to be weighed: step \\((2)\\) names a relation its pair does not stand in, and the \\(142\\)° the chase ends on is wrong, since \\(x\\) is \\(38\\)°.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "S",
    "question": "The second line of this chase has lost its reason. \\((1)\\) \\(x = 133\\)°, because \\(x\\) and the \\(133\\)° angle are corresponding angles at the parallel lines. \\((2)\\) \\(y = 180\\)° − \\(133\\)° = \\(47\\)°, because ______. Which reason belongs in the gap at step \\((2)\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 386.157 293.588\" width=\"386.157\" height=\"293.588\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 133° below P; x below Q; y to the left of Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 133° below P; x below Q; y to the left of Q.</title>\n<line class=\"ray\" x1=\"154.557\" y1=\"88.523\" x2=\"326.157\" y2=\"88.523\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"189.923\" x2=\"231.6\" y2=\"189.923\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"119.202\" y1=\"218.446\" x2=\"266.955\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 233.742 84.389 L 240.357 88.523 L 233.742 92.656\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 185.789 L 145.8 189.923 L 139.185 194.056\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 221.738 108.489 A 27.3 27.3 0 0 0 267.657 88.523\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"258.764\" y=\"130.857\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">133°</text>\n<path class=\"angle-arc\" d=\"M 127.181 209.889 A 27.3 27.3 0 0 0 173.1 189.923\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"162.395\" y=\"228.088\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 118.5 189.923 A 27.3 27.3 0 0 0 127.181 209.889\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"107.54\" y=\"206.559\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "Because \\(x\\) and the \\(133\\)° angle are corresponding angles at the parallels, and corresponding angles are equal",
        "correct": false,
        "feedback": "Chose the corresponding reason. That is the reason step \\((1)\\) already stands on, and it settles \\(x\\); step \\((2)\\) moves from \\(x\\) to the angle beside it, which the corresponding pair says nothing about.",
        "misconceptionId": "G9-SIMULT:d16-A"
      },
      {
        "text": "Because \\(y\\) and \\(x\\) lie together on a straight line at Q, and the angles on a straight line add up to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. \\(y\\) is to the left of Q and \\(x\\) is below Q, so they share the ray running left along the lower parallel and are the two angles at Q on one side of it. Angles on a straight line add to \\(180\\)°, so \\(y = 180\\)° − \\(133\\)° = \\(47\\)°."
      },
      {
        "text": "Because \\(y\\) and \\(x\\) are vertically opposite angles at Q, and vertically opposite angles are equal",
        "correct": false,
        "feedback": "Chose the vertically opposite reason. The angle vertically opposite \\(x\\) is the one above Q, straight across the crossing. \\(y\\) is beside \\(x\\), not across from it, so the two are supplementary rather than equal.",
        "misconceptionId": "G9-WRONGOP:d16-C"
      },
      {
        "text": "Because the transversal is given as making \\(47\\)° with each of the parallels, which is the size \\(y\\) measures",
        "correct": false,
        "feedback": "Chose a given of \\(47\\)°. The figure gives \\(133\\)° and the two parallels; the \\(47\\)° is not given anywhere and is exactly what step \\((2)\\) is for, so the reason assumes what it is meant to produce.",
        "misconceptionId": "G9-OTHER:d16-D"
      }
    ],
    "backward": "The angles on one side of a straight line at a point adding to \\(180\\)°, from Chapter 11 (Ch11).",
    "forward": "Chapter 15, where each step taken round a circle figure is written with the reason it rests on.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d16-A",
        "description": "Chose Because \\(x\\) and the \\(133\\)° angle are corresponding angles at the parallels, and corresponding angles are equal",
        "rootCause": "Simultaneous Equations Substitution Error — That is the reason step \\((1)\\) already stands on, and it settles \\(x\\); step \\((2)\\) moves from \\(x\\) to the angle beside it, which the corresponding pair says nothing about.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-WRONGOP:d16-C",
        "description": "Chose Because \\(y\\) and \\(x\\) are vertically opposite angles at Q, and vertically opposite angles are equal",
        "rootCause": "Wrong Operation Substituted — The angle vertically opposite \\(x\\) is the one above Q, straight across the crossing.",
        "remediation": "\\(y\\) is beside \\(x\\), not across from it, so the two are supplementary rather than equal."
      },
      {
        "misconceptionId": "G9-OTHER:d16-D",
        "description": "Chose Because the transversal is given as making \\(47\\)° with each of the parallels, which is the size \\(y\\) measures",
        "rootCause": "Not Yet Grouped (Grade 9) — The figure gives \\(133\\)° and the two parallels; the \\(47\\)° is not given anywhere and is exactly what step \\((2)\\) is for, so the reason assumes what it is meant to produce.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "C",
    "question": "No size at all is marked on the figure. The chase towards \\(y\\) has reached this point. \\((1)\\) \\(n = x\\), because \\(x\\) and \\(n\\) are corresponding angles at the parallel lines. \\((2)\\) \\(y = 180\\)° − \\(n\\), because \\(y\\) and \\(n\\) lie together on a straight line at Q. Which one further given would let the chase find \\(y\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370.822 295.15\" width=\"370.822\" height=\"295.15\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x to the left of P; n to the left of Q; y below Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x to the left of P; n to the left of Q; y below Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"90.732\" x2=\"231.6\" y2=\"90.732\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.222\" y1=\"192.132\" x2=\"310.822\" y2=\"192.132\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"249.033\" y1=\"222.865\" x2=\"121.789\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 86.599 L 145.8 90.732 L 139.185 94.866\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 218.408 187.999 L 225.022 192.132 L 218.408 196.266\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 118.5 90.732 A 27.3 27.3 0 0 0 162.608 112.245\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"127.501\" y=\"128.25\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 197.722 192.132 A 27.3 27.3 0 0 0 241.83 213.645\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"206.724\" y=\"229.65\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 241.83 213.645 A 27.3 27.3 0 0 0 252.322 192.132\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"262.623\" y=\"210.471\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "That \\(y\\) is less than \\(60\\)°, which rules sizes out without settling one",
        "correct": false,
        "feedback": "Chose that \\(y\\) is under \\(60\\)°. That narrows the possibilities and settles none of them, since every whole number from \\(1\\)° to \\(59\\)° still fits.",
        "misconceptionId": "G9-NUMSET:d17-A"
      },
      {
        "text": "That \\(n = x\\), which the chase's own first step already supplies",
        "correct": false,
        "feedback": "Chose \\(n = x\\). That is step \\((1)\\) itself, so the chain gains nothing: it still holds relations and no number, and \\(y\\) stays unsettled.",
        "misconceptionId": "G9-OTHER:d17-B"
      },
      {
        "text": "That \\(x = 128\\)°, which the two steps then turn into \\(y = 52\\)°",
        "correct": true,
        "feedback": "Correct. The two steps tie \\(x\\) to \\(n\\) and \\(n\\) to \\(y\\) but fix no size, so one number anywhere in the chain finishes it: with \\(x = 128\\)°, \\(n = 128\\)° and \\(y = 180\\)° − \\(128\\)° = \\(52\\)°."
      },
      {
        "text": "That \\(x = 70\\)° and \\(n = 110\\)°, which the chase's first step rules out",
        "correct": false,
        "feedback": "Chose \\(x = 70\\)° with \\(n = 110\\)°. Step \\((1)\\) makes \\(n\\) equal to \\(x\\), so these two numbers cannot both stand; a given that contradicts the figure cannot complete a chase through it.",
        "misconceptionId": "G9-OTHER:d17-D"
      }
    ],
    "backward": "Deciding what one further given adds to relations already in hand, from Chapter 11 (Ch11).",
    "forward": "Chapter 14, where a quadrilateral needs a stated number of its angles before the others follow.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d17-A",
        "description": "Chose That \\(y\\) is less than \\(60\\)°, which rules sizes out without settling one",
        "rootCause": "Number Set Classification Confused — That narrows the possibilities and settles none of them, since every whole number from \\(1\\)° to \\(59\\)° still fits.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-OTHER:d17-B",
        "description": "Chose That \\(n = x\\), which the chase's own first step already supplies",
        "rootCause": "Not Yet Grouped (Grade 9) — That is step \\((1)\\) itself, so the chain gains nothing: it still holds relations and no number, and \\(y\\) stays unsettled.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d17-D",
        "description": "Chose That \\(x = 70\\)° and \\(n = 110\\)°, which the chase's first step rules out",
        "rootCause": "Not Yet Grouped (Grade 9) — Step \\((1)\\) makes \\(n\\) equal to \\(x\\), so these two numbers cannot both stand; a given that contradicts the figure cannot complete a chase through it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "T",
    "question": "\\(x\\), \\(y\\) and \\(n\\) are whole numbers of degrees, \\(y\\) is obtuse, and \\(y\\) is a multiple of \\(6\\). The chase runs: \\(n = 180\\)° − \\(y\\), because \\(n\\) and \\(y\\) lie on a straight line at P; then \\(x = n\\), because \\(x\\) and \\(n\\) are corresponding angles at the parallels. What is the largest \\(x\\) can be?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 313.153 297.813\" width=\"313.153\" height=\"297.813\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: y above P; n to the left of P; x to the left of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: y above P; n to the left of P; x to the left of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"81.553\" y1=\"98.266\" x2=\"253.153\" y2=\"98.266\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"199.666\" x2=\"231.6\" y2=\"199.666\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.691\" y1=\"237.813\" x2=\"175.462\" y2=\"60.118\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 160.738 94.132 L 167.353 98.266 L 160.738 102.399\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 195.532 L 145.8 199.666 L 139.185 203.799\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 173.029 71.562 A 27.3 27.3 0 0 0 140.053 98.266\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"140.82\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 140.053 98.266 A 27.3 27.3 0 0 0 161.677 124.969\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"134.565\" y=\"124.817\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 118.5 199.666 A 27.3 27.3 0 0 0 140.124 226.369\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"113.011\" y=\"226.217\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(174\\)°, since that is the largest \\(y\\) can be under both conditions",
        "correct": false,
        "feedback": "Chose \\(174\\)°. That is the largest \\(y\\) can be, which is the wrong angle made as big as possible. \\(x\\) and \\(y\\) move in opposite directions here, so the largest \\(x\\) comes from the smallest \\(y\\).",
        "misconceptionId": "G9-WRONGOP:d18-A"
      },
      {
        "text": "\\(89\\)°, since the smallest \\(y\\) can be is \\(91\\)° and \\(x = 180\\)° − \\(y\\)",
        "correct": false,
        "feedback": "Chose \\(89\\)°. Only the obtuse condition was used: \\(91\\)° is the smallest whole number above \\(90\\)°, and it is not a multiple of \\(6\\), so it is not a value \\(y\\) may take.",
        "misconceptionId": "G9-NUMSET:d18-B"
      },
      {
        "text": "\\(90\\)°, since \\(y\\) can be taken as \\(90\\)°, which makes \\(x = 180\\)° − \\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. An obtuse angle is more than \\(90\\)° and never \\(90\\)° itself, so that value is outside what the question allows; the bound is approached and not reached.",
        "misconceptionId": "G9-BOUNDS:d18-C"
      },
      {
        "text": "\\(84\\)°, since the smallest \\(y\\) can be is \\(96\\)° and \\(x = 180\\)° − \\(y\\)",
        "correct": true,
        "feedback": "Correct. The two steps give \\(x = n = 180\\)° − \\(y\\), so \\(x\\) is largest when \\(y\\) is smallest. An obtuse \\(y\\) is more than \\(90\\)°, and the smallest multiple of \\(6\\) above \\(90\\) is \\(96\\), so \\(y = 96\\)° and \\(x = 180\\)° − \\(96\\)° = \\(84\\)°."
      }
    ],
    "backward": "Finding the extreme value a quantity can take under two conditions at once, from Chapter 6, together with locating the smallest multiple of \\(6\\) above a bound, from Chapter 1 (Ch6, Ch1).",
    "forward": "Chapter 14, where the largest an interior angle of a figure can be is settled from its angle total.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d18-A",
        "description": "Chose \\(174\\)°, since that is the largest \\(y\\) can be under both conditions",
        "rootCause": "Wrong Operation Substituted — That is the largest \\(y\\) can be, which is the wrong angle made as big as possible.",
        "remediation": "\\(x\\) and \\(y\\) move in opposite directions here, so the largest \\(x\\) comes from the smallest \\(y\\)."
      },
      {
        "misconceptionId": "G9-NUMSET:d18-B",
        "description": "Chose \\(89\\)°, since the smallest \\(y\\) can be is \\(91\\)° and \\(x = 180\\)° − \\(y\\)",
        "rootCause": "Number Set Classification Confused — Only the obtuse condition was used: \\(91\\)° is the smallest whole number above \\(90\\)°, and it is not a multiple of \\(6\\), so it is not a value \\(y\\) may take.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-BOUNDS:d18-C",
        "description": "Chose \\(90\\)°, since \\(y\\) can be taken as \\(90\\)°, which makes \\(x = 180\\)° − \\(90\\)°",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — An obtuse angle is more than \\(90\\)° and never \\(90\\)° itself, so that value is outside what the question allows; the bound is approached and not reached.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "H",
    "question": "A figure is described: the parallels AB and CD; a line through X on AB and Y on CD, with A and C on one side of it; and Z on CD past Y, away from C. XZ is joined. Angle AXY is \\(104\\)° and angle XZY is \\(95\\)°. Can such a figure be drawn?",
    "options": [
      {
        "text": "No — angle XYZ comes to \\(104\\)°, and a triangle cannot hold that and the \\(95\\)° at Z, two obtuse angles",
        "correct": true,
        "feedback": "Correct. Angle AXY and angle XYC are co-interior, so angle XYC = \\(180\\)° − \\(104\\)° = \\(76\\)° and angle XYD = \\(104\\)°. Z is beyond Y away from C, so angle XYZ = \\(104\\)°. With \\(95\\)° at Z the triangle already has \\(104\\)° + \\(95\\)° = \\(199\\)°, past the \\(180\\)° its three angles total, so no such triangle exists."
      },
      {
        "text": "Yes — angle XYZ = \\(104\\)° and angle XZY = \\(95\\)° leave \\(−9\\)° for angle YXZ, which only means Z lies the other way",
        "correct": false,
        "feedback": "Chose to allow a negative third angle. An angle of a triangle is a size, and no size is below \\(0\\)°, so a working that produces \\(−9\\)° has shown the triangle impossible rather than found its third angle. Moving Z to the other side of Y changes angle XYZ to \\(76\\)° and so describes a different figure from the one given.",
        "misconceptionId": "G9-WRONGQ:d19-B"
      },
      {
        "text": "Yes — the angles \\(76\\)°, \\(104\\)° and \\(95\\)° at Y come to \\(275\\)°, and the \\(360\\)° round Y leaves room for them",
        "correct": false,
        "feedback": "Chose the three angles at Y. Only two of those sit at Y: C, Y and D lie on one straight line, so angle XYC and angle XYZ use the whole \\(180\\)° on that side between them. The \\(95\\)° is at Z, and the full turn at Y has nothing left to make room for.",
        "misconceptionId": "G9-INCOMPLETE:d19-C"
      },
      {
        "text": "No — angle AXY = \\(104\\)° and angle XYC = \\(76\\)° are co-interior, so they would have to be equal, and they are not",
        "correct": false,
        "feedback": "Chose the co-interior pair. That pair is sound: \\(104\\)° and \\(76\\)° add to \\(180\\)°, which is what a co-interior pair at parallel lines does, and so it is equality that would be the surprise. The figure fails later, at the triangle.",
        "misconceptionId": "G9-SIMULT:d19-D"
      }
    ],
    "backward": "The three angles of a triangle adding to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a triangle has to be shown to exist before two copies of it are matched.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d19-B",
        "description": "Chose Yes — angle XYZ = \\(104\\)° and angle XZY = \\(95\\)° leave \\(−9\\)° for angle YXZ, which only means Z lies the other way",
        "rootCause": "Wrong Value Reported — An angle of a triangle is a size, and no size is below \\(0\\)°, so a working that produces \\(−9\\)° has shown the triangle impossible rather than found its third angle.",
        "remediation": "Moving Z to the other side of Y changes angle XYZ to \\(76\\)° and so describes a different figure from the one given."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d19-C",
        "description": "Chose Yes — the angles \\(76\\)°, \\(104\\)° and \\(95\\)° at Y come to \\(275\\)°, and the \\(360\\)° round Y leaves room for them",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Only two of those sit at Y: C, Y and D lie on one straight line, so angle XYC and angle XYZ use the whole \\(180\\)° on that side between them.",
        "remediation": "The \\(95\\)° is at Z, and the full turn at Y has nothing left to make room for."
      },
      {
        "misconceptionId": "G9-SIMULT:d19-D",
        "description": "Chose No — angle AXY = \\(104\\)° and angle XYC = \\(76\\)° are co-interior, so they would have to be equal, and they are not",
        "rootCause": "Simultaneous Equations Substitution Error — That pair is sound: \\(104\\)° and \\(76\\)° add to \\(180\\)°, which is what a co-interior pair at parallel lines does, and so it is equality that would be the surprise.",
        "remediation": "The figure fails later, at the triangle."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "tier": "H",
    "question": "The chase runs: \\(x = 123\\)°, because \\(x\\) and the \\(57\\)° angle lie together on a straight line at Q. Which statement about the figure has the chase established?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 357.45 301.17\" width=\"357.45\" height=\"301.17\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 123° above P; 57° to the right of Q; x above Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 123° above P; 57° to the right of Q; x above Q.</title>\n<line class=\"ray\" x1=\"125.85\" y1=\"107.062\" x2=\"297.45\" y2=\"107.062\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"208.462\" x2=\"231.6\" y2=\"208.462\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"124.559\" y1=\"241.17\" x2=\"232.891\" y2=\"74.354\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 205.035 102.928 L 211.65 107.062 L 205.035 111.195\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 204.328 L 145.8 208.462 L 139.185 212.595\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 226.519 84.166 A 27.3 27.3 0 0 0 184.35 107.062\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"189.084\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">123°</text>\n<path class=\"angle-arc\" d=\"M 173.1 208.462 A 27.3 27.3 0 0 0 160.669 185.566\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"188.213\" y=\"185.434\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">57°</text>\n<path class=\"angle-arc\" d=\"M 160.669 185.566 A 27.3 27.3 0 0 0 118.5 208.462\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"125.829\" y=\"171.68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "That the angle to the left of Q is \\(57\\)°, the same size as the angle already marked at Q",
        "correct": false,
        "feedback": "Chose the angle to the left of Q. It is \\(57\\)°, but the chase never reaches it: getting there needs one more step, from the \\(57\\)° straight across the crossing by a vertically opposite pair, and the chase stops at \\(x\\).",
        "misconceptionId": "G9-SIMULT:d20-A"
      },
      {
        "text": "That \\(x\\) and the \\(123\\)° angle at P are equal, so the corresponding pair at these parallels is equal here",
        "correct": true,
        "feedback": "Correct. The chase makes \\(x = 180\\)° − \\(57\\)° = \\(123\\)°, and the figure marks \\(123\\)° above P. \\(x\\) is above Q and that angle is above P, which are matching positions at the two crossings, so the chase has shown this corresponding pair equal."
      },
      {
        "text": "That the two lines cut by the transversal are parallel, because \\(x\\) equals the \\(123\\)° angle at P",
        "correct": false,
        "feedback": "Chose that the lines are parallel. That reverses the argument. The single arrow on each line gives the parallels, and the chase uses them; going from two equal angles to parallel lines is the converse, and it is not what was done here.",
        "misconceptionId": "G9-REVERSE:d20-C"
      },
      {
        "text": "That Q lies below and to the left of P, which is where the transversal happens to meet the lower parallel",
        "correct": false,
        "feedback": "Chose where Q lies. The drawing does put Q down and to the left of P, and nothing in the chase settles it: a chase about angles establishes sizes and relations, not positions on the page.",
        "misconceptionId": "G9-OTHER:d20-D"
      }
    ],
    "backward": "Naming the corresponding pair at a transversal, from Chapter 11 (Ch11).",
    "forward": "Chapter 15, where what an argument about a circle has established is separated from what its figure merely shows.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d20-A",
        "description": "Chose That the angle to the left of Q is \\(57\\)°, the same size as the angle already marked at Q",
        "rootCause": "Simultaneous Equations Substitution Error — It is \\(57\\)°, but the chase never reaches it: getting there needs one more step, from the \\(57\\)° straight across the crossing by a vertically opposite pair, and the chase stops at \\(x\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-REVERSE:d20-C",
        "description": "Chose That the two lines cut by the transversal are parallel, because \\(x\\) equals the \\(123\\)° angle at P",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — That reverses the argument.",
        "remediation": "The single arrow on each line gives the parallels, and the chase uses them; going from two equal angles to parallel lines is the converse, and it is not what was done here."
      },
      {
        "misconceptionId": "G9-OTHER:d20-D",
        "description": "Chose That Q lies below and to the left of P, which is where the transversal happens to meet the lower parallel",
        "rootCause": "Not Yet Grouped (Grade 9) — The drawing does put Q down and to the left of P, and nothing in the chase settles it: a chase about angles establishes sizes and relations, not positions on the page.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "Both base angles are marked and \\(n\\) lies outside the triangle at A. Each answer orders the two steps and gives a reason for each. Which one can be carried through?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 212.68\" width=\"273.4\" height=\"212.68\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the left-hand base vertex; marked: 78° at B; 56° at C; n outside the triangle on the left. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the left-hand base vertex; marked: 78° at B; 56° at C; n outside the triangle on the left. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.2\" y1=\"152.68\" x2=\"213.4\" y2=\"152.68\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"213.4\" y1=\"152.68\" x2=\"193.7\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"193.7\" y1=\"60\" x2=\"104.2\" y2=\"152.68\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.2\" y1=\"152.68\" x2=\"60\" y2=\"152.68\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 207.724 125.977 A 27.3 27.3 0 0 0 186.1 152.68\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"176.263\" y=\"122.607\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">78°</text>\n<path class=\"angle-arc\" d=\"M 174.736 79.638 A 27.3 27.3 0 0 0 199.376 86.703\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"181.808\" y=\"101.471\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">56°</text>\n<path class=\"angle-arc\" d=\"M 123.164 133.042 A 27.3 27.3 0 0 0 76.9 152.68\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"87.946\" y=\"114.387\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n</svg></div>",
    "options": [
      {
        "text": "Either order will do, since both steps are about the same triangle and neither of them needs the other first",
        "correct": false,
        "feedback": "Chose either order. The second step needs angle BAC, which only the first step supplies, so the two are not interchangeable: taken the other way round, the straight line at A has nothing in it yet to subtract from.",
        "misconceptionId": "G9-ROUND:r1-A"
      },
      {
        "text": "First \\(n = 124\\)°, since \\(n\\) and angle ACB lie on the straight line through the base; then angle BAC = \\(46\\)°, from the three angles of the triangle adding to \\(180\\)°",
        "correct": false,
        "feedback": "Chose to go straight for \\(n\\). The step linking the triangle to \\(n\\) is the angle sum, and skipping it leaves the straight line attached to the wrong angle: \\(n\\) is at A and angle ACB is at C, so those two lie on no straight line together, and \\(180\\)° − \\(56\\)° is not \\(n\\).",
        "misconceptionId": "G9-AREA:r1-B"
      },
      {
        "text": "First angle BAC = \\(46\\)°, since the three angles of the triangle add to \\(180\\)°; then \\(n = 134\\)°, since \\(n\\) and angle BAC lie on the straight line through the base",
        "correct": true,
        "feedback": "Correct. The angle sum gives angle BAC = \\(180\\)° − \\(78\\)° − \\(56\\)° = \\(46\\)°. The base is produced beyond A, so \\(n\\) and angle BAC are the two angles at A on one side of that straight line, giving \\(n = 180\\)° − \\(46\\)° = \\(134\\)°."
      },
      {
        "text": "First angle BAC = \\(46\\)°, since \\(n\\) and angle BAC lie on the straight line through the base; then \\(n = 134\\)°, since the three angles of the triangle add to \\(180\\)°",
        "correct": false,
        "feedback": "Chose the right order with the reasons exchanged. Angle BAC comes from the angle sum and \\(n\\) from the straight line at A. As written, the first step offers a reason about \\(n\\) before \\(n\\) exists, and the second offers the angle sum for an angle outside the triangle.",
        "misconceptionId": "G9-RATE:r1-D"
      }
    ],
    "backward": "The three angles of a triangle adding to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a figure's angles are found in an order its earlier steps make possible.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r1-A",
        "description": "Chose Either order will do, since both steps are about the same triangle and neither of them needs the other first",
        "rootCause": "Rounding or Significant Figures Error — The second step needs angle BAC, which only the first step supplies, so the two are not interchangeable: taken the other way round, the straight line at A has nothing in it yet to subtract from.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-AREA:r1-B",
        "description": "Chose First \\(n = 124\\)°, since \\(n\\) and angle ACB lie on the straight line through the base; then angle BAC = \\(46\\)°, from the three angles of the triangle adding to \\(180\\)°",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The step linking the triangle to \\(n\\) is the angle sum, and skipping it leaves the straight line attached to the wrong angle: \\(n\\) is at A and angle ACB is at C, so those two lie on no straight line together, and \\(180\\)° − \\(56\\)° is not \\(n\\).",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-RATE:r1-D",
        "description": "Chose First angle BAC = \\(46\\)°, since \\(n\\) and angle BAC lie on the straight line through the base; then \\(n = 134\\)°, since the three angles of the triangle add to \\(180\\)°",
        "rootCause": "Rate Misread (Speed, Density, Average) — Angle BAC comes from the angle sum and \\(n\\) from the straight line at A.",
        "remediation": "As written, the first step offers a reason about \\(n\\) before \\(n\\) exists, and the second offers the angle sum for an angle outside the triangle."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "Here is a learner's chase, with the reason for its first line missing. \\((1)\\) \\(y = 180\\)° − \\(121\\)° = \\(59\\)°, because ______. \\((2)\\) The angle to the left of Q is \\(59\\)°, because it and \\(y\\) are corresponding angles at the parallel lines. \\((3)\\) \\(x = 59\\)°, because \\(x\\) and the angle to the left of Q are vertically opposite. Which reason belongs in the gap at step \\((1)\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352.527 301.678\" width=\"352.527\" height=\"301.678\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 121° above P; y to the left of P; x to the right of Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 121° above P; y to the left of P; x to the right of Q.</title>\n<line class=\"ray\" x1=\"120.927\" y1=\"106.848\" x2=\"292.527\" y2=\"106.848\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"208.248\" x2=\"231.6\" y2=\"208.248\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"125.714\" y1=\"241.678\" x2=\"226.814\" y2=\"73.419\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 200.112 102.715 L 206.727 106.848 L 200.112 110.982\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 204.115 L 145.8 208.248 L 139.185 212.382\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 220.788 83.448 A 27.3 27.3 0 0 0 179.427 106.848\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"183.334\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">121°</text>\n<path class=\"angle-arc\" d=\"M 179.427 106.848 A 27.3 27.3 0 0 0 192.667 130.249\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"170.199\" y=\"127.515\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 173.1 208.248 A 27.3 27.3 0 0 0 159.861 184.848\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"182.328\" y=\"187.582\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Because \\(y\\) comes to \\(59\\)°, and \\(59\\)° is the size that angle has in the figure as it is drawn",
        "correct": false,
        "feedback": "Chose the value as its own ground. The figure gives the \\(121\\)° and the two parallels, and \\(59\\)° is what the first line is there to produce, so a reason that offers that \\(59\\)° has argued for nothing.",
        "misconceptionId": "G9-OTHER:r2-A"
      },
      {
        "text": "Because \\(y\\) and the \\(121\\)° angle are vertically opposite at P, and a vertically opposite pair is equal",
        "correct": false,
        "feedback": "Chose the vertically opposite reason. The angle vertically opposite the \\(121\\)° is the one below P, straight across the crossing. \\(y\\) lies beside it and shares a ray with it, so the two are supplementary rather than equal, which is why \\(y\\) is \\(59\\)° and not \\(121\\)°.",
        "misconceptionId": "G9-WRONGOP:r2-B"
      },
      {
        "text": "Because the angles round the point P come to \\(360\\)°, which holds at every crossing in the figure",
        "correct": false,
        "feedback": "Chose the \\(360\\)° at P. That is true, and true at every crossing in the figure, which is why it licenses nothing here: it says what the four angles at P come to together and never what one of a pair of them is.",
        "misconceptionId": "G9-SIMULT:r2-C"
      },
      {
        "text": "Because \\(y\\) and the \\(121\\)° angle share the ray running left from P and together fill one side of the transversal, so they add to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. \\(y\\) is to the left of P and the \\(121\\)° angle is above it, so the two share the ray running left along the upper parallel and lie on one side of the transversal, which is a straight line through P. The angles on one side of a straight line add to \\(180\\)°, so \\(y = 180\\)° − \\(121\\)° = \\(59\\)°."
      }
    ],
    "backward": "The angles on one side of a straight line at a point adding to \\(180\\)°, from Chapter 11 (Ch11).",
    "forward": "Chapter 15, where every step taken round a circle figure is written with the reason it rests on.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r2-A",
        "description": "Chose Because \\(y\\) comes to \\(59\\)°, and \\(59\\)° is the size that angle has in the figure as it is drawn",
        "rootCause": "Not Yet Grouped (Grade 9) — The figure gives the \\(121\\)° and the two parallels, and \\(59\\)° is what the first line is there to produce, so a reason that offers that \\(59\\)° has argued for nothing.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:r2-B",
        "description": "Chose Because \\(y\\) and the \\(121\\)° angle are vertically opposite at P, and a vertically opposite pair is equal",
        "rootCause": "Wrong Operation Substituted — The angle vertically opposite the \\(121\\)° is the one below P, straight across the crossing.",
        "remediation": "\\(y\\) lies beside it and shares a ray with it, so the two are supplementary rather than equal, which is why \\(y\\) is \\(59\\)° and not \\(121\\)°."
      },
      {
        "misconceptionId": "G9-SIMULT:r2-C",
        "description": "Chose Because the angles round the point P come to \\(360\\)°, which holds at every crossing in the figure",
        "rootCause": "Simultaneous Equations Substitution Error — That is true, and true at every crossing in the figure, which is why it licenses nothing here: it says what the four angles at P come to together and never what one of a pair of them is.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "AB and CD are said to be parallel. A straight line meets AB at X and CD at Y, with A and C on the same side of it. Angle AXY = \\(114\\)° and angle XYC = \\(74\\)°. A chase then gives angle XYD = \\(106\\)°. Can the figure exist as described?",
    "options": [
      {
        "text": "No — angle AXY and angle XYC are co-interior, so for parallel lines they would add to \\(180\\)°, not to \\(188\\)°",
        "correct": true,
        "feedback": "Correct. A and C are on the same side of XY, and both angles lie between the two lines, so angle AXY and angle XYC are co-interior. At parallel lines such a pair adds to \\(180\\)°; here \\(114\\)° + \\(74\\)° = \\(188\\)°, so AB and CD are not parallel and the figure cannot be as described."
      },
      {
        "text": "Yes — the two lines simply lean a little towards each other, which the \\(114\\)° and the \\(74\\)° allow",
        "correct": false,
        "feedback": "Chose to let the lines lean. Two lines that lean towards each other meet when produced far enough, so they are not parallel: \\(188\\)° is \\(8\\)° more than the pair may come to, and that \\(8\\)° is exactly the lean. The description says parallel, and these two angles deny it.",
        "misconceptionId": "G9-SIMULT:r3-B"
      },
      {
        "text": "Yes — at Y the angles \\(74\\)°, \\(106\\)° and \\(114\\)° come to \\(294\\)°, and the \\(360\\)° round a point leaves room for them all",
        "correct": false,
        "feedback": "Chose the three angles at Y. Only two of them are at Y, and C, Y and D lie on one straight line, so angle XYC and angle XYD take the whole \\(180\\)° on that side between them: \\(74\\)° + \\(106\\)° fills it. The \\(114\\)° is at X.",
        "misconceptionId": "G9-INCOMPLETE:r3-C"
      },
      {
        "text": "No — the figure fails because XY would have to be shorter than the gap between AB and CD",
        "correct": false,
        "feedback": "Chose a reason about lengths. The transversal may be any length and the two lines any distance apart without a single angle in the figure altering, so no length settles whether this figure can exist.",
        "misconceptionId": "G9-INCOMPLETE:r3-D"
      }
    ],
    "backward": "The co-interior pair at a transversal and what parallel lines make it come to, from Chapter 11 (Ch11).",
    "forward": "Chapter 13, where a figure has to be shown consistent before anything is constructed on it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r3-B",
        "description": "Chose Yes — the two lines simply lean a little towards each other, which the \\(114\\)° and the \\(74\\)° allow",
        "rootCause": "Simultaneous Equations Substitution Error — Two lines that lean towards each other meet when produced far enough, so they are not parallel: \\(188\\)° is \\(8\\)° more than the pair may come to, and that \\(8\\)° is exactly the lean.",
        "remediation": "The description says parallel, and these two angles deny it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r3-C",
        "description": "Chose Yes — at Y the angles \\(74\\)°, \\(106\\)° and \\(114\\)° come to \\(294\\)°, and the \\(360\\)° round a point leaves room for them all",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Only two of them are at Y, and C, Y and D lie on one straight line, so angle XYC and angle XYD take the whole \\(180\\)° on that side between them: \\(74\\)° + \\(106\\)° fills it.",
        "remediation": "The \\(114\\)° is at X."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r3-D",
        "description": "Chose No — the figure fails because XY would have to be shorter than the gap between AB and CD",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The transversal may be any length and the two lines any distance apart without a single angle in the figure altering, so no length settles whether this figure can exist.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "The chase runs: \\(y = 103\\)°, because \\(y\\) and the \\(103\\)° angle are corresponding angles at the parallels; then \\(x = 77\\)°, because \\(x\\) and \\(y\\) are a linear pair at Q. Which statement has the chase established?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 315.01 303.443\" width=\"315.01\" height=\"303.443\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 103° to the right of P; y to the right of Q; x above Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 103° to the right of P; y to the right of Q; x above Q.</title>\n<line class=\"ray\" x1=\"60\" y1=\"104.043\" x2=\"231.6\" y2=\"104.043\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"83.41\" y1=\"205.443\" x2=\"255.01\" y2=\"205.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"177.983\" y1=\"243.443\" x2=\"137.027\" y2=\"66.043\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 99.91 L 145.8 104.043 L 139.185 108.176\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 162.595 201.31 L 169.21 205.443 L 162.595 209.576\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 173.1 104.043 A 27.3 27.3 0 0 0 139.659 77.443\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"176.458\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">103°</text>\n<path class=\"angle-arc\" d=\"M 196.51 205.443 A 27.3 27.3 0 0 0 163.069 178.843\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"195.451\" y=\"172.454\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 163.069 178.843 A 27.3 27.3 0 0 0 141.91 205.443\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"136.196\" y=\"179.182\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "That the angle to the left of P and the angle below Q add to \\(180\\)° as well",
        "correct": false,
        "feedback": "Chose a different pair. Those two angles do add to \\(180\\)°, and the chase never visits either of them: it works from the angle to the right of P to \\(y\\) and then to \\(x\\), so a conclusion about the angles on the other side of the figure is one it has not reached.",
        "misconceptionId": "G9-REARRANGE:r4-A"
      },
      {
        "text": "That \\(x\\) and the \\(103\\)° angle at P add to \\(180\\)°, since the chase puts \\(x\\) at \\(77\\)°",
        "correct": true,
        "feedback": "Correct. The chase gives \\(y = 103\\)° and then \\(x = 180\\)° − \\(103\\)° = \\(77\\)°, and \\(77\\)° + \\(103\\)° = \\(180\\)°, so \\(x\\) and the marked angle at P are shown supplementary."
      },
      {
        "text": "That the angle to the right of P measures \\(103\\)°, which the chase uses throughout",
        "correct": false,
        "feedback": "Chose the marked \\(103\\)°. That is the figure's given, which the chase starts from rather than establishes; a chase settles the sizes it derives, and this one was handed over.",
        "misconceptionId": "G9-WRONGQ:r4-C"
      },
      {
        "text": "That the two lines cut by the transversal are parallel, because \\(y\\) equals the \\(103\\)° angle at P",
        "correct": false,
        "feedback": "Chose that the lines are parallel. That turns the argument round. The arrow on each line gives the parallels, and the chase leans on them to make \\(y\\) equal the \\(103\\)°; arguing from the equal angles back to parallel lines is the converse.",
        "misconceptionId": "G9-ROUND:r4-D"
      }
    ],
    "backward": "Naming the corresponding pair at a transversal, from Chapter 11 (Ch11).",
    "forward": "Chapter 15, where what an argument about a circle establishes is separated from what its figure merely shows.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:r4-A",
        "description": "Chose That the angle to the left of P and the angle below Q add to \\(180\\)° as well",
        "rootCause": "Inverse Operations Applied in Wrong Order — Those two angles do add to \\(180\\)°, and the chase never visits either of them: it works from the angle to the right of P to \\(y\\) and then to \\(x\\), so a conclusion about the angles on the other side of the figure is one it has not reached.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-WRONGQ:r4-C",
        "description": "Chose That the angle to the right of P measures \\(103\\)°, which the chase uses throughout",
        "rootCause": "Wrong Value Reported — That is the figure's given, which the chase starts from rather than establishes; a chase settles the sizes it derives, and this one was handed over.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-ROUND:r4-D",
        "description": "Chose That the two lines cut by the transversal are parallel, because \\(y\\) equals the \\(103\\)° angle at P",
        "rootCause": "Rounding or Significant Figures Error — That turns the argument round.",
        "remediation": "The arrow on each line gives the parallels, and the chase leans on them to make \\(y\\) equal the \\(103\\)°; arguing from the equal angles back to parallel lines is the converse."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "The sketch shows what a co-interior pair is: \\(72\\)° below P and \\(108\\)° to the right of Q, one at each crossing, both between the two lines, both to the right of the crossing line. Sam says: \"If a line crosses two lines so that a co-interior pair is equal, then the two lines are parallel.\" Which case shows his claim fails?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324.547 295.582\" width=\"324.547\" height=\"295.582\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 72° below P; 108° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 72° below P; 108° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"97.091\" x2=\"231.6\" y2=\"97.091\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"92.947\" y1=\"198.491\" x2=\"264.547\" y2=\"198.491\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"190.799\" y1=\"235.582\" x2=\"133.748\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 154.236 123.055 A 27.3 27.3 0 0 0 173.1 97.091\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"184.608\" y=\"125.287\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">72°</text>\n<path class=\"angle-arc\" d=\"M 206.047 198.491 A 27.3 27.3 0 0 0 170.311 172.527\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"207.431\" y=\"159.011\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">108°</text>\n</svg></div>",
    "options": [
      {
        "text": "Two lines taken as one and the same line, crossed by a third, so that the two angles called co-interior are one angle",
        "correct": false,
        "feedback": "Chose a figure outside the class. One line is not two lines: Sam's claim is about a line crossing two lines, and a figure the claim does not speak of says nothing about it.",
        "misconceptionId": "G9-OTHER:r5-A"
      },
      {
        "text": "Two lines crossed by a third, with the co-interior pair marked equal and no size given",
        "correct": false,
        "feedback": "Chose a case that cannot be judged. An equal co-interior pair of \\(90\\)° each gives parallel lines and an equal pair of \\(70\\)° each does not, so without a size this figure settles nothing either way.",
        "misconceptionId": "G9-SIMULT:r5-B"
      },
      {
        "text": "Two lines that meet, crossed by a third, with the co-interior pair both \\(70\\)°",
        "correct": true,
        "feedback": "Correct. The pair is equal, so Sam's condition holds; and \\(70\\)° + \\(70\\)° = \\(140\\)°, less than two right angles, so by the parallel postulate the two lines meet on that side. The condition is satisfied and the conclusion fails, which is what breaking a claim takes."
      },
      {
        "text": "Two lines that do not meet, crossed by a third, with the co-interior pair both \\(90\\)°",
        "correct": false,
        "feedback": "Chose a case where the claim holds. \\(90\\)° and \\(90\\)° total \\(180\\)°, so these lines really are parallel. Only an equal co-interior pair that does not total \\(180\\)° can break the claim.",
        "misconceptionId": "G9-SIMULT:r5-D"
      }
    ],
    "backward": "Testing a stated rule against a case inside its class, and the parallel postulate, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r5-A",
        "description": "Chose Two lines taken as one and the same line, crossed by a third, so that the two angles called co-interior are one angle",
        "rootCause": "Not Yet Grouped (Grade 9) — One line is not two lines: Sam's claim is about a line crossing two lines, and a figure the claim does not speak of says nothing about it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-B",
        "description": "Chose Two lines crossed by a third, with the co-interior pair marked equal and no size given",
        "rootCause": "Simultaneous Equations Substitution Error — An equal co-interior pair of \\(90\\)° each gives parallel lines and an equal pair of \\(70\\)° each does not, so without a size this figure settles nothing either way.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-D",
        "description": "Chose Two lines that do not meet, crossed by a third, with the co-interior pair both \\(90\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — \\(90\\)° and \\(90\\)° total \\(180\\)°, so these lines really are parallel.",
        "remediation": "Only an equal co-interior pair that does not total \\(180\\)° can break the claim."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "\\(x\\) is the angle below P and \\(66\\)° the angle to the right of Q, both between the lines and on the right of the crossing line. Nothing else is given. Which lone extra fact, possible in this figure and carrying nothing the conclusion leaves unused, puts the lines parallel?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336.746 292.657\" width=\"336.746\" height=\"292.657\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 66° to the right of Q; x below P. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 66° to the right of Q; x below P. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"105.146\" y1=\"95.628\" x2=\"276.746\" y2=\"95.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"197.028\" x2=\"231.6\" y2=\"197.028\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.937\" y1=\"232.657\" x2=\"206.809\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 173.1 197.028 A 27.3 27.3 0 0 0 156.904 172.088\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"186.152\" y=\"170.823\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">66°</text>\n<path class=\"angle-arc\" d=\"M 179.842 120.568 A 27.3 27.3 0 0 0 218.246 95.628\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"213.83\" y=\"130.867\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "that the two angles below the upper line at P total \\(180\\)°",
        "correct": false,
        "feedback": "Chose a given the sketch already carries. The two angles below the upper line at P lie together along that line, so they total \\(180\\)° whatever \\(x\\) comes to, and the lines are left exactly as they were.",
        "misconceptionId": "G9-OTHER:r6-A"
      },
      {
        "text": "\\(x = 114\\)°, together with the angle left of P being \\(66\\)°",
        "correct": false,
        "feedback": "Chose a given with a second half that follows from the first. Once \\(x\\) is \\(114\\)°, the angle to the left of P is \\(180\\)° − \\(114\\)° = \\(66\\)° by the straight line at P, so naming it adds nothing the conclusion uses.",
        "misconceptionId": "G9-WRONGOP:r6-B"
      },
      {
        "text": "\\(x = 66\\)°, which fixes \\(x\\) at the size of the marked angle",
        "correct": false,
        "feedback": "Chose a given that fixes the angle without delivering the parallelism. With \\(x = 66\\)° the co-interior pair totals \\(132\\)°, short of two right angles, so the two lines meet on that side.",
        "misconceptionId": "G9-SIMULT:r6-C"
      },
      {
        "text": "\\(x = 114\\)°, which with the \\(66\\)° totals two right angles",
        "correct": true,
        "feedback": "Correct. \\(x\\) and the \\(66\\)° are co-interior, and a co-interior pair makes two lines parallel by totalling two right angles: \\(114\\)° + \\(66\\)° = \\(180\\)°. One value is all that is needed, since the \\(66\\)° has already been given."
      }
    ],
    "backward": "The co-interior converse, and judging whether a further given is needed at all, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r6-A",
        "description": "Chose that the two angles below the upper line at P total \\(180\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The two angles below the upper line at P lie together along that line, so they total \\(180\\)° whatever \\(x\\) comes to, and the lines are left exactly as they were.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-B",
        "description": "Chose \\(x = 114\\)°, together with the angle left of P being \\(66\\)°",
        "rootCause": "Wrong Operation Substituted — Once \\(x\\) is \\(114\\)°, the angle to the left of P is \\(180\\)° − \\(114\\)° = \\(66\\)° by the straight line at P, so naming it adds nothing the conclusion uses.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIMULT:r6-C",
        "description": "Chose \\(x = 66\\)°, which fixes \\(x\\) at the size of the marked angle",
        "rootCause": "Simultaneous Equations Substitution Error — With \\(x = 66\\)° the co-interior pair totals \\(132\\)°, short of two right angles, so the two lines meet on that side.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "Two steps of a chase are written out, and the second has lost its reason. Step 1: \\(y = 44\\)°, by vertically opposite angles at Q. Step 2: \\(x = 44\\)°, reason missing. Which relation belongs in the gap?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 396.603 275.583\" width=\"396.603\" height=\"275.583\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 44° below Q; y above Q; x below P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 44° below Q; y above Q; x below P.</title>\n<line class=\"ray\" x1=\"60\" y1=\"87.092\" x2=\"231.6\" y2=\"87.092\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"165.003\" y1=\"188.492\" x2=\"336.603\" y2=\"188.492\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"278.857\" y1=\"215.583\" x2=\"117.746\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 82.958 L 145.8 87.092 L 139.185 91.225\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 244.188 184.358 L 250.803 188.492 L 244.188 192.625\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 270.441 207.456 A 27.3 27.3 0 0 0 278.103 188.492\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"295.605\" y=\"206.593\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">44°</text>\n<path class=\"angle-arc\" d=\"M 231.165 169.528 A 27.3 27.3 0 0 0 223.503 188.492\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"212.19\" y=\"172.891\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 165.438 106.056 A 27.3 27.3 0 0 0 173.1 87.092\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"184.413\" y=\"102.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Alternate angles are equal: \\(y\\) and \\(x\\) lie between the parallels, on opposite sides of the transversal, so \\(x\\) takes the size of \\(y\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) is above Q and \\(x\\) is below P, so both of them lie between the two parallels, and the transversal has \\(y\\) on one side of it and \\(x\\) on the other: they are an alternate pair, so \\(x = y = 44\\)°."
      },
      {
        "text": "The two parallels stay the same distance apart all along, which is true of this figure and settles \\(x\\)",
        "correct": false,
        "feedback": "Chose the two parallels staying the same distance apart. That holds of any pair of parallel lines and it names no pair of angles at all, so it can hand \\(x\\) no size; what settles \\(x\\) is where it lies in relation to \\(y\\) and to the transversal.",
        "misconceptionId": "G9-SIMULT:r7-B"
      },
      {
        "text": "A transversal cuts two or more lines at different points, and that definition is what makes \\(y\\) and \\(x\\) equal",
        "correct": false,
        "feedback": "Chose the definition of a transversal. The definition picks out which of the three lines is the transversal and says nothing about sizes; what makes \\(y\\) and \\(x\\) equal is their lying between the parallels on opposite sides of it.",
        "misconceptionId": "G9-WRONGOP:r7-C"
      },
      {
        "text": "Alternate angles are equal: \\(y\\) and \\(x\\) lie on the same side of the transversal, with one of them at each of the two crossings, so the pair comes to \\(180\\)°",
        "correct": false,
        "feedback": "Chose alternate angles, with \\(y\\) and \\(x\\) on the same side of the transversal. The name fits this pair and the ground does not: a pair between the parallels on one side of the transversal is co-interior and adds to \\(180\\)°, which would leave \\(x\\) at \\(136\\)°.",
        "misconceptionId": "G9-SIMULT:r7-D"
      }
    ],
    "backward": "Naming the relation each line of a chase rests on, from Chapter 11 (Ch11), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where the opposite angles of a cyclic quadrilateral are added.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r7-B",
        "description": "Chose The two parallels stay the same distance apart all along, which is true of this figure and settles \\(x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — That holds of any pair of parallel lines and it names no pair of angles at all, so it can hand \\(x\\) no size; what settles \\(x\\) is where it lies in relation to \\(y\\) and to the transversal.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-WRONGOP:r7-C",
        "description": "Chose A transversal cuts two or more lines at different points, and that definition is what makes \\(y\\) and \\(x\\) equal",
        "rootCause": "Wrong Operation Substituted — The definition picks out which of the three lines is the transversal and says nothing about sizes; what makes \\(y\\) and \\(x\\) equal is their lying between the parallels on opposite sides of it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIMULT:r7-D",
        "description": "Chose Alternate angles are equal: \\(y\\) and \\(x\\) lie on the same side of the transversal, with one of them at each of the two crossings, so the pair comes to \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — With \\(y\\) and \\(x\\) on the same side of the transversal.",
        "remediation": "The name fits this pair and the ground does not: a pair between the parallels on one side of the transversal is co-interior and adds to \\(180\\)°, which would leave \\(x\\) at \\(136\\)°."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "Of the eight angles at P and at Q, one is marked \\(x\\), to the left of P. How many of the remaining seven also measure \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 441.932 265.017\" width=\"441.932\" height=\"265.017\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x to the left of P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x to the left of P.</title>\n<line class=\"ray\" x1=\"60\" y1=\"81.809\" x2=\"231.6\" y2=\"81.809\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"210.332\" y1=\"183.209\" x2=\"381.932\" y2=\"183.209\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"328.464\" y1=\"205.017\" x2=\"113.468\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 77.675 L 145.8 81.809 L 139.185 85.942\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 289.517 179.075 L 296.132 183.209 L 289.517 187.342\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 118.5 81.809 A 27.3 27.3 0 0 0 168.433 97.074\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"133.637\" y=\"121.591\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Four — the angle to the right of P, the two matching angles at Q, and \\(x\\) itself, since \\(x\\) is one of the eight angles the two crossings hold",
        "correct": false,
        "feedback": "Chose four, with \\(x\\) counted among them. The seven to be counted are the ones remaining once \\(x\\) is set aside, so \\(x\\) is not one of them; the three angles named beside it are the equal ones.",
        "misconceptionId": "G9-COUNT:r8-A"
      },
      {
        "text": "Three — the angle to the right of P, facing \\(x\\); the angle to the left of Q, corresponding to \\(x\\); and the angle to the right of Q, alternate to \\(x\\)",
        "correct": true,
        "feedback": "Correct. The angle to the right of P faces \\(x\\) across the crossing at P, the angle to the left of Q stands in the matching position at the second crossing, and the angle to the right of Q is alternate to \\(x\\), so three of the seven equal \\(x\\); the other four each make a straight line with \\(x\\) and come to \\(180\\)° − \\(x\\)."
      },
      {
        "text": "One — the angle to the left of Q, the corresponding angle, which is the single relation the arrows on the parallels supply between the crossings",
        "correct": false,
        "feedback": "Chose one, the corresponding angle to the left of Q. The arrows do supply that pair, and two further angles match \\(x\\): the one facing it at P and the one alternate to it at Q.",
        "misconceptionId": "G9-SIMULT:r8-C"
      },
      {
        "text": "Seven — each of the others, since the transversal crosses the two parallels at one and the same slant, so none of them is left at \\(180\\)° − \\(x\\)",
        "correct": false,
        "feedback": "Chose seven, each of the others. The slant is the same at both parallels, and what it produces at each crossing is two sizes: four angles equal to \\(x\\) and four equal to \\(180\\)° − \\(x\\).",
        "misconceptionId": "G9-OTHER:r8-D"
      }
    ],
    "backward": "Counting the angles a transversal repeats at its two crossings, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a quadrilateral is sorted by the properties of its sides.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:r8-A",
        "description": "Chose Four — the angle to the right of P, the two matching angles at Q, and \\(x\\) itself, since \\(x\\) is one of the eight angles the two crossings hold",
        "rootCause": "Counting Off-By-One — With \\(x\\) counted among them.",
        "remediation": "The seven to be counted are the ones remaining once \\(x\\) is set aside, so \\(x\\) is not one of them; the three angles named beside it are the equal ones."
      },
      {
        "misconceptionId": "G9-SIMULT:r8-C",
        "description": "Chose One — the angle to the left of Q, the corresponding angle, which is the single relation the arrows on the parallels supply between the crossings",
        "rootCause": "Simultaneous Equations Substitution Error — The corresponding angle to the left of Q.",
        "remediation": "The arrows do supply that pair, and two further angles match \\(x\\): the one facing it at P and the one alternate to it at Q."
      },
      {
        "misconceptionId": "G9-OTHER:r8-D",
        "description": "Chose Seven — each of the others, since the transversal crosses the two parallels at one and the same slant, so none of them is left at \\(180\\)° − \\(x\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Each of the others.",
        "remediation": "The slant is the same at both parallels, and what it produces at each crossing is two sizes: four angles equal to \\(x\\) and four equal to \\(180\\)° − \\(x\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "A student sets out a chase. Given: the angle right of the crossing is \\(125\\)°. Step 1: \\(y = 125\\)°, because vertically opposite angles are equal. Step 2: \\(x = 125\\)°, because \\(x\\) and the \\(125\\)° angle are a corresponding pair. Which line of the chase first does not follow?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 252.047\" width=\"281.2\" height=\"252.047\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the left; marked: 125° to the right of the crossing; x above the crossing; y to the left of the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the left; marked: 125° to the right of the crossing; x above the crossing; y to the left of the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"126.024\" x2=\"221.2\" y2=\"126.024\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"186.83\" y1=\"192.047\" x2=\"94.37\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 126.024 A 27.3 27.3 0 0 0 124.941 103.661\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"162.337\" y=\"84.268\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">125°</text>\n<path class=\"angle-arc\" d=\"M 124.941 103.661 A 27.3 27.3 0 0 0 113.3 126.024\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"103.438\" y=\"106.678\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 113.3 126.024 A 27.3 27.3 0 0 0 156.259 148.387\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"121.294\" y=\"163.11\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "given: it does not follow, because a crossing cannot fix one of its angles at \\(125\\)° unless the slope of the second line is stated",
        "correct": false,
        "feedback": "Chose the given. A given is what the question supplies, not something to be derived, so it cannot fail to follow; and the \\(125\\)° is what fixes the slope here rather than the other way about.",
        "misconceptionId": "G9-WRONGQ:r9-A"
      },
      {
        "text": "step-\\(1\\): it does not follow, because the angle left of the crossing is never used again anywhere later in the chase",
        "correct": false,
        "feedback": "Chose step \\(1\\). Step 1 is sound: \\(y\\) and the \\(125\\)° angle are vertically opposite, so \\(y = 125\\)°. Being of no further use makes a step unnecessary, which is untidy but not a failure to follow.",
        "misconceptionId": "G9-WRONGOP:r9-B"
      },
      {
        "text": "step-\\(2\\): \\(x\\) and the \\(125\\)° angle lie side by side along one line, so \\(x = 55\\)°; and a corresponding pair wants one angle at each of two crossings",
        "correct": true,
        "feedback": "Correct. \\(x\\) and the \\(125\\)° angle share an arm and their outer arms make one straight line, so they add to \\(180\\)° and \\(x = 55\\)°. The reason cited needs one angle at each of two crossings made by a third line, which this figure has not got."
      },
      {
        "text": "step-\\(2\\): the value \\(125\\)° is right, and all that is wrong is the name of the reason, which should be angles at a point",
        "correct": false,
        "feedback": "Chose step \\(2\\) with the wrong complaint. The \\(125\\)° is not right: \\(x\\) is \\(55\\)°. And the angles at a point give the \\(360\\)° total of all four angles, which does not by itself fix \\(x\\).",
        "misconceptionId": "G9-STEP:r9-D"
      }
    ],
    "backward": "Telling a given apart from a step that has to be justified, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r9-A",
        "description": "Chose given: it does not follow, because a crossing cannot fix one of its angles at \\(125\\)° unless the slope of the second line is stated",
        "rootCause": "Wrong Value Reported — A given is what the question supplies, not something to be derived, so it cannot fail to follow; and the \\(125\\)° is what fixes the slope here rather than the other way about.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-B",
        "description": "Chose step-\\(1\\): it does not follow, because the angle left of the crossing is never used again anywhere later in the chase",
        "rootCause": "Wrong Operation Substituted — Step 1 is sound: \\(y\\) and the \\(125\\)° angle are vertically opposite, so \\(y = 125\\)°.",
        "remediation": "Being of no further use makes a step unnecessary, which is untidy but not a failure to follow."
      },
      {
        "misconceptionId": "G9-STEP:r9-D",
        "description": "Chose step-\\(2\\): the value \\(125\\)° is right, and all that is wrong is the name of the reason, which should be angles at a point",
        "rootCause": "Error Location Misidentified — The \\(125\\)° is not right: \\(x\\) is \\(55\\)°.",
        "remediation": "And the angles at a point give the \\(360\\)° total of all four angles, which does not by itself fix \\(x\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "A triangle has whole-number angles in degrees, and its obtuse angle, the one above \\(90\\)°, is a multiple of \\(12\\). Add the other two angles together. How big can their total be?",
    "options": [
      {
        "text": "\\(12\\)°",
        "correct": false,
        "feedback": "Chose \\(12\\)°. This is the smallest the two can come to, not the largest: the obtuse angle may be as big as \\(168\\)°, the largest multiple of \\(12\\) below \\(180\\)°, and that leaves \\(12\\)° for the pair. The largest total for the pair goes with the smallest obtuse angle instead.",
        "misconceptionId": "G9-SIMULT:r10-A"
      },
      {
        "text": "\\(42\\)°",
        "correct": false,
        "feedback": "Chose \\(42\\)°. The other two were taken to be equal and one of them reported on its own: with \\(84\\)° to share between them, each would be \\(42\\)°. The question asks what the two come to together, and nothing in it makes them equal.",
        "misconceptionId": "G9-RATIO:r10-B"
      },
      {
        "text": "\\(264\\)°",
        "correct": false,
        "feedback": "Chose \\(264\\)°. The three angles were taken to come to \\(360\\)°, which leaves \\(360 − 96 = 264\\)° once the smallest obtuse multiple of \\(12\\) is used. The angles of a triangle come to \\(180\\)°, a straight angle rather than a full turn.",
        "misconceptionId": "G9-WRONGQ:r10-C"
      },
      {
        "text": "\\(84\\)°",
        "correct": true,
        "feedback": "Correct. A multiple of \\(12\\) above \\(90\\) is at least \\(96\\), so the other two come to at most \\(180 − 96 = 84\\)° between them, and the triangle \\(96\\)°, \\(42\\)°, \\(42\\)° reaches that total."
      }
    ],
    "backward": "Using an inequality to fix a largest value, from Chapter 6 (Ch6), together with multiples of a given number, from Chapter 1 (Ch1).",
    "forward": "Chapter 14, where the angles of a four-sided figure are totalled instead.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r10-A",
        "description": "Chose \\(12\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — This is the smallest the two can come to, not the largest: the obtuse angle may be as big as \\(168\\)°, the largest multiple of \\(12\\) below \\(180\\)°, and that leaves \\(12\\)° for the pair.",
        "remediation": "The largest total for the pair goes with the smallest obtuse angle instead."
      },
      {
        "misconceptionId": "G9-RATIO:r10-B",
        "description": "Chose \\(42\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — The other two were taken to be equal and one of them reported on its own: with \\(84\\)° to share between them, each would be \\(42\\)°.",
        "remediation": "The question asks what the two come to together, and nothing in it makes them equal."
      },
      {
        "misconceptionId": "G9-WRONGQ:r10-C",
        "description": "Chose \\(264\\)°",
        "rootCause": "Wrong Value Reported — The three angles were taken to come to \\(360\\)°, which leaves \\(360 − 96 = 264\\)° once the smallest obtuse multiple of \\(12\\) is used.",
        "remediation": "The angles of a triangle come to \\(180\\)°, a straight angle rather than a full turn."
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
  title: "Lines and Angles — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 35-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every lines and angles cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Same demand as the last level, new questions, and a clock: the first 16 questions are timed together, with 35 minutes for all of them, and the rest are untimed. Nothing here needs a longer chain of reasoning than you have already done. Every question here takes two to four steps. Read every option to the end: two or three options often share a verdict and differ only in the reason offered for it, and only one of those reasons holds.</p>",
  timedSeconds: 2100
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
