// Probability — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-probability-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch12ProbabilityL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-12-probability";
const CHAPTER_NAME = "Probability";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Theoretical probability and the scale",
  "C2": "Complementary events",
  "C3": "Listing outcomes of combined events",
  "C4": "Sample-space tables and diagrams",
  "C5": "Experimental probability, relative frequency and simulation",
  "C6": "Synthesis: probability with two ideas"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "A bag holds these marbles. What is the probability of picking blue? List: blue, red, green, blue, red, blue, green Event: blue",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Put the \\(3\\) blue marbles over the \\(4\\) marbles that are not blue; the probability is over all \\(7\\) marbles, \\(\\frac{3}{7}\\).",
        "misconceptionId": "G7-PROBTOTAL:w1-A"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Counted the \\(3\\) colours and not the \\(7\\) marbles; blue appears \\(3\\) times in the list, so the probability is \\(\\frac{3}{7}\\).",
        "misconceptionId": "G7-PROBEVENT:w1-B"
      },
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": true,
        "feedback": "Correct. There are \\(3\\) blue marbles among \\(7\\) marbles, so the probability of blue is \\(\\frac{3}{7}\\)."
      },
      {
        "text": "\\(\\frac{4}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{7}\\). Found the probability of a marble that is not blue (\\(4\\) of \\(7\\)); blue is \\(3\\) of \\(7\\).",
        "misconceptionId": "G7-PROBEVENT:w1-D"
      }
    ],
    "retryHint": "Count the blue marbles, then count all the marbles.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:w1-A",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(3\\) blue marbles over the \\(4\\) marbles that are not blue; the probability is over all \\(7\\) marbles, \\(\\frac{3}{7}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:w1-B",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the \\(3\\) colours and not the \\(7\\) marbles; blue appears \\(3\\) times in the list, so the probability is \\(\\frac{3}{7}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBEVENT:w1-D",
        "description": "Chose \\(\\frac{4}{7}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of a marble that is not blue (\\(4\\) of \\(7\\)); blue is \\(3\\) of \\(7\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "The grid shows the sum of two spinners. What is the probability that the result is \\(4\\)? Table: Columns \\(1\\), \\(2\\), \\(3\\); \\(1\\) — \\(2\\), \\(3\\), \\(4\\); \\(2\\) — \\(3\\), \\(4\\), \\(5\\); \\(3\\) — \\(4\\), \\(5\\), \\(6\\) Event: result is \\(4\\)",
    "options": [
      {
        "text": "\\(4\\) out of \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(9\\). Used the value \\(4\\) as the number of cells; the cells that show \\(4\\) are counted, and there are \\(3\\) of them out of \\(9\\).",
        "misconceptionId": "G7-TWOWAY:w2-A"
      },
      {
        "text": "\\(3\\) out of \\(9\\)",
        "correct": true,
        "feedback": "Correct. Three cells show \\(4\\) (\\(1\\) and \\(3\\), \\(2\\) and \\(2\\), \\(3\\) and \\(1\\)) out of \\(9\\) cells, so the probability is \\(3\\) out of \\(9\\)."
      },
      {
        "text": "\\(3\\) out of \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) out of \\(6\\). Counted the \\(3\\) cells correctly but shared them over the \\(3\\) rows and \\(3\\) columns \\((3 + 3)\\) and not over all the cells; the grid has \\(3 × 3 = 9\\) cells.",
        "misconceptionId": "G7-MEANCOUNT:w2-C"
      },
      {
        "text": "\\(6\\) out of \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) out of \\(9\\). Counted the cells that do not show \\(4\\) \\((9 − 3 = 6)\\); the cells that show \\(4\\) are \\(3\\) out of \\(9\\).",
        "misconceptionId": "G7-TWOWAY:w2-D"
      }
    ],
    "retryHint": "Count the cells that show \\(4\\), then count all the cells.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:w2-A",
        "description": "Chose \\(4\\) out of \\(9\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Used the value \\(4\\) as the number of cells; the cells that show \\(4\\) are counted, and there are \\(3\\) of them out of \\(9\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w2-C",
        "description": "Chose \\(3\\) out of \\(6\\)",
        "rootCause": "Mean Shared by the Wrong Count — Counted the \\(3\\) cells correctly but shared them over the \\(3\\) rows and \\(3\\) columns \\((3 + 3)\\) and not over all the cells; the grid has \\(3 × 3 = 9\\) cells.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-TWOWAY:w2-D",
        "description": "Chose \\(6\\) out of \\(9\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted the cells that do not show \\(4\\) \\((9 − 3 = 6)\\); the cells that show \\(4\\) are \\(3\\) out of \\(9\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A game spinner has two outcomes. Find the missing probability. Probs: red \\(\\frac{7}{16}\\), blue ☐",
    "options": [
      {
        "text": "\\(\\frac{9}{16}\\)",
        "correct": true,
        "feedback": "Correct. Red and blue between them cover every outcome, so blue is what is left of \\(1\\): \\(1 − \\frac{7}{16} = \\frac{9}{16}\\)."
      },
      {
        "text": "\\(\\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{9}\\). Put the \\(7\\) of red over the \\(9\\) that are left; every probability here is over the same \\(16\\) equal parts, so blue is \\(\\frac{9}{16}\\).",
        "misconceptionId": "G7-PROBTOTAL:w3-B"
      },
      {
        "text": "\\(\\frac{7}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{16}\\). Repeated the probability of red; red and blue are the only two outcomes, so blue is what is left of \\(1\\): \\(1 − \\frac{7}{16} = \\frac{9}{16}\\).",
        "misconceptionId": "G7-COMPLEMENT:w3-C"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Split the two outcomes equally; red is \\(\\frac{7}{16}\\), which is less than half, so blue is \\(\\frac{9}{16}\\).",
        "misconceptionId": "G7-OTHER:w3-D"
      }
    ],
    "retryHint": "Think about what red and blue cover between them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:w3-B",
        "description": "Chose \\(\\frac{7}{9}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(7\\) of red over the \\(9\\) that are left; every probability here is over the same \\(16\\) equal parts, so blue is \\(\\frac{9}{16}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:w3-C",
        "description": "Chose \\(\\frac{7}{16}\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Repeated the probability of red; red and blue are the only two outcomes, so blue is what is left of \\(1\\): \\(1 − \\frac{7}{16} = \\frac{9}{16}\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-OTHER:w3-D",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Split the two outcomes equally; red is \\(\\frac{7}{16}\\), which is less than half, so blue is \\(\\frac{9}{16}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "A coin is tossed \\(50\\) times. Find the relative frequency of heads. Counts: heads \\(18\\), tails \\(32\\) Event: heads",
    "options": [
      {
        "text": "\\(0.64\\)",
        "correct": false,
        "feedback": "Chose \\(0.64\\). Gave the relative frequency of tails \\((32 ÷ 50 = 0.64)\\); heads came up \\(18\\) times, so \\(18 ÷ 50 = 0.36\\).",
        "misconceptionId": "G7-WRONGOP:w4-A"
      },
      {
        "text": "\\(0.18\\)",
        "correct": false,
        "feedback": "Chose \\(0.18\\). Divided by \\(100\\) instead of by the \\(50\\) tosses \\((18 ÷ 100 = 0.18)\\); the relative frequency is the heads divided by the tosses, \\(18 ÷ 50 = 0.36\\).",
        "misconceptionId": "G7-MEANCOUNT:w4-B"
      },
      {
        "text": "\\(0.32\\)",
        "correct": false,
        "feedback": "Chose \\(0.32\\). Divided the tails by \\(100\\) \\((32 ÷ 100 = 0.32)\\); heads came up \\(18\\) times in \\(50\\) tosses, so the relative frequency of heads is \\(18 ÷ 50 = 0.36\\).",
        "misconceptionId": "G7-WRONGOP:w4-C"
      },
      {
        "text": "\\(0.36\\)",
        "correct": true,
        "feedback": "Correct. Heads came up \\(18\\) times in \\(50\\) tosses, so the relative frequency of heads is \\(18 ÷ 50 = 0.36\\)."
      }
    ],
    "retryHint": "Divide the number of heads by the number of tosses.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w4-A",
        "description": "Chose \\(0.64\\)",
        "rootCause": "Wrong Operation Substituted — Gave the relative frequency of tails \\((32 ÷ 50 = 0.64)\\); heads came up \\(18\\) times, so \\(18 ÷ 50 = 0.36\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w4-B",
        "description": "Chose \\(0.18\\)",
        "rootCause": "Mean Shared by the Wrong Count — Divided by \\(100\\) instead of by the \\(50\\) tosses \\((18 ÷ 100 = 0.18)\\); the relative frequency is the heads divided by the tosses, \\(18 ÷ 50 = 0.36\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-WRONGOP:w4-C",
        "description": "Chose \\(0.32\\)",
        "rootCause": "Wrong Operation Substituted — Divided the tails by \\(100\\) \\((32 ÷ 100 = 0.32)\\); heads came up \\(18\\) times in \\(50\\) tosses, so the relative frequency of heads is \\(18 ÷ 50 = 0.36\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A coin is tossed and a spinner with \\(5\\) sections is spun. How many outcomes are there? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\)",
    "options": [
      {
        "text": "\\(7\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(7\\) outcomes. Added the \\(2\\) coin faces and the \\(5\\) sections \\((2 + 5 = 7)\\); each coin face goes with every section, so \\(2 × 5 = 10\\) outcomes.",
        "misconceptionId": "G7-ONESTAGE:w5-A"
      },
      {
        "text": "\\(10\\) outcomes",
        "correct": true,
        "feedback": "Correct. Each of the \\(2\\) coin faces goes with each of the \\(5\\) sections, so there are \\(2 × 5 = 10\\) outcomes."
      },
      {
        "text": "\\(5\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(5\\) outcomes. Counted only the spinner's outcomes; the coin has outcomes too, and each coin face goes with every section, so \\(2 × 5 = 10\\) outcomes.",
        "misconceptionId": "G7-ONESTAGE:w5-C"
      },
      {
        "text": "\\(20\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(20\\) outcomes. Counted every outcome twice, once with the coin first and once with the spinner first; H3 and 3H are the same outcome, so \\(2 × 5 = 10\\) outcomes.",
        "misconceptionId": "G7-COUNT:w5-D"
      }
    ],
    "retryHint": "List the coin faces and pair each one with every spinner number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ONESTAGE:w5-A",
        "description": "Chose \\(7\\) outcomes",
        "rootCause": "Only One Stage Counted (Combined Events) — Added the \\(2\\) coin faces and the \\(5\\) sections \\((2 + 5 = 7)\\); each coin face goes with every section, so \\(2 × 5 = 10\\) outcomes.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-ONESTAGE:w5-C",
        "description": "Chose \\(5\\) outcomes",
        "rootCause": "Only One Stage Counted (Combined Events) — Counted only the spinner's outcomes; the coin has outcomes too, and each coin face goes with every section, so \\(2 × 5 = 10\\) outcomes.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-COUNT:w5-D",
        "description": "Chose \\(20\\) outcomes",
        "rootCause": "Counting Off-By-One — Counted every outcome twice, once with the coin first and once with the spinner first; H3 and 3H are the same outcome, so \\(2 × 5 = 10\\) outcomes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "A coin is tossed and a die is rolled in a game played \\(60\\) times. How many rolls are expected to show a head and a six? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: first is H and second is \\(6\\)",
    "options": [
      {
        "text": "\\(30\\) rolls",
        "correct": false,
        "feedback": "Chose \\(30\\) rolls. Used only the coin \\((\\frac{1}{2} × 60 = 30)\\); a head and a six is \\(1\\) outcome of \\(12\\), so \\(\\frac{1}{12} × 60 = 5\\) rolls.",
        "misconceptionId": "G7-EXPPROB:w6-A"
      },
      {
        "text": "\\(1\\) roll",
        "correct": false,
        "feedback": "Chose \\(1\\) roll. Gave the number of favourable outcomes \\((1)\\), not how many rolls are expected; \\(\\frac{1}{12}\\) of \\(60\\) rolls is \\(5\\) rolls.",
        "misconceptionId": "G7-EXPPROB:w6-B"
      },
      {
        "text": "\\(5\\) rolls",
        "correct": true,
        "feedback": "Correct. The coin and the die give \\(2 × 6 = 12\\) outcomes and only H6 shows a head and a six, so the probability is \\(\\frac{1}{12}\\) and \\(\\frac{1}{12} × 60 = 5\\) rolls."
      },
      {
        "text": "\\(55\\) rolls",
        "correct": false,
        "feedback": "Chose \\(55\\) rolls. Found the rolls that do not show a head and a six \\((\\frac{11}{12} × 60 = 55)\\); the question asks for the rolls that do, \\(\\frac{1}{12} × 60 = 5\\).",
        "misconceptionId": "G7-WRONGQ:w6-D"
      }
    ],
    "retryHint": "List the outcomes of the coin and the die before you count.",
    "backward": "No Stage 7 source covers an expected count from a sample space; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:w6-A",
        "description": "Chose \\(30\\) rolls",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Used only the coin \\((\\frac{1}{2} × 60 = 30)\\); a head and a six is \\(1\\) outcome of \\(12\\), so \\(\\frac{1}{12} × 60 = 5\\) rolls.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:w6-B",
        "description": "Chose \\(1\\) roll",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Gave the number of favourable outcomes \\((1)\\), not how many rolls are expected; \\(\\frac{1}{12}\\) of \\(60\\) rolls is \\(5\\) rolls.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-WRONGQ:w6-D",
        "description": "Chose \\(55\\) rolls",
        "rootCause": "Wrong Value Reported — Found the rolls that do not show a head and a six \\((\\frac{11}{12} × 60 = 55)\\); the question asks for the rolls that do, \\(\\frac{1}{12} × 60 = 5\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "The probability of rain is \\(0.9\\). Write it as a percentage.",
    "options": [
      {
        "text": "\\(0.9\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.9\\%\\). Put a percent sign after \\(0.9\\) and did not multiply by \\(100\\); \\(0.9 × 100 = 90\\%\\).",
        "misconceptionId": "G7-SIGN:w7-A"
      },
      {
        "text": "\\(9\\%\\)",
        "correct": false,
        "feedback": "Chose \\(9\\%\\). Read \\(0.9\\) as \\(9\\) hundredths; \\(0.9\\) is \\(9\\) tenths, and \\(0.9 × 100 = 90\\%\\).",
        "misconceptionId": "G7-PROBFORM:w7-B"
      },
      {
        "text": "\\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\). Found \\(1 − 0.9\\), the part that is left over; the percentage for \\(0.9\\) itself is \\(90\\%\\).",
        "misconceptionId": "G7-REMAINDER:w7-C"
      },
      {
        "text": "\\(90\\%\\)",
        "correct": true,
        "feedback": "Correct. A percentage is out of \\(100\\), so \\(0.9 × 100 = 90\\%\\)."
      }
    ],
    "retryHint": "A percentage is a number out of \\(100\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:w7-A",
        "description": "Chose \\(0.9\\%\\)",
        "rootCause": "Sign Error (Negative Numbers) — Put a percent sign after \\(0.9\\) and did not multiply by \\(100\\); \\(0.9 × 100 = 90\\%\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-PROBFORM:w7-B",
        "description": "Chose \\(9\\%\\)",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Read \\(0.9\\) as \\(9\\) hundredths; \\(0.9\\) is \\(9\\) tenths, and \\(0.9 × 100 = 90\\%\\).",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      },
      {
        "misconceptionId": "G7-REMAINDER:w7-C",
        "description": "Chose \\(10\\%\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Found \\(1 − 0.9\\), the part that is left over; the percentage for \\(0.9\\) itself is \\(90\\%\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "A coin and a \\(4\\)-sector spinner give this grid. What is the probability that the result is H2 or H3? Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\); H — H1, H2, H3, H4; T — T1, T2, T3, T4 Event: result is H2 or H3",
    "options": [
      {
        "text": "\\(2\\) out of \\(8\\)",
        "correct": true,
        "feedback": "Correct. The cells H2 and H3 are \\(2\\) of the \\(8\\) cells, so the probability is \\(2\\) out of \\(8\\)."
      },
      {
        "text": "\\(1\\) out of \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) out of \\(8\\). Counted only one of the two cells; both H2 and H3 are in the event, so \\(2\\) cells out of \\(8\\).",
        "misconceptionId": "G7-TWOWAY:w8-B"
      },
      {
        "text": "\\(6\\) out of \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) out of \\(8\\). Counted the cells that are not H2 or H3 \\((8 − 2 = 6)\\); the event has \\(2\\) cells out of \\(8\\).",
        "misconceptionId": "G7-TWOWAY:w8-C"
      },
      {
        "text": "\\(2\\) out of \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) out of \\(4\\). Counted the \\(2\\) cells correctly but shared them over the \\(4\\) sectors; the grid has \\(2 × 4 = 8\\) cells.",
        "misconceptionId": "G7-MEANCOUNT:w8-D"
      }
    ],
    "retryHint": "Find the cells named in the event, then count all the cells.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:w8-B",
        "description": "Chose \\(1\\) out of \\(8\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted only one of the two cells; both H2 and H3 are in the event, so \\(2\\) cells out of \\(8\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:w8-C",
        "description": "Chose \\(6\\) out of \\(8\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted the cells that are not H2 or H3 \\((8 − 2 = 6)\\); the event has \\(2\\) cells out of \\(8\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w8-D",
        "description": "Chose \\(2\\) out of \\(4\\)",
        "rootCause": "Mean Shared by the Wrong Count — Counted the \\(2\\) cells correctly but shared them over the \\(4\\) sectors; the grid has \\(2 × 4 = 8\\) cells.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "Meena takes one marble from the bag without looking. What is the probability of the event? List: red, blue, green, red, yellow, blue, red, green Event: red",
    "options": [
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Put the \\(3\\) red marbles over the \\(5\\) marbles that are not red; the probability is over all \\(8\\) marbles, \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-PROBTOTAL:d1-A"
      },
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": true,
        "feedback": "Correct. There are \\(3\\) red marbles among \\(8\\) marbles, so the probability of red is \\(\\frac{3}{8}\\)."
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Found the probability of a marble that is not red (\\(5\\) of \\(8\\)); red is \\(3\\) of \\(8\\).",
        "misconceptionId": "G7-PROBEVENT:d1-C"
      },
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\). Treated red as one marble out of \\(8\\); red appears \\(3\\) times in the list, so the probability is \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-WRONGOP:d1-D"
      }
    ],
    "backward": "The theoretical probability of equally likely outcomes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d1-A",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(3\\) red marbles over the \\(5\\) marbles that are not red; the probability is over all \\(8\\) marbles, \\(\\frac{3}{8}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d1-C",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of a marble that is not red (\\(5\\) of \\(8\\)); red is \\(3\\) of \\(8\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d1-D",
        "description": "Chose \\(\\frac{1}{8}\\)",
        "rootCause": "Wrong Operation Substituted — Treated red as one marble out of \\(8\\); red appears \\(3\\) times in the list, so the probability is \\(\\frac{3}{8}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "The grid shows the sum of two spinners. What is the probability that the result is \\(7\\)? Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\); \\(1\\) — \\(2\\), \\(3\\), \\(4\\), \\(5\\); \\(2\\) — \\(3\\), \\(4\\), \\(5\\), \\(6\\); \\(3\\) — \\(4\\), \\(5\\), \\(6\\), \\(7\\); \\(4\\) — \\(5\\), \\(6\\), \\(7\\), \\(8\\) Event: result is \\(7\\)",
    "options": [
      {
        "text": "\\(7\\) out of \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) out of \\(16\\). Used the value \\(7\\) as the number of cells; the cells that show \\(7\\) are counted, and there are \\(2\\) of them out of \\(16\\).",
        "misconceptionId": "G7-TWOWAY:d2-A"
      },
      {
        "text": "\\(2\\) out of \\(14\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) out of \\(14\\). Shared the \\(2\\) cells over the \\(14\\) cells that do not show \\(7\\); the probability shares them over all \\(16\\) cells.",
        "misconceptionId": "G7-MEANCOUNT:d2-B"
      },
      {
        "text": "\\(1\\) out of \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) out of \\(16\\). Counted the \\(7\\) in the third row and missed the \\(7\\) in the fourth row; there are \\(2\\) cells that show \\(7\\).",
        "misconceptionId": "G7-TWOWAY:d2-C"
      },
      {
        "text": "\\(2\\) out of \\(16\\)",
        "correct": true,
        "feedback": "Correct. The cells \\(3\\) and \\(4\\), \\(4\\) and \\(3\\) show \\(7\\), so \\(2\\) of the \\(16\\) cells make the event."
      }
    ],
    "backward": "No Stage 7 source covers reading a probability from a sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d2-A",
        "description": "Chose \\(7\\) out of \\(16\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Used the value \\(7\\) as the number of cells; the cells that show \\(7\\) are counted, and there are \\(2\\) of them out of \\(16\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d2-B",
        "description": "Chose \\(2\\) out of \\(14\\)",
        "rootCause": "Mean Shared by the Wrong Count — Shared the \\(2\\) cells over the \\(14\\) cells that do not show \\(7\\); the probability shares them over all \\(16\\) cells.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-TWOWAY:d2-C",
        "description": "Chose \\(1\\) out of \\(16\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted the \\(7\\) in the third row and missed the \\(7\\) in the fourth row; there are \\(2\\) cells that show \\(7\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "The probability that Asha's team wins the toss is \\(\\frac{4}{13}\\). Find the probability that it does not win the toss.",
    "options": [
      {
        "text": "\\(\\frac{4}{13}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{13}\\). Gave the probability of winning the toss itself; not winning is what is left of \\(1\\), so \\(1 − \\frac{4}{13} = \\frac{9}{13}\\).",
        "misconceptionId": "G7-COMPLEMENT:d3-A"
      },
      {
        "text": "\\(\\frac{9}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{17}\\). Found \\(13 − 4 = 9\\) but put it over \\(13 + 4 = 17\\); the whole is still \\(13\\) equal parts, so not winning is \\(\\frac{9}{13}\\).",
        "misconceptionId": "G7-OTHER:d3-B"
      },
      {
        "text": "\\(\\frac{9}{13}\\)",
        "correct": true,
        "feedback": "Correct. Winning and not winning cover every outcome, so the probability of not winning is \\(1 − \\frac{4}{13} = \\frac{9}{13}\\)."
      },
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\). Compared the \\(4\\) ways of winning with the \\(9\\) ways of not winning; a probability is over all \\(13\\) parts, so not winning is \\(\\frac{9}{13}\\).",
        "misconceptionId": "G7-PROBTOTAL:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of an event not happening; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d3-A",
        "description": "Chose \\(\\frac{4}{13}\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave the probability of winning the toss itself; not winning is what is left of \\(1\\), so \\(1 − \\frac{4}{13} = \\frac{9}{13}\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-OTHER:d3-B",
        "description": "Chose \\(\\frac{9}{17}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found \\(13 − 4 = 9\\) but put it over \\(13 + 4 = 17\\); the whole is still \\(13\\) equal parts, so not winning is \\(\\frac{9}{13}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d3-D",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Compared the \\(4\\) ways of winning with the \\(9\\) ways of not winning; a probability is over all \\(13\\) parts, so not winning is \\(\\frac{9}{13}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "A spinner is spun \\(100\\) times. Find the relative frequency of red. Event: red<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 296\" width=\"222\" height=\"296\" role=\"img\" aria-label=\"A vertical bar chart titled “Results of 100 spins”, showing spins for red, blue and green; one square is 5 spins and the axis is numbered every 5 from 0 to 50; values: blue 45, green 20; the bar for red is drawn 7 squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Results of 100 spins”, showing spins for red, blue and green; one square is 5 spins and the axis is numbered every 5 from 0 to 50; values: blue 45, green 20; the bar for red is drawn 7 squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"222\" height=\"296\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"111\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of 100 spins</text>\n<line class=\"grid\" x1=\"38.44\" y1=\"264\" x2=\"206.44\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"244\" x2=\"206.44\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"224\" x2=\"206.44\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"204\" x2=\"206.44\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"184\" x2=\"206.44\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"164\" x2=\"206.44\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"144\" x2=\"206.44\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"124\" x2=\"206.44\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"104\" x2=\"206.44\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"84\" x2=\"206.44\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"38.44\" y1=\"64\" x2=\"206.44\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"15.56\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">spins</text>\n<text class=\"tick\" x=\"32.44\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"32.44\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"32.44\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"32.44\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"32.44\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"32.44\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"32.44\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"32.44\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"32.44\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"32.44\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"32.44\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"cat-label\" x=\"66.44\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"cat-label\" x=\"122.44\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"cat-label\" x=\"178.44\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<rect class=\"bar\" data-cat=\"red\" x=\"50.44\" y=\"124\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" x=\"106.44\" y=\"84\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"green\" x=\"162.44\" y=\"184\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"38.44\" y1=\"264\" x2=\"206.44\" y2=\"264\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"38.44\" y1=\"264\" x2=\"38.44\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(0.35\\)",
        "correct": true,
        "feedback": "Correct. The red bar reaches \\(7\\) squares of \\(5\\) spins, so red came up \\(7 × 5 = 35\\) times in the \\(100\\) spins and the relative frequency is \\(35 ÷ 100 = 0.35\\)."
      },
      {
        "text": "\\(0.45\\)",
        "correct": false,
        "feedback": "Chose \\(0.45\\). Read the blue bar (\\(45\\) spins) and not the red bar; red is \\(35\\) spins, so the relative frequency of red is \\(35 ÷ 100 = 0.35\\).",
        "misconceptionId": "G7-BARREAD:d4-B"
      },
      {
        "text": "\\(0.70\\)",
        "correct": false,
        "feedback": "Chose \\(0.70\\). Counted each square of the red bar as \\(10\\) spins; each square is \\(5\\) spins, so the bar shows \\(7 × 5 = 35\\) spins and \\(35 ÷ 100 = 0.35\\).",
        "misconceptionId": "G7-BARREAD:d4-C"
      },
      {
        "text": "\\(0.65\\)",
        "correct": false,
        "feedback": "Chose \\(0.65\\). Found the relative frequency of not red (\\(100 − 35 = 65\\), then \\(65 ÷ 100 = 0.65\\)); red is the bar of \\(35\\) spins, so \\(35 ÷ 100 = 0.35\\).",
        "misconceptionId": "G7-BARREAD:d4-D"
      }
    ],
    "backward": "Experimental probability from the results of trials, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d4-B",
        "description": "Chose \\(0.45\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the blue bar (\\(45\\) spins) and not the red bar; red is \\(35\\) spins, so the relative frequency of red is \\(35 ÷ 100 = 0.35\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d4-C",
        "description": "Chose \\(0.70\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Counted each square of the red bar as \\(10\\) spins; each square is \\(5\\) spins, so the bar shows \\(7 × 5 = 35\\) spins and \\(35 ÷ 100 = 0.35\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d4-D",
        "description": "Chose \\(0.65\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Found the relative frequency of not red (\\(100 − 35 = 65\\), then \\(65 ÷ 100 = 0.65\\)); red is the bar of \\(35\\) spins, so \\(35 ÷ 100 = 0.35\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Meena lists the outcomes of a coin toss and a \\(3\\)-section spinner. Which outcome is missing? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\) Listed: H1, H2, H3, T1, T3",
    "options": [
      {
        "text": "H1 is missing",
        "correct": false,
        "feedback": "Chose H1 is missing. Looked at the start of the list, but H1 is written first; the tail row jumps from T1 to T3, so T2 is missing.",
        "misconceptionId": "G7-TWOWAY:d5-A"
      },
      {
        "text": "T4 is missing",
        "correct": false,
        "feedback": "Chose T4 is missing. Named an outcome the spinner cannot give; the spinner has only \\(3\\) sections, so the outcomes end at T3 and the missing one is T2.",
        "misconceptionId": "G7-INCOMPLETE:d5-B"
      },
      {
        "text": "T3 is missing",
        "correct": false,
        "feedback": "Chose T3 is missing. Looked at the end of the list, but T3 is written last; the tail row jumps from T1 to T3, so T2 is missing.",
        "misconceptionId": "G7-TWOWAY:d5-C"
      },
      {
        "text": "T2 is missing",
        "correct": true,
        "feedback": "Correct. The \\(6\\) outcomes are H1, H2, H3, T1, T2, T3, and the list has H1, H2, H3, T1, T3, so T2 is missing."
      }
    ],
    "backward": "No Stage 7 source covers finding a missing outcome in a list; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d5-A",
        "description": "Chose H1 is missing",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Looked at the start of the list, but H1 is written first; the tail row jumps from T1 to T3, so T2 is missing.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d5-B",
        "description": "Chose T4 is missing",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named an outcome the spinner cannot give; the spinner has only \\(3\\) sections, so the outcomes end at T3 and the missing one is T2.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TWOWAY:d5-C",
        "description": "Chose T3 is missing",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Looked at the end of the list, but T3 is written last; the tail row jumps from T1 to T3, so T2 is missing.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two dice are rolled. Find the probability that the sum is not \\(11\\). List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: sum is \\(11\\)",
    "options": [
      {
        "text": "\\(\\frac{1}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{18}\\). Gave the probability of a sum of \\(11\\) itself (\\(2\\) outcomes out of \\(36\\)); the question asks for not a sum of \\(11\\), so \\(1 − \\frac{1}{18} = \\frac{17}{18}\\).",
        "misconceptionId": "G7-WRONGQ:d6-A"
      },
      {
        "text": "\\(\\frac{17}{18}\\)",
        "correct": true,
        "feedback": "Correct. A sum of \\(11\\) is (\\(5\\), \\(6\\)) or (\\(6\\), \\(5\\)), which is \\(2\\) of the \\(36\\) outcomes, so the probability of \\(11\\) is \\(\\frac{2}{36} = \\frac{1}{18}\\) and the probability of not \\(11\\) is \\(1 − \\frac{1}{18} = \\frac{17}{18}\\)."
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Took the sample space as \\(12\\) \\((6 + 6)\\) and found \\(10\\) of them; two dice give \\(6 × 6 = 36\\) outcomes, and \\(34\\) of them are not a sum of \\(11\\), so \\(\\frac{34}{36} = \\frac{17}{18}\\).",
        "misconceptionId": "G7-SAMPLE:d6-C"
      },
      {
        "text": "\\(\\frac{35}{36}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{35}{36}\\). Counted only one outcome for a sum of \\(11\\) and missed the other order; there are \\(2\\), so the probability of not \\(11\\) is \\(\\frac{34}{36} = \\frac{17}{18}\\).",
        "misconceptionId": "G7-PROBEVENT:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of an event not happening with two dice; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d6-A",
        "description": "Chose \\(\\frac{1}{18}\\)",
        "rootCause": "Wrong Value Reported — Gave the probability of a sum of \\(11\\) itself (\\(2\\) outcomes out of \\(36\\)); the question asks for not a sum of \\(11\\), so \\(1 − \\frac{1}{18} = \\frac{17}{18}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-SAMPLE:d6-C",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Biased or Too-Small Sample Trusted — Took the sample space as \\(12\\) \\((6 + 6)\\) and found \\(10\\) of them; two dice give \\(6 × 6 = 36\\) outcomes, and \\(34\\) of them are not a sum of \\(11\\), so \\(\\frac{34}{36} = \\frac{17}{18}\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d6-D",
        "description": "Chose \\(\\frac{35}{36}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted only one outcome for a sum of \\(11\\) and missed the other order; there are \\(2\\), so the probability of not \\(11\\) is \\(\\frac{34}{36} = \\frac{17}{18}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "The probability that Ravi's bus is late is \\(\\frac{1}{6}\\). How likely is it that the bus is late?",
    "options": [
      {
        "text": "unlikely: \\(\\frac{1}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{6}\\) is more than \\(0\\) but well below \\(\\frac{1}{2}\\), so a late bus is unlikely."
      },
      {
        "text": "even chance: \\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose even chance: \\(\\frac{1}{6}\\). An even chance is a probability of \\(\\frac{1}{2}\\), and \\(\\frac{1}{6}\\) is much smaller than \\(\\frac{1}{2}\\).",
        "misconceptionId": "G7-EQUALLIKELY:d7-B"
      },
      {
        "text": "impossible: \\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose impossible: \\(\\frac{1}{6}\\). Impossible means a probability of \\(0\\), and \\(\\frac{1}{6}\\) is more than \\(0\\), so the bus can be late.",
        "misconceptionId": "G7-LIKELIHOOD:d7-C"
      },
      {
        "text": "likely: \\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose likely: \\(\\frac{1}{6}\\). Likely means a probability above \\(\\frac{1}{2}\\), and \\(\\frac{1}{6}\\) is below \\(\\frac{1}{2}\\).",
        "misconceptionId": "G7-LIKELIHOOD:d7-D"
      }
    ],
    "backward": "The language of probability: impossible, unlikely, even chance, likely and certain, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EQUALLIKELY:d7-B",
        "description": "Chose even chance: \\(\\frac{1}{6}\\)",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — An even chance is a probability of \\(\\frac{1}{2}\\), and \\(\\frac{1}{6}\\) is much smaller than \\(\\frac{1}{2}\\).",
        "remediation": "Colours or numbers are equally likely only if they cover the same number of equal sections. Count the sections or items for each."
      },
      {
        "misconceptionId": "G7-LIKELIHOOD:d7-C",
        "description": "Chose impossible: \\(\\frac{1}{6}\\)",
        "rootCause": "Likelihood Judged Without Checking the Numbers — Impossible means a probability of \\(0\\), and \\(\\frac{1}{6}\\) is more than \\(0\\), so the bus can be late.",
        "remediation": "Impossible: cannot happen. Unlikely: fewer than half. Even chance: exactly half. Likely: more than half. Certain: must happen."
      },
      {
        "misconceptionId": "G7-LIKELIHOOD:d7-D",
        "description": "Chose likely: \\(\\frac{1}{6}\\)",
        "rootCause": "Likelihood Judged Without Checking the Numbers — Likely means a probability above \\(\\frac{1}{2}\\), and \\(\\frac{1}{6}\\) is below \\(\\frac{1}{2}\\).",
        "remediation": "Impossible: cannot happen. Unlikely: fewer than half. Even chance: exactly half. Likely: more than half. Certain: must happen."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "A coin and a die give this grid. What is the probability that the result is T5? Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\); H — H1, H2, H3, H4, H5, H6; T — T1, T2, T3, T4, T5, T6 Event: result is T5",
    "options": [
      {
        "text": "\\(1\\) out of \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) out of \\(6\\). Looked at the die only (\\(5\\) is \\(1\\) of \\(6\\) faces); the grid has \\(12\\) cells and T5 is \\(1\\) of them.",
        "misconceptionId": "G7-TWOWAY:d8-A"
      },
      {
        "text": "\\(7\\) out of \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) out of \\(12\\). Counted every T cell and the H5 cell (T or \\(5\\)); only T5 shows T and \\(5\\), so \\(1\\) cell.",
        "misconceptionId": "G7-TWOWAY:d8-B"
      },
      {
        "text": "\\(1\\) out of \\(12\\)",
        "correct": true,
        "feedback": "Correct. Only the cell T5 is the event, and the grid has \\(2 × 6 = 12\\) cells, so the probability is \\(1\\) out of \\(12\\)."
      },
      {
        "text": "\\(1\\) out of \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) out of \\(2\\). Looked at the coin only (T is \\(1\\) of \\(2\\) faces); the grid has \\(12\\) cells and T5 is \\(1\\) of them.",
        "misconceptionId": "G7-TWOWAY:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a probability from a sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d8-A",
        "description": "Chose \\(1\\) out of \\(6\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Looked at the die only (\\(5\\) is \\(1\\) of \\(6\\) faces); the grid has \\(12\\) cells and T5 is \\(1\\) of them.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:d8-B",
        "description": "Chose \\(7\\) out of \\(12\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted every T cell and the H5 cell (T or \\(5\\)); only T5 shows T and \\(5\\), so \\(1\\) cell.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:d8-D",
        "description": "Chose \\(1\\) out of \\(2\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Looked at the coin only (T is \\(1\\) of \\(2\\) faces); the grid has \\(12\\) cells and T5 is \\(1\\) of them.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A bag holds marbles. One is picked without looking. Find the probability that it is not red. List: red, red, red, red, red, blue, blue, blue, green, green, green, green, green, green Event: red",
    "options": [
      {
        "text": "\\(\\frac{5}{14}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{14}\\). Gave the probability of red itself; not red is every marble except the \\(5\\) red ones, \\(14 − 5 = 9\\) marbles, so \\(\\frac{9}{14}\\).",
        "misconceptionId": "G7-COMPLEMENT:d9-A"
      },
      {
        "text": "\\(\\frac{3}{14}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{14}\\). Took not red to mean blue; not red is blue and green together, \\(3 + 6 = 9\\) marbles, so \\(\\frac{9}{14}\\).",
        "misconceptionId": "G7-AVGTYPE:d9-B"
      },
      {
        "text": "\\(\\frac{9}{14}\\)",
        "correct": true,
        "feedback": "Correct. There are \\(5\\) red marbles among \\(14\\), so \\(14 − 5 = 9\\) marbles are not red and the probability is \\(\\frac{9}{14}\\)."
      },
      {
        "text": "\\(\\frac{5}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{9}\\). Compared the \\(5\\) red marbles with the \\(9\\) that are not red; a probability is over all \\(14\\) marbles, so it is \\(\\frac{9}{14}\\).",
        "misconceptionId": "G7-PROBTOTAL:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of not an event from a list of outcomes; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d9-A",
        "description": "Chose \\(\\frac{5}{14}\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave the probability of red itself; not red is every marble except the \\(5\\) red ones, \\(14 − 5 = 9\\) marbles, so \\(\\frac{9}{14}\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d9-B",
        "description": "Chose \\(\\frac{3}{14}\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Took not red to mean blue; not red is blue and green together, \\(3 + 6 = 9\\) marbles, so \\(\\frac{9}{14}\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d9-D",
        "description": "Chose \\(\\frac{5}{9}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Compared the \\(5\\) red marbles with the \\(9\\) that are not red; a probability is over all \\(14\\) marbles, so it is \\(\\frac{9}{14}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "The spinner is spun \\(40\\) times. How many times is blue expected? Spinner: red, blue, blue, green, blue Event: blue",
    "options": [
      {
        "text": "\\(16\\) times",
        "correct": false,
        "feedback": "Chose \\(16\\) times. Used the \\(2\\) sectors that are not blue \\((\\frac{2}{5} × 40 = 16)\\); blue is \\(3\\) of the \\(5\\) sectors, so \\(\\frac{3}{5} × 40 = 24\\).",
        "misconceptionId": "G7-PROBTOTAL:d10-A"
      },
      {
        "text": "\\(8\\) times",
        "correct": false,
        "feedback": "Chose \\(8\\) times. Divided the \\(40\\) spins by the \\(5\\) sectors \\((40 ÷ 5 = 8)\\), the count for one sector; blue has \\(3\\) sectors, so \\(3 × 8 = 24\\).",
        "misconceptionId": "G7-MEANCOUNT:d10-B"
      },
      {
        "text": "\\(3\\) times",
        "correct": false,
        "feedback": "Chose \\(3\\) times. Gave the number of blue sectors and not the count in \\(40\\) spins; the probability of blue is \\(\\frac{3}{5}\\), so \\(\\frac{3}{5} × 40 = 24\\).",
        "misconceptionId": "G7-MEANCOUNT:d10-C"
      },
      {
        "text": "\\(24\\) times",
        "correct": true,
        "feedback": "Correct. \\(3\\) of the \\(5\\) equal sectors are blue, so the probability of blue is \\(\\frac{3}{5}\\) and the expected count is \\(\\frac{3}{5} × 40 = 24\\) times."
      }
    ],
    "backward": "No Stage 7 source covers finding an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d10-A",
        "description": "Chose \\(16\\) times",
        "rootCause": "Probability Not Put Over All the Outcomes — Used the \\(2\\) sectors that are not blue \\((\\frac{2}{5} × 40 = 16)\\); blue is \\(3\\) of the \\(5\\) sectors, so \\(\\frac{3}{5} × 40 = 24\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d10-B",
        "description": "Chose \\(8\\) times",
        "rootCause": "Mean Shared by the Wrong Count — Divided the \\(40\\) spins by the \\(5\\) sectors \\((40 ÷ 5 = 8)\\), the count for one sector; blue has \\(3\\) sectors, so \\(3 × 8 = 24\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d10-C",
        "description": "Chose \\(3\\) times",
        "rootCause": "Mean Shared by the Wrong Count — Gave the number of blue sectors and not the count in \\(40\\) spins; the probability of blue is \\(\\frac{3}{5}\\), so \\(\\frac{3}{5} × 40 = 24\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A canteen meal is one main and one side. How many different meals can be made? List A: dal, rajma, paneer List B: rice, roti, naan, paratha",
    "options": [
      {
        "text": "\\(7\\) choices",
        "correct": false,
        "feedback": "Chose \\(7\\) choices. Added the \\(3\\) mains and the \\(4\\) sides \\((3 + 4 = 7)\\); each main goes with every side, so \\(3 × 4 = 12\\) choices.",
        "misconceptionId": "G7-ONESTAGE:d11-A"
      },
      {
        "text": "\\(12\\) choices",
        "correct": true,
        "feedback": "Correct. Each of the \\(3\\) mains goes with each of the \\(4\\) sides, so there are \\(3 × 4 = 12\\) choices."
      },
      {
        "text": "\\(24\\) choices",
        "correct": false,
        "feedback": "Chose \\(24\\) choices. Counted each meal twice, once as main then side and once as side then main; a meal is one main with one side, so \\(3 × 4 = 12\\) choices.",
        "misconceptionId": "G7-COUNT:d11-C"
      },
      {
        "text": "\\(4\\) choices",
        "correct": false,
        "feedback": "Chose \\(4\\) choices. Counted only the sides; each of the \\(3\\) mains goes with all \\(4\\) sides, so \\(3 × 4 = 12\\) choices.",
        "misconceptionId": "G7-COUNT:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers counting the outcomes of two stages; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ONESTAGE:d11-A",
        "description": "Chose \\(7\\) choices",
        "rootCause": "Only One Stage Counted (Combined Events) — Added the \\(3\\) mains and the \\(4\\) sides \\((3 + 4 = 7)\\); each main goes with every side, so \\(3 × 4 = 12\\) choices.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-COUNT:d11-C",
        "description": "Chose \\(24\\) choices",
        "rootCause": "Counting Off-By-One — Counted each meal twice, once as main then side and once as side then main; a meal is one main with one side, so \\(3 × 4 = 12\\) choices.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d11-D",
        "description": "Chose \\(4\\) choices",
        "rootCause": "Counting Off-By-One — Counted only the sides; each of the \\(3\\) mains goes with all \\(4\\) sides, so \\(3 × 4 = 12\\) choices.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "A coin is tossed and a die is rolled in a game played \\(72\\) times. How many games are expected to show a head and an even number? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: first is H and second is even",
    "options": [
      {
        "text": "\\(18\\) games",
        "correct": true,
        "feedback": "Correct. The \\(12\\) outcomes include H2, H4 and H6 for a head and an even number, so the probability is \\(\\frac{3}{12} = \\frac{1}{4}\\) and \\(\\frac{1}{4} × 72 = 18\\) games."
      },
      {
        "text": "\\(12\\) games",
        "correct": false,
        "feedback": "Chose \\(12\\) games. Counted only H2 and H4 and left out H6 \\((\\frac{2}{12} × 72 = 12)\\); \\(3\\) outcomes show a head and an even number, so \\(\\frac{3}{12} × 72 = 18\\) games.",
        "misconceptionId": "G7-COUNT:d12-B"
      },
      {
        "text": "\\(54\\) games",
        "correct": false,
        "feedback": "Chose \\(54\\) games. Found the games that do not show the event \\((\\frac{3}{4} × 72 = 54)\\); the question asks for the games that do, \\(\\frac{1}{4} × 72 = 18\\).",
        "misconceptionId": "G7-WRONGQ:d12-C"
      },
      {
        "text": "\\(36\\) games",
        "correct": false,
        "feedback": "Chose \\(36\\) games. Used only the coin \\((\\frac{1}{2} × 72 = 36)\\); a head and an even number is \\(3\\) outcomes of \\(12\\), so \\(\\frac{1}{4} × 72 = 18\\) games.",
        "misconceptionId": "G7-INCOMPLETE:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers an expected count from a sample space; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d12-B",
        "description": "Chose \\(12\\) games",
        "rootCause": "Counting Off-By-One — Counted only H2 and H4 and left out H6 \\((\\frac{2}{12} × 72 = 12)\\); \\(3\\) outcomes show a head and an even number, so \\(\\frac{3}{12} × 72 = 18\\) games.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WRONGQ:d12-C",
        "description": "Chose \\(54\\) games",
        "rootCause": "Wrong Value Reported — Found the games that do not show the event \\((\\frac{3}{4} × 72 = 54)\\); the question asks for the games that do, \\(\\frac{1}{4} × 72 = 18\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d12-D",
        "description": "Chose \\(36\\) games",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the coin \\((\\frac{1}{2} × 72 = 36)\\); a head and an even number is \\(3\\) outcomes of \\(12\\), so \\(\\frac{1}{4} × 72 = 18\\) games.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "The probability of picking a blue counter is \\(\\frac{3}{10}\\). Write it as a percentage.",
    "options": [
      {
        "text": "\\(3\\%\\)",
        "correct": false,
        "feedback": "Chose \\(3\\%\\). Used the top number of \\(\\frac{3}{10}\\) as the percentage; \\(\\frac{3}{10}\\) is \\(30\\) out of \\(100\\), which is \\(30\\%\\).",
        "misconceptionId": "G7-PROBFORM:d13-A"
      },
      {
        "text": "\\(70\\%\\)",
        "correct": false,
        "feedback": "Chose \\(70\\%\\). Found \\(1 − \\frac{3}{10}\\), the part that is left over; the percentage for \\(\\frac{3}{10}\\) itself is \\(30\\%\\).",
        "misconceptionId": "G7-REMAINDER:d13-B"
      },
      {
        "text": "\\(0.3\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.3\\%\\). Changed \\(\\frac{3}{10}\\) to the decimal \\(0.3\\) and put a percent sign on it; \\(0.3 × 100 = 30\\%\\).",
        "misconceptionId": "G7-SIGN:d13-C"
      },
      {
        "text": "\\(30\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{10} = \\frac{30}{100}\\), so the probability is \\(30\\%\\)."
      }
    ],
    "backward": "The probability scale from \\(0\\) to \\(1\\) as a fraction, a decimal and a percentage, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBFORM:d13-A",
        "description": "Chose \\(3\\%\\)",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Used the top number of \\(\\frac{3}{10}\\) as the percentage; \\(\\frac{3}{10}\\) is \\(30\\) out of \\(100\\), which is \\(30\\%\\).",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      },
      {
        "misconceptionId": "G7-REMAINDER:d13-B",
        "description": "Chose \\(70\\%\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Found \\(1 − \\frac{3}{10}\\), the part that is left over; the percentage for \\(\\frac{3}{10}\\) itself is \\(30\\%\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G7-SIGN:d13-C",
        "description": "Chose \\(0.3\\%\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed \\(\\frac{3}{10}\\) to the decimal \\(0.3\\) and put a percent sign on it; \\(0.3 × 100 = 30\\%\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "The grid shows the difference of two spinners. What is the probability that the result is \\(1\\)? Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\); \\(1\\) — \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\); \\(2\\) — \\(1\\), \\(0\\), \\(1\\), \\(2\\), \\(3\\); \\(3\\) — \\(2\\), \\(1\\), \\(0\\), \\(1\\), \\(2\\); \\(4\\) — \\(3\\), \\(2\\), \\(1\\), \\(0\\), \\(1\\); \\(5\\) — \\(4\\), \\(3\\), \\(2\\), \\(1\\), \\(0\\) Event: result is \\(1\\)",
    "options": [
      {
        "text": "\\(4\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(25\\). Counted the cells on one side of the diagonal only; the cells on both sides show \\(1\\), so there are \\(8\\).",
        "misconceptionId": "G7-TWOWAY:d14-A"
      },
      {
        "text": "\\(8\\) out of \\(25\\)",
        "correct": true,
        "feedback": "Correct. Eight cells show \\(1\\) (four on each side of the diagonal of zeros), and the grid has \\(25\\) cells, so the probability is \\(8\\) out of \\(25\\)."
      },
      {
        "text": "\\(5\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) out of \\(25\\). Counted the cells that show \\(0\\) (the diagonal); the event is the cells that show \\(1\\), and there are \\(8\\).",
        "misconceptionId": "G7-TWOWAY:d14-C"
      },
      {
        "text": "\\(8\\) out of \\(17\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) out of \\(17\\). Shared the \\(8\\) cells over the \\(17\\) cells that do not show \\(1\\); the probability shares them over all \\(25\\) cells.",
        "misconceptionId": "G7-MEANCOUNT:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a probability from a sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d14-A",
        "description": "Chose \\(4\\) out of \\(25\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted the cells on one side of the diagonal only; the cells on both sides show \\(1\\), so there are \\(8\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:d14-C",
        "description": "Chose \\(5\\) out of \\(25\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted the cells that show \\(0\\) (the diagonal); the event is the cells that show \\(1\\), and there are \\(8\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d14-D",
        "description": "Chose \\(8\\) out of \\(17\\)",
        "rootCause": "Mean Shared by the Wrong Count — Shared the \\(8\\) cells over the \\(17\\) cells that do not show \\(1\\); the probability shares them over all \\(25\\) cells.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "There is a \\(35\\%\\) chance of rain at the school fair. Find the chance that it does not rain.",
    "options": [
      {
        "text": "\\(65\\%\\)",
        "correct": true,
        "feedback": "Correct. Rain and no rain cover every possibility, which together make \\(100\\%\\), so the chance of no rain is \\(100 − 35 = 65\\%\\)."
      },
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Gave the chance of rain itself; the chance of no rain is what is left of \\(100\\%\\), \\(100 − 35 = 65\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:d15-B"
      },
      {
        "text": "\\(75\\%\\)",
        "correct": false,
        "feedback": "Chose \\(75\\%\\). Subtracted \\(25\\) from \\(100\\) instead of \\(35\\), slipping on the tens digit; the chance of rain is \\(35\\%\\), so the chance of no rain is \\(100 − 35 = 65\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:d15-C"
      },
      {
        "text": "\\(135\\%\\)",
        "correct": false,
        "feedback": "Chose \\(135\\%\\). Added the \\(35\\) to \\(100\\); no rain is what is left after taking the \\(35\\%\\) away, \\(100 − 35 = 65\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of an event not happening; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d15-B",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave the chance of rain itself; the chance of no rain is what is left of \\(100\\%\\), \\(100 − 35 = 65\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d15-C",
        "description": "Chose \\(75\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Subtracted \\(25\\) from \\(100\\) instead of \\(35\\), slipping on the tens digit; the chance of rain is \\(35\\%\\), so the chance of no rain is \\(100 − 35 = 65\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d15-D",
        "description": "Chose \\(135\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Added the \\(35\\) to \\(100\\); no rain is what is left after taking the \\(35\\%\\) away, \\(100 − 35 = 65\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "In \\(60\\) throws the relative frequency of a hit is \\(0.35\\). How many throws were hits?",
    "options": [
      {
        "text": "\\(39\\) throws",
        "correct": false,
        "feedback": "Chose \\(39\\) throws. Found the throws that were not hits \\((0.65 × 60 = 39)\\); the hits are \\(0.35 × 60 = 21\\).",
        "misconceptionId": "G7-EXPPROB:d16-A"
      },
      {
        "text": "\\(35\\) throws",
        "correct": false,
        "feedback": "Chose \\(35\\) throws. Read \\(0.35\\) as \\(35\\) hits; \\(0.35\\) is the hits divided by the \\(60\\) throws, so the hits are \\(0.35 × 60 = 21\\).",
        "misconceptionId": "G7-MEANCOUNT:d16-B"
      },
      {
        "text": "\\(21\\) throws",
        "correct": true,
        "feedback": "Correct. The relative frequency is the hits divided by the throws, so the hits are \\(0.35 × 60 = 21\\) throws."
      },
      {
        "text": "\\(25\\) throws",
        "correct": false,
        "feedback": "Chose \\(25\\) throws. Subtracted \\((60 − 35 = 25)\\); the hits are the relative frequency times the throws, \\(0.35 × 60 = 21\\).",
        "misconceptionId": "G7-EXPPROB:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a count from a relative frequency; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:d16-A",
        "description": "Chose \\(39\\) throws",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Found the throws that were not hits \\((0.65 × 60 = 39)\\); the hits are \\(0.35 × 60 = 21\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d16-B",
        "description": "Chose \\(35\\) throws",
        "rootCause": "Mean Shared by the Wrong Count — Read \\(0.35\\) as \\(35\\) hits; \\(0.35\\) is the hits divided by the \\(60\\) throws, so the hits are \\(0.35 × 60 = 21\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-EXPPROB:d16-D",
        "description": "Chose \\(25\\) throws",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Subtracted \\((60 − 35 = 25)\\); the hits are the relative frequency times the throws, \\(0.35 × 60 = 21\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Which way of listing the outcomes of a coin and a \\(3\\)-section spinner (numbered \\(1\\) to \\(3\\)) finds every outcome, with none missed or repeated?",
    "options": [
      {
        "text": "Take H with \\(1\\) and T with \\(2\\), then H with \\(3\\): \\(3\\) outcomes",
        "correct": false,
        "feedback": "Chose Take H with \\(1\\) and T with \\(2\\), then H with \\(3\\): \\(3\\) outcomes. Every coin face must be paired with every number, or outcomes such as H2 and T1 are missed.",
        "misconceptionId": "G7-ONESTAGE:d17-A"
      },
      {
        "text": "Write them in any order as they come to mind, then stop",
        "correct": false,
        "feedback": "Chose Write them in any order as they come to mind, then stop. A list with no order has nothing to check against, so an outcome is easily missed or written twice; a fixed order avoids both.",
        "misconceptionId": "G7-OVERLAP:d17-B"
      },
      {
        "text": "Write H, T, \\(1\\), \\(2\\), \\(3\\) one after another: \\(5\\) outcomes",
        "correct": false,
        "feedback": "Chose Write H, T, \\(1\\), \\(2\\), \\(3\\) one after another: \\(5\\) outcomes. These are the results of the two stages on their own, not outcomes; an outcome is one coin face together with one number.",
        "misconceptionId": "G7-ONESTAGE:d17-C"
      },
      {
        "text": "Take H with \\(1\\), \\(2\\), \\(3\\), then T with \\(1\\), \\(2\\), \\(3\\): \\(6\\) outcomes",
        "correct": true,
        "feedback": "Correct. Keeping H fixed and going through \\(1\\), \\(2\\), \\(3\\), then doing the same for T, gives H1, H2, H3, T1, T2, T3, each once, so \\(3 + 3 = 6\\) outcomes."
      }
    ],
    "backward": "No Stage 7 source covers listing the outcomes of two stages in an organised way; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ONESTAGE:d17-A",
        "description": "Chose Take H with \\(1\\) and T with \\(2\\), then H with \\(3\\): \\(3\\) outcomes",
        "rootCause": "Only One Stage Counted (Combined Events) — Every coin face must be paired with every number, or outcomes such as H2 and T1 are missed.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-OVERLAP:d17-B",
        "description": "Chose Write them in any order as they come to mind, then stop",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — A list with no order has nothing to check against, so an outcome is easily missed or written twice; a fixed order avoids both.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ONESTAGE:d17-C",
        "description": "Chose Write H, T, \\(1\\), \\(2\\), \\(3\\) one after another: \\(5\\) outcomes",
        "rootCause": "Only One Stage Counted (Combined Events) — These are the results of the two stages on their own, not outcomes; an outcome is one coin face together with one number.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two \\(4\\)-sided dice are rolled. Find the probability that the sum is at least \\(7\\). List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Event: sum is at least \\(7\\)",
    "options": [
      {
        "text": "\\(\\frac{3}{13}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{13}\\). Put the \\(3\\) favourable outcomes over the \\(13\\) other outcomes; the probability puts them over all \\(16\\) outcomes, \\(\\frac{3}{16}\\).",
        "misconceptionId": "G7-PROBTOTAL:d18-A"
      },
      {
        "text": "\\(\\frac{13}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{16}\\). Counted the outcomes with a sum of less than \\(7\\) (\\(13\\) of \\(16\\)); the question asks for a sum of at least \\(7\\), which is \\(\\frac{3}{16}\\).",
        "misconceptionId": "G7-WRONGQ:d18-B"
      },
      {
        "text": "\\(\\frac{3}{16}\\)",
        "correct": true,
        "feedback": "Correct. The sums of at least \\(7\\) are (\\(3\\), \\(4\\)), (\\(4\\), \\(3\\)) and (\\(4\\), \\(4\\)), which is \\(3\\) of the \\(4 × 4 = 16\\) outcomes, so the probability is \\(\\frac{3}{16}\\)."
      },
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\). Took the sample space as \\(8\\) \\((4 + 4)\\); two \\(4\\)-sided dice give \\(4 × 4 = 16\\) outcomes, so \\(\\frac{3}{16}\\).",
        "misconceptionId": "G7-SAMPLE:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability from a count of favourable pairs; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d18-A",
        "description": "Chose \\(\\frac{3}{13}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(3\\) favourable outcomes over the \\(13\\) other outcomes; the probability puts them over all \\(16\\) outcomes, \\(\\frac{3}{16}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-WRONGQ:d18-B",
        "description": "Chose \\(\\frac{13}{16}\\)",
        "rootCause": "Wrong Value Reported — Counted the outcomes with a sum of less than \\(7\\) (\\(13\\) of \\(16\\)); the question asks for a sum of at least \\(7\\), which is \\(\\frac{3}{16}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-SAMPLE:d18-D",
        "description": "Chose \\(\\frac{3}{8}\\)",
        "rootCause": "Biased or Too-Small Sample Trusted — Took the sample space as \\(8\\) \\((4 + 4)\\); two \\(4\\)-sided dice give \\(4 × 4 = 16\\) outcomes, so \\(\\frac{3}{16}\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "Bag A and Bag B hold marbles. Which bag makes the event more likely? List A: red, blue, red, green, blue List B: blue, red, green, red, blue, red, green, blue Event: red",
    "options": [
      {
        "text": "Bag B: \\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose Bag B: \\(\\frac{3}{8}\\). Compared the counts of red (\\(3\\) against \\(2\\)) and picked the bag with more; the bags hold different numbers of marbles, and \\(\\frac{3}{8}\\) is less than \\(\\frac{2}{5}\\).",
        "misconceptionId": "G7-MEANCOUNT:d19-A"
      },
      {
        "text": "Bag A: \\(\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. Bag A has \\(2\\) red marbles in \\(5\\), so \\(\\frac{2}{5}\\); Bag B has \\(3\\) in \\(8\\), so \\(\\frac{3}{8}\\). Since \\(\\frac{2}{5} = \\frac{16}{40}\\) and \\(\\frac{3}{8} = \\frac{15}{40}\\), Bag A makes red more likely."
      },
      {
        "text": "Bag A: \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose Bag A: \\(\\frac{2}{3}\\). Put the \\(2\\) red marbles over the \\(3\\) marbles that are not red; the probability is over all \\(5\\) marbles, \\(\\frac{2}{5}\\).",
        "misconceptionId": "G7-PROBTOTAL:d19-C"
      },
      {
        "text": "Bag A: \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose Bag A: \\(\\frac{1}{3}\\). Counted the \\(3\\) colours and gave \\(1\\) over \\(3\\); Bag A has \\(2\\) red marbles among \\(5\\), so the probability is \\(\\frac{2}{5}\\).",
        "misconceptionId": "G7-PROBEVENT:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing the probability of an event in two bags; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEANCOUNT:d19-A",
        "description": "Chose Bag B: \\(\\frac{3}{8}\\)",
        "rootCause": "Mean Shared by the Wrong Count — Compared the counts of red (\\(3\\) against \\(2\\)) and picked the bag with more; the bags hold different numbers of marbles, and \\(\\frac{3}{8}\\) is less than \\(\\frac{2}{5}\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d19-C",
        "description": "Chose Bag A: \\(\\frac{2}{3}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(2\\) red marbles over the \\(3\\) marbles that are not red; the probability is over all \\(5\\) marbles, \\(\\frac{2}{5}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d19-D",
        "description": "Chose Bag A: \\(\\frac{1}{3}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the \\(3\\) colours and gave \\(1\\) over \\(3\\); Bag A has \\(2\\) red marbles among \\(5\\), so the probability is \\(\\frac{2}{5}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "The grid shows the product of a \\(3\\)-sector spinner and a die. What is the probability that the result is a multiple of \\(3\\)? Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\); \\(1\\) — \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\); \\(2\\) — \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(10\\), \\(12\\); \\(3\\) — \\(3\\), \\(6\\), \\(9\\), \\(12\\), \\(15\\), \\(18\\) Event: result is a multiple of \\(3\\)",
    "options": [
      {
        "text": "\\(10\\) out of \\(18\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(3\\) fill \\(2\\) cells in the first row, \\(2\\) in the second and all \\(6\\) in the third, so \\(10\\) of the \\(18\\) cells make the event."
      },
      {
        "text": "\\(8\\) out of \\(18\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) out of \\(18\\). Counted the cells that are not multiples of \\(3\\) \\((18 − 10 = 8)\\); the event has \\(10\\) cells.",
        "misconceptionId": "G7-TWOWAY:d20-B"
      },
      {
        "text": "\\(6\\) out of \\(18\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) out of \\(18\\). Listed each multiple of \\(3\\) once (\\(3\\), \\(6\\), \\(9\\), \\(12\\), \\(15\\), \\(18\\)) and not every cell that shows one; \\(10\\) cells show a multiple of \\(3\\).",
        "misconceptionId": "G7-TWOWAY:d20-C"
      },
      {
        "text": "\\(2\\) out of \\(18\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) out of \\(18\\). Counted only the cells that show \\(3\\); a multiple of \\(3\\) also includes \\(6\\), \\(9\\), \\(12\\), \\(15\\) and \\(18\\), so \\(10\\) cells.",
        "misconceptionId": "G7-TWOWAY:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a probability from a sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d20-B",
        "description": "Chose \\(8\\) out of \\(18\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted the cells that are not multiples of \\(3\\) \\((18 − 10 = 8)\\); the event has \\(10\\) cells.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:d20-C",
        "description": "Chose \\(6\\) out of \\(18\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Listed each multiple of \\(3\\) once (\\(3\\), \\(6\\), \\(9\\), \\(12\\), \\(15\\), \\(18\\)) and not every cell that shows one; \\(10\\) cells show a multiple of \\(3\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:d20-D",
        "description": "Chose \\(2\\) out of \\(18\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted only the cells that show \\(3\\); a multiple of \\(3\\) also includes \\(6\\), \\(9\\), \\(12\\), \\(15\\) and \\(18\\), so \\(10\\) cells.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "The probabilities of the four raffle prizes are shown. Find the missing probability. Probs: pen \\(0.3\\), book \\(0.1\\), ball ☐, bag \\(0.2\\)",
    "options": [
      {
        "text": "\\(0.6\\)",
        "correct": false,
        "feedback": "Chose \\(0.6\\). Added the three known probabilities \\((0.3 + 0.1 + 0.2 = 0.6)\\) and stopped; the missing one is what is left of \\(1\\), \\(1 − 0.6 = 0.4\\).",
        "misconceptionId": "G7-COMPLEMENT:d21-A"
      },
      {
        "text": "\\(0.7\\)",
        "correct": false,
        "feedback": "Chose \\(0.7\\). Took away only the first probability \\((1 − 0.3 = 0.7)\\); all three known ones come off, \\(1 − 0.6 = 0.4\\).",
        "misconceptionId": "G7-INCOMPLETE:d21-B"
      },
      {
        "text": "\\(0.4\\)",
        "correct": true,
        "feedback": "Correct. The known probabilities add to \\(0.3 + 0.1 + 0.2 = 0.6\\) and all four make \\(1\\), so the ball is \\(1 − 0.6 = 0.4\\)."
      },
      {
        "text": "\\(0.5\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\). Left the \\(0.1\\) out of the known total (\\(0.3 + 0.2 = 0.5\\), then \\(1 − 0.5 = 0.5\\)); all three count, so \\(1 − 0.6 = 0.4\\).",
        "misconceptionId": "G7-COMPLEMENT:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing probability from outcomes that make \\(1\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d21-A",
        "description": "Chose \\(0.6\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Added the three known probabilities \\((0.3 + 0.1 + 0.2 = 0.6)\\) and stopped; the missing one is what is left of \\(1\\), \\(1 − 0.6 = 0.4\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d21-B",
        "description": "Chose \\(0.7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the first probability \\((1 − 0.3 = 0.7)\\); all three known ones come off, \\(1 − 0.6 = 0.4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d21-D",
        "description": "Chose \\(0.5\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Left the \\(0.1\\) out of the known total (\\(0.3 + 0.2 = 0.5\\), then \\(1 − 0.5 = 0.5\\)); all three count, so \\(1 − 0.6 = 0.4\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "A fair die is rolled \\(90\\) times. How many times is a number greater than \\(2\\) expected? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: greater than \\(2\\)",
    "options": [
      {
        "text": "\\(30\\) times",
        "correct": false,
        "feedback": "Chose \\(30\\) times. Used the faces \\(1\\) and \\(2\\) \\((\\frac{1}{3} × 90 = 30)\\); greater than \\(2\\) is \\(4\\) of the \\(6\\) faces, so \\(\\frac{2}{3} × 90 = 60\\).",
        "misconceptionId": "G7-WRONGOP:d22-A"
      },
      {
        "text": "\\(4\\) times",
        "correct": false,
        "feedback": "Chose \\(4\\) times. Gave the number of faces greater than \\(2\\) and not the count in \\(90\\) rolls; the probability is \\(\\frac{4}{6} = \\frac{2}{3}\\), so \\(\\frac{2}{3} × 90 = 60\\).",
        "misconceptionId": "G7-MEANCOUNT:d22-B"
      },
      {
        "text": "\\(75\\) times",
        "correct": false,
        "feedback": "Chose \\(75\\) times. Counted the face \\(2\\) as greater than \\(2\\), which makes \\(5\\) faces \\((\\frac{5}{6} × 90 = 75)\\); only \\(3\\), \\(4\\), \\(5\\) and \\(6\\) are greater than \\(2\\), so the probability is \\(\\frac{4}{6} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 90 = 60\\).",
        "misconceptionId": "G7-PROBEVENT:d22-C"
      },
      {
        "text": "\\(60\\) times",
        "correct": true,
        "feedback": "Correct. The faces \\(3\\), \\(4\\), \\(5\\) and \\(6\\) are greater than \\(2\\), so the probability is \\(\\frac{4}{6} = \\frac{2}{3}\\) and the expected count is \\(\\frac{2}{3} × 90 = 60\\) times."
      }
    ],
    "backward": "No Stage 7 source covers finding an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d22-A",
        "description": "Chose \\(30\\) times",
        "rootCause": "Wrong Operation Substituted — Used the faces \\(1\\) and \\(2\\) \\((\\frac{1}{3} × 90 = 30)\\); greater than \\(2\\) is \\(4\\) of the \\(6\\) faces, so \\(\\frac{2}{3} × 90 = 60\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d22-B",
        "description": "Chose \\(4\\) times",
        "rootCause": "Mean Shared by the Wrong Count — Gave the number of faces greater than \\(2\\) and not the count in \\(90\\) rolls; the probability is \\(\\frac{4}{6} = \\frac{2}{3}\\), so \\(\\frac{2}{3} × 90 = 60\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d22-C",
        "description": "Chose \\(75\\) times",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the face \\(2\\) as greater than \\(2\\), which makes \\(5\\) faces \\((\\frac{5}{6} × 90 = 75)\\); only \\(3\\), \\(4\\), \\(5\\) and \\(6\\) are greater than \\(2\\), so the probability is \\(\\frac{4}{6} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 90 = 60\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A coin is tossed and a die is rolled. How many outcomes show an even number? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: second is even",
    "options": [
      {
        "text": "\\(6\\) outcomes",
        "correct": true,
        "feedback": "Correct. The even faces are \\(2\\), \\(4\\) and \\(6\\), and each can come with H or T: H2, H4, H6, T2, T4, T6, so there are \\(6\\) outcomes."
      },
      {
        "text": "\\(12\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(12\\) outcomes. Counted every outcome of the coin and the die \\((2 × 6 = 12)\\); only the outcomes with an even number count, \\(3 × 2 = 6\\).",
        "misconceptionId": "G7-COUNT:d23-B"
      },
      {
        "text": "\\(3\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(3\\) outcomes. Counted only the even faces \\(2\\), \\(4\\) and \\(6\\); each goes with H and with T, so \\(3 × 2 = 6\\) outcomes.",
        "misconceptionId": "G7-COUNT:d23-C"
      },
      {
        "text": "\\(5\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(5\\) outcomes. Added the \\(3\\) even faces and the \\(2\\) coin faces \\((3 + 2 = 5)\\); each even face goes with each coin face, so \\(3 × 2 = 6\\) outcomes.",
        "misconceptionId": "G7-PARITY:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers counting the outcomes that make an event; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d23-B",
        "description": "Chose \\(12\\) outcomes",
        "rootCause": "Counting Off-By-One — Counted every outcome of the coin and the die \\((2 × 6 = 12)\\); only the outcomes with an even number count, \\(3 × 2 = 6\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d23-C",
        "description": "Chose \\(3\\) outcomes",
        "rootCause": "Counting Off-By-One — Counted only the even faces \\(2\\), \\(4\\) and \\(6\\); each goes with H and with T, so \\(3 × 2 = 6\\) outcomes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PARITY:d23-D",
        "description": "Chose \\(5\\) outcomes",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the \\(3\\) even faces and the \\(2\\) coin faces \\((3 + 2 = 5)\\); each even face goes with each coin face, so \\(3 × 2 = 6\\) outcomes.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two coins are tossed together in a game played \\(48\\) times. How many plays are expected to show at least one head? List A: H, T List B: H, T Event: at least one is H",
    "options": [
      {
        "text": "\\(12\\) plays",
        "correct": false,
        "feedback": "Chose \\(12\\) plays. Found the plays with no head \\((\\frac{1}{4} × 48 = 12)\\); the question asks for at least one head, which is the rest, \\(\\frac{3}{4} × 48 = 36\\).",
        "misconceptionId": "G7-COMPLEMENT:d24-A"
      },
      {
        "text": "\\(36\\) plays",
        "correct": true,
        "feedback": "Correct. Only TT has no head, \\(1\\) of the \\(4\\) outcomes, so at least one head is \\(1 − \\frac{1}{4} = \\frac{3}{4}\\) and \\(\\frac{3}{4} × 48 = 36\\) plays."
      },
      {
        "text": "\\(32\\) plays",
        "correct": false,
        "feedback": "Chose \\(32\\) plays. Treated HT and TH as one outcome, which leaves \\(3\\) outcomes with \\(2\\) showing a head \\((\\frac{2}{3} × 48 = 32)\\); HT and TH are different outcomes, so \\(3\\) of the \\(4\\) show a head and \\(\\frac{3}{4} × 48 = 36\\).",
        "misconceptionId": "G7-ONESTAGE:d24-C"
      },
      {
        "text": "\\(24\\) plays",
        "correct": false,
        "feedback": "Chose \\(24\\) plays. Used one coin \\((\\frac{1}{2} × 48 = 24)\\); two coins give \\(4\\) outcomes and \\(3\\) of them show a head, so \\(\\frac{3}{4} × 48 = 36\\).",
        "misconceptionId": "G7-ONESTAGE:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers at least one as \\(1\\) minus none, then an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d24-A",
        "description": "Chose \\(12\\) plays",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the plays with no head \\((\\frac{1}{4} × 48 = 12)\\); the question asks for at least one head, which is the rest, \\(\\frac{3}{4} × 48 = 36\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-ONESTAGE:d24-C",
        "description": "Chose \\(32\\) plays",
        "rootCause": "Only One Stage Counted (Combined Events) — Treated HT and TH as one outcome, which leaves \\(3\\) outcomes with \\(2\\) showing a head \\((\\frac{2}{3} × 48 = 32)\\); HT and TH are different outcomes, so \\(3\\) of the \\(4\\) show a head and \\(\\frac{3}{4} × 48 = 36\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-ONESTAGE:d24-D",
        "description": "Chose \\(24\\) plays",
        "rootCause": "Only One Stage Counted (Combined Events) — Used one coin \\((\\frac{1}{2} × 48 = 24)\\); two coins give \\(4\\) outcomes and \\(3\\) of them show a head, so \\(\\frac{3}{4} × 48 = 36\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "Two bags hold numbered tiles. Which bag makes the event more likely? List A: \\(6\\), \\(2\\), \\(9\\), \\(1\\), \\(8\\), \\(3\\), \\(5\\), \\(4\\) List B: \\(3\\), \\(9\\), \\(4\\), \\(7\\), \\(8\\) Event: greater than \\(4\\)",
    "options": [
      {
        "text": "Bag A: \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Bag A: \\(\\frac{1}{2}\\). Compared the counts of tiles greater than \\(4\\) (\\(4\\) against \\(3\\)) and picked the bag with more; the bags hold different numbers of tiles, and \\(\\frac{1}{2}\\) is less than \\(\\frac{3}{5}\\).",
        "misconceptionId": "G7-MEANCOUNT:r1-A"
      },
      {
        "text": "Bag B: \\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose Bag B: \\(\\frac{2}{5}\\). Gave Bag B the probability of a tile that is not greater than \\(4\\) (\\(2\\) of \\(5\\)); greater than \\(4\\) is \\(3\\) of \\(5\\).",
        "misconceptionId": "G7-PROBEVENT:r1-B"
      },
      {
        "text": "Bag B: \\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose Bag B: \\(\\frac{4}{5}\\). Counted the tile \\(4\\) as greater than \\(4\\) (\\(4\\) tiles); \\(4\\) is not greater than \\(4\\), so only \\(9\\), \\(7\\) and \\(8\\) count and the probability is \\(\\frac{3}{5}\\).",
        "misconceptionId": "G7-PROBEVENT:r1-C"
      },
      {
        "text": "Bag B: \\(\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. Bag A has \\(4\\) tiles greater than \\(4\\) in \\(8\\), so \\(\\frac{1}{2}\\); Bag B has \\(3\\) in \\(5\\), so \\(\\frac{3}{5}\\). Since \\(\\frac{1}{2} = \\frac{5}{10}\\) and \\(\\frac{3}{5} = \\frac{6}{10}\\), Bag B makes the event more likely."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two bags when they hold different numbers of marbles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEANCOUNT:r1-A",
        "description": "Chose Bag A: \\(\\frac{1}{2}\\)",
        "rootCause": "Mean Shared by the Wrong Count — Compared the counts of tiles greater than \\(4\\) (\\(4\\) against \\(3\\)) and picked the bag with more; the bags hold different numbers of tiles, and \\(\\frac{1}{2}\\) is less than \\(\\frac{3}{5}\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r1-B",
        "description": "Chose Bag B: \\(\\frac{2}{5}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Gave Bag B the probability of a tile that is not greater than \\(4\\) (\\(2\\) of \\(5\\)); greater than \\(4\\) is \\(3\\) of \\(5\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r1-C",
        "description": "Chose Bag B: \\(\\frac{4}{5}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the tile \\(4\\) as greater than \\(4\\) (\\(4\\) tiles); \\(4\\) is not greater than \\(4\\), so only \\(9\\), \\(7\\) and \\(8\\) count and the probability is \\(\\frac{3}{5}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "The grid shows the product of two spinners. What is the probability that the result is a multiple of \\(6\\)? Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\); \\(2\\) — \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(10\\); \\(3\\) — \\(3\\), \\(6\\), \\(9\\), \\(12\\), \\(15\\); \\(4\\) — \\(4\\), \\(8\\), \\(12\\), \\(16\\), \\(20\\) Event: result is a multiple of \\(6\\)",
    "options": [
      {
        "text": "\\(7\\) out of \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) out of \\(15\\). Counted every multiple of \\(3\\) (\\(6\\), \\(3\\), \\(6\\), \\(9\\), \\(12\\), \\(15\\) and \\(12\\)) and not only the multiples of \\(6\\); the event has \\(4\\) cells.",
        "misconceptionId": "G7-TWOWAY:r2-A"
      },
      {
        "text": "\\(4\\) out of \\(15\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(6\\) are the \\(6\\) in the first row, the \\(6\\) and \\(12\\) in the second row and the \\(12\\) in the third row, so \\(4\\) of the \\(15\\) cells make the event."
      },
      {
        "text": "\\(11\\) out of \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(11\\) out of \\(15\\). Counted the cells that are not multiples of \\(6\\) \\((15 − 4 = 11)\\); the event has \\(4\\) cells.",
        "misconceptionId": "G7-TWOWAY:r2-C"
      },
      {
        "text": "\\(3\\) out of \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) out of \\(15\\). Found the \\(12\\) in the second row but missed the \\(12\\) in the third row; the cells \\(6\\), \\(6\\), \\(12\\) and \\(12\\) make \\(4\\).",
        "misconceptionId": "G7-TWOWAY:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the cells of a product grid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:r2-A",
        "description": "Chose \\(7\\) out of \\(15\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted every multiple of \\(3\\) (\\(6\\), \\(3\\), \\(6\\), \\(9\\), \\(12\\), \\(15\\) and \\(12\\)) and not only the multiples of \\(6\\); the event has \\(4\\) cells.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:r2-C",
        "description": "Chose \\(11\\) out of \\(15\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted the cells that are not multiples of \\(6\\) \\((15 − 4 = 11)\\); the event has \\(4\\) cells.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:r2-D",
        "description": "Chose \\(3\\) out of \\(15\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Found the \\(12\\) in the second row but missed the \\(12\\) in the third row; the cells \\(6\\), \\(6\\), \\(12\\) and \\(12\\) make \\(4\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "The probabilities of the four canteen snacks are shown. Find the missing probability. Probs: samosa \\(0.1\\), idli \\(0.4\\), dosa ☐, vada \\(0.2\\)",
    "options": [
      {
        "text": "\\(0.3\\)",
        "correct": true,
        "feedback": "Correct. The known probabilities add to \\(0.1 + 0.4 + 0.2 = 0.7\\) and all four make \\(1\\), so the dosa is \\(1 − 0.7 = 0.3\\)."
      },
      {
        "text": "\\(0.03\\)",
        "correct": false,
        "feedback": "Chose \\(0.03\\). Took \\(7\\) from \\(10\\) to get \\(3\\) but wrote it as \\(3\\) hundredths; \\(7\\) tenths from \\(10\\) tenths leaves \\(3\\) tenths, \\(0.3\\).",
        "misconceptionId": "G7-PROBFORM:r3-B"
      },
      {
        "text": "\\(0.25\\)",
        "correct": false,
        "feedback": "Chose \\(0.25\\). Shared \\(1\\) equally among the four snacks \\((1 ÷ 4 = 0.25)\\); the probabilities are not equal, so the dosa is what is left after the known ones, \\(1 − 0.7 = 0.3\\).",
        "misconceptionId": "G7-MEANCOUNT:r3-C"
      },
      {
        "text": "\\(0.7\\)",
        "correct": false,
        "feedback": "Chose \\(0.7\\). Added the three known probabilities \\((0.1 + 0.4 + 0.2 = 0.7)\\) and stopped; the missing one is what is left of \\(1\\), \\(1 − 0.7 = 0.3\\).",
        "misconceptionId": "G7-COMPLEMENT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing probability among four outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBFORM:r3-B",
        "description": "Chose \\(0.03\\)",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Took \\(7\\) from \\(10\\) to get \\(3\\) but wrote it as \\(3\\) hundredths; \\(7\\) tenths from \\(10\\) tenths leaves \\(3\\) tenths, \\(0.3\\).",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:r3-C",
        "description": "Chose \\(0.25\\)",
        "rootCause": "Mean Shared by the Wrong Count — Shared \\(1\\) equally among the four snacks \\((1 ÷ 4 = 0.25)\\); the probabilities are not equal, so the dosa is what is left after the known ones, \\(1 − 0.7 = 0.3\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:r3-D",
        "description": "Chose \\(0.7\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Added the three known probabilities \\((0.1 + 0.4 + 0.2 = 0.7)\\) and stopped; the missing one is what is left of \\(1\\), \\(1 − 0.7 = 0.3\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "The spinner is spun \\(80\\) times. How many times is green expected? Spinner: red, green, blue, green, red Event: green",
    "options": [
      {
        "text": "\\(40\\) times",
        "correct": false,
        "feedback": "Chose \\(40\\) times. Divided the \\(80\\) spins by the \\(2\\) green sectors \\((80 ÷ 2 = 40)\\); the probability of green is \\(\\frac{2}{5}\\), so \\(\\frac{2}{5} × 80 = 32\\).",
        "misconceptionId": "G7-EXPPROB:r4-A"
      },
      {
        "text": "\\(48\\) times",
        "correct": false,
        "feedback": "Chose \\(48\\) times. Used the \\(3\\) sectors that are not green \\((\\frac{3}{5} × 80 = 48)\\); green is \\(2\\) of the \\(5\\) sectors, so \\(\\frac{2}{5} × 80 = 32\\).",
        "misconceptionId": "G7-PROBTOTAL:r4-B"
      },
      {
        "text": "\\(32\\) times",
        "correct": true,
        "feedback": "Correct. \\(2\\) of the \\(5\\) equal sectors are green, so the probability of green is \\(\\frac{2}{5}\\) and the expected count is \\(\\frac{2}{5} × 80 = 32\\) times."
      },
      {
        "text": "\\(78\\) times",
        "correct": false,
        "feedback": "Chose \\(78\\) times. Subtracted the \\(2\\) green sectors from the \\(80\\) spins \\((80 − 2 = 78)\\); the expected count is the probability times the spins, \\(\\frac{2}{5} × 80 = 32\\).",
        "misconceptionId": "G7-EXPPROB:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an expected count from equally likely outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:r4-A",
        "description": "Chose \\(40\\) times",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Divided the \\(80\\) spins by the \\(2\\) green sectors \\((80 ÷ 2 = 40)\\); the probability of green is \\(\\frac{2}{5}\\), so \\(\\frac{2}{5} × 80 = 32\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r4-B",
        "description": "Chose \\(48\\) times",
        "rootCause": "Probability Not Put Over All the Outcomes — Used the \\(3\\) sectors that are not green \\((\\frac{3}{5} × 80 = 48)\\); green is \\(2\\) of the \\(5\\) sectors, so \\(\\frac{2}{5} × 80 = 32\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-EXPPROB:r4-D",
        "description": "Chose \\(78\\) times",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Subtracted the \\(2\\) green sectors from the \\(80\\) spins \\((80 − 2 = 78)\\); the expected count is the probability times the spins, \\(\\frac{2}{5} × 80 = 32\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A spinner has the colours red, blue, green and yellow, and a die is rolled. How many outcomes show a square number? List A: red, blue, green, yellow List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: second is a square number",
    "options": [
      {
        "text": "\\(2\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(2\\) outcomes. Counted only the square faces \\(1\\) and \\(4\\); each goes with every one of the \\(4\\) colours, so \\(2 × 4 = 8\\) outcomes.",
        "misconceptionId": "G7-ONESTAGE:r5-A"
      },
      {
        "text": "\\(8\\) outcomes",
        "correct": true,
        "feedback": "Correct. The square faces are \\(1\\) and \\(4\\), and each goes with each of the \\(4\\) colours, so there are \\(2 × 4 = 8\\) outcomes."
      },
      {
        "text": "\\(4\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(4\\) outcomes. Left out the face \\(1\\), thinking it is not a square; \\(1 = 1 × 1\\) is a square, so the square faces are \\(1\\) and \\(4\\) and \\(2 × 4 = 8\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:r5-C"
      },
      {
        "text": "\\(16\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(16\\) outcomes. Counted the faces that are not square (\\(2\\), \\(3\\), \\(5\\) and \\(6\\)), \\(4 × 4 = 16\\) outcomes; the square faces are \\(1\\) and \\(4\\), so \\(2 × 4 = 8\\) outcomes.",
        "misconceptionId": "G7-PROBTOTAL:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the outcomes that make an event.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ONESTAGE:r5-A",
        "description": "Chose \\(2\\) outcomes",
        "rootCause": "Only One Stage Counted (Combined Events) — Counted only the square faces \\(1\\) and \\(4\\); each goes with every one of the \\(4\\) colours, so \\(2 × 4 = 8\\) outcomes.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r5-C",
        "description": "Chose \\(4\\) outcomes",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Left out the face \\(1\\), thinking it is not a square; \\(1 = 1 × 1\\) is a square, so the square faces are \\(1\\) and \\(4\\) and \\(2 × 4 = 8\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r5-D",
        "description": "Chose \\(16\\) outcomes",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the faces that are not square (\\(2\\), \\(3\\), \\(5\\) and \\(6\\)), \\(4 × 4 = 16\\) outcomes; the square faces are \\(1\\) and \\(4\\), so \\(2 × 4 = 8\\) outcomes.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two spinners with \\(3\\) equal sectors are spun together in a game played \\(45\\) times. How many plays are expected to show at least one red? Spinner A: red, green, blue Spinner B: red, green, blue Event: at least one is red",
    "options": [
      {
        "text": "\\(5\\) plays",
        "correct": false,
        "feedback": "Chose \\(5\\) plays. Gave the number of outcomes with at least one red; the question asks how many plays are expected, \\(\\frac{5}{9} × 45 = 25\\).",
        "misconceptionId": "G7-WRONGQ:r6-A"
      },
      {
        "text": "\\(9\\) plays",
        "correct": false,
        "feedback": "Chose \\(9\\) plays. Gave the number of outcomes in all \\((3 × 3 = 9)\\); the expected number of plays is \\(\\frac{5}{9} × 45 = 25\\).",
        "misconceptionId": "G7-ONESTAGE:r6-B"
      },
      {
        "text": "\\(20\\) plays",
        "correct": false,
        "feedback": "Chose \\(20\\) plays. Found the plays with no red \\((\\frac{4}{9} × 45 = 20)\\); the question asks for at least one red, \\(\\frac{5}{9} × 45 = 25\\).",
        "misconceptionId": "G7-WRONGQ:r6-C"
      },
      {
        "text": "\\(25\\) plays",
        "correct": true,
        "feedback": "Correct. No red is \\(2 × 2 = 4\\) of the \\(9\\) outcomes, so at least one red is \\(1 − \\frac{4}{9} = \\frac{5}{9}\\) and \\(\\frac{5}{9} × 45 = 25\\) plays."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for at least one as \\(1\\) minus none, then an expected count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r6-A",
        "description": "Chose \\(5\\) plays",
        "rootCause": "Wrong Value Reported — Gave the number of outcomes with at least one red; the question asks how many plays are expected, \\(\\frac{5}{9} × 45 = 25\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-ONESTAGE:r6-B",
        "description": "Chose \\(9\\) plays",
        "rootCause": "Only One Stage Counted (Combined Events) — Gave the number of outcomes in all \\((3 × 3 = 9)\\); the expected number of plays is \\(\\frac{5}{9} × 45 = 25\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-WRONGQ:r6-C",
        "description": "Chose \\(20\\) plays",
        "rootCause": "Wrong Value Reported — Found the plays with no red \\((\\frac{4}{9} × 45 = 20)\\); the question asks for at least one red, \\(\\frac{5}{9} × 45 = 25\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "One ticket is drawn from a raffle drum. What is the probability of the event? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\) Event: greater than \\(6\\)",
    "options": [
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Counted ticket \\(6\\) as well (\\(5\\) tickets); \\(6\\) is not greater than \\(6\\), so only \\(7\\), \\(8\\), \\(9\\) and \\(10\\) count, \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "misconceptionId": "G7-COUNT:r7-A"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Found the probability of a ticket that is not greater than \\(6\\) (\\(6\\) of \\(10\\)); the tickets greater than \\(6\\) are \\(4\\) of \\(10\\), \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "misconceptionId": "G7-PROBEVENT:r7-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. The tickets \\(7\\), \\(8\\), \\(9\\) and \\(10\\) are greater than \\(6\\), so \\(4\\) of the \\(10\\) tickets count and the probability is \\(\\frac{4}{10} = \\frac{2}{5}\\)."
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Left out ticket \\(10\\) (\\(3\\) tickets); \\(10\\) is greater than \\(6\\), so \\(4\\) tickets count, \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "misconceptionId": "G7-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of an event from a list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r7-A",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Counting Off-By-One — Counted ticket \\(6\\) as well (\\(5\\) tickets); \\(6\\) is not greater than \\(6\\), so only \\(7\\), \\(8\\), \\(9\\) and \\(10\\) count, \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r7-B",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of a ticket that is not greater than \\(6\\) (\\(6\\) of \\(10\\)); the tickets greater than \\(6\\) are \\(4\\) of \\(10\\), \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-D",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out ticket \\(10\\) (\\(3\\) tickets); \\(10\\) is greater than \\(6\\), so \\(4\\) tickets count, \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "The grid shows the sum of a \\(4\\)-sector spinner and a \\(5\\)-sector spinner. What is the probability that the result is \\(6\\)? Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\); \\(1\\) — \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\); \\(2\\) — \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\); \\(3\\) — \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\); \\(4\\) — \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\) Event: result is \\(6\\)",
    "options": [
      {
        "text": "\\(4\\) out of \\(20\\)",
        "correct": true,
        "feedback": "Correct. The cells \\(1\\) and \\(5\\), \\(2\\) and \\(4\\), \\(3\\) and \\(3\\), \\(4\\) and \\(2\\) show \\(6\\), so \\(4\\) of the \\(20\\) cells make the event."
      },
      {
        "text": "\\(6\\) out of \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) out of \\(20\\). Used the value \\(6\\) as the number of cells; the cells that show \\(6\\) are counted, and there are \\(4\\) of them out of \\(20\\).",
        "misconceptionId": "G7-TWOWAY:r8-B"
      },
      {
        "text": "\\(4\\) out of \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(9\\). Shared the \\(4\\) cells over the \\(9\\) sectors \\((4 + 5)\\); the grid has \\(4 × 5 = 20\\) cells.",
        "misconceptionId": "G7-MEANCOUNT:r8-C"
      },
      {
        "text": "\\(16\\) out of \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(16\\) out of \\(20\\). Counted the cells that do not show \\(6\\) \\((20 − 4 = 16)\\); the event has \\(4\\) cells.",
        "misconceptionId": "G7-TWOWAY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the cells of a sum grid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:r8-B",
        "description": "Chose \\(6\\) out of \\(20\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Used the value \\(6\\) as the number of cells; the cells that show \\(6\\) are counted, and there are \\(4\\) of them out of \\(20\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:r8-C",
        "description": "Chose \\(4\\) out of \\(9\\)",
        "rootCause": "Mean Shared by the Wrong Count — Shared the \\(4\\) cells over the \\(9\\) sectors \\((4 + 5)\\); the grid has \\(4 × 5 = 20\\) cells.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-TWOWAY:r8-D",
        "description": "Chose \\(16\\) out of \\(20\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted the cells that do not show \\(6\\) \\((20 − 4 = 16)\\); the event has \\(4\\) cells.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "The probability that Zoya is picked for the quiz team is \\(\\frac{9}{17}\\). Find the probability that she is not picked.",
    "options": [
      {
        "text": "\\(\\frac{9}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{17}\\). Gave the probability of being picked itself; not being picked is what is left of \\(1\\), so \\(1 − \\frac{9}{17} = \\frac{8}{17}\\).",
        "misconceptionId": "G7-COMPLEMENT:r9-A"
      },
      {
        "text": "\\(\\frac{17}{26}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{26}\\). Added the \\(9\\) and the \\(17\\) to make \\(26\\) parts, as if they were two separate groups; the \\(17\\) is the whole, so \\(17 − 9 = 8\\) parts are not picked, \\(\\frac{8}{17}\\).",
        "misconceptionId": "G7-PROBTOTAL:r9-B"
      },
      {
        "text": "\\(\\frac{8}{17}\\)",
        "correct": true,
        "feedback": "Correct. Being picked and not being picked cover every outcome, so the probability of not being picked is \\(1 − \\frac{9}{17} = \\frac{8}{17}\\)."
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Treated picked and not picked as an even chance, but being picked is \\(\\frac{9}{17}\\), which is more than half, so not being picked is \\(\\frac{8}{17}\\).",
        "misconceptionId": "G7-EQUALLIKELY:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of an event not happening.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:r9-A",
        "description": "Chose \\(\\frac{9}{17}\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave the probability of being picked itself; not being picked is what is left of \\(1\\), so \\(1 − \\frac{9}{17} = \\frac{8}{17}\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r9-B",
        "description": "Chose \\(\\frac{17}{26}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the \\(9\\) and the \\(17\\) to make \\(26\\) parts, as if they were two separate groups; the \\(17\\) is the whole, so \\(17 − 9 = 8\\) parts are not picked, \\(\\frac{8}{17}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-EQUALLIKELY:r9-D",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Treated picked and not picked as an even chance, but being picked is \\(\\frac{9}{17}\\), which is more than half, so not being picked is \\(\\frac{8}{17}\\).",
        "remediation": "Colours or numbers are equally likely only if they cover the same number of equal sections. Count the sections or items for each."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "A bag of beads is checked \\(100\\) times. Find the relative frequency of green. Event: green<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 229 246\" width=\"229\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Results of 100 draws”, showing draws for red, blue, green and yellow; one square is 5 draws and the axis is numbered every 5 from 0 to 35; values: red 30, blue 25, yellow 30; the bar for green is drawn 3 squares long, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Results of 100 draws”, showing draws for red, blue, green and yellow; one square is 5 draws and the axis is numbered every 5 from 0 to 35; values: red 30, blue 25, yellow 30; the bar for green is drawn 3 squares long, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"229\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"114.04\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of 100 draws</text>\n<line class=\"grid\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"86.64\" y1=\"44\" x2=\"86.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"106.64\" y1=\"44\" x2=\"106.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"126.64\" y1=\"44\" x2=\"126.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"146.64\" y1=\"44\" x2=\"146.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"166.64\" y1=\"44\" x2=\"166.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"186.64\" y1=\"44\" x2=\"186.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"206.64\" y1=\"44\" x2=\"206.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"66.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"86.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"106.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"126.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"146.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"166.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"186.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"206.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">35</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<rect class=\"bar\" data-cat=\"red\" x=\"66.64\" y=\"51\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" x=\"66.64\" y=\"89\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"green\" x=\"66.64\" y=\"127\" width=\"60\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"yellow\" x=\"66.64\" y=\"165\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"66.64\" y1=\"196\" x2=\"206.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"136.64\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">draws</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(0.85\\)",
        "correct": false,
        "feedback": "Chose \\(0.85\\). Found the relative frequency of not green (\\(100 − 15 = 85\\), then \\(85 ÷ 100 = 0.85\\)); green is the bar of \\(15\\) draws, so \\(15 ÷ 100 = 0.15\\).",
        "misconceptionId": "G7-BARREAD:r10-A"
      },
      {
        "text": "\\(0.15\\)",
        "correct": true,
        "feedback": "Correct. The green bar reaches \\(3\\) squares of \\(5\\) draws, so green came up \\(3 × 5 = 15\\) times and the relative frequency is \\(15 ÷ 100 = 0.15\\)."
      },
      {
        "text": "\\(0.03\\)",
        "correct": false,
        "feedback": "Chose \\(0.03\\). Used the \\(3\\) squares of the green bar as the count; each square is \\(5\\) draws, so green came up \\(3 × 5 = 15\\) times and \\(15 ÷ 100 = 0.15\\).",
        "misconceptionId": "G7-BARREAD:r10-C"
      },
      {
        "text": "\\(0.55\\)",
        "correct": false,
        "feedback": "Chose \\(0.55\\). Added the blue and yellow bars \\((25 + 30 = 55)\\) and divided by \\(100\\); the green bar is \\(15\\) draws, so \\(15 ÷ 100 = 0.15\\).",
        "misconceptionId": "G7-BARREAD:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the relative frequency read from a bar chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:r10-A",
        "description": "Chose \\(0.85\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Found the relative frequency of not green (\\(100 − 15 = 85\\), then \\(85 ÷ 100 = 0.85\\)); green is the bar of \\(15\\) draws, so \\(15 ÷ 100 = 0.15\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:r10-C",
        "description": "Chose \\(0.03\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Used the \\(3\\) squares of the green bar as the count; each square is \\(5\\) draws, so green came up \\(3 × 5 = 15\\) times and \\(15 ÷ 100 = 0.15\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:r10-D",
        "description": "Chose \\(0.55\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the blue and yellow bars \\((25 + 30 = 55)\\) and divided by \\(100\\); the green bar is \\(15\\) draws, so \\(15 ÷ 100 = 0.15\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Asif lists the outcomes of a red-or-blue counter and a \\(4\\)-section spinner. Which outcome is missing? List A: red, blue List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Listed: red-\\(1\\), red-\\(2\\), red-\\(3\\), red-\\(4\\), blue-\\(1\\), blue-\\(2\\), blue-\\(4\\)",
    "options": [
      {
        "text": "blue-\\(4\\) is missing",
        "correct": false,
        "feedback": "Chose blue-\\(4\\) is missing. Looked at the end of the list, but blue-\\(4\\) is written last; the blue row jumps from blue-\\(2\\) to blue-\\(4\\), so blue-\\(3\\) is missing.",
        "misconceptionId": "G7-TWOWAY:r11-A"
      },
      {
        "text": "blue is missing",
        "correct": false,
        "feedback": "Chose blue is missing. Named the row that has the gap, but blue alone is not an outcome; an outcome is a counter with a spinner number, and the one absent is blue-\\(3\\).",
        "misconceptionId": "G7-TWOWAY:r11-B"
      },
      {
        "text": "No outcome is missing",
        "correct": false,
        "feedback": "Chose No outcome is missing. Saw that the list ends on blue-\\(4\\), the last outcome, and took it to be complete; it has \\(7\\) entries and two stages of \\(2\\) and \\(4\\) give \\(8\\), so blue-\\(3\\) is missing.",
        "misconceptionId": "G7-ONESTAGE:r11-C"
      },
      {
        "text": "blue-\\(3\\) is missing",
        "correct": true,
        "feedback": "Correct. The \\(8\\) outcomes are red-\\(1\\) to red-\\(4\\) and blue-\\(1\\) to blue-\\(4\\); the blue row goes blue-\\(1\\), blue-\\(2\\), blue-\\(4\\), so blue-\\(3\\) is missing."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing outcome in a list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:r11-A",
        "description": "Chose blue-\\(4\\) is missing",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Looked at the end of the list, but blue-\\(4\\) is written last; the blue row jumps from blue-\\(2\\) to blue-\\(4\\), so blue-\\(3\\) is missing.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:r11-B",
        "description": "Chose blue is missing",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Named the row that has the gap, but blue alone is not an outcome; an outcome is a counter with a spinner number, and the one absent is blue-\\(3\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-ONESTAGE:r11-C",
        "description": "Chose No outcome is missing",
        "rootCause": "Only One Stage Counted (Combined Events) — Saw that the list ends on blue-\\(4\\), the last outcome, and took it to be complete; it has \\(7\\) entries and two stages of \\(2\\) and \\(4\\) give \\(8\\), so blue-\\(3\\) is missing.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "A coin is tossed and a die is rolled. Find the probability that the result is not a head with a multiple of \\(3\\). List A: H, T List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: first is H and second is a multiple of \\(3\\)",
    "options": [
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. A head with a multiple of \\(3\\) is H3 or H6, \\(2\\) of the \\(2 × 6 = 12\\) outcomes, so the probability of the event is \\(\\frac{2}{12} = \\frac{1}{6}\\) and the probability of not is \\(1 − \\frac{1}{6} = \\frac{5}{6}\\)."
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Put the \\(2\\) outcomes of the event over the \\(10\\) outcomes that are not; a probability puts them over all \\(12\\) outcomes, so the event is \\(\\frac{2}{12} = \\frac{1}{6}\\) and not the event is \\(\\frac{5}{6}\\).",
        "misconceptionId": "G7-PROBTOTAL:r12-B"
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\). Gave the probability of a head with a multiple of \\(3\\) itself (\\(2\\) outcomes out of \\(12\\)); the question asks for not that event, so \\(1 − \\frac{1}{6} = \\frac{5}{6}\\).",
        "misconceptionId": "G7-WRONGQ:r12-C"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Counted T3 and T6 as well, \\(4\\) outcomes with a multiple of \\(3\\) instead of \\(2\\); only a head with a multiple of \\(3\\) is the event, so \\(2\\) of \\(12\\) and the probability of not is \\(\\frac{5}{6}\\).",
        "misconceptionId": "G7-PROBEVENT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of an event not happening.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:r12-B",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(2\\) outcomes of the event over the \\(10\\) outcomes that are not; a probability puts them over all \\(12\\) outcomes, so the event is \\(\\frac{2}{12} = \\frac{1}{6}\\) and not the event is \\(\\frac{5}{6}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-WRONGQ:r12-C",
        "description": "Chose \\(\\frac{1}{6}\\)",
        "rootCause": "Wrong Value Reported — Gave the probability of a head with a multiple of \\(3\\) itself (\\(2\\) outcomes out of \\(12\\)); the question asks for not that event, so \\(1 − \\frac{1}{6} = \\frac{5}{6}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r12-D",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted T3 and T6 as well, \\(4\\) outcomes with a multiple of \\(3\\) instead of \\(2\\); only a head with a multiple of \\(3\\) is the event, so \\(2\\) of \\(12\\) and the probability of not is \\(\\frac{5}{6}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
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
  title: "Probability — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Theoretical probability and the probability scale, complementary events, listing the outcomes of combined events, sample-space tables, and experimental probability, relative frequency and simulation — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: the probability of an event, complementary events, listing the outcomes of combined events, sample-space tables, experimental probability, and questions that join two of these ideas. Write your working on paper before you choose. In this chapter an outcome is one possible result of an experiment, an event is the outcome or outcomes we are asking about, and the sample space is the list of all the equally likely outcomes. The relative frequency of an event is the number of times it happened divided by the number of trials. The complement of an event is the event that it does not happen. A game or an experiment is fair when the outcomes, or the players, have equal chances. Experiments are shown in several ways. A List line gives the equally likely outcomes of one experiment, such as List: red, red, blue; List A and List B give the two stages of an experiment with two parts, and every outcome of one stage goes with every outcome of the other. A Spinner line lists the equal sectors of a spinner in order. A Table line shows a grid of outcomes: each row is its name, a dash and its cells, with the rows separated by semicolons, and each cell is one equally likely outcome. A Counts line gives the results of an experiment, such as Counts: heads 18, tails 32, and a Runs line gives the results after longer and longer runs. A Probs line gives the probability of each outcome, and a blank ☐ stands for one missing value. An Event line says which event the question asks about. A Listed line shows the outcomes written down so far, each as its two labels together, such as HT. Some questions show a chart or a spinner; a value that a question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
