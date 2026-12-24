// Probability — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-probability-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch12ProbabilityL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-12-probability";
const CHAPTER_NAME = "Probability";
const LEVEL = 3;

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
    "question": "The spinner is spun once. What is the probability of the event? Spinner: red, blue, green, red, blue, red, green, red, yellow Event: green",
    "options": [
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{7}\\). Put the \\(2\\) green sectors over the \\(7\\) sectors that are not green; the probability is over all \\(9\\) sectors, \\(\\frac{2}{9}\\).",
        "misconceptionId": "G7-PROBTOTAL:w1-A"
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Counted the \\(4\\) colours and gave \\(1\\) over \\(4\\); green covers \\(2\\) of the \\(9\\) equal sectors, \\(\\frac{2}{9}\\).",
        "misconceptionId": "G7-PROBEVENT:w1-B"
      },
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": true,
        "feedback": "Correct. Green appears in \\(2\\) of the \\(9\\) equal sectors, so the probability is \\(\\frac{2}{9}\\)."
      },
      {
        "text": "\\(\\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{9}\\). Found the probability of not green (\\(7\\) of \\(9\\) sectors); green covers \\(2\\) of the \\(9\\) sectors, \\(\\frac{2}{9}\\).",
        "misconceptionId": "G7-PROBEVENT:w1-D"
      }
    ],
    "retryHint": "Count the green sectors, then count all the sectors.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:w1-A",
        "description": "Chose \\(\\frac{2}{7}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(2\\) green sectors over the \\(7\\) sectors that are not green; the probability is over all \\(9\\) sectors, \\(\\frac{2}{9}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:w1-B",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the \\(4\\) colours and gave \\(1\\) over \\(4\\); green covers \\(2\\) of the \\(9\\) equal sectors, \\(\\frac{2}{9}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBEVENT:w1-D",
        "description": "Chose \\(\\frac{7}{9}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of not green (\\(7\\) of \\(9\\) sectors); green covers \\(2\\) of the \\(9\\) sectors, \\(\\frac{2}{9}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Two \\(5\\)-sector spinners are spun. What is the probability that the sum is at most \\(4\\)? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Event: sum is at most \\(4\\)",
    "options": [
      {
        "text": "\\(4\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(25\\). Counted each pair once (\\(1\\) and \\(1\\), \\(1\\) and \\(2\\), \\(1\\) and \\(3\\), \\(2\\) and \\(2\\)); \\(1\\) and \\(2\\) can fall in two orders, so there are \\(6\\) outcomes.",
        "misconceptionId": "G7-LINEREAD:w2-A"
      },
      {
        "text": "\\(19\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(19\\) out of \\(25\\). Counted the outcomes whose sum is more than \\(4\\) \\((25 − 6 = 19)\\); the event has \\(6\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:w2-B"
      },
      {
        "text": "\\(6\\) out of \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) out of \\(10\\). Took the sample space as \\(5 + 5 = 10\\); two spinners together give \\(5 × 5 = 25\\) outcomes.",
        "misconceptionId": "G7-SAMPLE:w2-C"
      },
      {
        "text": "\\(6\\) out of \\(25\\)",
        "correct": true,
        "feedback": "Correct. The sums of at most \\(4\\) are \\(1\\) and \\(1\\), \\(1\\) and \\(2\\), \\(2\\) and \\(1\\), \\(1\\) and \\(3\\), \\(3\\) and \\(1\\), \\(2\\) and \\(2\\): \\(6\\) of the \\(25\\) outcomes."
      }
    ],
    "retryHint": "Build the grid of sums, then count the cells of at most \\(4\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEREAD:w2-A",
        "description": "Chose \\(4\\) out of \\(25\\)",
        "rootCause": "Line Graph Point or Change Misread — Counted each pair once (\\(1\\) and \\(1\\), \\(1\\) and \\(2\\), \\(1\\) and \\(3\\), \\(2\\) and \\(2\\)); \\(1\\) and \\(2\\) can fall in two orders, so there are \\(6\\) outcomes.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-PROBEVENT:w2-B",
        "description": "Chose \\(19\\) out of \\(25\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the outcomes whose sum is more than \\(4\\) \\((25 − 6 = 19)\\); the event has \\(6\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-SAMPLE:w2-C",
        "description": "Chose \\(6\\) out of \\(10\\)",
        "rootCause": "Biased or Too-Small Sample Trusted — Took the sample space as \\(5 + 5 = 10\\); two spinners together give \\(5 × 5 = 25\\) outcomes.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A canteen sells four drinks. The probabilities that a pupil picks each are shown. Find the missing probability. Probs: chai \\(10\\%\\), coffee \\(20\\%\\), milk ☐, lassi \\(25\\%\\)",
    "options": [
      {
        "text": "\\(45\\%\\)",
        "correct": true,
        "feedback": "Correct. The known percentages add to \\(10 + 20 + 25 = 55\\) and all four make \\(100\\%\\), so milk is \\(100 − 55 = 45\\%\\)."
      },
      {
        "text": "\\(65\\%\\)",
        "correct": false,
        "feedback": "Chose \\(65\\%\\). Left the \\(20\\%\\) out of the known total (\\(10 + 25 = 35\\), then \\(100 − 35 = 65\\)); all three count, so \\(100 − 55 = 45\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:w3-B"
      },
      {
        "text": "\\(55\\%\\)",
        "correct": false,
        "feedback": "Chose \\(55\\%\\). Added the three known percentages \\((10 + 20 + 25 = 55)\\) and stopped; the missing one is what is left of \\(100\\%\\), \\(100 − 55 = 45\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:w3-C"
      },
      {
        "text": "\\(90\\%\\)",
        "correct": false,
        "feedback": "Chose \\(90\\%\\). Took away only the first percentage \\((100 − 10 = 90)\\); all three known ones come off, \\(100 − 55 = 45\\%\\).",
        "misconceptionId": "G7-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Add the three known percentages first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:w3-B",
        "description": "Chose \\(65\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Left the \\(20\\%\\) out of the known total (\\(10 + 25 = 35\\), then \\(100 − 35 = 65\\)); all three count, so \\(100 − 55 = 45\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:w3-C",
        "description": "Chose \\(55\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Added the three known percentages \\((10 + 20 + 25 = 55)\\) and stopped; the missing one is what is left of \\(100\\%\\), \\(100 − 55 = 45\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-D",
        "description": "Chose \\(90\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the first percentage \\((100 − 10 = 90)\\); all three known ones come off, \\(100 − 55 = 45\\%\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "A coin is tossed in three runs. Which run has the relative frequency of heads nearest the theoretical probability? List: heads, tails Event: heads Runs (heads): \\(20\\) trials \\(6\\), \\(50\\) trials \\(21\\), \\(200\\) trials \\(98\\)",
    "options": [
      {
        "text": "\\(20\\) trials: \\(0.30\\)",
        "correct": false,
        "feedback": "Chose \\(20\\) trials: \\(0.30\\). Six heads in \\(20\\) trials is \\(0.30\\), which is \\(0.20\\) below the theoretical \\(\\frac{1}{2}\\); the run of \\(200\\) trials \\((0.49)\\) is only \\(0.01\\) below.",
        "misconceptionId": "G7-EXPPROB:w4-A"
      },
      {
        "text": "\\(200\\) trials: \\(0.49\\)",
        "correct": true,
        "feedback": "Correct. The theoretical probability of heads is \\(\\frac{1}{2}\\). The runs give \\(0.30\\), \\(0.42\\) and \\(98 ÷ 200 = 0.49\\); \\(0.49\\) is the nearest to \\(0.50\\)."
      },
      {
        "text": "\\(50\\) trials: \\(0.42\\)",
        "correct": false,
        "feedback": "Chose \\(50\\) trials: \\(0.42\\). Twenty-one heads in \\(50\\) trials is \\(0.42\\), which is \\(0.08\\) below the theoretical \\(\\frac{1}{2}\\); the run of \\(200\\) trials \\((0.49)\\) is closer.",
        "misconceptionId": "G7-EXPPROB:w4-C"
      },
      {
        "text": "\\(200\\) trials: \\(0.51\\)",
        "correct": false,
        "feedback": "Chose \\(200\\) trials: \\(0.51\\). Gave the relative frequency of tails in the longest run \\((102 ÷ 200 = 0.51)\\); the question is about heads, \\(98 ÷ 200 = 0.49\\).",
        "misconceptionId": "G7-EXPPROB:w4-D"
      }
    ],
    "retryHint": "Find each run's relative frequency, then see which is nearest \\(\\frac{1}{2}\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:w4-A",
        "description": "Chose \\(20\\) trials: \\(0.30\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Six heads in \\(20\\) trials is \\(0.30\\), which is \\(0.20\\) below the theoretical \\(\\frac{1}{2}\\); the run of \\(200\\) trials \\((0.49)\\) is only \\(0.01\\) below.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:w4-C",
        "description": "Chose \\(50\\) trials: \\(0.42\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Twenty-one heads in \\(50\\) trials is \\(0.42\\), which is \\(0.08\\) below the theoretical \\(\\frac{1}{2}\\); the run of \\(200\\) trials \\((0.49)\\) is closer.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:w4-D",
        "description": "Chose \\(200\\) trials: \\(0.51\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Gave the relative frequency of tails in the longest run \\((102 ÷ 200 = 0.51)\\); the question is about heads, \\(98 ÷ 200 = 0.49\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A club has \\(6\\) members. In how many ways can a president and then a different secretary be chosen? List: Anil, Bina, Chetan, Divya, Eshan, Farida",
    "options": [
      {
        "text": "\\(15\\) ways",
        "correct": false,
        "feedback": "Chose \\(15\\) ways. Counted each pair of members once; but Anil as president with Bina as secretary differs from Bina as president with Anil as secretary, so \\(6 × 5 = 30\\) ways.",
        "misconceptionId": "G7-COUNT:w5-A"
      },
      {
        "text": "\\(36\\) ways",
        "correct": false,
        "feedback": "Chose \\(36\\) ways. Let the same member hold both jobs \\((6 × 6 = 36)\\); the secretary must be a different member, so \\(6 × 5 = 30\\) ways.",
        "misconceptionId": "G7-OVERLAP:w5-B"
      },
      {
        "text": "\\(30\\) ways",
        "correct": true,
        "feedback": "Correct. There are \\(6\\) choices for president and then \\(5\\) members left for secretary, so \\(6 × 5 = 30\\) ways."
      },
      {
        "text": "\\(11\\) ways",
        "correct": false,
        "feedback": "Chose \\(11\\) ways. Added the \\(6\\) presidents and the \\(5\\) secretaries \\((6 + 5 = 11)\\); each president can have any of the \\(5\\) others as secretary, so \\(6 × 5 = 30\\) ways.",
        "misconceptionId": "G7-ONESTAGE:w5-D"
      }
    ],
    "retryHint": "Choose the president first, then count who is left for secretary.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:w5-A",
        "description": "Chose \\(15\\) ways",
        "rootCause": "Counting Off-By-One — Counted each pair of members once; but Anil as president with Bina as secretary differs from Bina as president with Anil as secretary, so \\(6 × 5 = 30\\) ways.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OVERLAP:w5-B",
        "description": "Chose \\(36\\) ways",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Let the same member hold both jobs \\((6 × 6 = 36)\\); the secretary must be a different member, so \\(6 × 5 = 30\\) ways.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ONESTAGE:w5-D",
        "description": "Chose \\(11\\) ways",
        "rootCause": "Only One Stage Counted (Combined Events) — Added the \\(6\\) presidents and the \\(5\\) secretaries \\((6 + 5 = 11)\\); each president can have any of the \\(5\\) others as secretary, so \\(6 × 5 = 30\\) ways.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two dice are rolled together in a game played \\(72\\) times. How many plays are expected to show at least one six? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: at least one is \\(6\\)",
    "options": [
      {
        "text": "\\(50\\) plays",
        "correct": false,
        "feedback": "Chose \\(50\\) plays. Found the plays with no six \\((\\frac{25}{36} × 72 = 50)\\); the question asks for at least one six, which is the rest, \\(\\frac{11}{36} × 72 = 22\\).",
        "misconceptionId": "G7-COMPLEMENT:w6-A"
      },
      {
        "text": "\\(12\\) plays",
        "correct": false,
        "feedback": "Chose \\(12\\) plays. Used one die \\((\\frac{1}{6} × 72 = 12)\\); two dice give \\(36\\) outcomes and \\(11\\) of them show a six, so \\(\\frac{11}{36} × 72 = 22\\).",
        "misconceptionId": "G7-ONESTAGE:w6-B"
      },
      {
        "text": "\\(24\\) plays",
        "correct": false,
        "feedback": "Chose \\(24\\) plays. Added \\(\\frac{1}{6} + \\frac{1}{6} = \\frac{1}{3}\\) and found \\(\\frac{1}{3} × 72 = 24\\); that counts (\\(6\\), \\(6\\)) twice, and \\(11\\) outcomes show a six, so \\(22\\) plays.",
        "misconceptionId": "G7-DOUBLE:w6-C"
      },
      {
        "text": "\\(22\\) plays",
        "correct": true,
        "feedback": "Correct. No six is \\(5 × 5 = 25\\) of the \\(36\\) outcomes, so at least one six is \\(36 − 25 = 11\\) outcomes, \\(\\frac{11}{36}\\), and \\(\\frac{11}{36} × 72 = 22\\) plays."
      }
    ],
    "retryHint": "Find how many of the \\(36\\) outcomes show no six.",
    "backward": "No Stage 7 source covers at least one as \\(1\\) minus none, then an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:w6-A",
        "description": "Chose \\(50\\) plays",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the plays with no six \\((\\frac{25}{36} × 72 = 50)\\); the question asks for at least one six, which is the rest, \\(\\frac{11}{36} × 72 = 22\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-ONESTAGE:w6-B",
        "description": "Chose \\(12\\) plays",
        "rootCause": "Only One Stage Counted (Combined Events) — Used one die \\((\\frac{1}{6} × 72 = 12)\\); two dice give \\(36\\) outcomes and \\(11\\) of them show a six, so \\(\\frac{11}{36} × 72 = 22\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-DOUBLE:w6-C",
        "description": "Chose \\(24\\) plays",
        "rootCause": "Number Counted Twice or Left Out — Added \\(\\frac{1}{6} + \\frac{1}{6} = \\frac{1}{3}\\) and found \\(\\frac{1}{3} × 72 = 24\\); that counts (\\(6\\), \\(6\\)) twice, and \\(11\\) outcomes show a six, so \\(22\\) plays.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A lock has two dials, each showing \\(1\\) to \\(5\\). How many pairs of digits show two different numbers? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Event: the two are different",
    "options": [
      {
        "text": "\\(20\\) pairs",
        "correct": true,
        "feedback": "Correct. The first dial shows \\(5\\) numbers and the second must show one of the \\(4\\) others, so \\(5 × 4 = 20\\) pairs."
      },
      {
        "text": "\\(10\\) pairs",
        "correct": false,
        "feedback": "Chose \\(10\\) pairs. Added \\(5\\) and \\(5\\); the first dial shows \\(5\\) numbers and the second must show one of the \\(4\\) others, so \\(5 × 4 = 20\\) pairs.",
        "misconceptionId": "G7-PAIRS:w7-B"
      },
      {
        "text": "\\(25\\) pairs",
        "correct": false,
        "feedback": "Chose \\(25\\) pairs. Counted every pair \\((5 × 5 = 25)\\), including doubles such as \\(3\\) and \\(3\\); the \\(5\\) doubles do not count, so \\(25 − 5 = 20\\) pairs.",
        "misconceptionId": "G7-COUNT:w7-C"
      },
      {
        "text": "\\(5\\) pairs",
        "correct": false,
        "feedback": "Chose \\(5\\) pairs. Counted only the doubles (\\(1\\) and \\(1\\) up to \\(5\\) and \\(5\\)), which show the same number; the pairs that differ are \\(25 − 5 = 20\\).",
        "misconceptionId": "G7-COUNT:w7-D"
      }
    ],
    "retryHint": "Count all the pairs first, then take away the pairs with the same number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PAIRS:w7-B",
        "description": "Chose \\(10\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Added \\(5\\) and \\(5\\); the first dial shows \\(5\\) numbers and the second must show one of the \\(4\\) others, so \\(5 × 4 = 20\\) pairs.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G7-COUNT:w7-C",
        "description": "Chose \\(25\\) pairs",
        "rootCause": "Counting Off-By-One — Counted every pair \\((5 × 5 = 25)\\), including doubles such as \\(3\\) and \\(3\\); the \\(5\\) doubles do not count, so \\(25 − 5 = 20\\) pairs.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:w7-D",
        "description": "Chose \\(5\\) pairs",
        "rootCause": "Counting Off-By-One — Counted only the doubles (\\(1\\) and \\(1\\) up to \\(5\\) and \\(5\\)), which show the same number; the pairs that differ are \\(25 − 5 = 20\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "A die was rolled \\(60\\) times. How does the number of sixes compare with the number expected? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Counts: \\(1\\) \\(8\\), \\(2\\) \\(11\\), \\(3\\) \\(9\\), \\(4\\) \\(12\\), \\(5\\) \\(8\\), \\(6\\) \\(12\\) Event: \\(6\\)",
    "options": [
      {
        "text": "\\(2\\) fewer than expected",
        "correct": false,
        "feedback": "Chose \\(2\\) fewer than expected. Took the difference the wrong way round; the \\(12\\) sixes are above the \\(10\\) expected, so it is \\(2\\) more.",
        "misconceptionId": "G7-SWAP:w8-A"
      },
      {
        "text": "\\(2\\) more than expected",
        "correct": true,
        "feedback": "Correct. A six is \\(1\\) of the \\(6\\) outcomes, so \\(\\frac{1}{6} × 60 = 10\\) sixes are expected; the \\(12\\) sixes are \\(2\\) more than expected."
      },
      {
        "text": "\\(6\\) more than expected",
        "correct": false,
        "feedback": "Chose \\(6\\) more than expected. Took \\(6\\) as the number expected (the number of faces); \\(\\frac{1}{6} × 60 = 10\\) sixes are expected, so \\(12 − 10 = 2\\) more.",
        "misconceptionId": "G7-OTHER:w8-C"
      },
      {
        "text": "\\(4\\) more than expected",
        "correct": false,
        "feedback": "Chose \\(4\\) more than expected. Compared the \\(12\\) sixes with the \\(8\\) ones instead of with the number expected; \\(\\frac{1}{6} × 60 = 10\\) are expected, so it is \\(2\\) more.",
        "misconceptionId": "G7-COMPARE:w8-D"
      }
    ],
    "retryHint": "Work out how many sixes \\(60\\) rolls should give before you compare.",
    "backward": "No Stage 7 source covers comparing an observed count with an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:w8-A",
        "description": "Chose \\(2\\) fewer than expected",
        "rootCause": "Values Swapped (Order Confused) — Took the difference the wrong way round; the \\(12\\) sixes are above the \\(10\\) expected, so it is \\(2\\) more.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-OTHER:w8-C",
        "description": "Chose \\(6\\) more than expected",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(6\\) as the number expected (the number of faces); \\(\\frac{1}{6} × 60 = 10\\) sixes are expected, so \\(12 − 10 = 2\\) more.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-COMPARE:w8-D",
        "description": "Chose \\(4\\) more than expected",
        "rootCause": "Values Not Actually Compared — Compared the \\(12\\) sixes with the \\(8\\) ones instead of with the number expected; \\(\\frac{1}{6} × 60 = 10\\) are expected, so it is \\(2\\) more.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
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
    "question": "Anil scores if the spinner stops on red or blue. Sana scores if it does not stop on green. Is the game fair? Event A: red or blue Event B: not green<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308 324\" width=\"308\" height=\"324\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 10 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 108°, blue 72°, green 144°, yellow 36°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 10 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 108°, blue 72°, green 144°, yellow 36°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"308\" height=\"324\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch3fa01784-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch3fa01784-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"153.84\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"153.84\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">10 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 170.43 193.18 L 170.43 83.18 A 110 110 0 0 1 275.04 227.17 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 170.43 193.18 L 275.04 227.17 A 110 110 0 0 1 170.43 303.18 Z\" fill=\"url(#ch3fa01784-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 170.43 193.18 L 170.43 303.18 A 110 110 0 0 1 105.77 104.18 Z\" fill=\"url(#ch3fa01784-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"yellow\" d=\"M 170.43 193.18 L 105.77 104.18 A 110 110 0 0 1 170.43 83.18 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"267.51\" y=\"118.64\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"225.6\" y=\"157.59\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">108°</text>\n<text class=\"cat-label\" x=\"240.96\" y=\"304.26\" font-size=\"13\" text-anchor=\"start\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"210.51\" y=\"252.85\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">72°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"244.26\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"105.56\" y=\"218.75\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">144°</text>\n<text class=\"cat-label\" x=\"133.34\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<text class=\"angle\" x=\"145.95\" y=\"122.35\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">36°</text>\n</svg></div>",
    "options": [
      {
        "text": "Fair: \\(\\frac{1}{2}\\) each",
        "correct": false,
        "feedback": "Chose Fair: \\(\\frac{1}{2}\\) each. Gave Sana the same \\(\\frac{1}{2}\\) as Anil without counting her sectors; green covers \\(4\\) of the \\(10\\) equal sectors, so not green covers \\(6\\) and Sana has \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "misconceptionId": "G7-PROBEVENT:d1-A"
      },
      {
        "text": "Not fair: \\(\\frac{1}{2}\\) and \\(\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. Each sector is \\(360 ÷ 10 = 36\\)°, so red (\\(108\\)°) covers \\(3\\) sectors and blue (\\(72\\)°) covers \\(2\\), and Anil has \\(\\frac{5}{10} = \\frac{1}{2}\\). Green (\\(144\\)°) covers \\(4\\) sectors, so not green covers \\(10 − 4 = 6\\) sectors and Sana has \\(\\frac{6}{10} = \\frac{3}{5}\\). The two are not equal, so the game is not fair."
      },
      {
        "text": "Not fair: \\(\\frac{1}{2}\\) and \\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{1}{2}\\) and \\(\\frac{2}{5}\\). Gave Sana the probability of green itself (\\(4\\) of \\(10\\) sectors); she scores when the spinner does not stop on green, which is \\(6\\) of \\(10\\), \\(\\frac{3}{5}\\).",
        "misconceptionId": "G7-PROBEVENT:d1-C"
      },
      {
        "text": "Not fair: \\(\\frac{3}{10}\\) and \\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{3}{10}\\) and \\(\\frac{3}{5}\\). Counted only the red sectors for Anil (\\(3\\) of \\(10\\)); red or blue covers \\(3 + 2 = 5\\) sectors, so Anil has \\(\\frac{5}{10} = \\frac{1}{2}\\).",
        "misconceptionId": "G7-COUNT:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers deciding whether a game is fair; new at Stage 8.",
    "forward": "Level 4 D1 decides whether a game on \\(12\\) numbered cards is fair.",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:d1-A",
        "description": "Chose Fair: \\(\\frac{1}{2}\\) each",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Gave Sana the same \\(\\frac{1}{2}\\) as Anil without counting her sectors; green covers \\(4\\) of the \\(10\\) equal sectors, so not green covers \\(6\\) and Sana has \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d1-C",
        "description": "Chose Not fair: \\(\\frac{1}{2}\\) and \\(\\frac{2}{5}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Gave Sana the probability of green itself (\\(4\\) of \\(10\\) sectors); she scores when the spinner does not stop on green, which is \\(6\\) of \\(10\\), \\(\\frac{3}{5}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-COUNT:d1-D",
        "description": "Chose Not fair: \\(\\frac{3}{10}\\) and \\(\\frac{3}{5}\\)",
        "rootCause": "Counting Off-By-One — Counted only the red sectors for Anil (\\(3\\) of \\(10\\)); red or blue covers \\(3 + 2 = 5\\) sectors, so Anil has \\(\\frac{5}{10} = \\frac{1}{2}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Two dice are rolled. What is the probability that the product is not a multiple of \\(4\\)? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: not product is a multiple of \\(4\\)",
    "options": [
      {
        "text": "\\(21\\) out of \\(36\\)",
        "correct": true,
        "feedback": "Correct. A multiple of \\(4\\) has \\(11\\) outcomes with a \\(4\\) on a die and \\(4\\) more (\\(2\\) and \\(2\\), \\(2\\) and \\(6\\), \\(6\\) and \\(2\\), \\(6\\) and \\(6\\)), \\(15\\) in all, so \\(36 − 15 = 21\\) outcomes are not a multiple of \\(4\\)."
      },
      {
        "text": "\\(25\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(25\\) out of \\(36\\). Counted a multiple of \\(4\\) only when a die shows \\(4\\) (\\(11\\) outcomes, and \\(36 − 11 = 25\\)); \\(2\\) and \\(2\\), \\(2\\) and \\(6\\), \\(6\\) and \\(2\\) and \\(6\\) and \\(6\\) are multiples of \\(4\\) as well.",
        "misconceptionId": "G7-COUNT:d2-B"
      },
      {
        "text": "\\(15\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(15\\) out of \\(36\\). Gave the outcomes that are a multiple of \\(4\\); the question asks for the outcomes that are not, which are the other \\(21\\).",
        "misconceptionId": "G7-WRONGQ:d2-C"
      },
      {
        "text": "\\(9\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) out of \\(36\\). Took not a multiple of \\(4\\) to mean an odd product (an odd number on both dice, \\(9\\) outcomes); an even product such as \\(6\\) \\((2 × 3)\\) is not a multiple of \\(4\\) either, so there are \\(21\\) outcomes.",
        "misconceptionId": "G7-AVGTYPE:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of a product of two numbers from a sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d2-B",
        "description": "Chose \\(25\\) out of \\(36\\)",
        "rootCause": "Counting Off-By-One — Counted a multiple of \\(4\\) only when a die shows \\(4\\) (\\(11\\) outcomes, and \\(36 − 11 = 25\\)); \\(2\\) and \\(2\\), \\(2\\) and \\(6\\), \\(6\\) and \\(2\\) and \\(6\\) and \\(6\\) are multiples of \\(4\\) as well.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WRONGQ:d2-C",
        "description": "Chose \\(15\\) out of \\(36\\)",
        "rootCause": "Wrong Value Reported — Gave the outcomes that are a multiple of \\(4\\); the question asks for the outcomes that are not, which are the other \\(21\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d2-D",
        "description": "Chose \\(9\\) out of \\(36\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Took not a multiple of \\(4\\) to mean an odd product (an odd number on both dice, \\(9\\) outcomes); an even product such as \\(6\\) \\((2 × 3)\\) is not a multiple of \\(4\\) either, so there are \\(21\\) outcomes.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A bag holds \\(20\\) marbles. One is picked without looking. Find the probability that it is not red or blue, as a percentage. List: red, red, red, blue, blue, green, green, green, green, green, green, green, yellow, yellow, yellow, yellow, yellow, yellow, yellow, yellow Event: red or blue",
    "options": [
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). Found the chance of red or blue (\\(3 + 2 = 5\\) of the \\(20\\) marbles, \\(25\\%\\)) and stopped; the chance of not red or blue is the rest, \\(100 − 25 = 75\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:d3-A"
      },
      {
        "text": "\\(85\\%\\)",
        "correct": false,
        "feedback": "Chose \\(85\\%\\). Took away only the \\(3\\) red marbles (\\(20 − 3 = 17\\) marbles, \\(85\\%\\)); the \\(2\\) blue marbles belong to the event too, so \\(20 − 5 = 15\\) marbles are not red or blue, \\(75\\%\\).",
        "misconceptionId": "G7-PROBTOTAL:d3-B"
      },
      {
        "text": "\\(50\\%\\)",
        "correct": false,
        "feedback": "Chose \\(50\\%\\). Counted colours, not marbles: \\(2\\) of the \\(4\\) colours are not red or blue. Every marble counts the same, so count marbles: \\(15\\) of the \\(20\\), which is \\(75\\%\\).",
        "misconceptionId": "G7-PROBTOTAL:d3-C"
      },
      {
        "text": "\\(75\\%\\)",
        "correct": true,
        "feedback": "Correct. The \\(3\\) red and \\(2\\) blue marbles make \\(5\\) marbles that are red or blue, so \\(20 − 5 = 15\\) marbles are not, \\(\\frac{15}{20} = \\frac{3}{4}\\), and \\(\\frac{3}{4}\\) is \\(75\\%\\)."
      }
    ],
    "backward": "No Stage 7 source covers the probability of not an event from a list of outcomes; new at Stage 8; fw: Level 4 D3 finds at least one on two spinners with more sectors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d3-A",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the chance of red or blue (\\(3 + 2 = 5\\) of the \\(20\\) marbles, \\(25\\%\\)) and stopped; the chance of not red or blue is the rest, \\(100 − 25 = 75\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d3-B",
        "description": "Chose \\(85\\%\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took away only the \\(3\\) red marbles (\\(20 − 3 = 17\\) marbles, \\(85\\%\\)); the \\(2\\) blue marbles belong to the event too, so \\(20 − 5 = 15\\) marbles are not red or blue, \\(75\\%\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d3-C",
        "description": "Chose \\(50\\%\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted colours, not marbles: \\(2\\) of the \\(4\\) colours are not red or blue.",
        "remediation": "Every marble counts the same, so count marbles: \\(15\\) of the \\(20\\), which is \\(75\\%\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "Two groups pick a marble from the bag, many times. Which group has the relative frequency of not red nearer the theoretical probability? List: red, red, blue, green, blue, green Event: not red Counts A: red \\(17\\), blue \\(18\\), green \\(15\\) Counts B: red \\(30\\), blue \\(35\\), green \\(35\\)",
    "options": [
      {
        "text": "Group B: \\(0.70\\)",
        "correct": false,
        "feedback": "Chose Group B: \\(0.70\\). Group B did more picks \\((100)\\) and got \\(70\\) not red \\((0.70)\\), but \\(0.70\\) is \\(0.03\\) above the theoretical \\(\\frac{2}{3}\\) and Group A's \\(0.66\\) is only \\(0.01\\) below; more picks do not guarantee a nearer result.",
        "misconceptionId": "G7-INCOMPLETE:d4-A"
      },
      {
        "text": "Group A: \\(0.34\\)",
        "correct": false,
        "feedback": "Chose Group A: \\(0.34\\). Gave the relative frequency of red for Group A \\((17 ÷ 50 = 0.34)\\); the question is about not red, \\(18 + 15 = 33\\) of \\(50\\), which is \\(0.66\\).",
        "misconceptionId": "G7-COMPLEMENT:d4-B"
      },
      {
        "text": "Group A: \\(0.66\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) of the \\(6\\) marbles are not red, so the theoretical probability is \\(\\frac{4}{6} = \\frac{2}{3}\\) (about \\(0.67\\)). Group A: \\(33 ÷ 50 = 0.66\\) is \\(0.01\\) away; Group B: \\(70 ÷ 100 = 0.70\\) is \\(0.03\\) away. Group A is nearer."
      },
      {
        "text": "Group B: \\(0.30\\)",
        "correct": false,
        "feedback": "Chose Group B: \\(0.30\\). Gave the relative frequency of red for Group B \\((30 ÷ 100 = 0.30)\\); the question is about not red, \\(35 + 35 = 70\\) of \\(100\\), which is \\(0.70\\).",
        "misconceptionId": "G7-COMPLEMENT:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing an experiment with the theoretical probability; new at Stage 8.",
    "forward": "Level 4 D4 compares two experiments on a double bar chart.",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d4-A",
        "description": "Chose Group B: \\(0.70\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Group B did more picks \\((100)\\) and got \\(70\\) not red \\((0.70)\\), but \\(0.70\\) is \\(0.03\\) above the theoretical \\(\\frac{2}{3}\\) and Group A's \\(0.66\\) is only \\(0.01\\) below; more picks do not guarantee a nearer result.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d4-B",
        "description": "Chose Group A: \\(0.34\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave the relative frequency of red for Group A \\((17 ÷ 50 = 0.34)\\); the question is about not red, \\(18 + 15 = 33\\) of \\(50\\), which is \\(0.66\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d4-D",
        "description": "Chose Group B: \\(0.30\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave the relative frequency of red for Group B \\((30 ÷ 100 = 0.30)\\); the question is about not red, \\(35 + 35 = 70\\) of \\(100\\), which is \\(0.70\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A coin is tossed and a \\(6\\)-section spinner is spun. How many outcomes do not show a head with an even number? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: not first is H and second is even",
    "options": [
      {
        "text": "\\(10\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(10\\) outcomes. Found only \\(2\\) outcomes with a head and an even number, H2 and H4, and missed H6; there are \\(3\\), so \\(12 − 3 = 9\\) outcomes.",
        "misconceptionId": "G7-INCOMPLETE:d5-A"
      },
      {
        "text": "\\(3\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(3\\) outcomes. Counted the outcomes that do show a head with an even number (H2, H4, H6); the question asks for the others, so \\(12 − 3 = 9\\) outcomes.",
        "misconceptionId": "G7-WRONGQ:d5-B"
      },
      {
        "text": "\\(9\\) outcomes",
        "correct": true,
        "feedback": "Correct. The coin and spinner give \\(2 × 6 = 12\\) outcomes. A head with an even number is H2, H4 or H6, \\(3\\) outcomes, so the outcomes that do not are \\(12 − 3 = 9\\)."
      },
      {
        "text": "\\(6\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(6\\) outcomes. Counted only the outcomes with a tail (T1 to T6) and forgot that a head with an odd number does not show a head with an even number either; those \\(3\\) outcomes are included too, so \\(12 − 3 = 9\\) outcomes.",
        "misconceptionId": "G7-COUNT:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers counting the outcomes that make an event; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d5-A",
        "description": "Chose \\(10\\) outcomes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only \\(2\\) outcomes with a head and an even number, H2 and H4, and missed H6; there are \\(3\\), so \\(12 − 3 = 9\\) outcomes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:d5-B",
        "description": "Chose \\(3\\) outcomes",
        "rootCause": "Wrong Value Reported — Counted the outcomes that do show a head with an even number (H2, H4, H6); the question asks for the others, so \\(12 − 3 = 9\\) outcomes.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COUNT:d5-D",
        "description": "Chose \\(6\\) outcomes",
        "rootCause": "Counting Off-By-One — Counted only the outcomes with a tail (T1 to T6) and forgot that a head with an odd number does not show a head with an even number either; those \\(3\\) outcomes are included too, so \\(12 − 3 = 9\\) outcomes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two coins were tossed together \\(100\\) times and the bar chart shows the results. How does the number of times with exactly one head compare with the number expected? List A: H, T List B: H, T Event: exactly one is H<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275 176\" width=\"275\" height=\"176\" role=\"img\" aria-label=\"A vertical bar chart titled “Results of 100 tosses”, showing times for HH, HT, TH and TT; one square is 10 times and the axis is numbered every 10 from 0 to 40; values: HH 20, HT 30, TH 30, TT 20.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Results of 100 tosses”, showing times for HH, HT, TH and TT; one square is 10 times and the axis is numbered every 10 from 0 to 40; values: HH 20, HT 30, TH 30, TT 20.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"275\" height=\"176\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"137.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of 100 tosses</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"260.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"260.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"260.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"260.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"260.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">times</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"HH\" fill=\"#1f2937\">HH</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"HT\" fill=\"#1f2937\">HT</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"TH\" fill=\"#1f2937\">TH</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"TT\" fill=\"#1f2937\">TT</text>\n<rect class=\"bar\" data-cat=\"HH\" x=\"48.88\" y=\"104\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"HT\" x=\"104.88\" y=\"84\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"TH\" x=\"160.88\" y=\"84\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"TT\" x=\"216.88\" y=\"104\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"144\" x2=\"260.88\" y2=\"144\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"144\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) more than expected",
        "correct": true,
        "feedback": "Correct. HT and TH have exactly one head, \\(2\\) of the \\(4\\) outcomes, so \\(\\frac{1}{2} × 100 = 50\\) are expected; the bars give \\(30 + 30 = 60\\), which is \\(10\\) more than expected."
      },
      {
        "text": "\\(5\\) more than expected",
        "correct": false,
        "feedback": "Chose \\(5\\) more than expected. Counted only HT as one head (\\(30\\) against \\(25\\) expected); TH also has one head, so \\(60\\) tosses are compared with \\(50\\) expected.",
        "misconceptionId": "G7-COUNT:d6-B"
      },
      {
        "text": "\\(35\\) more than expected",
        "correct": false,
        "feedback": "Chose \\(35\\) more than expected. Found the observed \\(60\\) but took the expected number from \\(\\frac{1}{4}\\); exactly one head is \\(2\\) of the \\(4\\) outcomes, so \\(50\\) are expected and the difference is \\(10\\).",
        "misconceptionId": "G7-OVERLAP:d6-C"
      },
      {
        "text": "\\(10\\) fewer than expected",
        "correct": false,
        "feedback": "Chose \\(10\\) fewer than expected. Took the difference the wrong way round; the \\(60\\) tosses with one head are above the \\(50\\) expected, so it is \\(10\\) more.",
        "misconceptionId": "G7-SWAP:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing an observed count with an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d6-B",
        "description": "Chose \\(5\\) more than expected",
        "rootCause": "Counting Off-By-One — Counted only HT as one head (\\(30\\) against \\(25\\) expected); TH also has one head, so \\(60\\) tosses are compared with \\(50\\) expected.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OVERLAP:d6-C",
        "description": "Chose \\(35\\) more than expected",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the observed \\(60\\) but took the expected number from \\(\\frac{1}{4}\\); exactly one head is \\(2\\) of the \\(4\\) outcomes, so \\(50\\) are expected and the difference is \\(10\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-SWAP:d6-D",
        "description": "Chose \\(10\\) fewer than expected",
        "rootCause": "Values Swapped (Order Confused) — Took the difference the wrong way round; the \\(60\\) tosses with one head are above the \\(50\\) expected, so it is \\(10\\) more.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "Which bag makes the event more likely? List A: green, red, blue, green, yellow, red, green, blue, red, green, yellow, red List B: green, red, blue, red, yellow Event: not green",
    "options": [
      {
        "text": "Bag A: \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose Bag A: \\(\\frac{2}{3}\\). Compared the counts of marbles that are not green (\\(8\\) against \\(4\\)) and picked the bag with more; the bags hold different numbers of marbles, and \\(\\frac{2}{3}\\) is less than \\(\\frac{4}{5}\\).",
        "misconceptionId": "G7-MEANCOUNT:d7-A"
      },
      {
        "text": "Bag B: \\(\\frac{4}{5}\\)",
        "correct": true,
        "feedback": "Correct. Bag A has \\(4\\) green marbles among \\(12\\), so not green is \\(12 − 4 = 8\\) of \\(12\\), which is \\(\\frac{2}{3}\\). Bag B has \\(1\\) green among \\(5\\), so not green is \\(5 − 1 = 4\\) of \\(5\\). Since \\(\\frac{2}{3} = \\frac{10}{15}\\) and \\(\\frac{4}{5} = \\frac{12}{15}\\), Bag B makes the event more likely."
      },
      {
        "text": "Bag B: \\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose Bag B: \\(\\frac{1}{5}\\). Gave Bag B the probability of green itself (\\(1\\) of \\(5\\)); the event is not green, which is \\(4\\) of \\(5\\).",
        "misconceptionId": "G7-PROBEVENT:d7-C"
      },
      {
        "text": "Bag A: \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose Bag A: \\(\\frac{1}{3}\\). Read the event as green and not as not green (\\(4\\) of \\(12\\)); not green is \\(12 − 4 = 8\\) of \\(12\\), \\(\\frac{2}{3}\\).",
        "misconceptionId": "G7-PROBEVENT:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two bags by probability; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEANCOUNT:d7-A",
        "description": "Chose Bag A: \\(\\frac{2}{3}\\)",
        "rootCause": "Mean Shared by the Wrong Count — Compared the counts of marbles that are not green (\\(8\\) against \\(4\\)) and picked the bag with more; the bags hold different numbers of marbles, and \\(\\frac{2}{3}\\) is less than \\(\\frac{4}{5}\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d7-C",
        "description": "Chose Bag B: \\(\\frac{1}{5}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Gave Bag B the probability of green itself (\\(1\\) of \\(5\\)); the event is not green, which is \\(4\\) of \\(5\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d7-D",
        "description": "Chose Bag A: \\(\\frac{1}{3}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Read the event as green and not as not green (\\(4\\) of \\(12\\)); not green is \\(12 − 4 = 8\\) of \\(12\\), \\(\\frac{2}{3}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Two dice are rolled and the product is a multiple of \\(4\\). Which sum cannot happen? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: product is a multiple of \\(4\\)",
    "options": [
      {
        "text": "a sum of \\(7\\)",
        "correct": false,
        "feedback": "Chose a sum of \\(7\\). Thought \\(7\\) needed a \\(1\\) and a \\(6\\), but \\(3\\) and \\(4\\) also give \\(7\\) and their product, \\(12\\), is a multiple of \\(4\\), so \\(7\\) can happen.",
        "misconceptionId": "G7-MULTIPLES:d8-A"
      },
      {
        "text": "a sum of \\(5\\)",
        "correct": false,
        "feedback": "Chose a sum of \\(5\\). Thought no pair made \\(5\\), but \\(1\\) and \\(4\\) give \\(5\\) and their product, \\(4\\), is a multiple of \\(4\\), so \\(5\\) can happen.",
        "misconceptionId": "G7-MULTIPLES:d8-B"
      },
      {
        "text": "a sum of \\(10\\)",
        "correct": false,
        "feedback": "Chose a sum of \\(10\\). Thought a large sum needed two big numbers, but \\(4\\) and \\(6\\) give \\(10\\) and their product, \\(24\\), is a multiple of \\(4\\), so \\(10\\) can happen.",
        "misconceptionId": "G7-MULTIPLES:d8-C"
      },
      {
        "text": "a sum of \\(11\\)",
        "correct": true,
        "feedback": "Correct. The only pair that makes \\(11\\) is \\(5\\) and \\(6\\), and their product, \\(30\\), is not a multiple of \\(4\\), while \\(3\\) and \\(4\\), \\(1\\) and \\(4\\) and \\(4\\) and \\(6\\) make \\(7\\), \\(5\\) and \\(10\\); so \\(11\\) cannot happen."
      }
    ],
    "backward": "No Stage 7 source covers finding which sums cannot happen when a product is a multiple; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:d8-A",
        "description": "Chose a sum of \\(7\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Thought \\(7\\) needed a \\(1\\) and a \\(6\\), but \\(3\\) and \\(4\\) also give \\(7\\) and their product, \\(12\\), is a multiple of \\(4\\), so \\(7\\) can happen.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-MULTIPLES:d8-B",
        "description": "Chose a sum of \\(5\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Thought no pair made \\(5\\), but \\(1\\) and \\(4\\) give \\(5\\) and their product, \\(4\\), is a multiple of \\(4\\), so \\(5\\) can happen.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-MULTIPLES:d8-C",
        "description": "Chose a sum of \\(10\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Thought a large sum needed two big numbers, but \\(4\\) and \\(6\\) give \\(10\\) and their product, \\(24\\), is a multiple of \\(4\\), so \\(10\\) can happen.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A bag holds \\(20\\) marbles, \\(8\\) of them red. The probability of blue is \\(\\frac{1}{4}\\) and the only other colour is green. Which set of probabilities for red, blue and green could be right?",
    "options": [
      {
        "text": "red \\(\\frac{3}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{3}{20}\\)",
        "correct": false,
        "feedback": "Chose red \\(\\frac{3}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{3}{20}\\). These add to \\(1\\), but red is \\(8\\) of the \\(20\\) marbles, which is \\(\\frac{2}{5}\\); \\(\\frac{3}{5}\\) is the \\(12\\) marbles that are not red, so this set cannot be right.",
        "misconceptionId": "G7-PROBTOTAL:d9-A"
      },
      {
        "text": "red \\(\\frac{2}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose red \\(\\frac{2}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{2}{5}\\). Red and blue are right, but \\(\\frac{8}{20} + \\frac{5}{20} + \\frac{8}{20} = \\frac{21}{20}\\), which is more than \\(1\\), so the set is too big.",
        "misconceptionId": "G7-OTHER:d9-B"
      },
      {
        "text": "red \\(\\frac{2}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose red \\(\\frac{2}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{3}{10}\\). Red and blue are right, but \\(\\frac{8}{20} + \\frac{5}{20} + \\frac{6}{20} = \\frac{19}{20}\\), which is less than \\(1\\), so some of the outcomes are missing.",
        "misconceptionId": "G7-OTHER:d9-C"
      },
      {
        "text": "red \\(\\frac{2}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{7}{20}\\)",
        "correct": true,
        "feedback": "Correct. Red is \\(8 ÷ 20 = \\frac{2}{5}\\), and the three probabilities add to \\(\\frac{8}{20} + \\frac{5}{20} + \\frac{7}{20} = 1\\), so this is the only set that fits both facts."
      }
    ],
    "backward": "No Stage 7 source covers which set of probabilities could be right; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d9-A",
        "description": "Chose red \\(\\frac{3}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{3}{20}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — These add to \\(1\\), but red is \\(8\\) of the \\(20\\) marbles, which is \\(\\frac{2}{5}\\); \\(\\frac{3}{5}\\) is the \\(12\\) marbles that are not red, so this set cannot be right.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-OTHER:d9-B",
        "description": "Chose red \\(\\frac{2}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{2}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Red and blue are right, but \\(\\frac{8}{20} + \\frac{5}{20} + \\frac{8}{20} = \\frac{21}{20}\\), which is more than \\(1\\), so the set is too big.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d9-C",
        "description": "Chose red \\(\\frac{2}{5}\\), blue \\(\\frac{1}{4}\\), green \\(\\frac{3}{10}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Red and blue are right, but \\(\\frac{8}{20} + \\frac{5}{20} + \\frac{6}{20} = \\frac{19}{20}\\), which is less than \\(1\\), so some of the outcomes are missing.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "Tara tosses a coin in three runs and counts the heads. Which conclusion do the runs best support? Runs (heads): \\(10\\) trials \\(7\\), \\(50\\) trials \\(28\\), \\(200\\) trials \\(102\\)",
    "options": [
      {
        "text": "Biased: \\(7\\) heads in \\(10\\) tosses, expected \\(5\\)",
        "correct": false,
        "feedback": "Chose Biased: \\(7\\) heads in \\(10\\) tosses, expected \\(5\\). A fair coin gives \\(\\frac{1}{2} × 10 = 5\\) heads on average, but \\(10\\) tosses are too few for \\(2\\) extra heads to show bias; the long run is the one to weigh, and it is \\(2\\) above \\(100\\).",
        "misconceptionId": "G7-SAMPLE:d10-A"
      },
      {
        "text": "Biased: \\(28\\) heads in \\(50\\) tosses, expected \\(25\\)",
        "correct": false,
        "feedback": "Chose Biased: \\(28\\) heads in \\(50\\) tosses, expected \\(25\\). A fair coin gives \\(\\frac{1}{2} × 50 = 25\\) heads on average, and \\(3\\) extra in \\(50\\) tosses is the relative frequency \\(0.56\\); this run is still short, and the \\(200\\) tosses sit much nearer the expected count.",
        "misconceptionId": "G7-EXPPROB:d10-B"
      },
      {
        "text": "Close to fair: \\(102\\) heads in \\(200\\) tosses, expected \\(100\\)",
        "correct": true,
        "feedback": "Correct. A fair coin is expected to give \\(5\\), \\(25\\) and \\(100\\) heads in the three runs, and the runs give \\(7\\), \\(28\\) and \\(102\\). The relative frequencies are \\(0.70\\), \\(0.56\\) and \\(0.51\\); they settle towards \\(\\frac{1}{2}\\) as the trials grow, so the coin is close to fair."
      },
      {
        "text": "Biased: every run has more heads than expected",
        "correct": false,
        "feedback": "Chose Biased: every run has more heads than expected. Three runs a little above the expected count do not show bias, because the extra heads (\\(2\\), \\(3\\) and \\(2\\)) shrink to \\(0.01\\) of the tosses in the longest run, \\(102 ÷ 200 = 0.51\\).",
        "misconceptionId": "G7-MULTIPLES:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers judging bias from runs of different lengths; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d10-A",
        "description": "Chose Biased: \\(7\\) heads in \\(10\\) tosses, expected \\(5\\)",
        "rootCause": "Biased or Too-Small Sample Trusted — A fair coin gives \\(\\frac{1}{2} × 10 = 5\\) heads on average, but \\(10\\) tosses are too few for \\(2\\) extra heads to show bias; the long run is the one to weigh, and it is \\(2\\) above \\(100\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-EXPPROB:d10-B",
        "description": "Chose Biased: \\(28\\) heads in \\(50\\) tosses, expected \\(25\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — A fair coin gives \\(\\frac{1}{2} × 50 = 25\\) heads on average, and \\(3\\) extra in \\(50\\) tosses is the relative frequency \\(0.56\\); this run is still short, and the \\(200\\) tosses sit much nearer the expected count.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-MULTIPLES:d10-D",
        "description": "Chose Biased: every run has more heads than expected",
        "rootCause": "Multiple Missed When Counting in a Table — Three runs a little above the expected count do not show bias, because the extra heads (\\(2\\), \\(3\\) and \\(2\\)) shrink to \\(0.01\\) of the tosses in the longest run, \\(102 ÷ 200 = 0.51\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Which plan finds every pair with a sum of \\(6\\) exactly once, and how many outcomes is that? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Event: sum is \\(6\\)",
    "options": [
      {
        "text": "Write all \\(20\\) pairs in a grid, then pick those with a sum of \\(6\\): \\(4\\) outcomes",
        "correct": true,
        "feedback": "Correct. Two spinners give \\(4 × 5 = 20\\) pairs in a grid, and the pairs \\(1\\) and \\(5\\), \\(2\\) and \\(4\\), \\(3\\) and \\(3\\), \\(4\\) and \\(2\\) add to \\(6\\), so there are \\(4\\) outcomes, each found once."
      },
      {
        "text": "List the possible sums \\(2\\) to \\(9\\) and take the sum \\(6\\) once: \\(1\\) outcome",
        "correct": false,
        "feedback": "Chose List the possible sums \\(2\\) to \\(9\\) and take the sum \\(6\\) once: \\(1\\) outcome. Counted the sum as one outcome; a sum is made in several ways, and the pairs \\(1\\) and \\(5\\), \\(2\\) and \\(4\\), \\(3\\) and \\(3\\), \\(4\\) and \\(2\\) each give \\(6\\), so there are \\(4\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:d11-B"
      },
      {
        "text": "Write all \\(20\\) pairs but skip the pair with \\(3\\) on both as a repeat: \\(3\\) outcomes",
        "correct": false,
        "feedback": "Chose Write all \\(20\\) pairs but skip the pair with \\(3\\) on both as a repeat: \\(3\\) outcomes. Treated \\(3\\) and \\(3\\) as a repeat of a pair; it is a real outcome, one result of each spinner, so it stays and there are \\(4\\) outcomes.",
        "misconceptionId": "G7-PAIRS:d11-C"
      },
      {
        "text": "Write the pairs with a sum of \\(6\\) from A with B and again from B with A: \\(8\\) outcomes",
        "correct": false,
        "feedback": "Chose Write the pairs with a sum of \\(6\\) from A with B and again from B with A: \\(8\\) outcomes. Wrote each pair twice, once in each order; a pair is one result of each spinner and is listed once, so there are \\(4\\) outcomes.",
        "misconceptionId": "G7-PAIRS:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers listing the outcomes of two stages in an organised way; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:d11-B",
        "description": "Chose List the possible sums \\(2\\) to \\(9\\) and take the sum \\(6\\) once: \\(1\\) outcome",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the sum as one outcome; a sum is made in several ways, and the pairs \\(1\\) and \\(5\\), \\(2\\) and \\(4\\), \\(3\\) and \\(3\\), \\(4\\) and \\(2\\) each give \\(6\\), so there are \\(4\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PAIRS:d11-C",
        "description": "Chose Write all \\(20\\) pairs but skip the pair with \\(3\\) on both as a repeat: \\(3\\) outcomes",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Treated \\(3\\) and \\(3\\) as a repeat of a pair; it is a real outcome, one result of each spinner, so it stays and there are \\(4\\) outcomes.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G7-PAIRS:d11-D",
        "description": "Chose Write the pairs with a sum of \\(6\\) from A with B and again from B with A: \\(8\\) outcomes",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Wrote each pair twice, once in each order; a pair is one result of each spinner and is listed once, so there are \\(4\\) outcomes.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Imran says that in \\(108\\) games with two dice, every sum is expected at least \\(10\\) times. Which sum shows that he is wrong? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\)",
    "options": [
      {
        "text": "Sum \\(7\\)",
        "correct": false,
        "feedback": "Chose Sum \\(7\\). The six outcomes (\\(1\\), \\(6\\)), (\\(2\\), \\(5\\)), (\\(3\\), \\(4\\)), (\\(4\\), \\(3\\)), (\\(5\\), \\(2\\)) and (\\(6\\), \\(1\\)) make the most common sum, \\(\\frac{6}{36} × 108 = 18\\) games, well above \\(10\\), so it does not show Imran is wrong.",
        "misconceptionId": "G7-AVGTYPE:d12-A"
      },
      {
        "text": "Sum \\(10\\)",
        "correct": true,
        "feedback": "Correct. A sum of \\(10\\) comes from (\\(4\\), \\(6\\)), (\\(5\\), \\(5\\)) and (\\(6\\), \\(4\\)), \\(3\\) of the \\(36\\) outcomes, so \\(\\frac{3}{36} × 108 = 9\\) games are expected. That is fewer than \\(10\\), so the claim of at least \\(10\\) for every sum fails."
      },
      {
        "text": "Sum \\(5\\)",
        "correct": false,
        "feedback": "Chose Sum \\(5\\). Four outcomes, (\\(1\\), \\(4\\)), (\\(2\\), \\(3\\)), (\\(3\\), \\(2\\)) and (\\(4\\), \\(1\\)), give a sum of \\(5\\), so \\(\\frac{4}{36}\\) of the \\(108\\) games is \\(12\\) games; that is more than \\(10\\) and does not show Imran is wrong.",
        "misconceptionId": "G7-OTHER:d12-C"
      },
      {
        "text": "Sum \\(6\\)",
        "correct": false,
        "feedback": "Chose Sum \\(6\\). A sum of \\(6\\) has \\(5\\) outcomes, (\\(1\\), \\(5\\)), (\\(2\\), \\(4\\)), (\\(3\\), \\(3\\)), (\\(4\\), \\(2\\)) and (\\(5\\), \\(1\\)), and \\(\\frac{5}{36}\\) of \\(108\\) games is \\(15\\) games; that meets the claim of at least \\(10\\), so it is not a counterexample.",
        "misconceptionId": "G7-PROBEVENT:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers a counterexample to a claim about expected counts for sums; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d12-A",
        "description": "Chose Sum \\(7\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — The six outcomes (\\(1\\), \\(6\\)), (\\(2\\), \\(5\\)), (\\(3\\), \\(4\\)), (\\(4\\), \\(3\\)), (\\(5\\), \\(2\\)) and (\\(6\\), \\(1\\)) make the most common sum, \\(\\frac{6}{36} × 108 = 18\\) games, well above \\(10\\), so it does not show Imran is wrong.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-OTHER:d12-C",
        "description": "Chose Sum \\(5\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Four outcomes, (\\(1\\), \\(4\\)), (\\(2\\), \\(3\\)), (\\(3\\), \\(2\\)) and (\\(4\\), \\(1\\)), give a sum of \\(5\\), so \\(\\frac{4}{36}\\) of the \\(108\\) games is \\(12\\) games; that is more than \\(10\\) and does not show Imran is wrong.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d12-D",
        "description": "Chose Sum \\(6\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — A sum of \\(6\\) has \\(5\\) outcomes, (\\(1\\), \\(5\\)), (\\(2\\), \\(4\\)), (\\(3\\), \\(3\\)), (\\(4\\), \\(2\\)) and (\\(5\\), \\(1\\)), and \\(\\frac{5}{36}\\) of \\(108\\) games is \\(15\\) games; that meets the claim of at least \\(10\\), so it is not a counterexample.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "Tickets are numbered \\(1\\) to \\(20\\) and one is drawn. What is the probability of the event, as a percentage? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\), \\(17\\), \\(18\\), \\(19\\), \\(20\\) Event: prime",
    "options": [
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Left out \\(2\\) because it is even; \\(2\\) is prime, so there are \\(8\\) primes and \\(\\frac{8}{20} = 40\\%\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(45\\%\\)",
        "correct": false,
        "feedback": "Chose \\(45\\%\\). Counted \\(1\\) as a prime; \\(1\\) is not prime, so there are \\(8\\) primes and \\(\\frac{8}{20} = 40\\%\\).",
        "misconceptionId": "G7-COUNT:d13-B"
      },
      {
        "text": "\\(40\\%\\)",
        "correct": true,
        "feedback": "Correct. The primes are \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\) and \\(19\\), which is \\(8\\) of the \\(20\\) tickets. \\(\\frac{8}{20} = \\frac{2}{5}\\), and \\(\\frac{2}{5} = \\frac{40}{100}\\), so the probability is \\(40\\%\\)."
      },
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Found the probability of a number that is not prime (\\(12\\) of \\(20\\)); the primes are \\(8\\) of \\(20\\), which is \\(40\\%\\).",
        "misconceptionId": "G7-PROBEVENT:d13-D"
      }
    ],
    "backward": "The theoretical probability of equally likely outcomes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d13-A",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\(2\\) because it is even; \\(2\\) is prime, so there are \\(8\\) primes and \\(\\frac{8}{20} = 40\\%\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COUNT:d13-B",
        "description": "Chose \\(45\\%\\)",
        "rootCause": "Counting Off-By-One — Counted \\(1\\) as a prime; \\(1\\) is not prime, so there are \\(8\\) primes and \\(\\frac{8}{20} = 40\\%\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d13-D",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of a number that is not prime (\\(12\\) of \\(20\\)); the primes are \\(8\\) of \\(20\\), which is \\(40\\%\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Spinner A gives the tens digit and Spinner B the units digit of a number. What is the probability that the number formed is a perfect square? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(4\\), \\(5\\), \\(6\\), \\(9\\) Event: \\(10A + B\\) is a perfect square",
    "options": [
      {
        "text": "\\(4\\) out of \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(10\\). Shared the \\(4\\) squares over the \\(10\\) sectors \\((5 + 5)\\); each outcome pairs one sector of A with one of B, so there are \\(5 × 5 = 25\\) outcomes.",
        "misconceptionId": "G7-BARREAD:d14-A"
      },
      {
        "text": "\\(4\\) out of \\(25\\)",
        "correct": true,
        "feedback": "Correct. The \\(25\\) numbers include the squares \\(16\\), \\(25\\), \\(36\\) and \\(49\\), so \\(4\\) of the \\(25\\) outcomes make the event."
      },
      {
        "text": "\\(21\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(21\\) out of \\(25\\). Counted the numbers that are not perfect squares \\((25 − 4 = 21)\\); the event has \\(4\\) outcomes.",
        "misconceptionId": "G7-PROBTOTAL:d14-C"
      },
      {
        "text": "\\(1\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) out of \\(25\\). Read the spinners the wrong way round, with Spinner B as the tens digit, so only \\(64\\) is a square; Spinner A gives the tens digit.",
        "misconceptionId": "G7-SWAP:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of a two-digit number made by two spinners; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d14-A",
        "description": "Chose \\(4\\) out of \\(10\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Shared the \\(4\\) squares over the \\(10\\) sectors \\((5 + 5)\\); each outcome pairs one sector of A with one of B, so there are \\(5 × 5 = 25\\) outcomes.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d14-C",
        "description": "Chose \\(21\\) out of \\(25\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the numbers that are not perfect squares \\((25 − 4 = 21)\\); the event has \\(4\\) outcomes.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-SWAP:d14-D",
        "description": "Chose \\(1\\) out of \\(25\\)",
        "rootCause": "Values Swapped (Order Confused) — Read the spinners the wrong way round, with Spinner B as the tens digit, so only \\(64\\) is a square; Spinner A gives the tens digit.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A school-fair spinner is shown. Find the probability that it does not land on red or green. Event: red or green<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 329\" width=\"330\" height=\"329\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 18 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 60°, blue 100°, green 80°, yellow 120°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 18 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 60°, blue 100°, green 80°, yellow 120°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"330\" height=\"329\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chc4d409c1-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chc4d409c1-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"164.64\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"164.64\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">18 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 168.28 182.97 L 168.28 72.97 A 110 110 0 0 1 263.55 127.97 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 168.28 182.97 L 263.55 127.97 A 110 110 0 0 1 205.91 286.34 Z\" fill=\"url(#chc4d409c1-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 168.28 182.97 L 205.91 286.34 A 110 110 0 0 1 73.02 237.97 Z\" fill=\"url(#chc4d409c1-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"yellow\" d=\"M 168.28 182.97 L 73.02 237.97 A 110 110 0 0 1 168.28 72.97 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"228.28\" y=\"75.05\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"202.38\" y=\"128.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n<text class=\"cat-label\" x=\"281.05\" y=\"238.02\" font-size=\"13\" text-anchor=\"start\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"232.37\" y=\"210.8\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">100°</text>\n<text class=\"cat-label\" x=\"127.24\" y=\"309.74\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"144.96\" y=\"251.56\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">80°</text>\n<text class=\"cat-label\" x=\"64.36\" y=\"118.97\" font-size=\"13\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<text class=\"angle\" x=\"109.22\" y=\"153.37\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">120°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{11}{18}\\)",
        "correct": true,
        "feedback": "Correct. Each of the \\(18\\) equal sectors is \\(360 ÷ 18 = 20\\)°, so red is \\(60 ÷ 20 = 3\\) sectors and green is \\(80 ÷ 20 = 4\\) sectors; red or green is \\(7\\) sectors, so not red or green is \\(18 − 7 = 11\\) sectors, \\(\\frac{11}{18}\\)."
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Took away only the red sectors (\\(18 − 3 = 15\\) sectors); green counts as part of the event too, so \\(18 − 7 = 11\\) sectors are not red or green, \\(\\frac{11}{18}\\).",
        "misconceptionId": "G7-PROBTOTAL:d15-B"
      },
      {
        "text": "\\(\\frac{7}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{18}\\). Found the probability of red or green (\\(3 + 4 = 7\\) of the \\(18\\) sectors); not red or green is the other \\(18 − 7 = 11\\) sectors, so \\(\\frac{11}{18}\\).",
        "misconceptionId": "G7-PROBEVENT:d15-C"
      },
      {
        "text": "\\(\\frac{7}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{11}\\). Compared the \\(7\\) red or green sectors with the \\(11\\) others; a probability is over all \\(18\\) sectors, so it is \\(\\frac{11}{18}\\).",
        "misconceptionId": "G7-PROBTOTAL:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of not an event on a spinner; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d15-B",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took away only the red sectors (\\(18 − 3 = 15\\) sectors); green counts as part of the event too, so \\(18 − 7 = 11\\) sectors are not red or green, \\(\\frac{11}{18}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d15-C",
        "description": "Chose \\(\\frac{7}{18}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of red or green (\\(3 + 4 = 7\\) of the \\(18\\) sectors); not red or green is the other \\(18 − 7 = 11\\) sectors, so \\(\\frac{11}{18}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d15-D",
        "description": "Chose \\(\\frac{7}{11}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Compared the \\(7\\) red or green sectors with the \\(11\\) others; a probability is over all \\(18\\) sectors, so it is \\(\\frac{11}{18}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "A spinner was spun \\(200\\) times. Find the relative frequency of red or green. Event: red or green<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 286 236\" width=\"286\" height=\"236\" role=\"img\" aria-label=\"A vertical bar chart titled “Results of 200 spins”, showing spins for red, blue, green and yellow; one square is 10 spins and the axis is numbered every 10 from 0 to 70; values: red 60, blue 40, yellow 50; the bar for green is drawn 5 squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Results of 200 spins”, showing spins for red, blue, green and yellow; one square is 10 spins and the axis is numbered every 10 from 0 to 70; values: red 60, blue 40, yellow 50; the bar for green is drawn 5 squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"286\" height=\"236\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"142.72\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of 200 spins</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"271.44\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"271.44\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"271.44\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"271.44\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"271.44\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"271.44\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"271.44\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"271.44\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">spins</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"66.2\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"cat-label\" x=\"124.84\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"cat-label\" x=\"183.48\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"cat-label\" x=\"242.12\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<rect class=\"bar\" data-cat=\"red\" x=\"50.2\" y=\"84\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" x=\"108.84\" y=\"124\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"green\" x=\"167.48\" y=\"104\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"yellow\" x=\"226.12\" y=\"104\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"204\" x2=\"271.44\" y2=\"204\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"204\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(0.45\\)",
        "correct": false,
        "feedback": "Chose \\(0.45\\). Found the relative frequency of blue or yellow (\\(40 + 50 = 90\\), then \\(90 ÷ 200 = 0.45\\)), the complement of red or green; red or green is \\(60 + 50 = 110\\) spins, so \\(110 ÷ 200 = 0.55\\).",
        "misconceptionId": "G7-COMPLEMENT:d16-A"
      },
      {
        "text": "\\(0.30\\)",
        "correct": false,
        "feedback": "Chose \\(0.30\\). Used the red bar only \\((60 ÷ 200 = 0.30)\\) and left out the unlabelled green bar; green is \\(200 − 60 − 40 − 50 = 50\\) spins, so red or green is \\(110 ÷ 200 = 0.55\\).",
        "misconceptionId": "G7-DATATYPE:d16-B"
      },
      {
        "text": "\\(0.25\\)",
        "correct": false,
        "feedback": "Chose \\(0.25\\). Gave the green bar only \\((50 ÷ 200 = 0.25)\\) and left out the red spins; red or green is \\(60 + 50 = 110\\) spins, so \\(110 ÷ 200 = 0.55\\).",
        "misconceptionId": "G7-BARREAD:d16-C"
      },
      {
        "text": "\\(0.55\\)",
        "correct": true,
        "feedback": "Correct. The visible bars add to \\(60 + 40 + 50 = 150\\), so the unlabelled green bar is \\(200 − 150 = 50\\) spins. Red or green is \\(60 + 50 = 110\\) spins, and \\(110 ÷ 200 = 0.55\\)."
      }
    ],
    "backward": "Experimental probability from the results of trials, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d16-A",
        "description": "Chose \\(0.45\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the relative frequency of blue or yellow (\\(40 + 50 = 90\\), then \\(90 ÷ 200 = 0.45\\)), the complement of red or green; red or green is \\(60 + 50 = 110\\) spins, so \\(110 ÷ 200 = 0.55\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-DATATYPE:d16-B",
        "description": "Chose \\(0.30\\)",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Used the red bar only \\((60 ÷ 200 = 0.30)\\) and left out the unlabelled green bar; green is \\(200 − 60 − 40 − 50 = 50\\) spins, so red or green is \\(110 ÷ 200 = 0.55\\).",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G7-BARREAD:d16-C",
        "description": "Chose \\(0.25\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave the green bar only \\((50 ÷ 200 = 0.25)\\) and left out the red spins; red or green is \\(60 + 50 = 110\\) spins, so \\(110 ÷ 200 = 0.55\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Two dice are rolled. How many outcomes do not have a product that is a multiple of \\(6\\)? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: not product is a multiple of \\(6\\)",
    "options": [
      {
        "text": "\\(21\\) outcomes",
        "correct": true,
        "feedback": "Correct. Two dice give \\(6 × 6 = 36\\) outcomes. The \\(11\\) outcomes with a \\(6\\) and the \\(4\\) outcomes \\(2\\) and \\(3\\), \\(3\\) and \\(2\\), \\(3\\) and \\(4\\), \\(4\\) and \\(3\\) have a product that is a multiple of \\(6\\), \\(15\\) in all, so \\(36 − 15 = 21\\) outcomes."
      },
      {
        "text": "\\(25\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(25\\) outcomes. Thought a product is a multiple of \\(6\\) only when a die shows \\(6\\) (\\(11\\) outcomes, \\(36 − 11 = 25\\)); \\(2 × 3\\) and \\(3 × 4\\) also give multiples of \\(6\\), so there are \\(15\\) and \\(36 − 15 = 21\\) outcomes.",
        "misconceptionId": "G7-INCOMPLETE:d17-B"
      },
      {
        "text": "\\(32\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(32\\) outcomes. Counted only the products equal to \\(6\\) (\\(1 × 6\\), \\(6 × 1\\), \\(2 × 3\\), \\(3 × 2\\)), \\(36 − 4 = 32\\); products such as \\(12\\) and \\(18\\) are multiples of \\(6\\) too, so there are \\(15\\) and \\(36 − 15 = 21\\) outcomes.",
        "misconceptionId": "G7-COUNT:d17-C"
      },
      {
        "text": "\\(15\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(15\\) outcomes. Counted the outcomes whose product is a multiple of \\(6\\); the question asks for the others, so \\(36 − 15 = 21\\) outcomes.",
        "misconceptionId": "G7-WRONGQ:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers counting outcomes with one condition; new at Stage 8.",
    "forward": "Level 4 D17 counts the outcomes with a prime sum.",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d17-B",
        "description": "Chose \\(25\\) outcomes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Thought a product is a multiple of \\(6\\) only when a die shows \\(6\\) (\\(11\\) outcomes, \\(36 − 11 = 25\\)); \\(2 × 3\\) and \\(3 × 4\\) also give multiples of \\(6\\), so there are \\(15\\) and \\(36 − 15 = 21\\) outcomes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COUNT:d17-C",
        "description": "Chose \\(32\\) outcomes",
        "rootCause": "Counting Off-By-One — Counted only the products equal to \\(6\\) (\\(1 × 6\\), \\(6 × 1\\), \\(2 × 3\\), \\(3 × 2\\)), \\(36 − 4 = 32\\); products such as \\(12\\) and \\(18\\) are multiples of \\(6\\) too, so there are \\(15\\) and \\(36 − 15 = 21\\) outcomes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WRONGQ:d17-D",
        "description": "Chose \\(15\\) outcomes",
        "rootCause": "Wrong Value Reported — Counted the outcomes whose product is a multiple of \\(6\\); the question asks for the others, so \\(36 − 15 = 21\\) outcomes.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two dice are rolled together in a game played \\(108\\) times. How many games are expected to give the event below? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: not sum is a multiple of \\(3\\)",
    "options": [
      {
        "text": "\\(36\\) games",
        "correct": false,
        "feedback": "Chose \\(36\\) games. Found the games with a sum that is a multiple of \\(3\\) \\((\\frac{12}{36} × 108 = 36)\\); the event is not a multiple of \\(3\\), which is \\(\\frac{24}{36} × 108 = 72\\).",
        "misconceptionId": "G7-PROBEVENT:d18-A"
      },
      {
        "text": "\\(75\\) games",
        "correct": false,
        "feedback": "Chose \\(75\\) games. Left out the sum of \\(12\\), which is (\\(6\\), \\(6\\)), and counted only \\(11\\) outcomes with a multiple of \\(3\\) \\((\\frac{25}{36} × 108 = 75)\\); all \\(12\\) outcomes count, so not a multiple of \\(3\\) is \\(\\frac{24}{36}\\) and \\(72\\) games.",
        "misconceptionId": "G7-PROBEVENT:d18-B"
      },
      {
        "text": "\\(24\\) games",
        "correct": false,
        "feedback": "Chose \\(24\\) games. Gave the number of outcomes that are not a multiple of \\(3\\); the question asks how many of \\(108\\) games are expected, \\(\\frac{24}{36} × 108 = 72\\).",
        "misconceptionId": "G7-WRONGQ:d18-C"
      },
      {
        "text": "\\(72\\) games",
        "correct": true,
        "feedback": "Correct. The sums \\(3\\), \\(6\\), \\(9\\) and \\(12\\) have \\(2 + 5 + 4 + 1 = 12\\) of the \\(36\\) outcomes, so not a multiple of \\(3\\) is \\(24\\) of \\(36\\), \\(\\frac{2}{3}\\), and \\(\\frac{2}{3} × 108 = 72\\) games."
      }
    ],
    "backward": "No Stage 7 source covers a complement on a grid followed by an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:d18-A",
        "description": "Chose \\(36\\) games",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the games with a sum that is a multiple of \\(3\\) \\((\\frac{12}{36} × 108 = 36)\\); the event is not a multiple of \\(3\\), which is \\(\\frac{24}{36} × 108 = 72\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d18-B",
        "description": "Chose \\(75\\) games",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Left out the sum of \\(12\\), which is (\\(6\\), \\(6\\)), and counted only \\(11\\) outcomes with a multiple of \\(3\\) \\((\\frac{25}{36} × 108 = 75)\\); all \\(12\\) outcomes count, so not a multiple of \\(3\\) is \\(\\frac{24}{36}\\) and \\(72\\) games.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-WRONGQ:d18-C",
        "description": "Chose \\(24\\) games",
        "rootCause": "Wrong Value Reported — Gave the number of outcomes that are not a multiple of \\(3\\); the question asks how many of \\(108\\) games are expected, \\(\\frac{24}{36} × 108 = 72\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "Rani scores a point if the card is a multiple of \\(3\\). Karan scores a point if it is a factor of \\(12\\). Is the game fair? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\) Event A: a multiple of \\(3\\) Event B: a factor of \\(12\\)",
    "options": [
      {
        "text": "Fair: \\(\\frac{1}{3}\\) each",
        "correct": false,
        "feedback": "Chose Fair: \\(\\frac{1}{3}\\) each. Left out the factors \\(1\\) and \\(12\\) and counted only \\(2\\), \\(3\\), \\(4\\) and \\(6\\); \\(1\\) and \\(12\\) are factors of \\(12\\) too, so Karan has \\(6\\) cards, \\(\\frac{1}{2}\\).",
        "misconceptionId": "G7-COUNT:d19-A"
      },
      {
        "text": "Not fair: \\(\\frac{1}{3}\\) and \\(\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Rani's cards are \\(3\\), \\(6\\), \\(9\\) and \\(12\\), so \\(\\frac{4}{12} = \\frac{1}{3}\\). Karan's cards are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) and \\(12\\), so \\(\\frac{6}{12} = \\frac{1}{2}\\). The two probabilities are not equal, so the game is not fair."
      },
      {
        "text": "Not fair: \\(\\frac{1}{3}\\) and \\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{1}{3}\\) and \\(\\frac{5}{12}\\). Left \\(12\\) out of Karan's factors; \\(12\\) is a factor of itself, so he has \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) and \\(12\\), \\(6\\) cards, \\(\\frac{1}{2}\\).",
        "misconceptionId": "G7-FACTORS:d19-C"
      },
      {
        "text": "Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{1}{2}\\). Left \\(12\\) out of Rani's multiples of \\(3\\); \\(12 = 3 × 4\\), so she has \\(3\\), \\(6\\), \\(9\\) and \\(12\\), \\(4\\) cards, \\(\\frac{1}{3}\\).",
        "misconceptionId": "G7-MULTIPLES:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers deciding whether a game is fair; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d19-A",
        "description": "Chose Fair: \\(\\frac{1}{3}\\) each",
        "rootCause": "Counting Off-By-One — Left out the factors \\(1\\) and \\(12\\) and counted only \\(2\\), \\(3\\), \\(4\\) and \\(6\\); \\(1\\) and \\(12\\) are factors of \\(12\\) too, so Karan has \\(6\\) cards, \\(\\frac{1}{2}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-FACTORS:d19-C",
        "description": "Chose Not fair: \\(\\frac{1}{3}\\) and \\(\\frac{5}{12}\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Left \\(12\\) out of Karan's factors; \\(12\\) is a factor of itself, so he has \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) and \\(12\\), \\(6\\) cards, \\(\\frac{1}{2}\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-MULTIPLES:d19-D",
        "description": "Chose Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{1}{2}\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Left \\(12\\) out of Rani's multiples of \\(3\\); \\(12 = 3 × 4\\), so she has \\(3\\), \\(6\\), \\(9\\) and \\(12\\), \\(4\\) cards, \\(\\frac{1}{3}\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Two dice are rolled. Which event is more likely, or are they equally likely? Each answer gives a number of outcomes. List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event A: the two are the same Event B: sum is \\(7\\)",
    "options": [
      {
        "text": "Event A: \\(6\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose Event A: \\(6\\) out of \\(36\\). Counted the \\(6\\) matching outcomes correctly but thought a match must be more likely; the sum \\(7\\) also has \\(6\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:d20-A"
      },
      {
        "text": "Event B: \\(6\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose Event B: \\(6\\) out of \\(36\\). Counted the \\(6\\) outcomes with sum \\(7\\) correctly but thought the most common sum must win; the two dice match in \\(6\\) outcomes as well.",
        "misconceptionId": "G7-AVGTYPE:d20-B"
      },
      {
        "text": "Equally likely: \\(6\\) out of \\(36\\)",
        "correct": true,
        "feedback": "Correct. The two dice match in \\(6\\) outcomes (\\(1\\) and \\(1\\) up to \\(6\\) and \\(6\\)), and the sum \\(7\\) also has \\(6\\) outcomes (\\(1\\) and \\(6\\), \\(2\\) and \\(5\\), \\(3\\) and \\(4\\) and their reverses), so the events are equally likely."
      },
      {
        "text": "Event B: \\(12\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose Event B: \\(12\\) out of \\(36\\). Counted the pairs of the sum \\(7\\) twice (\\(1\\) and \\(6\\), \\(6\\) and \\(1\\) and then again); the sum \\(7\\) has \\(6\\) outcomes, the same as a match.",
        "misconceptionId": "G7-PROBEVENT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two events on one sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:d20-A",
        "description": "Chose Event A: \\(6\\) out of \\(36\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the \\(6\\) matching outcomes correctly but thought a match must be more likely; the sum \\(7\\) also has \\(6\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d20-B",
        "description": "Chose Event B: \\(6\\) out of \\(36\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Counted the \\(6\\) outcomes with sum \\(7\\) correctly but thought the most common sum must win; the two dice match in \\(6\\) outcomes as well.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d20-D",
        "description": "Chose Event B: \\(12\\) out of \\(36\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the pairs of the sum \\(7\\) twice (\\(1\\) and \\(6\\), \\(6\\) and \\(1\\) and then again); the sum \\(7\\) has \\(6\\) outcomes, the same as a match.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "Two spinners are spun, one numbered \\(1\\) to \\(5\\) and one numbered \\(1\\) to \\(4\\). Find the probability that at least one number is greater than \\(3\\). Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Event: at least one is greater than \\(3\\)",
    "options": [
      {
        "text": "\\(\\frac{13}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{20}\\). Added the two chances, \\(\\frac{2}{5} + \\frac{1}{4}\\); the pairs where both numbers are greater than \\(3\\) are counted twice. Count the \\(20\\) pairs instead: \\(\\frac{11}{20}\\).",
        "misconceptionId": "G7-OVERLAP:d21-A"
      },
      {
        "text": "\\(\\frac{11}{20}\\)",
        "correct": true,
        "feedback": "Correct. A number is not greater than \\(3\\) for \\(3\\) of the \\(5\\) values on Spinner A and \\(3\\) of the \\(4\\) on Spinner B, so neither is greater than \\(3\\) in \\(3 × 3 = 9\\) of the \\(5 × 4 = 20\\) pairs, and at least one is in \\(20 − 9 = 11\\) of the \\(20\\) pairs, \\(\\frac{11}{20}\\)."
      },
      {
        "text": "\\(\\frac{9}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{20}\\). Found the probability that neither number is greater than \\(3\\) (\\(3 × 3 = 9\\) of the \\(20\\) pairs) and stopped; at least one is the rest, \\(1 − \\frac{9}{20} = \\frac{11}{20}\\).",
        "misconceptionId": "G7-COMPLEMENT:d21-C"
      },
      {
        "text": "\\(\\frac{1}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{10}\\). Found only the pairs where both numbers are greater than \\(3\\) (\\(2 × 1 = 2\\) of the \\(20\\) pairs); at least one also includes the pairs where just one is, \\(\\frac{11}{20}\\).",
        "misconceptionId": "G7-OVERLAP:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers at least one in two stages as \\(1\\) minus none; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d21-A",
        "description": "Chose \\(\\frac{13}{20}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two chances, \\(\\frac{2}{5} + \\frac{1}{4}\\); the pairs where both numbers are greater than \\(3\\) are counted twice.",
        "remediation": "Count the \\(20\\) pairs instead: \\(\\frac{11}{20}\\)."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d21-C",
        "description": "Chose \\(\\frac{9}{20}\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the probability that neither number is greater than \\(3\\) (\\(3 × 3 = 9\\) of the \\(20\\) pairs) and stopped; at least one is the rest, \\(1 − \\frac{9}{20} = \\frac{11}{20}\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-OVERLAP:d21-D",
        "description": "Chose \\(\\frac{1}{10}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found only the pairs where both numbers are greater than \\(3\\) (\\(2 × 1 = 2\\) of the \\(20\\) pairs); at least one also includes the pairs where just one is, \\(\\frac{11}{20}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "The spinner is spun in three runs. Which run has the relative frequency of red nearest the theoretical probability? Event: red Runs (red): \\(8\\) trials \\(4\\), \\(40\\) trials \\(14\\), \\(100\\) trials \\(38\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 319 328\" width=\"319\" height=\"328\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 8 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 135°, blue 90°, green 135°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 8 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 135°, blue 90°, green 135°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"319\" height=\"328\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chee0410f2-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chee0410f2-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"159.11\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"159.11\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">8 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 167.17 174 L 167.17 64 A 110 110 0 0 1 244.95 251.78 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 167.17 174 L 244.95 251.78 A 110 110 0 0 1 89.38 251.78 Z\" fill=\"url(#chee0410f2-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 167.17 174 L 89.38 251.78 A 110 110 0 0 1 167.17 64 Z\" fill=\"url(#chee0410f2-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"278.03\" y=\"124.08\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"230.17\" y=\"152.4\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">135°</text>\n<text class=\"cat-label\" x=\"167.17\" y=\"308\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"167.17\" y=\"246.7\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"124.08\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"104.16\" y=\"152.4\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">135°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(100\\) trials: \\(0.38\\)",
        "correct": true,
        "feedback": "Correct. Red at \\(135\\)° is \\(3\\) of the \\(8\\) sectors, so the theoretical probability is \\(\\frac{3}{8} = 0.375\\). The runs give \\(0.50\\), \\(0.35\\) and \\(38 ÷ 100 = 0.38\\); \\(0.38\\) is the nearest to \\(0.375\\)."
      },
      {
        "text": "\\(40\\) trials: \\(0.35\\)",
        "correct": false,
        "feedback": "Chose \\(40\\) trials: \\(0.35\\). Fourteen reds in \\(40\\) trials is \\(0.35\\), which is \\(0.025\\) below the theoretical \\(\\frac{3}{8} = 0.375\\); the run of \\(100\\) trials \\((0.38)\\) is only \\(0.005\\) above.",
        "misconceptionId": "G7-EXPPROB:d22-B"
      },
      {
        "text": "\\(8\\) trials: \\(0.50\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) trials: \\(0.50\\). Four reds in \\(8\\) trials is \\(0.50\\), which is \\(0.125\\) above the theoretical \\(0.375\\); a short run can be far from the theory, and the run of \\(100\\) trials \\((0.38)\\) is much closer.",
        "misconceptionId": "G7-EXPPROB:d22-C"
      },
      {
        "text": "\\(100\\) trials: \\(0.62\\)",
        "correct": false,
        "feedback": "Chose \\(100\\) trials: \\(0.62\\). Gave the relative frequency of not red in the longest run \\((62 ÷ 100 = 0.62)\\); the question is about red, \\(38 ÷ 100 = 0.38\\).",
        "misconceptionId": "G7-EXPPROB:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing runs of different lengths with the theoretical probability; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:d22-B",
        "description": "Chose \\(40\\) trials: \\(0.35\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Fourteen reds in \\(40\\) trials is \\(0.35\\), which is \\(0.025\\) below the theoretical \\(\\frac{3}{8} = 0.375\\); the run of \\(100\\) trials \\((0.38)\\) is only \\(0.005\\) above.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:d22-C",
        "description": "Chose \\(8\\) trials: \\(0.50\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Four reds in \\(8\\) trials is \\(0.50\\), which is \\(0.125\\) above the theoretical \\(0.375\\); a short run can be far from the theory, and the run of \\(100\\) trials \\((0.38)\\) is much closer.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:d22-D",
        "description": "Chose \\(100\\) trials: \\(0.62\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Gave the relative frequency of not red in the longest run \\((62 ÷ 100 = 0.62)\\); the question is about red, \\(38 ÷ 100 = 0.38\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Spinner A gives the tens digit and Spinner B the units digit of a two-digit number. How many outcomes make a perfect square? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: \\(10A + B\\) is a perfect square",
    "options": [
      {
        "text": "\\(6\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(6\\) outcomes. Counted every two-digit perfect square from \\(16\\) to \\(81\\); the spinners cannot make \\(49\\) (units digit \\(9\\)) or \\(81\\) (tens digit \\(8\\)), so the squares are \\(16\\), \\(25\\), \\(36\\) and \\(64\\), \\(4\\) outcomes.",
        "misconceptionId": "G7-COUNT:d23-A"
      },
      {
        "text": "\\(3\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(3\\) outcomes. Left out \\(64\\); it is a perfect square \\((8 × 8)\\) with tens digit \\(6\\) and units digit \\(4\\), so the squares are \\(16\\), \\(25\\), \\(36\\) and \\(64\\), \\(4\\) outcomes.",
        "misconceptionId": "G7-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(4\\) outcomes",
        "correct": true,
        "feedback": "Correct. The numbers the spinners can make run from \\(11\\) to \\(66\\), and the perfect squares in that range are \\(16\\), \\(25\\), \\(36\\) and \\(64\\): \\(1\\) and \\(6\\), \\(2\\) and \\(5\\), \\(3\\) and \\(6\\), \\(6\\) and \\(4\\), so there are \\(4\\) outcomes."
      },
      {
        "text": "\\(2\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(2\\) outcomes. Stopped after \\(16\\) and \\(25\\); the squares \\(36\\) and \\(64\\) are also two-digit numbers the spinners can make, so there are \\(4\\) outcomes.",
        "misconceptionId": "G7-SQUARE:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers counting the outcomes that make an event; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d23-A",
        "description": "Chose \\(6\\) outcomes",
        "rootCause": "Counting Off-By-One — Counted every two-digit perfect square from \\(16\\) to \\(81\\); the spinners cannot make \\(49\\) (units digit \\(9\\)) or \\(81\\) (tens digit \\(8\\)), so the squares are \\(16\\), \\(25\\), \\(36\\) and \\(64\\), \\(4\\) outcomes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d23-B",
        "description": "Chose \\(3\\) outcomes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\(64\\); it is a perfect square \\((8 × 8)\\) with tens digit \\(6\\) and units digit \\(4\\), so the squares are \\(16\\), \\(25\\), \\(36\\) and \\(64\\), \\(4\\) outcomes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SQUARE:d23-D",
        "description": "Chose \\(2\\) outcomes",
        "rootCause": "Square Number Confused — Stopped after \\(16\\) and \\(25\\); the squares \\(36\\) and \\(64\\) are also two-digit numbers the spinners can make, so there are \\(4\\) outcomes.",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Spinner A gives the tens digit and Spinner B the ones digit of a number. Find the percentage chance of making a perfect square. Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\) Event: \\(10A + B\\) is a perfect square",
    "options": [
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Took the sample space as \\(10\\) \\((5 + 5)\\), so \\(3\\) of \\(10\\); two spinners with \\(5\\) sectors give \\(5 × 5 = 25\\) outcomes, and \\(\\frac{3}{25} = 12\\%\\).",
        "misconceptionId": "G7-SAMPLE:d24-A"
      },
      {
        "text": "\\(88\\%\\)",
        "correct": false,
        "feedback": "Chose \\(88\\%\\). Found the chance that the number is not a perfect square (\\(22\\) of \\(25\\)); the question asks for a perfect square, \\(\\frac{3}{25} = 12\\%\\).",
        "misconceptionId": "G7-WRONGQ:d24-B"
      },
      {
        "text": "\\(3\\%\\)",
        "correct": false,
        "feedback": "Chose \\(3\\%\\). Read the count of favourable outcomes \\((3)\\) as the percentage; the count is \\(3\\) out of \\(25\\), and \\(\\frac{3}{25} = 12\\%\\).",
        "misconceptionId": "G7-MEANCOUNT:d24-C"
      },
      {
        "text": "\\(12\\%\\)",
        "correct": true,
        "feedback": "Correct. The perfect squares that can be made are \\(16\\), \\(25\\) and \\(36\\), so \\(3\\) of the \\(5 × 5 = 25\\) outcomes are favourable, \\(\\frac{3}{25} = 12\\%\\)."
      }
    ],
    "backward": "No Stage 7 source covers the percentage chance from a count of favourable pairs; new at Stage 8.",
    "forward": "Level 4 D18 counts the favourable pairs of two dice and gives the probability as a fraction.",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d24-A",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Biased or Too-Small Sample Trusted — Took the sample space as \\(10\\) \\((5 + 5)\\), so \\(3\\) of \\(10\\); two spinners with \\(5\\) sectors give \\(5 × 5 = 25\\) outcomes, and \\(\\frac{3}{25} = 12\\%\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-WRONGQ:d24-B",
        "description": "Chose \\(88\\%\\)",
        "rootCause": "Wrong Value Reported — Found the chance that the number is not a perfect square (\\(22\\) of \\(25\\)); the question asks for a perfect square, \\(\\frac{3}{25} = 12\\%\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d24-C",
        "description": "Chose \\(3\\%\\)",
        "rootCause": "Mean Shared by the Wrong Count — Read the count of favourable outcomes \\((3)\\) as the percentage; the count is \\(3\\) out of \\(25\\), and \\(\\frac{3}{25} = 12\\%\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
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
    "question": "Meena scores a point if the card is a multiple of \\(4\\). Imran scores a point if it is a factor of \\(16\\). Is the game fair? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\) Event A: a multiple of \\(4\\) Event B: a factor of \\(16\\)",
    "options": [
      {
        "text": "Fair: \\(\\frac{1}{4}\\) each",
        "correct": false,
        "feedback": "Chose Fair: \\(\\frac{1}{4}\\) each. Left \\(16\\) out of Imran's factors (\\(1\\), \\(2\\), \\(4\\) and \\(8\\), \\(4\\) cards); \\(16\\) is a factor of itself, so Imran has \\(1\\), \\(2\\), \\(4\\), \\(8\\) and \\(16\\), \\(5\\) cards, \\(\\frac{5}{16}\\).",
        "misconceptionId": "G7-FACTORS:r1-A"
      },
      {
        "text": "Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{11}{16}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{11}{16}\\). Gave Imran the cards that are not factors of \\(16\\) (\\(11\\) cards); his factors are \\(5\\) cards, so he has \\(\\frac{5}{16}\\).",
        "misconceptionId": "G7-PROBTOTAL:r1-B"
      },
      {
        "text": "Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{5}{11}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{5}{11}\\). Put Imran's \\(5\\) cards over the \\(11\\) cards that are not factors; the probability is over all \\(16\\) cards, \\(\\frac{5}{16}\\).",
        "misconceptionId": "G7-PROBTOTAL:r1-C"
      },
      {
        "text": "Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{5}{16}\\)",
        "correct": true,
        "feedback": "Correct. Meena's cards are \\(4\\), \\(8\\), \\(12\\) and \\(16\\), so \\(\\frac{4}{16} = \\frac{1}{4}\\). Imran's cards are \\(1\\), \\(2\\), \\(4\\), \\(8\\) and \\(16\\), so \\(\\frac{5}{16}\\). The two probabilities are not equal, so the game is not fair."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a game on a list of cards is fair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORS:r1-A",
        "description": "Chose Fair: \\(\\frac{1}{4}\\) each",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Left \\(16\\) out of Imran's factors (\\(1\\), \\(2\\), \\(4\\) and \\(8\\), \\(4\\) cards); \\(16\\) is a factor of itself, so Imran has \\(1\\), \\(2\\), \\(4\\), \\(8\\) and \\(16\\), \\(5\\) cards, \\(\\frac{5}{16}\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r1-B",
        "description": "Chose Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{11}{16}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave Imran the cards that are not factors of \\(16\\) (\\(11\\) cards); his factors are \\(5\\) cards, so he has \\(\\frac{5}{16}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r1-C",
        "description": "Chose Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{5}{11}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put Imran's \\(5\\) cards over the \\(11\\) cards that are not factors; the probability is over all \\(16\\) cards, \\(\\frac{5}{16}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Two \\(5\\)-sector spinners are spun. Which event is more likely, or are they equally likely? Each answer gives a number of outcomes. Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Event A: the two are the same Event B: sum is \\(6\\)",
    "options": [
      {
        "text": "Event B: \\(15\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose Event B: \\(15\\) out of \\(25\\). Read the sum is \\(6\\) as the sum is at least \\(6\\), which has \\(15\\) outcomes; the sum \\(6\\) alone has \\(5\\).",
        "misconceptionId": "G7-COMPARE:r2-A"
      },
      {
        "text": "Equally likely: \\(5\\) out of \\(25\\)",
        "correct": true,
        "feedback": "Correct. The two spinners match in \\(5\\) outcomes (\\(1\\) and \\(1\\) up to \\(5\\) and \\(5\\)), and the sum \\(6\\) also has \\(5\\) outcomes (\\(1\\) and \\(5\\), \\(2\\) and \\(4\\), \\(3\\) and \\(3\\), \\(4\\) and \\(2\\), \\(5\\) and \\(1\\)), so the events are equally likely."
      },
      {
        "text": "Event A: \\(5\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose Event A: \\(5\\) out of \\(25\\). Counted the \\(5\\) matching outcomes correctly but thought a match must be more likely; the sum \\(6\\) also has \\(5\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:r2-C"
      },
      {
        "text": "Event B: \\(9\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose Event B: \\(9\\) out of \\(25\\). Counted the sums \\(5\\) and \\(6\\) together \\((4 + 5 = 9)\\); the event is the sum \\(6\\) alone, which has \\(5\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the chances of two events on one grid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r2-A",
        "description": "Chose Event B: \\(15\\) out of \\(25\\)",
        "rootCause": "Values Not Actually Compared — Read the sum is \\(6\\) as the sum is at least \\(6\\), which has \\(15\\) outcomes; the sum \\(6\\) alone has \\(5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r2-C",
        "description": "Chose Event A: \\(5\\) out of \\(25\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the \\(5\\) matching outcomes correctly but thought a match must be more likely; the sum \\(6\\) also has \\(5\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r2-D",
        "description": "Chose Event B: \\(9\\) out of \\(25\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the sums \\(5\\) and \\(6\\) together \\((4 + 5 = 9)\\); the event is the sum \\(6\\) alone, which has \\(5\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "Two spinners are spun, one numbered \\(1\\) to \\(3\\) and one numbered \\(1\\) to \\(5\\). Find the probability that at least one number is greater than \\(2\\). Spinner A: \\(1\\), \\(2\\), \\(3\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Event: at least one is greater than \\(2\\)",
    "options": [
      {
        "text": "\\(\\frac{14}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{15}\\). Added the two chances, \\(\\frac{1}{3} + \\frac{3}{5}\\); the pairs where both numbers are greater than \\(2\\) are counted twice. Count the \\(15\\) pairs instead: \\(\\frac{11}{15}\\).",
        "misconceptionId": "G7-OVERLAP:r3-A"
      },
      {
        "text": "\\(\\frac{8}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{15}\\). Counted only the pairs where exactly one number is greater than \\(2\\) (\\(1 × 2 + 2 × 3 = 8\\) of the \\(15\\) pairs); the pairs where both are greater than \\(2\\) count as well, so the answer is \\(\\frac{11}{15}\\).",
        "misconceptionId": "G7-OVERLAP:r3-B"
      },
      {
        "text": "\\(\\frac{11}{15}\\)",
        "correct": true,
        "feedback": "Correct. A number is not greater than \\(2\\) for \\(2\\) of the \\(3\\) values on Spinner A and \\(2\\) of the \\(5\\) on Spinner B, so neither is greater than \\(2\\) in \\(2 × 2 = 4\\) of the \\(3 × 5 = 15\\) pairs, and at least one is in \\(15 − 4 = 11\\) of the \\(15\\) pairs, \\(\\frac{11}{15}\\)."
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Gave the chance for Spinner B alone (\\(3\\) of its \\(5\\) numbers); Spinner A can also show a number greater than \\(2\\), so the answer is \\(\\frac{11}{15}\\).",
        "misconceptionId": "G7-ONESTAGE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for at least one in two stages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r3-A",
        "description": "Chose \\(\\frac{14}{15}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two chances, \\(\\frac{1}{3} + \\frac{3}{5}\\); the pairs where both numbers are greater than \\(2\\) are counted twice.",
        "remediation": "Count the \\(15\\) pairs instead: \\(\\frac{11}{15}\\)."
      },
      {
        "misconceptionId": "G7-OVERLAP:r3-B",
        "description": "Chose \\(\\frac{8}{15}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the pairs where exactly one number is greater than \\(2\\) (\\(1 × 2 + 2 × 3 = 8\\) of the \\(15\\) pairs); the pairs where both are greater than \\(2\\) count as well, so the answer is \\(\\frac{11}{15}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ONESTAGE:r3-D",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Only One Stage Counted (Combined Events) — Gave the chance for Spinner B alone (\\(3\\) of its \\(5\\) numbers); Spinner A can also show a number greater than \\(2\\), so the answer is \\(\\frac{11}{15}\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "The spinner is spun in three runs. Which run has the relative frequency of red nearest the theoretical probability? Event: red Runs (red): \\(20\\) trials \\(7\\), \\(100\\) trials \\(31\\), \\(200\\) trials \\(66\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 291 328\" width=\"291\" height=\"328\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 10 equal sectors, with sectors for green, yellow and red, drawn clockwise from the top in that order; angles: green 108°, yellow 144°, red 108°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 10 equal sectors, with sectors for green, yellow and red, drawn clockwise from the top in that order; angles: green 108°, yellow 144°, red 108°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"291\" height=\"328\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chaefea8a2-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chaefea8a2-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"145.32\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"145.32\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">10 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"green\" d=\"M 137.26 174 L 137.26 64 A 110 110 0 0 1 241.88 207.99 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"yellow\" d=\"M 137.26 174 L 241.88 207.99 A 110 110 0 0 1 32.65 207.99 Z\" fill=\"url(#chaefea8a2-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"red\" d=\"M 137.26 174 L 32.65 207.99 A 110 110 0 0 1 137.26 64 Z\" fill=\"url(#chaefea8a2-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"234.34\" y=\"99.47\" font-size=\"13\" text-anchor=\"start\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"192.44\" y=\"138.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">108°</text>\n<text class=\"cat-label\" x=\"137.26\" y=\"308\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<text class=\"angle\" x=\"137.26\" y=\"246.7\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">144°</text>\n<text class=\"cat-label\" x=\"40.18\" y=\"99.47\" font-size=\"13\" text-anchor=\"end\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"82.09\" y=\"138.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">108°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(100\\) trials: \\(0.31\\)",
        "correct": true,
        "feedback": "Correct. Red at \\(108\\)° is \\(3\\) of the \\(10\\) sectors, so the theoretical probability is \\(\\frac{3}{10} = 0.30\\). The runs give \\(0.35\\), \\(31 ÷ 100 = 0.31\\) and \\(0.33\\); \\(0.31\\) is the nearest to \\(0.30\\)."
      },
      {
        "text": "\\(100\\) trials: \\(0.30\\)",
        "correct": false,
        "feedback": "Chose \\(100\\) trials: \\(0.30\\). Gave the theoretical probability of red \\((\\frac{3}{10} = 0.30)\\) as the result of the run; the run of \\(100\\) trials gave \\(31\\) reds, so its relative frequency is \\(31 ÷ 100 = 0.31\\).",
        "misconceptionId": "G7-EXPPROB:r4-B"
      },
      {
        "text": "\\(100\\) trials: \\(0.01\\)",
        "correct": false,
        "feedback": "Chose \\(100\\) trials: \\(0.01\\). Gave how far the run is from the theoretical \\(0.30\\) \\((0.31 − 0.30 = 0.01)\\) and not its relative frequency; the relative frequency of red in \\(100\\) trials is \\(31 ÷ 100 = 0.31\\).",
        "misconceptionId": "G7-EXPPROB:r4-C"
      },
      {
        "text": "\\(200\\) trials: \\(0.33\\)",
        "correct": false,
        "feedback": "Chose \\(200\\) trials: \\(0.33\\). Assumed the longest run is the nearest; \\(66 ÷ 200 = 0.33\\) is \\(0.03\\) above the theoretical \\(0.30\\), while the run of \\(100\\) trials \\((0.31)\\) is only \\(0.01\\) above.",
        "misconceptionId": "G7-EXPPROB:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing runs of different lengths with the theoretical probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:r4-B",
        "description": "Chose \\(100\\) trials: \\(0.30\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Gave the theoretical probability of red \\((\\frac{3}{10} = 0.30)\\) as the result of the run; the run of \\(100\\) trials gave \\(31\\) reds, so its relative frequency is \\(31 ÷ 100 = 0.31\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:r4-C",
        "description": "Chose \\(100\\) trials: \\(0.01\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Gave how far the run is from the theoretical \\(0.30\\) \\((0.31 − 0.30 = 0.01)\\) and not its relative frequency; the relative frequency of red in \\(100\\) trials is \\(31 ÷ 100 = 0.31\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:r4-D",
        "description": "Chose \\(200\\) trials: \\(0.33\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Assumed the longest run is the nearest; \\(66 ÷ 200 = 0.33\\) is \\(0.03\\) above the theoretical \\(0.30\\), while the run of \\(100\\) trials \\((0.31)\\) is only \\(0.01\\) above.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A raffle ticket has a tens digit from Spinner A and a units digit from Spinner B. How many outcomes make a number that is a perfect square? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) Spinner B: \\(1\\), \\(4\\), \\(5\\), \\(6\\), \\(9\\) Event: \\(10A + B\\) is a perfect square",
    "options": [
      {
        "text": "\\(5\\) outcomes",
        "correct": true,
        "feedback": "Correct. The two-digit squares are \\(16\\), \\(25\\), \\(36\\), \\(49\\) and \\(64\\), and the spinners make each one: \\(1\\) and \\(6\\), \\(2\\) and \\(5\\), \\(3\\) and \\(6\\), \\(4\\) and \\(9\\), \\(6\\) and \\(4\\), so there are \\(5\\) outcomes."
      },
      {
        "text": "\\(3\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(3\\) outcomes. Looked at the sum of the two digits instead of the number they make; the tickets that are perfect squares are \\(16\\), \\(25\\), \\(36\\), \\(49\\) and \\(64\\), so \\(5\\) outcomes.",
        "misconceptionId": "G7-WRONGOP:r5-B"
      },
      {
        "text": "\\(7\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(7\\) outcomes. Looked at the product of the two digits instead of the number they make; the tickets that are perfect squares are \\(16\\), \\(25\\), \\(36\\), \\(49\\) and \\(64\\), so \\(5\\) outcomes.",
        "misconceptionId": "G7-WRONGOP:r5-C"
      },
      {
        "text": "\\(4\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(4\\) outcomes. Missed one square in the list; the numbers the spinners can make include \\(16\\), \\(25\\), \\(36\\), \\(49\\) and \\(64\\), which is \\(5\\) outcomes.",
        "misconceptionId": "G7-BARREAD:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the outcomes that make an event.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r5-B",
        "description": "Chose \\(3\\) outcomes",
        "rootCause": "Wrong Operation Substituted — Looked at the sum of the two digits instead of the number they make; the tickets that are perfect squares are \\(16\\), \\(25\\), \\(36\\), \\(49\\) and \\(64\\), so \\(5\\) outcomes.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:r5-C",
        "description": "Chose \\(7\\) outcomes",
        "rootCause": "Wrong Operation Substituted — Looked at the product of the two digits instead of the number they make; the tickets that are perfect squares are \\(16\\), \\(25\\), \\(36\\), \\(49\\) and \\(64\\), so \\(5\\) outcomes.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BARREAD:r5-D",
        "description": "Chose \\(4\\) outcomes",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Missed one square in the list; the numbers the spinners can make include \\(16\\), \\(25\\), \\(36\\), \\(49\\) and \\(64\\), which is \\(5\\) outcomes.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "A ticket number is made by two spinners: Spinner A gives its tens digit and Spinner B its ones digit. Find the percentage chance of a perfect square number. Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) Spinner B: \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(9\\) Event: \\(10A + B\\) is a perfect square",
    "options": [
      {
        "text": "\\(84\\%\\)",
        "correct": false,
        "feedback": "Chose \\(84\\%\\). Found the chance that the number is not a perfect square (\\(21\\) of \\(25\\)); the question asks for a perfect square, \\(\\frac{4}{25} = 16\\%\\).",
        "misconceptionId": "G7-WRONGQ:r6-A"
      },
      {
        "text": "\\(16\\%\\)",
        "correct": true,
        "feedback": "Correct. The perfect squares that can be made are \\(16\\), \\(25\\), \\(36\\) and \\(49\\), so \\(4\\) of the \\(5 × 5 = 25\\) outcomes are favourable, \\(\\frac{4}{25} = 16\\%\\)."
      },
      {
        "text": "\\(12\\%\\)",
        "correct": false,
        "feedback": "Chose \\(12\\%\\). Stopped at \\(36\\) and left out \\(49\\) (a tens digit of \\(4\\) and a ones digit of \\(9\\)); \\(4\\) outcomes make a perfect square, so \\(\\frac{4}{25} = 16\\%\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-C"
      },
      {
        "text": "\\(8\\%\\)",
        "correct": false,
        "feedback": "Chose \\(8\\%\\). Put the ones spinner first and the tens spinner second, which makes only \\(36\\) and \\(64\\) (\\(2\\) of \\(25\\)); Spinner A gives the tens digit, so \\(16\\), \\(25\\), \\(36\\) and \\(49\\) make \\(\\frac{4}{25} = 16\\%\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the percentage chance from a count of favourable pairs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r6-A",
        "description": "Chose \\(84\\%\\)",
        "rootCause": "Wrong Value Reported — Found the chance that the number is not a perfect square (\\(21\\) of \\(25\\)); the question asks for a perfect square, \\(\\frac{4}{25} = 16\\%\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-C",
        "description": "Chose \\(12\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped at \\(36\\) and left out \\(49\\) (a tens digit of \\(4\\) and a ones digit of \\(9\\)); \\(4\\) outcomes make a perfect square, so \\(\\frac{4}{25} = 16\\%\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-D",
        "description": "Chose \\(8\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Put the ones spinner first and the tens spinner second, which makes only \\(36\\) and \\(64\\) (\\(2\\) of \\(25\\)); Spinner A gives the tens digit, so \\(16\\), \\(25\\), \\(36\\) and \\(49\\) make \\(\\frac{4}{25} = 16\\%\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "A teacher draws one numbered card from \\(1\\) to \\(20\\). What is the probability of the event, as a percentage? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\), \\(17\\), \\(18\\), \\(19\\), \\(20\\) Event: a square number",
    "options": [
      {
        "text": "\\(4\\%\\)",
        "correct": false,
        "feedback": "Chose \\(4\\%\\). Gave the count of square numbers \\((4)\\) as the percentage; \\(4\\) of \\(20\\) is \\(\\frac{4}{20} = 20\\%\\).",
        "misconceptionId": "G7-MEANCOUNT:r7-A"
      },
      {
        "text": "\\(15\\%\\)",
        "correct": false,
        "feedback": "Chose \\(15\\%\\). Left out \\(1\\), which is \\(1 × 1\\) and a square number; the squares are \\(1\\), \\(4\\), \\(9\\) and \\(16\\), so \\(\\frac{4}{20} = 20\\%\\).",
        "misconceptionId": "G7-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": true,
        "feedback": "Correct. The square numbers are \\(1\\), \\(4\\), \\(9\\) and \\(16\\), which is \\(4\\) of the \\(20\\) cards. \\(\\frac{4}{20} = \\frac{1}{5}\\), and \\(\\frac{1}{5} = \\frac{20}{100}\\), so the probability is \\(20\\%\\)."
      },
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). Put the \\(4\\) squares over the \\(16\\) numbers that are not squares; the probability is over all \\(20\\) numbers, \\(\\frac{4}{20} = 20\\%\\).",
        "misconceptionId": "G7-BARREAD:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the probability of an event on a list as a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEANCOUNT:r7-A",
        "description": "Chose \\(4\\%\\)",
        "rootCause": "Mean Shared by the Wrong Count — Gave the count of square numbers \\((4)\\) as the percentage; \\(4\\) of \\(20\\) is \\(\\frac{4}{20} = 20\\%\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-B",
        "description": "Chose \\(15\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\(1\\), which is \\(1 × 1\\) and a square number; the squares are \\(1\\), \\(4\\), \\(9\\) and \\(16\\), so \\(\\frac{4}{20} = 20\\%\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-BARREAD:r7-D",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Put the \\(4\\) squares over the \\(16\\) numbers that are not squares; the probability is over all \\(20\\) numbers, \\(\\frac{4}{20} = 20\\%\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "At a school fair, Spinner A gives the tens digit and Spinner B the units digit of a ticket number. What is the probability that the ticket number is a square number? Spinner A: \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(8\\) Spinner B: \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(9\\) Event: \\(10A + B\\) is a perfect square",
    "options": [
      {
        "text": "\\(3\\) out of \\(30\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) out of \\(30\\). Listed the squares \\(25\\), \\(49\\) and \\(64\\) and missed \\(81\\) (\\(8\\) tens and \\(1\\) unit); there are \\(4\\) squares.",
        "misconceptionId": "G7-BARREAD:r8-A"
      },
      {
        "text": "\\(4\\) out of \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(11\\). Shared the \\(4\\) squares over the \\(11\\) sectors \\((6 + 5)\\); each outcome pairs one sector of A with one of B, so there are \\(6 × 5 = 30\\) outcomes.",
        "misconceptionId": "G7-BARREAD:r8-B"
      },
      {
        "text": "\\(5\\) out of \\(30\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) out of \\(30\\). Added the two numbers \\((A + B)\\) instead of making a two-digit number; the number is \\(10 × A + B\\), and \\(25\\), \\(49\\), \\(64\\) and \\(81\\) are the \\(4\\) squares.",
        "misconceptionId": "G7-BARREAD:r8-C"
      },
      {
        "text": "\\(4\\) out of \\(30\\)",
        "correct": true,
        "feedback": "Correct. The \\(30\\) numbers include the squares \\(25\\), \\(49\\), \\(64\\) and \\(81\\), so \\(4\\) of the \\(30\\) outcomes make the event."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of a two-digit number made by two spinners.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:r8-A",
        "description": "Chose \\(3\\) out of \\(30\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Listed the squares \\(25\\), \\(49\\) and \\(64\\) and missed \\(81\\) (\\(8\\) tens and \\(1\\) unit); there are \\(4\\) squares.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:r8-B",
        "description": "Chose \\(4\\) out of \\(11\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Shared the \\(4\\) squares over the \\(11\\) sectors \\((6 + 5)\\); each outcome pairs one sector of A with one of B, so there are \\(6 × 5 = 30\\) outcomes.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:r8-C",
        "description": "Chose \\(5\\) out of \\(30\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the two numbers \\((A + B)\\) instead of making a two-digit number; the number is \\(10 × A + B\\), and \\(25\\), \\(49\\), \\(64\\) and \\(81\\) are the \\(4\\) squares.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A fair-stall spinner is shown. Find the probability that it does not land on red or blue. Event: red or blue<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 329 328\" width=\"329\" height=\"328\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 20 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 72°, blue 54°, green 126°, yellow 108°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 20 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 72°, blue 54°, green 126°, yellow 108°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"329\" height=\"328\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch328366a9-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch328366a9-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"164.1\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"164.1\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">20 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 161.44 176.13 L 161.44 66.13 A 110 110 0 0 1 266.06 142.14 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 161.44 176.13 L 266.06 142.14 A 110 110 0 0 1 250.43 240.79 Z\" fill=\"url(#ch328366a9-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 161.44 176.13 L 250.43 240.79 A 110 110 0 0 1 56.83 210.12 Z\" fill=\"url(#ch328366a9-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"yellow\" d=\"M 161.44 176.13 L 56.83 210.12 A 110 110 0 0 1 161.44 66.13 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"231.98\" y=\"75.05\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"201.53\" y=\"125.46\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">72°</text>\n<text class=\"cat-label\" x=\"279.96\" y=\"198.9\" font-size=\"13\" text-anchor=\"start\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"228.8\" y=\"191.3\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">54°</text>\n<text class=\"cat-label\" x=\"142.67\" y=\"308.65\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"150.77\" y=\"247.99\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">126°</text>\n<text class=\"cat-label\" x=\"64.36\" y=\"101.6\" font-size=\"13\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<text class=\"angle\" x=\"106.27\" y=\"140.55\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">108°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{13}{20}\\)",
        "correct": true,
        "feedback": "Correct. Each of the \\(20\\) equal sectors is \\(360 ÷ 20 = 18\\)°, so red is \\(72 ÷ 18 = 4\\) sectors and blue is \\(54 ÷ 18 = 3\\) sectors; red or blue is \\(7\\) sectors, so not red or blue is \\(20 − 7 = 13\\) sectors, \\(\\frac{13}{20}\\)."
      },
      {
        "text": "\\(\\frac{7}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{20}\\). Found the probability of red or blue (\\(4 + 3 = 7\\) of the \\(20\\) sectors); not red or blue is the other \\(20 − 7 = 13\\) sectors, so \\(\\frac{13}{20}\\).",
        "misconceptionId": "G7-PROBEVENT:r9-B"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Counted colours, not sectors: \\(2\\) of the \\(4\\) colours are not red or blue. The sectors are equal, so count them: \\(13\\) of the \\(20\\).",
        "misconceptionId": "G7-PROBTOTAL:r9-C"
      },
      {
        "text": "\\(\\frac{13}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{18}\\). Put the \\(13\\) sectors over \\(18\\), the degrees in one sector; the total is the \\(20\\) sectors, so it is \\(\\frac{13}{20}\\).",
        "misconceptionId": "G7-PROBTOTAL:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of not an event on a spinner.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:r9-B",
        "description": "Chose \\(\\frac{7}{20}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of red or blue (\\(4 + 3 = 7\\) of the \\(20\\) sectors); not red or blue is the other \\(20 − 7 = 13\\) sectors, so \\(\\frac{13}{20}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r9-C",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted colours, not sectors: \\(2\\) of the \\(4\\) colours are not red or blue.",
        "remediation": "The sectors are equal, so count them: \\(13\\) of the \\(20\\)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r9-D",
        "description": "Chose \\(\\frac{13}{18}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(13\\) sectors over \\(18\\), the degrees in one sector; the total is the \\(20\\) sectors, so it is \\(\\frac{13}{20}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "A bag of beads was checked \\(100\\) times. Find the relative frequency of green or blue. Event: green or blue<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 246\" width=\"222\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Results of 100 draws”, showing draws for red, green, blue and white; one square is 5 draws and the axis is numbered every 5 from 0 to 35; values: red 30, blue 25, white 25; the bar for green is drawn 4 squares long, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Results of 100 draws”, showing draws for red, green, blue and white; one square is 5 draws and the axis is numbered every 5 from 0 to 35; values: red 30, blue 25, white 25; the bar for green is drawn 4 squares long, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"222\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"111\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of 100 draws</text>\n<line class=\"grid\" x1=\"59.88\" y1=\"44\" x2=\"59.88\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"79.88\" y1=\"44\" x2=\"79.88\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"99.88\" y1=\"44\" x2=\"99.88\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"119.88\" y1=\"44\" x2=\"119.88\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"139.88\" y1=\"44\" x2=\"139.88\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"159.88\" y1=\"44\" x2=\"159.88\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"179.88\" y1=\"44\" x2=\"179.88\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"199.88\" y1=\"44\" x2=\"199.88\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"59.88\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"79.88\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"99.88\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"119.88\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"139.88\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"159.88\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"179.88\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"199.88\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">35</text>\n<text class=\"cat-label\" x=\"51.88\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"cat-label\" x=\"51.88\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"cat-label\" x=\"51.88\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"cat-label\" x=\"51.88\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"white\" fill=\"#1f2937\">white</text>\n<rect class=\"bar\" data-cat=\"red\" x=\"59.88\" y=\"51\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"green\" x=\"59.88\" y=\"89\" width=\"80\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" x=\"59.88\" y=\"127\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"white\" x=\"59.88\" y=\"165\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"59.88\" y1=\"44\" x2=\"59.88\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"59.88\" y1=\"196\" x2=\"199.88\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"129.88\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">draws</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(0.55\\)",
        "correct": false,
        "feedback": "Chose \\(0.55\\). Found the relative frequency of red or white (\\(30 + 25 = 55\\), then \\(55 ÷ 100 = 0.55\\)), the complement of green or blue; green or blue is \\(20 + 25 = 45\\) draws, so \\(45 ÷ 100 = 0.45\\).",
        "misconceptionId": "G7-COMPLEMENT:r10-A"
      },
      {
        "text": "\\(0.09\\)",
        "correct": false,
        "feedback": "Chose \\(0.09\\). Added the squares of the green and blue bars \\((4 + 5 = 9)\\) and used \\(9\\) as the count; each square is \\(5\\) draws, so green or blue is \\(9 × 5 = 45\\) draws and \\(45 ÷ 100 = 0.45\\).",
        "misconceptionId": "G7-MEANCOUNT:r10-B"
      },
      {
        "text": "\\(0.45\\)",
        "correct": true,
        "feedback": "Correct. The visible bars add to \\(30 + 25 + 25 = 80\\), so the unlabelled green bar is \\(100 − 80 = 20\\) draws. Green or blue is \\(20 + 25 = 45\\) draws, and \\(45 ÷ 100 = 0.45\\)."
      },
      {
        "text": "\\(0.80\\)",
        "correct": false,
        "feedback": "Chose \\(0.80\\). Added all the visible bars \\((30 + 25 + 25 = 80)\\) and divided by \\(100\\); green or blue is the unlabelled green bar \\((20)\\) and the blue bar \\((25)\\), \\(45\\) draws, so \\(45 ÷ 100 = 0.45\\).",
        "misconceptionId": "G7-DATATYPE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the relative frequency of an event of two outcomes from a bar chart with an unlabelled bar.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:r10-A",
        "description": "Chose \\(0.55\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the relative frequency of red or white (\\(30 + 25 = 55\\), then \\(55 ÷ 100 = 0.55\\)), the complement of green or blue; green or blue is \\(20 + 25 = 45\\) draws, so \\(45 ÷ 100 = 0.45\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:r10-B",
        "description": "Chose \\(0.09\\)",
        "rootCause": "Mean Shared by the Wrong Count — Added the squares of the green and blue bars \\((4 + 5 = 9)\\) and used \\(9\\) as the count; each square is \\(5\\) draws, so green or blue is \\(9 × 5 = 45\\) draws and \\(45 ÷ 100 = 0.45\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-DATATYPE:r10-D",
        "description": "Chose \\(0.80\\)",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Added all the visible bars \\((30 + 25 + 25 = 80)\\) and divided by \\(100\\); green or blue is the unlabelled green bar \\((20)\\) and the blue bar \\((25)\\), \\(45\\) draws, so \\(45 ÷ 100 = 0.45\\).",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Spinner A shows \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) and Spinner B shows \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\). How many outcomes do not have a product that is a multiple of \\(6\\)? Spinner A: \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: not product is a multiple of \\(6\\)",
    "options": [
      {
        "text": "\\(14\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(14\\) outcomes. Counted the outcomes whose product is a multiple of \\(6\\); the question asks for the others, so \\(30 − 14 = 16\\) outcomes.",
        "misconceptionId": "G7-WRONGQ:r11-A"
      },
      {
        "text": "\\(16\\) outcomes",
        "correct": true,
        "feedback": "Correct. The spinners give \\(5 × 6 = 30\\) outcomes. The products that are multiples of \\(6\\) come from \\(10\\) outcomes with a \\(6\\) and \\(4\\) more: \\(2\\) and \\(3\\), \\(3\\) and \\(2\\), \\(3\\) and \\(4\\), \\(4\\) and \\(3\\), \\(14\\) in all, so \\(30 − 14 = 16\\) outcomes."
      },
      {
        "text": "\\(25\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(25\\) outcomes. Looked at the sum instead of the product (\\(5\\) outcomes have a sum that is a multiple of \\(6\\), \\(30 − 5 = 25\\)); the question is about the product, so \\(30 − 14 = 16\\) outcomes.",
        "misconceptionId": "G7-WRONGOP:r11-C"
      },
      {
        "text": "\\(6\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(6\\) outcomes. Counted the outcomes whose product is odd \\((2 × 3 = 6)\\); an odd product is only one way to miss a multiple of \\(6\\), and \\(4 × 5 = 20\\) is even and not a multiple of \\(6\\) either, so \\(30 − 14 = 16\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting outcomes with one condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r11-A",
        "description": "Chose \\(14\\) outcomes",
        "rootCause": "Wrong Value Reported — Counted the outcomes whose product is a multiple of \\(6\\); the question asks for the others, so \\(30 − 14 = 16\\) outcomes.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGOP:r11-C",
        "description": "Chose \\(25\\) outcomes",
        "rootCause": "Wrong Operation Substituted — Looked at the sum instead of the product (\\(5\\) outcomes have a sum that is a multiple of \\(6\\), \\(30 − 5 = 25\\)); the question is about the product, so \\(30 − 14 = 16\\) outcomes.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r11-D",
        "description": "Chose \\(6\\) outcomes",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the outcomes whose product is odd \\((2 × 3 = 6)\\); an odd product is only one way to miss a multiple of \\(6\\), and \\(4 × 5 = 20\\) is even and not a multiple of \\(6\\) either, so \\(30 − 14 = 16\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two \\(4\\)-sided spinners are spun together in a game played \\(64\\) times. How many rounds are expected to give the event below? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Event: not sum is a multiple of \\(3\\)",
    "options": [
      {
        "text": "\\(20\\) rounds",
        "correct": false,
        "feedback": "Chose \\(20\\) rounds. Found the rounds with a sum that is a multiple of \\(3\\) \\((\\frac{5}{16} × 64 = 20)\\); the event is not a multiple of \\(3\\), which is \\(\\frac{11}{16} × 64 = 44\\).",
        "misconceptionId": "G7-PROBEVENT:r12-A"
      },
      {
        "text": "\\(59\\) rounds",
        "correct": false,
        "feedback": "Chose \\(59\\) rounds. Took away the \\(5\\) outcomes from the \\(64\\) rounds \\((64 − 5 = 59)\\); the \\(5\\) is a number of outcomes out of \\(16\\), not rounds, so \\(\\frac{11}{16} × 64 = 44\\).",
        "misconceptionId": "G7-ROUND:r12-B"
      },
      {
        "text": "\\(40\\) rounds",
        "correct": false,
        "feedback": "Chose \\(40\\) rounds. Listed the outcome (\\(3\\), \\(3\\)) twice, so counted \\(6\\) outcomes with a multiple of \\(3\\) and found \\(\\frac{10}{16} × 64 = 40\\); there are \\(5\\) such outcomes, so \\(\\frac{11}{16} × 64 = 44\\).",
        "misconceptionId": "G7-COUNT:r12-C"
      },
      {
        "text": "\\(44\\) rounds",
        "correct": true,
        "feedback": "Correct. The sums \\(3\\) and \\(6\\) have \\(2 + 3 = 5\\) of the \\(16\\) outcomes, so not a multiple of \\(3\\) is \\(11\\) of \\(16\\), and \\(\\frac{11}{16} × 64 = 44\\) rounds."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a complement on a grid followed by an expected count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:r12-A",
        "description": "Chose \\(20\\) rounds",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the rounds with a sum that is a multiple of \\(3\\) \\((\\frac{5}{16} × 64 = 20)\\); the event is not a multiple of \\(3\\), which is \\(\\frac{11}{16} × 64 = 44\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-ROUND:r12-B",
        "description": "Chose \\(59\\) rounds",
        "rootCause": "Rounding or Significant Figures Error — Took away the \\(5\\) outcomes from the \\(64\\) rounds \\((64 − 5 = 59)\\); the \\(5\\) is a number of outcomes out of \\(16\\), not rounds, so \\(\\frac{11}{16} × 64 = 44\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-COUNT:r12-C",
        "description": "Chose \\(40\\) rounds",
        "rootCause": "Counting Off-By-One — Listed the outcome (\\(3\\), \\(3\\)) twice, so counted \\(6\\) outcomes with a multiple of \\(3\\) and found \\(\\frac{10}{16} × 64 = 40\\); there are \\(5\\) such outcomes, so \\(\\frac{11}{16} × 64 = 44\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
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
  title: "Probability — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Theoretical probability and the probability scale, complementary events, listing the outcomes of combined events, sample-space tables, and experimental probability, relative frequency and simulation — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from a probability or a count to the missing value that made it, joining two ideas in one question, such as a complement on a grid, an expected count from a sample space, or a simulation set against the theory, and choosing the working that fits. Many join two, so write your working before you choose. It is untimed. In this chapter an outcome is one possible result of an experiment, an event is the outcome or outcomes we are asking about, and the sample space is the list of all the equally likely outcomes. The relative frequency of an event is the number of times it happened divided by the number of trials. The complement of an event is the event that it does not happen. A game or an experiment is fair when the outcomes, or the players, have equal chances. Experiments are shown in several ways. A List line gives the equally likely outcomes of one experiment, such as List: red, red, blue; List A and List B give the two stages of an experiment with two parts, and every outcome of one stage goes with every outcome of the other. A Spinner line lists the equal sectors of a spinner in order. A Table line shows a grid of outcomes: each row is its name, a dash and its cells, with the rows separated by semicolons, and each cell is one equally likely outcome. A Counts line gives the results of an experiment, such as Counts: heads 18, tails 32, and a Runs line gives the results after longer and longer runs. A Probs line gives the probability of each outcome, and a blank ☐ stands for one missing value. An Event line says which event the question asks about. A Listed line shows the outcomes written down so far, each as its two labels together, such as HT. Some questions show a chart or a spinner; a value that a question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
