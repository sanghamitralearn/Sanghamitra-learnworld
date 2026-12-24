// Order of Operations and Problem Solving — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch12-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch12OperationsProblemSolvingL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-12-operations-problem-solving";
const CHAPTER_NAME = "Order of Operations and Problem Solving";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Brackets and the order of operations",
  "C2": "One-step and two-step word problems",
  "C3": "Multi-step problems with money and measures",
  "C4": "Strategies and systems",
  "C5": "Checking",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Dev scores \\((4 − 1) × (3 + 1)\\) in a card game. How many points is that?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Ignored the brackets and multiplied first, \\(1 × 3 = 3\\), then worked \\(4 − 3 = 1\\) and \\(1 + 1 = 2\\).",
        "misconceptionId": "G4-BRACKETS:w1-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Worked both brackets, \\(3\\) and \\(4\\), and added them, \\(3 + 4 = 7\\), where the sign between the brackets is ×.",
        "misconceptionId": "G4-BRACKETS:w1-B"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. Work each bracket first, \\(4 − 1 = 3\\) and \\(3 + 1 = 4\\), and then \\(3 × 4 = 12\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Worked the first bracket, \\(4 − 1 = 3\\), and multiplied it by \\(3\\), \\(3 × 3 = 9\\), but then added the \\(1\\) on its own as if the second bracket were not there, \\(9 + 1 = 10\\).",
        "misconceptionId": "G4-BRACKETS:w1-D"
      }
    ],
    "retryHint": "Work out each bracket on its own first, and then use the sign that stands between them.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:w1-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and multiplied first, \\(1 × 3 = 3\\), then worked \\(4 − 3 = 1\\) and \\(1 + 1 = 2\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w1-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked both brackets, \\(3\\) and \\(4\\), and added them, \\(3 + 4 = 7\\), where the sign between the brackets is ×.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w1-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the first bracket, \\(4 − 1 = 3\\), and multiplied it by \\(3\\), \\(3 × 3 = 9\\), but then added the \\(1\\) on its own as if the second bracket were not there, \\(9 + 1 = 10\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Ravi thinks of a coach number on his train ticket, adds \\(4\\) and then doubles the result. He gets \\(26\\). What number did he think of?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Undo in the reverse order: halve first, \\(26 ÷ 2 = 13\\), then take away the \\(4\\), \\(13 − 4 = 9\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Undid the steps in the same order, \\(26 − 4 = 22\\) and \\(22 ÷ 2 = 11\\), instead of the reverse order.",
        "misconceptionId": "G4-WRONGOP:w2-B"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Took away \\(4\\), \\(26 − 4 = 22\\), and never halved to undo the doubling.",
        "misconceptionId": "G4-STOPPED:w2-C"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Halved \\(26\\) to get \\(13\\) and stopped, without taking away the \\(4\\) that was added.",
        "misconceptionId": "G4-STOPPED:w2-D"
      }
    ],
    "retryHint": "Undo the last step first, then undo the step before it.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w2-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Operation Substituted — Undid the steps in the same order, \\(26 − 4 = 22\\) and \\(22 ÷ 2 = 11\\), instead of the reverse order.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:w2-C",
        "description": "Chose \\(22\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away \\(4\\), \\(26 − 4 = 22\\), and never halved to undo the doubling.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-STOPPED:w2-D",
        "description": "Chose \\(13\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Halved \\(26\\) to get \\(13\\) and stopped, without taking away the \\(4\\) that was added.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Ananya buys \\(3\\) notebooks at ₹ \\(13\\) each and a pencil box for ₹ \\(10\\). How much does she pay in all?",
    "options": [
      {
        "text": "₹ \\(39\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(39\\). Found the notebooks, \\(3 × 13 = 39\\), and stopped without adding the ₹ \\(10\\) for the pencil box.",
        "misconceptionId": "G4-STOPPED:w3-A"
      },
      {
        "text": "₹ \\(69\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(69\\). Added \\(13\\) and \\(10\\) first, \\(13 + 10 = 23\\), then multiplied by \\(3\\), \\(3 × 23 = 69\\), as if each notebook came with a pencil box.",
        "misconceptionId": "G4-OTHER:w3-B"
      },
      {
        "text": "₹ \\(26\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(26\\). Added all the numbers in the story, \\(3 + 13 + 10 = 26\\), instead of multiplying the notebooks by the price.",
        "misconceptionId": "G4-STORY:w3-C"
      },
      {
        "text": "₹ \\(49\\)",
        "correct": true,
        "feedback": "Correct. The notebooks cost \\(3 × 13 = 39\\) rupees, and \\(39 + 10 = 49\\) rupees with the pencil box."
      }
    ],
    "retryHint": "Find the cost of the notebooks first, then think about what else she buys.",
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w3-A",
        "description": "Chose ₹ \\(39\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the notebooks, \\(3 × 13 = 39\\), and stopped without adding the ₹ \\(10\\) for the pencil box.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OTHER:w3-B",
        "description": "Chose ₹ \\(69\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(13\\) and \\(10\\) first, \\(13 + 10 = 23\\), then multiplied by \\(3\\), \\(3 × 23 = 69\\), as if each notebook came with a pencil box.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STORY:w3-C",
        "description": "Chose ₹ \\(26\\)",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Added all the numbers in the story, \\(3 + 13 + 10 = 26\\), instead of multiplying the notebooks by the price.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Rohan's bus fare chart shows ₹ \\(33\\) and ₹ \\(36\\) for two rides. Rounding each fare to the nearest ten, what is the estimate of the total?",
    "options": [
      {
        "text": "₹ \\(60\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(60\\). Rounded \\(36\\) down to \\(30\\) instead of up to \\(40\\), so the estimate came to \\(30 + 30 = 60\\).",
        "misconceptionId": "G4-ROUND:w4-A"
      },
      {
        "text": "₹ \\(70\\)",
        "correct": true,
        "feedback": "Correct. \\(33\\) rounds to \\(30\\) and \\(36\\) rounds to \\(40\\), so the estimate is \\(30 + 40 = 70\\)."
      },
      {
        "text": "₹ \\(80\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(80\\). Rounded \\(33\\) up to \\(40\\) instead of down to \\(30\\), so the estimate came to \\(40 + 40 = 80\\).",
        "misconceptionId": "G4-ROUND:w4-C"
      },
      {
        "text": "₹ \\(69\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(69\\). Added \\(33\\) and \\(36\\) exactly, but the question asks for an estimate with each fare rounded first.",
        "misconceptionId": "G4-ESTIMATE:w4-D"
      }
    ],
    "retryHint": "Round each fare to the nearest ten first, then add the two rounded fares.",
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w4-A",
        "description": "Chose ₹ \\(60\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(36\\) down to \\(30\\) instead of up to \\(40\\), so the estimate came to \\(30 + 30 = 60\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:w4-C",
        "description": "Chose ₹ \\(80\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(33\\) up to \\(40\\) instead of down to \\(30\\), so the estimate came to \\(40 + 40 = 80\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ESTIMATE:w4-D",
        "description": "Chose ₹ \\(69\\)",
        "rootCause": "Estimate and Exact Answer Mixed Up — Added \\(33\\) and \\(36\\) exactly, but the question asks for an estimate with each fare rounded first.",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Diya, a flower seller, puts \\(6\\) red and \\(4\\) yellow flowers in each garland. She makes \\(5\\) garlands, so her working is \\((6 + 4) × 5\\). How many flowers does she use?",
    "options": [
      {
        "text": "\\(26\\) flowers",
        "correct": false,
        "feedback": "Chose \\(26\\) flowers. Ignored the brackets and multiplied first, \\(4 × 5 = 20\\), then added \\(6\\), so \\(6 + 20 = 26\\).",
        "misconceptionId": "G4-BRACKETS:w5-A"
      },
      {
        "text": "\\(30\\) flowers",
        "correct": false,
        "feedback": "Chose \\(30\\) flowers. Multiplied only the red flowers by the garlands, \\(6 × 5 = 30\\), and left out the yellow flowers.",
        "misconceptionId": "G4-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(10\\) flowers",
        "correct": false,
        "feedback": "Chose \\(10\\) flowers. Worked the bracket, \\(6 + 4 = 10\\), but did not multiply by the \\(5\\) garlands outside it.",
        "misconceptionId": "G4-BRACKETS:w5-C"
      },
      {
        "text": "\\(50\\) flowers",
        "correct": true,
        "feedback": "Correct. The bracket comes first, \\(6 + 4 = 10\\) flowers in a garland, and then \\(10 × 5 = 50\\) flowers."
      }
    ],
    "retryHint": "Work the bracket first to find the flowers in one garland, then use that number for every garland.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:w5-A",
        "description": "Chose \\(26\\) flowers",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and multiplied first, \\(4 × 5 = 20\\), then added \\(6\\), so \\(6 + 20 = 26\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w5-B",
        "description": "Chose \\(30\\) flowers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the red flowers by the garlands, \\(6 × 5 = 30\\), and left out the yellow flowers.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-BRACKETS:w5-C",
        "description": "Chose \\(10\\) flowers",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(6 + 4 = 10\\), but did not multiply by the \\(5\\) garlands outside it.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Kavya buys \\(3\\) water bottles at ₹ \\(12\\) each and \\(3\\) caps at ₹ \\(8\\) each for sports day. Which calculation gives the total cost?",
    "options": [
      {
        "text": "\\(12 + 8 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(12 + 8 × 3\\). Multiplied only the caps, \\(8 × 3 = 24\\), and added one bottle, \\(12 + 24 = 36\\), so two bottles are missing.",
        "misconceptionId": "G4-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(3 × 12 + 8\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 12 + 8\\). Multiplied only the bottles, \\(3 × 12 = 36\\), and added one cap, \\(36 + 8 = 44\\), so two caps are missing.",
        "misconceptionId": "G4-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(3 × (12 + 8)\\)",
        "correct": true,
        "feedback": "Correct. One bottle and one cap cost \\((12 + 8) = 20\\) rupees, and \\(3\\) sets cost \\(3 × 20 = 60\\) rupees."
      },
      {
        "text": "\\(3 × (12 − 8)\\)",
        "correct": false,
        "feedback": "Chose \\(3 × (12 − 8)\\). Took the cap price away from the bottle price, \\((12 − 8) = 4\\), and \\(3 × 4 = 12\\), when both are bought and added.",
        "misconceptionId": "G4-OTHER:w6-D"
      }
    ],
    "retryHint": "Find what one bottle and one cap cost together first, then think how many such sets are bought.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w6-A",
        "description": "Chose \\(12 + 8 × 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the caps, \\(8 × 3 = 24\\), and added one bottle, \\(12 + 24 = 36\\), so two bottles are missing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w6-B",
        "description": "Chose \\(3 × 12 + 8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the bottles, \\(3 × 12 = 36\\), and added one cap, \\(36 + 8 = 44\\), so two caps are missing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:w6-D",
        "description": "Chose \\(3 × (12 − 8)\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the cap price away from the bottle price, \\((12 − 8) = 4\\), and \\(3 × 4 = 12\\), when both are bought and added.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Dev pays ₹ \\(100\\) for \\(3\\) garlands at ₹ \\(23\\) each for a wedding. How much change does he get?",
    "options": [
      {
        "text": "₹ \\(31\\)",
        "correct": true,
        "feedback": "Correct. The garlands cost \\(3 × 23 = 69\\) rupees, and the change is \\(100 − 69 = 31\\) rupees."
      },
      {
        "text": "₹ \\(69\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(69\\). Found the cost of the garlands, \\(3 × 23 = 69\\), and gave it as the change without taking it from the ₹ \\(100\\).",
        "misconceptionId": "G4-INCOMPLETE:w7-B"
      },
      {
        "text": "₹ \\(77\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(77\\). Paid for one garland only, \\(100 − 23 = 77\\), though \\(3\\) garlands were bought.",
        "misconceptionId": "G4-INCOMPLETE:w7-C"
      },
      {
        "text": "₹ \\(37\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(37\\). Worked \\(3 × 23\\) as \\(3 × 20 = 60\\) and added only the \\(3\\) ones, \\(60 + 3 = 63\\), so \\(100 − 63 = 37\\).",
        "misconceptionId": "G4-INCOMPLETE:w7-D"
      }
    ],
    "retryHint": "Find the cost of all the garlands first, then see what is left from the note.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w7-B",
        "description": "Chose ₹ \\(69\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the cost of the garlands, \\(3 × 23 = 69\\), and gave it as the change without taking it from the ₹ \\(100\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w7-C",
        "description": "Chose ₹ \\(77\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paid for one garland only, \\(100 − 23 = 77\\), though \\(3\\) garlands were bought.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w7-D",
        "description": "Chose ₹ \\(37\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked \\(3 × 23\\) as \\(3 × 20 = 60\\) and added only the \\(3\\) ones, \\(60 + 3 = 63\\), so \\(100 − 63 = 37\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "On Monday \\(113\\) children came to school and on Tuesday \\(37\\). Sneha rounds each number to the nearest ten to estimate how many more came on Monday. What is her estimate?",
    "options": [
      {
        "text": "\\(80\\) children",
        "correct": false,
        "feedback": "Chose \\(80\\) children. Rounded \\(37\\) to \\(30\\), dropping the \\(7\\) ones, so the estimate came to \\(110 − 30 = 80\\).",
        "misconceptionId": "G4-ROUND:w8-A"
      },
      {
        "text": "\\(70\\) children",
        "correct": true,
        "feedback": "Correct. \\(113\\) rounds to \\(110\\) and \\(37\\) rounds to \\(40\\), so the estimate is \\(110 − 40 = 70\\)."
      },
      {
        "text": "\\(76\\) children",
        "correct": false,
        "feedback": "Chose \\(76\\) children. Subtracted the exact numbers, \\(113 − 37 = 76\\), but the question asks for an estimate with rounded numbers.",
        "misconceptionId": "G4-ESTIMATE:w8-C"
      },
      {
        "text": "\\(60\\) children",
        "correct": false,
        "feedback": "Chose \\(60\\) children. Rounded \\(113\\) to \\(100\\), the nearest hundred, and \\(37\\) to \\(40\\), so \\(100 − 40 = 60\\); to the nearest ten, \\(113\\) is \\(110\\).",
        "misconceptionId": "G4-ROUND:w8-D"
      }
    ],
    "retryHint": "Round both numbers to the nearest ten first, then subtract the rounded numbers.",
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w8-A",
        "description": "Chose \\(80\\) children",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(37\\) to \\(30\\), dropping the \\(7\\) ones, so the estimate came to \\(110 − 30 = 80\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ESTIMATE:w8-C",
        "description": "Chose \\(76\\) children",
        "rootCause": "Estimate and Exact Answer Mixed Up — Subtracted the exact numbers, \\(113 − 37 = 76\\), but the question asks for an estimate with rounded numbers.",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      },
      {
        "misconceptionId": "G4-ROUND:w8-D",
        "description": "Chose \\(60\\) children",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(113\\) to \\(100\\), the nearest hundred, and \\(37\\) to \\(40\\), so \\(100 − 40 = 60\\); to the nearest ten, \\(113\\) is \\(110\\).",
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
    "clusterName": "Brackets and the order of operations",
    "question": "Ravi writes \\((15 − 3) × (2 + 4)\\) in his shopkeeper's notebook. What is the answer?",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Ignored the brackets and multiplied first, \\(3 × 2 = 6\\), and then worked \\(15 − 6 = 9\\) and \\(9 + 4 = 13\\).",
        "misconceptionId": "G4-BRACKETS:d1-A"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Worked the first bracket, \\(15 − 3 = 12\\), but added \\(2 + 3\\) in the second bracket, taking the \\(3\\) from the first bracket in place of the \\(4\\), so \\(12 × 5 = 60\\).",
        "misconceptionId": "G4-BRACKETS:d1-B"
      },
      {
        "text": "\\(72\\)",
        "correct": true,
        "feedback": "Correct. Work each bracket first, \\(15 − 3 = 12\\) and \\(2 + 4 = 6\\), and then \\(12 × 6 = 72\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Worked both brackets, \\(12\\) and \\(6\\), and added them, \\(12 + 6 = 18\\), instead of multiplying them.",
        "misconceptionId": "G4-BRACKETS:d1-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d1-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and multiplied first, \\(3 × 2 = 6\\), and then worked \\(15 − 6 = 9\\) and \\(9 + 4 = 13\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d1-B",
        "description": "Chose \\(60\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the first bracket, \\(15 − 3 = 12\\), but added \\(2 + 3\\) in the second bracket, taking the \\(3\\) from the first bracket in place of the \\(4\\), so \\(12 × 5 = 60\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d1-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked both brackets, \\(12\\) and \\(6\\), and added them, \\(12 + 6 = 18\\), instead of multiplying them.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Tara spent ₹ \\(12\\) on a pen. Her aunt then doubled the money she had left. Now Tara has ₹ \\(54\\). How much did she have at first?",
    "options": [
      {
        "text": "₹ \\(33\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(33\\). Undid the steps in the same order, \\(54 + 12 = 66\\) and \\(66 ÷ 2 = 33\\), instead of undoing the doubling first.",
        "misconceptionId": "G4-WRONGOP:d2-A"
      },
      {
        "text": "₹ \\(39\\)",
        "correct": true,
        "feedback": "Correct. Undo the steps in the reverse order: halve \\(54 ÷ 2 = 27\\), then add back the pen, \\(27 + 12 = 39\\) rupees."
      },
      {
        "text": "₹ \\(27\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(27\\). Halved \\(54\\) to undo the doubling, \\(54 ÷ 2 = 27\\), and forgot to add the ₹ \\(12\\) back.",
        "misconceptionId": "G4-STOPPED:d2-C"
      },
      {
        "text": "₹ \\(21\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(21\\). Took away \\(12\\) instead of adding it back, \\(54 − 12 = 42\\), and then halved, \\(42 ÷ 2 = 21\\).",
        "misconceptionId": "G4-OPSWAP:d2-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d2-A",
        "description": "Chose ₹ \\(33\\)",
        "rootCause": "Wrong Operation Substituted — Undid the steps in the same order, \\(54 + 12 = 66\\) and \\(66 ÷ 2 = 33\\), instead of undoing the doubling first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:d2-C",
        "description": "Chose ₹ \\(27\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Halved \\(54\\) to undo the doubling, \\(54 ÷ 2 = 27\\), and forgot to add the ₹ \\(12\\) back.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OPSWAP:d2-D",
        "description": "Chose ₹ \\(21\\)",
        "rootCause": "Wrong Operation Substituted — Took away \\(12\\) instead of adding it back, \\(54 − 12 = 42\\), and then halved, \\(42 ÷ 2 = 21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Ravi has \\(5\\) packs of \\(11\\) cricket cards. Kabir has \\(18\\) cards. How many more cards does Ravi have than Kabir?",
    "options": [
      {
        "text": "\\(55\\) cards",
        "correct": false,
        "feedback": "Chose \\(55\\) cards. Found Ravi's cards, \\(5 × 11 = 55\\), and gave them as the difference without comparing with Kabir's \\(18\\).",
        "misconceptionId": "G4-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(73\\) cards",
        "correct": false,
        "feedback": "Chose \\(73\\) cards. Added Kabir's cards to Ravi's, \\(55 + 18 = 73\\), but how many more needs the difference.",
        "misconceptionId": "G4-OTHER:d3-B"
      },
      {
        "text": "\\(43\\) cards",
        "correct": false,
        "feedback": "Chose \\(43\\) cards. Subtracted the smaller digit from the larger in each column, \\(8 − 5 = 3\\) and \\(5 − 1 = 4\\), so \\(55 − 18\\) came out as \\(43\\).",
        "misconceptionId": "G4-COMPARE:d3-C"
      },
      {
        "text": "\\(37\\) cards",
        "correct": true,
        "feedback": "Correct. Ravi has \\(5 × 11 = 55\\) cards, so he has \\(55 − 18 = 37\\) cards more."
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d3-A",
        "description": "Chose \\(55\\) cards",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found Ravi's cards, \\(5 × 11 = 55\\), and gave them as the difference without comparing with Kabir's \\(18\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d3-B",
        "description": "Chose \\(73\\) cards",
        "rootCause": "Not Yet Grouped (Grade 4) — Added Kabir's cards to Ravi's, \\(55 + 18 = 73\\), but how many more needs the difference.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-COMPARE:d3-C",
        "description": "Chose \\(43\\) cards",
        "rootCause": "Values Not Actually Compared — Subtracted the smaller digit from the larger in each column, \\(8 − 5 = 3\\) and \\(5 − 1 = 4\\), so \\(55 − 18\\) came out as \\(43\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Kabir pays ₹ \\(100\\) for \\(3\\) pens at ₹ \\(12\\) each and a ruler at ₹ \\(9\\). Step 1: \\(3 × 12 = 36\\). Step 2: \\(36 + 9 = 46\\). Step 3: \\(100 − 46 = 54\\). Which step is wrong?",
    "options": [
      {
        "text": "Step 2, where \\(36 + 9\\) is worked",
        "correct": true,
        "feedback": "Correct. Step 2 is wrong: \\(36 + 9 = 45\\), not \\(46\\), so the bill is ₹ \\(45\\) and the change is \\(100 − 45 = 55\\)."
      },
      {
        "text": "Step 1, where \\(3 × 12\\) is worked",
        "correct": false,
        "feedback": "Chose Step 1. Three pens at ₹ \\(12\\) each cost \\(3 × 12 = 36\\), so the first step is right and is not the error.",
        "misconceptionId": "G4-CHECKMETHOD:d4-B"
      },
      {
        "text": "Step 3, where \\(100 − 46\\) is worked",
        "correct": false,
        "feedback": "Chose Step 3. Took the change of \\(54\\) to be the faulty part, but \\(100 − 46 = 54\\) is correct for the \\(46\\) it was given; the error came before it.",
        "misconceptionId": "G4-STEP:d4-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked the first and last lines and passed over the middle one, where \\(36 + 9\\) comes to \\(45\\), so the written \\(46\\) is one too many.",
        "misconceptionId": "G4-COUNT:d4-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHECKMETHOD:d4-B",
        "description": "Chose Step 1, where \\(3 × 12\\) is worked",
        "rootCause": "Check That Proves Nothing (Same Working Repeated) — Three pens at ₹ \\(12\\) each cost \\(3 × 12 = 36\\), so the first step is right and is not the error.",
        "remediation": "Check with a different calculation, usually the inverse: check a subtraction by adding, a division by multiplying."
      },
      {
        "misconceptionId": "G4-STEP:d4-C",
        "description": "Chose Step 3, where \\(100 − 46\\) is worked",
        "rootCause": "Error Location Misidentified — Took the change of \\(54\\) to be the faulty part, but \\(100 − 46 = 54\\) is correct for the \\(46\\) it was given; the error came before it.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-COUNT:d4-D",
        "description": "Chose No step is wrong",
        "rootCause": "Counting Off-By-One — Checked the first and last lines and passed over the middle one, where \\(36 + 9\\) comes to \\(45\\), so the written \\(46\\) is one too many.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "A caterer charges ₹ \\(150\\) for each of \\(30\\) plates and ₹ \\(800\\) for the tent. Priya books both for a wedding feast. What is her bill?",
    "options": [
      {
        "text": "₹ \\(4\\),\\(500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\),\\(500\\). Multiplied \\(30 × 150 = 4\\),\\(500\\) for the plates and left out the ₹ \\(800\\) for the tent.",
        "misconceptionId": "G4-INCOMPLETE:d5-A"
      },
      {
        "text": "₹ \\(950\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(950\\). Added the price of one plate and the tent, \\(150 + 800 = 950\\), and never used the \\(30\\) plates.",
        "misconceptionId": "G4-STOPPED:d5-B"
      },
      {
        "text": "₹ \\(5\\),\\(300\\)",
        "correct": true,
        "feedback": "Correct. The plates cost \\(30 × 150 = 4\\),\\(500\\), and adding the tent gives \\(4\\),\\(500 + 800 = 5\\),\\(300\\) rupees."
      },
      {
        "text": "₹ \\(1\\),\\(250\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\),\\(250\\). Multiplied by \\(3\\) instead of \\(30\\), \\(150 × 3 = 450\\), and then added the tent, \\(450 + 800 = 1\\),\\(250\\).",
        "misconceptionId": "G4-WRONGOP:d5-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d5-A",
        "description": "Chose ₹ \\(4\\),\\(500\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(30 × 150 = 4\\),\\(500\\) for the plates and left out the ₹ \\(800\\) for the tent.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STOPPED:d5-B",
        "description": "Chose ₹ \\(950\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the price of one plate and the tent, \\(150 + 800 = 950\\), and never used the \\(30\\) plates.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:d5-D",
        "description": "Chose ₹ \\(1\\),\\(250\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(3\\) instead of \\(30\\), \\(150 × 3 = 450\\), and then added the tent, \\(450 + 800 = 1\\),\\(250\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Ananya studies for \\(35\\) minutes before school and \\(20\\) minutes after school, every day for the \\(12\\) days of her exams. How long does she study in all?",
    "options": [
      {
        "text": "\\(4\\) hours \\(35\\) minutes",
        "correct": false,
        "feedback": "Chose \\(4\\) hours \\(35\\) minutes. Ignored the brackets, \\(20 × 12 = 240\\) and \\(35 + 240 = 275\\) minutes, which is \\(4\\) hours \\(35\\) minutes.",
        "misconceptionId": "G4-BRACKETS:d6-A"
      },
      {
        "text": "\\(55\\) minutes",
        "correct": false,
        "feedback": "Chose \\(55\\) minutes. Added one day's study, \\(35 + 20 = 55\\), and never multiplied it by the \\(12\\) days.",
        "misconceptionId": "G4-STOPPED:d6-B"
      },
      {
        "text": "\\(7\\) hours",
        "correct": false,
        "feedback": "Chose \\(7\\) hours. Counted only the study before school, \\(35 × 12 = 420\\) minutes, and left out the study after school.",
        "misconceptionId": "G4-INCOMPLETE:d6-C"
      },
      {
        "text": "\\(11\\) hours",
        "correct": true,
        "feedback": "Correct. One day is \\((35 + 20) = 55\\) minutes, \\(12\\) days are \\(55 × 12 = 660\\) minutes, and \\(660\\) minutes is \\(11\\) hours."
      }
    ],
    "backward": "Time and the calendar, from Chapter 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d6-A",
        "description": "Chose \\(4\\) hours \\(35\\) minutes",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(20 × 12 = 240\\) and \\(35 + 240 = 275\\) minutes, which is \\(4\\) hours \\(35\\) minutes.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-STOPPED:d6-B",
        "description": "Chose \\(55\\) minutes",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added one day's study, \\(35 + 20 = 55\\), and never multiplied it by the \\(12\\) days.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d6-C",
        "description": "Chose \\(7\\) hours",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the study before school, \\(35 × 12 = 420\\) minutes, and left out the study after school.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Aarav works out \\(6 + 4 × 3\\) and then \\((6 + 4) × 3\\) for runs on his scoreboard. By how many runs is the second answer larger?",
    "options": [
      {
        "text": "\\(12\\) runs",
        "correct": true,
        "feedback": "Correct. Without brackets, \\(4 × 3 = 12\\) and \\(6 + 12 = 18\\); with brackets, \\(6 + 4 = 10\\) and \\(10 × 3 = 30\\); the difference is \\(30 − 18 = 12\\)."
      },
      {
        "text": "\\(18\\) runs",
        "correct": false,
        "feedback": "Chose \\(18\\) runs. Gave the value of the first calculation, \\(4 × 3 = 12\\) and \\(6 + 12 = 18\\), and never compared it with the second.",
        "misconceptionId": "G4-COMPARE:d7-B"
      },
      {
        "text": "\\(48\\) runs",
        "correct": false,
        "feedback": "Chose \\(48\\) runs. Added the two answers, \\(18 + 30 = 48\\), when the question asks how much larger one is than the other.",
        "misconceptionId": "G4-WRONGQ:d7-C"
      },
      {
        "text": "\\(30\\) runs",
        "correct": false,
        "feedback": "Chose \\(30\\) runs. Gave the value of the second calculation, \\(6 + 4 = 10\\) and \\(10 × 3 = 30\\), and did not take the first answer away from it.",
        "misconceptionId": "G4-STOPPED:d7-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d7-B",
        "description": "Chose \\(18\\) runs",
        "rootCause": "Values Not Actually Compared — Gave the value of the first calculation, \\(4 × 3 = 12\\) and \\(6 + 12 = 18\\), and never compared it with the second.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-WRONGQ:d7-C",
        "description": "Chose \\(48\\) runs",
        "rootCause": "Wrong Value Reported — Added the two answers, \\(18 + 30 = 48\\), when the question asks how much larger one is than the other.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-STOPPED:d7-D",
        "description": "Chose \\(30\\) runs",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Gave the value of the second calculation, \\(6 + 4 = 10\\) and \\(10 × 3 = 30\\), and did not take the first answer away from it.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Dev's train trip has three parts: Pune to Lonavala takes \\(70\\) minutes, Lonavala to Karjat takes \\(45\\) minutes and Karjat to Mumbai is not listed. The whole trip takes \\(190\\) minutes. How long is the last part?",
    "options": [
      {
        "text": "\\(165\\) minutes",
        "correct": false,
        "feedback": "Chose \\(165\\) minutes. Took away the first part, \\(190 − 70 = 120\\), and then added the second part, \\(120 + 45 = 165\\), instead of taking it away.",
        "misconceptionId": "G4-OPSWAP:d8-A"
      },
      {
        "text": "\\(75\\) minutes",
        "correct": true,
        "feedback": "Correct. Take both listed parts from the whole trip: \\(190 − (70 + 45) = 75\\) minutes, because \\(70 + 45 = 115\\) and \\(190 − 115 = 75\\)."
      },
      {
        "text": "\\(115\\) minutes",
        "correct": false,
        "feedback": "Chose \\(115\\) minutes. Added the two listed parts, \\(70 + 45 = 115\\), and gave that sum as the last part without taking it from \\(190\\).",
        "misconceptionId": "G4-INCOMPLETE:d8-C"
      },
      {
        "text": "\\(70\\) minutes",
        "correct": false,
        "feedback": "Chose \\(70\\) minutes. Rounded the \\(45\\) up to \\(50\\) and took away \\(70\\) and \\(50\\), \\(190 − 70 − 50 = 70\\), then gave that estimate as the answer.",
        "misconceptionId": "G4-ROUND:d8-D"
      }
    ],
    "backward": "Reading a table, from Chapter 11.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d8-A",
        "description": "Chose \\(165\\) minutes",
        "rootCause": "Wrong Operation Substituted — Took away the first part, \\(190 − 70 = 120\\), and then added the second part, \\(120 + 45 = 165\\), instead of taking it away.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d8-C",
        "description": "Chose \\(115\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the two listed parts, \\(70 + 45 = 115\\), and gave that sum as the last part without taking it from \\(190\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-ROUND:d8-D",
        "description": "Chose \\(70\\) minutes",
        "rootCause": "Rounding or Significant Figures Error — Rounded the \\(45\\) up to \\(50\\) and took away \\(70\\) and \\(50\\), \\(190 − 70 − 50 = 70\\), then gave that estimate as the answer.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "A crate holds \\(7\\) melons. Sana sells \\(14\\) crates on Monday and \\(11\\) crates on Tuesday. How many melons does she sell in all?",
    "options": [
      {
        "text": "\\(175\\) melons",
        "correct": true,
        "feedback": "Correct. All the crates first, \\((14 + 11) = 25\\) crates, and then \\((14 + 11) × 7 = 175\\) melons."
      },
      {
        "text": "\\(25\\) melons",
        "correct": false,
        "feedback": "Chose \\(25\\) melons. Worked only the bracket, \\(14 + 11 = 25\\) crates, and gave the crates as the answer without multiplying by \\(7\\).",
        "misconceptionId": "G4-BRACKETS:d9-B"
      },
      {
        "text": "\\(91\\) melons",
        "correct": false,
        "feedback": "Chose \\(91\\) melons. Ignored the brackets the story needs and multiplied first, \\(11 × 7 = 77\\), so \\(14 + 77 = 91\\).",
        "misconceptionId": "G4-BRACKETS:d9-C"
      },
      {
        "text": "\\(145\\) melons",
        "correct": false,
        "feedback": "Chose \\(145\\) melons. Worked \\(25 × 7\\) as \\(20 × 7 = 140\\) and added the \\(5\\) ones, \\(140 + 5 = 145\\), instead of \\(5 × 7 = 35\\).",
        "misconceptionId": "G4-WRONGOP:d9-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d9-B",
        "description": "Chose \\(25\\) melons",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked only the bracket, \\(14 + 11 = 25\\) crates, and gave the crates as the answer without multiplying by \\(7\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d9-C",
        "description": "Chose \\(91\\) melons",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets the story needs and multiplied first, \\(11 × 7 = 77\\), so \\(14 + 77 = 91\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-WRONGOP:d9-D",
        "description": "Chose \\(145\\) melons",
        "rootCause": "Wrong Operation Substituted — Worked \\(25 × 7\\) as \\(20 × 7 = 140\\) and added the \\(5\\) ones, \\(140 + 5 = 145\\), instead of \\(5 × 7 = 35\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Diya added ₹ \\(275\\) and then ₹ \\(120\\) to her savings box, and now writes ₹ \\(825\\) in it. To check, she takes away ₹ \\(120\\) and then ₹ \\(275\\) from ₹ \\(825\\). What does she get?",
    "options": [
      {
        "text": "₹ \\(1\\),\\(220\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\),\\(220\\). Added both amounts to \\(825\\) again, so \\(825 + 120 + 275 = 1\\),\\(220\\), when the check must take both amounts away.",
        "misconceptionId": "G4-INVERSE:d10-A"
      },
      {
        "text": "₹ \\(430\\)",
        "correct": true,
        "feedback": "Correct. Undo both additions: \\(825 − 120 = 705\\) and \\(705 − 275 = 430\\), which is what the box held before."
      },
      {
        "text": "₹ \\(705\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(705\\). Took away ₹ \\(120\\) only and stopped, \\(825 − 120 = 705\\), so the second amount was never undone.",
        "misconceptionId": "G4-STOPPED:d10-C"
      },
      {
        "text": "₹ \\(405\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(405\\). Rounded \\(275\\) up to \\(300\\) and took \\(825 − 120 = 705\\) and \\(705 − 300 = 405\\), but the amount added was \\(275\\), not \\(300\\).",
        "misconceptionId": "G4-ROUND:d10-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d10-A",
        "description": "Chose ₹ \\(1\\),\\(220\\)",
        "rootCause": "Inverse Operation Not Used to Check — Added both amounts to \\(825\\) again, so \\(825 + 120 + 275 = 1\\),\\(220\\), when the check must take both amounts away.",
        "remediation": "Check a sum by taking one part from the total, and a difference by adding; to work back, undo each change with its inverse."
      },
      {
        "misconceptionId": "G4-STOPPED:d10-C",
        "description": "Chose ₹ \\(705\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away ₹ \\(120\\) only and stopped, \\(825 − 120 = 705\\), so the second amount was never undone.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-ROUND:d10-D",
        "description": "Chose ₹ \\(405\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(275\\) up to \\(300\\) and took \\(825 − 120 = 705\\) and \\(705 − 300 = 405\\), but the amount added was \\(275\\), not \\(300\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Ishaan buys \\(4\\) bus tickets at ₹ \\(95\\) each and a ₹ \\(40\\) snack at the bus stand. He pays with a ₹ \\(500\\) note. How much change does he get?",
    "options": [
      {
        "text": "₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(120\\). Found the tickets, \\(4 × 95 = 380\\), and took them from the note, \\(500 − 380 = 120\\), but left out the ₹ \\(40\\) snack.",
        "misconceptionId": "G4-INCOMPLETE:d11-A"
      },
      {
        "text": "₹ \\(60\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(60\\). Rounded \\(95\\) up to \\(100\\) and took the estimate as the answer, \\(4 × 100 = 400\\), \\(400 + 40 = 440\\) and \\(500 − 440 = 60\\).",
        "misconceptionId": "G4-ESTIMATE:d11-B"
      },
      {
        "text": "₹ \\(420\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(420\\). Found the bill, \\(380 + 40 = 420\\), and gave it as the change instead of taking it from the ₹ \\(500\\) note.",
        "misconceptionId": "G4-WRONGOP:d11-C"
      },
      {
        "text": "₹ \\(80\\)",
        "correct": true,
        "feedback": "Correct. The tickets cost \\(4 × 95 = 380\\), the bill is \\(380 + 40 = 420\\), and the change is \\(500 − 420 = 80\\) rupees."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d11-A",
        "description": "Chose ₹ \\(120\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the tickets, \\(4 × 95 = 380\\), and took them from the note, \\(500 − 380 = 120\\), but left out the ₹ \\(40\\) snack.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-ESTIMATE:d11-B",
        "description": "Chose ₹ \\(60\\)",
        "rootCause": "Estimate and Exact Answer Mixed Up — Rounded \\(95\\) up to \\(100\\) and took the estimate as the answer, \\(4 × 100 = 400\\), \\(400 + 40 = 440\\) and \\(500 − 440 = 60\\).",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-C",
        "description": "Chose ₹ \\(420\\)",
        "rootCause": "Wrong Operation Substituted — Found the bill, \\(380 + 40 = 420\\), and gave it as the change instead of taking it from the ₹ \\(500\\) note.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Priya's uncle picks \\(4\\),\\(768\\) mangoes in one week and \\(3\\),\\(146\\) mangoes in the next. Estimate the total by rounding each number to the nearest hundred.",
    "options": [
      {
        "text": "\\(8\\),\\(000\\) mangoes",
        "correct": false,
        "feedback": "Chose \\(8\\),\\(000\\) mangoes. Rounded to the nearest thousand, \\(5\\),\\(000\\) and \\(3\\),\\(000\\), and added them, \\(5\\),\\(000 + 3\\),\\(000 = 8\\),\\(000\\).",
        "misconceptionId": "G4-ROUND:d12-A"
      },
      {
        "text": "\\(7\\),\\(914\\) mangoes",
        "correct": false,
        "feedback": "Chose \\(7\\),\\(914\\) mangoes. Added the exact numbers, \\(4\\),\\(768 + 3\\),\\(146 = 7\\),\\(914\\), which is the exact total and not an estimate.",
        "misconceptionId": "G4-ESTIMATE:d12-B"
      },
      {
        "text": "\\(7\\),\\(900\\) mangoes",
        "correct": true,
        "feedback": "Correct. \\(4\\),\\(768\\) rounds to \\(4\\),\\(800\\) and \\(3\\),\\(146\\) rounds to \\(3\\),\\(100\\), and \\(4\\),\\(800 + 3\\),\\(100 = 7\\),\\(900\\) mangoes."
      },
      {
        "text": "\\(7\\),\\(800\\) mangoes",
        "correct": false,
        "feedback": "Chose \\(7\\),\\(800\\) mangoes. Rounded \\(4\\),\\(768\\) down to \\(4\\),\\(700\\) and added \\(3\\),\\(100\\), \\(4\\),\\(700 + 3\\),\\(100 = 7\\),\\(800\\), though \\(68\\) is more than half of \\(100\\).",
        "misconceptionId": "G4-ROUND:d12-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d12-A",
        "description": "Chose \\(8\\),\\(000\\) mangoes",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest thousand, \\(5\\),\\(000\\) and \\(3\\),\\(000\\), and added them, \\(5\\),\\(000 + 3\\),\\(000 = 8\\),\\(000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ESTIMATE:d12-B",
        "description": "Chose \\(7\\),\\(914\\) mangoes",
        "rootCause": "Estimate and Exact Answer Mixed Up — Added the exact numbers, \\(4\\),\\(768 + 3\\),\\(146 = 7\\),\\(914\\), which is the exact total and not an estimate.",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      },
      {
        "misconceptionId": "G4-ROUND:d12-D",
        "description": "Chose \\(7\\),\\(800\\) mangoes",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4\\),\\(768\\) down to \\(4\\),\\(700\\) and added \\(3\\),\\(100\\), \\(4\\),\\(700 + 3\\),\\(100 = 7\\),\\(800\\), though \\(68\\) is more than half of \\(100\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Priya works out the points \\(12 + 3 × 4\\) in a card game and writes \\(60\\). What is the right answer?",
    "options": [
      {
        "text": "\\(60\\) points",
        "correct": false,
        "feedback": "Chose \\(60\\) points. Added first, \\(12 + 3 = 15\\), and then multiplied, \\(15 × 4 = 60\\), working left to right instead of multiplying first.",
        "misconceptionId": "G4-BRACKETS:d13-A"
      },
      {
        "text": "\\(19\\) points",
        "correct": false,
        "feedback": "Chose \\(19\\) points. Added the three numbers, \\(12 + 3 + 4 = 19\\), without multiplying at all.",
        "misconceptionId": "G4-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(40\\) points",
        "correct": false,
        "feedback": "Chose \\(40\\) points. Multiplied the first two numbers, \\(12 × 3 = 36\\), and then added the last, \\(36 + 4 = 40\\), pairing the wrong numbers.",
        "misconceptionId": "G4-OTHER:d13-C"
      },
      {
        "text": "\\(24\\) points",
        "correct": true,
        "feedback": "Correct. Multiply first, \\(3 × 4 = 12\\), and then add, \\(12 + 12 = 24\\)."
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d13-A",
        "description": "Chose \\(60\\) points",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added first, \\(12 + 3 = 15\\), and then multiplied, \\(15 × 4 = 60\\), working left to right instead of multiplying first.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d13-B",
        "description": "Chose \\(19\\) points",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the three numbers, \\(12 + 3 + 4 = 19\\), without multiplying at all.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d13-C",
        "description": "Chose \\(40\\) points",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the first two numbers, \\(12 × 3 = 36\\), and then added the last, \\(36 + 4 = 40\\), pairing the wrong numbers.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Kavya wears a kurta with a dupatta, a saree with a shawl, or a lehenga alone. She has \\(4\\) kurtas, \\(3\\) dupattas, \\(3\\) sarees, \\(2\\) shawls and \\(2\\) lehengas. How many outfits can she make?",
    "options": [
      {
        "text": "\\(14\\) outfits",
        "correct": false,
        "feedback": "Chose \\(14\\) outfits. Added all the numbers, \\(4 + 3 + 3 + 2 + 2 = 14\\), instead of pairing each item with each partner.",
        "misconceptionId": "G4-WRONGOP:d14-A"
      },
      {
        "text": "\\(18\\) outfits",
        "correct": false,
        "feedback": "Chose \\(18\\) outfits. Found the kurta pairs, \\(4 × 3 = 12\\), and the saree pairs, \\(3 × 2 = 6\\), and left out the lehengas, \\(12 + 6 = 18\\).",
        "misconceptionId": "G4-INCOMPLETE:d14-B"
      },
      {
        "text": "\\(20\\) outfits",
        "correct": true,
        "feedback": "Correct. List the kurta pairs, \\(4 × 3 = 12\\), and the saree pairs, \\(3 × 2 = 6\\), then add the \\(2\\) lehengas worn alone, \\(12 + 6 + 2 = 20\\) outfits."
      },
      {
        "text": "\\(24\\) outfits",
        "correct": false,
        "feedback": "Chose \\(24\\) outfits. Used the \\(4\\) kurtas again for the sarees, \\(4 × 3 = 12\\) twice, instead of \\(3\\) sarees with \\(2\\) shawls.",
        "misconceptionId": "G4-WRONGOP:d14-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d14-A",
        "description": "Chose \\(14\\) outfits",
        "rootCause": "Wrong Operation Substituted — Added all the numbers, \\(4 + 3 + 3 + 2 + 2 = 14\\), instead of pairing each item with each partner.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d14-B",
        "description": "Chose \\(18\\) outfits",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the kurta pairs, \\(4 × 3 = 12\\), and the saree pairs, \\(3 × 2 = 6\\), and left out the lehengas, \\(12 + 6 = 18\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:d14-D",
        "description": "Chose \\(24\\) outfits",
        "rootCause": "Wrong Operation Substituted — Used the \\(4\\) kurtas again for the sarees, \\(4 × 3 = 12\\) twice, instead of \\(3\\) sarees with \\(2\\) shawls.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Sneha buys \\(4\\) notebooks at ₹ \\(25\\) each and \\(3\\) pens at ₹ \\(9\\) each. Which sentence gives the rupees she pays in all?",
    "options": [
      {
        "text": "\\(4 × 25 + 3 × 9\\)",
        "correct": true,
        "feedback": "Correct. The notebooks cost \\(4 × 25 = 100\\) and the pens cost \\(3 × 9 = 27\\), so \\(4 × 25 + 3 × 9 = 127\\) rupees."
      },
      {
        "text": "\\(4 + 25 + 3 + 9\\)",
        "correct": false,
        "feedback": "Chose \\(4 + 25 + 3 + 9\\). Added every number in the story, which gives \\(41\\) and never multiplies a count by its price.",
        "misconceptionId": "G4-STORY:d15-B"
      },
      {
        "text": "\\((4 + 25) × (3 + 9)\\)",
        "correct": false,
        "feedback": "Chose \\((4 + 25) × (3 + 9)\\). Added the number to the price in each pair, \\((4 + 25) = 29\\) and \\((3 + 9) = 12\\), then multiplied, \\(29 × 12 = 348\\).",
        "misconceptionId": "G4-JOINTAKE:d15-C"
      },
      {
        "text": "\\((4 + 3) × 25 + 9\\)",
        "correct": false,
        "feedback": "Chose \\((4 + 3) × 25 + 9\\). Counted all \\(7\\) things at ₹ \\(25\\), \\((4 + 3) × 25 = 175\\), and then added one price of \\(9\\) only.",
        "misconceptionId": "G4-INCOMPLETE:d15-D"
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STORY:d15-B",
        "description": "Chose \\(4 + 25 + 3 + 9\\)",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Added every number in the story, which gives \\(41\\) and never multiplies a count by its price.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d15-C",
        "description": "Chose \\((4 + 25) × (3 + 9)\\)",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the number to the price in each pair, \\((4 + 25) = 29\\) and \\((3 + 9) = 12\\), then multiplied, \\(29 × 12 = 348\\).",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d15-D",
        "description": "Chose \\((4 + 3) × 25 + 9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted all \\(7\\) things at ₹ \\(25\\), \\((4 + 3) × 25 = 175\\), and then added one price of \\(9\\) only.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "The fair sold \\(196\\) tickets on Saturday and \\(306\\) on Sunday. Ishaan rounds each number to the nearest hundred, then picks the exact total that fits. Which total is it?",
    "options": [
      {
        "text": "\\(110\\) tickets",
        "correct": false,
        "feedback": "Chose \\(110\\) tickets. Subtracted \\(196\\) from \\(306\\) instead of adding, so \\(306 − 196 = 110\\), which is far from the estimate of \\(500\\).",
        "misconceptionId": "G4-ROUND:d16-A"
      },
      {
        "text": "\\(502\\) tickets",
        "correct": true,
        "feedback": "Correct. \\(196\\) rounds to \\(200\\) and \\(306\\) rounds to \\(300\\), so the estimate is \\(200 + 300 = 500\\), and the exact sum \\(196 + 306 = 502\\) is the total that fits."
      },
      {
        "text": "\\(402\\) tickets",
        "correct": false,
        "feedback": "Chose \\(402\\) tickets. Added the columns but ignored the \\(1\\) carried from the tens, so \\(1 + 3 = 4\\) hundreds gave \\(402\\), which is a hundred below the estimate of \\(500\\).",
        "misconceptionId": "G4-ROUND:d16-C"
      },
      {
        "text": "\\(602\\) tickets",
        "correct": false,
        "feedback": "Chose \\(602\\) tickets. Carried the \\(1\\) hundred twice, so \\(1 + 3 + 1 + 1 = 6\\) hundreds gave \\(602\\), which is a hundred above the estimate of \\(500\\).",
        "misconceptionId": "G4-ROUND:d16-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d16-A",
        "description": "Chose \\(110\\) tickets",
        "rootCause": "Rounding or Significant Figures Error — Subtracted \\(196\\) from \\(306\\) instead of adding, so \\(306 − 196 = 110\\), which is far from the estimate of \\(500\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d16-C",
        "description": "Chose \\(402\\) tickets",
        "rootCause": "Rounding or Significant Figures Error — Added the columns but ignored the \\(1\\) carried from the tens, so \\(1 + 3 = 4\\) hundreds gave \\(402\\), which is a hundred below the estimate of \\(500\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d16-D",
        "description": "Chose \\(602\\) tickets",
        "rootCause": "Rounding or Significant Figures Error — Carried the \\(1\\) hundred twice, so \\(1 + 3 + 1 + 1 = 6\\) hundreds gave \\(602\\), which is a hundred above the estimate of \\(500\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Kavya plans her visit to the school fair. Plan A is \\(4\\) rides at ₹ \\(38\\) each. Plan B is \\(3\\) rides at ₹ \\(46\\) each. Which plan costs less, and by how much?",
    "options": [
      {
        "text": "Plan A, by ₹ \\(14\\)",
        "correct": false,
        "feedback": "Chose Plan A, by ₹ \\(14\\). Found both costs, \\(4 × 38 = 152\\) and \\(3 × 46 = 138\\), but named the larger cost as the one that costs less.",
        "misconceptionId": "G4-COMPARE:d17-A"
      },
      {
        "text": "Plan A, by ₹ \\(8\\)",
        "correct": false,
        "feedback": "Chose Plan A, by ₹ \\(8\\). Compared the price of one ride in each plan, \\(46 − 38 = 8\\), and forgot to multiply by the number of rides.",
        "misconceptionId": "G4-COMPARE:d17-B"
      },
      {
        "text": "Plan B, by ₹ \\(26\\)",
        "correct": false,
        "feedback": "Chose Plan B, by ₹ \\(26\\). Subtracted \\(152 − 138\\) by taking the smaller digit from the larger in the ones column, \\(8 − 2 = 6\\), which gave \\(26\\).",
        "misconceptionId": "G4-COMPARE:d17-C"
      },
      {
        "text": "Plan B, by ₹ \\(14\\)",
        "correct": true,
        "feedback": "Correct. Plan A costs \\(4 × 38 = 152\\) and Plan B costs \\(3 × 46 = 138\\), so Plan B is cheaper by \\(152 − 138 = 14\\) rupees."
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d17-A",
        "description": "Chose Plan A, by ₹ \\(14\\)",
        "rootCause": "Values Not Actually Compared — Found both costs, \\(4 × 38 = 152\\) and \\(3 × 46 = 138\\), but named the larger cost as the one that costs less.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-COMPARE:d17-B",
        "description": "Chose Plan A, by ₹ \\(8\\)",
        "rootCause": "Values Not Actually Compared — Compared the price of one ride in each plan, \\(46 − 38 = 8\\), and forgot to multiply by the number of rides.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-COMPARE:d17-C",
        "description": "Chose Plan B, by ₹ \\(26\\)",
        "rootCause": "Values Not Actually Compared — Subtracted \\(152 − 138\\) by taking the smaller digit from the larger in the ones column, \\(8 − 2 = 6\\), which gave \\(26\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The school sports field is \\(45\\) metres long and \\(25\\) metres wide. Arjun runs twice all the way round it. How far does he run?",
    "options": [
      {
        "text": "\\(140\\) metres",
        "correct": false,
        "feedback": "Chose \\(140\\) metres. Found the distance once round, \\((45 + 25) × 2 = 140\\), and forgot that he runs twice round.",
        "misconceptionId": "G4-ROUND:d18-A"
      },
      {
        "text": "\\(280\\) metres",
        "correct": true,
        "feedback": "Correct. Once round is \\((45 + 25) × 2 = 140\\) metres, and twice round is \\(140 × 2 = 280\\) metres."
      },
      {
        "text": "\\(190\\) metres",
        "correct": false,
        "feedback": "Chose \\(190\\) metres. Ignored the brackets, \\(45 + 25 × 2 = 95\\), and doubled that for the second time round, \\(95 × 2 = 190\\).",
        "misconceptionId": "G4-BRACKETS:d18-C"
      },
      {
        "text": "\\(1\\),\\(125\\) metres",
        "correct": false,
        "feedback": "Chose \\(1\\),\\(125\\) metres. Multiplied the length by the width, \\(45 × 25 = 1\\),\\(125\\), which is the area and not a distance run.",
        "misconceptionId": "G4-OTHER:d18-D"
      }
    ],
    "backward": "Perimeter and area, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d18-A",
        "description": "Chose \\(140\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Found the distance once round, \\((45 + 25) × 2 = 140\\), and forgot that he runs twice round.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-BRACKETS:d18-C",
        "description": "Chose \\(190\\) metres",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(45 + 25 × 2 = 95\\), and doubled that for the second time round, \\(95 × 2 = 190\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-OTHER:d18-D",
        "description": "Chose \\(1\\),\\(125\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the length by the width, \\(45 × 25 = 1\\),\\(125\\), which is the area and not a distance run.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Tara works out \\((12 + 24) ÷ (4 − 1)\\) to share her quiz team's points. How many points is that?",
    "options": [
      {
        "text": "\\(12\\) points",
        "correct": true,
        "feedback": "Correct. Work each bracket first, \\(12 + 24 = 36\\) and \\(4 − 1 = 3\\), and then \\(36 ÷ 3 = 12\\)."
      },
      {
        "text": "\\(36\\) points",
        "correct": false,
        "feedback": "Chose \\(36\\) points. Worked the first bracket, \\(12 + 24 = 36\\), and stopped before dividing by the second bracket.",
        "misconceptionId": "G4-BRACKETS:d19-B"
      },
      {
        "text": "\\(9\\) points",
        "correct": false,
        "feedback": "Chose \\(9\\) points. Divided the \\(36\\) by \\(4\\), \\(36 ÷ 4 = 9\\), and left the − \\(1\\) out of the second bracket.",
        "misconceptionId": "G4-BRACKETS:d19-C"
      },
      {
        "text": "\\(17\\) points",
        "correct": false,
        "feedback": "Chose \\(17\\) points. Ignored the brackets and divided first, \\(24 ÷ 4 = 6\\), then worked \\(12 + 6 = 18\\) and \\(18 − 1 = 17\\).",
        "misconceptionId": "G4-BRACKETS:d19-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d19-B",
        "description": "Chose \\(36\\) points",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the first bracket, \\(12 + 24 = 36\\), and stopped before dividing by the second bracket.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d19-C",
        "description": "Chose \\(9\\) points",
        "rootCause": "Brackets Not Worked First (Order of Working) — Divided the \\(36\\) by \\(4\\), \\(36 ÷ 4 = 9\\), and left the − \\(1\\) out of the second bracket.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d19-D",
        "description": "Chose \\(17\\) points",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and divided first, \\(24 ÷ 4 = 6\\), then worked \\(12 + 6 = 18\\) and \\(18 − 1 = 17\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Rohan reads a train table: Coach \\(1\\) has \\(15\\) empty seats, Coach \\(2\\) has \\(20\\) and Coach \\(3\\) has \\(25\\). Then \\(18\\) people board. How many empty seats are left?",
    "options": [
      {
        "text": "\\(60\\) seats",
        "correct": false,
        "feedback": "Chose \\(60\\) seats. Added the three rows, \\(15 + 20 + 25 = 60\\), and did not take away the \\(18\\) people who board.",
        "misconceptionId": "G4-STOPPED:d20-A"
      },
      {
        "text": "\\(32\\) seats",
        "correct": false,
        "feedback": "Chose \\(32\\) seats. Read Coach \\(3\\) as \\(15\\) seats, the same as Coach \\(1\\), so \\(15 + 20 + 15 = 50\\) and \\(50 − 18 = 32\\).",
        "misconceptionId": "G4-OTHER:d20-B"
      },
      {
        "text": "\\(42\\) seats",
        "correct": true,
        "feedback": "Correct. The three coaches have \\(15 + 20 + 25 = 60\\) empty seats, and after \\(18\\) people board, \\(60 − 18 = 42\\) seats are left."
      },
      {
        "text": "\\(17\\) seats",
        "correct": false,
        "feedback": "Chose \\(17\\) seats. Left out Coach \\(3\\), \\(15 + 20 = 35\\), and then took away the people, \\(35 − 18 = 17\\).",
        "misconceptionId": "G4-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Reading a table, from Chapter 11.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d20-A",
        "description": "Chose \\(60\\) seats",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the three rows, \\(15 + 20 + 25 = 60\\), and did not take away the \\(18\\) people who board.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OTHER:d20-B",
        "description": "Chose \\(32\\) seats",
        "rootCause": "Not Yet Grouped (Grade 4) — Read Coach \\(3\\) as \\(15\\) seats, the same as Coach \\(1\\), so \\(15 + 20 + 15 = 50\\) and \\(50 − 18 = 32\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d20-D",
        "description": "Chose \\(17\\) seats",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out Coach \\(3\\), \\(15 + 20 = 35\\), and then took away the people, \\(35 − 18 = 17\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Arjun's school hires \\(3\\) buses with \\(54\\) children in each bus. \\(7\\) teachers follow in a car. How many people go on the trip?",
    "options": [
      {
        "text": "\\(162\\) people",
        "correct": false,
        "feedback": "Chose \\(162\\) people. Found the children in the buses, \\(3 × 54 = 162\\), and left out the \\(7\\) teachers in the car.",
        "misconceptionId": "G4-INCOMPLETE:d21-A"
      },
      {
        "text": "\\(183\\) people",
        "correct": false,
        "feedback": "Chose \\(183\\) people. Added the \\(7\\) teachers to one bus first, \\(54 + 7 = 61\\), then multiplied by the \\(3\\) buses, \\(3 × 61 = 183\\).",
        "misconceptionId": "G4-JOINTAKE:d21-B"
      },
      {
        "text": "\\(64\\) people",
        "correct": false,
        "feedback": "Chose \\(64\\) people. Put the buses, the children and the teachers together, \\(3 + 54 + 7 = 64\\), though each bus holds \\(54\\) children and not \\(1\\).",
        "misconceptionId": "G4-OTHER:d21-C"
      },
      {
        "text": "\\(169\\) people",
        "correct": true,
        "feedback": "Correct. The buses carry \\(3 × 54 = 162\\) children, and \\(162 + 7 = 169\\) people with the teachers."
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d21-A",
        "description": "Chose \\(162\\) people",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the children in the buses, \\(3 × 54 = 162\\), and left out the \\(7\\) teachers in the car.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d21-B",
        "description": "Chose \\(183\\) people",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the \\(7\\) teachers to one bus first, \\(54 + 7 = 61\\), then multiplied by the \\(3\\) buses, \\(3 × 61 = 183\\).",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-OTHER:d21-C",
        "description": "Chose \\(64\\) people",
        "rootCause": "Not Yet Grouped (Grade 4) — Put the buses, the children and the teachers together, \\(3 + 54 + 7 = 64\\), though each bus holds \\(54\\) children and not \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Imran adds three bus fares in rupees as \\((36 + 28) + 30\\). Sana regroups them as \\(36 + (28 + 30)\\). What total does Sana get?",
    "options": [
      {
        "text": "₹ \\(58\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(58\\). Worked only the bracket, \\(28 + 30 = 58\\), and gave its value as the whole answer without adding the \\(36\\).",
        "misconceptionId": "G4-BRACKETS:d22-A"
      },
      {
        "text": "₹ \\(66\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(66\\). Added \\(36\\) and \\(30\\) and left out the \\(28\\) inside the bracket, so \\(36 + 30 = 66\\).",
        "misconceptionId": "G4-BRACKETS:d22-B"
      },
      {
        "text": "₹ \\(94\\)",
        "correct": true,
        "feedback": "Correct. The bracket first: \\(28 + 30 = 58\\), then \\(36 + 58 = 94\\). Regrouping does not change a sum, so it matches \\((36 + 28) + 30 = 94\\)."
      },
      {
        "text": "₹ \\(96\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(96\\). Rounded \\(28\\) up to \\(30\\) inside the bracket, so \\(30 + 30 = 60\\) and \\(36 + 60 = 96\\), which is an estimate and not the exact total.",
        "misconceptionId": "G4-BRACKETS:d22-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d22-A",
        "description": "Chose ₹ \\(58\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked only the bracket, \\(28 + 30 = 58\\), and gave its value as the whole answer without adding the \\(36\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d22-B",
        "description": "Chose ₹ \\(66\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added \\(36\\) and \\(30\\) and left out the \\(28\\) inside the bracket, so \\(36 + 30 = 66\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d22-D",
        "description": "Chose ₹ \\(96\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Rounded \\(28\\) up to \\(30\\) inside the bracket, so \\(30 + 30 = 60\\) and \\(36 + 60 = 96\\), which is an estimate and not the exact total.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Sneha, a carpenter, sells \\(12\\) toy carts in the morning and \\(8\\) in the evening at ₹ \\(24\\) each. Her takings are \\((12 + 8)\\) × ₹ \\(24\\). She pays ₹ \\(190\\) for the wood. How much does she keep?",
    "options": [
      {
        "text": "₹ \\(290\\)",
        "correct": true,
        "feedback": "Correct. The bracket comes first, \\(12 + 8 = 20\\) carts, then \\(20 × 24 = 480\\), and \\(480 − 190 = 290\\) rupees."
      },
      {
        "text": "₹ \\(14\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(14\\). Ignored the brackets and multiplied first, \\(8 × 24 = 192\\), then \\(12 + 192 = 204\\), and \\(204 − 190 = 14\\).",
        "misconceptionId": "G4-BRACKETS:d23-B"
      },
      {
        "text": "₹ \\(98\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(98\\). Counted only the \\(12\\) morning carts, \\(12 × 24 = 288\\), and then \\(288 − 190 = 98\\).",
        "misconceptionId": "G4-INCOMPLETE:d23-C"
      },
      {
        "text": "₹ \\(310\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(310\\). Found the takings, \\(480\\), but in the tens column took the smaller digit from the larger, \\(9 − 8 = 1\\), so \\(480 − 190\\) came out as \\(310\\).",
        "misconceptionId": "G4-COMPARE:d23-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d23-B",
        "description": "Chose ₹ \\(14\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and multiplied first, \\(8 × 24 = 192\\), then \\(12 + 192 = 204\\), and \\(204 − 190 = 14\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-C",
        "description": "Chose ₹ \\(98\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the \\(12\\) morning carts, \\(12 × 24 = 288\\), and then \\(288 − 190 = 98\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-COMPARE:d23-D",
        "description": "Chose ₹ \\(310\\)",
        "rootCause": "Values Not Actually Compared — Found the takings, \\(480\\), but in the tens column took the smaller digit from the larger, \\(9 − 8 = 1\\), so \\(480 − 190\\) came out as \\(310\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Rohan books autos so that \\(20\\) guests can reach a wedding hall. Each auto seats \\(4\\) guests and costs ₹ \\(175\\). How much do the autos cost in all?",
    "options": [
      {
        "text": "₹ \\(3\\),\\(500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\),\\(500\\). Multiplied the \\(20\\) guests by the cost, \\(20 × 175 = 3\\),\\(500\\), as if every guest needed a whole auto.",
        "misconceptionId": "G4-OTHER:d24-A"
      },
      {
        "text": "₹ \\(875\\)",
        "correct": true,
        "feedback": "Correct. \\(20 ÷ 4 = 5\\) autos are needed, and \\(5 × 175 = 875\\) rupees."
      },
      {
        "text": "₹ \\(700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(700\\). Multiplied the \\(4\\) seats by the cost, \\(4 × 175 = 700\\), which pays for \\(4\\) autos and not the \\(5\\) that are needed.",
        "misconceptionId": "G4-OTHER:d24-C"
      },
      {
        "text": "₹ \\(180\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(180\\). Added the \\(5\\) autos to the cost of one auto, \\(175 + 5 = 180\\), instead of multiplying.",
        "misconceptionId": "G4-OPSWAP:d24-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d24-A",
        "description": "Chose ₹ \\(3\\),\\(500\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the \\(20\\) guests by the cost, \\(20 × 175 = 3\\),\\(500\\), as if every guest needed a whole auto.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d24-C",
        "description": "Chose ₹ \\(700\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the \\(4\\) seats by the cost, \\(4 × 175 = 700\\), which pays for \\(4\\) autos and not the \\(5\\) that are needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:d24-D",
        "description": "Chose ₹ \\(180\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(5\\) autos to the cost of one auto, \\(175 + 5 = 180\\), instead of multiplying.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Imran packs a pencil box and writes \\(18 − 3 × 4\\), and then \\((18 − 3) × 4\\). How many more pencils does the second total show than the first?",
    "options": [
      {
        "text": "\\(60\\) pencils",
        "correct": false,
        "feedback": "Chose \\(60\\) pencils. Stopped after the second calculation, \\(18 − 3 = 15\\) and \\(15 × 4 = 60\\), and did not take the first answer away from it.",
        "misconceptionId": "G4-STOPPED:r1-A"
      },
      {
        "text": "\\(54\\) pencils",
        "correct": true,
        "feedback": "Correct. Without brackets, \\(3 × 4 = 12\\) and \\(18 − 12 = 6\\); with brackets, \\(18 − 3 = 15\\) and \\(15 × 4 = 60\\); the difference is \\(60 − 6 = 54\\)."
      },
      {
        "text": "\\(12\\) pencils",
        "correct": false,
        "feedback": "Chose \\(12\\) pencils. Worked only the multiplication, \\(3 × 4 = 12\\), and gave that as the gap between the two answers.",
        "misconceptionId": "G4-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(0\\) pencils",
        "correct": false,
        "feedback": "Chose \\(0\\) pencils. Worked the first calculation from left to right, \\(18 − 3 = 15\\) and \\(15 × 4 = 60\\), so both answers came out the same and there was no gap.",
        "misconceptionId": "G4-BRACKETS:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the same numbers with and without brackets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r1-A",
        "description": "Chose \\(60\\) pencils",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Stopped after the second calculation, \\(18 − 3 = 15\\) and \\(15 × 4 = 60\\), and did not take the first answer away from it.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r1-C",
        "description": "Chose \\(12\\) pencils",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked only the multiplication, \\(3 × 4 = 12\\), and gave that as the gap between the two answers.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-BRACKETS:r1-D",
        "description": "Chose \\(0\\) pencils",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the first calculation from left to right, \\(18 − 3 = 15\\) and \\(15 × 4 = 60\\), so both answers came out the same and there was no gap.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Imran has some boxes of sweets for a wedding. He buys as many again and then gives \\(18\\) boxes to guests. Now \\(90\\) boxes are left. How many boxes did he start with?",
    "options": [
      {
        "text": "\\(72\\) boxes",
        "correct": false,
        "feedback": "Chose \\(72\\) boxes. Took away \\(18\\) instead of adding it back, \\(90 − 18 = 72\\), and then stopped without halving.",
        "misconceptionId": "G4-OPSWAP:r2-A"
      },
      {
        "text": "\\(63\\) boxes",
        "correct": false,
        "feedback": "Chose \\(63\\) boxes. Halved first, \\(90 ÷ 2 = 45\\), and then added \\(18\\), \\(45 + 18 = 63\\), which undoes the steps in the wrong order.",
        "misconceptionId": "G4-INVERSE:r2-B"
      },
      {
        "text": "\\(108\\) boxes",
        "correct": false,
        "feedback": "Chose \\(108\\) boxes. Added the \\(18\\) back, \\(90 + 18 = 108\\), and forgot to halve to undo buying as many again.",
        "misconceptionId": "G4-INVERSE:r2-C"
      },
      {
        "text": "\\(54\\) boxes",
        "correct": true,
        "feedback": "Correct. Undo the steps in the reverse order: add back the guests' boxes, \\(90 + 18 = 108\\), then halve, \\(108 ÷ 2 = 54\\) boxes."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working backwards by undoing the steps in the reverse order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r2-A",
        "description": "Chose \\(72\\) boxes",
        "rootCause": "Wrong Operation Substituted — Took away \\(18\\) instead of adding it back, \\(90 − 18 = 72\\), and then stopped without halving.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INVERSE:r2-B",
        "description": "Chose \\(63\\) boxes",
        "rootCause": "Inverse Operation Not Used to Check — Halved first, \\(90 ÷ 2 = 45\\), and then added \\(18\\), \\(45 + 18 = 63\\), which undoes the steps in the wrong order.",
        "remediation": "Check a sum by taking one part from the total, and a difference by adding; to work back, undo each change with its inverse."
      },
      {
        "misconceptionId": "G4-INVERSE:r2-C",
        "description": "Chose \\(108\\) boxes",
        "rootCause": "Inverse Operation Not Used to Check — Added the \\(18\\) back, \\(90 + 18 = 108\\), and forgot to halve to undo buying as many again.",
        "remediation": "Check a sum by taking one part from the total, and a difference by adding; to work back, undo each change with its inverse."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "A wedding caterer has \\(40\\) stacks of plates. Kavya finds \\(3\\) stacks cracked and sets them aside. Each stack has \\(7\\) plates. How many plates can be used?",
    "options": [
      {
        "text": "\\(19\\) plates",
        "correct": false,
        "feedback": "Chose \\(19\\) plates. Took the \\(3\\) cracked stacks off first, multiplying before the bracket, \\(3 × 7 = 21\\), so \\(40 − 21 = 19\\).",
        "misconceptionId": "G4-BRACKETS:r3-A"
      },
      {
        "text": "\\(280\\) plates",
        "correct": false,
        "feedback": "Chose \\(280\\) plates. Found all the plates, \\(40 × 7 = 280\\), and forgot to take the cracked stacks away.",
        "misconceptionId": "G4-STOPPED:r3-B"
      },
      {
        "text": "\\(259\\) plates",
        "correct": true,
        "feedback": "Correct. The good stacks first, \\((40 − 3) = 37\\) stacks, and then \\((40 − 3) × 7 = 259\\) plates."
      },
      {
        "text": "\\(277\\) plates",
        "correct": false,
        "feedback": "Chose \\(277\\) plates. Took away \\(3\\) plates instead of \\(3\\) stacks, \\(280 − 3 = 277\\), after finding \\(40 × 7 = 280\\).",
        "misconceptionId": "G4-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding the two parts inside brackets first and then multiplying by the size of each group.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r3-A",
        "description": "Chose \\(19\\) plates",
        "rootCause": "Brackets Not Worked First (Order of Working) — Took the \\(3\\) cracked stacks off first, multiplying before the bracket, \\(3 × 7 = 21\\), so \\(40 − 21 = 19\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-STOPPED:r3-B",
        "description": "Chose \\(280\\) plates",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found all the plates, \\(40 × 7 = 280\\), and forgot to take the cracked stacks away.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:r3-D",
        "description": "Chose \\(277\\) plates",
        "rootCause": "Wrong Operation Substituted — Took away \\(3\\) plates instead of \\(3\\) stacks, \\(280 − 3 = 277\\), after finding \\(40 × 7 = 280\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Raju fills \\(7\\) sacks of \\(40\\) kilograms each. He sells \\(60\\) kilograms and adds \\(150\\) kilograms from the store. Step 1: \\(7 × 40 = 280\\). Step 2: \\(280 − 60 = 230\\). Step 3: \\(230 + 150 = 380\\). Which step is wrong?",
    "options": [
      {
        "text": "Step 2, where \\(280 − 60\\) is worked",
        "correct": true,
        "feedback": "Correct. Step 2 is wrong: \\(280 − 60 = 220\\), not \\(230\\), so the right total is \\(220 + 150 = 370\\) kilograms."
      },
      {
        "text": "Step 1, where \\(7 × 40\\) is worked",
        "correct": false,
        "feedback": "Chose Step 1. Read \\(7 × 40\\) as \\(7 + 40 = 47\\) and thought \\(280\\) was too big, but seven sacks of \\(40\\) kilograms do make \\(280\\) kilograms.",
        "misconceptionId": "G4-STEP:r4-B"
      },
      {
        "text": "Step 3, where \\(230 + 150\\) is worked",
        "correct": false,
        "feedback": "Chose Step 3. Thought the \\(150\\) kilograms from the store should be taken away, but the story says they are added, so \\(230 + 150\\) is a fair step.",
        "misconceptionId": "G4-STORY:r4-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Saw that each line follows from the line before it and did not test the subtraction, where \\(280 − 60\\) is \\(220\\) and not \\(230\\).",
        "misconceptionId": "G4-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the one wrong step in a short working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r4-B",
        "description": "Chose Step 1, where \\(7 × 40\\) is worked",
        "rootCause": "Error Location Misidentified — Read \\(7 × 40\\) as \\(7 + 40 = 47\\) and thought \\(280\\) was too big, but seven sacks of \\(40\\) kilograms do make \\(280\\) kilograms.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STORY:r4-C",
        "description": "Chose Step 3, where \\(230 + 150\\) is worked",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Thought the \\(150\\) kilograms from the store should be taken away, but the story says they are added, so \\(230 + 150\\) is a fair step.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      },
      {
        "misconceptionId": "G4-OTHER:r4-D",
        "description": "Chose No step is wrong",
        "rootCause": "Not Yet Grouped (Grade 4) — Saw that each line follows from the line before it and did not test the subtraction, where \\(280 − 60\\) is \\(220\\) and not \\(230\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Asha books \\(3\\) train tickets at ₹ \\(250\\) each and pays a ₹ \\(50\\) booking fee. She gives a ₹ \\(1\\),\\(000\\) note. How much change does she get?",
    "options": [
      {
        "text": "₹ \\(250\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(250\\). Found the tickets, \\(3 × 250 = 750\\), and took them from the note, \\(1\\),\\(000 − 750 = 250\\), but left out the ₹ \\(50\\) fee.",
        "misconceptionId": "G4-INCOMPLETE:r5-A"
      },
      {
        "text": "₹ \\(200\\)",
        "correct": true,
        "feedback": "Correct. The tickets cost \\(3 × 250 = 750\\), the bill is \\(750 + 50 = 800\\), and the change is \\(1\\),\\(000 − 800 = 200\\) rupees."
      },
      {
        "text": "₹ \\(100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(100\\). Multiplied the fee by \\(3\\) as well, \\(50 × 3 = 150\\), so the bill was \\(750 + 150 = 900\\) and the change \\(1\\),\\(000 − 900 = 100\\).",
        "misconceptionId": "G4-OTHER:r5-C"
      },
      {
        "text": "₹ \\(700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(700\\). Paid for one ticket only, \\(1\\),\\(000 − 250 = 750\\) and \\(750 − 50 = 700\\), and forgot the other two tickets.",
        "misconceptionId": "G4-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the change from a bill made of equal tickets and one extra cost.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r5-A",
        "description": "Chose ₹ \\(250\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the tickets, \\(3 × 250 = 750\\), and took them from the note, \\(1\\),\\(000 − 750 = 250\\), but left out the ₹ \\(50\\) fee.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:r5-C",
        "description": "Chose ₹ \\(100\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the fee by \\(3\\) as well, \\(50 × 3 = 150\\), so the bill was \\(750 + 150 = 900\\) and the change \\(1\\),\\(000 − 900 = 100\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r5-D",
        "description": "Chose ₹ \\(700\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paid for one ticket only, \\(1\\),\\(000 − 250 = 750\\) and \\(750 − 50 = 700\\), and forgot the other two tickets.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A builder's water pump is set to run for \\(90\\) minutes each morning, but Kabir switches it off \\(15\\) minutes early every day, for \\(4\\) days. How long does the pump run in all?",
    "options": [
      {
        "text": "\\(5\\) hours",
        "correct": true,
        "feedback": "Correct. One day is \\((90 − 15) = 75\\) minutes, \\(4\\) days are \\(75 × 4 = 300\\) minutes, and \\(300\\) minutes is \\(5\\) hours."
      },
      {
        "text": "\\(3\\) hours",
        "correct": false,
        "feedback": "Chose \\(3\\) hours. Worked \\((90 − 15) = 75\\) and \\(75 × 4 = 300\\) minutes, then changed to hours by dividing by \\(100\\) instead of \\(60\\).",
        "misconceptionId": "G4-WRONGOP:r6-B"
      },
      {
        "text": "\\(30\\) minutes",
        "correct": false,
        "feedback": "Chose \\(30\\) minutes. Ignored the brackets, \\(15 × 4 = 60\\) and \\(90 − 60 = 30\\) minutes, taking the \\(4\\) days off only the early switch-off.",
        "misconceptionId": "G4-BRACKETS:r6-C"
      },
      {
        "text": "\\(7\\) hours",
        "correct": false,
        "feedback": "Chose \\(7\\) hours. Added inside the bracket, \\((90 + 15) = 105\\), and \\(105 × 4 = 420\\) minutes, which is \\(7\\) hours.",
        "misconceptionId": "G4-BRACKETS:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a time with a bracket, multiplying by the days and changing minutes to hours.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r6-B",
        "description": "Chose \\(3\\) hours",
        "rootCause": "Wrong Operation Substituted — Worked \\((90 − 15) = 75\\) and \\(75 × 4 = 300\\) minutes, then changed to hours by dividing by \\(100\\) instead of \\(60\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-BRACKETS:r6-C",
        "description": "Chose \\(30\\) minutes",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(15 × 4 = 60\\) and \\(90 − 60 = 30\\) minutes, taking the \\(4\\) days off only the early switch-off.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r6-D",
        "description": "Chose \\(7\\) hours",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added inside the bracket, \\((90 + 15) = 105\\), and \\(105 × 4 = 420\\) minutes, which is \\(7\\) hours.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Kabir works out \\((48 − 6) ÷ (2 + 4)\\) to share sweets among his friends. How many sweets is that?",
    "options": [
      {
        "text": "\\(49\\) sweets",
        "correct": false,
        "feedback": "Chose \\(49\\) sweets. Divided \\(6 ÷ 2 = 3\\) before touching either bracket, then did \\(48 − 3 = 45\\) and \\(45 + 4 = 49\\).",
        "misconceptionId": "G4-BRACKETS:r7-A"
      },
      {
        "text": "\\(36\\) sweets",
        "correct": false,
        "feedback": "Chose \\(36\\) sweets. Worked both brackets, \\(42\\) and \\(6\\), and then subtracted them, \\(42 − 6 = 36\\), where the sign between the brackets is ÷.",
        "misconceptionId": "G4-BRACKETS:r7-B"
      },
      {
        "text": "\\(8\\) sweets",
        "correct": false,
        "feedback": "Chose \\(8\\) sweets. Divided \\(48\\) by the second bracket, \\(48 ÷ 6 = 8\\), and left the − \\(6\\) out of the first bracket.",
        "misconceptionId": "G4-BRACKETS:r7-C"
      },
      {
        "text": "\\(7\\) sweets",
        "correct": true,
        "feedback": "Correct. Work each bracket first, \\(48 − 6 = 42\\) and \\(2 + 4 = 6\\), and then \\(42 ÷ 6 = 7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing the value of one bracket by the value of another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r7-A",
        "description": "Chose \\(49\\) sweets",
        "rootCause": "Brackets Not Worked First (Order of Working) — Divided \\(6 ÷ 2 = 3\\) before touching either bracket, then did \\(48 − 3 = 45\\) and \\(45 + 4 = 49\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r7-B",
        "description": "Chose \\(36\\) sweets",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked both brackets, \\(42\\) and \\(6\\), and then subtracted them, \\(42 − 6 = 36\\), where the sign between the brackets is ÷.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r7-C",
        "description": "Chose \\(8\\) sweets",
        "rootCause": "Brackets Not Worked First (Order of Working) — Divided \\(48\\) by the second bracket, \\(48 ÷ 6 = 8\\), and left the − \\(6\\) out of the first bracket.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Arjun's school canteen sells a tiffin of one main, one side and one sweet, or a plain thali. There are \\(3\\) mains, \\(2\\) sides, \\(3\\) sweets and \\(3\\) kinds of thali. How many different meals can he buy?",
    "options": [
      {
        "text": "\\(18\\) meals",
        "correct": false,
        "feedback": "Chose \\(18\\) meals. Found the tiffins, \\(3 × 2 = 6\\) and \\(6 × 3 = 18\\), and forgot the thalis.",
        "misconceptionId": "G4-OTHER:r8-A"
      },
      {
        "text": "\\(12\\) meals",
        "correct": false,
        "feedback": "Chose \\(12\\) meals. Multiplied only the mains and the sides, \\(3 × 2 = 6\\), and then added the sweets and the thalis, \\(6 + 3 + 3 = 12\\).",
        "misconceptionId": "G4-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(21\\) meals",
        "correct": true,
        "feedback": "Correct. Each tiffin has one of each, \\(3 × 2 = 6\\) and \\(6 × 3 = 18\\), and the \\(3\\) thalis are added, \\(18 + 3 = 21\\) meals."
      },
      {
        "text": "\\(54\\) meals",
        "correct": false,
        "feedback": "Chose \\(54\\) meals. Multiplied the \\(3\\) kinds of thali in as well, \\(3 × 2 × 3 × 3 = 54\\), though a thali is bought alone.",
        "misconceptionId": "G4-OTHER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for listing outfits made from pairs and from items worn alone.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r8-A",
        "description": "Chose \\(18\\) meals",
        "rootCause": "Not Yet Grouped (Grade 4) — Found the tiffins, \\(3 × 2 = 6\\) and \\(6 × 3 = 18\\), and forgot the thalis.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r8-B",
        "description": "Chose \\(12\\) meals",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the mains and the sides, \\(3 × 2 = 6\\), and then added the sweets and the thalis, \\(6 + 3 + 3 = 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:r8-D",
        "description": "Chose \\(54\\) meals",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the \\(3\\) kinds of thali in as well, \\(3 × 2 × 3 × 3 = 54\\), though a thali is bought alone.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "The canteen cooks \\(4\\) trays with \\(28\\) rolls on each tray. After lunch Priya counts \\(9\\) rolls left. How many rolls were eaten?",
    "options": [
      {
        "text": "\\(112\\) rolls",
        "correct": false,
        "feedback": "Chose \\(112\\) rolls. Counted the rolls cooked, \\(4 × 28 = 112\\), and stopped before taking away the rolls that were left.",
        "misconceptionId": "G4-STOPPED:r9-A"
      },
      {
        "text": "\\(121\\) rolls",
        "correct": false,
        "feedback": "Chose \\(121\\) rolls. Put the left rolls on top of the rolls cooked, \\(112 + 9 = 121\\), where they should be taken away.",
        "misconceptionId": "G4-JOINTAKE:r9-B"
      },
      {
        "text": "\\(76\\) rolls",
        "correct": false,
        "feedback": "Chose \\(76\\) rolls. Took the left rolls from one tray only, \\(28 − 9 = 19\\), and then multiplied by the \\(4\\) trays, \\(4 × 19 = 76\\).",
        "misconceptionId": "G4-INCOMPLETE:r9-C"
      },
      {
        "text": "\\(103\\) rolls",
        "correct": true,
        "feedback": "Correct. The canteen cooked \\(4 × 28 = 112\\) rolls, and \\(112 − 9 = 103\\) rolls were eaten."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying the groups and then adding the extra people.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r9-A",
        "description": "Chose \\(112\\) rolls",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Counted the rolls cooked, \\(4 × 28 = 112\\), and stopped before taking away the rolls that were left.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r9-B",
        "description": "Chose \\(121\\) rolls",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Put the left rolls on top of the rolls cooked, \\(112 + 9 = 121\\), where they should be taken away.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r9-C",
        "description": "Chose \\(76\\) rolls",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the left rolls from one tray only, \\(28 − 9 = 19\\), and then multiplied by the \\(4\\) trays, \\(4 × 19 = 76\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "A shopkeeper has ₹ \\(510\\) and pays ₹ \\(296\\) for rice. Rohan rounds each amount to the nearest hundred, then picks the exact amount left. Which amount is it?",
    "options": [
      {
        "text": "₹ \\(806\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(806\\). Added \\(296\\) to \\(510\\) instead of taking it away, so \\(510 + 296 = 806\\), which is far from the estimate of \\(200\\).",
        "misconceptionId": "G4-ROUND:r10-A"
      },
      {
        "text": "₹ \\(200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(200\\). Gave the estimate \\(500 − 300 = 200\\) as the exact amount, but an estimate only shows the size of the answer.",
        "misconceptionId": "G4-ESTIMATE:r10-B"
      },
      {
        "text": "₹ \\(214\\)",
        "correct": true,
        "feedback": "Correct. \\(510\\) rounds to \\(500\\) and \\(296\\) rounds to \\(300\\), so the estimate is \\(500 − 300 = 200\\), and the exact amount \\(510 − 296 = 214\\) is the one that fits."
      },
      {
        "text": "₹ \\(314\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(314\\). Borrowed from the tens but left the hundreds digit as \\(5\\), so \\(5 − 2 = 3\\) hundreds gave \\(314\\) instead of \\(214\\).",
        "misconceptionId": "G4-WRONGOP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating first and then picking the exact total that fits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r10-A",
        "description": "Chose ₹ \\(806\\)",
        "rootCause": "Rounding or Significant Figures Error — Added \\(296\\) to \\(510\\) instead of taking it away, so \\(510 + 296 = 806\\), which is far from the estimate of \\(200\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ESTIMATE:r10-B",
        "description": "Chose ₹ \\(200\\)",
        "rootCause": "Estimate and Exact Answer Mixed Up — Gave the estimate \\(500 − 300 = 200\\) as the exact amount, but an estimate only shows the size of the answer.",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      },
      {
        "misconceptionId": "G4-WRONGOP:r10-D",
        "description": "Chose ₹ \\(314\\)",
        "rootCause": "Wrong Operation Substituted — Borrowed from the tens but left the hundreds digit as \\(5\\), so \\(5 − 2 = 3\\) hundreds gave \\(314\\) instead of \\(214\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Kabir feeds \\(25\\) guests on Friday and \\(15\\) on Saturday at ₹ \\(50\\) a plate, so the plates cost ₹ \\(50 × (25 + 15)\\). He also pays ₹ \\(300\\) for flowers. What is his total?",
    "options": [
      {
        "text": "₹ \\(2\\),\\(000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\),\\(000\\). Worked the bracket and multiplied, \\(50 × 40 = 2\\),\\(000\\), but left out the ₹ \\(300\\) for flowers.",
        "misconceptionId": "G4-BRACKETS:r11-A"
      },
      {
        "text": "₹ \\(2\\),\\(300\\)",
        "correct": true,
        "feedback": "Correct. The bracket comes first, \\(25 + 15 = 40\\) guests, then \\(50 × 40 = 2\\),\\(000\\), and \\(2\\),\\(000 + 300 = 2\\),\\(300\\) rupees."
      },
      {
        "text": "₹ \\(1\\),\\(565\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\),\\(565\\). Multiplied \\(50 × 25 = 1\\),\\(250\\) and left the bracket unworked, then added the \\(15\\) and the flowers, \\(1\\),\\(250 + 15 + 300 = 1\\),\\(565\\).",
        "misconceptionId": "G4-BRACKETS:r11-C"
      },
      {
        "text": "₹ \\(340\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(340\\). Worked the bracket, \\(25 + 15 = 40\\), and added the flowers, \\(40 + 300 = 340\\), instead of multiplying by the plate price.",
        "misconceptionId": "G4-BRACKETS:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working a bracket first and then using its value in a money problem.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r11-A",
        "description": "Chose ₹ \\(2\\),\\(000\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket and multiplied, \\(50 × 40 = 2\\),\\(000\\), but left out the ₹ \\(300\\) for flowers.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r11-C",
        "description": "Chose ₹ \\(1\\),\\(565\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Multiplied \\(50 × 25 = 1\\),\\(250\\) and left the bracket unworked, then added the \\(15\\) and the flowers, \\(1\\),\\(250 + 15 + 300 = 1\\),\\(565\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r11-D",
        "description": "Chose ₹ \\(340\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(25 + 15 = 40\\), and added the flowers, \\(40 + 300 = 340\\), instead of multiplying by the plate price.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A wedding tent floor is \\(32\\) metres long and \\(18\\) metres wide. Sana walks three times all the way round it. How far does she walk?",
    "options": [
      {
        "text": "\\(300\\) metres",
        "correct": true,
        "feedback": "Correct. Once round is \\((32 + 18) × 2 = 100\\) metres, and three times round is \\(100 × 3 = 300\\) metres."
      },
      {
        "text": "\\(200\\) metres",
        "correct": false,
        "feedback": "Chose \\(200\\) metres. Found once round, \\((32 + 18) × 2 = 100\\), and doubled it for two rounds, \\(100 × 2 = 200\\), instead of three.",
        "misconceptionId": "G4-ROUND:r12-B"
      },
      {
        "text": "\\(150\\) metres",
        "correct": false,
        "feedback": "Chose \\(150\\) metres. Added the sides, \\((32 + 18) = 50\\), and multiplied by the \\(3\\) rounds, \\(50 × 3 = 150\\), but never doubled for the two lengths and two widths.",
        "misconceptionId": "G4-ROUND:r12-C"
      },
      {
        "text": "\\(576\\) metres",
        "correct": false,
        "feedback": "Chose \\(576\\) metres. Multiplied the length by the width, \\(32 × 18 = 576\\), which is the area and not a distance walked.",
        "misconceptionId": "G4-OTHER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a bracket for the two sides, doubled for once round, then multiplied by the number of rounds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r12-B",
        "description": "Chose \\(200\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Found once round, \\((32 + 18) × 2 = 100\\), and doubled it for two rounds, \\(100 × 2 = 200\\), instead of three.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:r12-C",
        "description": "Chose \\(150\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Added the sides, \\((32 + 18) = 50\\), and multiplied by the \\(3\\) rounds, \\(50 × 3 = 150\\), but never doubled for the two lengths and two widths.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-OTHER:r12-D",
        "description": "Chose \\(576\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the length by the width, \\(32 × 18 = 576\\), which is the area and not a distance walked.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
  title: "Order of Operations and Problem Solving — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Brackets and the order of operations, one-step and two-step word problems, multi-step problems with money and measures, strategies and systems, and checking answers — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with questions that take two or three steps instead of one. It is untimed. Write your working on paper before you choose. Brackets are written round a calculation, like (3 + 4) × 2, and you work the bracket first. Every number is a whole number, money is in whole rupees, and every question is described in words: there are no pictures.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
