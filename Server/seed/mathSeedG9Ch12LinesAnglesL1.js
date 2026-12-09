// Lines and Angles — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-lines-angles-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch12LinesAnglesL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-12-lines-angles";
const CHAPTER_NAME = "Lines and Angles";
const LEVEL = 1;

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
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "A clock's minute hand sweeps right round through \\(360\\)° in one hour, which is \\(6\\)° for each minute of time that passes. Through how many degrees does the hand turn in \\(42\\) minutes?",
    "options": [
      {
        "text": "\\(252\\)°",
        "correct": true,
        "feedback": "Correct. Each minute of time carries \\(6\\)° of the turn with it, so the \\(42\\) minutes carry \\(42 × 6 = 252\\)° between them, which is seven tenths of the complete turn."
      },
      {
        "text": "\\(42\\)°",
        "correct": false,
        "feedback": "The \\(42\\) minutes were written down again as \\(42\\)°, as though one minute of time were one degree of turn. Each minute carries \\(6\\)° of the turn, so \\(42\\) of them come to \\(42 × 6 = 252\\)°.",
        "misconceptionId": "G9-TIME:w1-B"
      },
      {
        "text": "\\(48\\)°",
        "correct": false,
        "feedback": "The two given numbers were added, \\(6 + 42 = 48\\). The \\(6\\)° belongs to every one of the \\(42\\) minutes separately, so the minutes have to be multiplied by it: \\(42 × 6 = 252\\)°.",
        "misconceptionId": "G9-TIME:w1-C"
      },
      {
        "text": "\\(318\\)°",
        "correct": false,
        "feedback": "The \\(42\\) was taken away from the full turn, \\(360 − 42 = 318\\)°. Nothing here is being subtracted, and the \\(42\\) counts minutes rather than degrees; the hand gains \\(6\\)° in each of them, so it gains \\(42 × 6 = 252\\)°.",
        "misconceptionId": "G9-WRONGQ:w1-D"
      }
    ],
    "retryHint": "Ask how many lots of \\(6\\)° the hand collects in the course of \\(42\\) minutes.",
    "backward": "Measuring a turn in degrees and multiplying a rate by the number of units it covers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:w1-B",
        "description": "Chose \\(42\\)°",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — The \\(42\\) minutes were written down again as \\(42\\)°, as though one minute of time were one degree of turn.",
        "remediation": "Each minute carries \\(6\\)° of the turn, so \\(42\\) of them come to \\(42 × 6 = 252\\)°."
      },
      {
        "misconceptionId": "G9-TIME:w1-C",
        "description": "Chose \\(48\\)°",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — The two given numbers were added, \\(6 + 42 = 48\\).",
        "remediation": "The \\(6\\)° belongs to every one of the \\(42\\) minutes separately, so the minutes have to be multiplied by it: \\(42 × 6 = 252\\)°."
      },
      {
        "misconceptionId": "G9-WRONGQ:w1-D",
        "description": "Chose \\(318\\)°",
        "rootCause": "Wrong Value Reported — The \\(42\\) was taken away from the full turn, \\(360 − 42 = 318\\)°.",
        "remediation": "Nothing here is being subtracted, and the \\(42\\) counts minutes rather than degrees; the hand gains \\(6\\)° in each of them, so it gains \\(42 × 6 = 252\\)°."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "A first move has already been made on the equation \\(3n + 24 = 180\\): the \\(24\\) has been taken from both sides, leaving \\(3n = 156\\). Finish the working and give \\(n\\).",
    "options": [
      {
        "text": "\\(n = 60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). The \\(180\\) was divided by \\(3\\) and the \\(24\\) was never used at all; putting \\(60\\) back gives \\(3 × 60 + 24 = 204\\), not \\(180\\).",
        "misconceptionId": "G9-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(n = 52\\)",
        "correct": true,
        "feedback": "Correct. Taking \\(24\\) from both sides gives \\(3n = 156\\), and dividing by \\(3\\) gives \\(n = 52\\); checking, \\(3 × 52 + 24 = 156 + 24 = 180\\)."
      },
      {
        "text": "\\(n = 36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). The dividing was done before the subtracting: \\(180 ÷ 3 = 60\\), and \\(24\\) was then taken off that. Clear the added term first, then divide.",
        "misconceptionId": "G9-OTHER:w2-C"
      },
      {
        "text": "\\(n = 68\\)",
        "correct": false,
        "feedback": "Chose \\(68\\). The \\(24\\) was added to \\(180\\) instead of taken from it, giving \\(3n = 204\\). The \\(24\\) stands on the same side as \\(3n\\), so it comes off that side.",
        "misconceptionId": "G9-WRONGOP:w2-D"
      }
    ],
    "retryHint": "Deal with the term that is added before you divide, and test your value in the equation you were given.",
    "backward": "Solving a linear equation in one unknown, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w2-A",
        "description": "Chose \\(n = 60\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The \\(180\\) was divided by \\(3\\) and the \\(24\\) was never used at all; putting \\(60\\) back gives \\(3 × 60 + 24 = 204\\), not \\(180\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:w2-C",
        "description": "Chose \\(n = 36\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The dividing was done before the subtracting: \\(180 ÷ 3 = 60\\), and \\(24\\) was then taken off that.",
        "remediation": "Clear the added term first, then divide."
      },
      {
        "misconceptionId": "G9-WRONGOP:w2-D",
        "description": "Chose \\(n = 68\\)",
        "rootCause": "Wrong Operation Substituted — The \\(24\\) was added to \\(180\\) instead of taken from it, giving \\(3n = 204\\).",
        "remediation": "The \\(24\\) stands on the same side as \\(3n\\), so it comes off that side."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "The points A, O and B lie on a straight line, in that order, and the ray OC is drawn on one side of AB with angle AOC = \\(47\\)°. How big is angle COB?",
    "options": [
      {
        "text": "\\(47\\)°, since the ray OC cuts the straight angle at O into two angles of one size",
        "correct": false,
        "feedback": "Chose \\(47\\)°, with OC cutting the straight angle into two angles of one size. Nothing in the question puts OC halfway: the \\(47\\)° is handed to one of the two angles, and what the straight line still has left goes to the other.",
        "misconceptionId": "G9-OTHER:w3-A"
      },
      {
        "text": "\\(313\\)°, since the angles at the point O make up one full turn: \\(360\\)° − \\(47\\)° = \\(313\\)°",
        "correct": false,
        "feedback": "Chose \\(313\\)° from \\(360\\)° − \\(47\\)°. A full turn is the total of all the angles right round O, while angle AOC and angle COB together cover only the half-turn on one side of AB, so \\(180\\)° is the total to work from.",
        "misconceptionId": "G9-ROUND:w3-B"
      },
      {
        "text": "\\(133\\)°, since angle AOC and angle COB sit side by side on the straight line AB: \\(180\\)° − \\(47\\)° = \\(133\\)°",
        "correct": true,
        "feedback": "Correct. A, O and B lie on one straight line, so angle AOC and angle COB together make a straight angle of \\(180\\)°, which leaves angle COB = \\(180\\)° − \\(47\\)° = \\(133\\)°."
      },
      {
        "text": "\\(43\\)°, since the two angles at O between them make up one right angle, which leaves \\(90\\)° − \\(47\\)° = \\(43\\)° for angle COB",
        "correct": false,
        "feedback": "Chose \\(43\\)° from \\(90\\)° − \\(47\\)°. The two angles are laid out along a straight line rather than inside a square corner, so the total to share between them is \\(180\\)°; \\(90\\)° would be the total only if OA and OB were at right angles to each other.",
        "misconceptionId": "G9-WRONGQ:w3-D"
      }
    ],
    "retryHint": "Decide what angle A, O and B make at O before you take the \\(47\\)° away from anything.",
    "backward": "Finding the second of two angles on a straight line, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the interior angles of a polygon with \\(n\\) sides are totalled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w3-A",
        "description": "Chose \\(47\\)°, since the ray OC cuts the straight angle at O into two angles of one size",
        "rootCause": "Not Yet Grouped (Grade 9) — With OC cutting the straight angle into two angles of one size.",
        "remediation": "Nothing in the question puts OC halfway: the \\(47\\)° is handed to one of the two angles, and what the straight line still has left goes to the other."
      },
      {
        "misconceptionId": "G9-ROUND:w3-B",
        "description": "Chose \\(313\\)°, since the angles at the point O make up one full turn: \\(360\\)° − \\(47\\)° = \\(313\\)°",
        "rootCause": "Rounding or Significant Figures Error — A full turn is the total of all the angles right round O, while angle AOC and angle COB together cover only the half-turn on one side of AB, so \\(180\\)° is the total to work from.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-WRONGQ:w3-D",
        "description": "Chose \\(43\\)°, since the two angles at O between them make up one right angle, which leaves \\(90\\)° − \\(47\\)° = \\(43\\)° for angle COB",
        "rootCause": "Wrong Value Reported — The two angles are laid out along a straight line rather than inside a square corner, so the total to share between them is \\(180\\)°; \\(90\\)° would be the total only if OA and OB were at right angles to each other.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "Two parallel lines are cut by a straight line, and one of the two co-interior angles is \\(118\\)°. How big is the other angle of that pair, and what gives it?",
    "options": [
      {
        "text": "\\(124\\)°, because the four angles at one crossing make a full turn, so removing the \\(118\\)° and the equal angle opposite it leaves \\(360\\)° − \\(118\\)° − \\(118\\)° = \\(124\\)°",
        "correct": false,
        "feedback": "Chose \\(124\\)° from a full turn. The \\(360\\)° is the total of all four angles at one crossing, and what that subtraction leaves is the total of the remaining two of them rather than one angle. A co-interior pair takes one angle from each of the two crossings and totals \\(180\\)°, which gives \\(62\\)°.",
        "misconceptionId": "G9-WRONGQ:w4-A"
      },
      {
        "text": "\\(62\\)°, because the two co-interior angles lie along one straight line at a single crossing, so they total \\(180\\)° and the other is \\(62\\)°",
        "correct": false,
        "feedback": "Chose \\(62\\)° from a straight line at a single crossing. The value is right and the reason is not: a co-interior pair has one angle at each crossing, not two at the same one. The pair that lies along one straight line at a single crossing is a linear pair, which totals \\(180\\)° as well, which is why the arithmetic still came out.",
        "misconceptionId": "G9-SIMULT:w4-B"
      },
      {
        "text": "\\(118\\)°, because co-interior angles at two parallel lines are an equal pair, so the other matches the \\(118\\)° exactly",
        "correct": false,
        "feedback": "Chose \\(118\\)° from an equal pair. Co-interior angles are the pair that totals \\(180\\)°; the equal pairs at two parallel lines are the alternate pair, on opposite sides of the crossing line, and the corresponding pair, in matching positions.",
        "misconceptionId": "G9-SIMULT:w4-C"
      },
      {
        "text": "\\(62\\)°, because co-interior angles at two parallel lines total \\(180\\)°, so the other is \\(180\\)° − \\(118\\)° = \\(62\\)°",
        "correct": true,
        "feedback": "Correct. A co-interior pair has one angle at each of the two parallel lines, both between the parallels and both on the same side of the crossing line, and such a pair totals two right angles; so the other angle is \\(180\\)° − \\(118\\)° = \\(62\\)°."
      }
    ],
    "retryHint": "Decide which total the pair you have been given carries — a straight line's or a full turn's — before you subtract.",
    "backward": "Naming a co-interior pair at a transversal and totalling it to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w4-A",
        "description": "Chose \\(124\\)°, because the four angles at one crossing make a full turn, so removing the \\(118\\)° and the equal angle opposite it leaves \\(360\\)° − \\(118\\)° − \\(118\\)° = \\(124\\)°",
        "rootCause": "Wrong Value Reported — The \\(360\\)° is the total of all four angles at one crossing, and what that subtraction leaves is the total of the remaining two of them rather than one angle.",
        "remediation": "A co-interior pair takes one angle from each of the two crossings and totals \\(180\\)°, which gives \\(62\\)°."
      },
      {
        "misconceptionId": "G9-SIMULT:w4-B",
        "description": "Chose \\(62\\)°, because the two co-interior angles lie along one straight line at a single crossing, so they total \\(180\\)° and the other is \\(62\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — The value is right and the reason is not: a co-interior pair has one angle at each crossing, not two at the same one.",
        "remediation": "The pair that lies along one straight line at a single crossing is a linear pair, which totals \\(180\\)° as well, which is why the arithmetic still came out."
      },
      {
        "misconceptionId": "G9-SIMULT:w4-C",
        "description": "Chose \\(118\\)°, because co-interior angles at two parallel lines are an equal pair, so the other matches the \\(118\\)° exactly",
        "rootCause": "Simultaneous Equations Substitution Error — Co-interior angles are the pair that totals \\(180\\)°; the equal pairs at two parallel lines are the alternate pair, on opposite sides of the crossing line, and the corresponding pair, in matching positions.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "AOB is a straight line and OC is a ray drawn from O. Angle AOC is \\(118\\)°. How big is angle COB?",
    "options": [
      {
        "text": "\\(62\\)°, the two angles together making a straight angle of \\(180\\)°",
        "correct": true,
        "feedback": "Correct. AOC and COB lie along the straight line AOB, so together they come to \\(180\\)°, which leaves \\(180 − 118 = 62\\)° for COB."
      },
      {
        "text": "\\(28\\)°, the two angles together making a right angle of \\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(28\\)°, the two angles together making a right angle of \\(90\\)°. A right angle is only half of the straight angle AOB, and \\(118\\)° is already larger than \\(90\\)°, so the two angles named could not fit inside a right angle at all.",
        "misconceptionId": "G9-COMPARE:w5-B"
      },
      {
        "text": "\\(118\\)°, a ray from a point on a line cutting off two equal angles",
        "correct": false,
        "feedback": "Chose \\(118\\)°, a ray from a point on a line cutting off two equal angles. The two parts are equal only when OC stands square to AB, and then each of them is \\(90\\)°; here the first part is given as \\(118\\)°, so the second is whatever is left of the straight angle.",
        "misconceptionId": "G9-RATIO:w5-C"
      },
      {
        "text": "\\(242\\)°, the two angles together making a full turn of \\(360\\)°",
        "correct": false,
        "feedback": "Chose \\(242\\)°, the two angles together making a full turn of \\(360\\)°. A full turn counts the angles on both sides of the line AB; AOC and COB lie on one side of it only, and that side is a straight angle.",
        "misconceptionId": "G9-REARRANGE:w5-D"
      }
    ],
    "retryHint": "Ask what AOC and COB come to altogether when A, O and B lie on one straight line.",
    "backward": "Angles on a straight line, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the four angles inside a quadrilateral are added together.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:w5-B",
        "description": "Chose \\(28\\)°, the two angles together making a right angle of \\(90\\)°",
        "rootCause": "Values Not Actually Compared — A right angle is only half of the straight angle AOB, and \\(118\\)° is already larger than \\(90\\)°, so the two angles named could not fit inside a right angle at all.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-RATIO:w5-C",
        "description": "Chose \\(118\\)°, a ray from a point on a line cutting off two equal angles",
        "rootCause": "Ratio Parts or Order Mixed Up — The two parts are equal only when OC stands square to AB, and then each of them is \\(90\\)°; here the first part is given as \\(118\\)°, so the second is whatever is left of the straight angle.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-REARRANGE:w5-D",
        "description": "Chose \\(242\\)°, the two angles together making a full turn of \\(360\\)°",
        "rootCause": "Inverse Operations Applied in Wrong Order — A full turn counts the angles on both sides of the line AB; AOC and COB lie on one side of it only, and that side is a straight angle.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "OM is drawn from O inside angle AOB so that it divides angle AOB into two equal angles. Angle AOB measures \\(76\\)°. How big is angle AOM?",
    "options": [
      {
        "text": "\\(76\\)°",
        "correct": false,
        "feedback": "The whole of angle AOB was given as the answer, and the division into two equal angles was left unused. Angle AOM is one of those two equal angles, so it is half of \\(76\\)°.",
        "misconceptionId": "G9-PARTIAL:w6-A"
      },
      {
        "text": "\\(38\\)°",
        "correct": true,
        "feedback": "Correct. The two angles AOM and MOB are equal and together they make up angle AOB, so each of them is half of \\(76\\)°, which is \\(76 ÷ 2 = 38\\)°."
      },
      {
        "text": "\\(19\\)°",
        "correct": false,
        "feedback": "The halving was done a second time over, \\(76 ÷ 2 = 38\\) and then \\(38 ÷ 2 = 19\\)°. One halving is all that is called for, because angle AOM is one of just two equal angles making up angle AOB, not one of four.",
        "misconceptionId": "G9-OTHER:w6-C"
      },
      {
        "text": "\\(52\\)°",
        "correct": false,
        "feedback": "The \\(76\\)° was taken from a straight angle first, \\(180 − 76 = 104\\)°, and that was then halved to \\(52\\)°. No straight angle is mentioned here: the \\(76\\)° itself is what is shared equally between the two angles.",
        "misconceptionId": "G9-OTHER:w6-D"
      }
    ],
    "retryHint": "Two equal angles make up the \\(76\\)° between them — ask what each one of them must be.",
    "backward": "Halving a measure to find one of two equal parts, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w6-A",
        "description": "Chose \\(76\\)°",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The whole of angle AOB was given as the answer, and the division into two equal angles was left unused.",
        "remediation": "Angle AOM is one of those two equal angles, so it is half of \\(76\\)°."
      },
      {
        "misconceptionId": "G9-OTHER:w6-C",
        "description": "Chose \\(19\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The halving was done a second time over, \\(76 ÷ 2 = 38\\) and then \\(38 ÷ 2 = 19\\)°.",
        "remediation": "One halving is all that is called for, because angle AOM is one of just two equal angles making up angle AOB, not one of four."
      },
      {
        "misconceptionId": "G9-OTHER:w6-D",
        "description": "Chose \\(52\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(76\\)° was taken from a straight angle first, \\(180 − 76 = 104\\)°, and that was then halved to \\(52\\)°.",
        "remediation": "No straight angle is mentioned here: the \\(76\\)° itself is what is shared equally between the two angles."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "When \\(x = 27\\), the term \\(4x\\) works out as \\(108\\). What is the value of the whole expression \\(4x − 12\\) at that same \\(x\\)?",
    "options": [
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). The \\(4 × 27\\) was worked out and the expression was then left there, with the − \\(12\\) unused.",
        "misconceptionId": "G9-OTHER:w7-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). The multiplying by \\(4\\) was dropped and only \\(27 − 12\\) was worked out. The \\(4\\) multiplies the \\(x\\) before anything is taken away.",
        "misconceptionId": "G9-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(96\\)",
        "correct": true,
        "feedback": "Correct. Multiplying first gives \\(4 × 27 = 108\\), and subtracting the \\(12\\) gives \\(108 − 12 = 96\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). The \\(12\\) was taken from the \\(27\\) before the multiplying, giving \\(4 × 15\\). In \\(4x − 12\\) the multiplying is done first and the \\(12\\) comes off afterwards.",
        "misconceptionId": "G9-OTHER:w7-D"
      }
    ],
    "retryHint": "Settle which of the two operations comes first, then ask which of them is still to be done.",
    "backward": "Working out the value of a linear expression once a number is put in for the letter, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w7-A",
        "description": "Chose \\(108\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(4 × 27\\) was worked out and the expression was then left there, with the − \\(12\\) unused.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w7-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The multiplying by \\(4\\) was dropped and only \\(27 − 12\\) was worked out.",
        "remediation": "The \\(4\\) multiplies the \\(x\\) before anything is taken away."
      },
      {
        "misconceptionId": "G9-OTHER:w7-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(12\\) was taken from the \\(27\\) before the multiplying, giving \\(4 × 15\\).",
        "remediation": "In \\(4x − 12\\) the multiplying is done first and the \\(12\\) comes off afterwards."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Three rays drawn from the point O divide the complete turn about O into three angles. Two of the three are \\(68\\)° and \\(95\\)°, which come to \\(163\\)° between them. How big is the third?",
    "options": [
      {
        "text": "\\(292\\)°, since what is left of the turn past the first of the angles is \\(360\\)° − \\(68\\)° = \\(292\\)°",
        "correct": false,
        "feedback": "Chose \\(292\\)° from \\(360\\)° − \\(68\\)°. Taking one angle off the turn leaves the other two together, so the \\(95\\)° has still to be removed before the third angle stands alone.",
        "misconceptionId": "G9-OTHER:w8-A"
      },
      {
        "text": "\\(163\\)°, since the third angle covers as much of the turn as the other two together: \\(68\\)° + \\(95\\)°",
        "correct": false,
        "feedback": "Chose \\(163\\)° from \\(68\\)° + \\(95\\)°. That sum measures the part of the turn the two given angles already take up, so handing it to the third angle counts them a second time; what the third angle gets is the part of the turn still unused.",
        "misconceptionId": "G9-RATIO:w8-B"
      },
      {
        "text": "\\(17\\)°, since the three angles at O come to two right angles between them: \\(180\\)° − \\(68\\)° = \\(112\\)°, and \\(112\\)° − \\(95\\)° = \\(17\\)°",
        "correct": false,
        "feedback": "Chose \\(17\\)° from \\(180\\)° − \\(68\\)° − \\(95\\)°. Two right angles is the total for angles laid along a straight line; these three go right round the point, so their total is a full turn and the third of them is larger than either given angle.",
        "misconceptionId": "G9-ROUND:w8-C"
      },
      {
        "text": "\\(197\\)°, since the three angles make one complete turn: \\(68\\)° + \\(95\\)° = \\(163\\)°, and \\(360\\)° − \\(163\\)° = \\(197\\)°",
        "correct": true,
        "feedback": "Correct. The three angles fill the turn about O, so they add to \\(360\\)°; the two given ones come to \\(68\\)° + \\(95\\)° = \\(163\\)°, which leaves \\(360\\)° − \\(163\\)° = \\(197\\)° for the third, a reflex angle."
      }
    ],
    "retryHint": "Take what the two given angles make between them away from the complete turn about O.",
    "backward": "Angles at a point adding to one full turn, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where the angles standing on a chord of a circle are compared.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w8-A",
        "description": "Chose \\(292\\)°, since what is left of the turn past the first of the angles is \\(360\\)° − \\(68\\)° = \\(292\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — Taking one angle off the turn leaves the other two together, so the \\(95\\)° has still to be removed before the third angle stands alone.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-RATIO:w8-B",
        "description": "Chose \\(163\\)°, since the third angle covers as much of the turn as the other two together: \\(68\\)° + \\(95\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — That sum measures the part of the turn the two given angles already take up, so handing it to the third angle counts them a second time; what the third angle gets is the part of the turn still unused.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-ROUND:w8-C",
        "description": "Chose \\(17\\)°, since the three angles at O come to two right angles between them: \\(180\\)° − \\(68\\)° = \\(112\\)°, and \\(112\\)° − \\(95\\)° = \\(17\\)°",
        "rootCause": "Rounding or Significant Figures Error — Two right angles is the total for angles laid along a straight line; these three go right round the point, so their total is a full turn and the third of them is larger than either given angle.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
    "question": "Three straight lines are drawn in one plane, and all three of them pass through the single point O, as the figure shows. Which term describes three or more lines that meet in this way?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 280.587\" width=\"281.2\" height=\"280.587\" role=\"img\" aria-label=\"3 straight lines through one point, so 6 rays in all; no angle is marked.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 straight lines through one point, so 6 rays in all; no angle is marked.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"221.2\" y2=\"140.293\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"202.343\" y2=\"88.485\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"133.575\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"60\" y2=\"140.293\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"78.857\" y2=\"192.102\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.293\" x2=\"147.625\" y2=\"220.587\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "concurrent, because there is one single point, O, and every one of the three lines drawn passes through that one point",
        "correct": true,
        "feedback": "Correct. The term for three or more lines with a point common to all of them is concurrent, and here every one of the three lines passes through O."
      },
      {
        "text": "concurrent, because each of the three lines crosses the other two, and lines that cross one another are concurrent",
        "correct": false,
        "feedback": "The term is the right one and the test offered for it is not. Three lines can cross one another in pairs at three separate points, making a triangle, with no point at all common to the three.",
        "misconceptionId": "G9-AREA:d1-B"
      },
      {
        "text": "parallel, because lines that share a point set off in the same direction from it, and lines in one direction are parallel",
        "correct": false,
        "feedback": "Parallel lines never meet, so a point lying on all three lines rules the word out at once. Two lines through O do set off in different directions, which is why they cross there.",
        "misconceptionId": "G9-OTHER:d1-C"
      },
      {
        "text": "collinear, because the three lines all run through the one point O, and lines through one point lie along it together",
        "correct": false,
        "feedback": "Collinear is a word about points, not about lines: points are collinear when one single line passes through all of them. The figure has that the other way round, with one point lying on all three lines.",
        "misconceptionId": "G9-ROUND:d1-D"
      }
    ],
    "backward": "The vocabulary of lines that meet, cross or run parallel, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d1-B",
        "description": "Chose concurrent, because each of the three lines crosses the other two, and lines that cross one another are concurrent",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The term is the right one and the test offered for it is not.",
        "remediation": "Three lines can cross one another in pairs at three separate points, making a triangle, with no point at all common to the three."
      },
      {
        "misconceptionId": "G9-OTHER:d1-C",
        "description": "Chose parallel, because lines that share a point set off in the same direction from it, and lines in one direction are parallel",
        "rootCause": "Not Yet Grouped (Grade 9) — Parallel lines never meet, so a point lying on all three lines rules the word out at once.",
        "remediation": "Two lines through O do set off in different directions, which is why they cross there."
      },
      {
        "misconceptionId": "G9-ROUND:d1-D",
        "description": "Chose collinear, because the three lines all run through the one point O, and lines through one point lie along it together",
        "rootCause": "Rounding or Significant Figures Error — Collinear is a word about points, not about lines: points are collinear when one single line passes through all of them.",
        "remediation": "The figure has that the other way round, with one point lying on all three lines."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "Two straight lines cross at one point. The angle marked in the figure, to the left of the crossing, measures \\(124\\)°. Which class does the marked angle belong to?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 253.641\" width=\"281.2\" height=\"253.641\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the left at 124 degrees to the first; marked: 124° to the left of the crossing.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the left at 124 degrees to the first; marked: 124° to the left of the crossing.</title>\n<line class=\"ray\" x1=\"60\" y1=\"126.82\" x2=\"221.2\" y2=\"126.82\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"185.671\" y1=\"193.641\" x2=\"95.529\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 113.3 126.82 A 27.3 27.3 0 0 0 155.866 149.453\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"118.448\" y=\"168.482\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">124°</text>\n</svg></div>",
    "options": [
      {
        "text": "reflex, because \\(124\\)° is more than \\(90\\)°, so the arm of the angle has already swung past the straight position",
        "correct": false,
        "feedback": "\"More than \\(90\\)°\" has been read as \"more than \\(180\\)°\". The straight position is reached at \\(180\\)°, not at \\(90\\)°, and an angle has to pass \\(180\\)° before it becomes reflex; \\(124\\)° has not.",
        "misconceptionId": "G9-OTHER:d2-A"
      },
      {
        "text": "obtuse, because \\(124\\)° is more than a right angle of \\(90\\)° and still falls well short of the straight angle of \\(180\\)°",
        "correct": true,
        "feedback": "Correct. The obtuse class runs from \\(90\\)° up to \\(180\\)°, and \\(124\\)° lies inside it, being \\(34\\)° past the right angle and \\(56\\)° short of the straight angle."
      },
      {
        "text": "right, because two crossing lines cut the full turn of \\(360\\)° into four angles, and \\(360\\)° shared among four is \\(90\\)°",
        "correct": false,
        "feedback": "Four angles of \\(90\\)° each is what a crossing gives only when the two lines stand square to each other. Here the four angles at the crossing are \\(124\\)°, \\(56\\)°, \\(124\\)° and \\(56\\)°.",
        "misconceptionId": "G9-INCOMPLETE:d2-C"
      },
      {
        "text": "obtuse, because the turn the long way round the crossing, from one arm back to the other, is \\(236\\)° and is past \\(180\\)°",
        "correct": false,
        "feedback": "The class named is the right one and the angle measured is the wrong one: \\(236\\)° is the turn on the other side of the marked arms, and \\(236\\)° is itself reflex rather than obtuse.",
        "misconceptionId": "G9-WRONGQ:d2-D"
      }
    ],
    "backward": "The right angle at \\(90\\)° and the straight angle at \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d2-A",
        "description": "Chose reflex, because \\(124\\)° is more than \\(90\\)°, so the arm of the angle has already swung past the straight position",
        "rootCause": "Not Yet Grouped (Grade 9) — \"More than \\(90\\)°\" has been read as \"more than \\(180\\)°\".",
        "remediation": "The straight position is reached at \\(180\\)°, not at \\(90\\)°, and an angle has to pass \\(180\\)° before it becomes reflex; \\(124\\)° has not."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d2-C",
        "description": "Chose right, because two crossing lines cut the full turn of \\(360\\)° into four angles, and \\(360\\)° shared among four is \\(90\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Four angles of \\(90\\)° each is what a crossing gives only when the two lines stand square to each other.",
        "remediation": "Here the four angles at the crossing are \\(124\\)°, \\(56\\)°, \\(124\\)° and \\(56\\)°."
      },
      {
        "misconceptionId": "G9-WRONGQ:d2-D",
        "description": "Chose obtuse, because the turn the long way round the crossing, from one arm back to the other, is \\(236\\)° and is past \\(180\\)°",
        "rootCause": "Wrong Value Reported — The class named is the right one and the angle measured is the wrong one: \\(236\\)° is the turn on the other side of the marked arms, and \\(236\\)° is itself reflex rather than obtuse.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "Mina writes this description in her book: \"KL has no end at all — it runs on for ever past K and for ever past L — although my drawing of it has to stop at both ends.\" Which of a line, a ray and a segment has Mina described?",
    "options": [
      {
        "text": "ray, because the part drawn runs from K across to L and has a length that a ruler can measure off",
        "correct": false,
        "feedback": "A ray has one end point and runs on without end from it, so no ruler reaches the far end of one. The description gives this object no end at all, which is further still from a measurable length.",
        "misconceptionId": "G9-INCOMPLETE:d3-A"
      },
      {
        "text": "line, because the drawing stops at K and at L, and the piece between those two marks is what the name KL stands for",
        "correct": false,
        "feedback": "The term is the right one and the ground given for it is not. A line is not the piece of itself that happens to be drawn; KL names the whole of something endless, and the page is what stops at K and at L.",
        "misconceptionId": "G9-PARTIAL:d3-B"
      },
      {
        "text": "line, because it has no end point in either direction, and the drawing stops where it does only because the page does",
        "correct": true,
        "feedback": "Correct. The description gives no end point in either direction, which is what a line is; the two letters merely name two of its points, and the drawing stops because the paper does."
      },
      {
        "text": "segment, because the description names it by the two points K and L, and those two points are its two ends",
        "correct": false,
        "feedback": "A segment is named by its two end points, and that is exactly what this object has not got: the description sends it on for ever in both directions, so K and L are two of its points but neither is an end.",
        "misconceptionId": "G9-OTHER:d3-D"
      }
    ],
    "backward": "Reading a drawing as a picture of the object it stands for, and measuring a length with a ruler, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d3-A",
        "description": "Chose ray, because the part drawn runs from K across to L and has a length that a ruler can measure off",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — A ray has one end point and runs on without end from it, so no ruler reaches the far end of one.",
        "remediation": "The description gives this object no end at all, which is further still from a measurable length."
      },
      {
        "misconceptionId": "G9-PARTIAL:d3-B",
        "description": "Chose line, because the drawing stops at K and at L, and the piece between those two marks is what the name KL stands for",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The term is the right one and the ground given for it is not.",
        "remediation": "A line is not the piece of itself that happens to be drawn; KL names the whole of something endless, and the page is what stops at K and at L."
      },
      {
        "misconceptionId": "G9-OTHER:d3-D",
        "description": "Chose segment, because the description names it by the two points K and L, and those two points are its two ends",
        "rootCause": "Not Yet Grouped (Grade 9) — A segment is named by its two end points, and that is exactly what this object has not got: the description sends it on for ever in both directions, so K and L are two of its points but neither is an end.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "Two different straight lines are drawn in one plane. Which statement about such a pair of lines is true?",
    "options": [
      {
        "text": "They meet at exactly one point, unless one of the two has been drawn directly on top of the other.",
        "correct": false,
        "feedback": "The parallel case has been left out, and drawing one line on top of another is not what produces it. Two lines can be different, and separate everywhere, and still never meet at any point.",
        "misconceptionId": "G9-FRACTION:d4-A"
      },
      {
        "text": "If they never meet anywhere on the page, they are parallel, and a parallel pair meets at a point infinitely far away.",
        "correct": false,
        "feedback": "Parallel lines do not meet, and that is all the geometry of this chapter says about them. A point infinitely far away is not a point of the plane, so nothing meets there.",
        "misconceptionId": "G9-OTHER:d4-B"
      },
      {
        "text": "They can meet at one point, or at two points, but two is as many crossings as a pair of straight lines can have.",
        "correct": false,
        "feedback": "Two crossings would give the two lines two points in common, and only one straight line can be drawn through two given points, so a second crossing would make them one line.",
        "misconceptionId": "G9-PARTIAL:d4-C"
      },
      {
        "text": "They either meet at exactly one point or they never meet at all, however far either of them is produced.",
        "correct": true,
        "feedback": "Correct. Two straight lines in a plane with two points in common are the same line, so two different lines cross at most once, and a parallel pair never crosses at all."
      }
    ],
    "backward": "That just one straight line passes through two given points, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d4-A",
        "description": "Chose They meet at exactly one point, unless one of the two has been drawn directly on top of the other.",
        "rootCause": "Fraction Rule Misapplied (Denominators) — The parallel case has been left out, and drawing one line on top of another is not what produces it.",
        "remediation": "Two lines can be different, and separate everywhere, and still never meet at any point."
      },
      {
        "misconceptionId": "G9-OTHER:d4-B",
        "description": "Chose If they never meet anywhere on the page, they are parallel, and a parallel pair meets at a point infinitely far away.",
        "rootCause": "Not Yet Grouped (Grade 9) — Parallel lines do not meet, and that is all the geometry of this chapter says about them.",
        "remediation": "A point infinitely far away is not a point of the plane, so nothing meets there."
      },
      {
        "misconceptionId": "G9-PARTIAL:d4-C",
        "description": "Chose They can meet at one point, or at two points, but two is as many crossings as a pair of straight lines can have.",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Two crossings would give the two lines two points in common, and only one straight line can be drawn through two given points, so a second crossing would make them one line.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "An angle measures \\(270\\)°. Which class does an angle of that size belong to?",
    "options": [
      {
        "text": "reflex, because \\(270\\)° is more than the straight angle of \\(180\\)° and still less than a full turn of \\(360\\)° as well",
        "correct": true,
        "feedback": "Correct. The reflex class runs from \\(180\\)° up to \\(360\\)°, and \\(270\\)° lies inside it: it is three right angles, a half turn and one right angle more."
      },
      {
        "text": "obtuse, because \\(270\\)° is more than \\(90\\)°, and an angle measuring more than \\(90\\)° falls into the obtuse class",
        "correct": false,
        "feedback": "The obtuse class is bounded above as well as below: it runs from \\(90\\)° only as far as \\(180\\)°. An angle of \\(270\\)° has gone well past that upper boundary, so obtuse is not where it lands.",
        "misconceptionId": "G9-INCOMPLETE:d5-B"
      },
      {
        "text": "reflex, because \\(270\\)° is more than \\(90\\)°, and once an angle has passed \\(90\\)° it has opened into the reflex class",
        "correct": false,
        "feedback": "The class named is the right one and the boundary given for it is not. \\(90\\)° is the boundary between acute and obtuse; \\(100\\)° is more than \\(90\\)° without being anywhere near reflex.",
        "misconceptionId": "G9-INCOMPLETE:d5-C"
      },
      {
        "text": "straight, because \\(270\\)° is past \\(180\\)°, and \\(180\\)° is the size at which an angle comes to lie along a straight line",
        "correct": false,
        "feedback": "Straight is the one size \\(180\\)° exactly, not every size from \\(180\\)° upwards. An angle of \\(270\\)° has opened a quarter turn further than the straight position.",
        "misconceptionId": "G9-OTHER:d5-D"
      }
    ],
    "backward": "The straight angle at \\(180\\)° and the complete turn at \\(360\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d5-B",
        "description": "Chose obtuse, because \\(270\\)° is more than \\(90\\)°, and an angle measuring more than \\(90\\)° falls into the obtuse class",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The obtuse class is bounded above as well as below: it runs from \\(90\\)° only as far as \\(180\\)°.",
        "remediation": "An angle of \\(270\\)° has gone well past that upper boundary, so obtuse is not where it lands."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d5-C",
        "description": "Chose reflex, because \\(270\\)° is more than \\(90\\)°, and once an angle has passed \\(90\\)° it has opened into the reflex class",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The class named is the right one and the boundary given for it is not.",
        "remediation": "\\(90\\)° is the boundary between acute and obtuse; \\(100\\)° is more than \\(90\\)° without being anywhere near reflex."
      },
      {
        "misconceptionId": "G9-OTHER:d5-D",
        "description": "Chose straight, because \\(270\\)° is past \\(180\\)°, and \\(180\\)° is the size at which an angle comes to lie along a straight line",
        "rootCause": "Not Yet Grouped (Grade 9) — Straight is the one size \\(180\\)° exactly, not every size from \\(180\\)° upwards.",
        "remediation": "An angle of \\(270\\)° has opened a quarter turn further than the straight position."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "OA, OB and OC are three rays drawn from the point O, in that order as you turn anticlockwise from OA. One of the angles at O is marked \\(x\\) in the figure. Which is the correct three-letter name for the marked angle?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 261.119 195.739\" width=\"261.119\" height=\"195.739\" role=\"img\" aria-label=\"3 rays from one point, drawn in order round the point; marked: x between the first and second rays.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from one point, drawn in order round the point; marked: x between the first and second rays.</title>\n<line class=\"ray\" x1=\"121.743\" y1=\"135.739\" x2=\"201.119\" y2=\"121.743\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"121.743\" y1=\"135.739\" x2=\"149.31\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"121.743\" y1=\"135.739\" x2=\"60\" y2=\"83.931\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 148.628 130.999 A 27.3 27.3 0 0 0 131.08 110.086\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"154.072\" y=\"108.612\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "angle OAB, because the vertex letter O is written first to show where the angle sits, and the two arms follow it",
        "correct": false,
        "feedback": "The vertex letter has been moved out of the middle. Written that way the name says the angle is at A with arms AO and AB, and no angle of the figure sits at A, because all three rays start at O.",
        "misconceptionId": "G9-OTHER:d6-A"
      },
      {
        "text": "angle AOB, because the vertex letter O is written in the middle of the name, between the two arm letters A and B",
        "correct": true,
        "feedback": "Correct. The marked angle has its vertex at O and its arms along OA and OB, so the vertex letter stands between the two arm letters: angle AOB."
      },
      {
        "text": "angle AB, because the arms of the marked angle are OA and OB, so the letters A and B are enough to name it",
        "correct": false,
        "feedback": "Three rays leave O, so there are three angles there, and two letters do not say which of them is meant. The vertex letter is what fixes the angle, and here it has been dropped.",
        "misconceptionId": "G9-OTHER:d6-C"
      },
      {
        "text": "angle BOC, because the marked angle sits against the ray OB, and the opening on that side is bounded by OB and OC",
        "correct": false,
        "feedback": "That names the next angle round the point, the one between OB and OC. The mark lies on the other side of OB, in the opening bounded by OA and OB.",
        "misconceptionId": "G9-ROUND:d6-D"
      }
    ],
    "backward": "That an angle is made by two arms meeting at a vertex, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d6-A",
        "description": "Chose angle OAB, because the vertex letter O is written first to show where the angle sits, and the two arms follow it",
        "rootCause": "Not Yet Grouped (Grade 9) — The vertex letter has been moved out of the middle.",
        "remediation": "Written that way the name says the angle is at A with arms AO and AB, and no angle of the figure sits at A, because all three rays start at O."
      },
      {
        "misconceptionId": "G9-OTHER:d6-C",
        "description": "Chose angle AB, because the arms of the marked angle are OA and OB, so the letters A and B are enough to name it",
        "rootCause": "Not Yet Grouped (Grade 9) — Three rays leave O, so there are three angles there, and two letters do not say which of them is meant.",
        "remediation": "The vertex letter is what fixes the angle, and here it has been dropped."
      },
      {
        "misconceptionId": "G9-ROUND:d6-D",
        "description": "Chose angle BOC, because the marked angle sits against the ray OB, and the opening on that side is bounded by OB and OC",
        "rootCause": "Rounding or Significant Figures Error — That names the next angle round the point, the one between OB and OC.",
        "remediation": "The mark lies on the other side of OB, in the opening bounded by OA and OB."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "The angle marked \\(x\\) and the angle of \\(56\\)° lie side by side along one of the two straight lines. Find \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 253.641\" width=\"281.2\" height=\"253.641\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 56° to the right of the crossing; x above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 56° to the right of the crossing; x above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"126.82\" x2=\"221.2\" y2=\"126.82\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"95.529\" y1=\"193.641\" x2=\"185.671\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 126.82 A 27.3 27.3 0 0 0 155.866 104.188\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"183.222\" y=\"104.158\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">56°</text>\n<path class=\"angle-arc\" d=\"M 155.866 104.188 A 27.3 27.3 0 0 0 113.3 126.82\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"120.961\" y=\"89.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(34\\)°",
        "correct": false,
        "feedback": "Chose \\(34\\)°. The \\(56\\)° was taken from \\(90\\)° rather than from \\(180\\)°. A total of \\(90\\)° belongs to a pair of arms that are perpendicular; here the two outer arms make a straight line.",
        "misconceptionId": "G9-WRONGQ:d7-A"
      },
      {
        "text": "\\(304\\)°",
        "correct": false,
        "feedback": "Chose \\(304\\)°. The \\(56\\)° was taken from \\(360\\)°, the whole turn about the crossing. That turn covers all four angles there, while this pair covers one side of one line.",
        "misconceptionId": "G9-SIMULT:d7-B"
      },
      {
        "text": "\\(124\\)°",
        "correct": true,
        "feedback": "Correct. The outer arms of the two angles make a straight line between them, so the pair adds to \\(180\\)°; \\(x = 180\\)° − \\(56\\)° = \\(124\\)°."
      },
      {
        "text": "\\(56\\)°",
        "correct": false,
        "feedback": "Chose \\(56\\)°. The two angles were treated as equal. The equal pair at a crossing is the one lying opposite across it; these two lie side by side, so they add to \\(180\\)° instead.",
        "misconceptionId": "G9-SIMULT:d7-D"
      }
    ],
    "backward": "The two angles on one side of a straight line adding to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d7-A",
        "description": "Chose \\(34\\)°",
        "rootCause": "Wrong Value Reported — The \\(56\\)° was taken from \\(90\\)° rather than from \\(180\\)°.",
        "remediation": "A total of \\(90\\)° belongs to a pair of arms that are perpendicular; here the two outer arms make a straight line."
      },
      {
        "misconceptionId": "G9-SIMULT:d7-B",
        "description": "Chose \\(304\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(56\\)° was taken from \\(360\\)°, the whole turn about the crossing.",
        "remediation": "That turn covers all four angles there, while this pair covers one side of one line."
      },
      {
        "misconceptionId": "G9-SIMULT:d7-D",
        "description": "Chose \\(56\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — The two angles were treated as equal.",
        "remediation": "The equal pair at a crossing is the one lying opposite across it; these two lie side by side, so they add to \\(180\\)° instead."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "The angle marked \\(x\\) lies directly across the crossing from the angle of \\(118\\)°. Give \\(x\\) together with the reason that licenses it.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 262.331\" width=\"281.2\" height=\"262.331\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 118° above the crossing; x below the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 118° above the crossing; x below the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"131.166\" x2=\"221.2\" y2=\"131.166\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"102.761\" y1=\"202.331\" x2=\"178.439\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 153.417 107.061 A 27.3 27.3 0 0 0 113.3 131.166\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"115.97\" y=\"90.174\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">118°</text>\n<path class=\"angle-arc\" d=\"M 127.783 155.27 A 27.3 27.3 0 0 0 167.9 131.166\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"162.206\" y=\"167.124\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(118\\)°, linear-pair: the two angles lie side by side along one straight line, so one is what the other leaves",
        "correct": false,
        "feedback": "Chose \\(118\\)° with a linear pair. The value is right and the reason belongs to a different pair: a linear pair sits side by side and adds to \\(180\\)°, which would have made this angle \\(62\\)°, not \\(118\\)°.",
        "misconceptionId": "G9-SIMULT:d8-A"
      },
      {
        "text": "\\(62\\)°, vertically-opposite: the two angles are the opposite pair at the crossing, and an opposite pair adds to \\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(62\\)°. The \\(118\\)° was taken from \\(180\\)°, as though the opposite pair were supplementary. The pair across a crossing is equal, so nothing is subtracted here.",
        "misconceptionId": "G9-SIMULT:d8-B"
      },
      {
        "text": "\\(118\\)°, at-a-point: the four angles standing at the crossing make one full turn between them, which fixes this one",
        "correct": false,
        "feedback": "Chose \\(118\\)° by the angles at a point. The value is right and the reason does not reach it: the four angles totalling \\(360\\)° leaves this one anywhere between \\(0\\)° and \\(360\\)° until the pairing is used.",
        "misconceptionId": "G9-OTHER:d8-C"
      },
      {
        "text": "\\(118\\)°, vertically-opposite: the two angles are cut out by the same two pairs of opposite arms, so they are equal",
        "correct": true,
        "feedback": "Correct. The two angles are made by the same two pairs of opposite arms, so they are vertically opposite and therefore equal; \\(x = 118\\)°."
      }
    ],
    "backward": "Vertically opposite angles being equal, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d8-A",
        "description": "Chose \\(118\\)°, linear-pair: the two angles lie side by side along one straight line, so one is what the other leaves",
        "rootCause": "Simultaneous Equations Substitution Error — The value is right and the reason belongs to a different pair: a linear pair sits side by side and adds to \\(180\\)°, which would have made this angle \\(62\\)°, not \\(118\\)°.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d8-B",
        "description": "Chose \\(62\\)°, vertically-opposite: the two angles are the opposite pair at the crossing, and an opposite pair adds to \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(118\\)° was taken from \\(180\\)°, as though the opposite pair were supplementary.",
        "remediation": "The pair across a crossing is equal, so nothing is subtracted here."
      },
      {
        "misconceptionId": "G9-OTHER:d8-C",
        "description": "Chose \\(118\\)°, at-a-point: the four angles standing at the crossing make one full turn between them, which fixes this one",
        "rootCause": "Not Yet Grouped (Grade 9) — The value is right and the reason does not reach it: the four angles totalling \\(360\\)° leaves this one anywhere between \\(0\\)° and \\(360\\)° until the pairing is used.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "The angle of \\(71\\)° and the angle marked \\(x\\) are the two angles the figure marks. What relation must the two stand in, however the second line leans, and what puts them in it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 272.418\" width=\"281.2\" height=\"272.418\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 71° to the right of the crossing; x to the left of the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 71° to the right of the crossing; x to the left of the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"136.209\" x2=\"221.2\" y2=\"136.209\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"114.359\" y1=\"212.418\" x2=\"166.841\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 136.209 A 27.3 27.3 0 0 0 149.488 110.396\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"179.674\" y=\"108.337\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">71°</text>\n<path class=\"angle-arc\" d=\"M 113.3 136.209 A 27.3 27.3 0 0 0 131.712 162.021\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"106.298\" y=\"160.676\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "vertically-opposite: they are cut out on opposite sides of the crossing by the two pairs of opposite arms, so they are equal",
        "correct": true,
        "feedback": "Correct. Each of the two is bounded by one arm of each line, and the arms bounding one are the opposite arms to those bounding the other; that is what vertically opposite means, and such a pair is equal."
      },
      {
        "text": "supplementary: an opposite pair at a crossing adds to \\(180\\)°, and these two are an opposite pair, so the two of them come to \\(180\\)° between them",
        "correct": false,
        "feedback": "Chose supplementary. The pairing is named correctly and then given the wrong property: the opposite pair at a crossing is equal, and it is the side-by-side pair that adds to \\(180\\)°.",
        "misconceptionId": "G9-SIMULT:d9-B"
      },
      {
        "text": "linear-pair: both angles stand at the one point where the two lines cross, and the angles at a crossing form a linear pair",
        "correct": false,
        "feedback": "Chose a linear pair. Standing at one point is not enough to make a linear pair; that name belongs to two angles whose outer arms together make one straight line.",
        "misconceptionId": "G9-SIMULT:d9-C"
      },
      {
        "text": "vertically-opposite: they sit side by side along one of the two lines, which is where the opposite pair at a crossing lies",
        "correct": false,
        "feedback": "Chose vertically opposite with the wrong pair described. Side by side along one line is where the linear pair lies; the opposite pair sits across the crossing, which is where these two sit.",
        "misconceptionId": "G9-SIMULT:d9-D"
      }
    ],
    "backward": "The pairs of angles two crossing straight lines make, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d9-B",
        "description": "Chose supplementary: an opposite pair at a crossing adds to \\(180\\)°, and these two are an opposite pair, so the two of them come to \\(180\\)° between them",
        "rootCause": "Simultaneous Equations Substitution Error — The pairing is named correctly and then given the wrong property: the opposite pair at a crossing is equal, and it is the side-by-side pair that adds to \\(180\\)°.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d9-C",
        "description": "Chose linear-pair: both angles stand at the one point where the two lines cross, and the angles at a crossing form a linear pair",
        "rootCause": "Simultaneous Equations Substitution Error — Standing at one point is not enough to make a linear pair; that name belongs to two angles whose outer arms together make one straight line.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d9-D",
        "description": "Chose vertically-opposite: they sit side by side along one of the two lines, which is where the opposite pair at a crossing lies",
        "rootCause": "Simultaneous Equations Substitution Error — Side by side along one line is where the linear pair lies; the opposite pair sits across the crossing, which is where these two sit.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "Three rays from one point divide the full turn into the three angles marked. Find the largest of the three angles.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 270.402 246.838\" width=\"270.402\" height=\"246.838\" role=\"img\" aria-label=\"3 rays from one point, drawn in order round the point; marked: 3x between the first and second rays; 4x between the second and third rays; 5x between the last ray and the first. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from one point, drawn in order round the point; marked: 3x between the first and second rays; 4x between the second and third rays; 5x between the last ray and the first. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"129.802\" y1=\"140.6\" x2=\"210.402\" y2=\"140.6\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"140.6\" x2=\"129.802\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"140.6\" x2=\"60\" y2=\"180.9\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 157.102 140.6 A 27.3 27.3 0 0 0 129.802 113.3\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"161.755\" y=\"108.646\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">3x</text>\n<path class=\"angle-arc\" d=\"M 129.802 113.3 A 27.3 27.3 0 0 0 106.159 154.25\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"90.29\" y=\"117.788\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">4x</text>\n<path class=\"angle-arc\" d=\"M 106.159 154.25 A 27.3 27.3 0 0 0 157.102 140.6\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"140.717\" y=\"181.338\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">5x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(30\\)°",
        "correct": false,
        "feedback": "Chose \\(30\\)°. This is the value of \\(x\\), which the solving reaches correctly. The question asks for an angle, and the largest angle is \\(5x\\) rather than \\(x\\) itself.",
        "misconceptionId": "G9-WRONGQ:d10-A"
      },
      {
        "text": "\\(150\\)°",
        "correct": true,
        "feedback": "Correct. The three angles fill the turn, so \\(3x + 4x + 5x = 360\\), giving \\(12x = 360\\) and \\(x = 30\\); the angles are \\(90\\)°, \\(120\\)° and \\(150\\)°, and the largest is \\(5x = 150\\)°."
      },
      {
        "text": "\\(200\\)°",
        "correct": false,
        "feedback": "Chose \\(200\\)°. One of the three terms was left out of the total: \\(9x = 360\\) gives \\(x = 40\\) and \\(5x = 200\\). All three angles share the turn, so all three terms belong in the sum.",
        "misconceptionId": "G9-DEGREE:d10-C"
      },
      {
        "text": "\\(75\\)°",
        "correct": false,
        "feedback": "Chose \\(75\\)°. The three were set to add to \\(180\\)° instead of \\(360\\)°, giving \\(12x = 180\\) and \\(x = 15\\). Angles going right round a point fill a whole turn, not a straight line.",
        "misconceptionId": "G9-WRONGOP:d10-D"
      }
    ],
    "backward": "Forming and solving a linear equation in one unknown, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d10-A",
        "description": "Chose \\(30\\)°",
        "rootCause": "Wrong Value Reported — This is the value of \\(x\\), which the solving reaches correctly.",
        "remediation": "The question asks for an angle, and the largest angle is \\(5x\\) rather than \\(x\\) itself."
      },
      {
        "misconceptionId": "G9-DEGREE:d10-C",
        "description": "Chose \\(200\\)°",
        "rootCause": "Coefficient, Term or Degree Misread — One of the three terms was left out of the total: \\(9x = 360\\) gives \\(x = 40\\) and \\(5x = 200\\).",
        "remediation": "All three angles share the turn, so all three terms belong in the sum."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-D",
        "description": "Chose \\(75\\)°",
        "rootCause": "Wrong Operation Substituted — The three were set to add to \\(180\\)° instead of \\(360\\)°, giving \\(12x = 180\\) and \\(x = 15\\).",
        "remediation": "Angles going right round a point fill a whole turn, not a straight line."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "The \\(47\\)° in this figure is a student's answer, and it is right: it is the angle lying along the straight line beside the angle marked \\(x\\). Work back to the angle marked \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 237.894\" width=\"281.2\" height=\"237.894\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 47° to the right of the crossing; x above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 47° to the right of the crossing; x above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"118.947\" x2=\"221.2\" y2=\"118.947\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"85.631\" y1=\"177.894\" x2=\"195.569\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 118.947 A 27.3 27.3 0 0 0 159.219 98.981\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"184.915\" y=\"99.678\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">47°</text>\n<path class=\"angle-arc\" d=\"M 159.219 98.981 A 27.3 27.3 0 0 0 113.3 118.947\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"124.005\" y=\"80.782\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(227\\)°",
        "correct": false,
        "feedback": "Chose \\(227\\)°. The \\(47\\)° was added to \\(180\\)° instead of taken from it. The two angles together make up the \\(180\\)°, so the second is what is left once the first is removed.",
        "misconceptionId": "G9-WRONGOP:d11-A"
      },
      {
        "text": "\\(47\\)°",
        "correct": false,
        "feedback": "Chose \\(47\\)°. The subtraction was carried out a second time: \\(180\\)° − \\(133\\)° simply returns the \\(47\\)° already given. One subtraction takes you from the answer back to \\(x\\).",
        "misconceptionId": "G9-OTHER:d11-B"
      },
      {
        "text": "\\(133\\)°",
        "correct": true,
        "feedback": "Correct. The two angles lie side by side along one straight line, so they add to \\(180\\)°; working back from the student's answer, \\(x = 180\\)° − \\(47\\)° = \\(133\\)°."
      },
      {
        "text": "\\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(180\\)°. The student's answer was read as standing for the whole straight angle, leaving \\(x\\) with all \\(180\\)°. The \\(47\\)° is one of the two angles on that line, not both together.",
        "misconceptionId": "G9-OTHER:d11-D"
      }
    ],
    "backward": "Recovering one of two angles on a straight line by subtracting from \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d11-A",
        "description": "Chose \\(227\\)°",
        "rootCause": "Wrong Operation Substituted — The \\(47\\)° was added to \\(180\\)° instead of taken from it.",
        "remediation": "The two angles together make up the \\(180\\)°, so the second is what is left once the first is removed."
      },
      {
        "misconceptionId": "G9-OTHER:d11-B",
        "description": "Chose \\(47\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The subtraction was carried out a second time: \\(180\\)° − \\(133\\)° simply returns the \\(47\\)° already given.",
        "remediation": "One subtraction takes you from the answer back to \\(x\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d11-D",
        "description": "Chose \\(180\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The student's answer was read as standing for the whole straight angle, leaving \\(x\\) with all \\(180\\)°.",
        "remediation": "The \\(47\\)° is one of the two angles on that line, not both together."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "Four named reasons are offered below. Three of them hold of angles in this figure; one holds of nothing in it at all. Which reason does not apply, and what is missing?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 274.156\" width=\"281.2\" height=\"274.156\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 73° to the right of the crossing; x above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 73° to the right of the crossing; x above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"137.078\" x2=\"221.2\" y2=\"137.078\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"117.035\" y1=\"214.156\" x2=\"164.165\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 137.078 A 27.3 27.3 0 0 0 148.582 110.971\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"179.138\" y=\"108.562\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">73°</text>\n<path class=\"angle-arc\" d=\"M 148.582 110.971 A 27.3 27.3 0 0 0 113.3 137.078\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"115.551\" y=\"103.226\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "vertically-opposite: nothing in the figure stands in it, since the \\(73\\)° angle and \\(x\\) lie next to each other rather than across the crossing",
        "correct": false,
        "feedback": "Chose vertically opposite. The two marked angles are indeed side by side, but the figure holds two opposite pairs whether or not they carry marks: the angles left and right of the crossing, and the angles above and below it.",
        "misconceptionId": "G9-WRONGOP:d12-A"
      },
      {
        "text": "at-a-point: nothing in the figure stands in it, since a total of \\(360\\)° would need four separate lines, and what this figure gives is the \\(180\\)° of a triangle",
        "correct": false,
        "feedback": "Chose the angles at a point. Two lines through one point already make four angles that fill the turn, so the \\(360\\)° total does apply here; and there is no triangle in the figure to supply a \\(180\\)°.",
        "misconceptionId": "G9-AREA:d12-B"
      },
      {
        "text": "linear-pair: nothing in the figure stands in it, since the two angles either side of the sloping line are a corresponding pair instead",
        "correct": false,
        "feedback": "Chose a linear pair. The angles either side of the sloping line do form a linear pair, since their outer arms make one straight line; naming them corresponding brings in a relation the figure has no second crossing for.",
        "misconceptionId": "G9-BOUNDS:d12-C"
      },
      {
        "text": "corresponding: nothing in the figure stands in it, since a corresponding pair needs a third line crossing two others, and here two lines meet at one point",
        "correct": true,
        "feedback": "Correct. A corresponding pair needs one angle at each of two crossings made by a third line, and this figure has a single crossing of two lines, so nothing in it is a corresponding pair. The other three reasons each hold of angles here."
      }
    ],
    "backward": "What a corresponding pair at a transversal needs, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d12-A",
        "description": "Chose vertically-opposite: nothing in the figure stands in it, since the \\(73\\)° angle and \\(x\\) lie next to each other rather than across the crossing",
        "rootCause": "Wrong Operation Substituted — The two marked angles are indeed side by side, but the figure holds two opposite pairs whether or not they carry marks: the angles left and right of the crossing, and the angles above and below it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-AREA:d12-B",
        "description": "Chose at-a-point: nothing in the figure stands in it, since a total of \\(360\\)° would need four separate lines, and what this figure gives is the \\(180\\)° of a triangle",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Two lines through one point already make four angles that fill the turn, so the \\(360\\)° total does apply here; and there is no triangle in the figure to supply a \\(180\\)°.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-BOUNDS:d12-C",
        "description": "Chose linear-pair: nothing in the figure stands in it, since the two angles either side of the sloping line are a corresponding pair instead",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — The angles either side of the sloping line do form a linear pair, since their outer arms make one straight line; naming them corresponding brings in a relation the figure has no second crossing for.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "The angle \\(x\\) below P and the angle \\(y\\) above Q both lie between the two parallel lines. What relation do these two angles stand in?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 332.568 293.72\" width=\"332.568\" height=\"293.72\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x below P; y above Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x below P; y above Q.</title>\n<line class=\"ray\" x1=\"100.968\" y1=\"96.16\" x2=\"272.568\" y2=\"96.16\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"197.56\" x2=\"231.6\" y2=\"197.56\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"131.19\" y1=\"233.72\" x2=\"201.378\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 180.153 92.027 L 186.768 96.16 L 180.153 100.294\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 193.427 L 145.8 197.56 L 139.185 201.694\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 176.541 121.472 A 27.3 27.3 0 0 0 214.068 96.16\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"210.281\" y=\"131.019\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 156.027 172.248 A 27.3 27.3 0 0 0 118.5 197.56\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"122.288\" y=\"162.702\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "Alternate angles: they sit at the two crossings, on opposite sides of the transversal, both between the parallels",
        "correct": true,
        "feedback": "Correct. \\(x\\) and \\(y\\) both lie between the two parallels, and the transversal has \\(x\\) on one side of it and \\(y\\) on the other side, which is exactly what makes a pair alternate."
      },
      {
        "text": "Vertically opposite angles: the two of them face each other across one crossing of two straight lines",
        "correct": false,
        "feedback": "Chose vertically opposite angles, facing each other across one crossing. Such a pair needs both of its angles at the same point, and \\(x\\) sits at P while \\(y\\) sits at Q, which are two different crossings.",
        "misconceptionId": "G9-SIMULT:d13-B"
      },
      {
        "text": "Corresponding angles: each of them sits in the same position at its own crossing, one above each parallel",
        "correct": false,
        "feedback": "Chose corresponding angles, each in the same position at its own crossing. A corresponding pair sits the same way round at both crossings, and these two do not: \\(x\\) lies on one side of the transversal while \\(y\\) lies on the other.",
        "misconceptionId": "G9-ROUND:d13-C"
      },
      {
        "text": "Alternate angles: they sit on the same side of the transversal, with one of them at each of the two crossings, so they add to \\(180\\)°",
        "correct": false,
        "feedback": "Chose alternate angles, on the same side of the transversal. The name is the right one, but the ground stated belongs to the co-interior pair, and a pair on one side of the transversal and between the parallels adds to \\(180\\)° instead of matching.",
        "misconceptionId": "G9-SIMULT:d13-D"
      }
    ],
    "backward": "Naming alternate, corresponding and co-interior pairs at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where two triangles are shown to be congruent from matching sides and angles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d13-B",
        "description": "Chose Vertically opposite angles: the two of them face each other across one crossing of two straight lines",
        "rootCause": "Simultaneous Equations Substitution Error — Facing each other across one crossing.",
        "remediation": "Such a pair needs both of its angles at the same point, and \\(x\\) sits at P while \\(y\\) sits at Q, which are two different crossings."
      },
      {
        "misconceptionId": "G9-ROUND:d13-C",
        "description": "Chose Corresponding angles: each of them sits in the same position at its own crossing, one above each parallel",
        "rootCause": "Rounding or Significant Figures Error — Each in the same position at its own crossing.",
        "remediation": "A corresponding pair sits the same way round at both crossings, and these two do not: \\(x\\) lies on one side of the transversal while \\(y\\) lies on the other."
      },
      {
        "misconceptionId": "G9-SIMULT:d13-D",
        "description": "Chose Alternate angles: they sit on the same side of the transversal, with one of them at each of the two crossings, so they add to \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — On the same side of the transversal.",
        "remediation": "The name is the right one, but the ground stated belongs to the co-interior pair, and a pair on one side of the transversal and between the parallels adds to \\(180\\)° instead of matching."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "Work out the angle \\(x\\) to the right of Q, and name the relation that gives it.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 322.601 295.992\" width=\"322.601\" height=\"295.992\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 73° to the right of P; x to the right of Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 73° to the right of P; x to the right of Q.</title>\n<line class=\"ray\" x1=\"91.001\" y1=\"97.296\" x2=\"262.601\" y2=\"97.296\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"198.696\" x2=\"231.6\" y2=\"198.696\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"134.398\" y1=\"235.992\" x2=\"188.204\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 170.186 93.163 L 176.801 97.296 L 170.186 101.429\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 194.563 L 145.8 198.696 L 139.185 202.829\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 204.101 97.296 A 27.3 27.3 0 0 0 184.783 71.189\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"215.339\" y=\"68.779\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">73°</text>\n<path class=\"angle-arc\" d=\"M 173.1 198.696 A 27.3 27.3 0 0 0 153.782 172.589\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"179.685\" y=\"173.622\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(73\\)°, because \\(x\\) and the \\(73\\)° angle are alternate angles, lying one at each crossing, and an alternate pair is equal",
        "correct": false,
        "feedback": "Chose \\(73\\)° with \\(x\\) and the \\(73\\)° angle alternate. The size is right and the name is not: an alternate pair has one of its angles on each side of the transversal, while both of these lie on its right.",
        "misconceptionId": "G9-SIMULT:d14-A"
      },
      {
        "text": "\\(73\\)°, because \\(x\\) and the \\(73\\)° angle are corresponding angles, one to the right of each crossing, and such a pair is equal",
        "correct": true,
        "feedback": "Correct. The \\(73\\)° angle and \\(x\\) each lie to the right of their own crossing, one at P and one at Q, so they are corresponding angles, and a corresponding pair at a pair of parallel lines is equal; \\(x = 73\\)°."
      },
      {
        "text": "\\(73\\)°, because \\(x\\) and the \\(73\\)° angle are co-interior angles, lying one at each crossing, and a co-interior pair is equal while the two lines stay parallel",
        "correct": false,
        "feedback": "Chose \\(73\\)° with \\(x\\) and the \\(73\\)° angle co-interior. The size is right, and neither half of the reason holds: a co-interior pair lies between the two parallels on one side of the transversal, and such a pair adds to \\(180\\)° rather than matching.",
        "misconceptionId": "G9-WRONGQ:d14-C"
      },
      {
        "text": "\\(107\\)°, from \\(180\\)° − \\(73\\)°, because the \\(73\\)° angle and \\(x\\) make a pair of angles that adds to two right angles",
        "correct": false,
        "feedback": "Chose \\(107\\)° from \\(180\\)° − \\(73\\)°. Taking the angle from two right angles fits a pair that lies along one straight line, or a pair between the parallels on one side of the transversal; these two sit the same way round at their own crossings, so they match instead and \\(73\\)° is the size.",
        "misconceptionId": "G9-ROUND:d14-D"
      }
    ],
    "backward": "Using corresponding angles at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the exterior angles of a polygon are added to one full turn.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d14-A",
        "description": "Chose \\(73\\)°, because \\(x\\) and the \\(73\\)° angle are alternate angles, lying one at each crossing, and an alternate pair is equal",
        "rootCause": "Simultaneous Equations Substitution Error — The size is right and the name is not: an alternate pair has one of its angles on each side of the transversal, while both of these lie on its right.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-WRONGQ:d14-C",
        "description": "Chose \\(73\\)°, because \\(x\\) and the \\(73\\)° angle are co-interior angles, lying one at each crossing, and a co-interior pair is equal while the two lines stay parallel",
        "rootCause": "Wrong Value Reported — The size is right, and neither half of the reason holds: a co-interior pair lies between the two parallels on one side of the transversal, and such a pair adds to \\(180\\)° rather than matching.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-ROUND:d14-D",
        "description": "Chose \\(107\\)°, from \\(180\\)° − \\(73\\)°, because the \\(73\\)° angle and \\(x\\) make a pair of angles that adds to two right angles",
        "rootCause": "Rounding or Significant Figures Error — Taking the angle from two right angles fits a pair that lies along one straight line, or a pair between the parallels on one side of the transversal; these two sit the same way round at their own crossings, so they match instead and \\(73\\)° is the size.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "The \\(62\\)° angle below P and the angle \\(x\\) to the right of Q both lie between the parallel lines, on the same side of the transversal. Work out \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 345.515 290.27\" width=\"345.515\" height=\"290.27\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 62° below P; x to the right of Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 62° below P; x to the right of Q.</title>\n<line class=\"ray\" x1=\"60\" y1=\"94.435\" x2=\"231.6\" y2=\"94.435\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"113.915\" y1=\"195.835\" x2=\"285.515\" y2=\"195.835\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"218.025\" y1=\"230.27\" x2=\"127.491\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 90.302 L 145.8 94.435 L 139.185 98.568\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 193.101 191.702 L 199.715 195.835 L 193.101 199.968\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 158.617 118.539 A 27.3 27.3 0 0 0 173.1 94.435\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"187.107\" y=\"119.255\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">62°</text>\n<path class=\"angle-arc\" d=\"M 227.015 195.835 A 27.3 27.3 0 0 0 186.899 171.73\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"221.321\" y=\"159.877\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(298\\)°, because the angles at the crossing Q make up one full turn: \\(360\\)° − \\(62\\)° = \\(298\\)°",
        "correct": false,
        "feedback": "Chose \\(298\\)° from \\(360\\)° − \\(62\\)°. A full turn is what the four angles at Q come to all together, and the pair named here is one angle at Q with one angle at P, so the total belonging to the pair is \\(180\\)°.",
        "misconceptionId": "G9-SIMULT:d15-A"
      },
      {
        "text": "\\(62\\)°, because a pair of angles between the parallels on one side of the transversal is equal",
        "correct": false,
        "feedback": "Chose \\(62\\)°, with a pair on one side of the transversal equal. The pairs that match are the alternate pair, with one angle on each side of the transversal, and the corresponding pair, placed the same way round at the two crossings; this pair adds to \\(180\\)°.",
        "misconceptionId": "G9-SIMULT:d15-B"
      },
      {
        "text": "\\(118\\)°, because a pair placed like that adds to two right angles: \\(180\\)° − \\(62\\)° = \\(118\\)°",
        "correct": true,
        "feedback": "Correct. The two angles lie between the parallels on the same side of the transversal, so they are a co-interior pair and add to two right angles: \\(x = 180\\)° − \\(62\\)° = \\(118\\)°."
      },
      {
        "text": "\\(28\\)°, because the two angles between the parallels make up a right angle: \\(90\\)° − \\(62\\)° = \\(28\\)°",
        "correct": false,
        "feedback": "Chose \\(28\\)° from \\(90\\)° − \\(62\\)°. A right angle is not the total of this pair: the transversal cuts the upper parallel at \\(62\\)° on that side, and the two angles between the parallels make up two right angles together, so the total to subtract from is \\(180\\)°.",
        "misconceptionId": "G9-SIMULT:d15-D"
      }
    ],
    "backward": "Using co-interior angles at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where the opposite angles of a cyclic quadrilateral are added.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d15-A",
        "description": "Chose \\(298\\)°, because the angles at the crossing Q make up one full turn: \\(360\\)° − \\(62\\)° = \\(298\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — A full turn is what the four angles at Q come to all together, and the pair named here is one angle at Q with one angle at P, so the total belonging to the pair is \\(180\\)°.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-B",
        "description": "Chose \\(62\\)°, because a pair of angles between the parallels on one side of the transversal is equal",
        "rootCause": "Simultaneous Equations Substitution Error — With a pair on one side of the transversal equal.",
        "remediation": "The pairs that match are the alternate pair, with one angle on each side of the transversal, and the corresponding pair, placed the same way round at the two crossings; this pair adds to \\(180\\)°."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-D",
        "description": "Chose \\(28\\)°, because the two angles between the parallels make up a right angle: \\(90\\)° − \\(62\\)° = \\(28\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — A right angle is not the total of this pair: the transversal cuts the upper parallel at \\(62\\)° on that side, and the two angles between the parallels make up two right angles together, so the total to subtract from is \\(180\\)°.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C6",
    "clusterName": "Angle chases with reasons — genuine synthesis, combining at least two of clusters 2-5 with every step's reason named",
    "question": "One of the four reasons below cannot be used anywhere in this figure. Which line names that reason and gives the right ground for ruling it out?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.851 298.641\" width=\"305.851\" height=\"298.641\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 98° to the right of Q; x above P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 98° to the right of Q; x above P.</title>\n<line class=\"ray\" x1=\"60\" y1=\"98.62\" x2=\"231.6\" y2=\"98.62\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"74.251\" y1=\"200.02\" x2=\"245.851\" y2=\"200.02\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"165.479\" y1=\"238.641\" x2=\"140.372\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 94.487 L 145.8 98.62 L 139.185 102.754\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 153.436 195.887 L 160.051 200.02 L 153.436 204.154\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 187.351 200.02 A 27.3 27.3 0 0 0 156.251 172.986\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"190.829\" y=\"164.614\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">98°</text>\n<path class=\"angle-arc\" d=\"M 142.001 71.586 A 27.3 27.3 0 0 0 118.5 98.62\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"113.944\" y=\"70.928\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "An exterior angle of a triangle equals the two interior angles opposite it: no angle lying outside the pair of parallels is marked anywhere in the figure, and a reason can only be used on angles the figure has marked",
        "correct": false,
        "feedback": "Chose the exterior-angle reason, with no angle marked outside the parallels. That reason is indeed the unusable one, and the ground is wrong twice: \\(x\\) is marked above P, which is outside the parallels, and whether an angle carries a mark has no bearing on whether a triangle is there.",
        "misconceptionId": "G9-AREA:d16-A"
      },
      {
        "text": "Co-interior angles add to \\(180\\)°: the three lines drawn here already close a triangle, and the angle sum of that triangle settles the angles instead",
        "correct": false,
        "feedback": "Chose co-interior angles, with the three lines closing a triangle. Two parallel lines never meet, so nothing is closed off; and the \\(98\\)° angle to the right of Q with the angle below P form a co-interior pair, which makes that reason usable here.",
        "misconceptionId": "G9-SIMULT:d16-B"
      },
      {
        "text": "Alternate angles are equal: an alternate pair needs a second line crossing the transversal, and this figure has only the one, so no such pair is available anywhere in it",
        "correct": false,
        "feedback": "Chose alternate angles, needing a second line across the transversal. One transversal is all such a pair asks for — one angle at each crossing, on opposite sides of the transversal — and the \\(98\\)° angle with the angle to the left of P is such a pair.",
        "misconceptionId": "G9-WRONGQ:d16-C"
      },
      {
        "text": "An exterior angle of a triangle equals the two interior angles opposite it: no triangle is closed here, since the two lines that would have to meet are parallel",
        "correct": true,
        "feedback": "Correct. The transversal meets each parallel, but the two parallels never meet each other, so the three lines close no triangle at all and there is no exterior angle of a triangle to use; each of the other three reasons does hold somewhere here."
      }
    ],
    "backward": "The angle properties of a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a quadrilateral is sorted by the properties of its sides.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d16-A",
        "description": "Chose An exterior angle of a triangle equals the two interior angles opposite it: no angle lying outside the pair of parallels is marked anywhere in the figure, and a reason can only be used on angles the figure has marked",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — With no angle marked outside the parallels.",
        "remediation": "That reason is indeed the unusable one, and the ground is wrong twice: \\(x\\) is marked above P, which is outside the parallels, and whether an angle carries a mark has no bearing on whether a triangle is there."
      },
      {
        "misconceptionId": "G9-SIMULT:d16-B",
        "description": "Chose Co-interior angles add to \\(180\\)°: the three lines drawn here already close a triangle, and the angle sum of that triangle settles the angles instead",
        "rootCause": "Simultaneous Equations Substitution Error — With the three lines closing a triangle.",
        "remediation": "Two parallel lines never meet, so nothing is closed off; and the \\(98\\)° angle to the right of Q with the angle below P form a co-interior pair, which makes that reason usable here."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-C",
        "description": "Chose Alternate angles are equal: an alternate pair needs a second line crossing the transversal, and this figure has only the one, so no such pair is available anywhere in it",
        "rootCause": "Wrong Value Reported — Needing a second line across the transversal.",
        "remediation": "One transversal is all such a pair asks for — one angle at each crossing, on opposite sides of the transversal — and the \\(98\\)° angle with the angle to the left of P is such a pair."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "Two angles are marked, each of them \\(72\\)°: one stands to the right of P, above the upper line, the other to the right of Q, above the lower. Nothing else may be assumed. Do the lines run parallel, and what settles it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324.547 295.582\" width=\"324.547\" height=\"295.582\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 72° to the right of P; 72° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 72° to the right of P; 72° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"92.947\" y1=\"97.091\" x2=\"264.547\" y2=\"97.091\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"198.491\" x2=\"231.6\" y2=\"198.491\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"133.748\" y1=\"235.582\" x2=\"190.799\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 206.047 97.091 A 27.3 27.3 0 0 0 187.183 71.127\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"217.555\" y=\"68.896\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">72°</text>\n<path class=\"angle-arc\" d=\"M 173.1 198.491 A 27.3 27.3 0 0 0 154.236 172.527\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"184.608\" y=\"170.296\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">72°</text>\n</svg></div>",
    "options": [
      {
        "text": "Parallel: the two angles sit in matching positions at the two crossings, so they are corresponding, and equal corresponding angles make two lines parallel",
        "correct": true,
        "feedback": "Correct. Each marked angle lies to the right of the crossing line and above its own line, which is the same position at each crossing, so the pair is corresponding. Both are \\(72\\)°, and the converse of the corresponding-angle property carries equal corresponding angles to parallel lines."
      },
      {
        "text": "Parallel: the two angles lie on the same side of the crossing line, so they are co-interior, and equal co-interior angles make two lines parallel wherever that line meets them",
        "correct": false,
        "feedback": "Chose a co-interior pair. Both angles of a co-interior pair lie between the two lines, and the \\(72\\)° at P lies above the upper line; and a co-interior pair makes lines parallel by totalling \\(180\\)°, not by being equal, while \\(72\\)° + \\(72\\)° = \\(144\\)°.",
        "misconceptionId": "G9-SIMULT:d17-B"
      },
      {
        "text": "Parallel: the two angles lie one at each of the two crossings, so they are alternate, and equal alternate angles make two lines parallel",
        "correct": false,
        "feedback": "Chose an alternate pair. Alternate angles lie on opposite sides of the crossing line, and both of these lie to the right of it. Being one at each crossing is not by itself enough to make a pair alternate.",
        "misconceptionId": "G9-WRONGOP:d17-C"
      },
      {
        "text": "Not parallel: equal angles at two crossings are what parallel lines produce, so that equality is a consequence and cannot be used as a test",
        "correct": false,
        "feedback": "Chose the verdict that nothing is settled. The two directions are separate statements: that parallel lines make equal corresponding angles is one, and that equal corresponding angles make lines parallel is its converse, a theorem in its own right that Ch11 proves without the parallel postulate.",
        "misconceptionId": "G9-INCOMPLETE:d17-D"
      }
    ],
    "backward": "The converse of the corresponding-angle property, proved as a result in its own right, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d17-B",
        "description": "Chose Parallel: the two angles lie on the same side of the crossing line, so they are co-interior, and equal co-interior angles make two lines parallel wherever that line meets them",
        "rootCause": "Simultaneous Equations Substitution Error — Both angles of a co-interior pair lie between the two lines, and the \\(72\\)° at P lies above the upper line; and a co-interior pair makes lines parallel by totalling \\(180\\)°, not by being equal, while \\(72\\)° + \\(72\\)° = \\(144\\)°.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-WRONGOP:d17-C",
        "description": "Chose Parallel: the two angles lie one at each of the two crossings, so they are alternate, and equal alternate angles make two lines parallel",
        "rootCause": "Wrong Operation Substituted — Alternate angles lie on opposite sides of the crossing line, and both of these lie to the right of it.",
        "remediation": "Being one at each crossing is not by itself enough to make a pair alternate."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d17-D",
        "description": "Chose Not parallel: equal angles at two crossings are what parallel lines produce, so that equality is a consequence and cannot be used as a test",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The two directions are separate statements: that parallel lines make equal corresponding angles is one, and that equal corresponding angles make lines parallel is its converse, a theorem in its own right that Ch11 proves without the parallel postulate.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "The sketch marks \\(68\\)° to the right of Q and \\(x\\) below P; both lie between the two lines, to the right of the crossing line, and \\(x\\) has not been measured. Take only the marked angles as given. Which single given would on its own entitle the conclusion that the two lines are parallel?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 332.568 293.72\" width=\"332.568\" height=\"293.72\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 68° to the right of Q; x below P. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 68° to the right of Q; x below P. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"100.968\" y1=\"96.16\" x2=\"272.568\" y2=\"96.16\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"197.56\" x2=\"231.6\" y2=\"197.56\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"131.19\" y1=\"233.72\" x2=\"201.378\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 173.1 197.56 A 27.3 27.3 0 0 0 156.027 172.248\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.652\" y=\"170.68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">68°</text>\n<path class=\"angle-arc\" d=\"M 176.541 121.472 A 27.3 27.3 0 0 0 214.068 96.16\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"210.281\" y=\"131.019\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 68\\)°, the value that makes the two marked angles equal to each other",
        "correct": false,
        "feedback": "Chose \\(x = 68\\)°. Equality is the test for the alternate pair and for the corresponding pair. This pair is co-interior, and \\(68\\)° + \\(68\\)° = \\(136\\)°, which is \\(44\\)° short of the two right angles the pair needs.",
        "misconceptionId": "G9-SIMULT:d18-A"
      },
      {
        "text": "\\(x = 112\\)°, the value that makes the co-interior pair total two right angles",
        "correct": true,
        "feedback": "Correct. \\(x\\) and the \\(68\\)° are co-interior: one at each crossing, both between the two lines, both to the right of the crossing line. With \\(x = 112\\)°, the pair totals \\(112\\)° + \\(68\\)° = \\(180\\)°, and the converse of the co-interior property carries a co-interior pair totalling two right angles to parallel lines."
      },
      {
        "text": "\\(x = 125\\)°, which brings the pair to \\(193\\)° and puts the angle at P above the \\(68\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 125\\)°. Then \\(68\\)° + \\(125\\)° = \\(193\\)°, more than two right angles, so on the other side of the crossing line the co-interior angles total \\(167\\)°, and by the parallel postulate the two lines meet on that side.",
        "misconceptionId": "G9-REARRANGE:d18-C"
      },
      {
        "text": "that the two angles at Q along the lower line total \\(180\\)°, as a straight line gives",
        "correct": false,
        "feedback": "Chose the total at Q. Those two angles lie together along the lower line, so they total \\(180\\)° whatever \\(x\\) comes to. A given the sketch already carries adds nothing, and the lines are no more parallel for it.",
        "misconceptionId": "G9-WRONGOP:d18-D"
      }
    ],
    "backward": "The converse of the co-interior property, that a pair totalling two right angles makes the lines parallel, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d18-A",
        "description": "Chose \\(x = 68\\)°, the value that makes the two marked angles equal to each other",
        "rootCause": "Simultaneous Equations Substitution Error — Equality is the test for the alternate pair and for the corresponding pair.",
        "remediation": "This pair is co-interior, and \\(68\\)° + \\(68\\)° = \\(136\\)°, which is \\(44\\)° short of the two right angles the pair needs."
      },
      {
        "misconceptionId": "G9-REARRANGE:d18-C",
        "description": "Chose \\(x = 125\\)°, which brings the pair to \\(193\\)° and puts the angle at P above the \\(68\\)°",
        "rootCause": "Inverse Operations Applied in Wrong Order — Then \\(68\\)° + \\(125\\)° = \\(193\\)°, more than two right angles, so on the other side of the crossing line the co-interior angles total \\(167\\)°, and by the parallel postulate the two lines meet on that side.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-WRONGOP:d18-D",
        "description": "Chose that the two angles at Q along the lower line total \\(180\\)°, as a straight line gives",
        "rootCause": "Wrong Operation Substituted — Those two angles lie together along the lower line, so they total \\(180\\)° whatever \\(x\\) comes to.",
        "remediation": "A given the sketch already carries adds nothing, and the lines are no more parallel for it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "Here is a true statement: \"If two lines are parallel, then a pair of corresponding angles is equal.\" Which of these is its converse?",
    "options": [
      {
        "text": "If two lines are not parallel, then no pair of corresponding angles is equal — both parts negated and left in the order they stood in",
        "correct": false,
        "feedback": "Chose both parts negated in place. That is the inverse. An inverse is equivalent to the converse and not to the original, so it needs the same separate justification the converse needs; it does not come free with the statement above.",
        "misconceptionId": "G9-PROPORTION:d19-A"
      },
      {
        "text": "If a pair of corresponding angles is not equal, then the two lines are not parallel — the two parts exchanged and both of them negated",
        "correct": false,
        "feedback": "Chose the parts exchanged and both negated. That is the contrapositive. The contrapositive says exactly what the original says, so it is true the moment the original is — which is why it is not the statement being asked for.",
        "misconceptionId": "G9-RATE:d19-B"
      },
      {
        "text": "If a pair of corresponding angles is equal, then the two lines are parallel — the two parts exchanged, neither of them negated",
        "correct": true,
        "feedback": "Correct. The converse of \"if P then Q\" is \"if Q then P\": the condition and the conclusion change places and neither is negated. Here that reads from equal corresponding angles to the lines being parallel. It is true, but it is a separate statement with a proof of its own (Ch11)."
      },
      {
        "text": "If two lines are parallel, then a pair of corresponding angles is equal — the statement left exactly as it stands, with nothing moved",
        "correct": false,
        "feedback": "Chose the original, unchanged. A converse has to move something: the condition and the conclusion change places, and here nothing has.",
        "misconceptionId": "G9-OTHER:d19-D"
      }
    ],
    "backward": "Forming the converse of an if-then statement, and telling it from the inverse and the contrapositive, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:d19-A",
        "description": "Chose If two lines are not parallel, then no pair of corresponding angles is equal — both parts negated and left in the order they stood in",
        "rootCause": "Direct and Inverse Proportion Confused — That is the inverse.",
        "remediation": "An inverse is equivalent to the converse and not to the original, so it needs the same separate justification the converse needs; it does not come free with the statement above."
      },
      {
        "misconceptionId": "G9-RATE:d19-B",
        "description": "Chose If a pair of corresponding angles is not equal, then the two lines are not parallel — the two parts exchanged and both of them negated",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the contrapositive.",
        "remediation": "The contrapositive says exactly what the original says, so it is true the moment the original is — which is why it is not the statement being asked for."
      },
      {
        "misconceptionId": "G9-OTHER:d19-D",
        "description": "Chose If two lines are parallel, then a pair of corresponding angles is equal — the statement left exactly as it stands, with nothing moved",
        "rootCause": "Not Yet Grouped (Grade 9) — Unchanged.",
        "remediation": "A converse has to move something: the condition and the conclusion change places, and here nothing has."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "Four lines lie in one plane. The line a is parallel to \\(d\\), and the line b is parallel to \\(d\\). The line c crosses a, b and \\(d\\). Which pair among a, b and c must be parallel, and what gives it?",
    "options": [
      {
        "text": "a, b and c are all parallel to one another, since each of the three is either parallel to \\(d\\) or crosses it",
        "correct": false,
        "feedback": "Chose all three. The line c crosses a, so c and a meet and cannot be parallel; the same goes for c and b. Only a and b are left for the conclusion.",
        "misconceptionId": "G9-INCOMPLETE:d20-A"
      },
      {
        "text": "a and b, because the one line c crosses both of them, and a pair of lines cut by a single crossing line runs the same way",
        "correct": false,
        "feedback": "Chose the right pair for the wrong reason. One line crossing two others says nothing on its own about whether those two meet; it is the angles that line makes with them — equal corresponding angles, equal alternate angles, or co-interior angles totalling \\(180\\)° — that settle it, and no angle has been given here.",
        "misconceptionId": "G9-PARTIAL:d20-B"
      },
      {
        "text": "No pair need be parallel: a and b are each kept clear of \\(d\\), and that leaves the two of them free to meet each other",
        "correct": false,
        "feedback": "Chose the verdict that nothing follows. Being parallel to \\(d\\) does more than keep a and b clear of \\(d\\). If a and b met, two different lines through that point would each be parallel to \\(d\\), which a plane does not allow.",
        "misconceptionId": "G9-OTHER:d20-C"
      },
      {
        "text": "a and b, because two lines that are each parallel to the same line are parallel to each other",
        "correct": true,
        "feedback": "Correct. a is parallel to \\(d\\) and b is parallel to \\(d\\), so a and b are two lines parallel to the same line, and in a plane that makes them parallel to each other. The line c meets all three, so c is parallel to none of them."
      }
    ],
    "backward": "The parallel postulate and the result that two lines parallel to the same line are parallel to each other, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d20-A",
        "description": "Chose a, b and c are all parallel to one another, since each of the three is either parallel to \\(d\\) or crosses it",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The line c crosses a, so c and a meet and cannot be parallel; the same goes for c and b.",
        "remediation": "Only a and b are left for the conclusion."
      },
      {
        "misconceptionId": "G9-PARTIAL:d20-B",
        "description": "Chose a and b, because the one line c crosses both of them, and a pair of lines cut by a single crossing line runs the same way",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — One line crossing two others says nothing on its own about whether those two meet; it is the angles that line makes with them — equal corresponding angles, equal alternate angles, or co-interior angles totalling \\(180\\)° — that settle it, and no angle has been given here.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OTHER:d20-C",
        "description": "Chose No pair need be parallel: a and b are each kept clear of \\(d\\), and that leaves the two of them free to meet each other",
        "rootCause": "Not Yet Grouped (Grade 9) — Being parallel to \\(d\\) does more than keep a and b clear of \\(d\\).",
        "remediation": "If a and b met, two different lines through that point would each be parallel to \\(d\\), which a plane does not allow."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "The figure shows triangle ABC with its base produced. Angle A is \\(28\\)° and angle B is \\(44\\)°. How big is angle C, marked \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 294.2 170.656\" width=\"294.2\" height=\"170.656\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the right-hand base vertex; marked: 28° at A; 44° at B; x at C. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the right-hand base vertex; marked: 28° at A; 44° at B; x at C. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"104.578\" x2=\"190\" y2=\"104.578\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"190\" y1=\"104.578\" x2=\"143.838\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"143.838\" y1=\"60\" x2=\"60\" y2=\"104.578\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"190\" y1=\"104.578\" x2=\"234.2\" y2=\"104.578\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 104.578 A 27.3 27.3 0 0 0 84.104 91.761\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"106.717\" y=\"92.93\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">28°</text>\n<path class=\"angle-arc\" d=\"M 174.17 89.3 A 22 22 0 0 0 168 104.578\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"156.6\" y=\"91.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" fill=\"#1f2937\">44°</text>\n<path class=\"angle-arc\" d=\"M 131.48 66.57 A 14 14 0 0 0 153.91 69.73\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"140.8\" y=\"81.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(108\\)°",
        "correct": true,
        "feedback": "Correct. The three angles of a triangle add to \\(180\\)°, so angle C = \\(180 − 28 − 44 = 108\\)°."
      },
      {
        "text": "\\(72\\)°",
        "correct": false,
        "feedback": "Chose \\(72\\)°. This is \\(28 + 44\\), the two given angles added. Their total is the part of the \\(180\\)° that the two of them already use up, so the third angle is what is left when that total is taken away.",
        "misconceptionId": "G9-RATIO:d21-B"
      },
      {
        "text": "\\(152\\)°",
        "correct": false,
        "feedback": "Chose \\(152\\)°. A full turn was taken as the total, with the angle outside the triangle at the vertex where the base is produced counted in as a fourth angle: that outside angle is \\(180 − 44 = 136\\)°, and \\(360 − 28 − 44 − 136 = 152\\). A full turn of \\(360\\)° is the total of the angles that meet all round one point, and the three angles inside a triangle come to \\(180\\)° between them.",
        "misconceptionId": "G9-COUNT:d21-C"
      },
      {
        "text": "\\(18\\)°",
        "correct": false,
        "feedback": "Chose \\(18\\)°. The two given angles were taken from \\(90\\)° instead of from \\(180\\)°: \\(90 − 28 − 44 = 18\\). A right angle is the total of the two acute angles in a right-angled triangle, and nothing here says this triangle has a right angle.",
        "misconceptionId": "G9-WRONGOP:d21-D"
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where that total is used twice over to reach the angle sum of a four-sided figure.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d21-B",
        "description": "Chose \\(72\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — This is \\(28 + 44\\), the two given angles added.",
        "remediation": "Their total is the part of the \\(180\\)° that the two of them already use up, so the third angle is what is left when that total is taken away."
      },
      {
        "misconceptionId": "G9-COUNT:d21-C",
        "description": "Chose \\(152\\)°",
        "rootCause": "Counting Off-By-One — A full turn was taken as the total, with the angle outside the triangle at the vertex where the base is produced counted in as a fourth angle: that outside angle is \\(180 − 44 = 136\\)°, and \\(360 − 28 − 44 − 136 = 152\\).",
        "remediation": "A full turn of \\(360\\)° is the total of the angles that meet all round one point, and the three angles inside a triangle come to \\(180\\)° between them."
      },
      {
        "misconceptionId": "G9-WRONGOP:d21-D",
        "description": "Chose \\(18\\)°",
        "rootCause": "Wrong Operation Substituted — The two given angles were taken from \\(90\\)° instead of from \\(180\\)°: \\(90 − 28 − 44 = 18\\).",
        "remediation": "A right angle is the total of the two acute angles in a right-angled triangle, and nothing here says this triangle has a right angle."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "In the figure the base of triangle ABC is produced beyond A, and \\(x\\) is the exterior angle there. Angle B is \\(53\\)° and angle C is \\(62\\)°. How big is \\(x\\), and what makes it that?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 209.518\" width=\"273.4\" height=\"209.518\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the left-hand base vertex; marked: 53° at B; 62° at C; x outside the triangle on the left. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the left-hand base vertex; marked: 53° at B; 62° at C; x outside the triangle on the left. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.2\" y1=\"149.518\" x2=\"213.4\" y2=\"149.518\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"213.4\" y1=\"149.518\" x2=\"145.943\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"145.943\" y1=\"60\" x2=\"104.2\" y2=\"149.518\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.2\" y1=\"149.518\" x2=\"60\" y2=\"149.518\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 196.97 127.716 A 27.3 27.3 0 0 0 186.1 149.518\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"170.176\" y=\"127.968\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">53°</text>\n<path class=\"angle-arc\" d=\"M 134.406 84.742 A 27.3 27.3 0 0 0 162.373 81.803\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"150.291\" y=\"101.372\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">62°</text>\n<path class=\"angle-arc\" d=\"M 115.737 124.776 A 27.3 27.3 0 0 0 76.9 149.518\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"81.633\" y=\"114.095\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(115\\)°, by angle-sum: the exterior angle is the third angle of the triangle, and the three come to \\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(115\\)°, by angle-sum. The value is right and the reason named is not the one that licenses it: the exterior angle lies outside the triangle and is not one of the three angles that come to \\(180\\)°.",
        "misconceptionId": "G9-AREA:d22-A"
      },
      {
        "text": "\\(115\\)°, by exterior-angle: it is equal to the two interior opposite angles added together, \\(53\\)° + \\(62\\)°",
        "correct": true,
        "feedback": "Correct. The exterior angle at A is equal to the two interior opposite angles added, the ones at B and C, so \\(x = 53 + 62 = 115\\)°. The other direction checks it: angle A is \\(180 − 53 − 62 = 65\\)°, and \\(x\\) lies along the produced base with angle A, so \\(x = 180 − 65 = 115\\)°."
      },
      {
        "text": "\\(115\\)°, by straight-line: the \\(53\\)° and the \\(62\\)° lie along a straight line, which is what makes their total \\(x\\)",
        "correct": false,
        "feedback": "Chose \\(115\\)°, by straight-line. The value is right and the pair of angles cited is the wrong one: the angles lying along the straight line here are \\(x\\) and the interior angle at A beside it, not the \\(53\\)° and the \\(62\\)°, which sit at the other two vertices.",
        "misconceptionId": "G9-SIMULT:d22-C"
      },
      {
        "text": "\\(65\\)°, by exterior-angle: it is equal to the interior angle beside it, which is \\(180 − 53 − 62\\)",
        "correct": false,
        "feedback": "Chose \\(65\\)°, by exterior-angle. \\(180 − 53 − 62 = 65\\) is the interior angle at A, the angle the exterior one stands beside rather than the exterior angle itself; those two together make the produced base, so each is \\(180\\)° less the other.",
        "misconceptionId": "G9-WRONGQ:d22-D"
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where an angle at the centre of a circle is compared with one at the circumference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d22-A",
        "description": "Chose \\(115\\)°, by angle-sum: the exterior angle is the third angle of the triangle, and the three come to \\(180\\)°",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Angle-sum.",
        "remediation": "The value is right and the reason named is not the one that licenses it: the exterior angle lies outside the triangle and is not one of the three angles that come to \\(180\\)°."
      },
      {
        "misconceptionId": "G9-SIMULT:d22-C",
        "description": "Chose \\(115\\)°, by straight-line: the \\(53\\)° and the \\(62\\)° lie along a straight line, which is what makes their total \\(x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Straight-line.",
        "remediation": "The value is right and the pair of angles cited is the wrong one: the angles lying along the straight line here are \\(x\\) and the interior angle at A beside it, not the \\(53\\)° and the \\(62\\)°, which sit at the other two vertices."
      },
      {
        "misconceptionId": "G9-WRONGQ:d22-D",
        "description": "Chose \\(65\\)°, by exterior-angle: it is equal to the interior angle beside it, which is \\(180 − 53 − 62\\)",
        "rootCause": "Wrong Value Reported — Exterior-angle.",
        "remediation": "\\(180 − 53 − 62 = 65\\) is the interior angle at A, the angle the exterior one stands beside rather than the exterior angle itself; those two together make the produced base, so each is \\(180\\)° less the other."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "The figure shows triangle ABC with the base produced beyond B. The exterior angle there is marked \\(n\\), and two of the interior angles are marked \\(x\\) and \\(y\\). Which interior angles does \\(n\\) equal the sum of?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 248.442\" width=\"273.4\" height=\"248.442\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the right-hand base vertex; marked: x at A; y at C; n outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the right-hand base vertex; marked: x at A; y at C; n outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"188.442\" x2=\"169.2\" y2=\"188.442\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"188.442\" x2=\"92.024\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"92.024\" y1=\"60\" x2=\"60\" y2=\"188.442\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"188.442\" x2=\"213.4\" y2=\"188.442\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 188.442 A 27.3 27.3 0 0 0 66.604 161.953\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"93.237\" y=\"162.475\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 85.42 86.489 A 27.3 27.3 0 0 0 106.085 83.401\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"98.173\" y=\"101.143\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 196.5 188.442 A 27.3 27.3 0 0 0 155.139 165.041\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"189.829\" y=\"151.98\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">n</text>\n</svg></div>",
    "options": [
      {
        "text": "adjacent-and-opposite: the angle at B and the angle marked \\(x\\) at A, so \\(n = x\\) plus the angle at B",
        "correct": false,
        "feedback": "Chose adjacent-and-opposite, the angle at B and the angle marked \\(x\\) at A. The angle at B is the one the exterior angle stands beside, and those two come to \\(180\\)° rather than being added to each other; the pair that makes up \\(n\\) leaves the angle at B out.",
        "misconceptionId": "G9-WRONGQ:d23-A"
      },
      {
        "text": "one-opposite: the angle marked \\(x\\) at A on its own, so \\(n = x\\) and nothing further",
        "correct": false,
        "feedback": "Chose one-opposite, the angle marked \\(x\\) at A on its own. Only one of the two opposite angles has been taken. The exterior angle makes up the whole of what the pair comes to, so the angle at C has to go in as well.",
        "misconceptionId": "G9-PARTIAL:d23-B"
      },
      {
        "text": "interior-opposite: the angle marked \\(x\\) at A and the angle marked \\(y\\) at C, so \\(n = x + y\\)",
        "correct": true,
        "feedback": "Correct. \\(n\\) is the exterior angle at B, and the two interior angles that do not meet it at that vertex are the ones at A and C, so \\(n = x + y\\)."
      },
      {
        "text": "all-three: all three interior angles of the triangle, so \\(n = x + y\\) plus the angle at B",
        "correct": false,
        "feedback": "Chose all-three, all three interior angles of the triangle. The three interior angles come to \\(180\\)°, which is what \\(n\\) and the angle at B come to between them; \\(n\\) on its own matches only the two angles away from B.",
        "misconceptionId": "G9-PARTIAL:d23-D"
      }
    ],
    "backward": "Naming the angles of a triangle by their vertices, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where each corner of a polygon carries an exterior angle of its own.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d23-A",
        "description": "Chose adjacent-and-opposite: the angle at B and the angle marked \\(x\\) at A, so \\(n = x\\) plus the angle at B",
        "rootCause": "Wrong Value Reported — The angle at B and the angle marked \\(x\\) at A.",
        "remediation": "The angle at B is the one the exterior angle stands beside, and those two come to \\(180\\)° rather than being added to each other; the pair that makes up \\(n\\) leaves the angle at B out."
      },
      {
        "misconceptionId": "G9-PARTIAL:d23-B",
        "description": "Chose one-opposite: the angle marked \\(x\\) at A on its own, so \\(n = x\\) and nothing further",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The angle marked \\(x\\) at A on its own.",
        "remediation": "Only one of the two opposite angles has been taken. The exterior angle makes up the whole of what the pair comes to, so the angle at C has to go in as well."
      },
      {
        "misconceptionId": "G9-PARTIAL:d23-D",
        "description": "Chose all-three: all three interior angles of the triangle, so \\(n = x + y\\) plus the angle at B",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — All three interior angles of the triangle.",
        "remediation": "The three interior angles come to \\(180\\)°, which is what \\(n\\) and the angle at B come to between them; \\(n\\) on its own matches only the two angles away from B."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "In the figure the base of triangle ABC is produced beyond A, and the exterior angle there is \\(128\\)°. The angle at C is \\(73\\)°. Which pair of interior angles adds up to the \\(128\\)°?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320.2 225.299\" width=\"320.2\" height=\"225.299\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the left-hand base vertex; marked: x at B; 73° at C; 128° outside the triangle on the left. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the left-hand base vertex; marked: x at B; 73° at C; 128° outside the triangle on the left. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.2\" y1=\"165.299\" x2=\"260.2\" y2=\"165.299\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"260.2\" y1=\"165.299\" x2=\"186.469\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"186.469\" y1=\"60\" x2=\"104.2\" y2=\"165.299\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.2\" y1=\"165.299\" x2=\"60\" y2=\"165.299\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 244.541 142.936 A 27.3 27.3 0 0 0 232.9 165.299\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"223.038\" y=\"145.954\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 169.661 81.513 A 27.3 27.3 0 0 0 202.127 82.363\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.38\" y=\"101.586\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">73°</text>\n<path class=\"angle-arc\" d=\"M 121.008 143.786 A 27.3 27.3 0 0 0 76.9 165.299\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"83.711\" y=\"123.29\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">128°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\)° at B and \\(32\\)° at C",
        "correct": false,
        "feedback": "Chose \\(20\\)° at B and \\(32\\)° at C. These two come to \\(52\\)°, which is what is left when \\(128\\)° is taken from \\(180\\)°, so it is the interior angle at A beside the exterior one rather than the pair away from it. The figure also marks C as \\(73\\)°, which \\(32\\)° contradicts.",
        "misconceptionId": "G9-WRONGQ:d24-A"
      },
      {
        "text": "\\(52\\)° at A and \\(73\\)° at C",
        "correct": false,
        "feedback": "Chose \\(52\\)° at A and \\(73\\)° at C. The \\(52\\)° is the interior angle at A, the vertex the exterior angle stands at, and the pair that makes up the exterior angle is taken from the other two vertices; these two come to \\(125\\)° in any case, short of the \\(128\\)° the figure gives.",
        "misconceptionId": "G9-SIMULT:d24-B"
      },
      {
        "text": "\\(107\\)° at B and \\(73\\)° at C",
        "correct": false,
        "feedback": "Chose \\(107\\)° at B and \\(73\\)° at C. These come to \\(180\\)°, the total of all three interior angles of the triangle, which would leave nothing at all for the angle at A. The exterior angle is \\(128\\)°, and that is what the pair has to reach.",
        "misconceptionId": "G9-SIMULT:d24-C"
      },
      {
        "text": "\\(55\\)° at B and \\(73\\)° at C",
        "correct": true,
        "feedback": "Correct. The exterior angle at A is equal to the two interior opposite angles added, the ones at B and C; with C marked as \\(73\\)°, the angle at B is \\(128 − 73 = 55\\)°, and \\(55 + 73 = 128\\)."
      }
    ],
    "backward": "Subtracting to recover a part from a total, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a triangle is constructed from measurements that are given in advance.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d24-A",
        "description": "Chose \\(20\\)° at B and \\(32\\)° at C",
        "rootCause": "Wrong Value Reported — These two come to \\(52\\)°, which is what is left when \\(128\\)° is taken from \\(180\\)°, so it is the interior angle at A beside the exterior one rather than the pair away from it.",
        "remediation": "The figure also marks C as \\(73\\)°, which \\(32\\)° contradicts."
      },
      {
        "misconceptionId": "G9-SIMULT:d24-B",
        "description": "Chose \\(52\\)° at A and \\(73\\)° at C",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(52\\)° is the interior angle at A, the vertex the exterior angle stands at, and the pair that makes up the exterior angle is taken from the other two vertices; these two come to \\(125\\)° in any case, short of the \\(128\\)° the figure gives.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d24-C",
        "description": "Chose \\(107\\)° at B and \\(73\\)° at C",
        "rootCause": "Simultaneous Equations Substitution Error — These come to \\(180\\)°, the total of all three interior angles of the triangle, which would leave nothing at all for the angle at A.",
        "remediation": "The exterior angle is \\(128\\)°, and that is what the pair has to reach."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "Amla's survey plan has two dead-straight paths running right across each other, meeting at a single junction. Against the one opening that carries a mark in the figure she has written \\(145\\)°. What should she enter as that opening's class?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 214.349\" width=\"281.2\" height=\"214.349\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right at 35 degrees to the first; marked: 145° above the crossing.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right at 35 degrees to the first; marked: 145° above the crossing.</title>\n<line class=\"ray\" x1=\"60\" y1=\"108.119\" x2=\"221.2\" y2=\"108.119\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"74.576\" y1=\"154.349\" x2=\"206.624\" y2=\"61.889\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 162.963 92.461 A 27.3 27.3 0 0 0 113.3 108.119\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"127.162\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">145°</text>\n</svg></div>",
    "options": [
      {
        "text": "obtuse, because \\(145\\)° has opened out past the quarter turn of \\(90\\)° but not as far as the half turn of \\(180\\)°",
        "correct": true,
        "feedback": "Correct. An angle is obtuse once it has opened past \\(90\\)° and before it reaches \\(180\\)°; this one has gone \\(55\\)° past the first of those marks and stops \\(35\\)° short of the second."
      },
      {
        "text": "acute, because the opening on the other side of the slanting arm measures \\(35\\)°, and \\(35\\)° is less than \\(90\\)°",
        "correct": false,
        "feedback": "The \\(35\\)° opening lies on the other side of the slanting arm from the mark. Every arm has an opening on each side of it, and the mark is what says which of the two is being asked about.",
        "misconceptionId": "G9-REARRANGE:r1-B"
      },
      {
        "text": "no angle at all, because both arms of the marked corner run on as straight lines through the crossing",
        "correct": false,
        "feedback": "A straight line going through the crossing does not cancel the angles at it, and an angle of \\(180\\)° is a straight angle, which is still an angle. The marked corner is bounded by one arm of each line.",
        "misconceptionId": "G9-CANCEL:r1-C"
      },
      {
        "text": "obtuse, because the arms of the marked angle are not square to one another, and an angle that is not right is obtuse",
        "correct": false,
        "feedback": "The class named is the right one and the test offered for it is not: acute, straight and reflex angles are all angles that are \"not right\" as well. What settles \\(145\\)° is that it lies between \\(90\\)° and \\(180\\)°.",
        "misconceptionId": "G9-OTHER:r1-D"
      }
    ],
    "backward": "The sizes of a right angle and a straight angle, the two marks the classes are set between, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:r1-B",
        "description": "Chose acute, because the opening on the other side of the slanting arm measures \\(35\\)°, and \\(35\\)° is less than \\(90\\)°",
        "rootCause": "Inverse Operations Applied in Wrong Order — The \\(35\\)° opening lies on the other side of the slanting arm from the mark.",
        "remediation": "Every arm has an opening on each side of it, and the mark is what says which of the two is being asked about."
      },
      {
        "misconceptionId": "G9-CANCEL:r1-C",
        "description": "Chose no angle at all, because both arms of the marked corner run on as straight lines through the crossing",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — A straight line going through the crossing does not cancel the angles at it, and an angle of \\(180\\)° is a straight angle, which is still an angle.",
        "remediation": "The marked corner is bounded by one arm of each line."
      },
      {
        "misconceptionId": "G9-OTHER:r1-D",
        "description": "Chose obtuse, because the arms of the marked angle are not square to one another, and an angle that is not right is obtuse",
        "rootCause": "Not Yet Grouped (Grade 9) — The class named is the right one and the test offered for it is not: acute, straight and reflex angles are all angles that are \"not right\" as well.",
        "remediation": "What settles \\(145\\)° is that it lies between \\(90\\)° and \\(180\\)°."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "Devi writes this description: \"MN starts at the point M, passes through the point N, and from there runs on without ever stopping.\" Which of a line, a ray and a segment has Devi described?",
    "options": [
      {
        "text": "ray, because the first letter of the name says which point the arm passes through, so MN ends at N and runs back past M",
        "correct": false,
        "feedback": "The term is right and the reading of the name is not. In the name MN the first letter is the end point, so the arm stops at M and runs out past N; the point it merely passes through is the second one, N.",
        "misconceptionId": "G9-INCOMPLETE:r2-A"
      },
      {
        "text": "ray, because it has exactly one end point of its own, at M, and from that point it runs on without end past N",
        "correct": true,
        "feedback": "Correct. The description gives one end point, M, and then sends the arm on for ever past N, which is a ray: one end point, and no end in the other direction."
      },
      {
        "text": "segment, because MN and NM name two different pieces here, and the one named runs from M to N, which can be measured",
        "correct": false,
        "feedback": "A piece with two ends is a segment, and for a segment MN and NM are the same piece named from one end or the other. What Devi describes never stops past N, so it has no second end to measure to.",
        "misconceptionId": "G9-INCOMPLETE:r2-C"
      },
      {
        "text": "line, because the arm has no end at all in the direction of N, and an arm that has no end in it is a line",
        "correct": false,
        "feedback": "An end has been given to this arm, at M, and a line has no end in either direction. One end point and no second one is exactly what makes an object a ray rather than a line.",
        "misconceptionId": "G9-WRONGQ:r2-D"
      }
    ],
    "backward": "Naming points by capital letters and measuring the length between two of them, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r2-A",
        "description": "Chose ray, because the first letter of the name says which point the arm passes through, so MN ends at N and runs back past M",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The term is right and the reading of the name is not.",
        "remediation": "In the name MN the first letter is the end point, so the arm stops at M and runs out past N; the point it merely passes through is the second one, N."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r2-C",
        "description": "Chose segment, because MN and NM name two different pieces here, and the one named runs from M to N, which can be measured",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — A piece with two ends is a segment, and for a segment MN and NM are the same piece named from one end or the other.",
        "remediation": "What Devi describes never stops past N, so it has no second end to measure to."
      },
      {
        "misconceptionId": "G9-WRONGQ:r2-D",
        "description": "Chose line, because the arm has no end at all in the direction of N, and an arm that has no end in it is a line",
        "rootCause": "Wrong Value Reported — An end has been given to this arm, at M, and a line has no end in either direction.",
        "remediation": "One end point and no second one is exactly what makes an object a ray rather than a line."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Terms and classification: point, line, ray, segment; concurrent, intersecting, parallel, perpendicular; acute, obtuse, right, straight, reflex; naming an angle three ways",
    "question": "A chip in a pane of glass at O has four straight cracks running out from it, reaching the frame at P, Q, R and S in that order anticlockwise. Hema must copy the opening marked \\(x\\) into her book in the agreed three-letter form. Which entry should she write?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 267.655 275.115\" width=\"267.655\" height=\"275.115\" role=\"img\" aria-label=\"4 rays from one point, drawn in order round the point; marked: x between the second and third rays.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>4 rays from one point, drawn in order round the point; marked: x between the second and third rays.</title>\n<line class=\"ray\" x1=\"129.802\" y1=\"139.376\" x2=\"207.655\" y2=\"118.515\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"139.376\" x2=\"143.798\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"139.376\" x2=\"60\" y2=\"99.076\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"139.376\" x2=\"102.235\" y2=\"215.115\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 134.542 112.49 A 27.3 27.3 0 0 0 106.159 125.726\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"112.181\" y=\"101.588\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "angle OQOR, because the angle is bounded by the rays OQ and OR, so its name is built from both of those ray names",
        "correct": false,
        "feedback": "Repeating the vertex letter gives a name of four letters. The agreed name takes one letter from each arm with the single vertex letter between them, which is three letters in all.",
        "misconceptionId": "G9-OTHER:r3-A"
      },
      {
        "text": "angle ROQ and not angle QOR, because the letters have to be read in the order you turn, and the marked angle opens from OR round to OQ",
        "correct": false,
        "feedback": "Angle QOR and angle ROQ are two names for one and the same angle, so there is nothing here to refuse: the vertex is O whichever way round the arms are read, and the arms are OQ and OR either way.",
        "misconceptionId": "G9-ROUND:r3-B"
      },
      {
        "text": "angle QOR, because the name takes one letter from each of the arms OQ and OR, and the vertex O stands between them",
        "correct": true,
        "feedback": "Correct. The two arms of the marked opening are OQ and OR, and the point both of them start from is O, so the agreed name is angle QOR, with the vertex letter in the middle."
      },
      {
        "text": "angle ROS, because the marked angle lies against the ray OR, and the opening on that side is bounded by OR and OS",
        "correct": false,
        "feedback": "That names the next opening round the point, between OR and OS. The mark lies on the other side of OR, in the opening bounded by OQ and OR.",
        "misconceptionId": "G9-ROUND:r3-D"
      }
    ],
    "backward": "That each opening at a point is bounded by two arms meeting there, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r3-A",
        "description": "Chose angle OQOR, because the angle is bounded by the rays OQ and OR, so its name is built from both of those ray names",
        "rootCause": "Not Yet Grouped (Grade 9) — Repeating the vertex letter gives a name of four letters.",
        "remediation": "The agreed name takes one letter from each arm with the single vertex letter between them, which is three letters in all."
      },
      {
        "misconceptionId": "G9-ROUND:r3-B",
        "description": "Chose angle ROQ and not angle QOR, because the letters have to be read in the order you turn, and the marked angle opens from OR round to OQ",
        "rootCause": "Rounding or Significant Figures Error — Angle QOR and angle ROQ are two names for one and the same angle, so there is nothing here to refuse: the vertex is O whichever way round the arms are read, and the arms are OQ and OR either way.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-ROUND:r3-D",
        "description": "Chose angle ROS, because the marked angle lies against the ray OR, and the opening on that side is bounded by OR and OS",
        "rootCause": "Rounding or Significant Figures Error — That names the next opening round the point, between OR and OS.",
        "remediation": "The mark lies on the other side of OR, in the opening bounded by OQ and OR."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "The \\(48\\)° angle and the angle marked \\(x\\) together fill the whole space above the first of the two straight lines. Find \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 239.795\" width=\"281.2\" height=\"239.795\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 48° to the right of the crossing; x above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 48° to the right of the crossing; x above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"119.897\" x2=\"221.2\" y2=\"119.897\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"86.668\" y1=\"179.795\" x2=\"194.532\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 119.897 A 27.3 27.3 0 0 0 158.867 99.61\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"184.744\" y=\"100.243\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">48°</text>\n<path class=\"angle-arc\" d=\"M 158.867 99.61 A 27.3 27.3 0 0 0 113.3 119.897\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"123.662\" y=\"81.855\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(222\\)°",
        "correct": false,
        "feedback": "Chose \\(222\\)°. The \\(48\\)° was taken from \\(270\\)°, which is three right angles. The space above one straight line is two right angles, or \\(180\\)°.",
        "misconceptionId": "G9-OTHER:r4-A"
      },
      {
        "text": "\\(312\\)°",
        "correct": false,
        "feedback": "Chose \\(312\\)°. The \\(48\\)° was taken from the full turn of \\(360\\)°. That turn covers the space on both sides of the line, and only the half above it is wanted.",
        "misconceptionId": "G9-REARRANGE:r4-B"
      },
      {
        "text": "\\(24\\)°",
        "correct": false,
        "feedback": "Chose \\(24\\)°. The \\(48\\)° was halved. Halving would be right only if the two angles were equal, and these two are equal only when each of them is \\(90\\)°.",
        "misconceptionId": "G9-INCOMPLETE:r4-C"
      },
      {
        "text": "\\(132\\)°",
        "correct": true,
        "feedback": "Correct. The space above a straight line is a straight angle, which is \\(180\\)°, and the two angles fill it between them; so \\(x = 180\\)° − \\(48\\)° = \\(132\\)°."
      }
    ],
    "backward": "The straight angle of \\(180\\)° on one side of a line, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r4-A",
        "description": "Chose \\(222\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(48\\)° was taken from \\(270\\)°, which is three right angles.",
        "remediation": "The space above one straight line is two right angles, or \\(180\\)°."
      },
      {
        "misconceptionId": "G9-REARRANGE:r4-B",
        "description": "Chose \\(312\\)°",
        "rootCause": "Inverse Operations Applied in Wrong Order — The \\(48\\)° was taken from the full turn of \\(360\\)°.",
        "remediation": "That turn covers the space on both sides of the line, and only the half above it is wanted."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r4-C",
        "description": "Chose \\(24\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The \\(48\\)° was halved.",
        "remediation": "Halving would be right only if the two angles were equal, and these two are equal only when each of them is \\(90\\)°."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "The angle marked \\(x\\) and the \\(143\\)° angle have no arm in common. Give \\(x\\) together with the reason that licenses it.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 217.013\" width=\"281.2\" height=\"217.013\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 143° above the crossing; x below the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 143° above the crossing; x below the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"108.506\" x2=\"221.2\" y2=\"108.506\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"76.23\" y1=\"157.013\" x2=\"204.97\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 162.403 92.077 A 27.3 27.3 0 0 0 113.3 108.506\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"126.34\" y=\"65.887\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">143°</text>\n<path class=\"angle-arc\" d=\"M 118.797 124.936 A 27.3 27.3 0 0 0 167.9 108.506\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"153.8\" y=\"147.957\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(143\\)°, vertically-opposite: the two angles are cut out by the same two pairs of opposite arms, so they are equal",
        "correct": true,
        "feedback": "Correct. Two angles at a crossing that share no arm are the opposite pair: each is bounded by the reverses of the other's arms, so they are vertically opposite and equal, and \\(x = 143\\)°."
      },
      {
        "text": "\\(143\\)°, corresponding: the two angles sit one on each side of the sloping line, which is what a corresponding pair does",
        "correct": false,
        "feedback": "Chose \\(143\\)° by corresponding angles. The value is right and the reason is not available: a corresponding pair wants a third line cutting two others, and this figure has one crossing of two lines.",
        "misconceptionId": "G9-SIMULT:r5-B"
      },
      {
        "text": "\\(37\\)°, vertically-opposite: the pair facing through the crossing shares the \\(180\\)° of a straight angle, so subtracting \\(143\\)° from \\(180\\)° gives \\(x\\)",
        "correct": false,
        "feedback": "Chose \\(37\\)°. The two angles were made to add up to \\(180\\)°, which is what the side-by-side pair along a line does. Angles facing each other through the crossing match in size, so the \\(143\\)° carries over to \\(x\\) unchanged.",
        "misconceptionId": "G9-SIMULT:r5-C"
      },
      {
        "text": "\\(143\\)°, triangle-sum: the angles lying between the two marked ones account for \\(180\\)° between them, as a triangle's do",
        "correct": false,
        "feedback": "Chose \\(143\\)° by the angle sum of a triangle. The value is right and the reason needs three angles enclosed by three lines; there is no triangle in this figure to supply a \\(180\\)°.",
        "misconceptionId": "G9-AREA:r5-D"
      }
    ],
    "backward": "The equal pair two crossing straight lines make, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r5-B",
        "description": "Chose \\(143\\)°, corresponding: the two angles sit one on each side of the sloping line, which is what a corresponding pair does",
        "rootCause": "Simultaneous Equations Substitution Error — The value is right and the reason is not available: a corresponding pair wants a third line cutting two others, and this figure has one crossing of two lines.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-C",
        "description": "Chose \\(37\\)°, vertically-opposite: the pair facing through the crossing shares the \\(180\\)° of a straight angle, so subtracting \\(143\\)° from \\(180\\)° gives \\(x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The two angles were made to add up to \\(180\\)°, which is what the side-by-side pair along a line does.",
        "remediation": "Angles facing each other through the crossing match in size, so the \\(143\\)° carries over to \\(x\\) unchanged."
      },
      {
        "misconceptionId": "G9-AREA:r5-D",
        "description": "Chose \\(143\\)°, triangle-sum: the angles lying between the two marked ones account for \\(180\\)° between them, as a triangle's do",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The value is right and the reason needs three angles enclosed by three lines; there is no triangle in this figure to supply a \\(180\\)°.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Angle pairs at a point and on a line: linear pair, vertically opposite, angles at a point, complementary and supplementary",
    "question": "In this figure the angle above the crossing measures \\(45\\)°, and the angle below it is marked \\(x\\). Name the relation that holds between them at every slope of the second line, and say what establishes it.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 233.986\" width=\"281.2\" height=\"233.986\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the left; marked: 45° above the crossing; x below the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the left; marked: 45° above the crossing; x below the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"116.993\" x2=\"221.2\" y2=\"116.993\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"197.593\" y1=\"173.986\" x2=\"83.607\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 121.296 97.689 A 27.3 27.3 0 0 0 113.3 116.993\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"95.956\" y=\"98.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">45°</text>\n<path class=\"angle-arc\" d=\"M 159.904 136.297 A 27.3 27.3 0 0 0 167.9 116.993\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"179.099\" y=\"132.94\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "supplementary: the two marked angles come to \\(90\\)° between them, and a pair that totals up like that is a supplementary pair",
        "correct": false,
        "feedback": "Chose supplementary. The two do come to \\(90\\)° here, which makes them complementary rather than supplementary; and that total depends on this one slope, while the question asks what holds at every slope.",
        "misconceptionId": "G9-WRONGQ:r6-A"
      },
      {
        "text": "vertically-opposite: one lies on the far side of the crossing from the other with both of its arms reversed, which makes the two equal",
        "correct": true,
        "feedback": "Correct. Reversing each arm of the angle above the crossing through the crossing gives the two arms of the angle below it, so the pair is vertically opposite and therefore equal, whatever the slope."
      },
      {
        "text": "vertically-opposite: the two run along one of the lines as neighbours, and neighbours at a crossing are the pair that lies opposite",
        "correct": false,
        "feedback": "Chose vertically opposite with the wrong pair described. Neighbours along one line are a linear pair; the opposite pair is reached by going through the crossing, which is how these two stand.",
        "misconceptionId": "G9-SIMULT:r6-C"
      },
      {
        "text": "alternate: the two angles fall on opposite sides of the sloping line, and falling on opposite sides of a line is what an alternate pair does",
        "correct": false,
        "feedback": "Chose alternate. An alternate pair needs a line crossing two others, with one angle at each of the two crossings; this figure has a single crossing, so nothing in it is alternate.",
        "misconceptionId": "G9-SIMULT:r6-D"
      }
    ],
    "backward": "Which of the pairs at a crossing is the equal one, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r6-A",
        "description": "Chose supplementary: the two marked angles come to \\(90\\)° between them, and a pair that totals up like that is a supplementary pair",
        "rootCause": "Wrong Value Reported — The two do come to \\(90\\)° here, which makes them complementary rather than supplementary; and that total depends on this one slope, while the question asks what holds at every slope.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-SIMULT:r6-C",
        "description": "Chose vertically-opposite: the two run along one of the lines as neighbours, and neighbours at a crossing are the pair that lies opposite",
        "rootCause": "Simultaneous Equations Substitution Error — Neighbours along one line are a linear pair; the opposite pair is reached by going through the crossing, which is how these two stand.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r6-D",
        "description": "Chose alternate: the two angles fall on opposite sides of the sloping line, and falling on opposite sides of a line is what an alternate pair does",
        "rootCause": "Simultaneous Equations Substitution Error — An alternate pair needs a line crossing two others, with one angle at each of the two crossings; this figure has a single crossing, so nothing in it is alternate.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "What relation do the angle \\(x\\) to the left of P and the angle \\(y\\) above Q stand in?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 357.45 286.816\" width=\"357.45\" height=\"286.816\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x to the left of P; y above Q.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x to the left of P; y above Q.</title>\n<line class=\"ray\" x1=\"125.85\" y1=\"92.708\" x2=\"297.45\" y2=\"92.708\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"194.108\" x2=\"231.6\" y2=\"194.108\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"124.559\" y1=\"226.816\" x2=\"232.891\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 205.035 88.575 L 211.65 92.708 L 205.035 96.842\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 189.975 L 145.8 194.108 L 139.185 198.242\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 184.35 92.708 A 27.3 27.3 0 0 0 196.781 115.604\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"174.798\" y=\"112.717\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 160.669 171.212 A 27.3 27.3 0 0 0 118.5 194.108\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"125.829\" y=\"157.327\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "Co-interior angles: \\(x\\) and \\(y\\) are equal to each other, since one of them lies at each of the two crossings",
        "correct": false,
        "feedback": "Chose co-interior angles, with \\(x\\) and \\(y\\) equal. The name fits, and what such a pair does is the difficulty: a co-interior pair adds to \\(180\\)°, so the two would match only if each were \\(90\\)°, and having one angle at each crossing is true of corresponding and alternate pairs as well.",
        "misconceptionId": "G9-SIMULT:r7-A"
      },
      {
        "text": "Alternate angles: \\(y\\) is equal to the angle below P, and \\(x\\) sits beside that angle, so \\(x\\) and \\(y\\) are an alternate pair",
        "correct": false,
        "feedback": "Chose alternate angles, pairing \\(y\\) with the angle below P. That other pair really is alternate, which is the trouble: \\(x\\) is a different angle, lying on the opposite side of the transversal from the angle below P, so the relation named belongs to a pair the question did not ask about.",
        "misconceptionId": "G9-SIMULT:r7-B"
      },
      {
        "text": "Co-interior angles: \\(x\\) and \\(y\\) both sit inside the pair of parallels, and both to the left of the transversal, so they add to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. \\(x\\) and \\(y\\) both lie between the two parallels and both on the left of the transversal, which makes them a co-interior pair, and a co-interior pair adds to two right angles."
      },
      {
        "text": "Angles on a straight line: \\(x\\) and \\(y\\) sit at the two ends of the transversal, one at each crossing, so they add to \\(180\\)°",
        "correct": false,
        "feedback": "Chose angles on a straight line, at the two ends of the transversal. A pair of angles on a straight line shares its vertex and lies along one line; \\(x\\) is at P and \\(y\\) is at Q, so they share no vertex, and what gives their total of \\(180\\)° is the co-interior relation.",
        "misconceptionId": "G9-RATIO:r7-D"
      }
    ],
    "backward": "Telling the four named pairs at a transversal apart, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where the angle at the centre of a circle is compared with one at the circumference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r7-A",
        "description": "Chose Co-interior angles: \\(x\\) and \\(y\\) are equal to each other, since one of them lies at each of the two crossings",
        "rootCause": "Simultaneous Equations Substitution Error — With \\(x\\) and \\(y\\) equal.",
        "remediation": "The name fits, and what such a pair does is the difficulty: a co-interior pair adds to \\(180\\)°, so the two would match only if each were \\(90\\)°, and having one angle at each crossing is true of corresponding and alternate pairs as well."
      },
      {
        "misconceptionId": "G9-SIMULT:r7-B",
        "description": "Chose Alternate angles: \\(y\\) is equal to the angle below P, and \\(x\\) sits beside that angle, so \\(x\\) and \\(y\\) are an alternate pair",
        "rootCause": "Simultaneous Equations Substitution Error — Pairing \\(y\\) with the angle below P.",
        "remediation": "That other pair really is alternate, which is the trouble: \\(x\\) is a different angle, lying on the opposite side of the transversal from the angle below P, so the relation named belongs to a pair the question did not ask about."
      },
      {
        "misconceptionId": "G9-RATIO:r7-D",
        "description": "Chose Angles on a straight line: \\(x\\) and \\(y\\) sit at the two ends of the transversal, one at each crossing, so they add to \\(180\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — At the two ends of the transversal.",
        "remediation": "A pair of angles on a straight line shares its vertex and lies along one line; \\(x\\) is at P and \\(y\\) is at Q, so they share no vertex, and what gives their total of \\(180\\)° is the co-interior relation."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Transversal relations: corresponding, alternate, co-interior — identify the pair and compute from it",
    "question": "A transversal cuts the two parallel lines at P and at Q, making an angle of \\(49\\)° above Q. How big is the angle \\(x\\) marked to the left of P?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 379.746 280.267\" width=\"379.746\" height=\"280.267\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 49° above Q; x to the left of P.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 49° above Q; x to the left of P.</title>\n<line class=\"ray\" x1=\"60\" y1=\"89.434\" x2=\"231.6\" y2=\"89.434\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"148.146\" y1=\"190.834\" x2=\"319.746\" y2=\"190.834\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"259.532\" y1=\"220.267\" x2=\"120.214\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 85.3 L 145.8 89.434 L 139.185 93.567\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 227.331 186.7 L 233.946 190.834 L 227.331 194.967\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 216.035 170.23 A 27.3 27.3 0 0 0 206.646 190.834\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"189.977\" y=\"170.796\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">49°</text>\n<path class=\"angle-arc\" d=\"M 118.5 89.434 A 27.3 27.3 0 0 0 163.71 110.037\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"128.52\" y=\"127.35\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(49\\)°, because a pair of angles lying between the parallels on one side of the transversal is equal, so \\(x\\) matches the \\(49\\)° angle",
        "correct": false,
        "feedback": "Chose \\(49\\)°, with a pair on one side of the transversal equal. Lying on one side of the transversal and between the parallels is what makes the pair add to two right angles; the matching pairs are the alternate one and the corresponding one.",
        "misconceptionId": "G9-SIMULT:r8-A"
      },
      {
        "text": "\\(180\\)°, because the \\(49\\)° angle and \\(x\\) lie between the parallels on one side of the transversal, and such a pair comes to two right angles: \\(90\\)° + \\(90\\)° = \\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(180\\)°, the two angles together. The \\(180\\)° is the total the pair makes, not the size of either of them, so the second angle is what is left of that total once the \\(49\\)° has been taken off.",
        "misconceptionId": "G9-SIMULT:r8-B"
      },
      {
        "text": "\\(49\\)°, because \\(x\\) is alternate to the \\(49\\)° angle, lying across the transversal from it, and an alternate pair is equal",
        "correct": false,
        "feedback": "Chose \\(49\\)°, with \\(x\\) alternate to the \\(49\\)° angle. An alternate pair has one angle on each side of the transversal, and the angle alternate to the \\(49\\)° one is the angle below P; \\(x\\) lies on the same side of the transversal as the \\(49\\)° angle, so it is the co-interior partner instead.",
        "misconceptionId": "G9-SIMULT:r8-C"
      },
      {
        "text": "\\(131\\)°, because the \\(49\\)° angle and \\(x\\) are co-interior, between the parallels on one side of the transversal, so \\(x = 180\\)° − \\(49\\)° = \\(131\\)°",
        "correct": true,
        "feedback": "Correct. The \\(49\\)° angle at Q and the angle \\(x\\) at P are both inside the pair of parallels, and the transversal has both of them on one side of it, so the two make a co-interior pair, and such a pair totals two right angles: \\(x = 180\\)° − \\(49\\)° = \\(131\\)°."
      }
    ],
    "backward": "Using the co-interior sum at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a triangle is constructed from two sides and the angle between them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r8-A",
        "description": "Chose \\(49\\)°, because a pair of angles lying between the parallels on one side of the transversal is equal, so \\(x\\) matches the \\(49\\)° angle",
        "rootCause": "Simultaneous Equations Substitution Error — With a pair on one side of the transversal equal.",
        "remediation": "Lying on one side of the transversal and between the parallels is what makes the pair add to two right angles; the matching pairs are the alternate one and the corresponding one."
      },
      {
        "misconceptionId": "G9-SIMULT:r8-B",
        "description": "Chose \\(180\\)°, because the \\(49\\)° angle and \\(x\\) lie between the parallels on one side of the transversal, and such a pair comes to two right angles: \\(90\\)° + \\(90\\)° = \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — The two angles together.",
        "remediation": "The \\(180\\)° is the total the pair makes, not the size of either of them, so the second angle is what is left of that total once the \\(49\\)° has been taken off."
      },
      {
        "misconceptionId": "G9-SIMULT:r8-C",
        "description": "Chose \\(49\\)°, because \\(x\\) is alternate to the \\(49\\)° angle, lying across the transversal from it, and an alternate pair is equal",
        "rootCause": "Simultaneous Equations Substitution Error — With \\(x\\) alternate to the \\(49\\)° angle.",
        "remediation": "An alternate pair has one angle on each side of the transversal, and the angle alternate to the \\(49\\)° one is the angle below P; \\(x\\) lies on the same side of the transversal as the \\(49\\)° angle, so it is the co-interior partner instead."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "In the sketch both marked angles measure \\(68\\)°; both lie between the two lines, one under P and one over Q. Assume nothing beyond those two measurements. Are the lines parallel, and on what ground?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 332.568 293.72\" width=\"332.568\" height=\"293.72\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 68° below P; 68° above Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 68° below P; 68° above Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"96.16\" x2=\"231.6\" y2=\"96.16\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"100.968\" y1=\"197.56\" x2=\"272.568\" y2=\"197.56\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"201.378\" y1=\"233.72\" x2=\"131.19\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 156.027 121.472 A 27.3 27.3 0 0 0 173.1 96.16\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.652\" y=\"123.041\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">68°</text>\n<path class=\"angle-arc\" d=\"M 176.541 172.248 A 27.3 27.3 0 0 0 159.468 197.56\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"146.916\" y=\"170.68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">68°</text>\n</svg></div>",
    "options": [
      {
        "text": "Parallel: the two angles lie between the lines on opposite sides of the crossing line, so they are alternate, and equal alternate angles make two lines parallel",
        "correct": true,
        "feedback": "Correct. One \\(68\\)° lies to the left of the crossing line and the other to the right, and both lie between the two lines, so the pair is alternate. Both are \\(68\\)°, and the converse of the alternate-angle property carries equal alternate angles to parallel lines."
      },
      {
        "text": "Parallel: the two angles lie in matching positions at the two crossings, so they are corresponding, and equal corresponding angles make two lines parallel",
        "correct": false,
        "feedback": "Chose a corresponding pair. Corresponding angles lie on the same side of the crossing line, one above each of the two lines. These two lie on opposite sides of it, which is what makes them alternate instead.",
        "misconceptionId": "G9-SIMULT:r9-B"
      },
      {
        "text": "Parallel: the two lines are drawn the same distance apart the whole way and carry the arrowheads, and the two equal angles agree with what the drawing shows at both crossings",
        "correct": false,
        "feedback": "Chose the drawing. The sketch is not to scale, and what a drawing looks like is not a reason: the arrowheads mark the configuration the question is about, and the conclusion has to come from the two \\(68\\)° angles.",
        "misconceptionId": "G9-OTHER:r9-C"
      },
      {
        "text": "It cannot be decided from one pair alone: a second pair of angles at the two crossings would have to be checked too, since one equal pair can turn up either way",
        "correct": false,
        "feedback": "Chose that one pair is not enough. One equal alternate pair is enough on its own: the converse of the alternate-angle property carries it straight to parallelism, and every other pair at the two crossings then follows instead of having to be checked.",
        "misconceptionId": "G9-SIMULT:r9-D"
      }
    ],
    "backward": "The converse of the alternate-angle property, that an equal pair makes the lines parallel, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r9-B",
        "description": "Chose Parallel: the two angles lie in matching positions at the two crossings, so they are corresponding, and equal corresponding angles make two lines parallel",
        "rootCause": "Simultaneous Equations Substitution Error — Corresponding angles lie on the same side of the crossing line, one above each of the two lines.",
        "remediation": "These two lie on opposite sides of it, which is what makes them alternate instead."
      },
      {
        "misconceptionId": "G9-OTHER:r9-C",
        "description": "Chose Parallel: the two lines are drawn the same distance apart the whole way and carry the arrowheads, and the two equal angles agree with what the drawing shows at both crossings",
        "rootCause": "Not Yet Grouped (Grade 9) — The sketch is not to scale, and what a drawing looks like is not a reason: the arrowheads mark the configuration the question is about, and the conclusion has to come from the two \\(68\\)° angles.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:r9-D",
        "description": "Chose It cannot be decided from one pair alone: a second pair of angles at the two crossings would have to be checked too, since one equal pair can turn up either way",
        "rootCause": "Simultaneous Equations Substitution Error — One equal alternate pair is enough on its own: the converse of the alternate-angle property carries it straight to parallelism, and every other pair at the two crossings then follows instead of having to be checked.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Converses and parallelism tests: given an angle equality, are the lines parallel; lines parallel to the same line",
    "question": "The line \\(d\\) is met by three other lines in the same plane: a meets it at \\(90\\)°, b meets it at \\(90\\)° as well, and c meets it at \\(55\\)°. Which pair among a, b and c must be parallel, and what gives it?",
    "options": [
      {
        "text": "a and c, because a meets \\(d\\) at \\(90\\)° and c meets \\(d\\) at \\(55\\)°, so each of the two is fixed against \\(d\\)",
        "correct": false,
        "feedback": "Chose a and c. The pairing rests on each of the two having a known angle with \\(d\\), but the angles are \\(90\\)° and \\(55\\)°, which are not equal. It is their being equal, not their being known, that would make the lines parallel.",
        "misconceptionId": "G9-OTHER:r10-A"
      },
      {
        "text": "a and b, because each of them makes a \\(90\\)° angle with \\(d\\), so the corresponding angles they make with \\(d\\) are equal",
        "correct": true,
        "feedback": "Correct. a crosses \\(d\\) at \\(90\\)° and b crosses \\(d\\) at \\(90\\)°, so the corresponding angles \\(d\\) makes with a and with b are equal, and equal corresponding angles make a and b parallel. Two lines perpendicular to the same line are parallel for exactly this reason."
      },
      {
        "text": "No pair need be parallel: being perpendicular to \\(d\\) fixes the angle each of a and b makes with \\(d\\), and leaves the two of them free to meet",
        "correct": false,
        "feedback": "Chose the verdict that nothing follows. The two angles are not merely fixed, they are fixed at the same size, and equal corresponding angles are a test for parallelism — so perpendicularity to a common line proves something rather than nothing.",
        "misconceptionId": "G9-WRONGQ:r10-C"
      },
      {
        "text": "a, b and c are all parallel to one another, because the line \\(d\\) meets every one of the three",
        "correct": false,
        "feedback": "Chose all three. The line \\(d\\) meets all three of them, so meeting \\(d\\) cannot be what makes a pair parallel; and c meets \\(d\\) at \\(55\\)° while a and b meet it at \\(90\\)°, so c is parallel to neither.",
        "misconceptionId": "G9-SIMULT:r10-D"
      }
    ],
    "backward": "The converse of the corresponding-angle property, which makes two lines perpendicular to the same line parallel, from Chapter 11 (Ch11).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r10-A",
        "description": "Chose a and c, because a meets \\(d\\) at \\(90\\)° and c meets \\(d\\) at \\(55\\)°, so each of the two is fixed against \\(d\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The pairing rests on each of the two having a known angle with \\(d\\), but the angles are \\(90\\)° and \\(55\\)°, which are not equal.",
        "remediation": "It is their being equal, not their being known, that would make the lines parallel."
      },
      {
        "misconceptionId": "G9-WRONGQ:r10-C",
        "description": "Chose No pair need be parallel: being perpendicular to \\(d\\) fixes the angle each of a and b makes with \\(d\\), and leaves the two of them free to meet",
        "rootCause": "Wrong Value Reported — The two angles are not merely fixed, they are fixed at the same size, and equal corresponding angles are a test for parallelism — so perpendicularity to a common line proves something rather than nothing.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-SIMULT:r10-D",
        "description": "Chose a, b and c are all parallel to one another, because the line \\(d\\) meets every one of the three",
        "rootCause": "Simultaneous Equations Substitution Error — The line \\(d\\) meets all three of them, so meeting \\(d\\) cannot be what makes a pair parallel; and c meets \\(d\\) at \\(55\\)° while a and b meet it at \\(90\\)°, so c is parallel to neither.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "Two of the angles of the triangle drawn here are written in: \\(41\\)° at A and \\(56\\)° at B. The letter \\(x\\) marks the third angle, at C. How big is that angle?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 333.2 212.609\" width=\"333.2\" height=\"212.609\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the left-hand base vertex; marked: 41° at A; 56° at B; x at C. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the left-hand base vertex; marked: 41° at A; 56° at B; x at C. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.2\" y1=\"152.609\" x2=\"273.2\" y2=\"152.609\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"273.2\" y1=\"152.609\" x2=\"210.734\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"210.734\" y1=\"60\" x2=\"104.2\" y2=\"152.609\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.2\" y1=\"152.609\" x2=\"60\" y2=\"152.609\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 131.5 152.609 A 27.3 27.3 0 0 0 124.804 134.699\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"149.45\" y=\"135.691\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">41°</text>\n<path class=\"angle-arc\" d=\"M 257.934 129.976 A 27.3 27.3 0 0 0 245.9 152.609\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"230.578\" y=\"129.947\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">56°</text>\n<path class=\"angle-arc\" d=\"M 190.131 77.91 A 27.3 27.3 0 0 0 226 82.633\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"205.305\" y=\"101.244\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(56\\)°",
        "correct": false,
        "feedback": "Chose \\(56\\)°. The larger of the two angles given has been copied out as the answer. The third angle is whatever is left of the \\(180\\)° once both given angles have been taken away, so its size has to be worked out rather than read off.",
        "misconceptionId": "G9-COMPARE:r11-A"
      },
      {
        "text": "\\(97\\)°",
        "correct": false,
        "feedback": "Chose \\(97\\)°. This is \\(41 + 56\\), the two given angles added together. Their total is the share of the \\(180\\)° already used up, and the third angle is what remains after that total comes off, not the total itself.",
        "misconceptionId": "G9-WRONGQ:r11-B"
      },
      {
        "text": "\\(83\\)°",
        "correct": true,
        "feedback": "Correct. The three angles of a triangle add to \\(180\\)°, so \\(x = 180 − 41 − 56 = 83\\)°."
      },
      {
        "text": "\\(173\\)°",
        "correct": false,
        "feedback": "Chose \\(173\\)°. The two given angles were taken from \\(270\\)°: \\(270 − 41 − 56 = 173\\). Three right angles come to \\(270\\)°, which is not a total that any triangle's angles reach; every triangle's three angles come to \\(180\\)°.",
        "misconceptionId": "G9-AREA:r11-D"
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where that same total is used on each of the triangles a polygon is cut into.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:r11-A",
        "description": "Chose \\(56\\)°",
        "rootCause": "Values Not Actually Compared — The larger of the two angles given has been copied out as the answer.",
        "remediation": "The third angle is whatever is left of the \\(180\\)° once both given angles have been taken away, so its size has to be worked out rather than read off."
      },
      {
        "misconceptionId": "G9-WRONGQ:r11-B",
        "description": "Chose \\(97\\)°",
        "rootCause": "Wrong Value Reported — This is \\(41 + 56\\), the two given angles added together.",
        "remediation": "Their total is the share of the \\(180\\)° already used up, and the third angle is what remains after that total comes off, not the total itself."
      },
      {
        "misconceptionId": "G9-AREA:r11-D",
        "description": "Chose \\(173\\)°",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The two given angles were taken from \\(270\\)°: \\(270 − 41 − 56 = 173\\).",
        "remediation": "Three right angles come to \\(270\\)°, which is not a total that any triangle's angles reach; every triangle's three angles come to \\(180\\)°."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Triangle angle sum and exterior angle",
    "question": "In the picture triangle ABC has its base carried on past B, and the angle that opens up outside the triangle there is called \\(x\\). The two angles written in are \\(61\\)° at A and \\(71\\)° at C. Which answer gives \\(x\\) together with the fact that fixes its size?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320.2 227.238\" width=\"320.2\" height=\"227.238\" role=\"img\" aria-label=\"A triangle ABC with its base extended beyond the right-hand base vertex; marked: 61° at A; 71° at C; x outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC with its base extended beyond the right-hand base vertex; marked: 61° at A; 71° at C; x outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"167.238\" x2=\"216\" y2=\"167.238\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"216\" y1=\"167.238\" x2=\"119.443\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"119.443\" y1=\"60\" x2=\"60\" y2=\"167.238\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"216\" y1=\"167.238\" x2=\"260.2\" y2=\"167.238\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 167.238 A 27.3 27.3 0 0 0 73.235 143.361\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"101.536\" y=\"142.771\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">61°</text>\n<path class=\"angle-arc\" d=\"M 106.207 83.877 A 27.3 27.3 0 0 0 137.71 80.288\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"124.152\" y=\"101.333\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">71°</text>\n<path class=\"angle-arc\" d=\"M 243.3 167.238 A 27.3 27.3 0 0 0 197.733 146.95\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"232.938\" y=\"129.195\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(132\\)°, by corresponding: the angles at A and C correspond to the parts the exterior angle is cut into",
        "correct": false,
        "feedback": "Chose \\(132\\)°, by corresponding. The value is right and corresponding angles are a relation between two parallel lines and a line crossing them; no parallel lines are drawn here, and nothing cuts the exterior angle into parts either.",
        "misconceptionId": "G9-RATIO:r12-A"
      },
      {
        "text": "\\(48\\)°, by exterior-angle: it is equal to the interior angle next to it, which is \\(180 − 61 − 71\\)",
        "correct": false,
        "feedback": "Chose \\(48\\)°, by exterior-angle. \\(180 − 61 − 71 = 48\\) is the interior angle at B, the one the exterior angle stands beside rather than the exterior angle itself; the rule named adds the two angles away from B instead of using the one at B.",
        "misconceptionId": "G9-WRONGQ:r12-B"
      },
      {
        "text": "\\(132\\)°, by vertically-opposite: \\(x\\) stands opposite the angles at A and C taken together",
        "correct": false,
        "feedback": "Chose \\(132\\)°, by vertically-opposite. The value is right and vertically opposite angles are the pair made when two straight lines cross, matched one against one; the base here is produced rather than crossed, and no single angle stands opposite two angles at once.",
        "misconceptionId": "G9-WRONGOP:r12-C"
      },
      {
        "text": "\\(132\\)°, by exterior-angle: it is equal to the two interior opposite angles added, \\(61\\)° + \\(71\\)°",
        "correct": true,
        "feedback": "Correct. The exterior angle at B is equal to the two interior opposite angles added, so \\(x = 61 + 71 = 132\\)°. Checking the other way: angle \\(B = 180 − 61 − 71 = 48\\)°, and \\(x = 180 − 48 = 132\\)°."
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where the angle an arc makes at the centre of a circle is set against the one it makes at the circumference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:r12-A",
        "description": "Chose \\(132\\)°, by corresponding: the angles at A and C correspond to the parts the exterior angle is cut into",
        "rootCause": "Ratio Parts or Order Mixed Up — Corresponding.",
        "remediation": "The value is right and corresponding angles are a relation between two parallel lines and a line crossing them; no parallel lines are drawn here, and nothing cuts the exterior angle into parts either."
      },
      {
        "misconceptionId": "G9-WRONGQ:r12-B",
        "description": "Chose \\(48\\)°, by exterior-angle: it is equal to the interior angle next to it, which is \\(180 − 61 − 71\\)",
        "rootCause": "Wrong Value Reported — Exterior-angle.",
        "remediation": "\\(180 − 61 − 71 = 48\\) is the interior angle at B, the one the exterior angle stands beside rather than the exterior angle itself; the rule named adds the two angles away from B instead of using the one at B."
      },
      {
        "misconceptionId": "G9-WRONGOP:r12-C",
        "description": "Chose \\(132\\)°, by vertically-opposite: \\(x\\) stands opposite the angles at A and C taken together",
        "rootCause": "Wrong Operation Substituted — Vertically-opposite.",
        "remediation": "The value is right and vertically opposite angles are the pair made when two straight lines cross, matched one against one; the base here is produced rather than crossed, and no single angle stands opposite two angles at once."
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
  title: "Lines and Angles — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Terms and classification, angle pairs at a point and on a line, transversal relations, converses and parallelism tests, triangle angle sum and exterior angle, angle chases with reasons — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> From here the questions name the configuration and ask you to read it: which term fits, how a pair of angles at a point or on a line is related, and what that relationship makes the unknown angle. Every question here takes one or two steps. Read every option to the end: two or three options often share a verdict and differ only in the reason offered for it, and only one of those reasons holds.</p>",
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
