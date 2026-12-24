// Order of Operations and Problem Solving — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch12-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch12OperationsProblemSolvingL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-12-operations-problem-solving";
const CHAPTER_NAME = "Order of Operations and Problem Solving";
const LEVEL = 1;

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
    "question": "Ananya's quiz sheet asks her to work out \\((4 + 8) × 2\\). What is the answer?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Ignored the brackets and multiplied first, \\(8 × 2 = 16\\), then added, \\(4 + 16 = 20\\), although the bracket is worked before anything else.",
        "misconceptionId": "G4-BRACKETS:w1-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Worked the bracket, \\(4 + 8 = 12\\), and stopped there without multiplying that \\(12\\) by \\(2\\).",
        "misconceptionId": "G4-BRACKETS:w1-B"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. Brackets first: \\(4 + 8 = 12\\), and then \\(12 × 2 = 24\\)."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Added up all three numbers, \\(4 + 8 + 2 = 14\\), where the sign outside the bracket says to multiply.",
        "misconceptionId": "G4-BRACKETS:w1-D"
      }
    ],
    "retryHint": "Work out the sum inside the brackets first, and then use that one number with the sign outside.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:w1-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and multiplied first, \\(8 × 2 = 16\\), then added, \\(4 + 16 = 20\\), although the bracket is worked before anything else.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w1-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(4 + 8 = 12\\), and stopped there without multiplying that \\(12\\) by \\(2\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w1-D",
        "description": "Chose \\(14\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added up all three numbers, \\(4 + 8 + 2 = 14\\), where the sign outside the bracket says to multiply.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Ishaan's team wins sports day points \\(9\\), \\(15\\), \\(21\\) and \\(27\\) in four races. The numbers follow one rule. What number comes next?",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Added \\(3\\) to \\(27\\), which is only half of the gap, when each number is \\(6\\) more than the one before.",
        "misconceptionId": "G4-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(33\\)",
        "correct": true,
        "feedback": "Correct. Each number is \\(6\\) more than the one before, so the next is \\(27 + 6 = 33\\)."
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Doubled the last number, \\(27 × 2 = 54\\), when the rule is to add the same gap each time.",
        "misconceptionId": "G4-OTHER:w2-C"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Added the first number to the last, \\(27 + 9 = 36\\), instead of adding the gap of \\(6\\).",
        "misconceptionId": "G4-OPSWAP:w2-D"
      }
    ],
    "retryHint": "Find how much the numbers go up by each time, then add that to the last number.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w2-A",
        "description": "Chose \\(30\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(3\\) to \\(27\\), which is only half of the gap, when each number is \\(6\\) more than the one before.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:w2-C",
        "description": "Chose \\(54\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Doubled the last number, \\(27 × 2 = 54\\), when the rule is to add the same gap each time.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:w2-D",
        "description": "Chose \\(36\\)",
        "rootCause": "Wrong Operation Substituted — Added the first number to the last, \\(27 + 9 = 36\\), instead of adding the gap of \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Kavya packs \\(5\\) samosas in each box at the school canteen. She fills \\(11\\) boxes. How many samosas does she pack?",
    "options": [
      {
        "text": "\\(55\\) samosas",
        "correct": true,
        "feedback": "Correct. \\(11\\) boxes with \\(5\\) samosas in each make \\(11 × 5 = 55\\) samosas."
      },
      {
        "text": "\\(16\\) samosas",
        "correct": false,
        "feedback": "Chose \\(16\\) samosas. Added the samosas in a box to the number of boxes, \\(5 + 11 = 16\\), but every box has to be counted.",
        "misconceptionId": "G4-JOINTAKE:w3-B"
      },
      {
        "text": "\\(50\\) samosas",
        "correct": false,
        "feedback": "Chose \\(50\\) samosas. Split \\(11\\) into \\(10\\) and \\(1\\), worked \\(10 × 5 = 50\\) and left out the last box of \\(5\\).",
        "misconceptionId": "G4-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(6\\) samosas",
        "correct": false,
        "feedback": "Chose \\(6\\) samosas. Took the samosas in one box away from the number of boxes, \\(11 − 5 = 6\\), as if the boxes were being emptied.",
        "misconceptionId": "G4-OTHER:w3-D"
      }
    ],
    "retryHint": "Ask how many samosas are in one box and how many equal boxes there are.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:w3-B",
        "description": "Chose \\(16\\) samosas",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the samosas in a box to the number of boxes, \\(5 + 11 = 16\\), but every box has to be counted.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w3-C",
        "description": "Chose \\(50\\) samosas",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Split \\(11\\) into \\(10\\) and \\(1\\), worked \\(10 × 5 = 50\\) and left out the last box of \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:w3-D",
        "description": "Chose \\(6\\) samosas",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the samosas in one box away from the number of boxes, \\(11 − 5 = 6\\), as if the boxes were being emptied.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Tara's shop bill is ₹ \\(418\\). To the nearest hundred, what is the bill?",
    "options": [
      {
        "text": "₹ \\(500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(500\\). Rounded up to the next hundred, but the \\(18\\) left over is less than \\(50\\), so \\(418\\) is nearer to \\(400\\) than to \\(500\\).",
        "misconceptionId": "G4-ROUND:w4-A"
      },
      {
        "text": "₹ \\(410\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(410\\). Dropped the \\(8\\) ones and kept the tens, which only changes the ones digit; the question asks for the nearest hundred.",
        "misconceptionId": "G4-WRONGQ:w4-B"
      },
      {
        "text": "₹ \\(420\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(420\\). Rounded \\(418\\) up to the nearest ten, but the question asks for the nearest hundred, not the nearest ten.",
        "misconceptionId": "G4-ROUND:w4-C"
      },
      {
        "text": "₹ \\(400\\)",
        "correct": true,
        "feedback": "Correct. \\(418\\) lies between \\(400\\) and \\(500\\), and the \\(18\\) left over is less than \\(50\\), so it is nearer to \\(400\\)."
      }
    ],
    "retryHint": "Find the two hundreds that \\(418\\) lies between, then see which of them is nearer.",
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w4-A",
        "description": "Chose ₹ \\(500\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded up to the next hundred, but the \\(18\\) left over is less than \\(50\\), so \\(418\\) is nearer to \\(400\\) than to \\(500\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-WRONGQ:w4-B",
        "description": "Chose ₹ \\(410\\)",
        "rootCause": "Wrong Value Reported — Dropped the \\(8\\) ones and kept the tens, which only changes the ones digit; the question asks for the nearest hundred.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ROUND:w4-C",
        "description": "Chose ₹ \\(420\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(418\\) up to the nearest ten, but the question asks for the nearest hundred, not the nearest ten.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Sana buys \\(6\\) raffle tickets at the school fair, ₹ \\(8\\) each. How much does she pay?",
    "options": [
      {
        "text": "₹ \\(14\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(14\\). Added the number of tickets and the price, \\(6 + 8 = 14\\), but equal tickets are found by multiplying.",
        "misconceptionId": "G4-EQUALGROUPS:w5-A"
      },
      {
        "text": "₹ \\(48\\)",
        "correct": true,
        "feedback": "Correct. Each ticket costs \\(8\\) rupees and there are \\(6\\) tickets, so \\(6 × 8 = 48\\) rupees."
      },
      {
        "text": "₹ \\(36\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(36\\). Multiplied the number of tickets by itself, \\(6 × 6 = 36\\), and never used the price of \\(8\\) rupees.",
        "misconceptionId": "G4-STOPPED:w5-C"
      },
      {
        "text": "₹ \\(64\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(64\\). Multiplied the price by itself, \\(8 × 8 = 64\\), and never used the number of tickets bought.",
        "misconceptionId": "G4-STOPPED:w5-D"
      }
    ],
    "retryHint": "Every ticket costs the same, so think of the price taken again and again, once for each ticket.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUALGROUPS:w5-A",
        "description": "Chose ₹ \\(14\\)",
        "rootCause": "Addition Instead of Multiplication for Equal Groups — Added the number of tickets and the price, \\(6 + 8 = 14\\), but equal tickets are found by multiplying.",
        "remediation": "Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group."
      },
      {
        "misconceptionId": "G4-STOPPED:w5-C",
        "description": "Chose ₹ \\(36\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied the number of tickets by itself, \\(6 × 6 = 36\\), and never used the price of \\(8\\) rupees.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-STOPPED:w5-D",
        "description": "Chose ₹ \\(64\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied the price by itself, \\(8 × 8 = 64\\), and never used the number of tickets bought.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Ishaan fills a big can with milk at the farm. Which unit should he use to measure how much milk the can holds?",
    "options": [
      {
        "text": "metres",
        "correct": false,
        "feedback": "Chose metres. Picked the unit for length, but the question asks how much the can holds, which is capacity.",
        "misconceptionId": "G4-WRONGQ:w6-A"
      },
      {
        "text": "grams",
        "correct": false,
        "feedback": "Chose grams. Picked the unit for mass, which tells how heavy something is and not how much a can holds.",
        "misconceptionId": "G4-WRONGQ:w6-B"
      },
      {
        "text": "litres",
        "correct": true,
        "feedback": "Correct. How much a can holds is its capacity, and capacity is measured in litres."
      },
      {
        "text": "kilometres",
        "correct": false,
        "feedback": "Chose kilometres. Picked the unit for long distances, which is far too large and measures length, not capacity.",
        "misconceptionId": "G4-OTHER:w6-D"
      }
    ],
    "retryHint": "Ask whether the number tells how long, how heavy or how much a container holds.",
    "backward": "Length, mass and capacity, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:w6-A",
        "description": "Chose metres",
        "rootCause": "Wrong Value Reported — Picked the unit for length, but the question asks how much the can holds, which is capacity.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGQ:w6-B",
        "description": "Chose grams",
        "rootCause": "Wrong Value Reported — Picked the unit for mass, which tells how heavy something is and not how much a can holds.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-OTHER:w6-D",
        "description": "Chose kilometres",
        "rootCause": "Not Yet Grouped (Grade 4) — Picked the unit for long distances, which is far too large and measures length, not capacity.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "In the canteen, Rohan works out \\(6 + 3 × 4\\). What is the answer?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Added first, \\(6 + 3 = 9\\), and then multiplied, \\(9 × 4 = 36\\), working from the left although multiplying comes before adding.",
        "misconceptionId": "G4-BRACKETS:w7-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Multiplied, \\(3 × 4 = 12\\), and stopped, so the \\(6\\) was never added to it.",
        "misconceptionId": "G4-STOPPED:w7-B"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added every number in the line, \\(6 + 3 + 4 = 13\\), and did no multiplying.",
        "misconceptionId": "G4-STORY:w7-C"
      },
      {
        "text": "\\(18\\)",
        "correct": true,
        "feedback": "Correct. There are no brackets, so multiply first, \\(3 × 4 = 12\\), and then add, \\(6 + 12 = 18\\)."
      }
    ],
    "retryHint": "With no brackets, decide which sign is worked before the plus sign.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:w7-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added first, \\(6 + 3 = 9\\), and then multiplied, \\(9 × 4 = 36\\), working from the left although multiplying comes before adding.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-STOPPED:w7-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied, \\(3 × 4 = 12\\), and stopped, so the \\(6\\) was never added to it.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-STORY:w7-C",
        "description": "Chose \\(13\\)",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Added every number in the line, \\(6 + 3 + 4 = 13\\), and did no multiplying.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Meera's pocket money is a bar of ₹ \\(60\\) split into ₹ \\(25\\) for a book and the rest for a pencil box. How much is the rest?",
    "options": [
      {
        "text": "₹ \\(35\\)",
        "correct": true,
        "feedback": "Correct. The whole bar is \\(60\\) and one part is \\(25\\), so the rest is \\(60 − 25 = 35\\) rupees."
      },
      {
        "text": "₹ \\(85\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(85\\). Joined the whole and the part, \\(60 + 25 = 85\\), when the rest is what is left after the part is taken from the whole.",
        "misconceptionId": "G4-JOINTAKE:w8-B"
      },
      {
        "text": "₹ \\(25\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(25\\). Gave the part for the book again, when the question asks for the other part of the bar.",
        "misconceptionId": "G4-WRONGQ:w8-C"
      },
      {
        "text": "₹ \\(30\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\). Halved the bar, \\(60 ÷ 2 = 30\\), as if both parts were the same size, but the book part is \\(25\\).",
        "misconceptionId": "G4-OTHER:w8-D"
      }
    ],
    "retryHint": "The two parts of the bar make the whole, so take the part you know away from the whole.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:w8-B",
        "description": "Chose ₹ \\(85\\)",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Joined the whole and the part, \\(60 + 25 = 85\\), when the rest is what is left after the part is taken from the whole.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-WRONGQ:w8-C",
        "description": "Chose ₹ \\(25\\)",
        "rootCause": "Wrong Value Reported — Gave the part for the book again, when the question asks for the other part of the bar.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-OTHER:w8-D",
        "description": "Chose ₹ \\(30\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Halved the bar, \\(60 ÷ 2 = 30\\), as if both parts were the same size, but the book part is \\(25\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "Sana has \\(48\\) cards for a game. She works out \\(48 ÷ (2 + 6)\\) to share them. How many cards is that?",
    "options": [
      {
        "text": "\\(30\\) cards",
        "correct": false,
        "feedback": "Chose \\(30\\) cards. Ignored the brackets and divided first, \\(48 ÷ 2 = 24\\), then added, \\(24 + 6 = 30\\), so the bracket was never worked first.",
        "misconceptionId": "G4-BRACKETS:d1-A"
      },
      {
        "text": "\\(6\\) cards",
        "correct": true,
        "feedback": "Correct. Brackets first: \\(2 + 6 = 8\\), and then \\(48 ÷ 8 = 6\\)."
      },
      {
        "text": "\\(8\\) cards",
        "correct": false,
        "feedback": "Chose \\(8\\) cards. Worked the bracket, \\(2 + 6 = 8\\), and stopped, so the \\(48\\) was never divided by it.",
        "misconceptionId": "G4-BRACKETS:d1-C"
      },
      {
        "text": "\\(56\\) cards",
        "correct": false,
        "feedback": "Chose \\(56\\) cards. Added the value of the bracket to \\(48\\), \\(48 + 8 = 56\\), where the sign outside the bracket is ÷.",
        "misconceptionId": "G4-BRACKETS:d1-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d1-A",
        "description": "Chose \\(30\\) cards",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and divided first, \\(48 ÷ 2 = 24\\), then added, \\(24 + 6 = 30\\), so the bracket was never worked first.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d1-C",
        "description": "Chose \\(8\\) cards",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(2 + 6 = 8\\), and stopped, so the \\(48\\) was never divided by it.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d1-D",
        "description": "Chose \\(56\\) cards",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added the value of the bracket to \\(48\\), \\(48 + 8 = 56\\), where the sign outside the bracket is ÷.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Ravi orders \\(5\\) trays of sweets at ₹ \\(60\\) a tray for a wedding and pays with ₹ \\(500\\). He wants to know his change. Which smaller problem should he solve first?",
    "options": [
      {
        "text": "Take ₹ \\(60\\) from ₹ \\(500\\): \\(500 − 60 = 440\\)",
        "correct": false,
        "feedback": "Chose \\(500 − 60 = 440\\). Took the price of one tray from the money, but he bought \\(5\\) trays, so the cost of all of them comes first.",
        "misconceptionId": "G4-OTHER:d2-A"
      },
      {
        "text": "Share ₹ \\(500\\) among the trays: \\(500 ÷ 5 = 100\\)",
        "correct": false,
        "feedback": "Chose \\(500 ÷ 5 = 100\\). Shared the money into \\(5\\) equal parts, which gives a share of ₹ \\(500\\) and not the cost of the trays.",
        "misconceptionId": "G4-OTHER:d2-B"
      },
      {
        "text": "Add the trays and the price: \\(5 + 60 = 65\\)",
        "correct": false,
        "feedback": "Chose \\(5 + 60 = 65\\). Added the number of trays to the price, which does not give a cost; equal trays are equal groups, so they are multiplied.",
        "misconceptionId": "G4-JOINTAKE:d2-C"
      },
      {
        "text": "Find the cost of \\(5\\) trays: \\(5 × 60 = 300\\)",
        "correct": true,
        "feedback": "Correct. The change needs the cost of all the trays first, \\(5 × 60 = 300\\) rupees, and then \\(500 − 300 = 200\\) rupees change."
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d2-A",
        "description": "Chose Take ₹ \\(60\\) from ₹ \\(500\\): \\(500 − 60 = 440\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the price of one tray from the money, but he bought \\(5\\) trays, so the cost of all of them comes first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d2-B",
        "description": "Chose Share ₹ \\(500\\) among the trays: \\(500 ÷ 5 = 100\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Shared the money into \\(5\\) equal parts, which gives a share of ₹ \\(500\\) and not the cost of the trays.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d2-C",
        "description": "Chose Add the trays and the price: \\(5 + 60 = 65\\)",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the number of trays to the price, which does not give a cost; equal trays are equal groups, so they are multiplied.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Rohan's school bus has \\(48\\) seats in rows of \\(4\\) seats. He wants to know how many rows the bus has. Which operation does he need, and why?",
    "options": [
      {
        "text": "Multiply, because each row has \\(4\\) seats and the rows are joined",
        "correct": false,
        "feedback": "Chose multiply. Multiplied the seats by the row size, \\(48 × 4 = 192\\), which is far more than the seats on the bus.",
        "misconceptionId": "G4-OTHER:d3-A"
      },
      {
        "text": "Subtract, because one row of \\(4\\) seats is taken away from \\(48\\)",
        "correct": false,
        "feedback": "Chose subtract. Took away one row only, \\(48 − 4 = 44\\), and stopped, so the number of rows was never counted.",
        "misconceptionId": "G4-STOPPED:d3-B"
      },
      {
        "text": "Divide, because the \\(48\\) seats are put into equal rows of \\(4\\)",
        "correct": true,
        "feedback": "Correct. Equal rows made from a total need sharing, so \\(48 ÷ 4 = 12\\) rows."
      },
      {
        "text": "Add, because the seats and the seats in a row are put together",
        "correct": false,
        "feedback": "Chose add. Put the seats and the row size together, \\(48 + 4 = 52\\), which counts neither rows nor seats.",
        "misconceptionId": "G4-EQUALGROUPS:d3-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d3-A",
        "description": "Chose Multiply, because each row has \\(4\\) seats and the rows are joined",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the seats by the row size, \\(48 × 4 = 192\\), which is far more than the seats on the bus.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STOPPED:d3-B",
        "description": "Chose Subtract, because one row of \\(4\\) seats is taken away from \\(48\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away one row only, \\(48 − 4 = 44\\), and stopped, so the number of rows was never counted.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-EQUALGROUPS:d3-D",
        "description": "Chose Add, because the seats and the seats in a row are put together",
        "rootCause": "Addition Instead of Multiplication for Equal Groups — Put the seats and the row size together, \\(48 + 4 = 52\\), which counts neither rows nor seats.",
        "remediation": "Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "The school fair sold \\(43\\) tickets in the morning. Diya rounds the number to the nearest ten to tell the headmaster. What does she say?",
    "options": [
      {
        "text": "\\(40\\) tickets",
        "correct": true,
        "feedback": "Correct. \\(43\\) lies between \\(40\\) and \\(50\\) and its \\(3\\) ones are fewer than \\(5\\), so it rounds down to \\(40\\)."
      },
      {
        "text": "\\(50\\) tickets",
        "correct": false,
        "feedback": "Chose \\(50\\) tickets. Rounded up to the next ten, but the \\(3\\) ones are fewer than \\(5\\), so \\(43\\) is nearer to \\(40\\) than to \\(50\\).",
        "misconceptionId": "G4-ROUND:d4-B"
      },
      {
        "text": "\\(45\\) tickets",
        "correct": false,
        "feedback": "Chose \\(45\\) tickets. Rounded to the nearest five, which is halfway between \\(40\\) and \\(50\\), but the question asks for the nearest ten.",
        "misconceptionId": "G4-ROUND:d4-C"
      },
      {
        "text": "\\(53\\) tickets",
        "correct": false,
        "feedback": "Chose \\(53\\) tickets. Added \\(10\\) to \\(43\\) as if rounding meant moving up by a ten, but a rounded number is a whole ten.",
        "misconceptionId": "G4-ROUND:d4-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d4-B",
        "description": "Chose \\(50\\) tickets",
        "rootCause": "Rounding or Significant Figures Error — Rounded up to the next ten, but the \\(3\\) ones are fewer than \\(5\\), so \\(43\\) is nearer to \\(40\\) than to \\(50\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d4-C",
        "description": "Chose \\(45\\) tickets",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest five, which is halfway between \\(40\\) and \\(50\\), but the question asks for the nearest ten.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d4-D",
        "description": "Chose \\(53\\) tickets",
        "rootCause": "Rounding or Significant Figures Error — Added \\(10\\) to \\(43\\) as if rounding meant moving up by a ten, but a rounded number is a whole ten.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Aarav buys \\(4\\) packets of kumkum for a wedding at ₹ \\(11\\) each. He pays with a ₹ \\(100\\) note. How much change does he get?",
    "options": [
      {
        "text": "₹ \\(44\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(44\\). Multiplied \\(4 × 11 = 44\\) and gave the bill as the change instead of taking it from the ₹ \\(100\\) note.",
        "misconceptionId": "G4-WRONGOP:d5-A"
      },
      {
        "text": "₹ \\(89\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(89\\). Paid for one packet only, \\(100 − 11 = 89\\), and did not count the other three packets.",
        "misconceptionId": "G4-INCOMPLETE:d5-B"
      },
      {
        "text": "₹ \\(85\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(85\\). Added the number of packets to the price, \\(11 + 4 = 15\\), instead of multiplying, so the change came to \\(100 − 15 = 85\\).",
        "misconceptionId": "G4-OPSWAP:d5-C"
      },
      {
        "text": "₹ \\(56\\)",
        "correct": true,
        "feedback": "Correct. The bill is \\(4 × 11 = 44\\), and the change is \\(100 − 44 = 56\\) rupees."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d5-A",
        "description": "Chose ₹ \\(44\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(4 × 11 = 44\\) and gave the bill as the change instead of taking it from the ₹ \\(100\\) note.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-B",
        "description": "Chose ₹ \\(89\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paid for one packet only, \\(100 − 11 = 89\\), and did not count the other three packets.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:d5-C",
        "description": "Chose ₹ \\(85\\)",
        "rootCause": "Wrong Operation Substituted — Added the number of packets to the price, \\(11 + 4 = 15\\), instead of multiplying, so the change came to \\(100 − 15 = 85\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Imran's family fills a water can with \\(11\\) litres before a trip. How many millilitres of water is that?",
    "options": [
      {
        "text": "\\(1\\),\\(100\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(1\\),\\(100\\) millilitres. Multiplied \\(11 × 100 = 1\\),\\(100\\), as if a litre held \\(100\\) millilitres. A litre holds \\(1\\),\\(000\\) millilitres.",
        "misconceptionId": "G4-OTHER:d6-A"
      },
      {
        "text": "\\(11\\),\\(000\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(1\\) litre is \\(1\\),\\(000\\) millilitres, so \\(11\\) litres are \\(11 × 1\\),\\(000 = 11\\),\\(000\\) millilitres."
      },
      {
        "text": "\\(1\\),\\(011\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(1\\),\\(011\\) millilitres. Added \\(11\\) to \\(1\\),\\(000\\), \\(1\\),\\(000 + 11 = 1\\),\\(011\\), instead of multiplying the \\(11\\) litres by \\(1\\),\\(000\\).",
        "misconceptionId": "G4-OPSWAP:d6-C"
      },
      {
        "text": "\\(110\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(110\\) millilitres. Multiplied \\(11 × 10 = 110\\), using \\(10\\) millilitres for each litre, which is far too few.",
        "misconceptionId": "G4-OTHER:d6-D"
      }
    ],
    "backward": "Length, mass and capacity, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d6-A",
        "description": "Chose \\(1\\),\\(100\\) millilitres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied \\(11 × 100 = 1\\),\\(100\\), as if a litre held \\(100\\) millilitres.",
        "remediation": "A litre holds \\(1\\),\\(000\\) millilitres."
      },
      {
        "misconceptionId": "G4-OPSWAP:d6-C",
        "description": "Chose \\(1\\),\\(011\\) millilitres",
        "rootCause": "Wrong Operation Substituted — Added \\(11\\) to \\(1\\),\\(000\\), \\(1\\),\\(000 + 11 = 1\\),\\(011\\), instead of multiplying the \\(11\\) litres by \\(1\\),\\(000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:d6-D",
        "description": "Chose \\(110\\) millilitres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied \\(11 × 10 = 110\\), using \\(10\\) millilitres for each litre, which is far too few.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Rohan buys a lunch plate for ₹ \\(30\\) and \\(3\\) laddoos at ₹ \\(4\\) each. His sum is \\(30 + 3 × 4\\). How much does he pay?",
    "options": [
      {
        "text": "₹ \\(42\\)",
        "correct": true,
        "feedback": "Correct. Multiply first, \\(3 × 4 = 12\\), and then add, \\(30 + 12 = 42\\)."
      },
      {
        "text": "₹ \\(132\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(132\\). Worked from the left, \\(30 + 3 = 33\\) and \\(33 × 4 = 132\\), though multiplying must come before adding.",
        "misconceptionId": "G4-BRACKETS:d7-B"
      },
      {
        "text": "₹ \\(12\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\). Found the cost of the laddoos, \\(3 × 4 = 12\\), and left out the lunch plate of ₹ \\(30\\).",
        "misconceptionId": "G4-INCOMPLETE:d7-C"
      },
      {
        "text": "₹ \\(37\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(37\\). Added the three numbers, \\(30 + 3 + 4 = 37\\), rather than multiplying \\(3\\) laddoos by ₹ \\(4\\).",
        "misconceptionId": "G4-WRONGQ:d7-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d7-B",
        "description": "Chose ₹ \\(132\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked from the left, \\(30 + 3 = 33\\) and \\(33 × 4 = 132\\), though multiplying must come before adding.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d7-C",
        "description": "Chose ₹ \\(12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the cost of the laddoos, \\(3 × 4 = 12\\), and left out the lunch plate of ₹ \\(30\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGQ:d7-D",
        "description": "Chose ₹ \\(37\\)",
        "rootCause": "Wrong Value Reported — Added the three numbers, \\(30 + 3 + 4 = 37\\), rather than multiplying \\(3\\) laddoos by ₹ \\(4\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Diya's library shelf is a bar of \\(245\\) books split into \\(118\\) storybooks and the rest. How many books are the rest?",
    "options": [
      {
        "text": "\\(363\\) books",
        "correct": false,
        "feedback": "Chose \\(363\\) books. Added the whole and the part, \\(245 + 118 = 363\\), but the rest is found by taking the part from the whole.",
        "misconceptionId": "G4-OTHER:d8-A"
      },
      {
        "text": "\\(133\\) books",
        "correct": false,
        "feedback": "Chose \\(133\\) books. Took the smaller digit from the larger in each column, \\(8 − 5 = 3\\), \\(4 − 1 = 3\\) and \\(2 − 1 = 1\\), instead of regrouping.",
        "misconceptionId": "G4-WRONGOP:d8-B"
      },
      {
        "text": "\\(127\\) books",
        "correct": true,
        "feedback": "Correct. The whole is \\(245\\) and one part is \\(118\\), so the rest is \\(245 − 118 = 127\\) books."
      },
      {
        "text": "\\(137\\) books",
        "correct": false,
        "feedback": "Chose \\(137\\) books. Regrouped a ten to get \\(15 − 8 = 7\\) in the ones, but forgot to take \\(1\\) off the tens, so \\(4 − 1 = 3\\) gave \\(137\\).",
        "misconceptionId": "G4-STOPPED:d8-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d8-A",
        "description": "Chose \\(363\\) books",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the whole and the part, \\(245 + 118 = 363\\), but the rest is found by taking the part from the whole.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGOP:d8-B",
        "description": "Chose \\(133\\) books",
        "rootCause": "Wrong Operation Substituted — Took the smaller digit from the larger in each column, \\(8 − 5 = 3\\), \\(4 − 1 = 3\\) and \\(2 − 1 = 1\\), instead of regrouping.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:d8-D",
        "description": "Chose \\(137\\) books",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Regrouped a ten to get \\(15 − 8 = 7\\) in the ones, but forgot to take \\(1\\) off the tens, so \\(4 − 1 = 3\\) gave \\(137\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "A pen costs ₹ \\(7\\). Tara buys \\(13\\) pens for her class. How much does she pay?",
    "options": [
      {
        "text": "₹ \\(20\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(20\\). Added the number of pens to the price, \\(13 + 7 = 20\\), but each pen has to be paid for separately.",
        "misconceptionId": "G4-JOINTAKE:d9-A"
      },
      {
        "text": "₹ \\(6\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(6\\). Took the price away from the number of pens, \\(13 − 7 = 6\\), as if the pens were being returned.",
        "misconceptionId": "G4-OTHER:d9-B"
      },
      {
        "text": "₹ \\(91\\)",
        "correct": true,
        "feedback": "Correct. \\(13\\) pens at ₹ \\(7\\) each cost \\(13 × 7 = 91\\) rupees."
      },
      {
        "text": "₹ \\(70\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(70\\). Worked only the \\(10\\) of the \\(13\\) pens, \\(10 × 7 = 70\\), and left out the cost of the other \\(3\\) pens.",
        "misconceptionId": "G4-INCOMPLETE:d9-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:d9-A",
        "description": "Chose ₹ \\(20\\)",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the number of pens to the price, \\(13 + 7 = 20\\), but each pen has to be paid for separately.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-OTHER:d9-B",
        "description": "Chose ₹ \\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the price away from the number of pens, \\(13 − 7 = 6\\), as if the pens were being returned.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d9-D",
        "description": "Chose ₹ \\(70\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked only the \\(10\\) of the \\(13\\) pens, \\(10 × 7 = 70\\), and left out the cost of the other \\(3\\) pens.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Ravi's farm filled \\(34\\) sacks in the morning and \\(29\\) in the evening. He writes \\(34 + 29 = 63\\). To check, he works out \\(63 − 29\\). What does he get?",
    "options": [
      {
        "text": "\\(92\\) sacks",
        "correct": false,
        "feedback": "Chose \\(92\\) sacks. Added \\(29\\) to \\(63\\) instead of taking it away, so \\(63 + 29 = 92\\) and the check runs the wrong way.",
        "misconceptionId": "G4-OPSWAP:d10-A"
      },
      {
        "text": "\\(63\\) sacks",
        "correct": false,
        "feedback": "Chose \\(63\\) sacks. Stopped at the sum \\(63\\) and did not subtract, so the answer is the total and not the result of the check.",
        "misconceptionId": "G4-STOPPED:d10-B"
      },
      {
        "text": "\\(33\\) sacks",
        "correct": false,
        "feedback": "Chose \\(33\\) sacks. Rounded \\(29\\) up to \\(30\\) and took \\(63 − 30 = 33\\), but taking away \\(29\\) leaves one more than taking away \\(30\\).",
        "misconceptionId": "G4-ROUND:d10-C"
      },
      {
        "text": "\\(34\\) sacks",
        "correct": true,
        "feedback": "Correct. Taking one part away from the sum gives back the other part: \\(63 − 29 = 34\\), which is the first number, so the sum is right."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d10-A",
        "description": "Chose \\(92\\) sacks",
        "rootCause": "Wrong Operation Substituted — Added \\(29\\) to \\(63\\) instead of taking it away, so \\(63 + 29 = 92\\) and the check runs the wrong way.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:d10-B",
        "description": "Chose \\(63\\) sacks",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Stopped at the sum \\(63\\) and did not subtract, so the answer is the total and not the result of the check.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-ROUND:d10-C",
        "description": "Chose \\(33\\) sacks",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(29\\) up to \\(30\\) and took \\(63 − 30 = 33\\), but taking away \\(29\\) leaves one more than taking away \\(30\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Tara, a tailor, has a roll of \\(40\\) metres of cloth. She cuts off \\(12\\) metres for a kurta. How much cloth is left?",
    "options": [
      {
        "text": "\\(52\\) metres",
        "correct": false,
        "feedback": "Chose \\(52\\) metres. Added the roll and the piece cut off, \\(40 + 12 = 52\\), where the cloth left must be less than the roll.",
        "misconceptionId": "G4-JOINTAKE:d11-A"
      },
      {
        "text": "\\(28\\) metres",
        "correct": true,
        "feedback": "Correct. The cloth left is what remains after the cut, \\(40 − 12 = 28\\) metres."
      },
      {
        "text": "\\(32\\) metres",
        "correct": false,
        "feedback": "Chose \\(32\\) metres. Subtracted the smaller digit from the larger in the ones column, \\(2 − 0 = 2\\), and then took \\(4\\) tens − \\(1\\) ten = \\(3\\) tens.",
        "misconceptionId": "G4-COMPARE:d11-C"
      },
      {
        "text": "\\(38\\) metres",
        "correct": false,
        "feedback": "Chose \\(38\\) metres. Borrowed a ten for the ones, \\(10 − 2 = 8\\), but did not take it from the tens, so the tens gave \\(4 − 1 = 3\\).",
        "misconceptionId": "G4-STOPPED:d11-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:d11-A",
        "description": "Chose \\(52\\) metres",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the roll and the piece cut off, \\(40 + 12 = 52\\), where the cloth left must be less than the roll.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-COMPARE:d11-C",
        "description": "Chose \\(32\\) metres",
        "rootCause": "Values Not Actually Compared — Subtracted the smaller digit from the larger in the ones column, \\(2 − 0 = 2\\), and then took \\(4\\) tens − \\(1\\) ten = \\(3\\) tens.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-STOPPED:d11-D",
        "description": "Chose \\(38\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Borrowed a ten for the ones, \\(10 − 2 = 8\\), but did not take it from the tens, so the tens gave \\(4 − 1 = 3\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Diya's school bag costs ₹ \\(860\\). She pays a quarter of the price now. How much does she pay now?",
    "options": [
      {
        "text": "₹ \\(215\\)",
        "correct": true,
        "feedback": "Correct. A quarter is one of \\(4\\) equal parts, so \\(860 ÷ 4 = 215\\) rupees."
      },
      {
        "text": "₹ \\(645\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(645\\). Subtracted the quarter from the price, \\(860 − 215 = 645\\), which is the three quarters still left to pay.",
        "misconceptionId": "G4-OTHER:d12-B"
      },
      {
        "text": "₹ \\(430\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(430\\). Divided the price by \\(2\\), \\(860 ÷ 2 = 430\\), which is a half. A quarter needs the price shared into \\(4\\) equal parts.",
        "misconceptionId": "G4-OTHER:d12-C"
      },
      {
        "text": "₹ \\(3\\),\\(440\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\),\\(440\\). Multiplied the price by \\(4\\), \\(860 × 4 = 3\\),\\(440\\), when a quarter needs a division by \\(4\\).",
        "misconceptionId": "G4-OTHER:d12-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d12-B",
        "description": "Chose ₹ \\(645\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the quarter from the price, \\(860 − 215 = 645\\), which is the three quarters still left to pay.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d12-C",
        "description": "Chose ₹ \\(430\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided the price by \\(2\\), \\(860 ÷ 2 = 430\\), which is a half.",
        "remediation": "A quarter needs the price shared into \\(4\\) equal parts."
      },
      {
        "misconceptionId": "G4-OTHER:d12-D",
        "description": "Chose ₹ \\(3\\),\\(440\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the price by \\(4\\), \\(860 × 4 = 3\\),\\(440\\), when a quarter needs a division by \\(4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Tara's quiz sheet has \\(36 − 8 ÷ 2\\). Which part does she work first?",
    "options": [
      {
        "text": "\\(36 − 8\\)",
        "correct": false,
        "feedback": "Chose \\(36 − 8\\). Started with the subtraction because it stands first in the line, \\(36 − 8 = 28\\), and then \\(28 ÷ 2 = 14\\); dividing comes before subtracting.",
        "misconceptionId": "G4-OTHER:d13-A"
      },
      {
        "text": "\\(8 + 2\\)",
        "correct": false,
        "feedback": "Chose \\(8 + 2\\). Read the divide sign as a plus, \\(8 + 2 = 10\\), and then \\(36 − 10 = 26\\), but the sign in the line is ÷.",
        "misconceptionId": "G4-OTHER:d13-B"
      },
      {
        "text": "\\(36 ÷ 2\\)",
        "correct": false,
        "feedback": "Chose \\(36 ÷ 2\\). Paired the first number with the last, \\(36 ÷ 2 = 18\\), and then took away \\(8\\) to get \\(10\\), although the divide belongs to the \\(8\\) beside it.",
        "misconceptionId": "G4-OTHER:d13-C"
      },
      {
        "text": "\\(8 ÷ 2\\)",
        "correct": true,
        "feedback": "Correct. Dividing comes before subtracting, so \\(8 ÷ 2 = 4\\) is worked first, and then \\(36 − 4 = 32\\)."
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d13-A",
        "description": "Chose \\(36 − 8\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Started with the subtraction because it stands first in the line, \\(36 − 8 = 28\\), and then \\(28 ÷ 2 = 14\\); dividing comes before subtracting.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d13-B",
        "description": "Chose \\(8 + 2\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Read the divide sign as a plus, \\(8 + 2 = 10\\), and then \\(36 − 10 = 26\\), but the sign in the line is ÷.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d13-C",
        "description": "Chose \\(36 ÷ 2\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Paired the first number with the last, \\(36 ÷ 2 = 18\\), and then took away \\(8\\) to get \\(10\\), although the divide belongs to the \\(8\\) beside it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Sana sets out chairs for sports day in \\(6\\) equal rows of \\(25\\) chairs. She wants the number of chairs in all. Which strategy fits the problem?",
    "options": [
      {
        "text": "Add \\(6 + 25\\), because the problem has two numbers",
        "correct": false,
        "feedback": "Chose \"Add \\(6 + 25\\), because the problem has two numbers\". Added the number of rows to the chairs in one row, which counts \\(31\\) things that are not chairs in all.",
        "misconceptionId": "G4-JOINTAKE:d14-A"
      },
      {
        "text": "Multiply \\(6 × 25\\), because the chairs are in \\(6\\) equal rows",
        "correct": true,
        "feedback": "Correct. Equal rows are equal groups, so the chairs in all are \\(6 × 25 = 150\\)."
      },
      {
        "text": "Take \\(6\\) from \\(25\\), because the rows are taken out",
        "correct": false,
        "feedback": "Chose \"Take \\(6\\) from \\(25\\), because the rows are taken out\". Took the rows away from the chairs in a row, though no chairs are removed in this problem.",
        "misconceptionId": "G4-OTHER:d14-C"
      },
      {
        "text": "Multiply \\(6 × 6\\), because there are \\(6\\) rows",
        "correct": false,
        "feedback": "Chose \"Multiply \\(6 × 6\\), because there are \\(6\\) rows\". Used the \\(6\\) rows twice and left out the \\(25\\) chairs in each row.",
        "misconceptionId": "G4-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:d14-A",
        "description": "Chose Add \\(6 + 25\\), because the problem has two numbers",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Because the problem has two numbers\".",
        "remediation": "Added the number of rows to the chairs in one row, which counts \\(31\\) things that are not chairs in all."
      },
      {
        "misconceptionId": "G4-OTHER:d14-C",
        "description": "Chose Take \\(6\\) from \\(25\\), because the rows are taken out",
        "rootCause": "Not Yet Grouped (Grade 4) — Because the rows are taken out\".",
        "remediation": "Took the rows away from the chairs in a row, though no chairs are removed in this problem."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d14-D",
        "description": "Chose Multiply \\(6 × 6\\), because there are \\(6\\) rows",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because there are \\(6\\) rows\".",
        "remediation": "Used the \\(6\\) rows twice and left out the \\(25\\) chairs in each row."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Imran's cricket club pays ₹ \\(1\\),\\(575\\) for \\(9\\) bats of the same price. How much does one bat cost?",
    "options": [
      {
        "text": "₹ \\(175\\)",
        "correct": true,
        "feedback": "Correct. The bill is shared among \\(9\\) equal bats, so \\(1\\),\\(575 ÷ 9 = 175\\) rupees."
      },
      {
        "text": "₹ \\(14\\),\\(175\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(14\\),\\(175\\). Multiplied the total by the number of bats, \\(1\\),\\(575 × 9 = 14\\),\\(175\\), which is more than the whole bill.",
        "misconceptionId": "G4-OTHER:d15-B"
      },
      {
        "text": "₹ \\(1\\),\\(584\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\),\\(584\\). Added the number of bats to the total, \\(1\\),\\(575 + 9 = 1\\),\\(584\\), but equal prices come from sharing the total.",
        "misconceptionId": "G4-JOINTAKE:d15-C"
      },
      {
        "text": "₹ \\(150\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(150\\). Rounded \\(1\\),\\(575\\) down to \\(1\\),\\(500\\) and \\(9\\) up to \\(10\\), then divided, \\(1\\),\\(500 ÷ 10 = 150\\), and gave the estimate as the exact price.",
        "misconceptionId": "G4-ROUND:d15-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d15-B",
        "description": "Chose ₹ \\(14\\),\\(175\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the total by the number of bats, \\(1\\),\\(575 × 9 = 14\\),\\(175\\), which is more than the whole bill.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d15-C",
        "description": "Chose ₹ \\(1\\),\\(584\\)",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the number of bats to the total, \\(1\\),\\(575 + 9 = 1\\),\\(584\\), but equal prices come from sharing the total.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-ROUND:d15-D",
        "description": "Chose ₹ \\(150\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(1\\),\\(575\\) down to \\(1\\),\\(500\\) and \\(9\\) up to \\(10\\), then divided, \\(1\\),\\(500 ÷ 10 = 150\\), and gave the estimate as the exact price.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Class A has \\(48\\) children and Class B has \\(35\\). Meera finds \\(48 + 35 = 83\\). Which working uses the inverse to check her answer?",
    "options": [
      {
        "text": "\\(83 + 35 = 118\\)",
        "correct": false,
        "feedback": "Chose \\(83 + 35 = 118\\). Added \\(35\\) to the total again, which makes it bigger, but the inverse of adding is taking away.",
        "misconceptionId": "G4-COMPARE:d16-A"
      },
      {
        "text": "\\(48 − 35 = 13\\)",
        "correct": false,
        "feedback": "Chose \\(48 − 35 = 13\\). Found the difference between the two classes, which shows how many more are in Class A but does not test the total \\(83\\).",
        "misconceptionId": "G4-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(83 − 35 = 48\\)",
        "correct": true,
        "feedback": "Correct. Adding is undone by taking away, so \\(83 − 35 = 48\\) gives back the first number and the sum is right."
      },
      {
        "text": "\\(48 + 35 = 83\\)",
        "correct": false,
        "feedback": "Chose \\(48 + 35 = 83\\). Did the same sum again, so any error would appear a second time and nothing is proved.",
        "misconceptionId": "G4-CHECKMETHOD:d16-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d16-A",
        "description": "Chose \\(83 + 35 = 118\\)",
        "rootCause": "Values Not Actually Compared — Added \\(35\\) to the total again, which makes it bigger, but the inverse of adding is taking away.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d16-B",
        "description": "Chose \\(48 − 35 = 13\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the difference between the two classes, which shows how many more are in Class A but does not test the total \\(83\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-CHECKMETHOD:d16-D",
        "description": "Chose \\(48 + 35 = 83\\)",
        "rootCause": "Check That Proves Nothing (Same Working Repeated) — Did the same sum again, so any error would appear a second time and nothing is proved.",
        "remediation": "Check with a different calculation, usually the inverse: check a subtraction by adding, a division by multiplying."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Imran has \\(4\\) sacks of rice at his market stall, \\(20\\) kilograms in each sack. He sells \\(24\\) kilograms. How much rice is left?",
    "options": [
      {
        "text": "\\(80\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(80\\) kilograms. Multiplied \\(4 × 20 = 80\\) for the rice in the sacks and stopped, so the \\(24\\) kilograms sold were never taken away.",
        "misconceptionId": "G4-STOPPED:d17-A"
      },
      {
        "text": "\\(64\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(64\\) kilograms. Subtracted the smaller digit from the larger in the ones column, \\(4 − 0 = 4\\), so \\(80 − 24\\) came out as \\(64\\).",
        "misconceptionId": "G4-COMPARE:d17-B"
      },
      {
        "text": "\\(48\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(48\\) kilograms. Added every number in the story, \\(4 + 20 + 24 = 48\\), instead of finding the rice and taking the sale from it.",
        "misconceptionId": "G4-STORY:d17-C"
      },
      {
        "text": "\\(56\\) kilograms",
        "correct": true,
        "feedback": "Correct. The sacks hold \\(4 × 20 = 80\\) kilograms, and after the sale \\(80 − 24 = 56\\) kilograms are left."
      }
    ],
    "backward": "Length, mass and capacity, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d17-A",
        "description": "Chose \\(80\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied \\(4 × 20 = 80\\) for the rice in the sacks and stopped, so the \\(24\\) kilograms sold were never taken away.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-COMPARE:d17-B",
        "description": "Chose \\(64\\) kilograms",
        "rootCause": "Values Not Actually Compared — Subtracted the smaller digit from the larger in the ones column, \\(4 − 0 = 4\\), so \\(80 − 24\\) came out as \\(64\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-STORY:d17-C",
        "description": "Chose \\(48\\) kilograms",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Added every number in the story, \\(4 + 20 + 24 = 48\\), instead of finding the rice and taking the sale from it.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Aarav keeps the score list on sports day: Red house \\(38\\) points, Blue house \\(49\\) points, Green house \\(45\\) points. How many more points did Blue score than Red?",
    "options": [
      {
        "text": "\\(87\\) points",
        "correct": false,
        "feedback": "Chose \\(87\\) points. Added the two scores, \\(38 + 49 = 87\\), but the question asks how many more, which needs a difference.",
        "misconceptionId": "G4-WRONGQ:d18-A"
      },
      {
        "text": "\\(4\\) points",
        "correct": false,
        "feedback": "Chose \\(4\\) points. Subtracted Green's score from Blue's, \\(49 − 45 = 4\\), using the wrong house for the comparison.",
        "misconceptionId": "G4-OTHER:d18-B"
      },
      {
        "text": "\\(11\\) points",
        "correct": true,
        "feedback": "Correct. Blue has \\(49\\) points and Red has \\(38\\) points, so the difference is \\(49 − 38 = 11\\) points."
      },
      {
        "text": "\\(132\\) points",
        "correct": false,
        "feedback": "Chose \\(132\\) points. Added all three scores, \\(38 + 49 + 45 = 132\\), which is the total of the houses and not a difference.",
        "misconceptionId": "G4-OTHER:d18-D"
      }
    ],
    "backward": "Reading a table, from Chapter 11.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d18-A",
        "description": "Chose \\(87\\) points",
        "rootCause": "Wrong Value Reported — Added the two scores, \\(38 + 49 = 87\\), but the question asks how many more, which needs a difference.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-OTHER:d18-B",
        "description": "Chose \\(4\\) points",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted Green's score from Blue's, \\(49 − 45 = 4\\), using the wrong house for the comparison.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d18-D",
        "description": "Chose \\(132\\) points",
        "rootCause": "Not Yet Grouped (Grade 4) — Added all three scores, \\(38 + 49 + 45 = 132\\), which is the total of the houses and not a difference.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Imran writes \\(52 − 8 ÷ 2\\) in his shopkeeper's notebook, where the numbers count packets. What is the answer?",
    "options": [
      {
        "text": "\\(22\\) packets",
        "correct": false,
        "feedback": "Chose \\(22\\) packets. Subtracted first, \\(52 − 8 = 44\\), and then divided, \\(44 ÷ 2 = 22\\), working left to right instead of dividing first.",
        "misconceptionId": "G4-BRACKETS:d19-A"
      },
      {
        "text": "\\(48\\) packets",
        "correct": true,
        "feedback": "Correct. Divide first, \\(8 ÷ 2 = 4\\), and then subtract, \\(52 − 4 = 48\\)."
      },
      {
        "text": "\\(4\\) packets",
        "correct": false,
        "feedback": "Chose \\(4\\) packets. Divided, \\(8 ÷ 2 = 4\\), and then forgot to take that \\(4\\) away from the \\(52\\).",
        "misconceptionId": "G4-STOPPED:d19-C"
      },
      {
        "text": "\\(42\\) packets",
        "correct": false,
        "feedback": "Chose \\(42\\) packets. Read the divide sign as a minus, \\(52 − 8 = 44\\) and \\(44 − 2 = 42\\), so no dividing was done.",
        "misconceptionId": "G4-OTHER:d19-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d19-A",
        "description": "Chose \\(22\\) packets",
        "rootCause": "Brackets Not Worked First (Order of Working) — Subtracted first, \\(52 − 8 = 44\\), and then divided, \\(44 ÷ 2 = 22\\), working left to right instead of dividing first.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-STOPPED:d19-C",
        "description": "Chose \\(4\\) packets",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Divided, \\(8 ÷ 2 = 4\\), and then forgot to take that \\(4\\) away from the \\(52\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OTHER:d19-D",
        "description": "Chose \\(42\\) packets",
        "rootCause": "Not Yet Grouped (Grade 4) — Read the divide sign as a minus, \\(52 − 8 = 44\\) and \\(44 − 2 = 42\\), so no dividing was done.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Aarav's team had \\(7\\), \\(9\\), \\(13\\) and \\(19\\) runs after its first four overs. The gaps grow by the same amount each time. How many runs after the fifth over?",
    "options": [
      {
        "text": "\\(27\\) runs",
        "correct": true,
        "feedback": "Correct. The gaps are \\(2\\), \\(4\\) and \\(6\\), so the next gap is \\(8\\) and the total is \\(19 + 8 = 27\\) runs."
      },
      {
        "text": "\\(29\\) runs",
        "correct": false,
        "feedback": "Chose \\(29\\) runs. Grew the gap by \\(4\\) instead of \\(2\\) and added \\(10\\), \\(19 + 10 = 29\\), when the next gap is \\(8\\).",
        "misconceptionId": "G4-WRONGOP:d20-B"
      },
      {
        "text": "\\(25\\) runs",
        "correct": false,
        "feedback": "Chose \\(25\\) runs. Added the last gap again, \\(19 + 6 = 25\\), but the gaps \\(2\\), \\(4\\), \\(6\\) grow by \\(2\\) each time, so the next gap is \\(8\\).",
        "misconceptionId": "G4-OTHER:d20-C"
      },
      {
        "text": "\\(38\\) runs",
        "correct": false,
        "feedback": "Chose \\(38\\) runs. Doubled the last total, \\(19 × 2 = 38\\), instead of adding the next gap.",
        "misconceptionId": "G4-OPSWAP:d20-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d20-B",
        "description": "Chose \\(29\\) runs",
        "rootCause": "Wrong Operation Substituted — Grew the gap by \\(4\\) instead of \\(2\\) and added \\(10\\), \\(19 + 10 = 29\\), when the next gap is \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:d20-C",
        "description": "Chose \\(25\\) runs",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the last gap again, \\(19 + 6 = 25\\), but the gaps \\(2\\), \\(4\\), \\(6\\) grow by \\(2\\) each time, so the next gap is \\(8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:d20-D",
        "description": "Chose \\(38\\) runs",
        "rootCause": "Wrong Operation Substituted — Doubled the last total, \\(19 × 2 = 38\\), instead of adding the next gap.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Meera's family fed \\(240\\) guests at one wedding feast and \\(80\\) guests at another. Which operation finds how many more guests were at the first feast, and why?",
    "options": [
      {
        "text": "Add, because the guests of both feasts are put together",
        "correct": false,
        "feedback": "Chose add. Put the guests of the two feasts together, \\(240 + 80 = 320\\), which is the number of guests in all.",
        "misconceptionId": "G4-OTHER:d21-A"
      },
      {
        "text": "Divide, because the two feasts are compared by sharing",
        "correct": false,
        "feedback": "Chose divide. Compared the feasts by sharing, \\(240 ÷ 80 = 3\\), which says how many times as many guests, not how many more.",
        "misconceptionId": "G4-WRONGOP:d21-B"
      },
      {
        "text": "Subtract, because how many more is the difference between \\(240\\) and \\(80\\)",
        "correct": true,
        "feedback": "Correct. How many more is the difference between the two numbers, so \\(240 − 80 = 160\\) guests."
      },
      {
        "text": "Multiply, because the two numbers of guests are joined into one big group",
        "correct": false,
        "feedback": "Chose multiply. Joined the two numbers into one big group, \\(240 × 80 = 19\\),\\(200\\), which is far more than either feast had.",
        "misconceptionId": "G4-OTHER:d21-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d21-A",
        "description": "Chose Add, because the guests of both feasts are put together",
        "rootCause": "Not Yet Grouped (Grade 4) — Put the guests of the two feasts together, \\(240 + 80 = 320\\), which is the number of guests in all.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGOP:d21-B",
        "description": "Chose Divide, because the two feasts are compared by sharing",
        "rootCause": "Wrong Operation Substituted — Compared the feasts by sharing, \\(240 ÷ 80 = 3\\), which says how many times as many guests, not how many more.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:d21-D",
        "description": "Chose Multiply, because the two numbers of guests are joined into one big group",
        "rootCause": "Not Yet Grouped (Grade 4) — Joined the two numbers into one big group, \\(240 × 80 = 19\\),\\(200\\), which is far more than either feast had.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Dev's savings box holds ₹ \\(90\\). He spends ₹ \\(38\\) and writes that ₹ \\(128\\) is left. Is his answer reasonable, and why?",
    "options": [
      {
        "text": "Yes, because ₹ \\(128\\) is more than the ₹ \\(38\\) spent",
        "correct": false,
        "feedback": "Chose Yes, with ₹ \\(128\\) above ₹ \\(38\\). Compared the answer with the ₹ \\(38\\) spent, the wrong number, when it must be compared with the ₹ \\(90\\) in the box.",
        "misconceptionId": "G4-COMPARE:d22-A"
      },
      {
        "text": "No, because after spending ₹ \\(38\\) the box should hold ₹ \\(68\\)",
        "correct": false,
        "feedback": "Chose No, with ₹ \\(68\\). Took \\(38\\) from \\(90\\) without regrouping, so \\(9 − 3 = 6\\) and \\(8 − 0 = 8\\) gave \\(68\\); the right working is \\(90 − 38 = 52\\).",
        "misconceptionId": "G4-INCOMPLETE:d22-B"
      },
      {
        "text": "Yes, because ₹ \\(90\\) and ₹ \\(38\\) together make ₹ \\(128\\)",
        "correct": false,
        "feedback": "Chose Yes, with \\(90\\) and \\(38\\) added. Added the two amounts, \\(90 + 38 = 128\\), but spending takes money away, so the working is \\(90 − 38 = 52\\).",
        "misconceptionId": "G4-OTHER:d22-C"
      },
      {
        "text": "No, because spending money leaves less than the ₹ \\(90\\) he started with",
        "correct": true,
        "feedback": "Correct. Money was taken out of ₹ \\(90\\), so what is left must be less than ₹ \\(90\\), and ₹ \\(128\\) is more than ₹ \\(90\\)."
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d22-A",
        "description": "Chose Yes, because ₹ \\(128\\) is more than the ₹ \\(38\\) spent",
        "rootCause": "Values Not Actually Compared — With ₹ \\(128\\) above ₹ \\(38\\).",
        "remediation": "Compared the answer with the ₹ \\(38\\) spent, the wrong number, when it must be compared with the ₹ \\(90\\) in the box."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d22-B",
        "description": "Chose No, because after spending ₹ \\(38\\) the box should hold ₹ \\(68\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — With ₹ \\(68\\).",
        "remediation": "Took \\(38\\) from \\(90\\) without regrouping, so \\(9 − 3 = 6\\) and \\(8 − 0 = 8\\) gave \\(68\\); the right working is \\(90 − 38 = 52\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d22-C",
        "description": "Chose Yes, because ₹ \\(90\\) and ₹ \\(38\\) together make ₹ \\(128\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — With \\(90\\) and \\(38\\) added.",
        "remediation": "Added the two amounts, \\(90 + 38 = 128\\), but spending takes money away, so the working is \\(90 − 38 = 52\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Ravi has a drum with \\(88\\) litres of milk at the milk booth. He fills bottles of \\(2\\) litres each. How many bottles does he fill?",
    "options": [
      {
        "text": "\\(44\\) bottles",
        "correct": true,
        "feedback": "Correct. The number of bottles is the litres shared into groups of \\(2\\), \\(88 ÷ 2 = 44\\) bottles."
      },
      {
        "text": "\\(86\\) bottles",
        "correct": false,
        "feedback": "Chose \\(86\\) bottles. Subtracted the bottle size from the drum, \\(88 − 2 = 86\\), where filling equal bottles means dividing the litres into groups of \\(2\\).",
        "misconceptionId": "G4-OTHER:d23-B"
      },
      {
        "text": "\\(40\\) bottles",
        "correct": false,
        "feedback": "Chose \\(40\\) bottles. Divided only the \\(8\\) tens, \\(80 ÷ 2 = 40\\), and left out the \\(8\\) ones of the \\(88\\) litres.",
        "misconceptionId": "G4-INCOMPLETE:d23-C"
      },
      {
        "text": "\\(22\\) bottles",
        "correct": false,
        "feedback": "Chose \\(22\\) bottles. Divided by \\(4\\) instead of \\(2\\), \\(88 ÷ 4 = 22\\), as if each bottle held \\(4\\) litres.",
        "misconceptionId": "G4-WRONGOP:d23-D"
      }
    ],
    "backward": "Length, mass and capacity, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d23-B",
        "description": "Chose \\(86\\) bottles",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the bottle size from the drum, \\(88 − 2 = 86\\), where filling equal bottles means dividing the litres into groups of \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-C",
        "description": "Chose \\(40\\) bottles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the \\(8\\) tens, \\(80 ÷ 2 = 40\\), and left out the \\(8\\) ones of the \\(88\\) litres.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:d23-D",
        "description": "Chose \\(22\\) bottles",
        "rootCause": "Wrong Operation Substituted — Divided by \\(4\\) instead of \\(2\\), \\(88 ÷ 4 = 22\\), as if each bottle held \\(4\\) litres.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Dev, a builder, uses \\(4\\),\\(586\\) bricks in one month and \\(2\\),\\(739\\) bricks in the next month. How many bricks does he use in all?",
    "options": [
      {
        "text": "\\(6\\),\\(215\\) bricks",
        "correct": false,
        "feedback": "Chose \\(6\\),\\(215\\) bricks. Added each column and wrote only the last digit of each answer, \\(5\\), \\(1\\), \\(2\\) and \\(6\\), with no carrying at all.",
        "misconceptionId": "G4-INCOMPLETE:d24-A"
      },
      {
        "text": "\\(7\\),\\(325\\) bricks",
        "correct": true,
        "feedback": "Correct. Column by column with carrying: \\(6 + 9 = 15\\), \\(8 + 3 + 1 = 12\\), \\(5 + 7 + 1 = 13\\), \\(4 + 2 + 1 = 7\\), so \\(4\\),\\(586 + 2\\),\\(739 = 7\\),\\(325\\) bricks."
      },
      {
        "text": "\\(1\\),\\(847\\) bricks",
        "correct": false,
        "feedback": "Chose \\(1\\),\\(847\\) bricks. Subtracted, \\(4\\),\\(586 − 2\\),\\(739 = 1\\),\\(847\\), instead of adding the bricks of the two months.",
        "misconceptionId": "G4-OPSWAP:d24-C"
      },
      {
        "text": "\\(7\\),\\(225\\) bricks",
        "correct": false,
        "feedback": "Chose \\(7\\),\\(225\\) bricks. Added the columns but dropped the carry from the tens into the hundreds, so the hundreds gave \\(5 + 7 = 12\\) and the total fell \\(100\\) short.",
        "misconceptionId": "G4-CARRY:d24-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d24-A",
        "description": "Chose \\(6\\),\\(215\\) bricks",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added each column and wrote only the last digit of each answer, \\(5\\), \\(1\\), \\(2\\) and \\(6\\), with no carrying at all.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:d24-C",
        "description": "Chose \\(1\\),\\(847\\) bricks",
        "rootCause": "Wrong Operation Substituted — Subtracted, \\(4\\),\\(586 − 2\\),\\(739 = 1\\),\\(847\\), instead of adding the bricks of the two months.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-CARRY:d24-D",
        "description": "Chose \\(7\\),\\(225\\) bricks",
        "rootCause": "Carry Missed or Doubled When Adding — Added the columns but dropped the carry from the tens into the hundreds, so the hundreds gave \\(5 + 7 = 12\\) and the total fell \\(100\\) short.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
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
    "question": "A cricket club has \\(72\\) balls. Kavya works out \\(72 ÷ (9 − 3)\\) to share them equally. How many balls is that?",
    "options": [
      {
        "text": "\\(5\\) balls",
        "correct": false,
        "feedback": "Chose \\(5\\) balls. Divided \\(72\\) by the \\(9\\) straight away, \\(72 ÷ 9 = 8\\), and then took \\(3\\) off, \\(8 − 3 = 5\\), as if there were no brackets.",
        "misconceptionId": "G4-BRACKETS:r1-A"
      },
      {
        "text": "\\(66\\) balls",
        "correct": false,
        "feedback": "Chose \\(66\\) balls. Took the value of the bracket away from \\(72\\), \\(9 − 3 = 6\\) and \\(72 − 6 = 66\\), where the sign outside is ÷.",
        "misconceptionId": "G4-BRACKETS:r1-B"
      },
      {
        "text": "\\(8\\) balls",
        "correct": false,
        "feedback": "Chose \\(8\\) balls. Divided by the \\(9\\) only, \\(72 ÷ 9 = 8\\), and left the − \\(3\\) out of the bracket.",
        "misconceptionId": "G4-BRACKETS:r1-C"
      },
      {
        "text": "\\(12\\) balls",
        "correct": true,
        "feedback": "Correct. Brackets first: \\(9 − 3 = 6\\), and then \\(72 ÷ 6 = 12\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing by the value of a bracket.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r1-A",
        "description": "Chose \\(5\\) balls",
        "rootCause": "Brackets Not Worked First (Order of Working) — Divided \\(72\\) by the \\(9\\) straight away, \\(72 ÷ 9 = 8\\), and then took \\(3\\) off, \\(8 − 3 = 5\\), as if there were no brackets.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r1-B",
        "description": "Chose \\(66\\) balls",
        "rootCause": "Brackets Not Worked First (Order of Working) — Took the value of the bracket away from \\(72\\), \\(9 − 3 = 6\\) and \\(72 − 6 = 66\\), where the sign outside is ÷.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r1-C",
        "description": "Chose \\(8\\) balls",
        "rootCause": "Brackets Not Worked First (Order of Working) — Divided by the \\(9\\) only, \\(72 ÷ 9 = 8\\), and left the − \\(3\\) out of the bracket.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Dev's club scored a bar of \\(402\\) runs, split into \\(158\\) runs from the openers and the rest. How many runs are the rest?",
    "options": [
      {
        "text": "\\(560\\) runs",
        "correct": false,
        "feedback": "Chose \\(560\\) runs. Joined the openers' runs to the total, \\(402 + 158 = 560\\), instead of finding the part that is left.",
        "misconceptionId": "G4-WRONGOP:r2-A"
      },
      {
        "text": "\\(244\\) runs",
        "correct": true,
        "feedback": "Correct. The whole is \\(402\\) and one part is \\(158\\), so the rest is \\(402 − 158 = 244\\) runs."
      },
      {
        "text": "\\(252\\) runs",
        "correct": false,
        "feedback": "Chose \\(252\\) runs. Rounded \\(158\\) down to \\(150\\) and took that away, \\(402 − 150 = 252\\), and then gave the estimate as the answer.",
        "misconceptionId": "G4-ROUND:r2-C"
      },
      {
        "text": "\\(242\\) runs",
        "correct": false,
        "feedback": "Chose \\(242\\) runs. Used \\(400\\) for the whole and dropped the \\(2\\), \\(400 − 158 = 242\\), so the wrong number was taken away from.",
        "misconceptionId": "G4-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing part of a bar by taking the known part from the whole.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r2-A",
        "description": "Chose \\(560\\) runs",
        "rootCause": "Wrong Operation Substituted — Joined the openers' runs to the total, \\(402 + 158 = 560\\), instead of finding the part that is left.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-ROUND:r2-C",
        "description": "Chose \\(252\\) runs",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(158\\) down to \\(150\\) and took that away, \\(402 − 150 = 252\\), and then gave the estimate as the answer.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-OTHER:r2-D",
        "description": "Chose \\(242\\) runs",
        "rootCause": "Not Yet Grouped (Grade 4) — Used \\(400\\) for the whole and dropped the \\(2\\), \\(400 − 158 = 242\\), so the wrong number was taken away from.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Sana buys \\(8\\) notebooks at ₹ \\(32\\) each. Which operation finds how much she pays, and why?",
    "options": [
      {
        "text": "Multiply, because \\(8\\) equal prices of ₹ \\(32\\) are joined",
        "correct": true,
        "feedback": "Correct. Equal prices of ₹ \\(32\\) for \\(8\\) notebooks are joined, so \\(8 × 32 = 256\\) rupees."
      },
      {
        "text": "Add, because the notebooks and the price are put together",
        "correct": false,
        "feedback": "Chose add. Put the number of notebooks and the price together, \\(8 + 32 = 40\\), though every notebook has its own price to pay.",
        "misconceptionId": "G4-EQUALGROUPS:r3-B"
      },
      {
        "text": "Divide, because the price is shared among the notebooks",
        "correct": false,
        "feedback": "Chose divide. Shared the price among the notebooks, \\(32 ÷ 8 = 4\\), which would be a price for one notebook out of a bigger bill.",
        "misconceptionId": "G4-COMPARE:r3-C"
      },
      {
        "text": "Subtract, because the notebooks are taken from the price",
        "correct": false,
        "feedback": "Chose subtract. Took the number of notebooks from the price, \\(32 − 8 = 24\\), as if the shop took \\(8\\) rupees off.",
        "misconceptionId": "G4-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing division for a total put into equal rows.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUALGROUPS:r3-B",
        "description": "Chose Add, because the notebooks and the price are put together",
        "rootCause": "Addition Instead of Multiplication for Equal Groups — Put the number of notebooks and the price together, \\(8 + 32 = 40\\), though every notebook has its own price to pay.",
        "remediation": "Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group."
      },
      {
        "misconceptionId": "G4-COMPARE:r3-C",
        "description": "Chose Divide, because the price is shared among the notebooks",
        "rootCause": "Values Not Actually Compared — Shared the price among the notebooks, \\(32 ÷ 8 = 4\\), which would be a price for one notebook out of a bigger bill.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-OTHER:r3-D",
        "description": "Chose Subtract, because the notebooks are taken from the price",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the number of notebooks from the price, \\(32 − 8 = 24\\), as if the shop took \\(8\\) rupees off.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Ananya paid ₹ \\(46\\) and ₹ \\(28\\) for two bus tickets. She writes \\(46 + 28 = 74\\). To check, she works out \\(74 − 46\\). What does she get?",
    "options": [
      {
        "text": "₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(120\\). Added \\(46\\) to \\(74\\) instead of subtracting it, so \\(74 + 46 = 120\\) and the check moves away from the fares.",
        "misconceptionId": "G4-OPSWAP:r4-A"
      },
      {
        "text": "₹ \\(32\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(32\\). Took the smaller digit from the larger in each column, so \\(6 − 4 = 2\\) and \\(7 − 4 = 3\\) gave \\(32\\).",
        "misconceptionId": "G4-COMPARE:r4-B"
      },
      {
        "text": "₹ \\(28\\)",
        "correct": true,
        "feedback": "Correct. Taking the first fare away from the sum gives the second fare: \\(74 − 46 = 28\\), so the sum is right."
      },
      {
        "text": "₹ \\(34\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(34\\). Took away only the \\(40\\) of the \\(46\\), so \\(74 − 40 = 34\\) and the \\(6\\) ones were never taken away.",
        "misconceptionId": "G4-STOPPED:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a sum by taking one part away.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r4-A",
        "description": "Chose ₹ \\(120\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(46\\) to \\(74\\) instead of subtracting it, so \\(74 + 46 = 120\\) and the check moves away from the fares.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-COMPARE:r4-B",
        "description": "Chose ₹ \\(32\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller digit from the larger in each column, so \\(6 − 4 = 2\\) and \\(7 − 4 = 3\\) gave \\(32\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-STOPPED:r4-D",
        "description": "Chose ₹ \\(34\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away only the \\(40\\) of the \\(46\\), so \\(74 − 40 = 34\\) and the \\(6\\) ones were never taken away.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Kabir buys \\(3\\) metres of cloth at ₹ \\(46\\) a metre from a tailor. He pays with a ₹ \\(200\\) note. How much change does he get?",
    "options": [
      {
        "text": "₹ \\(138\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(138\\). Found the cost of the cloth, \\(3 × 46 = 138\\), and wrote that as the change without taking it from the ₹ \\(200\\) note.",
        "misconceptionId": "G4-INCOMPLETE:r5-A"
      },
      {
        "text": "₹ \\(62\\)",
        "correct": true,
        "feedback": "Correct. The bill is \\(3 × 46 = 138\\), and the change is \\(200 − 138 = 62\\) rupees."
      },
      {
        "text": "₹ \\(80\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(80\\). Multiplied only the tens of \\(46\\), \\(3 × 40 = 120\\), and forgot the \\(6\\) ones, so the change came to \\(200 − 120 = 80\\).",
        "misconceptionId": "G4-INCOMPLETE:r5-C"
      },
      {
        "text": "₹ \\(50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(50\\). Rounded \\(46\\) up to \\(50\\) and took the estimate as the answer, \\(3 × 50 = 150\\) and \\(200 − 150 = 50\\).",
        "misconceptionId": "G4-ESTIMATE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a bill from equal items and taking it from a note to get the change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r5-A",
        "description": "Chose ₹ \\(138\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the cost of the cloth, \\(3 × 46 = 138\\), and wrote that as the change without taking it from the ₹ \\(200\\) note.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r5-C",
        "description": "Chose ₹ \\(80\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the tens of \\(46\\), \\(3 × 40 = 120\\), and forgot the \\(6\\) ones, so the change came to \\(200 − 120 = 80\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-ESTIMATE:r5-D",
        "description": "Chose ₹ \\(50\\)",
        "rootCause": "Estimate and Exact Answer Mixed Up — Rounded \\(46\\) up to \\(50\\) and took the estimate as the answer, \\(3 × 50 = 150\\) and \\(200 − 150 = 50\\).",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Tara's family keeps ₹ \\(1\\),\\(240\\) for a trip and sets half of it aside for food. How much is set aside for food?",
    "options": [
      {
        "text": "₹ \\(310\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(310\\). Divided \\(1\\),\\(240 ÷ 4 = 310\\), which is a quarter. A half needs the amount shared into \\(2\\) equal parts.",
        "misconceptionId": "G4-OTHER:r6-A"
      },
      {
        "text": "₹ \\(2\\),\\(480\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\),\\(480\\). Multiplied \\(1\\),\\(240 × 2 = 2\\),\\(480\\), which makes the amount twice as big instead of halving it.",
        "misconceptionId": "G4-OPSWAP:r6-B"
      },
      {
        "text": "₹ \\(1\\),\\(238\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\),\\(238\\). Subtracted \\(2\\) from the amount, \\(1\\),\\(240 − 2 = 1\\),\\(238\\), instead of sharing it into \\(2\\) equal parts.",
        "misconceptionId": "G4-WRONGOP:r6-C"
      },
      {
        "text": "₹ \\(620\\)",
        "correct": true,
        "feedback": "Correct. A half is one of \\(2\\) equal parts, so \\(1\\),\\(240 ÷ 2 = 620\\) rupees."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a quarter of a price in whole rupees.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r6-A",
        "description": "Chose ₹ \\(310\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided \\(1\\),\\(240 ÷ 4 = 310\\), which is a quarter.",
        "remediation": "A half needs the amount shared into \\(2\\) equal parts."
      },
      {
        "misconceptionId": "G4-OPSWAP:r6-B",
        "description": "Chose ₹ \\(2\\),\\(480\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(1\\),\\(240 × 2 = 2\\),\\(480\\), which makes the amount twice as big instead of halving it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:r6-C",
        "description": "Chose ₹ \\(1\\),\\(238\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) from the amount, \\(1\\),\\(240 − 2 = 1\\),\\(238\\), instead of sharing it into \\(2\\) equal parts.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Meera's scoreboard shows \\(9 + 6 × (5 − 2)\\). Which part is worked first?",
    "options": [
      {
        "text": "\\(9 + 6\\)",
        "correct": false,
        "feedback": "Chose \\(9 + 6\\). Began at the left with the plus, \\(9 + 6 = 15\\), and then \\(15 × 3 = 45\\), but the bracket has to be worked before any other sign.",
        "misconceptionId": "G4-BRACKETS:r7-A"
      },
      {
        "text": "\\(6 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(6 × 5\\). Multiplied the \\(6\\) by the \\(5\\) beside it before looking at the bracket, \\(6 × 5 = 30\\), and then \\(30 − 2 = 28\\) and \\(9 + 28 = 37\\).",
        "misconceptionId": "G4-BRACKETS:r7-B"
      },
      {
        "text": "\\(5 − 2\\)",
        "correct": true,
        "feedback": "Correct. The bracket comes first, \\(5 − 2 = 3\\), then \\(6 × 3 = 18\\), and then \\(9 + 18 = 27\\)."
      },
      {
        "text": "\\(9 + 6 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(9 + 6 × 5\\). Worked the whole stretch before the bracket, \\(6 × 5 = 30\\) and \\(9 + 30 = 39\\), and left the bracket for the end, \\(39 − 2 = 37\\).",
        "misconceptionId": "G4-BRACKETS:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking the part of a calculation that is worked first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r7-A",
        "description": "Chose \\(9 + 6\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Began at the left with the plus, \\(9 + 6 = 15\\), and then \\(15 × 3 = 45\\), but the bracket has to be worked before any other sign.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r7-B",
        "description": "Chose \\(6 × 5\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Multiplied the \\(6\\) by the \\(5\\) beside it before looking at the bracket, \\(6 × 5 = 30\\), and then \\(30 − 2 = 28\\) and \\(9 + 28 = 37\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r7-D",
        "description": "Chose \\(9 + 6 × 5\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the whole stretch before the bracket, \\(6 × 5 = 30\\) and \\(9 + 30 = 39\\), and left the bracket for the end, \\(39 − 2 = 37\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Ananya's library has \\(11\\), \\(14\\), \\(20\\) and \\(29\\) books on its first four shelves. The extra books on each shelf grow by the same amount each time. How many books are on the fifth shelf?",
    "options": [
      {
        "text": "\\(41\\) books",
        "correct": true,
        "feedback": "Correct. The extras are \\(3\\), \\(6\\) and \\(9\\), so the next is \\(12\\) and the fifth shelf has \\(29 + 12 = 41\\) books."
      },
      {
        "text": "\\(35\\) books",
        "correct": false,
        "feedback": "Chose \\(35\\) books. Went back to the extra before the last one, \\(29 + 6 = 35\\), instead of the next extra of \\(12\\).",
        "misconceptionId": "G4-WRONGOP:r8-B"
      },
      {
        "text": "\\(38\\) books",
        "correct": false,
        "feedback": "Chose \\(38\\) books. Added the last extra again, \\(29 + 9 = 38\\), but the extras \\(3\\), \\(6\\), \\(9\\) grow by \\(3\\) each time, so the next is \\(12\\).",
        "misconceptionId": "G4-OTHER:r8-C"
      },
      {
        "text": "\\(32\\) books",
        "correct": false,
        "feedback": "Chose \\(32\\) books. Added the first extra to the last shelf, \\(29 + 3 = 32\\), instead of the next extra of \\(12\\).",
        "misconceptionId": "G4-JOINTAKE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the next number when the gaps grow by the same amount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r8-B",
        "description": "Chose \\(35\\) books",
        "rootCause": "Wrong Operation Substituted — Went back to the extra before the last one, \\(29 + 6 = 35\\), instead of the next extra of \\(12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:r8-C",
        "description": "Chose \\(38\\) books",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the last extra again, \\(29 + 9 = 38\\), but the extras \\(3\\), \\(6\\), \\(9\\) grow by \\(3\\) each time, so the next is \\(12\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r8-D",
        "description": "Chose \\(32\\) books",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the first extra to the last shelf, \\(29 + 3 = 32\\), instead of the next extra of \\(12\\).",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Asha packs \\(1\\),\\(183\\) oranges equally into \\(7\\) crates at the fruit market. How many oranges are in one crate?",
    "options": [
      {
        "text": "\\(1\\),\\(176\\) oranges",
        "correct": false,
        "feedback": "Chose \\(1\\),\\(176\\) oranges. Took the number of crates away from the oranges, \\(1\\),\\(183 − 7 = 1\\),\\(176\\), as if \\(7\\) oranges were removed.",
        "misconceptionId": "G4-OTHER:r9-A"
      },
      {
        "text": "\\(16\\) oranges",
        "correct": false,
        "feedback": "Chose \\(16\\) oranges. Divided only the first three digits, \\(118\\) into \\(7\\) parts, and left out the last digit, so \\(7 × 16 = 112\\) gave \\(16\\) for each crate.",
        "misconceptionId": "G4-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(169\\) oranges",
        "correct": true,
        "feedback": "Correct. The oranges are shared among \\(7\\) equal crates, so \\(1\\),\\(183 ÷ 7 = 169\\) oranges."
      },
      {
        "text": "\\(150\\) oranges",
        "correct": false,
        "feedback": "Chose \\(150\\) oranges. Rounded \\(1\\),\\(183\\) up to \\(1\\),\\(200\\) and \\(7\\) up to \\(8\\), then \\(1\\),\\(200 ÷ 8 = 150\\), and gave the estimate as the exact count.",
        "misconceptionId": "G4-ROUND:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing a total price equally to find the price of one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r9-A",
        "description": "Chose \\(1\\),\\(176\\) oranges",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the number of crates away from the oranges, \\(1\\),\\(183 − 7 = 1\\),\\(176\\), as if \\(7\\) oranges were removed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r9-B",
        "description": "Chose \\(16\\) oranges",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the first three digits, \\(118\\) into \\(7\\) parts, and left out the last digit, so \\(7 × 16 = 112\\) gave \\(16\\) for each crate.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-ROUND:r9-D",
        "description": "Chose \\(150\\) oranges",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(1\\),\\(183\\) up to \\(1\\),\\(200\\) and \\(7\\) up to \\(8\\), then \\(1\\),\\(200 ÷ 8 = 150\\), and gave the estimate as the exact count.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Kabir buys rice for ₹ \\(62\\) and dal for ₹ \\(35\\). The shopkeeper writes ₹ \\(27\\) as the bill. Is the bill reasonable, and why?",
    "options": [
      {
        "text": "Yes, because \\(62 − 35 = 27\\)",
        "correct": false,
        "feedback": "Chose Yes, with \\(62 − 35\\). Took the dal's price away from the rice's price, \\(62 − 35 = 27\\), but a bill adds the prices, so the total is \\(62 + 35 = 97\\).",
        "misconceptionId": "G4-WRONGOP:r10-A"
      },
      {
        "text": "No, because the bill adds two prices, so it is more than ₹ \\(62\\)",
        "correct": true,
        "feedback": "Correct. A bill adds both prices, so it must be more than the larger price ₹ \\(62\\), and ₹ \\(27\\) is less than that."
      },
      {
        "text": "Yes, because ₹ \\(27\\) is less than the ₹ \\(35\\) price of the dal",
        "correct": false,
        "feedback": "Chose Yes, with ₹ \\(27\\) under ₹ \\(35\\). Compared the bill with the price of the dal alone, when the bill must be compared with both items together.",
        "misconceptionId": "G4-COMPARE:r10-C"
      },
      {
        "text": "No, because the bill should be only the larger price, ₹ \\(62\\)",
        "correct": false,
        "feedback": "Chose No, with ₹ \\(62\\) as the bill. Stopped after the first price, so the ₹ \\(35\\) was left out; the bill adds both prices.",
        "misconceptionId": "G4-STOPPED:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging an answer reasonable by its size.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r10-A",
        "description": "Chose Yes, because \\(62 − 35 = 27\\)",
        "rootCause": "Wrong Operation Substituted — With \\(62 − 35\\).",
        "remediation": "Took the dal's price away from the rice's price, \\(62 − 35 = 27\\), but a bill adds the prices, so the total is \\(62 + 35 = 97\\)."
      },
      {
        "misconceptionId": "G4-COMPARE:r10-C",
        "description": "Chose Yes, because ₹ \\(27\\) is less than the ₹ \\(35\\) price of the dal",
        "rootCause": "Values Not Actually Compared — With ₹ \\(27\\) under ₹ \\(35\\).",
        "remediation": "Compared the bill with the price of the dal alone, when the bill must be compared with both items together."
      },
      {
        "misconceptionId": "G4-STOPPED:r10-D",
        "description": "Chose No, because the bill should be only the larger price, ₹ \\(62\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — With ₹ \\(62\\) as the bill.",
        "remediation": "Stopped after the first price, so the ₹ \\(35\\) was left out; the bill adds both prices."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Dev, the cook at the school fair, has \\(140\\) kilograms of rice. He uses \\(4\\) bags of \\(12\\) kilograms each. How much rice is left?",
    "options": [
      {
        "text": "\\(188\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(188\\) kilograms. Added the rice used to the rice in the store, \\(140 + 48 = 188\\), where the rice left must be less than \\(140\\).",
        "misconceptionId": "G4-JOINTAKE:r11-A"
      },
      {
        "text": "\\(128\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(128\\) kilograms. Took away one bag only, \\(140 − 12 = 128\\), and did not take away the other three bags.",
        "misconceptionId": "G4-STOPPED:r11-B"
      },
      {
        "text": "\\(108\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(108\\) kilograms. Turned the ones column round, \\(8 − 0 = 8\\), and then took \\(4\\) tens − \\(4\\) tens = \\(0\\), so \\(140 − 48\\) came out as \\(108\\).",
        "misconceptionId": "G4-ROUND:r11-C"
      },
      {
        "text": "\\(92\\) kilograms",
        "correct": true,
        "feedback": "Correct. The bags hold \\(4 × 12 = 48\\) kilograms, and \\(140 − 48 = 92\\) kilograms are left."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking a quantity sold away from the total mass of equal sacks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:r11-A",
        "description": "Chose \\(188\\) kilograms",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the rice used to the rice in the store, \\(140 + 48 = 188\\), where the rice left must be less than \\(140\\).",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-STOPPED:r11-B",
        "description": "Chose \\(128\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away one bag only, \\(140 − 12 = 128\\), and did not take away the other three bags.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-ROUND:r11-C",
        "description": "Chose \\(108\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Turned the ones column round, \\(8 − 0 = 8\\), and then took \\(4\\) tens − \\(4\\) tens = \\(0\\), so \\(140 − 48\\) came out as \\(108\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Ananya's family drives \\(2\\),\\(648\\) kilometres in the first half of a trip across India and \\(3\\),\\(975\\) kilometres in the second half. How far do they drive in all?",
    "options": [
      {
        "text": "\\(6\\),\\(623\\) kilometres",
        "correct": true,
        "feedback": "Correct. Column by column with carrying: \\(8 + 5 = 13\\), \\(4 + 7 + 1 = 12\\), \\(6 + 9 + 1 = 16\\), \\(2 + 3 + 1 = 6\\), so \\(2\\),\\(648 + 3\\),\\(975 = 6\\),\\(623\\) kilometres."
      },
      {
        "text": "\\(6\\),\\(600\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(6\\),\\(600\\) kilometres. Rounded each number to the nearest hundred, \\(2\\),\\(600 + 4\\),\\(000 = 6\\),\\(600\\), and gave that estimate as the exact total.",
        "misconceptionId": "G4-ROUND:r12-B"
      },
      {
        "text": "\\(6\\),\\(500\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(6\\),\\(500\\) kilometres. Added only the thousands and hundreds, \\(2\\),\\(600 + 3\\),\\(900 = 6\\),\\(500\\), and left out the tens and the ones.",
        "misconceptionId": "G4-INCOMPLETE:r12-C"
      },
      {
        "text": "\\(6\\),\\(613\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(6\\),\\(613\\) kilometres. Added the columns but left out the carry from the ones, so the tens gave \\(4 + 7 = 11\\) and the total fell \\(10\\) short.",
        "misconceptionId": "G4-INCOMPLETE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding larger numbers in columns with carrying.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r12-B",
        "description": "Chose \\(6\\),\\(600\\) kilometres",
        "rootCause": "Rounding or Significant Figures Error — Rounded each number to the nearest hundred, \\(2\\),\\(600 + 4\\),\\(000 = 6\\),\\(600\\), and gave that estimate as the exact total.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r12-C",
        "description": "Chose \\(6\\),\\(500\\) kilometres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the thousands and hundreds, \\(2\\),\\(600 + 3\\),\\(900 = 6\\),\\(500\\), and left out the tens and the ones.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r12-D",
        "description": "Chose \\(6\\),\\(613\\) kilometres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the columns but left out the carry from the ones, so the tens gave \\(4 + 7 = 11\\) and the total fell \\(10\\) short.",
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
  title: "Order of Operations and Problem Solving — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Brackets and the order of operations, one-step and two-step word problems, multi-step problems with money and measures, strategies and systems, and checking answers — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: brackets and the order in which we work, one-step and two-step word problems, multi-step problems with money and measures, strategies and systems, checking answers, and mixed problems. Write your working on paper before you choose. Brackets are written round a calculation, like (3 + 4) × 2, and you work the bracket first. Every number is a whole number, money is in whole rupees, and every question is described in words: there are no pictures.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
