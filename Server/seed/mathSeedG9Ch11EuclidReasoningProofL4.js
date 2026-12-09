// Euclid, Reasoning and Proof — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-euclid-reasoning-proof-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch11EuclidReasoningProofL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-11-euclid-reasoning-proof";
const CHAPTER_NAME = "Euclid, Reasoning and Proof";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
  "C2": "The fifth postulate and its equivalent forms; what depends on it",
  "C3": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
  "C4": "Verifying statements and finding counterexamples",
  "C5": "Inductive and deductive reasoning; theorems, conjectures and axioms",
  "C6": "Checking a short proof"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "tier": "S",
    "question": "Rectangle KLMN measures \\(7\\) cm by \\(12\\) cm, and rectangle PQRS measures \\(6\\) cm by \\(14\\) cm. Are their areas equal, and what is each area?",
    "options": [
      {
        "text": "KLMN has area \\(19\\) cm² and PQRS has area \\(20\\) cm², so the areas are unequal",
        "correct": false,
        "feedback": "Chose \\(19\\) cm² and \\(20\\) cm². Both areas were found by adding the two side lengths. An area counts the squares that fit inside the rectangle, which is why the two lengths are multiplied: \\(7 × 12\\) and \\(6 × 14\\).",
        "misconceptionId": "G9-COUNT:w1-A"
      },
      {
        "text": "KLMN has area \\(84\\) cm² and PQRS has area \\(20\\) cm², so the areas are unequal",
        "correct": false,
        "feedback": "Chose \\(20\\) cm² for PQRS. One area was found by multiplying and the other by adding: \\(6 + 14\\) is \\(20\\). Both rectangles are measured the same way, so PQRS needs \\(6 × 14\\).",
        "misconceptionId": "G9-AREA:w1-B"
      },
      {
        "text": "Both areas come to \\(84\\) cm², and they are still unequal, because the side lengths differ",
        "correct": false,
        "feedback": "Chose equal areas that are still unequal. Equality of area was made to depend on the side lengths agreeing as well. Two quantities are equal when they come to the same amount, and both of these come to \\(84\\) cm², whatever the two rectangles look like.",
        "misconceptionId": "G9-AREA:w1-C"
      },
      {
        "text": "The areas are equal, at \\(84\\) cm² each",
        "correct": true,
        "feedback": "Correct. The area of a rectangle is the product of its two side lengths, so KLMN has \\(7 × 12 = 84\\) cm² and PQRS has \\(6 × 14 = 84\\) cm²; each is \\(84\\) cm², and the two areas are equal."
      }
    ],
    "retryHint": "Work out each area from its own two measurements before you compare them.",
    "backward": "Finding the area of a rectangle from its side lengths, from Stage 9 (S9-Ch7).",
    "forward": "Chapter 14, where two figures of different shape are shown to have equal areas.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:w1-A",
        "description": "Chose KLMN has area \\(19\\) cm² and PQRS has area \\(20\\) cm², so the areas are unequal",
        "rootCause": "Counting Off-By-One — Both areas were found by adding the two side lengths.",
        "remediation": "An area counts the squares that fit inside the rectangle, which is why the two lengths are multiplied: \\(7 × 12\\) and \\(6 × 14\\)."
      },
      {
        "misconceptionId": "G9-AREA:w1-B",
        "description": "Chose KLMN has area \\(84\\) cm² and PQRS has area \\(20\\) cm², so the areas are unequal",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — One area was found by multiplying and the other by adding: \\(6 + 14\\) is \\(20\\).",
        "remediation": "Both rectangles are measured the same way, so PQRS needs \\(6 × 14\\)."
      },
      {
        "misconceptionId": "G9-AREA:w1-C",
        "description": "Chose Both areas come to \\(84\\) cm², and they are still unequal, because the side lengths differ",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Equality of area was made to depend on the side lengths agreeing as well.",
        "remediation": "Two quantities are equal when they come to the same amount, and both of these come to \\(84\\) cm², whatever the two rectangles look like."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "tier": "S",
    "question": "The segment AB is \\(7\\) cm long. It is produced beyond B to the point C with BC = \\(4\\) cm, and M is the midpoint of AC. How long are AC and AM?",
    "options": [
      {
        "text": "AC is \\(11\\) cm and AM is \\(3.5\\) cm",
        "correct": false,
        "feedback": "Chose \\(3.5\\) cm for AM. The halving was carried out on AB instead of on AC. M is said to be the midpoint of AC, so it is the \\(11\\) cm that gets halved.",
        "misconceptionId": "G9-WRONGOP:w2-A"
      },
      {
        "text": "AC is \\(11\\) cm and AM is \\(5.5\\) cm",
        "correct": true,
        "feedback": "Correct. C lies beyond B on the line through A and B, so AC is AB together with BC, which is \\(7 + 4 = 11\\) cm; M is the midpoint of AC, so AM is half of \\(11\\) cm, which is \\(5.5\\) cm."
      },
      {
        "text": "AC is \\(11\\) cm and AM is \\(7\\) cm",
        "correct": false,
        "feedback": "Chose \\(7\\) cm for AM. M was placed at B, where the first \\(7\\) cm ends. The midpoint of AC divides AC into two equal parts, and \\(7\\) cm and \\(4\\) cm are not equal, so B is not that point.",
        "misconceptionId": "G9-RATIO:w2-C"
      },
      {
        "text": "AC is \\(3\\) cm and AM is \\(1.5\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm for AC. BC was taken off AB rather than added on: \\(7 − 4\\) is \\(3\\). C lies beyond B, away from A, so AC comes to more than AB.",
        "misconceptionId": "G9-WRONGQ:w2-D"
      }
    ],
    "retryHint": "Find the whole length AC first, and then halve the length that M is said to divide.",
    "backward": "Producing a segment beyond its end point and marking its midpoint, from Stage 9 (S9-Ch13).",
    "forward": "Chapter 13, where a point is constructed at the middle of a segment already constructed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w2-A",
        "description": "Chose AC is \\(11\\) cm and AM is \\(3.5\\) cm",
        "rootCause": "Wrong Operation Substituted — The halving was carried out on AB instead of on AC.",
        "remediation": "M is said to be the midpoint of AC, so it is the \\(11\\) cm that gets halved."
      },
      {
        "misconceptionId": "G9-RATIO:w2-C",
        "description": "Chose AC is \\(11\\) cm and AM is \\(7\\) cm",
        "rootCause": "Ratio Parts or Order Mixed Up — M was placed at B, where the first \\(7\\) cm ends.",
        "remediation": "The midpoint of AC divides AC into two equal parts, and \\(7\\) cm and \\(4\\) cm are not equal, so B is not that point."
      },
      {
        "misconceptionId": "G9-WRONGQ:w2-D",
        "description": "Chose AC is \\(3\\) cm and AM is \\(1.5\\) cm",
        "rootCause": "Wrong Value Reported — BC was taken off AB rather than added on: \\(7 − 4\\) is \\(3\\).",
        "remediation": "C lies beyond B, away from A, so AC comes to more than AB."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "tier": "S",
    "question": "Two parallel streets run east to west, and a straight lane crosses them, meeting the first street at J and the second at K, then continuing to L beyond K. At J the angle between the lane JK and the street to the east is \\(96\\) degrees. Find the angle at K between the lane KL and the second street to the west, and name the fact used.",
    "options": [
      {
        "text": "\\(84\\) degrees: the angle between KL and the second street to the west and the \\(96\\) degree angle at J are the two interior angles on the same side of the lane, so the pair may be taken to add to two right angles, which leaves \\(84\\) degrees at K",
        "correct": false,
        "feedback": "Chose \\(84\\) degrees by the same-side interior pair. The value is right and the pair is not: the interior angles on the same side of the lane are both between the two streets, and the angle from KL lies outside them, since KL runs on past the second street. The co-interior partner of the angle at J is the angle from KJ to the street on the east.",
        "misconceptionId": "G9-SIMULT:w3-A"
      },
      {
        "text": "\\(96\\) degrees: the angle between KL and the second street to the west equals the \\(96\\) degree angle at J, because corresponding angles at two parallel streets are equal and KL carries the lane on beyond K in the same direction as before",
        "correct": false,
        "feedback": "Chose \\(96\\) degrees by corresponding angles. A corresponding pair lies on the same side of the lane with the angles in matching positions at the two streets, and the angle named here is on the far side of the lane from the \\(96\\) degree angle and beyond the second street. The pair that is equal to the angle at J is the one measured from KJ, not from KL.",
        "misconceptionId": "G9-SIMULT:w3-B"
      },
      {
        "text": "\\(84\\) degrees: the angle between KJ and the second street to the west is \\(96\\) degrees, because that angle and the \\(96\\) degree angle at J are alternate angles between the parallel streets, and KJ and KL make a straight line, so the angle asked for is \\(84\\) degrees",
        "correct": true,
        "feedback": "Correct. The angle at K between KJ and the street to the west is alternate to the \\(96\\) degree angle at J, since the two lie on opposite sides of the lane and both between the streets, so it is \\(96\\) degrees. KJ and KL are opposite parts of the one straight lane, so the angle asked for is \\(180\\) - \\(96 = 84\\) degrees."
      },
      {
        "text": "\\(168\\) degrees: the four angles round the point K add to \\(360\\) degrees, and two of them are the \\(96\\) degrees carried over from J, so what is left of the full turn for the angle between KL and the street to the west is \\(168\\) degrees",
        "correct": false,
        "feedback": "Chose \\(168\\) degrees from what is left of the full turn at K. Two of the four angles at K are indeed \\(96\\) degrees, so \\(168\\) degrees is what remains — but that \\(168\\) degrees is shared by two angles rather than held by one, and each of them comes to \\(84\\) degrees. One step reaches the same place: the angle from KJ to the west street is \\(96\\) degrees, so the angle from KL to it is \\(180\\) - \\(96 = 84\\) degrees.",
        "misconceptionId": "G9-WRONGQ:w3-D"
      }
    ],
    "retryHint": "Work out first the angle at K measured from KJ, then use the straight lane to pass from KJ to KL.",
    "backward": "Alternate angles at parallel lines and angles on a straight line, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where each street-and-lane step of this kind is set down with its reason.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w3-A",
        "description": "Chose \\(84\\) degrees: the angle between KL and the second street to the west and the \\(96\\) degree angle at J are the two interior angles on the same side of the lane, so the pair may be taken to add to two right angles, which leaves \\(84\\) degrees at K",
        "rootCause": "Simultaneous Equations Substitution Error — The value is right and the pair is not: the interior angles on the same side of the lane are both between the two streets, and the angle from KL lies outside them, since KL runs on past the second street.",
        "remediation": "The co-interior partner of the angle at J is the angle from KJ to the street on the east."
      },
      {
        "misconceptionId": "G9-SIMULT:w3-B",
        "description": "Chose \\(96\\) degrees: the angle between KL and the second street to the west equals the \\(96\\) degree angle at J, because corresponding angles at two parallel streets are equal and KL carries the lane on beyond K in the same direction as before",
        "rootCause": "Simultaneous Equations Substitution Error — A corresponding pair lies on the same side of the lane with the angles in matching positions at the two streets, and the angle named here is on the far side of the lane from the \\(96\\) degree angle and beyond the second street.",
        "remediation": "The pair that is equal to the angle at J is the one measured from KJ, not from KL."
      },
      {
        "misconceptionId": "G9-WRONGQ:w3-D",
        "description": "Chose \\(168\\) degrees: the four angles round the point K add to \\(360\\) degrees, and two of them are the \\(96\\) degrees carried over from J, so what is left of the full turn for the angle between KL and the street to the west is \\(168\\) degrees",
        "rootCause": "Wrong Value Reported — Two of the four angles at K are indeed \\(96\\) degrees, so \\(168\\) degrees is what remains — but that \\(168\\) degrees is shared by two angles rather than held by one, and each of them comes to \\(84\\) degrees.",
        "remediation": "One step reaches the same place: the angle from KJ to the west street is \\(96\\) degrees, so the angle from KL to it is \\(180\\) - \\(96 = 84\\) degrees."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "tier": "S",
    "question": "Substitute \\(n = 7\\) into \\(n(n + 1)\\), and say whether the result is even or odd.",
    "options": [
      {
        "text": "\\(56\\), which is even, because \\(7 × 8 = 56\\) and \\(56 = 2 × 28\\), so \\(2\\) divides it with no remainder",
        "correct": true,
        "feedback": "Correct. With \\(n = 7\\), \\(n + 1 = 8\\), so \\(n(n + 1) = 7 × 8 = 56\\), and \\(56 = 2 × 28\\), so \\(2\\) divides the result exactly and it is even."
      },
      {
        "text": "\\(15\\), which is odd, because \\(7 + 8 = 15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\), which is odd, because \\(7 + 8 = 15\\). \\(7 + 8\\) is \\(15\\) and \\(15\\) is odd, but \\(n(n + 1)\\) is a product: the two numbers are to be multiplied, not added.",
        "misconceptionId": "G9-OTHER:w4-B"
      },
      {
        "text": "\\(49\\), which is odd, because \\(7 × 7 = 49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\), which is odd, because \\(7 × 7 = 49\\). \\(7 × 7\\) is \\(49\\) and \\(49\\) is odd, but \\(n(n + 1)\\) multiplies \\(n\\) by the next whole number after it, so the second number in the product is \\(8\\) and not \\(7\\).",
        "misconceptionId": "G9-NUMSET:w4-C"
      },
      {
        "text": "\\(56\\), which is odd, because \\(7\\) is odd and \\(7\\) is a factor of \\(56\\), since \\(56 = 7 × 8\\) with \\(8\\) even",
        "correct": false,
        "feedback": "Chose \\(56\\), which is odd, because \\(7\\) is odd and \\(7\\) is a factor of \\(56\\), since \\(56 = 7 × 8\\) with \\(8\\) even. The value \\(56\\) is right and \\(56 = 7 × 8\\) does have \\(7\\) among its factors — but a number is even when \\(2\\) divides it exactly, and \\(56 = 2 × 28\\), so an odd factor sitting beside an even one does not make the result odd.",
        "misconceptionId": "G9-WRONGOP:w4-D"
      }
    ],
    "retryHint": "Work out \\(n + 1\\) first, multiply, and then ask whether \\(2\\) divides your answer exactly.",
    "backward": "Substituting a value into an expression and evaluating it, from Chapter 2 (Ch2).",
    "forward": "Chapter 12, where an angle has to be worked out from the value given before the property the next reason depends on can be read from it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w4-B",
        "description": "Chose \\(15\\), which is odd, because \\(7 + 8 = 15\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(7 + 8\\) is \\(15\\) and \\(15\\) is odd, but \\(n(n + 1)\\) is a product: the two numbers are to be multiplied, not added.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-NUMSET:w4-C",
        "description": "Chose \\(49\\), which is odd, because \\(7 × 7 = 49\\)",
        "rootCause": "Number Set Classification Confused — \\(7 × 7\\) is \\(49\\) and \\(49\\) is odd, but \\(n(n + 1)\\) multiplies \\(n\\) by the next whole number after it, so the second number in the product is \\(8\\) and not \\(7\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-WRONGOP:w4-D",
        "description": "Chose \\(56\\), which is odd, because \\(7\\) is odd and \\(7\\) is a factor of \\(56\\), since \\(56 = 7 × 8\\) with \\(8\\) even",
        "rootCause": "Wrong Operation Substituted — The value \\(56\\) is right and \\(56 = 7 × 8\\) does have \\(7\\) among its factors — but a number is even when \\(2\\) divides it exactly, and \\(56 = 2 × 28\\), so an odd factor sitting beside an even one does not make the result odd.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "tier": "S",
    "question": "Evaluate \\(n^{3} + 2n\\) at \\(n = 2\\), and again at \\(n = 3\\). Which of the two results is a multiple of \\(4\\)?",
    "options": [
      {
        "text": "\\(8\\), from \\(n = 2\\), which is \\(4 × 2\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), from \\(n = 2\\), which is \\(4 × 2\\). This squares the \\(2\\) instead of multiplying \\(2 × 2 × 2\\): \\(4 + 4 = 8\\). In \\(n^{3}\\) the \\(n\\) appears three times, which makes the value \\(12\\) at \\(n = 2\\).",
        "misconceptionId": "G9-OPSWAP:w5-A"
      },
      {
        "text": "\\(33\\), from \\(n = 3\\), because \\(33\\) is one more than \\(32\\) and \\(32 = 4 × 8\\)",
        "correct": false,
        "feedback": "Chose \\(33\\), from \\(n = 3\\), because \\(33\\) is one more than \\(32\\) and \\(32 = 4 × 8\\). The value \\(33\\) is worked out correctly. Sitting next to a multiple of \\(4\\) is not being one: dividing \\(33\\) by \\(4\\) leaves \\(1\\) over, so \\(33\\) is not a multiple of \\(4\\).",
        "misconceptionId": "G9-OTHER:w5-B"
      },
      {
        "text": "\\(12\\), from \\(n = 2\\), which is \\(4 × 3\\)",
        "correct": true,
        "feedback": "Correct. At \\(n = 2\\), \\(2 × 2 × 2 = 8\\) and \\(2 × 2 = 4\\), so the value is \\(8 + 4 = 12\\), which is \\(4 × 3\\). At \\(n = 3\\), \\(3 × 3 × 3 = 27\\) and \\(2 × 3 = 6\\), so the value is \\(33\\), and \\(33\\) leaves a remainder of \\(1\\) when divided by \\(4\\). So the result at \\(n = 2\\) is the multiple of \\(4\\)."
      },
      {
        "text": "\\(36\\), from \\(n = 3\\), which is \\(4 × 9\\)",
        "correct": false,
        "feedback": "Chose \\(36\\), from \\(n = 3\\), which is \\(4 × 9\\). This adds three lots of \\(n\\) rather than two: \\(27 + 9 = 36\\). The expression adds \\(2n\\), which is \\(6\\) when \\(n = 3\\), giving \\(33\\).",
        "misconceptionId": "G9-WRONGQ:w5-D"
      }
    ],
    "retryHint": "Work out \\(n × n × n\\) first, then add two lots of \\(n\\), and keep both answers before you compare them.",
    "backward": "Working out a power and substituting into an expression, from Chapter 2 (Ch2).",
    "forward": "The counterexample work ahead, where the value of an expression has to be settled before the claim about it can be judged.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:w5-A",
        "description": "Chose \\(8\\), from \\(n = 2\\), which is \\(4 × 2\\)",
        "rootCause": "Wrong Operation Substituted — This squares the \\(2\\) instead of multiplying \\(2 × 2 × 2\\): \\(4 + 4 = 8\\).",
        "remediation": "In \\(n^{3}\\) the \\(n\\) appears three times, which makes the value \\(12\\) at \\(n = 2\\)."
      },
      {
        "misconceptionId": "G9-OTHER:w5-B",
        "description": "Chose \\(33\\), from \\(n = 3\\), because \\(33\\) is one more than \\(32\\) and \\(32 = 4 × 8\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The value \\(33\\) is worked out correctly.",
        "remediation": "Sitting next to a multiple of \\(4\\) is not being one: dividing \\(33\\) by \\(4\\) leaves \\(1\\) over, so \\(33\\) is not a multiple of \\(4\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:w5-D",
        "description": "Chose \\(36\\), from \\(n = 3\\), which is \\(4 × 9\\)",
        "rootCause": "Wrong Value Reported — This adds three lots of \\(n\\) rather than two: \\(27 + 9 = 36\\).",
        "remediation": "The expression adds \\(2n\\), which is \\(6\\) when \\(n = 3\\), giving \\(33\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "tier": "S",
    "question": "Substituting \\(n = 2\\) and then \\(n = 4\\) into \\(4n + 5\\) gives two values. Which one of them is prime?",
    "options": [
      {
        "text": "\\(21\\), from \\(n = 4\\), and \\(21\\) is prime because \\(21\\) is odd",
        "correct": false,
        "feedback": "Chose \\(21\\), from \\(n = 4\\), and \\(21\\) is prime because \\(21\\) is odd. The value \\(21\\) is worked out correctly, and oddness is not primeness: \\(21 = 3 × 7\\), so \\(3\\) and \\(7\\) divide it as well as \\(1\\) and \\(21\\) do.",
        "misconceptionId": "G9-OTHER:w6-A"
      },
      {
        "text": "\\(13\\), from \\(n = 2\\), and \\(13\\) has no factor apart from \\(1\\) and itself",
        "correct": true,
        "feedback": "Correct. At \\(n = 2\\), \\(4 × 2 = 8\\) and \\(8 + 5 = 13\\), and the only numbers that divide \\(13\\) are \\(1\\) and \\(13\\). At \\(n = 4\\), \\(4 × 4 = 16\\) and \\(16 + 5 = 21\\), and \\(21 = 3 × 7\\), so it has factors besides \\(1\\) and itself. So the value at \\(n = 2\\) is the prime one."
      },
      {
        "text": "\\(16\\), from \\(n = 4\\), and \\(16\\) is prime because the only odd number dividing it is \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(16\\), from \\(n = 4\\), and \\(16\\) is prime because the only odd number dividing it is \\(1\\). This stops after multiplying by \\(4\\) and leaves the + \\(5\\) unused: \\(4 × 4 = 16\\), while the value at \\(n = 4\\) is \\(21\\). Primeness is settled by every factor and not only the odd ones, and \\(16 = 2 × 8\\).",
        "misconceptionId": "G9-INCOMPLETE:w6-C"
      },
      {
        "text": "\\(9\\), from \\(n = 2\\), and \\(9\\) is prime because neither \\(2\\) nor \\(5\\) divides it",
        "correct": false,
        "feedback": "Chose \\(9\\), from \\(n = 2\\), and \\(9\\) is prime because neither \\(2\\) nor \\(5\\) divides it. Here the \\(n\\) is left out of the multiplying and \\(4n + 5\\) is taken as \\(4 + 5\\). Testing \\(2\\) and \\(5\\) and stopping there also passes over \\(3\\), and \\(9 = 3 × 3\\); at \\(n = 2\\) the value to test is \\(4 × 2 + 5 = 13\\).",
        "misconceptionId": "G9-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Multiply by \\(4\\) first, then add \\(5\\), and then write out every factor of each answer.",
    "backward": "Listing the factors of a number to decide whether it is prime, from Chapter 1 (Ch1).",
    "forward": "The later work on formulas claimed to give a prime for every \\(n\\), where each value has to be factorised and not eyeballed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w6-A",
        "description": "Chose \\(21\\), from \\(n = 4\\), and \\(21\\) is prime because \\(21\\) is odd",
        "rootCause": "Not Yet Grouped (Grade 9) — The value \\(21\\) is worked out correctly, and oddness is not primeness: \\(21 = 3 × 7\\), so \\(3\\) and \\(7\\) divide it as well as \\(1\\) and \\(21\\) do.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w6-C",
        "description": "Chose \\(16\\), from \\(n = 4\\), and \\(16\\) is prime because the only odd number dividing it is \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — This stops after multiplying by \\(4\\) and leaves the + \\(5\\) unused: \\(4 × 4 = 16\\), while the value at \\(n = 4\\) is \\(21\\).",
        "remediation": "Primeness is settled by every factor and not only the odd ones, and \\(16 = 2 × 8\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w6-D",
        "description": "Chose \\(9\\), from \\(n = 2\\), and \\(9\\) is prime because neither \\(2\\) nor \\(5\\) divides it",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Here the \\(n\\) is left out of the multiplying and \\(4n + 5\\) is taken as \\(4 + 5\\).",
        "remediation": "Testing \\(2\\) and \\(5\\) and stopping there also passes over \\(3\\), and \\(9 = 3 × 3\\); at \\(n = 2\\) the value to test is \\(4 × 2 + 5 = 13\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "tier": "S",
    "question": "Dots are arranged in rows, with one more dot in each row than in the row before: row \\(1\\) holds \\(1\\) dot, row \\(2\\) holds \\(2\\), and so on. The running totals after \\(1\\), \\(2\\), \\(3\\) and \\(4\\) rows are \\(1\\), \\(3\\), \\(6\\) and \\(10\\). After how many rows does the running total first pass \\(40\\), and by what rule?",
    "options": [
      {
        "text": "After \\(8\\) rows, by the rule that the total after \\(n\\) rows is \\(\\frac{n(n + 1)}{2}\\): \\(8\\) rows give \\(36\\), the nearest total to \\(40\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) rows. The total at \\(8\\) rows is \\(36\\), which is the closest to \\(40\\) and still short of it; the question asks for the first total that passes \\(40\\), so the smallest number of rows with a total above \\(40\\) is wanted, and that is \\(9\\).",
        "misconceptionId": "G9-WRONGQ:w7-A"
      },
      {
        "text": "After \\(10\\) rows, by the rule that the total after \\(n\\) rows is \\(\\frac{n(n + 1)}{2}\\): the total \\(45\\) is the first past \\(40\\), at row \\(10\\) counted from a row \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(10\\) rows, with \\(45\\) placed at row \\(10\\). The total \\(45\\) is right, and its position has been counted from a row \\(0\\) that holds no dots at all; these rows are numbered from \\(1\\), so \\(45\\) arrives after \\(9\\) of them.",
        "misconceptionId": "G9-COUNT:w7-B"
      },
      {
        "text": "After \\(7\\) rows, by the rule that the total after \\(n\\) rows is \\(n^{2}\\): the first square number past \\(40\\) is \\(49\\), which stands at row \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) rows with the rule \\(n^{2}\\). These totals are not the square numbers: after \\(1\\) row the total is \\(1\\), which agrees, after \\(2\\) rows it is \\(3\\) and not \\(4\\), and after \\(4\\) rows it is \\(10\\) and not \\(16\\). The first square past \\(40\\) is \\(49\\), which is not one of these totals.",
        "misconceptionId": "G9-OTHER:w7-C"
      },
      {
        "text": "After \\(9\\) rows, by the rule that the total after \\(n\\) rows is \\(\\frac{n(n + 1)}{2}\\): \\(8\\) rows give \\(36\\) and \\(9\\) rows give \\(45\\)",
        "correct": true,
        "feedback": "Correct. The totals are \\(1\\), \\(3\\), \\(6\\), \\(10\\), \\(15\\), \\(21\\), \\(28\\), \\(36\\), \\(45\\), each one being the total before plus the next row's count, and the total after \\(n\\) rows is \\(\\frac{n(n + 1)}{2}\\), since two copies of the rows make \\(n\\) rows of \\(n + 1\\). At \\(8\\) rows the total is \\(36\\), which is short of \\(40\\), and at \\(9\\) rows it is \\(45\\), which is past it."
      }
    ],
    "retryHint": "Write the running totals out one row at a time until you go past \\(40\\), keeping count of the rows as you go.",
    "backward": "Continuing a pattern of running totals and stating its rule, from Chapter 7 (Ch7).",
    "forward": "Needed wherever a pattern has to be continued to a stated point before a claim about it can be judged.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w7-A",
        "description": "Chose After \\(8\\) rows, by the rule that the total after \\(n\\) rows is \\(\\frac{n(n + 1)}{2}\\): \\(8\\) rows give \\(36\\), the nearest total to \\(40\\)",
        "rootCause": "Wrong Value Reported — The total at \\(8\\) rows is \\(36\\), which is the closest to \\(40\\) and still short of it; the question asks for the first total that passes \\(40\\), so the smallest number of rows with a total above \\(40\\) is wanted, and that is \\(9\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-COUNT:w7-B",
        "description": "Chose After \\(10\\) rows, by the rule that the total after \\(n\\) rows is \\(\\frac{n(n + 1)}{2}\\): the total \\(45\\) is the first past \\(40\\), at row \\(10\\) counted from a row \\(0\\)",
        "rootCause": "Counting Off-By-One — With \\(45\\) placed at row \\(10\\).",
        "remediation": "The total \\(45\\) is right, and its position has been counted from a row \\(0\\) that holds no dots at all; these rows are numbered from \\(1\\), so \\(45\\) arrives after \\(9\\) of them."
      },
      {
        "misconceptionId": "G9-OTHER:w7-C",
        "description": "Chose After \\(7\\) rows, by the rule that the total after \\(n\\) rows is \\(n^{2}\\): the first square number past \\(40\\) is \\(49\\), which stands at row \\(7\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — These totals are not the square numbers: after \\(1\\) row the total is \\(1\\), which agrees, after \\(2\\) rows it is \\(3\\) and not \\(4\\), and after \\(4\\) rows it is \\(10\\) and not \\(16\\).",
        "remediation": "The first square past \\(40\\) is \\(49\\), which is not one of these totals."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "tier": "S",
    "question": "Given: Four rays OA, OB, OC and OD leave the point O in that order round O, with angle AOB = \\(70\\)°, angle BOC = \\(110\\)° and angle COD = \\(95\\)°. The four angles together make one full turn at O, which comes to \\(360\\)°. A student works in two steps, totalling the three known angles first and then taking that total from the full turn. What is angle DOA?",
    "options": [
      {
        "text": "\\(85\\)°, adding \\(70\\)°, \\(110\\)° and \\(95\\)° to \\(275\\)° and taking that total from the \\(360\\)° of the full turn",
        "correct": true,
        "feedback": "Correct. The three known angles come to \\(70\\)° + \\(110\\)° + \\(95\\)° = \\(275\\)°. The four angles make one full turn of \\(360\\)° between them, so angle DOA is what is left when the \\(275\\)° is taken away, which is \\(85\\)°."
      },
      {
        "text": "\\(265\\)°, taking the \\(95\\)° at C from the \\(360\\)° of the full turn and leaving the other two aside",
        "correct": false,
        "feedback": "Chose \\(265\\)°. Only angle COD was taken from the full turn, as though it were the single angle standing beside angle DOA. All three of the known angles sit between OD and OA going the other way round, so all three come off the \\(360\\)°.",
        "misconceptionId": "G9-INCOMPLETE:w8-B"
      },
      {
        "text": "\\(90\\)°, adding \\(70\\)°, \\(110\\)° and \\(95\\)° to \\(270\\)° and taking that total from the \\(360\\)° of the full turn",
        "correct": false,
        "feedback": "Chose \\(90\\)°. The subtraction from \\(360\\)° was done correctly, but the three angles were totalled as \\(270\\)°: \\(70\\)° and \\(110\\)° make \\(180\\)°, and \\(95\\)° more makes \\(275\\)°, not \\(270\\)°. The \\(5\\)° lost in the addition is the whole of the difference here.",
        "misconceptionId": "G9-PARTIAL:w8-C"
      },
      {
        "text": "\\(275\\)°, adding \\(70\\)°, \\(110\\)° and \\(95\\)° and giving the total of the three known angles as the fourth",
        "correct": false,
        "feedback": "Chose \\(275\\)°. The first of the two steps was carried out and its total was then written down as the answer. The \\(275\\)° is what the three known angles come to between them, and angle DOA is what the full turn still has left after it.",
        "misconceptionId": "G9-OTHER:w8-D"
      }
    ],
    "retryHint": "Total the three angles you are given before you look at what the full turn has left over.",
    "backward": "Angles at a point adding to \\(360\\)°, from Stage 9 (S9-Ch5).",
    "forward": "Later proofs where substituting a known value is written as a step with its own reason.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w8-B",
        "description": "Chose \\(265\\)°, taking the \\(95\\)° at C from the \\(360\\)° of the full turn and leaving the other two aside",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Only angle COD was taken from the full turn, as though it were the single angle standing beside angle DOA.",
        "remediation": "All three of the known angles sit between OD and OA going the other way round, so all three come off the \\(360\\)°."
      },
      {
        "misconceptionId": "G9-PARTIAL:w8-C",
        "description": "Chose \\(90\\)°, adding \\(70\\)°, \\(110\\)° and \\(95\\)° to \\(270\\)° and taking that total from the \\(360\\)° of the full turn",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The subtraction from \\(360\\)° was done correctly, but the three angles were totalled as \\(270\\)°: \\(70\\)° and \\(110\\)° make \\(180\\)°, and \\(95\\)° more makes \\(275\\)°, not \\(270\\)°.",
        "remediation": "The \\(5\\)° lost in the addition is the whole of the difference here."
      },
      {
        "misconceptionId": "G9-OTHER:w8-D",
        "description": "Chose \\(275\\)°, adding \\(70\\)°, \\(110\\)° and \\(95\\)° and giving the total of the three known angles as the fourth",
        "rootCause": "Not Yet Grouped (Grade 9) — The first of the two steps was carried out and its total was then written down as the answer.",
        "remediation": "The \\(275\\)° is what the three known angles come to between them, and angle DOA is what the full turn still has left after it."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "tier": "C",
    "question": "On a straight road the points A, B, C and D lie in that order, with AB = \\(14\\) m, BC = \\(23\\) m and CD = \\(14\\) m. Using only the common notion that if equals are added to equals the wholes are equal, what conclusion does the notion deliver, with its value?",
    "options": [
      {
        "text": "AC is \\(37\\) m, reached by adding \\(14\\) m to \\(23\\) m",
        "correct": false,
        "feedback": "Chose the single value for AC. The notion was applied on one side only: AB and BC were added and the working stopped there. The figure is right and it is half the conclusion — the notion sets two wholes against each other, so what it delivers is that BD comes to the same \\(37\\) m.",
        "misconceptionId": "G9-INCOMPLETE:d1-A"
      },
      {
        "text": "AC = BD, and each is \\(37\\) m",
        "correct": true,
        "feedback": "Correct. AB and CD are equal, each \\(14\\) m, and BC belongs to both sums. Add BC to AB and you have AC, which is \\(14 + 23 = 37\\) m; add BC to CD and you have BD, which is \\(23 + 14 = 37\\) m. Equals added to equals give equal wholes, so AC = BD at \\(37\\) m each."
      },
      {
        "text": "AB + CD = BC + CD, and each is \\(37\\) m",
        "correct": false,
        "feedback": "Chose AB + CD equal to BC + CD at \\(37\\) m. CD was added to AB and to BC as though those two were the equal pair, but AB is \\(14\\) m and BC is \\(23\\) m. AB + CD is \\(28\\) m while BC + CD is \\(37\\) m, so the two sums are unequal and the notion does not reach them.",
        "misconceptionId": "G9-SIMULT:d1-C"
      },
      {
        "text": "AD is \\(51\\) m, since CD is equal to AB and takes its place in the sum",
        "correct": false,
        "feedback": "Chose \\(51\\) m for AD. The equality of AB and CD was used to swap one for the other, and the whole road was then totalled. AD is indeed \\(51\\) m, and that is a length rather than an equality of two wholes, which is what adding BC to the two equal parts gives.",
        "misconceptionId": "G9-SWAP:d1-D"
      }
    ],
    "backward": "Adding the same amount to both sides of an equation and keeping it balanced, from Chapter 6 (Ch6).",
    "forward": "Chapter 14, where equal parts added to a shared part give the equal lengths a parallelogram proof needs.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d1-A",
        "description": "Chose AC is \\(37\\) m, reached by adding \\(14\\) m to \\(23\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The notion was applied on one side only: AB and BC were added and the working stopped there.",
        "remediation": "The figure is right and it is half the conclusion — the notion sets two wholes against each other, so what it delivers is that BD comes to the same \\(37\\) m."
      },
      {
        "misconceptionId": "G9-SIMULT:d1-C",
        "description": "Chose AB + CD = BC + CD, and each is \\(37\\) m",
        "rootCause": "Simultaneous Equations Substitution Error — CD was added to AB and to BC as though those two were the equal pair, but AB is \\(14\\) m and BC is \\(23\\) m.",
        "remediation": "AB + CD is \\(28\\) m while BC + CD is \\(37\\) m, so the two sums are unequal and the notion does not reach them."
      },
      {
        "misconceptionId": "G9-SWAP:d1-D",
        "description": "Chose AD is \\(51\\) m, since CD is equal to AB and takes its place in the sum",
        "rootCause": "Values Swapped (Order Confused) — The equality of AB and CD was used to swap one for the other, and the whole road was then totalled.",
        "remediation": "AD is indeed \\(51\\) m, and that is a length rather than an equality of two wholes, which is what adding BC to the two equal parts gives."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "tier": "T",
    "question": "This statement is true: \"If a quadrilateral is a parallelogram, then its opposite angles are equal.\" Which figure breaks its converse, that every quadrilateral with a pair of equal opposite angles is a parallelogram?",
    "options": [
      {
        "text": "a quadrilateral whose angles in order are \\(100\\)°, \\(120\\)°, \\(100\\)° and \\(40\\)°",
        "correct": true,
        "feedback": "Correct. The converse's condition is a pair of equal opposite angles, and its conclusion is that the figure is a parallelogram. These four angles add to \\(360\\)°, so such a quadrilateral exists; the first and third angles are both \\(100\\)°, so the condition holds; and the other two, \\(120\\)° and \\(40\\)°, are unequal, so the opposite angles are not all equal and the figure is not a parallelogram. The converse is broken."
      },
      {
        "text": "a square of side \\(7\\) cm, whose four angles are each \\(90\\)°",
        "correct": false,
        "feedback": "Chose the square of side \\(7\\) cm, whose four angles are each \\(90\\)°. A square does have equal opposite angles, so the converse speaks about it — and a square is a parallelogram, so the converse's conclusion holds too. The most special case of a class is still a case that passes, and a case that passes leaves the converse untouched.",
        "misconceptionId": "G9-WRONGOP:d2-B"
      },
      {
        "text": "a quadrilateral whose angles in order are \\(90\\)°, \\(100\\)°, \\(80\\)° and \\(90\\)°",
        "correct": false,
        "feedback": "Chose the quadrilateral whose angles in order are \\(90\\)°, \\(100\\)°, \\(80\\)° and \\(90\\)°. Here neither pair of opposite angles is equal, \\(90\\)° against \\(80\\)° and \\(100\\)° against \\(90\\)°, and the figure is not a parallelogram. That tests the statement in its contrapositive form, which says the same thing as the original; the converse needs a figure that does have a pair of equal opposite angles.",
        "misconceptionId": "G9-SIMULT:d2-C"
      },
      {
        "text": "a parallelogram whose angles in order are \\(65\\)°, \\(115\\)°, \\(65\\)° and \\(115\\)°",
        "correct": false,
        "feedback": "Chose the parallelogram whose angles in order are \\(65\\)°, \\(115\\)°, \\(65\\)° and \\(115\\)°. Everything in this is consistent: the opposite angles are equal and the figure is a parallelogram. That makes it a case where the statement and its converse both hold, so it breaks neither of them.",
        "misconceptionId": "G9-WRONGOP:d2-D"
      }
    ],
    "backward": "The angle properties of a parallelogram, from Stage 9 (S9-Ch7).",
    "forward": "The quadrilateral proofs ahead, where the test used to identify a shape must be one that has been established in that direction.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d2-B",
        "description": "Chose a square of side \\(7\\) cm, whose four angles are each \\(90\\)°",
        "rootCause": "Wrong Operation Substituted — Whose four angles are each \\(90\\)°.",
        "remediation": "A square does have equal opposite angles, so the converse speaks about it — and a square is a parallelogram, so the converse's conclusion holds too. The most special case of a class is still a case that passes, and a case that passes leaves the converse untouched."
      },
      {
        "misconceptionId": "G9-SIMULT:d2-C",
        "description": "Chose a quadrilateral whose angles in order are \\(90\\)°, \\(100\\)°, \\(80\\)° and \\(90\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — \\(100\\)°, \\(80\\)° and \\(90\\)°.",
        "remediation": "Here neither pair of opposite angles is equal, \\(90\\)° against \\(80\\)° and \\(100\\)° against \\(90\\)°, and the figure is not a parallelogram. That tests the statement in its contrapositive form, which says the same thing as the original; the converse needs a figure that does have a pair of equal opposite angles."
      },
      {
        "misconceptionId": "G9-WRONGOP:d2-D",
        "description": "Chose a parallelogram whose angles in order are \\(65\\)°, \\(115\\)°, \\(65\\)° and \\(115\\)°",
        "rootCause": "Wrong Operation Substituted — \\(115\\)°, \\(65\\)° and \\(115\\)°.",
        "remediation": "Everything in this is consistent: the opposite angles are equal and the figure is a parallelogram. That makes it a case where the statement and its converse both hold, so it breaks neither of them."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "tier": "C",
    "question": "Euclid proves his first \\(28\\) propositions without the fifth postulate, and Proposition \\(29\\) is the first to use it. Four judgements about results concerning triangles are set out below, each with its reason. Which judgement is correct in both its verdict and its reason?",
    "options": [
      {
        "text": "\"In a triangle with two equal sides the angles opposite those sides are equal\" needs the fifth postulate, because nothing fixes the sizes of a triangle's angles until Proposition \\(32\\) settles the three of them at \\(180\\) degrees, and two angles cannot be shown equal before each has a size",
        "correct": false,
        "feedback": "Chose the equal base angles, with Proposition \\(32\\) fixing the sizes first. The result is Proposition \\(5\\), inside the first \\(28\\), and it compares the two angles with each other without giving either a size, so no fixing of sizes is called for. The reason offered would be to the point if the result were about the angle sum, and that is a different statement.",
        "misconceptionId": "G9-COMPARE:d3-A"
      },
      {
        "text": "\"A triangle has three sides and three angles\" holds without the fifth postulate, because Euclid proves it at Proposition \\(1\\), where the first triangle of Book I is built from the first four postulates alone, and no parallel is drawn in that construction",
        "correct": false,
        "feedback": "Chose the statement about three sides and three angles, with Proposition \\(1\\) named as its proof. The verdict that the fifth is not needed is right, and the reason attached to it is wrong twice over, so the judgement as a whole does not stand. Proposition \\(1\\) constructs an equilateral triangle on a given finite line, so what it settles is that such a triangle can be drawn, not how many sides a triangle has. And the count of three is proved nowhere in Book I: it is what the word triangle means, so it is a definition, and definitions are not proved from postulates at all.",
        "misconceptionId": "G9-AREA:d3-B"
      },
      {
        "text": "\"In a right-angled triangle the two angles other than the right angle add to one right angle\" needs the fifth postulate, because it is obtained from the angle sum of a triangle, which Euclid reaches at Proposition \\(32\\) after using the fifth at Proposition \\(29\\)",
        "correct": true,
        "feedback": "Correct. The two acute angles are found by taking the right angle away from the total of the three, so the result depends on that total being two right angles. The angle sum is Proposition \\(32\\), proved from Proposition \\(29\\), and Proposition \\(29\\) is where the fifth postulate is first needed, so the result needs the fifth."
      },
      {
        "text": "\"The three angles of a triangle add to two right angles\" holds without the fifth postulate, because the three corners of any paper triangle can be torn off and fitted together along a straight line, a check Euclid could make before Proposition \\(29\\)",
        "correct": false,
        "feedback": "Chose the paper-tearing demonstration. The fitting works, and it is evidence rather than proof: it works in the plane precisely because the fifth postulate holds there. On the surface of a sphere the three corners of a triangle made of great-circle arcs will not fit along a straight line, and the angle sum can be three right angles. Euclid reaches the angle sum at Proposition \\(32\\), after the fifth has been used.",
        "misconceptionId": "G9-WRONGQ:d3-D"
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch7).",
    "forward": "Chapter 13, where the angles of a right-angled triangle are used as steps inside a written proof.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d3-A",
        "description": "Chose \"In a triangle with two equal sides the angles opposite those sides are equal\" needs the fifth postulate, because nothing fixes the sizes of a triangle's angles until Proposition \\(32\\) settles the three of them at \\(180\\) degrees, and two angles cannot be shown equal before each has a size",
        "rootCause": "Values Not Actually Compared — With Proposition \\(32\\) fixing the sizes first.",
        "remediation": "The result is Proposition \\(5\\), inside the first \\(28\\), and it compares the two angles with each other without giving either a size, so no fixing of sizes is called for. The reason offered would be to the point if the result were about the angle sum, and that is a different statement."
      },
      {
        "misconceptionId": "G9-AREA:d3-B",
        "description": "Chose \"A triangle has three sides and three angles\" holds without the fifth postulate, because Euclid proves it at Proposition \\(1\\), where the first triangle of Book I is built from the first four postulates alone, and no parallel is drawn in that construction",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — With Proposition \\(1\\) named as its proof.",
        "remediation": "The verdict that the fifth is not needed is right, and the reason attached to it is wrong twice over, so the judgement as a whole does not stand. Proposition \\(1\\) constructs an equilateral triangle on a given finite line, so what it settles is that such a triangle can be drawn, not how many sides a triangle has. And the count of three is proved nowhere in Book I: it is what the word triangle means, so it is a definition, and definitions are not proved from postulates at all."
      },
      {
        "misconceptionId": "G9-WRONGQ:d3-D",
        "description": "Chose \"The three angles of a triangle add to two right angles\" holds without the fifth postulate, because the three corners of any paper triangle can be torn off and fitted together along a straight line, a check Euclid could make before Proposition \\(29\\)",
        "rootCause": "Wrong Value Reported — The fitting works, and it is evidence rather than proof: it works in the plane precisely because the fifth postulate holds there.",
        "remediation": "On the surface of a sphere the three corners of a triangle made of great-circle arcs will not fit along a straight line, and the angle sum can be three right angles. Euclid reaches the angle sum at Proposition \\(32\\), after the fifth has been used."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "tier": "H",
    "question": "Faria writes out the first six powers of \\(2\\) — \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\) — which end in \\(2\\), \\(4\\), \\(8\\), \\(6\\), \\(2\\) and \\(4\\). She makes two claims. Claim \\(1\\): the units digit of \\(2^{n}\\) is even for every \\(n\\). Claim \\(2\\): the first two powers of \\(2\\) to end in the same digit are \\(2^{1}\\) and \\(2^{9}\\). Which of these is right about the two claims?",
    "options": [
      {
        "text": "Claim \\(1\\) is settled by the list of \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\), and claim \\(2\\) was never worth writing down, because six units digits tell nobody anything about repeats later on",
        "correct": false,
        "feedback": "Chose to dismiss claim \\(2\\), with claim \\(1\\) settled by the list \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\). A claim the evidence settles is well worth writing down: these six digits are what show claim \\(2\\) to be false, which is more than they do for claim \\(1\\), and claim \\(1\\) holds for a reason the list never reaches.",
        "misconceptionId": "G9-OTHER:d4-A"
      },
      {
        "text": "Both claims hold for every \\(n\\), because the units digits run \\(2\\), \\(4\\), \\(8\\), \\(6\\) and then begin again, and six cases from \\(2^{1} = 2\\) to \\(2^{6} = 64\\) in agreement show that the run carries on past \\(2^{7}\\)",
        "correct": false,
        "feedback": "Chose both claims as holding, on six cases from \\(2^{1} = 2\\) to \\(2^{6} = 64\\). The cycle \\(2\\), \\(4\\), \\(8\\), \\(6\\) is read correctly, and it is exactly what breaks claim \\(2\\): a run of four digits that begins again must use its digits twice over, and it does so at \\(n = 5\\), inside those six cases.",
        "misconceptionId": "G9-GRADIENT:d4-B"
      },
      {
        "text": "Claim \\(1\\) is settled by the list, since \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\) all end in even digits, and claim \\(2\\) is first broken by \\(2^{6} = 64\\), which ends in \\(4\\) just as \\(2^{2} = 4\\) does",
        "correct": false,
        "feedback": "Chose \\(2^{6}\\) as the first repeat, with claim \\(1\\) settled by \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\). Both \\(64\\) and \\(4\\) do end in \\(4\\), so that is a genuine repeat, and \\(32\\) and \\(2\\) both end in \\(2\\) one power earlier, so the sixth power is not the first. Claim \\(1\\) also needs more than those six numbers, which say nothing about the seventh power.",
        "misconceptionId": "G9-INDEX:d4-C"
      },
      {
        "text": "Claim \\(1\\) holds, though not because of the list: \\(2^{n}\\) is a multiple of \\(2\\) for every \\(n\\), so it ends in an even digit; claim \\(2\\) is already broken inside the list, since \\(2^{5} = 32\\) ends in \\(2\\) just as \\(2^{1} = 2\\) does",
        "correct": true,
        "feedback": "Correct. Claim \\(1\\) needs no list at all: \\(2^{n}\\) is \\(2 × 2^{n − 1}\\), so it is even, and an even number ends in an even digit. Claim \\(2\\) is broken by Faria's own six cases, since \\(2^{5} = 32\\) and \\(2^{1} = 2\\) both end in \\(2\\), which puts the first repeat at \\(n = 5\\), four powers earlier than she allows. The same six cases prove nothing about claim \\(1\\) and refute claim \\(2\\) outright."
      }
    ],
    "backward": "Powers of \\(2\\) and the digits of even numbers, from Chapter 1 (Ch1).",
    "forward": "Used wherever a list of cases has to be read for what it rules out as well as for what it suggests.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d4-A",
        "description": "Chose Claim \\(1\\) is settled by the list of \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\), and claim \\(2\\) was never worth writing down, because six units digits tell nobody anything about repeats later on",
        "rootCause": "Not Yet Grouped (Grade 9) — With claim \\(1\\) settled by the list \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\).",
        "remediation": "A claim the evidence settles is well worth writing down: these six digits are what show claim \\(2\\) to be false, which is more than they do for claim \\(1\\), and claim \\(1\\) holds for a reason the list never reaches."
      },
      {
        "misconceptionId": "G9-GRADIENT:d4-B",
        "description": "Chose Both claims hold for every \\(n\\), because the units digits run \\(2\\), \\(4\\), \\(8\\), \\(6\\) and then begin again, and six cases from \\(2^{1} = 2\\) to \\(2^{6} = 64\\) in agreement show that the run carries on past \\(2^{7}\\)",
        "rootCause": "Gradient of a Graph Misread — On six cases from \\(2^{1} = 2\\) to \\(2^{6} = 64\\).",
        "remediation": "The cycle \\(2\\), \\(4\\), \\(8\\), \\(6\\) is read correctly, and it is exactly what breaks claim \\(2\\): a run of four digits that begins again must use its digits twice over, and it does so at \\(n = 5\\), inside those six cases."
      },
      {
        "misconceptionId": "G9-INDEX:d4-C",
        "description": "Chose Claim \\(1\\) is settled by the list, since \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\) all end in even digits, and claim \\(2\\) is first broken by \\(2^{6} = 64\\), which ends in \\(4\\) just as \\(2^{2} = 4\\) does",
        "rootCause": "Exponent Rule Confused — With claim \\(1\\) settled by \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\).",
        "remediation": "Both \\(64\\) and \\(4\\) do end in \\(4\\), so that is a genuine repeat, and \\(32\\) and \\(2\\) both end in \\(2\\) one power earlier, so the sixth power is not the first. Claim \\(1\\) also needs more than those six numbers, which say nothing about the seventh power."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "tier": "H",
    "question": "A claim about whole numbers reads: \\(n^{2} − 1\\) is a multiple of \\(8\\). It is false as it stands. Which added condition makes it true while restricting \\(n\\) the least, and why does that condition work?",
    "options": [
      {
        "text": "Add 'and \\(n\\) is both odd and a multiple of \\(4\\)': every multiple of \\(4\\) is even, so the two requirements leave no whole number at all to test, and a claim with nothing left to test never fails",
        "correct": false,
        "feedback": "Chose Add 'and \\(n\\) is both odd and a multiple of \\(4\\)': every multiple of \\(4\\) is even, so the two requirements leave no whole number at all to test, and a claim with nothing left to test never fails. Every step of that is sound, and the claim really does come out true under this condition — true only for want of any case to try it on, which is what a vacuously true claim is. What it is not is the lightest restriction: no condition holds \\(n\\) back harder than one that admits no \\(n\\) whatever, so it is the extreme opposite of what the question asks for, while the winning condition still admits every odd \\(n\\), \\(n = 7\\) among them.",
        "misconceptionId": "G9-INCOMPLETE:d5-A"
      },
      {
        "text": "Add 'and \\(n\\) is odd': then \\(n − 1\\) and \\(n + 1\\) are consecutive even numbers, one of them a multiple of \\(4\\), so their product \\(n^{2} − 1\\) is a multiple of \\(8\\), as \\(n = 7\\) gives \\(48\\), which is \\(8 × 6\\)",
        "correct": true,
        "feedback": "Correct. The claim fails at \\(n = 4\\), where \\(4^{2} − 1 = 15\\). When \\(n\\) is odd, \\(n^{2} − 1 = (n − 1)(n + 1)\\) is the product of the two even numbers either side of \\(n\\), and of two consecutive even numbers one is always a multiple of \\(4\\), so the product contains \\(4 × 2 = 8\\) as a factor; \\(n = 7\\) gives \\(6 × 8 = 48 = 8 × 6\\). It is also the lightest of the conditions offered: the only other one that leaves the claim true demands that \\(n\\) be odd and a multiple of \\(4\\) at once, which no whole number manages, so that one restricts \\(n\\) as far as a condition possibly can."
      },
      {
        "text": "Drop 'whole number' and let \\(n\\) take any value: then \\(n^{2} − 1\\) is a multiple of \\(8\\), as \\(n = 3\\) gives \\(8\\)",
        "correct": false,
        "feedback": "Chose Drop 'whole number' and let \\(n\\) take any value: then \\(n^{2} − 1\\) is a multiple of \\(8\\), as \\(n = 3\\) gives \\(8\\). \\(3^{2} − 1\\) is \\(8\\), so that case works, but removing the words 'whole number' widens the values \\(n\\) may take instead of narrowing them, and every value that broke the claim, \\(n = 4\\) among them, is still allowed.",
        "misconceptionId": "G9-NUMSET:d5-C"
      },
      {
        "text": "Add 'and \\(n\\) is not a multiple of \\(3\\)': then \\(n^{2} − 1\\) is a multiple of \\(8\\), as \\(n = 5\\) gives \\(24\\), which is \\(8 × 3\\), and \\(n = 11\\) gives \\(120\\), which is \\(8 × 15\\)",
        "correct": false,
        "feedback": "Chose Add 'and \\(n\\) is not a multiple of \\(3\\)': then \\(n^{2} − 1\\) is a multiple of \\(8\\), as \\(n = 5\\) gives \\(24\\), which is \\(8 × 3\\), and \\(n = 11\\) gives \\(120\\), which is \\(8 × 15\\). Both examples are right, since \\(24 = 8 × 3\\) and \\(120 = 8 × 15\\), and this is the condition that repairs a different claim, that \\(n^{2} − 1\\) is a multiple of \\(3\\); for multiples of \\(8\\) it changes nothing, since \\(n = 4\\) is not a multiple of \\(3\\) and \\(4^{2} − 1 = 15\\).",
        "misconceptionId": "G9-OTHER:d5-D"
      }
    ],
    "backward": "Writing a difference of two squares as a product, from Chapter 2 (Ch2).",
    "forward": "The later work where a general claim about whole numbers is argued from the factors a product must contain.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d5-A",
        "description": "Chose Add 'and \\(n\\) is both odd and a multiple of \\(4\\)': every multiple of \\(4\\) is even, so the two requirements leave no whole number at all to test, and a claim with nothing left to test never fails",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Every step of that is sound, and the claim really does come out true under this condition — true only for want of any case to try it on, which is what a vacuously true claim is.",
        "remediation": "What it is not is the lightest restriction: no condition holds \\(n\\) back harder than one that admits no \\(n\\) whatever, so it is the extreme opposite of what the question asks for, while the winning condition still admits every odd \\(n\\), \\(n = 7\\) among them."
      },
      {
        "misconceptionId": "G9-NUMSET:d5-C",
        "description": "Chose Drop 'whole number' and let \\(n\\) take any value: then \\(n^{2} − 1\\) is a multiple of \\(8\\), as \\(n = 3\\) gives \\(8\\)",
        "rootCause": "Number Set Classification Confused — \\(3^{2} − 1\\) is \\(8\\), so that case works, but removing the words 'whole number' widens the values \\(n\\) may take instead of narrowing them, and every value that broke the claim, \\(n = 4\\) among them, is still allowed.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-OTHER:d5-D",
        "description": "Chose Add 'and \\(n\\) is not a multiple of \\(3\\)': then \\(n^{2} − 1\\) is a multiple of \\(8\\), as \\(n = 5\\) gives \\(24\\), which is \\(8 × 3\\), and \\(n = 11\\) gives \\(120\\), which is \\(8 × 15\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Both examples are right, since \\(24 = 8 × 3\\) and \\(120 = 8 × 15\\), and this is the condition that repairs a different claim, that \\(n^{2} − 1\\) is a multiple of \\(3\\); for multiples of \\(8\\) it changes nothing, since \\(n = 4\\) is not a multiple of \\(3\\) and \\(4^{2} − 1 = 15\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "tier": "H",
    "question": "Given: a and b are the lengths of two sides of a triangle. A student argues that \\(a = b\\), so that every triangle has two equal sides: \\((1)\\) \\(a − b = −(b − a)\\), taking out the factor \\(−1\\). \\((2)\\) \\((a − b)^{2} = (b − a)^{2}\\), squaring each side of line \\((1)\\). \\((3)\\) \\(a − b = b − a\\), taking the square root of each side of line \\((2)\\). \\((4)\\) \\(2a = 2b\\), adding \\(a + b\\) to each side of line \\((3)\\). \\((5)\\) So \\(a = b\\), dividing each side by \\(2\\). Which line cannot be made, and why?",
    "options": [
      {
        "text": "Line \\(1\\), where \\(a − b\\) is rewritten as \\(−(b − a)\\), and the terms of a difference may not be put the other way round, since \\(a − b\\) and \\(b − a\\) are different numbers whenever a and b are different",
        "correct": false,
        "feedback": "Chose Line \\(1\\). That rewriting is exact: \\(−(b − a)\\) = −\\(b + a = a − b\\), so line \\((1)\\) is an identity, true whatever a and b are — and what it says is that the two differences are opposite, not that they may be swapped. It is also the line that gives the game away at line \\((3)\\).",
        "misconceptionId": "G9-IDENTITY:d6-A"
      },
      {
        "text": "Line \\(2\\), where each side is squared, and squaring both sides of an equality is not a step that may be taken, because the square of a difference is not the difference of the two squares",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Squaring both sides of an equality is allowed, because equal quantities have equal squares, and line \\((2)\\) squares each whole side rather than each term, so nothing is expanded wrongly there; what is not allowed is the reverse of squaring, and that is the move at line \\((3)\\).",
        "misconceptionId": "G9-WRONGQ:d6-B"
      },
      {
        "text": "Line \\(5\\), where each side is divided by \\(2\\), and a conclusion may not be reached by dividing an equality through, since dividing is safe only when the two sides are already equal",
        "correct": false,
        "feedback": "Chose Line \\(5\\). Dividing both sides by \\(2\\) is sound: \\(2\\) is not \\(0\\), line \\((4)\\) does set out an equality for it to work on, and halving equal quantities leaves them equal. The conclusion is false because the equality at line \\((3)\\) was false, not because of anything done to it afterwards.",
        "misconceptionId": "G9-REARRANGE:d6-C"
      },
      {
        "text": "Line \\(3\\), where equal squares are read as equal numbers, while two numbers with the same square are either equal or opposite — and line \\((1)\\) has already said that these two are opposite",
        "correct": true,
        "feedback": "Correct. Line \\((2)\\) says only that the two squares agree. From equal squares the two numbers are equal or opposite, and line \\((1)\\) states which of the two it is here: \\(a − b\\) and \\(b − a\\) are opposite. Line \\((3)\\) chooses the other possibility without any ground, and that false equality forces \\(a = b\\) at lines \\((4)\\) and \\((5)\\)."
      }
    ],
    "backward": "Squaring a difference and expanding brackets, from Chapter 2 (Ch2).",
    "forward": "Later work where taking a square root leaves two possibilities and the right one has to be argued for.",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:d6-A",
        "description": "Chose Line \\(1\\), where \\(a − b\\) is rewritten as \\(−(b − a)\\), and the terms of a difference may not be put the other way round, since \\(a − b\\) and \\(b − a\\) are different numbers whenever a and b are different",
        "rootCause": "Algebraic Identity Misapplied — That rewriting is exact: \\(−(b − a)\\) = −\\(b + a = a − b\\), so line \\((1)\\) is an identity, true whatever a and b are — and what it says is that the two differences are opposite, not that they may be swapped.",
        "remediation": "It is also the line that gives the game away at line \\((3)\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d6-B",
        "description": "Chose Line \\(2\\), where each side is squared, and squaring both sides of an equality is not a step that may be taken, because the square of a difference is not the difference of the two squares",
        "rootCause": "Wrong Value Reported — Squaring both sides of an equality is allowed, because equal quantities have equal squares, and line \\((2)\\) squares each whole side rather than each term, so nothing is expanded wrongly there; what is not allowed is the reverse of squaring, and that is the move at line \\((3)\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-REARRANGE:d6-C",
        "description": "Chose Line \\(5\\), where each side is divided by \\(2\\), and a conclusion may not be reached by dividing an equality through, since dividing is safe only when the two sides are already equal",
        "rootCause": "Inverse Operations Applied in Wrong Order — Dividing both sides by \\(2\\) is sound: \\(2\\) is not \\(0\\), line \\((4)\\) does set out an equality for it to work on, and halving equal quantities leaves them equal.",
        "remediation": "The conclusion is false because the equality at line \\((3)\\) was false, not because of anything done to it afterwards."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "tier": "S",
    "question": "The ray OB lies inside angle AOC and the ray OD lies inside angle COE, with angle AOB = \\(34\\)°, angle BOC = \\(41\\)°, angle COD = \\(28\\)° and angle DOE = \\(19\\)°. Using only the common notion that a magnitude is greater than any part of itself, which of these comparisons does the notion deliver, and with what values?",
    "options": [
      {
        "text": "Angle BOC measures \\(41\\)° and angle AOC measures \\(75\\)°, so angle BOC, the angle the notion is applied to, is the larger of the two angles",
        "correct": false,
        "feedback": "Chose angle BOC as the larger of the two angles. Part and whole were exchanged in applying the notion, as though it made the smaller named angle the greater one. Angle BOC lies inside angle AOC, which makes it the part, and setting \\(41\\)° above \\(75\\)° reverses what the notion says.",
        "misconceptionId": "G9-RATE:d7-A"
      },
      {
        "text": "Angle COE is greater than angle BOC: \\(47\\)° against \\(41\\)°, since angle BOC is a part of angle COE",
        "correct": false,
        "feedback": "Chose angle COE against angle BOC. A part was set against a whole it does not belong to: angle BOC lies in angle AOC, while angle COE is made up of angle COD and angle DOE. The two do come to \\(47\\)° and \\(41\\)°, and the notion yields nothing about them, since neither one contains the other.",
        "misconceptionId": "G9-RATIO:d7-B"
      },
      {
        "text": "Angle AOC measures \\(75\\)° and encloses angle BOC, which measures \\(41\\)°, so angle AOC is the larger of the two angles",
        "correct": true,
        "feedback": "Correct. OB lies inside angle AOC, so angle AOC is angle AOB together with angle BOC, and measures \\(34\\)° + \\(41\\)° = \\(75\\)°, while the angle BOC it encloses measures \\(41\\)°. A magnitude is greater than any part of itself, so angle AOC is the larger of the two angles."
      },
      {
        "text": "Angle AOC is equal to angle BOC at \\(75\\)°, since angle AOB and angle BOC together make up the whole of angle AOC with nothing left over",
        "correct": false,
        "feedback": "Chose equality at \\(75\\)°. That angle AOB and angle BOC exhaust angle AOC was read as making angle BOC the same as angle AOC. Together they do come to \\(75\\)°; angle BOC on its own is \\(41\\)° of that, and the notion is what tells you the whole exceeds either part.",
        "misconceptionId": "G9-RATIO:d7-D"
      }
    ],
    "backward": "Adding two adjacent angles to find the angle they lie in, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where an angle is compared with a part of it cut off by a ray drawn inside it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d7-A",
        "description": "Chose Angle BOC measures \\(41\\)° and angle AOC measures \\(75\\)°, so angle BOC, the angle the notion is applied to, is the larger of the two angles",
        "rootCause": "Rate Misread (Speed, Density, Average) — Part and whole were exchanged in applying the notion, as though it made the smaller named angle the greater one.",
        "remediation": "Angle BOC lies inside angle AOC, which makes it the part, and setting \\(41\\)° above \\(75\\)° reverses what the notion says."
      },
      {
        "misconceptionId": "G9-RATIO:d7-B",
        "description": "Chose Angle COE is greater than angle BOC: \\(47\\)° against \\(41\\)°, since angle BOC is a part of angle COE",
        "rootCause": "Ratio Parts or Order Mixed Up — A part was set against a whole it does not belong to: angle BOC lies in angle AOC, while angle COE is made up of angle COD and angle DOE.",
        "remediation": "The two do come to \\(47\\)° and \\(41\\)°, and the notion yields nothing about them, since neither one contains the other."
      },
      {
        "misconceptionId": "G9-RATIO:d7-D",
        "description": "Chose Angle AOC is equal to angle BOC at \\(75\\)°, since angle AOB and angle BOC together make up the whole of angle AOC with nothing left over",
        "rootCause": "Ratio Parts or Order Mixed Up — That angle AOB and angle BOC exhaust angle AOC was read as making angle BOC the same as angle AOC.",
        "remediation": "Together they do come to \\(75\\)°; angle BOC on its own is \\(41\\)° of that, and the notion is what tells you the whole exceeds either part."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "tier": "S",
    "question": "Here is a claim: \"In every parallelogram the two diagonals are equal in length.\" Which of these breaks it?",
    "options": [
      {
        "text": "a parallelogram with sides \\(7\\) cm and \\(4\\) cm whose diagonals are \\(9\\) cm and \\(7\\) cm",
        "correct": true,
        "feedback": "Correct. A counterexample has to be a parallelogram whose two diagonals differ. This one is a parallelogram, its sides are \\(7\\) cm and \\(4\\) cm, and its diagonals are \\(9\\) cm and \\(7\\) cm, which are not equal. So the claim that every parallelogram has equal diagonals is broken."
      },
      {
        "text": "a rectangle \\(8\\) cm by \\(6\\) cm whose diagonals are both \\(10\\) cm and cross at an angle that is not a right angle",
        "correct": false,
        "feedback": "Chose the rectangle \\(8\\) cm by \\(6\\) cm whose diagonals are both \\(10\\) cm and cross at an angle that is not a right angle. The crossing angle is correctly described, and what this figure defeats is the neighbouring claim that the diagonals of a parallelogram meet at right angles. Its own diagonals are equal, both \\(10\\) cm, so it agrees with the claim actually printed.",
        "misconceptionId": "G9-AREA:d8-B"
      },
      {
        "text": "a trapezium with one pair of parallel sides, \\(9\\) cm and \\(5\\) cm, and sloping sides of \\(4\\) cm and \\(6\\) cm, in which the two diagonals have different lengths",
        "correct": false,
        "feedback": "Chose the trapezium with one pair of parallel sides, \\(9\\) cm and \\(5\\) cm, and sloping sides of \\(4\\) cm and \\(6\\) cm, in which the two diagonals have different lengths. The diagonals do differ, which is the behaviour a counterexample needs — but only one pair of its sides is parallel, so it is not a parallelogram, and the claim says nothing about it.",
        "misconceptionId": "G9-SIMULT:d8-C"
      },
      {
        "text": "a figure whose opposite sides are \\(14\\) cm and \\(6\\) cm and whose four corners lie along one straight line, so its two joining lines come to \\(20\\) cm and \\(8\\) cm",
        "correct": false,
        "feedback": "Chose the figure whose opposite sides are \\(14\\) cm and \\(6\\) cm and whose four corners lie along one straight line, so its two joining lines come to \\(20\\) cm and \\(8\\) cm. The two joining lines do differ, and opposite sides equal in pairs are the pattern a parallelogram shows, which is what makes this look like a find. Four corners lying along one straight line enclose no quadrilateral, so there is no parallelogram here for the claim to speak about; \\(20\\) cm and \\(8\\) cm are simply \\(14 + 6\\) and \\(14 − 6\\) measured along that line. A counterexample has to be a parallelogram before anything else.",
        "misconceptionId": "G9-WRONGOP:d8-D"
      }
    ],
    "backward": "The properties of parallelograms and rectangles, from Stage 9 (S9-Ch7).",
    "forward": "The parallelogram proofs ahead, where a property true of one special kind of parallelogram may not be assumed of them all.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d8-B",
        "description": "Chose a rectangle \\(8\\) cm by \\(6\\) cm whose diagonals are both \\(10\\) cm and cross at an angle that is not a right angle",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The crossing angle is correctly described, and what this figure defeats is the neighbouring claim that the diagonals of a parallelogram meet at right angles.",
        "remediation": "Its own diagonals are equal, both \\(10\\) cm, so it agrees with the claim actually printed."
      },
      {
        "misconceptionId": "G9-SIMULT:d8-C",
        "description": "Chose a trapezium with one pair of parallel sides, \\(9\\) cm and \\(5\\) cm, and sloping sides of \\(4\\) cm and \\(6\\) cm, in which the two diagonals have different lengths",
        "rootCause": "Simultaneous Equations Substitution Error — \\(9\\) cm and \\(5\\) cm, and sloping sides of \\(4\\) cm and \\(6\\) cm, in which the two diagonals have different lengths.",
        "remediation": "The diagonals do differ, which is the behaviour a counterexample needs — but only one pair of its sides is parallel, so it is not a parallelogram, and the claim says nothing about it."
      },
      {
        "misconceptionId": "G9-WRONGOP:d8-D",
        "description": "Chose a figure whose opposite sides are \\(14\\) cm and \\(6\\) cm and whose four corners lie along one straight line, so its two joining lines come to \\(20\\) cm and \\(8\\) cm",
        "rootCause": "Wrong Operation Substituted — Its two joining lines come to \\(20\\) cm and \\(8\\) cm.",
        "remediation": "The two joining lines do differ, and opposite sides equal in pairs are the pattern a parallelogram shows, which is what makes this look like a find. Four corners lying along one straight line enclose no quadrilateral, so there is no parallelogram here for the claim to speak about; \\(20\\) cm and \\(8\\) cm are simply \\(14 + 6\\) and \\(14 − 6\\) measured along that line. A counterexample has to be a parallelogram before anything else."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "tier": "T",
    "question": "In a second geometry, through a point not on a given line there pass many different lines, none of which ever meets the given line. Euclid's first \\(28\\) propositions all hold here, since none of their proofs uses the fifth postulate. In this geometry the three angles of a triangle add to less than two right angles, and the shortfall is larger for a larger triangle. Which of these follows?",
    "options": [
      {
        "text": "The one change is the count of lines through the point that miss the given line; a triangle's angles may still be taken to add to two right angles, because the fifth postulate is a statement about parallel lines and not about triangles, and Proposition \\(32\\) is reached from Proposition \\(31\\)",
        "correct": false,
        "feedback": "Chose the reading that only the count changes, with Proposition \\(32\\) coming from Proposition \\(31\\). The postulate is about parallels, and the angle sum is proved from it: Proposition \\(29\\) uses the fifth, and Proposition \\(32\\) takes the angle sum from \\(29\\), with \\(31\\) supplying only the construction. The stem says in so many words that the sum falls short here, so a statement that it still reaches two right angles contradicts what was given.",
        "misconceptionId": "G9-INCOMPLETE:d9-A"
      },
      {
        "text": "The angle sum of a triangle here is not a fixed quantity at all: it falls short of two right angles by an amount that depends on the triangle, so no single value can be quoted for it, while the exterior-angle inequality of Proposition \\(16\\) still holds of every triangle here",
        "correct": true,
        "feedback": "Correct. The stem gives two things: the sum falls short of two right angles, and the shortfall depends on the size of the triangle. Together these say that no one number can be quoted as the angle sum here. Proposition \\(16\\) is a separate matter: it is inside the first \\(28\\), so its proof never used the fifth, and it holds of every triangle on this surface."
      },
      {
        "text": "Every geometry in which the fifth postulate fails has triangles whose angles add to less than two right angles, because dropping the postulate always loosens the angle sum downwards, and the shortfall described here is what that loosening looks like",
        "correct": false,
        "feedback": "Chose the claim about every such geometry. This is the one that has to be resisted: it is true of the geometry described and false as a general rule. On the surface of a sphere the fifth postulate also fails, and a triangle of three great-circle arcs can have three right angles, so there the sum exceeds two right angles rather than falling short.",
        "misconceptionId": "G9-WRONGQ:d9-C"
      },
      {
        "text": "There are no parallels in this geometry, because lines are only called parallel when there is exactly one of them through the given point, so with many such lines none of them is a parallel, and a triangle's angles must then add to more than two right angles",
        "correct": false,
        "feedback": "Chose that there are no parallels. Parallel means, in Euclid's definition, lines in a plane that never meet however far produced, and the stem describes many lines that never meet the given one, so all of them are parallel to it; what has gone is the uniqueness. The conclusion also runs against the stem, which states that the angle sum here falls short of two right angles.",
        "misconceptionId": "G9-OTHER:d9-D"
      }
    ],
    "backward": "The angle sum of a triangle as a fixed value in the plane, from Stage 9 (S9-Ch7).",
    "forward": "Chapter 12, where a step has to be matched to the fact that supports it rather than to the figure.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d9-A",
        "description": "Chose The one change is the count of lines through the point that miss the given line; a triangle's angles may still be taken to add to two right angles, because the fifth postulate is a statement about parallel lines and not about triangles, and Proposition \\(32\\) is reached from Proposition \\(31\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — With Proposition \\(32\\) coming from Proposition \\(31\\).",
        "remediation": "The postulate is about parallels, and the angle sum is proved from it: Proposition \\(29\\) uses the fifth, and Proposition \\(32\\) takes the angle sum from \\(29\\), with \\(31\\) supplying only the construction. The stem says in so many words that the sum falls short here, so a statement that it still reaches two right angles contradicts what was given."
      },
      {
        "misconceptionId": "G9-WRONGQ:d9-C",
        "description": "Chose Every geometry in which the fifth postulate fails has triangles whose angles add to less than two right angles, because dropping the postulate always loosens the angle sum downwards, and the shortfall described here is what that loosening looks like",
        "rootCause": "Wrong Value Reported — This is the one that has to be resisted: it is true of the geometry described and false as a general rule.",
        "remediation": "On the surface of a sphere the fifth postulate also fails, and a triangle of three great-circle arcs can have three right angles, so there the sum exceeds two right angles rather than falling short."
      },
      {
        "misconceptionId": "G9-OTHER:d9-D",
        "description": "Chose There are no parallels in this geometry, because lines are only called parallel when there is exactly one of them through the given point, so with many such lines none of them is a parallel, and a triangle's angles must then add to more than two right angles",
        "rootCause": "Not Yet Grouped (Grade 9) — Parallel means, in Euclid's definition, lines in a plane that never meet however far produced, and the stem describes many lines that never meet the given one, so all of them are parallel to it; what has gone is the uniqueness.",
        "remediation": "The conclusion also runs against the stem, which states that the angle sum here falls short of two right angles."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "tier": "H",
    "question": "A class is asked to prove that the interior angles of a convex polygon with \\(n\\) sides add to \\((n − 2) × 180\\) degrees. Which of these would actually prove it?",
    "options": [
      {
        "text": "Check the smallest polygon there is, the triangle: \\((3 − 2) × 180 = 180\\), which is the angle sum of a triangle, so the rule is right at the boundary and right everywhere after it",
        "correct": false,
        "feedback": "Chose the check on the triangle. The triangle is where the rule gives its smallest answer, and polygons do not lie along a line whose two ends decide what happens between them: each number of sides needs covering by the argument, which is why the triangles are counted as \\(n − 2\\) rather than checked one \\(n\\) at a time.",
        "misconceptionId": "G9-WRONGQ:d10-A"
      },
      {
        "text": "Quote the rule from the list of results at the back of the textbook, where the angle sum of a polygon with \\(n\\) sides is printed as \\((n − 2) × 180\\) degrees, beside the \\(540\\) degrees of a pentagon and the \\(720\\) degrees of a hexagon",
        "correct": false,
        "feedback": "Chose the printed rule, with the pentagon's \\(540\\) degrees and the hexagon's \\(720\\) beside it. Those two entries are right, and the list reports results whose proofs were given elsewhere; what the class has been asked for is the argument behind the entry, and a quotation passes the question on instead of answering it.",
        "misconceptionId": "G9-WRONGOP:d10-B"
      },
      {
        "text": "Work a convex octagon through in full: cut it into \\(6\\) triangles, show that its eight angles add to \\(1080\\) degrees, and check that \\((8 − 2) × 180 = 6 × 180 = 1080\\), as the rule requires",
        "correct": false,
        "feedback": "Chose the octagon worked through in full, with \\((8 − 2) × 180 = 6 × 180 = 1080\\). Everything in it is right and all of it is about eight sides: that line settles the octagon and leaves the polygon with nine sides, or ninety, exactly where it was.",
        "misconceptionId": "G9-OTHER:d10-C"
      },
      {
        "text": "Join one vertex to every vertex that is not next to it, which cuts the polygon into \\(n − 2\\) triangles whose angles together are exactly the polygon's interior angles; each triangle gives \\(180\\) degrees, so the total is \\((n − 2) × 180\\)",
        "correct": true,
        "feedback": "Correct. From one vertex of a convex polygon, the diagonals to the \\(n − 3\\) vertices that are not its neighbours cut it into \\(n − 2\\) triangles; the angles of those triangles, gathered at each vertex, are exactly the polygon's interior angles, with none added and none left out. Each triangle supplies \\(180\\) degrees, so the sum is \\((n − 2) × 180\\) for every \\(n\\) at once."
      }
    ],
    "backward": "The fact that the three angles of a triangle add to \\(180\\) degrees, from earlier years.",
    "forward": "Used wherever a general polygon result has to be built up out of triangles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d10-A",
        "description": "Chose Check the smallest polygon there is, the triangle: \\((3 − 2) × 180 = 180\\), which is the angle sum of a triangle, so the rule is right at the boundary and right everywhere after it",
        "rootCause": "Wrong Value Reported — The triangle is where the rule gives its smallest answer, and polygons do not lie along a line whose two ends decide what happens between them: each number of sides needs covering by the argument, which is why the triangles are counted as \\(n − 2\\) rather than checked one \\(n\\) at a time.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-B",
        "description": "Chose Quote the rule from the list of results at the back of the textbook, where the angle sum of a polygon with \\(n\\) sides is printed as \\((n − 2) × 180\\) degrees, beside the \\(540\\) degrees of a pentagon and the \\(720\\) degrees of a hexagon",
        "rootCause": "Wrong Operation Substituted — With the pentagon's \\(540\\) degrees and the hexagon's \\(720\\) beside it.",
        "remediation": "Those two entries are right, and the list reports results whose proofs were given elsewhere; what the class has been asked for is the argument behind the entry, and a quotation passes the question on instead of answering it."
      },
      {
        "misconceptionId": "G9-OTHER:d10-C",
        "description": "Chose Work a convex octagon through in full: cut it into \\(6\\) triangles, show that its eight angles add to \\(1080\\) degrees, and check that \\((8 − 2) × 180 = 6 × 180 = 1080\\), as the rule requires",
        "rootCause": "Not Yet Grouped (Grade 9) — With \\((8 − 2) × 180 = 6 × 180 = 1080\\).",
        "remediation": "Everything in it is right and all of it is about eight sides: that line settles the octagon and leaves the polygon with nine sides, or ninety, exactly where it was."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "tier": "T",
    "question": "Kiran puts \\(x = 3\\) into \\(4(x + 1) = 4x + 4\\) and into \\(4(x + 1) = 5x + 1\\), finds that both come out true, and concludes that both hold for every value of \\(x\\). Which one holds for every value, and what is the solution set of the other?",
    "options": [
      {
        "text": "Kiran's first statement holds for every value of \\(x\\); his second has the single solution \\(x = 3\\), which taking \\(4x\\) from each side of \\(4x + 4 = 5x + 1\\) leaves",
        "correct": true,
        "feedback": "Correct. Kiran's first statement sets \\(4(x + 1)\\) against \\(4x + 4\\), and those are two spellings of one quantity, so it comes out true at \\(x = 3\\) and at every other number as well. His second statement makes a demand on \\(x\\) instead: \\(4x + 4 = 5x + 1\\) is met only at \\(3\\), since taking \\(4x\\) from each side leaves \\(4 = x + 1\\). What Kiran did was read a solution as a guarantee."
      },
      {
        "text": "Both of Kiran's statements hold for every value of \\(x\\), as \\(x = 3\\) shows: there \\(4(x + 1) = 16\\), and \\(4x + 4\\) and \\(5x + 1\\) both come to \\(16\\) as well",
        "correct": false,
        "feedback": "Chose Both of Kiran's statements hold for every value of \\(x\\), as \\(x = 3\\) shows: there \\(4(x + 1) = 16\\), and \\(4x + 4\\) and \\(5x + 1\\) both come to \\(16\\) as well. Each of those sums is right, and that is just the check Kiran made — but agreeing at a single value is what being a solution means, and his second statement breaks down at \\(x = 0\\), where the left side is \\(4\\) and the right side is \\(1\\).",
        "misconceptionId": "G9-OTHER:d11-B"
      },
      {
        "text": "Kiran's first statement holds for every value of \\(x\\); his second is satisfied by every number apart from \\(3\\), which is the value where its two sides agree",
        "correct": false,
        "feedback": "Chose Kiran's first statement holds for every value of \\(x\\); his second is satisfied by every number apart from \\(3\\), which is the value where its two sides agree. The first statement is judged rightly, and \\(x = 3\\) is indeed where the two sides of the second meet — but meeting is what makes a statement true, so \\(3\\) is the one number that satisfies his second statement rather than the one number that fails it.",
        "misconceptionId": "G9-WRONGQ:d11-C"
      },
      {
        "text": "Neither of Kiran's statements holds for every value of \\(x\\), since \\(4(x + 1)\\) comes to \\(4x + 1\\); his second is satisfied by \\(x = 3\\) alone, where its two sides agree",
        "correct": false,
        "feedback": "Chose Neither of Kiran's statements holds for every value of \\(x\\), since \\(4(x + 1)\\) comes to \\(4x + 1\\); his second is satisfied by \\(x = 3\\) alone, where its two sides agree. The solution \\(x = 3\\) is right and the two sides do meet there — but a \\(4\\) outside a bracket reaches both terms inside it, so \\(4(x + 1)\\) is \\(4x + 4\\); with \\(4x + 1\\) written in its place the first statement looks false, when in fact no value of \\(x\\) can upset it.",
        "misconceptionId": "G9-OTHER:d11-D"
      }
    ],
    "backward": "Multiplying out a bracket and solving for the unknown, from Chapter 6 (Ch6).",
    "forward": "The later proofs where one value satisfying an equation is not mistaken for a result that holds throughout.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d11-B",
        "description": "Chose Both of Kiran's statements hold for every value of \\(x\\), as \\(x = 3\\) shows: there \\(4(x + 1) = 16\\), and \\(4x + 4\\) and \\(5x + 1\\) both come to \\(16\\) as well",
        "rootCause": "Not Yet Grouped (Grade 9) — Each of those sums is right, and that is just the check Kiran made — but agreeing at a single value is what being a solution means, and his second statement breaks down at \\(x = 0\\), where the left side is \\(4\\) and the right side is \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGQ:d11-C",
        "description": "Chose Kiran's first statement holds for every value of \\(x\\); his second is satisfied by every number apart from \\(3\\), which is the value where its two sides agree",
        "rootCause": "Wrong Value Reported — The first statement is judged rightly, and \\(x = 3\\) is indeed where the two sides of the second meet — but meeting is what makes a statement true, so \\(3\\) is the one number that satisfies his second statement rather than the one number that fails it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:d11-D",
        "description": "Chose Neither of Kiran's statements holds for every value of \\(x\\), since \\(4(x + 1)\\) comes to \\(4x + 1\\); his second is satisfied by \\(x = 3\\) alone, where its two sides agree",
        "rootCause": "Not Yet Grouped (Grade 9) — The solution \\(x = 3\\) is right and the two sides do meet there — but a \\(4\\) outside a bracket reaches both terms inside it, so \\(4(x + 1)\\) is \\(4x + 4\\); with \\(4x + 1\\) written in its place the first statement looks false, when in fact no value of \\(x\\) can upset it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "tier": "T",
    "question": "Given: \\(x\\) is a number with \\(x\\) ≠ \\(0\\) and \\(x &lt; 4\\). A student argues that \\(x^{2} &lt; 16\\): \\((1)\\) \\(x &lt; 4\\), which is given. \\((2)\\) \\(x^{2} &lt; 4x\\), multiplying each side of line \\((1)\\) by \\(x\\). \\((3)\\) \\(4x &lt; 16\\), multiplying each side of line \\((1)\\) by \\(4\\). \\((4)\\) So \\(x^{2} &lt; 16\\), because line \\((2)\\) puts \\(x^{2}\\) below \\(4x\\) and line \\((3)\\) puts \\(4x\\) below \\(16\\). Which case does the argument leave out?",
    "options": [
      {
        "text": "\\(x = 4\\), where line \\((3)\\) reads \\(16 &lt; 16\\) and the conclusion \\(x^{2} &lt; 16\\) fails, although every line of the working has been carried out as written",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). The Given puts \\(x\\) below \\(4\\), so \\(x = 4\\) is not among the numbers the argument is about; line \\((1)\\) could not be written for it. What the argument does have to cover, and does not, lies at the other end of the range.",
        "misconceptionId": "G9-OTHER:d12-A"
      },
      {
        "text": "\\(x = 0\\), where line \\((2)\\) reads \\(0 &lt; 0\\), which is false, so the chain of line \\((4)\\) is broken at its first link",
        "correct": false,
        "feedback": "Chose \\(x = 0\\). At \\(x = 0\\) line \\((2)\\) would indeed read \\(0 &lt; 0\\), but the Given says in so many words that \\(x\\) is not \\(0\\), so that value is shut out before line \\((1)\\) is written. A value the Given forbids cannot be the case the argument has failed to meet.",
        "misconceptionId": "G9-OTHER:d12-B"
      },
      {
        "text": "\\(x\\) negative, as with \\(x = −5\\), where both parts of the Given hold, but line \\((2)\\) reads \\(25 &lt; −20\\) and \\(x^{2}\\) is not below \\(16\\), so the conclusion fails",
        "correct": true,
        "feedback": "Correct. Line \\((2)\\) multiplies an inequality by \\(x\\) without asking what sign \\(x\\) has, and the Given leaves \\(x\\) free to be negative; multiplying by a negative number turns an inequality round, so line \\((2)\\) is false for every negative \\(x\\). At \\(x = −5\\) the Given holds, as \\(−5\\) is neither \\(0\\) nor above \\(4\\), while line \\((2)\\) would read \\(25 &lt; −20\\); and the conclusion itself fails there, since \\(x^{2} = 25\\) is above \\(16\\). The proof is sound for \\(x\\) between \\(0\\) and \\(4\\) and says nothing about the rest."
      },
      {
        "text": "No case is left out: multiplying line \\((1)\\) by \\(x\\) and by \\(4\\) keeps both inequalities, so \\(x^{2} &lt; 16\\) holds for every number the Given allows, as \\(x = 3\\) gives \\(9 &lt; 16\\) and \\(x = −3\\) gives \\(9 &lt; 16\\)",
        "correct": false,
        "feedback": "Chose the claim that nothing is left out. Both of the values offered are ones the proof handles, and \\(x = −3\\) coming out right is the trap: the step at line \\((2)\\) is false there all the same, since \\(9 &lt; −12\\) is not true, and a step that fails while the conclusion survives still has to be made good. Below \\(−4\\) the conclusion goes as well.",
        "misconceptionId": "G9-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Multiplying an inequality by a positive and by a negative number, from Chapter 1 (Ch1).",
    "forward": "Later work where the sign of a multiplier has to be settled before an inequality is multiplied through by it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d12-A",
        "description": "Chose \\(x = 4\\), where line \\((3)\\) reads \\(16 &lt; 16\\) and the conclusion \\(x^{2} &lt; 16\\) fails, although every line of the working has been carried out as written",
        "rootCause": "Not Yet Grouped (Grade 9) — The Given puts \\(x\\) below \\(4\\), so \\(x = 4\\) is not among the numbers the argument is about; line \\((1)\\) could not be written for it.",
        "remediation": "What the argument does have to cover, and does not, lies at the other end of the range."
      },
      {
        "misconceptionId": "G9-OTHER:d12-B",
        "description": "Chose \\(x = 0\\), where line \\((2)\\) reads \\(0 &lt; 0\\), which is false, so the chain of line \\((4)\\) is broken at its first link",
        "rootCause": "Not Yet Grouped (Grade 9) — At \\(x = 0\\) line \\((2)\\) would indeed read \\(0 &lt; 0\\), but the Given says in so many words that \\(x\\) is not \\(0\\), so that value is shut out before line \\((1)\\) is written.",
        "remediation": "A value the Given forbids cannot be the case the argument has failed to meet."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d12-D",
        "description": "Chose No case is left out: multiplying line \\((1)\\) by \\(x\\) and by \\(4\\) keeps both inequalities, so \\(x^{2} &lt; 16\\) holds for every number the Given allows, as \\(x = 3\\) gives \\(9 &lt; 16\\) and \\(x = −3\\) gives \\(9 &lt; 16\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Both of the values offered are ones the proof handles, and \\(x = −3\\) coming out right is the trap: the step at line \\((2)\\) is false there all the same, since \\(9 &lt; −12\\) is not true, and a step that fails while the conclusion survives still has to be made good.",
        "remediation": "Below \\(−4\\) the conclusion goes as well."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "tier": "S",
    "question": "Zoya has an ordinary die with its six faces numbered \\(1\\) to \\(6\\). She claims that on her die the number on each face and the number on the face opposite it add to \\(7\\). How many cases settle her claim, and which answer is enough?",
    "options": [
      {
        "text": "Three cases, the three pairs of opposite faces, because the six faces fall into three such pairs and every face lies in one of them",
        "correct": true,
        "feedback": "Correct. The claim is about one die with six faces, and the faces come in opposite pairs, so there are three pairs to examine. Checking a pair settles the claim for both of its faces at once, and the three pairs between them account for all six faces, so three checks finish the job and nothing is left untested."
      },
      {
        "text": "Two cases, the pairs \\(2\\) and \\(5\\) and \\(3\\) and \\(4\\), because the pair \\(1\\) and \\(6\\) is at the edge of the range and adds nothing new",
        "correct": false,
        "feedback": "Chose two cases, the pairs \\(2\\) and \\(5\\) and \\(3\\) and \\(4\\), because the pair \\(1\\) and \\(6\\) is at the edge of the range and adds nothing new. The two pairs named are genuine pairs, and leaving out the pair containing \\(1\\) and \\(6\\) leaves two of the six faces unexamined. A face at the end of the numbering is not exempt; it is a case like any other.",
        "misconceptionId": "G9-SIMULT:d13-B"
      },
      {
        "text": "Infinitely many cases, because a claim that begins \"the number on each face\" is a claim about every value and cannot be settled by a list",
        "correct": false,
        "feedback": "Chose infinitely many cases, because a claim that begins \"the number on each face\" is a claim about every value and cannot be settled by a list. \"Each face\" ranges over six faces, not over all the numbers there are. When the thing being claimed about is a finite collection, working through it is a complete settlement.",
        "misconceptionId": "G9-OTHER:d13-C"
      },
      {
        "text": "No number of cases can settle it, because checking faces shows only what this die does and not what the claim asserts",
        "correct": false,
        "feedback": "Chose no number of cases can settle it, because checking faces shows only what this die does and not what the claim asserts. The claim is about this die, so what this die does is exactly what is in question. A claim about dice in general would need an argument; this one is finished by examining the faces.",
        "misconceptionId": "G9-INCOMPLETE:d13-D"
      }
    ],
    "backward": "Listing the outcomes on a die, from Stage 9 (S9-Ch12).",
    "forward": "The later work where a claim over a finite set is settled by covering the set, and the size of that set has to be worked out first.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d13-B",
        "description": "Chose Two cases, the pairs \\(2\\) and \\(5\\) and \\(3\\) and \\(4\\), because the pair \\(1\\) and \\(6\\) is at the edge of the range and adds nothing new",
        "rootCause": "Simultaneous Equations Substitution Error — The pairs \\(2\\) and \\(5\\) and \\(3\\) and \\(4\\), because the pair \\(1\\) and \\(6\\) is at the edge of the range and adds nothing new.",
        "remediation": "The two pairs named are genuine pairs, and leaving out the pair containing \\(1\\) and \\(6\\) leaves two of the six faces unexamined. A face at the end of the numbering is not exempt; it is a case like any other."
      },
      {
        "misconceptionId": "G9-OTHER:d13-C",
        "description": "Chose Infinitely many cases, because a claim that begins \"the number on each face\" is a claim about every value and cannot be settled by a list",
        "rootCause": "Not Yet Grouped (Grade 9) — Because a claim that begins \"the number on each face\" is a claim about every value and cannot be settled by a list.",
        "remediation": "\"Each face\" ranges over six faces, not over all the numbers there are. When the thing being claimed about is a finite collection, working through it is a complete settlement."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d13-D",
        "description": "Chose No number of cases can settle it, because checking faces shows only what this die does and not what the claim asserts",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because checking faces shows only what this die does and not what the claim asserts.",
        "remediation": "The claim is about this die, so what this die does is exactly what is in question. A claim about dice in general would need an argument; this one is finished by examining the faces."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "tier": "C",
    "question": "A proof has been given that doubling both the length \\(p\\) and the width \\(q\\) of a rectangle makes its area four times as large: the new area is \\((2p) × (2q) = 4pq\\), and the old area was \\(pq\\). Which generalisation of that result does the same proof support?",
    "options": [
      {
        "text": "For every straight line segment as well as every rectangle, doubling the length and doubling the width makes the area four times as large, as a \\(5\\) cm segment doubled to \\(10\\) cm beside a \\(5\\) cm by \\(3\\) cm rectangle shows",
        "correct": false,
        "feedback": "Chose the widening to line segments, with a \\(5\\) cm segment doubled to \\(10\\) cm. The segment has a length and no width, and no area for the doubling to act on, so the claim says nothing about it while the \\(5\\) cm by \\(3\\) cm rectangle beside it is a case the original already covered; widening a domain means adding objects the claim could be true or false of.",
        "misconceptionId": "G9-AREA:d14-A"
      },
      {
        "text": "For every rectangle, doubling the length and doubling the width makes the perimeter four times as large, because both sides have been doubled, as a \\(3\\) cm by \\(4\\) cm rectangle doubled to \\(6\\) cm by \\(8\\) cm shows",
        "correct": false,
        "feedback": "Chose the version about perimeter, with \\(3\\) cm by \\(4\\) cm doubled to \\(6\\) cm by \\(8\\) cm. That doubling is the right one, and the claim swaps the quantity being claimed about rather than widening who the claim covers: the perimeter \\(2(p + q)\\) becomes \\(2(2p + 2q)\\), twice as large and not four times, so the \\(14\\) cm of the first rectangle becomes \\(28\\) cm and not \\(56\\) cm.",
        "misconceptionId": "G9-WRONGQ:d14-B"
      },
      {
        "text": "For every rectangle, multiplying the length and the width both by the same whole number \\(k\\) makes the area \\(k^{2}\\) times as large, because \\((kp) × (kq) = k^{2}pq\\) whatever \\(p\\), \\(q\\) and \\(k\\) stand for",
        "correct": true,
        "feedback": "Correct. The proof is one line of algebra: the new area is \\((2p) × (2q) = 4pq\\). Replace each \\(2\\) by the same \\(k\\) and the line still runs, giving \\((kp) × (kq) = k^{2}pq\\), because rearranging a product holds for any \\(k\\); so the result widens from doubling to multiplying by any whole number. At \\(k = 3\\) a \\(5\\) by \\(4\\) rectangle becomes \\(15\\) by \\(12\\), and \\(180 = 9 × 20\\)."
      },
      {
        "text": "For every rectangle, doubling both the length and the width multiplies the area by \\(4\\), as \\(5\\) cm by \\(4\\) cm with area \\(20\\) cm² becomes \\(10\\) cm by \\(8\\) cm with area \\(80\\) cm²",
        "correct": false,
        "feedback": "Chose the proved result restated, with \\(5\\) cm by \\(4\\) cm going to \\(10\\) cm by \\(8\\) cm. The areas are right, \\(20\\) cm² becoming \\(80\\) cm², and the claim is word for word the result already proved, with doubling in both places. A generalisation has to reach cases the original did not, and this reaches precisely the same ones.",
        "misconceptionId": "G9-OTHER:d14-D"
      }
    ],
    "backward": "Rearranging a product of factors, as in multiplying \\(kp\\) by \\(kq\\), from Chapter 2 (Ch2).",
    "forward": "Used wherever a result proved for one multiplier has to be extended to any multiplier.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d14-A",
        "description": "Chose For every straight line segment as well as every rectangle, doubling the length and doubling the width makes the area four times as large, as a \\(5\\) cm segment doubled to \\(10\\) cm beside a \\(5\\) cm by \\(3\\) cm rectangle shows",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — With a \\(5\\) cm segment doubled to \\(10\\) cm.",
        "remediation": "The segment has a length and no width, and no area for the doubling to act on, so the claim says nothing about it while the \\(5\\) cm by \\(3\\) cm rectangle beside it is a case the original already covered; widening a domain means adding objects the claim could be true or false of."
      },
      {
        "misconceptionId": "G9-WRONGQ:d14-B",
        "description": "Chose For every rectangle, doubling the length and doubling the width makes the perimeter four times as large, because both sides have been doubled, as a \\(3\\) cm by \\(4\\) cm rectangle doubled to \\(6\\) cm by \\(8\\) cm shows",
        "rootCause": "Wrong Value Reported — With \\(3\\) cm by \\(4\\) cm doubled to \\(6\\) cm by \\(8\\) cm.",
        "remediation": "That doubling is the right one, and the claim swaps the quantity being claimed about rather than widening who the claim covers: the perimeter \\(2(p + q)\\) becomes \\(2(2p + 2q)\\), twice as large and not four times, so the \\(14\\) cm of the first rectangle becomes \\(28\\) cm and not \\(56\\) cm."
      },
      {
        "misconceptionId": "G9-OTHER:d14-D",
        "description": "Chose For every rectangle, doubling both the length and the width multiplies the area by \\(4\\), as \\(5\\) cm by \\(4\\) cm with area \\(20\\) cm² becomes \\(10\\) cm by \\(8\\) cm with area \\(80\\) cm²",
        "rootCause": "Not Yet Grouped (Grade 9) — With \\(5\\) cm by \\(4\\) cm going to \\(10\\) cm by \\(8\\) cm.",
        "remediation": "The areas are right, \\(20\\) cm² becoming \\(80\\) cm², and the claim is word for word the result already proved, with doubling in both places. A generalisation has to reach cases the original did not, and this reaches precisely the same ones."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "tier": "C",
    "question": "A triangle has two equal angles. Does it follow that two of its angles total \\(180\\)°? Say whether that is always true, sometimes true or false, and what settles it.",
    "options": [
      {
        "text": "Sometimes true: a triangle with two angles of \\(90\\)° has \\(90\\)° and \\(90\\)°, a pair totalling \\(180\\)°, while the triangle with angles \\(80\\)°, \\(50\\)° and \\(50\\)° has only \\(130\\)° and \\(100\\)° to offer",
        "correct": false,
        "feedback": "Chose Sometimes true: a triangle with two angles of \\(90\\)° has \\(90\\)° and \\(90\\)°, a pair totalling \\(180\\)°, while the triangle with angles \\(80\\)°, \\(50\\)° and \\(50\\)° has only \\(130\\)° and \\(100\\)° to offer. That second triangle is read correctly, since its pairs really are \\(130\\)° and \\(100\\)° — but no triangle has two right angles, because those two alone use up the whole \\(180\\)° and leave nothing for the third, so the working case is a figure that does not exist.",
        "misconceptionId": "G9-SIMULT:d15-A"
      },
      {
        "text": "False: with the two equal angles \\(x\\) each, the third is \\(180\\)° − \\(2x\\), so the only pair totals are \\(2x\\) and \\(180\\)° − \\(x\\); the first is \\(180\\)° only when \\(x\\) is \\(90\\)°, the second only when \\(x\\) is \\(0\\)°",
        "correct": true,
        "feedback": "Correct. Call the two equal angles \\(x\\) each, so the third is \\(180\\)° − \\(2x\\). Two pairs can be made and no more: the two equal angles, totalling \\(2x\\), and one of them with the third, totalling \\(180\\)° − \\(x\\). The first reaches \\(180\\)° only when \\(x\\) is \\(90\\)°, which leaves nothing for the third angle, and the second only when \\(x\\) is \\(0\\)°; a triangle allows neither, so the claim fails for every triangle with two equal angles."
      },
      {
        "text": "Always true: the triangle with angles \\(90\\)°, \\(45\\)° and \\(45\\)° has two equal angles, and its right angle counted twice totals \\(180\\)°, so every triangle with two equal angles has such a pair of angles",
        "correct": false,
        "feedback": "Chose Always true: the triangle with angles \\(90\\)°, \\(45\\)° and \\(45\\)° has two equal angles, and its right angle counted twice totals \\(180\\)°, so every triangle with two equal angles has such a pair of angles. That triangle is real and it is the one most readers picture first — but a pair means two of the three angles, and the single right angle may be counted once only; the pairs it offers are \\(135\\)° and \\(90\\)°.",
        "misconceptionId": "G9-SIMULT:d15-C"
      },
      {
        "text": "False: the triangle with angles \\(100\\)°, \\(40\\)° and \\(40\\)° has two equal angles, and the only totals its pairs give are \\(140\\)° and \\(80\\)°, so this triangle has no pair of angles reaching \\(180\\)°",
        "correct": false,
        "feedback": "Chose False: the triangle with angles \\(100\\)°, \\(40\\)° and \\(40\\)° has two equal angles, and the only totals its pairs give are \\(140\\)° and \\(80\\)°, so this triangle has no pair of angles reaching \\(180\\)°. That triangle is in the class the claim speaks about, since \\(100\\)° + \\(40\\)° + \\(40\\)° = \\(180\\)° and two of its angles are equal, and its pair totals really are \\(140\\)° and \\(80\\)°, so the verdict reached from it is the right one. The trouble is how far one triangle carries: a single figure where no pair reaches \\(180\\)° rules out 'always true' and leaves 'sometimes true' untouched, and only a reason that covers every such triangle at once puts the claim down for good.",
        "misconceptionId": "G9-SIMULT:d15-D"
      }
    ],
    "backward": "The three angles of a triangle total \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "The angle reasoning of Chapter 12 (Ch12), where the two angles a step adds have to be named in the figure first.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d15-A",
        "description": "Chose Sometimes true: a triangle with two angles of \\(90\\)° has \\(90\\)° and \\(90\\)°, a pair totalling \\(180\\)°, while the triangle with angles \\(80\\)°, \\(50\\)° and \\(50\\)° has only \\(130\\)° and \\(100\\)° to offer",
        "rootCause": "Simultaneous Equations Substitution Error — That second triangle is read correctly, since its pairs really are \\(130\\)° and \\(100\\)° — but no triangle has two right angles, because those two alone use up the whole \\(180\\)° and leave nothing for the third, so the working case is a figure that does not exist.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-C",
        "description": "Chose Always true: the triangle with angles \\(90\\)°, \\(45\\)° and \\(45\\)° has two equal angles, and its right angle counted twice totals \\(180\\)°, so every triangle with two equal angles has such a pair of angles",
        "rootCause": "Simultaneous Equations Substitution Error — That triangle is real and it is the one most readers picture first — but a pair means two of the three angles, and the single right angle may be counted once only; the pairs it offers are \\(135\\)° and \\(90\\)°.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-D",
        "description": "Chose False: the triangle with angles \\(100\\)°, \\(40\\)° and \\(40\\)° has two equal angles, and the only totals its pairs give are \\(140\\)° and \\(80\\)°, so this triangle has no pair of angles reaching \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — That triangle is in the class the claim speaks about, since \\(100\\)° + \\(40\\)° + \\(40\\)° = \\(180\\)° and two of its angles are equal, and its pair totals really are \\(140\\)° and \\(80\\)°, so the verdict reached from it is the right one.",
        "remediation": "The trouble is how far one triangle carries: a single figure where no pair reaches \\(180\\)° rules out 'always true' and leaves 'sometimes true' untouched, and only a reason that covers every such triangle at once puts the claim down for good."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "tier": "C",
    "question": "ABCD is a square of side \\(10\\) cm. M is the midpoint of AB, N is the midpoint of DC, and MN is drawn. In the student's drawing the two parts AMND and MBCN look the same size. The student writes: \"The figure shows that the two parts have equal areas, so a line through the centre of a square always cuts it into two parts of equal area.\" What has the argument actually established?",
    "options": [
      {
        "text": "The general claim, since the two parts of the \\(10\\) cm square are drawn the same size, each \\(5\\) cm by \\(10\\) cm with an area of \\(50\\) cm², half of the square's \\(100\\) cm², and a drawing to scale settles every such line",
        "correct": false,
        "feedback": "Chose the general claim. A drawing to scale shows what one case looks like, and looking equal is not being equal — two parts can differ by a square millimetre and look identical; worse, the claim is about every line through the centre, and no single drawing can show every one of them.",
        "misconceptionId": "G9-RATIO:d16-A"
      },
      {
        "text": "Nothing, because naming M and N as midpoints leans on the drawing, and a step read off a drawing establishes nothing, so the \\(5\\) cm halves and the areas of \\(50\\) cm² rest on the picture rather than on the words",
        "correct": false,
        "feedback": "Chose the objection to the midpoints. The midpoints are not read off the picture — the words say that M and N are midpoints, which is how AM = MB is known; the step that does lean on the picture is the jump from this one line to every line through the centre.",
        "misconceptionId": "G9-OTHER:d16-B"
      },
      {
        "text": "Nothing whatever, because a figure may never appear in a proof, so neither the \\(10\\) cm side nor the \\(5\\) cm halves of AB and DC nor the two areas of \\(50\\) cm² count for anything at all here",
        "correct": false,
        "feedback": "Chose that nothing whatever is established. A figure is not forbidden: it may carry the labels and show the arrangement, and here the stated midpoints do yield two equal rectangles, with the \\(5\\) cm halves coming from the words and not from the picture. What a figure may not do is stand in place of a reason.",
        "misconceptionId": "G9-OTHER:d16-C"
      },
      {
        "text": "Only the one case, and not from the drawing: AM = MB = \\(5\\) cm is stated, so the two parts are rectangles \\(5\\) cm by \\(10\\) cm with areas of \\(50\\) cm² each, and a single case cannot establish a claim about every line through the centre",
        "correct": true,
        "feedback": "Correct. What the words give is M and N as midpoints of two opposite sides, so AM = MB = \\(5\\) cm, and the two parts are rectangles \\(5\\) cm by \\(10\\) cm with areas of \\(50\\) cm² each. That settles this one line, and it settles it from the stated lengths rather than from the look of the drawing. The claim about every line through the centre is a different statement, and one case is no argument for it."
      }
    ],
    "backward": "The area of a rectangle from its two sides, from Stage 9 (S9-Ch7).",
    "forward": "Circle proofs, where what the diagram suggests and what the reasons establish have to be kept apart.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d16-A",
        "description": "Chose The general claim, since the two parts of the \\(10\\) cm square are drawn the same size, each \\(5\\) cm by \\(10\\) cm with an area of \\(50\\) cm², half of the square's \\(100\\) cm², and a drawing to scale settles every such line",
        "rootCause": "Ratio Parts or Order Mixed Up — A drawing to scale shows what one case looks like, and looking equal is not being equal — two parts can differ by a square millimetre and look identical; worse, the claim is about every line through the centre, and no single drawing can show every one of them.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OTHER:d16-B",
        "description": "Chose Nothing, because naming M and N as midpoints leans on the drawing, and a step read off a drawing establishes nothing, so the \\(5\\) cm halves and the areas of \\(50\\) cm² rest on the picture rather than on the words",
        "rootCause": "Not Yet Grouped (Grade 9) — The midpoints are not read off the picture — the words say that M and N are midpoints, which is how AM = MB is known; the step that does lean on the picture is the jump from this one line to every line through the centre.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d16-C",
        "description": "Chose Nothing whatever, because a figure may never appear in a proof, so neither the \\(10\\) cm side nor the \\(5\\) cm halves of AB and DC nor the two areas of \\(50\\) cm² count for anything at all here",
        "rootCause": "Not Yet Grouped (Grade 9) — A figure is not forbidden: it may carry the labels and show the arrangement, and here the stated midpoints do yield two equal rectangles, with the \\(5\\) cm halves coming from the words and not from the picture.",
        "remediation": "What a figure may not do is stand in place of a reason."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "tier": "H",
    "question": "The numbers \\(1\\), \\(121\\), \\(12\\,321\\) and \\(1\\,234\\,321\\) are the squares of \\(1\\), \\(11\\), \\(111\\) and \\(1111\\): the digits run up to \\(n\\) and back down again. Pranav claims that for every positive integer \\(n\\), writing the digits up from \\(1\\) to \\(n\\) and back down to \\(1\\) gives the square of the number made of \\(n\\) ones. Where does his claim first fail?",
    "options": [
      {
        "text": "\\(n = 3\\), because \\(111 = 3 × 37\\) and \\(12\\,321 = 3 × 4107\\), so neither the number made of three ones nor the value the pattern writes is a prime",
        "correct": false,
        "feedback": "Chose \\(n = 3\\), because \\(111 = 3 × 37\\) and \\(12\\,321 = 3 × 4107\\), so neither the number made of three ones nor the value the pattern writes is a prime. Both factorisations are right, since \\(3 × 37\\) is \\(111\\) and \\(3 × 4107\\) is \\(12\\,321\\) — and both settle a property the claim never mentions: what is claimed is that the value is a square, and \\(12\\,321\\) is \\(111\\) multiplied by itself, so \\(n = 3\\) is a case the claim survives rather than the first one it fails.",
        "misconceptionId": "G9-WRONGQ:d17-A"
      },
      {
        "text": "\\(n = 5\\), because \\(123\\,454\\,321\\) is not a square number: \\(11\\,111\\) multiplied by itself comes to \\(123\\,444\\,321\\), so the written number and the square are different",
        "correct": false,
        "feedback": "Chose \\(n = 5\\), because \\(123\\,454\\,321\\) is not a square number: \\(11\\,111\\) multiplied by itself comes to \\(123\\,444\\,321\\), so the written number and the square are different. \\(11\\,111\\) multiplied by itself is \\(123\\,454\\,321\\) and not \\(123\\,444\\,321\\): the middle digit of such a square counts how many columns of ones lie on top of one another, which is five when there are five ones, and writing four in that place is what gives the smaller number. So \\(123\\,454\\,321\\) is a square after all, and a value has to be shown not to be a square before it can be called a failure.",
        "misconceptionId": "G9-FRACTION:d17-B"
      },
      {
        "text": "\\(n = 10\\), because the pattern would need a \\(10\\) in the middle and no single place can hold it, and \\(1\\,111\\,111\\,111\\) multiplied by itself is \\(1\\,234\\,567\\,900\\,987\\,654\\,321\\), not \\(12\\,345\\,678\\,910\\,987\\,654\\,321\\)",
        "correct": true,
        "feedback": "Correct. Up to \\(n = 9\\) the pattern holds: \\(11\\,111\\) multiplied by itself is \\(123\\,454\\,321\\), and \\(111\\,111\\,111\\) multiplied by itself is \\(12\\,345\\,678\\,987\\,654\\,321\\), where the digits climb to \\(9\\) and fall back. At \\(n = 10\\) the middle of the written number would have to be the digit \\(10\\), and a single place holds one digit only, so the written number \\(12\\,345\\,678\\,910\\,987\\,654\\,321\\) is not of that shape; and \\(1\\,111\\,111\\,111\\) multiplied by itself is \\(1\\,234\\,567\\,900\\,987\\,654\\,321\\), which is a different number. So \\(n = 10\\) is the first failure."
      },
      {
        "text": "\\(n = 0\\), because there is no number made of no ones, so the pattern has no case to start from, and the \\(1\\) at \\(n = 1\\) is the second case rather than the first",
        "correct": false,
        "feedback": "Chose \\(n = 0\\), because there is no number made of no ones, so the pattern has no case to start from, and the \\(1\\) at \\(n = 1\\) is the second case rather than the first. There is no number made of no ones, so that much holds — but the claim is made for every positive integer \\(n\\), so \\(n = 0\\) lies outside the range it covers and cannot be where it first fails. Counting from \\(0\\) is what makes \\(n = 1\\) look like the second case; \\(n = 1\\) is the first case the claim speaks about, and there the pattern gives \\(1\\), which is \\(1\\) multiplied by itself.",
        "misconceptionId": "G9-WRONGQ:d17-D"
      }
    ],
    "backward": "Continuing a pattern and testing whether the next case fits the rule, from Chapter 7 (Ch7).",
    "forward": "The later work where a pattern that holds for the cases that can be written down has to be examined at the point where its form changes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d17-A",
        "description": "Chose \\(n = 3\\), because \\(111 = 3 × 37\\) and \\(12\\,321 = 3 × 4107\\), so neither the number made of three ones nor the value the pattern writes is a prime",
        "rootCause": "Wrong Value Reported — Both factorisations are right, since \\(3 × 37\\) is \\(111\\) and \\(3 × 4107\\) is \\(12\\,321\\) — and both settle a property the claim never mentions: what is claimed is that the value is a square, and \\(12\\,321\\) is \\(111\\) multiplied by itself, so \\(n = 3\\) is a case the claim survives rather than the first one it fails.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-FRACTION:d17-B",
        "description": "Chose \\(n = 5\\), because \\(123\\,454\\,321\\) is not a square number: \\(11\\,111\\) multiplied by itself comes to \\(123\\,444\\,321\\), so the written number and the square are different",
        "rootCause": "Fraction Rule Misapplied (Denominators) — \\(11\\,111\\) multiplied by itself is \\(123\\,454\\,321\\) and not \\(123\\,444\\,321\\): the middle digit of such a square counts how many columns of ones lie on top of one another, which is five when there are five ones, and writing four in that place is what gives the smaller number.",
        "remediation": "So \\(123\\,454\\,321\\) is a square after all, and a value has to be shown not to be a square before it can be called a failure."
      },
      {
        "misconceptionId": "G9-WRONGQ:d17-D",
        "description": "Chose \\(n = 0\\), because there is no number made of no ones, so the pattern has no case to start from, and the \\(1\\) at \\(n = 1\\) is the second case rather than the first",
        "rootCause": "Wrong Value Reported — There is no number made of no ones, so that much holds — but the claim is made for every positive integer \\(n\\), so \\(n = 0\\) lies outside the range it covers and cannot be where it first fails.",
        "remediation": "Counting from \\(0\\) is what makes \\(n = 1\\) look like the second case; \\(n = 1\\) is the first case the claim speaks about, and there the pattern gives \\(1\\), which is \\(1\\) multiplied by itself."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "tier": "H",
    "question": "Given: a square of side \\(10\\) cm has a square of side s cm cut away from one corner, leaving an L-shaped piece. A student argues: \\((1)\\) The L can be cut into a rectangle \\(10\\) cm by \\((10 − s)\\) cm and a rectangle s cm by \\((10 − s)\\) cm. \\((2)\\) Their areas add to \\(10(10 − s) + s(10 − s) = (10 − s)(10 + s) = 100 − s^{2}\\), so the L has area \\(100 − s^{2}\\) cm². \\((3)\\) At \\(s = 3\\), \\(4\\) and \\(5\\) that gives \\(91\\), \\(84\\) and \\(75\\) cm², all whole numbers, so the L's area is a whole number for every s. \\((4)\\) The L's area is therefore \\(100 − s^{2}\\) cm², and it is a whole number. How should steps \\((1)\\), \\((2)\\) and \\((3)\\) be labelled?",
    "options": [
      {
        "text": "\\((1)\\) deductive, because the two rectangles follow from where the corner was cut; \\((2)\\) deductive, because the areas are added and factorised with s standing for any side; \\((3)\\) inductive, because three whole-number areas are taken as a sign that every s gives one",
        "correct": true,
        "feedback": "Correct. Step 1 follows from the figure: taking an s by s corner out of a \\(10\\) by \\(10\\) square leaves exactly those two rectangles. Step 2 adds their areas and factorises with s standing for any side, so it establishes \\(100 − s^{2}\\) for all of them at once. Step 3 does something different in kind: it reads a new claim off three cases, and that claim is false, since \\(s = 2.5\\) gives \\(93.75\\) cm². A line can be inductive even when the lines above it were proofs."
      },
      {
        "text": "\\((1)\\) inductive; \\((2)\\) inductive; \\((3)\\) inductive — the deductive part is step \\(4\\), where the area is given as \\(100 − s^{2}\\), and steps \\(1\\), \\(2\\) and \\(3\\) are the work leading to it, from the two rectangles of step \\(1\\) to the areas \\(91\\), \\(84\\) and \\(75\\) at \\(s = 3\\), \\(4\\) and \\(5\\)",
        "correct": false,
        "feedback": "Chose step \\(4\\) as the deductive part, with \\(91\\), \\(84\\) and \\(75\\) counted as the work leading to it. Step 4 repeats what steps \\(2\\) and \\(3\\) arrived at, so the work was finished before it; and the second half of what it repeats is step \\(3\\)'s claim, which three whole-number areas do not establish.",
        "misconceptionId": "G9-COUNT:d18-B"
      },
      {
        "text": "\\((1)\\) inductive; \\((2)\\) inductive; \\((3)\\) deductive — the given, that a square of side s is cut from the corner, is itself the deduction here, since steps \\(1\\) to \\(3\\) all follow from it, and step \\(3\\) is where \\(91\\), \\(84\\) and \\(75\\) are worked out",
        "correct": false,
        "feedback": "Chose the given as a deduction, with step \\(3\\)'s \\(91\\), \\(84\\) and \\(75\\) called deductive. A given is the starting point handed to the argument, with nothing above it to follow from; and steps \\(1\\) and \\(2\\) are the two lines where nothing at all is read off cases, so calling them inductive turns the argument's shape back to front.",
        "misconceptionId": "G9-OTHER:d18-C"
      },
      {
        "text": "\\((1)\\) deductive, because the two rectangles follow from where the corner was cut; \\((2)\\) inductive, because the factorising is tested at \\(s = 3\\), \\(4\\) and \\(5\\) in step \\(3\\); \\((3)\\) deductive, because \\(91\\), \\(84\\) and \\(75\\) are worked out from the rule \\(100 − s^{2}\\) in step \\(2\\)",
        "correct": false,
        "feedback": "Chose the labels on steps \\(2\\) and \\(3\\) the other way round, with \\(91\\), \\(84\\) and \\(75\\) credited to step \\(3\\)'s arithmetic. Step 2 is where s is kept general and the algebra is done, so nothing in it depends on \\(s = 3\\), \\(4\\) and \\(5\\); step \\(3\\) puts those numbers in and then claims something about every s, which is the leap this argument makes.",
        "misconceptionId": "G9-ARITH:d18-D"
      }
    ],
    "backward": "Taking the common factor \\(10 − s\\) out of a sum of two products, from Chapter 2 (Ch2).",
    "forward": "Used wherever a sound proof is followed by a claim the proof does not carry.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d18-B",
        "description": "Chose \\((1)\\) inductive; \\((2)\\) inductive; \\((3)\\) inductive — the deductive part is step \\(4\\), where the area is given as \\(100 − s^{2}\\), and steps \\(1\\), \\(2\\) and \\(3\\) are the work leading to it, from the two rectangles of step \\(1\\) to the areas \\(91\\), \\(84\\) and \\(75\\) at \\(s = 3\\), \\(4\\) and \\(5\\)",
        "rootCause": "Counting Off-By-One — With \\(91\\), \\(84\\) and \\(75\\) counted as the work leading to it.",
        "remediation": "Step 4 repeats what steps \\(2\\) and \\(3\\) arrived at, so the work was finished before it; and the second half of what it repeats is step \\(3\\)'s claim, which three whole-number areas do not establish."
      },
      {
        "misconceptionId": "G9-OTHER:d18-C",
        "description": "Chose \\((1)\\) inductive; \\((2)\\) inductive; \\((3)\\) deductive — the given, that a square of side s is cut from the corner, is itself the deduction here, since steps \\(1\\) to \\(3\\) all follow from it, and step \\(3\\) is where \\(91\\), \\(84\\) and \\(75\\) are worked out",
        "rootCause": "Not Yet Grouped (Grade 9) — With step \\(3\\)'s \\(91\\), \\(84\\) and \\(75\\) called deductive.",
        "remediation": "A given is the starting point handed to the argument, with nothing above it to follow from; and steps \\(1\\) and \\(2\\) are the two lines where nothing at all is read off cases, so calling them inductive turns the argument's shape back to front."
      },
      {
        "misconceptionId": "G9-ARITH:d18-D",
        "description": "Chose \\((1)\\) deductive, because the two rectangles follow from where the corner was cut; \\((2)\\) inductive, because the factorising is tested at \\(s = 3\\), \\(4\\) and \\(5\\) in step \\(3\\); \\((3)\\) deductive, because \\(91\\), \\(84\\) and \\(75\\) are worked out from the rule \\(100 − s^{2}\\) in step \\(2\\)",
        "rootCause": "Computation Error — With \\(91\\), \\(84\\) and \\(75\\) credited to step \\(3\\)'s arithmetic.",
        "remediation": "Step 2 is where s is kept general and the algebra is done, so nothing in it depends on \\(s = 3\\), \\(4\\) and \\(5\\); step \\(3\\) puts those numbers in and then claims something about every s, which is the leap this argument makes."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "tier": "T",
    "question": "Given: if a quadrilateral has two pairs of parallel sides, then it has two angles that are equal. Which statement carries exactly the same information as the one given?",
    "options": [
      {
        "text": "If a quadrilateral does not have two pairs of parallel sides, then it has two angles that are equal — the quadrilateral with angles \\(110\\)°, \\(70\\)°, \\(70\\)° and \\(110\\)° taken in order has one pair of parallel sides and two angles equal",
        "correct": false,
        "feedback": "Chose If a quadrilateral does not have two pairs of parallel sides, then it has two angles that are equal — the quadrilateral with angles \\(110\\)°, \\(70\\)°, \\(70\\)° and \\(110\\)° taken in order has one pair of parallel sides and two angles equal. That figure is described rightly: \\(110\\)° + \\(70\\)° = \\(180\\)° gives it one pair of parallel sides, and its angles do repeat. But only the front half of the given statement has been negated, and the quadrilateral with angles \\(40\\)°, \\(60\\)°, \\(110\\)° and \\(150\\)° has no parallel sides and no two angles equal, so this sentence is false while the given one is true.",
        "misconceptionId": "G9-SIMULT:d19-A"
      },
      {
        "text": "If a quadrilateral has no two angles equal, then it does not have two pairs of parallel sides — the quadrilateral with angles \\(40\\)°, \\(60\\)°, \\(110\\)° and \\(150\\)° taken in order has no two angles equal and no pair of parallel sides",
        "correct": true,
        "feedback": "Correct. The given statement runs 'two pairs of parallel sides, so two equal angles'; swapping the halves and negating each gives 'no two equal angles, so not two pairs of parallel sides', and that is the one rearrangement that keeps what a conditional says, since any case escaping it would be a quadrilateral with two pairs of parallel sides and no two angles equal — exactly what the given statement forbids. The quadrilateral with angles \\(40\\)°, \\(60\\)°, \\(110\\)° and \\(150\\)° taken in order fits it, because no two of those angles are equal and no two angles next to each other total \\(180\\)°."
      },
      {
        "text": "Some quadrilateral with two pairs of parallel sides has no two angles equal — the quadrilateral with angles \\(40\\)°, \\(60\\)°, \\(110\\)° and \\(150\\)° taken in order has no two angles equal",
        "correct": false,
        "feedback": "Chose Some quadrilateral with two pairs of parallel sides has no two angles equal — the quadrilateral with angles \\(40\\)°, \\(60\\)°, \\(110\\)° and \\(150\\)° taken in order has no two angles equal. Those four angles total \\(360\\)° and no two of them are equal, so the figure exists — but no two angles next to each other total \\(180\\)°, so it has no pair of parallel sides at all and is not an example of what the sentence describes; and a sentence of this shape contradicts the given statement rather than repeating it.",
        "misconceptionId": "G9-WRONGQ:d19-C"
      },
      {
        "text": "If a quadrilateral has two pairs of parallel sides, then it has two angles that total \\(180\\)° — in the quadrilateral with angles \\(120\\)°, \\(60\\)°, \\(120\\)° and \\(60\\)° taken in order, \\(120\\)° + \\(60\\)° = \\(180\\)°",
        "correct": false,
        "feedback": "Chose If a quadrilateral has two pairs of parallel sides, then it has two angles that total \\(180\\)° — in the quadrilateral with angles \\(120\\)°, \\(60\\)°, \\(120\\)° and \\(60\\)° taken in order, \\(120\\)° + \\(60\\)° = \\(180\\)°. The figure checks out and the sentence is true, since angles between a pair of parallel sides total \\(180\\)° — but it says less than the given statement: it reports a pair totalling \\(180\\)°, which the parallel sides force, while saying nothing about two angles being equal, so it could hold where the given statement failed.",
        "misconceptionId": "G9-SIMULT:d19-D"
      }
    ],
    "backward": "Co-interior angles between a pair of parallel sides total \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "The parallelogram and trapezium proofs of Chapter 14 (Ch14), where a statement is replaced by its contrapositive to make the proof run.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d19-A",
        "description": "Chose If a quadrilateral does not have two pairs of parallel sides, then it has two angles that are equal — the quadrilateral with angles \\(110\\)°, \\(70\\)°, \\(70\\)° and \\(110\\)° taken in order has one pair of parallel sides and two angles equal",
        "rootCause": "Simultaneous Equations Substitution Error — That figure is described rightly: \\(110\\)° + \\(70\\)° = \\(180\\)° gives it one pair of parallel sides, and its angles do repeat.",
        "remediation": "But only the front half of the given statement has been negated, and the quadrilateral with angles \\(40\\)°, \\(60\\)°, \\(110\\)° and \\(150\\)° has no parallel sides and no two angles equal, so this sentence is false while the given one is true."
      },
      {
        "misconceptionId": "G9-WRONGQ:d19-C",
        "description": "Chose Some quadrilateral with two pairs of parallel sides has no two angles equal — the quadrilateral with angles \\(40\\)°, \\(60\\)°, \\(110\\)° and \\(150\\)° taken in order has no two angles equal",
        "rootCause": "Wrong Value Reported — Those four angles total \\(360\\)° and no two of them are equal, so the figure exists — but no two angles next to each other total \\(180\\)°, so it has no pair of parallel sides at all and is not an example of what the sentence describes; and a sentence of this shape contradicts the given statement rather than repeating it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-SIMULT:d19-D",
        "description": "Chose If a quadrilateral has two pairs of parallel sides, then it has two angles that total \\(180\\)° — in the quadrilateral with angles \\(120\\)°, \\(60\\)°, \\(120\\)° and \\(60\\)° taken in order, \\(120\\)° + \\(60\\)° = \\(180\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — The figure checks out and the sentence is true, since angles between a pair of parallel sides total \\(180\\)° — but it says less than the given statement: it reports a pair totalling \\(180\\)°, which the parallel sides force, while saying nothing about two angles being equal, so it could hold where the given statement failed.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "tier": "H",
    "question": "Given: \\(n\\) is a whole number, and \\(n^{3} − n\\) is the number to be shown to be a multiple of \\(6\\). These five lines of the proof are printed out of order: \\((1)\\) So the product \\(n(n − 1)(n + 1)\\) has both \\(2\\) and \\(3\\) among its factors. \\((2)\\) So \\(n^{3} − n\\) is a multiple of \\(6\\), because \\(n^{3} − n\\) is that product and a number with both \\(2\\) and \\(3\\) among its factors is a multiple of \\(6\\). \\((3)\\) \\(n^{3} − n = n(n^{2} − 1)\\), taking out the common factor \\(n\\). \\((4)\\) These three factors are consecutive whole numbers, so one of them is even and one of them is a multiple of \\(3\\). \\((5)\\) \\(n(n^{2} − 1) = n(n − 1)(n + 1)\\), because \\(n^{2} − 1 = (n − 1)(n + 1)\\). Which order has every line start from the Given or from something an earlier line has already produced?",
    "options": [
      {
        "text": "\\((2)\\), \\((1)\\), \\((4)\\), \\((5)\\), \\((3)\\), which states the conclusion first and works backwards",
        "correct": false,
        "feedback": "Chose \\((2)\\), \\((1)\\), \\((4)\\), \\((5)\\), \\((3)\\). This is the working order turned back to front. It opens with the conclusion about multiples of \\(6\\), which needs everything below it, and ends with the factorising that everything else was waiting for.",
        "misconceptionId": "G9-FACTORISE:d20-A"
      },
      {
        "text": "\\((3)\\), \\((4)\\), \\((5)\\), \\((1)\\), \\((2)\\), which looks for the even factor before three factors are written",
        "correct": false,
        "feedback": "Chose \\((3)\\), \\((4)\\), \\((5)\\), \\((1)\\), \\((2)\\). Line \\((4)\\) starts from three factors, and the line before it here has produced \\(n(n^{2} − 1)\\), which is a product of two; the three consecutive factors \\(n − 1\\), \\(n\\) and \\(n + 1\\) arrive only with line \\((5)\\), which this order puts after the line that counts them, even though every other line sits in a workable place.",
        "misconceptionId": "G9-INCOMPLETE:d20-B"
      },
      {
        "text": "\\((3)\\), \\((5)\\), \\((1)\\), \\((2)\\), leaving out line \\((4)\\) as a repetition of what line \\((1)\\) already says",
        "correct": false,
        "feedback": "Chose \\((3)\\), \\((5)\\), \\((1)\\), \\((2)\\). Line \\((4)\\) is not a repetition of line \\((1)\\): line \\((4)\\) is where the three consecutive factors give an even number and a multiple of \\(3\\), and line \\((1)\\) only gathers them as factors of the product. Drop line \\((4)\\) and line \\((1)\\) has nothing behind it, so the four remaining lines are not a proof.",
        "misconceptionId": "G9-INCOMPLETE:d20-C"
      },
      {
        "text": "\\((3)\\), \\((5)\\), \\((4)\\), \\((1)\\), \\((2)\\), which factorises first and then counts up the factors",
        "correct": true,
        "feedback": "Correct. Line \\((3)\\) starts from \\(n^{3} − n\\), which the Given supplies, and produces \\(n(n^{2} − 1)\\). Line \\((5)\\) starts from \\(n(n^{2} − 1)\\), so it has to follow line \\((3)\\). Line \\((4)\\) starts from three factors, and line \\((5)\\) is the only line that produces three, so it has to follow line \\((5)\\). Line \\((1)\\) starts from the even factor and the multiple of \\(3\\) that line \\((4)\\) produces, and line \\((2)\\) starts from the two factors line \\((1)\\) has collected. Every line's starting point is made by the line above it, so these five go in no other order."
      }
    ],
    "backward": "Taking out a common factor and factorising a difference of two squares, from Chapter 6 (Ch6).",
    "forward": "Later work where a proof has to be set out in an order a reader can check line by line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:d20-A",
        "description": "Chose \\((2)\\), \\((1)\\), \\((4)\\), \\((5)\\), \\((3)\\), which states the conclusion first and works backwards",
        "rootCause": "Factorisation Not Finished — \\((1)\\), \\((4)\\), \\((5)\\), \\((3)\\).",
        "remediation": "This is the working order turned back to front. It opens with the conclusion about multiples of \\(6\\), which needs everything below it, and ends with the factorising that everything else was waiting for."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-B",
        "description": "Chose \\((3)\\), \\((4)\\), \\((5)\\), \\((1)\\), \\((2)\\), which looks for the even factor before three factors are written",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\((4)\\), \\((5)\\), \\((1)\\), \\((2)\\).",
        "remediation": "Line \\((4)\\) starts from three factors, and the line before it here has produced \\(n(n^{2} − 1)\\), which is a product of two; the three consecutive factors \\(n − 1\\), \\(n\\) and \\(n + 1\\) arrive only with line \\((5)\\), which this order puts after the line that counts them, even though every other line sits in a workable place."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-C",
        "description": "Chose \\((3)\\), \\((5)\\), \\((1)\\), \\((2)\\), leaving out line \\((4)\\) as a repetition of what line \\((1)\\) already says",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\((5)\\), \\((1)\\), \\((2)\\).",
        "remediation": "Line \\((4)\\) is not a repetition of line \\((1)\\): line \\((4)\\) is where the three consecutive factors give an even number and a multiple of \\(3\\), and line \\((1)\\) only gathers them as factors of the product. Drop line \\((4)\\) and line \\((1)\\) has nothing behind it, so the four remaining lines are not a proof."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "A, O and B lie on a straight line. On one side of it the rays OP, OQ and OR lie in that order between OA and OB, with angle AOP = \\(29\\)°, angle POQ = \\(52\\)°, angle QOR = \\(29\\)° and angle ROB = \\(70\\)°. Using only the common notion that if equals are added to equals the wholes are equal, which conclusion follows, and what is its value?",
    "options": [
      {
        "text": "Angle AOQ = angle POR, and each is \\(23\\)°",
        "correct": false,
        "feedback": "Chose \\(23\\)° for each. The equal angle was taken away from the one lying between them rather than added to it: \\(52\\)° − \\(29\\)° gives \\(23\\)°. The notion in use joins equals to equals, so angle AOP and angle QOR are each added to angle POQ.",
        "misconceptionId": "G9-WRONGQ:r1-A"
      },
      {
        "text": "Angle AOQ = angle POR, and each is \\(81\\)°",
        "correct": true,
        "feedback": "Correct. Angle AOP and angle QOR are equal, each \\(29\\)°, and angle POQ lies between them. Angle POQ added to angle AOP makes angle AOQ, which is \\(29\\)° + \\(52\\)° = \\(81\\)°; angle POQ added to angle QOR makes angle POR, which is \\(52\\)° + \\(29\\)° = \\(81\\)°. So the two wholes are equal at \\(81\\)° each."
      },
      {
        "text": "Angle AOR = angle POB, and each is \\(110\\)°",
        "correct": false,
        "feedback": "Chose angle AOR equal to angle POB at \\(110\\)°. Angle AOP and angle ROB were joined to the angle POR between them as though the two of them were equal; they are \\(29\\)° and \\(70\\)°. Angle AOR comes to \\(110\\)° and angle POB to \\(52\\)° + \\(29\\)° + \\(70\\)°, which is \\(151\\)°, so those wholes do not match.",
        "misconceptionId": "G9-OTHER:r1-C"
      },
      {
        "text": "Angle AOQ measures \\(81\\)°, got by adding \\(29\\)° to \\(52\\)°",
        "correct": false,
        "feedback": "Chose the single figure for angle AOQ. One of the two additions was carried out and its result offered as the conclusion. \\(81\\)° is right for angle AOQ; the notion speaks of two wholes at once, so the conclusion it yields names angle POR as \\(81\\)° as well.",
        "misconceptionId": "G9-OTHER:r1-D"
      }
    ],
    "backward": "Angles on a straight line and the adding of adjacent angles, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where two angles are shown equal by adding a shared angle to a known equal pair.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r1-A",
        "description": "Chose Angle AOQ = angle POR, and each is \\(23\\)°",
        "rootCause": "Wrong Value Reported — The equal angle was taken away from the one lying between them rather than added to it: \\(52\\)° − \\(29\\)° gives \\(23\\)°.",
        "remediation": "The notion in use joins equals to equals, so angle AOP and angle QOR are each added to angle POQ."
      },
      {
        "misconceptionId": "G9-OTHER:r1-C",
        "description": "Chose Angle AOR = angle POB, and each is \\(110\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — Angle AOP and angle ROB were joined to the angle POR between them as though the two of them were equal; they are \\(29\\)° and \\(70\\)°.",
        "remediation": "Angle AOR comes to \\(110\\)° and angle POB to \\(52\\)° + \\(29\\)° + \\(70\\)°, which is \\(151\\)°, so those wholes do not match."
      },
      {
        "misconceptionId": "G9-OTHER:r1-D",
        "description": "Chose Angle AOQ measures \\(81\\)°, got by adding \\(29\\)° to \\(52\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — One of the two additions was carried out and its result offered as the conclusion.",
        "remediation": "\\(81\\)° is right for angle AOQ; the notion speaks of two wholes at once, so the conclusion it yields names angle POR as \\(81\\)° as well."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Mahesh works his way up through the values of \\(n^{2} + n + 17\\), starting at \\(n = 1\\), and a prime number comes out every time. He claims the value is prime for every \\(n\\) from \\(1\\) to \\(20\\). At which value of \\(n\\) does his claim first fail?",
    "options": [
      {
        "text": "\\(n = 17\\), which gives \\(323\\), and \\(323 = 17 × 19\\), so the value is not prime",
        "correct": false,
        "feedback": "Chose \\(n = 17\\), which gives \\(323\\), and \\(323 = 17 × 19\\), so the value is not prime. This value really does break the claim: \\(323\\) is composite. It is not the earliest one, though, since \\(n = 16\\) gives \\(289\\), which is \\(17 × 17\\), and \\(16\\) comes first in the range.",
        "misconceptionId": "G9-OTHER:r2-A"
      },
      {
        "text": "No value of \\(n\\) in that range fails: \\(n = 1\\) to \\(6\\) give \\(19\\), \\(23\\), \\(29\\), \\(37\\), \\(47\\) and \\(59\\), and every one of those is prime",
        "correct": false,
        "feedback": "Chose no value of \\(n\\) in that range fails: \\(n = 1\\) to \\(6\\) give \\(19\\), \\(23\\), \\(29\\), \\(37\\), \\(47\\) and \\(59\\), and every one of those is prime. Those six values are correct and all prime, and the range runs to \\(20\\), so fourteen values remain untried. The run of six is exactly what makes this formula worth testing further, not what settles it.",
        "misconceptionId": "G9-GRADIENT:r2-B"
      },
      {
        "text": "\\(n = 14\\), which gives \\(217\\), and \\(217 = 7 × 31\\), so the value is not prime",
        "correct": false,
        "feedback": "Chose \\(n = 14\\), which gives \\(217\\), and \\(217 = 7 × 31\\), so the value is not prime. The factorisation of \\(217\\) is right, but at \\(n = 14\\) the value is \\(196 + 14 + 17 = 227\\), not \\(217\\), and \\(227\\) is prime. Add the three parts once more and the case passes.",
        "misconceptionId": "G9-FACTORISE:r2-C"
      },
      {
        "text": "\\(n = 16\\), which gives \\(289\\), and \\(289 = 17 × 17\\), so the value is not prime",
        "correct": true,
        "feedback": "Correct. Working up from \\(n = 1\\), the values are \\(19\\), \\(23\\), \\(29\\), \\(37\\), \\(47\\), \\(59\\), \\(73\\), \\(89\\), \\(107\\), \\(127\\), \\(149\\), \\(173\\), \\(199\\), \\(227\\) and \\(257\\), and each of those is prime, so nothing before \\(n = 16\\) fails. At \\(n = 16\\) the value is \\(256 + 16 + 17 = 289\\), and \\(289 = 17 × 17\\). So \\(n = 16\\) is the first failure."
      }
    ],
    "backward": "Testing whether a number is prime by trying its possible factors, from Chapter 1 (Ch1).",
    "forward": "The later work where a formula that produces primes over a long stretch has to be argued about rather than trusted.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r2-A",
        "description": "Chose \\(n = 17\\), which gives \\(323\\), and \\(323 = 17 × 19\\), so the value is not prime",
        "rootCause": "Not Yet Grouped (Grade 9) — This value really does break the claim: \\(323\\) is composite.",
        "remediation": "It is not the earliest one, though, since \\(n = 16\\) gives \\(289\\), which is \\(17 × 17\\), and \\(16\\) comes first in the range."
      },
      {
        "misconceptionId": "G9-GRADIENT:r2-B",
        "description": "Chose No value of \\(n\\) in that range fails: \\(n = 1\\) to \\(6\\) give \\(19\\), \\(23\\), \\(29\\), \\(37\\), \\(47\\) and \\(59\\), and every one of those is prime",
        "rootCause": "Gradient of a Graph Misread — \\(23\\), \\(29\\), \\(37\\), \\(47\\) and \\(59\\), and every one of those is prime.",
        "remediation": "Those six values are correct and all prime, and the range runs to \\(20\\), so fourteen values remain untried. The run of six is exactly what makes this formula worth testing further, not what settles it."
      },
      {
        "misconceptionId": "G9-FACTORISE:r2-C",
        "description": "Chose \\(n = 14\\), which gives \\(217\\), and \\(217 = 7 × 31\\), so the value is not prime",
        "rootCause": "Factorisation Not Finished — The factorisation of \\(217\\) is right, but at \\(n = 14\\) the value is \\(196 + 14 + 17 = 227\\), not \\(217\\), and \\(227\\) is prime.",
        "remediation": "Add the three parts once more and the case passes."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Four judgements about results concerning parallel lines are set out below, each with its reason. Which judgement is correct in both its verdict and its reason?",
    "options": [
      {
        "text": "\"If two lines are each parallel to a third line, then they are parallel to each other\" needs the fifth postulate, because Euclid reaches it at Proposition \\(30\\), which is proved from Proposition \\(29\\), and \\(29\\) is the first proposition to use the fifth",
        "correct": true,
        "feedback": "Correct. Proposition \\(30\\) is where Euclid proves that two lines parallel to the same line are parallel to each other, and its proof goes through Proposition \\(29\\). Since \\(29\\) is where the fifth postulate is first needed, \\(30\\) needs it too, and in a geometry where the fifth fails two lines parallel to a third may well meet each other."
      },
      {
        "text": "\"When a straight line crosses two parallel lines, the corresponding angles are equal\" holds without the fifth postulate, because sliding the crossing line along the two parallels alters no angle, so it sits with Proposition \\(27\\) and Proposition \\(28\\) inside the first \\(28\\)",
        "correct": false,
        "feedback": "Chose the sliding argument, placed inside the first \\(28\\). The sliding is the part to look at: it keeps the angles fixed only if the two lines stay the same distance apart all the way along, and that the two lines do so is as much as the fifth postulate itself claims. Proposition \\(27\\) and Proposition \\(28\\) run the other way, from equal angles to parallels; the equality of corresponding angles is Proposition \\(29\\), the first use of the fifth.",
        "misconceptionId": "G9-RATIO:r3-B"
      },
      {
        "text": "\"When two straight lines cross, the vertically opposite angles are equal\" needs the fifth postulate, because the equality holds only where the two lines are not parallel, and it is at Proposition \\(29\\) that the fifth settles whether two straight lines meet or run on for ever",
        "correct": false,
        "feedback": "Chose vertically opposite angles, with Proposition \\(29\\) deciding whether the lines meet. Two lines that cross are not parallel, so the fifth postulate has nothing to settle about them; the equality is Proposition \\(15\\), and it comes from the fact that the angles on one side of a straight line at a point make two right angles. It holds on a sphere, where the fifth postulate fails.",
        "misconceptionId": "G9-WRONGOP:r3-C"
      },
      {
        "text": "\"Two parallel lines never meet, however far they are produced\" holds without the fifth postulate, because Euclid proves it early in Book I from Definition \\(23\\) and the common notions, well before Proposition \\(28\\) or Proposition \\(29\\) is reached",
        "correct": false,
        "feedback": "Chose never meeting, proved from Definition \\(23\\). The verdict is right and the reason beside it is not, and the question asks for both. Never meeting, however far produced, is what Definition \\(23\\) says parallel lines are, so there is nothing there for any proof to establish; the proposition that does have to be proved is that such lines exist at all, and that is Proposition \\(31\\).",
        "misconceptionId": "G9-WRONGQ:r3-D"
      }
    ],
    "backward": "Recognising a pair of parallel lines and the transversal angles that mark them, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where sides shown parallel to a common line are treated as parallel to each other.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:r3-B",
        "description": "Chose \"When a straight line crosses two parallel lines, the corresponding angles are equal\" holds without the fifth postulate, because sliding the crossing line along the two parallels alters no angle, so it sits with Proposition \\(27\\) and Proposition \\(28\\) inside the first \\(28\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Placed inside the first \\(28\\).",
        "remediation": "The sliding is the part to look at: it keeps the angles fixed only if the two lines stay the same distance apart all the way along, and that the two lines do so is as much as the fifth postulate itself claims. Proposition \\(27\\) and Proposition \\(28\\) run the other way, from equal angles to parallels; the equality of corresponding angles is Proposition \\(29\\), the first use of the fifth."
      },
      {
        "misconceptionId": "G9-WRONGOP:r3-C",
        "description": "Chose \"When two straight lines cross, the vertically opposite angles are equal\" needs the fifth postulate, because the equality holds only where the two lines are not parallel, and it is at Proposition \\(29\\) that the fifth settles whether two straight lines meet or run on for ever",
        "rootCause": "Wrong Operation Substituted — With Proposition \\(29\\) deciding whether the lines meet.",
        "remediation": "Two lines that cross are not parallel, so the fifth postulate has nothing to settle about them; the equality is Proposition \\(15\\), and it comes from the fact that the angles on one side of a straight line at a point make two right angles. It holds on a sphere, where the fifth postulate fails."
      },
      {
        "misconceptionId": "G9-WRONGQ:r3-D",
        "description": "Chose \"Two parallel lines never meet, however far they are produced\" holds without the fifth postulate, because Euclid proves it early in Book I from Definition \\(23\\) and the common notions, well before Proposition \\(28\\) or Proposition \\(29\\) is reached",
        "rootCause": "Wrong Value Reported — Proved from Definition \\(23\\).",
        "remediation": "The verdict is right and the reason beside it is not, and the question asks for both. Never meeting, however far produced, is what Definition \\(23\\) says parallel lines are, so there is nothing there for any proof to establish; the proposition that does have to be proved is that such lines exist at all, and that is Proposition \\(31\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "It has been shown that for every positive whole number \\(n\\), the number \\(5n + 3\\) is not a multiple of \\(5\\): \\(5n\\) is a multiple of \\(5\\), and \\(3\\) is more than \\(0\\) and less than \\(5\\), so \\(5n + 3\\) sits strictly between two multiples of \\(5\\). Which of these claims covers more than the result just shown, with every step of the reasoning still holding?",
    "options": [
      {
        "text": "For every positive whole number \\(n\\), the number \\(5n + 3\\) is not a multiple of \\(5\\), because \\(5n\\) is a multiple of \\(5\\) and \\(3\\) sits between \\(0\\) and \\(5\\)",
        "correct": false,
        "feedback": "Chose the statement already shown, reason included. Nothing in it goes past the result as given: the same positive whole numbers, the same conclusion, and the same two facts about \\(5n\\) and \\(3\\). A generalisation has to take in values the original left out, and this adds none.",
        "misconceptionId": "G9-NUMSET:r4-A"
      },
      {
        "text": "For every number \\(n\\), whole or fractional, \\(5n + 3\\) is not a multiple of \\(5\\), because \\(5n\\) carries the factor \\(5\\) whatever \\(n\\) is, as \\(n = \\frac{1}{5}\\) gives \\(4\\) and \\(n = 7\\) gives \\(38\\)",
        "correct": false,
        "feedback": "Chose the widening to fractions, on the cases \\(n = \\frac{1}{5}\\) and \\(n = 7\\). Both of those do give \\(4\\) and \\(38\\), and neither is a multiple of \\(5\\), so the factor of \\(5\\) survives while the step about \\(3\\) landing between two multiples does not: at \\(n = \\frac{2}{5}\\), \\(5n + 3\\) comes to \\(5\\), which is a multiple of \\(5\\). A domain may be widened only while every step of the argument still holds.",
        "misconceptionId": "G9-INCOMPLETE:r4-B"
      },
      {
        "text": "For every whole number \\(n\\), positive, negative or zero, \\(5n + 3\\) is not a multiple of \\(5\\), because \\(5n\\) is a multiple of \\(5\\) for any whole \\(n\\) and \\(3\\) still sits between \\(0\\) and \\(5\\)",
        "correct": true,
        "feedback": "Correct. The argument needs two things: that \\(5n\\) is a multiple of \\(5\\), and that adding \\(3\\) lands strictly between that multiple and the next one. Both hold when \\(n\\) is negative and when \\(n\\) is \\(0\\) — at \\(n = −2\\), \\(5n + 3\\) is \\(−7\\), which lies between \\(−10\\) and \\(−5\\) — so the domain widens from the positive whole numbers to all of them with the argument untouched."
      },
      {
        "text": "For every number \\(n\\) that is not a fraction of any kind, such as the square root of \\(2\\), the number \\(5n + 3\\) is not a multiple of \\(5\\), because \\(5n\\) is never a whole number there",
        "correct": false,
        "feedback": "Chose the version about numbers that are not fractions, with \\(5n\\) never whole there. That much is so for the square root of \\(2\\), and being a multiple of \\(5\\) means being \\(5\\) times a whole number, which is not something such a number is measured against at all; the claim is neither true nor false there, so it is not a domain to widen into.",
        "misconceptionId": "G9-NUMSET:r4-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and the gaps between them, from Chapter 1 (Ch1).",
    "forward": "Used wherever a proved result has to be carried only as far as its own argument reaches.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:r4-A",
        "description": "Chose For every positive whole number \\(n\\), the number \\(5n + 3\\) is not a multiple of \\(5\\), because \\(5n\\) is a multiple of \\(5\\) and \\(3\\) sits between \\(0\\) and \\(5\\)",
        "rootCause": "Number Set Classification Confused — Reason included.",
        "remediation": "Nothing in it goes past the result as given: the same positive whole numbers, the same conclusion, and the same two facts about \\(5n\\) and \\(3\\). A generalisation has to take in values the original left out, and this adds none."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r4-B",
        "description": "Chose For every number \\(n\\), whole or fractional, \\(5n + 3\\) is not a multiple of \\(5\\), because \\(5n\\) carries the factor \\(5\\) whatever \\(n\\) is, as \\(n = \\frac{1}{5}\\) gives \\(4\\) and \\(n = 7\\) gives \\(38\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — On the cases \\(n = \\frac{1}{5}\\) and \\(n = 7\\).",
        "remediation": "Both of those do give \\(4\\) and \\(38\\), and neither is a multiple of \\(5\\), so the factor of \\(5\\) survives while the step about \\(3\\) landing between two multiples does not: at \\(n = \\frac{2}{5}\\), \\(5n + 3\\) comes to \\(5\\), which is a multiple of \\(5\\). A domain may be widened only while every step of the argument still holds."
      },
      {
        "misconceptionId": "G9-NUMSET:r4-D",
        "description": "Chose For every number \\(n\\) that is not a fraction of any kind, such as the square root of \\(2\\), the number \\(5n + 3\\) is not a multiple of \\(5\\), because \\(5n\\) is never a whole number there",
        "rootCause": "Number Set Classification Confused — With \\(5n\\) never whole there.",
        "remediation": "That much is so for the square root of \\(2\\), and being a multiple of \\(5\\) means being \\(5\\) times a whole number, which is not something such a number is measured against at all; the claim is neither true nor false there, so it is not a domain to widen into."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Asha needs the solution set of \\((2y + 5)(2y − 5) = 11\\), and has also to say whether \\((2y + 5)(2y − 5) = 4y^{2} − 25\\) holds for every value of \\(y\\). What are her two answers?",
    "options": [
      {
        "text": "The line ending in \\(4y^{2} − 25\\) is true whatever \\(y\\) stands for; the other is true only for \\(y = 3\\) and \\(y = −3\\), since \\(4y^{2} − 25 = 11\\) gives \\(y^{2} = 9\\)",
        "correct": true,
        "feedback": "Correct. Multiplying out gives \\((2y + 5)(2y − 5) = 4y^{2} − 10y + 10y − 25 = 4y^{2} − 25\\), so that line holds whatever \\(y\\) stands for; the other line then says \\(4y^{2} − 25 = 11\\), so \\(4y^{2} = 36\\) and \\(y^{2} = 9\\), and the numbers whose square is \\(9\\) are \\(3\\) and \\(−3\\), which together are the solution set Asha needs."
      },
      {
        "text": "Each line is true only for particular values of \\(y\\): the first is true at \\(y = 3\\), where \\(11 × 1 = 11\\) and \\(36 − 25 = 11\\)",
        "correct": false,
        "feedback": "Chose Each line is true only for particular values of \\(y\\): the first is true at \\(y = 3\\), where \\(11 × 1 = 11\\) and \\(36 − 25 = 11\\). Both checks at \\(y = 3\\) are right, since \\(2 × 3 + 5 = 11\\) and \\(2 × 3 − 5 = 1\\) — but the line ending in \\(4y^{2} − 25\\) is true at every other value of \\(y\\) as well, because \\((2y + 5)(2y − 5) = 4y^{2} − 10y + 10y − 25\\), and a letter in a line does not by itself make the line a condition.",
        "misconceptionId": "G9-INCOMPLETE:r5-B"
      },
      {
        "text": "The line ending in \\(4y^{2} − 25\\) is true whatever \\(y\\) stands for; the other is true only for \\(y = 3\\), where the brackets give \\(11 × 1 = 11\\)",
        "correct": false,
        "feedback": "Chose The line ending in \\(4y^{2} − 25\\) is true whatever \\(y\\) stands for; the other is true only for \\(y = 3\\), where the brackets give \\(11 × 1 = 11\\). The identity is judged rightly, and \\(y = 3\\) does satisfy the other line, since \\(11 × 1 = 11\\) — but \\(y^{2} = 9\\) has a second solution: at \\(y = −3\\) the two brackets come to \\(−1\\) and \\(−11\\), whose product is also \\(11\\), so the solution set needs \\(−3\\) in it.",
        "misconceptionId": "G9-IDENTITY:r5-C"
      },
      {
        "text": "Both lines are true whatever \\(y\\) stands for, since each has the same product on the left",
        "correct": false,
        "feedback": "Chose Both lines are true whatever \\(y\\) stands for, since each has the same product on the left. The two left-hand sides are indeed the same product, which is the part that is right — but the right-hand sides differ: \\(4y^{2} − 25\\) is what that product comes to for every \\(y\\), while \\(11\\) is one particular number, so the line ending in \\(11\\) is a condition on \\(y\\) rather than an identity.",
        "misconceptionId": "G9-WRONGQ:r5-D"
      }
    ],
    "backward": "Multiplying out a difference of two squares, from Chapter 2 (Ch2).",
    "forward": "The later algebraic proofs where an identity is used to replace an expression wherever it appears.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r5-B",
        "description": "Chose Each line is true only for particular values of \\(y\\): the first is true at \\(y = 3\\), where \\(11 × 1 = 11\\) and \\(36 − 25 = 11\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Both checks at \\(y = 3\\) are right, since \\(2 × 3 + 5 = 11\\) and \\(2 × 3 − 5 = 1\\) — but the line ending in \\(4y^{2} − 25\\) is true at every other value of \\(y\\) as well, because \\((2y + 5)(2y − 5) = 4y^{2} − 10y + 10y − 25\\), and a letter in a line does not by itself make the line a condition.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-IDENTITY:r5-C",
        "description": "Chose The line ending in \\(4y^{2} − 25\\) is true whatever \\(y\\) stands for; the other is true only for \\(y = 3\\), where the brackets give \\(11 × 1 = 11\\)",
        "rootCause": "Algebraic Identity Misapplied — The identity is judged rightly, and \\(y = 3\\) does satisfy the other line, since \\(11 × 1 = 11\\) — but \\(y^{2} = 9\\) has a second solution: at \\(y = −3\\) the two brackets come to \\(−1\\) and \\(−11\\), whose product is also \\(11\\), so the solution set needs \\(−3\\) in it.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-WRONGQ:r5-D",
        "description": "Chose Both lines are true whatever \\(y\\) stands for, since each has the same product on the left",
        "rootCause": "Wrong Value Reported — The two left-hand sides are indeed the same product, which is the part that is right — but the right-hand sides differ: \\(4y^{2} − 25\\) is what that product comes to for every \\(y\\), while \\(11\\) is one particular number, so the line ending in \\(11\\) is a condition on \\(y\\) rather than an identity.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: AB and CD are parallel, and a straight line crosses AB at X and CD at Y, with A and C on the same side of it. Angle AXY = \\((2x + 10)\\)° and angle XYC = \\(3x\\)°. These four lines of a proof are printed out of order: \\((1)\\) angle AXY = \\(78\\)° and angle XYC = \\(102\\)°, putting \\(x = 34\\) into the two expressions. \\((2)\\) angle AXY + angle XYC = \\(180\\)°, because AB and CD are parallel and the two angles are co-interior angles at the crossing line. \\((3)\\) \\(5x + 10 = 180\\), collecting like terms, so \\(5x = 170\\) and \\(x = 34\\). \\((4)\\) \\((2x + 10) + 3x = 180\\), putting the two expressions in place of the two angles in that sum. Which order leaves every line resting only on the Given or on a line already written?",
    "options": [
      {
        "text": "\\((4)\\), \\((2)\\), \\((3)\\), \\((1)\\), which forms the equation before the sum it is taken from has been established",
        "correct": false,
        "feedback": "Chose \\((4)\\), \\((2)\\), \\((3)\\), \\((1)\\). Line \\((4)\\) puts the two expressions into a sum of \\(180\\)°, and that sum exists only once line \\((2)\\) has established it from the parallel lines; first in the order, line \\((4)\\) substitutes into something not yet written.",
        "misconceptionId": "G9-INCOMPLETE:r6-A"
      },
      {
        "text": "\\((1)\\), \\((3)\\), \\((4)\\), \\((2)\\), which gives the two angle sizes first and the parallel-line fact last",
        "correct": false,
        "feedback": "Chose \\((1)\\), \\((3)\\), \\((4)\\), \\((2)\\). This is a valid order read backwards. It begins with the two sizes, which depend on \\(x = 34\\), and keeps until last the parallel-line fact that the whole chain hangs from.",
        "misconceptionId": "G9-OTHER:r6-B"
      },
      {
        "text": "\\((2)\\), \\((4)\\), \\((3)\\), \\((1)\\), which starts from the parallel lines and finishes with the two angle sizes",
        "correct": true,
        "feedback": "Correct. Line \\((2)\\) needs only the Given, the parallel lines, so it comes first. Line \\((4)\\) puts the two expressions into that sum, so it needs line \\((2)\\). Line \\((3)\\) collects the terms of line \\((4)\\) and solves for \\(x\\), so it needs line \\((4)\\). Line \\((1)\\) needs \\(x = 34\\) from line \\((3)\\). Each line rests on the Given or on the line above, and no other order of these four does."
      },
      {
        "text": "\\((2)\\), \\((4)\\), \\((1)\\), leaving out line \\((3)\\), since \\(x = 34\\) is read straight off the equation",
        "correct": false,
        "feedback": "Chose \\((2)\\), \\((4)\\), \\((1)\\), without line \\((3)\\). \\(x = 34\\) cannot be read off \\((2x + 10) + 3x = 180\\) — the terms have to be collected to \\(5x + 10 = 180\\) and then \\(170\\) divided by \\(5\\) — and line \\((1)\\) uses that value, so dropping line \\((3)\\) leaves the value of \\(x\\) unexplained.",
        "misconceptionId": "G9-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Collecting like terms and solving a linear equation, from Chapter 2 (Ch2).",
    "forward": "The angle proofs of the next chapter, where an angle found from an equation has to be justified at every line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r6-A",
        "description": "Chose \\((4)\\), \\((2)\\), \\((3)\\), \\((1)\\), which forms the equation before the sum it is taken from has been established",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\((2)\\), \\((3)\\), \\((1)\\).",
        "remediation": "Line \\((4)\\) puts the two expressions into a sum of \\(180\\)°, and that sum exists only once line \\((2)\\) has established it from the parallel lines; first in the order, line \\((4)\\) substitutes into something not yet written."
      },
      {
        "misconceptionId": "G9-OTHER:r6-B",
        "description": "Chose \\((1)\\), \\((3)\\), \\((4)\\), \\((2)\\), which gives the two angle sizes first and the parallel-line fact last",
        "rootCause": "Not Yet Grouped (Grade 9) — \\((3)\\), \\((4)\\), \\((2)\\).",
        "remediation": "This is a valid order read backwards. It begins with the two sizes, which depend on \\(x = 34\\), and keeps until last the parallel-line fact that the whole chain hangs from."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r6-D",
        "description": "Chose \\((2)\\), \\((4)\\), \\((1)\\), leaving out line \\((3)\\), since \\(x = 34\\) is read straight off the equation",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\((4)\\), \\((1)\\), without line \\((3)\\).",
        "remediation": "\\(x = 34\\) cannot be read off \\((2x + 10) + 3x = 180\\) — the terms have to be collected to \\(5x + 10 = 180\\) and then \\(170\\) divided by \\(5\\) — and line \\((1)\\) uses that value, so dropping line \\((3)\\) leaves the value of \\(x\\) unexplained."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "On a straight line the points P, Q, R and S lie in that order, with PQ = \\(16\\) cm, QR = \\(16\\) cm and RS = \\(23\\) cm. Using only the common notion that the whole is greater than the part, which comparison does the notion deliver, with its values?",
    "options": [
      {
        "text": "QS, taken as the full run, contains PS stopped at R, and its \\(39\\) cm exceeds PS's \\(32\\) cm",
        "correct": false,
        "feedback": "Chose QS as the greater, its \\(39\\) cm set over PS's \\(32\\) cm. The part was handled as though it were the whole, and PS was then stopped at R, which gives \\(16 + 16 = 32\\) cm. PS runs from P all the way to S and is \\(16 + 16 + 23 = 55\\) cm, with QS lying inside it, so PS is the whole and the comparison states the reverse of what the notion gives.",
        "misconceptionId": "G9-REVERSE:r7-A"
      },
      {
        "text": "PR is greater than RS: \\(32\\) cm against \\(23\\) cm, as RS is part of PR",
        "correct": false,
        "feedback": "Chose PR against RS. RS was treated as a part of PR, and it is not: PR reaches from P to R and stops where RS begins, so the two share no stretch of the line. PR is the longer at \\(32\\) cm against \\(23\\) cm, and it is not this notion that shows it.",
        "misconceptionId": "G9-RATIO:r7-B"
      },
      {
        "text": "RS is greater than QR: \\(23\\) cm against \\(16\\) cm, as both are parts of PS",
        "correct": false,
        "feedback": "Chose RS against QR, at \\(23\\) cm against \\(16\\) cm. The notion was turned on two parts of one whole. RS and QR are both stretches of PS, and \\(23\\) cm does exceed \\(16\\) cm — but neither is contained in the other, and this notion ranges only over a magnitude and a piece of it, so from PS it yields PS greater than RS, and on RS against QR it is silent.",
        "misconceptionId": "G9-RATIO:r7-C"
      },
      {
        "text": "PS, the full run from P to S, contains QS, and its \\(55\\) cm exceeds QS's \\(39\\) cm",
        "correct": true,
        "feedback": "Correct. PS is the full run from P to S, and it contains QS, the stretch from Q to S. PS is \\(16 + 16 + 23 = 55\\) cm and QS is \\(16 + 23 = 39\\) cm, and the whole is greater than the part, so the \\(55\\) cm of PS exceeds the \\(39\\) cm of QS."
      }
    ],
    "backward": "Writing which of two lengths is the greater as an inequality, from Chapter 6 (Ch6).",
    "forward": "Chapter 14, where one side of a polygon is set against the part of it cut off inside the figure.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REVERSE:r7-A",
        "description": "Chose QS, taken as the full run, contains PS stopped at R, and its \\(39\\) cm exceeds PS's \\(32\\) cm",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — Its \\(39\\) cm set over PS's \\(32\\) cm.",
        "remediation": "The part was handled as though it were the whole, and PS was then stopped at R, which gives \\(16 + 16 = 32\\) cm. PS runs from P all the way to S and is \\(16 + 16 + 23 = 55\\) cm, with QS lying inside it, so PS is the whole and the comparison states the reverse of what the notion gives."
      },
      {
        "misconceptionId": "G9-RATIO:r7-B",
        "description": "Chose PR is greater than RS: \\(32\\) cm against \\(23\\) cm, as RS is part of PR",
        "rootCause": "Ratio Parts or Order Mixed Up — RS was treated as a part of PR, and it is not: PR reaches from P to R and stops where RS begins, so the two share no stretch of the line.",
        "remediation": "PR is the longer at \\(32\\) cm against \\(23\\) cm, and it is not this notion that shows it."
      },
      {
        "misconceptionId": "G9-RATIO:r7-C",
        "description": "Chose RS is greater than QR: \\(23\\) cm against \\(16\\) cm, as both are parts of PS",
        "rootCause": "Ratio Parts or Order Mixed Up — At \\(23\\) cm against \\(16\\) cm.",
        "remediation": "The notion was turned on two parts of one whole. RS and QR are both stretches of PS, and \\(23\\) cm does exceed \\(16\\) cm — but neither is contained in the other, and this notion ranges only over a magnitude and a piece of it, so from PS it yields PS greater than RS, and on RS against QR it is silent."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "For each digit \\(d\\) from \\(1\\) to \\(9\\), work out \\(9 × d\\). Imran claims that every one of those nine products has digits adding to \\(9\\). How many cases settle his claim, and which answer is enough?",
    "options": [
      {
        "text": "One case, \\(d = 4\\): because \\(9 × 4 = 36\\) and \\(3 + 6 = 9\\), what happens for one digit must happen for the rest",
        "correct": false,
        "feedback": "Chose one case, \\(d = 4\\): because \\(9 × 4 = 36\\) and \\(3 + 6 = 9\\), what happens for one digit must happen for the rest. The check on \\(d = 4\\) is right, and it is then assumed to speak for eight products that have not been looked at. One success is one case, and the claim is about nine of them.",
        "misconceptionId": "G9-OTHER:r8-A"
      },
      {
        "text": "Nine cases, one for each product from \\(9 × 1\\) to \\(9 × 9\\), since those nine digits are the whole of what the claim covers",
        "correct": true,
        "feedback": "Correct. The claim covers the digits \\(1\\) to \\(9\\), so there are nine products: \\(9\\), \\(18\\), \\(27\\), \\(36\\), \\(45\\), \\(54\\), \\(63\\), \\(72\\) and \\(81\\). Each one's digits can be added on its own, and once all nine have been done no case is left, so the claim is settled."
      },
      {
        "text": "Eight cases, \\(d = 1\\) to \\(d = 8\\): when eight of the nine digits have been checked, the ninth must agree with them",
        "correct": false,
        "feedback": "Chose eight cases, \\(d = 1\\) to \\(d = 8\\): when eight of the nine digits have been checked, the ninth must agree with them. This leaves \\(9 × 9 = 81\\) untried, and the results already obtained put no obligation on it. Add the digits of \\(81\\) as well before the claim is called settled.",
        "misconceptionId": "G9-OTHER:r8-C"
      },
      {
        "text": "Seven cases, \\(d = 2\\) to \\(d = 8\\), because \\(d = 1\\) and \\(d = 9\\) are the two ends of the list and behave by definition",
        "correct": false,
        "feedback": "Chose seven cases, \\(d = 2\\) to \\(d = 8\\), because \\(d = 1\\) and \\(d = 9\\) are the two ends of the list and behave by definition. Nothing in the claim makes the ends special: \\(9 × 1 = 9\\) and \\(9 × 9 = 81\\) are cases of the same kind as the rest, and \\(9\\) has one digit, so it is the case most worth examining rather than the one to leave out.",
        "misconceptionId": "G9-WRONGQ:r8-D"
      }
    ],
    "backward": "The products of \\(9\\) and the digit sum of a two-digit number, from Chapter 1 (Ch1).",
    "forward": "The later work where a claim over a short finite list is finished by going through the list, while a claim over all numbers needs a reason.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r8-A",
        "description": "Chose One case, \\(d = 4\\): because \\(9 × 4 = 36\\) and \\(3 + 6 = 9\\), what happens for one digit must happen for the rest",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(d = 4\\): because \\(9 × 4 = 36\\) and \\(3 + 6 = 9\\), what happens for one digit must happen for the rest.",
        "remediation": "The check on \\(d = 4\\) is right, and it is then assumed to speak for eight products that have not been looked at. One success is one case, and the claim is about nine of them."
      },
      {
        "misconceptionId": "G9-OTHER:r8-C",
        "description": "Chose Eight cases, \\(d = 1\\) to \\(d = 8\\): when eight of the nine digits have been checked, the ninth must agree with them",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(d = 1\\) to \\(d = 8\\): when eight of the nine digits have been checked, the ninth must agree with them.",
        "remediation": "This leaves \\(9 × 9 = 81\\) untried, and the results already obtained put no obligation on it. Add the digits of \\(81\\) as well before the claim is called settled."
      },
      {
        "misconceptionId": "G9-WRONGQ:r8-D",
        "description": "Chose Seven cases, \\(d = 2\\) to \\(d = 8\\), because \\(d = 1\\) and \\(d = 9\\) are the two ends of the list and behave by definition",
        "rootCause": "Wrong Value Reported — \\(d = 2\\) to \\(d = 8\\), because \\(d = 1\\) and \\(d = 9\\) are the two ends of the list and behave by definition.",
        "remediation": "Nothing in the claim makes the ends special: \\(9 × 1 = 9\\) and \\(9 × 9 = 81\\) are cases of the same kind as the rest, and \\(9\\) has one digit, so it is the case most worth examining rather than the one to leave out."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "On a sphere the \"straight lines\" are the great circles, and any two great circles cross, so no great circle through a point misses a given great circle and the fifth postulate fails. Two crossing great circles make four angles at each of their crossing points, and a triangle of three great-circle arcs can have an angle sum of three right angles. Which of these consequences holds on the sphere?",
    "options": [
      {
        "text": "The two angles on one side of a great circle at a point on it still make two right angles, because that fact comes from what a straight angle is and Euclid uses it well before the fifth postulate appears",
        "correct": true,
        "feedback": "Correct. The two angles on one side of a line at a point on it make two right angles because together they fill a straight angle, and Euclid has that among his earliest results, far ahead of Proposition \\(29\\). That proof asks nothing of the fifth postulate and nothing about how two lines behave when they are produced, and a great circle gives a straight angle at each of its own points, so the total can be read off at any crossing of two great circles."
      },
      {
        "text": "Because no two great circles fail to meet, there are no parallels at all on the sphere, and so every triangle of great-circle arcs has an angle sum of exactly three right angles, whatever its size on the surface",
        "correct": false,
        "feedback": "Chose one angle sum for every spherical triangle. The first half is read correctly: great circles always meet, so there are no parallels on the sphere. The second half does not follow. The question gives one triangle whose angles come to three right angles, and what that triangle does settles nothing about the rest: shrink a spherical triangle towards a point and it becomes nearly flat, so its three angles come to barely more than two right angles. The sum on the sphere grows with the triangle, so three right angles belongs to the triangle described rather than to every triangle on the surface.",
        "misconceptionId": "G9-WRONGQ:r9-B"
      },
      {
        "text": "Every geometry in which the fifth postulate fails has triangles whose angles add to less than two right angles, because a geometry that does without the postulate has less in it than Euclid's own",
        "correct": false,
        "feedback": "Chose the claim about every such geometry. The sphere is the counterexample standing in the question: the fifth postulate fails here and the angle sum given is three right angles, which is more than two, not less. Dropping the postulate leaves the sum unfixed, and different surfaces take it in different directions.",
        "misconceptionId": "G9-OTHER:r9-C"
      },
      {
        "text": "The angle sum of three right angles must be a feature of the arcs rather than of the geometry, because the angle sum of a triangle is two right angles wherever on any surface triangles can be drawn",
        "correct": false,
        "feedback": "Chose blaming the arcs. Great circles are taken as the straight lines here because on a sphere they are the straightest paths available, and the triangle with three right angles can be seen between the equator and two meridians. The assumption that the angle sum is two right angles wherever triangles exist is the thing being tested, so it cannot be used to dismiss the case.",
        "misconceptionId": "G9-AREA:r9-D"
      }
    ],
    "backward": "The angles on one side of a straight line at a point, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where this is the fact that lets one angle at a crossing be written down from another.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r9-B",
        "description": "Chose Because no two great circles fail to meet, there are no parallels at all on the sphere, and so every triangle of great-circle arcs has an angle sum of exactly three right angles, whatever its size on the surface",
        "rootCause": "Wrong Value Reported — The first half is read correctly: great circles always meet, so there are no parallels on the sphere.",
        "remediation": "The second half does not follow. The question gives one triangle whose angles come to three right angles, and what that triangle does settles nothing about the rest: shrink a spherical triangle towards a point and it becomes nearly flat, so its three angles come to barely more than two right angles. The sum on the sphere grows with the triangle, so three right angles belongs to the triangle described rather than to every triangle on the surface."
      },
      {
        "misconceptionId": "G9-OTHER:r9-C",
        "description": "Chose Every geometry in which the fifth postulate fails has triangles whose angles add to less than two right angles, because a geometry that does without the postulate has less in it than Euclid's own",
        "rootCause": "Not Yet Grouped (Grade 9) — The sphere is the counterexample standing in the question: the fifth postulate fails here and the angle sum given is three right angles, which is more than two, not less.",
        "remediation": "Dropping the postulate leaves the sum unfixed, and different surfaces take it in different directions."
      },
      {
        "misconceptionId": "G9-AREA:r9-D",
        "description": "Chose The angle sum of three right angles must be a feature of the arcs rather than of the geometry, because the angle sum of a triangle is two right angles wherever on any surface triangles can be drawn",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Great circles are taken as the straight lines here because on a sphere they are the straightest paths available, and the triangle with three right angles can be seen between the equator and two meridians.",
        "remediation": "The assumption that the angle sum is two right angles wherever triangles exist is the thing being tested, so it cannot be used to dismiss the case."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A sequence starts at \\(7\\), and each term after the first is \\(4\\) more than the term before. A student argues: \\((1)\\) The first five terms are \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\), and the gaps are all \\(4\\), so the rule is to add \\(4\\) each time. \\((2)\\) Those five terms are all odd, so every term of the sequence is odd. \\((3)\\) From the way the sequence is defined, the term in position \\(n\\) is \\(7 + 4(n − 1) = 4n + 3\\); and \\(4n\\) is even, so \\(4n + 3\\) is odd for every \\(n\\). How should the three steps be labelled?",
    "options": [
      {
        "text": "The deductive part of the argument is its closing claim that every term of the sequence is odd, and steps \\(1\\), \\(2\\) and \\(3\\) are all inductive, since each of them is about the five terms \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\) written down",
        "correct": false,
        "feedback": "Chose the closing claim as the deductive part, with all three steps tied to \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\). That claim is where the argument is heading: step \\(2\\) asserts it from those five terms and step \\(3\\) proves it without them, so labelling the claim itself leaves the two steps that differ in method unlabelled.",
        "misconceptionId": "G9-RATIO:r10-A"
      },
      {
        "text": "The given, that the sequence starts at \\(7\\) and adds \\(4\\) each time, is the one deduction here, since the terms \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\) follow from it; steps \\(1\\) and \\(2\\) are inductive, and step \\(3\\), where \\(7 + 4(n − 1) = 4n + 3\\), adds nothing to what they have claimed",
        "correct": false,
        "feedback": "Chose the given as the one deduction, with step \\(3\\)'s \\(7 + 4(n − 1) = 4n + 3\\) adding nothing. The starting value and the step are handed over rather than derived, so there is nothing for them to be deduced from; and that line of step \\(3\\) supplies the whole of the argument's force, since it covers positions the five listed terms say nothing about.",
        "misconceptionId": "G9-WRONGQ:r10-B"
      },
      {
        "text": "All three steps are deductive: step \\(1\\) reads the gaps of \\(4\\) off \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\), step \\(2\\) reads off that those five terms are odd, and step \\(3\\) works \\(4n + 3\\) out from the definition of the sequence",
        "correct": false,
        "feedback": "Chose all three steps as deductive, step \\(1\\)'s gaps of \\(4\\) among them. Steps \\(1\\) and \\(2\\) each end in a claim about every term while looking at \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\), which is a move no deduction has to make; step \\(3\\) is the only line that reaches every position, and it does so from the definition rather than from the list.",
        "misconceptionId": "G9-WRONGQ:r10-C"
      },
      {
        "text": "\\((1)\\) inductive, because a gap of \\(4\\) across five terms is read as the rule for all of them; \\((2)\\) inductive, because five odd terms are taken as a sign that every term is odd; \\((3)\\) deductive, because \\(4n + 3\\) is odd whatever whole number \\(n\\) is",
        "correct": true,
        "feedback": "Correct. Step 1 reads a rule off five terms and four gaps, which is a general claim drawn from cases. Step 2 does the same with oddness, and five odd terms could in principle be followed by an even one. Step 3 goes back to the definition instead: starting at \\(7\\) and adding \\(4\\) gives \\(7 + 4(n − 1) = 4n + 3\\), and \\(4n\\) is even for every whole \\(n\\), so every term is odd — the one line that settles what step \\(2\\) asserted."
      }
    ],
    "backward": "Writing the term in position \\(n\\) of a sequence from its first term and its step, from Chapter 7 (Ch7).",
    "forward": "Used wherever a general claim about a sequence has to be argued from its definition rather than from its first few terms.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:r10-A",
        "description": "Chose The deductive part of the argument is its closing claim that every term of the sequence is odd, and steps \\(1\\), \\(2\\) and \\(3\\) are all inductive, since each of them is about the five terms \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\) written down",
        "rootCause": "Ratio Parts or Order Mixed Up — With all three steps tied to \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\).",
        "remediation": "That claim is where the argument is heading: step \\(2\\) asserts it from those five terms and step \\(3\\) proves it without them, so labelling the claim itself leaves the two steps that differ in method unlabelled."
      },
      {
        "misconceptionId": "G9-WRONGQ:r10-B",
        "description": "Chose The given, that the sequence starts at \\(7\\) and adds \\(4\\) each time, is the one deduction here, since the terms \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\) follow from it; steps \\(1\\) and \\(2\\) are inductive, and step \\(3\\), where \\(7 + 4(n − 1) = 4n + 3\\), adds nothing to what they have claimed",
        "rootCause": "Wrong Value Reported — With step \\(3\\)'s \\(7 + 4(n − 1) = 4n + 3\\) adding nothing.",
        "remediation": "The starting value and the step are handed over rather than derived, so there is nothing for them to be deduced from; and that line of step \\(3\\) supplies the whole of the argument's force, since it covers positions the five listed terms say nothing about."
      },
      {
        "misconceptionId": "G9-WRONGQ:r10-C",
        "description": "Chose All three steps are deductive: step \\(1\\) reads the gaps of \\(4\\) off \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\), step \\(2\\) reads off that those five terms are odd, and step \\(3\\) works \\(4n + 3\\) out from the definition of the sequence",
        "rootCause": "Wrong Value Reported — Step \\(1\\)'s gaps of \\(4\\) among them.",
        "remediation": "Steps \\(1\\) and \\(2\\) each end in a claim about every term while looking at \\(7\\), \\(11\\), \\(15\\), \\(19\\) and \\(23\\), which is a move no deduction has to make; step \\(3\\) is the only line that reaches every position, and it does so from the definition rather than from the list."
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
  title: "Euclid, Reasoning and Proof — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 45-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every euclid, reasoning and proof cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level is timed: 45 minutes for the first sixteen questions, which is a little under three minutes each on average, and most of them take three steps. These questions are long to read before they are hard to answer, so the clock is set for reading as well as working. Meet them in order. Some are short; some carry a shortcut that looks right and gives the wrong answer, so where a question seems to need no work, that is the moment to check it. The last four questions are untimed, and the last two of them need a fourth inference that nothing in the timed block asks for — take all four slowly. Nothing here needs a result you have not met, and nothing needs a calculator: where a long number appears, whatever you need to know about its factors is given to you.</p>",
  timedSeconds: 2700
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
