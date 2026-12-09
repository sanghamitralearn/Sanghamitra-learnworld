// Lines and Angles — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-lines-angles-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch12LinesAnglesL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-12-lines-angles";
const CHAPTER_NAME = "Lines and Angles";
const LEVEL = 3;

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
    "question": "In triangle ABC the side BC is produced beyond C to D. Angle ACD = \\(139\\)°. What is angle ACB?",
    "options": [
      {
        "text": "\\(41\\)°, since angle ACB and angle ACD together make up the straight line BCD and so add to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. B, C and D lie on one straight line, so angle ACB and angle ACD are the two angles on one side of it at C and add to \\(180\\)°. That gives angle ACB = \\(180\\)° − \\(139\\)° = \\(41\\)°."
      },
      {
        "text": "\\(139\\)°, since angle ACB and angle ACD are made by the same two lines meeting at C",
        "correct": false,
        "feedback": "Chose \\(139\\)°. Equal angles at C would need two pairs of lines crossing there, and only one line is produced: CB and CD run opposite ways along the same straight line, which makes the two angles supplementary rather than equal.",
        "misconceptionId": "G9-WRONGQ:w1-B"
      },
      {
        "text": "\\(221\\)°, since the angles round the point C come to \\(360\\)°, and \\(360\\)° − \\(139\\)° is \\(221\\)°",
        "correct": false,
        "feedback": "Chose \\(221\\)°. The full turn at C is shared among the angles on both sides of BCD, so \\(360\\)° − \\(139\\)° leaves everything on the other side of the line as well, not the single angle asked for.",
        "misconceptionId": "G9-REARRANGE:w1-C"
      },
      {
        "text": "\\(49\\)°, since angle ACB is what is left at C once \\(90\\)° is taken from the \\(139\\)°, as though the two made a right angle",
        "correct": false,
        "feedback": "Chose \\(49\\)°. The \\(139\\)° was taken from \\(90\\)° rather than from \\(180\\)°. B, C and D lie on one straight line, and the two angles at C on one side of a straight line add to \\(180\\)°, not to a single right angle.",
        "misconceptionId": "G9-WRONGQ:w1-D"
      }
    ],
    "retryHint": "Decide which two angles at C together make up the straight line BCD.",
    "backward": "The angles on one side of a straight line at a point adding to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where two triangles are matched part by part and every pair of equal parts has to be named before it is used.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w1-B",
        "description": "Chose \\(139\\)°, since angle ACB and angle ACD are made by the same two lines meeting at C",
        "rootCause": "Wrong Value Reported — Equal angles at C would need two pairs of lines crossing there, and only one line is produced: CB and CD run opposite ways along the same straight line, which makes the two angles supplementary rather than equal.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-REARRANGE:w1-C",
        "description": "Chose \\(221\\)°, since the angles round the point C come to \\(360\\)°, and \\(360\\)° − \\(139\\)° is \\(221\\)°",
        "rootCause": "Inverse Operations Applied in Wrong Order — The full turn at C is shared among the angles on both sides of BCD, so \\(360\\)° − \\(139\\)° leaves everything on the other side of the line as well, not the single angle asked for.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-WRONGQ:w1-D",
        "description": "Chose \\(49\\)°, since angle ACB is what is left at C once \\(90\\)° is taken from the \\(139\\)°, as though the two made a right angle",
        "rootCause": "Wrong Value Reported — The \\(139\\)° was taken from \\(90\\)° rather than from \\(180\\)°.",
        "remediation": "B, C and D lie on one straight line, and the two angles at C on one side of a straight line add to \\(180\\)°, not to a single right angle."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Both sides of \\(5(n − 8) = 3n + 26\\) take the same value for exactly one \\(n\\). Which \\(n\\) is it?",
    "options": [
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). The bracket was expanded as \\(5n − 8\\) rather than \\(5n − 40\\), which gives \\(2n = 34\\). The \\(5\\) multiplies both the \\(n\\) and the \\(8\\) inside the bracket.",
        "misconceptionId": "G9-WRONGQ:w2-A"
      },
      {
        "text": "\\(33\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\(5n − 40 = 3n + 26\\); taking \\(3n\\) from both sides gives \\(2n − 40 = 26\\), and adding \\(40\\) gives \\(2n = 66\\), so \\(n = 33\\). Checking, \\(5 × 25 = 125\\) and \\(3 × 33 + 26 = 125\\)."
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). The working reached \\(2n = 66\\) correctly and then stopped, reporting \\(2n\\) in place of \\(n\\). One more division by \\(2\\) is needed.",
        "misconceptionId": "G9-OTHER:w2-C"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). The two constants were put together as \\(56\\) once the gathering reached \\(2n − 40 = 26\\), but \\(26 + 40\\) is \\(66\\), so \\(2n = 66\\) and \\(n = 33\\) rather than \\(28\\).",
        "misconceptionId": "G9-WRONGQ:w2-D"
      }
    ],
    "retryHint": "Expand the bracket in full, gather the \\(n\\) terms on one side, and check your value in both halves of the equation.",
    "backward": "Solving a linear equation with the unknown on both sides, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w2-A",
        "description": "Chose \\(17\\)",
        "rootCause": "Wrong Value Reported — The bracket was expanded as \\(5n − 8\\) rather than \\(5n − 40\\), which gives \\(2n = 34\\).",
        "remediation": "The \\(5\\) multiplies both the \\(n\\) and the \\(8\\) inside the bracket."
      },
      {
        "misconceptionId": "G9-OTHER:w2-C",
        "description": "Chose \\(66\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The working reached \\(2n = 66\\) correctly and then stopped, reporting \\(2n\\) in place of \\(n\\).",
        "remediation": "One more division by \\(2\\) is needed."
      },
      {
        "misconceptionId": "G9-WRONGQ:w2-D",
        "description": "Chose \\(28\\)",
        "rootCause": "Wrong Value Reported — The two constants were put together as \\(56\\) once the gathering reached \\(2n − 40 = 26\\), but \\(26 + 40\\) is \\(66\\), so \\(2n = 66\\) and \\(n = 33\\) rather than \\(28\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Four angles meet at a point and together make a full turn. Three of them are \\(112\\)°, \\(95\\)° and \\(78\\)°. How big is the fourth?",
    "options": [
      {
        "text": "\\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. The four angles were taken to be equal, each a quarter of the full turn. Equal quarters would make every one of them \\(90\\)°, and the three angles given here are \\(112\\)°, \\(95\\)° and \\(78\\)°, none of which is a right angle.",
        "misconceptionId": "G9-OTHER:w3-A"
      },
      {
        "text": "\\(153\\)°",
        "correct": false,
        "feedback": "Chose \\(153\\)°. Only two of the three given angles were taken away: \\(360 − 112 − 95 = 153\\). The \\(78\\)° is one of the four angles at the point as well, so it has to come out of the full turn too.",
        "misconceptionId": "G9-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(75\\)°",
        "correct": true,
        "feedback": "Correct. The angles round a point make a full turn of \\(360\\)°, so the fourth angle is \\(360 − 112 − 95 − 78 = 75\\)°."
      },
      {
        "text": "\\(285\\)°",
        "correct": false,
        "feedback": "Chose \\(285\\)°. This is \\(112 + 95 + 78\\), the three given angles added. That total is the part of the full turn they already use up, and the fourth angle is what is left of \\(360\\)° once it comes off.",
        "misconceptionId": "G9-RATIO:w3-D"
      }
    ],
    "retryHint": "Write down what the four angles must come to altogether before you do any subtracting.",
    "backward": "Angles at a point, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the angles at the corners of a polygon are added together.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w3-A",
        "description": "Chose \\(90\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The four angles were taken to be equal, each a quarter of the full turn.",
        "remediation": "Equal quarters would make every one of them \\(90\\)°, and the three angles given here are \\(112\\)°, \\(95\\)° and \\(78\\)°, none of which is a right angle."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w3-B",
        "description": "Chose \\(153\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Only two of the three given angles were taken away: \\(360 − 112 − 95 = 153\\).",
        "remediation": "The \\(78\\)° is one of the four angles at the point as well, so it has to come out of the full turn too."
      },
      {
        "misconceptionId": "G9-RATIO:w3-D",
        "description": "Chose \\(285\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — This is \\(112 + 95 + 78\\), the three given angles added.",
        "remediation": "That total is the part of the full turn they already use up, and the fourth angle is what is left of \\(360\\)° once it comes off."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "AB and CD are parallel, and a straight line crosses AB at X and CD at Y, with B and D on the same side of it. Angle BXY = \\(83\\)°. What is angle XYD?",
    "options": [
      {
        "text": "\\(83\\)°, since angle BXY and angle XYD are alternate angles between the two parallel lines, and an alternate pair is equal to its partner",
        "correct": false,
        "feedback": "Chose \\(83\\)° by an alternate pair. An alternate pair lies on opposite sides of XY. B and D are on the same side of it, so the two angles are on the same side, and a same-side interior pair adds to \\(180\\)° instead of matching.",
        "misconceptionId": "G9-SIMULT:w4-A"
      },
      {
        "text": "\\(83\\)°, since angle BXY and angle XYD are corresponding angles at the two parallel lines, and such a pair is equal",
        "correct": false,
        "feedback": "Chose \\(83\\)° by a corresponding pair. A corresponding pair takes one angle at each parallel in matching positions, which would pair angle BXY with angle XYD only if one of them lay outside the two parallels; both of these lie between them, on the same side of XY.",
        "misconceptionId": "G9-SIMULT:w4-B"
      },
      {
        "text": "\\(277\\)°, since the angles round the point Y come to \\(360\\)° in all, and \\(360\\)° − \\(83\\)° leaves \\(277\\)° for angle XYD",
        "correct": false,
        "feedback": "Chose \\(277\\)°. The full turn at Y covers both sides of the line CD, so \\(360\\)° − \\(83\\)° is not one angle of the figure at all; angle XYD is one of the two angles at Y on one side of CD.",
        "misconceptionId": "G9-REARRANGE:w4-C"
      },
      {
        "text": "\\(97\\)°, since angle BXY and angle XYD are the two interior angles on the same side of XY, and such a pair adds to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. B and D lie on the same side of XY, and both angles lie between the parallel lines, so angle BXY and angle XYD are co-interior. A co-interior pair at parallel lines adds to \\(180\\)°, so angle XYD = \\(180\\)° − \\(83\\)° = \\(97\\)°."
      }
    ],
    "retryHint": "Settle which side of XY each of the two named angles lies on before choosing between equal and supplementary.",
    "backward": "Naming the co-interior pair at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the interior angles of a many-sided figure are totalled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w4-A",
        "description": "Chose \\(83\\)°, since angle BXY and angle XYD are alternate angles between the two parallel lines, and an alternate pair is equal to its partner",
        "rootCause": "Simultaneous Equations Substitution Error — An alternate pair lies on opposite sides of XY.",
        "remediation": "B and D are on the same side of it, so the two angles are on the same side, and a same-side interior pair adds to \\(180\\)° instead of matching."
      },
      {
        "misconceptionId": "G9-SIMULT:w4-B",
        "description": "Chose \\(83\\)°, since angle BXY and angle XYD are corresponding angles at the two parallel lines, and such a pair is equal",
        "rootCause": "Simultaneous Equations Substitution Error — A corresponding pair takes one angle at each parallel in matching positions, which would pair angle BXY with angle XYD only if one of them lay outside the two parallels; both of these lie between them, on the same side of XY.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-REARRANGE:w4-C",
        "description": "Chose \\(277\\)°, since the angles round the point Y come to \\(360\\)° in all, and \\(360\\)° − \\(83\\)° leaves \\(277\\)° for angle XYD",
        "rootCause": "Inverse Operations Applied in Wrong Order — The full turn at Y covers both sides of the line CD, so \\(360\\)° − \\(83\\)° is not one angle of the figure at all; angle XYD is one of the two angles at Y on one side of CD.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "JK and LM are parallel. A straight line crosses JK at U and LM at \\(V\\), with J and L on the same side of it. Angle JUV = \\(127\\)°. Find angle UVL and name the relation used.",
    "options": [
      {
        "text": "\\(53\\)°: angle JUV and angle UVL are co-interior, both between JK and LM and on the same side of UV, so they total \\(180\\)° and \\(180\\)° − \\(127\\)° = \\(53\\)°",
        "correct": true,
        "feedback": "Correct. Both angles lie between JK and LM, and both lie on the same side of UV, so the pair is co-interior and totals two right angles: angle UVL = \\(180\\)° − \\(127\\)° = \\(53\\)°."
      },
      {
        "text": "\\(53\\)°: angle JUV and angle UVL are vertically opposite, so one is what is left of the straight line at the other, which gives \\(180\\)° − \\(127\\)° = \\(53\\)°",
        "correct": false,
        "feedback": "Chose vertically opposite angles. The value is right and the relation is not: vertically opposite angles share a vertex, and these two are at U and at \\(V\\). Vertically opposite angles are also equal, which would have given \\(127\\)°, not \\(53\\)°.",
        "misconceptionId": "G9-RATIO:w5-B"
      },
      {
        "text": "\\(127\\)°: angle JUV and angle UVL are alternate, and alternate angles at two parallel lines are equal, so angle UVL matches the \\(127\\)° exactly",
        "correct": false,
        "feedback": "Chose an alternate pair. An alternate pair lies on opposite sides of UV, and both of these lie on the same side of it. The pair on the same side is the co-interior pair, which totals \\(180\\)° instead of matching.",
        "misconceptionId": "G9-SIMULT:w5-C"
      },
      {
        "text": "\\(233\\)°: the angles at \\(V\\) make a full turn once the \\(127\\)° is carried to \\(V\\), so angle UVL is \\(360\\)° − \\(127\\)° = \\(233\\)°, leaving \\(127\\)° beside it",
        "correct": false,
        "feedback": "Chose \\(233\\)° from a full turn. An angle at a crossing is one of four that make a full turn between them, so no single one of them reaches \\(233\\)°; the pair in question totals a straight angle.",
        "misconceptionId": "G9-SIMULT:w5-D"
      }
    ],
    "retryHint": "Settle which side of UV each angle lies on, then name the pair, and only then decide whether to match or to subtract.",
    "backward": "Co-interior angles between two parallel lines totalling two right angles, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w5-B",
        "description": "Chose \\(53\\)°: angle JUV and angle UVL are vertically opposite, so one is what is left of the straight line at the other, which gives \\(180\\)° − \\(127\\)° = \\(53\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — The value is right and the relation is not: vertically opposite angles share a vertex, and these two are at U and at \\(V\\).",
        "remediation": "Vertically opposite angles are also equal, which would have given \\(127\\)°, not \\(53\\)°."
      },
      {
        "misconceptionId": "G9-SIMULT:w5-C",
        "description": "Chose \\(127\\)°: angle JUV and angle UVL are alternate, and alternate angles at two parallel lines are equal, so angle UVL matches the \\(127\\)° exactly",
        "rootCause": "Simultaneous Equations Substitution Error — An alternate pair lies on opposite sides of UV, and both of these lie on the same side of it.",
        "remediation": "The pair on the same side is the co-interior pair, which totals \\(180\\)° instead of matching."
      },
      {
        "misconceptionId": "G9-SIMULT:w5-D",
        "description": "Chose \\(233\\)°: the angles at \\(V\\) make a full turn once the \\(127\\)° is carried to \\(V\\), so angle UVL is \\(360\\)° − \\(127\\)° = \\(233\\)°, leaving \\(127\\)° beside it",
        "rootCause": "Simultaneous Equations Substitution Error — An angle at a crossing is one of four that make a full turn between them, so no single one of them reaches \\(233\\)°; the pair in question totals a straight angle.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "A length of \\(480\\) mm is divided in the ratio \\(2 : 3 : 5\\). How long is the largest of the three parts?",
    "options": [
      {
        "text": "\\(48\\) mm",
        "correct": false,
        "feedback": "Chose \\(48\\) mm. This is the size of one single part, which the working reaches correctly; the largest piece is made of five of them.",
        "misconceptionId": "G9-RATIO:w6-A"
      },
      {
        "text": "\\(240\\) mm",
        "correct": true,
        "feedback": "Correct. The ratio has \\(2 + 3 + 5 = 10\\) parts, so one part is \\(480 ÷ 10 = 48\\) mm, and the largest piece is \\(5\\) parts, which is \\(5 × 48 = 240\\) mm."
      },
      {
        "text": "\\(160\\) mm",
        "correct": false,
        "feedback": "Chose \\(160\\) mm. The \\(480\\) mm was split into three equal pieces, one for each number in the ratio. The ratio shares the length in ten parts, not in three.",
        "misconceptionId": "G9-RATIO:w6-C"
      },
      {
        "text": "\\(300\\) mm",
        "correct": false,
        "feedback": "Chose \\(300\\) mm. The \\(2\\) was left out of the total, so the length was shared into \\(3 + 5 = 8\\) parts of \\(60\\) mm and the largest was read as \\(5\\) of those. Every number in the ratio counts towards the total.",
        "misconceptionId": "G9-RATIO:w6-D"
      }
    ],
    "retryHint": "Count how many parts the ratio has altogether before you divide, then see how many of them the piece you want takes.",
    "backward": "Sharing a quantity in a given ratio, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w6-A",
        "description": "Chose \\(48\\) mm",
        "rootCause": "Ratio Parts or Order Mixed Up — This is the size of one single part, which the working reaches correctly; the largest piece is made of five of them.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-RATIO:w6-C",
        "description": "Chose \\(160\\) mm",
        "rootCause": "Ratio Parts or Order Mixed Up — The \\(480\\) mm was split into three equal pieces, one for each number in the ratio.",
        "remediation": "The ratio shares the length in ten parts, not in three."
      },
      {
        "misconceptionId": "G9-RATIO:w6-D",
        "description": "Chose \\(300\\) mm",
        "rootCause": "Ratio Parts or Order Mixed Up — The \\(2\\) was left out of the total, so the length was shared into \\(3 + 5 = 8\\) parts of \\(60\\) mm and the largest was read as \\(5\\) of those.",
        "remediation": "Every number in the ratio counts towards the total."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "AOB is a straight line. The rays OC and OD are drawn on the same side of it, with OC between OA and OD. Angle AOC is \\(38\\)° and angle COD is \\(65\\)°. How big is angle DOB?",
    "options": [
      {
        "text": "\\(27\\)°",
        "correct": false,
        "feedback": "Chose \\(27\\)°. This is \\(65 − 38\\), the two given angles taken from each other. Both of them lie between OA and OD along the straight line, so both come off the \\(180\\)°, and neither is subtracted from the other.",
        "misconceptionId": "G9-OTHER:w7-A"
      },
      {
        "text": "\\(103\\)°",
        "correct": false,
        "feedback": "Chose \\(103\\)°. This is \\(38 + 65\\), which is angle AOD, the angle from OA round to OD. DOB is what is left of the straight line beyond OD, so AOD and DOB are the two that come to \\(180\\)°.",
        "misconceptionId": "G9-ROUND:w7-B"
      },
      {
        "text": "\\(77\\)°",
        "correct": true,
        "feedback": "Correct. AOC, COD and DOB together make up the straight line AOB, so they come to \\(180\\)°, which leaves \\(180 − 38 − 65 = 77\\)° for DOB."
      },
      {
        "text": "\\(257\\)°",
        "correct": false,
        "feedback": "Chose \\(257\\)°. The three angles were taken to make a full turn: \\(360 − 38 − 65 = 257\\). A full turn counts the angles on both sides of AB, and the three named here lie on one side of it, which is a straight angle.",
        "misconceptionId": "G9-REARRANGE:w7-D"
      }
    ],
    "retryHint": "Name the three angles that together make up the straight line AOB.",
    "backward": "Angles on a straight line, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a figure has to be constructed to measurements that are given.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w7-A",
        "description": "Chose \\(27\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — This is \\(65 − 38\\), the two given angles taken from each other.",
        "remediation": "Both of them lie between OA and OD along the straight line, so both come off the \\(180\\)°, and neither is subtracted from the other."
      },
      {
        "misconceptionId": "G9-ROUND:w7-B",
        "description": "Chose \\(103\\)°",
        "rootCause": "Rounding or Significant Figures Error — This is \\(38 + 65\\), which is angle AOD, the angle from OA round to OD.",
        "remediation": "DOB is what is left of the straight line beyond OD, so AOD and DOB are the two that come to \\(180\\)°."
      },
      {
        "misconceptionId": "G9-REARRANGE:w7-D",
        "description": "Chose \\(257\\)°",
        "rootCause": "Inverse Operations Applied in Wrong Order — The three angles were taken to make a full turn: \\(360 − 38 − 65 = 257\\).",
        "remediation": "A full turn counts the angles on both sides of AB, and the three named here lie on one side of it, which is a straight angle."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "A complete turn measures \\(360\\)° and a right angle measures \\(90\\)°. Rama turns through a third of a complete turn and then through a further two right angles. Through how many degrees has she turned altogether?",
    "options": [
      {
        "text": "\\(210\\)°",
        "correct": false,
        "feedback": "This is \\(120 + 90 = 210\\)°, with one right angle added instead of two. Two right angles come to \\(2 × 90 = 180\\)°, so the two turns together make \\(120 + 180 = 300\\)°.",
        "misconceptionId": "G9-WRONGOP:w8-A"
      },
      {
        "text": "\\(240\\)°",
        "correct": false,
        "feedback": "This is \\(120 + 120 = 240\\)°, taking the second turn as another third of a complete turn. The second turn is two right angles, which is \\(180\\)°, so the total is \\(120 + 180 = 300\\)°.",
        "misconceptionId": "G9-OTHER:w8-B"
      },
      {
        "text": "\\(270\\)°",
        "correct": false,
        "feedback": "This is \\(90 + 180 = 270\\)°, taking a third of a complete turn as \\(90\\)°. A quarter of a turn is \\(90\\)°; a third of \\(360\\)° is \\(120\\)°, so the total is \\(120 + 180 = 300\\)°.",
        "misconceptionId": "G9-OTHER:w8-C"
      },
      {
        "text": "\\(300\\)°",
        "correct": true,
        "feedback": "Correct. A third of a complete turn is \\(360 ÷ 3 = 120\\)°, two right angles are \\(2 × 90 = 180\\)°, and the two turns together make \\(120 + 180 = 300\\)°."
      }
    ],
    "retryHint": "Work each of the two turns out in degrees on its own before you add them together.",
    "backward": "Finding a third of \\(360\\) and twice \\(90\\), then adding two amounts of degrees, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w8-A",
        "description": "Chose \\(210\\)°",
        "rootCause": "Wrong Operation Substituted — This is \\(120 + 90 = 210\\)°, with one right angle added instead of two.",
        "remediation": "Two right angles come to \\(2 × 90 = 180\\)°, so the two turns together make \\(120 + 180 = 300\\)°."
      },
      {
        "misconceptionId": "G9-OTHER:w8-B",
        "description": "Chose \\(240\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — This is \\(120 + 120 = 240\\)°, taking the second turn as another third of a complete turn.",
        "remediation": "The second turn is two right angles, which is \\(180\\)°, so the total is \\(120 + 180 = 300\\)°."
      },
      {
        "misconceptionId": "G9-OTHER:w8-C",
        "description": "Chose \\(270\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — This is \\(90 + 180 = 270\\)°, taking a third of a complete turn as \\(90\\)°.",
        "remediation": "A quarter of a turn is \\(90\\)°; a third of \\(360\\)° is \\(120\\)°, so the total is \\(120 + 180 = 300\\)°."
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
    "question": "Rays OA, OB, OC, OD and OE are drawn in the figure, their letters running anticlockwise about O, and A, O and D lie on one straight line. Pair the rays off in every way possible, reading each pair's angle the shorter way round O. How many of the ten angles are obtuse?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 248.413\" width=\"281.2\" height=\"248.413\" role=\"img\" aria-label=\"5 rays from one point, drawn in order round the point; marked: 30° between the first and second rays; 65° between the second and third rays; 85° between the third and fourth rays; 35° between the fourth and fifth rays; 145° between the last ray and the first.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>5 rays from one point, drawn in order round the point; marked: 30° between the first and second rays; 65° between the second and third rays; 85° between the third and fourth rays; 35° between the fourth and fifth rays; 145° between the last ray and the first.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"221.2\" y2=\"140.293\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"210.402\" y2=\"99.993\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"133.575\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"60\" y2=\"140.293\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"74.576\" y2=\"186.524\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 140.293 A 27.3 27.3 0 0 0 164.242 126.643\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"187.142\" y=\"127.822\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">30°</text>\n<path class=\"angle-arc\" d=\"M 164.242 126.643 A 27.3 27.3 0 0 0 138.221 113.097\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"161.441\" y=\"100.258\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">65°</text>\n<path class=\"angle-arc\" d=\"M 138.221 113.097 A 27.3 27.3 0 0 0 113.3 140.293\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"105.56\" y=\"108.185\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">85°</text>\n<path class=\"angle-arc\" d=\"M 113.3 140.293 A 27.3 27.3 0 0 0 118.237 155.952\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"94.577\" y=\"154.804\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">35°</text>\n<path class=\"angle-arc\" d=\"M 118.237 155.952 A 27.3 27.3 0 0 0 167.9 140.293\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"154.038\" y=\"182.913\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">145°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) angles",
        "correct": true,
        "feedback": "Correct. The ten angles are AOB = \\(30\\)°, BOC = \\(65\\)°, COD = \\(85\\)°, DOE = \\(35\\)°, AOC = \\(95\\)°, BOD = \\(150\\)°, COE = \\(120\\)°, AOD = \\(180\\)°, BOE = \\(175\\)° and AOE = \\(145\\)°. Five of them — \\(95\\)°, \\(120\\)°, \\(145\\)°, \\(150\\)° and \\(175\\)° — lie between \\(90\\)° and \\(180\\)°."
      },
      {
        "text": "\\(4\\) angles",
        "correct": false,
        "feedback": "The angles made with OD have been left out. OD is an arm like any other, and AOD = \\(180\\)°, BOD = \\(65 + 85 = 150\\)° and COD = \\(85\\)° all belong in the list; BOD is one of the obtuse ones.",
        "misconceptionId": "G9-INCOMPLETE:d1-B"
      },
      {
        "text": "\\(9\\) angles",
        "correct": false,
        "feedback": "The four acute angles have been counted in as well, by taking them the long way round the point: \\(330\\)°, \\(295\\)°, \\(275\\)° and \\(325\\)° are each more than \\(90\\)°, but an angle past \\(180\\)° is reflex rather than obtuse.",
        "misconceptionId": "G9-WRONGQ:d1-C"
      },
      {
        "text": "\\(10\\) angles",
        "correct": false,
        "feedback": "Each obtuse angle has been counted twice, once from each of its two arms, \\(5 × 2 = 10\\). An angle stays one angle whichever of its two arms you set out from.",
        "misconceptionId": "G9-COUNT:d1-D"
      }
    ],
    "backward": "Building each angle at a point by adding the openings that lie between its two arms, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d1-B",
        "description": "Chose \\(4\\) angles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The angles made with OD have been left out.",
        "remediation": "OD is an arm like any other, and AOD = \\(180\\)°, BOD = \\(65 + 85 = 150\\)° and COD = \\(85\\)° all belong in the list; BOD is one of the obtuse ones."
      },
      {
        "misconceptionId": "G9-WRONGQ:d1-C",
        "description": "Chose \\(9\\) angles",
        "rootCause": "Wrong Value Reported — The four acute angles have been counted in as well, by taking them the long way round the point: \\(330\\)°, \\(295\\)°, \\(275\\)° and \\(325\\)° are each more than \\(90\\)°, but an angle past \\(180\\)° is reflex rather than obtuse.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-COUNT:d1-D",
        "description": "Chose \\(10\\) angles",
        "rootCause": "Counting Off-By-One — Each obtuse angle has been counted twice, once from each of its two arms, \\(5 × 2 = 10\\).",
        "remediation": "An angle stays one angle whichever of its two arms you set out from."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "A learner describes a figure, all of it drawn in one plane: \"L, M and N are three different lines. L is parallel to M; N crosses L; and N is perpendicular to M.\" Can such a figure be drawn?",
    "options": [
      {
        "text": "impossible, because N cannot cross L and be perpendicular to M at once, since a line crossing one of two parallels misses the other",
        "correct": false,
        "feedback": "That runs the wrong way round: a line crossing one of two parallel lines crosses the other as well, and never misses it. What N does to M at \\(90\\)° it does to L at \\(90\\)° too, so the figure stands.",
        "misconceptionId": "G9-ROUND:d2-A"
      },
      {
        "text": "possible, because N meets M squarely, and L runs parallel to M, so N meets L squarely as well and all three statements hold together",
        "correct": true,
        "feedback": "Correct. A line perpendicular to M makes \\(90\\)° with M, and L is parallel to M, so that same line makes \\(90\\)° with L as well. It therefore crosses L, which is the third statement, and no two of the three conflict."
      },
      {
        "text": "impossible, because L, M and N would have to pass through one point, and L and M are parallel, so they cannot meet N at one point",
        "correct": false,
        "feedback": "Three lines in a figure need not pass through one point at all. Here N meets M at one place and L at another, and the figure is perfectly good with the three lines not concurrent.",
        "misconceptionId": "G9-OTHER:d2-C"
      },
      {
        "text": "possible, because any three different lines in a plane can be drawn with two of them parallel and the third crossing both, whatever angles are named",
        "correct": false,
        "feedback": "The verdict is the right one and the ground given for it is not: named angles can rule a figure out. Had N crossed L at \\(50\\)° while standing perpendicular to M, no figure would exist, because N makes equal angles with the parallel pair.",
        "misconceptionId": "G9-SIMULT:d2-D"
      }
    ],
    "backward": "That a line crossing two parallel lines makes equal angles with both, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d2-A",
        "description": "Chose impossible, because N cannot cross L and be perpendicular to M at once, since a line crossing one of two parallels misses the other",
        "rootCause": "Rounding or Significant Figures Error — That runs the wrong way round: a line crossing one of two parallel lines crosses the other as well, and never misses it.",
        "remediation": "What N does to M at \\(90\\)° it does to L at \\(90\\)° too, so the figure stands."
      },
      {
        "misconceptionId": "G9-OTHER:d2-C",
        "description": "Chose impossible, because L, M and N would have to pass through one point, and L and M are parallel, so they cannot meet N at one point",
        "rootCause": "Not Yet Grouped (Grade 9) — Three lines in a figure need not pass through one point at all.",
        "remediation": "Here N meets M at one place and L at another, and the figure is perfectly good with the three lines not concurrent."
      },
      {
        "misconceptionId": "G9-SIMULT:d2-D",
        "description": "Chose possible, because any three different lines in a plane can be drawn with two of them parallel and the third crossing both, whatever angles are named",
        "rootCause": "Simultaneous Equations Substitution Error — The verdict is the right one and the ground given for it is not: named angles can rule a figure out.",
        "remediation": "Had N crossed L at \\(50\\)° while standing perpendicular to M, no figure would exist, because N makes equal angles with the parallel pair."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "A student was asked for the angle to the right of the crossing in this figure and answered \\(40\\)°, which is right. The angle above the crossing is marked \\(4y\\). Find \\(y\\) and the size of the angle marked \\(4y\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 223.617\" width=\"281.2\" height=\"223.617\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 40° to the right of the crossing; 4y above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 40° to the right of the crossing; 4y above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"111.809\" x2=\"221.2\" y2=\"111.809\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"78.857\" y1=\"163.617\" x2=\"202.343\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 111.809 A 27.3 27.3 0 0 0 161.513 94.261\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.99\" y=\"95.288\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">40°</text>\n<path class=\"angle-arc\" d=\"M 161.513 94.261 A 27.3 27.3 0 0 0 113.3 111.809\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"125.943\" y=\"71.539\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">4y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 45\\) and \\(4y = 180\\)°",
        "correct": false,
        "feedback": "Chose \\(y = 45\\). The marked angle was given the whole straight angle, \\(4y = 180\\)°, which leaves nothing at all for the \\(40\\)° the student found. The two angles share that \\(180\\)° between them.",
        "misconceptionId": "G9-RATIO:d3-A"
      },
      {
        "text": "\\(y = 55\\) and \\(4y = 220\\)°",
        "correct": false,
        "feedback": "Chose \\(y = 55\\). The \\(40\\)° was added to \\(180\\)° instead of taken from it, giving \\(4y = 220\\)°. The pair along the line comes to \\(180\\)° in total, so the second angle is what is left of it.",
        "misconceptionId": "G9-WRONGOP:d3-B"
      },
      {
        "text": "\\(y = 35\\) and \\(4y = 140\\)°",
        "correct": true,
        "feedback": "Correct. The two angles lie side by side along one straight line, so \\(4y + 40\\)° = \\(180\\)°; that gives \\(4y = 140\\)°, and dividing by \\(4\\) gives \\(y = 35\\)."
      },
      {
        "text": "\\(y = 10\\) and \\(4y = 40\\)°",
        "correct": false,
        "feedback": "Chose \\(y = 10\\). The subtraction was run a second time: \\(180\\)° − \\(140\\)° returns the \\(40\\)° already given, and that was then set equal to \\(4y\\). One subtraction takes you from the student's answer to \\(4y\\).",
        "misconceptionId": "G9-GRADIENT:d3-D"
      }
    ],
    "backward": "Finding the second of two angles on a straight line, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d3-A",
        "description": "Chose \\(y = 45\\) and \\(4y = 180\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — The marked angle was given the whole straight angle, \\(4y = 180\\)°, which leaves nothing at all for the \\(40\\)° the student found.",
        "remediation": "The two angles share that \\(180\\)° between them."
      },
      {
        "misconceptionId": "G9-WRONGOP:d3-B",
        "description": "Chose \\(y = 55\\) and \\(4y = 220\\)°",
        "rootCause": "Wrong Operation Substituted — The \\(40\\)° was added to \\(180\\)° instead of taken from it, giving \\(4y = 220\\)°.",
        "remediation": "The pair along the line comes to \\(180\\)° in total, so the second angle is what is left of it."
      },
      {
        "misconceptionId": "G9-GRADIENT:d3-D",
        "description": "Chose \\(y = 10\\) and \\(4y = 40\\)°",
        "rootCause": "Gradient of a Graph Misread — The subtraction was run a second time: \\(180\\)° − \\(140\\)° returns the \\(40\\)° already given, and that was then set equal to \\(4y\\).",
        "remediation": "One subtraction takes you from the student's answer to \\(4y\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Four angles meet at one point. One is a right angle, as the figure shows; the angle marked \\(x\\) is obtuse; and the angle marked \\(y\\) and the fourth angle are equal to each other. Every angle is a whole number of degrees. What is the largest \\(y\\) can be?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276.339 279.976\" width=\"276.339\" height=\"279.976\" role=\"img\" aria-label=\"4 rays from one point, drawn in order round the point; marked: a right-angle square between the first and second rays; x between the second and third rays; y between the third and fourth rays.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>4 rays from one point, drawn in order round the point; marked: a right-angle square between the first and second rays; x between the second and third rays; y between the third and fourth rays.</title>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.6\" x2=\"216.339\" y2=\"140.6\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.6\" x2=\"135.739\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.6\" x2=\"60\" y2=\"168.167\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.6\" x2=\"149.735\" y2=\"219.976\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 147.699 140.6 L 147.699 128.64 L 135.739 128.64\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 135.739 113.3 A 27.3 27.3 0 0 0 110.086 149.937\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"101.233\" y=\"116.439\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 110.086 149.937 A 27.3 27.3 0 0 0 140.48 167.485\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"114.783\" y=\"176.898\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(90\\)°, because \\(2y = 270\\)° − \\(x\\) is at its largest when \\(x\\) is \\(90\\)°, which gives \\(y = 90\\)° exactly",
        "correct": false,
        "feedback": "Chose \\(90\\)°. The bound was treated as reachable, but \\(x = 90\\)° is a right angle and the figure says \\(x\\) is obtuse, so \\(x\\) must exceed \\(90\\)° and \\(y\\) must fall below \\(90\\)°.",
        "misconceptionId": "G9-BOUNDS:d4-A"
      },
      {
        "text": "\\(45\\)°, because the four angles add to \\(180\\)°, so \\(90\\)° + \\(2y = 180\\)° and \\(y\\) comes to \\(45\\)°",
        "correct": false,
        "feedback": "Chose \\(45\\)°. The four angles were set to add to \\(180\\)° rather than \\(360\\)°. Angles meeting at a point fill one whole turn, so \\(90\\)° + \\(x + 2y = 360\\)°.",
        "misconceptionId": "G9-WRONGQ:d4-B"
      },
      {
        "text": "\\(134\\)°, because \\(90\\)° + \\(x + 2y = 360\\)° and \\(x\\) may be as small as \\(2\\)°, which gives \\(2y = 268\\)° and so \\(y = 134\\)°",
        "correct": false,
        "feedback": "Chose \\(134\\)°. The condition on \\(x\\) was dropped: taking \\(x\\) as \\(2\\)° does give \\(2y = 268\\)° and \\(y = 134\\)°, but \\(x\\) has to be obtuse, and that caps \\(2y\\) below \\(180\\)° and \\(y\\) below \\(90\\)°.",
        "misconceptionId": "G9-OTHER:d4-C"
      },
      {
        "text": "\\(89\\)°, because \\(2y = 270\\)° − \\(x\\) and \\(x\\) being obtuse holds \\(2y\\) below \\(180\\)°, so \\(y\\) reaches \\(89\\)° when \\(x\\) is \\(92\\)°",
        "correct": true,
        "feedback": "Correct. The four fill the turn, so \\(90\\)° + \\(x + 2y = 360\\)° and \\(2y = 270\\)° − \\(x\\). Since \\(x\\) is obtuse, \\(x &gt; 90\\)°, so \\(2y &lt; 180\\)° and \\(y &lt; 90\\)°. In whole degrees the largest \\(y\\) can be is \\(89\\)°, with \\(x = 92\\)°: \\(90\\)° + \\(92\\)° + \\(89\\)° + \\(89\\)° = \\(360\\)°."
      }
    ],
    "backward": "Holding a quantity below a bound with an inequality, from Chapter 6, with whole numbers of degrees, from Chapter 1 (Ch6, Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d4-A",
        "description": "Chose \\(90\\)°, because \\(2y = 270\\)° − \\(x\\) is at its largest when \\(x\\) is \\(90\\)°, which gives \\(y = 90\\)° exactly",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — The bound was treated as reachable, but \\(x = 90\\)° is a right angle and the figure says \\(x\\) is obtuse, so \\(x\\) must exceed \\(90\\)° and \\(y\\) must fall below \\(90\\)°.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-WRONGQ:d4-B",
        "description": "Chose \\(45\\)°, because the four angles add to \\(180\\)°, so \\(90\\)° + \\(2y = 180\\)° and \\(y\\) comes to \\(45\\)°",
        "rootCause": "Wrong Value Reported — The four angles were set to add to \\(180\\)° rather than \\(360\\)°.",
        "remediation": "Angles meeting at a point fill one whole turn, so \\(90\\)° + \\(x + 2y = 360\\)°."
      },
      {
        "misconceptionId": "G9-OTHER:d4-C",
        "description": "Chose \\(134\\)°, because \\(90\\)° + \\(x + 2y = 360\\)° and \\(x\\) may be as small as \\(2\\)°, which gives \\(2y = 268\\)° and so \\(y = 134\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The condition on \\(x\\) was dropped: taking \\(x\\) as \\(2\\)° does give \\(2y = 268\\)° and \\(y = 134\\)°, but \\(x\\) has to be obtuse, and that caps \\(2y\\) below \\(180\\)° and \\(y\\) below \\(90\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Three of the four reasons below hold of angles in this figure and one holds of nothing in it. Which is the odd one out, and what rules it out?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 256.705\" width=\"281.2\" height=\"256.705\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 58° to the right of the crossing; x above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 58° to the right of the crossing; x above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"128.353\" x2=\"221.2\" y2=\"128.353\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"97.889\" y1=\"196.705\" x2=\"183.311\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 128.353 A 27.3 27.3 0 0 0 155.067 105.201\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"182.8\" y=\"104.961\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">58°</text>\n<path class=\"angle-arc\" d=\"M 155.067 105.201 A 27.3 27.3 0 0 0 113.3 128.353\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"120.299\" y=\"91.729\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "complementary: nothing in the figure stands in it, since the four angles here are \\(58\\)°, \\(122\\)°, \\(58\\)° and \\(122\\)°, whose pair sums are \\(116\\)°, \\(180\\)° and \\(244\\)°",
        "correct": true,
        "feedback": "Correct. A complementary pair adds to \\(90\\)°. The four angles here are \\(58\\)°, \\(122\\)°, \\(58\\)° and \\(122\\)°, and the only sums two of them can make are \\(58\\)° + \\(58\\)° = \\(116\\)°, \\(58\\)° + \\(122\\)° = \\(180\\)° and \\(122\\)° + \\(122\\)° = \\(244\\)°, none of which is \\(90\\)°. The other three reasons each hold of angles here."
      },
      {
        "text": "linear-pair: nothing in the figure stands in it, since the two angles on either side of the sloping line are corresponding angles, which is the relation at work",
        "correct": false,
        "feedback": "Chose a linear pair. The two angles either side of the sloping line do make one, since their outer arms form a straight line; corresponding angles need a third line crossing two others, which this figure has not got.",
        "misconceptionId": "G9-BOUNDS:d5-B"
      },
      {
        "text": "at-a-point: nothing in the figure stands in it, since the angles meeting here come to \\(180\\)° between them, as the angles of a triangle do",
        "correct": false,
        "feedback": "Chose the angles at a point. The four angles here come to \\(360\\)°, since \\(58\\)° + \\(122\\)° + \\(58\\)° + \\(122\\)° = \\(360\\)°, so that reason does hold; and there is no triangle in the figure to supply a \\(180\\)°.",
        "misconceptionId": "G9-AREA:d5-C"
      },
      {
        "text": "vertically-opposite: nothing in the figure stands in it, since the marked angles \\(58\\)° and \\(x\\) sit next to each other rather than across the crossing",
        "correct": false,
        "feedback": "Chose vertically opposite. The two marked angles are side by side, but the figure holds two opposite pairs whether or not they carry marks: left and right of the crossing, and above and below it.",
        "misconceptionId": "G9-WRONGOP:d5-D"
      }
    ],
    "backward": "The four angles a crossing of two straight lines makes, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d5-B",
        "description": "Chose linear-pair: nothing in the figure stands in it, since the two angles on either side of the sloping line are corresponding angles, which is the relation at work",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — The two angles either side of the sloping line do make one, since their outer arms form a straight line; corresponding angles need a third line crossing two others, which this figure has not got.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-AREA:d5-C",
        "description": "Chose at-a-point: nothing in the figure stands in it, since the angles meeting here come to \\(180\\)° between them, as the angles of a triangle do",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The four angles here come to \\(360\\)°, since \\(58\\)° + \\(122\\)° + \\(58\\)° + \\(122\\)° = \\(360\\)°, so that reason does hold; and there is no triangle in the figure to supply a \\(180\\)°.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-D",
        "description": "Chose vertically-opposite: nothing in the figure stands in it, since the marked angles \\(58\\)° and \\(x\\) sit next to each other rather than across the crossing",
        "rootCause": "Wrong Operation Substituted — The two marked angles are side by side, but the figure holds two opposite pairs whether or not they carry marks: left and right of the crossing, and above and below it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Three angles are to fill the turn at one point, with no gap and no overlap. The first is \\(40\\)° less than the second, the third is a right angle, and the second obtuse. Every angle is a whole number of degrees. Can this happen?",
    "options": [
      {
        "text": "impossible: writing \\(x\\) for the second angle, \\(x\\) comes to \\(155\\)°, so the first is \\(115\\)°, and \\(115\\)° + \\(155\\)° + \\(90\\)° = \\(370\\)°, which overruns the \\(360\\)° of the turn",
        "correct": false,
        "feedback": "Chose a total of \\(370\\)°. The solving is right and every condition is met; it is the adding up that fails. \\(115\\)° + \\(155\\)° = \\(270\\)°, and \\(270\\)° + \\(90\\)° = \\(360\\)° exactly, so these three angles do fill the turn.",
        "misconceptionId": "G9-OTHER:d6-A"
      },
      {
        "text": "possible: writing \\(x\\) for the second angle, \\((x − 40) + x + 90 = 360\\) gives \\(x = 155\\), so the angles are \\(115\\)°, \\(155\\)° and \\(90\\)°",
        "correct": true,
        "feedback": "Correct. Writing \\(x\\) for the second angle, the first is \\(x − 40\\) and the three fill the turn, so \\((x − 40) + x + 90 = 360\\), giving \\(2x = 310\\) and \\(x = 155\\). The angles are then \\(115\\)°, \\(155\\)° and \\(90\\)°, which total \\(360\\)°, and \\(155\\)° is obtuse as required."
      },
      {
        "text": "possible: the second is \\(230\\)° and the first is \\(190\\)°, and these two together with the right angle meet at the point",
        "correct": false,
        "feedback": "Chose possible with the second angle at \\(230\\)°. A \\(230\\)° angle is reflex, not obtuse, so it breaks a condition the question states; and \\(230\\)° + \\(190\\)° + \\(90\\)° = \\(510\\)°, which overruns the turn by \\(150\\)°.",
        "misconceptionId": "G9-OTHER:d6-C"
      },
      {
        "text": "possible: the second is \\(150\\)° and the first is \\(110\\)°, and \\(150\\)° + \\(110\\)° + \\(90\\)° = \\(350\\)°, which sits inside a full turn",
        "correct": false,
        "feedback": "Chose possible on a total of \\(350\\)°. The equation was mis-solved: \\(2x = 310\\) gives \\(x = 155\\), not \\(150\\). And \\(350\\)° would leave a \\(10\\)° gap at the point, so the three would not fill the turn.",
        "misconceptionId": "G9-OTHER:d6-D"
      }
    ],
    "backward": "The angles at a point filling \\(360\\)° and the right angle of \\(90\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d6-A",
        "description": "Chose impossible: writing \\(x\\) for the second angle, \\(x\\) comes to \\(155\\)°, so the first is \\(115\\)°, and \\(115\\)° + \\(155\\)° + \\(90\\)° = \\(370\\)°, which overruns the \\(360\\)° of the turn",
        "rootCause": "Not Yet Grouped (Grade 9) — The solving is right and every condition is met; it is the adding up that fails.",
        "remediation": "\\(115\\)° + \\(155\\)° = \\(270\\)°, and \\(270\\)° + \\(90\\)° = \\(360\\)° exactly, so these three angles do fill the turn."
      },
      {
        "misconceptionId": "G9-OTHER:d6-C",
        "description": "Chose possible: the second is \\(230\\)° and the first is \\(190\\)°, and these two together with the right angle meet at the point",
        "rootCause": "Not Yet Grouped (Grade 9) — A \\(230\\)° angle is reflex, not obtuse, so it breaks a condition the question states; and \\(230\\)° + \\(190\\)° + \\(90\\)° = \\(510\\)°, which overruns the turn by \\(150\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d6-D",
        "description": "Chose possible: the second is \\(150\\)° and the first is \\(110\\)°, and \\(150\\)° + \\(110\\)° + \\(90\\)° = \\(350\\)°, which sits inside a full turn",
        "rootCause": "Not Yet Grouped (Grade 9) — The equation was mis-solved: \\(2x = 310\\) gives \\(x = 155\\), not \\(150\\).",
        "remediation": "And \\(350\\)° would leave a \\(10\\)° gap at the point, so the three would not fill the turn."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "The angle right of the crossing is \\(68\\)°. A student chases round the figure. Step 1: \\(y = 180\\)° − \\(68\\)° = \\(112\\)°, because vertically opposite angles add to \\(180\\)°. Step 2: \\(x = 180\\)° − \\(112\\)° = \\(68\\)°, because \\(x\\) and \\(y\\) lie side by side along a straight line. Which step is the first that does not follow?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 269.462\" width=\"281.2\" height=\"269.462\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 68° to the right of the crossing; x above the crossing; y to the left of the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 68° to the right of the crossing; x above the crossing; y to the left of the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"134.731\" x2=\"221.2\" y2=\"134.731\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"110.407\" y1=\"209.462\" x2=\"170.793\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 134.731 A 27.3 27.3 0 0 0 150.827 109.419\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"180.452\" y=\"107.851\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">68°</text>\n<path class=\"angle-arc\" d=\"M 150.827 109.419 A 27.3 27.3 0 0 0 113.3 134.731\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"117.088\" y=\"99.872\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 113.3 134.731 A 27.3 27.3 0 0 0 130.373 160.043\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"105.697\" y=\"158.274\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "step-\\(2\\): \\(x\\) and \\(y\\) lie across the crossing from each other, not along one line, so taking \\(112\\)° from \\(180\\)° there is wrong",
        "correct": false,
        "feedback": "Chose step \\(2\\). Step 2 is the sound one: \\(x\\) and \\(y\\) share an arm and their outer arms make a straight line, so taking \\(y\\) from \\(180\\)° is exactly right. Its answer is wrong only because the \\(112\\)° handed to it was wrong.",
        "misconceptionId": "G9-RATIO:d7-A"
      },
      {
        "text": "step-\\(1\\): the \\(112\\)° is right and only the reason is misnamed; it should read angles on a straight line",
        "correct": false,
        "feedback": "Chose step \\(1\\) with the wrong complaint. The \\(112\\)° is not right: \\(y\\) lies across the crossing from the \\(68\\)° angle, so \\(y = 68\\)°. The fault is in the value as well as in the name of the reason.",
        "misconceptionId": "G9-STEP:d7-B"
      },
      {
        "text": "step-\\(1\\): vertically opposite angles are equal, not supplementary, so \\(y\\) is \\(68\\)° and not \\(112\\)°",
        "correct": true,
        "feedback": "Correct. \\(y\\) and the \\(68\\)° angle are vertically opposite, and such a pair is equal, so \\(y = 68\\)° and not \\(112\\)°; step \\(1\\) both misstates the rule and reaches the wrong value, and it is the first step to do so."
      },
      {
        "text": "sound: both steps follow from what the figure gives, so no step of the chase fails",
        "correct": false,
        "feedback": "Chose sound. Step 1 claims that a vertically opposite pair adds to \\(180\\)°, which is not what that pair does, so the chase fails at its first step whatever happens later.",
        "misconceptionId": "G9-SIMULT:d7-D"
      }
    ],
    "backward": "Checking what each step of an argument is allowed to rest on, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d7-A",
        "description": "Chose step-\\(2\\): \\(x\\) and \\(y\\) lie across the crossing from each other, not along one line, so taking \\(112\\)° from \\(180\\)° there is wrong",
        "rootCause": "Ratio Parts or Order Mixed Up — Step 2 is the sound one: \\(x\\) and \\(y\\) share an arm and their outer arms make a straight line, so taking \\(y\\) from \\(180\\)° is exactly right.",
        "remediation": "Its answer is wrong only because the \\(112\\)° handed to it was wrong."
      },
      {
        "misconceptionId": "G9-STEP:d7-B",
        "description": "Chose step-\\(1\\): the \\(112\\)° is right and only the reason is misnamed; it should read angles on a straight line",
        "rootCause": "Error Location Misidentified — The \\(112\\)° is not right: \\(y\\) lies across the crossing from the \\(68\\)° angle, so \\(y = 68\\)°.",
        "remediation": "The fault is in the value as well as in the name of the reason."
      },
      {
        "misconceptionId": "G9-SIMULT:d7-D",
        "description": "Chose sound: both steps follow from what the figure gives, so no step of the chase fails",
        "rootCause": "Simultaneous Equations Substitution Error — Step 1 claims that a vertically opposite pair adds to \\(180\\)°, which is not what that pair does, so the chase fails at its first step whatever happens later.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "A student's three lines read: \\(y = 116\\)°, alternate angles; then \\(n = 116\\)°, vertically opposite angles at Q; then \\(x = 64\\)°. Which reason does the third line rest on?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 341.056 297.558\" width=\"341.056\" height=\"297.558\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 116° to the left of P; y to the right of Q; n to the left of Q; x below Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 116° to the left of P; y to the right of Q; n to the left of Q; x below Q.</title>\n<line class=\"ray\" x1=\"60\" y1=\"95.053\" x2=\"231.6\" y2=\"95.053\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"109.456\" y1=\"196.453\" x2=\"281.056\" y2=\"196.453\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"212.353\" y1=\"231.506\" x2=\"128.704\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 90.92 L 145.8 95.053 L 139.185 99.186\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 188.641 192.32 L 195.256 196.453 L 188.641 200.586\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 118.5 95.053 A 27.3 27.3 0 0 0 157.768 119.59\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"120.35\" y=\"135.781\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">116°</text>\n<path class=\"angle-arc\" d=\"M 222.556 196.453 A 27.3 27.3 0 0 0 183.289 171.916\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"217.505\" y=\"160.848\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 167.956 196.453 A 27.3 27.3 0 0 0 207.224 220.99\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"173.008\" y=\"232.058\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 207.224 220.99 A 27.3 27.3 0 0 0 222.556 196.453\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"230.915\" y=\"218.735\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Co-interior angles add to \\(180\\)°, taking the transversal and the lower parallel as the pair of parallel lines cut by the upper parallel",
        "correct": false,
        "feedback": "Chose co-interior angles, with the transversal and the lower parallel as the parallel pair. Those two lines cross each other at Q, so they are not a parallel pair, and the figure holds no co-interior angles between a line and a line that cuts it.",
        "misconceptionId": "G9-SIMULT:d8-A"
      },
      {
        "text": "Alternate angles are equal, which is the relation that carried the chase across from P to Q in the first place",
        "correct": false,
        "feedback": "Chose alternate angles, the relation that carried the chase across. That is the reason the first line rests on, where the size moved from P to Q; the third line stays at Q and moves from one angle there to the angle beside it.",
        "misconceptionId": "G9-OTHER:d8-B"
      },
      {
        "text": "Angles on a straight line add to \\(180\\)°: the four angles at Q make up one full turn, so any two of them come to \\(180\\)°",
        "correct": false,
        "feedback": "Chose angles on a straight line, with any two of the four at Q coming to \\(180\\)°. The pair in the third line does lie along a straight line, and the ground stated is false: the two angles of \\(116\\)° at Q come to \\(232\\)° between them, so only angles side by side along one line total \\(180\\)°.",
        "misconceptionId": "G9-SIMULT:d8-C"
      },
      {
        "text": "Angles on a straight line add to \\(180\\)°: \\(n\\) and \\(x\\) lie side by side below the lower parallel, with the transversal between them",
        "correct": true,
        "feedback": "Correct. \\(n\\) and \\(x\\) sit next to each other below the lower parallel, with the downward part of the transversal between them, so the two of them make a straight angle: \\(x = 180\\)° − \\(116\\)° = \\(64\\)°."
      }
    ],
    "backward": "Following a chase line by line and naming what each line uses, from Chapter 11 (Ch11), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where two triangles are shown to be congruent from matching sides and angles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d8-A",
        "description": "Chose Co-interior angles add to \\(180\\)°, taking the transversal and the lower parallel as the pair of parallel lines cut by the upper parallel",
        "rootCause": "Simultaneous Equations Substitution Error — With the transversal and the lower parallel as the parallel pair.",
        "remediation": "Those two lines cross each other at Q, so they are not a parallel pair, and the figure holds no co-interior angles between a line and a line that cuts it."
      },
      {
        "misconceptionId": "G9-OTHER:d8-B",
        "description": "Chose Alternate angles are equal, which is the relation that carried the chase across from P to Q in the first place",
        "rootCause": "Not Yet Grouped (Grade 9) — The relation that carried the chase across.",
        "remediation": "That is the reason the first line rests on, where the size moved from P to Q; the third line stays at Q and moves from one angle there to the angle beside it."
      },
      {
        "misconceptionId": "G9-SIMULT:d8-C",
        "description": "Chose Angles on a straight line add to \\(180\\)°: the four angles at Q make up one full turn, so any two of them come to \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — With any two of the four at Q coming to \\(180\\)°.",
        "remediation": "The pair in the third line does lie along a straight line, and the ground stated is false: the two angles of \\(116\\)° at Q come to \\(232\\)° between them, so only angles side by side along one line total \\(180\\)°."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "Route \\(1\\): \\(113\\)° is co-interior with the angle left of P, giving \\(67\\)°, vertically opposite \\(x\\). Route \\(2\\): assume that angle is \\(67\\)°, add \\(113\\)° for \\(180\\)°, call the lines parallel, read \\(x = 67\\)°. Which is sound?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 334.642 293.199\" width=\"334.642\" height=\"293.199\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 113° above Q; x to the right of P. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 113° above Q; x to the right of P. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"103.042\" y1=\"95.9\" x2=\"274.642\" y2=\"95.9\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"197.3\" x2=\"231.6\" y2=\"197.3\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"130.561\" y1=\"233.199\" x2=\"204.08\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 182.227 91.766 L 188.842 95.9 L 182.227 100.033\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 193.166 L 145.8 197.3 L 139.185 201.433\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 156.467 172.17 A 27.3 27.3 0 0 0 118.5 197.3\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"119.128\" y=\"157.003\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">113°</text>\n<path class=\"angle-arc\" d=\"M 216.142 95.9 A 27.3 27.3 0 0 0 199.509 70.77\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"223.939\" y=\"72.669\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Route \\(1\\) only: it carries the \\(113\\)° to the co-interior angle at P and then across that crossing, while Route \\(2\\) assumes the \\(67\\)° it sets out to find",
        "correct": true,
        "feedback": "Correct. The \\(113\\)° angle above Q and the angle to the left of P lie between the parallels on the same side of the transversal, so they add to \\(180\\)° and that angle is \\(67\\)°; \\(x\\) faces it across the crossing at P, so \\(x = 67\\)°. Route \\(2\\) takes the \\(67\\)° as given in its first line and then uses it to check a parallelism the arrows already state, so it never draws the size from anything."
      },
      {
        "text": "Route \\(1\\) only: Route \\(2\\) must fail, because the \\(67\\)° that it ends with is not in fact the size of the angle \\(x\\)",
        "correct": false,
        "feedback": "Chose Route \\(1\\) only, because Route \\(2\\)'s \\(67\\)° is not the size of \\(x\\). The route picked is the sound one and this ground is wrong: \\(67\\)° is the size of \\(x\\), and the fault in Route \\(2\\) lies in the order of its reasoning rather than in the number it reaches.",
        "misconceptionId": "G9-WRONGQ:d9-B"
      },
      {
        "text": "Route \\(2\\) only: it settles \\(x\\) without a second step, while Route \\(1\\) calls a pair co-interior when the two angles it names are not both between the parallels",
        "correct": false,
        "feedback": "Chose Route \\(2\\) only, settling \\(x\\) in one step. Route \\(1\\)'s pair is inside the parallels throughout: the \\(113\\)° angle lies above Q and below the upper parallel, and the angle to the left of P lies below P and above the lower parallel. Route \\(2\\) supposes the size it is meant to find.",
        "misconceptionId": "G9-SIMULT:d9-C"
      },
      {
        "text": "Both are sound: each of them ends at \\(x = 67\\)°, and both lines of Route \\(1\\) and the single line of Route \\(2\\) state something the figure bears out, the \\(113\\)° included",
        "correct": false,
        "feedback": "Chose both sound, since each ends at \\(67\\)°. Every line of Route \\(2\\) is a true sentence, which is not the same as a sound route: it opens by supposing the very size it has to establish, and a step that assumes its own conclusion settles nothing.",
        "misconceptionId": "G9-OTHER:d9-D"
      }
    ],
    "backward": "Judging whether a line of an argument rests on what has been established, from Chapter 11 (Ch11), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where an angle in a semicircle is shown to be a right angle.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d9-B",
        "description": "Chose Route \\(1\\) only: Route \\(2\\) must fail, because the \\(67\\)° that it ends with is not in fact the size of the angle \\(x\\)",
        "rootCause": "Wrong Value Reported — Because Route \\(2\\)'s \\(67\\)° is not the size of \\(x\\).",
        "remediation": "The route picked is the sound one and this ground is wrong: \\(67\\)° is the size of \\(x\\), and the fault in Route \\(2\\) lies in the order of its reasoning rather than in the number it reaches."
      },
      {
        "misconceptionId": "G9-SIMULT:d9-C",
        "description": "Chose Route \\(2\\) only: it settles \\(x\\) without a second step, while Route \\(1\\) calls a pair co-interior when the two angles it names are not both between the parallels",
        "rootCause": "Simultaneous Equations Substitution Error — Settling \\(x\\) in one step.",
        "remediation": "Route \\(1\\)'s pair is inside the parallels throughout: the \\(113\\)° angle lies above Q and below the upper parallel, and the angle to the left of P lies below P and above the lower parallel. Route \\(2\\) supposes the size it is meant to find."
      },
      {
        "misconceptionId": "G9-OTHER:d9-D",
        "description": "Chose Both are sound: each of them ends at \\(x = 67\\)°, and both lines of Route \\(1\\) and the single line of Route \\(2\\) state something the figure bears out, the \\(113\\)° included",
        "rootCause": "Not Yet Grouped (Grade 9) — Since each ends at \\(67\\)°.",
        "remediation": "Every line of Route \\(2\\) is a true sentence, which is not the same as a sound route: it opens by supposing the very size it has to establish, and a step that assumes its own conclusion settles nothing."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "Three lines a, b and c lie in one plane, and the line t crosses all three. The co-interior angles t makes with a and with c total \\(180\\)°. The corresponding angles t makes with b and with c are \\(118\\)° and \\(124\\)°. Which pair must be parallel, and what gives it?",
    "options": [
      {
        "text": "a and b: the line t crosses both of them, and a pair of lines cut by one crossing line must run the same way",
        "correct": false,
        "feedback": "Chose a and b. They do share the crossing line t, and that settles nothing on its own: what has to be checked is the angles t makes — equal for a corresponding or an alternate pair, \\(180\\)° for a co-interior pair — and between a and b no such pair has been given.",
        "misconceptionId": "G9-RATIO:d10-A"
      },
      {
        "text": "a and c: their co-interior pair totals \\(180\\)°, and a co-interior pair totalling \\(180\\)° makes two lines parallel",
        "correct": true,
        "feedback": "Correct. A co-interior pair totalling two right angles makes two lines parallel, so a is parallel to c. The corresponding angles at b and at c are \\(118\\)° and \\(124\\)°, which are not equal, so b is parallel to neither of them; and t meets all three lines, so t is parallel to none."
      },
      {
        "text": "No pair must be parallel: a \\(180\\)° total is what parallel lines produce, and \\(118\\)° and \\(124\\)° differ, so nothing has been settled",
        "correct": false,
        "feedback": "Chose the verdict that nothing follows. The \\(180\\)° total runs both ways: parallel lines produce it, and it also produces parallel lines, the converse being a theorem in its own right. The \\(118\\)° and \\(124\\)° do rule b out, but they say nothing about a and c.",
        "misconceptionId": "G9-OTHER:d10-C"
      },
      {
        "text": "a, b and c are all parallel: t crosses all three of them, and the angle at a is tied to the angle at c",
        "correct": false,
        "feedback": "Chose all three. The only pair settled is a and c. The \\(118\\)° and \\(124\\)° are unequal, which keeps b out, and t crosses all three lines, so t cannot be parallel to any of them.",
        "misconceptionId": "G9-SIMULT:d10-D"
      }
    ],
    "backward": "The co-interior converse, which runs from a \\(180\\)° total to parallel lines, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d10-A",
        "description": "Chose a and b: the line t crosses both of them, and a pair of lines cut by one crossing line must run the same way",
        "rootCause": "Ratio Parts or Order Mixed Up — They do share the crossing line t, and that settles nothing on its own: what has to be checked is the angles t makes — equal for a corresponding or an alternate pair, \\(180\\)° for a co-interior pair — and between a and b no such pair has been given.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OTHER:d10-C",
        "description": "Chose No pair must be parallel: a \\(180\\)° total is what parallel lines produce, and \\(118\\)° and \\(124\\)° differ, so nothing has been settled",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(180\\)° total runs both ways: parallel lines produce it, and it also produces parallel lines, the converse being a theorem in its own right.",
        "remediation": "The \\(118\\)° and \\(124\\)° do rule b out, but they say nothing about a and c."
      },
      {
        "misconceptionId": "G9-SIMULT:d10-D",
        "description": "Chose a, b and c are all parallel: t crosses all three of them, and the angle at a is tied to the angle at c",
        "rootCause": "Simultaneous Equations Substitution Error — The only pair settled is a and c.",
        "remediation": "The \\(118\\)° and \\(124\\)° are unequal, which keeps b out, and t crosses all three lines, so t cannot be parallel to any of them."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "Take only the marked angles as given; the \\(64\\)° lies between the two lines. A proof that the lines are parallel runs: \\((1)\\) the angle below P, right of the crossing line, is \\(116\\)°, vertically opposite the marked \\(116\\)°; \\((2)\\) the angles at Q along the lower line are equal, so the angle above Q, left of the crossing line, is \\(64\\)° too; \\((3)\\) that \\(64\\)° and the \\(116\\)° above P lie on the same side of it, so they are co-interior and total \\(180\\)°, making the lines parallel. Which step is the first that does not follow?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 341.056 302.681\" width=\"341.056\" height=\"302.681\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 116° above P; 64° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 116° above P; 64° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"109.456\" y1=\"106.228\" x2=\"281.056\" y2=\"106.228\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"207.628\" x2=\"231.6\" y2=\"207.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"128.704\" y1=\"242.681\" x2=\"212.353\" y2=\"71.175\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 207.224 81.691 A 27.3 27.3 0 0 0 167.956 106.228\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"169.806\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">116°</text>\n<path class=\"angle-arc\" d=\"M 173.1 207.628 A 27.3 27.3 0 0 0 157.768 183.091\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"186.637\" y=\"182.11\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">64°</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 3, whose two angles are not a co-interior pair at all",
        "correct": false,
        "feedback": "Chose step \\(3\\), which is indeed wrong and is not the first wrong step: the \\(116\\)° above P lies outside the two lines, so the pair is not co-interior however the two angles total. Step 2 has already failed, and the question asks for the earliest failure.",
        "misconceptionId": "G9-SIMULT:d11-A"
      },
      {
        "text": "Step 1, whose equality needs the two lines to be parallel first",
        "correct": false,
        "feedback": "Chose a sound step. Two lines crossing at a point make vertically opposite angles equal, and that holds whether or not any lines are parallel, so step \\(1\\) assumes nothing it has not got.",
        "misconceptionId": "G9-WRONGOP:d11-B"
      },
      {
        "text": "Step 2, which takes two angles along a straight line to be equal",
        "correct": true,
        "feedback": "Correct. The two angles at Q along the lower line lie together on a straight line, so they total \\(180\\)° rather than matching: the angle above Q on the left is \\(180\\)° − \\(64\\)° = \\(116\\)°. Step 2 is the first place the proof asserts something its earlier work does not give."
      },
      {
        "text": "No step fails: each step names a real relation and every total comes to \\(180\\)°",
        "correct": false,
        "feedback": "Chose the proof as sound. Two of its steps fail: the angles at Q along the lower line total \\(180\\)° rather than matching, and the pair in step \\(3\\) is not co-interior. A correct total can be reached by wrong steps.",
        "misconceptionId": "G9-WRONGQ:d11-D"
      }
    ],
    "backward": "Reading a proof line by line and finding the first step its earlier work does not support, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d11-A",
        "description": "Chose Step 3, whose two angles are not a co-interior pair at all",
        "rootCause": "Simultaneous Equations Substitution Error — It is indeed wrong and is not the first wrong step: the \\(116\\)° above P lies outside the two lines, so the pair is not co-interior however the two angles total.",
        "remediation": "Step 2 has already failed, and the question asks for the earliest failure."
      },
      {
        "misconceptionId": "G9-WRONGOP:d11-B",
        "description": "Chose Step 1, whose equality needs the two lines to be parallel first",
        "rootCause": "Wrong Operation Substituted — Two lines crossing at a point make vertically opposite angles equal, and that holds whether or not any lines are parallel, so step \\(1\\) assumes nothing it has not got.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGQ:d11-D",
        "description": "Chose No step fails: each step names a real relation and every total comes to \\(180\\)°",
        "rootCause": "Wrong Value Reported — Two of its steps fail: the angles at Q along the lower line total \\(180\\)° rather than matching, and the pair in step \\(3\\) is not co-interior.",
        "remediation": "A correct total can be reached by wrong steps."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "The \\(64\\)° below P and the \\(116\\)° to the right of Q both lie between the two lines; take only the marked angles as given. First proof: the two angles lie between the lines on the same side of the crossing line, so they are co-interior, they total \\(180\\)°, and a co-interior pair totalling \\(180\\)° makes two lines parallel. Second proof: the two angles are alternate angles, alternate angles at parallel lines total \\(180\\)°, and \\(64\\)° + \\(116\\)° = \\(180\\)°, so the lines are parallel. Which proof establishes it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 341.056 291.506\" width=\"341.056\" height=\"291.506\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 64° below P; 116° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 64° below P; 116° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"95.053\" x2=\"231.6\" y2=\"95.053\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"109.456\" y1=\"196.453\" x2=\"281.056\" y2=\"196.453\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"212.353\" y1=\"231.506\" x2=\"128.704\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 157.768 119.59 A 27.3 27.3 0 0 0 173.1 95.053\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"186.637\" y=\"120.571\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">64°</text>\n<path class=\"angle-arc\" d=\"M 222.556 196.453 A 27.3 27.3 0 0 0 183.289 171.916\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"220.706\" y=\"155.725\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">116°</text>\n</svg></div>",
    "options": [
      {
        "text": "Neither, since both only add two angles, and a \\(180\\)° total is a consequence of parallelism",
        "correct": false,
        "feedback": "Chose neither. A total of \\(180\\)° does both jobs: parallel lines give a co-interior pair totalling two right angles, and a co-interior pair totalling two right angles gives parallel lines, which Ch11 proves as a separate result.",
        "misconceptionId": "G9-SIMULT:d12-A"
      },
      {
        "text": "The second, whose pair is alternate, that being the relation which settles parallelism here",
        "correct": false,
        "feedback": "Chose the second proof's naming. Alternate angles lie on opposite sides of the crossing line, and these two lie on the same side, so the pair has been misnamed; and an alternate pair is in any case the pair that must be equal, not the pair that totals \\(180\\)°.",
        "misconceptionId": "G9-SIMULT:d12-B"
      },
      {
        "text": "The second, which takes the \\(180\\)° total from the two lines being parallel in the sketch",
        "correct": false,
        "feedback": "Chose the second proof's reason. Taking the \\(180\\)° total from the lines being parallel is taking the conclusion as a reason, and the sketch's arrowheads are not a given here. The total has to be read off the two marked angles instead.",
        "misconceptionId": "G9-WRONGOP:d12-C"
      },
      {
        "text": "The first, whose pair really is co-interior, so the converse of that property carries it",
        "correct": true,
        "feedback": "Correct. Both marked angles lie between the two lines and both lie to the right of the crossing line, so the pair is co-interior; \\(64\\)° + \\(116\\)° = \\(180\\)°, and a co-interior pair totalling two right angles makes the lines parallel. Every reason the first proof uses is available before parallelism is known."
      }
    ],
    "backward": "Judging whether each reason an argument cites is available before its conclusion is known, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d12-A",
        "description": "Chose Neither, since both only add two angles, and a \\(180\\)° total is a consequence of parallelism",
        "rootCause": "Simultaneous Equations Substitution Error — A total of \\(180\\)° does both jobs: parallel lines give a co-interior pair totalling two right angles, and a co-interior pair totalling two right angles gives parallel lines, which Ch11 proves as a separate result.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d12-B",
        "description": "Chose The second, whose pair is alternate, that being the relation which settles parallelism here",
        "rootCause": "Simultaneous Equations Substitution Error — Alternate angles lie on opposite sides of the crossing line, and these two lie on the same side, so the pair has been misnamed; and an alternate pair is in any case the pair that must be equal, not the pair that totals \\(180\\)°.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-WRONGOP:d12-C",
        "description": "Chose The second, which takes the \\(180\\)° total from the two lines being parallel in the sketch",
        "rootCause": "Wrong Operation Substituted — Taking the \\(180\\)° total from the lines being parallel is taking the conclusion as a reason, and the sketch's arrowheads are not a given here.",
        "remediation": "The total has to be read off the two marked angles instead."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "In one triangle the first angle measures \\((2y + 20)\\)°, the second measures \\((3x − y)\\)° and the third measures \\((x + y − 26)\\)°. The two letters are linked: \\(y\\) is \\(3\\)° more than \\(x\\). How big is the biggest of the three?",
    "options": [
      {
        "text": "\\(86\\)°",
        "correct": true,
        "feedback": "Correct. The three angles add to \\(180\\)°, so \\((2y + 20) + (3x − y) + (x + y − 26) = 180\\), which tidies to \\(4x + 2y = 186\\), that is \\(2x + y = 93\\). With \\(y = x + 3\\) this gives \\(3x = 90\\), so \\(x = 30\\) and \\(y = 33\\). The angles are \\(86\\)°, \\(57\\)° and \\(37\\)°, and the largest is \\(86\\)°."
      },
      {
        "text": "\\(57\\)°",
        "correct": false,
        "feedback": "Chose \\(57\\)°. This is \\((3x − y)\\)°, the expression carrying the largest multiple of \\(x\\). It also carries a \\(y\\) that is taken away, and once both letters are put in it comes out below the first expression.",
        "misconceptionId": "G9-OTHER:d13-B"
      },
      {
        "text": "\\(30\\)°",
        "correct": false,
        "feedback": "Chose \\(30\\)°. This is the value of \\(x\\). The expressions are built from \\(x\\) and \\(y\\), so neither letter is an angle by itself; an angle appears only when its own expression is worked out.",
        "misconceptionId": "G9-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(146\\)°",
        "correct": false,
        "feedback": "Chose \\(146\\)°. The three expressions were set against \\(360\\) instead of \\(180\\), which gives \\(2x + y = 183\\), then \\(x = 60\\), \\(y = 63\\) and \\((2y + 20)\\)° = \\(146\\)°. The angles round a point come to a full turn; the angles inside a triangle come to \\(180\\)°.",
        "misconceptionId": "G9-WRONGOP:d13-D"
      }
    ],
    "backward": "Solving two equations in two unknowns, from Chapter 6 (Ch6).",
    "forward": "Chapter 14, where an unknown angle of a polygon is found from the polygon's own total.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d13-B",
        "description": "Chose \\(57\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — This is \\((3x − y)\\)°, the expression carrying the largest multiple of \\(x\\).",
        "remediation": "It also carries a \\(y\\) that is taken away, and once both letters are put in it comes out below the first expression."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d13-C",
        "description": "Chose \\(30\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — This is the value of \\(x\\).",
        "remediation": "The expressions are built from \\(x\\) and \\(y\\), so neither letter is an angle by itself; an angle appears only when its own expression is worked out."
      },
      {
        "misconceptionId": "G9-WRONGOP:d13-D",
        "description": "Chose \\(146\\)°",
        "rootCause": "Wrong Operation Substituted — The three expressions were set against \\(360\\) instead of \\(180\\), which gives \\(2x + y = 183\\), then \\(x = 60\\), \\(y = 63\\) and \\((2y + 20)\\)° = \\(146\\)°.",
        "remediation": "The angles round a point come to a full turn; the angles inside a triangle come to \\(180\\)°."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "Among all triangles whose angles are whole numbers of degrees, look at the ones holding an obtuse angle, meaning an angle over \\(90\\)°, whose remaining two angles sit exactly \\(14\\)° apart. In such a triangle, what is the greatest size the greater of those two can reach?",
    "options": [
      {
        "text": "\\(52\\)°",
        "correct": false,
        "feedback": "Chose \\(52\\)°. The obtuse angle was taken as \\(90\\)°, leaving \\(90\\)° for the other two: twice the smaller plus \\(14\\) equals \\(90\\) gives the smaller \\(38\\) and the greater \\(52\\)°. An angle of exactly \\(90\\)° is a right angle, not an obtuse one, so the obtuse angle starts a degree further on.",
        "misconceptionId": "G9-COMPARE:d14-A"
      },
      {
        "text": "\\(51\\)°",
        "correct": true,
        "feedback": "Correct. The obtuse angle is at least \\(91\\)°, so the other two come to at most \\(89\\)°. Writing them as the smaller and the smaller plus \\(14\\) gives twice the smaller plus \\(14\\) at most \\(89\\), so the smaller is at most \\(37\\) and the greater at most \\(51\\)°; the triangle \\(92\\)°, \\(51\\)°, \\(37\\)° reaches it."
      },
      {
        "text": "\\(91\\)°",
        "correct": false,
        "feedback": "Chose \\(91\\)°. An angle of \\(91\\)° is obtuse in its own right, which would put two obtuse angles in one triangle; those two alone come to more than \\(180\\)°, and the third angle has not even been counted yet.",
        "misconceptionId": "G9-COUNT:d14-C"
      },
      {
        "text": "\\(142\\)°",
        "correct": false,
        "feedback": "Chose \\(142\\)°. The three angles were taken to come to \\(360\\)°, and from \\(360 − 90\\) the other two get \\(270\\)°: twice the smaller plus \\(14\\) equals \\(270\\) gives the smaller \\(128\\) and the greater \\(142\\). A triangle's three angles come to \\(180\\)° between them.",
        "misconceptionId": "G9-COMPARE:d14-D"
      }
    ],
    "backward": "Solving an inequality with a constant in it, from Chapter 6 (Ch6), together with whole numbers of degrees, from Chapter 1 (Ch1).",
    "forward": "Chapter 14, where limits of this kind are set on the angles of a four-sided figure.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d14-A",
        "description": "Chose \\(52\\)°",
        "rootCause": "Values Not Actually Compared — The obtuse angle was taken as \\(90\\)°, leaving \\(90\\)° for the other two: twice the smaller plus \\(14\\) equals \\(90\\) gives the smaller \\(38\\) and the greater \\(52\\)°.",
        "remediation": "An angle of exactly \\(90\\)° is a right angle, not an obtuse one, so the obtuse angle starts a degree further on."
      },
      {
        "misconceptionId": "G9-COUNT:d14-C",
        "description": "Chose \\(91\\)°",
        "rootCause": "Counting Off-By-One — An angle of \\(91\\)° is obtuse in its own right, which would put two obtuse angles in one triangle; those two alone come to more than \\(180\\)°, and the third angle has not even been counted yet.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-COMPARE:d14-D",
        "description": "Chose \\(142\\)°",
        "rootCause": "Values Not Actually Compared — The three angles were taken to come to \\(360\\)°, and from \\(360 − 90\\) the other two get \\(270\\)°: twice the smaller plus \\(14\\) equals \\(270\\) gives the smaller \\(128\\) and the greater \\(142\\).",
        "remediation": "A triangle's three angles come to \\(180\\)° between them."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "In the figure the base of triangle ABC is produced beyond A, and the exterior angle there is \\(130\\)°. The interior angle at B is marked \\(x\\), and the interior angle at C, marked \\(y\\), is \\(18\\)° more than the interior angle at A. Which pair of interior angles adds up to the \\(130\\)°?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 307.2 224.318\" width=\"307.2\" height=\"224.318\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the left-hand base vertex; marked: x at B; y at C; 130° outside the triangle on the left. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the left-hand base vertex; marked: x at B; y at C; 130° outside the triangle on the left. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.2\" y1=\"164.318\" x2=\"247.2\" y2=\"164.318\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"247.2\" y1=\"164.318\" x2=\"191.733\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"191.733\" y1=\"60\" x2=\"104.2\" y2=\"164.318\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.2\" y1=\"164.318\" x2=\"60\" y2=\"164.318\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 234.383 140.213 A 27.3 27.3 0 0 0 219.9 164.318\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"211.183\" y=\"142.677\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 174.185 80.913 A 27.3 27.3 0 0 0 204.55 84.104\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"187.385\" y=\"101.372\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 121.748 143.405 A 27.3 27.3 0 0 0 76.9 164.318\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"84.543\" y=\"122.164\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">130°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\)° at B and \\(34\\)° at C",
        "correct": false,
        "feedback": "Chose \\(16\\)° at B and \\(34\\)° at C. These differ by \\(18\\)° and come to \\(50\\)°, which is \\(180 − 130\\), the interior angle at A beside the exterior angle. The \\(18\\)° separates the angle at C from the angle at A rather than from the angle at B, and the pair that makes up the exterior angle has to come to \\(130\\)°.",
        "misconceptionId": "G9-WRONGQ:d15-A"
      },
      {
        "text": "\\(50\\)° at A and \\(80\\)° at C",
        "correct": false,
        "feedback": "Chose \\(50\\)° at A and \\(80\\)° at C. The \\(50\\)° is the interior angle at A, read correctly off the produced base, and A is the vertex that base is produced at, so it is not one of the pair; the exterior angle is made up by the angles at the other two vertices. These two do come to \\(130\\)°, so it is the vertices alone that are wrong here.",
        "misconceptionId": "G9-SIMULT:d15-B"
      },
      {
        "text": "\\(62\\)° at B and \\(68\\)° at C",
        "correct": true,
        "feedback": "Correct. The exterior angle and the interior angle at A lie along the produced base, so the angle at A is \\(180 − 130 = 50\\)°, which puts \\(y\\) at \\(50 + 18 = 68\\)°. The exterior angle is equal to the two interior opposite angles, the ones at B and C, so \\(x + 68 = 130\\) and \\(x = 62\\)°. The pair is \\(62\\)° at B and \\(68\\)° at C, and \\(62 + 68 = 130\\)."
      },
      {
        "text": "\\(112\\)° at B and \\(68\\)° at C",
        "correct": false,
        "feedback": "Chose \\(112\\)° at B and \\(68\\)° at C. The \\(68\\)° at C is right, and the two together come to \\(180\\)°, the total of all three interior angles, which would leave no angle at all at A. The total the pair has to reach is the exterior angle, \\(130\\)°.",
        "misconceptionId": "G9-SIMULT:d15-D"
      }
    ],
    "backward": "Reaching the angle beside an exterior angle along a straight line, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a triangle is fixed by measurements set out in advance.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d15-A",
        "description": "Chose \\(16\\)° at B and \\(34\\)° at C",
        "rootCause": "Wrong Value Reported — These differ by \\(18\\)° and come to \\(50\\)°, which is \\(180 − 130\\), the interior angle at A beside the exterior angle.",
        "remediation": "The \\(18\\)° separates the angle at C from the angle at A rather than from the angle at B, and the pair that makes up the exterior angle has to come to \\(130\\)°."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-B",
        "description": "Chose \\(50\\)° at A and \\(80\\)° at C",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(50\\)° is the interior angle at A, read correctly off the produced base, and A is the vertex that base is produced at, so it is not one of the pair; the exterior angle is made up by the angles at the other two vertices.",
        "remediation": "These two do come to \\(130\\)°, so it is the vertices alone that are wrong here."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-D",
        "description": "Chose \\(112\\)° at B and \\(68\\)° at C",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(68\\)° at C is right, and the two together come to \\(180\\)°, the total of all three interior angles, which would leave no angle at all at A.",
        "remediation": "The total the pair has to reach is the exterior angle, \\(130\\)°."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "Triangle ABC appears in the figure with its base carried past A, so an exterior angle \\(x\\) opens up there. B is a right angle and C measures \\(55\\)°. Three of the reasons below do support some step in this figure; one of them has no footing in it anywhere. Which one?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 196.463\" width=\"273.4\" height=\"196.463\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the left-hand base vertex; marked: a right-angle square at B; 55° at C; x outside the triangle on the left. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the left-hand base vertex; marked: a right-angle square at B; 55° at C; x outside the triangle on the left. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.2\" y1=\"136.463\" x2=\"213.4\" y2=\"136.463\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"213.4\" y1=\"136.463\" x2=\"213.4\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"213.4\" y1=\"60\" x2=\"104.2\" y2=\"136.463\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.2\" y1=\"136.463\" x2=\"60\" y2=\"136.463\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 213.4 124.503 L 201.44 124.503 L 201.44 136.463\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 191.037 75.659 A 27.3 27.3 0 0 0 213.4 87.3\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"192.559\" y=\"100.035\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">55°</text>\n<path class=\"angle-arc\" d=\"M 126.563 120.804 A 27.3 27.3 0 0 0 76.9 136.463\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"91.691\" y=\"96.788\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "angle-sum: it is of no use while the angle at A is unknown, since the right angle and the \\(55\\)° are already alternate angles across the triangle",
        "correct": false,
        "feedback": "Chose angle-sum, ruled out while the angle at A is unknown. The angle sum is what finds it: \\(180 − 90 − 55 = 35\\)°. Alternate angles need a pair of parallel lines cut by a third line before they say anything, and the two angles named here sit in one triangle.",
        "misconceptionId": "G9-SIMULT:d16-A"
      },
      {
        "text": "straight-line: it gives nothing here, since congruence fixes \\(x\\) once the right angle and the two sides beside it are known",
        "correct": false,
        "feedback": "Chose straight-line, ruled out because congruence was said to settle \\(x\\). Angles on a straight line do apply: \\(x\\) and the interior angle at A lie along the produced base, so either one gives the other. Congruence sets one triangle against another, and this figure draws a single triangle.",
        "misconceptionId": "G9-AREA:d16-B"
      },
      {
        "text": "exterior-angle: it cannot be used, because the rule holds only when neither interior opposite angle is a right angle",
        "correct": false,
        "feedback": "Chose exterior-angle, ruled out when an opposite angle is a right angle. The rule sets no condition on the kind of angle: \\(x\\) is equal to the angles at B and C added, the right angle included, which makes it \\(90 + 55 = 145\\)°.",
        "misconceptionId": "G9-WRONGOP:d16-C"
      },
      {
        "text": "corresponding: the relation needs two parallel lines with a third line crossing them, and no two lines in this figure are parallel",
        "correct": true,
        "feedback": "Correct. Corresponding angles relate a pair of parallel lines and a line crossing them; this figure holds a triangle and a produced side, with nothing drawn parallel to anything, so no step can rest on that relation. The angle sum, angles on a straight line and the exterior-angle rule each give a step here."
      }
    ],
    "backward": "Deciding whether a named fact reaches the case in hand, from Chapter 11 (Ch11).",
    "forward": "Chapter 13, where two triangles are set against each other measurement by measurement.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d16-A",
        "description": "Chose angle-sum: it is of no use while the angle at A is unknown, since the right angle and the \\(55\\)° are already alternate angles across the triangle",
        "rootCause": "Simultaneous Equations Substitution Error — Ruled out while the angle at A is unknown.",
        "remediation": "The angle sum is what finds it: \\(180 − 90 − 55 = 35\\)°. Alternate angles need a pair of parallel lines cut by a third line before they say anything, and the two angles named here sit in one triangle."
      },
      {
        "misconceptionId": "G9-AREA:d16-B",
        "description": "Chose straight-line: it gives nothing here, since congruence fixes \\(x\\) once the right angle and the two sides beside it are known",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Ruled out because congruence was said to settle \\(x\\).",
        "remediation": "Angles on a straight line do apply: \\(x\\) and the interior angle at A lie along the produced base, so either one gives the other. Congruence sets one triangle against another, and this figure draws a single triangle."
      },
      {
        "misconceptionId": "G9-WRONGOP:d16-C",
        "description": "Chose exterior-angle: it cannot be used, because the rule holds only when neither interior opposite angle is a right angle",
        "rootCause": "Wrong Operation Substituted — Ruled out when an opposite angle is a right angle.",
        "remediation": "The rule sets no condition on the kind of angle: \\(x\\) is equal to the angles at B and C added, the right angle included, which makes it \\(90 + 55 = 145\\)°."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "The figure shows a triangle with its base produced, the exterior angle marked \\(x\\) and the interior angle at that same vertex marked \\(y\\). A learner says that the exterior angle of a triangle is always greater than each of the triangle's interior angles. Which of these shows that the claim is false?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 216.03\" width=\"273.4\" height=\"216.03\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the left-hand base vertex; marked: y at A; x outside the triangle on the left. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the left-hand base vertex; marked: y at A; x outside the triangle on the left. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.2\" y1=\"156.03\" x2=\"213.4\" y2=\"156.03\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"213.4\" y1=\"156.03\" x2=\"151.037\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"151.037\" y1=\"60\" x2=\"104.2\" y2=\"156.03\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.2\" y1=\"156.03\" x2=\"60\" y2=\"156.03\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 131.5 156.03 A 27.3 27.3 0 0 0 116.168 131.493\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"139.859\" y=\"133.748\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 116.168 131.493 A 27.3 27.3 0 0 0 76.9 156.03\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"81.951\" y=\"120.425\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "A triangle with \\(114\\)° at the vertex where the base is produced, where \\(x\\) comes to \\(66\\)°, below that interior angle",
        "correct": true,
        "feedback": "Correct. \\(x\\) and \\(y\\) lie along the produced side, so \\(x = 180 − y\\); when \\(y\\) is \\(114\\)°, \\(x\\) is \\(66\\)°, which is below \\(114\\)° rather than above it. One triangle in which the claim fails is enough to bring down a claim made about every triangle."
      },
      {
        "text": "A triangle with angles \\(50\\)°, \\(60\\)° and \\(70\\)°, the base produced at the \\(50\\)° vertex, where \\(x\\) comes to \\(130\\)°",
        "correct": false,
        "feedback": "Chose the triangle with angles \\(50\\)°, \\(60\\)° and \\(70\\)°. Producing the base at the \\(50\\)° vertex gives \\(x = 130\\)°, which is above \\(70\\)°, above \\(60\\)° and above \\(50\\)°, so this triangle agrees with the claim; a case that agrees with a claim cannot show it false.",
        "misconceptionId": "G9-AREA:d17-B"
      },
      {
        "text": "A four-sided figure with one side produced, where the exterior angle is below the interior angle beside it",
        "correct": false,
        "feedback": "Chose a four-sided figure with one side produced. The claim speaks about triangles, so a four-sided figure leaves it exactly where it was, whatever the angles at that corner do; the case offered has to be a figure of the kind the claim is about.",
        "misconceptionId": "G9-INCOMPLETE:d17-C"
      },
      {
        "text": "A triangle with \\(40\\)° at the vertex where the base is produced, where \\(x\\) comes to \\(140\\)° and is set against that \\(40\\)°",
        "correct": false,
        "feedback": "Chose the triangle with \\(40\\)° at the produced vertex. The comparison is made at the right place, against the interior angle beside the exterior one, and here it comes out \\(140\\)° against \\(40\\)°, so the claim survives this triangle. The comparison tells against the claim only where the interior angle is the larger of the two.",
        "misconceptionId": "G9-COMPARE:d17-D"
      }
    ],
    "backward": "A single case that breaks a general claim, from Chapter 11 (Ch11).",
    "forward": "Chapter 14, where the angle sum of a four-sided figure is established.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d17-B",
        "description": "Chose A triangle with angles \\(50\\)°, \\(60\\)° and \\(70\\)°, the base produced at the \\(50\\)° vertex, where \\(x\\) comes to \\(130\\)°",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — \\(60\\)° and \\(70\\)°.",
        "remediation": "Producing the base at the \\(50\\)° vertex gives \\(x = 130\\)°, which is above \\(70\\)°, above \\(60\\)° and above \\(50\\)°, so this triangle agrees with the claim; a case that agrees with a claim cannot show it false."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d17-C",
        "description": "Chose A four-sided figure with one side produced, where the exterior angle is below the interior angle beside it",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The claim speaks about triangles, so a four-sided figure leaves it exactly where it was, whatever the angles at that corner do; the case offered has to be a figure of the kind the claim is about.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-COMPARE:d17-D",
        "description": "Chose A triangle with \\(40\\)° at the vertex where the base is produced, where \\(x\\) comes to \\(140\\)° and is set against that \\(40\\)°",
        "rootCause": "Values Not Actually Compared — The comparison is made at the right place, against the interior angle beside the exterior one, and here it comes out \\(140\\)° against \\(40\\)°, so the claim survives this triangle.",
        "remediation": "The comparison tells against the claim only where the interior angle is the larger of the two."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "A chase works from the \\(68\\)° angle across to \\(y\\), and then from \\(y\\) to \\(x\\). What is \\(x\\), and which two reasons does the chase use, in that order?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 332.568 293.72\" width=\"332.568\" height=\"293.72\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 68° to the right of P; y to the right of Q; x above Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 68° to the right of P; y to the right of Q; x above Q.</title>\n<line class=\"ray\" x1=\"100.968\" y1=\"96.16\" x2=\"272.568\" y2=\"96.16\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"197.56\" x2=\"231.6\" y2=\"197.56\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"131.19\" y1=\"233.72\" x2=\"201.378\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 180.153 92.027 L 186.768 96.16 L 180.153 100.294\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 193.427 L 145.8 197.56 L 139.185 201.694\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 214.068 96.16 A 27.3 27.3 0 0 0 196.995 70.848\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"226.62\" y=\"69.28\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">68°</text>\n<path class=\"angle-arc\" d=\"M 173.1 197.56 A 27.3 27.3 0 0 0 156.027 172.248\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"180.703\" y=\"174.018\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 156.027 172.248 A 27.3 27.3 0 0 0 118.5 197.56\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"122.288\" y=\"162.702\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 68\\)°, by corresponding angles at the parallel lines, which carry the \\(68\\)° across to Q, where the chase ends",
        "correct": false,
        "feedback": "Chose \\(68\\)°. That is \\(y\\), the value the first step produces, offered as though the chase were already finished. The question asks for \\(x\\), which the second step reaches from \\(y\\).",
        "misconceptionId": "G9-WRONGQ:d18-A"
      },
      {
        "text": "\\(x = 112\\)°, by corresponding angles at the parallel lines to reach \\(y\\), then the angles on a straight line at Q to reach \\(x\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) sits at Q in the position matching the \\(68\\)° angle at P, so the two are corresponding angles and \\(y = 68\\)°. Then \\(x\\) and \\(y\\) sit side by side along the lower parallel, so they add to \\(180\\)°, which gives \\(x = 180\\)° − \\(68\\)° = \\(112\\)°."
      },
      {
        "text": "\\(x = 112\\)°, by corresponding angles at the parallel lines to reach \\(y\\), then vertically opposite angles at Q to reach \\(x\\)",
        "correct": false,
        "feedback": "Chose \\(112\\)° with a vertically opposite pair at the second step. \\(x\\) and \\(y\\) sit next to each other at Q and share the ray running along the lower parallel, which makes them a linear pair adding to \\(180\\)°. The angle vertically opposite \\(y\\) is the one straight across the crossing from it, and that is not \\(x\\).",
        "misconceptionId": "G9-RATIO:d18-C"
      },
      {
        "text": "\\(x = 112\\)°, by the angles on a straight line at Q to reach \\(y\\), then corresponding angles at the parallel lines to reach \\(x\\)",
        "correct": false,
        "feedback": "Chose \\(112\\)° with the two reasons the other way round. The value is right and the order is not: the step from P to Q is the one corresponding angles license, and the step from \\(y\\) to \\(x\\) is the one the straight line at Q licenses. Swapping them attaches each reason to a pair it says nothing about.",
        "misconceptionId": "G9-ROUND:d18-D"
      }
    ],
    "backward": "Picking out a corresponding pair at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a pair of equal angles has to be named before two triangles can be matched on it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d18-A",
        "description": "Chose \\(x = 68\\)°, by corresponding angles at the parallel lines, which carry the \\(68\\)° across to Q, where the chase ends",
        "rootCause": "Wrong Value Reported — That is \\(y\\), the value the first step produces, offered as though the chase were already finished.",
        "remediation": "The question asks for \\(x\\), which the second step reaches from \\(y\\)."
      },
      {
        "misconceptionId": "G9-RATIO:d18-C",
        "description": "Chose \\(x = 112\\)°, by corresponding angles at the parallel lines to reach \\(y\\), then vertically opposite angles at Q to reach \\(x\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — \\(x\\) and \\(y\\) sit next to each other at Q and share the ray running along the lower parallel, which makes them a linear pair adding to \\(180\\)°.",
        "remediation": "The angle vertically opposite \\(y\\) is the one straight across the crossing from it, and that is not \\(x\\)."
      },
      {
        "misconceptionId": "G9-ROUND:d18-D",
        "description": "Chose \\(x = 112\\)°, by the angles on a straight line at Q to reach \\(y\\), then corresponding angles at the parallel lines to reach \\(x\\)",
        "rootCause": "Rounding or Significant Figures Error — The value is right and the order is not: the step from P to Q is the one corresponding angles license, and the step from \\(y\\) to \\(x\\) is the one the straight line at Q licenses.",
        "remediation": "Swapping them attaches each reason to a pair it says nothing about."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "A learner writes this chase. \\((1)\\) \\(y = 126\\)°, because \\(y\\) and the \\(126\\)° angle are vertically opposite. \\((2)\\) \\(n = 126\\)°, because \\(y\\) and \\(n\\) are corresponding angles at the parallel lines. \\((3)\\) \\(x = 180\\)° − \\(126\\)° = \\(54\\)°, because \\(x\\) and \\(n\\) lie together on a straight line at Q. Which is the first step that fails, if any?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 365.271 284.503\" width=\"365.271\" height=\"284.503\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 126° below P; y to the left of P; n to the left of Q; x to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 126° below P; y to the left of P; n to the left of Q; x to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"133.671\" y1=\"91.552\" x2=\"305.271\" y2=\"91.552\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"192.952\" x2=\"231.6\" y2=\"192.952\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"122.876\" y1=\"224.503\" x2=\"242.395\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 212.857 87.418 L 219.471 91.552 L 212.857 95.685\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 188.818 L 145.8 192.952 L 139.185 197.085\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 203.425 113.638 A 27.3 27.3 0 0 0 246.771 91.552\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"240.793\" y=\"133.397\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">126°</text>\n<path class=\"angle-arc\" d=\"M 192.171 91.552 A 27.3 27.3 0 0 0 203.425 113.638\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"182.16\" y=\"110.563\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 118.5 192.952 A 27.3 27.3 0 0 0 129.753 215.038\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"108.488\" y=\"211.963\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 173.1 192.952 A 27.3 27.3 0 0 0 161.847 170.865\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"183.112\" y=\"173.94\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Step \\((3)\\), which puts \\(x\\) and \\(n\\) together on a straight line at Q although they lie straight across the crossing from each other",
        "correct": false,
        "feedback": "Chose step \\((3)\\). This step is indeed unsound — \\(x\\) and \\(n\\) lie straight across the crossing at Q from each other, so they are vertically opposite and equal rather than supplementary — but step \\((1)\\) fails before it, and the question asks for the first.",
        "misconceptionId": "G9-WRONGQ:d19-A"
      },
      {
        "text": "Step \\((2)\\), which carries \\(126\\)° across from \\(y\\) to \\(n\\) by calling them corresponding angles at the parallel lines",
        "correct": false,
        "feedback": "Chose step \\((2)\\). \\(y\\) lies to the left of P and \\(n\\) lies to the left of Q, which are matching positions at the two crossings, so corresponding angles do license carrying one value to the other. The step follows; what it carries across is a value step \\((1)\\) had already got wrong.",
        "misconceptionId": "G9-STEP:d19-B"
      },
      {
        "text": "Step \\((1)\\), which calls \\(y\\) and the \\(126\\)° angle vertically opposite although they lie side by side along the upper parallel",
        "correct": true,
        "feedback": "Correct. \\(y\\) and the \\(126\\)° angle share the ray running left along the upper parallel, so they are a linear pair and \\(y = 180\\)° − \\(126\\)° = \\(54\\)°, not \\(126\\)°. A vertically opposite pair takes the angle straight across P, which is the one above P. Being the first line that fails, step \\((1)\\) is what the question asks for."
      },
      {
        "text": "No step fails: each line names a reason, and the chase ends at \\(54\\)°, which is the right size for \\(x\\)",
        "correct": false,
        "feedback": "Chose that no step fails. Every line does carry a reason, and \\(54\\)° is the right size for \\(x\\), which is what makes this chase worth reading twice: the final value is right by luck, because two separate slips in the chase happen to undo each other.",
        "misconceptionId": "G9-REARRANGE:d19-D"
      }
    ],
    "backward": "Telling a vertically opposite pair from a linear pair at one crossing, from Chapter 11 (Ch11).",
    "forward": "Chapter 13, where a proof is read line by line and the first line without support is the one that stops it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d19-A",
        "description": "Chose Step \\((3)\\), which puts \\(x\\) and \\(n\\) together on a straight line at Q although they lie straight across the crossing from each other",
        "rootCause": "Wrong Value Reported — This step is indeed unsound — \\(x\\) and \\(n\\) lie straight across the crossing at Q from each other, so they are vertically opposite and equal rather than supplementary — but step \\((1)\\) fails before it, and the question asks for the first.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-STEP:d19-B",
        "description": "Chose Step \\((2)\\), which carries \\(126\\)° across from \\(y\\) to \\(n\\) by calling them corresponding angles at the parallel lines",
        "rootCause": "Error Location Misidentified — \\(y\\) lies to the left of P and \\(n\\) lies to the left of Q, which are matching positions at the two crossings, so corresponding angles do license carrying one value to the other.",
        "remediation": "The step follows; what it carries across is a value step \\((1)\\) had already got wrong."
      },
      {
        "misconceptionId": "G9-REARRANGE:d19-D",
        "description": "Chose No step fails: each line names a reason, and the chase ends at \\(54\\)°, which is the right size for \\(x\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Every line does carry a reason, and \\(54\\)° is the right size for \\(x\\), which is what makes this chase worth reading twice: the final value is right by luck, because two separate slips in the chase happen to undo each other.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "In the chase below the second reason has been left out. \\((1)\\) \\(y = 180\\)° − \\(124\\)° = \\(56\\)°, because \\(y\\) and the \\(124\\)° angle lie together on a straight line at Q. \\((2)\\) \\(x = 56\\)°, because ______. Which reason belongs in the gap at step \\((2)\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 359.995 286.065\" width=\"359.995\" height=\"286.065\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 124° to the right of Q; y above Q; x above P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 124° to the right of Q; y above Q; x above P.</title>\n<line class=\"ray\" x1=\"60\" y1=\"92.332\" x2=\"231.6\" y2=\"92.332\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"128.395\" y1=\"193.732\" x2=\"299.995\" y2=\"193.732\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"236.004\" y1=\"226.065\" x2=\"123.991\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 88.199 L 145.8 92.332 L 139.185 96.466\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 207.58 189.599 L 214.195 193.732 L 207.58 197.866\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 241.495 193.732 A 27.3 27.3 0 0 0 198.929 171.1\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"236.347\" y=\"152.071\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">124°</text>\n<path class=\"angle-arc\" d=\"M 198.929 171.1 A 27.3 27.3 0 0 0 186.895 193.732\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"177.187\" y=\"174.055\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 130.534 69.7 A 27.3 27.3 0 0 0 118.5 92.332\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"108.791\" y=\"72.655\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Because \\(x\\) and \\(y\\) are alternate angles between the two parallel lines, and alternate angles at parallel lines are equal",
        "correct": false,
        "feedback": "Chose the alternate reason. An alternate pair lies on opposite sides of the transversal and between the two parallels. Both \\(x\\) and \\(y\\) lie on the same side of the transversal, and \\(x\\) lies outside the pair of parallels, so the pair is not alternate.",
        "misconceptionId": "G9-SIMULT:d20-A"
      },
      {
        "text": "Because the angles on a straight line at Q add up to \\(180\\)°, so taking the \\(124\\)° away from \\(180\\)° is what leaves the \\(56\\)°",
        "correct": false,
        "feedback": "Chose the straight-line reason. That is the reason step \\((1)\\) already rests on, and it settles \\(y\\) completely. Step \\((2)\\) has left Q behind and needs whatever licenses taking \\(y\\)'s value up to P.",
        "misconceptionId": "G9-OTHER:d20-B"
      },
      {
        "text": "Because a line drawn through P and parallel to the transversal would carry \\(y\\) straight up to \\(x\\), and angles lying between two parallel lines are equal to each other",
        "correct": false,
        "feedback": "Chose the extra parallel line through P. No such line is in the figure, so the reason leans on something that has not been given; the figure supplies the two parallels and the transversal, and those alone put \\(x\\) and \\(y\\) in matching positions.",
        "misconceptionId": "G9-INCOMPLETE:d20-C"
      },
      {
        "text": "Because \\(x\\) and \\(y\\) stand in matching positions at the two crossings, which makes them corresponding angles, and corresponding angles at parallel lines are equal",
        "correct": true,
        "feedback": "Correct. \\(y\\) is the angle above Q and \\(x\\) is the angle above P, so the two sit in matching positions at the two crossings. That is what makes them a corresponding pair, and a corresponding pair at parallel lines is equal, so \\(x\\) takes the \\(56\\)° that step \\((1)\\) found for \\(y\\)."
      }
    ],
    "backward": "Naming the corresponding pair that carries a value from one crossing to the other, from Chapter 11 (Ch11).",
    "forward": "Chapter 14, where a quadrilateral's opposite sides are taken as parallel and the angles that follow are named.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d20-A",
        "description": "Chose Because \\(x\\) and \\(y\\) are alternate angles between the two parallel lines, and alternate angles at parallel lines are equal",
        "rootCause": "Simultaneous Equations Substitution Error — An alternate pair lies on opposite sides of the transversal and between the two parallels.",
        "remediation": "Both \\(x\\) and \\(y\\) lie on the same side of the transversal, and \\(x\\) lies outside the pair of parallels, so the pair is not alternate."
      },
      {
        "misconceptionId": "G9-OTHER:d20-B",
        "description": "Chose Because the angles on a straight line at Q add up to \\(180\\)°, so taking the \\(124\\)° away from \\(180\\)° is what leaves the \\(56\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the reason step \\((1)\\) already rests on, and it settles \\(y\\) completely.",
        "remediation": "Step \\((2)\\) has left Q behind and needs whatever licenses taking \\(y\\)'s value up to P."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-C",
        "description": "Chose Because a line drawn through P and parallel to the transversal would carry \\(y\\) straight up to \\(x\\), and angles lying between two parallel lines are equal to each other",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — No such line is in the figure, so the reason leans on something that has not been given; the figure supplies the two parallels and the transversal, and those alone put \\(x\\) and \\(y\\) in matching positions.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "Both routes below reach \\(x = 70\\)°. Which one is sound at every step?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 328.507 294.696\" width=\"328.507\" height=\"294.696\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 110° to the left of P; y below P; n to the right of Q; x above Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 110° to the left of P; y below P; n to the right of Q; x above Q.</title>\n<line class=\"ray\" x1=\"60\" y1=\"96.648\" x2=\"231.6\" y2=\"96.648\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"96.907\" y1=\"198.048\" x2=\"268.507\" y2=\"198.048\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"196.045\" y1=\"234.696\" x2=\"132.461\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 92.515 L 145.8 96.648 L 139.185 100.781\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 176.092 193.915 L 182.707 198.048 L 176.092 202.181\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 118.5 96.648 A 27.3 27.3 0 0 0 155.137 122.302\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"117.916\" y=\"136.47\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">110°</text>\n<path class=\"angle-arc\" d=\"M 155.137 122.302 A 27.3 27.3 0 0 0 173.1 96.648\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"180.306\" y=\"120.809\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 210.007 198.048 A 27.3 27.3 0 0 0 173.369 172.394\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"206.84\" y=\"163.582\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 173.369 172.394 A 27.3 27.3 0 0 0 155.407 198.048\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"148.201\" y=\"173.887\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Route I, whose steps are a straight line at P and then an alternate pair, and both of those hold",
        "correct": true,
        "feedback": "Correct. \\(y\\) and the \\(110\\)° angle share the ray running left along the upper parallel, so they are a linear pair and \\(y = 70\\)°. Then \\(y\\) lies below P and \\(x\\) lies above Q, on opposite sides of the transversal and both between the parallels, which makes them an alternate pair; alternate angles at parallel lines are equal, so \\(x = 70\\)°."
      },
      {
        "text": "Route II, which reaches \\(70\\)° and gives a named reason at each of its two steps",
        "correct": false,
        "feedback": "Chose Route II. It does reach \\(70\\)° and it does name a reason twice, which is why it has to be read rather than counted: \\(n\\) lies to the right of Q and the \\(110\\)° angle lies to the left of P, which are not matching positions, so the pair is alternate and not corresponding. The value \\(110\\)° is right and the name attached to it is not.",
        "misconceptionId": "G9-WRONGQ:d21-B"
      },
      {
        "text": "Route II, because Route I's second step uses the two lines as parallel when nothing says they are",
        "correct": false,
        "feedback": "Chose Route II on the ground that Route I helps itself to parallelism. The single arrow on each of the two lines is what states they are parallel, so every step in either route may use it; Route I's alternate pair is licensed by exactly that.",
        "misconceptionId": "G9-SIMULT:d21-C"
      },
      {
        "text": "Both are sound, since each reaches \\(70\\)° and gives a reason at every step",
        "correct": false,
        "feedback": "Chose both. A reason on every line is what makes a chase worth checking, not what makes it sound. One of these two names a relation its pair does not stand in, so the two routes do not stand or fall together.",
        "misconceptionId": "G9-SIMULT:d21-D"
      }
    ],
    "backward": "Naming the alternate pair at a transversal, from Chapter 11 (Ch11).",
    "forward": "Chapter 15, where two routes to the same angle in a circle are compared and one of them has to be rejected.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d21-B",
        "description": "Chose Route II, which reaches \\(70\\)° and gives a named reason at each of its two steps",
        "rootCause": "Wrong Value Reported — It does reach \\(70\\)° and it does name a reason twice, which is why it has to be read rather than counted: \\(n\\) lies to the right of Q and the \\(110\\)° angle lies to the left of P, which are not matching positions, so the pair is alternate and not corresponding.",
        "remediation": "The value \\(110\\)° is right and the name attached to it is not."
      },
      {
        "misconceptionId": "G9-SIMULT:d21-C",
        "description": "Chose Route II, because Route I's second step uses the two lines as parallel when nothing says they are",
        "rootCause": "Simultaneous Equations Substitution Error — The single arrow on each of the two lines is what states they are parallel, so every step in either route may use it; Route I's alternate pair is licensed by exactly that.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d21-D",
        "description": "Chose Both are sound, since each reaches \\(70\\)° and gives a reason at every step",
        "rootCause": "Simultaneous Equations Substitution Error — A reason on every line is what makes a chase worth checking, not what makes it sound.",
        "remediation": "One of these two names a relation its pair does not stand in, so the two routes do not stand or fall together."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "The figure gives no sizes. A chase towards \\(y\\) gets this far. \\((1)\\) \\(n = x\\), because \\(x\\) and \\(n\\) are vertically opposite at P. \\((2)\\) \\(n + y = 180\\)°, because \\(n\\) and \\(y\\) are co-interior angles between the parallel lines. Which one further given would let the chase find \\(y\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 341.056 297.558\" width=\"341.056\" height=\"297.558\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x above P; n below P; y to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x above P; n below P; y to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"109.456\" y1=\"101.105\" x2=\"281.056\" y2=\"101.105\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"202.505\" x2=\"231.6\" y2=\"202.505\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"128.704\" y1=\"237.558\" x2=\"212.353\" y2=\"66.052\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 188.641 96.972 L 195.256 101.105 L 188.641 105.239\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 198.372 L 145.8 202.505 L 139.185 206.639\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 207.224 76.568 A 27.3 27.3 0 0 0 167.956 101.105\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"173.008\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 183.289 125.642 A 27.3 27.3 0 0 0 222.556 101.105\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"217.505\" y=\"136.71\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 173.1 202.505 A 27.3 27.3 0 0 0 157.768 177.968\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"181.459\" y=\"180.223\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "That \\(x = 116\\)° and \\(y = 116\\)°, which the figure's co-interior pair rules out",
        "correct": false,
        "feedback": "Chose \\(x = 116\\)° and \\(y = 116\\)°. The first half would do on its own; the second half contradicts step \\((2)\\), which puts \\(n\\) and \\(y\\) at \\(180\\)° between them and so cannot leave both \\(x\\) and \\(y\\) at \\(116\\)°.",
        "misconceptionId": "G9-PARTIAL:d22-A"
      },
      {
        "text": "That \\(x = 116\\)°, which the two steps then turn into \\(y = 64\\)°",
        "correct": true,
        "feedback": "Correct. Step \\((1)\\) carries a size from \\(x\\) to \\(n\\), and step \\((2)\\) turns that size into \\(y\\), so one number anywhere in the chain finishes it: with \\(x = 116\\)°, \\(n = 116\\)° and \\(y = 180\\)° − \\(116\\)° = \\(64\\)°."
      },
      {
        "text": "That \\(y\\) is acute, which narrows \\(y\\) without settling on any one size",
        "correct": false,
        "feedback": "Chose that \\(y\\) is acute. That does rule sizes out, since \\(y\\) would then be under \\(90\\)°, but every size from \\(1\\)° to \\(89\\)° still fits and the chase cannot settle on one of them.",
        "misconceptionId": "G9-OTHER:d22-C"
      },
      {
        "text": "That \\(x + y = 180\\)°, which the figure's own two steps already give",
        "correct": false,
        "feedback": "Chose \\(x + y = 180\\)°. That is what the chase has already established — step \\((1)\\) makes \\(n\\) equal to \\(x\\) and step \\((2)\\) makes \\(n\\) and \\(y\\) supplementary — so offering it adds nothing and the chase stalls in the same place.",
        "misconceptionId": "G9-WRONGOP:d22-D"
      }
    ],
    "backward": "Deciding what one more given adds to a relation already in hand, from Chapter 11 (Ch11).",
    "forward": "Chapter 14, where a quadrilateral needs a stated number of its angles before the rest can be found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d22-A",
        "description": "Chose That \\(x = 116\\)° and \\(y = 116\\)°, which the figure's co-interior pair rules out",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The first half would do on its own; the second half contradicts step \\((2)\\), which puts \\(n\\) and \\(y\\) at \\(180\\)° between them and so cannot leave both \\(x\\) and \\(y\\) at \\(116\\)°.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OTHER:d22-C",
        "description": "Chose That \\(y\\) is acute, which narrows \\(y\\) without settling on any one size",
        "rootCause": "Not Yet Grouped (Grade 9) — That does rule sizes out, since \\(y\\) would then be under \\(90\\)°, but every size from \\(1\\)° to \\(89\\)° still fits and the chase cannot settle on one of them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d22-D",
        "description": "Chose That \\(x + y = 180\\)°, which the figure's own two steps already give",
        "rootCause": "Wrong Operation Substituted — That is what the chase has already established — step \\((1)\\) makes \\(n\\) equal to \\(x\\) and step \\((2)\\) makes \\(n\\) and \\(y\\) supplementary — so offering it adds nothing and the chase stalls in the same place.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "\\(x\\), \\(y\\) and \\(n\\) are whole numbers of degrees, \\(y\\) is obtuse, and \\(y\\) is a multiple of \\(5\\). The chase runs: \\(n = y\\), because \\(n\\) and \\(y\\) are corresponding angles at the parallels; then \\(x = 180\\)° − \\(n\\), because \\(x\\) and \\(n\\) lie on a straight line at Q. What is the largest \\(x\\) can be?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 318.77 297.998\" width=\"318.77\" height=\"297.998\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: y above P; n above Q; x to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: y above P; n above Q; x to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"87.17\" y1=\"98.927\" x2=\"258.77\" y2=\"98.927\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"200.327\" x2=\"231.6\" y2=\"200.327\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.706\" y1=\"237.998\" x2=\"183.064\" y2=\"61.256\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 166.355 94.793 L 172.97 98.927 L 166.355 103.06\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 196.193 L 145.8 200.327 L 139.185 204.46\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 180.036 72.557 A 27.3 27.3 0 0 0 145.67 98.927\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"147.321\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 152.866 173.957 A 27.3 27.3 0 0 0 118.5 200.327\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"120.151\" y=\"166.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 173.1 200.327 A 27.3 27.3 0 0 0 152.866 173.957\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"179.256\" y=\"174.655\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(90\\)°, since \\(y\\) can be taken as \\(90\\)°, which makes \\(x = 180\\)° − \\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. An obtuse angle is more than \\(90\\)° and never \\(90\\)° itself, so \\(y = 90\\)° is outside what the question allows; the bound \\(90\\)° is approached and not reached.",
        "misconceptionId": "G9-BOUNDS:d23-A"
      },
      {
        "text": "\\(89\\)°, since the smallest \\(y\\) can be is \\(91\\)° and \\(x = 180\\)° − \\(y\\)",
        "correct": false,
        "feedback": "Chose \\(89\\)°. Only the obtuse condition was used: \\(91\\)° is the smallest whole number above \\(90\\)°, but it is not a multiple of \\(5\\), and both conditions have to hold of the same \\(y\\).",
        "misconceptionId": "G9-NUMSET:d23-B"
      },
      {
        "text": "\\(85\\)°, since the smallest \\(y\\) can be is \\(95\\)° and \\(x = 180\\)° − \\(y\\)",
        "correct": true,
        "feedback": "Correct. The chase gives \\(x = 180\\)° − \\(y\\), so \\(x\\) is largest when \\(y\\) is smallest. An obtuse \\(y\\) is more than \\(90\\)°, and the smallest multiple of \\(5\\) above \\(90\\) is \\(95\\), so \\(y = 95\\)° and \\(x = 180\\)° − \\(95\\)° = \\(85\\)°."
      },
      {
        "text": "\\(175\\)°, since that is the largest \\(y\\) can be under both conditions",
        "correct": false,
        "feedback": "Chose \\(175\\)°. That is the largest \\(y\\) can be, found by making the wrong angle as big as possible. \\(y\\) and \\(x\\) move in opposite directions here, so the largest \\(x\\) comes from the smallest \\(y\\).",
        "misconceptionId": "G9-WRONGOP:d23-D"
      }
    ],
    "backward": "Finding the extreme value a quantity can take under two conditions at once, from Chapter 6, together with locating the smallest multiple of \\(5\\) above a bound, from Chapter 1 (Ch6, Ch1).",
    "forward": "Chapter 14, where the largest an interior angle of a figure can be is settled from its angle total.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d23-A",
        "description": "Chose \\(90\\)°, since \\(y\\) can be taken as \\(90\\)°, which makes \\(x = 180\\)° − \\(90\\)°",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — An obtuse angle is more than \\(90\\)° and never \\(90\\)° itself, so \\(y = 90\\)° is outside what the question allows; the bound \\(90\\)° is approached and not reached.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-NUMSET:d23-B",
        "description": "Chose \\(89\\)°, since the smallest \\(y\\) can be is \\(91\\)° and \\(x = 180\\)° − \\(y\\)",
        "rootCause": "Number Set Classification Confused — Only the obtuse condition was used: \\(91\\)° is the smallest whole number above \\(90\\)°, but it is not a multiple of \\(5\\), and both conditions have to hold of the same \\(y\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-WRONGOP:d23-D",
        "description": "Chose \\(175\\)°, since that is the largest \\(y\\) can be under both conditions",
        "rootCause": "Wrong Operation Substituted — That is the largest \\(y\\) can be, found by making the wrong angle as big as possible.",
        "remediation": "\\(y\\) and \\(x\\) move in opposite directions here, so the largest \\(x\\) comes from the smallest \\(y\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "AB and CD are parallel. A straight line meets AB at X and CD at Y, with A and C on the same side of it. Angle AXY = \\(124\\)°. Z lies on CD beyond Y, on the far side from C, and XZ is drawn with angle XZY = \\(30\\)°. Can such a figure exist?",
    "options": [
      {
        "text": "Yes — the triangle has \\(124\\)° at Y and \\(124\\)° at X, angle AXY being its angle at X, with \\(30\\)° at Z",
        "correct": false,
        "feedback": "Chose \\(124\\)° twice. Angle AXY is at X but it is outside the triangle, on the far side of XA; the triangle's angle at X is angle YXZ. Taking the outside angle instead puts two obtuse angles into one triangle, and two angles over \\(90\\)° already pass \\(180\\)° before the third is counted.",
        "misconceptionId": "G9-COUNT:d24-A"
      },
      {
        "text": "Yes — the angles \\(56\\)°, \\(124\\)° and \\(30\\)° at Y come to \\(210\\)°, which the \\(360\\)° round Y leaves room for",
        "correct": false,
        "feedback": "Chose the three angles at Y. Only two of those sit at Y: C, Y and D lie on one straight line, so angle XYC and angle XYZ use up the whole \\(180\\)° on that side between them. The \\(30\\)° is at Z, not at Y, and the full turn at Y has nothing further to accommodate.",
        "misconceptionId": "G9-INCOMPLETE:d24-B"
      },
      {
        "text": "No — a triangle cannot hold an angle of \\(124\\)° together with two acute angles",
        "correct": false,
        "feedback": "Chose that the figure fails. One obtuse angle with two acute ones is the ordinary case for a triangle: \\(124\\)° + \\(30\\)° + \\(26\\)° = \\(180\\)°, so this triangle is as consistent as any. What a triangle cannot hold is two angles of \\(90\\)° or more.",
        "misconceptionId": "G9-AREA:d24-C"
      },
      {
        "text": "Yes — angle XYZ = \\(124\\)°, so with the \\(30\\)° at Z the third angle is \\(26\\)° and the triangle closes",
        "correct": true,
        "feedback": "Correct. Angle AXY and angle XYC are co-interior, so angle XYC = \\(180\\)° − \\(124\\)° = \\(56\\)°, and angle XYD = \\(124\\)°. Z is beyond Y on the far side from C, so angle XYZ is that \\(124\\)°. In triangle XYZ the three angles total \\(180\\)°, which leaves angle YXZ = \\(180\\)° − \\(124\\)° − \\(30\\)° = \\(26\\)°, a size an angle can have. Nothing is contradicted."
      }
    ],
    "backward": "The three angles of a triangle adding to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a triangle has to be shown to exist before two copies of it are matched.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d24-A",
        "description": "Chose Yes — the triangle has \\(124\\)° at Y and \\(124\\)° at X, angle AXY being its angle at X, with \\(30\\)° at Z",
        "rootCause": "Counting Off-By-One — Angle AXY is at X but it is outside the triangle, on the far side of XA; the triangle's angle at X is angle YXZ.",
        "remediation": "Taking the outside angle instead puts two obtuse angles into one triangle, and two angles over \\(90\\)° already pass \\(180\\)° before the third is counted."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d24-B",
        "description": "Chose Yes — the angles \\(56\\)°, \\(124\\)° and \\(30\\)° at Y come to \\(210\\)°, which the \\(360\\)° round Y leaves room for",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Only two of those sit at Y: C, Y and D lie on one straight line, so angle XYC and angle XYZ use up the whole \\(180\\)° on that side between them.",
        "remediation": "The \\(30\\)° is at Z, not at Y, and the full turn at Y has nothing further to accommodate."
      },
      {
        "misconceptionId": "G9-AREA:d24-C",
        "description": "Chose No — a triangle cannot hold an angle of \\(124\\)° together with two acute angles",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — One obtuse angle with two acute ones is the ordinary case for a triangle: \\(124\\)° + \\(30\\)° + \\(26\\)° = \\(180\\)°, so this triangle is as consistent as any.",
        "remediation": "What a triangle cannot hold is two angles of \\(90\\)° or more."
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
    "question": "The \\(118\\)° angle marked at Q is carried up to \\(y\\) at P, and a second move at P then reaches \\(x\\). Which answer gives \\(x\\) together with the relation behind each move?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 345.515 297.293\" width=\"345.515\" height=\"297.293\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 118° above Q; y above P; x to the right of P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 118° above Q; y above P; x to the right of P.</title>\n<line class=\"ray\" x1=\"113.915\" y1=\"101.458\" x2=\"285.515\" y2=\"101.458\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"202.858\" x2=\"231.6\" y2=\"202.858\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"127.491\" y1=\"237.293\" x2=\"218.025\" y2=\"67.023\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 193.101 97.325 L 199.715 101.458 L 193.101 105.592\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 198.725 L 145.8 202.858 L 139.185 206.992\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 158.617 178.754 A 27.3 27.3 0 0 0 118.5 202.858\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"121.17\" y=\"161.867\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">118°</text>\n<path class=\"angle-arc\" d=\"M 212.532 77.354 A 27.3 27.3 0 0 0 172.415 101.458\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"178.109\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 227.015 101.458 A 27.3 27.3 0 0 0 212.532 77.354\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"235.732\" y=\"79.817\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 62\\)°, by corresponding angles at the parallels for the move up to \\(y\\), then the straight line at P for the move from \\(y\\) to \\(x\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) is above P and the \\(118\\)° angle is above Q, matching positions at the two crossings, so the pair is corresponding and \\(y = 118\\)°. Then \\(x\\) is to the right of P and \\(y\\) above it, the two sharing the ray that runs up from P along the transversal and together filling one side of the upper parallel, so \\(x = 180\\)° − \\(118\\)° = \\(62\\)°."
      },
      {
        "text": "\\(x = 62\\)°, by corresponding angles at the parallels, which is the one relation both of the moves rest on",
        "correct": false,
        "feedback": "Chose one relation for both moves. Corresponding angles take the \\(118\\)° from Q up to \\(y\\) at P and stop there; passing from \\(y\\) to \\(x\\) stays at P and goes from one angle to the one beside it, which is a second relation and has to be named on its own.",
        "misconceptionId": "G9-PARTIAL:r1-B"
      },
      {
        "text": "\\(x = 62\\)°, by corresponding angles, then the straight line at P, and then a co-interior pair at P that brings back the \\(118\\)°",
        "correct": false,
        "feedback": "Chose a third move. The chase is over once \\(x = 62\\)° is reached, and the move added does not hold anyway: a co-interior pair takes one angle at each of the two crossings, and both angles named here sit at P.",
        "misconceptionId": "G9-SIMULT:r1-C"
      },
      {
        "text": "\\(x = 118\\)°, by corresponding angles at the parallels, which carry the \\(118\\)° up to P, where the chase ends",
        "correct": false,
        "feedback": "Chose \\(118\\)°. That is \\(y\\), the value the first move delivers at P, offered as though it answered the question. \\(x\\) is the angle to the right of P, which the second move reaches from \\(y\\).",
        "misconceptionId": "G9-OTHER:r1-D"
      }
    ],
    "backward": "Picking out a corresponding pair at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where each step that carries an angle round a figure is written with its own reason.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r1-B",
        "description": "Chose \\(x = 62\\)°, by corresponding angles at the parallels, which is the one relation both of the moves rest on",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Corresponding angles take the \\(118\\)° from Q up to \\(y\\) at P and stop there; passing from \\(y\\) to \\(x\\) stays at P and goes from one angle to the one beside it, which is a second relation and has to be named on its own.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-SIMULT:r1-C",
        "description": "Chose \\(x = 62\\)°, by corresponding angles, then the straight line at P, and then a co-interior pair at P that brings back the \\(118\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — The chase is over once \\(x = 62\\)° is reached, and the move added does not hold anyway: a co-interior pair takes one angle at each of the two crossings, and both angles named here sit at P.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:r1-D",
        "description": "Chose \\(x = 118\\)°, by corresponding angles at the parallels, which carry the \\(118\\)° up to P, where the chase ends",
        "rootCause": "Not Yet Grouped (Grade 9) — That is \\(y\\), the value the first move delivers at P, offered as though it answered the question.",
        "remediation": "\\(x\\) is the angle to the right of P, which the second move reaches from \\(y\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "A learner writes this chase. \\((1)\\) \\(y = 180\\)° − \\(114\\)° = \\(66\\)°, because \\(y\\) and the \\(114\\)° angle lie together on a straight line at Q. \\((2)\\) The angle above Q is \\(180\\)° − \\(66\\)° = \\(114\\)°, because it and \\(y\\) lie together on a straight line at Q. \\((3)\\) \\(x = 66\\)°, because \\(x\\) and \\(y\\) are corresponding angles. Which step fails, if any?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336.746 292.657\" width=\"336.746\" height=\"292.657\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 114° above Q; y to the left of Q; x below P. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 114° above Q; y to the left of Q; x below P. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"105.146\" y1=\"95.628\" x2=\"276.746\" y2=\"95.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"197.028\" x2=\"231.6\" y2=\"197.028\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.937\" y1=\"232.657\" x2=\"206.809\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 184.331 91.495 L 190.946 95.628 L 184.331 99.762\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 192.895 L 145.8 197.028 L 139.185 201.162\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 156.904 172.088 A 27.3 27.3 0 0 0 118.5 197.028\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"119.534\" y=\"156.583\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">114°</text>\n<path class=\"angle-arc\" d=\"M 118.5 197.028 A 27.3 27.3 0 0 0 134.696 221.968\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"110.512\" y=\"219.944\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 179.842 120.568 A 27.3 27.3 0 0 0 218.246 95.628\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"213.83\" y=\"130.867\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "No step fails: every line carries a reason and the chase reaches a value for \\(x\\)",
        "correct": false,
        "feedback": "Chose that no step fails. A reason on every line is what makes the chase readable, not what makes it sound: step \\((3)\\) names a relation its pair does not stand in, and the \\(66\\)° it reports is wrong, since \\(x\\) is the angle below P.",
        "misconceptionId": "G9-SIMULT:r2-A"
      },
      {
        "text": "Step \\((3)\\), which calls \\(x\\) and \\(y\\) corresponding angles although they are not in matching positions at the two crossings",
        "correct": true,
        "feedback": "Correct. \\(y\\) is to the left of Q and \\(x\\) is below P. The angle in the matching position to \\(y\\) is the one to the left of P, not the one below it, so \\(x\\) and \\(y\\) are not a corresponding pair; they are one interior and one exterior angle on opposite sides of the transversal, a pair with no equality to offer. The chase's own route to \\(x\\) is \\(y\\), then the angle to the left of P, then \\(x\\)."
      },
      {
        "text": "The \\(114\\)° angle itself, which the chase uses throughout without ever giving a reason for it",
        "correct": false,
        "feedback": "Chose the \\(114\\)° angle. That is the figure's given, which a chase may use without arguing for it; what has to be argued for is every size the chase derives from it.",
        "misconceptionId": "G9-INCOMPLETE:r2-C"
      },
      {
        "text": "Step \\((2)\\), which does follow but only takes the chase back to the \\(114\\)° it started from",
        "correct": false,
        "feedback": "Chose step \\((2)\\). It follows exactly as written — it and \\(y\\) do lie on one straight line at Q — and it is still of no use, because all it recovers is the \\(114\\)° the chase was given. A step that follows is not thereby a step that fails.",
        "misconceptionId": "G9-STEP:r2-D"
      }
    ],
    "backward": "Telling a corresponding pair from a pair with no relation, from Chapter 11 (Ch11).",
    "forward": "Chapter 13, where the parts of two triangles have to be matched in the right order before any of them is called equal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r2-A",
        "description": "Chose No step fails: every line carries a reason and the chase reaches a value for \\(x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — A reason on every line is what makes the chase readable, not what makes it sound: step \\((3)\\) names a relation its pair does not stand in, and the \\(66\\)° it reports is wrong, since \\(x\\) is the angle below P.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r2-C",
        "description": "Chose The \\(114\\)° angle itself, which the chase uses throughout without ever giving a reason for it",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the figure's given, which a chase may use without arguing for it; what has to be argued for is every size the chase derives from it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-STEP:r2-D",
        "description": "Chose Step \\((2)\\), which does follow but only takes the chase back to the \\(114\\)° it started from",
        "rootCause": "Error Location Misidentified — It follows exactly as written — it and \\(y\\) do lie on one straight line at Q — and it is still of no use, because all it recovers is the \\(114\\)° the chase was given.",
        "remediation": "A step that follows is not thereby a step that fails."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "The figure gives no sizes. A chase towards \\(y\\) gets this far. \\((1)\\) \\(n = x\\), because \\(x\\) and \\(n\\) are corresponding angles at the parallel lines. \\((2)\\) \\(y = 180\\)° − \\(n\\), because \\(y\\) and \\(n\\) lie together on a straight line at Q. Which one further given would let the chase find \\(y\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 396.603 292.563\" width=\"396.603\" height=\"292.563\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x to the right of P; n to the right of Q; y above Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x to the right of P; n to the right of Q; y above Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"104.071\" x2=\"231.6\" y2=\"104.071\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"165.003\" y1=\"205.471\" x2=\"336.603\" y2=\"205.471\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"278.857\" y1=\"232.563\" x2=\"117.746\" y2=\"76.979\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 99.937 L 145.8 104.071 L 139.185 108.204\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 244.188 201.337 L 250.803 205.471 L 244.188 209.604\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 173.1 104.071 A 27.3 27.3 0 0 0 126.162 85.107\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"161.384\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 278.103 205.471 A 27.3 27.3 0 0 0 231.165 186.507\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"266.386\" y=\"166.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 231.165 186.507 A 27.3 27.3 0 0 0 223.503 205.471\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"212.19\" y=\"189.87\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "That the part of the transversal between P and Q is \\(7\\) cm long",
        "correct": false,
        "feedback": "Chose the \\(7\\) cm length. A length along the transversal leaves every angle in the figure exactly as it was: the same angles arise however far apart P and Q are, so no size follows from it.",
        "misconceptionId": "G9-OTHER:r3-A"
      },
      {
        "text": "That \\(n = x\\), which the chase's own first step already supplies",
        "correct": false,
        "feedback": "Chose \\(n = x\\). That is step \\((1)\\) itself, so it adds nothing the chase does not have; the chain still holds no number and \\(y\\) stays unsettled.",
        "misconceptionId": "G9-WRONGOP:r3-B"
      },
      {
        "text": "That \\(x = 136\\)°, which the two steps then turn into \\(y = 44\\)°",
        "correct": true,
        "feedback": "Correct. The two steps tie \\(x\\), \\(n\\) and \\(y\\) together but fix no size, so one number in the chain finishes it: with \\(x = 136\\)°, step \\((1)\\) gives \\(n = 136\\)° and step \\((2)\\) gives \\(y = 180\\)° − \\(136\\)° = \\(44\\)°."
      },
      {
        "text": "That the transversal is produced beyond Q to a further point R",
        "correct": false,
        "feedback": "Chose producing the transversal beyond Q. That adds a point outside the part the chase works in and changes none of the three angles it links, so \\(y\\) is no more settled than before.",
        "misconceptionId": "G9-RATIO:r3-D"
      }
    ],
    "backward": "Deciding what one more given adds to relations already in hand, from Chapter 11 (Ch11).",
    "forward": "Chapter 15, where an angle in a circle is fixed only once one measured angle is supplied.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r3-A",
        "description": "Chose That the part of the transversal between P and Q is \\(7\\) cm long",
        "rootCause": "Not Yet Grouped (Grade 9) — A length along the transversal leaves every angle in the figure exactly as it was: the same angles arise however far apart P and Q are, so no size follows from it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:r3-B",
        "description": "Chose That \\(n = x\\), which the chase's own first step already supplies",
        "rootCause": "Wrong Operation Substituted — That is step \\((1)\\) itself, so it adds nothing the chase does not have; the chain still holds no number and \\(y\\) stays unsettled.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATIO:r3-D",
        "description": "Chose That the transversal is produced beyond Q to a further point R",
        "rootCause": "Ratio Parts or Order Mixed Up — That adds a point outside the part the chase works in and changes none of the three angles it links, so \\(y\\) is no more settled than before.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "The angle marked \\(n\\) is more than a right angle, \\(9\\) divides \\(n\\) exactly, and all three marked angles are whole numbers of degrees. From \\(n\\) the chase reaches \\(x\\) in two moves: \\(y = n\\), since \\(y\\) and \\(n\\) are alternate angles between the parallels; then \\(x = 180\\)° − \\(y\\), since \\(x\\) and \\(y\\) make up one side of the upper parallel at P. How large can \\(x\\) be?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324.547 295.582\" width=\"324.547\" height=\"295.582\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: n above Q; y below P; x to the left of P. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: n above Q; y below P; x to the left of P. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"92.947\" y1=\"97.091\" x2=\"264.547\" y2=\"97.091\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"198.491\" x2=\"231.6\" y2=\"198.491\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"133.748\" y1=\"235.582\" x2=\"190.799\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 172.132 92.958 L 178.747 97.091 L 172.132 101.225\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 194.358 L 145.8 198.491 L 139.185 202.625\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 154.236 172.527 A 27.3 27.3 0 0 0 118.5 198.491\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"121.054\" y=\"164.432\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n<path class=\"angle-arc\" d=\"M 170.311 123.055 A 27.3 27.3 0 0 0 206.047 97.091\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"203.493\" y=\"131.151\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 151.447 97.091 A 27.3 27.3 0 0 0 170.311 123.055\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"144.651\" y=\"121.863\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(261\\)°, since the angles round P come to \\(360\\)°, and \\(360\\)° − \\(99\\)° is \\(261\\)°",
        "correct": false,
        "feedback": "Chose \\(261\\)°. The \\(360\\)° belongs to the whole turn at P, and \\(x\\) and \\(y\\) lie on one side of a straight line through P, so the total they share is \\(180\\)°; taking \\(99\\)° from \\(360\\)° names an angle the figure does not contain.",
        "misconceptionId": "G9-WRONGQ:r4-A"
      },
      {
        "text": "\\(89\\)°, since the smallest \\(n\\) can be is \\(91\\)° and \\(x = 180\\)° − \\(n\\)",
        "correct": false,
        "feedback": "Chose \\(89\\)°. Only the first condition was used. \\(91\\)° is the smallest whole number above \\(90\\)°, but \\(9\\) does not divide it, and \\(n\\) has to satisfy both conditions at once.",
        "misconceptionId": "G9-PARTIAL:r4-B"
      },
      {
        "text": "\\(9\\)°, since the largest \\(n\\) can be is \\(171\\)°, which makes \\(x\\) as small as it goes",
        "correct": false,
        "feedback": "Chose \\(9\\)°. That is the smallest \\(x\\) can be, not the largest: it comes from the largest \\(n\\), and the question asks for the other end of the range.",
        "misconceptionId": "G9-WRONGQ:r4-C"
      },
      {
        "text": "\\(81\\)°, since the smallest \\(n\\) can be is \\(99\\)° and \\(x = 180\\)° − \\(n\\)",
        "correct": true,
        "feedback": "Correct. The two moves give \\(x = 180\\)° − \\(n\\), so \\(x\\) is largest when \\(n\\) is smallest. More than a right angle puts \\(n\\) above \\(90\\)°, and the smallest multiple of \\(9\\) above \\(90\\) is \\(99\\), so \\(n = 99\\)° and \\(x = 180\\)° − \\(99\\)° = \\(81\\)°."
      }
    ],
    "backward": "Finding the extreme value a quantity can take under two conditions at once, from Chapter 6, together with locating the smallest multiple of \\(9\\) above a bound, from Chapter 1 (Ch6, Ch1).",
    "forward": "Chapter 14, where the largest an interior angle of a figure can be is settled from its angle total.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r4-A",
        "description": "Chose \\(261\\)°, since the angles round P come to \\(360\\)°, and \\(360\\)° − \\(99\\)° is \\(261\\)°",
        "rootCause": "Wrong Value Reported — The \\(360\\)° belongs to the whole turn at P, and \\(x\\) and \\(y\\) lie on one side of a straight line through P, so the total they share is \\(180\\)°; taking \\(99\\)° from \\(360\\)° names an angle the figure does not contain.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-PARTIAL:r4-B",
        "description": "Chose \\(89\\)°, since the smallest \\(n\\) can be is \\(91\\)° and \\(x = 180\\)° − \\(n\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Only the first condition was used.",
        "remediation": "\\(91\\)° is the smallest whole number above \\(90\\)°, but \\(9\\) does not divide it, and \\(n\\) has to satisfy both conditions at once."
      },
      {
        "misconceptionId": "G9-WRONGQ:r4-C",
        "description": "Chose \\(9\\)°, since the largest \\(n\\) can be is \\(171\\)°, which makes \\(x\\) as small as it goes",
        "rootCause": "Wrong Value Reported — That is the smallest \\(x\\) can be, not the largest: it comes from the largest \\(n\\), and the question asks for the other end of the range.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "A learner lists four reasons they might cite about this figure. Exactly one of the four fits nothing in the figure at all. Which one, and what does the figure fail to supply?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 269.462\" width=\"281.2\" height=\"269.462\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the left; marked: 112° to the right of the crossing; x above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the left; marked: 112° to the right of the crossing; x above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"134.731\" x2=\"221.2\" y2=\"134.731\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"170.793\" y1=\"209.462\" x2=\"110.407\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 134.731 A 27.3 27.3 0 0 0 130.373 109.419\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"167.677\" y=\"94.587\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">112°</text>\n<path class=\"angle-arc\" d=\"M 130.373 109.419 A 27.3 27.3 0 0 0 113.3 134.731\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"105.697\" y=\"111.188\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "triangle-sum: it fits nothing here, since an angle sum of \\(180\\)° of that kind needs three angles enclosed by three lines, and here two lines meet at one point",
        "correct": true,
        "feedback": "Correct. The angle sum of a triangle needs three angles enclosed by three lines. This figure has two lines meeting at one point and encloses nothing, so no set of its angles stands in that relation, while the other three reasons each hold of angles here."
      },
      {
        "text": "linear-pair: it fits nothing here, since the angles beside the sloping line are a co-interior pair, which is the relation that covers them",
        "correct": false,
        "feedback": "Chose a linear pair. The angles beside the sloping line do form one, since their outer arms make a straight line; a co-interior pair needs a line crossing two others with the pair between them, and this figure has a single crossing.",
        "misconceptionId": "G9-SIMULT:r5-B"
      },
      {
        "text": "vertically-opposite: it fits nothing here, since the two lines of the figure are not perpendicular, and only then is the opposite pair equal",
        "correct": false,
        "feedback": "Chose vertically opposite. Perpendicular lines are not needed: the opposite pair at any crossing is equal, so here \\(112\\)° and the angle to the left of the crossing are equal, and so are the angles above and below it.",
        "misconceptionId": "G9-SIMULT:r5-C"
      },
      {
        "text": "at-a-point: it fits nothing here, since \\(112\\)° is the exterior angle of the figure, and the exterior-angle rule is what relates it to the rest",
        "correct": false,
        "feedback": "Chose the angles at a point. An exterior angle belongs to a triangle with a side produced, and there is no triangle here; the \\(112\\)° is one of four angles that fill the turn, so the \\(360\\)° total does hold.",
        "misconceptionId": "G9-AREA:r5-D"
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r5-B",
        "description": "Chose linear-pair: it fits nothing here, since the angles beside the sloping line are a co-interior pair, which is the relation that covers them",
        "rootCause": "Simultaneous Equations Substitution Error — The angles beside the sloping line do form one, since their outer arms make a straight line; a co-interior pair needs a line crossing two others with the pair between them, and this figure has a single crossing.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-C",
        "description": "Chose vertically-opposite: it fits nothing here, since the two lines of the figure are not perpendicular, and only then is the opposite pair equal",
        "rootCause": "Simultaneous Equations Substitution Error — Perpendicular lines are not needed: the opposite pair at any crossing is equal, so here \\(112\\)° and the angle to the left of the crossing are equal, and so are the angles above and below it.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-AREA:r5-D",
        "description": "Chose at-a-point: it fits nothing here, since \\(112\\)° is the exterior angle of the figure, and the exterior-angle rule is what relates it to the rest",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — An exterior angle belongs to a triangle with a side produced, and there is no triangle here; the \\(112\\)° is one of four angles that fill the turn, so the \\(360\\)° total does hold.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Three angles are to be fitted round one point with no gap and no overlap between them. One of them measures exactly \\(180\\)°, and of the other two, one is twice the other. Can this happen?",
    "options": [
      {
        "text": "possible: \\(90\\)°, \\(90\\)° and \\(120\\)° fill the point, a right angle twice over together with an obtuse angle",
        "correct": false,
        "feedback": "Chose \\(90\\)°, \\(90\\)° and \\(120\\)°. These three come to \\(300\\)°, which leaves a \\(60\\)° gap at the point; and none of them is the \\(180\\)° angle the question states, nor is either of the other two twice its partner.",
        "misconceptionId": "G9-GRAPHSOLVE:r6-A"
      },
      {
        "text": "possible: writing \\(x\\) for the smaller of the other two, \\(180\\)° + \\(2x + x = 360\\)° gives \\(x = 60\\)°, so the angles are \\(180\\)°, \\(120\\)° and \\(60\\)°",
        "correct": true,
        "feedback": "Correct. Writing \\(x\\) for the smaller of the other two, the third is \\(2x\\) and the three fill the turn, so \\(180\\)° + \\(2x + x = 360\\)°, giving \\(3x = 180\\)° and \\(x = 60\\)°. The angles are \\(180\\)°, \\(120\\)° and \\(60\\)°, which total \\(360\\)° and meet both conditions."
      },
      {
        "text": "possible: \\(180\\)°, \\(115\\)° and \\(55\\)° meet at the point, since the three of them sit inside one full turn",
        "correct": false,
        "feedback": "Chose \\(180\\)°, \\(115\\)° and \\(55\\)°. The total is \\(350\\)°, which leaves a \\(10\\)° gap; and \\(115\\)° is not twice \\(55\\)°, which is \\(110\\)°, so the stated condition is broken as well.",
        "misconceptionId": "G9-GRAPHSOLVE:r6-C"
      },
      {
        "text": "impossible: an angle of exactly \\(180\\)° is a straight angle, so its two arms lie in one line and there is no angle there to count",
        "correct": false,
        "feedback": "Chose impossible. A \\(180\\)° angle is a real angle: its two arms lie along one line, and three rays from a point can be placed so that two of them are opposite. Three angles at a point only need to total \\(360\\)°, and one of them may be \\(180\\)°.",
        "misconceptionId": "G9-WRONGOP:r6-D"
      }
    ],
    "backward": "A full turn measuring \\(360\\)° and a straight angle \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHSOLVE:r6-A",
        "description": "Chose possible: \\(90\\)°, \\(90\\)° and \\(120\\)° fill the point, a right angle twice over together with an obtuse angle",
        "rootCause": "Missing Solution When Reading a Graph — \\(90\\)° and \\(120\\)°.",
        "remediation": "These three come to \\(300\\)°, which leaves a \\(60\\)° gap at the point; and none of them is the \\(180\\)° angle the question states, nor is either of the other two twice its partner."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:r6-C",
        "description": "Chose possible: \\(180\\)°, \\(115\\)° and \\(55\\)° meet at the point, since the three of them sit inside one full turn",
        "rootCause": "Missing Solution When Reading a Graph — \\(115\\)° and \\(55\\)°.",
        "remediation": "The total is \\(350\\)°, which leaves a \\(10\\)° gap; and \\(115\\)° is not twice \\(55\\)°, which is \\(110\\)°, so the stated condition is broken as well."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-D",
        "description": "Chose impossible: an angle of exactly \\(180\\)° is a straight angle, so its two arms lie in one line and there is no angle there to count",
        "rootCause": "Wrong Operation Substituted — A \\(180\\)° angle is a real angle: its two arms lie along one line, and three rays from a point can be placed so that two of them are opposite.",
        "remediation": "Three angles at a point only need to total \\(360\\)°, and one of them may be \\(180\\)°."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "Triangle ABC has its base carried on beyond B, where the angle outside the triangle measures \\(132\\)°. Inside, the mark \\(x\\) sits at A and the mark \\(x + 24\\) at C. Name the two angles which make up the \\(132\\)°.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 187.12\" width=\"273.4\" height=\"187.12\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the right-hand base vertex; marked: x at A; x + 24 at C; 132° outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the right-hand base vertex; marked: x at A; x + 24 at C; 132° outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"127.12\" x2=\"169.2\" y2=\"127.12\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"127.12\" x2=\"108.765\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"108.765\" y1=\"60\" x2=\"60\" y2=\"127.12\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"127.12\" x2=\"213.4\" y2=\"127.12\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 127.12 A 27.3 27.3 0 0 0 76.047 105.033\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"95.6\" y=\"108.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 98.19 74.56 A 18 18 0 0 0 120.81 73.38\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"110.3\" y=\"90\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">x + 24</text>\n<path class=\"angle-arc\" d=\"M 196.5 127.12 A 27.3 27.3 0 0 0 150.933 106.832\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"188.024\" y=\"84.841\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">132°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(54\\)° at A together with \\(48\\)° at B",
        "correct": false,
        "feedback": "Chose \\(54\\)° at A together with \\(48\\)° at B. Both values do belong to the figure, and they come to \\(102\\)°, which is the exterior angle at C rather than the one at B; each exterior angle is made up by the two interior angles away from its own vertex, and B is the vertex in question here.",
        "misconceptionId": "G9-WRONGQ:r7-A"
      },
      {
        "text": "\\(78\\)° at C together with the whole \\(132\\)°",
        "correct": false,
        "feedback": "Chose \\(78\\)° at C together with the whole \\(132\\)°. One of the two interior angles has been paired with the total they make up rather than with the other angle; the \\(132\\)° is what the pair comes to, so putting it alongside a member of the pair counts it twice.",
        "misconceptionId": "G9-WRONGQ:r7-B"
      },
      {
        "text": "\\(54\\)° at A together with \\(78\\)° at C",
        "correct": true,
        "feedback": "Correct. The exterior angle at B is equal to the two interior opposite angles added, so \\(x + (x + 24) = 132\\), which is \\(2x = 108\\) and \\(x = 54\\). The angles are \\(54\\)° at A and \\(78\\)° at C, and \\(54 + 78 = 132\\)."
      },
      {
        "text": "\\(102\\)° at A together with \\(78\\)° at C",
        "correct": false,
        "feedback": "Chose \\(102\\)° at A together with \\(78\\)° at C. These come to \\(180\\)°, the total of the three interior angles, which would leave nothing at B; and \\(102\\)° is the exterior angle at C, not an interior angle of the triangle at all.",
        "misconceptionId": "G9-AREA:r7-D"
      }
    ],
    "backward": "Recovering the parts of a total marked in a figure, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a triangle is fixed by measurements set out in advance.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r7-A",
        "description": "Chose \\(54\\)° at A together with \\(48\\)° at B",
        "rootCause": "Wrong Value Reported — Both values do belong to the figure, and they come to \\(102\\)°, which is the exterior angle at C rather than the one at B; each exterior angle is made up by the two interior angles away from its own vertex, and B is the vertex in question here.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:r7-B",
        "description": "Chose \\(78\\)° at C together with the whole \\(132\\)°",
        "rootCause": "Wrong Value Reported — One of the two interior angles has been paired with the total they make up rather than with the other angle; the \\(132\\)° is what the pair comes to, so putting it alongside a member of the pair counts it twice.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-AREA:r7-D",
        "description": "Chose \\(102\\)° at A together with \\(78\\)° at C",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — These come to \\(180\\)°, the total of the three interior angles, which would leave nothing at B; and \\(102\\)° is the exterior angle at C, not an interior angle of the triangle at all.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "A triangle holds one obtuse angle, above \\(90\\)°, and two further angles lying \\(4\\)° apart, every one of them a whole number of degrees. How large can the larger of that pair be?",
    "options": [
      {
        "text": "\\(42\\)°",
        "correct": false,
        "feedback": "Chose \\(42\\)°. This is as large as the smaller angle of the pair may be, the one lying \\(4\\)° behind the other. What the question asks for is the larger of the pair, which sits \\(4\\)° beyond the value chosen here.",
        "misconceptionId": "G9-SIMULT:r8-A"
      },
      {
        "text": "\\(44\\)°",
        "correct": false,
        "feedback": "Chose \\(44\\)°. The remaining two angles were taken to be equal, at \\(44\\)° each, which sets aside the \\(4\\)° gap the question states. Nothing here makes the triangle isosceles, and the two angles are expressly different in size.",
        "misconceptionId": "G9-AREA:r8-B"
      },
      {
        "text": "\\(47\\)°",
        "correct": false,
        "feedback": "Chose \\(47\\)°. The obtuse angle was taken as \\(90\\)°, leaving \\(90\\)° for the remaining two: \\(2x + 4\\) equal to \\(90\\) gives \\(x\\) as \\(43\\) and the larger angle as \\(47\\)°. An angle of exactly \\(90\\)° is a right angle, so an obtuse angle has to begin a degree beyond it.",
        "misconceptionId": "G9-COMPARE:r8-C"
      },
      {
        "text": "\\(46\\)°",
        "correct": true,
        "feedback": "Correct. An obtuse angle of whole degrees is at least \\(91\\)°, which leaves the remaining two at most \\(89\\)° between them. Call the smaller one \\(x\\); then \\(x\\) and \\(x + 4\\) come to \\(2x + 4\\), which is at most \\(89\\), so \\(x\\) is at most \\(42\\) and the larger angle at most \\(46\\)°; the triangle \\(92\\)°, \\(46\\)°, \\(42\\)° reaches it."
      }
    ],
    "backward": "Solving an inequality with a constant in it, from Chapter 6 (Ch6), together with whole numbers of degrees, from Chapter 1 (Ch1).",
    "forward": "Chapter 14, where a limit of this kind is set on an angle of a polygon.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r8-A",
        "description": "Chose \\(42\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — This is as large as the smaller angle of the pair may be, the one lying \\(4\\)° behind the other.",
        "remediation": "What the question asks for is the larger of the pair, which sits \\(4\\)° beyond the value chosen here."
      },
      {
        "misconceptionId": "G9-AREA:r8-B",
        "description": "Chose \\(44\\)°",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The remaining two angles were taken to be equal, at \\(44\\)° each, which sets aside the \\(4\\)° gap the question states.",
        "remediation": "Nothing here makes the triangle isosceles, and the two angles are expressly different in size."
      },
      {
        "misconceptionId": "G9-COMPARE:r8-C",
        "description": "Chose \\(47\\)°",
        "rootCause": "Values Not Actually Compared — The obtuse angle was taken as \\(90\\)°, leaving \\(90\\)° for the remaining two: \\(2x + 4\\) equal to \\(90\\) gives \\(x\\) as \\(43\\) and the larger angle as \\(47\\)°.",
        "remediation": "An angle of exactly \\(90\\)° is a right angle, so an obtuse angle has to begin a degree beyond it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "The sketch marks \\(104\\)° to the left of P and \\(104\\)° to the right of Q, both between the two lines; take only the marked angles as given. A proof that the lines are parallel runs: \\((1)\\) the two \\(104\\)° angles are corresponding, since each of them lies between the two lines; \\((2)\\) because the lines are parallel, corresponding angles are equal, and these two are equal; \\((3)\\) so the two lines are parallel. Which step is the first that does not follow?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 316.882 297.083\" width=\"316.882\" height=\"297.083\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 104° to the left of P; 104° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 104° to the left of P; 104° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"97.842\" x2=\"231.6\" y2=\"97.842\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"85.282\" y1=\"199.242\" x2=\"256.882\" y2=\"199.242\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"180.517\" y1=\"237.083\" x2=\"136.365\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 118.5 97.842 A 27.3 27.3 0 0 0 152.404 124.331\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"115.533\" y=\"136.582\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">104°</text>\n<path class=\"angle-arc\" d=\"M 198.382 199.242 A 27.3 27.3 0 0 0 164.477 172.752\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"201.349\" y=\"160.501\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">104°</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 1, since corresponding angles lie on the same side of the crossing line",
        "correct": true,
        "feedback": "Correct. One \\(104\\)° lies to the left of the crossing line and the other to the right, so the pair is alternate rather than corresponding; lying between the two lines is not what makes a pair corresponding. Step 1 misnames the pair before anything else goes wrong."
      },
      {
        "text": "Step 2, which gives the parallelism as the reason for the equality it needs",
        "correct": false,
        "feedback": "Chose step \\(2\\), which does lean on the parallelism it is proving — a real fault, and not the first one. Step 1 has already named the pair wrongly, and the question asks for the earliest failure.",
        "misconceptionId": "G9-STEP:r9-B"
      },
      {
        "text": "Step 3, since equal angles at the two crossings leave the lines free to meet",
        "correct": false,
        "feedback": "Chose the conclusion. Step 3 is where the proof could have been sound: equal alternate angles do make two lines parallel, so the trouble lies in how the earlier steps reached the equality, not in the conclusion drawn from it.",
        "misconceptionId": "G9-OTHER:r9-C"
      },
      {
        "text": "No step fails: the angles are equal, and equal alternate angles of \\(104\\)° make two lines parallel",
        "correct": false,
        "feedback": "Chose the proof as sound. Two steps fail: the pair is alternate rather than corresponding, and the equality is taken from the parallelism rather than from the marked angles. The conclusion happens to be true, which is not the same as proved.",
        "misconceptionId": "G9-WRONGQ:r9-D"
      }
    ],
    "backward": "Checking a proof's steps in order, and that a true conclusion does not make the steps sound, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r9-B",
        "description": "Chose Step 2, which gives the parallelism as the reason for the equality it needs",
        "rootCause": "Error Location Misidentified — It does lean on the parallelism it is proving — a real fault, and not the first one.",
        "remediation": "Step 1 has already named the pair wrongly, and the question asks for the earliest failure."
      },
      {
        "misconceptionId": "G9-OTHER:r9-C",
        "description": "Chose Step 3, since equal angles at the two crossings leave the lines free to meet",
        "rootCause": "Not Yet Grouped (Grade 9) — Step 3 is where the proof could have been sound: equal alternate angles do make two lines parallel, so the trouble lies in how the earlier steps reached the equality, not in the conclusion drawn from it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGQ:r9-D",
        "description": "Chose No step fails: the angles are equal, and equal alternate angles of \\(104\\)° make two lines parallel",
        "rootCause": "Wrong Value Reported — Two steps fail: the pair is alternate rather than corresponding, and the equality is taken from the parallelism rather than from the marked angles.",
        "remediation": "The conclusion happens to be true, which is not the same as proved."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "The \\(58\\)° left of P and the \\(122\\)° above Q both lie between the two lines, left of the crossing line; take only the marked angles as given. Anil argues: the two are co-interior and total \\(180\\)°, and a co-interior pair totalling \\(180\\)° makes two lines parallel. Bina argues: \\(58\\)° + \\(122\\)° = \\(180\\)°, so the lines cannot meet on the left of the crossing line, since the triangle formed there would already have two angles totalling \\(180\\)°. Which argument establishes that the lines are parallel?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354.962 287.548\" width=\"354.962\" height=\"287.548\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 58° to the left of P; 122° above Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 58° to the left of P; 122° above Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"123.362\" y1=\"93.074\" x2=\"294.962\" y2=\"93.074\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"194.474\" x2=\"231.6\" y2=\"194.474\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"125.133\" y1=\"227.548\" x2=\"229.829\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 181.862 93.074 A 27.3 27.3 0 0 0 194.695 116.226\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"166.962\" y=\"116.465\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">58°</text>\n<path class=\"angle-arc\" d=\"M 160.267 171.322 A 27.3 27.3 0 0 0 118.5 194.474\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"122.82\" y=\"153.016\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">122°</text>\n</svg></div>",
    "options": [
      {
        "text": "Bina's, since ruling out a meeting on the left is what parallelism amounts to",
        "correct": false,
        "feedback": "Chose Bina's conclusion as enough. Parallel means the two lines do not meet on either side, and her argument as she gives it rules out only the left. It would have to be run again on the right — where the co-interior angles also total \\(180\\)° — before it reached parallelism.",
        "misconceptionId": "G9-BOUNDS:r10-A"
      },
      {
        "text": "Anil's, whose converse delivers parallelism itself and not a fact about one side",
        "correct": true,
        "feedback": "Correct. A co-interior pair totalling two right angles makes the two lines parallel, and parallel means they never meet, on either side. Anil's one step reaches that conclusion, where Bina's reaches less."
      },
      {
        "text": "Bina's, since Anil leans on a converse, which cannot be used as a reason at all",
        "correct": false,
        "feedback": "Chose to reject Anil's for citing a converse. A converse is a separate statement, and this one is proved: Ch11 establishes that co-interior angles totalling two right angles make lines parallel without appeal to the parallel postulate, so it may be cited like any other result.",
        "misconceptionId": "G9-INCOMPLETE:r10-C"
      },
      {
        "text": "Neither, since whether two lines ever meet cannot be settled by any total of two angles",
        "correct": false,
        "feedback": "Chose neither. An angle total can settle it, which is exactly what the converse of the co-interior property says; Bina's triangle argument is a second route to part of the same conclusion.",
        "misconceptionId": "G9-RATIO:r10-D"
      }
    ],
    "backward": "The co-interior converse as a result that may be cited, and what a proof must reach to be finished, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:r10-A",
        "description": "Chose Bina's, since ruling out a meeting on the left is what parallelism amounts to",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — Parallel means the two lines do not meet on either side, and her argument as she gives it rules out only the left.",
        "remediation": "It would have to be run again on the right — where the co-interior angles also total \\(180\\)° — before it reached parallelism."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r10-C",
        "description": "Chose Bina's, since Anil leans on a converse, which cannot be used as a reason at all",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — A converse is a separate statement, and this one is proved: Ch11 establishes that co-interior angles totalling two right angles make lines parallel without appeal to the parallel postulate, so it may be cited like any other result.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATIO:r10-D",
        "description": "Chose Neither, since whether two lines ever meet cannot be settled by any total of two angles",
        "rootCause": "Ratio Parts or Order Mixed Up — An angle total can settle it, which is exactly what the converse of the co-interior property says; Bina's triangle argument is a second route to part of the same conclusion.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "Five straight rods all have one end bolted at the point O, their other ends being A, B, C, D and E, met in that order as you turn anticlockwise, with OD and OA running in exactly opposite directions. The figure gives the sizes of three of the openings between neighbouring rods. Taking each pair of rods once and measuring the angle between that pair the shorter way round O, how many of the ten angles so measured are obtuse?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 247.548\" width=\"281.2\" height=\"247.548\" role=\"img\" aria-label=\"5 rays from one point, drawn in order round the point; marked: 40° between the first and second rays; 105° between the second and third rays; 70° between the fourth and fifth rays.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>5 rays from one point, drawn in order round the point; marked: 40° between the first and second rays; 105° between the second and third rays; 70° between the fourth and fifth rays.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"111.809\" x2=\"221.2\" y2=\"111.809\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"111.809\" x2=\"202.343\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"111.809\" x2=\"74.576\" y2=\"65.578\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"111.809\" x2=\"60\" y2=\"111.809\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"111.809\" x2=\"113.033\" y2=\"187.548\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 111.809 A 27.3 27.3 0 0 0 161.513 94.261\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.99\" y=\"95.288\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">40°</text>\n<path class=\"angle-arc\" d=\"M 161.513 94.261 A 27.3 27.3 0 0 0 118.237 96.15\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"138.785\" y=\"70.248\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">105°</text>\n<path class=\"angle-arc\" d=\"M 113.3 111.809 A 27.3 27.3 0 0 0 131.263 137.462\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"101.263\" y=\"139.353\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">70°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(1\\) angle",
        "correct": false,
        "feedback": "Only the three marked angles have been looked at, and of those just \\(105\\)° is obtuse. The two unmarked ones are COD = \\(180 − 40 − 105 = 35\\)° and EOA = \\(360 − 180 − 70 = 110\\)°, and every pair of rods bounds an angle whether it carries a mark or not.",
        "misconceptionId": "G9-INCOMPLETE:r11-A"
      },
      {
        "text": "\\(7\\) angles",
        "correct": false,
        "feedback": "The straight angle AOD has been counted in with the obtuse ones. AOD measures \\(40 + 105 + 35 = 180\\)°, and the obtuse class stops short of \\(180\\)°, so a straight angle does not belong to it.",
        "misconceptionId": "G9-COUNT:r11-B"
      },
      {
        "text": "\\(6\\) angles",
        "correct": true,
        "feedback": "Correct. The ten angles are AOB = \\(40\\)°, BOC = \\(105\\)°, COD = \\(35\\)°, DOE = \\(70\\)°, AOC = \\(145\\)°, BOD = \\(140\\)°, COE = \\(105\\)°, AOD = \\(180\\)°, BOE = \\(150\\)° and AOE = \\(110\\)°. Six of them — \\(105\\)°, \\(105\\)°, \\(110\\)°, \\(140\\)°, \\(145\\)° and \\(150\\)° — lie between \\(90\\)° and \\(180\\)°."
      },
      {
        "text": "\\(12\\) angles",
        "correct": false,
        "feedback": "Each obtuse angle has been counted twice, once from each of its two arms, \\(6 × 2 = 12\\). An angle stays one angle however many of its arms you start from.",
        "misconceptionId": "G9-COUNT:r11-D"
      }
    ],
    "backward": "That the angles round a point fill \\(360\\)° and those along a straight line fill \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r11-A",
        "description": "Chose \\(1\\) angle",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Only the three marked angles have been looked at, and of those just \\(105\\)° is obtuse.",
        "remediation": "The two unmarked ones are COD = \\(180 − 40 − 105 = 35\\)° and EOA = \\(360 − 180 − 70 = 110\\)°, and every pair of rods bounds an angle whether it carries a mark or not."
      },
      {
        "misconceptionId": "G9-COUNT:r11-B",
        "description": "Chose \\(7\\) angles",
        "rootCause": "Counting Off-By-One — The straight angle AOD has been counted in with the obtuse ones.",
        "remediation": "AOD measures \\(40 + 105 + 35 = 180\\)°, and the obtuse class stops short of \\(180\\)°, so a straight angle does not belong to it."
      },
      {
        "misconceptionId": "G9-COUNT:r11-D",
        "description": "Chose \\(12\\) angles",
        "rootCause": "Counting Off-By-One — Each obtuse angle has been counted twice, once from each of its two arms, \\(6 × 2 = 12\\).",
        "remediation": "An angle stays one angle however many of its arms you start from."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "Both routes reach \\(134\\)°. Route \\(1\\) pairs the \\(46\\)° angle co-interior with the angle to the right of Q, and \\(y\\) is vertically opposite that. Route \\(2\\) pairs \\(y\\) itself with the \\(46\\)° angle, co-interior. Which holds?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 389.521 293.247\" width=\"389.521\" height=\"293.247\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 46° below P; y to the left of Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 46° below P; y to the left of Q.</title>\n<line class=\"ray\" x1=\"60\" y1=\"88.054\" x2=\"231.6\" y2=\"88.054\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"157.921\" y1=\"189.454\" x2=\"329.521\" y2=\"189.454\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"270.813\" y1=\"217.509\" x2=\"118.708\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 83.921 L 145.8 88.054 L 139.185 92.188\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 237.106 185.321 L 243.721 189.454 L 237.106 193.588\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 164.764 107.692 A 27.3 27.3 0 0 0 173.1 88.054\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"190.282\" y=\"106.936\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">46°</text>\n<path class=\"angle-arc\" d=\"M 216.421 189.454 A 27.3 27.3 0 0 0 262.685 209.092\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"227.466\" y=\"227.747\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "Route \\(1\\) only: Route \\(2\\) cannot work, because no single relation ever links an angle at P with an angle at Q, however those two angles are placed",
        "correct": false,
        "feedback": "Chose Route \\(1\\) only, because no one relation links an angle at P with an angle at Q. The route picked is the sound one and the ground is false: corresponding, alternate and co-interior pairs each join an angle at one crossing to an angle at the other, which is exactly what Route \\(1\\)'s own first step does.",
        "misconceptionId": "G9-INCOMPLETE:r12-A"
      },
      {
        "text": "Route \\(2\\) only: it reaches \\(134\\)° in a single line, and Route \\(1\\) takes two steps round a result that one step already gives",
        "correct": false,
        "feedback": "Chose Route \\(2\\) only, reaching \\(134\\)° in one line. Both of Route \\(1\\)'s steps are licensed, so its length is no fault; Route \\(2\\)'s one step names a co-interior pair while \\(y\\) lies outside the parallels, so the pair it names is not there, however the size comes out.",
        "misconceptionId": "G9-SIMULT:r12-B"
      },
      {
        "text": "Both are sound: both of them end at \\(134\\)°, and the two relations they name, co-interior and vertically opposite, do each occur somewhere in this figure as the arrows have it",
        "correct": false,
        "feedback": "Chose both sound, since both end at \\(134\\)°. Both relations do occur here, and what matters is whether the pair Route \\(2\\) names is one of them: \\(y\\) lies outside the parallels, so it has no co-interior partner.",
        "misconceptionId": "G9-SIMULT:r12-C"
      },
      {
        "text": "Route \\(1\\) only: it reaches the angle to the right of Q and then crosses at Q, while Route \\(2\\) names a co-interior pair with one angle outside the parallels",
        "correct": true,
        "feedback": "Correct. The \\(46\\)° angle below P and the angle to the right of Q lie between the parallels on the same side of the transversal, so that angle is \\(180\\)° − \\(46\\)° = \\(134\\)°, and \\(y\\) faces it across the crossing at Q, so \\(y = 134\\)°. Route \\(2\\) names the co-interior relation for \\(y\\) itself, and \\(y\\) lies below the lower parallel, outside the pair of parallels, where no co-interior partner exists."
      }
    ],
    "backward": "Testing each line of an argument against the figure, from Chapter 11 (Ch11), with the transversal pairs from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the interior angles of a polygon with \\(n\\) sides are totalled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r12-A",
        "description": "Chose Route \\(1\\) only: Route \\(2\\) cannot work, because no single relation ever links an angle at P with an angle at Q, however those two angles are placed",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because no one relation links an angle at P with an angle at Q.",
        "remediation": "The route picked is the sound one and the ground is false: corresponding, alternate and co-interior pairs each join an angle at one crossing to an angle at the other, which is exactly what Route \\(1\\)'s own first step does."
      },
      {
        "misconceptionId": "G9-SIMULT:r12-B",
        "description": "Chose Route \\(2\\) only: it reaches \\(134\\)° in a single line, and Route \\(1\\) takes two steps round a result that one step already gives",
        "rootCause": "Simultaneous Equations Substitution Error — Reaching \\(134\\)° in one line.",
        "remediation": "Both of Route \\(1\\)'s steps are licensed, so its length is no fault; Route \\(2\\)'s one step names a co-interior pair while \\(y\\) lies outside the parallels, so the pair it names is not there, however the size comes out."
      },
      {
        "misconceptionId": "G9-SIMULT:r12-C",
        "description": "Chose Both are sound: both of them end at \\(134\\)°, and the two relations they name, co-interior and vertically opposite, do each occur somewhere in this figure as the arrows have it",
        "rootCause": "Simultaneous Equations Substitution Error — Since both end at \\(134\\)°.",
        "remediation": "Both relations do occur here, and what matters is whether the pair Route \\(2\\) names is one of them: \\(y\\) lies outside the parallels, so it has no co-interior partner."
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
  title: "Lines and Angles — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Terms and classification, angle pairs at a point and on a line, transversal relations, converses and parallelism tests, triangle angle sum and exterior angle, angle chases with reasons — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> These questions ask you to justify as well as to compute. Some give you a chase someone else has written and ask where it first goes wrong; some ask which reason does not apply; some ask what the angle could be rather than what it is. Every question here takes two to four steps. Read every option to the end: two or three options often share a verdict and differ only in the reason offered for it, and only one of those reasons holds.</p>",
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
