// Sequences, Functions and Graphs — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-sequences-functions-graphs-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch6SequencesFunctionsGraphsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-6-sequences-functions-graphs";
const CHAPTER_NAME = "Sequences, Functions and Graphs";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Term-to-term rules and sequences",
  "C2": "The nth term",
  "C3": "Functions",
  "C4": "Tables of values and coordinates",
  "C5": "Straight-line graphs",
  "C6": "Interpreting graphs"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "How much must be added to \\(17\\) to make \\(41\\)?",
    "options": [
      {
        "text": "\\(58\\)",
        "correct": false,
        "feedback": "Chose \\(58\\). Added the two numbers \\((17 + 41 = 58)\\) instead of finding the gap between them; the gap is \\(41 − 17 = 24\\).",
        "misconceptionId": "G7-WRONGOP:w1-A"
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Took \\(7\\) from \\(41\\) \\((41 − 7 = 34)\\) and forgot to take the \\(10\\) in \\(17\\) as well; the gap is \\(41 − 17 = 24\\).",
        "misconceptionId": "G7-OTHER:w1-B"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. Count on from \\(17\\): \\(17 + 3 = 20\\), \\(20 + 20 = 40\\), \\(40 + 1 = 41\\), and the jumps add to \\(3 + 20 + 1 = 24\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Rounded \\(17\\) up to \\(20\\) and subtracted \\((41 − 20 = 21)\\) without giving back the extra \\(3\\); \\(21 + 3 = 24\\).",
        "misconceptionId": "G7-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Count on from \\(17\\) to the next ten, then to \\(41\\), and add up the jumps.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w1-A",
        "description": "Chose \\(58\\)",
        "rootCause": "Wrong Operation Substituted — Added the two numbers \\((17 + 41 = 58)\\) instead of finding the gap between them; the gap is \\(41 − 17 = 24\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OTHER:w1-B",
        "description": "Chose \\(34\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(7\\) from \\(41\\) \\((41 − 7 = 34)\\) and forgot to take the \\(10\\) in \\(17\\) as well; the gap is \\(41 − 17 = 24\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w1-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Rounded \\(17\\) up to \\(20\\) and subtracted \\((41 − 20 = 21)\\) without giving back the extra \\(3\\); \\(21 + 3 = 24\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which pair has \\(x = −7\\) and \\(y = 3\\)?",
    "options": [
      {
        "text": "(\\(3\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−7\\)). Wrote the \\(y\\) value first and the \\(x\\) value second, so the \\(3\\) and the \\(−7\\) changed places; \\(x = −7\\) goes first and \\(y = 3\\) goes second, giving (\\(−7\\), \\(3\\)).",
        "misconceptionId": "G7-COORDORDER:w2-A"
      },
      {
        "text": "(\\(−7\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. \\(x = −7\\) goes first and \\(y = 3\\) goes second, so the pair is (\\(−7\\), \\(3\\))."
      },
      {
        "text": "(\\(7\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−3\\)). Moved the minus sign from the \\(7\\) onto the \\(3\\), so the signs sit on the wrong numbers; \\(x = −7\\) keeps its minus and \\(y = 3\\) is positive, giving (\\(−7\\), \\(3\\)).",
        "misconceptionId": "G7-SIGN:w2-C"
      },
      {
        "text": "(\\(−7\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(−3\\)). Copied the minus sign of \\(x\\) onto the \\(y\\) value as well; \\(y = 3\\) is positive, so the pair is (\\(−7\\), \\(3\\)).",
        "misconceptionId": "G7-SIGN:w2-D"
      }
    ],
    "retryHint": "Write the \\(x\\) value first and the \\(y\\) value second, then check each sign.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:w2-A",
        "description": "Chose (\\(3\\), \\(−7\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Wrote the \\(y\\) value first and the \\(x\\) value second, so the \\(3\\) and the \\(−7\\) changed places; \\(x = −7\\) goes first and \\(y = 3\\) goes second, giving (\\(−7\\), \\(3\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-SIGN:w2-C",
        "description": "Chose (\\(7\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Moved the minus sign from the \\(7\\) onto the \\(3\\), so the signs sit on the wrong numbers; \\(x = −7\\) keeps its minus and \\(y = 3\\) is positive, giving (\\(−7\\), \\(3\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:w2-D",
        "description": "Chose (\\(−7\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Copied the minus sign of \\(x\\) onto the \\(y\\) value as well; \\(y = 3\\) is positive, so the pair is (\\(−7\\), \\(3\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Multiply \\(15\\) by \\(7\\), then add \\(4\\).",
    "options": [
      {
        "text": "\\(109\\)",
        "correct": true,
        "feedback": "Correct. Multiply first: \\(15 × 7 = 105\\), then add \\(4\\) to get \\(109\\)."
      },
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). Multiplied \\(15\\) by \\(7\\) and stopped, leaving out the add \\(4\\). The whole rule is \\(15 × 7 = 105\\), then \\(105 + 4 = 109\\).",
        "misconceptionId": "G7-SOLVEEND:w3-B"
      },
      {
        "text": "\\(133\\)",
        "correct": false,
        "feedback": "Chose \\(133\\). Added \\(4\\) to \\(15\\) before multiplying: \\(15 + 4 = 19\\) and \\(19 × 7 = 133\\). The words say multiply first, so \\(15 × 7 = 105\\) and then \\(105 + 4 = 109\\).",
        "misconceptionId": "G7-REARRANGE:w3-C"
      },
      {
        "text": "\\(165\\)",
        "correct": false,
        "feedback": "Chose \\(165\\). Added \\(4\\) to the \\(7\\) before multiplying: \\(7 + 4 = 11\\) and \\(11 × 15 = 165\\). Multiply \\(15\\) by \\(7\\) first, \\(105\\), and then add \\(4\\) to reach \\(109\\).",
        "misconceptionId": "G7-REARRANGE:w3-D"
      }
    ],
    "retryHint": "Do the multiplying first, write its result down, and only then add.",
    "backward": "No Stage 7 source covers building a term from a position by multiplying, then adding; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:w3-B",
        "description": "Chose \\(105\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(15\\) by \\(7\\) and stopped, leaving out the add \\(4\\).",
        "remediation": "The whole rule is \\(15 × 7 = 105\\), then \\(105 + 4 = 109\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:w3-C",
        "description": "Chose \\(133\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(4\\) to \\(15\\) before multiplying: \\(15 + 4 = 19\\) and \\(19 × 7 = 133\\).",
        "remediation": "The words say multiply first, so \\(15 × 7 = 105\\) and then \\(105 + 4 = 109\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:w3-D",
        "description": "Chose \\(165\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(4\\) to the \\(7\\) before multiplying: \\(7 + 4 = 11\\) and \\(11 × 15 = 165\\).",
        "remediation": "Multiply \\(15\\) by \\(7\\) first, \\(105\\), and then add \\(4\\) to reach \\(109\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Going from (\\(1\\), \\(2\\)) to (\\(3\\), \\(8\\)): how far across and up?",
    "options": [
      {
        "text": "\\(6\\) across and \\(2\\) up",
        "correct": false,
        "feedback": "Chose \\(6\\) across and \\(2\\) up. Swapped the two moves, using the up distance \\(8 − 2 = 6\\) across and the across distance \\(3 − 1 = 2\\) up; across is the change in the first numbers, \\(3 − 1 = 2\\).",
        "misconceptionId": "G7-SWAP:w4-A"
      },
      {
        "text": "\\(4\\) across and \\(10\\) up",
        "correct": false,
        "feedback": "Chose \\(4\\) across and \\(10\\) up. Added the coordinates in each place, \\(1 + 3 = 4\\) and \\(2 + 8 = 10\\), instead of finding the changes; the changes are \\(3 − 1 = 2\\) and \\(8 − 2 = 6\\).",
        "misconceptionId": "G7-WRONGOP:w4-B"
      },
      {
        "text": "\\(3\\) across and \\(8\\) up",
        "correct": false,
        "feedback": "Chose \\(3\\) across and \\(8\\) up. Copied the end point (\\(3\\), \\(8\\)) as the move; a move is the change from the start, \\(3 − 1 = 2\\) across and \\(8 − 2 = 6\\) up.",
        "misconceptionId": "G7-COORDORDER:w4-C"
      },
      {
        "text": "\\(2\\) across and \\(6\\) up",
        "correct": true,
        "feedback": "Correct. Across is the change in the first numbers, \\(3 − 1 = 2\\), and up is the change in the second numbers, \\(8 − 2 = 6\\)."
      }
    ],
    "retryHint": "Subtract the start from the end, first numbers together and second numbers together.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:w4-A",
        "description": "Chose \\(6\\) across and \\(2\\) up",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two moves, using the up distance \\(8 − 2 = 6\\) across and the across distance \\(3 − 1 = 2\\) up; across is the change in the first numbers, \\(3 − 1 = 2\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-WRONGOP:w4-B",
        "description": "Chose \\(4\\) across and \\(10\\) up",
        "rootCause": "Wrong Operation Substituted — Added the coordinates in each place, \\(1 + 3 = 4\\) and \\(2 + 8 = 10\\), instead of finding the changes; the changes are \\(3 − 1 = 2\\) and \\(8 − 2 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-COORDORDER:w4-C",
        "description": "Chose \\(3\\) across and \\(8\\) up",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Copied the end point (\\(3\\), \\(8\\)) as the move; a move is the change from the start, \\(3 − 1 = 2\\) across and \\(8 − 2 = 6\\) up.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Work out \\(38 × 4\\), then add \\(7\\).",
    "options": [
      {
        "text": "\\(152\\)",
        "correct": false,
        "feedback": "Chose \\(152\\). Multiplied \\(38\\) by \\(4\\) and stopped there; the \\(7\\) still has to be added: \\(152 + 7 = 159\\).",
        "misconceptionId": "G7-SOLVEEND:w5-A"
      },
      {
        "text": "\\(159\\)",
        "correct": true,
        "feedback": "Correct. Multiply first: \\(38 × 4 = 152\\), then add \\(7\\): \\(152 + 7 = 159\\)."
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Added \\(4\\) and \\(7\\) to \\(38\\) instead of multiplying: \\(38 + 4 + 7 = 49\\). The first step is \\(38 × 4 = 152\\), then \\(152 + 7 = 159\\).",
        "misconceptionId": "G7-OPSWAP:w5-C"
      },
      {
        "text": "\\(180\\)",
        "correct": false,
        "feedback": "Chose \\(180\\). Added \\(7\\) to \\(38\\) before multiplying: \\(45 × 4 = 180\\). The order is multiply, then add: \\(152 + 7 = 159\\).",
        "misconceptionId": "G7-REARRANGE:w5-D"
      }
    ],
    "retryHint": "Do the multiplication on its own first, then use that result for the addition.",
    "backward": "No Stage 7 source covers working out a two-step calculation as a machine does; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:w5-A",
        "description": "Chose \\(152\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(38\\) by \\(4\\) and stopped there; the \\(7\\) still has to be added: \\(152 + 7 = 159\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-C",
        "description": "Chose \\(49\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) and \\(7\\) to \\(38\\) instead of multiplying: \\(38 + 4 + 7 = 49\\).",
        "remediation": "The first step is \\(38 × 4 = 152\\), then \\(152 + 7 = 159\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:w5-D",
        "description": "Chose \\(180\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(7\\) to \\(38\\) before multiplying: \\(45 × 4 = 180\\).",
        "remediation": "The order is multiply, then add: \\(152 + 7 = 159\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Work out \\(340 + 6 × 8\\).",
    "options": [
      {
        "text": "\\(354\\)",
        "correct": false,
        "feedback": "Chose \\(354\\). Added the \\(6\\) and the \\(8\\) to the \\(340\\), \\(340 + 6 + 8 = 354\\), instead of multiplying them; \\(6 × 8 = 48\\), and \\(340 + 48 = 388\\).",
        "misconceptionId": "G7-OPSWAP:w6-A"
      },
      {
        "text": "\\(2768\\)",
        "correct": false,
        "feedback": "Chose \\(2768\\). Added \\(340\\) and \\(6\\) first, \\(340 + 6 = 346\\), and then multiplied by \\(8\\), \\(346 × 8 = 2768\\); multiplication comes before addition, so \\(6 × 8 = 48\\) and \\(340 + 48 = 388\\).",
        "misconceptionId": "G7-OTHER:w6-B"
      },
      {
        "text": "\\(388\\)",
        "correct": true,
        "feedback": "Correct. Multiply first: \\(6 × 8 = 48\\), then \\(340 + 48 = 388\\)."
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Multiplied \\(6\\) by \\(8\\), \\(6 × 8 = 48\\), and stopped without the \\(340\\); the start must be added, \\(340 + 48 = 388\\).",
        "misconceptionId": "G7-SOLVEEND:w6-D"
      }
    ],
    "retryHint": "Do the multiplication before the addition, then check that the start value has been used.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w6-A",
        "description": "Chose \\(354\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(6\\) and the \\(8\\) to the \\(340\\), \\(340 + 6 + 8 = 354\\), instead of multiplying them; \\(6 × 8 = 48\\), and \\(340 + 48 = 388\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OTHER:w6-B",
        "description": "Chose \\(2768\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(340\\) and \\(6\\) first, \\(340 + 6 = 346\\), and then multiplied by \\(8\\), \\(346 × 8 = 2768\\); multiplication comes before addition, so \\(6 × 8 = 48\\) and \\(340 + 48 = 388\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-SOLVEEND:w6-D",
        "description": "Chose \\(48\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(6\\) by \\(8\\), \\(6 × 8 = 48\\), and stopped without the \\(340\\); the start must be added, \\(340 + 48 = 388\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Work out \\(13 × 3\\).",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Added \\(13 + 3 = 16\\) instead of multiplying; \\(13 × 3\\) means three lots of \\(13\\).",
        "misconceptionId": "G7-OPSWAP:w7-A"
      },
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Multiplied the tens \\((10 × 3 = 30)\\) but kept the \\(3\\) ones unchanged \\((30 + 3 = 33)\\); the ones must be multiplied too, \\(3 × 3 = 9\\), so \\(30 + 9 = 39\\).",
        "misconceptionId": "G7-OTHER:w7-B"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Multiplied the ones \\((3 × 3 = 9)\\) but kept the \\(10\\) unchanged \\((10 + 9 = 19)\\); the tens must be multiplied too, \\(10 × 3 = 30\\), so \\(30 + 9 = 39\\).",
        "misconceptionId": "G7-OTHER:w7-C"
      },
      {
        "text": "\\(39\\)",
        "correct": true,
        "feedback": "Correct. Split \\(13\\) into \\(10\\) and \\(3\\): \\(10 × 3 = 30\\) and \\(3 × 3 = 9\\), and \\(30 + 9 = 39\\)."
      }
    ],
    "retryHint": "Split \\(13\\) into \\(10\\) and \\(3\\), multiply each part by \\(3\\), then add the two results.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w7-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(13 + 3 = 16\\) instead of multiplying; \\(13 × 3\\) means three lots of \\(13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OTHER:w7-B",
        "description": "Chose \\(33\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied the tens \\((10 × 3 = 30)\\) but kept the \\(3\\) ones unchanged \\((30 + 3 = 33)\\); the ones must be multiplied too, \\(3 × 3 = 9\\), so \\(30 + 9 = 39\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:w7-C",
        "description": "Chose \\(19\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied the ones \\((3 × 3 = 9)\\) but kept the \\(10\\) unchanged \\((10 + 9 = 19)\\); the tens must be multiplied too, \\(10 × 3 = 30\\), so \\(30 + 9 = 39\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Work out \\(4x\\) when \\(x = 55\\).",
    "options": [
      {
        "text": "\\(220\\)",
        "correct": true,
        "feedback": "Correct. \\(4x = 4 × 55 = 4 × 50 + 4 × 5 = 200 + 20 = 220\\)."
      },
      {
        "text": "\\(59\\)",
        "correct": false,
        "feedback": "Chose \\(59\\). Added \\(4\\) and \\(55\\) \\((4 + 55 = 59)\\) instead of multiplying them; \\(4x\\) means \\(4 × 55 = 220\\).",
        "misconceptionId": "G7-OPSWAP:w8-B"
      },
      {
        "text": "\\(455\\)",
        "correct": false,
        "feedback": "Chose \\(455\\). Wrote the \\(4\\) and the \\(55\\) side by side as one number instead of multiplying; \\(4 × 55 = 220\\).",
        "misconceptionId": "G7-OPSWAP:w8-C"
      },
      {
        "text": "\\(200\\)",
        "correct": false,
        "feedback": "Chose \\(200\\). Multiplied \\(4\\) by the \\(50\\) only \\((4 × 50 = 200)\\) and left out the ones, \\(4 × 5 = 20\\); \\(200 + 20 = 220\\).",
        "misconceptionId": "G7-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Split \\(55\\) into \\(50\\) and \\(5\\), multiply each part by \\(4\\), then add the two results.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w8-B",
        "description": "Chose \\(59\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) and \\(55\\) \\((4 + 55 = 59)\\) instead of multiplying them; \\(4x\\) means \\(4 × 55 = 220\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:w8-C",
        "description": "Chose \\(455\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the \\(4\\) and the \\(55\\) side by side as one number instead of multiplying; \\(4 × 55 = 220\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-D",
        "description": "Chose \\(200\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4\\) by the \\(50\\) only \\((4 × 50 = 200)\\) and left out the ones, \\(4 × 5 = 20\\); \\(200 + 20 = 220\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "What comes next: \\(8\\), \\(14\\), \\(20\\), \\(26\\)?",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Added \\(4\\), the number of terms shown, to \\(26\\) \\((26 + 4 = 30)\\); the step is the gap between neighbours, \\(14 − 8 = 6\\).",
        "misconceptionId": "G7-SEQSTEP:d1-A"
      },
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(6\\) more than the one before \\((14 − 8 = 6)\\), so the next is \\(26 + 6 = 32\\)."
      },
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Used the gap between every second term \\((26 − 14 = 12)\\) as the step and added it \\((26 + 12 = 38)\\); the step between neighbours is \\(6\\).",
        "misconceptionId": "G7-SEQSTEP:d1-C"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Subtracted the step from the last term \\((26 − 6 = 20)\\) although the terms are rising; the next term is \\(26 + 6 = 32\\).",
        "misconceptionId": "G7-SEQSTEP:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers continuing a sequence by its term-to-term rule; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SEQSTEP:d1-A",
        "description": "Chose \\(30\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Added \\(4\\), the number of terms shown, to \\(26\\) \\((26 + 4 = 30)\\); the step is the gap between neighbours, \\(14 − 8 = 6\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d1-C",
        "description": "Chose \\(38\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Used the gap between every second term \\((26 − 14 = 12)\\) as the step and added it \\((26 + 12 = 38)\\); the step between neighbours is \\(6\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d1-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Subtracted the step from the last term \\((26 − 6 = 20)\\) although the terms are rising; the next term is \\(26 + 6 = 32\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which quadrant is (\\(−4\\), \\(7\\)) in?",
    "options": [
      {
        "text": "the first quadrant",
        "correct": false,
        "feedback": "Chose the first quadrant. Ignored the minus sign on \\(−4\\) and read the pair as (\\(4\\), \\(7\\)); with \\(x = −4\\) the point lies left of the vertical axis, so it is not in the first quadrant.",
        "misconceptionId": "G7-SIGN:d2-A"
      },
      {
        "text": "the fourth quadrant",
        "correct": false,
        "feedback": "Chose the fourth quadrant. Read the first number as the vertical one, giving (\\(7\\), \\(−4\\)) with \\(x = 7\\) and \\(y = −4\\); the first number is \\(x\\), so \\(x = −4\\) and \\(y = 7\\) put the point in the second quadrant.",
        "misconceptionId": "G7-COORDORDER:d2-B"
      },
      {
        "text": "the third quadrant",
        "correct": false,
        "feedback": "Chose the third quadrant. Took the minus sign to cover both numbers, reading the pair as (\\(−4\\), \\(−7\\)); \\(y = 7\\) is positive, so the point is above the horizontal axis.",
        "misconceptionId": "G7-SIGN:d2-C"
      },
      {
        "text": "the second quadrant",
        "correct": true,
        "feedback": "Correct. \\(x = −4\\) puts the point left of the vertical axis and \\(y = 7\\) puts it above the horizontal axis, which is the second quadrant."
      }
    ],
    "backward": "No Stage 7 source covers four-quadrant coordinates; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d2-A",
        "description": "Chose the first quadrant",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus sign on \\(−4\\) and read the pair as (\\(4\\), \\(7\\)); with \\(x = −4\\) the point lies left of the vertical axis, so it is not in the first quadrant.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-COORDORDER:d2-B",
        "description": "Chose the fourth quadrant",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Read the first number as the vertical one, giving (\\(7\\), \\(−4\\)) with \\(x = 7\\) and \\(y = −4\\); the first number is \\(x\\), so \\(x = −4\\) and \\(y = 7\\) put the point in the second quadrant.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-SIGN:d2-C",
        "description": "Chose the third quadrant",
        "rootCause": "Sign Error (Negative Numbers) — Took the minus sign to cover both numbers, reading the pair as (\\(−4\\), \\(−7\\)); \\(y = 7\\) is positive, so the point is above the horizontal axis.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Find the 20th term of \\(6n + 5\\).",
    "options": [
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Found \\(6 × 20 = 120\\) and left out the \\(5\\). Adding the \\(5\\) gives \\(120 + 5 = 125\\).",
        "misconceptionId": "G7-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). Added the \\(5\\) to the position before multiplying: \\(20 + 5 = 25\\) and \\(6 × 25 = 150\\). The \\(5\\) comes after the multiplication: \\(6 × 20 = 120\\), then \\(120 + 5 = 125\\).",
        "misconceptionId": "G7-REARRANGE:d3-B"
      },
      {
        "text": "\\(125\\)",
        "correct": true,
        "feedback": "Correct. Put \\(n = 20\\): \\(6 × 20 = 120\\), then \\(120 + 5 = 125\\)."
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Added all the numbers, \\(20 + 6 + 5 = 31\\), instead of multiplying \\(20\\) by \\(6\\). The term is \\(6 × 20 = 120\\), then \\(120 + 5 = 125\\).",
        "misconceptionId": "G7-OPSWAP:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers a term from an nth term of the form an + b; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d3-A",
        "description": "Chose \\(120\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(6 × 20 = 120\\) and left out the \\(5\\).",
        "remediation": "Adding the \\(5\\) gives \\(120 + 5 = 125\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:d3-B",
        "description": "Chose \\(150\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added the \\(5\\) to the position before multiplying: \\(20 + 5 = 25\\) and \\(6 × 25 = 150\\).",
        "remediation": "The \\(5\\) comes after the multiplication: \\(6 × 20 = 120\\), then \\(120 + 5 = 125\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d3-D",
        "description": "Chose \\(31\\)",
        "rootCause": "Wrong Operation Substituted — Added all the numbers, \\(20 + 6 + 5 = 31\\), instead of multiplying \\(20\\) by \\(6\\).",
        "remediation": "The term is \\(6 × 20 = 120\\), then \\(120 + 5 = 125\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Find the gradient and the intercept of \\(y = 4x − 7\\).",
    "options": [
      {
        "text": "gradient \\(4\\) and intercept \\(−7\\)",
        "correct": true,
        "feedback": "Correct. In \\(y = 4x − 7\\) the number multiplying \\(x\\) is the gradient, \\(4\\), and the constant is the intercept, \\(−7\\)."
      },
      {
        "text": "gradient \\(4\\) and intercept \\(7\\)",
        "correct": false,
        "feedback": "Chose gradient \\(4\\) and intercept \\(7\\). Dropped the minus sign on the constant, reading the intercept as \\(7\\); the constant in \\(y = 4x − 7\\) is \\(−7\\).",
        "misconceptionId": "G7-INTERCEPT:d4-B"
      },
      {
        "text": "gradient \\(7\\) and intercept \\(4\\)",
        "correct": false,
        "feedback": "Chose gradient \\(7\\) and intercept \\(4\\). Swapped the two numbers and dropped the minus sign, giving \\(7\\) and \\(4\\); the gradient is the \\(4\\) beside \\(x\\) and the intercept is \\(−7\\).",
        "misconceptionId": "G7-GRADIENT:d4-C"
      },
      {
        "text": "gradient \\(−7\\) and intercept \\(4\\)",
        "correct": false,
        "feedback": "Chose gradient \\(−7\\) and intercept \\(4\\). Swapped the two numbers, taking the constant \\(−7\\) as the gradient and the \\(4\\) beside \\(x\\) as the intercept; the gradient is the number multiplying \\(x\\), which is \\(4\\).",
        "misconceptionId": "G7-GRADIENT:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a gradient and an intercept from an equation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INTERCEPT:d4-B",
        "description": "Chose gradient \\(4\\) and intercept \\(7\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Dropped the minus sign on the constant, reading the intercept as \\(7\\); the constant in \\(y = 4x − 7\\) is \\(−7\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-GRADIENT:d4-C",
        "description": "Chose gradient \\(7\\) and intercept \\(4\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the two numbers and dropped the minus sign, giving \\(7\\) and \\(4\\); the gradient is the \\(4\\) beside \\(x\\) and the intercept is \\(−7\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d4-D",
        "description": "Chose gradient \\(−7\\) and intercept \\(4\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the two numbers, taking the constant \\(−7\\) as the gradient and the \\(4\\) beside \\(x\\) as the intercept; the gradient is the number multiplying \\(x\\), which is \\(4\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Machine: multiply by \\(3\\), then add \\(15\\). Input \\(46\\) gives ☐.",
    "options": [
      {
        "text": "\\(183\\)",
        "correct": false,
        "feedback": "Chose \\(183\\). Put the \\(15\\) in first and then multiplied by \\(3\\): \\(61 × 3 = 183\\). The machine multiplies first: \\(46 × 3 = 138\\), then \\(138 + 15 = 153\\).",
        "misconceptionId": "G7-MACHINE:d5-A"
      },
      {
        "text": "\\(138\\)",
        "correct": false,
        "feedback": "Chose \\(138\\). Multiplied \\(46\\) by \\(3\\) and stopped; the second step, add \\(15\\), is still to do: \\(138 + 15 = 153\\).",
        "misconceptionId": "G7-SOLVEEND:d5-B"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Added \\(3\\) and \\(15\\) to \\(46\\), treating the machine as two additions: \\(46 + 3 + 15 = 64\\). The first operation is multiplication: \\(138\\), then \\(153\\).",
        "misconceptionId": "G7-MACHINE:d5-C"
      },
      {
        "text": "\\(153\\)",
        "correct": true,
        "feedback": "Correct. \\(46 × 3 = 138\\), then \\(138 + 15 = 153\\)."
      }
    ],
    "backward": "No Stage 7 source covers the output of a two-step function machine; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MACHINE:d5-A",
        "description": "Chose \\(183\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Put the \\(15\\) in first and then multiplied by \\(3\\): \\(61 × 3 = 183\\).",
        "remediation": "The machine multiplies first: \\(46 × 3 = 138\\), then \\(138 + 15 = 153\\)."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d5-B",
        "description": "Chose \\(138\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(46\\) by \\(3\\) and stopped; the second step, add \\(15\\), is still to do: \\(138 + 15 = 153\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-MACHINE:d5-C",
        "description": "Chose \\(64\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added \\(3\\) and \\(15\\) to \\(46\\), treating the machine as two additions: \\(46 + 3 + 15 = 64\\).",
        "remediation": "The first operation is multiplication: \\(138\\), then \\(153\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Fare in rupees: \\(y = 35x + 40\\). Find the fare for \\(10\\) kilometres.",
    "options": [
      {
        "text": "₹ \\(750\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(750\\). Added \\(35\\) and \\(40\\) first, \\(35 + 40 = 75\\), and then multiplied by \\(10\\), \\(75 × 10 = 750\\); only the \\(35\\) is multiplied by the kilometres, so \\(35 × 10 = 350\\) and then add \\(40\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-A"
      },
      {
        "text": "₹ \\(390\\)",
        "correct": true,
        "feedback": "Correct. Put \\(x = 10\\): \\(35 × 10 = 350\\), then \\(350 + 40 = 390\\)."
      },
      {
        "text": "₹ \\(350\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(350\\). Multiplied \\(35\\) by \\(10\\), \\(35 × 10 = 350\\), and left out the start charge of \\(40\\); the fare is \\(350 + 40 = 390\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-C"
      },
      {
        "text": "₹ \\(85\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(85\\). Added the three numbers, \\(35 + 40 + 10 = 85\\), instead of multiplying the rate by the kilometres; \\(35 × 10 = 350\\), then \\(350 + 40 = 390\\).",
        "misconceptionId": "G7-OPSWAP:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers a rule that joins a start charge and a rate; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d6-A",
        "description": "Chose ₹ \\(750\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(35\\) and \\(40\\) first, \\(35 + 40 = 75\\), and then multiplied by \\(10\\), \\(75 × 10 = 750\\); only the \\(35\\) is multiplied by the kilometres, so \\(35 × 10 = 350\\) and then add \\(40\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-C",
        "description": "Chose ₹ \\(350\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(35\\) by \\(10\\), \\(35 × 10 = 350\\), and left out the start charge of \\(40\\); the fare is \\(350 + 40 = 390\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:d6-D",
        "description": "Chose ₹ \\(85\\)",
        "rootCause": "Wrong Operation Substituted — Added the three numbers, \\(35 + 40 + 10 = 85\\), instead of multiplying the rate by the kilometres; \\(35 × 10 = 350\\), then \\(350 + 40 = 390\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "What is the rule for \\(54\\), \\(47\\), \\(40\\), \\(33\\)?",
    "options": [
      {
        "text": "subtract \\(7\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(7\\) less than the one before \\((54 − 47 = 7)\\), so the rule is subtract \\(7\\)."
      },
      {
        "text": "add \\(7\\)",
        "correct": false,
        "feedback": "Chose add \\(7\\). Read the size of the gap \\((54 − 47 = 7)\\) but gave it the wrong sign; the terms fall, so the rule is subtract \\(7\\).",
        "misconceptionId": "G7-SIGN:d7-B"
      },
      {
        "text": "subtract \\(3\\)",
        "correct": false,
        "feedback": "Chose subtract \\(3\\). Counted the three gaps between the four terms \\((3)\\) instead of measuring one gap; one gap is \\(54 − 47 = 7\\), so the rule is subtract \\(7\\).",
        "misconceptionId": "G7-COUNT:d7-C"
      },
      {
        "text": "subtract \\(21\\)",
        "correct": false,
        "feedback": "Chose subtract \\(21\\). Took the whole drop from the first term to the last \\((54 − 33 = 21)\\) as one step; that drop covers three steps, and \\(21 ÷ 3 = 7\\).",
        "misconceptionId": "G7-SEQSTEP:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers stating the term-to-term rule of a decreasing sequence; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d7-B",
        "description": "Chose add \\(7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Read the size of the gap \\((54 − 47 = 7)\\) but gave it the wrong sign; the terms fall, so the rule is subtract \\(7\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-COUNT:d7-C",
        "description": "Chose subtract \\(3\\)",
        "rootCause": "Counting Off-By-One — Counted the three gaps between the four terms \\((3)\\) instead of measuring one gap; one gap is \\(54 − 47 = 7\\), so the rule is subtract \\(7\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d7-D",
        "description": "Chose subtract \\(21\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Took the whole drop from the first term to the last \\((54 − 33 = 21)\\) as one step; that drop covers three steps, and \\(21 ÷ 3 = 7\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Find \\(y\\) for \\(y = x + 7\\) at \\(x = −2\\), \\(−1\\), \\(0\\), \\(1\\).",
    "options": [
      {
        "text": "\\(9\\), \\(8\\), \\(7\\), \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), \\(8\\), \\(7\\), \\(8\\). Dropped the minus sign on each negative \\(x\\), using \\(2\\) and \\(1\\), so the first two values became \\(7 + 2 = 9\\) and \\(7 + 1 = 8\\); with \\(x = −2\\) and \\(x = −1\\) the values are \\(5\\) and \\(6\\).",
        "misconceptionId": "G7-SIGN:d8-A"
      },
      {
        "text": "\\(−9\\), \\(−8\\), \\(−7\\), \\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\), \\(−8\\), \\(−7\\), \\(−6\\). Subtracted \\(7\\) instead of adding it (\\(−2 − 7 = −9\\), \\(−1 − 7 = −8\\), \\(0 − 7 = −7\\), \\(1 − 7 = −6\\)); the rule adds \\(7\\), so the values are \\(5\\), \\(6\\), \\(7\\), \\(8\\).",
        "misconceptionId": "G7-OPSWAP:d8-B"
      },
      {
        "text": "\\(5\\), \\(6\\), \\(7\\), \\(8\\)",
        "correct": true,
        "feedback": "Correct. Add \\(7\\) to each \\(x\\): \\(−2 + 7 = 5\\), \\(−1 + 7 = 6\\), \\(0 + 7 = 7\\), \\(1 + 7 = 8\\)."
      },
      {
        "text": "\\(9\\), \\(8\\), \\(7\\), \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), \\(8\\), \\(7\\), \\(6\\). Took \\(x\\) away from \\(7\\) (\\(7 − (−2) = 9\\), \\(7 − (−1) = 8\\), \\(7 − 0 = 7\\), \\(7 − 1 = 6\\)) instead of adding it; \\(−2 + 7 = 5\\) and \\(−1 + 7 = 6\\).",
        "misconceptionId": "G7-OPSWAP:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers completing a table of values for a rule with a negative input; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d8-A",
        "description": "Chose \\(9\\), \\(8\\), \\(7\\), \\(8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on each negative \\(x\\), using \\(2\\) and \\(1\\), so the first two values became \\(7 + 2 = 9\\) and \\(7 + 1 = 8\\); with \\(x = −2\\) and \\(x = −1\\) the values are \\(5\\) and \\(6\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-OPSWAP:d8-B",
        "description": "Chose \\(−9\\), \\(−8\\), \\(−7\\), \\(−6\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(7\\) instead of adding it (\\(−2 − 7 = −9\\), \\(−1 − 7 = −8\\), \\(0 − 7 = −7\\), \\(1 − 7 = −6\\)); the rule adds \\(7\\), so the values are \\(5\\), \\(6\\), \\(7\\), \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:d8-D",
        "description": "Chose \\(9\\), \\(8\\), \\(7\\), \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(x\\) away from \\(7\\) (\\(7 − (−2) = 9\\), \\(7 − (−1) = 8\\), \\(7 − 0 = 7\\), \\(7 − 1 = 6\\)) instead of adding it; \\(−2 + 7 = 5\\) and \\(−1 + 7 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Find the 60th term of \\(\\frac{n}{2} + 100\\).",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Halved the position, \\(60 ÷ 2 = 30\\), and stopped before adding the \\(100\\). The term is \\(30 + 100 = 130\\).",
        "misconceptionId": "G7-SOLVEEND:d9-A"
      },
      {
        "text": "\\(220\\)",
        "correct": false,
        "feedback": "Chose \\(220\\). Doubled the position instead of halving it: \\(2 × 60 = 120\\) and \\(120 + 100 = 220\\). Half of \\(60\\) is \\(60 ÷ 2 = 30\\), so the term is \\(30 + 100 = 130\\).",
        "misconceptionId": "G7-OPSWAP:d9-B"
      },
      {
        "text": "\\(130\\)",
        "correct": true,
        "feedback": "Correct. Put \\(n = 60\\): half of \\(60\\) is \\(60 ÷ 2 = 30\\), then \\(30 + 100 = 130\\)."
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). Used the whole position instead of half of it: \\(60 + 100 = 160\\). Half of \\(60\\) is \\(60 ÷ 2 = 30\\), so the term is \\(30 + 100 = 130\\).",
        "misconceptionId": "G7-WRONGOP:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers a term from an nth term with a fraction of \\(n\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:d9-A",
        "description": "Chose \\(30\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Halved the position, \\(60 ÷ 2 = 30\\), and stopped before adding the \\(100\\).",
        "remediation": "The term is \\(30 + 100 = 130\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d9-B",
        "description": "Chose \\(220\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the position instead of halving it: \\(2 × 60 = 120\\) and \\(120 + 100 = 220\\).",
        "remediation": "Half of \\(60\\) is \\(60 ÷ 2 = 30\\), so the term is \\(30 + 100 = 130\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d9-D",
        "description": "Chose \\(160\\)",
        "rootCause": "Wrong Operation Substituted — Used the whole position instead of half of it: \\(60 + 100 = 160\\).",
        "remediation": "Half of \\(60\\) is \\(60 ÷ 2 = 30\\), so the term is \\(30 + 100 = 130\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "A line has gradient \\(−2\\) and intercept \\(5\\). Which equation is it?",
    "options": [
      {
        "text": "\\(y = 5x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 5x − 2\\). Swapped the two numbers, putting \\(5\\) beside \\(x\\) and \\(−2\\) as the constant, so the gradient became \\(5\\); the gradient \\(−2\\) belongs beside \\(x\\).",
        "misconceptionId": "G7-GRADIENT:d10-A"
      },
      {
        "text": "\\(y = −2x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − 5\\). Copied the minus sign from the gradient onto the constant, making the intercept \\(−5\\); the intercept given is \\(5\\), which is positive.",
        "misconceptionId": "G7-GRADIENT:d10-B"
      },
      {
        "text": "\\(y = 2x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 5\\). Dropped the minus sign on the gradient, writing \\(2x\\); a gradient of \\(−2\\) means the line falls, so it must be \\(−2x\\).",
        "misconceptionId": "G7-GRADIENT:d10-C"
      },
      {
        "text": "\\(y = −2x + 5\\)",
        "correct": true,
        "feedback": "Correct. The gradient \\(−2\\) multiplies \\(x\\) and the intercept \\(5\\) is the constant, so \\(y = −2x + 5\\)."
      }
    ],
    "backward": "No Stage 7 source covers writing an equation from a gradient and an intercept; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d10-A",
        "description": "Chose \\(y = 5x − 2\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the two numbers, putting \\(5\\) beside \\(x\\) and \\(−2\\) as the constant, so the gradient became \\(5\\); the gradient \\(−2\\) belongs beside \\(x\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d10-B",
        "description": "Chose \\(y = −2x − 5\\)",
        "rootCause": "Gradient of a Graph Misread — Copied the minus sign from the gradient onto the constant, making the intercept \\(−5\\); the intercept given is \\(5\\), which is positive.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d10-C",
        "description": "Chose \\(y = 2x + 5\\)",
        "rootCause": "Gradient of a Graph Misread — Dropped the minus sign on the gradient, writing \\(2x\\); a gradient of \\(−2\\) means the line falls, so it must be \\(−2x\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Machine: multiply by \\(5\\). Output \\(85\\). Which input gave it?",
    "options": [
      {
        "text": "input \\(90\\)",
        "correct": false,
        "feedback": "Chose input \\(90\\). Added \\(5\\) to \\(85\\) as the opposite step, but the opposite of multiplying is dividing: \\(85 ÷ 5 = 17\\).",
        "misconceptionId": "G7-WRONGOP:d11-A"
      },
      {
        "text": "input \\(17\\)",
        "correct": true,
        "feedback": "Correct. Dividing undoes multiplying by \\(5\\): \\(85 ÷ 5 = 17\\), and check \\(17 × 5 = 85\\)."
      },
      {
        "text": "input \\(425\\)",
        "correct": false,
        "feedback": "Chose input \\(425\\). Multiplied \\(85\\) by \\(5\\) again instead of undoing it: \\(85 × 5 = 425\\). Undo multiply by \\(5\\) by dividing: \\(85 ÷ 5 = 17\\).",
        "misconceptionId": "G7-REARRANGE:d11-C"
      },
      {
        "text": "input \\(80\\)",
        "correct": false,
        "feedback": "Chose input \\(80\\). Subtracted \\(5\\) from \\(85\\), as if the machine had added \\(5\\): \\(85 − 5 = 80\\). Multiplying is undone by dividing: \\(85 ÷ 5 = 17\\).",
        "misconceptionId": "G7-MACHINE:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers finding an input by undoing a machine; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d11-A",
        "description": "Chose input \\(90\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5\\) to \\(85\\) as the opposite step, but the opposite of multiplying is dividing: \\(85 ÷ 5 = 17\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-REARRANGE:d11-C",
        "description": "Chose input \\(425\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Multiplied \\(85\\) by \\(5\\) again instead of undoing it: \\(85 × 5 = 425\\).",
        "remediation": "Undo multiply by \\(5\\) by dividing: \\(85 ÷ 5 = 17\\)."
      },
      {
        "misconceptionId": "G7-MACHINE:d11-D",
        "description": "Chose input \\(80\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Subtracted \\(5\\) from \\(85\\), as if the machine had added \\(5\\): \\(85 − 5 = 80\\).",
        "remediation": "Multiplying is undone by dividing: \\(85 ÷ 5 = 17\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Where do line L and line M meet?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −2 to 6 and y from −2 to 6; a straight line labelled line L passes through (0, −1) and (3, 5); a straight line labelled line M passes through (0, 5) and (5, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −2 to 6 and y from −2 to 6; a straight line labelled line L passes through (0, −1) and (3, 5); a straight line labelled line M passes through (0, 5) and (5, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"270\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,202 267,197 267,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"268\" x2=\"90\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,16 85,25 95,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"85\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"85\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"85\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"85\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"85\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"76\" y1=\"258\" x2=\"188\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"194\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line L</text>\n<line class=\"line\" x1=\"62\" y1=\"34\" x2=\"258\" y2=\"230\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"252\" y=\"244\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line M</text>\n</svg></div>",
    "options": [
      {
        "text": "They meet at (\\(2\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. Follow both lines to the square where they cross: \\(x = 2\\), where line L is at \\(2 × 2 − 1 = 3\\) and line M is at \\(5 − 2 = 3\\), so the point is (\\(2\\), \\(3\\))."
      },
      {
        "text": "They meet at (\\(3\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose They meet at (\\(3\\), \\(2\\)). Swapped the coordinates, writing the \\(y\\) value \\(3\\) before the \\(x\\) value \\(2\\); the \\(x\\) value comes first, so the point is (\\(2\\), \\(3\\)).",
        "misconceptionId": "G7-COORDORDER:d12-B"
      },
      {
        "text": "They meet at (\\(3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose They meet at (\\(3\\), \\(5\\)). Used the top end of line L, (\\(3\\), \\(5\\)), as the meeting point; line M is at \\(5 − 3 = 2\\) when \\(x = 3\\), so the lines have not met there, and they cross at (\\(2\\), \\(3\\)).",
        "misconceptionId": "G7-GRAPHSTORY:d12-C"
      },
      {
        "text": "They meet at (\\(0\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose They meet at (\\(0\\), \\(5\\)). Read where line M crosses the \\(y\\) axis, (\\(0\\), \\(5\\)), as the meeting point; line L is at \\(−1\\) there, so the lines are apart, and they cross at (\\(2\\), \\(3\\)).",
        "misconceptionId": "G7-INTERCEPT:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers reading where two lines meet from a picture; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:d12-B",
        "description": "Chose They meet at (\\(3\\), \\(2\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates, writing the \\(y\\) value \\(3\\) before the \\(x\\) value \\(2\\); the \\(x\\) value comes first, so the point is (\\(2\\), \\(3\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d12-C",
        "description": "Chose They meet at (\\(3\\), \\(5\\))",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Used the top end of line L, (\\(3\\), \\(5\\)), as the meeting point; line M is at \\(5 − 3 = 2\\) when \\(x = 3\\), so the lines have not met there, and they cross at (\\(2\\), \\(3\\)).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-INTERCEPT:d12-D",
        "description": "Chose They meet at (\\(0\\), \\(5\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Read where line M crosses the \\(y\\) axis, (\\(0\\), \\(5\\)), as the meeting point; line L is at \\(−1\\) there, so the lines are apart, and they cross at (\\(2\\), \\(3\\)).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "What comes next: \\(3\\), \\(6\\), \\(12\\), \\(24\\)?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Read the rule as add \\(3\\) from the first gap \\((6 − 3 = 3)\\) and added it to \\(24\\) \\((24 + 3 = 27)\\); the terms double, \\(6 ÷ 3 = 2\\) and \\(12 ÷ 6 = 2\\).",
        "misconceptionId": "G7-SEQSTEP:d13-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Added the last gap \\((24 − 12 = 12)\\) to \\(24\\) \\((24 + 12 = 36)\\); the gaps \\(3\\), \\(6\\), \\(12\\) keep growing, so the rule is multiply by \\(2\\).",
        "misconceptionId": "G7-SEQSTEP:d13-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Added the second gap \\((12 − 6 = 6)\\) to \\(24\\) \\((24 + 6 = 30)\\); the gaps are not equal, so the rule is multiply by \\(2\\).",
        "misconceptionId": "G7-SEQSTEP:d13-C"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. Each term is double the one before (\\(6 ÷ 3 = 2\\), \\(12 ÷ 6 = 2\\), \\(24 ÷ 12 = 2\\)), so the next is \\(24 × 2 = 48\\)."
      }
    ],
    "backward": "No Stage 7 source covers a term-to-term rule that multiplies; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SEQSTEP:d13-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Read the rule as add \\(3\\) from the first gap \\((6 − 3 = 3)\\) and added it to \\(24\\) \\((24 + 3 = 27)\\); the terms double, \\(6 ÷ 3 = 2\\) and \\(12 ÷ 6 = 2\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d13-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Added the last gap \\((24 − 12 = 12)\\) to \\(24\\) \\((24 + 12 = 36)\\); the gaps \\(3\\), \\(6\\), \\(12\\) keep growing, so the rule is multiply by \\(2\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d13-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Added the second gap \\((12 − 6 = 6)\\) to \\(24\\) \\((24 + 6 = 30)\\); the gaps are not equal, so the rule is multiply by \\(2\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Point A is \\(3\\) left and \\(5\\) up from (\\(0\\), \\(0\\)). Which pair?",
    "options": [
      {
        "text": "(\\(5\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−3\\)). Read the vertical position first and the horizontal position second, so the \\(5\\) and the \\(−3\\) changed places; the pair is (\\(x\\), \\(y\\)), so the point is (\\(−3\\), \\(5\\)).",
        "misconceptionId": "G7-COORDORDER:d14-A"
      },
      {
        "text": "(\\(−3\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. Point A is \\(3\\) squares left of the vertical axis and \\(5\\) squares up, so \\(x = −3\\) and \\(y = 5\\): (\\(−3\\), \\(5\\))."
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(5\\)). Ignored that the point is left of the vertical axis and gave \\(x\\) a plus sign; the point is \\(3\\) squares left of the axis, so \\(x = −3\\).",
        "misconceptionId": "G7-SIGN:d14-C"
      },
      {
        "text": "(\\(−3\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−5\\)). Gave \\(y\\) a minus sign as if the point were below the horizontal axis; point A is \\(5\\) squares up, so \\(y = 5\\).",
        "misconceptionId": "G7-SIGN:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers four-quadrant coordinates; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:d14-A",
        "description": "Chose (\\(5\\), \\(−3\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Read the vertical position first and the horizontal position second, so the \\(5\\) and the \\(−3\\) changed places; the pair is (\\(x\\), \\(y\\)), so the point is (\\(−3\\), \\(5\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-SIGN:d14-C",
        "description": "Chose (\\(3\\), \\(5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Ignored that the point is left of the vertical axis and gave \\(x\\) a plus sign; the point is \\(3\\) squares left of the axis, so \\(x = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SIGN:d14-D",
        "description": "Chose (\\(−3\\), \\(−5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Gave \\(y\\) a minus sign as if the point were below the horizontal axis; point A is \\(5\\) squares up, so \\(y = 5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Find the 25th term of \\(5n − 3\\).",
    "options": [
      {
        "text": "\\(122\\)",
        "correct": true,
        "feedback": "Correct. Put \\(n = 25\\): \\(5 × 25 = 125\\), then \\(125 − 3 = 122\\)."
      },
      {
        "text": "\\(128\\)",
        "correct": false,
        "feedback": "Chose \\(128\\). Added the \\(3\\) instead of taking it away: \\(5 × 25 = 125\\) and \\(125 + 3 = 128\\). The rule takes \\(3\\) off: \\(125 − 3 = 122\\).",
        "misconceptionId": "G7-OPSWAP:d15-B"
      },
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). Found \\(5 × 25 = 125\\) and ignored the \\(3\\) to take away. Taking \\(3\\) away gives \\(125 − 3 = 122\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Took \\(3\\) from the position, \\(25 − 3 = 22\\), without multiplying by \\(5\\). The term needs \\(5 × 25 = 125\\) first, then \\(125 − 3 = 122\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers a term from an nth term with a negative constant; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d15-B",
        "description": "Chose \\(128\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) instead of taking it away: \\(5 × 25 = 125\\) and \\(125 + 3 = 128\\).",
        "remediation": "The rule takes \\(3\\) off: \\(125 − 3 = 122\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-C",
        "description": "Chose \\(125\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(5 × 25 = 125\\) and ignored the \\(3\\) to take away.",
        "remediation": "Taking \\(3\\) away gives \\(125 − 3 = 122\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(3\\) from the position, \\(25 − 3 = 22\\), without multiplying by \\(5\\).",
        "remediation": "The term needs \\(5 × 25 = 125\\) first, then \\(125 − 3 = 122\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which line is parallel to the \\(y\\) axis?",
    "options": [
      {
        "text": "\\(y = −4\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4\\). Matched the letter in the words \\(y\\) axis to the letter in the equation; \\(y = −4\\) is flat, running along the \\(x\\) axis, and only \\(x = −4\\) is vertical.",
        "misconceptionId": "G7-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(y = −4x\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x\\). Picked the line through the origin, thinking a line through (\\(0\\), \\(0\\)) runs along the \\(y\\) axis; \\(y = −4x\\) slopes down, and only \\(x = −4\\) is vertical.",
        "misconceptionId": "G7-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(x = −4\\)",
        "correct": true,
        "feedback": "Correct. A line parallel to the \\(y\\) axis is vertical, so every point on it has the same \\(x\\), and the line is \\(x = −4\\)."
      },
      {
        "text": "\\(y = x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = x − 4\\). Picked the line meeting the \\(y\\) axis at (\\(0\\), \\(−4\\)), thinking touching the \\(y\\) axis means parallel to it; \\(y = x − 4\\) slopes up and crosses the \\(y\\) axis.",
        "misconceptionId": "G7-INTERCEPT:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers which line is parallel to an axis; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d16-A",
        "description": "Chose \\(y = −4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched the letter in the words \\(y\\) axis to the letter in the equation; \\(y = −4\\) is flat, running along the \\(x\\) axis, and only \\(x = −4\\) is vertical.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-B",
        "description": "Chose \\(y = −4x\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the line through the origin, thinking a line through (\\(0\\), \\(0\\)) runs along the \\(y\\) axis; \\(y = −4x\\) slopes down, and only \\(x = −4\\) is vertical.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INTERCEPT:d16-D",
        "description": "Chose \\(y = x − 4\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Picked the line meeting the \\(y\\) axis at (\\(0\\), \\(−4\\)), thinking touching the \\(y\\) axis means parallel to it; \\(y = x − 4\\) slopes up and crosses the \\(y\\) axis.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Which equation matches the machine: multiply by \\(7\\)?",
    "options": [
      {
        "text": "\\(y = x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(y = x + 7\\). Added \\(7\\) to \\(x\\) instead of multiplying by \\(7\\); for \\(x = 2\\) this gives \\(9\\), but the machine gives \\(14\\).",
        "misconceptionId": "G7-OPSWAP:d17-A"
      },
      {
        "text": "\\(y = \\frac{x}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{7}\\). Divided \\(x\\) by \\(7\\) instead of multiplying by \\(7\\); for \\(x = 2\\) this gives \\(\\frac{2}{7}\\), but the machine gives \\(14\\).",
        "misconceptionId": "G7-OPSWAP:d17-B"
      },
      {
        "text": "\\(y = x − 7\\)",
        "correct": false,
        "feedback": "Chose \\(y = x − 7\\). Subtracted \\(7\\) from \\(x\\) instead of multiplying by \\(7\\); for \\(x = 2\\) this gives \\(−5\\), but the machine gives \\(14\\).",
        "misconceptionId": "G7-OPSWAP:d17-C"
      },
      {
        "text": "\\(y = 7x\\)",
        "correct": true,
        "feedback": "Correct. Multiplying the input \\(x\\) by \\(7\\) is written \\(7x\\), so \\(y = 7x\\); check \\(x = 2\\): \\(7 × 2 = 14\\)."
      }
    ],
    "backward": "No Stage 7 source covers writing a machine as an equation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d17-A",
        "description": "Chose \\(y = x + 7\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7\\) to \\(x\\) instead of multiplying by \\(7\\); for \\(x = 2\\) this gives \\(9\\), but the machine gives \\(14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:d17-B",
        "description": "Chose \\(y = \\frac{x}{7}\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(x\\) by \\(7\\) instead of multiplying by \\(7\\); for \\(x = 2\\) this gives \\(\\frac{2}{7}\\), but the machine gives \\(14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:d17-C",
        "description": "Chose \\(y = x − 7\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(7\\) from \\(x\\) instead of multiplying by \\(7\\); for \\(x = 2\\) this gives \\(−5\\), but the machine gives \\(14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Litres in a tank against minutes. Which story fits the graph?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 8; the tank graph is drawn in straight sections through (0, 0), (3, 6), (6, 6).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 8; the tank graph is drawn in straight sections through (0, 0), (3, 6), (6, 6).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,258 118,90 202,90\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"258\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"90\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"90\" r=\"3\" fill=\"#1d4ed8\"/>\n<text class=\"graph-label\" x=\"60.8\" y=\"244.4\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">tank</text>\n</svg></div>",
    "options": [
      {
        "text": "It fills steadily all the time",
        "correct": false,
        "feedback": "Chose It fills steadily all the time. Read the flat section from \\(3\\) to \\(6\\) minutes as another rise; there the litres stay at \\(6\\), so the tank is not filling.",
        "misconceptionId": "G7-GRADIENT:d18-A"
      },
      {
        "text": "It fills steadily, then empties",
        "correct": false,
        "feedback": "Chose It fills steadily, then empties. Read the flat section as a fall; a falling graph would go below \\(6\\) litres, but this one stays at \\(6\\), so nothing is lost.",
        "misconceptionId": "G7-GRAPHSTORY:d18-B"
      },
      {
        "text": "It fills steadily, then stays the same",
        "correct": true,
        "feedback": "Correct. The graph rises \\(6\\) litres in the first \\(3\\) minutes, then stays at \\(6\\) litres for the next \\(3\\) minutes, which is a steady fill and then no change."
      },
      {
        "text": "It stays the same, then fills steadily",
        "correct": false,
        "feedback": "Chose It stays the same, then fills steadily. Read the sections in the wrong order; the graph rises first, from \\(0\\) to \\(6\\) litres in \\(3\\) minutes, and is flat afterwards.",
        "misconceptionId": "G7-GRAPHSTORY:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers matching a story to the shape of a graph; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d18-A",
        "description": "Chose It fills steadily all the time",
        "rootCause": "Gradient of a Graph Misread — Read the flat section from \\(3\\) to \\(6\\) minutes as another rise; there the litres stay at \\(6\\), so the tank is not filling.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d18-B",
        "description": "Chose It fills steadily, then empties",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Read the flat section as a fall; a falling graph would go below \\(6\\) litres, but this one stays at \\(6\\), so nothing is lost.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d18-D",
        "description": "Chose It stays the same, then fills steadily",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Read the sections in the wrong order; the graph rises first, from \\(0\\) to \\(6\\) litres in \\(3\\) minutes, and is flat afterwards.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "What is the rule for \\(4\\), \\(12\\), \\(36\\), \\(108\\)?",
    "options": [
      {
        "text": "add \\(8\\)",
        "correct": false,
        "feedback": "Chose add \\(8\\). Found the first gap \\((12 − 4 = 8)\\) and read the rule as adding it; adding \\(8\\) to \\(12\\) gives \\(20\\), not \\(36\\), so the rule is multiply by \\(3\\).",
        "misconceptionId": "G7-SEQSTEP:d19-A"
      },
      {
        "text": "multiply by \\(3\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(3\\) times the one before (\\(12 ÷ 4 = 3\\), \\(36 ÷ 12 = 3\\), \\(108 ÷ 36 = 3\\)), so the rule is multiply by \\(3\\)."
      },
      {
        "text": "multiply by \\(9\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(9\\). Divided terms two places apart \\((36 ÷ 4 = 9)\\) as if they were neighbours; neighbours give \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G7-SEQSTEP:d19-C"
      },
      {
        "text": "add \\(72\\)",
        "correct": false,
        "feedback": "Chose add \\(72\\). Took the last gap \\((108 − 36 = 72)\\) as the rule; adding \\(72\\) to \\(12\\) gives \\(84\\), not \\(36\\), so the rule is multiply by \\(3\\).",
        "misconceptionId": "G7-SEQSTEP:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers stating a term-to-term rule that multiplies; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SEQSTEP:d19-A",
        "description": "Chose add \\(8\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Found the first gap \\((12 − 4 = 8)\\) and read the rule as adding it; adding \\(8\\) to \\(12\\) gives \\(20\\), not \\(36\\), so the rule is multiply by \\(3\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d19-C",
        "description": "Chose multiply by \\(9\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Divided terms two places apart \\((36 ÷ 4 = 9)\\) as if they were neighbours; neighbours give \\(12 ÷ 4 = 3\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d19-D",
        "description": "Chose add \\(72\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Took the last gap \\((108 − 36 = 72)\\) as the rule; adding \\(72\\) to \\(12\\) gives \\(84\\), not \\(36\\), so the rule is multiply by \\(3\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "For \\(y = 6x + 5\\), find \\(y\\) when \\(x = 40\\).",
    "options": [
      {
        "text": "\\(245\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 40 = 240\\), and \\(240 + 5 = 245\\)."
      },
      {
        "text": "\\(240\\)",
        "correct": false,
        "feedback": "Chose \\(240\\). Multiplied \\(6\\) by \\(40\\) \\((6 × 40 = 240)\\) and stopped, leaving out the \\(5\\); the rule adds \\(5\\), so \\(240 + 5 = 245\\).",
        "misconceptionId": "G7-SOLVEEND:d20-B"
      },
      {
        "text": "\\(206\\)",
        "correct": false,
        "feedback": "Chose \\(206\\). Multiplied the \\(5\\) by \\(40\\) \\((5 × 40 = 200)\\) and added \\(6\\) \\((200 + 6 = 206)\\); the \\(6\\) multiplies \\(x\\), so \\(6 × 40 = 240\\), and the \\(5\\) is added: \\(245\\).",
        "misconceptionId": "G7-WRONGOP:d20-C"
      },
      {
        "text": "\\(270\\)",
        "correct": false,
        "feedback": "Chose \\(270\\). Added \\(5\\) to \\(x\\) first \\((40 + 5 = 45)\\) and then multiplied by \\(6\\) \\((6 × 45 = 270)\\); only \\(x\\) is multiplied, so \\(6 × 40 = 240\\) and then \\(240 + 5 = 245\\).",
        "misconceptionId": "G7-INCOMPLETE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a table value from a rule; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:d20-B",
        "description": "Chose \\(240\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(6\\) by \\(40\\) \\((6 × 40 = 240)\\) and stopped, leaving out the \\(5\\); the rule adds \\(5\\), so \\(240 + 5 = 245\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-WRONGOP:d20-C",
        "description": "Chose \\(206\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the \\(5\\) by \\(40\\) \\((5 × 40 = 200)\\) and added \\(6\\) \\((200 + 6 = 206)\\); the \\(6\\) multiplies \\(x\\), so \\(6 × 40 = 240\\), and the \\(5\\) is added: \\(245\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d20-D",
        "description": "Chose \\(270\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(5\\) to \\(x\\) first \\((40 + 5 = 45)\\) and then multiplied by \\(6\\) \\((6 × 45 = 270)\\); only \\(x\\) is multiplied, so \\(6 × 40 = 240\\) and then \\(240 + 5 = 245\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Find the nth term of \\(−4\\), \\(−8\\), \\(−12\\), \\(−16\\).",
    "options": [
      {
        "text": "\\(4n\\)",
        "correct": false,
        "feedback": "Chose \\(4n\\). Dropped the minus sign, although the terms fall by \\(4\\) each time. At \\(n = 1\\), \\(4n\\) gives \\(4\\), but the first term is \\(−4\\); \\(−4n\\) gives \\(−4\\).",
        "misconceptionId": "G7-SEQSTEP:d21-A"
      },
      {
        "text": "\\(n − 4\\)",
        "correct": false,
        "feedback": "Chose \\(n − 4\\). Added the difference \\(−4\\) to \\(n\\), \\(n + (−4) = n − 4\\), instead of multiplying \\(n\\) by it. At \\(n = 2\\), \\(n − 4\\) gives \\(2 − 4 = −2\\), but the 2nd term is \\(−8\\).",
        "misconceptionId": "G7-OPSWAP:d21-B"
      },
      {
        "text": "\\(−4n\\)",
        "correct": true,
        "feedback": "Correct. The terms fall by \\(4\\) each time, so the coefficient is \\(−4\\). At \\(n = 1\\); \\(−4 × 1 = −4\\), which is the first term, so there is no constant."
      },
      {
        "text": "\\(−4n − 4\\)",
        "correct": false,
        "feedback": "Chose \\(−4n − 4\\). Added the first term \\(−4\\) as a constant as well, although \\(−4n\\) already gives \\(−4\\) at \\(n = 1\\). With the constant: \\(−4 × 1 − 4 = −8\\), but the 1st term is \\(−4\\).",
        "misconceptionId": "G7-NTHRULE:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers the nth term of a decreasing multiple sequence; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SEQSTEP:d21-A",
        "description": "Chose \\(4n\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Dropped the minus sign, although the terms fall by \\(4\\) each time.",
        "remediation": "At \\(n = 1\\), \\(4n\\) gives \\(4\\), but the first term is \\(−4\\); \\(−4n\\) gives \\(−4\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d21-B",
        "description": "Chose \\(n − 4\\)",
        "rootCause": "Wrong Operation Substituted — Added the difference \\(−4\\) to \\(n\\), \\(n + (−4) = n − 4\\), instead of multiplying \\(n\\) by it.",
        "remediation": "At \\(n = 2\\), \\(n − 4\\) gives \\(2 − 4 = −2\\), but the 2nd term is \\(−8\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:d21-D",
        "description": "Chose \\(−4n − 4\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Added the first term \\(−4\\) as a constant as well, although \\(−4n\\) already gives \\(−4\\) at \\(n = 1\\).",
        "remediation": "With the constant: \\(−4 × 1 − 4 = −8\\), but the 1st term is \\(−4\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which statement about line L is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; a straight line labelled line L passes through (−1, 4) and (1, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; a straight line labelled line L passes through (−1, 4) and (1, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"146\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"320\" y=\"364\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line L</text>\n</svg></div>",
    "options": [
      {
        "text": "gradient greater than \\(0\\) and intercept greater than \\(0\\)",
        "correct": false,
        "feedback": "Chose gradient greater than \\(0\\) and intercept greater than \\(0\\). Read the line as rising, ignoring that \\(y\\) drops from \\(4\\) to \\(0\\) as \\(x\\) goes from \\(−1\\) to \\(1\\); the rise is \\(−4\\) over a run of \\(2\\), so the gradient is less than \\(0\\).",
        "misconceptionId": "G7-GRADIENT:d22-A"
      },
      {
        "text": "gradient greater than \\(0\\) and intercept less than \\(0\\)",
        "correct": false,
        "feedback": "Chose gradient greater than \\(0\\) and intercept less than \\(0\\). Reversed both signs, reading the fall as a rise and the crossing at (\\(0\\), \\(2\\)) as below zero; the gradient is \\(−2\\) and the intercept is \\(2\\).",
        "misconceptionId": "G7-GRADIENT:d22-B"
      },
      {
        "text": "gradient less than \\(0\\) and intercept less than \\(0\\)",
        "correct": false,
        "feedback": "Chose gradient less than \\(0\\) and intercept less than \\(0\\). Applied the downward direction to the intercept as well; the line crosses the \\(y\\) axis at (\\(0\\), \\(2\\)), above the \\(x\\) axis, so the intercept is greater than \\(0\\).",
        "misconceptionId": "G7-INTERCEPT:d22-C"
      },
      {
        "text": "gradient less than \\(0\\) and intercept greater than \\(0\\)",
        "correct": true,
        "feedback": "Correct. From (\\(−1\\), \\(4\\)) to (\\(1\\), \\(0\\)) the line falls, rise \\(−4\\) over run \\(2\\), so the gradient \\(−2\\) is less than \\(0\\); it crosses the \\(y\\) axis at (\\(0\\), \\(2\\)), so the intercept is greater than \\(0\\)."
      }
    ],
    "backward": "No Stage 7 source covers telling the signs of a gradient and an intercept from a line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d22-A",
        "description": "Chose gradient greater than \\(0\\) and intercept greater than \\(0\\)",
        "rootCause": "Gradient of a Graph Misread — Read the line as rising, ignoring that \\(y\\) drops from \\(4\\) to \\(0\\) as \\(x\\) goes from \\(−1\\) to \\(1\\); the rise is \\(−4\\) over a run of \\(2\\), so the gradient is less than \\(0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d22-B",
        "description": "Chose gradient greater than \\(0\\) and intercept less than \\(0\\)",
        "rootCause": "Gradient of a Graph Misread — Reversed both signs, reading the fall as a rise and the crossing at (\\(0\\), \\(2\\)) as below zero; the gradient is \\(−2\\) and the intercept is \\(2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INTERCEPT:d22-C",
        "description": "Chose gradient less than \\(0\\) and intercept less than \\(0\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Applied the downward direction to the intercept as well; the line crosses the \\(y\\) axis at (\\(0\\), \\(2\\)), above the \\(x\\) axis, so the intercept is greater than \\(0\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "\\(y = 6x − 4\\). When \\(x = 29\\), the output is ☐.",
    "options": [
      {
        "text": "\\(170\\)",
        "correct": true,
        "feedback": "Correct. Put \\(x = 29\\) in: \\(6 × 29 = 174\\), then \\(174 − 4 = 170\\)."
      },
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). Subtracted \\(4\\) from \\(29\\) before multiplying: \\(25 × 6 = 150\\). Only \\(x\\) is multiplied by \\(6\\); the \\(4\\) comes off afterwards: \\(174 − 4 = 170\\).",
        "misconceptionId": "G7-REARRANGE:d23-B"
      },
      {
        "text": "\\(174\\)",
        "correct": false,
        "feedback": "Chose \\(174\\). Multiplied \\(29\\) by \\(6\\) and stopped; the subtraction of \\(4\\) is missing: \\(174 − 4 = 170\\).",
        "misconceptionId": "G7-SOLVEEND:d23-C"
      },
      {
        "text": "\\(178\\)",
        "correct": false,
        "feedback": "Chose \\(178\\). Added \\(4\\) after multiplying instead of subtracting: \\(174 + 4 = 178\\). The rule subtracts \\(4\\): \\(174 − 4 = 170\\).",
        "misconceptionId": "G7-OPSWAP:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers evaluating \\(y = 6x − 4\\) for a given \\(x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:d23-B",
        "description": "Chose \\(150\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(4\\) from \\(29\\) before multiplying: \\(25 × 6 = 150\\).",
        "remediation": "Only \\(x\\) is multiplied by \\(6\\); the \\(4\\) comes off afterwards: \\(174 − 4 = 170\\)."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d23-C",
        "description": "Chose \\(174\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(29\\) by \\(6\\) and stopped; the subtraction of \\(4\\) is missing: \\(174 − 4 = 170\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OPSWAP:d23-D",
        "description": "Chose \\(178\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) after multiplying instead of subtracting: \\(174 + 4 = 178\\).",
        "remediation": "The rule subtracts \\(4\\): \\(174 − 4 = 170\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Distance walked in metres. At the last rate, distance at \\(8\\) minutes? Table: (\\(0\\), \\(0\\)), (\\(1\\), \\(100\\)), (\\(2\\), \\(200\\)), (\\(3\\), \\(230\\)), (\\(4\\), \\(260\\))",
    "options": [
      {
        "text": "\\(660\\) metres",
        "correct": false,
        "feedback": "Chose \\(660\\) metres. Continued with the first rate, \\(100\\) metres a minute, for the last \\(4\\) minutes: \\(4 × 100 = 400\\) and \\(260 + 400 = 660\\); the rate changed to \\(30\\), so \\(260 + 120 = 380\\).",
        "misconceptionId": "G7-GRAPHSTORY:d24-A"
      },
      {
        "text": "\\(380\\) metres",
        "correct": true,
        "feedback": "Correct. The last rate is \\(260 − 230 = 30\\) metres a minute; from \\(4\\) to \\(8\\) minutes is \\(4\\) minutes, \\(4 × 30 = 120\\), and \\(260 + 120 = 380\\)."
      },
      {
        "text": "\\(240\\) metres",
        "correct": false,
        "feedback": "Chose \\(240\\) metres. Multiplied the last rate by \\(8\\) minutes, \\(30 × 8 = 240\\), as if the walk started again from \\(0\\); the walk is already at \\(260\\) after \\(4\\) minutes, so \\(260 + 120 = 380\\).",
        "misconceptionId": "G7-GRAPHSTORY:d24-C"
      },
      {
        "text": "\\(290\\) metres",
        "correct": false,
        "feedback": "Chose \\(290\\) metres. Added the last rate once, \\(260 + 30 = 290\\), which is only one more minute; from \\(4\\) to \\(8\\) minutes is \\(4\\) minutes, so \\(260 + 120 = 380\\).",
        "misconceptionId": "G7-GRAPHSTORY:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers continuing a journey whose rate changes; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRAPHSTORY:d24-A",
        "description": "Chose \\(660\\) metres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Continued with the first rate, \\(100\\) metres a minute, for the last \\(4\\) minutes: \\(4 × 100 = 400\\) and \\(260 + 400 = 660\\); the rate changed to \\(30\\), so \\(260 + 120 = 380\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d24-C",
        "description": "Chose \\(240\\) metres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Multiplied the last rate by \\(8\\) minutes, \\(30 × 8 = 240\\), as if the walk started again from \\(0\\); the walk is already at \\(260\\) after \\(4\\) minutes, so \\(260 + 120 = 380\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d24-D",
        "description": "Chose \\(290\\) metres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Added the last rate once, \\(260 + 30 = 290\\), which is only one more minute; from \\(4\\) to \\(8\\) minutes is \\(4\\) minutes, so \\(260 + 120 = 380\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Cell counts \\(5\\), \\(10\\), \\(20\\), \\(40\\). Which rule links them?",
    "options": [
      {
        "text": "add \\(5\\)",
        "correct": false,
        "feedback": "Chose add \\(5\\). Read the first gap \\((10 − 5 = 5)\\) as an adding rule; adding \\(5\\) to \\(10\\) gives \\(15\\), not \\(20\\), so the rule is multiply by \\(2\\).",
        "misconceptionId": "G7-SEQSTEP:r1-A"
      },
      {
        "text": "multiply by \\(8\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(8\\). Divided the last count by the first \\((40 ÷ 5 = 8)\\) and ignored the counts between them; neighbouring counts give \\(10 ÷ 5 = 2\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-B"
      },
      {
        "text": "add \\(35\\)",
        "correct": false,
        "feedback": "Chose add \\(35\\). Used the whole rise from the first count to the last \\((40 − 5 = 35)\\) as one step; that rise covers three steps and is not equal each time.",
        "misconceptionId": "G7-GRADIENT:r1-C"
      },
      {
        "text": "multiply by \\(2\\)",
        "correct": true,
        "feedback": "Correct. Each count is double the one before (\\(10 ÷ 5 = 2\\), \\(20 ÷ 10 = 2\\), \\(40 ÷ 20 = 2\\)), so the rule is multiply by \\(2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for stating a multiplying rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SEQSTEP:r1-A",
        "description": "Chose add \\(5\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Read the first gap \\((10 − 5 = 5)\\) as an adding rule; adding \\(5\\) to \\(10\\) gives \\(15\\), not \\(20\\), so the rule is multiply by \\(2\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-B",
        "description": "Chose multiply by \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the last count by the first \\((40 ÷ 5 = 8)\\) and ignored the counts between them; neighbouring counts give \\(10 ÷ 5 = 2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-GRADIENT:r1-C",
        "description": "Chose add \\(35\\)",
        "rootCause": "Gradient of a Graph Misread — Used the whole rise from the first count to the last \\((40 − 5 = 35)\\) as one step; that rise covers three steps and is not equal each time.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Rule: \\(y = 8x + 3\\). Complete the pair (\\(30\\), ☐).",
    "options": [
      {
        "text": "\\(720\\)",
        "correct": false,
        "feedback": "Chose \\(720\\). Multiplied all three numbers \\((8 × 30 × 3 = 720)\\) instead of multiplying \\(8\\) by \\(30\\) and adding \\(3\\); \\(240 + 3 = 243\\).",
        "misconceptionId": "G7-OPSWAP:r2-A"
      },
      {
        "text": "\\(243\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 30 = 240\\), and \\(240 + 3 = 243\\)."
      },
      {
        "text": "\\(237\\)",
        "correct": false,
        "feedback": "Chose \\(237\\). Took the \\(3\\) away from \\(8 × 30 = 240\\) instead of adding it \\((240 − 3 = 237)\\); the rule is \\(8x + 3\\), so \\(240 + 3 = 243\\).",
        "misconceptionId": "G7-OPSWAP:r2-C"
      },
      {
        "text": "\\(264\\)",
        "correct": false,
        "feedback": "Chose \\(264\\). Added \\(3\\) to \\(x\\) first \\((30 + 3 = 33)\\) and then multiplied by \\(8\\) \\((8 × 33 = 264)\\); only \\(x\\) is multiplied, so \\(8 × 30 = 240\\) and \\(240 + 3 = 243\\).",
        "misconceptionId": "G7-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a table value from a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r2-A",
        "description": "Chose \\(720\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied all three numbers \\((8 × 30 × 3 = 720)\\) instead of multiplying \\(8\\) by \\(30\\) and adding \\(3\\); \\(240 + 3 = 243\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:r2-C",
        "description": "Chose \\(237\\)",
        "rootCause": "Wrong Operation Substituted — Took the \\(3\\) away from \\(8 × 30 = 240\\) instead of adding it \\((240 − 3 = 237)\\); the rule is \\(8x + 3\\), so \\(240 + 3 = 243\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r2-D",
        "description": "Chose \\(264\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(3\\) to \\(x\\) first \\((30 + 3 = 33)\\) and then multiplied by \\(8\\) \\((8 × 33 = 264)\\); only \\(x\\) is multiplied, so \\(8 × 30 = 240\\) and \\(240 + 3 = 243\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Position then term. Find the nth term. Table: (\\(1\\), \\(−5\\)), (\\(2\\), \\(−10\\)), (\\(3\\), \\(−15\\)), (\\(4\\), \\(−20\\))",
    "options": [
      {
        "text": "\\(−5n\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(−5\\) times its position: \\(−5 × 1 = −5\\); \\(−5 × 2 = −10\\); \\(−5 × 3 = −15\\)."
      },
      {
        "text": "\\(5n\\)",
        "correct": false,
        "feedback": "Chose \\(5n\\). Dropped the minus sign because the position grows while the pairs fall. At \\(n = 1\\), \\(5n\\) gives \\(5\\), but the first pair is (\\(1\\), \\(−5\\)); \\(−5n\\) gives \\(−5\\).",
        "misconceptionId": "G7-SIGN:r3-B"
      },
      {
        "text": "\\(−\\frac{n}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{n}{5}\\). Divided the position by \\(5\\) instead of multiplying it, so the pairs are read backwards. At \\(n = 5\\), \\(−\\frac{n}{5}\\) gives \\(−1\\), but \\(−5n\\) gives \\(−25\\).",
        "misconceptionId": "G7-OPSWAP:r3-C"
      },
      {
        "text": "\\(−10n\\)",
        "correct": false,
        "feedback": "Chose \\(−10n\\). Took the second pair (\\(2\\), \\(−10\\)) alone and used \\(−10\\) as the multiplier. At \\(n = 1\\), \\(−10n\\) gives \\(−10\\), but the first pair is (\\(1\\), \\(−5\\)); \\(−5n\\) gives \\(−5\\).",
        "misconceptionId": "G7-NTHRULE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the nth term of a decreasing multiple sequence read from a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r3-B",
        "description": "Chose \\(5n\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign because the position grows while the pairs fall.",
        "remediation": "At \\(n = 1\\), \\(5n\\) gives \\(5\\), but the first pair is (\\(1\\), \\(−5\\)); \\(−5n\\) gives \\(−5\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r3-C",
        "description": "Chose \\(−\\frac{n}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Divided the position by \\(5\\) instead of multiplying it, so the pairs are read backwards.",
        "remediation": "At \\(n = 5\\), \\(−\\frac{n}{5}\\) gives \\(−1\\), but \\(−5n\\) gives \\(−25\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:r3-D",
        "description": "Chose \\(−10n\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the second pair (\\(2\\), \\(−10\\)) alone and used \\(−10\\) as the multiplier.",
        "remediation": "At \\(n = 1\\), \\(−10n\\) gives \\(−10\\), but the first pair is (\\(1\\), \\(−5\\)); \\(−5n\\) gives \\(−5\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which line falls and crosses the \\(y\\) axis above \\(0\\)?",
    "options": [
      {
        "text": "\\(y = 5x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = 5x − 4\\). Swapped the two numbers, writing \\(5x − 4\\), so the gradient is \\(5\\) and the line rises; the fall needs a gradient of \\(−4\\) and the crossing needs the intercept \\(5\\).",
        "misconceptionId": "G7-GRADIENT:r4-A"
      },
      {
        "text": "\\(y = 4x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x + 5\\). Dropped the minus sign on the gradient, writing \\(4x + 5\\); a gradient of \\(4\\) rises, so a falling line needs \\(−4\\).",
        "misconceptionId": "G7-GRADIENT:r4-B"
      },
      {
        "text": "\\(y = −4x + 5\\)",
        "correct": true,
        "feedback": "Correct. A falling line has a negative gradient, here \\(−4\\), and crossing above \\(0\\) needs a positive intercept, \\(5\\), so \\(y = −4x + 5\\)."
      },
      {
        "text": "\\(y = −4x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x − 5\\). Copied the minus sign from the gradient onto the constant, making the intercept \\(−5\\); that crosses the \\(y\\) axis below \\(0\\), but the line must cross above, at \\(5\\).",
        "misconceptionId": "G7-GRADIENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling the signs of a gradient and an intercept from a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r4-A",
        "description": "Chose \\(y = 5x − 4\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the two numbers, writing \\(5x − 4\\), so the gradient is \\(5\\) and the line rises; the fall needs a gradient of \\(−4\\) and the crossing needs the intercept \\(5\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r4-B",
        "description": "Chose \\(y = 4x + 5\\)",
        "rootCause": "Gradient of a Graph Misread — Dropped the minus sign on the gradient, writing \\(4x + 5\\); a gradient of \\(4\\) rises, so a falling line needs \\(−4\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r4-D",
        "description": "Chose \\(y = −4x − 5\\)",
        "rootCause": "Gradient of a Graph Misread — Copied the minus sign from the gradient onto the constant, making the intercept \\(−5\\); that crosses the \\(y\\) axis below \\(0\\), but the line must cross above, at \\(5\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "A point on \\(y = 7x + 15\\) has \\(x = 22\\). Its output is ☐.",
    "options": [
      {
        "text": "\\(337\\)",
        "correct": false,
        "feedback": "Chose \\(337\\). Swapped the two numbers of the rule, multiplying \\(22\\) by \\(15\\) and adding \\(7\\): \\(22 × 15 = 330\\), \\(330 + 7 = 337\\). The rule multiplies by \\(7\\) and adds \\(15\\): \\(154 + 15 = 169\\).",
        "misconceptionId": "G7-SWAP:r5-A"
      },
      {
        "text": "\\(169\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 22 = 154\\), then \\(154 + 15 = 169\\)."
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Added \\(22\\), \\(7\\) and \\(15\\) instead of multiplying: \\(22 + 7 + 15 = 44\\). The rule needs \\(7 × 22 = 154\\), then \\(154 + 15 = 169\\).",
        "misconceptionId": "G7-OPSWAP:r5-C"
      },
      {
        "text": "\\(154\\)",
        "correct": false,
        "feedback": "Chose \\(154\\). Multiplied \\(22\\) by \\(7\\) and left out the \\(15\\): the rule also adds \\(15\\), so \\(154 + 15 = 169\\).",
        "misconceptionId": "G7-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for evaluating an equation of the form \\(y = 6x − 4\\) for a given \\(x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:r5-A",
        "description": "Chose \\(337\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two numbers of the rule, multiplying \\(22\\) by \\(15\\) and adding \\(7\\): \\(22 × 15 = 330\\), \\(330 + 7 = 337\\).",
        "remediation": "The rule multiplies by \\(7\\) and adds \\(15\\): \\(154 + 15 = 169\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r5-C",
        "description": "Chose \\(44\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(22\\), \\(7\\) and \\(15\\) instead of multiplying: \\(22 + 7 + 15 = 44\\).",
        "remediation": "The rule needs \\(7 × 22 = 154\\), then \\(154 + 15 = 169\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r5-D",
        "description": "Chose \\(154\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(22\\) by \\(7\\) and left out the \\(15\\): the rule also adds \\(15\\), so \\(154 + 15 = 169\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Tank litres against minutes. Keep the last rate: litres at \\(8\\) minutes?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 404\" width=\"292\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 480; one square across is 1 and one square up is 40 litres; the tank graph is drawn in straight sections through (0, 0), (2, 160), (4, 240).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 480; one square across is 1 and one square up is 40 litres; the tank graph is drawn in straight sections through (0, 0), (2, 160), (4, 240).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"270\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,370 267,365 267,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y (litres)</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">120</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">160</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">200</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">240</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">280</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">320</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">360</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">400</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">440</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">480</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,370 90,258 146,202\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"370\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"258\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"202\" r=\"3\" fill=\"#1d4ed8\"/>\n<text class=\"graph-label\" x=\"60.8\" y=\"356.4\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">tank</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(560\\) litres",
        "correct": false,
        "feedback": "Chose \\(560\\) litres. Kept the first rate, \\(160 ÷ 2 = 80\\) a minute, for the last \\(4\\) minutes: \\(4 × 80 = 320\\) and \\(240 + 320 = 560\\); the graph has slowed to \\(40\\) a minute, so \\(240 + 160 = 400\\).",
        "misconceptionId": "G7-GRAPHSTORY:r6-A"
      },
      {
        "text": "\\(480\\) litres",
        "correct": false,
        "feedback": "Chose \\(480\\) litres. Doubled the \\(240\\) litres because \\(8\\) minutes is twice \\(4\\) minutes, \\(240 × 2 = 480\\); the rate is not the same after \\(4\\) minutes as before, so use the last section: \\(240 + 160 = 400\\).",
        "misconceptionId": "G7-GRAPHSTORY:r6-B"
      },
      {
        "text": "\\(320\\) litres",
        "correct": false,
        "feedback": "Chose \\(320\\) litres. Added one more rise of \\(80\\) to the \\(240\\), \\(240 + 80 = 320\\), treating \\(8\\) minutes as the next point \\(2\\) minutes on; \\(8\\) minutes is \\(4\\) minutes on, so add \\(4 × 40 = 160\\) to get \\(400\\).",
        "misconceptionId": "G7-GRADIENT:r6-C"
      },
      {
        "text": "\\(400\\) litres",
        "correct": true,
        "feedback": "Correct. The last section rises \\(240 − 160 = 80\\) in \\(2\\) minutes, which is \\(40\\) a minute; \\(4\\) more minutes add \\(4 × 40 = 160\\), and \\(240 + 160 = 400\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a journey whose rate changes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRAPHSTORY:r6-A",
        "description": "Chose \\(560\\) litres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Kept the first rate, \\(160 ÷ 2 = 80\\) a minute, for the last \\(4\\) minutes: \\(4 × 80 = 320\\) and \\(240 + 320 = 560\\); the graph has slowed to \\(40\\) a minute, so \\(240 + 160 = 400\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:r6-B",
        "description": "Chose \\(480\\) litres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Doubled the \\(240\\) litres because \\(8\\) minutes is twice \\(4\\) minutes, \\(240 × 2 = 480\\); the rate is not the same after \\(4\\) minutes as before, so use the last section: \\(240 + 160 = 400\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRADIENT:r6-C",
        "description": "Chose \\(320\\) litres",
        "rootCause": "Gradient of a Graph Misread — Added one more rise of \\(80\\) to the \\(240\\), \\(240 + 80 = 320\\), treating \\(8\\) minutes as the next point \\(2\\) minutes on; \\(8\\) minutes is \\(4\\) minutes on, so add \\(4 × 40 = 160\\) to get \\(400\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Door numbers run \\(9\\), \\(17\\), \\(25\\), \\(33\\). Which number is next?",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Added the first number \\((33 + 9 = 42)\\) instead of the step; the step is the gap between neighbours, \\(17 − 9 = 8\\).",
        "misconceptionId": "G7-WRONGOP:r7-A"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Used the gap between every second number \\((25 − 9 = 16)\\) as the step and added it \\((33 + 16 = 49)\\); the step between neighbours is \\(8\\).",
        "misconceptionId": "G7-SEQSTEP:r7-B"
      },
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. Each number is \\(8\\) more than the one before \\((17 − 9 = 8)\\), so the next is \\(33 + 8 = 41\\)."
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied the position of the next number by the step \\((5 × 8 = 40)\\) and ignored where the list starts; the next number is \\(33 + 8 = 41\\).",
        "misconceptionId": "G7-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing an increasing sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r7-A",
        "description": "Chose \\(42\\)",
        "rootCause": "Wrong Operation Substituted — Added the first number \\((33 + 9 = 42)\\) instead of the step; the step is the gap between neighbours, \\(17 − 9 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SEQSTEP:r7-B",
        "description": "Chose \\(49\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Used the gap between every second number \\((25 − 9 = 16)\\) as the step and added it \\((33 + 16 = 49)\\); the step between neighbours is \\(8\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the position of the next number by the step \\((5 × 8 = 40)\\) and ignored where the list starts; the next number is \\(33 + 8 = 41\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Point A is \\(4\\) right and \\(2\\) down from (\\(0\\), \\(0\\)). Which quadrant?",
    "options": [
      {
        "text": "the fourth quadrant",
        "correct": true,
        "feedback": "Correct. Point A is right of the vertical axis and below the horizontal axis, which is the fourth quadrant."
      },
      {
        "text": "the second quadrant",
        "correct": false,
        "feedback": "Chose the second quadrant. Numbered the quadrants clockwise from the top right; they are numbered anticlockwise, so the bottom right is the fourth quadrant.",
        "misconceptionId": "G7-COORDORDER:r8-B"
      },
      {
        "text": "the third quadrant",
        "correct": false,
        "feedback": "Chose the third quadrant. Saw that the point is below the horizontal axis and named the lower left; the point is also right of the vertical axis, so it is in the lower right.",
        "misconceptionId": "G7-COORDORDER:r8-C"
      },
      {
        "text": "the first quadrant",
        "correct": false,
        "feedback": "Chose the first quadrant. Looked only at the horizontal position, which is right of the vertical axis, and stopped; the point is also below the horizontal axis, so it is not in the first quadrant.",
        "misconceptionId": "G7-COORDORDER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the quadrant of a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:r8-B",
        "description": "Chose the second quadrant",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Numbered the quadrants clockwise from the top right; they are numbered anticlockwise, so the bottom right is the fourth quadrant.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-COORDORDER:r8-C",
        "description": "Chose the third quadrant",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Saw that the point is below the horizontal axis and named the lower left; the point is also right of the vertical axis, so it is in the lower right.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-COORDORDER:r8-D",
        "description": "Chose the first quadrant",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Looked only at the horizontal position, which is right of the vertical axis, and stopped; the point is also below the horizontal axis, so it is not in the first quadrant.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Row \\(n\\) has \\(9n + 8\\) seats. How many seats in row \\(14\\)?",
    "options": [
      {
        "text": "\\(121\\) seats",
        "correct": false,
        "feedback": "Chose \\(121\\) seats. Swapped the \\(9\\) and the \\(8\\), \\(8 × 14 + 9 = 112 + 9 = 121\\), so the coefficient and the constant changed places. The rule is \\(9 × 14 + 8 = 134\\).",
        "misconceptionId": "G7-COORDORDER:r9-A"
      },
      {
        "text": "\\(126\\) seats",
        "correct": false,
        "feedback": "Chose \\(126\\) seats. Found \\(9 × 14 = 126\\) and ignored the \\(8\\). Adding the \\(8\\) gives \\(126 + 8 = 134\\).",
        "misconceptionId": "G7-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(134\\) seats",
        "correct": true,
        "feedback": "Correct. Put \\(n = 14\\): \\(9 × 14 = 126\\), then \\(126 + 8 = 134\\)."
      },
      {
        "text": "\\(238\\) seats",
        "correct": false,
        "feedback": "Chose \\(238\\) seats. Added the \\(8\\) to the \\(9\\) first: \\(9 + 8 = 17\\) and \\(17 × 14 = 238\\). The \\(8\\) is added after multiplying: \\(9 × 14 = 126\\), then \\(126 + 8 = 134\\).",
        "misconceptionId": "G7-MACHINE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a term from an nth term of the form an + b, in a seating context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:r9-A",
        "description": "Chose \\(121\\) seats",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the \\(9\\) and the \\(8\\), \\(8 × 14 + 9 = 112 + 9 = 121\\), so the coefficient and the constant changed places.",
        "remediation": "The rule is \\(9 × 14 + 8 = 134\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r9-B",
        "description": "Chose \\(126\\) seats",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(9 × 14 = 126\\) and ignored the \\(8\\).",
        "remediation": "Adding the \\(8\\) gives \\(126 + 8 = 134\\)."
      },
      {
        "misconceptionId": "G7-MACHINE:r9-D",
        "description": "Chose \\(238\\) seats",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added the \\(8\\) to the \\(9\\) first: \\(9 + 8 = 17\\) and \\(17 × 14 = 238\\).",
        "remediation": "The \\(8\\) is added after multiplying: \\(9 × 14 = 126\\), then \\(126 + 8 = 134\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "What are the gradient and the intercept of the line \\(y = 9 − 2x\\)?",
    "options": [
      {
        "text": "gradient \\(9\\) and intercept \\(−2\\)",
        "correct": false,
        "feedback": "Chose gradient \\(9\\) and intercept \\(−2\\). Read the numbers in the order printed, taking \\(9\\) as the gradient and \\(−2\\) as the intercept; the \\(9\\) stands alone, so it is the intercept, and the \\(−2\\) multiplies \\(x\\).",
        "misconceptionId": "G7-GRADIENT:r10-A"
      },
      {
        "text": "gradient \\(−2\\) and intercept \\(9\\)",
        "correct": true,
        "feedback": "Correct. Rewrite \\(y = 9 − 2x\\) as \\(y = −2x + 9\\): the number multiplying \\(x\\) is \\(−2\\) and the constant is \\(9\\)."
      },
      {
        "text": "gradient \\(−2\\) and intercept \\(−9\\)",
        "correct": false,
        "feedback": "Chose gradient \\(−2\\) and intercept \\(−9\\). Copied the minus sign onto the \\(9\\) as well, reading the intercept as \\(−9\\); the \\(9\\) is added, so the intercept is \\(9\\).",
        "misconceptionId": "G7-INTERCEPT:r10-C"
      },
      {
        "text": "gradient \\(2\\) and intercept \\(9\\)",
        "correct": false,
        "feedback": "Chose gradient \\(2\\) and intercept \\(9\\). Dropped the minus sign in front of \\(2x\\), reading the gradient as \\(2\\); taking away \\(2x\\) makes the gradient \\(−2\\).",
        "misconceptionId": "G7-GRADIENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a gradient and an intercept from an equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r10-A",
        "description": "Chose gradient \\(9\\) and intercept \\(−2\\)",
        "rootCause": "Gradient of a Graph Misread — Read the numbers in the order printed, taking \\(9\\) as the gradient and \\(−2\\) as the intercept; the \\(9\\) stands alone, so it is the intercept, and the \\(−2\\) multiplies \\(x\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INTERCEPT:r10-C",
        "description": "Chose gradient \\(−2\\) and intercept \\(−9\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Copied the minus sign onto the \\(9\\) as well, reading the intercept as \\(−9\\); the \\(9\\) is added, so the intercept is \\(9\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-GRADIENT:r10-D",
        "description": "Chose gradient \\(2\\) and intercept \\(9\\)",
        "rootCause": "Gradient of a Graph Misread — Dropped the minus sign in front of \\(2x\\), reading the gradient as \\(2\\); taking away \\(2x\\) makes the gradient \\(−2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Start at \\(38\\): multiply by \\(5\\), then subtract \\(12\\). Result ☐.",
    "options": [
      {
        "text": "\\(451\\)",
        "correct": false,
        "feedback": "Chose \\(451\\). Multiplied by \\(12\\) and subtracted \\(5\\), taking the numbers in the wrong places: \\(38 × 12 = 456\\), \\(456 − 5 = 451\\). The machine multiplies by \\(5\\) first.",
        "misconceptionId": "G7-MACHINE:r11-A"
      },
      {
        "text": "\\(190\\)",
        "correct": false,
        "feedback": "Chose \\(190\\). Stopped after \\(38 × 5 = 190\\); the machine then subtracts \\(12\\), giving \\(190 − 12 = 178\\).",
        "misconceptionId": "G7-MACHINE:r11-B"
      },
      {
        "text": "\\(202\\)",
        "correct": false,
        "feedback": "Chose \\(202\\). Added \\(12\\) where the machine subtracts: \\(190 + 12 = 202\\). Subtract instead: \\(190 − 12 = 178\\).",
        "misconceptionId": "G7-MACHINE:r11-C"
      },
      {
        "text": "\\(178\\)",
        "correct": true,
        "feedback": "Correct. \\(38 × 5 = 190\\), then \\(190 − 12 = 178\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the output of a two-step function machine.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MACHINE:r11-A",
        "description": "Chose \\(451\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Multiplied by \\(12\\) and subtracted \\(5\\), taking the numbers in the wrong places: \\(38 × 12 = 456\\), \\(456 − 5 = 451\\).",
        "remediation": "The machine multiplies by \\(5\\) first."
      },
      {
        "misconceptionId": "G7-MACHINE:r11-B",
        "description": "Chose \\(190\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Stopped after \\(38 × 5 = 190\\); the machine then subtracts \\(12\\), giving \\(190 − 12 = 178\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G7-MACHINE:r11-C",
        "description": "Chose \\(202\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added \\(12\\) where the machine subtracts: \\(190 + 12 = 202\\).",
        "remediation": "Subtract instead: \\(190 − 12 = 178\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "After \\(x\\) minutes a tank holds \\(y = 45x + 90\\) litres. Find \\(y\\) at \\(x = 9\\).",
    "options": [
      {
        "text": "\\(495\\) litres",
        "correct": true,
        "feedback": "Correct. Put \\(x = 9\\): \\(45 × 9 = 405\\), then \\(405 + 90 = 495\\)."
      },
      {
        "text": "\\(855\\) litres",
        "correct": false,
        "feedback": "Chose \\(855\\) litres. Swapped the roles of the two numbers, multiplying the \\(90\\) by \\(9\\), \\(90 × 9 = 810\\), and adding \\(45\\), \\(810 + 45 = 855\\); the \\(45\\) is the rate and goes with \\(x\\), so \\(45 × 9 = 405\\) and then add \\(90\\).",
        "misconceptionId": "G7-SWAP:r12-B"
      },
      {
        "text": "\\(405\\) litres",
        "correct": false,
        "feedback": "Chose \\(405\\) litres. Multiplied \\(45\\) by \\(9\\), \\(45 × 9 = 405\\), and left out the \\(90\\) litres already in the tank; add them: \\(405 + 90 = 495\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-C"
      },
      {
        "text": "\\(135\\) litres",
        "correct": false,
        "feedback": "Chose \\(135\\) litres. Added the \\(45\\) and the \\(90\\), \\(45 + 90 = 135\\), without multiplying by the \\(9\\) minutes; \\(45 × 9 = 405\\), then \\(405 + 90 = 495\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using a rule with a start and a rate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:r12-B",
        "description": "Chose \\(855\\) litres",
        "rootCause": "Values Swapped (Order Confused) — Swapped the roles of the two numbers, multiplying the \\(90\\) by \\(9\\), \\(90 × 9 = 810\\), and adding \\(45\\), \\(810 + 45 = 855\\); the \\(45\\) is the rate and goes with \\(x\\), so \\(45 × 9 = 405\\) and then add \\(90\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r12-C",
        "description": "Chose \\(405\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(45\\) by \\(9\\), \\(45 × 9 = 405\\), and left out the \\(90\\) litres already in the tank; add them: \\(405 + 90 = 495\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r12-D",
        "description": "Chose \\(135\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the \\(45\\) and the \\(90\\), \\(45 + 90 = 135\\), without multiplying by the \\(9\\) minutes; \\(45 × 9 = 405\\), then \\(405 + 90 = 495\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
  title: "Sequences, Functions and Graphs — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Term-to-term rules, the nth term, function machines, tables of values and coordinates, straight-line graphs, gradient and intercept, and interpreting real-life graphs — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: term-to-term rules and sequences, the nth term, functions, tables of values and coordinates, straight-line graphs, and reading graphs. Write your working on paper before you choose. In this chapter a sequence is a list of numbers, the letters n, x and y stand for numbers, and a point on a grid is written as a pair of numbers in brackets. Some questions show a picture of a coordinate grid. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
