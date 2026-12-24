// Counting and Logic — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch13-counting-logic-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch13CountingLogicL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-13-counting-logic";
const CHAPTER_NAME = "Counting and Logic";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Systematic listing",
  "C2": "The rule of product",
  "C3": "Casework and complementary counting",
  "C4": "Two-set overlap",
  "C5": "Logical deduction",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "Ria, Sam and Tara form a quiz team. List every pair of them; Ria with Sam is the same pair as Sam with Ria. How many pairs are there?",
    "options": [
      {
        "text": "\\(6\\) pairs",
        "correct": false,
        "feedback": "Chose \\(6\\) pairs. Counted \\(3 × 2 = 6\\), which writes every pair in both orders, so Ria with Sam and Sam with Ria were counted separately. The two orders are one pair, so \\(6 ÷ 2 = 3\\) pairs.",
        "misconceptionId": "G6-ORDERMATTERS:w1-A"
      },
      {
        "text": "\\(2\\) pairs",
        "correct": false,
        "feedback": "Chose \\(2\\) pairs. Listed only the pairs that include Ria and stopped, so Sam with Tara was never written. Adding that pair gives \\(2 + 1 = 3\\) pairs.",
        "misconceptionId": "G6-INCOMPLETE:w1-B"
      },
      {
        "text": "\\(3\\) pairs",
        "correct": true,
        "feedback": "Correct. List Ria with Sam, Ria with Tara, then Sam with Tara, and no pair is written twice, so \\(3\\) pairs."
      },
      {
        "text": "\\(9\\) pairs",
        "correct": false,
        "feedback": "Chose \\(9\\) pairs. Multiplied \\(3 × 3 = 9\\), pairing each friend with all three friends including themselves. A friend cannot pair with themselves, so each has \\(2\\) partners, \\(3 × 2 = 6\\), and \\(6 ÷ 2 = 3\\) pairs.",
        "misconceptionId": "G6-PAIRS:w1-D"
      }
    ],
    "retryHint": "Write one friend's partners in a row, then do the next friend, skipping anyone already paired with them.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:w1-A",
        "description": "Chose \\(6\\) pairs",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted \\(3 × 2 = 6\\), which writes every pair in both orders, so Ria with Sam and Sam with Ria were counted separately.",
        "remediation": "The two orders are one pair, so \\(6 ÷ 2 = 3\\) pairs."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w1-B",
        "description": "Chose \\(2\\) pairs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Listed only the pairs that include Ria and stopped, so Sam with Tara was never written.",
        "remediation": "Adding that pair gives \\(2 + 1 = 3\\) pairs."
      },
      {
        "misconceptionId": "G6-PAIRS:w1-D",
        "description": "Chose \\(9\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied \\(3 × 3 = 9\\), pairing each friend with all three friends including themselves.",
        "remediation": "A friend cannot pair with themselves, so each has \\(2\\) partners, \\(3 × 2 = 6\\), and \\(6 ÷ 2 = 3\\) pairs."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Each pupil is counted once in the Venn display. How many pupils joined the band but not the choir? Venn: only choir \\(6\\), both \\(2\\), only band \\(5\\), neither \\(3\\)",
    "options": [
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Read the only-choir region instead of the only-band region, so it counts the pupils who joined the choir but not the band. The only-band region holds \\(5\\) pupils.",
        "misconceptionId": "G6-OVERLAP:w2-A"
      },
      {
        "text": "\\(5\\) pupils",
        "correct": true,
        "feedback": "Correct. The only-band region of the Venn display holds \\(5\\), so \\(5\\) pupils joined only the band."
      },
      {
        "text": "\\(7\\) pupils",
        "correct": false,
        "feedback": "Chose \\(7\\) pupils. Added \\(5 + 2 = 7\\), which puts the \\(2\\) pupils who joined both clubs into the count, but they also joined the choir, so they are not only in the band. Only the band region counts: \\(5\\) pupils.",
        "misconceptionId": "G6-OVERLAP:w2-C"
      },
      {
        "text": "\\(16\\) pupils",
        "correct": false,
        "feedback": "Chose \\(16\\) pupils. Added all four regions, \\(6 + 2 + 5 + 3 = 16\\), which is the whole group of pupils and not one region. The only-band region is \\(5\\) pupils.",
        "misconceptionId": "G6-OVERLAP:w2-D"
      }
    ],
    "retryHint": "Find the region marked only band and read its number, ignoring the other three regions.",
    "backward": "From Chapter 12 of this grade, reading one region of a Venn display.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:w2-A",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read the only-choir region instead of the only-band region, so it counts the pupils who joined the choir but not the band.",
        "remediation": "The only-band region holds \\(5\\) pupils."
      },
      {
        "misconceptionId": "G6-OVERLAP:w2-C",
        "description": "Chose \\(7\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(5 + 2 = 7\\), which puts the \\(2\\) pupils who joined both clubs into the count, but they also joined the choir, so they are not only in the band.",
        "remediation": "Only the band region counts: \\(5\\) pupils."
      },
      {
        "misconceptionId": "G6-OVERLAP:w2-D",
        "description": "Chose \\(16\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added all four regions, \\(6 + 2 + 5 + 3 = 16\\), which is the whole group of pupils and not one region.",
        "remediation": "The only-band region is \\(5\\) pupils."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "Rukmini has \\(3\\) shirts and \\(4\\) skirts. An outfit is one shirt with one skirt. How many different outfits can she make?",
    "options": [
      {
        "text": "\\(12\\) outfits",
        "correct": true,
        "feedback": "Correct. Each of the \\(3\\) shirts goes with all \\(4\\) skirts, so the outfits are \\(4 + 4 + 4 = 12\\) outfits."
      },
      {
        "text": "\\(7\\) outfits",
        "correct": false,
        "feedback": "Chose \\(7\\) outfits. Added the \\(3\\) shirts and the \\(4\\) skirts, \\(3 + 4 = 7\\), but each shirt can be worn with every skirt, so one shirt alone gives \\(4\\) outfits and three shirts give \\(4 + 4 + 4 = 12\\).",
        "misconceptionId": "G6-PRODRULE:w3-B"
      },
      {
        "text": "\\(4\\) outfits",
        "correct": false,
        "feedback": "Chose \\(4\\) outfits. Counted only the skirts, \\(4\\), and left the shirt choice out, but each of the \\(3\\) shirts has its own \\(4\\) outfits, so \\(4 + 4 + 4 = 12\\).",
        "misconceptionId": "G6-CASEWORK:w3-C"
      },
      {
        "text": "\\(16\\) outfits",
        "correct": false,
        "feedback": "Chose \\(16\\) outfits. Multiplied \\(4 × 4\\), using the number of skirts for the shirts as well, but there are only \\(3\\) shirts, so the outfits are \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Give each shirt a number and each skirt a letter, then write down each shirt with every skirt in turn.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:w3-B",
        "description": "Chose \\(7\\) outfits",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(3\\) shirts and the \\(4\\) skirts, \\(3 + 4 = 7\\), but each shirt can be worn with every skirt, so one shirt alone gives \\(4\\) outfits and three shirts give \\(4 + 4 + 4 = 12\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-CASEWORK:w3-C",
        "description": "Chose \\(4\\) outfits",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the skirts, \\(4\\), and left the shirt choice out, but each of the \\(3\\) shirts has its own \\(4\\) outfits, so \\(4 + 4 + 4 = 12\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w3-D",
        "description": "Chose \\(16\\) outfits",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4 × 4\\), using the number of skirts for the shirts as well, but there are only \\(3\\) shirts, so the outfits are \\(3 × 4 = 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Meena is taller than Nitin. Which statement must be true?",
    "options": [
      {
        "text": "Nitin is taller than Meena",
        "correct": false,
        "feedback": "Chose Nitin is taller than Meena. Reversed the comparison, reading \"Meena is taller than Nitin\" as if Nitin were the taller one. The sentence names Meena as taller, so Nitin is shorter.",
        "misconceptionId": "G6-CLUEREV:w4-A"
      },
      {
        "text": "Meena and Nitin are the same height",
        "correct": false,
        "feedback": "Chose Meena and Nitin are the same height. Assumed the two heights match, but the sentence says Meena is taller than Nitin. The heights differ, and Nitin is the shorter one.",
        "misconceptionId": "G6-OTHER:w4-B"
      },
      {
        "text": "Meena is the tallest person in the class",
        "correct": false,
        "feedback": "Chose Meena is the tallest person in the class. Added an extra assumption, because the sentence compares only Meena and Nitin and says nothing about anyone else. Only \"Nitin is shorter than Meena\" must hold.",
        "misconceptionId": "G6-MUSTMAY:w4-C"
      },
      {
        "text": "Nitin is shorter than Meena",
        "correct": true,
        "feedback": "Correct. The sentence puts Meena above Nitin in height, so Nitin is shorter than Meena."
      }
    ],
    "retryHint": "Picture the two friends standing side by side, then test each statement against the sentence one at a time.",
    "backward": "No Stage 7 objective covers deduction; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLUEREV:w4-A",
        "description": "Chose Nitin is taller than Meena",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Reversed the comparison, reading \"Meena is taller than Nitin\" as if Nitin were the taller one.",
        "remediation": "The sentence names Meena as taller, so Nitin is shorter."
      },
      {
        "misconceptionId": "G6-OTHER:w4-B",
        "description": "Chose Meena and Nitin are the same height",
        "rootCause": "Not Yet Grouped (Grade 6) — Assumed the two heights match, but the sentence says Meena is taller than Nitin.",
        "remediation": "The heights differ, and Nitin is the shorter one."
      },
      {
        "misconceptionId": "G6-MUSTMAY:w4-C",
        "description": "Chose Meena is the tallest person in the class",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Added an extra assumption, because the sentence compares only Meena and Nitin and says nothing about anyone else.",
        "remediation": "Only \"Nitin is shorter than Meena\" must hold."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A tiffin stall sells \\(3\\) kinds of dosa and \\(5\\) kinds of idli. A pupil buys exactly one item. How many choices does the pupil have?",
    "options": [
      {
        "text": "\\(15\\) choices",
        "correct": false,
        "feedback": "Chose \\(15\\) choices. Multiplied \\(3 × 5 = 15\\), as if the pupil bought a dosa and an idli together, but only one item is bought. The two kinds are separate groups: \\(3 + 5 = 8\\), so \\(8\\) choices.",
        "misconceptionId": "G6-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(8\\) choices",
        "correct": true,
        "feedback": "Correct. A dosa and an idli cannot both be bought, so the two groups do not overlap: \\(3 + 5 = 8\\), so \\(8\\) choices."
      },
      {
        "text": "\\(2\\) choices",
        "correct": false,
        "feedback": "Chose \\(2\\) choices. Subtracted \\(5 − 3 = 2\\) to compare the two groups, but the question asks how many items can be bought in all. Both groups count: \\(3 + 5 = 8\\), so \\(8\\) choices.",
        "misconceptionId": "G6-WRONGQ:w5-C"
      },
      {
        "text": "\\(5\\) choices",
        "correct": false,
        "feedback": "Chose \\(5\\) choices. Counted the idlis only and left out the dosas, so a whole group was missed. Count both groups: \\(3 + 5 = 8\\), so \\(8\\) choices.",
        "misconceptionId": "G6-CASEWORK:w5-D"
      }
    ],
    "retryHint": "Think of the dosas as one group and the idlis as another group, and ask whether any item is in both.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w5-A",
        "description": "Chose \\(15\\) choices",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3 × 5 = 15\\), as if the pupil bought a dosa and an idli together, but only one item is bought.",
        "remediation": "The two kinds are separate groups: \\(3 + 5 = 8\\), so \\(8\\) choices."
      },
      {
        "misconceptionId": "G6-WRONGQ:w5-C",
        "description": "Chose \\(2\\) choices",
        "rootCause": "Wrong Value Reported — Subtracted \\(5 − 3 = 2\\) to compare the two groups, but the question asks how many items can be bought in all.",
        "remediation": "Both groups count: \\(3 + 5 = 8\\), so \\(8\\) choices."
      },
      {
        "misconceptionId": "G6-CASEWORK:w5-D",
        "description": "Chose \\(5\\) choices",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted the idlis only and left out the dosas, so a whole group was missed.",
        "remediation": "Count both groups: \\(3 + 5 = 8\\), so \\(8\\) choices."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A spinner has \\(10\\) equal parts numbered \\(1\\) to \\(10\\). Each part is one possible pick. How many picks give a number bigger than \\(7\\)?",
    "options": [
      {
        "text": "\\(4\\) picks",
        "correct": false,
        "feedback": "Chose \\(4\\) picks. Counted the numbers from \\(7\\) to \\(10\\), which includes \\(7\\) itself, but \\(7\\) is not bigger than \\(7\\). The numbers bigger than \\(7\\) are \\(8\\), \\(9\\) and \\(10\\), so \\(3\\) picks.",
        "misconceptionId": "G6-COUNT:w6-A"
      },
      {
        "text": "\\(7\\) picks",
        "correct": false,
        "feedback": "Chose \\(7\\) picks. Counted the numbers up to \\(7\\) instead of the numbers above \\(7\\), so it used the wrong side of \\(7\\). Only \\(8\\), \\(9\\) and \\(10\\) are bigger than \\(7\\), so \\(3\\) picks.",
        "misconceptionId": "G6-COUNT:w6-B"
      },
      {
        "text": "\\(3\\) picks",
        "correct": true,
        "feedback": "Correct. The numbers bigger than \\(7\\) are \\(8\\), \\(9\\) and \\(10\\). That list has \\(3\\) numbers, so \\(3\\) picks."
      },
      {
        "text": "\\(2\\) picks",
        "correct": false,
        "feedback": "Chose \\(2\\) picks. Counted \\(9\\) and \\(10\\) only, starting after \\(8\\) as if \\(8\\) were not bigger than \\(7\\). Since \\(8\\) is bigger than \\(7\\), the picks are \\(8\\), \\(9\\) and \\(10\\), which is \\(3\\) picks.",
        "misconceptionId": "G6-COUNT:w6-D"
      }
    ],
    "retryHint": "Write the numbers from \\(1\\) to \\(10\\) in a row, mark the ones bigger than \\(7\\), then count the marks.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w6-A",
        "description": "Chose \\(4\\) picks",
        "rootCause": "Counting Off-By-One — Counted the numbers from \\(7\\) to \\(10\\), which includes \\(7\\) itself, but \\(7\\) is not bigger than \\(7\\).",
        "remediation": "The numbers bigger than \\(7\\) are \\(8\\), \\(9\\) and \\(10\\), so \\(3\\) picks."
      },
      {
        "misconceptionId": "G6-COUNT:w6-B",
        "description": "Chose \\(7\\) picks",
        "rootCause": "Counting Off-By-One — Counted the numbers up to \\(7\\) instead of the numbers above \\(7\\), so it used the wrong side of \\(7\\).",
        "remediation": "Only \\(8\\), \\(9\\) and \\(10\\) are bigger than \\(7\\), so \\(3\\) picks."
      },
      {
        "misconceptionId": "G6-COUNT:w6-D",
        "description": "Chose \\(2\\) picks",
        "rootCause": "Counting Off-By-One — Counted \\(9\\) and \\(10\\) only, starting after \\(8\\) as if \\(8\\) were not bigger than \\(7\\).",
        "remediation": "Since \\(8\\) is bigger than \\(7\\), the picks are \\(8\\), \\(9\\) and \\(10\\), which is \\(3\\) picks."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A bike lock has two dials, each showing \\(1\\), \\(2\\) or \\(3\\), and both may show the same digit. How many different outcomes are there?",
    "options": [
      {
        "text": "\\(3\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(3\\) outcomes. Listed \\(11\\), \\(12\\) and \\(13\\) and stopped once the pattern looked clear, without trying the first digits \\(2\\) and \\(3\\). Each first digit has \\(3\\) second digits, so \\(3 + 3 + 3 = 9\\) outcomes.",
        "misconceptionId": "G6-INCOMPLETE:w7-A"
      },
      {
        "text": "\\(6\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(6\\) outcomes. Left out the outcomes with a repeated digit (\\(11\\), \\(22\\) and \\(33\\)), although both dials may show the same digit. Adding them gives \\(6 + 3 = 9\\) outcomes.",
        "misconceptionId": "G6-REPEATRULE:w7-B"
      },
      {
        "text": "\\(8\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(8\\) outcomes. Stopped the list one outcome early and dropped the last one, \\(33\\). The full list ends \\(31\\), \\(32\\), \\(33\\), so \\(8 + 1 = 9\\) outcomes.",
        "misconceptionId": "G6-OTHER:w7-C"
      },
      {
        "text": "\\(9\\) outcomes",
        "correct": true,
        "feedback": "Correct. List \\(11\\), \\(12\\), \\(13\\), then \\(21\\), \\(22\\), \\(23\\), then \\(31\\), \\(32\\), \\(33\\). Each first digit gives \\(3\\) outcomes, and \\(3 + 3 + 3 = 9\\) outcomes."
      }
    ],
    "retryHint": "Fix the first digit, write every second digit that can go with it, then move to the next first digit.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w7-A",
        "description": "Chose \\(3\\) outcomes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Listed \\(11\\), \\(12\\) and \\(13\\) and stopped once the pattern looked clear, without trying the first digits \\(2\\) and \\(3\\).",
        "remediation": "Each first digit has \\(3\\) second digits, so \\(3 + 3 + 3 = 9\\) outcomes."
      },
      {
        "misconceptionId": "G6-REPEATRULE:w7-B",
        "description": "Chose \\(6\\) outcomes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Left out the outcomes with a repeated digit (\\(11\\), \\(22\\) and \\(33\\)), although both dials may show the same digit.",
        "remediation": "Adding them gives \\(6 + 3 = 9\\) outcomes."
      },
      {
        "misconceptionId": "G6-OTHER:w7-C",
        "description": "Chose \\(8\\) outcomes",
        "rootCause": "Not Yet Grouped (Grade 6) — Stopped the list one outcome early and dropped the last one, \\(33\\).",
        "remediation": "The full list ends \\(31\\), \\(32\\), \\(33\\), so \\(8 + 1 = 9\\) outcomes."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A class has \\(40\\) children and \\(17\\) of them cycle to school. How many children do not cycle to school?",
    "options": [
      {
        "text": "\\(23\\) children",
        "correct": true,
        "feedback": "Correct. The children who do not cycle are the rest of the class: \\(40 − 17 = 23\\), so \\(23\\) children."
      },
      {
        "text": "\\(17\\) children",
        "correct": false,
        "feedback": "Chose \\(17\\) children. Gave the number of cyclists as the answer, but those \\(17\\) are the children who do cycle. The children who do not cycle are \\(40 − 17 = 23\\).",
        "misconceptionId": "G6-COMPLEMENT:w8-B"
      },
      {
        "text": "\\(57\\) children",
        "correct": false,
        "feedback": "Chose \\(57\\) children. Added \\(40 + 17 = 57\\), which is more than the whole class, so it cannot be the children who do not cycle. Taking the cyclists away gives \\(40 − 17 = 23\\).",
        "misconceptionId": "G6-OTHER:w8-C"
      },
      {
        "text": "\\(33\\) children",
        "correct": false,
        "feedback": "Chose \\(33\\) children. Took away only the \\(7\\) in \\(17\\), \\(40 − 7 = 33\\), and forgot to take away the \\(10\\). The full subtraction is \\(40 − 17 = 23\\).",
        "misconceptionId": "G6-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Think of the whole class, take out the children who cycle to school, and see who is left.",
    "backward": "From Chapter 12 of this grade, the children outside one set are the whole group take away those inside it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPLEMENT:w8-B",
        "description": "Chose \\(17\\) children",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Gave the number of cyclists as the answer, but those \\(17\\) are the children who do cycle.",
        "remediation": "The children who do not cycle are \\(40 − 17 = 23\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w8-C",
        "description": "Chose \\(57\\) children",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(40 + 17 = 57\\), which is more than the whole class, so it cannot be the children who do not cycle.",
        "remediation": "Taking the cyclists away gives \\(40 − 17 = 23\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w8-D",
        "description": "Chose \\(33\\) children",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the \\(7\\) in \\(17\\), \\(40 − 7 = 33\\), and forgot to take away the \\(10\\).",
        "remediation": "The full subtraction is \\(40 − 17 = 23\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A luggage-tag code is two different letters in order, chosen from M, K and T. List every code in alphabetical order. How many different codes are there?",
    "options": [
      {
        "text": "\\(3\\) codes",
        "correct": false,
        "feedback": "Chose \\(3\\) codes. Listed each pair of letters once, in one order only, but the question says the order matters. KM and MK are different codes, so each of the \\(3\\) pairs gives \\(2\\) codes and \\(3 × 2 = 6\\) codes.",
        "misconceptionId": "G6-ORDERMATTERS:d1-A"
      },
      {
        "text": "\\(6\\) codes",
        "correct": true,
        "feedback": "Correct. In alphabetical order the codes are KM, KT, MK, MT, TK, TM. Each of the \\(3\\) first letters has \\(2\\) choices of second letter, so \\(6\\) codes."
      },
      {
        "text": "\\(9\\) codes",
        "correct": false,
        "feedback": "Chose \\(9\\) codes. Allowed a letter to repeat, so KK, MM and TT were counted, but the question says the two letters are different. Taking away those \\(3\\) leaves \\(9 − 3 = 6\\) codes.",
        "misconceptionId": "G6-REPEATRULE:d1-C"
      },
      {
        "text": "\\(5\\) codes",
        "correct": false,
        "feedback": "Chose \\(5\\) codes. Added the \\(3\\) choices for the first letter and the \\(2\\) choices for the second, \\(3 + 2 = 5\\), but every first letter can be followed by each of the \\(2\\) other letters. So \\(3 × 2 = 6\\) codes.",
        "misconceptionId": "G6-PRODRULE:d1-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:d1-A",
        "description": "Chose \\(3\\) codes",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Listed each pair of letters once, in one order only, but the question says the order matters.",
        "remediation": "KM and MK are different codes, so each of the \\(3\\) pairs gives \\(2\\) codes and \\(3 × 2 = 6\\) codes."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d1-C",
        "description": "Chose \\(9\\) codes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed a letter to repeat, so KK, MM and TT were counted, but the question says the two letters are different.",
        "remediation": "Taking away those \\(3\\) leaves \\(9 − 3 = 6\\) codes."
      },
      {
        "misconceptionId": "G6-PRODRULE:d1-D",
        "description": "Chose \\(5\\) codes",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(3\\) choices for the first letter and the \\(2\\) choices for the second, \\(3 + 2 = 5\\), but every first letter can be followed by each of the \\(2\\) other letters.",
        "remediation": "So \\(3 × 2 = 6\\) codes."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Each pupil entered the painting contest, the quiz contest, both or neither. How many pupils entered at least one of the two contests? Venn: only painting \\(7\\), both \\(4\\), only quiz \\(6\\), neither \\(5\\)",
    "options": [
      {
        "text": "\\(11\\) pupils",
        "correct": false,
        "feedback": "Chose \\(11\\) pupils. Added only the painting circle, \\(7 + 4 = 11\\), and left out the pupils who entered only the quiz. At least one contest needs all three regions: \\(7 + 4 + 6 = 17\\).",
        "misconceptionId": "G6-OVERLAP:d2-A"
      },
      {
        "text": "\\(22\\) pupils",
        "correct": false,
        "feedback": "Chose \\(22\\) pupils. Added the neither region as well, \\(7 + 4 + 6 + 5 = 22\\), but those \\(5\\) entered no contest at all. The pupils in at least one contest are \\(7 + 4 + 6 = 17\\).",
        "misconceptionId": "G6-OVERLAP:d2-B"
      },
      {
        "text": "\\(21\\) pupils",
        "correct": false,
        "feedback": "Chose \\(21\\) pupils. Added the two whole circles, \\(7 + 4 = 11\\) for painting and \\(6 + 4 = 10\\) for the quiz, \\(11 + 10 = 21\\), which counts the \\(4\\) pupils who entered both contests twice. Each region once gives \\(7 + 4 + 6 = 17\\).",
        "misconceptionId": "G6-OVERLAP:d2-C"
      },
      {
        "text": "\\(17\\) pupils",
        "correct": true,
        "feedback": "Correct. The pupils in at least one contest fill three regions: \\(7 + 4 + 6 = 17\\), so \\(17\\) pupils."
      }
    ],
    "backward": "From Chapter 12 of this grade, reading both, either and neither in a Venn display.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d2-A",
        "description": "Chose \\(11\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added only the painting circle, \\(7 + 4 = 11\\), and left out the pupils who entered only the quiz.",
        "remediation": "At least one contest needs all three regions: \\(7 + 4 + 6 = 17\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d2-B",
        "description": "Chose \\(22\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the neither region as well, \\(7 + 4 + 6 + 5 = 22\\), but those \\(5\\) entered no contest at all.",
        "remediation": "The pupils in at least one contest are \\(7 + 4 + 6 = 17\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d2-C",
        "description": "Chose \\(21\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two whole circles, \\(7 + 4 = 11\\) for painting and \\(6 + 4 = 10\\) for the quiz, \\(11 + 10 = 21\\), which counts the \\(4\\) pupils who entered both contests twice.",
        "remediation": "Each region once gives \\(7 + 4 + 6 = 17\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A canteen has \\(6\\) kinds of dosa and \\(3\\) chutneys. A plate is one dosa with one chutney. How many different plates are possible?",
    "options": [
      {
        "text": "\\(9\\) plates",
        "correct": false,
        "feedback": "Chose \\(9\\) plates. Added the \\(6\\) dosas and the \\(3\\) chutneys, \\(6 + 3 = 9\\), but every dosa can go with every chutney, so each of the \\(6\\) dosas gives \\(3\\) plates: \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-PRODRULE:d3-A"
      },
      {
        "text": "\\(36\\) plates",
        "correct": false,
        "feedback": "Chose \\(36\\) plates. Multiplied \\(6 × 6\\), using the number of dosas for the chutney choice as well, but there are only \\(3\\) chutneys, so the plates are \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(18\\) plates",
        "correct": true,
        "feedback": "Correct. Each of the \\(6\\) dosas goes with \\(3\\) chutneys, so \\(6 × 3 = 18\\) plates."
      },
      {
        "text": "\\(6\\) plates",
        "correct": false,
        "feedback": "Chose \\(6\\) plates. Counted only the dosa choice and left out the chutney, but every plate also has one of \\(3\\) chutneys, so \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-COUNT:d3-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:d3-A",
        "description": "Chose \\(9\\) plates",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(6\\) dosas and the \\(3\\) chutneys, \\(6 + 3 = 9\\), but every dosa can go with every chutney, so each of the \\(6\\) dosas gives \\(3\\) plates: \\(6 × 3 = 18\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-B",
        "description": "Chose \\(36\\) plates",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6 × 6\\), using the number of dosas for the chutney choice as well, but there are only \\(3\\) chutneys, so the plates are \\(6 × 3 = 18\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COUNT:d3-D",
        "description": "Chose \\(6\\) plates",
        "rootCause": "Counting Off-By-One — Counted only the dosa choice and left out the chutney, but every plate also has one of \\(3\\) chutneys, so \\(6 × 3 = 18\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Tara, Uma and Vik may or may not be in the quiz team. Which statement must be true? Clues: \\(1\\). Every quiz team member is in Class \\(6\\). \\(2\\). Tara is in the quiz team.",
    "options": [
      {
        "text": "Tara is in Class \\(6\\)",
        "correct": true,
        "feedback": "Correct. Clue \\(2\\) puts Tara in the quiz team and clue \\(1\\) puts every member in Class \\(6\\), so Tara is in Class \\(6\\)."
      },
      {
        "text": "Uma is in the quiz team",
        "correct": false,
        "feedback": "Chose Uma is in the quiz team. Took a statement that may be true for one that must be true, but the clues say nothing about Uma. She may or may not be a member.",
        "misconceptionId": "G6-MUSTMAY:d4-B"
      },
      {
        "text": "Every Class \\(6\\) pupil is in the quiz team",
        "correct": false,
        "feedback": "Chose Every Class \\(6\\) pupil is in the quiz team. Turned clue \\(1\\) round, reading \"every member is in Class \\(6\\)\" as \"every Class \\(6\\) pupil is a member\". Class \\(6\\) pupils outside the team fit the clues.",
        "misconceptionId": "G6-CLUEREV:d4-C"
      },
      {
        "text": "Tara is the only quiz team member",
        "correct": false,
        "feedback": "Chose Tara is the only quiz team member. Added the assumption that nobody else joined, but the clues do not rule out Uma or Vik being members too.",
        "misconceptionId": "G6-MUSTMAY:d4-D"
      }
    ],
    "backward": "No Stage 7 objective covers deduction; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MUSTMAY:d4-B",
        "description": "Chose Uma is in the quiz team",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Took a statement that may be true for one that must be true, but the clues say nothing about Uma.",
        "remediation": "She may or may not be a member."
      },
      {
        "misconceptionId": "G6-CLUEREV:d4-C",
        "description": "Chose Every Class \\(6\\) pupil is in the quiz team",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Turned clue \\(1\\) round, reading \"every member is in Class \\(6\\)\" as \"every Class \\(6\\) pupil is a member\".",
        "remediation": "Class \\(6\\) pupils outside the team fit the clues."
      },
      {
        "misconceptionId": "G6-MUSTMAY:d4-D",
        "description": "Chose Tara is the only quiz team member",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Added the assumption that nobody else joined, but the clues do not rule out Uma or Vik being members too.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "Five friends, Tej, Sana, Rohan, Pooja and Anil, choose a captain and a different vice-captain, in that order. The captain must be Tej or Sana. Count the ways.",
    "options": [
      {
        "text": "\\(4\\) ways",
        "correct": false,
        "feedback": "Chose \\(4\\) ways. Counted the vice-captain choices for Tej as captain only, so the case of Sana as captain was missed. Each captain leaves \\(4\\) choices: \\(4 + 4 = 8\\), so \\(8\\) ways.",
        "misconceptionId": "G6-CASEWORK:d5-A"
      },
      {
        "text": "\\(16\\) ways",
        "correct": false,
        "feedback": "Chose \\(16\\) ways. Multiplied \\(4 × 4 = 16\\), treating the two cases as stages that happen together, but the captain is Tej or Sana, never both. Add the cases: \\(4 + 4 = 8\\), so \\(8\\) ways.",
        "misconceptionId": "G6-CASEWORK:d5-B"
      },
      {
        "text": "\\(20\\) ways",
        "correct": false,
        "feedback": "Chose \\(20\\) ways. Multiplied \\(5 × 4 = 20\\), letting any of the five friends be captain, so the condition was ignored. Only Tej or Sana may be captain: \\(4 + 4 = 8\\), so \\(8\\) ways.",
        "misconceptionId": "G6-CONDITION:d5-C"
      },
      {
        "text": "\\(8\\) ways",
        "correct": true,
        "feedback": "Correct. Split by the captain. Tej as captain leaves \\(4\\) choices of vice-captain, Sana as captain leaves \\(4\\), and the cases do not overlap, so \\(4 + 4 = 8\\) ways."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:d5-A",
        "description": "Chose \\(4\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted the vice-captain choices for Tej as captain only, so the case of Sana as captain was missed.",
        "remediation": "Each captain leaves \\(4\\) choices: \\(4 + 4 = 8\\), so \\(8\\) ways."
      },
      {
        "misconceptionId": "G6-CASEWORK:d5-B",
        "description": "Chose \\(16\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied \\(4 × 4 = 16\\), treating the two cases as stages that happen together, but the captain is Tej or Sana, never both.",
        "remediation": "Add the cases: \\(4 + 4 = 8\\), so \\(8\\) ways."
      },
      {
        "misconceptionId": "G6-CONDITION:d5-C",
        "description": "Chose \\(20\\) ways",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(5 × 4 = 20\\), letting any of the five friends be captain, so the condition was ignored.",
        "remediation": "Only Tej or Sana may be captain: \\(4 + 4 = 8\\), so \\(8\\) ways."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A bag holds \\(4\\) red, \\(5\\) blue and \\(3\\) green beads. One bead is picked at random. What is the probability that it is red?",
    "options": [
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Divided the \\(4\\) red beads by the \\(8\\) beads that are not red, which compares red with the rest instead of with all the beads. All \\(12\\) beads are possible picks, so \\(4\\) out of \\(12\\) is \\(\\frac{1}{3}\\).",
        "misconceptionId": "G6-PROBTOTAL:d6-A"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": true,
        "feedback": "Correct. Red beads: \\(4\\). All beads: \\(4 + 5 + 3 = 12\\). The probability is \\(4\\) out of \\(12\\), and \\(\\frac{4}{12} = \\frac{1}{3}\\) in lowest terms."
      },
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\). Left the \\(3\\) green beads out of the total and counted only the red and blue beads, \\(4 + 5 = 9\\). Every bead can be picked, so the total is \\(4 + 5 + 3 = 12\\) and the probability is \\(\\frac{4}{12} = \\frac{1}{3}\\).",
        "misconceptionId": "G6-PROBTOTAL:d6-C"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Counted the beads that are not red, \\(5 + 3 = 8\\), as the favourable beads and used \\(8\\) out of \\(12\\). The favourable beads are the \\(4\\) red ones, so \\(\\frac{4}{12} = \\frac{1}{3}\\).",
        "misconceptionId": "G6-PROBTOTAL:d6-D"
      }
    ],
    "backward": "Chapter 12 of this grade found a probability by counting outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:d6-A",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Divided the \\(4\\) red beads by the \\(8\\) beads that are not red, which compares red with the rest instead of with all the beads.",
        "remediation": "All \\(12\\) beads are possible picks, so \\(4\\) out of \\(12\\) is \\(\\frac{1}{3}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d6-C",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Left the \\(3\\) green beads out of the total and counted only the red and blue beads, \\(4 + 5 = 9\\).",
        "remediation": "Every bead can be picked, so the total is \\(4 + 5 + 3 = 12\\) and the probability is \\(\\frac{4}{12} = \\frac{1}{3}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d6-D",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the beads that are not red, \\(5 + 3 = 8\\), as the favourable beads and used \\(8\\) out of \\(12\\).",
        "remediation": "The favourable beads are the \\(4\\) red ones, so \\(\\frac{4}{12} = \\frac{1}{3}\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "The list holds nine gate codes. How many of these codes are odd? List: \\(11\\), \\(18\\), \\(24\\), \\(35\\), \\(42\\), \\(57\\), \\(60\\), \\(73\\), \\(86\\)",
    "options": [
      {
        "text": "\\(4\\) codes",
        "correct": true,
        "feedback": "Correct. A number is odd when its units digit is odd, so \\(11\\), \\(35\\), \\(57\\) and \\(73\\) are the odd codes. That is \\(4\\) codes."
      },
      {
        "text": "\\(3\\) codes",
        "correct": false,
        "feedback": "Chose \\(3\\) codes. Left out \\(11\\) because both of its digits are the same, but a code is odd whenever its units digit is odd. So \\(11\\), \\(35\\), \\(57\\) and \\(73\\) all count, which is \\(4\\) codes.",
        "misconceptionId": "G6-OVERLAP:d7-B"
      },
      {
        "text": "\\(5\\) codes",
        "correct": false,
        "feedback": "Chose \\(5\\) codes. Looked at the tens digit instead of the units digit, so \\(11\\), \\(18\\), \\(35\\), \\(57\\) and \\(73\\) were counted. A number is odd by its units digit, and \\(18\\) ends in \\(8\\). The odd codes are \\(11\\), \\(35\\), \\(57\\) and \\(73\\), which is \\(4\\) codes.",
        "misconceptionId": "G6-COUNT:d7-C"
      },
      {
        "text": "\\(9\\) codes",
        "correct": false,
        "feedback": "Chose \\(9\\) codes. Counted every code in the list without checking whether each one is odd. Only the codes ending in \\(1\\), \\(3\\), \\(5\\), \\(7\\) or \\(9\\) are odd: \\(11\\), \\(35\\), \\(57\\) and \\(73\\), which is \\(4\\) codes.",
        "misconceptionId": "G6-COUNT:d7-D"
      }
    ],
    "backward": "Chapter 1 of this grade covers odd and even numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d7-B",
        "description": "Chose \\(3\\) codes",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Left out \\(11\\) because both of its digits are the same, but a code is odd whenever its units digit is odd.",
        "remediation": "So \\(11\\), \\(35\\), \\(57\\) and \\(73\\) all count, which is \\(4\\) codes."
      },
      {
        "misconceptionId": "G6-COUNT:d7-C",
        "description": "Chose \\(5\\) codes",
        "rootCause": "Counting Off-By-One — Looked at the tens digit instead of the units digit, so \\(11\\), \\(18\\), \\(35\\), \\(57\\) and \\(73\\) were counted.",
        "remediation": "A number is odd by its units digit, and \\(18\\) ends in \\(8\\). The odd codes are \\(11\\), \\(35\\), \\(57\\) and \\(73\\), which is \\(4\\) codes."
      },
      {
        "misconceptionId": "G6-COUNT:d7-D",
        "description": "Chose \\(9\\) codes",
        "rootCause": "Counting Off-By-One — Counted every code in the list without checking whether each one is odd.",
        "remediation": "Only the codes ending in \\(1\\), \\(3\\), \\(5\\), \\(7\\) or \\(9\\) are odd: \\(11\\), \\(35\\), \\(57\\) and \\(73\\), which is \\(4\\) codes."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "There are \\(27\\) players in all. Each player is in the relay squad, the jump squad, both or neither. How many players are in both squads? Venn: only relay \\(8\\), both ☐, only jump \\(9\\), neither \\(4\\)",
    "options": [
      {
        "text": "\\(4\\) players",
        "correct": false,
        "feedback": "Chose \\(4\\) players. Read the neither region, which is already printed, instead of finding the missing region. The ☐ is \\(27 − 8 − 9 − 4 = 6\\).",
        "misconceptionId": "G6-REPEATRULE:d8-A"
      },
      {
        "text": "\\(10\\) players",
        "correct": false,
        "feedback": "Chose \\(10\\) players. Took \\(27 − 8 − 9 = 10\\), which leaves the \\(4\\) players who are in neither squad inside the answer. Taking those away too gives \\(10 − 4 = 6\\).",
        "misconceptionId": "G6-OVERLAP:d8-B"
      },
      {
        "text": "\\(6\\) players",
        "correct": true,
        "feedback": "Correct. The three known regions hold \\(8 + 9 + 4 = 21\\) players, and \\(27 − 21 = 6\\), so \\(6\\) players are in both squads."
      },
      {
        "text": "\\(21\\) players",
        "correct": false,
        "feedback": "Chose \\(21\\) players. Added the three known regions, \\(8 + 9 + 4 = 21\\), and stopped there. Those \\(21\\) players are not in both squads, so \\(27 − 21 = 6\\) are.",
        "misconceptionId": "G6-OVERLAP:d8-D"
      }
    ],
    "backward": "From Chapter 7 of this grade, finding a missing part by balancing the two sides of an equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:d8-A",
        "description": "Chose \\(4\\) players",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Read the neither region, which is already printed, instead of finding the missing region.",
        "remediation": "The ☐ is \\(27 − 8 − 9 − 4 = 6\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d8-B",
        "description": "Chose \\(10\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took \\(27 − 8 − 9 = 10\\), which leaves the \\(4\\) players who are in neither squad inside the answer.",
        "remediation": "Taking those away too gives \\(10 − 4 = 6\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d8-D",
        "description": "Chose \\(21\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the three known regions, \\(8 + 9 + 4 = 21\\), and stopped there.",
        "remediation": "Those \\(21\\) players are not in both squads, so \\(27 − 21 = 6\\) are."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A uniform has one shirt, one skirt and one belt. There are \\(2\\) shirts, \\(4\\) skirts and \\(5\\) belts. How many different outfits are possible?",
    "options": [
      {
        "text": "\\(11\\) outfits",
        "correct": false,
        "feedback": "Chose \\(11\\) outfits. Added the three counts, \\(2 + 4 + 5 = 11\\), but each choice opens all the later ones, so the counts multiply: \\(2 × 4 × 5 = 40\\).",
        "misconceptionId": "G6-PRODRULE:d9-A"
      },
      {
        "text": "\\(8\\) outfits",
        "correct": false,
        "feedback": "Chose \\(8\\) outfits. Multiplied only the shirts and the skirts, \\(2 × 4 = 8\\), and stopped before the belts, but the belt choice multiplies in as well: \\(8 × 5 = 40\\).",
        "misconceptionId": "G6-INCOMPLETE:d9-B"
      },
      {
        "text": "\\(40\\) outfits",
        "correct": true,
        "feedback": "Correct. There are \\(2\\) choices of shirt, \\(4\\) of skirt and \\(5\\) of belt, so \\(2 × 4 × 5 = 40\\) outfits."
      },
      {
        "text": "\\(20\\) outfits",
        "correct": false,
        "feedback": "Chose \\(20\\) outfits. Multiplied the skirts and the belts, \\(4 × 5 = 20\\), and left out the \\(2\\) shirts, which multiply in too: \\(2 × 20 = 40\\).",
        "misconceptionId": "G6-PRODRULE:d9-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:d9-A",
        "description": "Chose \\(11\\) outfits",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the three counts, \\(2 + 4 + 5 = 11\\), but each choice opens all the later ones, so the counts multiply: \\(2 × 4 × 5 = 40\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d9-B",
        "description": "Chose \\(8\\) outfits",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the shirts and the skirts, \\(2 × 4 = 8\\), and stopped before the belts, but the belt choice multiplies in as well: \\(8 × 5 = 40\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PRODRULE:d9-D",
        "description": "Chose \\(20\\) outfits",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Multiplied the skirts and the belts, \\(4 × 5 = 20\\), and left out the \\(2\\) shirts, which multiply in too: \\(2 × 20 = 40\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Three runners finished a race with no ties. Which list shows the runners from first to last? Clues: \\(1\\). Pia finished before Neel. \\(2\\). Neel finished before Omi.",
    "options": [
      {
        "text": "Omi, Neel, Pia",
        "correct": false,
        "feedback": "Chose Omi, Neel, Pia. Read \"finished before\" as \"finished after\" in both clues and wrote the order backwards. Pia finished before Neel and Neel before Omi, so Pia was first.",
        "misconceptionId": "G6-OVERLAP:d10-A"
      },
      {
        "text": "Pia, Omi, Neel",
        "correct": false,
        "feedback": "Chose Pia, Omi, Neel. Turned clue \\(2\\) round and put Omi ahead of Neel, but clue \\(2\\) says Neel finished before Omi. Only clue \\(1\\) was followed.",
        "misconceptionId": "G6-CLUEREV:d10-B"
      },
      {
        "text": "Neel, Pia, Omi",
        "correct": false,
        "feedback": "Chose Neel, Pia, Omi. Turned clue \\(1\\) round and put Neel ahead of Pia, but clue \\(1\\) says Pia finished before Neel. Only clue \\(2\\) was followed.",
        "misconceptionId": "G6-CLUEREV:d10-C"
      },
      {
        "text": "Pia, Neel, Omi",
        "correct": true,
        "feedback": "Correct. Clue \\(1\\) puts Pia ahead of Neel and clue \\(2\\) puts Neel ahead of Omi, so the order is Pia, Neel, Omi."
      }
    ],
    "backward": "No Stage 7 objective covers ordering from clues; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d10-A",
        "description": "Chose Omi, Neel, Pia",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read \"finished before\" as \"finished after\" in both clues and wrote the order backwards.",
        "remediation": "Pia finished before Neel and Neel before Omi, so Pia was first."
      },
      {
        "misconceptionId": "G6-CLUEREV:d10-B",
        "description": "Chose Pia, Omi, Neel",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Turned clue \\(2\\) round and put Omi ahead of Neel, but clue \\(2\\) says Neel finished before Omi.",
        "remediation": "Only clue \\(1\\) was followed."
      },
      {
        "misconceptionId": "G6-CLUEREV:d10-C",
        "description": "Chose Neel, Pia, Omi",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Turned clue \\(1\\) round and put Neel ahead of Pia, but clue \\(1\\) says Pia finished before Neel.",
        "remediation": "Only clue \\(2\\) was followed."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A coach has \\(25\\) berths, and berths \\(1\\) to \\(6\\) are taken. A passenger picks one free berth. How many choices does the passenger have?",
    "options": [
      {
        "text": "\\(6\\) choices",
        "correct": false,
        "feedback": "Chose \\(6\\) choices. Gave the number of taken berths, which is the part to leave out, and did not take it from the \\(25\\) berths. The passenger needs the rest: \\(25 − 6 = 19\\), so \\(19\\) choices.",
        "misconceptionId": "G6-COMPLEMENT:d11-A"
      },
      {
        "text": "\\(19\\) choices",
        "correct": true,
        "feedback": "Correct. All the berths minus the taken berths: \\(25 − 6 = 19\\) choices."
      },
      {
        "text": "\\(13\\) choices",
        "correct": false,
        "feedback": "Chose \\(13\\) choices. Subtracted \\(25 − 6 − 6 = 13\\), taking the \\(6\\) taken berths away twice. Take them away once: \\(25 − 6 = 19\\), so \\(19\\) choices.",
        "misconceptionId": "G6-DOUBLE:d11-C"
      },
      {
        "text": "\\(20\\) choices",
        "correct": false,
        "feedback": "Chose \\(20\\) choices. Counted the berths from \\(6\\) to \\(25\\), \\(25 − 6 + 1 = 20\\), which starts at berth \\(6\\) and so counts a taken berth as free. Berths \\(1\\) to \\(6\\) are all taken: \\(25 − 6 = 19\\), so \\(19\\) choices.",
        "misconceptionId": "G6-COUNT:d11-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPLEMENT:d11-A",
        "description": "Chose \\(6\\) choices",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Gave the number of taken berths, which is the part to leave out, and did not take it from the \\(25\\) berths.",
        "remediation": "The passenger needs the rest: \\(25 − 6 = 19\\), so \\(19\\) choices."
      },
      {
        "misconceptionId": "G6-DOUBLE:d11-C",
        "description": "Chose \\(13\\) choices",
        "rootCause": "Number Counted Twice or Left Out — Subtracted \\(25 − 6 − 6 = 13\\), taking the \\(6\\) taken berths away twice.",
        "remediation": "Take them away once: \\(25 − 6 = 19\\), so \\(19\\) choices."
      },
      {
        "misconceptionId": "G6-COUNT:d11-D",
        "description": "Chose \\(20\\) choices",
        "rootCause": "Counting Off-By-One — Counted the berths from \\(6\\) to \\(25\\), \\(25 − 6 + 1 = 20\\), which starts at berth \\(6\\) and so counts a taken berth as free.",
        "remediation": "Berths \\(1\\) to \\(6\\) are all taken: \\(25 − 6 = 19\\), so \\(19\\) choices."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A snack order is one fruit, then one dip. Apple and banana each go with \\(3\\) dips; guava goes with \\(4\\). How many different orders are there?",
    "options": [
      {
        "text": "\\(10\\) orders",
        "correct": true,
        "feedback": "Correct. Split into two cases that do not overlap. Apple and banana: \\(2 × 3 = 6\\) orders. Guava: \\(1 × 4 = 4\\) orders. Together \\(6 + 4 = 10\\) orders."
      },
      {
        "text": "\\(12\\) orders",
        "correct": false,
        "feedback": "Chose \\(12\\) orders. Multiplied the \\(3\\) kinds of fruit by \\(4\\) dips, as if every fruit went with \\(4\\) dips, but apple and banana only go with \\(3\\). Apple and banana give \\(2 × 3 = 6\\) orders, guava gives \\(1 × 4 = 4\\) orders, and \\(6 + 4 = 10\\) orders.",
        "misconceptionId": "G6-INCOMPLETE:d12-B"
      },
      {
        "text": "\\(7\\) orders",
        "correct": false,
        "feedback": "Chose \\(7\\) orders. Added the two dip counts, \\(3 + 4 = 7\\), which ignores that two fruits each have \\(3\\) dips. Apple and banana give \\(2 × 3 = 6\\) orders, guava gives \\(4\\) orders, and \\(6 + 4 = 10\\) orders.",
        "misconceptionId": "G6-INCOMPLETE:d12-C"
      },
      {
        "text": "\\(6\\) orders",
        "correct": false,
        "feedback": "Chose \\(6\\) orders. Stopped after the apple and banana orders, \\(2 × 3 = 6\\), and left out the guava orders. Guava adds \\(1 × 4 = 4\\) orders, so \\(6 + 4 = 10\\) orders.",
        "misconceptionId": "G6-INCOMPLETE:d12-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d12-B",
        "description": "Chose \\(12\\) orders",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(3\\) kinds of fruit by \\(4\\) dips, as if every fruit went with \\(4\\) dips, but apple and banana only go with \\(3\\).",
        "remediation": "Apple and banana give \\(2 × 3 = 6\\) orders, guava gives \\(1 × 4 = 4\\) orders, and \\(6 + 4 = 10\\) orders."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-C",
        "description": "Chose \\(7\\) orders",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the two dip counts, \\(3 + 4 = 7\\), which ignores that two fruits each have \\(3\\) dips.",
        "remediation": "Apple and banana give \\(2 × 3 = 6\\) orders, guava gives \\(4\\) orders, and \\(6 + 4 = 10\\) orders."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-D",
        "description": "Chose \\(6\\) orders",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped after the apple and banana orders, \\(2 × 3 = 6\\), and left out the guava orders.",
        "remediation": "Guava adds \\(1 × 4 = 4\\) orders, so \\(6 + 4 = 10\\) orders."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A locker code is a two-digit number whose tens digit is exactly \\(2\\) more than its units digit. How many different codes are there?",
    "options": [
      {
        "text": "\\(15\\) codes",
        "correct": false,
        "feedback": "Chose \\(15\\) codes. Counted the codes where the units digit is \\(2\\) more as well, such as \\(13\\) and \\(24\\), but the question says the tens digit is the larger one. Those \\(7\\) extra codes are not allowed, so \\(15 − 7 = 8\\) codes.",
        "misconceptionId": "G6-COUNT:d13-A"
      },
      {
        "text": "\\(7\\) codes",
        "correct": false,
        "feedback": "Chose \\(7\\) codes. Left out \\(20\\) because its units digit is \\(0\\), but a units digit of \\(0\\) is allowed in a two-digit number. The codes are \\(20\\), \\(31\\), \\(42\\), \\(53\\), \\(64\\), \\(75\\), \\(86\\), \\(97\\), which is \\(8\\) codes.",
        "misconceptionId": "G6-REPEATRULE:d13-B"
      },
      {
        "text": "\\(9\\) codes",
        "correct": false,
        "feedback": "Chose \\(9\\) codes. Counted every tens digit from \\(1\\) to \\(9\\) once, without checking that the units digit stays at least \\(0\\). Tens digit \\(1\\) gives no code, so \\(9 − 1 = 8\\) codes.",
        "misconceptionId": "G6-ATLEAST:d13-C"
      },
      {
        "text": "\\(8\\) codes",
        "correct": true,
        "feedback": "Correct. Try each tens digit and subtract \\(2\\), so \\(2\\) gives \\(20\\), \\(3\\) gives \\(31\\), \\(4\\) gives \\(42\\), \\(5\\) gives \\(53\\), \\(6\\) gives \\(64\\), \\(7\\) gives \\(75\\), \\(8\\) gives \\(86\\), \\(9\\) gives \\(97\\). That is \\(8\\) codes."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d13-A",
        "description": "Chose \\(15\\) codes",
        "rootCause": "Counting Off-By-One — Counted the codes where the units digit is \\(2\\) more as well, such as \\(13\\) and \\(24\\), but the question says the tens digit is the larger one.",
        "remediation": "Those \\(7\\) extra codes are not allowed, so \\(15 − 7 = 8\\) codes."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d13-B",
        "description": "Chose \\(7\\) codes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Left out \\(20\\) because its units digit is \\(0\\), but a units digit of \\(0\\) is allowed in a two-digit number.",
        "remediation": "The codes are \\(20\\), \\(31\\), \\(42\\), \\(53\\), \\(64\\), \\(75\\), \\(86\\), \\(97\\), which is \\(8\\) codes."
      },
      {
        "misconceptionId": "G6-ATLEAST:d13-C",
        "description": "Chose \\(9\\) codes",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Counted every tens digit from \\(1\\) to \\(9\\) once, without checking that the units digit stays at least \\(0\\).",
        "remediation": "Tens digit \\(1\\) gives no code, so \\(9 − 1 = 8\\) codes."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "A stall served \\(36\\) visitors. Each visitor had tea, coffee, both or neither. How many visitors had neither? Venn: only tea \\(10\\), both \\(5\\), only coffee \\(8\\), neither ☐",
    "options": [
      {
        "text": "\\(23\\) visitors",
        "correct": false,
        "feedback": "Chose \\(23\\) visitors. Added the three known regions, \\(10 + 5 + 8 = 23\\), and stopped there. Those \\(23\\) visitors had a drink, so the neither region is \\(36 − 23 = 13\\).",
        "misconceptionId": "G6-OVERLAP:d14-A"
      },
      {
        "text": "\\(13\\) visitors",
        "correct": true,
        "feedback": "Correct. The visitors who had a drink are \\(10 + 5 + 8 = 23\\), and \\(36 − 23 = 13\\), so \\(13\\) visitors had neither."
      },
      {
        "text": "\\(18\\) visitors",
        "correct": false,
        "feedback": "Chose \\(18\\) visitors. Took \\(36 − 10 − 8 = 18\\), which leaves the \\(5\\) visitors who had both drinks inside the neither count. Taking them away too gives \\(18 − 5 = 13\\).",
        "misconceptionId": "G6-OVERLAP:d14-C"
      },
      {
        "text": "\\(5\\) visitors",
        "correct": false,
        "feedback": "Chose \\(5\\) visitors. Read the both region as the missing region, but both is already printed as \\(5\\) and the ☐ stands in the neither region. That region is \\(36 − 23 = 13\\).",
        "misconceptionId": "G6-REPEATRULE:d14-D"
      }
    ],
    "backward": "From Chapter 12 of this grade, reading both, either and neither in a Venn display.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d14-A",
        "description": "Chose \\(23\\) visitors",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the three known regions, \\(10 + 5 + 8 = 23\\), and stopped there.",
        "remediation": "Those \\(23\\) visitors had a drink, so the neither region is \\(36 − 23 = 13\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d14-C",
        "description": "Chose \\(18\\) visitors",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took \\(36 − 10 − 8 = 18\\), which leaves the \\(5\\) visitors who had both drinks inside the neither count.",
        "remediation": "Taking them away too gives \\(18 − 5 = 13\\)."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d14-D",
        "description": "Chose \\(5\\) visitors",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Read the both region as the missing region, but both is already printed as \\(5\\) and the ☐ stands in the neither region.",
        "remediation": "That region is \\(36 − 23 = 13\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "Meera has \\(3\\) saris and \\(4\\) blouses. An outfit is one sari with one blouse. Why is the number of different outfits \\(3 × 4\\) and not \\(3 + 4\\)?",
    "options": [
      {
        "text": "Each sari goes with all \\(4\\) blouses, so every sari gives \\(4\\) outfits",
        "correct": true,
        "feedback": "Correct. The first sari goes with \\(4\\) blouses, the second with \\(4\\) and the third with \\(4\\), so \\(4 + 4 + 4 = 12\\) outfits, which is \\(3 × 4\\)."
      },
      {
        "text": "A sari and a blouse are both chosen, so the two counts are added",
        "correct": false,
        "feedback": "Chose A sari and a blouse are both chosen, so the two counts are added. Added the \\(3\\) saris and the \\(4\\) blouses, \\(3 + 4 = 7\\), which counts each item once and never a sari with a blouse, so each sari gives \\(4\\) outfits and \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-PRODRULE:d15-B"
      },
      {
        "text": "Each sari is worn with only one blouse, so outfits match saris one to one",
        "correct": false,
        "feedback": "Chose Each sari is worn with only one blouse, so outfits match saris one to one. Matched each sari with a single blouse, which gives only \\(3\\) outfits, but a sari can be worn with any of the \\(4\\) blouses, so \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-INCOMPLETE:d15-C"
      },
      {
        "text": "The outfits are first counted as \\(3 + 4\\) and then doubled for the two items",
        "correct": false,
        "feedback": "Chose The outfits are first counted as \\(3 + 4\\) and then doubled for the two items. Doubled the sum, \\(3 + 4 = 7\\) and \\(7 × 2 = 14\\), but a sum of items never counts sari-and-blouse pairs, while \\(3 × 4 = 12\\) does.",
        "misconceptionId": "G6-PAIRS:d15-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:d15-B",
        "description": "Chose A sari and a blouse are both chosen, so the two counts are added",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(3\\) saris and the \\(4\\) blouses, \\(3 + 4 = 7\\), which counts each item once and never a sari with a blouse, so each sari gives \\(4\\) outfits and \\(3 × 4 = 12\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d15-C",
        "description": "Chose Each sari is worn with only one blouse, so outfits match saris one to one",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched each sari with a single blouse, which gives only \\(3\\) outfits, but a sari can be worn with any of the \\(4\\) blouses, so \\(3 × 4 = 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PAIRS:d15-D",
        "description": "Chose The outfits are first counted as \\(3 + 4\\) and then doubled for the two items",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Doubled the sum, \\(3 + 4 = 7\\) and \\(7 × 2 = 14\\), but a sum of items never counts sari-and-blouse pairs, while \\(3 × 4 = 12\\) does.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Mita, Nila and Oja each wear a different cap: red, blue or green. Which list gives each friend's cap? Clues: \\(1\\). Mita wears the red cap. \\(2\\). Oja does not wear the blue cap.",
    "options": [
      {
        "text": "Mita red, Nila green, Oja blue",
        "correct": false,
        "feedback": "Chose Mita red, Nila green, Oja blue. Gave Oja the blue cap, but clue \\(2\\) says Oja does not wear blue. With Mita in red, Oja must take green and Nila takes blue.",
        "misconceptionId": "G6-CLUEREV:d16-A"
      },
      {
        "text": "Mita green, Nila blue, Oja red",
        "correct": false,
        "feedback": "Chose Mita green, Nila blue, Oja red. Handed the red cap to Oja and so broke clue \\(1\\), which says Mita wears the red cap. Mita keeps red, so Oja cannot have it.",
        "misconceptionId": "G6-CLUEREV:d16-B"
      },
      {
        "text": "Mita red, Nila blue, Oja green",
        "correct": true,
        "feedback": "Correct. Mita has red. Oja is not blue, so Oja takes green and Nila is left with blue."
      },
      {
        "text": "Mita blue, Nila red, Oja green",
        "correct": false,
        "feedback": "Chose Mita blue, Nila red, Oja green. Read clue \\(1\\) as \"Mita does not wear red\" and dealt the red cap to Nila. Clue \\(2\\) holds here, but clue \\(1\\) says Mita wears the red cap.",
        "misconceptionId": "G6-CLUEREV:d16-D"
      }
    ],
    "backward": "No Stage 7 objective covers assigning from clues; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLUEREV:d16-A",
        "description": "Chose Mita red, Nila green, Oja blue",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Gave Oja the blue cap, but clue \\(2\\) says Oja does not wear blue.",
        "remediation": "With Mita in red, Oja must take green and Nila takes blue."
      },
      {
        "misconceptionId": "G6-CLUEREV:d16-B",
        "description": "Chose Mita green, Nila blue, Oja red",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Handed the red cap to Oja and so broke clue \\(1\\), which says Mita wears the red cap.",
        "remediation": "Mita keeps red, so Oja cannot have it."
      },
      {
        "misconceptionId": "G6-CLUEREV:d16-D",
        "description": "Chose Mita blue, Nila red, Oja green",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read clue \\(1\\) as \"Mita does not wear red\" and dealt the red cap to Nila.",
        "remediation": "Clue \\(2\\) holds here, but clue \\(1\\) says Mita wears the red cap."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "Using the digits \\(1\\), \\(2\\), \\(6\\) and \\(8\\), each at most once in a number, how many three-digit numbers start with \\(8\\)?",
    "options": [
      {
        "text": "\\(24\\) numbers",
        "correct": false,
        "feedback": "Chose \\(24\\) numbers. Multiplied \\(4 × 3 × 2 = 24\\), letting any of the four digits come first, so the start-with-\\(8\\) condition was ignored. The first digit is \\(8\\), so \\(3 × 2 = 6\\), so \\(6\\) numbers.",
        "misconceptionId": "G6-CONDITION:d17-A"
      },
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers. Counted the choices for the tens digit only and forgot the units digit. After the \\(8\\) there are \\(3\\) choices and then \\(2\\), so \\(3 × 2 = 6\\), so \\(6\\) numbers.",
        "misconceptionId": "G6-COUNT:d17-B"
      },
      {
        "text": "\\(5\\) numbers",
        "correct": false,
        "feedback": "Chose \\(5\\) numbers. Added the choices for the two remaining digits, \\(3 + 2 = 5\\), but each tens digit goes with every units digit left. Multiply: \\(3 × 2 = 6\\), so \\(6\\) numbers.",
        "misconceptionId": "G6-PRODRULE:d17-C"
      },
      {
        "text": "\\(6\\) numbers",
        "correct": true,
        "feedback": "Correct. The first digit is \\(8\\). The tens digit can be any of the \\(3\\) other digits and the units digit any of the \\(2\\) left, so \\(3 × 2 = 6\\) numbers."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONDITION:d17-A",
        "description": "Chose \\(24\\) numbers",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(4 × 3 × 2 = 24\\), letting any of the four digits come first, so the start-with-\\(8\\) condition was ignored.",
        "remediation": "The first digit is \\(8\\), so \\(3 × 2 = 6\\), so \\(6\\) numbers."
      },
      {
        "misconceptionId": "G6-COUNT:d17-B",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Counting Off-By-One — Counted the choices for the tens digit only and forgot the units digit.",
        "remediation": "After the \\(8\\) there are \\(3\\) choices and then \\(2\\), so \\(3 × 2 = 6\\), so \\(6\\) numbers."
      },
      {
        "misconceptionId": "G6-PRODRULE:d17-C",
        "description": "Chose \\(5\\) numbers",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the choices for the two remaining digits, \\(3 + 2 = 5\\), but each tens digit goes with every units digit left.",
        "remediation": "Multiply: \\(3 × 2 = 6\\), so \\(6\\) numbers."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "\\(12\\) bags: \\(8\\) hold a pen, \\(7\\) hold a ruler, and a bag may hold both or neither. What is the least possible number of bags holding both?",
    "options": [
      {
        "text": "\\(7\\) bags",
        "correct": false,
        "feedback": "Chose \\(7\\) bags. Took the smaller set, \\(7\\), as the overlap, but that is the greatest possible overlap, not the least. Adding \\(8 + 7 = 15\\) counts the bags with both twice, and \\(15 − 12 = 3\\) is the least that must be counted twice.",
        "misconceptionId": "G6-BOUNDS:d18-A"
      },
      {
        "text": "\\(1\\) bag",
        "correct": false,
        "feedback": "Chose \\(1\\) bag. Subtracted the two counts, \\(8 − 7 = 1\\), which only compares the pen bags with the ruler bags. Together they make \\(8 + 7 = 15\\) for \\(12\\) bags, so \\(15 − 12 = 3\\) bags must hold both.",
        "misconceptionId": "G6-COMPARE:d18-B"
      },
      {
        "text": "\\(3\\) bags",
        "correct": true,
        "feedback": "Correct. Put the pen bags and ruler bags together: \\(8 + 7 = 15\\). Only \\(12\\) bags exist, so at least \\(15 − 12 = 3\\) bags are counted twice, and they hold both."
      },
      {
        "text": "\\(4\\) bags",
        "correct": false,
        "feedback": "Chose \\(4\\) bags. Subtracted the pen bags from all the bags, \\(12 − 8 = 4\\), which is the number of bags with no pen, not the overlap. To keep the overlap as small as possible, those \\(4\\) bags hold rulers, so \\(7 − 4 = 3\\) ruler bags also hold a pen.",
        "misconceptionId": "G6-COMPLEMENT:d18-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:d18-A",
        "description": "Chose \\(7\\) bags",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the smaller set, \\(7\\), as the overlap, but that is the greatest possible overlap, not the least.",
        "remediation": "Adding \\(8 + 7 = 15\\) counts the bags with both twice, and \\(15 − 12 = 3\\) is the least that must be counted twice."
      },
      {
        "misconceptionId": "G6-COMPARE:d18-B",
        "description": "Chose \\(1\\) bag",
        "rootCause": "Values Not Actually Compared — Subtracted the two counts, \\(8 − 7 = 1\\), which only compares the pen bags with the ruler bags.",
        "remediation": "Together they make \\(8 + 7 = 15\\) for \\(12\\) bags, so \\(15 − 12 = 3\\) bags must hold both."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d18-D",
        "description": "Chose \\(4\\) bags",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Subtracted the pen bags from all the bags, \\(12 − 8 = 4\\), which is the number of bags with no pen, not the overlap.",
        "remediation": "To keep the overlap as small as possible, those \\(4\\) bags hold rulers, so \\(7 − 4 = 3\\) ruler bags also hold a pen."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "Five friends meet. Every friend shakes hands once with every other friend, and each handshake is counted once. How many handshakes are there?",
    "options": [
      {
        "text": "\\(20\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(20\\) handshakes. Multiplied \\(5 × 4 = 20\\), so each handshake was counted from both friends' sides, once for each person. Every handshake is shared by two friends, so \\(20 ÷ 2 = 10\\) handshakes.",
        "misconceptionId": "G6-ORDERMATTERS:d19-A"
      },
      {
        "text": "\\(10\\) handshakes",
        "correct": true,
        "feedback": "Correct. The first friend shakes \\(4\\) hands, the next friend \\(3\\) new ones, then \\(2\\), then \\(1\\), so \\(4 + 3 + 2 + 1 = 10\\) handshakes."
      },
      {
        "text": "\\(6\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(6\\) handshakes. Added \\(3 + 2 + 1 = 6\\), which starts the chain from \\(3\\) as if only four friends had met. The first of the five friends shakes \\(4\\) hands, so \\(4 + 3 + 2 + 1 = 10\\) handshakes.",
        "misconceptionId": "G6-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(15\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(15\\) handshakes. Added \\(5 + 4 + 3 + 2 + 1 = 15\\), starting the chain at \\(5\\) although the first friend shakes only \\(4\\) hands. The chain that works is \\(4 + 3 + 2 + 1 = 10\\) handshakes.",
        "misconceptionId": "G6-INCOMPLETE:d19-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:d19-A",
        "description": "Chose \\(20\\) handshakes",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Multiplied \\(5 × 4 = 20\\), so each handshake was counted from both friends' sides, once for each person.",
        "remediation": "Every handshake is shared by two friends, so \\(20 ÷ 2 = 10\\) handshakes."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-C",
        "description": "Chose \\(6\\) handshakes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(3 + 2 + 1 = 6\\), which starts the chain from \\(3\\) as if only four friends had met.",
        "remediation": "The first of the five friends shakes \\(4\\) hands, so \\(4 + 3 + 2 + 1 = 10\\) handshakes."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-D",
        "description": "Chose \\(15\\) handshakes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(5 + 4 + 3 + 2 + 1 = 15\\), starting the chain at \\(5\\) although the first friend shakes only \\(4\\) hands.",
        "remediation": "The chain that works is \\(4 + 3 + 2 + 1 = 10\\) handshakes."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "\\(12\\) pupils learn tabla in all, \\(9\\) learn flute in all, and \\(4\\) learn both. Why is \\(12 + 9 = 21\\) more than the pupils who learn at least one?",
    "options": [
      {
        "text": "The \\(4\\) who learn both are counted twice",
        "correct": true,
        "feedback": "Correct. The \\(4\\) pupils who learn both are inside the tabla \\(12\\) and inside the flute \\(9\\), so \\(12 + 9 = 21\\) counts them twice, and \\(21 − 4 = 17\\) of them learn at least one."
      },
      {
        "text": "The \\(4\\) who learn both should be taken off twice",
        "correct": false,
        "feedback": "Chose The \\(4\\) who learn both should be taken off twice. Took the \\(4\\) off two times, \\(21 − 4 − 4 = 13\\), but those \\(4\\) pupils are in \\(21\\) twice, so taking \\(4\\) off once removes the extra count: \\(21 − 4 = 17\\).",
        "misconceptionId": "G6-WRONGOP:d20-B"
      },
      {
        "text": "The pupils who learn neither are counted too",
        "correct": false,
        "feedback": "Chose The pupils who learn neither are counted too. Treated the pupils outside both instruments as part of \\(12 + 9\\), but a pupil who learns neither is in neither list, so none of them is in \\(21\\). The \\(4\\) who learn both are the ones counted twice.",
        "misconceptionId": "G6-COMPLEMENT:d20-C"
      },
      {
        "text": "The \\(4\\) who learn both are left out of \\(21\\)",
        "correct": false,
        "feedback": "Chose The \\(4\\) who learn both are left out of \\(21\\). Left the \\(4\\) out of the count, but a pupil who learns both instruments is in the tabla \\(12\\) and in the flute \\(9\\), so those \\(4\\) are in \\(21\\) twice.",
        "misconceptionId": "G6-OVERLAP:d20-D"
      }
    ],
    "backward": "From Chapter 12 of this grade, an overlap is counted in both sets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d20-B",
        "description": "Chose The \\(4\\) who learn both should be taken off twice",
        "rootCause": "Wrong Operation Substituted — Took the \\(4\\) off two times, \\(21 − 4 − 4 = 13\\), but those \\(4\\) pupils are in \\(21\\) twice, so taking \\(4\\) off once removes the extra count: \\(21 − 4 = 17\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d20-C",
        "description": "Chose The pupils who learn neither are counted too",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Treated the pupils outside both instruments as part of \\(12 + 9\\), but a pupil who learns neither is in neither list, so none of them is in \\(21\\).",
        "remediation": "The \\(4\\) who learn both are the ones counted twice."
      },
      {
        "misconceptionId": "G6-OVERLAP:d20-D",
        "description": "Chose The \\(4\\) who learn both are left out of \\(21\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Left the \\(4\\) out of the count, but a pupil who learns both instruments is in the tabla \\(12\\) and in the flute \\(9\\), so those \\(4\\) are in \\(21\\) twice.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "Four friends stand in a row for a photo. Two different orders count as different arrangements. How many arrangements are possible?",
    "options": [
      {
        "text": "\\(16\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(16\\) arrangements. Multiplied \\(4 × 4\\), letting every place pick from all \\(4\\) friends, but a friend who has a place cannot stand again, so the choices shrink: \\(4 × 3 × 2 × 1 = 24\\).",
        "misconceptionId": "G6-REPEATRULE:d21-A"
      },
      {
        "text": "\\(10\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(10\\) arrangements. Added the choices, \\(4 + 3 + 2 + 1 = 10\\), but each choice opens all the later ones, so they multiply: \\(4 × 3 × 2 × 1 = 24\\).",
        "misconceptionId": "G6-PRODRULE:d21-B"
      },
      {
        "text": "\\(24\\) arrangements",
        "correct": true,
        "feedback": "Correct. Any of \\(4\\) friends can take the first place, then \\(3\\), then \\(2\\), then \\(1\\), so \\(4 × 3 × 2 × 1 = 24\\) arrangements."
      },
      {
        "text": "\\(12\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(12\\) arrangements. Multiplied only two places, \\(4 × 3 = 12\\), and stopped, but the third and fourth places still have \\(2\\) and \\(1\\) choices: \\(12 × 2 × 1 = 24\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:d21-A",
        "description": "Chose \\(16\\) arrangements",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(4 × 4\\), letting every place pick from all \\(4\\) friends, but a friend who has a place cannot stand again, so the choices shrink: \\(4 × 3 × 2 × 1 = 24\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-PRODRULE:d21-B",
        "description": "Chose \\(10\\) arrangements",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the choices, \\(4 + 3 + 2 + 1 = 10\\), but each choice opens all the later ones, so they multiply: \\(4 × 3 × 2 × 1 = 24\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d21-D",
        "description": "Chose \\(12\\) arrangements",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only two places, \\(4 × 3 = 12\\), and stopped, but the third and fourth places still have \\(2\\) and \\(1\\) choices: \\(12 × 2 × 1 = 24\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "At least \\(3\\) of the \\(5\\) marbles in a bag are red. Which statement must be true?",
    "options": [
      {
        "text": "Exactly \\(2\\) marbles are not red",
        "correct": false,
        "feedback": "Chose Exactly \\(2\\) marbles are not red. Read \"at least \\(3\\) red\" as \"exactly \\(3\\) red\", so \\(5 − 3 = 2\\) marbles are not red. A bag with \\(4\\) or \\(5\\) red marbles also fits the facts, and then fewer than \\(2\\) marbles are not red.",
        "misconceptionId": "G6-ATLEAST:d22-A"
      },
      {
        "text": "At most \\(3\\) marbles are red",
        "correct": false,
        "feedback": "Chose At most \\(3\\) marbles are red. Read \"at least \\(3\\)\" as \"at most \\(3\\)\", flipping the direction. A bag with \\(5\\) red marbles fits the facts, and then at most \\(3\\) is false.",
        "misconceptionId": "G6-ATLEAST:d22-B"
      },
      {
        "text": "At least \\(4\\) marbles are red",
        "correct": false,
        "feedback": "Chose At least \\(4\\) marbles are red. Took a statement that may be true for one that must be true. A bag with exactly \\(3\\) red marbles fits the facts, and then at least \\(4\\) is false.",
        "misconceptionId": "G6-MUSTMAY:d22-C"
      },
      {
        "text": "At most \\(2\\) marbles are not red",
        "correct": true,
        "feedback": "Correct. At least \\(3\\) red leaves \\(5 − 3 = 2\\), so at most \\(2\\) marbles are not red."
      }
    ],
    "backward": "No Stage 7 objective covers at least and at most; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ATLEAST:d22-A",
        "description": "Chose Exactly \\(2\\) marbles are not red",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read \"at least \\(3\\) red\" as \"exactly \\(3\\) red\", so \\(5 − 3 = 2\\) marbles are not red.",
        "remediation": "A bag with \\(4\\) or \\(5\\) red marbles also fits the facts, and then fewer than \\(2\\) marbles are not red."
      },
      {
        "misconceptionId": "G6-ATLEAST:d22-B",
        "description": "Chose At most \\(3\\) marbles are red",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read \"at least \\(3\\)\" as \"at most \\(3\\)\", flipping the direction.",
        "remediation": "A bag with \\(5\\) red marbles fits the facts, and then at most \\(3\\) is false."
      },
      {
        "misconceptionId": "G6-MUSTMAY:d22-C",
        "description": "Chose At least \\(4\\) marbles are red",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Took a statement that may be true for one that must be true.",
        "remediation": "A bag with exactly \\(3\\) red marbles fits the facts, and then at least \\(4\\) is false."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "How many two-digit numbers do not end in \\(0\\)? Use whichever method is quicker, cases or complement.",
    "options": [
      {
        "text": "\\(81\\) numbers",
        "correct": true,
        "feedback": "Correct. Cases by units digit would need nine cases, but the complement needs one: \\(90\\) two-digit numbers, \\(9\\) of them end in \\(0\\), so \\(90 − 9 = 81\\) numbers."
      },
      {
        "text": "\\(72\\) numbers",
        "correct": false,
        "feedback": "Chose \\(72\\) numbers. Worked by cases on the units digit but stopped at \\(8\\) cases of \\(9\\) numbers, \\(8 × 9 = 72\\), so the case of units digit \\(9\\) was missed. One subtraction is quicker: \\(90 − 9 = 81\\), so \\(81\\) numbers.",
        "misconceptionId": "G6-CASEWORK:d23-B"
      },
      {
        "text": "\\(9\\) numbers",
        "correct": false,
        "feedback": "Chose \\(9\\) numbers. Counted the numbers that end in \\(0\\) (\\(10\\), \\(20\\), \\(30\\), \\(40\\), \\(50\\), \\(60\\), \\(70\\), \\(80\\), \\(90\\)), which is the part to leave out, and did not take it from the \\(90\\) two-digit numbers. \\(90 − 9 = 81\\), so \\(81\\) numbers.",
        "misconceptionId": "G6-COMPLEMENT:d23-C"
      },
      {
        "text": "\\(90\\) numbers",
        "correct": false,
        "feedback": "Chose \\(90\\) numbers. Counted all the two-digit numbers and did not take away the \\(9\\) that end in \\(0\\). They are inside the \\(90\\), so \\(90 − 9 = 81\\), so \\(81\\) numbers.",
        "misconceptionId": "G6-COMPLEMENT:d23-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:d23-B",
        "description": "Chose \\(72\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Worked by cases on the units digit but stopped at \\(8\\) cases of \\(9\\) numbers, \\(8 × 9 = 72\\), so the case of units digit \\(9\\) was missed.",
        "remediation": "One subtraction is quicker: \\(90 − 9 = 81\\), so \\(81\\) numbers."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d23-C",
        "description": "Chose \\(9\\) numbers",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the numbers that end in \\(0\\) (\\(10\\), \\(20\\), \\(30\\), \\(40\\), \\(50\\), \\(60\\), \\(70\\), \\(80\\), \\(90\\)), which is the part to leave out, and did not take it from the \\(90\\) two-digit numbers.",
        "remediation": "\\(90 − 9 = 81\\), so \\(81\\) numbers."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d23-D",
        "description": "Chose \\(90\\) numbers",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted all the two-digit numbers and did not take away the \\(9\\) that end in \\(0\\).",
        "remediation": "They are inside the \\(90\\), so \\(90 − 9 = 81\\), so \\(81\\) numbers."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Kavya, Dhruv, Hari, Indu and Jaya fill three roles (captain, scorer, umpire), one role each. How many different orders (captain, scorer, umpire) fit both clues? Clues: \\(1\\). Kavya is the captain. \\(2\\). Dhruv is not the scorer.",
    "options": [
      {
        "text": "\\(60\\) orders",
        "correct": false,
        "feedback": "Chose \\(60\\) orders. Multiplied \\(5 × 4 × 3 = 60\\) for the three roles with no clue used, so Kavya was not fixed as captain. Kavya is the captain, which leaves \\(3 × 3 = 9\\) orders.",
        "misconceptionId": "G6-CONDITION:d24-A"
      },
      {
        "text": "\\(9\\) orders",
        "correct": true,
        "feedback": "Correct. Clue \\(1\\) fixes the captain: Kavya, \\(1\\) choice. Clue \\(2\\) leaves \\(3\\) scorers, Hari, Indu or Jaya. The umpire is any of the \\(3\\) pupils left, including Dhruv. So \\(1 × 3 × 3 = 9\\) orders."
      },
      {
        "text": "\\(12\\) orders",
        "correct": false,
        "feedback": "Chose \\(12\\) orders. Used clue \\(1\\) alone: the scorer from the \\(4\\) other pupils and the umpire from the remaining \\(3\\), so \\(4 × 3 = 12\\), and ignored that Dhruv cannot score. Remove Dhruv from the scorer choices: \\(3 × 3 = 9\\) orders.",
        "misconceptionId": "G6-CONDITION:d24-C"
      },
      {
        "text": "\\(6\\) orders",
        "correct": false,
        "feedback": "Chose \\(6\\) orders. Treated \"Dhruv is not the scorer\" as \"Dhruv has no role\", so only Hari, Indu and Jaya fill the roles: \\(3 × 2 = 6\\). Dhruv can still be the umpire, so the umpire has \\(3\\) choices and \\(3 × 3 = 9\\) orders.",
        "misconceptionId": "G6-INCOMPLETE:d24-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONDITION:d24-A",
        "description": "Chose \\(60\\) orders",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(5 × 4 × 3 = 60\\) for the three roles with no clue used, so Kavya was not fixed as captain.",
        "remediation": "Kavya is the captain, which leaves \\(3 × 3 = 9\\) orders."
      },
      {
        "misconceptionId": "G6-CONDITION:d24-C",
        "description": "Chose \\(12\\) orders",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Used clue \\(1\\) alone: the scorer from the \\(4\\) other pupils and the umpire from the remaining \\(3\\), so \\(4 × 3 = 12\\), and ignored that Dhruv cannot score.",
        "remediation": "Remove Dhruv from the scorer choices: \\(3 × 3 = 9\\) orders."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d24-D",
        "description": "Chose \\(6\\) orders",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated \"Dhruv is not the scorer\" as \"Dhruv has no role\", so only Hari, Indu and Jaya fill the roles: \\(3 × 2 = 6\\).",
        "remediation": "Dhruv can still be the umpire, so the umpire has \\(3\\) choices and \\(3 × 3 = 9\\) orders."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "Two different players from the list will play together as a doubles partnership, and the order of the two does not matter. How many different pairs are possible? List: Zoya, Kabir, Lakshmi, Yash, Anika, Harini",
    "options": [
      {
        "text": "\\(30\\) pairs",
        "correct": false,
        "feedback": "Chose \\(30\\) pairs. Multiplied \\(6 × 5 = 30\\), which counts Zoya with Kabir and Kabir with Zoya as two pairs. The order does not matter, so each pair was counted twice and \\(30 ÷ 2 = 15\\) pairs.",
        "misconceptionId": "G6-ORDERMATTERS:r1-A"
      },
      {
        "text": "\\(5\\) pairs",
        "correct": false,
        "feedback": "Chose \\(5\\) pairs. Paired each name only with the name next to it in the list, Zoya with Kabir, Kabir with Lakshmi and so on. Any two names can be partners, so Zoya alone has \\(5\\) partners and \\(5 + 4 + 3 + 2 + 1 = 15\\) pairs.",
        "misconceptionId": "G6-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(21\\) pairs",
        "correct": false,
        "feedback": "Chose \\(21\\) pairs. Added \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\), starting at \\(6\\) as if Zoya could partner herself. She has only \\(5\\) partners, so the sum starts at \\(5\\), giving \\(5 + 4 + 3 + 2 + 1 = 15\\) pairs.",
        "misconceptionId": "G6-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(15\\) pairs",
        "correct": true,
        "feedback": "Correct. Zoya pairs with \\(5\\) others, Kabir with \\(4\\) new ones, then \\(3\\), \\(2\\) and \\(1\\), so \\(5 + 4 + 3 + 2 + 1 = 15\\) pairs."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting handshakes among friends.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:r1-A",
        "description": "Chose \\(30\\) pairs",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Multiplied \\(6 × 5 = 30\\), which counts Zoya with Kabir and Kabir with Zoya as two pairs.",
        "remediation": "The order does not matter, so each pair was counted twice and \\(30 ÷ 2 = 15\\) pairs."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r1-B",
        "description": "Chose \\(5\\) pairs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paired each name only with the name next to it in the list, Zoya with Kabir, Kabir with Lakshmi and so on.",
        "remediation": "Any two names can be partners, so Zoya alone has \\(5\\) partners and \\(5 + 4 + 3 + 2 + 1 = 15\\) pairs."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r1-C",
        "description": "Chose \\(21\\) pairs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\), starting at \\(6\\) as if Zoya could partner herself.",
        "remediation": "She has only \\(5\\) partners, so the sum starts at \\(5\\), giving \\(5 + 4 + 3 + 2 + 1 = 15\\) pairs."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Each visitor is in one cell. The stall adds \\(15\\) book buyers and \\(11\\) pen buyers. Why is \\(15 + 11\\) more than the visitors who bought at least one item? Table: Book — pen \\(6\\), no pen \\(9\\); No book — pen \\(5\\), no pen \\(4\\)",
    "options": [
      {
        "text": "Only the \\(9\\) who bought just a book are counted twice",
        "correct": false,
        "feedback": "Chose Only the \\(9\\) who bought just a book are counted twice. Took the just-a-book cell as the group counted twice, but those \\(9\\) are inside the book total only. The visitors inside both totals are the \\(6\\) who also bought a pen.",
        "misconceptionId": "G6-ORDERMATTERS:r2-A"
      },
      {
        "text": "The \\(6\\) who bought both are in both totals",
        "correct": true,
        "feedback": "Correct. The \\(6\\) visitors who bought both a book and a pen are inside the book total \\(15\\) and inside the pen total \\(11\\), so \\(15 + 11 = 26\\) counts them twice, and \\(26 − 6 = 20\\) bought at least one."
      },
      {
        "text": "The \\(20\\) who bought at least one are counted twice",
        "correct": false,
        "feedback": "Chose The \\(20\\) who bought at least one are counted twice. Took the whole group of buyers as the ones counted twice, but \\(9\\) of them are in the book total only and \\(5\\) in the pen total only. Only the \\(6\\) who bought both are in both totals, and \\(15 + 11 − 6 = 20\\).",
        "misconceptionId": "G6-ORDERMATTERS:r2-C"
      },
      {
        "text": "The \\(4\\) who bought neither are in both totals",
        "correct": false,
        "feedback": "Chose The \\(4\\) who bought neither are in both totals. Treated the \\(4\\) visitors who bought neither item as part of \\(15\\) and \\(11\\), but a visitor who bought neither is in neither total. The \\(6\\) who bought both are in both.",
        "misconceptionId": "G6-OVERLAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for correcting a double count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:r2-A",
        "description": "Chose Only the \\(9\\) who bought just a book are counted twice",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Took the just-a-book cell as the group counted twice, but those \\(9\\) are inside the book total only.",
        "remediation": "The visitors inside both totals are the \\(6\\) who also bought a pen."
      },
      {
        "misconceptionId": "G6-ORDERMATTERS:r2-C",
        "description": "Chose The \\(20\\) who bought at least one are counted twice",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Took the whole group of buyers as the ones counted twice, but \\(9\\) of them are in the book total only and \\(5\\) in the pen total only.",
        "remediation": "Only the \\(6\\) who bought both are in both totals, and \\(15 + 11 − 6 = 20\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:r2-D",
        "description": "Chose The \\(4\\) who bought neither are in both totals",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Treated the \\(4\\) visitors who bought neither item as part of \\(15\\) and \\(11\\), but a visitor who bought neither is in neither total.",
        "remediation": "The \\(6\\) who bought both are in both."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A ticket is one of \\(5\\) trains to Pune and one of \\(4\\) trains back. Why are the different tickets counted by multiplying \\(5\\) and \\(4\\), not adding?",
    "options": [
      {
        "text": "Each of the \\(5\\) trains out can go with any of the \\(4\\) trains back, so each gives \\(4\\) tickets",
        "correct": true,
        "feedback": "Correct. Train \\(1\\) out pairs with \\(4\\) trains back, train \\(2\\) with \\(4\\), and so on for all \\(5\\) trains out, so \\(4 + 4 + 4 + 4 + 4 = 20\\) tickets, which is \\(5 × 4\\)."
      },
      {
        "text": "Out and back can be picked in either order, so each ticket is counted twice and \\(5 × 4\\) is halved",
        "correct": false,
        "feedback": "Chose Out and back can be picked in either order, so each ticket is counted twice and \\(5 × 4\\) is halved. Halved the product, \\(5 × 4 = 20\\) and \\(20 ÷ 2 = 10\\), as if a train out and a train back could swap places, but they are two different journeys, so all \\(20\\) tickets count.",
        "misconceptionId": "G6-ORDERMATTERS:r3-B"
      },
      {
        "text": "Both journeys are chosen from the same \\(5\\) trains, so the tickets are \\(5 × 5\\)",
        "correct": false,
        "feedback": "Chose Both journeys are chosen from the same \\(5\\) trains, so the tickets are \\(5 × 5\\). Multiplied \\(5 × 5 = 25\\), using the trains out for the way back too, but the way back has only \\(4\\) trains, so the tickets are \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-WORKBACK:r3-C"
      },
      {
        "text": "The trains out and the trains back are separate groups, so their numbers are added",
        "correct": false,
        "feedback": "Chose The trains out and the trains back are separate groups, so their numbers are added. Added the two groups, \\(5 + 4 = 9\\), which counts single trains and never a train out together with a train back; every pair counts, so \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-PRODRULE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for explaining why two counts multiply.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:r3-B",
        "description": "Chose Out and back can be picked in either order, so each ticket is counted twice and \\(5 × 4\\) is halved",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Halved the product, \\(5 × 4 = 20\\) and \\(20 ÷ 2 = 10\\), as if a train out and a train back could swap places, but they are two different journeys, so all \\(20\\) tickets count.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G6-WORKBACK:r3-C",
        "description": "Chose Both journeys are chosen from the same \\(5\\) trains, so the tickets are \\(5 × 5\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Multiplied \\(5 × 5 = 25\\), using the trains out for the way back too, but the way back has only \\(4\\) trains, so the tickets are \\(5 × 4 = 20\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G6-PRODRULE:r3-D",
        "description": "Chose The trains out and the trains back are separate groups, so their numbers are added",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the two groups, \\(5 + 4 = 9\\), which counts single trains and never a train out together with a train back; every pair counts, so \\(5 × 4 = 20\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "A hall has \\(6\\) lamps and at most \\(2\\) of them are off. Which statement must be true?",
    "options": [
      {
        "text": "At most \\(2\\) lamps are on",
        "correct": false,
        "feedback": "Chose At most \\(2\\) lamps are on. Used the limit of \\(2\\) for the lamps that are on, but the limit is on the lamps that are off. The other \\(6 − 2 = 4\\) lamps or more must be on.",
        "misconceptionId": "G6-ATLEAST:r4-A"
      },
      {
        "text": "At most \\(4\\) lamps are on",
        "correct": false,
        "feedback": "Chose At most \\(4\\) lamps are on. Found \\(6 − 2 = 4\\) and kept the words \"at most\" when turning to the lamps that are on. Fewer lamps off means more lamps on, so the limit becomes at least \\(4\\).",
        "misconceptionId": "G6-ATLEAST:r4-B"
      },
      {
        "text": "At least \\(4\\) lamps are on",
        "correct": true,
        "feedback": "Correct. At most \\(2\\) lamps off leaves \\(6 − 2 = 4\\), so at least \\(4\\) lamps are on."
      },
      {
        "text": "Exactly \\(4\\) lamps are on",
        "correct": false,
        "feedback": "Chose Exactly \\(4\\) lamps are on. Read \"at most \\(2\\) off\" as \"exactly \\(2\\) off\", fixing the lamps on at \\(6 − 2 = 4\\). With \\(1\\) lamp off or none, more than \\(4\\) lamps are on.",
        "misconceptionId": "G6-ATLEAST:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading at least, exactly and at most precisely.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ATLEAST:r4-A",
        "description": "Chose At most \\(2\\) lamps are on",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Used the limit of \\(2\\) for the lamps that are on, but the limit is on the lamps that are off.",
        "remediation": "The other \\(6 − 2 = 4\\) lamps or more must be on."
      },
      {
        "misconceptionId": "G6-ATLEAST:r4-B",
        "description": "Chose At most \\(4\\) lamps are on",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Found \\(6 − 2 = 4\\) and kept the words \"at most\" when turning to the lamps that are on.",
        "remediation": "Fewer lamps off means more lamps on, so the limit becomes at least \\(4\\)."
      },
      {
        "misconceptionId": "G6-ATLEAST:r4-D",
        "description": "Chose Exactly \\(4\\) lamps are on",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read \"at most \\(2\\) off\" as \"exactly \\(2\\) off\", fixing the lamps on at \\(6 − 2 = 4\\).",
        "remediation": "With \\(1\\) lamp off or none, more than \\(4\\) lamps are on."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "Hostel rooms are numbered \\(1\\) to \\(60\\). A pupil may use any room whose number does not end in \\(0\\). How many choices are there? Use the quicker method.",
    "options": [
      {
        "text": "\\(48\\) choices",
        "correct": false,
        "feedback": "Chose \\(48\\) choices. Took away the multiples of \\(5\\), \\(60 ÷ 5 = 12\\), instead of only the numbers ending in \\(0\\), \\(60 ÷ 10 = 6\\), so \\(60 − 12 = 48\\). Only the numbers ending in \\(0\\) go: \\(60 − 6 = 54\\), so \\(54\\) choices.",
        "misconceptionId": "G6-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(54\\) choices",
        "correct": true,
        "feedback": "Correct. Cases by last digit would need nine cases, but the complement needs one: \\(6\\) rooms end in \\(0\\) (\\(10\\), \\(20\\), \\(30\\), \\(40\\), \\(50\\), \\(60\\)), so \\(60 − 6 = 54\\) choices."
      },
      {
        "text": "\\(55\\) choices",
        "correct": false,
        "feedback": "Chose \\(55\\) choices. Counted the numbers from \\(0\\) to \\(60\\), which is \\(61\\) numbers, and took away only the \\(6\\) that end in \\(0\\) among rooms \\(10\\) to \\(60\\), so \\(61 − 6 = 55\\). But there is no room \\(0\\), so it was counted by mistake: \\(60 − 6 = 54\\), so \\(54\\) choices.",
        "misconceptionId": "G6-COUNT:r5-C"
      },
      {
        "text": "\\(59\\) choices",
        "correct": false,
        "feedback": "Chose \\(59\\) choices. Took away room \\(60\\) alone, \\(60 − 1 = 59\\), so the five other rooms ending in \\(0\\) (\\(10\\), \\(20\\), \\(30\\), \\(40\\), \\(50\\)) were missed. All six go: \\(60 − 6 = 54\\), so \\(54\\) choices.",
        "misconceptionId": "G6-DIVTEST:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing between cases and the complement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r5-A",
        "description": "Chose \\(48\\) choices",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away the multiples of \\(5\\), \\(60 ÷ 5 = 12\\), instead of only the numbers ending in \\(0\\), \\(60 ÷ 10 = 6\\), so \\(60 − 12 = 48\\).",
        "remediation": "Only the numbers ending in \\(0\\) go: \\(60 − 6 = 54\\), so \\(54\\) choices."
      },
      {
        "misconceptionId": "G6-COUNT:r5-C",
        "description": "Chose \\(55\\) choices",
        "rootCause": "Counting Off-By-One — Counted the numbers from \\(0\\) to \\(60\\), which is \\(61\\) numbers, and took away only the \\(6\\) that end in \\(0\\) among rooms \\(10\\) to \\(60\\), so \\(61 − 6 = 55\\).",
        "remediation": "But there is no room \\(0\\), so it was counted by mistake: \\(60 − 6 = 54\\), so \\(54\\) choices."
      },
      {
        "misconceptionId": "G6-DIVTEST:r5-D",
        "description": "Chose \\(59\\) choices",
        "rootCause": "Divisibility Test Misapplied — Took away room \\(60\\) alone, \\(60 − 1 = 59\\), so the five other rooms ending in \\(0\\) (\\(10\\), \\(20\\), \\(30\\), \\(40\\), \\(50\\)) were missed.",
        "remediation": "All six go: \\(60 − 6 = 54\\), so \\(54\\) choices."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Four helpers fill three jobs, one job each. Tea goes to Farah or Gopal, and Inder never does the gate. How many different orders (gate, tea, tickets) are there? List: Farah, Gopal, Hema, Inder",
    "options": [
      {
        "text": "\\(12\\) orders",
        "correct": false,
        "feedback": "Chose \\(12\\) orders. Ignored that Inder never does the gate, so the gate had \\(3\\) choices and \\(2 × 3 × 2 = 12\\). With Inder out, the gate has \\(2\\) choices, and \\(2 × 2 × 2 = 8\\) orders.",
        "misconceptionId": "G6-CONDITION:r6-A"
      },
      {
        "text": "\\(6\\) orders",
        "correct": false,
        "feedback": "Chose \\(6\\) orders. Added the choices, \\(2 + 2 + 2 = 6\\), instead of multiplying them, although every tea helper can go with every gate helper and tickets helper left. Multiply: \\(2 × 2 × 2 = 8\\) orders.",
        "misconceptionId": "G6-OPSWAP:r6-B"
      },
      {
        "text": "\\(16\\) orders",
        "correct": false,
        "feedback": "Chose \\(16\\) orders. Let tickets go to any of the \\(4\\) helpers, \\(2 × 2 × 4 = 16\\), as if nobody were already working a job. The tea helper and the gate helper are taken, so tickets have \\(2\\) choices and \\(2 × 2 × 2 = 8\\) orders.",
        "misconceptionId": "G6-CONDITION:r6-C"
      },
      {
        "text": "\\(8\\) orders",
        "correct": true,
        "feedback": "Correct. Tea goes to Farah or Gopal: \\(2\\) choices. The gate cannot go to Inder or to the tea helper, so \\(2\\) choices remain. Tickets go to either of the \\(2\\) helpers left. So \\(2 × 2 × 2 = 8\\) orders."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for fixing roles by clues, then counting what is left.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONDITION:r6-A",
        "description": "Chose \\(12\\) orders",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored that Inder never does the gate, so the gate had \\(3\\) choices and \\(2 × 3 × 2 = 12\\).",
        "remediation": "With Inder out, the gate has \\(2\\) choices, and \\(2 × 2 × 2 = 8\\) orders."
      },
      {
        "misconceptionId": "G6-OPSWAP:r6-B",
        "description": "Chose \\(6\\) orders",
        "rootCause": "Wrong Operation Substituted — Added the choices, \\(2 + 2 + 2 = 6\\), instead of multiplying them, although every tea helper can go with every gate helper and tickets helper left.",
        "remediation": "Multiply: \\(2 × 2 × 2 = 8\\) orders."
      },
      {
        "misconceptionId": "G6-CONDITION:r6-C",
        "description": "Chose \\(16\\) orders",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Let tickets go to any of the \\(4\\) helpers, \\(2 × 2 × 4 = 16\\), as if nobody were already working a job.",
        "remediation": "The tea helper and the gate helper are taken, so tickets have \\(2\\) choices and \\(2 × 2 × 2 = 8\\) orders."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A token code is a two-digit number whose digits are both odd, with the tens digit smaller than the units digit. How many different codes are there?",
    "options": [
      {
        "text": "\\(7\\) codes",
        "correct": false,
        "feedback": "Chose \\(7\\) codes. Listed only the codes with tens digit \\(1\\) or \\(3\\), which are \\(13\\), \\(15\\), \\(17\\), \\(19\\), \\(35\\), \\(37\\) and \\(39\\), and stopped once the pattern looked clear. The tens digits \\(5\\) and \\(7\\) give \\(57\\), \\(59\\) and \\(79\\) as well, so \\(7 + 3 = 10\\) codes.",
        "misconceptionId": "G6-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(15\\) codes",
        "correct": false,
        "feedback": "Chose \\(15\\) codes. Allowed the two digits to be the same, so \\(11\\), \\(33\\), \\(55\\), \\(77\\) and \\(99\\) were counted as well. The tens digit must be smaller than the units digit, so those \\(5\\) codes go and \\(15 − 5 = 10\\) codes.",
        "misconceptionId": "G6-REPEATRULE:r7-B"
      },
      {
        "text": "\\(10\\) codes",
        "correct": true,
        "feedback": "Correct. The odd digits are \\(1\\), \\(3\\), \\(5\\), \\(7\\) and \\(9\\). Tens digit \\(1\\) gives \\(13\\), \\(15\\), \\(17\\), \\(19\\); \\(3\\) gives \\(35\\), \\(37\\), \\(39\\); \\(5\\) gives \\(57\\), \\(59\\); \\(7\\) gives \\(79\\). Then \\(4 + 3 + 2 + 1 = 10\\) codes."
      },
      {
        "text": "\\(20\\) codes",
        "correct": false,
        "feedback": "Chose \\(20\\) codes. Checked only that the units digit is odd and let the tens digit be any smaller digit, so codes such as \\(23\\) and \\(49\\) were counted. The tens digit must be odd too, so \\(20\\) is too many and the answer is \\(10\\) codes.",
        "misconceptionId": "G6-COUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for two-digit locker codes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r7-A",
        "description": "Chose \\(7\\) codes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Listed only the codes with tens digit \\(1\\) or \\(3\\), which are \\(13\\), \\(15\\), \\(17\\), \\(19\\), \\(35\\), \\(37\\) and \\(39\\), and stopped once the pattern looked clear.",
        "remediation": "The tens digits \\(5\\) and \\(7\\) give \\(57\\), \\(59\\) and \\(79\\) as well, so \\(7 + 3 = 10\\) codes."
      },
      {
        "misconceptionId": "G6-REPEATRULE:r7-B",
        "description": "Chose \\(15\\) codes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Allowed the two digits to be the same, so \\(11\\), \\(33\\), \\(55\\), \\(77\\) and \\(99\\) were counted as well.",
        "remediation": "The tens digit must be smaller than the units digit, so those \\(5\\) codes go and \\(15 − 5 = 10\\) codes."
      },
      {
        "misconceptionId": "G6-COUNT:r7-D",
        "description": "Chose \\(20\\) codes",
        "rootCause": "Counting Off-By-One — Checked only that the units digit is odd and let the tens digit be any smaller digit, so codes such as \\(23\\) and \\(49\\) were counted.",
        "remediation": "The tens digit must be odd too, so \\(20\\) is too many and the answer is \\(10\\) codes."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "There are \\(33\\) children in all, and each child is in one cell. How many children neither swim nor cycle? Table: Swim yes — cycle yes \\(4\\), cycle no \\(9\\); Swim no — cycle yes \\(6\\), cycle no ☐",
    "options": [
      {
        "text": "\\(14\\) children",
        "correct": true,
        "feedback": "Correct. The three known cells hold \\(4 + 9 + 6 = 19\\) children, and \\(33 − 19 = 14\\), so \\(14\\) children neither swim nor cycle."
      },
      {
        "text": "\\(18\\) children",
        "correct": false,
        "feedback": "Chose \\(18\\) children. Took the \\(4\\) who do both off the \\(19\\) again, \\(19 − 4 = 15\\), and then \\(33 − 15 = 18\\), but the cells already hold those \\(4\\) only once. The neither cell is \\(33 − 19 = 14\\).",
        "misconceptionId": "G6-OVERLAP:r8-B"
      },
      {
        "text": "\\(10\\) children",
        "correct": false,
        "feedback": "Chose \\(10\\) children. Added the swimmers, \\(4 + 9 = 13\\), and the cyclists, \\(4 + 6 = 10\\), then took \\(33 − 13 − 10 = 10\\), which counts the \\(4\\) who do both twice. The cells hold them once: \\(4 + 9 + 6 = 19\\) and \\(33 − 19 = 14\\).",
        "misconceptionId": "G6-OVERLAP:r8-C"
      },
      {
        "text": "\\(33\\) children",
        "correct": false,
        "feedback": "Chose \\(33\\) children. Gave the total number of children as the answer, but \\(33\\) is everyone in the table. The neither cell is \\(33 − 19 = 14\\).",
        "misconceptionId": "G6-PROBTOTAL:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the neither region from the total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:r8-B",
        "description": "Chose \\(18\\) children",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(4\\) who do both off the \\(19\\) again, \\(19 − 4 = 15\\), and then \\(33 − 15 = 18\\), but the cells already hold those \\(4\\) only once.",
        "remediation": "The neither cell is \\(33 − 19 = 14\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:r8-C",
        "description": "Chose \\(10\\) children",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the swimmers, \\(4 + 9 = 13\\), and the cyclists, \\(4 + 6 = 10\\), then took \\(33 − 13 − 10 = 10\\), which counts the \\(4\\) who do both twice.",
        "remediation": "The cells hold them once: \\(4 + 9 + 6 = 19\\) and \\(33 − 19 = 14\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:r8-D",
        "description": "Chose \\(33\\) children",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave the total number of children as the answer, but \\(33\\) is everyone in the table.",
        "remediation": "The neither cell is \\(33 − 19 = 14\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A flag has \\(3\\) stripes, top to bottom, each a different colour from \\(5\\) colours. Changing the order makes a different flag. How many flags are possible?",
    "options": [
      {
        "text": "\\(20\\) flags",
        "correct": false,
        "feedback": "Chose \\(20\\) flags. Multiplied only two stripes, \\(5 × 4 = 20\\), and stopped, but the bottom stripe still has \\(3\\) colours to choose from: \\(20 × 3 = 60\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-A"
      },
      {
        "text": "\\(6\\) flags",
        "correct": false,
        "feedback": "Chose \\(6\\) flags. Multiplied \\(3 × 2 × 1 = 6\\), arranging only the \\(3\\) stripes and never choosing which colours go on them, but the top stripe has \\(5\\) colours to choose from: \\(5 × 4 × 3 = 60\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(60\\) flags",
        "correct": true,
        "feedback": "Correct. The top stripe has \\(5\\) colours, the middle stripe then has \\(4\\) and the bottom stripe \\(3\\), so \\(5 × 4 × 3 = 60\\) flags."
      },
      {
        "text": "\\(120\\) flags",
        "correct": false,
        "feedback": "Chose \\(120\\) flags. Multiplied \\(5 × 4 × 3 × 2 × 1 = 120\\), using up all \\(5\\) colours as if there were \\(5\\) stripes, but the flag has only \\(3\\) stripes, so the product stops at \\(5 × 4 × 3 = 60\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for arranging friends in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r9-A",
        "description": "Chose \\(20\\) flags",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only two stripes, \\(5 × 4 = 20\\), and stopped, but the bottom stripe still has \\(3\\) colours to choose from: \\(20 × 3 = 60\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r9-B",
        "description": "Chose \\(6\\) flags",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3 × 2 × 1 = 6\\), arranging only the \\(3\\) stripes and never choosing which colours go on them, but the top stripe has \\(5\\) colours to choose from: \\(5 × 4 × 3 = 60\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r9-D",
        "description": "Chose \\(120\\) flags",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(5 × 4 × 3 × 2 × 1 = 120\\), using up all \\(5\\) colours as if there were \\(5\\) stripes, but the flag has only \\(3\\) stripes, so the product stops at \\(5 × 4 × 3 = 60\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Pari, Om and Nia may or may not be in the choir. Which statement must be true? Clues: \\(1\\). No choir member plays the drums. \\(2\\). Pari is in the choir.",
    "options": [
      {
        "text": "Pari plays the drums",
        "correct": false,
        "feedback": "Chose Pari plays the drums. Turned \"no choir member plays the drums\" into \"every choir member plays the drums\". Clue \\(1\\) says a choir member never plays the drums, so Pari does not.",
        "misconceptionId": "G6-CLUEREV:r10-A"
      },
      {
        "text": "Pari does not play the drums",
        "correct": true,
        "feedback": "Correct. Clue \\(2\\) puts Pari in the choir and clue \\(1\\) says no choir member plays the drums, so Pari does not play the drums."
      },
      {
        "text": "Every pupil outside the choir plays the drums",
        "correct": false,
        "feedback": "Chose Every pupil outside the choir plays the drums. Turned clue \\(1\\) into its opposite, \"not in the choir means plays the drums\", which the clues never say. A pupil outside the choir may play no drums at all.",
        "misconceptionId": "G6-CLUEREV:r10-C"
      },
      {
        "text": "Om does not play the drums",
        "correct": false,
        "feedback": "Chose Om does not play the drums. Took a statement that may be true for one that must be true, but the clues say nothing about Om. He may be outside the choir, and he may play the drums.",
        "misconceptionId": "G6-MUSTMAY:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding what must follow from facts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLUEREV:r10-A",
        "description": "Chose Pari plays the drums",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Turned \"no choir member plays the drums\" into \"every choir member plays the drums\".",
        "remediation": "Clue \\(1\\) says a choir member never plays the drums, so Pari does not."
      },
      {
        "misconceptionId": "G6-CLUEREV:r10-C",
        "description": "Chose Every pupil outside the choir plays the drums",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Turned clue \\(1\\) into its opposite, \"not in the choir means plays the drums\", which the clues never say.",
        "remediation": "A pupil outside the choir may play no drums at all."
      },
      {
        "misconceptionId": "G6-MUSTMAY:r10-D",
        "description": "Chose Om does not play the drums",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Took a statement that may be true for one that must be true, but the clues say nothing about Om.",
        "remediation": "He may be outside the choir, and he may play the drums."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A code has \\(3\\) different letters from the List, in order, and must end with E. In how many ways can the code be made? List: A, B, C, D, E, F",
    "options": [
      {
        "text": "\\(9\\) ways",
        "correct": false,
        "feedback": "Chose \\(9\\) ways. Added the choices for the first two places, \\(5 + 4 = 9\\), but each first letter goes with every second letter left. Multiply: \\(5 × 4 = 20\\), so \\(20\\) ways.",
        "misconceptionId": "G6-PRODRULE:r11-A"
      },
      {
        "text": "\\(25\\) ways",
        "correct": false,
        "feedback": "Chose \\(25\\) ways. Multiplied \\(5 × 5 = 25\\), letting the second letter be the same as the first. The letters must be different, so the second place has \\(4\\) choices: \\(5 × 4 = 20\\), so \\(20\\) ways.",
        "misconceptionId": "G6-REPEATRULE:r11-B"
      },
      {
        "text": "\\(30\\) ways",
        "correct": false,
        "feedback": "Chose \\(30\\) ways. Multiplied \\(6 × 5 = 30\\), choosing the first two letters from all \\(6\\), so E was left free to be used again. E is fixed at the end, so only \\(5\\) letters are left: \\(5 × 4 = 20\\), so \\(20\\) ways.",
        "misconceptionId": "G6-REPEATRULE:r11-C"
      },
      {
        "text": "\\(20\\) ways",
        "correct": true,
        "feedback": "Correct. The last letter is E, so the first place has \\(5\\) choices (any other letter) and the second place has \\(4\\), giving \\(5 × 4 = 20\\) ways."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a fixed choice followed by a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:r11-A",
        "description": "Chose \\(9\\) ways",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the choices for the first two places, \\(5 + 4 = 9\\), but each first letter goes with every second letter left.",
        "remediation": "Multiply: \\(5 × 4 = 20\\), so \\(20\\) ways."
      },
      {
        "misconceptionId": "G6-REPEATRULE:r11-B",
        "description": "Chose \\(25\\) ways",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(5 × 5 = 25\\), letting the second letter be the same as the first.",
        "remediation": "The letters must be different, so the second place has \\(4\\) choices: \\(5 × 4 = 20\\), so \\(20\\) ways."
      },
      {
        "misconceptionId": "G6-REPEATRULE:r11-C",
        "description": "Chose \\(30\\) ways",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(6 × 5 = 30\\), choosing the first two letters from all \\(6\\), so E was left free to be used again.",
        "remediation": "E is fixed at the end, so only \\(5\\) letters are left: \\(5 × 4 = 20\\), so \\(20\\) ways."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Of \\(15\\) gift sets, the table counts those holding each item; a set may hold both or neither. What is the greatest possible number holding neither? Table: Pen — holds \\(9\\); Notebook — holds \\(11\\)",
    "options": [
      {
        "text": "\\(4\\) sets",
        "correct": true,
        "feedback": "Correct. To have as many sets as possible holding neither, make as few sets as possible hold something. The \\(9\\) pen sets can all be among the \\(11\\) notebook sets, so at least \\(11\\) sets hold something. Then \\(15 − 11 = 4\\) sets hold neither."
      },
      {
        "text": "\\(5\\) sets",
        "correct": false,
        "feedback": "Chose \\(5\\) sets. Found the least possible number holding both, \\(9 + 11 − 15 = 5\\), and gave it as the answer. The question asks for the sets holding neither: the most neither is when the \\(9\\) pen sets sit inside the \\(11\\) notebook sets, which leaves \\(15 − 11 = 4\\) sets.",
        "misconceptionId": "G6-BOUNDS:r12-B"
      },
      {
        "text": "\\(6\\) sets",
        "correct": false,
        "feedback": "Chose \\(6\\) sets. Took away only the pen sets, \\(15 − 9 = 6\\), as if every set with no pen could hold neither. But the notebook sets must be kept out as well, and there are at least \\(11\\) of them, so \\(15 − 11 = 4\\) sets.",
        "misconceptionId": "G6-OVERLAP:r12-C"
      },
      {
        "text": "\\(0\\) sets",
        "correct": false,
        "feedback": "Chose \\(0\\) sets. Added \\(9 + 11 = 20\\), saw that it is more than \\(15\\) sets, and decided that there is no room left for neither. But the pen sets and notebook sets overlap, so the sets holding something can be as few as \\(11\\), and \\(15 − 11 = 4\\) sets hold neither.",
        "misconceptionId": "G6-OVERLAP:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the extreme overlap of two groups.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:r12-B",
        "description": "Chose \\(5\\) sets",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Found the least possible number holding both, \\(9 + 11 − 15 = 5\\), and gave it as the answer.",
        "remediation": "The question asks for the sets holding neither: the most neither is when the \\(9\\) pen sets sit inside the \\(11\\) notebook sets, which leaves \\(15 − 11 = 4\\) sets."
      },
      {
        "misconceptionId": "G6-OVERLAP:r12-C",
        "description": "Chose \\(6\\) sets",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took away only the pen sets, \\(15 − 9 = 6\\), as if every set with no pen could hold neither.",
        "remediation": "But the notebook sets must be kept out as well, and there are at least \\(11\\) of them, so \\(15 − 11 = 4\\) sets."
      },
      {
        "misconceptionId": "G6-OVERLAP:r12-D",
        "description": "Chose \\(0\\) sets",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(9 + 11 = 20\\), saw that it is more than \\(15\\) sets, and decided that there is no room left for neither.",
        "remediation": "But the pen sets and notebook sets overlap, so the sets holding something can be as few as \\(11\\), and \\(15 − 11 = 4\\) sets hold neither."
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
  title: "Counting and Logic — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Systematic listing, the rule of product, casework and complementary counting, two-set overlap, logical deduction, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: counting by listing, counting by multiplying choices, splitting a count into cases, counting what is left over, overlapping groups, careful reasoning about what must be true, and problems that need two of these at once. Write your working on paper before you choose. Some questions show what they are about on their own line, for example \"List: 12, 15, 21\" or \"Venn: only art 7, both 4, only music 6, neither 3\". A box (☐) is a number you must find. \"Different\" means two outcomes that are not the same. Count each outcome once. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Read each question slowly: it says whether order matters and whether something may be used twice. Take your time.</p>",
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
