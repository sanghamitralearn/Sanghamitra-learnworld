// Counting and Logic — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch13-counting-logic-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch13CountingLogicL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-13-counting-logic";
const CHAPTER_NAME = "Counting and Logic";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Systematic listing and fence-post",
  "C2": "Rule of product with constraints",
  "C3": "Ordered and unordered selections, arrangements with a condition",
  "C4": "Casework, complement, overlap and extremal",
  "C5": "Deduction",
  "C6": "Synthesis: counting with a second idea"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "tier": "H",
    "question": "Flags on a rope repeat in the pattern shown, starting again after the last flag. How many of the first \\(62\\) flags are white or green? List: saffron, white, white, green, white",
    "options": [
      {
        "text": "\\(49\\) pieces",
        "correct": true,
        "feedback": "Correct. One block has \\(3\\) white and \\(1\\) green, which is \\(4\\) white or green flags. \\(62 = 12 × 5 + 2\\), so there are \\(12\\) whole blocks with \\(12 × 4 = 48\\), and the \\(2\\) leftover flags are saffron and white, which adds \\(1\\); \\(48 + 1 = 49\\) pieces."
      },
      {
        "text": "\\(50\\) pieces",
        "correct": false,
        "feedback": "Chose \\(50\\) pieces. Counted both of the \\(2\\) leftover flags as white or green; the first is saffron, so only \\(1\\) more and \\(48 + 1 = 49\\) pieces.",
        "misconceptionId": "G7-OVERLAP:w1-B"
      },
      {
        "text": "\\(52\\) pieces",
        "correct": false,
        "feedback": "Chose \\(52\\) pieces. Used \\(13\\) blocks of \\(5\\) flags \\((13 × 4 = 52)\\); \\(13\\) blocks make \\(65\\) flags, but only \\(62\\) are asked for, so there are \\(12\\) blocks and \\(2\\) flags left, which gives \\(49\\) pieces.",
        "misconceptionId": "G7-INCOMPLETE:w1-C"
      },
      {
        "text": "\\(48\\) pieces",
        "correct": false,
        "feedback": "Chose \\(48\\) pieces. Counted the \\(12\\) whole blocks of \\(5\\) flags \\((12 × 4 = 48)\\) and forgot the \\(2\\) flags left over; the second of them is white, so \\(48 + 1 = 49\\) pieces.",
        "misconceptionId": "G7-COUNT:w1-D"
      }
    ],
    "retryHint": "Find how many whole blocks fit in \\(62\\) flags, then look at the flags left over.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:w1-B",
        "description": "Chose \\(50\\) pieces",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted both of the \\(2\\) leftover flags as white or green; the first is saffron, so only \\(1\\) more and \\(48 + 1 = 49\\) pieces.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w1-C",
        "description": "Chose \\(52\\) pieces",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(13\\) blocks of \\(5\\) flags \\((13 × 4 = 52)\\); \\(13\\) blocks make \\(65\\) flags, but only \\(62\\) are asked for, so there are \\(12\\) blocks and \\(2\\) flags left, which gives \\(49\\) pieces.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COUNT:w1-D",
        "description": "Chose \\(48\\) pieces",
        "rootCause": "Counting Off-By-One — Counted the \\(12\\) whole blocks of \\(5\\) flags \\((12 × 4 = 48)\\) and forgot the \\(2\\) flags left over; the second of them is white, so \\(48 + 1 = 49\\) pieces.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "tier": "C",
    "question": "In a hall of \\(60\\) pupils, \\(41\\) like tea and \\(38\\) like juice. At least \\(4\\) pupils like neither. What is the least number who like both?",
    "options": [
      {
        "text": "\\(19\\) pupils",
        "correct": false,
        "feedback": "Chose \\(19\\) pupils. Used all \\(60\\) pupils and ignored those who like neither \\((41 + 38 − 60 = 19)\\); at most \\(60 − 4 = 56\\) like tea or juice, so \\(41 + 38 − 56 = 23\\) pupils.",
        "misconceptionId": "G7-OVERLAP:w2-A"
      },
      {
        "text": "\\(23\\) pupils",
        "correct": true,
        "feedback": "Correct. At most \\(60 − 4 = 56\\) pupils like tea or juice. The groups add to \\(41 + 38 = 79\\), so at least \\(79 − 56 = 23\\) pupils like both."
      },
      {
        "text": "\\(27\\) pupils",
        "correct": false,
        "feedback": "Chose \\(27\\) pupils. Took the \\(4\\) away twice (\\(60 − 4 − 4 = 52\\) pupils like tea or juice); they go only once, so at most \\(56\\) like one of them and \\(41 + 38 − 56 = 23\\) pupils.",
        "misconceptionId": "G7-ATLEAST:w2-C"
      },
      {
        "text": "\\(38\\) pupils",
        "correct": false,
        "feedback": "Chose \\(38\\) pupils. Gave the smaller group, which is the greatest overlap; the least overlap is \\(41 + 38 − 56 = 23\\) pupils.",
        "misconceptionId": "G7-BOUNDS:w2-D"
      }
    ],
    "retryHint": "The pupils who like neither cannot be among those who like tea or juice, so find the most pupils who can like one of them first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:w2-A",
        "description": "Chose \\(19\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Used all \\(60\\) pupils and ignored those who like neither \\((41 + 38 − 60 = 19)\\); at most \\(60 − 4 = 56\\) like tea or juice, so \\(41 + 38 − 56 = 23\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ATLEAST:w2-C",
        "description": "Chose \\(27\\) pupils",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took the \\(4\\) away twice (\\(60 − 4 − 4 = 52\\) pupils like tea or juice); they go only once, so at most \\(56\\) like one of them and \\(41 + 38 − 56 = 23\\) pupils.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-BOUNDS:w2-D",
        "description": "Chose \\(38\\) pupils",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Gave the smaller group, which is the greatest overlap; the least overlap is \\(41 + 38 − 56 = 23\\) pupils.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "tier": "H",
    "question": "A password has \\(3\\) different letters, and the last letter must be a vowel. How many passwords can be made from these letters? List: A, E, K, M, R, S",
    "options": [
      {
        "text": "\\(120\\) passwords",
        "correct": false,
        "feedback": "Chose \\(120\\) passwords. Ignored that the last letter is a vowel \\((6 × 5 × 4)\\); the last letter must be A or E, so there are \\(2 × 5 × 4 = 40\\) passwords.",
        "misconceptionId": "G7-CONDITION:w3-A"
      },
      {
        "text": "\\(72\\) passwords",
        "correct": false,
        "feedback": "Chose \\(72\\) passwords. Let letters repeat \\((2 × 6 × 6)\\); the letters must be different, so after the last letter there are \\(5\\) choices and then \\(4\\), giving \\(2 × 5 × 4 = 40\\) passwords.",
        "misconceptionId": "G7-REPEATRULE:w3-B"
      },
      {
        "text": "\\(40\\) passwords",
        "correct": true,
        "feedback": "Correct. The last letter is a vowel, \\(2\\) choices; the first letter is any of the \\(5\\) left, and the middle letter any of the \\(4\\) left, so there are \\(2 × 5 × 4 = 40\\) passwords."
      },
      {
        "text": "\\(60\\) passwords",
        "correct": false,
        "feedback": "Chose \\(60\\) passwords. Chose the first two letters first \\((6 × 5)\\) and then took \\(2\\) vowel choices for the last; if the first two used a vowel, fewer vowels are left, so choose the last letter first: \\(2 × 5 × 4 = 40\\) passwords.",
        "misconceptionId": "G7-OTHER:w3-D"
      }
    ],
    "retryHint": "Decide which letter the vowel rule limits, write its choices first, then fill the other places.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:w3-A",
        "description": "Chose \\(120\\) passwords",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored that the last letter is a vowel \\((6 × 5 × 4)\\); the last letter must be A or E, so there are \\(2 × 5 × 4 = 40\\) passwords.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-REPEATRULE:w3-B",
        "description": "Chose \\(72\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let letters repeat \\((2 × 6 × 6)\\); the letters must be different, so after the last letter there are \\(5\\) choices and then \\(4\\), giving \\(2 × 5 × 4 = 40\\) passwords.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G7-OTHER:w3-D",
        "description": "Chose \\(60\\) passwords",
        "rootCause": "Not Yet Grouped (Grade 7) — Chose the first two letters first \\((6 × 5)\\) and then took \\(2\\) vowel choices for the last; if the first two used a vowel, fewer vowels are left, so choose the last letter first: \\(2 × 5 × 4 = 40\\) passwords.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "tier": "H",
    "question": "Five teams each play every other team once, with no draws. Which list of wins for the five teams is possible?",
    "options": [
      {
        "text": "Wins of \\(4\\), \\(4\\), \\(1\\), \\(1\\) and \\(0\\)",
        "correct": false,
        "feedback": "Chose Wins of \\(4\\), \\(4\\), \\(1\\), \\(1\\) and \\(0\\). The wins add up to \\(10\\), the number of matches, but two teams cannot both win all \\(4\\) of their matches because they play each other.",
        "misconceptionId": "G7-OVERLAP:w4-A"
      },
      {
        "text": "Wins of \\(4\\), \\(3\\), \\(2\\), \\(1\\) and \\(1\\)",
        "correct": false,
        "feedback": "Chose Wins of \\(4\\), \\(3\\), \\(2\\), \\(1\\) and \\(1\\). These wins add up to \\(11\\), but there are only \\(10\\) matches and each has one winner, so the wins must add up to \\(10\\).",
        "misconceptionId": "G7-INCOMPLETE:w4-B"
      },
      {
        "text": "Wins of \\(5\\), \\(3\\), \\(1\\), \\(1\\) and \\(0\\)",
        "correct": false,
        "feedback": "Chose Wins of \\(5\\), \\(3\\), \\(1\\), \\(1\\) and \\(0\\). A team plays only \\(4\\) matches, so it cannot win \\(5\\).",
        "misconceptionId": "G7-INCOMPLETE:w4-C"
      },
      {
        "text": "Wins of \\(3\\), \\(3\\), \\(2\\), \\(1\\) and \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 3 + 2 + 1 + 1 = 10\\) wins for the \\(10\\) matches, no team wins more than \\(4\\), and no two teams both win every match, so the list is possible."
      }
    ],
    "retryHint": "Check the total wins, the most one team can win, and whether two teams could both win every match.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:w4-A",
        "description": "Chose Wins of \\(4\\), \\(4\\), \\(1\\), \\(1\\) and \\(0\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — The wins add up to \\(10\\), the number of matches, but two teams cannot both win all \\(4\\) of their matches because they play each other.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w4-B",
        "description": "Chose Wins of \\(4\\), \\(3\\), \\(2\\), \\(1\\) and \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — These wins add up to \\(11\\), but there are only \\(10\\) matches and each has one winner, so the wins must add up to \\(10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w4-C",
        "description": "Chose Wins of \\(5\\), \\(3\\), \\(1\\), \\(1\\) and \\(0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — A team plays only \\(4\\) matches, so it cannot win \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "tier": "H",
    "question": "Four friends stand in a row. Asha and Binu must not stand next to each other. How many arrangements are possible? List: Asha, Binu, Chitra, Dev",
    "options": [
      {
        "text": "\\(24\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(24\\) arrangements. Counted all \\(4\\) friends in any order \\((4 × 3 × 2 × 1 = 24)\\) and ignored the rule; the arrangements with Asha and Binu together \\((6 × 2 = 12)\\) must be taken away, so \\(24 − 12 = 12\\) arrangements.",
        "misconceptionId": "G7-CONDITION:w5-A"
      },
      {
        "text": "\\(18\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(18\\) arrangements. Took away only \\(6\\), the block in one order; Asha and Binu can stand in either order, so \\(12\\) arrangements have them together and \\(24 − 12 = 12\\) arrangements.",
        "misconceptionId": "G7-ORDERMATTERS:w5-B"
      },
      {
        "text": "\\(6\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(6\\) arrangements. Counted the \\(3\\) things with the block in one order \\((3 × 2 × 1 = 6)\\) as the answer; that is only the arrangements with Asha just before Binu, and the question needs \\(24 − 12 = 12\\) arrangements.",
        "misconceptionId": "G7-ORDERMATTERS:w5-C"
      },
      {
        "text": "\\(12\\) arrangements",
        "correct": true,
        "feedback": "Correct. All \\(4\\) friends in a row give \\(24\\) arrangements. With Asha and Binu as one block, \\(3\\) things give \\(6\\) arrangements and the block has \\(2\\) orders, \\(6 × 2 = 12\\), so \\(24 − 12 = 12\\) arrangements."
      }
    ],
    "retryHint": "Count every arrangement, then take away those where Asha and Binu stand together in either order.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:w5-A",
        "description": "Chose \\(24\\) arrangements",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted all \\(4\\) friends in any order \\((4 × 3 × 2 × 1 = 24)\\) and ignored the rule; the arrangements with Asha and Binu together \\((6 × 2 = 12)\\) must be taken away, so \\(24 − 12 = 12\\) arrangements.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-ORDERMATTERS:w5-B",
        "description": "Chose \\(18\\) arrangements",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Took away only \\(6\\), the block in one order; Asha and Binu can stand in either order, so \\(12\\) arrangements have them together and \\(24 − 12 = 12\\) arrangements.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G7-ORDERMATTERS:w5-C",
        "description": "Chose \\(6\\) arrangements",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the \\(3\\) things with the block in one order \\((3 × 2 × 1 = 6)\\) as the answer; that is only the arrangements with Asha just before Binu, and the question needs \\(24 − 12 = 12\\) arrangements.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "tier": "H",
    "question": "A florist arranges five plants in a row of five pots, and both clues must hold. In how many different layouts can she do it? List: tulip, rose, jasmine, lily, daisy Clues: \\(1\\)) The tulip is in the middle pot; \\(2\\)) The rose is next to the jasmine",
    "options": [
      {
        "text": "\\(4\\) layouts",
        "correct": false,
        "feedback": "Chose \\(4\\) layouts. Placed the rose and the jasmine as a block but counted only one order; they can swap places, so \\(4 × 2 = 8\\) layouts.",
        "misconceptionId": "G7-ORDERMATTERS:w6-A"
      },
      {
        "text": "\\(8\\) layouts",
        "correct": true,
        "feedback": "Correct. With the tulip in the middle pot, the rose and the jasmine take pots \\(1\\) and \\(2\\) or pots \\(4\\) and \\(5\\), which is \\(2\\) places; they can swap, which is \\(2\\) orders; the lily and the daisy fill the other \\(2\\) pots in \\(2\\) ways. So \\(2 × 2 × 2 = 8\\) layouts."
      },
      {
        "text": "\\(24\\) layouts",
        "correct": false,
        "feedback": "Chose \\(24\\) layouts. Used only the first clue (the other \\(4\\) plants in the other \\(4\\) pots, \\(4 × 3 × 2 × 1 = 24\\)); the rose must also stand next to the jasmine.",
        "misconceptionId": "G7-CLUEREV:w6-C"
      },
      {
        "text": "\\(48\\) layouts",
        "correct": false,
        "feedback": "Chose \\(48\\) layouts. Used only the second clue (the rose and the jasmine as a block with \\(2\\) orders, and \\(4 × 3 × 2 × 1 = 24\\) ways to place the block and the others); the tulip must also be in the middle pot.",
        "misconceptionId": "G7-CLUEREV:w6-D"
      }
    ],
    "retryHint": "Put the plant with the fixed pot in first, then find where the pair can go.",
    "backward": "No Stage 8 objective covers an arrangement with two conditions; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERMATTERS:w6-A",
        "description": "Chose \\(4\\) layouts",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Placed the rose and the jasmine as a block but counted only one order; they can swap places, so \\(4 × 2 = 8\\) layouts.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G7-CLUEREV:w6-C",
        "description": "Chose \\(24\\) layouts",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used only the first clue (the other \\(4\\) plants in the other \\(4\\) pots, \\(4 × 3 × 2 × 1 = 24\\)); the rose must also stand next to the jasmine.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G7-CLUEREV:w6-D",
        "description": "Chose \\(48\\) layouts",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used only the second clue (the rose and the jasmine as a block with \\(2\\) orders, and \\(4 × 3 × 2 × 1 = 24\\) ways to place the block and the others); the tulip must also be in the middle pot.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "tier": "H",
    "question": "A \\(57\\) m path has a post at each end and one every \\(3\\) m. A flag goes on every fourth post, starting with the first. How many posts have no flag?",
    "options": [
      {
        "text": "\\(15\\) posts",
        "correct": true,
        "feedback": "Correct. The path has \\(57 ÷ 3 = 19\\) gaps and so \\(19 + 1 = 20\\) posts. The flags go on posts \\(1\\), \\(5\\), \\(9\\), \\(13\\) and \\(17\\), which is \\(5\\) posts, so \\(20 − 5 = 15\\) posts have no flag."
      },
      {
        "text": "\\(14\\) posts",
        "correct": false,
        "feedback": "Chose \\(14\\) posts. Took the \\(19\\) gaps as the number of posts, so \\(19 − 5 = 14\\); there is one more post than gaps, \\(20\\) posts in all, and \\(20 − 5 = 15\\) posts have no flag.",
        "misconceptionId": "G7-RULE:w7-B"
      },
      {
        "text": "\\(5\\) posts",
        "correct": false,
        "feedback": "Chose \\(5\\) posts. Counted the posts that hold a flag; the question asks for the posts without one, so \\(20 − 5 = 15\\) posts.",
        "misconceptionId": "G7-WRONGQ:w7-C"
      },
      {
        "text": "\\(16\\) posts",
        "correct": false,
        "feedback": "Chose \\(16\\) posts. Counted only \\(4\\) flags, forgetting the first post has one; there are \\(5\\) flags, so \\(20 − 5 = 15\\) posts have no flag.",
        "misconceptionId": "G7-COUNT:w7-D"
      }
    ],
    "retryHint": "Find the number of posts first, then list which posts carry a flag.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RULE:w7-B",
        "description": "Chose \\(14\\) posts",
        "rootCause": "Sequence Rule Misread — Took the \\(19\\) gaps as the number of posts, so \\(19 − 5 = 14\\); there is one more post than gaps, \\(20\\) posts in all, and \\(20 − 5 = 15\\) posts have no flag.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G7-WRONGQ:w7-C",
        "description": "Chose \\(5\\) posts",
        "rootCause": "Wrong Value Reported — Counted the posts that hold a flag; the question asks for the posts without one, so \\(20 − 5 = 15\\) posts.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COUNT:w7-D",
        "description": "Chose \\(16\\) posts",
        "rootCause": "Counting Off-By-One — Counted only \\(4\\) flags, forgetting the first post has one; there are \\(5\\) flags, so \\(20 − 5 = 15\\) posts have no flag.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "tier": "H",
    "question": "Using the clues, find the least number of a school's rooms that can have both a projector and a smart board. Clues: \\(1\\)) \\(26\\) rooms have a projector; \\(2\\)) \\(25\\) rooms have a smart board; \\(3\\)) The projector rooms are \\(4\\) more than half of all rooms",
    "options": [
      {
        "text": "\\(21\\) rooms",
        "correct": false,
        "feedback": "Chose \\(21\\) rooms. Read clue \\(3\\) as the total being \\(4\\) more than the projector rooms (\\(30\\) rooms); half of all rooms is \\(26 − 4 = 22\\), so there are \\(44\\) rooms and at least \\(26 + 25 − 44 = 7\\) have both.",
        "misconceptionId": "G7-OVERLAP:w8-A"
      },
      {
        "text": "\\(25\\) rooms",
        "correct": false,
        "feedback": "Chose \\(25\\) rooms. Gave the greatest overlap, with every smart-board room also having a projector; the question asks for the least, which depends on the total of \\(44\\) rooms.",
        "misconceptionId": "G7-WRONGQ:w8-B"
      },
      {
        "text": "\\(7\\) rooms",
        "correct": true,
        "feedback": "Correct. Half of all rooms is \\(26 − 4 = 22\\), so there are \\(44\\) rooms. The projector and smart-board rooms add up to \\(26 + 25 = 51\\), which is \\(7\\) more than the \\(44\\) rooms, so at least \\(7\\) rooms have both."
      },
      {
        "text": "\\(18\\) rooms",
        "correct": false,
        "feedback": "Chose \\(18\\) rooms. Took the rooms without a projector \\((44 − 26 = 18)\\); the least overlap comes from fitting \\(26 + 25 = 51\\) room features into \\(44\\) rooms, which leaves \\(7\\) rooms with both.",
        "misconceptionId": "G7-BOUNDS:w8-D"
      }
    ],
    "retryHint": "Find the total number of rooms from the third clue first.",
    "backward": "No Stage 8 objective covers the least overlap with a fixed total; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:w8-A",
        "description": "Chose \\(21\\) rooms",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read clue \\(3\\) as the total being \\(4\\) more than the projector rooms (\\(30\\) rooms); half of all rooms is \\(26 − 4 = 22\\), so there are \\(44\\) rooms and at least \\(26 + 25 − 44 = 7\\) have both.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-WRONGQ:w8-B",
        "description": "Chose \\(25\\) rooms",
        "rootCause": "Wrong Value Reported — Gave the greatest overlap, with every smart-board room also having a projector; the question asks for the least, which depends on the total of \\(44\\) rooms.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-BOUNDS:w8-D",
        "description": "Chose \\(18\\) rooms",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the rooms without a projector \\((44 − 26 = 18)\\); the least overlap comes from fitting \\(26 + 25 = 51\\) room features into \\(44\\) rooms, which leaves \\(7\\) rooms with both.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "tier": "S",
    "question": "Aman writes every entry with a first number from \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) and a second number from \\(1\\), \\(2\\), \\(3\\), \\(4\\). How many entries have an even product?",
    "options": [
      {
        "text": "\\(6\\) entries",
        "correct": false,
        "feedback": "Chose \\(6\\) entries. Counted the entries with an odd product (\\(3\\) odd first numbers with \\(2\\) odd second numbers); the question asks for the even products, so \\(24 − 6 = 18\\) entries.",
        "misconceptionId": "G7-WRONGQ:d1-A"
      },
      {
        "text": "\\(24\\) entries",
        "correct": false,
        "feedback": "Chose \\(24\\) entries. Counted every entry; an odd first number with an odd second number gives an odd product, and there are \\(6\\) of those, so \\(24 − 6 = 18\\) entries.",
        "misconceptionId": "G7-COUNT:d1-B"
      },
      {
        "text": "\\(12\\) entries",
        "correct": false,
        "feedback": "Chose \\(12\\) entries. Counted only the entries with an even first number \\((3 × 4 = 12)\\); an odd first number with an even second number also gives an even product, so there are \\(18\\) entries.",
        "misconceptionId": "G7-COUNT:d1-C"
      },
      {
        "text": "\\(18\\) entries",
        "correct": true,
        "feedback": "Correct. There are \\(6 × 4 = 24\\) entries. A product is odd only when both numbers are odd, which is \\(3 × 2 = 6\\) entries, so \\(24 − 6 = 18\\) entries have an even product."
      }
    ],
    "backward": "Chapter 12 listing the outcomes of an experiment for writing every pair in a fixed order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d1-A",
        "description": "Chose \\(6\\) entries",
        "rootCause": "Wrong Value Reported — Counted the entries with an odd product (\\(3\\) odd first numbers with \\(2\\) odd second numbers); the question asks for the even products, so \\(24 − 6 = 18\\) entries.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COUNT:d1-B",
        "description": "Chose \\(24\\) entries",
        "rootCause": "Counting Off-By-One — Counted every entry; an odd first number with an odd second number gives an odd product, and there are \\(6\\) of those, so \\(24 − 6 = 18\\) entries.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d1-C",
        "description": "Chose \\(12\\) entries",
        "rootCause": "Counting Off-By-One — Counted only the entries with an even first number \\((3 × 4 = 12)\\); an odd first number with an even second number also gives an even product, so there are \\(18\\) entries.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "tier": "C",
    "question": "A team of \\(3\\) is chosen from \\(5\\) boys and \\(3\\) girls, and the order does not matter. In how many cases does the team have at least one boy and at least one girl?",
    "options": [
      {
        "text": "\\(45\\) cases",
        "correct": true,
        "feedback": "Correct. Choosing \\(3\\) of the \\(8\\) pupils, not in order, can be done in \\(56\\) cases by an organised list. The teams with no girl are the \\(10\\) teams of \\(3\\) boys and the team with no boy is the \\(1\\) team of \\(3\\) girls, and no team is in both, so \\(56 − 10 − 1 = 45\\) cases."
      },
      {
        "text": "\\(55\\) cases",
        "correct": false,
        "feedback": "Chose \\(55\\) cases. Took away only the \\(1\\) team of \\(3\\) girls and forgot the \\(10\\) teams of \\(3\\) boys; those have no girl, so \\(56 − 10 − 1 = 45\\) cases.",
        "misconceptionId": "G7-CASEWORK:d2-B"
      },
      {
        "text": "\\(46\\) cases",
        "correct": false,
        "feedback": "Chose \\(46\\) cases. Took away only the \\(10\\) teams of \\(3\\) boys from the \\(56\\) teams and forgot the \\(1\\) team of \\(3\\) girls; that team has no boy, so \\(56 − 10 − 1 = 45\\) cases.",
        "misconceptionId": "G7-CASEWORK:d2-C"
      },
      {
        "text": "\\(15\\) cases",
        "correct": false,
        "feedback": "Chose \\(15\\) cases. Chose one boy and one girl \\((5 × 3 = 15)\\) and forgot the third member; the cases are all \\(56\\) teams less those with no girl or no boy, so \\(56 − 10 − 1 = 45\\) cases.",
        "misconceptionId": "G7-CASEWORK:d2-D"
      }
    ],
    "backward": "Chapter 12 the complement of an event is all the outcomes without the outcomes of the event.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CASEWORK:d2-B",
        "description": "Chose \\(55\\) cases",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took away only the \\(1\\) team of \\(3\\) girls and forgot the \\(10\\) teams of \\(3\\) boys; those have no girl, so \\(56 − 10 − 1 = 45\\) cases.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-CASEWORK:d2-C",
        "description": "Chose \\(46\\) cases",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took away only the \\(10\\) teams of \\(3\\) boys from the \\(56\\) teams and forgot the \\(1\\) team of \\(3\\) girls; that team has no boy, so \\(56 − 10 − 1 = 45\\) cases.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-CASEWORK:d2-D",
        "description": "Chose \\(15\\) cases",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Chose one boy and one girl \\((5 × 3 = 15)\\) and forgot the third member; the cases are all \\(56\\) teams less those with no girl or no boy, so \\(56 − 10 − 1 = 45\\) cases.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "tier": "C",
    "question": "A fair plan has a main, a side, a drink and a sweet. The sweet is one of the \\(4\\) sweets, or no sweet at all. How many plans are there? Choices: main \\(5\\), side \\(2\\), drink \\(3\\), sweet \\(4\\)",
    "options": [
      {
        "text": "\\(120\\) plans",
        "correct": false,
        "feedback": "Chose \\(120\\) plans. Counted only the plans that have a sweet \\((5 × 2 × 3 × 4)\\); having no sweet is one more choice for that stage, so it has \\(4 + 1 = 5\\) choices and there are \\(5 × 2 × 3 × 5 = 150\\) plans.",
        "misconceptionId": "G7-COUNT:d3-A"
      },
      {
        "text": "\\(150\\) plans",
        "correct": true,
        "feedback": "Correct. The sweet stage has the \\(4\\) sweets or no sweet at all, which is \\(4 + 1 = 5\\) choices, so there are \\(5 × 2 × 3 × 5 = 150\\) plans."
      },
      {
        "text": "\\(180\\) plans",
        "correct": false,
        "feedback": "Chose \\(180\\) plans. Counted having no sweet as \\(2\\) extra choices \\((5 × 2 × 3 × 6)\\); it is one choice, so the sweet stage has \\(4 + 1 = 5\\) choices, not \\(6\\).",
        "misconceptionId": "G7-COUNT:d3-C"
      },
      {
        "text": "\\(14\\) plans",
        "correct": false,
        "feedback": "Chose \\(14\\) plans. Added the \\(5\\), \\(2\\), \\(3\\) and \\(4\\) choices \\((5 + 2 + 3 + 4 = 14)\\); a plan has all four parts together, so the stages are multiplied rather than added.",
        "misconceptionId": "G7-WRONGQ:d3-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting the choices of three or four stages; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d3-A",
        "description": "Chose \\(120\\) plans",
        "rootCause": "Counting Off-By-One — Counted only the plans that have a sweet \\((5 × 2 × 3 × 4)\\); having no sweet is one more choice for that stage, so it has \\(4 + 1 = 5\\) choices and there are \\(5 × 2 × 3 × 5 = 150\\) plans.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:d3-C",
        "description": "Chose \\(180\\) plans",
        "rootCause": "Counting Off-By-One — Counted having no sweet as \\(2\\) extra choices \\((5 × 2 × 3 × 6)\\); it is one choice, so the sweet stage has \\(4 + 1 = 5\\) choices, not \\(6\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WRONGQ:d3-D",
        "description": "Chose \\(14\\) plans",
        "rootCause": "Wrong Value Reported — Added the \\(5\\), \\(2\\), \\(3\\) and \\(4\\) choices \\((5 + 2 + 3 + 4 = 14)\\); a plan has all four parts together, so the stages are multiplied rather than added.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Deduction",
    "tier": "S",
    "question": "Asha, Binu, Chitra and Dev ran a race with no ties. Use the clues. Which statement is true? Clues: \\(1\\)) Asha finished before Binu; \\(2\\)) Asha finished right after Dev; \\(3\\)) Chitra finished before Dev",
    "options": [
      {
        "text": "Binu finished 3rd",
        "correct": false,
        "feedback": "Chose Binu finished 3rd. Asha is before Binu and right after Dev, with Chitra ahead of Dev, which makes the order Chitra, Dev, Asha, Binu; Binu is 4th.",
        "misconceptionId": "G7-OTHER:d4-A"
      },
      {
        "text": "Chitra finished 3rd",
        "correct": false,
        "feedback": "Chose Chitra finished 3rd. Chitra finished before Dev, who finished right before Asha, so Chitra is 1st.",
        "misconceptionId": "G7-OTHER:d4-B"
      },
      {
        "text": "Asha finished 3rd",
        "correct": true,
        "feedback": "Correct. Chitra is before Dev, Asha is right after Dev and Binu is after Asha, so the order is Chitra, Dev, Asha, Binu and Asha finished 3rd."
      },
      {
        "text": "Dev finished 3rd",
        "correct": false,
        "feedback": "Chose Dev finished 3rd. Asha finished right after Dev, and Chitra is ahead of Dev, so Dev is 2nd.",
        "misconceptionId": "G7-OTHER:d4-D"
      }
    ],
    "backward": "No Stage 8 objective covers solving a clue puzzle by elimination; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d4-A",
        "description": "Chose Binu finished 3rd",
        "rootCause": "Not Yet Grouped (Grade 7) — Asha is before Binu and right after Dev, with Chitra ahead of Dev, which makes the order Chitra, Dev, Asha, Binu; Binu is 4th.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d4-B",
        "description": "Chose Chitra finished 3rd",
        "rootCause": "Not Yet Grouped (Grade 7) — Chitra finished before Dev, who finished right before Asha, so Chitra is 1st.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d4-D",
        "description": "Chose Dev finished 3rd",
        "rootCause": "Not Yet Grouped (Grade 7) — Asha finished right after Dev, and Chitra is ahead of Dev, so Dev is 2nd.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "tier": "C",
    "question": "Four friends sit in a row. Meena and Dev must not sit next to each other. Which line is the first mistake? The first mistake is the first line that is wrong, whether or not later lines follow from it. Step 1: \\(4 × 3 × 2 × 1 = 24\\) Step 2: Meena just before Dev, with the other two: \\(3 × 2 × 1 = 6\\) Step 3: Meena and Dev together in all: \\(6\\) Step 4: Not together: \\(24 − 6 = 18\\)",
    "options": [
      {
        "text": "Step 2: Meena just before Dev, with the other two: \\(3 × 2 × 1 = 6\\)",
        "correct": false,
        "feedback": "Chose Step 2: Meena just before Dev, with the other two: \\(3 × 2 × 1 = 6\\). Doubted the \\(6\\); with Meena just before Dev as one block there are \\(3\\) things to arrange, \\(3 × 2 × 1 = 6\\), which is right for that one order.",
        "misconceptionId": "G7-LINEJUDGE:d5-A"
      },
      {
        "text": "Step 3: Meena and Dev together in all: \\(6\\)",
        "correct": true,
        "feedback": "Correct. Step 2 counts only Meena just before Dev; Dev just before Meena gives \\(6\\) more, so Meena and Dev together is \\(6 + 6 = 12\\), not \\(6\\). Step 3 is the first wrong line, and the answer is \\(24 − 12 = 12\\) seatings."
      },
      {
        "text": "Step 4: Not together: \\(24 − 6 = 18\\)",
        "correct": false,
        "feedback": "Chose Step 4: Not together: \\(24 − 6 = 18\\). The subtraction \\(24 − 6 = 18\\) is true; the slip is earlier, in the number taken away, which Step 3 states.",
        "misconceptionId": "G7-STEP:d5-C"
      },
      {
        "text": "Step 1: \\(4 × 3 × 2 × 1 = 24\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(4 × 3 × 2 × 1 = 24\\). Doubted the \\(24\\); \\(4\\) friends in a row give \\(4 × 3 × 2 × 1 = 24\\), which is right.",
        "misconceptionId": "G7-LINEJUDGE:d5-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEJUDGE:d5-A",
        "description": "Chose Step 2: Meena just before Dev, with the other two: \\(3 × 2 × 1 = 6\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the \\(6\\); with Meena just before Dev as one block there are \\(3\\) things to arrange, \\(3 × 2 × 1 = 6\\), which is right for that one order.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G7-STEP:d5-C",
        "description": "Chose Step 4: Not together: \\(24 − 6 = 18\\)",
        "rootCause": "Error Location Misidentified — The subtraction \\(24 − 6 = 18\\) is true; the slip is earlier, in the number taken away, which Step 3 states.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:d5-D",
        "description": "Chose Step 1: \\(4 × 3 × 2 × 1 = 24\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the \\(24\\); \\(4\\) friends in a row give \\(4 × 3 × 2 × 1 = 24\\), which is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "tier": "C",
    "question": "Meena practises on some of the \\(6\\) days from Monday to Saturday, never on two days in a row. She wants as many practice days as possible. How many different schedules give her the most days?",
    "options": [
      {
        "text": "\\(10\\) schedules",
        "correct": false,
        "feedback": "Chose \\(10\\) schedules. Counted the schedules with \\(2\\) practice days; she wants the most days, which is \\(3\\) days, so only the \\(3\\)-day schedules count.",
        "misconceptionId": "G7-COUNT:d6-A"
      },
      {
        "text": "\\(3\\) schedules",
        "correct": false,
        "feedback": "Chose \\(3\\) schedules. Gave the most practice days \\((3)\\); the question asks how many different schedules reach that many days.",
        "misconceptionId": "G7-WRONGQ:d6-B"
      },
      {
        "text": "\\(2\\) schedules",
        "correct": false,
        "feedback": "Chose \\(2\\) schedules. Counted only the two patterns that practise every other day, Mon Wed Fri and Tue Thu Sat; Mon Wed Sat and Mon Thu Sat also have \\(3\\) days with none in a row.",
        "misconceptionId": "G7-COMPLEMENT:d6-C"
      },
      {
        "text": "\\(4\\) schedules",
        "correct": true,
        "feedback": "Correct. With no two practice days in a row, \\(4\\) days would need at least \\(7\\) days, so \\(3\\) days is the most. The schedules with \\(3\\) days are Mon Wed Fri, Mon Wed Sat, Mon Thu Sat and Tue Thu Sat, which is \\(4\\) schedules."
      }
    ],
    "backward": "No Stage 8 objective covers an extreme case followed by a count; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d6-A",
        "description": "Chose \\(10\\) schedules",
        "rootCause": "Counting Off-By-One — Counted the schedules with \\(2\\) practice days; she wants the most days, which is \\(3\\) days, so only the \\(3\\)-day schedules count.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WRONGQ:d6-B",
        "description": "Chose \\(3\\) schedules",
        "rootCause": "Wrong Value Reported — Gave the most practice days \\((3)\\); the question asks how many different schedules reach that many days.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d6-C",
        "description": "Chose \\(2\\) schedules",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted only the two patterns that practise every other day, Mon Wed Fri and Tue Thu Sat; Mon Wed Sat and Mon Thu Sat also have \\(3\\) days with none in a row.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "tier": "S",
    "question": "On a street grid a path goes from the bottom-left corner to the top-right corner, moving only right or up. One street is closed. How many paths are there? Grid: \\(4\\) by \\(2\\); blocked \\((0\\,0)\\)-\\((1\\,0)\\)",
    "options": [
      {
        "text": "\\(5\\) paths",
        "correct": true,
        "feedback": "Correct. The closed street is the first one along the bottom, so a path must start by going up. From there it needs \\(4\\) moves right and \\(1\\) more up, and the up move can come in \\(5\\) places, so there are \\(5\\) paths."
      },
      {
        "text": "\\(10\\) paths",
        "correct": false,
        "feedback": "Chose \\(10\\) paths. Took away only \\(5\\) paths for the closed street; the \\(10\\) paths that start along the bottom all use it, so \\(15 − 10 = 5\\) paths remain.",
        "misconceptionId": "G7-PATHS:d7-B"
      },
      {
        "text": "\\(15\\) paths",
        "correct": false,
        "feedback": "Chose \\(15\\) paths. Counted the paths of the whole grid and ignored the closed street; the closed street is the first one along the bottom, so every path must start by going up, which leaves \\(5\\) paths.",
        "misconceptionId": "G7-CONDITION:d7-C"
      },
      {
        "text": "\\(8\\) paths",
        "correct": false,
        "feedback": "Chose \\(8\\) paths. Multiplied the sides \\(4 × 2\\); that is not the number of paths, and the forced first move up leaves \\(5\\) paths.",
        "misconceptionId": "G7-PATHS:d7-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting the paths on a street grid; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PATHS:d7-B",
        "description": "Chose \\(10\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took away only \\(5\\) paths for the closed street; the \\(10\\) paths that start along the bottom all use it, so \\(15 − 10 = 5\\) paths remain.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-CONDITION:d7-C",
        "description": "Chose \\(15\\) paths",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted the paths of the whole grid and ignored the closed street; the closed street is the first one along the bottom, so every path must start by going up, which leaves \\(5\\) paths.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-PATHS:d7-D",
        "description": "Chose \\(8\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Multiplied the sides \\(4 × 2\\); that is not the number of paths, and the forced first move up leaves \\(5\\) paths.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "tier": "C",
    "question": "Three of the \\(8\\) corners of a cube are joined to make a triangle with all three sides equal in length. How many such triangles are there?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"54 54 58.44499999999999 62.443\" width=\"175\" height=\"187\" role=\"img\" aria-label=\"A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with square faces of one size, standing on a flat base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"77\" y1=\"90.814\" x2=\"106.445\" y2=\"97.999\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"77\" y1=\"90.814\" x2=\"60\" y2=\"103.258\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"77\" y1=\"90.814\" x2=\"77\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"97.999\" x2=\"89.445\" y2=\"110.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"97.999\" x2=\"106.445\" y2=\"67.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"110.443\" x2=\"60\" y2=\"103.258\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"110.443\" x2=\"89.445\" y2=\"79.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"103.258\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"77\" y1=\"60\" x2=\"106.445\" y2=\"67.185\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"77\" y1=\"60\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"106.445\" y1=\"67.185\" x2=\"89.445\" y2=\"79.628\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"89.445\" y1=\"79.628\" x2=\"60\" y2=\"72.444\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(24\\) triangles",
        "correct": false,
        "feedback": "Chose \\(24\\) triangles. Counted the triangles made by two edges and a face diagonal (\\(4\\) on each of \\(6\\) faces); those have a right angle and only two equal sides, so the triangles with three equal sides are the \\(8\\) made of face diagonals.",
        "misconceptionId": "G7-COUNT:d8-A"
      },
      {
        "text": "\\(4\\) triangles",
        "correct": false,
        "feedback": "Chose \\(4\\) triangles. Halved the \\(8\\) corners, thinking each triangle is given by two corners; each triangle is made from the neighbours of exactly one corner, so there are \\(8\\) triangles.",
        "misconceptionId": "G7-COMPLEMENT:d8-B"
      },
      {
        "text": "\\(8\\) triangles",
        "correct": true,
        "feedback": "Correct. The face diagonals of a cube are all equal. Take any corner and join its \\(3\\) neighbours: the \\(3\\) joining lines are face diagonals, so the triangle has \\(3\\) equal sides. Each corner gives one such triangle and no triangle is given twice, so \\(8\\) triangles."
      },
      {
        "text": "\\(6\\) triangles",
        "correct": false,
        "feedback": "Chose \\(6\\) triangles. Counted one triangle for each face; a triangle with three equal sides is made of three face diagonals on three different faces, one triangle for each corner it cuts off, so \\(8\\) triangles.",
        "misconceptionId": "G7-COUNT:d8-D"
      }
    ],
    "backward": "Chapter 8 the cube and its edges, faces and corners.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d8-A",
        "description": "Chose \\(24\\) triangles",
        "rootCause": "Counting Off-By-One — Counted the triangles made by two edges and a face diagonal (\\(4\\) on each of \\(6\\) faces); those have a right angle and only two equal sides, so the triangles with three equal sides are the \\(8\\) made of face diagonals.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:d8-B",
        "description": "Chose \\(4\\) triangles",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Halved the \\(8\\) corners, thinking each triangle is given by two corners; each triangle is made from the neighbours of exactly one corner, so there are \\(8\\) triangles.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-COUNT:d8-D",
        "description": "Chose \\(6\\) triangles",
        "rootCause": "Counting Off-By-One — Counted one triangle for each face; a triangle with three equal sides is made of three face diagonals on three different faces, one triangle for each corner it cuts off, so \\(8\\) triangles.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "tier": "H",
    "question": "A code is a \\(3\\)-digit number made from the digits \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), all different. It cannot begin with \\(0\\) and it is a multiple of \\(5\\). How many codes are there?",
    "options": [
      {
        "text": "\\(40\\) codes",
        "correct": false,
        "feedback": "Chose \\(40\\) codes. Counted \\(5\\) choices for the first digit in both cases \\((2 × 5 × 4)\\); when the last digit is \\(5\\), the first digit cannot be \\(0\\) or \\(5\\), so it has only \\(4\\) choices there.",
        "misconceptionId": "G7-CONDITION:d9-A"
      },
      {
        "text": "\\(36\\) codes",
        "correct": true,
        "feedback": "Correct. A multiple of \\(5\\) ends in \\(0\\) or \\(5\\). Ending in \\(0\\): the first digit is any of \\(1\\) to \\(5\\) and the middle digit any of the other \\(4\\), so \\(5 × 4 = 20\\) codes. Ending in \\(5\\): the first digit is any of \\(1\\) to \\(4\\) and the middle digit any of the \\(4\\) left, so \\(4 × 4 = 16\\) codes. In all, \\(20 + 16 = 36\\) codes."
      },
      {
        "text": "\\(32\\) codes",
        "correct": false,
        "feedback": "Chose \\(32\\) codes. Counted \\(4\\) choices for the first digit in both cases \\((2 × 4 × 4)\\); when the last digit is \\(0\\), the first digit has \\(5\\) choices (\\(1\\) to \\(5\\)), so that case has \\(5 × 4 = 20\\) codes.",
        "misconceptionId": "G7-CASEWORK:d9-C"
      },
      {
        "text": "\\(20\\) codes",
        "correct": false,
        "feedback": "Chose \\(20\\) codes. Counted only the codes that end in \\(0\\) \\((5 × 4 = 20)\\); codes that end in \\(5\\) are multiples of \\(5\\) too, and there are \\(4 × 4 = 16\\) of them, so there are \\(20 + 16 = 36\\) codes.",
        "misconceptionId": "G7-COUNT:d9-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting a stage that depends on the first by cases; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:d9-A",
        "description": "Chose \\(40\\) codes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted \\(5\\) choices for the first digit in both cases \\((2 × 5 × 4)\\); when the last digit is \\(5\\), the first digit cannot be \\(0\\) or \\(5\\), so it has only \\(4\\) choices there.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-CASEWORK:d9-C",
        "description": "Chose \\(32\\) codes",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted \\(4\\) choices for the first digit in both cases \\((2 × 4 × 4)\\); when the last digit is \\(0\\), the first digit has \\(5\\) choices (\\(1\\) to \\(5\\)), so that case has \\(5 × 4 = 20\\) codes.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-COUNT:d9-D",
        "description": "Chose \\(20\\) codes",
        "rootCause": "Counting Off-By-One — Counted only the codes that end in \\(0\\) \\((5 × 4 = 20)\\); codes that end in \\(5\\) are multiples of \\(5\\) too, and there are \\(4 × 4 = 16\\) of them, so there are \\(20 + 16 = 36\\) codes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Deduction",
    "tier": "C",
    "question": "Five teams each play every other team once, with no draws. The Lions won all \\(4\\) of their matches and the Tigers won \\(3\\). What is the most matches the Bulls could have won?",
    "options": [
      {
        "text": "\\(2\\) matches",
        "correct": true,
        "feedback": "Correct. The Lions won all \\(4\\) matches, so they beat the Bulls; the Tigers won \\(3\\) and lost only to the Lions, so they beat the Bulls too; the Bulls can win only their other \\(2\\) matches."
      },
      {
        "text": "\\(4\\) matches",
        "correct": false,
        "feedback": "Chose \\(4\\) matches. Ignored both teams; a team that plays \\(4\\) matches could win \\(4\\), but the Bulls lost to the Lions and to the Tigers.",
        "misconceptionId": "G7-OVERLAP:d10-B"
      },
      {
        "text": "\\(7\\) matches",
        "correct": false,
        "feedback": "Chose \\(7\\) matches. Added the wins of the Lions and the Tigers \\((4 + 3 = 7)\\); that is not a number of matches the Bulls play, and they can win at most \\(2\\).",
        "misconceptionId": "G7-ATLEAST:d10-C"
      },
      {
        "text": "\\(3\\) matches",
        "correct": false,
        "feedback": "Chose \\(3\\) matches. Remembered the Bulls' loss to the Lions only; the Tigers won \\(3\\) matches, so they lost just to the Lions and beat the Bulls too, and the Bulls have at most \\(2\\) wins.",
        "misconceptionId": "G7-ATLEAST:d10-D"
      }
    ],
    "backward": "No Stage 8 objective covers checking a record of wins against the matches played; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d10-B",
        "description": "Chose \\(4\\) matches",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Ignored both teams; a team that plays \\(4\\) matches could win \\(4\\), but the Bulls lost to the Lions and to the Tigers.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-ATLEAST:d10-C",
        "description": "Chose \\(7\\) matches",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Added the wins of the Lions and the Tigers \\((4 + 3 = 7)\\); that is not a number of matches the Bulls play, and they can win at most \\(2\\).",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-ATLEAST:d10-D",
        "description": "Chose \\(3\\) matches",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Remembered the Bulls' loss to the Lions only; the Tigers won \\(3\\) matches, so they lost just to the Lions and beat the Bulls too, and the Bulls have at most \\(2\\) wins.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "tier": "S",
    "question": "Five guests sit in a row of \\(5\\) seats. The chief guest, Mr Rao, must take one of the \\(3\\) middle seats. How many seatings are possible? List: Mr Rao, Anil, Bela, Chitra, Dev",
    "options": [
      {
        "text": "\\(48\\) seatings",
        "correct": false,
        "feedback": "Chose \\(48\\) seatings. Used the \\(2\\) end seats for Mr Rao \\((2 × 24 = 48)\\); he must take a middle seat, and there are \\(3\\) of them, so \\(3 × 24 = 72\\) seatings.",
        "misconceptionId": "G7-OTHER:d11-A"
      },
      {
        "text": "\\(60\\) seatings",
        "correct": false,
        "feedback": "Chose \\(60\\) seatings. Multiplied only three stages \\((5 × 4 × 3 = 60)\\) and stopped; Mr Rao has \\(3\\) choices of middle seat and the other \\(4\\) guests fill the \\(4\\) seats left in \\(4 × 3 × 2 × 1 = 24\\) ways, so \\(3 × 24 = 72\\) seatings.",
        "misconceptionId": "G7-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(24\\) seatings",
        "correct": false,
        "feedback": "Chose \\(24\\) seatings. Put Mr Rao in one fixed seat \\((4 × 3 × 2 × 1 = 24)\\); he can take any of the \\(3\\) middle seats, so \\(3 × 24 = 72\\) seatings.",
        "misconceptionId": "G7-OTHER:d11-C"
      },
      {
        "text": "\\(72\\) seatings",
        "correct": true,
        "feedback": "Correct. Mr Rao has \\(3\\) choices of middle seat, and the other \\(4\\) guests fill the \\(4\\) seats left in \\(4 × 3 × 2 × 1 = 24\\) seatings, so \\(3 × 24 = 72\\) seatings."
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d11-A",
        "description": "Chose \\(48\\) seatings",
        "rootCause": "Not Yet Grouped (Grade 7) — Used the \\(2\\) end seats for Mr Rao \\((2 × 24 = 48)\\); he must take a middle seat, and there are \\(3\\) of them, so \\(3 × 24 = 72\\) seatings.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-B",
        "description": "Chose \\(60\\) seatings",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only three stages \\((5 × 4 × 3 = 60)\\) and stopped; Mr Rao has \\(3\\) choices of middle seat and the other \\(4\\) guests fill the \\(4\\) seats left in \\(4 × 3 × 2 × 1 = 24\\) ways, so \\(3 × 24 = 72\\) seatings.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:d11-C",
        "description": "Chose \\(24\\) seatings",
        "rootCause": "Not Yet Grouped (Grade 7) — Put Mr Rao in one fixed seat \\((4 × 3 × 2 × 1 = 24)\\); he can take any of the \\(3\\) middle seats, so \\(3 × 24 = 72\\) seatings.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "tier": "T",
    "question": "A king attacks a touching square, a rook its row and column, a queen its row, column and diagonals. Two identical pieces of one kind go on different squares of a \\(3\\) by \\(3\\) board so neither piece attacks the other; swapping them gives the same way. Which statement is correct?",
    "options": [
      {
        "text": "Two kings can be placed in \\(20\\) ways",
        "correct": false,
        "feedback": "Chose Two kings can be placed in \\(20\\) ways. Gave the \\(20\\) pairs of touching squares, and those are the pairs that attack; of the \\(36\\) pairs of squares, \\(36 − 20 = 16\\) do not attack.",
        "misconceptionId": "G7-SQUARE:d12-A"
      },
      {
        "text": "Two rooks can be placed in \\(27\\) ways",
        "correct": false,
        "feedback": "Chose Two rooks can be placed in \\(27\\) ways. Took only a shared row as an attack \\((36 − 9 = 27)\\); a shared column attacks too, so \\(9 + 9 = 18\\) pairs attack and \\(36 − 18 = 18\\) do not.",
        "misconceptionId": "G7-INCOMPLETE:d12-B"
      },
      {
        "text": "Two queens can be placed in \\(8\\) ways",
        "correct": true,
        "feedback": "Correct. Take the first queen. On a corner square it leaves \\(2\\) safe squares, on the middle of a side it leaves \\(2\\), and in the centre it leaves none, so the first queen has \\(4 × 2 + 4 × 2 = 16\\) safe partners. Each pair is counted from both ends, so \\(16 ÷ 2 = 8\\) ways."
      },
      {
        "text": "Two queens can be placed in \\(18\\) ways",
        "correct": false,
        "feedback": "Chose Two queens can be placed in \\(18\\) ways. Gave the count for two rooks \\((18)\\); a queen also attacks along diagonals, which removes more pairs and leaves \\(8\\) ways.",
        "misconceptionId": "G7-PAIRS:d12-D"
      }
    ],
    "backward": "No Stage 8 objective covers choosing which counting statement is correct; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SQUARE:d12-A",
        "description": "Chose Two kings can be placed in \\(20\\) ways",
        "rootCause": "Square Number Confused — Gave the \\(20\\) pairs of touching squares, and those are the pairs that attack; of the \\(36\\) pairs of squares, \\(36 − 20 = 16\\) do not attack.",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d12-B",
        "description": "Chose Two rooks can be placed in \\(27\\) ways",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only a shared row as an attack \\((36 − 9 = 27)\\); a shared column attacks too, so \\(9 + 9 = 18\\) pairs attack and \\(36 − 18 = 18\\) do not.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PAIRS:d12-D",
        "description": "Chose Two queens can be placed in \\(18\\) ways",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Gave the count for two rooks \\((18)\\); a queen also attacks along diagonals, which removes more pairs and leaves \\(8\\) ways.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "tier": "H",
    "question": "A frog starts at \\(0\\) on a number line. Each hop moves it \\(5\\) steps right or \\(3\\) steps left. After exactly \\(8\\) hops, how many different positive numbers can it be on?",
    "options": [
      {
        "text": "\\(9\\) numbers",
        "correct": false,
        "feedback": "Chose \\(9\\) numbers. Counted every place the frog can reach, including \\(0\\) and the numbers left of \\(0\\); only the positive ones are asked for, which is \\(5\\) numbers.",
        "misconceptionId": "G7-COUNT:d13-A"
      },
      {
        "text": "\\(4\\) numbers",
        "correct": false,
        "feedback": "Chose \\(4\\) numbers. Left out the case where all \\(8\\) hops go right, which ends on \\(40\\); the frog needs at least \\(4\\) right hops, so \\(4\\) to \\(8\\) right hops give \\(5\\) numbers.",
        "misconceptionId": "G7-CASEWORK:d13-B"
      },
      {
        "text": "\\(5\\) numbers",
        "correct": true,
        "feedback": "Correct. Changing one left hop to a right hop adds \\(8\\), and \\(8\\) left hops end on \\(−24\\), so the places are \\(−24\\), \\(−16\\), \\(−8\\), \\(0\\), \\(8\\), \\(16\\), \\(24\\), \\(32\\) and \\(40\\). The positive ones are \\(8\\), \\(16\\), \\(24\\), \\(32\\) and \\(40\\), which is \\(5\\) numbers."
      },
      {
        "text": "\\(6\\) numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) numbers. Counted \\(0\\) as a positive number; \\(0\\) is not positive, so the positive places are \\(8\\), \\(16\\), \\(24\\), \\(32\\) and \\(40\\), which is \\(5\\) numbers.",
        "misconceptionId": "G7-COUNT:d13-D"
      }
    ],
    "backward": "No Stage 8 objective covers finding the kind of term at a given place in a repeating pattern; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d13-A",
        "description": "Chose \\(9\\) numbers",
        "rootCause": "Counting Off-By-One — Counted every place the frog can reach, including \\(0\\) and the numbers left of \\(0\\); only the positive ones are asked for, which is \\(5\\) numbers.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-CASEWORK:d13-B",
        "description": "Chose \\(4\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Left out the case where all \\(8\\) hops go right, which ends on \\(40\\); the frog needs at least \\(4\\) right hops, so \\(4\\) to \\(8\\) right hops give \\(5\\) numbers.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-COUNT:d13-D",
        "description": "Chose \\(6\\) numbers",
        "rootCause": "Counting Off-By-One — Counted \\(0\\) as a positive number; \\(0\\) is not positive, so the positive places are \\(8\\), \\(16\\), \\(24\\), \\(32\\) and \\(40\\), which is \\(5\\) numbers.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "tier": "T",
    "question": "Exactly one road in this one-way network is closed. What is the least number of routes from A to G that can be left? Net: A-B, A-C, B-C, B-D, C-D, D-E, D-F, E-F, E-G, F-G<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"13 1 276 179\" width=\"442\" height=\"286\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 4; one square is one unit; the axes are not numbered; point A is marked; point B is marked; point C is marked; point D is marked; point E is marked; point F is marked; point G is marked; segment AB is drawn; segment AC is drawn; segment BC is drawn; segment BD is drawn; segment CD is drawn; segment DE is drawn; segment DF is drawn; segment EF is drawn; segment EG is drawn; segment FG is drawn; an arrow on each road shows the one direction it can be used.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 4; one square is one unit; the axes are not numbered; point A is marked; point B is marked; point C is marked; point D is marked; point E is marked; point F is marked; point G is marked; segment AB is drawn; segment AC is drawn; segment BC is drawn; segment BD is drawn; segment CD is drawn; segment DE is drawn; segment DF is drawn; segment EF is drawn; segment EG is drawn; segment FG is drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,54.96 64.8,66.27 57.73,59.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,125.04 57.73,120.8 64.8,113.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"90,101.6 85,90.6 95,90.6\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"146\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"125.04,69.04 113.73,64.8 120.8,57.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"146\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"125.04,110.96 120.8,122.27 113.73,115.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"90\" x2=\"202\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"181.04,54.96 176.8,66.27 169.73,59.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"90\" x2=\"202\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"181.04,125.04 169.73,120.8 176.8,113.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"202,101.6 197,90.6 207,90.6\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"202\" y1=\"34\" x2=\"258\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"237.04,69.04 225.73,64.8 232.8,57.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"202\" y1=\"146\" x2=\"258\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"237.04,110.96 232.8,122.27 225.73,115.2\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"25\" y=\"95\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"146\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"79\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"202\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"202\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n<circle class=\"pt\" id=\"pt-F\" cx=\"202\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"202\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">F</text>\n<circle class=\"pt\" id=\"pt-G\" cx=\"258\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"267\" y=\"95\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">G</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) routes",
        "correct": true,
        "feedback": "Correct. Every route passes through D: there are \\(3\\) ways from A to D (A-B-D, A-C-D, A-B-C-D) and \\(3\\) ways from D to G (D-E-G, D-F-G, D-E-F-G), so \\(3 × 3 = 9\\) routes. Closing a road that stops \\(2\\) of the \\(3\\) ways to D, such as A-B, leaves \\(1 × 3 = 3\\) routes, and no closure leaves fewer."
      },
      {
        "text": "\\(6\\) routes",
        "correct": false,
        "feedback": "Chose \\(6\\) routes. Closed a road that stops only \\(1\\) of the \\(3\\) ways to D or from D, such as B-D, which leaves \\(2 × 3 = 6\\) routes, the most that can be left; stopping \\(2\\) of the \\(3\\) ways leaves \\(1 × 3 = 3\\) routes.",
        "misconceptionId": "G7-PATHS:d14-B"
      },
      {
        "text": "\\(10\\) routes",
        "correct": false,
        "feedback": "Chose \\(10\\) routes. Counted the \\(10\\) roads instead of the routes; a route is a whole path from A to G, there are \\(3 × 3 = 9\\) of them, and the fewest left after one closure is \\(3\\) routes.",
        "misconceptionId": "G7-PATHS:d14-C"
      },
      {
        "text": "\\(9\\) routes",
        "correct": false,
        "feedback": "Chose \\(9\\) routes. Gave the number of routes with every road open; a closed road takes routes away, and the fewest that can be left is \\(3\\) routes.",
        "misconceptionId": "G7-PATHS:d14-D"
      }
    ],
    "backward": "No Stage 8 objective covers counting; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PATHS:d14-B",
        "description": "Chose \\(6\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Closed a road that stops only \\(1\\) of the \\(3\\) ways to D or from D, such as B-D, which leaves \\(2 × 3 = 6\\) routes, the most that can be left; stopping \\(2\\) of the \\(3\\) ways leaves \\(1 × 3 = 3\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-PATHS:d14-C",
        "description": "Chose \\(10\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the \\(10\\) roads instead of the routes; a route is a whole path from A to G, there are \\(3 × 3 = 9\\) of them, and the fewest left after one closure is \\(3\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-PATHS:d14-D",
        "description": "Chose \\(9\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Gave the number of routes with every road open; a closed road takes routes away, and the fewest that can be left is \\(3\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "tier": "C",
    "question": "A school trip plan has a day, an activity, a lunch and a bus. Saturday offers \\(3\\) activities and Sunday offers \\(2\\). There are \\(3\\) lunches and \\(3\\) buses. How many plans are there?",
    "options": [
      {
        "text": "\\(54\\) plans",
        "correct": false,
        "feedback": "Chose \\(54\\) plans. Gave both days \\(3\\) activities \\((2 × 3 × 3 × 3)\\); Sunday offers only \\(2\\), so the day-and-activity pairs are \\(3 + 2 = 5\\) and there are \\(5 × 3 × 3 = 45\\) plans.",
        "misconceptionId": "G7-OVERLAP:d15-A"
      },
      {
        "text": "\\(11\\) plans",
        "correct": false,
        "feedback": "Chose \\(11\\) plans. Added \\(3 + 2 + 3 + 3\\) (the stages and the cases together); the stages combine by multiplying, so there are \\(5 × 3 × 3 = 45\\) plans.",
        "misconceptionId": "G7-PRODRULE:d15-B"
      },
      {
        "text": "\\(90\\) plans",
        "correct": false,
        "feedback": "Chose \\(90\\) plans. Counted the \\(2\\) days a second time \\((2 × 5 × 3 × 3)\\); the days are already inside the \\(5\\) pairs, so there are \\(5 × 3 × 3 = 45\\) plans.",
        "misconceptionId": "G7-COUNT:d15-C"
      },
      {
        "text": "\\(45\\) plans",
        "correct": true,
        "feedback": "Correct. Saturday has \\(3\\) activities and Sunday has \\(2\\), so there are \\(3 + 2 = 5\\) day-and-activity pairs; each pair goes with each of the \\(3\\) lunches and each of the \\(3\\) buses, so there are \\(5 × 3 × 3 = 45\\) plans."
      }
    ],
    "backward": "No Stage 8 objective covers counting a stage that depends on the first by cases; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d15-A",
        "description": "Chose \\(54\\) plans",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave both days \\(3\\) activities \\((2 × 3 × 3 × 3)\\); Sunday offers only \\(2\\), so the day-and-activity pairs are \\(3 + 2 = 5\\) and there are \\(5 × 3 × 3 = 45\\) plans.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-PRODRULE:d15-B",
        "description": "Chose \\(11\\) plans",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added \\(3 + 2 + 3 + 3\\) (the stages and the cases together); the stages combine by multiplying, so there are \\(5 × 3 × 3 = 45\\) plans.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-COUNT:d15-C",
        "description": "Chose \\(90\\) plans",
        "rootCause": "Counting Off-By-One — Counted the \\(2\\) days a second time \\((2 × 5 × 3 × 3)\\); the days are already inside the \\(5\\) pairs, so there are \\(5 × 3 × 3 = 45\\) plans.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Deduction",
    "tier": "H",
    "question": "A team goes through only if it wins at least \\(3\\) of its \\(5\\) matches. Which statement must be true?",
    "options": [
      {
        "text": "A team that wins \\(3\\) matches goes through",
        "correct": false,
        "feedback": "Chose A team that wins \\(3\\) matches goes through. Read only if as if; winning at least \\(3\\) matches is needed to go through but is not enough, so a team with \\(3\\) wins may still miss out.",
        "misconceptionId": "G7-ATLEAST:d16-A"
      },
      {
        "text": "A team that wins \\(2\\) matches does not go through",
        "correct": true,
        "feedback": "Correct. Going through needs at least \\(3\\) wins, so a team with only \\(2\\) wins cannot go through."
      },
      {
        "text": "A team that wins \\(4\\) matches goes through",
        "correct": false,
        "feedback": "Chose A team that wins \\(4\\) matches goes through. Read only if as if; winning at least \\(3\\) matches is needed but not enough, so a team with \\(4\\) wins may still miss out.",
        "misconceptionId": "G7-ATLEAST:d16-C"
      },
      {
        "text": "A team that does not go through wins at most \\(2\\) matches",
        "correct": false,
        "feedback": "Chose A team that does not go through wins at most \\(2\\) matches. Turned the rule round; a team can win \\(4\\) matches and still not go through, since \\(3\\) wins are needed but not enough.",
        "misconceptionId": "G7-RULE:d16-D"
      }
    ],
    "backward": "No Stage 8 objective covers telling a needed condition from an enough one; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ATLEAST:d16-A",
        "description": "Chose A team that wins \\(3\\) matches goes through",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read only if as if; winning at least \\(3\\) matches is needed to go through but is not enough, so a team with \\(3\\) wins may still miss out.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-ATLEAST:d16-C",
        "description": "Chose A team that wins \\(4\\) matches goes through",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read only if as if; winning at least \\(3\\) matches is needed but not enough, so a team with \\(4\\) wins may still miss out.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-RULE:d16-D",
        "description": "Chose A team that does not go through wins at most \\(2\\) matches",
        "rootCause": "Sequence Rule Misread — Turned the rule round; a team can win \\(4\\) matches and still not go through, since \\(3\\) wins are needed but not enough.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "tier": "H",
    "question": "A photo shows \\(3\\) of \\(5\\) pupils standing in a row. Asha must be in the photo. Swapping two pupils gives a different photo. How many photos are possible? List: Asha, Binu, Chitra, Dev, Esha",
    "options": [
      {
        "text": "\\(36\\) photos",
        "correct": true,
        "feedback": "Correct. Asha can stand in \\(3\\) places, and the other two places are filled by one of \\(4\\) pupils and then one of \\(3\\) pupils, \\(4 × 3 = 12\\), so \\(3 × 12 = 36\\) photos."
      },
      {
        "text": "\\(30\\) photos",
        "correct": false,
        "feedback": "Chose \\(30\\) photos. Halved the \\(60\\) photos \\((60 ÷ 2 = 30)\\), as if Asha were in exactly half of them; the photos without her are \\(4 × 3 × 2 = 24\\), so the photos with her are \\(60 − 24 = 36\\).",
        "misconceptionId": "G7-ATLEAST:d17-B"
      },
      {
        "text": "\\(60\\) photos",
        "correct": false,
        "feedback": "Chose \\(60\\) photos. Counted every photo of \\(3\\) from \\(5\\) pupils \\((5 × 4 × 3 = 60)\\) and ignored the rule; the photos without Asha \\((4 × 3 × 2 = 24)\\) are not wanted, so \\(60 − 24 = 36\\) photos.",
        "misconceptionId": "G7-CONDITION:d17-C"
      },
      {
        "text": "\\(12\\) photos",
        "correct": false,
        "feedback": "Chose \\(12\\) photos. Put Asha in one place and filled the other two places \\((4 × 3 = 12)\\); Asha can stand in any of the \\(3\\) places, so \\(3 × 12 = 36\\) photos.",
        "misconceptionId": "G7-OTHER:d17-D"
      }
    ],
    "backward": "No Stage 8 objective covers deciding whether order matters in a count; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ATLEAST:d17-B",
        "description": "Chose \\(30\\) photos",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Halved the \\(60\\) photos \\((60 ÷ 2 = 30)\\), as if Asha were in exactly half of them; the photos without her are \\(4 × 3 × 2 = 24\\), so the photos with her are \\(60 − 24 = 36\\).",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-CONDITION:d17-C",
        "description": "Chose \\(60\\) photos",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every photo of \\(3\\) from \\(5\\) pupils \\((5 × 4 × 3 = 60)\\) and ignored the rule; the photos without Asha \\((4 × 3 × 2 = 24)\\) are not wanted, so \\(60 − 24 = 36\\) photos.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-OTHER:d17-D",
        "description": "Chose \\(12\\) photos",
        "rootCause": "Not Yet Grouped (Grade 7) — Put Asha in one place and filled the other two places \\((4 × 3 = 12)\\); Asha can stand in any of the \\(3\\) places, so \\(3 × 12 = 36\\) photos.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "tier": "H",
    "question": "The picture shows the nine squares of a \\(3\\) by \\(3\\) board as points. Two bishops go on different squares at random. A bishop attacks along its diagonals. Find the probability that they do not attack each other.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"50 32 97 98\" width=\"155\" height=\"157\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 4 and y from 0 to 4; one square is one unit; the axes are not numbered; point A is marked; point B is marked; point C is marked; point D is marked; point E is marked; point F is marked; point G is marked; point H is marked; point I is marked; segment AB is drawn; segment AD is drawn; segment BC is drawn; segment BE is drawn; segment CF is drawn; segment DE is drawn; segment DG is drawn; segment EF is drawn; segment EH is drawn; segment FI is drawn; segment GH is drawn; segment HI is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 4 and y from 0 to 4; one square is one unit; the axes are not numbered; point A is marked; point B is marked; point C is marked; point D is marked; point E is marked; point F is marked; point G is marked; point H is marked; point I is marked; segment AB is drawn; segment AD is drawn; segment BC is drawn; segment BE is drawn; segment CF is drawn; segment DE is drawn; segment DG is drawn; segment EF is drawn; segment EH is drawn; segment FI is drawn; segment GH is drawn; segment HI is drawn.</title>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"62\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"62\" x2=\"118\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"62\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"118\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"90\" x2=\"118\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"118\" x2=\"90\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"118\" x2=\"118\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"62\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"90\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"118\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"62\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n<circle class=\"pt\" id=\"pt-F\" cx=\"118\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">F</text>\n<circle class=\"pt\" id=\"pt-G\" cx=\"62\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">G</text>\n<circle class=\"pt\" id=\"pt-H\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">H</text>\n<circle class=\"pt\" id=\"pt-I\" cx=\"118\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">I</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{5}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{18}\\). Gave the probability that the bishops do attack (\\(10\\) of \\(36\\) pairs, \\(\\frac{10}{36} = \\frac{5}{18}\\)); the question asks for no attack, which is the other \\(26\\) of \\(36\\), so \\(\\frac{13}{18}\\).",
        "misconceptionId": "G7-WRONGQ:d18-A"
      },
      {
        "text": "\\(\\frac{13}{36}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{36}\\). Counted the \\(26\\) pairs that do not attack but put them over the \\(72\\) ordered placements; pairs go over pairs, \\(\\frac{26}{36} = \\frac{13}{18}\\).",
        "misconceptionId": "G7-PROBTOTAL:d18-B"
      },
      {
        "text": "\\(\\frac{13}{18}\\)",
        "correct": true,
        "feedback": "Correct. Take the first bishop. On a corner or a side square (\\(8\\) squares) it attacks \\(2\\) of the other \\(8\\) squares, so \\(6\\) are safe; in the centre it attacks \\(4\\), so \\(4\\) are safe. That is \\(8 × 6 + 1 × 4 = 52\\) safe placements out of \\(9 × 8 = 72\\), and \\(\\frac{52}{72} = \\frac{13}{18}\\)."
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Gave every square the \\(2\\) attacked squares of a corner (\\(9 × 6 = 54\\) of \\(72\\)); a bishop in the centre attacks \\(4\\) squares, so the safe placements are \\(52\\) of \\(72\\) and the probability is \\(\\frac{13}{18}\\).",
        "misconceptionId": "G7-SQUARE:d18-D"
      }
    ],
    "backward": "No Stage 8 objective covers placing pieces on a board so that none attacks another; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d18-A",
        "description": "Chose \\(\\frac{5}{18}\\)",
        "rootCause": "Wrong Value Reported — Gave the probability that the bishops do attack (\\(10\\) of \\(36\\) pairs, \\(\\frac{10}{36} = \\frac{5}{18}\\)); the question asks for no attack, which is the other \\(26\\) of \\(36\\), so \\(\\frac{13}{18}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d18-B",
        "description": "Chose \\(\\frac{13}{36}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the \\(26\\) pairs that do not attack but put them over the \\(72\\) ordered placements; pairs go over pairs, \\(\\frac{26}{36} = \\frac{13}{18}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-SQUARE:d18-D",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Square Number Confused — Gave every square the \\(2\\) attacked squares of a corner (\\(9 × 6 = 54\\) of \\(72\\)); a bishop in the centre attacks \\(4\\) squares, so the safe placements are \\(52\\) of \\(72\\) and the probability is \\(\\frac{13}{18}\\).",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "tier": "T",
    "question": "A code has \\(4\\) digits, each from \\(1\\), \\(2\\), \\(3\\), \\(4\\). Neighbouring digits must differ, and the last digit must also differ from the first. How many codes are there?",
    "options": [
      {
        "text": "\\(108\\) codes",
        "correct": false,
        "feedback": "Chose \\(108\\) codes. Made the last digit differ only from the third digit \\((4 × 3 × 3 × 3)\\); it must differ from the first digit too, and the number of choices for it depends on whether the third digit equals the first.",
        "misconceptionId": "G7-INCOMPLETE:d19-A"
      },
      {
        "text": "\\(72\\) codes",
        "correct": false,
        "feedback": "Chose \\(72\\) codes. Gave the last digit \\(2\\) choices every time \\((4 × 3 × 3 × 2)\\); it has \\(3\\) choices when the third digit equals the first and \\(2\\) choices when it does not, so the two cases are counted separately.",
        "misconceptionId": "G7-CASEWORK:d19-B"
      },
      {
        "text": "\\(48\\) codes",
        "correct": false,
        "feedback": "Chose \\(48\\) codes. Made the third digit differ from both earlier digits and the last differ from both neighbours always \\((4 × 3 × 2 × 2)\\); the third digit may equal the first, so the cases are counted separately.",
        "misconceptionId": "G7-CASEWORK:d19-C"
      },
      {
        "text": "\\(84\\) codes",
        "correct": true,
        "feedback": "Correct. The first digit has \\(4\\) choices and the second \\(3\\). If the third digit equals the first (\\(1\\) choice), the last has \\(3\\) choices: \\(3\\) ways. If the third differs from both (\\(2\\) choices), the last has \\(2\\) choices: \\(4\\) ways. That is \\(3 + 4 = 7\\) ways for the last two digits, so there are \\(4 × 3 × 7 = 84\\) codes."
      }
    ],
    "backward": "No Stage 8 objective covers counting a stage that depends on the first by cases; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d19-A",
        "description": "Chose \\(108\\) codes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Made the last digit differ only from the third digit \\((4 × 3 × 3 × 3)\\); it must differ from the first digit too, and the number of choices for it depends on whether the third digit equals the first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-CASEWORK:d19-B",
        "description": "Chose \\(72\\) codes",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Gave the last digit \\(2\\) choices every time \\((4 × 3 × 3 × 2)\\); it has \\(3\\) choices when the third digit equals the first and \\(2\\) choices when it does not, so the two cases are counted separately.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-CASEWORK:d19-C",
        "description": "Chose \\(48\\) codes",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Made the third digit differ from both earlier digits and the last differ from both neighbours always \\((4 × 3 × 2 × 2)\\); the third digit may equal the first, so the cases are counted separately.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Deduction",
    "tier": "H",
    "question": "A scorer says: every team that won more than half of its matches lost at most \\(2\\) matches. Every match has a winner and there are no draws. The table shows matches played and matches won. Which team's record shows the scorer is wrong? Table: Columns played, won; Kites — \\(8\\), \\(5\\); Doves — \\(6\\), \\(3\\); Owls — \\(7\\), \\(5\\); Eagles — \\(6\\), \\(5\\)",
    "options": [
      {
        "text": "Eagles played \\(6\\) matches and won \\(5\\)",
        "correct": false,
        "feedback": "Chose Eagles played \\(6\\) matches and won \\(5\\). The Eagles won more than half and lost \\(6 − 5 = 1\\) match, which fits the claim; one record that agrees does not show a claim is wrong.",
        "misconceptionId": "G7-COUNTEREX:d20-A"
      },
      {
        "text": "Kites played \\(8\\) matches and won \\(5\\)",
        "correct": true,
        "feedback": "Correct. The Kites won \\(5\\) of \\(8\\), which is more than half, but lost \\(8 − 5 = 3\\) matches, which is more than \\(2\\), so they break the claim."
      },
      {
        "text": "Owls played \\(7\\) matches and won \\(5\\)",
        "correct": false,
        "feedback": "Chose Owls played \\(7\\) matches and won \\(5\\). The Owls won more than half and lost \\(7 − 5 = 2\\) matches, which is at most \\(2\\), so the claim holds for them.",
        "misconceptionId": "G7-ATLEAST:d20-C"
      },
      {
        "text": "Doves played \\(6\\) matches and won \\(3\\)",
        "correct": false,
        "feedback": "Chose Doves played \\(6\\) matches and won \\(3\\). The Doves lost \\(6 − 3 = 3\\) matches, but \\(3\\) is exactly half of \\(6\\), not more than half, so the claim says nothing about them.",
        "misconceptionId": "G7-MUSTMAY:d20-D"
      }
    ],
    "backward": "No Stage 8 objective covers disproving a claim with one case; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNTEREX:d20-A",
        "description": "Chose Eagles played \\(6\\) matches and won \\(5\\)",
        "rootCause": "Claim Accepted Without Checking It — The Eagles won more than half and lost \\(6 − 5 = 1\\) match, which fits the claim; one record that agrees does not show a claim is wrong.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-ATLEAST:d20-C",
        "description": "Chose Owls played \\(7\\) matches and won \\(5\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — The Owls won more than half and lost \\(7 − 5 = 2\\) matches, which is at most \\(2\\), so the claim holds for them.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-MUSTMAY:d20-D",
        "description": "Chose Doves played \\(6\\) matches and won \\(3\\)",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — The Doves lost \\(6 − 3 = 3\\) matches, but \\(3\\) is exactly half of \\(6\\), not more than half, so the claim says nothing about them.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Ordered and unordered selections, arrangements with a condition",
    "question": "A photo shows \\(3\\) of \\(7\\) pupils standing in a row. Binu must be in the photo. Swapping two pupils gives a different photo. How many photos are possible? List: Asha, Binu, Chitra, Dev, Esha, Farid, Gopal",
    "options": [
      {
        "text": "\\(210\\) photos",
        "correct": false,
        "feedback": "Chose \\(210\\) photos. Counted every photo of \\(3\\) from \\(7\\) pupils \\((7 × 6 × 5 = 210)\\) and ignored the rule; Binu takes \\(1\\) of \\(3\\) places and the other two places are filled in \\(6 × 5 = 30\\) ways, so \\(3 × 30 = 90\\) photos.",
        "misconceptionId": "G7-CONDITION:r1-A"
      },
      {
        "text": "\\(108\\) photos",
        "correct": false,
        "feedback": "Chose \\(108\\) photos. Chose from all \\(6\\) pupils for each of the other two places (\\(6 × 6 = 36\\), and \\(3 × 36 = 108\\)), so a pupil could stand twice; the two places need different pupils, \\(6 × 5 = 30\\), so \\(3 × 30 = 90\\) photos.",
        "misconceptionId": "G7-COMPLEMENT:r1-B"
      },
      {
        "text": "\\(90\\) photos",
        "correct": true,
        "feedback": "Correct. Binu can stand in \\(3\\) places, and the other two places are filled by one of \\(6\\) pupils and then one of \\(5\\) pupils, \\(6 × 5 = 30\\), so \\(3 × 30 = 90\\) photos."
      },
      {
        "text": "\\(33\\) photos",
        "correct": false,
        "feedback": "Chose \\(33\\) photos. Added the \\(6\\) pupils and the \\(5\\) pupils for the two places left (\\(6 + 5 = 11\\), and \\(3 × 11 = 33\\)); the choices multiply, \\(6 × 5 = 30\\), so \\(3 × 30 = 90\\) photos.",
        "misconceptionId": "G7-PRODRULE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting photos that must include one named pupil.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONDITION:r1-A",
        "description": "Chose \\(210\\) photos",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every photo of \\(3\\) from \\(7\\) pupils \\((7 × 6 × 5 = 210)\\) and ignored the rule; Binu takes \\(1\\) of \\(3\\) places and the other two places are filled in \\(6 × 5 = 30\\) ways, so \\(3 × 30 = 90\\) photos.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:r1-B",
        "description": "Chose \\(108\\) photos",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Chose from all \\(6\\) pupils for each of the other two places (\\(6 × 6 = 36\\), and \\(3 × 36 = 108\\)), so a pupil could stand twice; the two places need different pupils, \\(6 × 5 = 30\\), so \\(3 × 30 = 90\\) photos.",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      },
      {
        "misconceptionId": "G7-PRODRULE:r1-D",
        "description": "Chose \\(33\\) photos",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(6\\) pupils and the \\(5\\) pupils for the two places left (\\(6 + 5 = 11\\), and \\(3 × 11 = 33\\)); the choices multiply, \\(6 × 5 = 30\\), so \\(3 × 30 = 90\\) photos.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "The picture shows the nine squares of a \\(3\\) by \\(3\\) board as points. Two knights go on different squares at random. A knight attacks a square one step along a row or column and two steps across, in an L shape. Find the probability that the two knights are not attacking one another.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"22 32 97 98\" width=\"155\" height=\"157\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 3 and y from 0 to 3; one square is one unit; the axes are not numbered; point P is marked; point Q is marked; point R is marked; point S is marked; point T is marked; point U is marked; point V is marked; point W is marked; point X is marked; segment PQ is drawn; segment PS is drawn; segment QR is drawn; segment QT is drawn; segment RU is drawn; segment ST is drawn; segment SV is drawn; segment TU is drawn; segment TW is drawn; segment UX is drawn; segment VW is drawn; segment WX is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 3 and y from 0 to 3; one square is one unit; the axes are not numbered; point P is marked; point Q is marked; point R is marked; point S is marked; point T is marked; point U is marked; point V is marked; point W is marked; point X is marked; segment PQ is drawn; segment PS is drawn; segment QR is drawn; segment QT is drawn; segment RU is drawn; segment ST is drawn; segment SV is drawn; segment TU is drawn; segment TW is drawn; segment UX is drawn; segment VW is drawn; segment WX is drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"62\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"62\" x2=\"34\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"90\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"62\" x2=\"62\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"62\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"62\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"34\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"90\" x2=\"62\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"34\" y1=\"118\" x2=\"62\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"118\" x2=\"90\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"34\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"41\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"62\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"90\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"41\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n<circle class=\"pt\" id=\"pt-T\" cx=\"62\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n<circle class=\"pt\" id=\"pt-U\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">U</text>\n<circle class=\"pt\" id=\"pt-V\" cx=\"34\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"41\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">V</text>\n<circle class=\"pt\" id=\"pt-W\" cx=\"62\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">W</text>\n<circle class=\"pt\" id=\"pt-X\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">X</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{9}\\). Gave the probability that the knights do attack (\\(16\\) of \\(72\\) placements, \\(\\frac{16}{72} = \\frac{2}{9}\\)); the question asks for no attack, which is the other \\(56\\) of \\(72\\), so \\(\\frac{7}{9}\\).",
        "misconceptionId": "G7-WRONGQ:r2-A"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Took every square to attack \\(4\\) squares (\\(9 × 4 = 36\\) of \\(72\\)); a knight attacks at most \\(2\\) squares on this board, so the safe placements are \\(56\\) of \\(72\\), which is \\(\\frac{7}{9}\\).",
        "misconceptionId": "G7-ATLEAST:r2-B"
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Took every square to attack \\(3\\) squares (\\(9 × 5 = 45\\) of \\(72\\)); a knight attacks \\(2\\) squares from a corner or a side and none from the centre, so the safe placements are \\(56\\) of \\(72\\).",
        "misconceptionId": "G7-COMPLEMENT:r2-C"
      },
      {
        "text": "\\(\\frac{7}{9}\\)",
        "correct": true,
        "feedback": "Correct. Take the first knight. On a corner or a side square (\\(8\\) squares) it attacks \\(2\\) of the other \\(8\\) squares, so \\(6\\) are safe; in the centre it attacks none, so \\(8\\) are safe. That is \\(8 × 6 + 1 × 8 = 56\\) safe placements out of \\(9 × 8 = 72\\), and \\(\\frac{56}{72} = \\frac{7}{9}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing two pieces so that neither attacks the other.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r2-A",
        "description": "Chose \\(\\frac{2}{9}\\)",
        "rootCause": "Wrong Value Reported — Gave the probability that the knights do attack (\\(16\\) of \\(72\\) placements, \\(\\frac{16}{72} = \\frac{2}{9}\\)); the question asks for no attack, which is the other \\(56\\) of \\(72\\), so \\(\\frac{7}{9}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-ATLEAST:r2-B",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Took every square to attack \\(4\\) squares (\\(9 × 4 = 36\\) of \\(72\\)); a knight attacks at most \\(2\\) squares on this board, so the safe placements are \\(56\\) of \\(72\\), which is \\(\\frac{7}{9}\\).",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-COMPLEMENT:r2-C",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Took every square to attack \\(3\\) squares (\\(9 × 5 = 45\\) of \\(72\\)); a knight attacks \\(2\\) squares from a corner or a side and none from the centre, so the safe placements are \\(56\\) of \\(72\\).",
        "remediation": "\"At least one\" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A flag has \\(4\\) stripes in a row, each one of \\(5\\) colours. Neighbouring stripes must differ, and the last stripe must also differ from the first. How many ways can the flag be coloured?",
    "options": [
      {
        "text": "\\(260\\) ways",
        "correct": true,
        "feedback": "Correct. The first stripe has \\(5\\) colours and the second \\(4\\). If the third stripe matches the first (\\(1\\) choice), the last has \\(4\\) choices: \\(4\\) ways. If the third differs from both (\\(3\\) choices), the last has \\(3\\) choices: \\(9\\) ways. That is \\(4 + 9 = 13\\) ways for the last two stripes, so there are \\(5 × 4 × 13 = 260\\) ways."
      },
      {
        "text": "\\(140\\) ways",
        "correct": false,
        "feedback": "Chose \\(140\\) ways. Added the last-stripe choices of the two cases \\((4 + 3 = 7)\\) instead of counting the ways in each case (\\(1 × 4\\) and \\(3 × 3\\)); those ways are \\(4 + 9 = 13\\), so there are \\(5 × 4 × 13 = 260\\) ways.",
        "misconceptionId": "G7-CASEWORK:r3-B"
      },
      {
        "text": "\\(80\\) ways",
        "correct": false,
        "feedback": "Chose \\(80\\) ways. Counted only the flags whose third stripe matches the first \\((5 × 4 × 1 × 4)\\); the third stripe may also differ from both, so the last two stripes have \\(4 + 9 = 13\\) ways and there are \\(5 × 4 × 13 = 260\\) ways.",
        "misconceptionId": "G7-OVERLAP:r3-C"
      },
      {
        "text": "\\(320\\) ways",
        "correct": false,
        "feedback": "Chose \\(320\\) ways. Made the last stripe differ only from the third stripe \\((5 × 4 × 4 × 4)\\); it must differ from the first stripe too, and its number of choices depends on whether the third stripe matches the first.",
        "misconceptionId": "G7-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting a stage that depends on the first by cases.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CASEWORK:r3-B",
        "description": "Chose \\(140\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added the last-stripe choices of the two cases \\((4 + 3 = 7)\\) instead of counting the ways in each case (\\(1 × 4\\) and \\(3 × 3\\)); those ways are \\(4 + 9 = 13\\), so there are \\(5 × 4 × 13 = 260\\) ways.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-OVERLAP:r3-C",
        "description": "Chose \\(80\\) ways",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the flags whose third stripe matches the first \\((5 × 4 × 1 × 4)\\); the third stripe may also differ from both, so the last two stripes have \\(4 + 9 = 13\\) ways and there are \\(5 × 4 × 13 = 260\\) ways.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r3-D",
        "description": "Chose \\(320\\) ways",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Made the last stripe differ only from the third stripe \\((5 × 4 × 4 × 4)\\); it must differ from the first stripe too, and its number of choices depends on whether the third stripe matches the first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A bus pass number has \\(3\\) different digits from \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\). It cannot begin with \\(0\\) and it is even. How many codes are there?",
    "options": [
      {
        "text": "\\(21\\) codes",
        "correct": false,
        "feedback": "Chose \\(21\\) codes. Counted the codes that end in \\(2\\) or \\(4\\) for only one of those two digits \\((3 × 3 = 9)\\); each of \\(2\\) and \\(4\\) can end a code, so that case has \\(2 × 3 × 3 = 18\\) codes and the total is \\(12 + 18 = 30\\) codes.",
        "misconceptionId": "G7-CASEWORK:r4-A"
      },
      {
        "text": "\\(30\\) codes",
        "correct": true,
        "feedback": "Correct. An even number ends in \\(0\\), \\(2\\) or \\(4\\). Ending in \\(0\\): the first digit is any of \\(1\\) to \\(4\\) and the middle digit any of the \\(3\\) left, so \\(4 × 3 = 12\\) codes. Ending in \\(2\\) or \\(4\\) (\\(2\\) choices): the first digit is any of the \\(3\\) non-zero digits left and the middle digit any of the \\(3\\) left, so \\(2 × 3 × 3 = 18\\) codes. In all, \\(12 + 18 = 30\\) codes."
      },
      {
        "text": "\\(18\\) codes",
        "correct": false,
        "feedback": "Chose \\(18\\) codes. Counted only the codes that end in \\(2\\) or \\(4\\) \\((2 × 3 × 3 = 18)\\); codes that end in \\(0\\) are even too, and there are \\(4 × 3 = 12\\) of them, so there are \\(12 + 18 = 30\\) codes.",
        "misconceptionId": "G7-COUNT:r4-C"
      },
      {
        "text": "\\(34\\) codes",
        "correct": false,
        "feedback": "Chose \\(34\\) codes. Gave the middle digit \\(4\\) choices when the code ends in \\(0\\) \\((4 × 4 = 16)\\); the first digit already uses one of the \\(4\\) digits left, so the middle digit has \\(3\\) choices and that case has \\(4 × 3 = 12\\) codes.",
        "misconceptionId": "G7-CASEWORK:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting a stage that depends on the first by cases.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CASEWORK:r4-A",
        "description": "Chose \\(21\\) codes",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted the codes that end in \\(2\\) or \\(4\\) for only one of those two digits \\((3 × 3 = 9)\\); each of \\(2\\) and \\(4\\) can end a code, so that case has \\(2 × 3 × 3 = 18\\) codes and the total is \\(12 + 18 = 30\\) codes.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G7-COUNT:r4-C",
        "description": "Chose \\(18\\) codes",
        "rootCause": "Counting Off-By-One — Counted only the codes that end in \\(2\\) or \\(4\\) \\((2 × 3 × 3 = 18)\\); codes that end in \\(0\\) are even too, and there are \\(4 × 3 = 12\\) of them, so there are \\(12 + 18 = 30\\) codes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-CASEWORK:r4-D",
        "description": "Chose \\(34\\) codes",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Gave the middle digit \\(4\\) choices when the code ends in \\(0\\) \\((4 × 4 = 16)\\); the first digit already uses one of the \\(4\\) digits left, so the middle digit has \\(3\\) choices and that case has \\(4 × 3 = 12\\) codes.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "A runner qualifies only if her time is at most \\(14\\) seconds. Which statement must be true?",
    "options": [
      {
        "text": "A runner with a time of \\(14\\) seconds qualifies",
        "correct": false,
        "feedback": "Chose A runner with a time of \\(14\\) seconds qualifies. Read only if as if; a time of at most \\(14\\) seconds is needed to qualify but is not enough, so a runner with \\(14\\) seconds may still miss out.",
        "misconceptionId": "G7-ATLEAST:r5-A"
      },
      {
        "text": "A runner who qualifies has a time of exactly \\(14\\) seconds",
        "correct": false,
        "feedback": "Chose A runner who qualifies has a time of exactly \\(14\\) seconds. Read at most as exactly; a runner with \\(13\\) seconds is also at most \\(14\\) seconds and may qualify.",
        "misconceptionId": "G7-ATLEAST:r5-B"
      },
      {
        "text": "A runner with a time of \\(14\\) seconds does not qualify",
        "correct": false,
        "feedback": "Chose A runner with a time of \\(14\\) seconds does not qualify. \\(14\\) seconds is at most \\(14\\) seconds, so the rule does not rule that runner out; the rule cannot say she misses out.",
        "misconceptionId": "G7-ATLEAST:r5-C"
      },
      {
        "text": "A runner with a time of \\(15\\) seconds does not qualify",
        "correct": true,
        "feedback": "Correct. Qualifying needs a time of at most \\(14\\) seconds, and \\(15\\) seconds is more than that, so a runner with \\(15\\) seconds does not qualify."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling a needed condition from an enough one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ATLEAST:r5-A",
        "description": "Chose A runner with a time of \\(14\\) seconds qualifies",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read only if as if; a time of at most \\(14\\) seconds is needed to qualify but is not enough, so a runner with \\(14\\) seconds may still miss out.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-ATLEAST:r5-B",
        "description": "Chose A runner who qualifies has a time of exactly \\(14\\) seconds",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read at most as exactly; a runner with \\(13\\) seconds is also at most \\(14\\) seconds and may qualify.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G7-ATLEAST:r5-C",
        "description": "Chose A runner with a time of \\(14\\) seconds does not qualify",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — \\(14\\) seconds is at most \\(14\\) seconds, so the rule does not rule that runner out; the rule cannot say she misses out.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: counting with a second idea",
    "question": "On a board with \\(2\\) rows and \\(4\\) columns, two identical pieces of one kind go on different squares so neither piece attacks the other; swapping them gives the same way. A king attacks any touching square, a rook its row and column, a bishop its diagonals. Which statement is correct?",
    "options": [
      {
        "text": "Two identical rooks can be placed in \\(24\\) ways",
        "correct": false,
        "feedback": "Chose Two identical rooks can be placed in \\(24\\) ways. Counted a first rook and then a second rook as different placements \\((12 × 2 = 24)\\); the rooks are identical, so swapping them gives the same way and there are \\(12\\) ways.",
        "misconceptionId": "G7-SWAP:r6-A"
      },
      {
        "text": "Two identical bishops can be placed in \\(22\\) ways",
        "correct": true,
        "feedback": "Correct. The \\(8\\) squares give \\(8 × 7 ÷ 2 = 28\\) pairs of squares. A bishop in a corner square attacks \\(1\\) square and a bishop in a middle-column square attacks \\(2\\), so the first bishop has \\(4 × 1 + 4 × 2 = 12\\) attacked partners; each pair is counted from both ends, so \\(12 ÷ 2 = 6\\) pairs attack and \\(28 − 6 = 22\\) ways."
      },
      {
        "text": "Two identical bishops can be placed in \\(25\\) ways",
        "correct": false,
        "feedback": "Chose Two identical bishops can be placed in \\(25\\) ways. Counted the diagonals that slope one way only (\\(3\\) pairs); the other slope gives \\(3\\) more, so \\(6\\) pairs attack and \\(28 − 6 = 22\\) ways.",
        "misconceptionId": "G7-COUNT:r6-C"
      },
      {
        "text": "Two identical kings can be placed in \\(18\\) ways",
        "correct": false,
        "feedback": "Chose Two identical kings can be placed in \\(18\\) ways. Counted the touching squares along a row or a column only (\\(6 + 4 = 10\\) pairs) and forgot the \\(6\\) diagonal touches; \\(16\\) pairs attack, so \\(28 − 16 = 12\\) ways.",
        "misconceptionId": "G7-COUNT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a claim about placing two identical pieces so that neither attacks the other.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:r6-A",
        "description": "Chose Two identical rooks can be placed in \\(24\\) ways",
        "rootCause": "Values Swapped (Order Confused) — Counted a first rook and then a second rook as different placements \\((12 × 2 = 24)\\); the rooks are identical, so swapping them gives the same way and there are \\(12\\) ways.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-COUNT:r6-C",
        "description": "Chose Two identical bishops can be placed in \\(25\\) ways",
        "rootCause": "Counting Off-By-One — Counted the diagonals that slope one way only (\\(3\\) pairs); the other slope gives \\(3\\) more, so \\(6\\) pairs attack and \\(28 − 6 = 22\\) ways.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:r6-D",
        "description": "Chose Two identical kings can be placed in \\(18\\) ways",
        "rootCause": "Counting Off-By-One — Counted the touching squares along a row or a column only (\\(6 + 4 = 10\\) pairs) and forgot the \\(6\\) diagonal touches; \\(16\\) pairs attack, so \\(28 − 16 = 12\\) ways.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Rule of product with constraints",
    "question": "A bakery plan has a cake, a topping, a candle colour and a box. Chocolate cake goes with \\(5\\) toppings, vanilla with \\(2\\) and fruit with \\(3\\). There are \\(4\\) candle colours and \\(2\\) boxes. How many plans are there?",
    "options": [
      {
        "text": "\\(80\\) plans",
        "correct": true,
        "feedback": "Correct. Chocolate has \\(5\\) toppings, vanilla \\(2\\) and fruit \\(3\\), so there are \\(5 + 2 + 3 = 10\\) cake-and-topping pairs; each pair goes with each of the \\(4\\) candle colours and each of the \\(2\\) boxes, so there are \\(10 × 4 × 2 = 80\\) plans."
      },
      {
        "text": "\\(120\\) plans",
        "correct": false,
        "feedback": "Chose \\(120\\) plans. Gave every cake \\(5\\) toppings \\((3 × 5 × 4 × 2)\\); vanilla has only \\(2\\) and fruit only \\(3\\), so the cake-and-topping pairs are \\(5 + 2 + 3 = 10\\) and there are \\(10 × 4 × 2 = 80\\) plans.",
        "misconceptionId": "G7-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(60\\) plans",
        "correct": false,
        "feedback": "Chose \\(60\\) plans. Added the \\(4\\) candle colours and the \\(2\\) boxes \\((4 + 2 = 6)\\); each candle colour goes with each box, so the last two stages give \\(4 × 2 = 8\\) and there are \\(10 × 8 = 80\\) plans.",
        "misconceptionId": "G7-PRODRULE:r7-C"
      },
      {
        "text": "\\(40\\) plans",
        "correct": false,
        "feedback": "Chose \\(40\\) plans. Counted only the chocolate cakes \\((5 × 4 × 2)\\); vanilla and fruit cakes are plans too, so the pairs are \\(5 + 2 + 3 = 10\\) and there are \\(10 × 4 × 2 = 80\\) plans.",
        "misconceptionId": "G7-COUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting a stage that depends on the first by cases.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r7-B",
        "description": "Chose \\(120\\) plans",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave every cake \\(5\\) toppings \\((3 × 5 × 4 × 2)\\); vanilla has only \\(2\\) and fruit only \\(3\\), so the cake-and-topping pairs are \\(5 + 2 + 3 = 10\\) and there are \\(10 × 4 × 2 = 80\\) plans.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PRODRULE:r7-C",
        "description": "Chose \\(60\\) plans",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(4\\) candle colours and the \\(2\\) boxes \\((4 + 2 = 6)\\); each candle colour goes with each box, so the last two stages give \\(4 × 2 = 8\\) and there are \\(10 × 8 = 80\\) plans.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G7-COUNT:r7-D",
        "description": "Chose \\(40\\) plans",
        "rootCause": "Counting Off-By-One — Counted only the chocolate cakes \\((5 × 4 × 2)\\); vanilla and fruit cakes are plans too, so the pairs are \\(5 + 2 + 3 = 10\\) and there are \\(10 × 4 × 2 = 80\\) plans.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Deduction",
    "question": "A club says: every member who attended more than a third of the sessions held got a badge. In the table Y means a badge and N means none. Which member's record shows the club is wrong? Table: Columns held, attended, badge; Gita — \\(18\\), \\(7\\), N; Hari — \\(15\\), \\(5\\), N; Imran — \\(18\\), \\(4\\), Y; Jaya — \\(18\\), \\(3\\), N",
    "options": [
      {
        "text": "Imran attended \\(4\\) of \\(18\\) sessions and got a badge",
        "correct": false,
        "feedback": "Chose Imran attended \\(4\\) of \\(18\\) sessions and got a badge. Imran attended \\(4\\) of \\(18\\) sessions, which is less than a third \\((6)\\), so the claim says nothing about him and his badge does not break it.",
        "misconceptionId": "G7-MUSTMAY:r8-A"
      },
      {
        "text": "Hari attended \\(5\\) of \\(15\\) sessions and got no badge",
        "correct": false,
        "feedback": "Chose Hari attended \\(5\\) of \\(15\\) sessions and got no badge. A third of \\(15\\) sessions is exactly \\(5\\), which is not more than a third, so the claim says nothing about Hari.",
        "misconceptionId": "G7-MUSTMAY:r8-B"
      },
      {
        "text": "Gita attended \\(7\\) of \\(18\\) sessions and got no badge",
        "correct": true,
        "feedback": "Correct. A third of \\(18\\) sessions is \\(6\\) and Gita attended \\(7\\), which is more than a third, but she got no badge, so she breaks the claim."
      },
      {
        "text": "Jaya attended \\(3\\) of \\(18\\) sessions and got no badge",
        "correct": false,
        "feedback": "Chose Jaya attended \\(3\\) of \\(18\\) sessions and got no badge. Jaya attended fewer than a third of the sessions, so the claim says nothing about her.",
        "misconceptionId": "G7-MUSTMAY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the one record that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MUSTMAY:r8-A",
        "description": "Chose Imran attended \\(4\\) of \\(18\\) sessions and got a badge",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Imran attended \\(4\\) of \\(18\\) sessions, which is less than a third \\((6)\\), so the claim says nothing about him and his badge does not break it.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G7-MUSTMAY:r8-B",
        "description": "Chose Hari attended \\(5\\) of \\(15\\) sessions and got no badge",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — A third of \\(15\\) sessions is exactly \\(5\\), which is not more than a third, so the claim says nothing about Hari.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G7-MUSTMAY:r8-D",
        "description": "Chose Jaya attended \\(3\\) of \\(18\\) sessions and got no badge",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Jaya attended fewer than a third of the sessions, so the claim says nothing about her.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Systematic listing and fence-post",
    "question": "A beetle starts at \\(0\\) on a number line. Each hop moves it \\(7\\) steps right or \\(3\\) steps left. After exactly \\(9\\) hops, how many different positive numbers can it be on?",
    "options": [
      {
        "text": "\\(10\\) numbers",
        "correct": false,
        "feedback": "Chose \\(10\\) numbers. Counted every place the beetle can reach, including the numbers left of \\(0\\); only the positive ones are asked for, which is \\(7\\) numbers.",
        "misconceptionId": "G7-COUNT:r9-A"
      },
      {
        "text": "\\(7\\) numbers",
        "correct": true,
        "feedback": "Correct. Changing one left hop to a right hop adds \\(10\\), and \\(9\\) left hops end on \\(−27\\), so the places are \\(−27\\), \\(−17\\), \\(−7\\), \\(3\\), \\(13\\), \\(23\\), \\(33\\), \\(43\\), \\(53\\) and \\(63\\). The positive ones are \\(3\\), \\(13\\), \\(23\\), \\(33\\), \\(43\\), \\(53\\) and \\(63\\), which is \\(7\\) numbers."
      },
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers. Gave the least number of right hops needed, \\(3\\), as the count; the beetle can make \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\) or \\(9\\) right hops, which is \\(7\\) numbers.",
        "misconceptionId": "G7-COMPARE:r9-C"
      },
      {
        "text": "\\(9\\) numbers",
        "correct": false,
        "feedback": "Chose \\(9\\) numbers. Took every number of right hops from \\(1\\) to \\(9\\) as giving a positive place; with only \\(1\\) or \\(2\\) right hops the beetle is still left of \\(0\\), so only \\(3\\) to \\(9\\) right hops work and there are \\(7\\) numbers.",
        "misconceptionId": "G7-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the places a hopping creature can reach.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r9-A",
        "description": "Chose \\(10\\) numbers",
        "rootCause": "Counting Off-By-One — Counted every place the beetle can reach, including the numbers left of \\(0\\); only the positive ones are asked for, which is \\(7\\) numbers.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COMPARE:r9-C",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Values Not Actually Compared — Gave the least number of right hops needed, \\(3\\), as the count; the beetle can make \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\) or \\(9\\) right hops, which is \\(7\\) numbers.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r9-D",
        "description": "Chose \\(9\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took every number of right hops from \\(1\\) to \\(9\\) as giving a positive place; with only \\(1\\) or \\(2\\) right hops the beetle is still left of \\(0\\), so only \\(3\\) to \\(9\\) right hops work and there are \\(7\\) numbers.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Casework, complement, overlap and extremal",
    "question": "A delivery van uses these one-way roads. One road will be shut for repairs, and the road shut is the one that leaves the fewest routes. How many routes from K to R can the van still use? Net: K-L, K-M, L-M, L-N, M-N, M-Q, N-P, P-Q, P-R, Q-R<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"13 1 276 179\" width=\"442\" height=\"286\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 4; one square is one unit; the axes are not numbered; point K is marked; point L is marked; point M is marked; point N is marked; point P is marked; point Q is marked; point R is marked; segment KL is drawn; segment KM is drawn; segment LM is drawn; segment LN is drawn; segment MN is drawn; segment MQ is drawn; segment NP is drawn; segment PQ is drawn; segment PR is drawn; segment QR is drawn; an arrow on each road shows the one direction it can be used.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 4; one square is one unit; the axes are not numbered; point K is marked; point L is marked; point M is marked; point N is marked; point P is marked; point Q is marked; point R is marked; segment KL is drawn; segment KM is drawn; segment LM is drawn; segment LN is drawn; segment MN is drawn; segment MQ is drawn; segment NP is drawn; segment PQ is drawn; segment PR is drawn; segment QR is drawn.</title>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,125.04 57.73,120.8 64.8,113.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"69.04,54.96 64.8,66.27 57.73,59.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"90\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"90,78.4 95,89.4 85,89.4\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"146\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"125.04,110.96 120.8,122.27 113.73,115.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"146\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"125.04,69.04 113.73,64.8 120.8,57.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"90\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"157.6,34 146.6,39 146.6,29\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"146\" y1=\"90\" x2=\"202\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"181.04,125.04 169.73,120.8 176.8,113.73\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"202\" y1=\"146\" x2=\"202\" y2=\"34\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"202,78.4 207,89.4 197,89.4\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"202\" y1=\"146\" x2=\"258\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"237.04,110.96 232.8,122.27 225.73,115.2\" fill=\"#1f2937\"/>\n<line class=\"segment\" x1=\"202\" y1=\"34\" x2=\"258\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<polygon class=\"road-arrow\" points=\"237.04,69.04 225.73,64.8 232.8,57.73\" fill=\"#1f2937\"/>\n<circle class=\"pt\" id=\"pt-K\" cx=\"34\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"25\" y=\"95\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">K</text>\n<circle class=\"pt\" id=\"pt-L\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">L</text>\n<circle class=\"pt\" id=\"pt-M\" cx=\"90\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">M</text>\n<circle class=\"pt\" id=\"pt-N\" cx=\"146\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"79\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">N</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"202\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"202\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"202\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"202\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"258\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"267\" y=\"95\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) routes",
        "correct": false,
        "feedback": "Chose \\(8\\) routes. Counted the routes with every road open; a shut road takes routes away, and the fewest that can be left is \\(2\\) routes.",
        "misconceptionId": "G7-PATHS:r10-A"
      },
      {
        "text": "\\(5\\) routes",
        "correct": false,
        "feedback": "Chose \\(5\\) routes. Shut the second road from the start, K-M, which leaves \\(5\\) routes; the road N-P lies on more routes than K-M does, so shutting it leaves only \\(2\\) routes.",
        "misconceptionId": "G7-PATHS:r10-B"
      },
      {
        "text": "\\(2\\) routes",
        "correct": true,
        "feedback": "Correct. There are \\(8\\) routes from K to R in all. The road N-P lies on \\(6\\) of them; only K-L-M-Q-R and K-M-Q-R avoid it. No other road lies on more than \\(5\\) routes, so shutting N-P leaves the fewest, \\(8 − 6 = 2\\) routes."
      },
      {
        "text": "\\(4\\) routes",
        "correct": false,
        "feedback": "Chose \\(4\\) routes. Shut the road M-N in the middle of the network, which leaves \\(4\\) routes; the road N-P lies on \\(6\\) of the \\(8\\) routes, so shutting it leaves \\(8 − 6 = 2\\) routes.",
        "misconceptionId": "G7-PATHS:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the road that leaves the fewest routes was found in a one-way network.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PATHS:r10-A",
        "description": "Chose \\(8\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the routes with every road open; a shut road takes routes away, and the fewest that can be left is \\(2\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-PATHS:r10-B",
        "description": "Chose \\(5\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Shut the second road from the start, K-M, which leaves \\(5\\) routes; the road N-P lies on more routes than K-M does, so shutting it leaves only \\(2\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
      },
      {
        "misconceptionId": "G7-PATHS:r10-D",
        "description": "Chose \\(4\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Shut the road M-N in the middle of the network, which leaves \\(4\\) routes; the road N-P lies on \\(6\\) of the \\(8\\) routes, so shutting it leaves \\(8 − 6 = 2\\) routes.",
        "remediation": "List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route."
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
  title: "Counting and Logic — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 35-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every counting and logic cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 35 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it. In this chapter a way is one different result that is counted once, and a question may ask how many ways, routes, lists or arrangements there are. An organised list writes the cases down in a fixed pattern so that none is missed or repeated. Each question says whether the choices are in order or not in order: in order means that the same objects in a different order are different cases, and not in order means that only which objects are chosen matters. A route follows the roads shown from one place to another, and every road is one-way and is used only in the direction shown. A statement is always true when it holds in every case, and a counterexample is one case that shows a statement is not always true. Information is shown in lines. A List line names the objects, such as List: red, blue, green. A Listed line shows cases already written down, separated by commas. A Choices line gives the stages of a task and the number of choices at each stage, such as Choices: shirt 3, cap 2. A Table line shows rows, each its name, a dash and its cells, separated by semicolons, and a blank ☐ stands for one missing value. A Venn line gives the four regions of two overlapping groups: only the first, both, only the second, and neither. A Net line gives one-way roads between places, each such as A-B 3, a road from A to B that is 3 long; when the question asks only about routes, a road may be written without its length, such as A-B. A Grid line gives a street grid, such as Grid: 3 by 2, with 3 blocks across and 2 blocks up; a corner is written (x, y), counting x blocks across and y blocks up from the bottom-left corner (0, 0), and a blocked street is named by its two corners. A Clues line gives numbered clues, and Step lines show a working one line at a time. Where a question shows a map or a cube, a value that the question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
