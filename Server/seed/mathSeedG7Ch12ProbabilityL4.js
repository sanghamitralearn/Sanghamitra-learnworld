// Probability — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-probability-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch12ProbabilityL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-12-probability";
const CHAPTER_NAME = "Probability";
const LEVEL = 4;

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
    "tier": "H",
    "question": "Anil wins if the spinner stops on red. Sana wins if it stops on blue or green. Is the game fair? Spinner: red, blue, red, green, blue, red, yellow, blue, green, red Event A: red Event B: blue or green",
    "options": [
      {
        "text": "Not fair: \\(\\frac{2}{5}\\) and \\(\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Red covers \\(4\\) of the \\(10\\) sectors, \\(\\frac{4}{10} = \\frac{2}{5}\\), and blue or green covers \\(3 + 2 = 5\\) sectors, \\(\\frac{5}{10} = \\frac{1}{2}\\). The two are not equal, so the game is not fair."
      },
      {
        "text": "Fair: \\(\\frac{1}{2}\\) each",
        "correct": false,
        "feedback": "Chose Fair: \\(\\frac{1}{2}\\) each. Gave Anil the same \\(\\frac{1}{2}\\) as Sana; red covers \\(4\\) of the \\(10\\) equal sectors, so Anil has \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "misconceptionId": "G7-OTHER:w1-B"
      },
      {
        "text": "Not fair: \\(\\frac{2}{3}\\) and \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{2}{3}\\) and \\(\\frac{1}{2}\\). Put the \\(4\\) red sectors over the \\(6\\) sectors that are not red; the probability is over all \\(10\\) sectors, \\(\\frac{2}{5}\\).",
        "misconceptionId": "G7-PROBTOTAL:w1-C"
      },
      {
        "text": "Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{1}{2}\\). Counted the colours (\\(1\\) of \\(4\\) for red); red covers \\(4\\) of the \\(10\\) equal sectors, \\(\\frac{2}{5}\\).",
        "misconceptionId": "G7-PROBEVENT:w1-D"
      }
    ],
    "retryHint": "Count the sectors of each event, then compare the two probabilities.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w1-B",
        "description": "Chose Fair: \\(\\frac{1}{2}\\) each",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave Anil the same \\(\\frac{1}{2}\\) as Sana; red covers \\(4\\) of the \\(10\\) equal sectors, so Anil has \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w1-C",
        "description": "Chose Not fair: \\(\\frac{2}{3}\\) and \\(\\frac{1}{2}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(4\\) red sectors over the \\(6\\) sectors that are not red; the probability is over all \\(10\\) sectors, \\(\\frac{2}{5}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:w1-D",
        "description": "Chose Not fair: \\(\\frac{1}{4}\\) and \\(\\frac{1}{2}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the colours (\\(1\\) of \\(4\\) for red); red covers \\(4\\) of the \\(10\\) equal sectors, \\(\\frac{2}{5}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "tier": "H",
    "question": "A \\(5\\)-sector spinner and a die are used. What is the probability that the product is a multiple of \\(4\\)? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: product is a multiple of \\(4\\)",
    "options": [
      {
        "text": "\\(18\\) out of \\(30\\)",
        "correct": false,
        "feedback": "Chose \\(18\\) out of \\(30\\). Counted the outcomes whose product is not a multiple of \\(4\\) \\((30 − 12 = 18)\\); the event has \\(12\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:w2-A"
      },
      {
        "text": "\\(12\\) out of \\(30\\)",
        "correct": true,
        "feedback": "Correct. A \\(4\\) with any number gives \\(10\\) outcomes, and \\(2\\) with \\(2\\) and \\(2\\) with \\(6\\) add \\(2\\) more, so \\(12\\) of the \\(30\\) outcomes."
      },
      {
        "text": "\\(12\\) out of \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(12\\) out of \\(36\\). Took the sample space as \\(6 × 6 = 36\\) as for two dice; a \\(5\\)-sector spinner and a die give \\(5 × 6 = 30\\) outcomes.",
        "misconceptionId": "G7-SAMPLE:w2-C"
      },
      {
        "text": "\\(6\\) out of \\(30\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) out of \\(30\\). Counted only the outcomes where the spinner shows \\(4\\); a \\(4\\) on the die and \\(2\\) and \\(2\\) or \\(2\\) and \\(6\\) give multiples of \\(4\\) as well, so there are \\(12\\).",
        "misconceptionId": "G7-COUNT:w2-D"
      }
    ],
    "retryHint": "Build the grid of products, then count the cells that are multiples of \\(4\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:w2-A",
        "description": "Chose \\(18\\) out of \\(30\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the outcomes whose product is not a multiple of \\(4\\) \\((30 − 12 = 18)\\); the event has \\(12\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-SAMPLE:w2-C",
        "description": "Chose \\(12\\) out of \\(36\\)",
        "rootCause": "Biased or Too-Small Sample Trusted — Took the sample space as \\(6 × 6 = 36\\) as for two dice; a \\(5\\)-sector spinner and a die give \\(5 × 6 = 30\\) outcomes.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-COUNT:w2-D",
        "description": "Chose \\(6\\) out of \\(30\\)",
        "rootCause": "Counting Off-By-One — Counted only the outcomes where the spinner shows \\(4\\); a \\(4\\) on the die and \\(2\\) and \\(2\\) or \\(2\\) and \\(6\\) give multiples of \\(4\\) as well, so there are \\(12\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "tier": "H",
    "question": "Two spinners are spun, each numbered \\(1\\) to \\(4\\). Find the probability that at least one number is greater than \\(1\\). Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Event: at least one is greater than \\(1\\)",
    "options": [
      {
        "text": "\\(\\frac{1}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{16}\\). Found that neither number is greater than \\(1\\) (only the pair \\(1\\) and \\(1\\), \\(1\\) of the \\(16\\) pairs) and stopped; at least one is greater than \\(1\\) in the rest, \\(\\frac{15}{16}\\).",
        "misconceptionId": "G7-OVERLAP:w3-A"
      },
      {
        "text": "\\(\\frac{9}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{16}\\). Found only the pairs where both numbers are greater than \\(1\\) (\\(3 × 3 = 9\\) of the \\(16\\) pairs); at least one also includes the pairs where just one is, \\(\\frac{15}{16}\\).",
        "misconceptionId": "G7-OVERLAP:w3-B"
      },
      {
        "text": "\\(\\frac{15}{16}\\)",
        "correct": true,
        "feedback": "Correct. A number is not greater than \\(1\\) for \\(1\\) of the \\(4\\) values on each spinner, so neither is greater than \\(1\\) in \\(1 × 1 = 1\\) of the \\(4 × 4 = 16\\) pairs, and at least one is in the other \\(15\\) pairs, \\(\\frac{15}{16}\\)."
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Gave the chance for one spinner alone (\\(3\\) of its \\(4\\) numbers); the other spinner can also show a number greater than \\(1\\), so the answer is \\(\\frac{15}{16}\\).",
        "misconceptionId": "G7-ONESTAGE:w3-D"
      }
    ],
    "retryHint": "Count the pairs where neither number is greater than \\(1\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:w3-A",
        "description": "Chose \\(\\frac{1}{16}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found that neither number is greater than \\(1\\) (only the pair \\(1\\) and \\(1\\), \\(1\\) of the \\(16\\) pairs) and stopped; at least one is greater than \\(1\\) in the rest, \\(\\frac{15}{16}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:w3-B",
        "description": "Chose \\(\\frac{9}{16}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found only the pairs where both numbers are greater than \\(1\\) (\\(3 × 3 = 9\\) of the \\(16\\) pairs); at least one also includes the pairs where just one is, \\(\\frac{15}{16}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ONESTAGE:w3-D",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Only One Stage Counted (Combined Events) — Gave the chance for one spinner alone (\\(3\\) of its \\(4\\) numbers); the other spinner can also show a number greater than \\(1\\), so the answer is \\(\\frac{15}{16}\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "tier": "S",
    "question": "A fair \\(8\\)-sided spinner numbered \\(1\\) to \\(8\\) is spun \\(200\\) times. How many times is \\(7\\) expected? Spinner: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\) Event: \\(7\\)",
    "options": [
      {
        "text": "\\(175\\) times",
        "correct": false,
        "feedback": "Chose \\(175\\) times. Used the \\(7\\) sectors that are not \\(7\\) \\((\\frac{7}{8} × 200 = 175)\\); one sector is \\(7\\), so \\(\\frac{1}{8} × 200 = 25\\).",
        "misconceptionId": "G7-PROBTOTAL:w4-A"
      },
      {
        "text": "\\(7\\) times",
        "correct": false,
        "feedback": "Chose \\(7\\) times. Gave the number \\(7\\) itself and not the count; the probability of \\(7\\) is \\(\\frac{1}{8}\\), so \\(\\frac{1}{8} × 200 = 25\\).",
        "misconceptionId": "G7-MEANCOUNT:w4-B"
      },
      {
        "text": "\\(8\\) times",
        "correct": false,
        "feedback": "Chose \\(8\\) times. Gave the number of sectors and not the count; the probability of \\(7\\) is \\(\\frac{1}{8}\\), so \\(\\frac{1}{8} × 200 = 25\\).",
        "misconceptionId": "G7-MEANCOUNT:w4-C"
      },
      {
        "text": "\\(25\\) times",
        "correct": true,
        "feedback": "Correct. One of the \\(8\\) equal sectors is \\(7\\), so the probability is \\(\\frac{1}{8}\\) and the expected count is \\(\\frac{1}{8} × 200 = 25\\) times."
      }
    ],
    "retryHint": "One sector in eight is a \\(7\\), so take one eighth of \\(200\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:w4-A",
        "description": "Chose \\(175\\) times",
        "rootCause": "Probability Not Put Over All the Outcomes — Used the \\(7\\) sectors that are not \\(7\\) \\((\\frac{7}{8} × 200 = 175)\\); one sector is \\(7\\), so \\(\\frac{1}{8} × 200 = 25\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w4-B",
        "description": "Chose \\(7\\) times",
        "rootCause": "Mean Shared by the Wrong Count — Gave the number \\(7\\) itself and not the count; the probability of \\(7\\) is \\(\\frac{1}{8}\\), so \\(\\frac{1}{8} × 200 = 25\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w4-C",
        "description": "Chose \\(8\\) times",
        "rootCause": "Mean Shared by the Wrong Count — Gave the number of sectors and not the count; the probability of \\(7\\) is \\(\\frac{1}{8}\\), so \\(\\frac{1}{8} × 200 = 25\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "tier": "H",
    "question": "A learner's list of a coin and a \\(5\\)-section spinner has \\(8\\) entries. Which outcomes are missing? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Listed: H1, H2, H4, H5, T1, T2, T3, T5",
    "options": [
      {
        "text": "H3 and T3 are missing",
        "correct": false,
        "feedback": "Chose H3 and T3 are missing. T3 is written (the T row goes T1, T2, T3, T5), so it is not missing; the gap in the T row is T4, and with H3 the missing outcomes are H3 and T4.",
        "misconceptionId": "G7-TWOWAY:w5-A"
      },
      {
        "text": "H4 and T4 are missing",
        "correct": false,
        "feedback": "Chose H4 and T4 are missing. Named the gap by its number in both rows; H4 is written (the H row goes H1, H2, H4, H5), and the missing outcomes are H3 and T4.",
        "misconceptionId": "G7-TWOWAY:w5-B"
      },
      {
        "text": "T4 is missing",
        "correct": false,
        "feedback": "Chose T4 is missing. Stopped at the last gap; there are \\(10\\) outcomes and \\(8\\) entries, so \\(2\\) are missing, H3 as well as T4.",
        "misconceptionId": "G7-RULE:w5-C"
      },
      {
        "text": "H3 and T4 are missing",
        "correct": true,
        "feedback": "Correct. A coin and a \\(5\\)-section spinner give \\(10\\) outcomes and the list has \\(8\\), so \\(2\\) are missing. The H row jumps from H2 to H4 and the T row from T3 to T5, so H3 and T4 are missing."
      }
    ],
    "retryHint": "A coin and a \\(5\\)-section spinner give \\(10\\) outcomes; check the H row and then the T row.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:w5-A",
        "description": "Chose H3 and T3 are missing",
        "rootCause": "Two-Way Table Read Along the Wrong Line — T3 is written (the T row goes T1, T2, T3, T5), so it is not missing; the gap in the T row is T4, and with H3 the missing outcomes are H3 and T4.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:w5-B",
        "description": "Chose H4 and T4 are missing",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Named the gap by its number in both rows; H4 is written (the H row goes H1, H2, H4, H5), and the missing outcomes are H3 and T4.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-RULE:w5-C",
        "description": "Chose T4 is missing",
        "rootCause": "Sequence Rule Misread — Stopped at the last gap; there are \\(10\\) outcomes and \\(8\\) entries, so \\(2\\) are missing, H3 as well as T4.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "tier": "H",
    "question": "A coin and a spinner with \\(3\\) equal sectors were used \\(90\\) times. How does the number of times a head and an odd number came up compare with the number expected? List A: H, T List B: \\(1\\), \\(2\\), \\(3\\) Counts: H1 \\(18\\), H2 \\(14\\), H3 \\(15\\), T1 \\(15\\), T2 \\(13\\), T3 \\(15\\) Event: first is H and second is odd",
    "options": [
      {
        "text": "\\(3\\) fewer than expected",
        "correct": false,
        "feedback": "Chose \\(3\\) fewer than expected. Took the difference the wrong way round; the \\(33\\) observed are above the \\(30\\) expected, so it is \\(3\\) more.",
        "misconceptionId": "G7-SWAP:w6-A"
      },
      {
        "text": "\\(3\\) more than expected",
        "correct": true,
        "feedback": "Correct. A head and an odd number is H1 or H3, \\(2\\) of the \\(6\\) outcomes, so \\(\\frac{1}{3} × 90 = 30\\) are expected; the counts give \\(18 + 15 = 33\\), which is \\(3\\) more than expected."
      },
      {
        "text": "\\(18\\) more than expected",
        "correct": false,
        "feedback": "Chose \\(18\\) more than expected. Took only H1 as the expected outcome \\((\\frac{1}{6} × 90 = 15)\\); H1 and H3 both show a head and an odd number, so \\(30\\) are expected and \\(33 − 30 = 3\\) more.",
        "misconceptionId": "G7-OVERLAP:w6-C"
      },
      {
        "text": "\\(12\\) fewer than expected",
        "correct": false,
        "feedback": "Chose \\(12\\) fewer than expected. Compared only the \\(18\\) of H1 with the \\(30\\) expected; H3 also counts, so \\(33\\) are observed and the difference is \\(3\\) more.",
        "misconceptionId": "G7-COMPARE:w6-D"
      }
    ],
    "retryHint": "List the outcomes that make the event before you compare the counts.",
    "backward": "No Stage 7 source covers comparing an observed count with an expected count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:w6-A",
        "description": "Chose \\(3\\) fewer than expected",
        "rootCause": "Values Swapped (Order Confused) — Took the difference the wrong way round; the \\(33\\) observed are above the \\(30\\) expected, so it is \\(3\\) more.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-OVERLAP:w6-C",
        "description": "Chose \\(18\\) more than expected",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took only H1 as the expected outcome \\((\\frac{1}{6} × 90 = 15)\\); H1 and H3 both show a head and an odd number, so \\(30\\) are expected and \\(33 − 30 = 3\\) more.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-COMPARE:w6-D",
        "description": "Chose \\(12\\) fewer than expected",
        "rootCause": "Values Not Actually Compared — Compared only the \\(18\\) of H1 with the \\(30\\) expected; H3 also counts, so \\(33\\) are observed and the difference is \\(3\\) more.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "tier": "H",
    "question": "Which bag makes the event more likely? List A: green, red, yellow, blue, red, green, red, blue, yellow, red List B: yellow, green, yellow, red Event: green or yellow",
    "options": [
      {
        "text": "Bag B: \\(\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. Bag A has \\(2\\) green and \\(2\\) yellow marbles among \\(10\\), so \\(\\frac{4}{10} = \\frac{2}{5}\\). Bag B has \\(1\\) green and \\(2\\) yellow among \\(4\\), so \\(\\frac{3}{4}\\). Since \\(\\frac{3}{4}\\) is more than \\(\\frac{2}{5}\\), Bag B makes the event more likely."
      },
      {
        "text": "Bag A: \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose Bag A: \\(\\frac{2}{3}\\). Put the \\(4\\) green or yellow marbles over the \\(6\\) other marbles; the probability is over all \\(10\\) marbles, \\(\\frac{2}{5}\\).",
        "misconceptionId": "G7-PROBTOTAL:w7-B"
      },
      {
        "text": "Bag B: \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose Bag B: \\(\\frac{1}{4}\\). Gave Bag B the probability of a marble that is not green or yellow (\\(1\\) of \\(4\\)); green or yellow is \\(3\\) of \\(4\\).",
        "misconceptionId": "G7-PROBEVENT:w7-C"
      },
      {
        "text": "Bag A: \\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose Bag A: \\(\\frac{2}{5}\\). Compared the counts (\\(4\\) against \\(3\\)) and picked the bag with more; the bags hold different numbers of marbles, and \\(\\frac{2}{5}\\) is less than \\(\\frac{3}{4}\\).",
        "misconceptionId": "G7-MEANCOUNT:w7-D"
      }
    ],
    "retryHint": "Count the green and yellow marbles in each bag, then compare the two fractions.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:w7-B",
        "description": "Chose Bag A: \\(\\frac{2}{3}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(4\\) green or yellow marbles over the \\(6\\) other marbles; the probability is over all \\(10\\) marbles, \\(\\frac{2}{5}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:w7-C",
        "description": "Chose Bag B: \\(\\frac{1}{4}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Gave Bag B the probability of a marble that is not green or yellow (\\(1\\) of \\(4\\)); green or yellow is \\(3\\) of \\(4\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w7-D",
        "description": "Chose Bag A: \\(\\frac{2}{5}\\)",
        "rootCause": "Mean Shared by the Wrong Count — Compared the counts (\\(4\\) against \\(3\\)) and picked the bag with more; the bags hold different numbers of marbles, and \\(\\frac{2}{5}\\) is less than \\(\\frac{3}{4}\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "tier": "H",
    "question": "Pooja says that when two \\(4\\)-sided spinners are spun, every product is equally likely. Which pair of products shows that she is wrong? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\)",
    "options": [
      {
        "text": "Products \\(2\\) and \\(3\\): \\(\\frac{1}{8}\\) and \\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose Products \\(2\\) and \\(3\\): \\(\\frac{1}{8}\\) and \\(\\frac{1}{8}\\). Product \\(2\\) is (\\(1\\), \\(2\\)) or (\\(2\\), \\(1\\)) and product \\(3\\) is (\\(1\\), \\(3\\)) or (\\(3\\), \\(1\\)), \\(2\\) outcomes each out of \\(16\\), so the pair is equally likely and does not show Pooja is wrong.",
        "misconceptionId": "G7-EQUALLIKELY:w8-A"
      },
      {
        "text": "Products \\(6\\) and \\(12\\): \\(\\frac{1}{8}\\) and \\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose Products \\(6\\) and \\(12\\): \\(\\frac{1}{8}\\) and \\(\\frac{1}{8}\\). Product \\(6\\) is (\\(2\\), \\(3\\)) or (\\(3\\), \\(2\\)) and product \\(12\\) is (\\(3\\), \\(4\\)) or (\\(4\\), \\(3\\)); each has \\(2\\) of the \\(16\\) outcomes, so these two probabilities match and Pooja's claim survives this pair.",
        "misconceptionId": "G7-COUNTEREX:w8-B"
      },
      {
        "text": "Products \\(4\\) and \\(6\\): \\(\\frac{3}{16}\\) and \\(\\frac{1}{8}\\)",
        "correct": true,
        "feedback": "Correct. A product of \\(4\\) is (\\(1\\), \\(4\\)), (\\(2\\), \\(2\\)) or (\\(4\\), \\(1\\)), \\(3\\) of the \\(16\\) outcomes, \\(\\frac{3}{16}\\), and a product of \\(6\\) is (\\(2\\), \\(3\\)) or (\\(3\\), \\(2\\)), \\(2\\) of \\(16\\), \\(\\frac{1}{8}\\). These differ, so the products are not equally likely."
      },
      {
        "text": "Products \\(3\\) and \\(8\\): \\(\\frac{1}{8}\\) and \\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose Products \\(3\\) and \\(8\\): \\(\\frac{1}{8}\\) and \\(\\frac{1}{8}\\). Product \\(3\\) comes only from (\\(1\\), \\(3\\)) and (\\(3\\), \\(1\\)), and product \\(8\\) only from (\\(2\\), \\(4\\)) and (\\(4\\), \\(2\\)); with \\(2\\) of \\(16\\) each, both are \\(\\frac{1}{8}\\), which does not contradict Pooja.",
        "misconceptionId": "G7-OVERLAP:w8-D"
      }
    ],
    "retryHint": "Count the outcomes that give each product in the pair.",
    "backward": "No Stage 7 source covers a counterexample to a claim about equally likely products; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EQUALLIKELY:w8-A",
        "description": "Chose Products \\(2\\) and \\(3\\): \\(\\frac{1}{8}\\) and \\(\\frac{1}{8}\\)",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Product \\(2\\) is (\\(1\\), \\(2\\)) or (\\(2\\), \\(1\\)) and product \\(3\\) is (\\(1\\), \\(3\\)) or (\\(3\\), \\(1\\)), \\(2\\) outcomes each out of \\(16\\), so the pair is equally likely and does not show Pooja is wrong.",
        "remediation": "Colours or numbers are equally likely only if they cover the same number of equal sections. Count the sections or items for each."
      },
      {
        "misconceptionId": "G7-COUNTEREX:w8-B",
        "description": "Chose Products \\(6\\) and \\(12\\): \\(\\frac{1}{8}\\) and \\(\\frac{1}{8}\\)",
        "rootCause": "Claim Accepted Without Checking It — Product \\(6\\) is (\\(2\\), \\(3\\)) or (\\(3\\), \\(2\\)) and product \\(12\\) is (\\(3\\), \\(4\\)) or (\\(4\\), \\(3\\)); each has \\(2\\) of the \\(16\\) outcomes, so these two probabilities match and Pooja's claim survives this pair.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-OVERLAP:w8-D",
        "description": "Chose Products \\(3\\) and \\(8\\): \\(\\frac{1}{8}\\) and \\(\\frac{1}{8}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Product \\(3\\) comes only from (\\(1\\), \\(3\\)) and (\\(3\\), \\(1\\)), and product \\(8\\) only from (\\(2\\), \\(4\\)) and (\\(4\\), \\(2\\)); with \\(2\\) of \\(16\\) each, both are \\(\\frac{1}{8}\\), which does not contradict Pooja.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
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
    "tier": "S",
    "question": "Isha scores a point if the card is a prime number. Dev scores a point if it is greater than \\(7\\). A card is drawn from cards numbered \\(1\\) to \\(12\\). Is the game fair? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\) Event A: prime Event B: greater than \\(7\\)",
    "options": [
      {
        "text": "Not fair: \\(\\frac{1}{2}\\) and \\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{1}{2}\\) and \\(\\frac{5}{12}\\). Counted \\(1\\) as a prime (\\(6\\) cards); \\(1\\) is not prime, so Isha has \\(2\\), \\(3\\), \\(5\\), \\(7\\) and \\(11\\), \\(5\\) cards, \\(\\frac{5}{12}\\).",
        "misconceptionId": "G7-COUNT:d1-A"
      },
      {
        "text": "Not fair: \\(\\frac{1}{3}\\) and \\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{1}{3}\\) and \\(\\frac{5}{12}\\). Left out \\(2\\) because it is even (\\(4\\) primes); \\(2\\) is prime, so Isha has \\(5\\) cards, \\(\\frac{5}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-B"
      },
      {
        "text": "Not fair: \\(\\frac{5}{12}\\) and \\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose Not fair: \\(\\frac{5}{12}\\) and \\(\\frac{7}{12}\\). Gave Dev the numbers that are not greater than \\(7\\) (\\(7\\) cards); the numbers greater than \\(7\\) are \\(8\\) to \\(12\\), \\(5\\) cards, \\(\\frac{5}{12}\\).",
        "misconceptionId": "G7-PROBTOTAL:d1-C"
      },
      {
        "text": "Fair: \\(\\frac{5}{12}\\) each",
        "correct": true,
        "feedback": "Correct. The primes up to \\(12\\) are \\(2\\), \\(3\\), \\(5\\), \\(7\\) and \\(11\\), so Isha has \\(\\frac{5}{12}\\). The numbers greater than \\(7\\) are \\(8\\), \\(9\\), \\(10\\), \\(11\\) and \\(12\\), so Dev has \\(\\frac{5}{12}\\). The two are equal, so the game is fair."
      }
    ],
    "backward": "No Stage 7 source covers deciding whether a game is fair from two probabilities; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d1-A",
        "description": "Chose Not fair: \\(\\frac{1}{2}\\) and \\(\\frac{5}{12}\\)",
        "rootCause": "Counting Off-By-One — Counted \\(1\\) as a prime (\\(6\\) cards); \\(1\\) is not prime, so Isha has \\(2\\), \\(3\\), \\(5\\), \\(7\\) and \\(11\\), \\(5\\) cards, \\(\\frac{5}{12}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-B",
        "description": "Chose Not fair: \\(\\frac{1}{3}\\) and \\(\\frac{5}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\(2\\) because it is even (\\(4\\) primes); \\(2\\) is prime, so Isha has \\(5\\) cards, \\(\\frac{5}{12}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d1-C",
        "description": "Chose Not fair: \\(\\frac{5}{12}\\) and \\(\\frac{7}{12}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave Dev the numbers that are not greater than \\(7\\) (\\(7\\) cards); the numbers greater than \\(7\\) are \\(8\\) to \\(12\\), \\(5\\) cards, \\(\\frac{5}{12}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "tier": "C",
    "question": "A die and a \\(4\\)-sector spinner are used together. What is the probability that the sum is a prime number? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Event: sum is prime",
    "options": [
      {
        "text": "\\(11\\) out of \\(24\\)",
        "correct": true,
        "feedback": "Correct. There are \\(6 × 4 = 24\\) outcomes. The prime sums \\(2\\), \\(3\\), \\(5\\) and \\(7\\) have \\(1\\), \\(2\\), \\(4\\) and \\(4\\) outcomes, which is \\(11\\), so the probability is \\(11\\) out of \\(24\\)."
      },
      {
        "text": "\\(10\\) out of \\(24\\)",
        "correct": false,
        "feedback": "Chose \\(10\\) out of \\(24\\). Left out the sum \\(2\\), which is prime (\\(1\\) and \\(1\\)); the sums \\(2\\), \\(3\\), \\(5\\) and \\(7\\) give \\(1 + 2 + 4 + 4 = 11\\) outcomes.",
        "misconceptionId": "G7-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(4\\) out of \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) out of \\(9\\). Listed the sums \\(2\\) to \\(10\\) and treated all \\(9\\) as equally likely (primes \\(2\\), \\(3\\), \\(5\\), \\(7\\) are \\(4\\) of them); the sums are not equally likely, and there are \\(6 × 4 = 24\\) outcomes.",
        "misconceptionId": "G7-PROBTOTAL:d2-C"
      },
      {
        "text": "\\(13\\) out of \\(24\\)",
        "correct": false,
        "feedback": "Chose \\(13\\) out of \\(24\\). Counted the outcomes whose sum is not prime \\((24 − 11 = 13)\\); the event has \\(11\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of a sum of two dice from a sample-space table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d2-B",
        "description": "Chose \\(10\\) out of \\(24\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the sum \\(2\\), which is prime (\\(1\\) and \\(1\\)); the sums \\(2\\), \\(3\\), \\(5\\) and \\(7\\) give \\(1 + 2 + 4 + 4 = 11\\) outcomes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d2-C",
        "description": "Chose \\(4\\) out of \\(9\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Listed the sums \\(2\\) to \\(10\\) and treated all \\(9\\) as equally likely (primes \\(2\\), \\(3\\), \\(5\\), \\(7\\) are \\(4\\) of them); the sums are not equally likely, and there are \\(6 × 4 = 24\\) outcomes.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d2-D",
        "description": "Chose \\(13\\) out of \\(24\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the outcomes whose sum is not prime \\((24 − 11 = 13)\\); the event has \\(11\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "tier": "T",
    "question": "Two spinners are spun, one numbered \\(1\\) to \\(5\\) and one numbered \\(1\\) to \\(6\\). Find the probability that at least one number is less than \\(5\\). Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: at least one is less than \\(5\\)",
    "options": [
      {
        "text": "\\(\\frac{1}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{15}\\). Found that neither number is less than \\(5\\) (the \\(5\\) on Spinner A with a \\(5\\) or a \\(6\\) on Spinner B, \\(2\\) of the \\(30\\) pairs) and stopped; at least one is less than \\(5\\) in the rest, \\(\\frac{14}{15}\\).",
        "misconceptionId": "G7-OVERLAP:d3-A"
      },
      {
        "text": "\\(\\frac{14}{15}\\)",
        "correct": true,
        "feedback": "Correct. A number is not less than \\(5\\) for \\(1\\) of the \\(5\\) values on Spinner A and \\(2\\) of the \\(6\\) on Spinner B, so neither is less than \\(5\\) in \\(1 × 2 = 2\\) of the \\(5 × 6 = 30\\) pairs, and at least one is in the other \\(28\\) pairs, which is \\(\\frac{14}{15}\\)."
      },
      {
        "text": "\\(\\frac{8}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{15}\\). Counted only the pairs where both numbers are less than \\(5\\) (\\(4 × 4 = 16\\) of the \\(30\\) pairs); at least one also includes the pairs where just one is, \\(\\frac{14}{15}\\).",
        "misconceptionId": "G7-OVERLAP:d3-C"
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\). Gave the chance for Spinner A alone (\\(4\\) of its \\(5\\) numbers); Spinner B can also show a number less than \\(5\\), so the answer is \\(\\frac{14}{15}\\).",
        "misconceptionId": "G7-ONESTAGE:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers at least one in two stages as \\(1\\) minus none; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d3-A",
        "description": "Chose \\(\\frac{1}{15}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found that neither number is less than \\(5\\) (the \\(5\\) on Spinner A with a \\(5\\) or a \\(6\\) on Spinner B, \\(2\\) of the \\(30\\) pairs) and stopped; at least one is less than \\(5\\) in the rest, \\(\\frac{14}{15}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:d3-C",
        "description": "Chose \\(\\frac{8}{15}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the pairs where both numbers are less than \\(5\\) (\\(4 × 4 = 16\\) of the \\(30\\) pairs); at least one also includes the pairs where just one is, \\(\\frac{14}{15}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ONESTAGE:d3-D",
        "description": "Chose \\(\\frac{4}{5}\\)",
        "rootCause": "Only One Stage Counted (Combined Events) — Gave the chance for Spinner A alone (\\(4\\) of its \\(5\\) numbers); Spinner B can also show a number less than \\(5\\), so the answer is \\(\\frac{14}{15}\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "tier": "H",
    "question": "Two classes spin the spinner many times. The double bar chart shows blue and the other colours. Which class has the relative frequency of blue nearer the theoretical probability? List: blue, red, blue, green, red, blue, green, red Event: blue<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 241 420\" width=\"241\" height=\"420\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Results of two classes”, showing spins for blue and other, with two bars for each: Class A and Class B; one square is 2 spins and the axis is numbered every 2 from 0 to 30; Class A: blue 14, other 26; Class B: blue 22, other 28.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Results of two classes”, showing spins for blue and other, with two bars for each: Class A and Class B; one square is 2 spins and the axis is numbered every 2 from 0 to 30; Class A: blue 14, other 26; Class B: blue 22, other 28.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"241\" height=\"420\" fill=\"#ffffff\"/>\n<defs><pattern id=\"cha77638ca-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"120.3\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of two classes</text>\n<rect class=\"swatch\" data-series=\"Class A\" x=\"39.22\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"59.22\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Class A\" fill=\"#1f2937\">Class A</text>\n<rect class=\"swatch\" data-series=\"Class B\" x=\"129.3\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#cha77638ca-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"149.3\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Class B\" fill=\"#1f2937\">Class B</text>\n<line class=\"grid\" x1=\"59.74\" y1=\"388\" x2=\"203.74\" y2=\"388\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"368\" x2=\"203.74\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"348\" x2=\"203.74\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"328\" x2=\"203.74\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"308\" x2=\"203.74\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"288\" x2=\"203.74\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"268\" x2=\"203.74\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"248\" x2=\"203.74\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"228\" x2=\"203.74\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"208\" x2=\"203.74\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"188\" x2=\"203.74\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"168\" x2=\"203.74\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"148\" x2=\"203.74\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"128\" x2=\"203.74\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"108\" x2=\"203.74\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"59.74\" y1=\"88\" x2=\"203.74\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"36.86\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">spins</text>\n<text class=\"tick\" x=\"53.74\" y=\"392\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"53.74\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"53.74\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"53.74\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"53.74\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"53.74\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"53.74\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"53.74\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"53.74\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"53.74\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"53.74\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"53.74\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"53.74\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"53.74\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"53.74\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"53.74\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"95.74\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"cat-label\" x=\"167.74\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"other\" fill=\"#1f2937\">other</text>\n<rect class=\"bar\" data-cat=\"blue\" data-series=\"Class A\" x=\"71.74\" y=\"248\" width=\"24\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" data-series=\"Class B\" x=\"95.74\" y=\"168\" width=\"24\" height=\"220\" fill=\"url(#cha77638ca-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"other\" data-series=\"Class A\" x=\"143.74\" y=\"128\" width=\"24\" height=\"260\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"other\" data-series=\"Class B\" x=\"167.74\" y=\"108\" width=\"24\" height=\"280\" fill=\"url(#cha77638ca-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"59.74\" y1=\"388\" x2=\"203.74\" y2=\"388\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"59.74\" y1=\"388\" x2=\"59.74\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Class B: \\(0.44\\)",
        "correct": false,
        "feedback": "Chose Class B: \\(0.44\\). Class B did more spins \\((50)\\) and got \\(22\\) blue \\((0.44)\\), which is \\(0.065\\) above the theoretical \\(\\frac{3}{8} = 0.375\\); Class A got \\(14\\) blue in \\(40\\) spins \\((0.35)\\), only \\(0.025\\) below, so Class A is nearer.",
        "misconceptionId": "G7-CLASSES:d4-A"
      },
      {
        "text": "Class A: \\(0.65\\)",
        "correct": false,
        "feedback": "Chose Class A: \\(0.65\\). Gave Class A's relative frequency of the other colours \\((26 ÷ 40 = 0.65)\\); the question is about blue, \\(14 ÷ 40 = 0.35\\).",
        "misconceptionId": "G7-CLASSES:d4-B"
      },
      {
        "text": "Class A: \\(0.35\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) of the \\(8\\) outcomes are blue, so the theoretical probability is \\(\\frac{3}{8} = 0.375\\). Class A: \\(14 ÷ 40 = 0.35\\), which is \\(0.025\\) away; Class B: \\(22 ÷ 50 = 0.44\\), which is \\(0.065\\) away. Class A is nearer."
      },
      {
        "text": "Class B: \\(0.56\\)",
        "correct": false,
        "feedback": "Chose Class B: \\(0.56\\). Gave Class B's relative frequency of the other colours \\((28 ÷ 50 = 0.56)\\); the question is about blue, and Class B's \\(0.44\\) is farther from \\(\\frac{3}{8}\\) than Class A's \\(0.35\\).",
        "misconceptionId": "G7-CLASSES:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two experiments with the theoretical probability; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CLASSES:d4-A",
        "description": "Chose Class B: \\(0.44\\)",
        "rootCause": "Grouped Class Boundary Misread — Class B did more spins \\((50)\\) and got \\(22\\) blue \\((0.44)\\), which is \\(0.065\\) above the theoretical \\(\\frac{3}{8} = 0.375\\); Class A got \\(14\\) blue in \\(40\\) spins \\((0.35)\\), only \\(0.025\\) below, so Class A is nearer.",
        "remediation": "The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only."
      },
      {
        "misconceptionId": "G7-CLASSES:d4-B",
        "description": "Chose Class A: \\(0.65\\)",
        "rootCause": "Grouped Class Boundary Misread — Gave Class A's relative frequency of the other colours \\((26 ÷ 40 = 0.65)\\); the question is about blue, \\(14 ÷ 40 = 0.35\\).",
        "remediation": "The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only."
      },
      {
        "misconceptionId": "G7-CLASSES:d4-D",
        "description": "Chose Class B: \\(0.56\\)",
        "rootCause": "Grouped Class Boundary Misread — Gave Class B's relative frequency of the other colours \\((28 ÷ 50 = 0.56)\\); the question is about blue, and Class B's \\(0.44\\) is farther from \\(\\frac{3}{8}\\) than Class A's \\(0.35\\).",
        "remediation": "The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "tier": "C",
    "question": "A coach picks \\(3\\) players from \\(7\\) for a relay team. The order of the players does not matter. In how many ways can the team be chosen? List: Anil, Bala, Chetan, Dev, Esha, Farid, Gita",
    "options": [
      {
        "text": "\\(210\\) ways",
        "correct": false,
        "feedback": "Chose \\(210\\) ways. Counted the picks in order \\((7 × 6 × 5 = 210)\\); each team of \\(3\\) is then counted \\(3 × 2 × 1 = 6\\) times, so \\(210 ÷ 6 = 35\\) ways.",
        "misconceptionId": "G7-PROBEVENT:d5-A"
      },
      {
        "text": "\\(35\\) ways",
        "correct": true,
        "feedback": "Correct. Picking in order gives \\(7 × 6 × 5 = 210\\). One team of \\(3\\) can be picked in order in \\(3 × 2 × 1 = 6\\) ways, so each team was counted \\(6\\) times and \\(210 ÷ 6 = 35\\) ways."
      },
      {
        "text": "\\(42\\) ways",
        "correct": false,
        "feedback": "Chose \\(42\\) ways. Counted two picks in order \\((7 × 6 = 42)\\) and stopped; the team has \\(3\\) players, and each team is counted \\(6\\) times in the ordered count of \\(210\\), so \\(210 ÷ 6 = 35\\) ways.",
        "misconceptionId": "G7-MEDIANORDER:d5-C"
      },
      {
        "text": "\\(21\\) ways",
        "correct": false,
        "feedback": "Chose \\(21\\) ways. Counted teams of \\(2\\) \\((7 × 6 ÷ 2 = 21)\\) instead of teams of \\(3\\); a team of \\(3\\) gives \\(7 × 6 × 5 ÷ 6 = 35\\) ways.",
        "misconceptionId": "G7-COUNT:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers counting ordered and unordered selections; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:d5-A",
        "description": "Chose \\(210\\) ways",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the picks in order \\((7 × 6 × 5 = 210)\\); each team of \\(3\\) is then counted \\(3 × 2 × 1 = 6\\) times, so \\(210 ÷ 6 = 35\\) ways.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:d5-C",
        "description": "Chose \\(42\\) ways",
        "rootCause": "Median Taken Without Ordering the Data — Counted two picks in order \\((7 × 6 = 42)\\) and stopped; the team has \\(3\\) players, and each team is counted \\(6\\) times in the ordered count of \\(210\\), so \\(210 ÷ 6 = 35\\) ways.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-COUNT:d5-D",
        "description": "Chose \\(21\\) ways",
        "rootCause": "Counting Off-By-One — Counted teams of \\(2\\) \\((7 × 6 ÷ 2 = 21)\\) instead of teams of \\(3\\); a team of \\(3\\) gives \\(7 × 6 × 5 ÷ 6 = 35\\) ways.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "tier": "T",
    "question": "Two spinners each have \\(4\\) equal sectors, \\(1\\) of them red. In a game played \\(80\\) times, Dev finds how many plays are expected to show at least one red. Which is the first wrong step? Spinner A: red, blue, blue, green Spinner B: red, blue, blue, green Event: at least one is red Step 1: \\(4 × 4 = 16\\) outcomes Step 2: \\(16 − 1 = 15\\) outcomes with at least one red Step 3: \\(\\frac{15}{16} × 80 = 75\\) plays",
    "options": [
      {
        "text": "Step 1: \\(4 × 4 = 16\\) outcomes",
        "correct": false,
        "feedback": "Chose Step 1: \\(4 × 4 = 16\\) outcomes. Thought the spinners give \\(4 + 4 = 8\\) outcomes; each outcome of one spinner goes with each of the other, \\(4 × 4 = 16\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d6-A"
      },
      {
        "text": "No step is wrong: \\(\\frac{15}{16} × 80 = 75\\) plays",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(\\frac{15}{16} × 80 = 75\\) plays. The arithmetic of every line is true, but Step 2 counts \\(15\\) outcomes with at least one red when only \\(7\\) do, so the expected number is \\(\\frac{7}{16} × 80 = 35\\) plays.",
        "misconceptionId": "G7-STEP:d6-B"
      },
      {
        "text": "Step 3: \\(\\frac{15}{16} × 80 = 75\\) plays",
        "correct": false,
        "feedback": "Chose Step 3: \\(\\frac{15}{16} × 80 = 75\\) plays. Thought the fraction of the plays should use another total; \\(\\frac{15}{16} × 80 = 75\\) is correct given Step 2, and the fault is already in Step 2.",
        "misconceptionId": "G7-STEP:d6-C"
      },
      {
        "text": "Step 2: \\(16 − 1 = 15\\) outcomes with at least one red",
        "correct": true,
        "feedback": "Correct. Only (red, red) was taken away, but no red means \\(3 × 3 = 9\\) outcomes, so at least one red is \\(16 − 9 = 7\\) outcomes, and Step 2 is the first wrong step."
      }
    ],
    "backward": "No Stage 7 source covers checking a working that finds at least one as \\(1\\) minus none; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d6-A",
        "description": "Chose Step 1: \\(4 × 4 = 16\\) outcomes",
        "rootCause": "Error Location Misidentified — Thought the spinners give \\(4 + 4 = 8\\) outcomes; each outcome of one spinner goes with each of the other, \\(4 × 4 = 16\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d6-B",
        "description": "Chose No step is wrong: \\(\\frac{15}{16} × 80 = 75\\) plays",
        "rootCause": "Error Location Misidentified — The arithmetic of every line is true, but Step 2 counts \\(15\\) outcomes with at least one red when only \\(7\\) do, so the expected number is \\(\\frac{7}{16} × 80 = 35\\) plays.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d6-C",
        "description": "Chose Step 3: \\(\\frac{15}{16} × 80 = 75\\) plays",
        "rootCause": "Error Location Misidentified — Thought the fraction of the plays should use another total; \\(\\frac{15}{16} × 80 = 75\\) is correct given Step 2, and the fault is already in Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "tier": "S",
    "question": "Dev finds the probability of red or green on this spinner. Which step is first wrong? Spinner: red, green, blue, red, blue, green, red, blue, red, yellow Event: red or green Step 1: \\(4\\) sectors are red Step 2: \\(2\\) sectors are green Step 3: \\(4 × 2 = 8\\) Step 4: \\(8 ÷ 10 = \\frac{4}{5}\\)",
    "options": [
      {
        "text": "Step 3: \\(4 × 2 = 8\\)",
        "correct": true,
        "feedback": "Correct. Red and green are different sectors, so their sectors are added, \\(4 + 2 = 6\\), and not multiplied; Step 3 gives \\(8\\) sectors and the probability is \\(\\frac{6}{10} = \\frac{3}{5}\\)."
      },
      {
        "text": "Step 1: \\(4\\) sectors are red",
        "correct": false,
        "feedback": "Chose Step 1: \\(4\\) sectors are red. Counted the red sectors again; sectors \\(1\\), \\(4\\), \\(7\\) and \\(9\\) are red, which is \\(4\\) sectors, so Step 1 is right.",
        "misconceptionId": "G7-STEP:d7-B"
      },
      {
        "text": "Step 4: \\(8 ÷ 10 = \\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(8 ÷ 10 = \\frac{4}{5}\\). Blamed the last line, but \\(8 ÷ 10 = \\frac{4}{5}\\) is correct arithmetic; the slip is earlier, in Step 3.",
        "misconceptionId": "G7-STEP:d7-C"
      },
      {
        "text": "No step is wrong: \\(8 ÷ 10 = \\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(8 ÷ 10 = \\frac{4}{5}\\). Checked that each line works out but not the idea; the red sectors and the green sectors are different sectors, so they are added, \\(4 + 2 = 6\\), and the probability is \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "misconceptionId": "G7-ARITH:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers checking the working of a probability; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d7-B",
        "description": "Chose Step 1: \\(4\\) sectors are red",
        "rootCause": "Error Location Misidentified — Counted the red sectors again; sectors \\(1\\), \\(4\\), \\(7\\) and \\(9\\) are red, which is \\(4\\) sectors, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d7-C",
        "description": "Chose Step 4: \\(8 ÷ 10 = \\frac{4}{5}\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line, but \\(8 ÷ 10 = \\frac{4}{5}\\) is correct arithmetic; the slip is earlier, in Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ARITH:d7-D",
        "description": "Chose No step is wrong: \\(8 ÷ 10 = \\frac{4}{5}\\)",
        "rootCause": "Computation Error — Checked that each line works out but not the idea; the red sectors and the green sectors are different sectors, so they are added, \\(4 + 2 = 6\\), and the probability is \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "tier": "C",
    "question": "Spinner A gives the tens digit and Spinner B the units digit of a number. What is the probability that the number made is a perfect square? Spinner A: \\(1\\), \\(3\\), \\(5\\), \\(6\\) Spinner B: \\(4\\), \\(5\\), \\(6\\), \\(9\\) Event: \\(10A + B\\) is a perfect square",
    "options": [
      {
        "text": "\\(3\\) out of \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) out of \\(8\\). Shared the \\(3\\) squares over the \\(8\\) sectors \\((4 + 4)\\); each outcome pairs one sector of A with one of B, so there are \\(4 × 4 = 16\\) outcomes.",
        "misconceptionId": "G7-BARREAD:d8-A"
      },
      {
        "text": "\\(13\\) out of \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(13\\) out of \\(16\\). Counted the numbers that are not perfect squares \\((16 − 3 = 13)\\); the event has \\(3\\) outcomes.",
        "misconceptionId": "G7-PROBTOTAL:d8-B"
      },
      {
        "text": "\\(3\\) out of \\(16\\)",
        "correct": true,
        "feedback": "Correct. Of the \\(16\\) numbers, \\(16\\), \\(36\\) and \\(64\\) are perfect squares, so \\(3\\) of the \\(16\\) outcomes make the event."
      },
      {
        "text": "\\(2\\) out of \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) out of \\(16\\). Added the two numbers \\((A + B)\\) instead of making a two-digit number; the number is \\(10 × A + B\\), and \\(16\\), \\(36\\) and \\(64\\) are the \\(3\\) squares.",
        "misconceptionId": "G7-BARREAD:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of a two-digit number made by two spinners; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d8-A",
        "description": "Chose \\(3\\) out of \\(8\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Shared the \\(3\\) squares over the \\(8\\) sectors \\((4 + 4)\\); each outcome pairs one sector of A with one of B, so there are \\(4 × 4 = 16\\) outcomes.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d8-B",
        "description": "Chose \\(13\\) out of \\(16\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the numbers that are not perfect squares \\((16 − 3 = 13)\\); the event has \\(3\\) outcomes.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-BARREAD:d8-D",
        "description": "Chose \\(2\\) out of \\(16\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the two numbers \\((A + B)\\) instead of making a two-digit number; the number is \\(10 × A + B\\), and \\(16\\), \\(36\\) and \\(64\\) are the \\(3\\) squares.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "tier": "H",
    "question": "A fair spinner has \\(20\\) equal sectors numbered \\(1\\) to \\(20\\). Find the probability that it does not land on a multiple of \\(6\\). Spinner: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\), \\(17\\), \\(18\\), \\(19\\), \\(20\\) Event: a multiple of \\(6\\)",
    "options": [
      {
        "text": "\\(\\frac{3}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{20}\\). Found the probability of a multiple of \\(6\\) itself (\\(6\\), \\(12\\) and \\(18\\), which is \\(3\\) sectors); not a multiple of \\(6\\) is the other \\(20 − 3 = 17\\) sectors, so \\(\\frac{17}{20}\\).",
        "misconceptionId": "G7-PROBEVENT:d9-A"
      },
      {
        "text": "\\(\\frac{17}{20}\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(6\\) up to \\(20\\) are \\(6\\), \\(12\\) and \\(18\\), which is \\(3\\) sectors, so \\(20 − 3 = 17\\) sectors are not a multiple of \\(6\\) and the probability is \\(\\frac{17}{20}\\)."
      },
      {
        "text": "\\(\\frac{3}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{17}\\). Compared the \\(3\\) multiples of \\(6\\) with the \\(17\\) other numbers; a probability is over all \\(20\\) sectors, so it is \\(\\frac{17}{20}\\).",
        "misconceptionId": "G7-PROBTOTAL:d9-C"
      },
      {
        "text": "\\(\\frac{9}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{10}\\). Counted only \\(6\\) and \\(12\\) as multiples of \\(6\\) and missed \\(18\\); there are \\(3\\) multiples, so \\(17\\) sectors are not a multiple of \\(6\\), \\(\\frac{17}{20}\\).",
        "misconceptionId": "G7-PROBTOTAL:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability of not an event on a spinner; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:d9-A",
        "description": "Chose \\(\\frac{3}{20}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of a multiple of \\(6\\) itself (\\(6\\), \\(12\\) and \\(18\\), which is \\(3\\) sectors); not a multiple of \\(6\\) is the other \\(20 − 3 = 17\\) sectors, so \\(\\frac{17}{20}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d9-C",
        "description": "Chose \\(\\frac{3}{17}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Compared the \\(3\\) multiples of \\(6\\) with the \\(17\\) other numbers; a probability is over all \\(20\\) sectors, so it is \\(\\frac{17}{20}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d9-D",
        "description": "Chose \\(\\frac{9}{10}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted only \\(6\\) and \\(12\\) as multiples of \\(6\\) and missed \\(18\\); there are \\(3\\) multiples, so \\(17\\) sectors are not a multiple of \\(6\\), \\(\\frac{17}{20}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "tier": "T",
    "question": "The spinner is spun \\(180\\) times. How many times is the result expected to be not blue? Event: not blue<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 302 333\" width=\"302\" height=\"333\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 12 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 90°, blue 150°, green 60°, yellow 60°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 12 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 90°, blue 150°, green 60°, yellow 60°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"302\" height=\"333\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch88d46101-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch88d46101-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"150.67\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"150.67\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">12 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 176.3 182.97 L 176.3 72.97 A 110 110 0 0 1 286.3 182.97 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 176.3 182.97 L 286.3 182.97 A 110 110 0 0 1 81.04 237.97 Z\" fill=\"url(#ch88d46101-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 176.3 182.97 L 81.04 237.97 A 110 110 0 0 1 81.04 127.97 Z\" fill=\"url(#ch88d46101-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"yellow\" d=\"M 176.3 182.97 L 81.04 127.97 A 110 110 0 0 1 176.3 72.97 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"261.15\" y=\"94.12\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"224.52\" y=\"139.25\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n<text class=\"cat-label\" x=\"207.36\" y=\"312.88\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"193.95\" y=\"253.35\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">150°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"186.97\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"108.1\" y=\"187.47\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n<text class=\"cat-label\" x=\"116.3\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<text class=\"angle\" x=\"142.2\" y=\"128.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(105\\) times",
        "correct": true,
        "feedback": "Correct. Each sector is \\(30\\)°, so blue at \\(150\\)° is \\(5\\) of the \\(12\\) sectors and not blue is the other \\(7\\). The probability of not blue is \\(\\frac{7}{12}\\) and the expected count is \\(\\frac{7}{12} × 180 = 105\\) times."
      },
      {
        "text": "\\(75\\) times",
        "correct": false,
        "feedback": "Chose \\(75\\) times. Found the expected count for blue \\((\\frac{5}{12} × 180 = 75)\\); the event is not blue, which is the other \\(7\\) sectors, so \\(\\frac{7}{12} × 180 = 105\\).",
        "misconceptionId": "G7-MULTIPLES:d10-B"
      },
      {
        "text": "\\(120\\) times",
        "correct": false,
        "feedback": "Chose \\(120\\) times. Counted blue as \\(4\\) sectors and so not blue as \\(8\\) of the \\(12\\) \\((\\frac{8}{12} × 180 = 120)\\); blue at \\(150\\)° is \\(150 ÷ 30 = 5\\) sectors, so not blue is \\(7\\) sectors and \\(\\frac{7}{12} × 180 = 105\\).",
        "misconceptionId": "G7-COUNT:d10-C"
      },
      {
        "text": "\\(7\\) times",
        "correct": false,
        "feedback": "Chose \\(7\\) times. Gave the number of sectors that are not blue and not the count in \\(180\\) spins; the probability of not blue is \\(\\frac{7}{12}\\), so \\(\\frac{7}{12} × 180 = 105\\).",
        "misconceptionId": "G7-MEANCOUNT:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers an expected count for the complement of an event on a spinner; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:d10-B",
        "description": "Chose \\(75\\) times",
        "rootCause": "Multiple Missed When Counting in a Table — Found the expected count for blue \\((\\frac{5}{12} × 180 = 75)\\); the event is not blue, which is the other \\(7\\) sectors, so \\(\\frac{7}{12} × 180 = 105\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-COUNT:d10-C",
        "description": "Chose \\(120\\) times",
        "rootCause": "Counting Off-By-One — Counted blue as \\(4\\) sectors and so not blue as \\(8\\) of the \\(12\\) \\((\\frac{8}{12} × 180 = 120)\\); blue at \\(150\\)° is \\(150 ÷ 30 = 5\\) sectors, so not blue is \\(7\\) sectors and \\(\\frac{7}{12} × 180 = 105\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d10-D",
        "description": "Chose \\(7\\) times",
        "rootCause": "Mean Shared by the Wrong Count — Gave the number of sectors that are not blue and not the count in \\(180\\) spins; the probability of not blue is \\(\\frac{7}{12}\\), so \\(\\frac{7}{12} × 180 = 105\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "tier": "C",
    "question": "How many outcomes of two dice show at least one \\(6\\)? A learner counts all outcomes, takes away those with no \\(6\\), then checks. Which step is first wrong? Step 1: \\(6 × 6 = 36\\) Step 2: \\(5 × 5 = 25\\) Step 3: \\(36 − 25 = 11\\) Step 4: \\(11 + 1 = 12\\)",
    "options": [
      {
        "text": "Step 1: \\(6 × 6 = 36\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(6 × 6 = 36\\). Thought two dice give \\(6 + 6 = 12\\) outcomes; each of the \\(6\\) faces of one die goes with each of the \\(6\\) faces of the other, so \\(6 × 6 = 36\\) is right.",
        "misconceptionId": "G7-STEP:d11-A"
      },
      {
        "text": "Step 3: \\(36 − 25 = 11\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(36 − 25 = 11\\). Doubted the subtraction, but the outcomes with at least one \\(6\\) are all outcomes except the \\(25\\) with none, so \\(36 − 25 = 11\\) is right; the slip is in Step 4.",
        "misconceptionId": "G7-STEP:d11-B"
      },
      {
        "text": "Step 2: \\(5 × 5 = 25\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(5 × 5 = 25\\). Thought the outcomes with no \\(6\\) use \\(6\\) faces on each die; each die has \\(5\\) faces that are not \\(6\\), so \\(5 × 5 = 25\\) is right.",
        "misconceptionId": "G7-PROBTOTAL:d11-C"
      },
      {
        "text": "Step 4: \\(11 + 1 = 12\\)",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) to \\(3\\) find \\(36 − 25 = 11\\) outcomes with at least one \\(6\\), and that already includes the outcome \\(6\\) and \\(6\\). Step 4 adds it again, so it double-counts and Step 4 is the first wrong step."
      }
    ],
    "backward": "No Stage 7 source covers checking a counting working step by step; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d11-A",
        "description": "Chose Step 1: \\(6 × 6 = 36\\)",
        "rootCause": "Error Location Misidentified — Thought two dice give \\(6 + 6 = 12\\) outcomes; each of the \\(6\\) faces of one die goes with each of the \\(6\\) faces of the other, so \\(6 × 6 = 36\\) is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d11-B",
        "description": "Chose Step 3: \\(36 − 25 = 11\\)",
        "rootCause": "Error Location Misidentified — Doubted the subtraction, but the outcomes with at least one \\(6\\) are all outcomes except the \\(25\\) with none, so \\(36 − 25 = 11\\) is right; the slip is in Step 4.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d11-C",
        "description": "Chose Step 2: \\(5 × 5 = 25\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Thought the outcomes with no \\(6\\) use \\(6\\) faces on each die; each die has \\(5\\) faces that are not \\(6\\), so \\(5 × 5 = 25\\) is right.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "tier": "S",
    "question": "In a game, a point is scored when two dice differ by exactly \\(2\\). Which simulation gives the same chance of a point? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: difference is \\(2\\)",
    "options": [
      {
        "text": "A spinner with \\(9\\) equal sectors, \\(1\\) shaded: \\(\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose A spinner with \\(9\\) equal sectors, \\(1\\) shaded: \\(\\frac{1}{9}\\). Counted only one order of each pair, \\(4\\) outcomes out of \\(36\\); the pairs (\\(1\\), \\(3\\)) and (\\(3\\), \\(1\\)) both differ by \\(2\\), so \\(8\\) outcomes give \\(\\frac{8}{36} = \\frac{2}{9}\\).",
        "misconceptionId": "G7-OVERLAP:d12-A"
      },
      {
        "text": "A spinner with \\(9\\) equal sectors, \\(7\\) shaded: \\(\\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose A spinner with \\(9\\) equal sectors, \\(7\\) shaded: \\(\\frac{7}{9}\\). Gave the chance that the dice do not differ by \\(2\\) (\\(28\\) of \\(36\\)); a point is scored when they do, \\(\\frac{8}{36} = \\frac{2}{9}\\).",
        "misconceptionId": "G7-OTHER:d12-B"
      },
      {
        "text": "A spinner with \\(9\\) equal sectors, \\(2\\) shaded: \\(\\frac{2}{9}\\)",
        "correct": true,
        "feedback": "Correct. The pairs that differ by \\(2\\) are (\\(1\\), \\(3\\)), (\\(2\\), \\(4\\)), (\\(3\\), \\(5\\)), (\\(4\\), \\(6\\)) and the same four the other way round, \\(8\\) of the \\(36\\) outcomes, so the chance is \\(\\frac{8}{36} = \\frac{2}{9}\\), and a spinner with \\(9\\) equal sectors and \\(2\\) shaded gives \\(\\frac{2}{9}\\)."
      },
      {
        "text": "A die, a \\(1\\), \\(2\\), \\(3\\) or \\(4\\) scores: \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose A die, a \\(1\\), \\(2\\), \\(3\\) or \\(4\\) scores: \\(\\frac{2}{3}\\). Put the \\(8\\) outcomes over \\(12\\) \\((6 + 6)\\), \\(\\frac{8}{12} = \\frac{2}{3}\\); two dice give \\(36\\) outcomes, so the chance is \\(\\frac{8}{36} = \\frac{2}{9}\\).",
        "misconceptionId": "G7-OTHER:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers choosing a simulation that models a situation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d12-A",
        "description": "Chose A spinner with \\(9\\) equal sectors, \\(1\\) shaded: \\(\\frac{1}{9}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only one order of each pair, \\(4\\) outcomes out of \\(36\\); the pairs (\\(1\\), \\(3\\)) and (\\(3\\), \\(1\\)) both differ by \\(2\\), so \\(8\\) outcomes give \\(\\frac{8}{36} = \\frac{2}{9}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OTHER:d12-B",
        "description": "Chose A spinner with \\(9\\) equal sectors, \\(7\\) shaded: \\(\\frac{7}{9}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the chance that the dice do not differ by \\(2\\) (\\(28\\) of \\(36\\)); a point is scored when they do, \\(\\frac{8}{36} = \\frac{2}{9}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d12-D",
        "description": "Chose A die, a \\(1\\), \\(2\\), \\(3\\) or \\(4\\) scores: \\(\\frac{2}{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Put the \\(8\\) outcomes over \\(12\\) \\((6 + 6)\\), \\(\\frac{8}{12} = \\frac{2}{3}\\); two dice give \\(36\\) outcomes, so the chance is \\(\\frac{8}{36} = \\frac{2}{9}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "tier": "H",
    "question": "The spinner is spun once. What is the probability of the event? Event: red or green<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 309\" width=\"310\" height=\"309\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 18 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 60°, blue 100°, green 140°, yellow 60°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 18 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 60°, blue 100°, green 140°, yellow 60°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"310\" height=\"309\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch3de06c5f-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch3de06c5f-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"154.61\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"154.61\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">18 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 148.23 182.97 L 148.23 72.97 A 110 110 0 0 1 243.49 127.97 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 148.23 182.97 L 243.49 127.97 A 110 110 0 0 1 185.85 286.34 Z\" fill=\"url(#ch3de06c5f-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 148.23 182.97 L 185.85 286.34 A 110 110 0 0 1 52.96 127.97 Z\" fill=\"url(#ch3de06c5f-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"yellow\" d=\"M 148.23 182.97 L 52.96 127.97 A 110 110 0 0 1 148.23 72.97 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"208.23\" y=\"75.05\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"182.33\" y=\"128.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n<text class=\"cat-label\" x=\"260.99\" y=\"238.02\" font-size=\"13\" text-anchor=\"start\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"212.31\" y=\"210.8\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">100°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"274.11\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"95.98\" y=\"231.31\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">140°</text>\n<text class=\"cat-label\" x=\"88.23\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<text class=\"angle\" x=\"114.13\" y=\"128.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Counted \\(2\\) colours out of \\(4\\); the colours cover different numbers of the \\(18\\) equal sectors, red covers \\(3\\) and green covers \\(7\\), so \\(\\frac{10}{18} = \\frac{5}{9}\\).",
        "misconceptionId": "G7-COUNT:d13-A"
      },
      {
        "text": "\\(\\frac{7}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{18}\\). Counted only green (\\(7\\) sectors) and left out red; red or green is \\(3 + 7 = 10\\) sectors, \\(\\frac{10}{18} = \\frac{5}{9}\\).",
        "misconceptionId": "G7-COUNT:d13-B"
      },
      {
        "text": "\\(\\frac{5}{9}\\)",
        "correct": true,
        "feedback": "Correct. Each sector is \\(360 ÷ 18 = 20\\)°, so red (\\(60\\)°) covers \\(3\\) sectors and green (\\(140\\)°) covers \\(7\\). Together that is \\(3 + 7 = 10\\) of the \\(18\\) sectors, and \\(\\frac{10}{18} = \\frac{5}{9}\\)."
      },
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\). Found the probability of the other two colours (blue and yellow, \\(8\\) sectors); red or green covers \\(10\\) of the \\(18\\) sectors, \\(\\frac{5}{9}\\).",
        "misconceptionId": "G7-OTHER:d13-D"
      }
    ],
    "backward": "The theoretical probability of equally likely outcomes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d13-A",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Counting Off-By-One — Counted \\(2\\) colours out of \\(4\\); the colours cover different numbers of the \\(18\\) equal sectors, red covers \\(3\\) and green covers \\(7\\), so \\(\\frac{10}{18} = \\frac{5}{9}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d13-B",
        "description": "Chose \\(\\frac{7}{18}\\)",
        "rootCause": "Counting Off-By-One — Counted only green (\\(7\\) sectors) and left out red; red or green is \\(3 + 7 = 10\\) sectors, \\(\\frac{10}{18} = \\frac{5}{9}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OTHER:d13-D",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found the probability of the other two colours (blue and yellow, \\(8\\) sectors); red or green covers \\(10\\) of the \\(18\\) sectors, \\(\\frac{5}{9}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "tier": "T",
    "question": "Two dice are rolled and the product is a multiple of \\(12\\). Which sum cannot happen? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: product is a multiple of \\(12\\)",
    "options": [
      {
        "text": "a sum of \\(9\\)",
        "correct": true,
        "feedback": "Correct. The pairs that make \\(9\\) are \\(3\\) and \\(6\\), \\(4\\) and \\(5\\) and their reverses, with products \\(18\\) and \\(20\\), and neither is a multiple of \\(12\\); the products \\(12\\), \\(24\\) and \\(36\\) come only from sums of \\(7\\), \\(8\\), \\(10\\) and \\(12\\)."
      },
      {
        "text": "a sum of \\(8\\)",
        "correct": false,
        "feedback": "Chose a sum of \\(8\\). Thought \\(8\\) needed two equal numbers, but \\(2\\) and \\(6\\) give \\(8\\) and their product is \\(12\\), so \\(8\\) can happen.",
        "misconceptionId": "G7-OTHER:d14-B"
      },
      {
        "text": "a sum of \\(10\\)",
        "correct": false,
        "feedback": "Chose a sum of \\(10\\). Thought \\(10\\) was too large, but \\(4\\) and \\(6\\) give \\(10\\) and their product is \\(24\\), a multiple of \\(12\\), so \\(10\\) can happen.",
        "misconceptionId": "G7-MULTIPLES:d14-C"
      },
      {
        "text": "a sum of \\(7\\)",
        "correct": false,
        "feedback": "Chose a sum of \\(7\\). Thought \\(7\\) could not reach \\(12\\), but \\(3\\) and \\(4\\) give \\(7\\) and their product is \\(12\\), so \\(7\\) can happen.",
        "misconceptionId": "G7-OTHER:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers finding which sums cannot happen when a product is a multiple; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d14-B",
        "description": "Chose a sum of \\(8\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Thought \\(8\\) needed two equal numbers, but \\(2\\) and \\(6\\) give \\(8\\) and their product is \\(12\\), so \\(8\\) can happen.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-MULTIPLES:d14-C",
        "description": "Chose a sum of \\(10\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Thought \\(10\\) was too large, but \\(4\\) and \\(6\\) give \\(10\\) and their product is \\(24\\), a multiple of \\(12\\), so \\(10\\) can happen.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-OTHER:d14-D",
        "description": "Chose a sum of \\(7\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Thought \\(7\\) could not reach \\(12\\), but \\(3\\) and \\(4\\) give \\(7\\) and their product is \\(12\\), so \\(7\\) can happen.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "tier": "S",
    "question": "A bag holds \\(19\\) balls numbered \\(1\\) to \\(19\\). One is picked at random. Find the probability that its number is not prime. List: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\), \\(17\\), \\(18\\), \\(19\\) Event: prime",
    "options": [
      {
        "text": "\\(\\frac{12}{19}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{19}\\). Left \\(19\\) out of the primes, making \\(7\\); \\(19\\) is prime too, so there are \\(8\\) primes and \\(11\\) balls that are not prime, \\(\\frac{11}{19}\\).",
        "misconceptionId": "G7-PROBTOTAL:d15-A"
      },
      {
        "text": "\\(\\frac{8}{19}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{19}\\). Gave the probability of a prime number itself; not prime is every other ball, \\(19 − 8 = 11\\), so \\(\\frac{11}{19}\\).",
        "misconceptionId": "G7-COMPLEMENT:d15-B"
      },
      {
        "text": "\\(\\frac{10}{19}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{19}\\). Counted \\(1\\) as a prime, making \\(9\\) primes; \\(1\\) is not prime, so there are \\(8\\) primes and \\(19 − 8 = 11\\) balls that are not prime, \\(\\frac{11}{19}\\).",
        "misconceptionId": "G7-PROBTOTAL:d15-C"
      },
      {
        "text": "\\(\\frac{11}{19}\\)",
        "correct": true,
        "feedback": "Correct. The primes are \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\) and \\(19\\), which is \\(8\\) balls, so \\(19 − 8 = 11\\) balls are not prime and the probability is \\(\\frac{11}{19}\\)."
      }
    ],
    "backward": "No Stage 7 source covers the probability of not an event from a list of outcomes; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d15-A",
        "description": "Chose \\(\\frac{12}{19}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Left \\(19\\) out of the primes, making \\(7\\); \\(19\\) is prime too, so there are \\(8\\) primes and \\(11\\) balls that are not prime, \\(\\frac{11}{19}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d15-B",
        "description": "Chose \\(\\frac{8}{19}\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave the probability of a prime number itself; not prime is every other ball, \\(19 − 8 = 11\\), so \\(\\frac{11}{19}\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d15-C",
        "description": "Chose \\(\\frac{10}{19}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted \\(1\\) as a prime, making \\(9\\) primes; \\(1\\) is not prime, so there are \\(8\\) primes and \\(19 − 8 = 11\\) balls that are not prime, \\(\\frac{11}{19}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "tier": "S",
    "question": "The chart shows the first spins. Meena uses it to estimate the reds in the next \\(150\\) spins. Which step is the first wrong? Step 1: \\(18 + 22 + 10 = 50\\) Step 2: \\(18 ÷ 50 = 0.36\\) Step 3: \\(0.36 × 100 = 36\\) Step 4: About \\(36\\) reds are expected<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 278 336\" width=\"278\" height=\"336\" role=\"img\" aria-label=\"A vertical bar chart titled “Results of the first spins”, showing spins for red, blue and green; one square is 2 spins and the axis is numbered every 2 from 0 to 24; values: red 18, blue 22, green 10.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Results of the first spins”, showing spins for red, blue and green; one square is 2 spins and the axis is numbered every 2 from 0 to 24; values: red 18, blue 22, green 10.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"278\" height=\"336\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"138.9\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of the first spins</text>\n<line class=\"grid\" x1=\"66.34\" y1=\"304\" x2=\"234.34\" y2=\"304\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"284\" x2=\"234.34\" y2=\"284\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"264\" x2=\"234.34\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"244\" x2=\"234.34\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"224\" x2=\"234.34\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"204\" x2=\"234.34\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"184\" x2=\"234.34\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"164\" x2=\"234.34\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"144\" x2=\"234.34\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"124\" x2=\"234.34\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"104\" x2=\"234.34\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"84\" x2=\"234.34\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"66.34\" y1=\"64\" x2=\"234.34\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"43.46\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">spins</text>\n<text class=\"tick\" x=\"60.34\" y=\"308\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"60.34\" y=\"288\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"60.34\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"60.34\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"60.34\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"60.34\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"60.34\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"60.34\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"60.34\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"60.34\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"60.34\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"60.34\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"60.34\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"cat-label\" x=\"94.34\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"cat-label\" x=\"150.34\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"cat-label\" x=\"206.34\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<rect class=\"bar\" data-cat=\"red\" x=\"78.34\" y=\"124\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" x=\"134.34\" y=\"84\" width=\"32\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"green\" x=\"190.34\" y=\"204\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"66.34\" y1=\"304\" x2=\"234.34\" y2=\"304\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"66.34\" y1=\"304\" x2=\"66.34\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Step 1: \\(18 + 22 + 10 = 50\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(18 + 22 + 10 = 50\\). This step is right; the bars show \\(18\\), \\(22\\) and \\(10\\) spins, which add to \\(50\\) spins. The first wrong step is the one that multiplies by the wrong number of spins.",
        "misconceptionId": "G7-EXPPROB:d16-A"
      },
      {
        "text": "Step 3: \\(0.36 × 100 = 36\\)",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) and \\(2\\) are right (\\(50\\) spins, relative frequency \\(0.36\\)), but Step 3 multiplies by \\(100\\); the estimate is for the next \\(150\\) spins, so \\(0.36 × 150 = 54\\) reds."
      },
      {
        "text": "Step 2: \\(18 ÷ 50 = 0.36\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(18 ÷ 50 = 0.36\\). This step is right; red came up \\(18\\) times in \\(50\\) spins, so the relative frequency of red is \\(0.36\\). The first wrong step is the one that uses it for the next spins.",
        "misconceptionId": "G7-EXPPROB:d16-C"
      },
      {
        "text": "Step 4: About \\(36\\) reds are expected",
        "correct": false,
        "feedback": "Chose Step 4: About \\(36\\) reds are expected. This step only repeats the result of Step 3; the first wrong step is Step 3, which multiplies by \\(100\\) instead of \\(150\\).",
        "misconceptionId": "G7-STEP:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers spotting the first wrong step in an estimate from a chart; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:d16-A",
        "description": "Chose Step 1: \\(18 + 22 + 10 = 50\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — This step is right; the bars show \\(18\\), \\(22\\) and \\(10\\) spins, which add to \\(50\\) spins.",
        "remediation": "The first wrong step is the one that multiplies by the wrong number of spins."
      },
      {
        "misconceptionId": "G7-EXPPROB:d16-C",
        "description": "Chose Step 2: \\(18 ÷ 50 = 0.36\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — This step is right; red came up \\(18\\) times in \\(50\\) spins, so the relative frequency of red is \\(0.36\\).",
        "remediation": "The first wrong step is the one that uses it for the next spins."
      },
      {
        "misconceptionId": "G7-STEP:d16-D",
        "description": "Chose Step 4: About \\(36\\) reds are expected",
        "rootCause": "Error Location Misidentified — This step only repeats the result of Step 3; the first wrong step is Step 3, which multiplies by \\(100\\) instead of \\(150\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "tier": "H",
    "question": "Two dice are rolled. How many outcomes have a sum that is a prime number? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: sum is prime",
    "options": [
      {
        "text": "\\(15\\) outcomes",
        "correct": true,
        "feedback": "Correct. The prime sums are \\(2\\), \\(3\\), \\(5\\), \\(7\\) and \\(11\\). They can be made in \\(1\\), \\(2\\), \\(4\\), \\(6\\) and \\(2\\) ways, so there are \\(1 + 2 + 4 + 6 + 2 = 15\\) outcomes."
      },
      {
        "text": "\\(21\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(21\\) outcomes. Counted the outcomes whose sum is not a prime number \\((36 − 15 = 21)\\); the question asks for the prime sums, which are \\(15\\) outcomes.",
        "misconceptionId": "G7-WRONGQ:d17-B"
      },
      {
        "text": "\\(5\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(5\\) outcomes. Counted the \\(5\\) prime sums \\(2\\), \\(3\\), \\(5\\), \\(7\\) and \\(11\\) once each; each sum can be made in several ways, \\(1 + 2 + 4 + 6 + 2 = 15\\) outcomes.",
        "misconceptionId": "G7-PROBEVENT:d17-C"
      },
      {
        "text": "\\(12\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(12\\) outcomes. Left out the sums \\(2\\) and \\(11\\) \\((2 + 4 + 6 = 12)\\); \\(2\\) is prime and \\(11\\) is prime, so they are counted too, \\(1 + 2 + 4 + 6 + 2 = 15\\) outcomes.",
        "misconceptionId": "G7-COUNT:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers counting outcomes with one condition; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d17-B",
        "description": "Chose \\(21\\) outcomes",
        "rootCause": "Wrong Value Reported — Counted the outcomes whose sum is not a prime number \\((36 − 15 = 21)\\); the question asks for the prime sums, which are \\(15\\) outcomes.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d17-C",
        "description": "Chose \\(5\\) outcomes",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the \\(5\\) prime sums \\(2\\), \\(3\\), \\(5\\), \\(7\\) and \\(11\\) once each; each sum can be made in several ways, \\(1 + 2 + 4 + 6 + 2 = 15\\) outcomes.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-COUNT:d17-D",
        "description": "Chose \\(12\\) outcomes",
        "rootCause": "Counting Off-By-One — Left out the sums \\(2\\) and \\(11\\) \\((2 + 4 + 6 = 12)\\); \\(2\\) is prime and \\(11\\) is prime, so they are counted too, \\(1 + 2 + 4 + 6 + 2 = 15\\) outcomes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "tier": "H",
    "question": "Two dice are rolled. Find the probability that the product is a multiple of \\(6\\). List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: product is a multiple of \\(6\\)",
    "options": [
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\). Found the probability that the product is not a multiple of \\(6\\) (\\(21\\) of \\(36\\)); the question asks for a multiple of \\(6\\), \\(\\frac{15}{36} = \\frac{5}{12}\\).",
        "misconceptionId": "G7-WRONGQ:d18-A"
      },
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7}\\). Put the \\(15\\) favourable outcomes over the \\(21\\) that are not favourable; a probability puts them over all \\(36\\) outcomes, \\(\\frac{15}{36} = \\frac{5}{12}\\).",
        "misconceptionId": "G7-PROBTOTAL:d18-B"
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. A product of \\(6\\) needs a \\(2\\) and a \\(3\\) in its factors; counting the pairs gives \\(15\\) of the \\(36\\) outcomes (for example (\\(2\\), \\(3\\)), (\\(3\\), \\(2\\)), (\\(6\\), \\(1\\)), (\\(6\\), \\(6\\)), (\\(4\\), \\(3\\))), so the probability is \\(\\frac{15}{36} = \\frac{5}{12}\\)."
      },
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{9}\\). Counted each pair once, \\(8\\) pairs such as (\\(2\\), \\(3\\)), and missed the other order; the \\(36\\) outcomes are ordered, so \\(15\\) are favourable and \\(\\frac{15}{36} = \\frac{5}{12}\\).",
        "misconceptionId": "G7-MEDIANORDER:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the probability from a count of favourable pairs; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d18-A",
        "description": "Chose \\(\\frac{7}{12}\\)",
        "rootCause": "Wrong Value Reported — Found the probability that the product is not a multiple of \\(6\\) (\\(21\\) of \\(36\\)); the question asks for a multiple of \\(6\\), \\(\\frac{15}{36} = \\frac{5}{12}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d18-B",
        "description": "Chose \\(\\frac{5}{7}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(15\\) favourable outcomes over the \\(21\\) that are not favourable; a probability puts them over all \\(36\\) outcomes, \\(\\frac{15}{36} = \\frac{5}{12}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:d18-D",
        "description": "Chose \\(\\frac{2}{9}\\)",
        "rootCause": "Median Taken Without Ordering the Data — Counted each pair once, \\(8\\) pairs such as (\\(2\\), \\(3\\)), and missed the other order; the \\(36\\) outcomes are ordered, so \\(15\\) are favourable and \\(\\frac{15}{36} = \\frac{5}{12}\\).",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "tier": "H",
    "question": "Two spinners are spun, one numbered \\(10\\), \\(20\\), \\(30\\), \\(40\\) and one numbered \\(10\\), \\(20\\), \\(30\\), \\(40\\), \\(50\\). Find the probability that at least one number is greater than \\(30\\), as a percentage. Spinner A: \\(10\\), \\(20\\), \\(30\\), \\(40\\) Spinner B: \\(10\\), \\(20\\), \\(30\\), \\(40\\), \\(50\\) Event: at least one is greater than \\(30\\)",
    "options": [
      {
        "text": "\\(45\\%\\)",
        "correct": false,
        "feedback": "Chose \\(45\\%\\). Found the chance that neither number is greater than \\(30\\) (\\(3 × 3 = 9\\) of the \\(20\\) pairs, \\(45\\%\\)) and stopped; at least one is the rest, \\(100 − 45 = 55\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:d19-A"
      },
      {
        "text": "\\(65\\%\\)",
        "correct": false,
        "feedback": "Chose \\(65\\%\\). Added the two chances, \\(\\frac{1}{4} + \\frac{2}{5}\\), which is \\(65\\%\\); the pairs where both numbers are greater than \\(30\\) are counted twice, so the answer is \\(55\\%\\).",
        "misconceptionId": "G7-OVERLAP:d19-B"
      },
      {
        "text": "\\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\). Found only the pairs where both numbers are greater than \\(30\\) (\\(1 × 2 = 2\\) of the \\(20\\) pairs, \\(10\\%\\)); at least one also includes the pairs where just one is, \\(55\\%\\).",
        "misconceptionId": "G7-OVERLAP:d19-C"
      },
      {
        "text": "\\(55\\%\\)",
        "correct": true,
        "feedback": "Correct. A number is not greater than \\(30\\) for \\(3\\) of the \\(4\\) values on Spinner A and \\(3\\) of the \\(5\\) on Spinner B, so neither is greater than \\(30\\) in \\(3 × 3 = 9\\) of the \\(4 × 5 = 20\\) pairs; at least one is in \\(20 − 9 = 11\\) pairs, which is \\(\\frac{11}{20}\\) and \\(55\\%\\)."
      }
    ],
    "backward": "No Stage 7 source covers at least one in two stages as \\(1\\) minus none; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPLEMENT:d19-A",
        "description": "Chose \\(45\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the chance that neither number is greater than \\(30\\) (\\(3 × 3 = 9\\) of the \\(20\\) pairs, \\(45\\%\\)) and stopped; at least one is the rest, \\(100 − 45 = 55\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-OVERLAP:d19-B",
        "description": "Chose \\(65\\%\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two chances, \\(\\frac{1}{4} + \\frac{2}{5}\\), which is \\(65\\%\\); the pairs where both numbers are greater than \\(30\\) are counted twice, so the answer is \\(55\\%\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:d19-C",
        "description": "Chose \\(10\\%\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found only the pairs where both numbers are greater than \\(30\\) (\\(1 × 2 = 2\\) of the \\(20\\) pairs, \\(10\\%\\)); at least one also includes the pairs where just one is, \\(55\\%\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "tier": "H",
    "question": "Two groups spin the spinner. Which group has the relative frequency of red or blue nearer the theoretical probability? Event: red or blue Counts A: red \\(19\\), blue \\(12\\), green \\(19\\) Counts B: red \\(40\\), blue \\(30\\), green \\(30\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 319 328\" width=\"319\" height=\"328\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 8 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 135°, blue 90°, green 135°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 8 equal sectors, with sectors for red, blue and green, drawn clockwise from the top in that order; angles: red 135°, blue 90°, green 135°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"319\" height=\"328\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chee0410f2-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chee0410f2-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"159.11\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"159.11\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">8 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 167.17 174 L 167.17 64 A 110 110 0 0 1 244.95 251.78 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 167.17 174 L 244.95 251.78 A 110 110 0 0 1 89.38 251.78 Z\" fill=\"url(#chee0410f2-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 167.17 174 L 89.38 251.78 A 110 110 0 0 1 167.17 64 Z\" fill=\"url(#chee0410f2-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"278.03\" y=\"124.08\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"230.17\" y=\"152.4\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">135°</text>\n<text class=\"cat-label\" x=\"167.17\" y=\"308\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"167.17\" y=\"246.7\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"124.08\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"104.16\" y=\"152.4\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">135°</text>\n</svg></div>",
    "options": [
      {
        "text": "Group B: \\(0.70\\)",
        "correct": false,
        "feedback": "Chose Group B: \\(0.70\\). Group B did more spins \\((100)\\) and got \\(70\\) red or blue \\((0.70)\\), which is \\(0.075\\) above the theoretical \\(\\frac{5}{8} = 0.625\\); Group A's \\(0.62\\) is only \\(0.005\\) below, so more spins do not make Group B nearer.",
        "misconceptionId": "G7-EXPPROB:d20-A"
      },
      {
        "text": "Group A: \\(0.62\\)",
        "correct": true,
        "feedback": "Correct. Red at \\(135\\)° is \\(3\\) of the \\(8\\) sectors and blue at \\(90\\)° is \\(2\\), so the theoretical probability of red or blue is \\(\\frac{5}{8} = 0.625\\). Group A: \\(31 ÷ 50 = 0.62\\), which is \\(0.005\\) away; Group B: \\(70 ÷ 100 = 0.70\\), which is \\(0.075\\) away. Group A is nearer."
      },
      {
        "text": "Group B: \\(0.30\\)",
        "correct": false,
        "feedback": "Chose Group B: \\(0.30\\). Gave Group B's relative frequency of green \\((30 ÷ 100 = 0.30)\\); the question is about red or blue, \\(40 + 30 = 70\\) of \\(100\\), which is \\(0.70\\) and farther from \\(\\frac{5}{8}\\) than Group A.",
        "misconceptionId": "G7-COMPLEMENT:d20-C"
      },
      {
        "text": "Group A: \\(0.38\\)",
        "correct": false,
        "feedback": "Chose Group A: \\(0.38\\). Gave Group A's relative frequency of green \\((19 ÷ 50 = 0.38)\\), the complement of red or blue; red or blue is \\(19 + 12 = 31\\) spins, so \\(31 ÷ 50 = 0.62\\).",
        "misconceptionId": "G7-COMPLEMENT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two experiments with the theoretical probability of a two-outcome event; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXPPROB:d20-A",
        "description": "Chose Group B: \\(0.70\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Group B did more spins \\((100)\\) and got \\(70\\) red or blue \\((0.70)\\), which is \\(0.075\\) above the theoretical \\(\\frac{5}{8} = 0.625\\); Group A's \\(0.62\\) is only \\(0.005\\) below, so more spins do not make Group B nearer.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d20-C",
        "description": "Chose Group B: \\(0.30\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave Group B's relative frequency of green \\((30 ÷ 100 = 0.30)\\); the question is about red or blue, \\(40 + 30 = 70\\) of \\(100\\), which is \\(0.70\\) and farther from \\(\\frac{5}{8}\\) than Group A.",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d20-D",
        "description": "Chose Group A: \\(0.38\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Gave Group A's relative frequency of green \\((19 ÷ 50 = 0.38)\\), the complement of red or blue; red or blue is \\(19 + 12 = 31\\) spins, so \\(31 ÷ 50 = 0.62\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Listing outcomes of combined events",
    "question": "At a school fair, the sum of two spinner numbers is the score. How many outcomes give a score that is a prime number? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: sum is prime",
    "options": [
      {
        "text": "\\(15\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(15\\) outcomes. Counted the outcomes with an odd sum; odd sums such as \\(9\\) are not prime and the sum \\(2\\) is prime but even, so the prime sums give \\(1 + 2 + 4 + 5 + 1 = 13\\) outcomes.",
        "misconceptionId": "G7-PROBTOTAL:r1-A"
      },
      {
        "text": "\\(9\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(9\\) outcomes. Counted the outcomes where both numbers are prime \\((3 × 3 = 9)\\); the sum must be prime, not the numbers, so \\(1 + 2 + 4 + 5 + 1 = 13\\) outcomes.",
        "misconceptionId": "G7-WRONGQ:r1-B"
      },
      {
        "text": "\\(13\\) outcomes",
        "correct": true,
        "feedback": "Correct. The sums run from \\(2\\) to \\(11\\) and the prime sums are \\(2\\), \\(3\\), \\(5\\), \\(7\\) and \\(11\\). They can be made in \\(1\\), \\(2\\), \\(4\\), \\(5\\) and \\(1\\) ways, so there are \\(1 + 2 + 4 + 5 + 1 = 13\\) outcomes."
      },
      {
        "text": "\\(17\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(17\\) outcomes. Counted the outcomes whose sum is not a prime number \\((30 − 13 = 17)\\); the question asks for the prime sums, which are \\(13\\) outcomes.",
        "misconceptionId": "G7-WRONGQ:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting outcomes with one condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:r1-A",
        "description": "Chose \\(15\\) outcomes",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the outcomes with an odd sum; odd sums such as \\(9\\) are not prime and the sum \\(2\\) is prime but even, so the prime sums give \\(1 + 2 + 4 + 5 + 1 = 13\\) outcomes.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-WRONGQ:r1-B",
        "description": "Chose \\(9\\) outcomes",
        "rootCause": "Wrong Value Reported — Counted the outcomes where both numbers are prime \\((3 × 3 = 9)\\); the sum must be prime, not the numbers, so \\(1 + 2 + 4 + 5 + 1 = 13\\) outcomes.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:r1-D",
        "description": "Chose \\(17\\) outcomes",
        "rootCause": "Wrong Value Reported — Counted the outcomes whose sum is not a prime number \\((30 − 13 = 17)\\); the question asks for the prime sums, which are \\(13\\) outcomes.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two spinners each show the numbers \\(1\\) to \\(6\\) and are spun together. What is the probability of a product that is a multiple of \\(8\\)? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) Event: product is a multiple of \\(8\\)",
    "options": [
      {
        "text": "\\(\\frac{31}{36}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{31}{36}\\). Found the probability that the product is not a multiple of \\(8\\) (\\(31\\) of \\(36\\)); the question asks for a multiple of \\(8\\), \\(\\frac{5}{36}\\).",
        "misconceptionId": "G7-WRONGQ:r2-A"
      },
      {
        "text": "\\(\\frac{1}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{18}\\). Counted only the pairs with a product of exactly \\(8\\), (\\(2\\), \\(4\\)) and (\\(4\\), \\(2\\)), \\(2\\) of \\(36\\); products such as \\(16\\) and \\(24\\) are multiples of \\(8\\) too, so \\(5\\) of \\(36\\) are favourable.",
        "misconceptionId": "G7-COUNT:r2-B"
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\). Counted the pair (\\(4\\), \\(4\\)) twice, \\(6\\) pairs instead of \\(5\\); each pair is one outcome, so \\(5\\) of the \\(36\\) outcomes are favourable, \\(\\frac{5}{36}\\).",
        "misconceptionId": "G7-PROBEVENT:r2-C"
      },
      {
        "text": "\\(\\frac{5}{36}\\)",
        "correct": true,
        "feedback": "Correct. A multiple of \\(8\\) needs three factors of \\(2\\): (\\(2\\), \\(4\\)), (\\(4\\), \\(2\\)), (\\(4\\), \\(4\\)), (\\(4\\), \\(6\\)) and (\\(6\\), \\(4\\)) give \\(8\\), \\(8\\), \\(16\\), \\(24\\) and \\(24\\), so \\(5\\) of the \\(6 × 6 = 36\\) outcomes are favourable and the probability is \\(\\frac{5}{36}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability from a count of favourable pairs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r2-A",
        "description": "Chose \\(\\frac{31}{36}\\)",
        "rootCause": "Wrong Value Reported — Found the probability that the product is not a multiple of \\(8\\) (\\(31\\) of \\(36\\)); the question asks for a multiple of \\(8\\), \\(\\frac{5}{36}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COUNT:r2-B",
        "description": "Chose \\(\\frac{1}{18}\\)",
        "rootCause": "Counting Off-By-One — Counted only the pairs with a product of exactly \\(8\\), (\\(2\\), \\(4\\)) and (\\(4\\), \\(2\\)), \\(2\\) of \\(36\\); products such as \\(16\\) and \\(24\\) are multiples of \\(8\\) too, so \\(5\\) of \\(36\\) are favourable.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r2-C",
        "description": "Chose \\(\\frac{1}{6}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the pair (\\(4\\), \\(4\\)) twice, \\(6\\) pairs instead of \\(5\\); each pair is one outcome, so \\(5\\) of the \\(36\\) outcomes are favourable, \\(\\frac{5}{36}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "Two spinners are spun, one numbered \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(10\\) and one numbered \\(2\\), \\(4\\), \\(6\\), \\(8\\). Find the probability that at least one number is greater than \\(2\\), as a percentage. Spinner A: \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(10\\) Spinner B: \\(2\\), \\(4\\), \\(6\\), \\(8\\) Event: at least one is greater than \\(2\\)",
    "options": [
      {
        "text": "\\(95\\%\\)",
        "correct": true,
        "feedback": "Correct. A number is not greater than \\(2\\) for \\(1\\) of the \\(5\\) values on Spinner A and \\(1\\) of the \\(4\\) on Spinner B, so neither is greater than \\(2\\) in \\(1 × 1 = 1\\) of the \\(5 × 4 = 20\\) pairs; at least one is in \\(20 − 1 = 19\\) pairs, which is \\(\\frac{19}{20}\\) and \\(95\\%\\)."
      },
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Counted only the pairs where exactly one number is greater than \\(2\\) (\\(4 × 1 + 1 × 3 = 7\\) of the \\(20\\) pairs); the pairs where both are greater than \\(2\\) count as well, so the answer is \\(95\\%\\).",
        "misconceptionId": "G7-OVERLAP:r3-B"
      },
      {
        "text": "\\(5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(5\\%\\). Found the chance that neither number is greater than \\(2\\) (only the pair \\(2\\) and \\(2\\), \\(1\\) of the \\(20\\) pairs, \\(5\\%\\)) and stopped; at least one is the rest, \\(100 − 5 = 95\\%\\).",
        "misconceptionId": "G7-COMPLEMENT:r3-C"
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). Gave the chance for Spinner A alone (\\(4\\) of its \\(5\\) numbers, \\(80\\%\\)); Spinner B can also show a number greater than \\(2\\), so the answer is \\(95\\%\\).",
        "misconceptionId": "G7-ONESTAGE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for at least one in two stages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r3-B",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the pairs where exactly one number is greater than \\(2\\) (\\(4 × 1 + 1 × 3 = 7\\) of the \\(20\\) pairs); the pairs where both are greater than \\(2\\) count as well, so the answer is \\(95\\%\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:r3-C",
        "description": "Chose \\(5\\%\\)",
        "rootCause": "Complement Rule Not Used (Probability of Not Happening) — Found the chance that neither number is greater than \\(2\\) (only the pair \\(2\\) and \\(2\\), \\(1\\) of the \\(20\\) pairs, \\(5\\%\\)) and stopped; at least one is the rest, \\(100 − 5 = 95\\%\\).",
        "remediation": "P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others."
      },
      {
        "misconceptionId": "G7-ONESTAGE:r3-D",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Only One Stage Counted (Combined Events) — Gave the chance for Spinner A alone (\\(4\\) of its \\(5\\) numbers, \\(80\\%\\)); Spinner B can also show a number greater than \\(2\\), so the answer is \\(95\\%\\).",
        "remediation": "Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "Two spinners are spun, one numbered \\(1\\) to \\(3\\) and one numbered \\(1\\) to \\(4\\). Find the probability that one or both numbers are greater than \\(1\\). Spinner A: \\(1\\), \\(2\\), \\(3\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Event: at least one is greater than \\(1\\)",
    "options": [
      {
        "text": "\\(\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{12}\\). Found that neither number is greater than \\(1\\) (only the pair \\(1\\) and \\(1\\), \\(1\\) of the \\(12\\) pairs) and stopped; at least one is greater than \\(1\\) in the rest, \\(\\frac{11}{12}\\).",
        "misconceptionId": "G7-OVERLAP:r4-A"
      },
      {
        "text": "\\(\\frac{11}{12}\\)",
        "correct": true,
        "feedback": "Correct. A number is not greater than \\(1\\) for \\(1\\) of the \\(3\\) values on Spinner A and \\(1\\) of the \\(4\\) on Spinner B, so neither is greater than \\(1\\) in \\(1 × 1 = 1\\) of the \\(3 × 4 = 12\\) pairs, and at least one is in the other \\(11\\) pairs, which is \\(\\frac{11}{12}\\)."
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Counted only the pairs where exactly one number is greater than \\(1\\) (\\(2 × 1 + 1 × 3 = 5\\) of the \\(12\\) pairs); the pairs where both are greater than \\(1\\) count as well, so the answer is \\(\\frac{11}{12}\\).",
        "misconceptionId": "G7-OVERLAP:r4-C"
      },
      {
        "text": "\\(\\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{7}\\). Used \\(3 + 4 = 7\\) as the number of outcomes; two spinners give \\(3 × 4 = 12\\) pairs, and \\(11\\) of them have a number greater than \\(1\\), \\(\\frac{11}{12}\\).",
        "misconceptionId": "G7-PAIRS:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for at least one in two stages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r4-A",
        "description": "Chose \\(\\frac{1}{12}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found that neither number is greater than \\(1\\) (only the pair \\(1\\) and \\(1\\), \\(1\\) of the \\(12\\) pairs) and stopped; at least one is greater than \\(1\\) in the rest, \\(\\frac{11}{12}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-OVERLAP:r4-C",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the pairs where exactly one number is greater than \\(1\\) (\\(2 × 1 + 1 × 3 = 5\\) of the \\(12\\) pairs); the pairs where both are greater than \\(1\\) count as well, so the answer is \\(\\frac{11}{12}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-PAIRS:r4-D",
        "description": "Chose \\(\\frac{6}{7}\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Used \\(3 + 4 = 7\\) as the number of outcomes; two spinners give \\(3 × 4 = 12\\) pairs, and \\(11\\) of them have a number greater than \\(1\\), \\(\\frac{11}{12}\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "Two teams spin the spinner many times. The double bar chart shows green and the other colours. Which team has the relative frequency of green nearer the theoretical probability? Spinner: green, blue, green, green, red, green, blue, green Event: green<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 420\" width=\"222\" height=\"420\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Results of two teams”, showing spins for green and other, with two bars for each: Team A and Team B; one square is 2 spins and the axis is numbered every 2 from 0 to 30; Team A: green 28, other 22; Team B: green 26, other 14.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Results of two teams”, showing spins for green and other, with two bars for each: Team A and Team B; one square is 2 spins and the axis is numbered every 2 from 0 to 30; Team A: green 28, other 22; Team B: green 26, other 14.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"222\" height=\"420\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch2cae3571-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"111\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Results of two teams</text>\n<rect class=\"swatch\" data-series=\"Team A\" x=\"37.36\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"57.36\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Team A\" fill=\"#1f2937\">Team A</text>\n<rect class=\"swatch\" data-series=\"Team B\" x=\"120\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch2cae3571-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"140\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Team B\" fill=\"#1f2937\">Team B</text>\n<line class=\"grid\" x1=\"50.44\" y1=\"388\" x2=\"194.44\" y2=\"388\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"368\" x2=\"194.44\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"348\" x2=\"194.44\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"328\" x2=\"194.44\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"308\" x2=\"194.44\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"288\" x2=\"194.44\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"268\" x2=\"194.44\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"248\" x2=\"194.44\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"228\" x2=\"194.44\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"208\" x2=\"194.44\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"188\" x2=\"194.44\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"168\" x2=\"194.44\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"148\" x2=\"194.44\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"128\" x2=\"194.44\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"108\" x2=\"194.44\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"50.44\" y1=\"88\" x2=\"194.44\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"27.56\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">spins</text>\n<text class=\"tick\" x=\"44.44\" y=\"392\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"44.44\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"44.44\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"44.44\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"44.44\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"44.44\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"44.44\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"44.44\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"44.44\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"44.44\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"44.44\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"44.44\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"44.44\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"44.44\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"44.44\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"44.44\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"86.44\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"cat-label\" x=\"158.44\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"other\" fill=\"#1f2937\">other</text>\n<rect class=\"bar\" data-cat=\"green\" data-series=\"Team A\" x=\"62.44\" y=\"108\" width=\"24\" height=\"280\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"green\" data-series=\"Team B\" x=\"86.44\" y=\"128\" width=\"24\" height=\"260\" fill=\"url(#ch2cae3571-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"other\" data-series=\"Team A\" x=\"134.44\" y=\"168\" width=\"24\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"other\" data-series=\"Team B\" x=\"158.44\" y=\"248\" width=\"24\" height=\"140\" fill=\"url(#ch2cae3571-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"50.44\" y1=\"388\" x2=\"194.44\" y2=\"388\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"50.44\" y1=\"388\" x2=\"50.44\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Team B: \\(0.09\\)",
        "correct": false,
        "feedback": "Chose Team B: \\(0.09\\). Gave the gap between the two teams \\((0.65 − 0.56 = 0.09)\\) and not a relative frequency; Team B's relative frequency of green is \\(26 ÷ 40 = 0.65\\).",
        "misconceptionId": "G7-PROBEVENT:r5-A"
      },
      {
        "text": "Team A: \\(0.56\\)",
        "correct": false,
        "feedback": "Chose Team A: \\(0.56\\). Team A got \\(28\\) greens in \\(50\\) spins \\((0.56)\\), which is \\(0.065\\) below the theoretical \\(\\frac{5}{8} = 0.625\\); Team B got \\(26\\) greens in \\(40\\) spins \\((0.65)\\), only \\(0.025\\) above, so Team B is nearer.",
        "misconceptionId": "G7-EXPPROB:r5-B"
      },
      {
        "text": "Team B: \\(0.63\\)",
        "correct": false,
        "feedback": "Chose Team B: \\(0.63\\). Gave the theoretical probability \\(\\frac{5}{8}\\) rounded to \\(2\\) places and not Team B's relative frequency; Team B got \\(26\\) greens in \\(40\\) spins, \\(26 ÷ 40 = 0.65\\).",
        "misconceptionId": "G7-EXPPROB:r5-C"
      },
      {
        "text": "Team B: \\(0.65\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) of the \\(8\\) sectors are green, so the theoretical probability is \\(\\frac{5}{8} = 0.625\\). Team A: \\(28 ÷ 50 = 0.56\\), which is \\(0.065\\) away; Team B: \\(26 ÷ 40 = 0.65\\), which is \\(0.025\\) away. Team B is nearer."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two experiments on a double bar chart with the theoretical probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:r5-A",
        "description": "Chose Team B: \\(0.09\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Gave the gap between the two teams \\((0.65 − 0.56 = 0.09)\\) and not a relative frequency; Team B's relative frequency of green is \\(26 ÷ 40 = 0.65\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-EXPPROB:r5-B",
        "description": "Chose Team A: \\(0.56\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Team A got \\(28\\) greens in \\(50\\) spins \\((0.56)\\), which is \\(0.065\\) below the theoretical \\(\\frac{5}{8} = 0.625\\); Team B got \\(26\\) greens in \\(40\\) spins \\((0.65)\\), only \\(0.025\\) above, so Team B is nearer.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G7-EXPPROB:r5-C",
        "description": "Chose Team B: \\(0.63\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Gave the theoretical probability \\(\\frac{5}{8}\\) rounded to \\(2\\) places and not Team B's relative frequency; Team B got \\(26\\) greens in \\(40\\) spins, \\(26 ÷ 40 = 0.65\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: probability with two ideas",
    "question": "Two spinners each have \\(5\\) equal sectors numbered \\(1\\) to \\(5\\). In a game played \\(100\\) times, Asha finds how many plays are expected to show at least one \\(5\\). Which is the first wrong step? Spinner A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Spinner B: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) Event: at least one is \\(5\\) Step 1: \\(5 × 5 = 25\\) outcomes Step 2: \\(25 − (4 + 4) = 17\\) outcomes with at least one \\(5\\) Step 3: \\(\\frac{17}{25} × 100 = 68\\) plays",
    "options": [
      {
        "text": "Step 3: \\(\\frac{17}{25} × 100 = 68\\) plays",
        "correct": false,
        "feedback": "Chose Step 3: \\(\\frac{17}{25} × 100 = 68\\) plays. Doubted multiplying by \\(100\\) for a game of \\(100\\) plays; \\(\\frac{17}{25}\\) of \\(100\\) is \\(68\\), so this line follows from the \\(17\\) outcomes of Step 2 and the first fault comes earlier.",
        "misconceptionId": "G7-STEP:r6-A"
      },
      {
        "text": "Step 2: \\(25 − (4 + 4) = 17\\) outcomes with at least one \\(5\\)",
        "correct": true,
        "feedback": "Correct. The outcomes with no \\(5\\) are \\(4 × 4 = 16\\), not \\(4 + 4 = 8\\), so at least one \\(5\\) is \\(25 − 16 = 9\\) outcomes, and Step 2 is the first wrong step."
      },
      {
        "text": "Step 1: \\(5 × 5 = 25\\) outcomes",
        "correct": false,
        "feedback": "Chose Step 1: \\(5 × 5 = 25\\) outcomes. Thought (\\(1\\), \\(5\\)) and (\\(5\\), \\(1\\)) are one outcome, so fewer than \\(25\\); each ordered pair is a different outcome of the two spinners, so Step 1 is right.",
        "misconceptionId": "G7-STEP:r6-C"
      },
      {
        "text": "No step is wrong: \\(\\frac{17}{25} × 100 = 68\\) plays",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(\\frac{17}{25} × 100 = 68\\) plays. Each line follows from the one before it, but Step 2 takes away \\(4 + 4 = 8\\) for no \\(5\\) where there are \\(4 × 4 = 16\\), so \\(9\\) outcomes show a \\(5\\) and the expected number is \\(\\frac{9}{25} × 100 = 36\\) plays.",
        "misconceptionId": "G7-STEP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a working that finds at least one as \\(1\\) minus none.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r6-A",
        "description": "Chose Step 3: \\(\\frac{17}{25} × 100 = 68\\) plays",
        "rootCause": "Error Location Misidentified — Doubted multiplying by \\(100\\) for a game of \\(100\\) plays; \\(\\frac{17}{25}\\) of \\(100\\) is \\(68\\), so this line follows from the \\(17\\) outcomes of Step 2 and the first fault comes earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r6-C",
        "description": "Chose Step 1: \\(5 × 5 = 25\\) outcomes",
        "rootCause": "Error Location Misidentified — Thought (\\(1\\), \\(5\\)) and (\\(5\\), \\(1\\)) are one outcome, so fewer than \\(25\\); each ordered pair is a different outcome of the two spinners, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r6-D",
        "description": "Chose No step is wrong: \\(\\frac{17}{25} × 100 = 68\\) plays",
        "rootCause": "Error Location Misidentified — Each line follows from the one before it, but Step 2 takes away \\(4 + 4 = 8\\) for no \\(5\\) where there are \\(4 × 4 = 16\\), so \\(9\\) outcomes show a \\(5\\) and the expected number is \\(\\frac{9}{25} × 100 = 36\\) plays.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Complementary events",
    "question": "A wheel at a village fair has \\(15\\) equal sectors numbered \\(1\\) to \\(15\\). Find the probability that it does not land on a multiple of \\(7\\). Spinner: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(13\\), \\(14\\), \\(15\\) Event: a multiple of \\(7\\)",
    "options": [
      {
        "text": "\\(\\frac{13}{15}\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(7\\) up to \\(15\\) are \\(7\\) and \\(14\\), which is \\(2\\) sectors, so \\(15 − 2 = 13\\) sectors are not a multiple of \\(7\\) and the probability is \\(\\frac{13}{15}\\)."
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\). Counted \\(21\\) as a multiple of \\(7\\), making \\(3\\); the wheel stops at \\(15\\), so there are only \\(2\\) multiples and \\(13\\) sectors are not a multiple of \\(7\\), \\(\\frac{13}{15}\\).",
        "misconceptionId": "G7-PROBTOTAL:r7-B"
      },
      {
        "text": "\\(\\frac{8}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{15}\\). Took the \\(7\\) in a multiple of \\(7\\) as the number of sectors that count; the multiples of \\(7\\) are \\(7\\) and \\(14\\), only \\(2\\) sectors, so \\(15 − 2 = 13\\) sectors are not, \\(\\frac{13}{15}\\).",
        "misconceptionId": "G7-PROBTOTAL:r7-C"
      },
      {
        "text": "\\(\\frac{2}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{15}\\). Found the probability of a multiple of \\(7\\) itself (\\(7\\) and \\(14\\), which is \\(2\\) sectors); not a multiple of \\(7\\) is the other \\(15 − 2 = 13\\) sectors, so \\(\\frac{13}{15}\\).",
        "misconceptionId": "G7-PROBEVENT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of not an event on a spinner.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:r7-B",
        "description": "Chose \\(\\frac{4}{5}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted \\(21\\) as a multiple of \\(7\\), making \\(3\\); the wheel stops at \\(15\\), so there are only \\(2\\) multiples and \\(13\\) sectors are not a multiple of \\(7\\), \\(\\frac{13}{15}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r7-C",
        "description": "Chose \\(\\frac{8}{15}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took the \\(7\\) in a multiple of \\(7\\) as the number of sectors that count; the multiples of \\(7\\) are \\(7\\) and \\(14\\), only \\(2\\) sectors, so \\(15 − 2 = 13\\) sectors are not, \\(\\frac{13}{15}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-PROBEVENT:r7-D",
        "description": "Chose \\(\\frac{2}{15}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability of a multiple of \\(7\\) itself (\\(7\\) and \\(14\\), which is \\(2\\) sectors); not a multiple of \\(7\\) is the other \\(15 − 2 = 13\\) sectors, so \\(\\frac{13}{15}\\).",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Experimental probability, relative frequency and simulation",
    "question": "The spinner is spun \\(120\\) times. How many times is the result expected to be not red? Event: not red<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 306 303\" width=\"306\" height=\"303\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 10 equal sectors, with sectors for green, red and blue, drawn clockwise from the top in that order; angles: green 72°, red 108°, blue 180°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 10 equal sectors, with sectors for green, red and blue, drawn clockwise from the top in that order; angles: green 72°, red 108°, blue 180°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"306\" height=\"303\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch48a2cee4-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch48a2cee4-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"152.75\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"152.75\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">10 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"green\" d=\"M 168.24 176.13 L 168.24 66.13 A 110 110 0 0 1 272.86 142.14 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"red\" d=\"M 168.24 176.13 L 272.86 142.14 A 110 110 0 0 1 168.24 286.13 Z\" fill=\"url(#ch48a2cee4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 168.24 176.13 L 168.24 286.13 A 110 110 0 0 1 168.24 66.13 Z\" fill=\"url(#ch48a2cee4-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"238.77\" y=\"75.05\" font-size=\"13\" text-anchor=\"start\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"208.33\" y=\"125.46\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">72°</text>\n<text class=\"cat-label\" x=\"265.32\" y=\"260.67\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"223.41\" y=\"220.72\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">108°</text>\n<text class=\"cat-label\" x=\"48.24\" y=\"180.13\" font-size=\"13\" text-anchor=\"end\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"100.04\" y=\"180.63\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">180°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(36\\) times",
        "correct": false,
        "feedback": "Chose \\(36\\) times. Found the expected count for red \\((\\frac{3}{10} × 120 = 36)\\); the event is not red, which is the other \\(7\\) sectors, so \\(\\frac{7}{10} × 120 = 84\\).",
        "misconceptionId": "G7-MULTIPLES:r8-A"
      },
      {
        "text": "\\(60\\) times",
        "correct": false,
        "feedback": "Chose \\(60\\) times. Found the expected count for blue, the largest sector \\((\\frac{5}{10} × 120 = 60)\\); not red is the green and blue sectors together, \\(7\\) of the \\(10\\) sectors, so \\(\\frac{7}{10} × 120 = 84\\).",
        "misconceptionId": "G7-MULTIPLES:r8-B"
      },
      {
        "text": "\\(84\\) times",
        "correct": true,
        "feedback": "Correct. Each sector is \\(36\\)°, so red at \\(108\\)° is \\(3\\) of the \\(10\\) sectors and not red is the other \\(7\\). The probability of not red is \\(\\frac{7}{10}\\) and the expected count is \\(\\frac{7}{10} × 120 = 84\\) times."
      },
      {
        "text": "\\(64\\) times",
        "correct": false,
        "feedback": "Chose \\(64\\) times. Took the expected \\(36\\) reds away from \\(100\\) spins \\((100 − 36 = 64)\\); there are \\(120\\) spins, so \\(120 − 36 = 84\\) times, or \\(\\frac{7}{10} × 120 = 84\\).",
        "misconceptionId": "G7-EXPPROB:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an expected count for the complement of an event on a spinner.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:r8-A",
        "description": "Chose \\(36\\) times",
        "rootCause": "Multiple Missed When Counting in a Table — Found the expected count for red \\((\\frac{3}{10} × 120 = 36)\\); the event is not red, which is the other \\(7\\) sectors, so \\(\\frac{7}{10} × 120 = 84\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-MULTIPLES:r8-B",
        "description": "Chose \\(60\\) times",
        "rootCause": "Multiple Missed When Counting in a Table — Found the expected count for blue, the largest sector \\((\\frac{5}{10} × 120 = 60)\\); not red is the green and blue sectors together, \\(7\\) of the \\(10\\) sectors, so \\(\\frac{7}{10} × 120 = 84\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-EXPPROB:r8-D",
        "description": "Chose \\(64\\) times",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Took the expected \\(36\\) reds away from \\(100\\) spins \\((100 − 36 = 64)\\); there are \\(120\\) spins, so \\(120 − 36 = 84\\) times, or \\(\\frac{7}{10} × 120 = 84\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Theoretical probability and the scale",
    "question": "The spinner is spun once. What is the probability of the event? Event: blue or yellow<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 321 318\" width=\"321\" height=\"318\" role=\"img\" aria-label=\"A pie chart titled “Spinner” of 9 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 40°, blue 160°, green 40°, yellow 120°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Spinner” of 9 equal sectors, with sectors for red, blue, green and yellow, drawn clockwise from the top in that order; angles: red 40°, blue 160°, green 40°, yellow 120°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"321\" height=\"318\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chdacf28e1-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chdacf28e1-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"160.22\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Spinner</text>\n<text class=\"of\" x=\"160.22\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">9 equal sectors in all</text>\n<path class=\"sector\" data-cat=\"red\" d=\"M 168.28 191.81 L 168.28 81.81 A 110 110 0 0 1 238.99 107.55 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"blue\" d=\"M 168.28 191.81 L 238.99 107.55 A 110 110 0 0 1 130.66 295.18 Z\" fill=\"url(#chdacf28e1-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"green\" d=\"M 168.28 191.81 L 130.66 295.18 A 110 110 0 0 1 73.02 246.81 Z\" fill=\"url(#chdacf28e1-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"yellow\" d=\"M 168.28 191.81 L 73.02 246.81 A 110 110 0 0 1 168.28 81.81 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"209.33\" y=\"75.05\" font-size=\"13\" text-anchor=\"start\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"angle\" x=\"195.37\" y=\"121.89\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"red\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">40°</text>\n<text class=\"cat-label\" x=\"272.21\" y=\"265.81\" font-size=\"13\" text-anchor=\"start\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"angle\" x=\"227.35\" y=\"230.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"blue\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">160°</text>\n<text class=\"cat-label\" x=\"91.15\" y=\"297.74\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"angle\" x=\"117.37\" y=\"256.98\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"green\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">40°</text>\n<text class=\"cat-label\" x=\"64.36\" y=\"127.81\" font-size=\"13\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<text class=\"angle\" x=\"109.22\" y=\"162.21\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"yellow\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">120°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{8}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{9}\\). Counted a red sector as well (\\(8\\) sectors); the event is blue or yellow only, \\(4 + 3 = 7\\) of the \\(9\\) sectors, \\(\\frac{7}{9}\\).",
        "misconceptionId": "G7-COUNT:r9-A"
      },
      {
        "text": "\\(\\frac{7}{9}\\)",
        "correct": true,
        "feedback": "Correct. Each sector is \\(360 ÷ 9 = 40\\)°, so blue (\\(160\\)°) covers \\(4\\) sectors and yellow (\\(120\\)°) covers \\(3\\). Together that is \\(4 + 3 = 7\\) of the \\(9\\) sectors, and the probability is \\(\\frac{7}{9}\\)."
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Wrote blue as \\(\\frac{4}{9}\\) and yellow as \\(\\frac{1}{3}\\) and added the tops and the bottoms; fractions are added over a common denominator, \\(\\frac{4}{9} + \\frac{3}{9} = \\frac{7}{9}\\).",
        "misconceptionId": "G7-PROBFORM:r9-C"
      },
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{9}\\). Found the probability of the other two colours (red and green, \\(2\\) sectors); blue or yellow covers \\(7\\) of the \\(9\\) sectors, \\(\\frac{7}{9}\\).",
        "misconceptionId": "G7-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of a two-colour event on a spinner with merged sectors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r9-A",
        "description": "Chose \\(\\frac{8}{9}\\)",
        "rootCause": "Counting Off-By-One — Counted a red sector as well (\\(8\\) sectors); the event is blue or yellow only, \\(4 + 3 = 7\\) of the \\(9\\) sectors, \\(\\frac{7}{9}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PROBFORM:r9-C",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Probability Written in the Wrong Form (Fraction, Decimal or Percentage) — Wrote blue as \\(\\frac{4}{9}\\) and yellow as \\(\\frac{1}{3}\\) and added the tops and the bottoms; fractions are added over a common denominator, \\(\\frac{4}{9} + \\frac{3}{9} = \\frac{7}{9}\\).",
        "remediation": "0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value."
      },
      {
        "misconceptionId": "G7-OTHER:r9-D",
        "description": "Chose \\(\\frac{2}{9}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found the probability of the other two colours (red and green, \\(2\\) sectors); blue or yellow covers \\(7\\) of the \\(9\\) sectors, \\(\\frac{7}{9}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Sample-space tables and diagrams",
    "question": "A die and a \\(4\\)-sector spinner are used and the product is a multiple of \\(6\\). Which sum cannot happen? List A: \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) List B: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Event: product is a multiple of \\(6\\)",
    "options": [
      {
        "text": "a sum of \\(8\\)",
        "correct": false,
        "feedback": "Chose a sum of \\(8\\). Tested the sum itself and saw that \\(8\\) is not a multiple of \\(6\\); the test is on the product, and \\(6\\) on the die with \\(2\\) on the spinner gives \\(8\\) and the product \\(12\\), so \\(8\\) can happen.",
        "misconceptionId": "G7-PROBEVENT:r10-A"
      },
      {
        "text": "a sum of \\(5\\)",
        "correct": false,
        "feedback": "Chose a sum of \\(5\\). Tried only \\(1\\) and \\(4\\), whose product is \\(4\\), and stopped; \\(2\\) and \\(3\\) also give \\(5\\) and their product is \\(6\\), so \\(5\\) can happen.",
        "misconceptionId": "G7-INCOMPLETE:r10-B"
      },
      {
        "text": "a sum of \\(6\\)",
        "correct": true,
        "feedback": "Correct. The products that are multiples of \\(6\\) come from \\(2\\) and \\(3\\), \\(3\\) and \\(2\\), \\(3\\) and \\(4\\), \\(4\\) and \\(3\\) and a \\(6\\) with each spinner number, so the sums are \\(5\\), \\(7\\), \\(8\\), \\(9\\) and \\(10\\) and the sum \\(6\\) never appears."
      },
      {
        "text": "a sum of \\(10\\)",
        "correct": false,
        "feedback": "Chose a sum of \\(10\\). Thought \\(10\\) was too large for the spinner, but \\(6\\) on the die and \\(4\\) on the spinner give \\(10\\) and their product is \\(24\\), a multiple of \\(6\\), so \\(10\\) can happen.",
        "misconceptionId": "G7-MULTIPLES:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which sum cannot happen when a product is a multiple.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:r10-A",
        "description": "Chose a sum of \\(8\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Tested the sum itself and saw that \\(8\\) is not a multiple of \\(6\\); the test is on the product, and \\(6\\) on the die with \\(2\\) on the spinner gives \\(8\\) and the product \\(12\\), so \\(8\\) can happen.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r10-B",
        "description": "Chose a sum of \\(5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried only \\(1\\) and \\(4\\), whose product is \\(4\\), and stopped; \\(2\\) and \\(3\\) also give \\(5\\) and their product is \\(6\\), so \\(5\\) can happen.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-MULTIPLES:r10-D",
        "description": "Chose a sum of \\(10\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Thought \\(10\\) was too large for the spinner, but \\(6\\) on the die and \\(4\\) on the spinner give \\(10\\) and their product is \\(24\\), a multiple of \\(6\\), so \\(10\\) can happen.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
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
  title: "Probability — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every probability cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it. In this chapter an outcome is one possible result of an experiment, an event is the outcome or outcomes we are asking about, and the sample space is the list of all the equally likely outcomes. The relative frequency of an event is the number of times it happened divided by the number of trials. The complement of an event is the event that it does not happen. A game or an experiment is fair when the outcomes, or the players, have equal chances. Experiments are shown in several ways. A List line gives the equally likely outcomes of one experiment, such as List: red, red, blue; List A and List B give the two stages of an experiment with two parts, and every outcome of one stage goes with every outcome of the other. A Spinner line lists the equal sectors of a spinner in order. A Table line shows a grid of outcomes: each row is its name, a dash and its cells, with the rows separated by semicolons, and each cell is one equally likely outcome. A Counts line gives the results of an experiment, such as Counts: heads 18, tails 32, and a Runs line gives the results after longer and longer runs. A Probs line gives the probability of each outcome, and a blank ☐ stands for one missing value. An Event line says which event the question asks about. A Listed line shows the outcomes written down so far, each as its two labels together, such as HT. Some questions show a chart or a spinner; a value that a question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1800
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
