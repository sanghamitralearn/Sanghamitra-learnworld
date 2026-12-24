// Probability — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-probability-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch12ProbabilityL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-12-probability";
const CHAPTER_NAME = "Probability";
const LEVEL = 2;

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
    "question": "The probability of rain on sports day is \\(85\\%\\). How likely is rain?",
    "options": [
      {
        "text": "impossible: \\(85\\%\\)",
        "correct": false,
        "feedback": "Chose impossible: \\(85\\%\\). Impossible means a probability of \\(0\\), and \\(85\\%\\) is far from \\(0\\).",
        "misconceptionId": "G7-LIKELIHOOD:w1-A"
      },
      {
        "text": "even chance: \\(85\\%\\)",
        "correct": false,
        "feedback": "Chose even chance: \\(85\\%\\). An even chance is \\(50\\%\\), and \\(85\\%\\) is well above \\(50\\%\\).",
        "misconceptionId": "G7-EQUALLIKELY:w1-B"
      },
      {
        "text": "likely: \\(85\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(85\\%\\) is above \\(50\\%\\) but below \\(100\\%\\), so rain is likely."
      },
      {
        "text": "certain: \\(85\\%\\)",
        "correct": false,
        "feedback": "Chose certain: \\(85\\%\\). Certain means a probability of \\(100\\%\\), and \\(85\\%\\) is less than \\(100\\%\\).",
        "misconceptionId": "G7-EXPPROB:w1-D"
      }
    ],
    "retryHint": "Compare \\(85\\%\\) with \\(50\\%\\) and with \\(100\\%\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKELIHOOD:w1-A",
        "description": "Chose impossible: \\(85\\%\\)",
        "rootCause": "Likelihood Judged Without Checking the Numbers — Impossible means a probability of \\(0\\), and \\(85\\%\\) is far from \\(0\\).",
        "remediation": "Impossible: cannot happen. Unlikely: fewer than half. Even chance: exactly half. Likely: more than half. Certain: must happen."
      },
      {
        "misconceptionId": "G7-EQUALLIKELY:w1-B",
        "description": "Chose even chance: \\(85\\%\\)",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — An even chance is \\(50\\%\\), and \\(85\\%\\) is well above \\(50\\%\\).",
        "remediation": "Colours or numbers are equally likely only if they cover the same number of equal sections. Count the sections or items for each."
      },
      {
        "misconceptionId": "G7-EXPPROB:w1-D",
        "description": "Chose certain: \\(85\\%\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Certain means a probability of \\(100\\%\\), and \\(85\\%\\) is less than \\(100\\%\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "A coin and a \\(3\\)-sector spinner (red, green, blue) give this grid. What is the probability that the result is TG? Table: Columns R, G, B; H — HR, HG, HB; T — TR, TG, TB Event: result is TG",
    "options": [
      {
        "text": "\\(1\\) out of \\(6\\)",
        "correct": true,
        "feedback": "Correct. Only the cell TG is the event, and the grid has \\(2 × 3 = 6\\) cells, so the probability is \\(1\\) out of \\(6\\)."
      },
      {
        "text": "\\(4\\) out of \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(6\\). Counted every T cell and the HG cell (T or G); only TG shows T and G, so \\(1\\) cell.",
        "misconceptionId": "G7-TWOWAY:w2-B"
      },
      {
        "text": "\\(1\\) out of \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) out of \\(3\\). Looked at the spinner only (G is \\(1\\) of \\(3\\) sectors); the grid has \\(6\\) cells and TG is \\(1\\) of them.",
        "misconceptionId": "G7-TWOWAY:w2-C"
      },
      {
        "text": "\\(1\\) out of \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) out of \\(2\\). Looked at the coin only (T is \\(1\\) of \\(2\\) faces); the grid has \\(6\\) cells and TG is \\(1\\) of them.",
        "misconceptionId": "G7-TWOWAY:w2-D"
      }
    ],
    "retryHint": "Find the one cell named in the event, then count all the cells.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:w2-B",
        "description": "Chose \\(4\\) out of \\(6\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted every T cell and the HG cell (T or G); only TG shows T and G, so \\(1\\) cell.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:w2-C",
        "description": "Chose \\(1\\) out of \\(3\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Looked at the spinner only (G is \\(1\\) of \\(3\\) sectors); the grid has \\(6\\) cells and TG is \\(1\\) of them.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:w2-D",
        "description": "Chose \\(1\\) out of \\(2\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Looked at the coin only (T is \\(1\\) of \\(2\\) faces); the grid has \\(6\\) cells and TG is \\(1\\) of them.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A box holds tickets numbered \\(1\\) to \\(17\\). Find the probability that a ticket drawn is not a prime number. List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\), \\(17\\) Event: prime",
    "options": [
      {
        "text": "\\(\\frac{7}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{17}\\). Gave the probability of a prime ticket itself; not prime is every other ticket, \\(17 − 7 = 10\\), so \\(\\frac{10}{17}\\).",
        "misconceptionId": "G7-COMPLEMENT:w3-A"
      },
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\). Compared the \\(7\\) prime tickets with the \\(10\\) that are not prime; a probability is over all \\(17\\) tickets, so it is \\(\\frac{10}{17}\\).",
        "misconceptionId": "G7-PROBTOTAL:w3-B"
      },
      {
        "text": "\\(\\frac{9}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{17}\\). Counted \\(1\\) as a prime; \\(1\\) is not prime, so there are \\(7\\) primes and \\(17 − 7 = 10\\) tickets that are not prime, \\(\\frac{10}{17}\\).",
        "misconceptionId": "G7-PROBTOTAL:w3-C"
      },
      {
        "text": "\\(\\frac{10}{17}\\)",
        "correct": true,
        "feedback": "Correct. The primes are \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\) and \\(17\\), which is \\(7\\) tickets, so \\(17 − 7 = 10\\) tickets are not prime and the probability is \\(\\frac{10}{17}\\)."
      }
    ],
    "retryHint": "List the prime numbers from \\(1\\) to \\(17\\) first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:w3-A",
        "description": "Chose \\(\\frac{7}{17}\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave the probability of a prime ticket itself; not prime is every other ticket, \\(17 − 7 = 10\\), so \\(\\frac{10}{17}\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w3-B",
        "description": "Chose \\(\\frac{7}{10}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Compared the \\(7\\) prime tickets with the \\(10\\) that are not prime; a probability is over all \\(17\\) tickets, so it is \\(\\frac{10}{17}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w3-C",
        "description": "Chose \\(\\frac{9}{17}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted \\(1\\) as a prime; \\(1\\) is not prime, so there are \\(7\\) primes and \\(17 − 7 = 10\\) tickets that are not prime, \\(\\frac{10}{17}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "The spinner is spun \\(100\\) times. How many times is a multiple of \\(3\\) expected? Spinner: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\) Event: a multiple of \\(3\\)",
    "options": [
      {
        "text": "\\(70\\) times",
        "correct": false,
        "feedback": "Chose \\(70\\) times. Used the \\(7\\) sectors that are not multiples of \\(3\\) \\((\\frac{7}{10} × 100 = 70)\\); the multiples of \\(3\\) are \\(3\\), \\(6\\) and \\(9\\), so \\(\\frac{3}{10} × 100 = 30\\).",
        "misconceptionId": "G7-PROBTOTAL:w4-A"
      },
      {
        "text": "\\(30\\) times",
        "correct": true,
        "feedback": "Correct. The multiples of \\(3\\) are \\(3\\), \\(6\\) and \\(9\\), so the probability is \\(\\frac{3}{10}\\) and the expected count is \\(\\frac{3}{10} × 100 = 30\\) times."
      },
      {
        "text": "\\(10\\) times",
        "correct": false,
        "feedback": "Chose \\(10\\) times. Divided the \\(100\\) spins by the \\(10\\) sectors \\((100 ÷ 10 = 10)\\), the count for one sector; \\(3\\) sectors are multiples of \\(3\\), so \\(3 × 10 = 30\\).",
        "misconceptionId": "G7-MEANCOUNT:w4-C"
      },
      {
        "text": "\\(3\\) times",
        "correct": false,
        "feedback": "Chose \\(3\\) times. Gave the number of multiples of \\(3\\) and not the count in \\(100\\) spins; the probability is \\(\\frac{3}{10}\\), so \\(\\frac{3}{10} × 100 = 30\\).",
        "misconceptionId": "G7-MEANCOUNT:w4-D"
      }
    ],
    "retryHint": "Count the sectors that are multiples of \\(3\\), then take that share of \\(100\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:w4-A",
        "description": "Chose \\(70\\) times",
        "rootCause": "Probability Not Put Over All the Outcomes — Used the \\(7\\) sectors that are not multiples of \\(3\\) \\((\\frac{7}{10} × 100 = 70)\\); the multiples of \\(3\\) are \\(3\\), \\(6\\) and \\(9\\), so \\(\\frac{3}{10} × 100 = 30\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w4-C",
        "description": "Chose \\(10\\) times",
        "rootCause": "Mean Shared by the Wrong Count — Divided the \\(100\\) spins by the \\(10\\) sectors \\((100 ÷ 10 = 10)\\), the count for one sector; \\(3\\) sectors are multiples of \\(3\\), so \\(3 × 10 = 30\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w4-D",
        "description": "Chose \\(3\\) times",
        "rootCause": "Mean Shared by the Wrong Count — Gave the number of multiples of \\(3\\) and not the count in \\(100\\) spins; the probability is \\(\\frac{3}{10}\\), so \\(\\frac{3}{10} × 100 = 30\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A T-shirt comes in \\(3\\) sizes and \\(5\\) colours. How many different T-shirts are possible? List A: S, M, L List B: red, blue, green, white, black",
    "options": [
      {
        "text": "\\(8\\) choices",
        "correct": false,
        "feedback": "Chose \\(8\\) choices. Added the \\(3\\) sizes and the \\(5\\) colours \\((3 + 5 = 8)\\); each size comes in every colour, so \\(3 × 5 = 15\\) choices.",
        "misconceptionId": "G7-ONESTAGE:w5-A"
      },
      {
        "text": "\\(5\\) choices",
        "correct": false,
        "feedback": "Chose \\(5\\) choices. Counted only the colours; each of the \\(3\\) sizes comes in all \\(5\\) colours, so \\(3 × 5 = 15\\) choices.",
        "misconceptionId": "G7-COUNT:w5-B"
      },
      {
        "text": "\\(30\\) choices",
        "correct": false,
        "feedback": "Chose \\(30\\) choices. Counted each T-shirt twice, once size first and once colour first; a T-shirt is one size with one colour, so \\(3 × 5 = 15\\) choices.",
        "misconceptionId": "G7-COUNT:w5-C"
      },
      {
        "text": "\\(15\\) choices",
        "correct": true,
        "feedback": "Correct. Each of the \\(3\\) sizes comes in each of the \\(5\\) colours, so there are \\(3 × 5 = 15\\) choices."
      }
    ],
    "retryHint": "Pair each size with every colour, one size at a time.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ONESTAGE:w5-A",
        "description": "Chose \\(8\\) choices",
        "rootCause": "Only One Stage Counted (Combined Events) — Added the \\(3\\) sizes and the \\(5\\) colours \\((3 + 5 = 8)\\); each size comes in every colour, so \\(3 × 5 = 15\\) choices.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-COUNT:w5-B",
        "description": "Chose \\(5\\) choices",
        "rootCause": "Counting Off-By-One — Counted only the colours; each of the \\(3\\) sizes comes in all \\(5\\) colours, so \\(3 × 5 = 15\\) choices.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:w5-C",
        "description": "Chose \\(30\\) choices",
        "rootCause": "Counting Off-By-One — Counted each T-shirt twice, once size first and once colour first; a T-shirt is one size with one colour, so \\(3 × 5 = 15\\) choices.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two spinners are spun together in a game played \\(60\\) times. How many plays are expected to give a sum of \\(5\\)? Spinner A: \\(1\\), \\(2\\), \\(3\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Event: sum is \\(5\\)",
    "options": [
      {
        "text": "\\(3\\) plays",
        "correct": false,
        "feedback": "Chose \\(3\\) plays. Gave the number of outcomes with a sum of \\(5\\); the question asks how many plays are expected, \\(\\frac{3}{12} × 60 = 15\\).",
        "misconceptionId": "G7-WRONGQ:w6-A"
      },
      {
        "text": "\\(45\\) plays",
        "correct": false,
        "feedback": "Chose \\(45\\) plays. Found the plays that do not give a sum of \\(5\\) \\((\\frac{9}{12} × 60 = 45)\\); the question asks for the plays that do, \\(\\frac{3}{12} × 60 = 15\\).",
        "misconceptionId": "G7-WRONGQ:w6-B"
      },
      {
        "text": "\\(15\\) plays",
        "correct": true,
        "feedback": "Correct. The \\(3 × 4 = 12\\) outcomes include (\\(1\\), \\(4\\)), (\\(2\\), \\(3\\)) and (\\(3\\), \\(2\\)) with a sum of \\(5\\), so the probability is \\(\\frac{3}{12} = \\frac{1}{4}\\) and \\(\\frac{1}{4} × 60 = 15\\) plays."
      },
      {
        "text": "\\(30\\) plays",
        "correct": false,
        "feedback": "Chose \\(30\\) plays. Treated a sum of \\(5\\) as a one-in-two chance because it either happens or not; the \\(12\\) outcomes are not split that way, and \\(3\\) of them give \\(5\\), so \\(15\\) plays.",
        "misconceptionId": "G7-PROBTOTAL:w6-D"
      }
    ],
    "retryHint": "Write down every pair of numbers the two spinners can give.",
    "backward": "No Stage 7 source covers an expected count from a sample space; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:w6-A",
        "description": "Chose \\(3\\) plays",
        "rootCause": "Wrong Value Reported — Gave the number of outcomes with a sum of \\(5\\); the question asks how many plays are expected, \\(\\frac{3}{12} × 60 = 15\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:w6-B",
        "description": "Chose \\(45\\) plays",
        "rootCause": "Wrong Value Reported — Found the plays that do not give a sum of \\(5\\) \\((\\frac{9}{12} × 60 = 45)\\); the question asks for the plays that do, \\(\\frac{3}{12} × 60 = 15\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w6-D",
        "description": "Chose \\(30\\) plays",
        "rootCause": "Probability Not Put Over All the Outcomes — Treated a sum of \\(5\\) as a one-in-two chance because it either happens or not; the \\(12\\) outcomes are not split that way, and \\(3\\) of them give \\(5\\), so \\(15\\) plays.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "The weather app says there is a \\(15\\%\\) chance of a power cut tonight. Find the chance of no power cut.",
    "options": [
      {
        "text": "\\(85\\%\\)",
        "correct": true,
        "feedback": "Correct. A power cut and no power cut cover every possibility, which together make \\(100\\%\\), so the chance of no power cut is \\(100 − 15 = 85\\%\\)."
      },
      {
        "text": "\\(95\\%\\)",
        "correct": false,
        "feedback": "Chose \\(95\\%\\). Took away only \\(5\\) \\((100 − 5 = 95)\\) and lost the ten in \\(15\\); the whole \\(15\\) comes off, \\(100 − 15 = 85\\%\\).",
        "misconceptionId": "G7-WORKBACK:w7-B"
      },
      {
        "text": "\\(115\\%\\)",
        "correct": false,
        "feedback": "Chose \\(115\\%\\). Added the \\(15\\) to \\(100\\); no power cut is what is left after taking the \\(15\\%\\) away, \\(100 − 15 = 85\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:w7-C"
      },
      {
        "text": "\\(15\\%\\)",
        "correct": false,
        "feedback": "Chose \\(15\\%\\). Gave the chance of a power cut itself; no power cut is what is left of \\(100\\%\\), \\(100 − 15 = 85\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:w7-D"
      }
    ],
    "retryHint": "Think about what a power cut and no power cut make together.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:w7-B",
        "description": "Chose \\(95\\%\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Took away only \\(5\\) \\((100 − 5 = 95)\\) and lost the ten in \\(15\\); the whole \\(15\\) comes off, \\(100 − 15 = 85\\%\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:w7-C",
        "description": "Chose \\(115\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Added the \\(15\\) to \\(100\\); no power cut is what is left after taking the \\(15\\%\\) away, \\(100 − 15 = 85\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:w7-D",
        "description": "Chose \\(15\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave the chance of a power cut itself; no power cut is what is left of \\(100\\%\\), \\(100 − 15 = 85\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "A spinner is spun \\(50\\) times. Find the relative frequency of red or blue. Counts: red \\(14\\), blue \\(22\\), green \\(14\\) Event: red or blue",
    "options": [
      {
        "text": "\\(0.28\\)",
        "correct": false,
        "feedback": "Chose \\(0.28\\). Gave the relative frequency of green \\((14 ÷ 50 = 0.28)\\), the spins that were not red or blue; red or blue came up \\(14 + 22 = 36\\) times, so \\(36 ÷ 50 = 0.72\\).",
        "misconceptionId": "G7-EXPPROB:w8-A"
      },
      {
        "text": "\\(0.72\\)",
        "correct": true,
        "feedback": "Correct. Red came up \\(14\\) times and blue \\(22\\) times, so red or blue came up \\(36\\) times in \\(50\\) spins and the relative frequency is \\(36 ÷ 50 = 0.72\\)."
      },
      {
        "text": "\\(0.44\\)",
        "correct": false,
        "feedback": "Chose \\(0.44\\). Used the blue spins only \\((22 ÷ 50 = 0.44)\\); red or blue means both colours, \\(14 + 22 = 36\\) spins, so \\(36 ÷ 50 = 0.72\\).",
        "misconceptionId": "G7-EXPPROB:w8-C"
      },
      {
        "text": "\\(0.36\\)",
        "correct": false,
        "feedback": "Chose \\(0.36\\). Divided the \\(36\\) spins by \\(100\\) instead of by the \\(50\\) spins; the relative frequency is \\(36 ÷ 50 = 0.72\\).",
        "misconceptionId": "G7-EXPPROB:w8-D"
      }
    ],
    "retryHint": "Add the red and blue counts, then divide by the \\(50\\) spins.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:w8-A",
        "description": "Chose \\(0.28\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Gave the relative frequency of green \\((14 ÷ 50 = 0.28)\\), the spins that were not red or blue; red or blue came up \\(14 + 22 = 36\\) times, so \\(36 ÷ 50 = 0.72\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:w8-C",
        "description": "Chose \\(0.44\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Used the blue spins only \\((22 ÷ 50 = 0.44)\\); red or blue means both colours, \\(14 + 22 = 36\\) spins, so \\(36 ÷ 50 = 0.72\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:w8-D",
        "description": "Chose \\(0.36\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Divided the \\(36\\) spins by \\(100\\) instead of by the \\(50\\) spins; the relative frequency is \\(36 ÷ 50 = 0.72\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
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
    "question": "The spinner is spun once. What is the probability of the event? Event: green<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305 324\" width=\"305\" height=\"324\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 12 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 120°, blue 90°, green 60°, yellow 90°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 12 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 120°, blue 90°, green 60°, yellow 90°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"305\" height=\"324\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch72ebb2d1-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch72ebb2d1-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"152.16\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"152.16\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">12 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 160.22 174 L 160.22 64 A 110 110 0 0 1 255.49 229 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 160.22 174 L 255.49 229 A 110 110 0 0 1 105.22 269.26 Z\" fill=\"url(#ch72ebb2d1-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 160.22 174 L 105.22 269.26 A 110 110 0 0 1 50.22 174 Z\" fill=\"url(#ch72ebb2d1-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"yellow\" d=\"M 160.22 174 L 50.22 174 A 110 110 0 0 1 160.22 64 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"264.15\" y=\"110\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"219.29\" y=\"144.4\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">120°</text>\n<text class=\"cat-label\" x=\"191.28\" y=\"303.91\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"177.87\" y=\"244.38\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"248\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"101.16\" y=\"212.6\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n<text class=\"cat-label\" x=\"75.37\" y=\"85.15\" font-size=\"13\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<text class=\"angle\" x=\"112\" y=\"130.28\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Counted the \\(4\\) colours and gave \\(1\\) over \\(4\\); the colours cover different numbers of the \\(12\\) equal sectors, and green covers \\(2\\) of them, \\(\\frac{2}{12} = \\frac{1}{6}\\).",
        "misconceptionId": "G7-PROBEVENT:d1-A"
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Put the \\(2\\) green sectors over the \\(10\\) sectors that are not green; the probability is over all \\(12\\) sectors, \\(\\frac{2}{12} = \\frac{1}{6}\\).",
        "misconceptionId": "G7-PROBTOTAL:d1-B"
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": true,
        "feedback": "Correct. Each equal sector is \\(360 ÷ 12 = 30\\)°, so green, at \\(60\\)°, covers \\(2\\) sectors, and \\(\\frac{2}{12} = \\frac{1}{6}\\)."
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Found the probability of not green (\\(10\\) of \\(12\\) sectors); green covers \\(2\\) of the \\(12\\) sectors, \\(\\frac{2}{12} = \\frac{1}{6}\\).",
        "misconceptionId": "G7-PROBEVENT:d1-D"
      }
    ],
    "backward": "The theoretical probability of equally likely outcomes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:d1-A",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the \\(4\\) colours and gave \\(1\\) over \\(4\\); the colours cover different numbers of the \\(12\\) equal sectors, and green covers \\(2\\) of them, \\(\\frac{2}{12} = \\frac{1}{6}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d1-B",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(2\\) green sectors over the \\(10\\) sectors that are not green; the probability is over all \\(12\\) sectors, \\(\\frac{2}{12} = \\frac{1}{6}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d1-D",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of not green (\\(10\\) of \\(12\\) sectors); green covers \\(2\\) of the \\(12\\) sectors, \\(\\frac{2}{12} = \\frac{1}{6}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Two dice are rolled. What is the probability that the sum is at least \\(10\\)? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: sum is at least \\(10\\)",
    "options": [
      {
        "text": "\\(4\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(36\\). Counted each pair once (\\(4\\) and \\(6\\), \\(5\\) and \\(5\\), \\(5\\) and \\(6\\), \\(6\\) and \\(6\\)); \\(4\\) and \\(6\\) can fall as \\(4\\) then \\(6\\) or \\(6\\) then \\(4\\), so there are \\(6\\) outcomes.",
        "misconceptionId": "G7-LINEREAD:d2-A"
      },
      {
        "text": "\\(6\\) out of \\(36\\)",
        "correct": true,
        "feedback": "Correct. The sums of at least \\(10\\) are \\(4\\) and \\(6\\), \\(6\\) and \\(4\\), \\(5\\) and \\(5\\), \\(5\\) and \\(6\\), \\(6\\) and \\(5\\), \\(6\\) and \\(6\\): \\(6\\) of the \\(36\\) outcomes."
      },
      {
        "text": "\\(30\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(30\\) out of \\(36\\). Counted the outcomes whose sum is less than \\(10\\) \\((36 − 6 = 30)\\); the event has \\(6\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:d2-C"
      },
      {
        "text": "\\(6\\) out of \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) out of \\(12\\). Took the sample space as \\(6 + 6 = 12\\); the two dice together give \\(6 × 6 = 36\\) outcomes.",
        "misconceptionId": "G7-SAMPLE:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of a sum of two dice from a sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEREAD:d2-A",
        "description": "Chose \\(4\\) out of \\(36\\)",
        "rootCause": "Line Graph Point or Change Misread — Counted each pair once (\\(4\\) and \\(6\\), \\(5\\) and \\(5\\), \\(5\\) and \\(6\\), \\(6\\) and \\(6\\)); \\(4\\) and \\(6\\) can fall as \\(4\\) then \\(6\\) or \\(6\\) then \\(4\\), so there are \\(6\\) outcomes.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d2-C",
        "description": "Chose \\(30\\) out of \\(36\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the outcomes whose sum is less than \\(10\\) \\((36 − 6 = 30)\\); the event has \\(6\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-SAMPLE:d2-D",
        "description": "Chose \\(6\\) out of \\(12\\)",
        "rootCause": "Biased or Too-Small Sample Trusted — Took the sample space as \\(6 + 6 = 12\\); the two dice together give \\(6 × 6 = 36\\) outcomes.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "Coach Ravi picks the next drill at random. The probabilities are shown. Find the missing probability. Probs: batting \\(25\\%\\), bowling \\(30\\%\\), fielding ☐, rest \\(10\\%\\)",
    "options": [
      {
        "text": "\\(65\\%\\)",
        "correct": false,
        "feedback": "Chose \\(65\\%\\). Added the three known percentages \\((25 + 30 + 10 = 65)\\) and stopped; the missing one is what is left of \\(100\\%\\), \\(100 − 65 = 35\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:d3-A"
      },
      {
        "text": "\\(45\\%\\)",
        "correct": false,
        "feedback": "Chose \\(45\\%\\). Left the \\(10\\%\\) out of the known total (\\(25 + 30 = 55\\), then \\(100 − 55 = 45\\)); all three count, \\(25 + 30 + 10 = 65\\), so \\(100 − 65 = 35\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:d3-B"
      },
      {
        "text": "\\(75\\%\\)",
        "correct": false,
        "feedback": "Chose \\(75\\%\\). Took away only the first percentage \\((100 − 25 = 75)\\); all three known ones come off, \\(100 − 65 = 35\\%\\).",
        "misconceptionId": "G7-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(35\\%\\)",
        "correct": true,
        "feedback": "Correct. The known percentages add to \\(25 + 30 + 10 = 65\\) and all four make \\(100\\%\\), so fielding is \\(100 − 65 = 35\\%\\)."
      }
    ],
    "backward": "No Stage 7 source covers a missing probability from outcomes that make \\(1\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d3-A",
        "description": "Chose \\(65\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Added the three known percentages \\((25 + 30 + 10 = 65)\\) and stopped; the missing one is what is left of \\(100\\%\\), \\(100 − 65 = 35\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d3-B",
        "description": "Chose \\(45\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Left the \\(10\\%\\) out of the known total (\\(25 + 30 = 55\\), then \\(100 − 55 = 45\\)); all three count, \\(25 + 30 + 10 = 65\\), so \\(100 − 65 = 35\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d3-C",
        "description": "Chose \\(75\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the first percentage \\((100 − 25 = 75)\\); all three known ones come off, \\(100 − 65 = 35\\%\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "In \\(150\\) trials the relative frequency of red is \\(0.24\\). How many trials gave red?",
    "options": [
      {
        "text": "\\(36\\) trials",
        "correct": true,
        "feedback": "Correct. The relative frequency is the red trials divided by the \\(150\\) trials, so the red trials are \\(0.24 × 150 = 36\\) trials."
      },
      {
        "text": "\\(30\\) trials",
        "correct": false,
        "feedback": "Chose \\(30\\) trials. Dropped the \\(4\\) hundredths and used \\(0.2\\) \\((0.2 × 150 = 30)\\); the relative frequency is \\(0.24\\), so the red trials are \\(0.24 × 150 = 36\\).",
        "misconceptionId": "G7-PROBFORM:d4-B"
      },
      {
        "text": "\\(174\\) trials",
        "correct": false,
        "feedback": "Chose \\(174\\) trials. Added instead of multiplying \\((150 + 24 = 174)\\); the red trials are the relative frequency times the trials, \\(0.24 × 150 = 36\\).",
        "misconceptionId": "G7-OPSWAP:d4-C"
      },
      {
        "text": "\\(114\\) trials",
        "correct": false,
        "feedback": "Chose \\(114\\) trials. Found the trials that did not give red \\((0.76 × 150 = 114)\\); the trials that gave red are \\(0.24 × 150 = 36\\).",
        "misconceptionId": "G7-EXPPROB:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a count from a relative frequency; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBFORM:d4-B",
        "description": "Chose \\(30\\) trials",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Dropped the \\(4\\) hundredths and used \\(0.2\\) \\((0.2 × 150 = 30)\\); the relative frequency is \\(0.24\\), so the red trials are \\(0.24 × 150 = 36\\).",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      },
      {
        "misconceptionId": "G7-OPSWAP:d4-C",
        "description": "Chose \\(174\\) trials",
        "rootCause": "Wrong Operation Substituted — Added instead of multiplying \\((150 + 24 = 174)\\); the red trials are the relative frequency times the trials, \\(0.24 × 150 = 36\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-EXPPROB:d4-D",
        "description": "Chose \\(114\\) trials",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Found the trials that did not give red \\((0.76 × 150 = 114)\\); the trials that gave red are \\(0.24 × 150 = 36\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A team has \\(5\\) players. In how many ways can a captain and then a different vice-captain be chosen? List: Asha, Bala, Chitra, Dev, Esha",
    "options": [
      {
        "text": "\\(10\\) ways",
        "correct": false,
        "feedback": "Chose \\(10\\) ways. Counted each pair of players once; but Asha as captain with Bala as vice-captain differs from Bala as captain with Asha as vice-captain, so \\(5 × 4 = 20\\) ways.",
        "misconceptionId": "G7-COUNT:d5-A"
      },
      {
        "text": "\\(25\\) ways",
        "correct": false,
        "feedback": "Chose \\(25\\) ways. Let the same player be both \\((5 × 5 = 25)\\); the vice-captain must be a different player, so there are \\(4\\) choices and \\(5 × 4 = 20\\) ways.",
        "misconceptionId": "G7-OVERLAP:d5-B"
      },
      {
        "text": "\\(20\\) ways",
        "correct": true,
        "feedback": "Correct. There are \\(5\\) choices for captain and then \\(4\\) players left for vice-captain, so \\(5 × 4 = 20\\) ways."
      },
      {
        "text": "\\(9\\) ways",
        "correct": false,
        "feedback": "Chose \\(9\\) ways. Added the \\(5\\) captains and the \\(4\\) vice-captains \\((5 + 4 = 9)\\); each captain can have any of the \\(4\\) others as vice-captain, so \\(5 × 4 = 20\\) ways.",
        "misconceptionId": "G7-ONESTAGE:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers counting ordered and unordered selections; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d5-A",
        "description": "Chose \\(10\\) ways",
        "rootCause": "Counting Off-By-One — Counted each pair of players once; but Asha as captain with Bala as vice-captain differs from Bala as captain with Asha as vice-captain, so \\(5 × 4 = 20\\) ways.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OVERLAP:d5-B",
        "description": "Chose \\(25\\) ways",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Let the same player be both \\((5 × 5 = 25)\\); the vice-captain must be a different player, so there are \\(4\\) choices and \\(5 × 4 = 20\\) ways.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ONESTAGE:d5-D",
        "description": "Chose \\(9\\) ways",
        "rootCause": "Only One Stage Counted (Combined Events) — Added the \\(5\\) captains and the \\(4\\) vice-captains \\((5 + 4 = 9)\\); each captain can have any of the \\(4\\) others as vice-captain, so \\(5 × 4 = 20\\) ways.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two \\(5\\)-sided spinners are spun together in a game played \\(75\\) times. How many plays are expected to show at least one \\(5\\)? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Event: at least one is \\(5\\)",
    "options": [
      {
        "text": "\\(48\\) plays",
        "correct": false,
        "feedback": "Chose \\(48\\) plays. Found the plays with no \\(5\\) \\((\\frac{16}{25} × 75 = 48)\\); the question asks for at least one \\(5\\), which is the rest, \\(\\frac{9}{25} × 75 = 27\\).",
        "misconceptionId": "G7-COMPLEMENT:d6-A"
      },
      {
        "text": "\\(15\\) plays",
        "correct": false,
        "feedback": "Chose \\(15\\) plays. Used one spinner \\((\\frac{1}{5} × 75 = 15)\\); two spinners give \\(25\\) outcomes and \\(9\\) of them show a \\(5\\), so \\(\\frac{9}{25} × 75 = 27\\).",
        "misconceptionId": "G7-ONESTAGE:d6-B"
      },
      {
        "text": "\\(30\\) plays",
        "correct": false,
        "feedback": "Chose \\(30\\) plays. Added \\(\\frac{1}{5} + \\frac{1}{5} = \\frac{2}{5}\\) and found \\(\\frac{2}{5} × 75 = 30\\); that counts the outcome (\\(5\\), \\(5\\)) twice, and \\(9\\) outcomes show a \\(5\\), so \\(27\\) plays.",
        "misconceptionId": "G7-OVERLAP:d6-C"
      },
      {
        "text": "\\(27\\) plays",
        "correct": true,
        "feedback": "Correct. No \\(5\\) is \\(4 × 4 = 16\\) of the \\(25\\) outcomes, so at least one \\(5\\) is \\(25 − 16 = 9\\) outcomes, \\(\\frac{9}{25}\\), and \\(\\frac{9}{25} × 75 = 27\\) plays."
      }
    ],
    "backward": "No Stage 7 source covers at least one as \\(1\\) minus none, then an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d6-A",
        "description": "Chose \\(48\\) plays",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the plays with no \\(5\\) \\((\\frac{16}{25} × 75 = 48)\\); the question asks for at least one \\(5\\), which is the rest, \\(\\frac{9}{25} × 75 = 27\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-ONESTAGE:d6-B",
        "description": "Chose \\(15\\) plays",
        "rootCause": "Only One Stage Counted (Combined Events) — Used one spinner \\((\\frac{1}{5} × 75 = 15)\\); two spinners give \\(25\\) outcomes and \\(9\\) of them show a \\(5\\), so \\(\\frac{9}{25} × 75 = 27\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-OVERLAP:d6-C",
        "description": "Chose \\(30\\) plays",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(\\frac{1}{5} + \\frac{1}{5} = \\frac{2}{5}\\) and found \\(\\frac{2}{5} × 75 = 30\\); that counts the outcome (\\(5\\), \\(5\\)) twice, and \\(9\\) outcomes show a \\(5\\), so \\(27\\) plays.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "The probability of picking a red counter is \\(0.25\\). Write it as a fraction in lowest terms.",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.25 = \\frac{25}{100}\\), and dividing the top and the bottom by \\(25\\) gives \\(\\frac{1}{4}\\)."
      },
      {
        "text": "\\(\\frac{1}{25}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{25}\\). Put \\(1\\) over the digits \\(25\\); \\(0.25\\) is \\(25\\) hundredths, \\(\\frac{25}{100}\\), which is \\(\\frac{1}{4}\\) in lowest terms.",
        "misconceptionId": "G7-PROBFORM:d7-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Read the digits \\(2\\) and \\(5\\) as a fraction; \\(0.25\\) is \\(\\frac{25}{100}\\), which is \\(\\frac{1}{4}\\) in lowest terms.",
        "misconceptionId": "G7-PROBFORM:d7-C"
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Found \\(1 − 0.25\\), the part that is left over; the fraction for \\(0.25\\) itself is \\(\\frac{25}{100} = \\frac{1}{4}\\).",
        "misconceptionId": "G7-REMAINDER:d7-D"
      }
    ],
    "backward": "The probability scale from \\(0\\) to \\(1\\) as a fraction, a decimal and a percentage, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBFORM:d7-B",
        "description": "Chose \\(\\frac{1}{25}\\)",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Put \\(1\\) over the digits \\(25\\); \\(0.25\\) is \\(25\\) hundredths, \\(\\frac{25}{100}\\), which is \\(\\frac{1}{4}\\) in lowest terms.",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      },
      {
        "misconceptionId": "G7-PROBFORM:d7-C",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Read the digits \\(2\\) and \\(5\\) as a fraction; \\(0.25\\) is \\(\\frac{25}{100}\\), which is \\(\\frac{1}{4}\\) in lowest terms.",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      },
      {
        "misconceptionId": "G7-REMAINDER:d7-D",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Found \\(1 − 0.25\\), the part that is left over; the fraction for \\(0.25\\) itself is \\(\\frac{25}{100} = \\frac{1}{4}\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Priya finds the probability that two dice sum to \\(5\\). Which step is the first wrong step? Step 1: \\(6 × 6 = 36\\) Step 2: The sum \\(5\\) is \\(1 + 4\\), \\(4 + 1\\), \\(2 + 3\\) or \\(3 + 2\\), so \\(4\\) outcomes Step 3: \\(4 ÷ 36 = \\frac{1}{9}\\)",
    "options": [
      {
        "text": "Step 1: \\(6 × 6 = 36\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(6 × 6 = 36\\). Thought \\(36\\) was not the number of outcomes; two dice give \\(6 × 6 = 36\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d8-A"
      },
      {
        "text": "No step is wrong: \\(4 ÷ 36 = \\frac{1}{9}\\)",
        "correct": true,
        "feedback": "Correct. Two dice give \\(36\\) outcomes, the sum \\(5\\) can fall four ways (\\(1\\) and \\(4\\) in two orders, \\(2\\) and \\(3\\) in two orders), and \\(4 ÷ 36 = \\frac{1}{9}\\), so no step is wrong."
      },
      {
        "text": "Step 2: The sum \\(5\\) is \\(1 + 4\\), \\(4 + 1\\), \\(2 + 3\\) or \\(3 + 2\\), so \\(4\\) outcomes",
        "correct": false,
        "feedback": "Chose Step 2: The sum \\(5\\) is \\(1 + 4\\), \\(4 + 1\\), \\(2 + 3\\) or \\(3 + 2\\), so \\(4\\) outcomes. Thought each pair counted once, giving \\(2\\); a \\(1\\) and a \\(4\\) fall in two orders and so does a \\(2\\) and a \\(3\\), so \\(4\\) outcomes is right.",
        "misconceptionId": "G7-LINEREAD:d8-C"
      },
      {
        "text": "Step 3: \\(4 ÷ 36 = \\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(4 ÷ 36 = \\frac{1}{9}\\). Thought \\(4 ÷ 36\\) needed another reduction; \\(\\frac{4}{36}\\) divided by \\(4\\) is \\(\\frac{1}{9}\\), which is in lowest terms, so Step 3 is right.",
        "misconceptionId": "G7-STEP:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers checking the working of a sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d8-A",
        "description": "Chose Step 1: \\(6 × 6 = 36\\)",
        "rootCause": "Error Location Misidentified — Thought \\(36\\) was not the number of outcomes; two dice give \\(6 × 6 = 36\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-LINEREAD:d8-C",
        "description": "Chose Step 2: The sum \\(5\\) is \\(1 + 4\\), \\(4 + 1\\), \\(2 + 3\\) or \\(3 + 2\\), so \\(4\\) outcomes",
        "rootCause": "Line Graph Point or Change Misread — Thought each pair counted once, giving \\(2\\); a \\(1\\) and a \\(4\\) fall in two orders and so does a \\(2\\) and a \\(3\\), so \\(4\\) outcomes is right.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-STEP:d8-D",
        "description": "Chose Step 3: \\(4 ÷ 36 = \\frac{1}{9}\\)",
        "rootCause": "Error Location Misidentified — Thought \\(4 ÷ 36\\) needed another reduction; \\(\\frac{4}{36}\\) divided by \\(4\\) is \\(\\frac{1}{9}\\), which is in lowest terms, so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A school-fair spinner is shown. Find the probability that it does not land on blue. Event: blue<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 271 320\" width=\"271\" height=\"320\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 15 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 120°, blue 168°, green 72°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 15 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 120°, blue 168°, green 72°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"271\" height=\"320\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch96e4cb49-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch96e4cb49-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"135.47\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"135.47\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">15 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 126.83 176.13 L 126.83 66.13 A 110 110 0 0 1 222.1 231.13 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 126.83 176.13 L 222.1 231.13 A 110 110 0 0 1 22.22 142.14 Z\" fill=\"url(#ch96e4cb49-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 126.83 176.13 L 22.22 142.14 A 110 110 0 0 1 126.83 66.13 Z\" fill=\"url(#ch96e4cb49-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"230.76\" y=\"112.13\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"185.9\" y=\"146.53\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">120°</text>\n<text class=\"cat-label\" x=\"78.03\" y=\"299.76\" font-size=\"13\" text-anchor=\"end\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"99.09\" y=\"242.94\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">168°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"86.75\" y=\"125.46\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">72°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{8}{15}\\)",
        "correct": true,
        "feedback": "Correct. Each of the \\(15\\) equal sectors is \\(360 ÷ 15 = 24\\)°, so blue's \\(168\\)° is \\(168 ÷ 24 = 7\\) sectors and not blue is \\(15 − 7 = 8\\) sectors, \\(\\frac{8}{15}\\)."
      },
      {
        "text": "\\(\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\). Compared the \\(7\\) blue sectors with the \\(8\\) others; a probability is over all \\(15\\) sectors, so it is \\(\\frac{8}{15}\\).",
        "misconceptionId": "G7-PROBTOTAL:d9-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Took away red, not blue (\\(5\\) sectors, leaving \\(10\\) of \\(15\\)); blue is \\(168 ÷ 24 = 7\\) sectors, so not blue is \\(15 − 7 = 8\\) sectors, \\(\\frac{8}{15}\\).",
        "misconceptionId": "G7-OTHER:d9-C"
      },
      {
        "text": "\\(\\frac{7}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{15}\\). Found the probability of blue itself (\\(7\\) of the \\(15\\) sectors); not blue is the other \\(15 − 7 = 8\\) sectors, so \\(\\frac{8}{15}\\).",
        "misconceptionId": "G7-PROBEVENT:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of not an event on a spinner; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d9-B",
        "description": "Chose \\(\\frac{7}{8}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Compared the \\(7\\) blue sectors with the \\(8\\) others; a probability is over all \\(15\\) sectors, so it is \\(\\frac{8}{15}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-OTHER:d9-C",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took away red, not blue (\\(5\\) sectors, leaving \\(10\\) of \\(15\\)); blue is \\(168 ÷ 24 = 7\\) sectors, so not blue is \\(15 − 7 = 8\\) sectors, \\(\\frac{8}{15}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d9-D",
        "description": "Chose \\(\\frac{7}{15}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of blue itself (\\(7\\) of the \\(15\\) sectors); not blue is the other \\(15 − 7 = 8\\) sectors, so \\(\\frac{8}{15}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "The spinner is spun \\(120\\) times. How many times is red expected? Event: red<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 293 319\" width=\"293\" height=\"319\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 8 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 135°, blue 135°, green 90°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 8 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 135°, blue 135°, green 90°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"293\" height=\"319\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chfe2a8f70-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chfe2a8f70-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"146.1\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"146.1\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">8 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 141.15 174 L 141.15 64 A 110 110 0 0 1 218.93 251.78 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 141.15 174 L 218.93 251.78 A 110 110 0 0 1 31.15 174 Z\" fill=\"url(#chfe2a8f70-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 141.15 174 L 31.15 174 A 110 110 0 0 1 141.15 64 Z\" fill=\"url(#chfe2a8f70-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"252.02\" y=\"124.08\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"204.16\" y=\"152.4\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">135°</text>\n<text class=\"cat-label\" x=\"95.23\" y=\"298.87\" font-size=\"13\" text-anchor=\"end\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"115.05\" y=\"241.51\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">135°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"85.15\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"92.93\" y=\"130.28\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(75\\) times",
        "correct": false,
        "feedback": "Chose \\(75\\) times. Used the sectors that are not red \\((\\frac{5}{8} × 120 = 75)\\); red is \\(135\\)° of \\(45\\)° sectors, which is \\(3\\) of the \\(8\\) sectors, so \\(\\frac{3}{8} × 120 = 45\\).",
        "misconceptionId": "G7-PROBTOTAL:d10-A"
      },
      {
        "text": "\\(45\\) times",
        "correct": true,
        "feedback": "Correct. Each sector is \\(45\\)°, so red at \\(135\\)° is \\(3\\) of the \\(8\\) sectors; the probability of red is \\(\\frac{3}{8}\\) and the expected count is \\(\\frac{3}{8} × 120 = 45\\) times."
      },
      {
        "text": "\\(15\\) times",
        "correct": false,
        "feedback": "Chose \\(15\\) times. Divided the \\(120\\) spins by the \\(8\\) sectors \\((120 ÷ 8 = 15)\\), the count for one sector; red covers \\(3\\) sectors, so \\(3 × 15 = 45\\).",
        "misconceptionId": "G7-MEANCOUNT:d10-C"
      },
      {
        "text": "\\(40\\) times",
        "correct": false,
        "feedback": "Chose \\(40\\) times. Divided the \\(120\\) spins by the \\(3\\) red sectors \\((120 ÷ 3 = 40)\\); the probability of red is \\(\\frac{3}{8}\\), so \\(\\frac{3}{8} × 120 = 45\\).",
        "misconceptionId": "G7-EXPPROB:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers finding an expected count from a spinner; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d10-A",
        "description": "Chose \\(75\\) times",
        "rootCause": "Probability Not Put Over All the Outcomes — Used the sectors that are not red \\((\\frac{5}{8} × 120 = 75)\\); red is \\(135\\)° of \\(45\\)° sectors, which is \\(3\\) of the \\(8\\) sectors, so \\(\\frac{3}{8} × 120 = 45\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d10-C",
        "description": "Chose \\(15\\) times",
        "rootCause": "Mean Shared by the Wrong Count — Divided the \\(120\\) spins by the \\(8\\) sectors \\((120 ÷ 8 = 15)\\), the count for one sector; red covers \\(3\\) sectors, so \\(3 × 15 = 45\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-EXPPROB:d10-D",
        "description": "Chose \\(40\\) times",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Divided the \\(120\\) spins by the \\(3\\) red sectors \\((120 ÷ 3 = 40)\\); the probability of red is \\(\\frac{3}{8}\\), so \\(\\frac{3}{8} × 120 = 45\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Kabir's list of a coin and a \\(3\\)-section spinner has \\(6\\) entries, as it should, but it is wrong. Which outcome is written twice? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\) Listed: H1, H2, H3, T1, T2, H2",
    "options": [
      {
        "text": "H1 is listed twice",
        "correct": false,
        "feedback": "Chose H1 is listed twice. H1 is written once, as the first entry; the outcome written twice is H2.",
        "misconceptionId": "G7-DOUBLE:d11-A"
      },
      {
        "text": "T3 is listed twice",
        "correct": false,
        "feedback": "Chose T3 is listed twice. T3 is not in the list at all; it is the outcome left out, and the repeat is H2.",
        "misconceptionId": "G7-INCOMPLETE:d11-B"
      },
      {
        "text": "T2 is listed twice",
        "correct": false,
        "feedback": "Chose T2 is listed twice. T2 is written once, as the fifth entry; the outcome written twice is H2.",
        "misconceptionId": "G7-DOUBLE:d11-C"
      },
      {
        "text": "H2 is listed twice",
        "correct": true,
        "feedback": "Correct. H2 is the 2nd entry and the 6th entry, so it is written twice; the repeat takes the place of T3, which is missing."
      }
    ],
    "backward": "No Stage 7 source covers finding a repeated outcome in a list; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DOUBLE:d11-A",
        "description": "Chose H1 is listed twice",
        "rootCause": "Number Counted Twice or Left Out — H1 is written once, as the first entry; the outcome written twice is H2.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-B",
        "description": "Chose T3 is listed twice",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — T3 is not in the list at all; it is the outcome left out, and the repeat is H2.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-DOUBLE:d11-C",
        "description": "Chose T2 is listed twice",
        "rootCause": "Number Counted Twice or Left Out — T2 is written once, as the fifth entry; the outcome written twice is H2.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "The table shows the sums of two \\(4\\)-sided spinners. In \\(64\\) rounds, how many rounds are expected to give a sum of \\(5\\)? Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\); \\(1\\) — \\(2\\), \\(3\\), \\(4\\), \\(5\\); \\(2\\) — \\(3\\), \\(4\\), \\(5\\), \\(6\\); \\(3\\) — \\(4\\), \\(5\\), \\(6\\), \\(7\\); \\(4\\) — \\(5\\), \\(6\\), \\(7\\), \\(8\\) Event: result is \\(5\\)",
    "options": [
      {
        "text": "\\(48\\) rounds",
        "correct": false,
        "feedback": "Chose \\(48\\) rounds. Found the rounds that do not give a sum of \\(5\\) \\((\\frac{3}{4} × 64 = 48)\\); the question asks for the rounds that do, \\(16\\).",
        "misconceptionId": "G7-WRONGQ:d12-A"
      },
      {
        "text": "\\(4\\) rounds",
        "correct": false,
        "feedback": "Chose \\(4\\) rounds. Gave the number of cells showing \\(5\\); the question asks how many of \\(64\\) rounds are expected, \\(\\frac{1}{4} × 64 = 16\\).",
        "misconceptionId": "G7-WRONGQ:d12-B"
      },
      {
        "text": "\\(16\\) rounds",
        "correct": true,
        "feedback": "Correct. The sum of \\(5\\) appears \\(4\\) times in the \\(16\\) cells, so the probability is \\(\\frac{4}{16} = \\frac{1}{4}\\) and \\(\\frac{1}{4} × 64 = 16\\) rounds."
      },
      {
        "text": "\\(12\\) rounds",
        "correct": false,
        "feedback": "Chose \\(12\\) rounds. Counted only \\(3\\) of the \\(4\\) cells that show \\(5\\) and missed one \\((\\frac{3}{16} × 64 = 12)\\); all \\(4\\) cells count, so \\(\\frac{4}{16} × 64 = 16\\) rounds.",
        "misconceptionId": "G7-TWOWAY:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers an expected count from a sample space; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d12-A",
        "description": "Chose \\(48\\) rounds",
        "rootCause": "Wrong Value Reported — Found the rounds that do not give a sum of \\(5\\) \\((\\frac{3}{4} × 64 = 48)\\); the question asks for the rounds that do, \\(16\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:d12-B",
        "description": "Chose \\(4\\) rounds",
        "rootCause": "Wrong Value Reported — Gave the number of cells showing \\(5\\); the question asks how many of \\(64\\) rounds are expected, \\(\\frac{1}{4} × 64 = 16\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-TWOWAY:d12-D",
        "description": "Chose \\(12\\) rounds",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted only \\(3\\) of the \\(4\\) cells that show \\(5\\) and missed one \\((\\frac{3}{16} × 64 = 12)\\); all \\(4\\) cells count, so \\(\\frac{4}{16} × 64 = 16\\) rounds.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "Rani finds the probability of a multiple of \\(4\\) in this list. Which step is first wrong? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\) Event: a multiple of \\(4\\) Step 1: \\(16 ÷ 4 = 4\\) Step 2: \\(4 ÷ 16 = \\frac{4}{16}\\) Step 3: \\(\\frac{4}{16} = \\frac{1}{4}\\)",
    "options": [
      {
        "text": "Step 2: \\(4 ÷ 16 = \\frac{4}{16}\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(4 ÷ 16 = \\frac{4}{16}\\). Thought the \\(16\\) should be on top; the \\(4\\) multiples go over all \\(16\\) numbers, so \\(4 ÷ 16 = \\frac{4}{16}\\) is right.",
        "misconceptionId": "G7-PROBTOTAL:d13-A"
      },
      {
        "text": "Step 3: \\(\\frac{4}{16} = \\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(\\frac{4}{16} = \\frac{1}{4}\\). Doubted the reduction; dividing the top and the bottom of \\(\\frac{4}{16}\\) by \\(4\\) gives \\(\\frac{1}{4}\\), so Step 3 is right.",
        "misconceptionId": "G7-STEP:d13-B"
      },
      {
        "text": "Step 1: \\(16 ÷ 4 = 4\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(16 ÷ 4 = 4\\). Thought dividing \\(16\\) by \\(4\\) does not count the multiples; the multiples \\(4\\), \\(8\\), \\(12\\) and \\(16\\) are \\(4\\) numbers, and \\(16 ÷ 4 = 4\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d13-C"
      },
      {
        "text": "No step is wrong: \\(\\frac{4}{16} = \\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(4\\) are \\(4\\), \\(8\\), \\(12\\) and \\(16\\), which is \\(16 ÷ 4 = 4\\) numbers; they go over all \\(16\\) numbers, \\(\\frac{4}{16}\\), and \\(\\frac{4}{16}\\) reduces to \\(\\frac{1}{4}\\). Every step is right."
      }
    ],
    "backward": "No Stage 7 source covers checking the working of a probability; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d13-A",
        "description": "Chose Step 2: \\(4 ÷ 16 = \\frac{4}{16}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Thought the \\(16\\) should be on top; the \\(4\\) multiples go over all \\(16\\) numbers, so \\(4 ÷ 16 = \\frac{4}{16}\\) is right.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-STEP:d13-B",
        "description": "Chose Step 3: \\(\\frac{4}{16} = \\frac{1}{4}\\)",
        "rootCause": "Error Location Misidentified — Doubted the reduction; dividing the top and the bottom of \\(\\frac{4}{16}\\) by \\(4\\) gives \\(\\frac{1}{4}\\), so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d13-C",
        "description": "Chose Step 1: \\(16 ÷ 4 = 4\\)",
        "rootCause": "Error Location Misidentified — Thought dividing \\(16\\) by \\(4\\) does not count the multiples; the multiples \\(4\\), \\(8\\), \\(12\\) and \\(16\\) are \\(4\\) numbers, and \\(16 ÷ 4 = 4\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Spinner A gives the tens digit and Spinner B the units digit of a number. What is the probability that the two digits make a perfect square? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Spinner B: \\(4\\), \\(5\\), \\(6\\), \\(9\\) Event: \\(10A + B\\) is a perfect square",
    "options": [
      {
        "text": "\\(4\\) out of \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(8\\). Shared the \\(4\\) squares over the \\(8\\) sectors \\((4 + 4)\\); each outcome pairs one sector of A with one of B, so there are \\(4 × 4 = 16\\) outcomes.",
        "misconceptionId": "G7-BARREAD:d14-A"
      },
      {
        "text": "\\(3\\) out of \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) out of \\(16\\). Listed the squares \\(16\\), \\(25\\) and \\(36\\) and missed \\(49\\) (\\(4\\) tens and \\(9\\) units); there are \\(4\\) squares.",
        "misconceptionId": "G7-BARREAD:d14-B"
      },
      {
        "text": "\\(4\\) out of \\(16\\)",
        "correct": true,
        "feedback": "Correct. The \\(16\\) numbers include the squares \\(16\\), \\(25\\), \\(36\\) and \\(49\\), so \\(4\\) of the \\(16\\) outcomes make the event."
      },
      {
        "text": "\\(12\\) out of \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(12\\) out of \\(16\\). Counted the numbers that are not perfect squares \\((16 − 4 = 12)\\); the event has \\(4\\) outcomes.",
        "misconceptionId": "G7-PROBTOTAL:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of a two-digit number made by two spinners; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d14-A",
        "description": "Chose \\(4\\) out of \\(8\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Shared the \\(4\\) squares over the \\(8\\) sectors \\((4 + 4)\\); each outcome pairs one sector of A with one of B, so there are \\(4 × 4 = 16\\) outcomes.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d14-B",
        "description": "Chose \\(3\\) out of \\(16\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Listed the squares \\(16\\), \\(25\\) and \\(36\\) and missed \\(49\\) (\\(4\\) tens and \\(9\\) units); there are \\(4\\) squares.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d14-D",
        "description": "Chose \\(12\\) out of \\(16\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the numbers that are not perfect squares \\((16 − 4 = 12)\\); the event has \\(4\\) outcomes.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A spinner has \\(12\\) equal sectors numbered \\(1\\) to \\(12\\). Find the probability that it does not stop on a multiple of \\(3\\). Spinner: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\) Event: a multiple of \\(3\\)",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(3\\) are \\(3\\), \\(6\\), \\(9\\) and \\(12\\), which is \\(4\\) sectors, so \\(12 − 4 = 8\\) sectors are not multiples and the probability is \\(\\frac{8}{12} = \\frac{2}{3}\\)."
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Took \\(6\\) of the \\(12\\) sectors as the multiples of \\(3\\), as if every other sector counted; only \\(3\\), \\(6\\), \\(9\\) and \\(12\\) are multiples, so \\(12 − 4 = 8\\) sectors are not multiples and the probability is \\(\\frac{8}{12} = \\frac{2}{3}\\).",
        "misconceptionId": "G7-PROBTOTAL:d15-B"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Gave the probability of a multiple of \\(3\\) itself (\\(3\\), \\(6\\), \\(9\\) and \\(12\\), which is \\(4\\) sectors of \\(12\\)); not a multiple of \\(3\\) is every other sector, so \\(8\\) of \\(12\\), which is \\(\\frac{2}{3}\\).",
        "misconceptionId": "G7-PROBEVENT:d15-C"
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Found \\(\\frac{9}{12}\\) by counting only \\(3\\) multiples of \\(3\\) (leaving out \\(12\\)); \\(12\\) is \\(3 × 4\\), so there are \\(4\\) multiples and \\(8\\) sectors that are not, \\(\\frac{8}{12} = \\frac{2}{3}\\).",
        "misconceptionId": "G7-PROBTOTAL:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of not an event on a spinner; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d15-B",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took \\(6\\) of the \\(12\\) sectors as the multiples of \\(3\\), as if every other sector counted; only \\(3\\), \\(6\\), \\(9\\) and \\(12\\) are multiples, so \\(12 − 4 = 8\\) sectors are not multiples and the probability is \\(\\frac{8}{12} = \\frac{2}{3}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d15-C",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Gave the probability of a multiple of \\(3\\) itself (\\(3\\), \\(6\\), \\(9\\) and \\(12\\), which is \\(4\\) sectors of \\(12\\)); not a multiple of \\(3\\) is every other sector, so \\(8\\) of \\(12\\), which is \\(\\frac{2}{3}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d15-D",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Found \\(\\frac{9}{12}\\) by counting only \\(3\\) multiples of \\(3\\) (leaving out \\(12\\)); \\(12\\) is \\(3 × 4\\), so there are \\(4\\) multiples and \\(8\\) sectors that are not, \\(\\frac{8}{12} = \\frac{2}{3}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "A spinner is spun \\(160\\) times and the relative frequency of green is \\(35\\%\\). How many times did green come up?",
    "options": [
      {
        "text": "\\(35\\) times",
        "correct": false,
        "feedback": "Chose \\(35\\) times. Read the \\(35\\%\\) as \\(35\\) spins; \\(35\\%\\) is a share of the \\(160\\) spins, \\(0.35 × 160\\), so green came up \\(56\\) times.",
        "misconceptionId": "G7-EXPPROB:d16-A"
      },
      {
        "text": "\\(56\\) times",
        "correct": true,
        "feedback": "Correct. \\(35\\%\\) is \\(0.35\\), and the relative frequency is the green spins divided by the \\(160\\) spins, so green came up \\(0.35 × 160 = 56\\) times."
      },
      {
        "text": "\\(104\\) times",
        "correct": false,
        "feedback": "Chose \\(104\\) times. Found the spins that did not give green \\((0.65 × 160 = 104)\\); the question asks for green, and \\(0.35 × 160 = 56\\).",
        "misconceptionId": "G7-WRONGQ:d16-C"
      },
      {
        "text": "\\(48\\) times",
        "correct": false,
        "feedback": "Chose \\(48\\) times. Used \\(0.3\\) and dropped the \\(5\\) hundredths \\((0.3 × 160 = 48)\\); \\(35\\%\\) is \\(0.35\\), so green came up \\(0.35 × 160 = 56\\) times.",
        "misconceptionId": "G7-PROBFORM:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a count from a relative frequency; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:d16-A",
        "description": "Chose \\(35\\) times",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Read the \\(35\\%\\) as \\(35\\) spins; \\(35\\%\\) is a share of the \\(160\\) spins, \\(0.35 × 160\\), so green came up \\(56\\) times.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-WRONGQ:d16-C",
        "description": "Chose \\(104\\) times",
        "rootCause": "Wrong Value Reported — Found the spins that did not give green \\((0.65 × 160 = 104)\\); the question asks for green, and \\(0.35 × 160 = 56\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PROBFORM:d16-D",
        "description": "Chose \\(48\\) times",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Used \\(0.3\\) and dropped the \\(5\\) hundredths \\((0.3 × 160 = 48)\\); \\(35\\%\\) is \\(0.35\\), so green came up \\(0.35 × 160 = 56\\) times.",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Two spinners each show \\(1\\), \\(2\\), \\(3\\) or \\(4\\). How many pairs show two different numbers? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Event: the two are different",
    "options": [
      {
        "text": "\\(4\\) pairs",
        "correct": false,
        "feedback": "Chose \\(4\\) pairs. Counted only the doubles (\\(1\\) and \\(1\\), \\(2\\) and \\(2\\), \\(3\\) and \\(3\\), \\(4\\) and \\(4\\)), which show the same number; the pairs that differ are \\(16 − 4 = 12\\).",
        "misconceptionId": "G7-COUNT:d17-A"
      },
      {
        "text": "\\(16\\) pairs",
        "correct": false,
        "feedback": "Chose \\(16\\) pairs. Counted every pair \\((4 × 4 = 16)\\), including doubles such as \\(2\\) and \\(2\\); the \\(4\\) doubles do not count, so \\(16 − 4 = 12\\) pairs.",
        "misconceptionId": "G7-COUNT:d17-B"
      },
      {
        "text": "\\(8\\) pairs",
        "correct": false,
        "feedback": "Chose \\(8\\) pairs. Added \\(4\\) and \\(4\\); the first spinner has \\(4\\) numbers and the second has \\(3\\) different ones for each, so \\(4 × 3 = 12\\) pairs.",
        "misconceptionId": "G7-PAIRS:d17-C"
      },
      {
        "text": "\\(12\\) pairs",
        "correct": true,
        "feedback": "Correct. The first spinner shows \\(4\\) numbers and the second must show one of the \\(3\\) others, so \\(4 × 3 = 12\\) pairs; or \\(16\\) pairs less the \\(4\\) doubles is \\(12\\) pairs."
      }
    ],
    "backward": "No Stage 7 source covers counting outcomes with one condition; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d17-A",
        "description": "Chose \\(4\\) pairs",
        "rootCause": "Counting Off-By-One — Counted only the doubles (\\(1\\) and \\(1\\), \\(2\\) and \\(2\\), \\(3\\) and \\(3\\), \\(4\\) and \\(4\\)), which show the same number; the pairs that differ are \\(16 − 4 = 12\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d17-B",
        "description": "Chose \\(16\\) pairs",
        "rootCause": "Counting Off-By-One — Counted every pair \\((4 × 4 = 16)\\), including doubles such as \\(2\\) and \\(2\\); the \\(4\\) doubles do not count, so \\(16 − 4 = 12\\) pairs.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PAIRS:d17-C",
        "description": "Chose \\(8\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Added \\(4\\) and \\(4\\); the first spinner has \\(4\\) numbers and the second has \\(3\\) different ones for each, so \\(4 × 3 = 12\\) pairs.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "The spinner was spun \\(72\\) times. How does the number of reds compare with the number expected? Counts: red \\(36\\), blue \\(22\\), green \\(14\\) Event: red<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 312\" width=\"298\" height=\"312\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 12 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 150°, blue 120°, green 90°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 12 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 150°, blue 120°, green 90°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"298\" height=\"312\" fill=\"#ffffff\"/>\n<defs><pattern id=\"cheec877f8-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"cheec877f8-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"148.62\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"148.62\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">12 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 141.15 174 L 141.15 64 A 110 110 0 0 1 196.15 269.26 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 141.15 174 L 196.15 269.26 A 110 110 0 0 1 31.15 174 Z\" fill=\"url(#cheec877f8-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 141.15 174 L 31.15 174 A 110 110 0 0 1 141.15 64 Z\" fill=\"url(#cheec877f8-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"257.06\" y=\"146.94\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"207.03\" y=\"160.85\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">150°</text>\n<text class=\"cat-label\" x=\"81.15\" y=\"291.92\" font-size=\"13\" text-anchor=\"end\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"107.05\" y=\"237.56\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">120°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"85.15\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"92.93\" y=\"130.28\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) fewer than expected",
        "correct": false,
        "feedback": "Chose \\(6\\) fewer than expected. Took the difference the wrong way round; the \\(36\\) reds are above the \\(30\\) expected, so it is \\(6\\) more.",
        "misconceptionId": "G7-SWAP:d18-A"
      },
      {
        "text": "\\(6\\) more than expected",
        "correct": true,
        "feedback": "Correct. Red covers \\(150\\)°, which is \\(5\\) of the \\(12\\) equal sectors, so \\(\\frac{5}{12} × 72 = 30\\) reds are expected; \\(36 − 30 = 6\\) more than expected."
      },
      {
        "text": "\\(12\\) more than expected",
        "correct": false,
        "feedback": "Chose \\(12\\) more than expected. Used the blue sector (\\(4\\) of \\(12\\), so \\(24\\) expected) in place of red; red is \\(5\\) of \\(12\\), so \\(30\\) are expected and \\(36 − 30 = 6\\) more.",
        "misconceptionId": "G7-OTHER:d18-C"
      },
      {
        "text": "\\(18\\) more than expected",
        "correct": false,
        "feedback": "Chose \\(18\\) more than expected. Used the green sector (\\(3\\) of \\(12\\), so \\(18\\) expected) in place of red; red is \\(5\\) of \\(12\\), so \\(30\\) are expected and \\(36 − 30 = 6\\) more.",
        "misconceptionId": "G7-OTHER:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing an observed count with an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d18-A",
        "description": "Chose \\(6\\) fewer than expected",
        "rootCause": "Values Swapped (Order Confused) — Took the difference the wrong way round; the \\(36\\) reds are above the \\(30\\) expected, so it is \\(6\\) more.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-OTHER:d18-C",
        "description": "Chose \\(12\\) more than expected",
        "rootCause": "Not Yet Grouped (Grade 7) — Used the blue sector (\\(4\\) of \\(12\\), so \\(24\\) expected) in place of red; red is \\(5\\) of \\(12\\), so \\(30\\) are expected and \\(36 − 30 = 6\\) more.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d18-D",
        "description": "Chose \\(18\\) more than expected",
        "rootCause": "Not Yet Grouped (Grade 7) — Used the green sector (\\(3\\) of \\(12\\), so \\(18\\) expected) in place of red; red is \\(5\\) of \\(12\\), so \\(30\\) are expected and \\(36 − 30 = 6\\) more.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "The spinner is spun once. Which statement is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308 322\" width=\"308\" height=\"322\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 10 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 144°, blue 108°, green 108°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 10 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 144°, blue 108°, green 108°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"308\" height=\"322\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chb0ad01bf-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chb0ad01bf-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"153.84\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"153.84\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">10 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 153.38 174 L 153.38 64 A 110 110 0 0 1 218.04 262.99 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 153.38 174 L 218.04 262.99 A 110 110 0 0 1 48.77 207.99 Z\" fill=\"url(#chb0ad01bf-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 153.38 174 L 48.77 207.99 A 110 110 0 0 1 153.38 64 Z\" fill=\"url(#chb0ad01bf-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"267.51\" y=\"132.92\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"218.24\" y=\"157.43\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">144°</text>\n<text class=\"cat-label\" x=\"116.3\" y=\"302.13\" font-size=\"13\" text-anchor=\"end\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"132.31\" y=\"243.36\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">108°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"99.47\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"98.21\" y=\"138.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">108°</text>\n</svg></div>",
    "options": [
      {
        "text": "Not equally likely: red \\(\\frac{2}{5}\\), blue \\(\\frac{3}{10}\\)",
        "correct": true,
        "feedback": "Correct. Each sector is \\(360 ÷ 10 = 36\\)°, so red (\\(144\\)°) covers \\(4\\) sectors and blue (\\(108\\)°) covers \\(3\\); red is \\(\\frac{2}{5}\\) and blue is \\(\\frac{3}{10}\\), so the colours are not equally likely."
      },
      {
        "text": "Not equally likely: red \\(\\frac{3}{10}\\), blue \\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose Not equally likely: red \\(\\frac{3}{10}\\), blue \\(\\frac{2}{5}\\). Swapped the two probabilities; red covers \\(4\\) sectors, \\(\\frac{4}{10} = \\frac{2}{5}\\), and blue covers \\(3\\) sectors, \\(\\frac{3}{10}\\).",
        "misconceptionId": "G7-SWAP:d19-B"
      },
      {
        "text": "Not equally likely: red \\(\\frac{2}{3}\\), blue \\(\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose Not equally likely: red \\(\\frac{2}{3}\\), blue \\(\\frac{3}{7}\\). Put the sectors over the other sectors (\\(4\\) over \\(6\\) and \\(3\\) over \\(7\\)); each probability is over all \\(10\\) sectors, red \\(\\frac{4}{10} = \\frac{2}{5}\\) and blue \\(\\frac{3}{10}\\).",
        "misconceptionId": "G7-PROBTOTAL:d19-C"
      },
      {
        "text": "Equally likely: red, blue and green are each \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose Equally likely: red, blue and green are each \\(\\frac{1}{3}\\). Thought the \\(3\\) colours must have equal chances because there are \\(3\\) of them; the colours cover \\(4\\), \\(3\\) and \\(3\\) of the \\(10\\) equal sectors, so they are not equally likely.",
        "misconceptionId": "G7-PROBTOTAL:d19-D"
      }
    ],
    "backward": "The mutually exclusive outcomes of a single event, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d19-B",
        "description": "Chose Not equally likely: red \\(\\frac{3}{10}\\), blue \\(\\frac{2}{5}\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two probabilities; red covers \\(4\\) sectors, \\(\\frac{4}{10} = \\frac{2}{5}\\), and blue covers \\(3\\) sectors, \\(\\frac{3}{10}\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d19-C",
        "description": "Chose Not equally likely: red \\(\\frac{2}{3}\\), blue \\(\\frac{3}{7}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the sectors over the other sectors (\\(4\\) over \\(6\\) and \\(3\\) over \\(7\\)); each probability is over all \\(10\\) sectors, red \\(\\frac{4}{10} = \\frac{2}{5}\\) and blue \\(\\frac{3}{10}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d19-D",
        "description": "Chose Equally likely: red, blue and green are each \\(\\frac{1}{3}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Thought the \\(3\\) colours must have equal chances because there are \\(3\\) of them; the colours cover \\(4\\), \\(3\\) and \\(3\\) of the \\(10\\) equal sectors, so they are not equally likely.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Two dice are rolled. Which event is more likely, or are they equally likely? Each answer gives a number of outcomes. List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event A: sum is \\(6\\) Event B: sum is at most \\(4\\)",
    "options": [
      {
        "text": "Event A: \\(5\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose Event A: \\(5\\) out of \\(36\\). Counted the \\(5\\) outcomes with sum \\(6\\) correctly but took the single sum \\(6\\) as more likely than the sums \\(2\\), \\(3\\) and \\(4\\) together; those give \\(1 + 2 + 3 = 6\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:d20-A"
      },
      {
        "text": "Equally likely: \\(6\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose Equally likely: \\(6\\) out of \\(36\\). Counted \\(6\\) outcomes for Event B but treated every sum as equally likely; the sum \\(6\\) has \\(5\\) outcomes, so the events are not equal.",
        "misconceptionId": "G7-PROBTOTAL:d20-B"
      },
      {
        "text": "Event B: \\(6\\) out of \\(36\\)",
        "correct": true,
        "feedback": "Correct. The sum \\(6\\) has \\(5\\) outcomes, but the sums \\(2\\), \\(3\\) and \\(4\\) have \\(1\\), \\(2\\) and \\(3\\), which is \\(6\\) outcomes, so Event B is more likely."
      },
      {
        "text": "Event A: \\(3\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose Event A: \\(3\\) out of \\(36\\). Counted pairs once (\\(1\\) and \\(5\\), \\(2\\) and \\(4\\), \\(3\\) and \\(3\\)) and so counted only \\(3\\) for the sum \\(6\\); the sum \\(6\\) has \\(5\\) outcomes and Event B has \\(6\\).",
        "misconceptionId": "G7-COUNT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two events on one sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:d20-A",
        "description": "Chose Event A: \\(5\\) out of \\(36\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the \\(5\\) outcomes with sum \\(6\\) correctly but took the single sum \\(6\\) as more likely than the sums \\(2\\), \\(3\\) and \\(4\\) together; those give \\(1 + 2 + 3 = 6\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d20-B",
        "description": "Chose Equally likely: \\(6\\) out of \\(36\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted \\(6\\) outcomes for Event B but treated every sum as equally likely; the sum \\(6\\) has \\(5\\) outcomes, so the events are not equal.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-COUNT:d20-D",
        "description": "Chose Event A: \\(3\\) out of \\(36\\)",
        "rootCause": "Counting Off-By-One — Counted pairs once (\\(1\\) and \\(5\\), \\(2\\) and \\(4\\), \\(3\\) and \\(3\\)) and so counted only \\(3\\) for the sum \\(6\\); the sum \\(6\\) has \\(5\\) outcomes and Event B has \\(6\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "Two spinners are spun. Each has four equal sectors. Find the probability that at least one lands on red. Spinner A: red, blue, green, yellow Spinner B: red, blue, green, yellow Event: at least one is red",
    "options": [
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Added the two chances of red, \\(\\frac{1}{4} + \\frac{1}{4}\\); the pair where both are red is counted twice. Count the \\(16\\) pairs instead: \\(1 − \\frac{9}{16} = \\frac{7}{16}\\).",
        "misconceptionId": "G7-OVERLAP:d21-A"
      },
      {
        "text": "\\(\\frac{9}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{16}\\). Found the probability that neither is red (\\(3 × 3 = 9\\) of the \\(16\\) pairs) and stopped; at least one red is the rest, \\(1 − \\frac{9}{16} = \\frac{7}{16}\\).",
        "misconceptionId": "G7-COMPLEMENT:d21-B"
      },
      {
        "text": "\\(\\frac{1}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{16}\\). Found only the pair where both spinners are red (\\(1\\) of the \\(16\\) pairs); at least one red also includes the pairs where just one is red, \\(\\frac{7}{16}\\).",
        "misconceptionId": "G7-OVERLAP:d21-C"
      },
      {
        "text": "\\(\\frac{7}{16}\\)",
        "correct": true,
        "feedback": "Correct. Not red is \\(3\\) of the \\(4\\) sectors on each spinner, so neither is red in \\(3 × 3 = 9\\) of the \\(16\\) pairs, and at least one is red in \\(16 − 9 = 7\\) of the \\(16\\) pairs, \\(\\frac{7}{16}\\)."
      }
    ],
    "backward": "No Stage 7 source covers at least one in two stages as \\(1\\) minus none; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d21-A",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two chances of red, \\(\\frac{1}{4} + \\frac{1}{4}\\); the pair where both are red is counted twice.",
        "remediation": "Count the \\(16\\) pairs instead: \\(1 − \\frac{9}{16} = \\frac{7}{16}\\)."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d21-B",
        "description": "Chose \\(\\frac{9}{16}\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the probability that neither is red (\\(3 × 3 = 9\\) of the \\(16\\) pairs) and stopped; at least one red is the rest, \\(1 − \\frac{9}{16} = \\frac{7}{16}\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-OVERLAP:d21-C",
        "description": "Chose \\(\\frac{1}{16}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found only the pair where both spinners are red (\\(1\\) of the \\(16\\) pairs); at least one red also includes the pairs where just one is red, \\(\\frac{7}{16}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "Two classes toss a coin. Which class has the relative frequency of heads nearer the theoretical probability? List: heads, tails Event: heads<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 241 420\" width=\"241\" height=\"420\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Results of two classes”, showing tosses for heads and tails, with two bars for each: Class A and Class B; one square is 2 tosses and the axis is numbered every 2 from 0 to 30; Class A: heads 22, tails 28; Class B: heads 14, tails 26.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Results of two classes”, showing tosses for heads and tails, with two bars for each: Class A and Class B; one square is 2 tosses and the axis is numbered every 2 from 0 to 30; Class A: heads 22, tails 28; Class B: heads 14, tails 26.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"241\" height=\"420\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch2a3477e9-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"120.3\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of two classes</text>\n<rect class=\"swatch\" data-series=\"Class A\" x=\"39.22\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"59.22\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Class A\" fill=\"#1f2937\">Class A</text>\n<rect class=\"swatch\" data-series=\"Class B\" x=\"129.3\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch2a3477e9-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"149.3\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Class B\" fill=\"#1f2937\">Class B</text>\n<line class=\"grid\" x1=\"59.74\" y1=\"388\" x2=\"203.74\" y2=\"388\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"368\" x2=\"203.74\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"348\" x2=\"203.74\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"328\" x2=\"203.74\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"308\" x2=\"203.74\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"288\" x2=\"203.74\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"268\" x2=\"203.74\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"248\" x2=\"203.74\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"228\" x2=\"203.74\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"208\" x2=\"203.74\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"188\" x2=\"203.74\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"168\" x2=\"203.74\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"148\" x2=\"203.74\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"128\" x2=\"203.74\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"108\" x2=\"203.74\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"88\" x2=\"203.74\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"36.86\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">tosses</text>\n<text class=\"tick\" x=\"53.74\" y=\"392\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"53.74\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"53.74\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"53.74\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"53.74\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"53.74\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"53.74\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"53.74\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"53.74\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"53.74\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"53.74\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"53.74\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"53.74\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"53.74\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"53.74\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"53.74\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"95.74\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"heads\" fill=\"#1f2937\">heads</text>\n<text class=\"cat-label\" x=\"167.74\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"tails\" fill=\"#1f2937\">tails</text>\n<rect class=\"bar\" data-cat=\"heads\" data-series=\"Class A\" x=\"71.74\" y=\"168\" width=\"24\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"heads\" data-series=\"Class B\" x=\"95.74\" y=\"248\" width=\"24\" height=\"140\" fill=\"url(#ch2a3477e9-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"tails\" data-series=\"Class A\" x=\"143.74\" y=\"108\" width=\"24\" height=\"280\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"tails\" data-series=\"Class B\" x=\"167.74\" y=\"128\" width=\"24\" height=\"260\" fill=\"url(#ch2a3477e9-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"59.74\" y1=\"388\" x2=\"203.74\" y2=\"388\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"59.74\" y1=\"388\" x2=\"59.74\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Class B: \\(0.35\\)",
        "correct": false,
        "feedback": "Chose Class B: \\(0.35\\). Class B did \\(40\\) tosses and got \\(14\\) heads \\((0.35)\\), which is \\(0.15\\) below the theoretical \\(\\frac{1}{2}\\); Class A got \\(22\\) heads in \\(50\\) tosses \\((0.44)\\), only \\(0.06\\) below, so Class A is nearer.",
        "misconceptionId": "G7-CLASSES:d22-A"
      },
      {
        "text": "Class A: \\(0.56\\)",
        "correct": false,
        "feedback": "Chose Class A: \\(0.56\\). Gave Class A's relative frequency of tails \\((28 ÷ 50 = 0.56)\\); the question is about heads, \\(22 ÷ 50 = 0.44\\).",
        "misconceptionId": "G7-CLASSES:d22-B"
      },
      {
        "text": "Class A: \\(0.44\\)",
        "correct": true,
        "feedback": "Correct. The theoretical probability of heads is \\(\\frac{1}{2}\\). Class A: \\(22 ÷ 50 = 0.44\\), which is \\(0.06\\) away; Class B: \\(14 ÷ 40 = 0.35\\), which is \\(0.15\\) away. Class A is nearer."
      },
      {
        "text": "Class B: \\(0.65\\)",
        "correct": false,
        "feedback": "Chose Class B: \\(0.65\\). Gave Class B's relative frequency of tails \\((26 ÷ 40 = 0.65)\\); the question is about heads, and Class B \\((0.35)\\) is farther from \\(\\frac{1}{2}\\) than Class A \\((0.44)\\).",
        "misconceptionId": "G7-CLASSES:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing an experiment with the theoretical probability; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CLASSES:d22-A",
        "description": "Chose Class B: \\(0.35\\)",
        "rootCause": "Grouped Class Boundary Misread — Class B did \\(40\\) tosses and got \\(14\\) heads \\((0.35)\\), which is \\(0.15\\) below the theoretical \\(\\frac{1}{2}\\); Class A got \\(22\\) heads in \\(50\\) tosses \\((0.44)\\), only \\(0.06\\) below, so Class A is nearer.",
        "remediation": "The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only."
      },
      {
        "misconceptionId": "G7-CLASSES:d22-B",
        "description": "Chose Class A: \\(0.56\\)",
        "rootCause": "Grouped Class Boundary Misread — Gave Class A's relative frequency of tails \\((28 ÷ 50 = 0.56)\\); the question is about heads, \\(22 ÷ 50 = 0.44\\).",
        "remediation": "The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only."
      },
      {
        "misconceptionId": "G7-CLASSES:d22-D",
        "description": "Chose Class B: \\(0.65\\)",
        "rootCause": "Grouped Class Boundary Misread — Gave Class B's relative frequency of tails \\((26 ÷ 40 = 0.65)\\); the question is about heads, and Class B \\((0.35)\\) is farther from \\(\\frac{1}{2}\\) than Class A \\((0.44)\\).",
        "remediation": "The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A menu has \\(4\\) starters and \\(5\\) mains. A learner counts the meals, one starter with one main. Which step is first wrong? Step 1: Each starter goes with every main Step 2: \\(4 + 5 = 9\\) Step 3: There are \\(9\\) meals",
    "options": [
      {
        "text": "Step 2: \\(4 + 5 = 9\\)",
        "correct": true,
        "feedback": "Correct. Step 1 says each starter goes with every main, so the meals are \\(4 × 5 = 20\\), but Step 2 adds the starters and the mains; Step 2 is the first wrong step."
      },
      {
        "text": "Step 3: There are \\(9\\) meals",
        "correct": false,
        "feedback": "Chose Step 3: There are \\(9\\) meals. Blamed the last line, but it only repeats the answer of Step 2; the fault is already in Step 2, which adds instead of multiplying.",
        "misconceptionId": "G7-STEP:d23-B"
      },
      {
        "text": "No step is wrong: There are \\(9\\) meals",
        "correct": false,
        "feedback": "Chose No step is wrong: There are \\(9\\) meals. Checked that \\(4 + 5 = 9\\) adds correctly, but Step 1 pairs every starter with every main, which needs \\(4 × 5 = 20\\) meals, so Step 2 is wrong.",
        "misconceptionId": "G7-STEP:d23-C"
      },
      {
        "text": "Step 1: Each starter goes with every main",
        "correct": false,
        "feedback": "Chose Step 1: Each starter goes with every main. Thought each starter should go with only one main; each starter does go with every main, so Step 1 is right and the slip is in Step 2.",
        "misconceptionId": "G7-STEP:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers checking a counting working step by step; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d23-B",
        "description": "Chose Step 3: There are \\(9\\) meals",
        "rootCause": "Error Location Misidentified — Blamed the last line, but it only repeats the answer of Step 2; the fault is already in Step 2, which adds instead of multiplying.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d23-C",
        "description": "Chose No step is wrong: There are \\(9\\) meals",
        "rootCause": "Error Location Misidentified — Checked that \\(4 + 5 = 9\\) adds correctly, but Step 1 pairs every starter with every main, which needs \\(4 × 5 = 20\\) meals, so Step 2 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d23-D",
        "description": "Chose Step 1: Each starter goes with every main",
        "rootCause": "Error Location Misidentified — Thought each starter should go with only one main; each starter does go with every main, so Step 1 is right and the slip is in Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "The table shows the sums of two \\(5\\)-sided spinners. Find the percentage chance that the sum is not at least \\(8\\). Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\); \\(1\\) — \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\); \\(2\\) — \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\); \\(3\\) — \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\); \\(4\\) — \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\); \\(5\\) — \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\) Event: result is at least \\(8\\)",
    "options": [
      {
        "text": "\\(24\\%\\)",
        "correct": false,
        "feedback": "Chose \\(24\\%\\). Found the chance of a sum of at least \\(8\\) (\\(6\\) of the \\(25\\) cells); the question asks for not at least \\(8\\), so \\(100\\% − 24\\% = 76\\%\\).",
        "misconceptionId": "G7-WRONGQ:d24-A"
      },
      {
        "text": "\\(76\\%\\)",
        "correct": true,
        "feedback": "Correct. The sums of at least \\(8\\) are \\(8\\), \\(8\\), \\(9\\), \\(8\\), \\(9\\), \\(10\\), which is \\(6\\) of the \\(25\\) cells, \\(24\\%\\), so the chance of not at least \\(8\\) is \\(100\\% − 24\\% = 76\\%\\)."
      },
      {
        "text": "\\(94\\%\\)",
        "correct": false,
        "feedback": "Chose \\(94\\%\\). Read the \\(6\\) cells as \\(6\\%\\) and took the rest; \\(6\\) cells out of \\(25\\) is \\(24\\%\\), so the chance of not at least \\(8\\) is \\(76\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:d24-C"
      },
      {
        "text": "\\(40\\%\\)",
        "correct": false,
        "feedback": "Chose \\(40\\%\\). Took the grid as \\(10\\) cells \\((5 + 5)\\) and found \\(4\\) of \\(10\\); the grid has \\(5 × 5 = 25\\) cells, \\(19\\) of them are not at least \\(8\\), and \\(\\frac{19}{25} = 76\\%\\).",
        "misconceptionId": "G7-TWOWAY:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers the percentage chance of an event not happening on a grid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d24-A",
        "description": "Chose \\(24\\%\\)",
        "rootCause": "Wrong Value Reported — Found the chance of a sum of at least \\(8\\) (\\(6\\) of the \\(25\\) cells); the question asks for not at least \\(8\\), so \\(100\\% − 24\\% = 76\\%\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d24-C",
        "description": "Chose \\(94\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Read the \\(6\\) cells as \\(6\\%\\) and took the rest; \\(6\\) cells out of \\(25\\) is \\(24\\%\\), so the chance of not at least \\(8\\) is \\(76\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-TWOWAY:d24-D",
        "description": "Chose \\(40\\%\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took the grid as \\(10\\) cells \\((5 + 5)\\) and found \\(4\\) of \\(10\\); the grid has \\(5 × 5 = 25\\) cells, \\(19\\) of them are not at least \\(8\\), and \\(\\frac{19}{25} = 76\\%\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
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
    "question": "The spinner is spun once. Which statement is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 312\" width=\"298\" height=\"312\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 12 equal sectors, with sectors for red, yellow and green, drawn clockwise from the top in that order; angles: red 150°, yellow 120°, green 90°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 12 equal sectors, with sectors for red, yellow and green, drawn clockwise from the top in that order; angles: red 150°, yellow 120°, green 90°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"298\" height=\"312\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch0ce8c8e0-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch0ce8c8e0-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"148.62\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"148.62\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">12 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 141.15 174 L 141.15 64 A 110 110 0 0 1 196.15 269.26 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"yellow\" d=\"M 141.15 174 L 196.15 269.26 A 110 110 0 0 1 31.15 174 Z\" fill=\"url(#ch0ce8c8e0-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 141.15 174 L 31.15 174 A 110 110 0 0 1 141.15 64 Z\" fill=\"url(#ch0ce8c8e0-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"257.06\" y=\"146.94\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"207.03\" y=\"160.85\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">150°</text>\n<text class=\"cat-label\" x=\"81.15\" y=\"291.92\" font-size=\"13\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<text class=\"angle\" x=\"107.05\" y=\"237.56\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">120°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"85.15\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"92.93\" y=\"130.28\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n</svg></div>",
    "options": [
      {
        "text": "Equally likely: each colour is \\(\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose Equally likely: each colour is \\(\\frac{1}{12}\\). Gave each colour the probability of one sector, \\(\\frac{1}{12}\\); the colours cover \\(5\\), \\(4\\) and \\(3\\) sectors, so they are not equally likely.",
        "misconceptionId": "G7-PROBTOTAL:r1-A"
      },
      {
        "text": "Not equally likely: red \\(\\frac{5}{12}\\), yellow \\(\\frac{1}{3}\\)",
        "correct": true,
        "feedback": "Correct. Each sector is \\(360 ÷ 12 = 30\\)°, so red (\\(150\\)°) covers \\(5\\) sectors and yellow (\\(120\\)°) covers \\(4\\); red is \\(\\frac{5}{12}\\) and yellow is \\(\\frac{4}{12} = \\frac{1}{3}\\), so the colours are not equally likely."
      },
      {
        "text": "Not equally likely: red \\(\\frac{7}{12}\\), yellow \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose Not equally likely: red \\(\\frac{7}{12}\\), yellow \\(\\frac{2}{3}\\). Gave the probabilities of not red and not yellow (\\(7\\) of \\(12\\) and \\(8\\) of \\(12\\)); red covers \\(5\\) sectors, \\(\\frac{5}{12}\\), and yellow covers \\(4\\), \\(\\frac{1}{3}\\).",
        "misconceptionId": "G7-EQUALLIKELY:r1-C"
      },
      {
        "text": "Not equally likely: red \\(\\frac{1}{3}\\), yellow \\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose Not equally likely: red \\(\\frac{1}{3}\\), yellow \\(\\frac{5}{12}\\). Swapped the two probabilities; red covers \\(5\\) sectors, \\(\\frac{5}{12}\\), and yellow covers \\(4\\) sectors, \\(\\frac{4}{12} = \\frac{1}{3}\\).",
        "misconceptionId": "G7-SWAP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether the colours of a spinner are equally likely.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:r1-A",
        "description": "Chose Equally likely: each colour is \\(\\frac{1}{12}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave each colour the probability of one sector, \\(\\frac{1}{12}\\); the colours cover \\(5\\), \\(4\\) and \\(3\\) sectors, so they are not equally likely.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-EQUALLIKELY:r1-C",
        "description": "Chose Not equally likely: red \\(\\frac{7}{12}\\), yellow \\(\\frac{2}{3}\\)",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Gave the probabilities of not red and not yellow (\\(7\\) of \\(12\\) and \\(8\\) of \\(12\\)); red covers \\(5\\) sectors, \\(\\frac{5}{12}\\), and yellow covers \\(4\\), \\(\\frac{1}{3}\\).",
        "remediation": "Colours or numbers are equally likely only if they cover the same number of equal sections. Count the sections or items for each."
      },
      {
        "misconceptionId": "G7-SWAP:r1-D",
        "description": "Chose Not equally likely: red \\(\\frac{1}{3}\\), yellow \\(\\frac{5}{12}\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two probabilities; red covers \\(5\\) sectors, \\(\\frac{5}{12}\\), and yellow covers \\(4\\) sectors, \\(\\frac{4}{12} = \\frac{1}{3}\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Sunita spins two \\(5\\)-sector spinners. Which event is more likely, or are they equally likely? Each answer gives a number of outcomes. Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Event A: sum is \\(5\\) Event B: sum is at least \\(8\\)",
    "options": [
      {
        "text": "Event A: \\(4\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose Event A: \\(4\\) out of \\(25\\). Counted the \\(4\\) outcomes of the sum \\(5\\) correctly but thought one exact sum must beat a range of sums; the range has more outcomes.",
        "misconceptionId": "G7-AVGTYPE:r2-A"
      },
      {
        "text": "Event B: \\(5\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose Event B: \\(5\\) out of \\(25\\). Left out the sum \\(10\\) (\\(5\\) and \\(5\\)), which is also at least \\(8\\); the range has one more outcome than that.",
        "misconceptionId": "G7-AVGTYPE:r2-B"
      },
      {
        "text": "Event B: \\(10\\) out of \\(25\\)",
        "correct": false,
        "feedback": "Chose Event B: \\(10\\) out of \\(25\\). Started the range at \\(7\\) and so counted the sum \\(7\\) (\\(2\\) and \\(5\\), \\(3\\) and \\(4\\), \\(4\\) and \\(3\\), \\(5\\) and \\(2\\)); the sum \\(7\\) is below \\(8\\) and is not in the event.",
        "misconceptionId": "G7-AVGTYPE:r2-C"
      },
      {
        "text": "Event B: \\(6\\) out of \\(25\\)",
        "correct": true,
        "feedback": "Correct. The sum \\(5\\) has \\(4\\) outcomes (\\(1\\) and \\(4\\), \\(2\\) and \\(3\\), \\(3\\) and \\(2\\), \\(4\\) and \\(1\\)), and the sums \\(8\\), \\(9\\) and \\(10\\) have \\(3\\), \\(2\\) and \\(1\\) outcomes, which is \\(6\\) outcomes, so Event B is more likely."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the chances of two events on one grid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:r2-A",
        "description": "Chose Event A: \\(4\\) out of \\(25\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Counted the \\(4\\) outcomes of the sum \\(5\\) correctly but thought one exact sum must beat a range of sums; the range has more outcomes.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r2-B",
        "description": "Chose Event B: \\(5\\) out of \\(25\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Left out the sum \\(10\\) (\\(5\\) and \\(5\\)), which is also at least \\(8\\); the range has one more outcome than that.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r2-C",
        "description": "Chose Event B: \\(10\\) out of \\(25\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Started the range at \\(7\\) and so counted the sum \\(7\\) (\\(2\\) and \\(5\\), \\(3\\) and \\(4\\), \\(4\\) and \\(3\\), \\(5\\) and \\(2\\)); the sum \\(7\\) is below \\(8\\) and is not in the event.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "Two spinners are spun, one numbered \\(1\\) to \\(3\\) and one numbered \\(1\\) to \\(5\\). Find the probability that at least one number is a multiple of \\(3\\). Spinner A: \\(1\\), \\(2\\), \\(3\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Event: at least one is a multiple of \\(3\\)",
    "options": [
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Counted only the pairs where exactly one number is a multiple of \\(3\\) (\\(1 × 4 + 2 × 1 = 6\\) of the \\(15\\) pairs); the pair where both are multiples of \\(3\\) counts as well, so the answer is \\(\\frac{7}{15}\\).",
        "misconceptionId": "G7-OVERLAP:r3-A"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Gave the chance for Spinner A alone (\\(1\\) of its \\(3\\) numbers); Spinner B can show a multiple of \\(3\\) as well, so the answer is \\(\\frac{7}{15}\\).",
        "misconceptionId": "G7-ONESTAGE:r3-B"
      },
      {
        "text": "\\(\\frac{7}{15}\\)",
        "correct": true,
        "feedback": "Correct. A number is not a multiple of \\(3\\) for \\(2\\) of the \\(3\\) values on Spinner A and \\(4\\) of the \\(5\\) on Spinner B, so neither is a multiple of \\(3\\) in \\(2 × 4 = 8\\) of the \\(3 × 5 = 15\\) pairs, and at least one is in \\(15 − 8 = 7\\) of the \\(15\\) pairs, \\(\\frac{7}{15}\\)."
      },
      {
        "text": "\\(\\frac{8}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{15}\\). Found the probability that neither number is a multiple of \\(3\\) (\\(8\\) of the \\(15\\) pairs) and stopped; at least one is the rest, \\(1 − \\frac{8}{15} = \\frac{7}{15}\\).",
        "misconceptionId": "G7-COMPLEMENT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for at least one in two stages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r3-A",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the pairs where exactly one number is a multiple of \\(3\\) (\\(1 × 4 + 2 × 1 = 6\\) of the \\(15\\) pairs); the pair where both are multiples of \\(3\\) counts as well, so the answer is \\(\\frac{7}{15}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ONESTAGE:r3-B",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Only One Stage Counted (Combined Events) — Gave the chance for Spinner A alone (\\(1\\) of its \\(3\\) numbers); Spinner B can show a multiple of \\(3\\) as well, so the answer is \\(\\frac{7}{15}\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:r3-D",
        "description": "Chose \\(\\frac{8}{15}\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the probability that neither number is a multiple of \\(3\\) (\\(8\\) of the \\(15\\) pairs) and stopped; at least one is the rest, \\(1 − \\frac{8}{15} = \\frac{7}{15}\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "Two teams spin the spinner. Which team has the relative frequency of green nearer the theoretical probability? List: blue, green, blue, red, blue Event: green<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 267 360\" width=\"267\" height=\"360\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Results of two teams”, showing spins for red, blue and green, with two bars for each: Team A and Team B; one square is 2 spins and the axis is numbered every 2 from 0 to 24; Team A: red 14, blue 14, green 12; Team B: red 20, blue 22, green 8.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Results of two teams”, showing spins for red, blue and green, with two bars for each: Team A and Team B; one square is 2 spins and the axis is numbered every 2 from 0 to 24; Team A: red 14, blue 14, green 12; Team B: red 20, blue 22, green 8.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"267\" height=\"360\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch4beb1daa-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"133.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of two teams</text>\n<rect class=\"swatch\" data-series=\"Team A\" x=\"59.8\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"79.8\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Team A\" fill=\"#1f2937\">Team A</text>\n<rect class=\"swatch\" data-series=\"Team B\" x=\"142.44\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch4beb1daa-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"162.44\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Team B\" fill=\"#1f2937\">Team B</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"252.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"252.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"252.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"252.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"252.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"252.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"252.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"252.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"252.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"252.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"252.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"252.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"252.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">spins</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"344\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"344\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"344\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<rect class=\"bar\" data-cat=\"red\" data-series=\"Team A\" x=\"48.88\" y=\"188\" width=\"24\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"red\" data-series=\"Team B\" x=\"72.88\" y=\"128\" width=\"24\" height=\"200\" fill=\"url(#ch4beb1daa-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" data-series=\"Team A\" x=\"120.88\" y=\"188\" width=\"24\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" data-series=\"Team B\" x=\"144.88\" y=\"108\" width=\"24\" height=\"220\" fill=\"url(#ch4beb1daa-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"green\" data-series=\"Team A\" x=\"192.88\" y=\"208\" width=\"24\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"green\" data-series=\"Team B\" x=\"216.88\" y=\"248\" width=\"24\" height=\"80\" fill=\"url(#ch4beb1daa-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"328\" x2=\"252.88\" y2=\"328\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"328\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Team B: \\(0.16\\)",
        "correct": true,
        "feedback": "Correct. The theoretical probability of green is \\(\\frac{1}{5} = 0.20\\). Team A: \\(12 ÷ 40 = 0.30\\), which is \\(0.10\\) away; Team B: \\(8 ÷ 50 = 0.16\\), which is \\(0.04\\) away. Team B is nearer."
      },
      {
        "text": "Team B: \\(0.20\\)",
        "correct": false,
        "feedback": "Chose Team B: \\(0.20\\). Gave the theoretical probability of green \\((\\frac{1}{5} = 0.20)\\) as the team's result; Team B got \\(8\\) greens in \\(50\\) spins, so its relative frequency is \\(8 ÷ 50 = 0.16\\).",
        "misconceptionId": "G7-EXPPROB:r4-B"
      },
      {
        "text": "Team A: \\(0.12\\)",
        "correct": false,
        "feedback": "Chose Team A: \\(0.12\\). Divided Team A's \\(12\\) greens by \\(100\\) and not by its \\(40\\) spins; the relative frequency of green is \\(12 ÷ 40 = 0.30\\) for Team A and \\(8 ÷ 50 = 0.16\\) for Team B, which is nearer \\(0.20\\).",
        "misconceptionId": "G7-EXPPROB:r4-C"
      },
      {
        "text": "Team B: \\(0.04\\)",
        "correct": false,
        "feedback": "Chose Team B: \\(0.04\\). Gave how far Team B is from the theoretical \\(0.20\\) \\((0.20 − 0.16 = 0.04)\\) and not its relative frequency; Team B's relative frequency of green is \\(8 ÷ 50 = 0.16\\).",
        "misconceptionId": "G7-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing an experiment with the theoretical probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:r4-B",
        "description": "Chose Team B: \\(0.20\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Gave the theoretical probability of green \\((\\frac{1}{5} = 0.20)\\) as the team's result; Team B got \\(8\\) greens in \\(50\\) spins, so its relative frequency is \\(8 ÷ 50 = 0.16\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:r4-C",
        "description": "Chose Team A: \\(0.12\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Divided Team A's \\(12\\) greens by \\(100\\) and not by its \\(40\\) spins; the relative frequency of green is \\(12 ÷ 40 = 0.30\\) for Team A and \\(8 ÷ 50 = 0.16\\) for Team B, which is nearer \\(0.20\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-OTHER:r4-D",
        "description": "Chose Team B: \\(0.04\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave how far Team B is from the theoretical \\(0.20\\) \\((0.20 − 0.16 = 0.04)\\) and not its relative frequency; Team B's relative frequency of green is \\(8 ÷ 50 = 0.16\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "A kit has \\(3\\) shirts and \\(6\\) caps. A learner counts the outfits, one shirt with one cap. Which step is first wrong? Step 1: Each shirt goes with every cap Step 2: \\(3 + 6 = 9\\) Step 3: There are \\(9\\) outfits",
    "options": [
      {
        "text": "Step 3: There are \\(9\\) outfits",
        "correct": false,
        "feedback": "Chose Step 3: There are \\(9\\) outfits. Thought the answer should be doubled because an outfit has two items; the last line only repeats Step 2, whose total is where the fault lies.",
        "misconceptionId": "G7-STEP:r5-A"
      },
      {
        "text": "Step 2: \\(3 + 6 = 9\\)",
        "correct": true,
        "feedback": "Correct. Step 1 says each shirt goes with every cap, so the outfits are \\(3 × 6 = 18\\), but Step 2 adds the shirts and the caps; Step 2 is the first wrong step."
      },
      {
        "text": "No step is wrong: There are \\(9\\) outfits",
        "correct": false,
        "feedback": "Chose No step is wrong: There are \\(9\\) outfits. Judged \\(9\\) to be sensible because it is bigger than \\(3\\) and bigger than \\(6\\); every shirt goes with every cap, so there are \\(3 × 6 = 18\\) outfits.",
        "misconceptionId": "G7-ONESTAGE:r5-C"
      },
      {
        "text": "Step 1: Each shirt goes with every cap",
        "correct": false,
        "feedback": "Chose Step 1: Each shirt goes with every cap. Thought the shirts and caps should be written out one by one first; pairing each shirt with every cap is what the question needs, so Step 1 is right.",
        "misconceptionId": "G7-STEP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a counting working step by step.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r5-A",
        "description": "Chose Step 3: There are \\(9\\) outfits",
        "rootCause": "Error Location Misidentified — Thought the answer should be doubled because an outfit has two items; the last line only repeats Step 2, whose total is where the fault lies.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ONESTAGE:r5-C",
        "description": "Chose No step is wrong: There are \\(9\\) outfits",
        "rootCause": "Only One Stage Counted (Combined Events) — Judged \\(9\\) to be sensible because it is bigger than \\(3\\) and bigger than \\(6\\); every shirt goes with every cap, so there are \\(3 × 6 = 18\\) outfits.",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      },
      {
        "misconceptionId": "G7-STEP:r5-D",
        "description": "Chose Step 1: Each shirt goes with every cap",
        "rootCause": "Error Location Misidentified — Thought the shirts and caps should be written out one by one first; pairing each shirt with every cap is what the question needs, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "The table shows the products of two \\(5\\)-sided spinners. Find the percentage chance that the product is not at least \\(12\\). Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\); \\(1\\) — \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\); \\(2\\) — \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(10\\); \\(3\\) — \\(3\\), \\(6\\), \\(9\\), \\(12\\), \\(15\\); \\(4\\) — \\(4\\), \\(8\\), \\(12\\), \\(16\\), \\(20\\); \\(5\\) — \\(5\\), \\(10\\), \\(15\\), \\(20\\), \\(25\\) Event: result is at least \\(12\\)",
    "options": [
      {
        "text": "\\(68\\%\\)",
        "correct": true,
        "feedback": "Correct. The products of at least \\(12\\) are \\(12\\), \\(15\\), \\(12\\), \\(16\\), \\(20\\), \\(15\\), \\(20\\) and \\(25\\), which is \\(8\\) of the \\(25\\) cells, \\(32\\%\\), so the chance of not at least \\(12\\) is \\(100\\% − 32\\% = 68\\%\\)."
      },
      {
        "text": "\\(76\\%\\)",
        "correct": false,
        "feedback": "Chose \\(76\\%\\). Counted only the products above \\(12\\) (\\(6\\) cells) and left out the two cells showing \\(12\\); at least \\(12\\) includes \\(12\\), so \\(8\\) cells make \\(32\\%\\) and the chance of not is \\(68\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:r6-B"
      },
      {
        "text": "\\(32\\%\\)",
        "correct": false,
        "feedback": "Chose \\(32\\%\\). Found the chance that the product is at least \\(12\\) (\\(8\\) of the \\(25\\) cells); the question asks for not at least \\(12\\), so \\(100\\% − 32\\% = 68\\%\\).",
        "misconceptionId": "G7-WRONGQ:r6-C"
      },
      {
        "text": "\\(72\\%\\)",
        "correct": false,
        "feedback": "Chose \\(72\\%\\). Left out the corner cell of \\(25\\) when counting the products of at least \\(12\\) (\\(7\\) cells, \\(28\\%\\)); the \\(8\\) cells make \\(32\\%\\), so the chance of not is \\(68\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the percentage chance of an event not happening on a grid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:r6-B",
        "description": "Chose \\(76\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Counted only the products above \\(12\\) (\\(6\\) cells) and left out the two cells showing \\(12\\); at least \\(12\\) includes \\(12\\), so \\(8\\) cells make \\(32\\%\\) and the chance of not is \\(68\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-WRONGQ:r6-C",
        "description": "Chose \\(32\\%\\)",
        "rootCause": "Wrong Value Reported — Found the chance that the product is at least \\(12\\) (\\(8\\) of the \\(25\\) cells); the question asks for not at least \\(12\\), so \\(100\\% − 32\\% = 68\\%\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:r6-D",
        "description": "Chose \\(72\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Left out the corner cell of \\(25\\) when counting the products of at least \\(12\\) (\\(7\\) cells, \\(28\\%\\)); the \\(8\\) cells make \\(32\\%\\), so the chance of not is \\(68\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "The chance that a pen drawn from a case is green is \\(0.6\\). Write this probability as a fraction in lowest terms.",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Wrote \\(0.6\\) as \\(\\frac{6}{9}\\) by using \\(9\\) as the bottom; \\(0.6\\) is \\(6\\) tenths, \\(\\frac{6}{10}\\), which is \\(\\frac{3}{5}\\) in lowest terms.",
        "misconceptionId": "G7-PROBFORM:r7-A"
      },
      {
        "text": "\\(\\frac{3}{50}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{50}\\). Read \\(0.6\\) as \\(6\\) hundredths, \\(\\frac{6}{100}\\); \\(0.6\\) is \\(6\\) tenths, \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "misconceptionId": "G7-PROBFORM:r7-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Found \\(1 − 0.6\\), the part that is left over; the fraction for \\(0.6\\) itself is \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "misconceptionId": "G7-REMAINDER:r7-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.6 = \\frac{6}{10}\\), and dividing the top and the bottom by \\(2\\) gives \\(\\frac{3}{5}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a decimal probability as a fraction in lowest terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBFORM:r7-A",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Wrote \\(0.6\\) as \\(\\frac{6}{9}\\) by using \\(9\\) as the bottom; \\(0.6\\) is \\(6\\) tenths, \\(\\frac{6}{10}\\), which is \\(\\frac{3}{5}\\) in lowest terms.",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      },
      {
        "misconceptionId": "G7-PROBFORM:r7-B",
        "description": "Chose \\(\\frac{3}{50}\\)",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Read \\(0.6\\) as \\(6\\) hundredths, \\(\\frac{6}{100}\\); \\(0.6\\) is \\(6\\) tenths, \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      },
      {
        "misconceptionId": "G7-REMAINDER:r7-C",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Found \\(1 − 0.6\\), the part that is left over; the fraction for \\(0.6\\) itself is \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "Dev finds the probability that two spinners, each numbered \\(1\\) to \\(5\\), sum to \\(6\\). Which step is the first wrong step? Step 1: \\(5 × 5 = 25\\) Step 2: The sum \\(6\\) is \\(1 + 5\\), \\(5 + 1\\), \\(2 + 4\\), \\(4 + 2\\) or \\(3 + 3\\), so \\(5\\) outcomes Step 3: \\(5 ÷ 25 = \\frac{1}{5}\\)",
    "options": [
      {
        "text": "Step 1: \\(5 × 5 = 25\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(5 × 5 = 25\\). Thought two spinners of \\(5\\) sectors gave \\(5 + 5 = 10\\) outcomes; they give \\(5 × 5 = 25\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r8-A"
      },
      {
        "text": "Step 3: \\(5 ÷ 25 = \\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(5 ÷ 25 = \\frac{1}{5}\\). Thought \\(\\frac{5}{25}\\) was not finished; it reduces to \\(\\frac{1}{5}\\), and the division shown is true, so Step 3 is right.",
        "misconceptionId": "G7-STEP:r8-B"
      },
      {
        "text": "No step is wrong: \\(5 ÷ 25 = \\frac{1}{5}\\)",
        "correct": true,
        "feedback": "Correct. Two spinners give \\(25\\) outcomes, the sum \\(6\\) falls five ways (two pairs in both orders and \\(3\\) and \\(3\\)), and \\(5 ÷ 25 = \\frac{1}{5}\\), so no step is wrong."
      },
      {
        "text": "Step 2: The sum \\(6\\) is \\(1 + 5\\), \\(5 + 1\\), \\(2 + 4\\), \\(4 + 2\\) or \\(3 + 3\\), so \\(5\\) outcomes",
        "correct": false,
        "feedback": "Chose Step 2: The sum \\(6\\) is \\(1 + 5\\), \\(5 + 1\\), \\(2 + 4\\), \\(4 + 2\\) or \\(3 + 3\\), so \\(5\\) outcomes. Thought \\(3\\) and \\(3\\) should be counted twice; a pair of equal numbers falls only one way, so \\(5\\) outcomes is right.",
        "misconceptionId": "G7-LINEREAD:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a grid working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r8-A",
        "description": "Chose Step 1: \\(5 × 5 = 25\\)",
        "rootCause": "Error Location Misidentified — Thought two spinners of \\(5\\) sectors gave \\(5 + 5 = 10\\) outcomes; they give \\(5 × 5 = 25\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r8-B",
        "description": "Chose Step 3: \\(5 ÷ 25 = \\frac{1}{5}\\)",
        "rootCause": "Error Location Misidentified — Thought \\(\\frac{5}{25}\\) was not finished; it reduces to \\(\\frac{1}{5}\\), and the division shown is true, so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-LINEREAD:r8-D",
        "description": "Chose Step 2: The sum \\(6\\) is \\(1 + 5\\), \\(5 + 1\\), \\(2 + 4\\), \\(4 + 2\\) or \\(3 + 3\\), so \\(5\\) outcomes",
        "rootCause": "Line Graph Point or Change Misread — Thought \\(3\\) and \\(3\\) should be counted twice; a pair of equal numbers falls only one way, so \\(5\\) outcomes is right.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A quiz wheel is shown. Find the probability that the pointer does not stop on white. Event: white<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 311 309\" width=\"311\" height=\"309\" role=\"img\" aria-label=\"A pie chart titled “Quiz wheel” of 18 equal sectors, with sectors for pink, white, orange and green, drawn clockwise from the top in that order; angles: pink 60°, white 100°, orange 120°, green 80°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Quiz wheel” of 18 equal sectors, with sectors for pink, white, orange and green, drawn clockwise from the top in that order; angles: pink 60°, white 100°, orange 120°, green 80°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"311\" height=\"309\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch9709cf6a-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch9709cf6a-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"155.28\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Quiz wheel</text>\n<text class=\"of\" x=\"155.28\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">18 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"pink\" d=\"M 141.49 182.97 L 141.49 72.97 A 110 110 0 0 1 236.76 127.97 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"white\" d=\"M 141.49 182.97 L 236.76 127.97 A 110 110 0 0 1 179.12 286.34 Z\" fill=\"url(#ch9709cf6a-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"orange\" d=\"M 141.49 182.97 L 179.12 286.34 A 110 110 0 0 1 33.17 163.87 Z\" fill=\"url(#ch9709cf6a-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 141.49 182.97 L 33.17 163.87 A 110 110 0 0 1 141.49 72.97 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"201.49\" y=\"75.05\" font-size=\"13\" text-anchor=\"start\" data-cat=\"pink\" fill=\"#1f2937\">pink</text>\n<text class=\"angle\" x=\"175.59\" y=\"128.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"pink\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n<text class=\"cat-label\" x=\"254.26\" y=\"238.02\" font-size=\"13\" text-anchor=\"start\" data-cat=\"white\" fill=\"#1f2937\">white</text>\n<text class=\"angle\" x=\"205.58\" y=\"210.8\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"white\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">100°</text>\n<text class=\"cat-label\" x=\"64.36\" y=\"288.9\" font-size=\"13\" text-anchor=\"end\" data-cat=\"orange\" fill=\"#1f2937\">orange</text>\n<text class=\"angle\" x=\"97.66\" y=\"239.72\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"orange\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">120°</text>\n<text class=\"cat-label\" x=\"64.36\" y=\"87.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"97.66\" y=\"135.23\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">80°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{5}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{18}\\). Found the probability of white itself (\\(5\\) of the \\(18\\) sectors); not white is the other \\(18 − 5 = 13\\) sectors, so \\(\\frac{13}{18}\\).",
        "misconceptionId": "G7-OTHER:r9-A"
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Counted colours, not sectors: \\(3\\) of the \\(4\\) colours are not white. The sectors are equal, so count them: \\(13\\) of the \\(18\\).",
        "misconceptionId": "G7-PROBTOTAL:r9-B"
      },
      {
        "text": "\\(\\frac{13}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{20}\\). Put the \\(13\\) not-white sectors over \\(20\\), the degrees in one sector; the total is the \\(18\\) sectors, so it is \\(\\frac{13}{18}\\).",
        "misconceptionId": "G7-PROBTOTAL:r9-C"
      },
      {
        "text": "\\(\\frac{13}{18}\\)",
        "correct": true,
        "feedback": "Correct. Each of the \\(18\\) equal sectors is \\(360 ÷ 18 = 20\\)°, so white's \\(100\\)° is \\(100 ÷ 20 = 5\\) sectors and not white is \\(18 − 5 = 13\\) sectors, \\(\\frac{13}{18}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of not an event on a spinner.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r9-A",
        "description": "Chose \\(\\frac{5}{18}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found the probability of white itself (\\(5\\) of the \\(18\\) sectors); not white is the other \\(18 − 5 = 13\\) sectors, so \\(\\frac{13}{18}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r9-B",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted colours, not sectors: \\(3\\) of the \\(4\\) colours are not white.",
        "remediation": "The sectors are equal, so count them: \\(13\\) of the \\(18\\)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r9-C",
        "description": "Chose \\(\\frac{13}{20}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(13\\) not-white sectors over \\(20\\), the degrees in one sector; the total is the \\(18\\) sectors, so it is \\(\\frac{13}{18}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "The spinner is spun \\(180\\) times. How many times is green expected? Event: green<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 286 321\" width=\"286\" height=\"321\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 9 equal sectors, with sectors for blue, red and green, drawn clockwise from the top in that order; angles: blue 120°, red 160°, green 80°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 9 equal sectors, with sectors for blue, red and green, drawn clockwise from the top in that order; angles: blue 120°, red 160°, green 80°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"286\" height=\"321\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chfe6166a4-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chfe6166a4-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"142.8\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"142.8\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">9 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 133.43 174 L 133.43 64 A 110 110 0 0 1 228.7 229 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"red\" d=\"M 133.43 174 L 228.7 229 A 110 110 0 0 1 25.11 154.9 Z\" fill=\"url(#chfe6166a4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 133.43 174 L 25.11 154.9 A 110 110 0 0 1 133.43 64 Z\" fill=\"url(#chfe6166a4-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"237.36\" y=\"110\" font-size=\"13\" text-anchor=\"start\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"192.5\" y=\"144.4\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">120°</text>\n<text class=\"cat-label\" x=\"92.39\" y=\"300.76\" font-size=\"13\" text-anchor=\"end\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"110.11\" y=\"242.59\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">160°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"78.07\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"89.6\" y=\"126.26\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">80°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(140\\) times",
        "correct": false,
        "feedback": "Chose \\(140\\) times. Used the sectors that are not green \\((\\frac{7}{9} × 180 = 140)\\); green is \\(80\\)° of \\(40\\)° sectors, which is \\(2\\) of the \\(9\\) sectors, so \\(\\frac{2}{9} × 180 = 40\\).",
        "misconceptionId": "G7-PROBTOTAL:r10-A"
      },
      {
        "text": "\\(144\\) times",
        "correct": false,
        "feedback": "Chose \\(144\\) times. Read \\(80\\)° as \\(80\\%\\) \\((0.8 × 180 = 144)\\); a sector is \\(40\\)°, so green is \\(80 ÷ 40 = 2\\) of the \\(9\\) sectors and \\(\\frac{2}{9} × 180 = 40\\).",
        "misconceptionId": "G7-WRONGOP:r10-B"
      },
      {
        "text": "\\(40\\) times",
        "correct": true,
        "feedback": "Correct. Each sector is \\(40\\)°, so green at \\(80\\)° is \\(2\\) of the \\(9\\) sectors; the probability of green is \\(\\frac{2}{9}\\) and the expected count is \\(\\frac{2}{9} × 180 = 40\\) times."
      },
      {
        "text": "\\(45\\) times",
        "correct": false,
        "feedback": "Chose \\(45\\) times. Took the spinner as \\(8\\) sectors \\((\\frac{2}{8} × 180 = 45)\\); it has \\(9\\) equal sectors of \\(40\\)°, so green is \\(2\\) of the \\(9\\) and the expected count is \\(\\frac{2}{9} × 180 = 40\\).",
        "misconceptionId": "G7-MULTIPLES:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an expected count from a spinner.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:r10-A",
        "description": "Chose \\(140\\) times",
        "rootCause": "Probability Not Put Over All the Outcomes — Used the sectors that are not green \\((\\frac{7}{9} × 180 = 140)\\); green is \\(80\\)° of \\(40\\)° sectors, which is \\(2\\) of the \\(9\\) sectors, so \\(\\frac{2}{9} × 180 = 40\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-WRONGOP:r10-B",
        "description": "Chose \\(144\\) times",
        "rootCause": "Wrong Operation Substituted — Read \\(80\\)° as \\(80\\%\\) \\((0.8 × 180 = 144)\\); a sector is \\(40\\)°, so green is \\(80 ÷ 40 = 2\\) of the \\(9\\) sectors and \\(\\frac{2}{9} × 180 = 40\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-MULTIPLES:r10-D",
        "description": "Chose \\(45\\) times",
        "rootCause": "Multiple Missed When Counting in a Table — Took the spinner as \\(8\\) sectors \\((\\frac{2}{8} × 180 = 45)\\); it has \\(9\\) equal sectors of \\(40\\)°, so green is \\(2\\) of the \\(9\\) and the expected count is \\(\\frac{2}{9} × 180 = 40\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "Asif's list of a coin and a \\(4\\)-section spinner has \\(8\\) entries. Which outcome is written twice? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Listed: H1, H2, H3, H4, T1, T3, T4, T3",
    "options": [
      {
        "text": "No outcome is listed twice",
        "correct": false,
        "feedback": "Chose No outcome is listed twice. Counted \\(8\\) entries, the right length, and took the list to be right; a list of the right length can still repeat one outcome, and T3 is written as the 6th and the 8th entry.",
        "misconceptionId": "G7-COUNT:r11-A"
      },
      {
        "text": "T3 is listed twice",
        "correct": true,
        "feedback": "Correct. T3 is the 6th entry and the 8th entry, so it is written twice; the repeat takes the place of T2, which is missing."
      },
      {
        "text": "T2 is listed twice",
        "correct": false,
        "feedback": "Chose T2 is listed twice. T2 is not in the list at all; it is the outcome left out, and the repeat is T3.",
        "misconceptionId": "G7-INCOMPLETE:r11-C"
      },
      {
        "text": "H3 is listed twice",
        "correct": false,
        "feedback": "Chose H3 is listed twice. Saw the \\(3\\) in the head row and the \\(3\\) in the tail row and linked them; H3 is written once, and the outcome written twice is T3.",
        "misconceptionId": "G7-TWOWAY:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a repeated outcome in a list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r11-A",
        "description": "Chose No outcome is listed twice",
        "rootCause": "Counting Off-By-One — Counted \\(8\\) entries, the right length, and took the list to be right; a list of the right length can still repeat one outcome, and T3 is written as the 6th and the 8th entry.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r11-C",
        "description": "Chose T2 is listed twice",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — T2 is not in the list at all; it is the outcome left out, and the repeat is T3.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TWOWAY:r11-D",
        "description": "Chose H3 is listed twice",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Saw the \\(3\\) in the head row and the \\(3\\) in the tail row and linked them; H3 is written once, and the outcome written twice is T3.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "The table shows the sums of a \\(3\\)-sided and a \\(6\\)-sided spinner. In \\(72\\) plays, how many plays are expected to give a sum of \\(5\\)? Table: Columns \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\); \\(1\\) — \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\); \\(2\\) — \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\); \\(3\\) — \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\) Event: result is \\(5\\)",
    "options": [
      {
        "text": "\\(12\\) plays",
        "correct": true,
        "feedback": "Correct. The sum of \\(5\\) appears \\(3\\) times in the \\(3 × 6 = 18\\) cells, so the probability is \\(\\frac{3}{18} = \\frac{1}{6}\\) and \\(\\frac{1}{6} × 72 = 12\\) plays."
      },
      {
        "text": "\\(60\\) plays",
        "correct": false,
        "feedback": "Chose \\(60\\) plays. Found the plays that do not give a sum of \\(5\\) \\((\\frac{15}{18} × 72 = 60)\\); the question asks for the plays that do, \\(\\frac{3}{18} × 72 = 12\\).",
        "misconceptionId": "G7-WRONGQ:r12-B"
      },
      {
        "text": "\\(24\\) plays",
        "correct": false,
        "feedback": "Chose \\(24\\) plays. Took the grid as \\(9\\) cells \\((3 + 6)\\) and found \\(\\frac{3}{9} × 72 = 24\\); the grid has \\(3 × 6 = 18\\) cells, so \\(\\frac{3}{18} × 72 = 12\\).",
        "misconceptionId": "G7-TWOWAY:r12-C"
      },
      {
        "text": "\\(20\\) plays",
        "correct": false,
        "feedback": "Chose \\(20\\) plays. Used the sum itself as the number of cells showing it (\\(5\\) of \\(18\\), \\(\\frac{5}{18} × 72 = 20\\)); only \\(3\\) cells show \\(5\\), so \\(\\frac{3}{18} × 72 = 12\\).",
        "misconceptionId": "G7-TWOWAY:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an expected count from a sample space.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r12-B",
        "description": "Chose \\(60\\) plays",
        "rootCause": "Wrong Value Reported — Found the plays that do not give a sum of \\(5\\) \\((\\frac{15}{18} × 72 = 60)\\); the question asks for the plays that do, \\(\\frac{3}{18} × 72 = 12\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-TWOWAY:r12-C",
        "description": "Chose \\(24\\) plays",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took the grid as \\(9\\) cells \\((3 + 6)\\) and found \\(\\frac{3}{9} × 72 = 24\\); the grid has \\(3 × 6 = 18\\) cells, so \\(\\frac{3}{18} × 72 = 12\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:r12-D",
        "description": "Chose \\(20\\) plays",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Used the sum itself as the number of cells showing it (\\(5\\) of \\(18\\), \\(\\frac{5}{18} × 72 = 20\\)); only \\(3\\) cells show \\(5\\), so \\(\\frac{3}{18} × 72 = 12\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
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
  title: "Probability — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Theoretical probability and the probability scale, complementary events, listing the outcomes of combined events, sample-space tables, and experimental probability, relative frequency and simulation — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter an outcome is one possible result of an experiment, an event is the outcome or outcomes we are asking about, and the sample space is the list of all the equally likely outcomes. The relative frequency of an event is the number of times it happened divided by the number of trials. The complement of an event is the event that it does not happen. A game or an experiment is fair when the outcomes, or the players, have equal chances. Experiments are shown in several ways. A List line gives the equally likely outcomes of one experiment, such as List: red, red, blue; List A and List B give the two stages of an experiment with two parts, and every outcome of one stage goes with every outcome of the other. A Spinner line lists the equal sectors of a spinner in order. A Table line shows a grid of outcomes: each row is its name, a dash and its cells, with the rows separated by semicolons, and each cell is one equally likely outcome. A Counts line gives the results of an experiment, such as Counts: heads 18, tails 32, and a Runs line gives the results after longer and longer runs. A Probs line gives the probability of each outcome, and a blank ☐ stands for one missing value. An Event line says which event the question asks about. A Listed line shows the outcomes written down so far, each as its two labels together, such as HT. Some questions show a chart or a spinner; a value that a question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
