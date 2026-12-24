// Numbers and Place Value — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch01-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch1NumbersPlaceValueL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-1-numbers-place-value";
const CHAPTER_NAME = "Numbers and Place Value";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Reading, writing and place value",
  "C2": "Partitioning and building numbers",
  "C3": "Comparing, ordering and rounding",
  "C4": "The number line and counting in steps",
  "C5": "Negative numbers and temperature",
  "C6": "Number puzzles and mixed problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "tier": "S",
    "question": "Read the six-digit number \\(2\\,40\\,774\\). Name the digit that stands in the thousands place.",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). \\(4\\) is the digit in the ten thousands place, one place to the left of the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:w1-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). \\(2\\) is the first digit on the left, which is in the lakhs place; the question is about the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:w1-B"
      },
      {
        "text": "\\(0\\)",
        "correct": true,
        "feedback": "Correct. Counting from the ones place, the thousands place holds the digit \\(0\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). \\(7\\) is the digit in the hundreds place, one place to the right of the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:w1-D"
      }
    ],
    "retryHint": "Name the places from the right: ones, tens, hundreds, thousands; then read the digit that stands in the place asked for.",
    "backward": "Naming the digit in the thousands place of a six-digit number by counting places from the ones, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w1-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(4\\) is the digit in the ten thousands place, one place to the left of the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w1-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(2\\) is the first digit on the left, which is in the lakhs place; the question is about the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w1-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(7\\) is the digit in the hundreds place, one place to the right of the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "tier": "S",
    "question": "Which number comes \\(3\\) steps after \\(21\\,987\\) when you count on in steps of \\(10\\,000\\)?",
    "options": [
      {
        "text": "\\(61\\,987\\)",
        "correct": false,
        "feedback": "Chose \\(61\\,987\\). That is \\(4\\) steps; only \\(3\\) are needed.",
        "misconceptionId": "G4-STEPCOUNT:w2-A"
      },
      {
        "text": "\\(51\\,987\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) steps of \\(10\\,000\\) is \\(30\\,000\\); \\(21\\,987 + 30\\,000 = 51\\,987\\)."
      },
      {
        "text": "\\(24\\,987\\)",
        "correct": false,
        "feedback": "Chose \\(24\\,987\\). It uses steps of \\(1000\\), one place to the right of \\(10\\,000\\).",
        "misconceptionId": "G4-PLACEVALUE:w2-C"
      },
      {
        "text": "\\(41\\,987\\)",
        "correct": false,
        "feedback": "Chose \\(41\\,987\\). That is only \\(2\\) steps; \\(3\\) steps are needed.",
        "misconceptionId": "G4-STEPCOUNT:w2-D"
      }
    ],
    "retryHint": "Add one step at a time, or multiply the step by the number of steps and add.",
    "backward": "Counting on in ten thousands from a five-digit number changing only the ten thousands digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w2-A",
        "description": "Chose \\(61\\,987\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is \\(4\\) steps; only \\(3\\) are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w2-C",
        "description": "Chose \\(24\\,987\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses steps of \\(1000\\), one place to the right of \\(10\\,000\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w2-D",
        "description": "Chose \\(41\\,987\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is only \\(2\\) steps; \\(3\\) steps are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "tier": "S",
    "question": "Join \\(5\\) lakhs, \\(3\\) ten thousands, \\(3\\) hundreds and \\(2\\) tens and write the number in the Indian style.",
    "options": [
      {
        "text": "\\(5\\,30\\,320\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\,00\\,000 + 30\\,000 + 300 + 20 = 5\\,30\\,320\\); a place with no part has the digit \\(0\\)."
      },
      {
        "text": "\\(53\\,03\\,200\\)",
        "correct": false,
        "feedback": "Chose \\(53\\,03\\,200\\). That has one zero too many: \\(5\\) lakhs, \\(3\\) ten thousands, \\(3\\) hundreds and \\(2\\) tens make a \\(6\\)-digit number.",
        "misconceptionId": "G4-PLACEVALUE:w3-B"
      },
      {
        "text": "\\(5\\,30\\,302\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,30\\,302\\). It treats the \\(2\\) tens as \\(2\\) ones; \\(2\\) tens is \\(20\\).",
        "misconceptionId": "G4-PLACEVALUE:w3-C"
      },
      {
        "text": "\\(53\\,320\\)",
        "correct": false,
        "feedback": "Chose \\(53\\,320\\). It leaves out the empty place instead of writing \\(0\\) there, so the digits to the left of the empty place slide one place to the right and the number is too small.",
        "misconceptionId": "G4-PLACEVALUE:w3-D"
      }
    ],
    "retryHint": "Put each part in its place and write a zero for any place with no part.",
    "backward": "Writing a six-digit number from lakhs and ten thousands and hundreds and tens with zeros in empty places, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w3-B",
        "description": "Chose \\(53\\,03\\,200\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many: \\(5\\) lakhs, \\(3\\) ten thousands, \\(3\\) hundreds and \\(2\\) tens make a \\(6\\)-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w3-C",
        "description": "Chose \\(5\\,30\\,302\\)",
        "rootCause": "Place Value Confused (Digit Value) — It treats the \\(2\\) tens as \\(2\\) ones; \\(2\\) tens is \\(20\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w3-D",
        "description": "Chose \\(53\\,320\\)",
        "rootCause": "Place Value Confused (Digit Value) — It leaves out the empty place instead of writing \\(0\\) there, so the digits to the left of the empty place slide one place to the right and the number is too small.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "tier": "S",
    "question": "A scientist records \\(2\\), \\(−2\\), \\(−9\\) and \\(−1\\) degree Celsius on four days. Which reading is the coldest?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That is the warmest of the four; the question asks for the coldest.",
        "misconceptionId": "G4-WRONGQ:w4-A"
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). A negative number with a smaller digit is closer to zero, so it is warmer, not colder.",
        "misconceptionId": "G4-NEGATIVE:w4-B"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). That is the second coldest of the four, not the coldest; compare it with the number that is colder still.",
        "misconceptionId": "G4-NEGATIVE:w4-C"
      },
      {
        "text": "\\(−9\\)",
        "correct": true,
        "feedback": "Correct. On a number line the numbers go \\(−9\\), \\(−2\\), \\(−1\\), \\(2\\) from left to right, so the coldest is \\(−9\\)."
      }
    ],
    "retryHint": "Every negative number is less than zero and a negative number with a bigger digit is smaller.",
    "backward": "Comparing temperatures above and below zero and knowing the number furthest below zero is coldest, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:w4-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Value Reported — That is the warmest of the four; the question asks for the coldest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-NEGATIVE:w4-B",
        "description": "Chose \\(−1\\)",
        "rootCause": "Negative Number Error (Temperature) — A negative number with a smaller digit is closer to zero, so it is warmer, not colder.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:w4-C",
        "description": "Chose \\(−2\\)",
        "rootCause": "Negative Number Error (Temperature) — That is the second coldest of the four, not the coldest; compare it with the number that is colder still.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "S",
    "question": "To the nearest \\(100\\), what does \\(9150\\) become? Remember that it lies exactly half way.",
    "options": [
      {
        "text": "\\(9150\\)",
        "correct": false,
        "feedback": "Chose \\(9150\\). That is the number itself; it has not been rounded to the nearest \\(100\\).",
        "misconceptionId": "G4-ROUND:w5-A"
      },
      {
        "text": "\\(9200\\)",
        "correct": true,
        "feedback": "Correct. \\(9150\\) is exactly halfway between \\(9100\\) and \\(9200\\), so it rounds up to \\(9200\\)."
      },
      {
        "text": "\\(9250\\)",
        "correct": false,
        "feedback": "Chose \\(9250\\). It raises the leading digits by a whole \\(100\\), rounding too far.",
        "misconceptionId": "G4-ROUND:w5-C"
      },
      {
        "text": "\\(9100\\)",
        "correct": false,
        "feedback": "Chose \\(9100\\). The number is halfway between \\(9100\\) and \\(9200\\), and a halfway number rounds up.",
        "misconceptionId": "G4-ROUND:w5-D"
      }
    ],
    "retryHint": "A number exactly halfway rounds up, so \\(250\\) rounds to \\(300\\) to the nearest \\(100\\).",
    "backward": "Applying the halfway rule when a number lies exactly between two hundreds and so rounds up, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w5-A",
        "description": "Chose \\(9150\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the number itself; it has not been rounded to the nearest \\(100\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:w5-C",
        "description": "Chose \\(9250\\)",
        "rootCause": "Rounding or Significant Figures Error — It raises the leading digits by a whole \\(100\\), rounding too far.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:w5-D",
        "description": "Chose \\(9100\\)",
        "rootCause": "Rounding or Significant Figures Error — The number is halfway between \\(9100\\) and \\(9200\\), and a halfway number rounds up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "tier": "S",
    "question": "Which number lies between \\(123\\) and \\(219\\)?",
    "options": [
      {
        "text": "\\(361\\)",
        "correct": false,
        "feedback": "Chose \\(361\\). Its hundreds digit is above that of \\(219\\), so it is greater than \\(219\\).",
        "misconceptionId": "G4-ORDER:w6-A"
      },
      {
        "text": "\\(161\\)",
        "correct": true,
        "feedback": "Correct. \\(161\\) is greater than \\(123\\) and less than \\(219\\)."
      },
      {
        "text": "\\(219\\)",
        "correct": false,
        "feedback": "Chose \\(219\\). That is the greater of the two given numbers; it is not between them.",
        "misconceptionId": "G4-ORDER:w6-C"
      },
      {
        "text": "\\(222\\)",
        "correct": false,
        "feedback": "Chose \\(222\\). \\(222\\) is greater than \\(219\\), so it falls above the range; the number must be greater than \\(123\\) and less than \\(219\\).",
        "misconceptionId": "G4-ORDER:w6-D"
      }
    ],
    "retryHint": "The number must be greater than the lower and less than the upper; check both.",
    "backward": "Comparing three-digit numbers digit by digit starting with the hundreds to find one in between, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:w6-A",
        "description": "Chose \\(361\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Its hundreds digit is above that of \\(219\\), so it is greater than \\(219\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:w6-C",
        "description": "Chose \\(219\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the greater of the two given numbers; it is not between them.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:w6-D",
        "description": "Chose \\(222\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — \\(222\\) is greater than \\(219\\), so it falls above the range; the number must be greater than \\(123\\) and less than \\(219\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "tier": "S",
    "question": "Look at the six-digit number \\(5\\,94\\,633\\). The digit \\(4\\) stands in which place?",
    "options": [
      {
        "text": "tens",
        "correct": false,
        "feedback": "Chose tens. That is two places away from the digit \\(4\\); counting from the ones, the \\(4\\) is in the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:w7-A"
      },
      {
        "text": "ones",
        "correct": false,
        "feedback": "Chose ones. That place is three away from the digit; counting from the ones place, the digit is in the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:w7-B"
      },
      {
        "text": "ten thousands",
        "correct": false,
        "feedback": "Chose ten thousands. That is the place one to the left of the digit \\(4\\); the \\(4\\) is in the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:w7-C"
      },
      {
        "text": "thousands",
        "correct": true,
        "feedback": "Correct. Counting from the ones place, the digit \\(4\\) is in the thousands place."
      }
    ],
    "retryHint": "Count the places from the right, starting with ones, until you reach the digit.",
    "backward": "Counting places from the ones to find which place holds a digit in a six-digit number, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w7-A",
        "description": "Chose tens",
        "rootCause": "Place Value Confused (Digit Value) — That is two places away from the digit \\(4\\); counting from the ones, the \\(4\\) is in the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w7-B",
        "description": "Chose ones",
        "rootCause": "Place Value Confused (Digit Value) — That place is three away from the digit; counting from the ones place, the digit is in the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w7-C",
        "description": "Chose ten thousands",
        "rootCause": "Place Value Confused (Digit Value) — That is the place one to the left of the digit \\(4\\); the \\(4\\) is in the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "tier": "S",
    "question": "\\(2171\\) lies between which pair of thousands?",
    "options": [
      {
        "text": "\\(3000\\) and \\(4000\\)",
        "correct": false,
        "feedback": "Chose \\(3000\\) and \\(4000\\). Both numbers are greater than \\(2171\\), but \\(2171\\) must lie between the two numbers, with one below it and one above it.",
        "misconceptionId": "G4-ORDER:w8-A"
      },
      {
        "text": "\\(1000\\) and \\(2000\\)",
        "correct": false,
        "feedback": "Chose \\(1000\\) and \\(2000\\). Both numbers are less than \\(2171\\), but \\(2171\\) must lie between the two numbers, with one below it and one above it.",
        "misconceptionId": "G4-ORDER:w8-B"
      },
      {
        "text": "\\(2100\\) and \\(2200\\)",
        "correct": false,
        "feedback": "Chose \\(2100\\) and \\(2200\\). Those are neighbouring hundreds; the question asks for thousands.",
        "misconceptionId": "G4-WRONGQ:w8-C"
      },
      {
        "text": "\\(2000\\) and \\(3000\\)",
        "correct": true,
        "feedback": "Correct. \\(2171\\) is more than \\(2000\\) and less than \\(3000\\)."
      }
    ],
    "retryHint": "The lower number is the number with every place after the named place turned to zero; the upper number is the next one.",
    "backward": "Placing a four-digit number between two thousands by looking at its thousands digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:w8-A",
        "description": "Chose \\(3000\\) and \\(4000\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Both numbers are greater than \\(2171\\), but \\(2171\\) must lie between the two numbers, with one below it and one above it.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:w8-B",
        "description": "Chose \\(1000\\) and \\(2000\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Both numbers are less than \\(2171\\), but \\(2171\\) must lie between the two numbers, with one below it and one above it.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-WRONGQ:w8-C",
        "description": "Chose \\(2100\\) and \\(2200\\)",
        "rootCause": "Wrong Value Reported — Those are neighbouring hundreds; the question asks for thousands.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "tier": "S",
    "question": "These numbers are written in the Indian style. In which one is the digit \\(5\\) worth \\(50\\,000\\)?",
    "options": [
      {
        "text": "\\(3\\,02\\,579\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,02\\,579\\). The digit \\(5\\) is in it, but not in the place that gives \\(50\\,000\\).",
        "misconceptionId": "G4-PLACEVALUE:d1-A"
      },
      {
        "text": "\\(9\\,75\\,660\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,75\\,660\\). Here the digit \\(5\\) is one place to the right, so its value is \\(5000\\).",
        "misconceptionId": "G4-PLACEVALUE:d1-B"
      },
      {
        "text": "\\(8\\,52\\,011\\)",
        "correct": true,
        "feedback": "Correct. In \\(8\\,52\\,011\\) the digit \\(5\\) is in the ten thousands place, so its value is \\(50\\,000\\)."
      },
      {
        "text": "\\(1\\,26\\,995\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,26\\,995\\). Here the digit \\(5\\) is in the ones place, so its value is \\(5\\).",
        "misconceptionId": "G4-PLACEVALUE:d1-D"
      }
    ],
    "backward": "Knowing that the digit in the ten thousands place is worth ten thousand times its face value, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d1-A",
        "description": "Chose \\(3\\,02\\,579\\)",
        "rootCause": "Place Value Confused (Digit Value) — The digit \\(5\\) is in it, but not in the place that gives \\(50\\,000\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d1-B",
        "description": "Chose \\(9\\,75\\,660\\)",
        "rootCause": "Place Value Confused (Digit Value) — Here the digit \\(5\\) is one place to the right, so its value is \\(5000\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d1-D",
        "description": "Chose \\(1\\,26\\,995\\)",
        "rootCause": "Place Value Confused (Digit Value) — Here the digit \\(5\\) is in the ones place, so its value is \\(5\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "tier": "C",
    "question": "The digits \\(7\\) and \\(6\\) of \\(71\\,096\\), in the ten thousands and ones places, swap places. By how much does the number change?",
    "options": [
      {
        "text": "\\(10\\,001\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,001\\). That is the sum of the two place-value changes; one place goes up and the other goes down, so the change is a difference.",
        "misconceptionId": "G4-PLACEVALUE:d2-A"
      },
      {
        "text": "\\(10\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,000\\). That works out the change in one place only; the other digit changes place too.",
        "misconceptionId": "G4-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(9999\\)",
        "correct": true,
        "feedback": "Correct. The change is \\(1 × (10\\,000 − 1) = 9999\\)."
      },
      {
        "text": "\\(99\\,990\\)",
        "correct": false,
        "feedback": "Chose \\(99\\,990\\). That is ten times too large: check the place values of the two places.",
        "misconceptionId": "G4-PLACEVALUE:d2-D"
      }
    ],
    "backward": "Seeing that a digit in the ten thousands place is worth far more than the same digit in the ones place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d2-A",
        "description": "Chose \\(10\\,001\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the sum of the two place-value changes; one place goes up and the other goes down, so the change is a difference.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d2-B",
        "description": "Chose \\(10\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That works out the change in one place only; the other digit changes place too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d2-D",
        "description": "Chose \\(99\\,990\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large: check the place values of the two places.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "tier": "C",
    "question": "\\(9\\,24\\,836\\) passengers used a bus route over a year. How much greater is the value of the digit \\(2\\) than the value of the digit \\(4\\)?",
    "options": [
      {
        "text": "\\(1\\,60\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,60\\,000\\). It has one zero too many; the values are \\(20\\,000\\) and \\(4000\\).",
        "misconceptionId": "G4-PLACEVALUE:d3-A"
      },
      {
        "text": "\\(16\\,000\\)",
        "correct": true,
        "feedback": "Correct. The value of \\(2\\) is \\(20\\,000\\) and the value of \\(4\\) is \\(4000\\); the difference is \\(16\\,000\\)."
      },
      {
        "text": "\\(20\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(20\\,000\\). That is only the value of \\(2\\); the value of \\(4\\) must be taken away.",
        "misconceptionId": "G4-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(38\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(38\\,000\\). It gives each digit the other digit's place value.",
        "misconceptionId": "G4-PLACEVALUE:d3-D"
      }
    ],
    "backward": "Finding what a digit is worth in the ten thousands and thousands places and subtracting the two values, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d3-A",
        "description": "Chose \\(1\\,60\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — It has one zero too many; the values are \\(20\\,000\\) and \\(4000\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d3-C",
        "description": "Chose \\(20\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is only the value of \\(2\\); the value of \\(4\\) must be taken away.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d3-D",
        "description": "Chose \\(38\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — It gives each digit the other digit's place value.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "tier": "H",
    "question": "Look at the table of five daily temperatures in degrees Celsius: day \\(0\\): \\(−5\\); day \\(1\\): \\(−4\\); day \\(2\\): \\(2\\); day \\(3\\): \\(5\\); day \\(4\\): \\(2\\). By how much does it rise most from one day to the next?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. The changes are \\(1\\), \\(6\\), \\(3\\), \\(−3\\); the greatest rise is \\(6\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). That is the first change only; every pair of neighbouring days must be checked.",
        "misconceptionId": "G4-PAIRS:d4-B"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). That is the gap between the highest and lowest readings; the question is about neighbouring days.",
        "misconceptionId": "G4-NEGATIVE:d4-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It compares the readings as if the signs were not there; use the signs to work out each rise.",
        "misconceptionId": "G4-NEGATIVE:d4-D"
      }
    ],
    "backward": "Finding the rise in temperature from one day to the next by counting up across zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d4-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That is the first change only; every pair of neighbouring days must be checked.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d4-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Negative Number Error (Temperature) — That is the gap between the highest and lowest readings; the question is about neighbouring days.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d4-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Negative Number Error (Temperature) — It compares the readings as if the signs were not there; use the signs to work out each rise.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "tier": "T",
    "question": "Four digits are underlined, one in each number: the digit \\(6\\) in \\(7\\,60\\,475\\), the digit \\(8\\) in \\(7\\,87\\,020\\), the digit \\(7\\) in \\(3\\,76\\,019\\) and the digit \\(9\\) in \\(8\\,29\\,108\\). Which underlined digit is worth the most?",
    "options": [
      {
        "text": "\\(60\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(60\\,000\\). That is the value in the first number only; the others must be worked out and compared too.",
        "misconceptionId": "G4-COMPARE:d5-A"
      },
      {
        "text": "\\(80\\,000\\)",
        "correct": true,
        "feedback": "Correct. The values are \\(60\\,000\\), \\(80\\,000\\), \\(70\\,000\\), \\(9000\\); the greatest is \\(80\\,000\\)."
      },
      {
        "text": "\\(9000\\)",
        "correct": false,
        "feedback": "Chose \\(9000\\). That is the value of the digit that is largest by itself, but the greatest value depends on the place the digit is in, not on the digit alone.",
        "misconceptionId": "G4-PLACEVALUE:d5-C"
      },
      {
        "text": "\\(8000\\)",
        "correct": false,
        "feedback": "Chose \\(8000\\). That is ten times smaller than the greatest value; count the zeros that the place gives.",
        "misconceptionId": "G4-PLACEVALUE:d5-D"
      }
    ],
    "backward": "Working out what an underlined digit is worth in a six-digit number and picking the greatest value, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d5-A",
        "description": "Chose \\(60\\,000\\)",
        "rootCause": "Values Not Actually Compared — That is the value in the first number only; the others must be worked out and compared too.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d5-C",
        "description": "Chose \\(9000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the value of the digit that is largest by itself, but the greatest value depends on the place the digit is in, not on the digit alone.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d5-D",
        "description": "Chose \\(8000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times smaller than the greatest value; count the zeros that the place gives.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "S",
    "question": "Rounding \\(6745\\) to the nearest ten gives which number?",
    "options": [
      {
        "text": "\\(6750\\)",
        "correct": true,
        "feedback": "Correct. The ones digit is \\(5\\), so \\(6745\\) rounds up to \\(6750\\)."
      },
      {
        "text": "\\(6700\\)",
        "correct": false,
        "feedback": "Chose \\(6700\\). That is \\(6745\\) rounded to the nearest \\(100\\); the question asks for the nearest \\(10\\).",
        "misconceptionId": "G4-WRONGQ:d6-B"
      },
      {
        "text": "\\(6755\\)",
        "correct": false,
        "feedback": "Chose \\(6755\\). It raises the tens digit but keeps the ones digit; a number rounded to the nearest \\(10\\) ends in \\(0\\).",
        "misconceptionId": "G4-ROUND:d6-C"
      },
      {
        "text": "\\(6740\\)",
        "correct": false,
        "feedback": "Chose \\(6740\\). A number ending in \\(5\\) is halfway, and halfway rounds up.",
        "misconceptionId": "G4-ROUND:d6-D"
      }
    ],
    "backward": "Rounding a four-digit number to the nearest ten by looking at the ones digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d6-B",
        "description": "Chose \\(6700\\)",
        "rootCause": "Wrong Value Reported — That is \\(6745\\) rounded to the nearest \\(100\\); the question asks for the nearest \\(10\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ROUND:d6-C",
        "description": "Chose \\(6755\\)",
        "rootCause": "Rounding or Significant Figures Error — It raises the tens digit but keeps the ones digit; a number rounded to the nearest \\(10\\) ends in \\(0\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d6-D",
        "description": "Chose \\(6740\\)",
        "rootCause": "Rounding or Significant Figures Error — A number ending in \\(5\\) is halfway, and halfway rounds up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "tier": "C",
    "question": "Put the parts in the right places: \\(8\\) hundreds, \\(8\\) thousands, \\(4\\) tens, \\(6\\) ones, \\(8\\) lakhs. What is the number?",
    "options": [
      {
        "text": "\\(80\\,88\\,460\\)",
        "correct": false,
        "feedback": "Chose \\(80\\,88\\,460\\). That has one zero too many: the parts make a \\(6\\)-digit number.",
        "misconceptionId": "G4-PLACEVALUE:d7-A"
      },
      {
        "text": "\\(8\\,08\\,846\\)",
        "correct": true,
        "feedback": "Correct. Put the parts in order, greatest first: \\(8\\,00\\,000 + 8000 + 800 + 40 + 6 = 8\\,08\\,846\\), with \\(0\\) in a place that has no part."
      },
      {
        "text": "\\(88\\,846\\)",
        "correct": false,
        "feedback": "Chose \\(88\\,846\\). It leaves out the places with no part, so the digits move to the wrong places.",
        "misconceptionId": "G4-PLACEVALUE:d7-C"
      },
      {
        "text": "\\(88\\,468\\)",
        "correct": false,
        "feedback": "Chose \\(88\\,468\\). The digits are written in the order the parts are given; each part goes in its own place, greatest place first.",
        "misconceptionId": "G4-DIGITORDER:d7-D"
      }
    ],
    "backward": "Putting thousands and hundreds and tens and ones and lakhs into the right order with a zero in the gap, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d7-A",
        "description": "Chose \\(80\\,88\\,460\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many: the parts make a \\(6\\)-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d7-C",
        "description": "Chose \\(88\\,846\\)",
        "rootCause": "Place Value Confused (Digit Value) — It leaves out the places with no part, so the digits move to the wrong places.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-DIGITORDER:d7-D",
        "description": "Chose \\(88\\,468\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The digits are written in the order the parts are given; each part goes in its own place, greatest place first.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "tier": "S",
    "question": "Look at the thermometer: its marks are \\(2\\) degrees apart and the level is below zero. What temperature is shown, in degrees Celsius?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 330\" width=\"190\" height=\"330\" role=\"img\" aria-label=\"thermometer from -10 to 10 degrees Celsius, marks every 2; the level is at -8\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>thermometer from -10 to 10 degrees Celsius, marks every 2; the level is at -8</title>\n<rect class=\"tube\" x=\"59.0\" y=\"14\" width=\"22\" height=\"270\" rx=\"11\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"bulb\" cx=\"70\" cy=\"296\" r=\"16\" fill=\"#dc2626\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<rect class=\"fluid\" data-level=\"-8\" x=\"65\" y=\"249.00\" width=\"10\" height=\"47.00\" fill=\"#dc2626\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"81.0\" y1=\"274.00\" x2=\"88.0\" y2=\"274.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"81.0\" y1=\"249.00\" x2=\"93.0\" y2=\"249.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-8\" x=\"97.0\" y=\"254.00\" font-size=\"15\" fill=\"#1f2937\">−8</text>\n<line class=\"tick\" data-value=\"-6\" x1=\"81.0\" y1=\"224.00\" x2=\"88.0\" y2=\"224.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-4\" x1=\"81.0\" y1=\"199.00\" x2=\"93.0\" y2=\"199.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-4\" x=\"97.0\" y=\"204.00\" font-size=\"15\" fill=\"#1f2937\">−4</text>\n<line class=\"tick\" data-value=\"-2\" x1=\"81.0\" y1=\"174.00\" x2=\"88.0\" y2=\"174.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"81.0\" y1=\"149.00\" x2=\"93.0\" y2=\"149.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"97.0\" y=\"154.00\" font-size=\"15\" fill=\"#1f2937\">0</text>\n<line class=\"tick\" data-value=\"2\" x1=\"81.0\" y1=\"124.00\" x2=\"88.0\" y2=\"124.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"81.0\" y1=\"99.00\" x2=\"93.0\" y2=\"99.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"4\" x=\"97.0\" y=\"104.00\" font-size=\"15\" fill=\"#1f2937\">4</text>\n<line class=\"tick\" data-value=\"6\" x1=\"81.0\" y1=\"74.00\" x2=\"88.0\" y2=\"74.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"81.0\" y1=\"49.00\" x2=\"93.0\" y2=\"49.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"8\" x=\"97.0\" y=\"54.00\" font-size=\"15\" fill=\"#1f2937\">8</text>\n<line class=\"tick\" data-value=\"10\" x1=\"81.0\" y1=\"24.00\" x2=\"88.0\" y2=\"24.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"unit\" x=\"182\" y=\"18\" text-anchor=\"end\" font-size=\"15\" fill=\"#1f2937\">°C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). That is one mark away from the level; the marks are \\(2\\) apart.",
        "misconceptionId": "G4-NUMLINE:d8-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That has the wrong sign; the level is below zero.",
        "misconceptionId": "G4-NEGATIVE:d8-B"
      },
      {
        "text": "\\(−8\\)",
        "correct": true,
        "feedback": "Correct. The marks are \\(2\\) apart and the level is \\(4\\) marks below zero, so the temperature is \\(−8\\)."
      },
      {
        "text": "\\(−10\\)",
        "correct": false,
        "feedback": "Chose \\(−10\\). That is the nearest labelled number; the level is on an unlabelled mark.",
        "misconceptionId": "G4-NUMLINE:d8-D"
      }
    ],
    "backward": "Reading a thermometer marked in twos by counting marks down from zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d8-A",
        "description": "Chose \\(−6\\)",
        "rootCause": "Number Line Reading Error — That is one mark away from the level; the marks are \\(2\\) apart.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d8-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Negative Number Error (Temperature) — That has the wrong sign; the level is below zero.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NUMLINE:d8-D",
        "description": "Chose \\(−10\\)",
        "rootCause": "Number Line Reading Error — That is the nearest labelled number; the level is on an unlabelled mark.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "C",
    "question": "\\(4971\\) visitors attended a mela. What is that number to the nearest \\(100\\)?",
    "options": [
      {
        "text": "\\(4000\\)",
        "correct": false,
        "feedback": "Chose \\(4000\\). The hundreds digit \\(9\\) rounds up, which carries into the thousands place, so the thousands digit changes too.",
        "misconceptionId": "G4-ROUND:d9-A"
      },
      {
        "text": "\\(4900\\)",
        "correct": false,
        "feedback": "Chose \\(4900\\). It rounds down, but the tens digit is \\(7\\), so the number rounds up.",
        "misconceptionId": "G4-ROUND:d9-B"
      },
      {
        "text": "\\(5000\\)",
        "correct": true,
        "feedback": "Correct. The tens digit is \\(7\\), so the number rounds up; \\(9\\) hundreds plus \\(1\\) hundred makes \\(10\\) hundreds, so \\(4971\\) is \\(5000\\)."
      },
      {
        "text": "\\(50\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(50\\,000\\). A number rounded to the nearest \\(100\\) stays close to \\(4971\\); \\(50\\,000\\) has an extra zero, so it is about ten times too big.",
        "misconceptionId": "G4-ROUND:d9-D"
      }
    ],
    "backward": "Rounding to the nearest hundred when the tens digit is high and the hundreds digit is a nine, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d9-A",
        "description": "Chose \\(4000\\)",
        "rootCause": "Rounding or Significant Figures Error — The hundreds digit \\(9\\) rounds up, which carries into the thousands place, so the thousands digit changes too.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d9-B",
        "description": "Chose \\(4900\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds down, but the tens digit is \\(7\\), so the number rounds up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d9-D",
        "description": "Chose \\(50\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — A number rounded to the nearest \\(100\\) stays close to \\(4971\\); \\(50\\,000\\) has an extra zero, so it is about ten times too big.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "tier": "T",
    "question": "Write three lakh seven thousand in digits.",
    "options": [
      {
        "text": "\\(3\\,07\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) lakh is \\(3\\,00\\,000\\), and the \\(7\\) thousand is \\(7000\\), so the number is \\(3\\,07\\,000\\)."
      },
      {
        "text": "\\(3\\,70\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,70\\,000\\). It puts the thousand part one place too far to the left; the places between the lakh digit and it are zeros.",
        "misconceptionId": "G4-PLACEVALUE:d10-B"
      },
      {
        "text": "\\(37\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(37\\,000\\). It leaves out the zero places between the lakh and the thousand part, so the lakh digit moves down to a lower place and the number is too small.",
        "misconceptionId": "G4-PLACEVALUE:d10-C"
      },
      {
        "text": "\\(3\\,00\\,700\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,00\\,700\\). It writes thousand as hundred; the \\(7\\) stands for \\(7\\) thousand, not \\(7\\) hundred.",
        "misconceptionId": "G4-PLACEVALUE:d10-D"
      }
    ],
    "backward": "Writing a number from words such as lakh and thousand using zeros for the empty places, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d10-B",
        "description": "Chose \\(3\\,70\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — It puts the thousand part one place too far to the left; the places between the lakh digit and it are zeros.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d10-C",
        "description": "Chose \\(37\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — It leaves out the zero places between the lakh and the thousand part, so the lakh digit moves down to a lower place and the number is too small.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d10-D",
        "description": "Chose \\(3\\,00\\,700\\)",
        "rootCause": "Place Value Confused (Digit Value) — It writes thousand as hundred; the \\(7\\) stands for \\(7\\) thousand, not \\(7\\) hundred.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "tier": "C",
    "question": "Anand forgot his four-digit locker code. His notes say: the digit in the thousands place is \\(8\\); the digit in the hundreds place is half of the digit in the thousands place; the digits add up to \\(21\\); the digit in the tens place is \\(3\\) less than the digit in the ones place; the code is an even number. Which code fits every note?",
    "options": [
      {
        "text": "\\(8463\\)",
        "correct": false,
        "feedback": "Chose \\(8463\\). It breaks these notes: the digit in the tens place is \\(3\\) less than the digit in the ones place; the code is an even number. Every note must be true.",
        "misconceptionId": "G4-CLUE:d11-A"
      },
      {
        "text": "\\(4836\\)",
        "correct": false,
        "feedback": "Chose \\(4836\\). It breaks these notes: the digit in the thousands place is \\(8\\); the digit in the hundreds place is half of the digit in the thousands place. Every note must be true.",
        "misconceptionId": "G4-PLACEVALUE:d11-B"
      },
      {
        "text": "\\(8346\\)",
        "correct": false,
        "feedback": "Chose \\(8346\\). It breaks these notes: the digit in the hundreds place is half of the digit in the thousands place; the digit in the tens place is \\(3\\) less than the digit in the ones place. Every note must be true.",
        "misconceptionId": "G4-PLACEVALUE:d11-C"
      },
      {
        "text": "\\(8436\\)",
        "correct": true,
        "feedback": "Correct. The notes fit \\(8436\\): its digits add up to \\(21\\) and every other note is true."
      }
    ],
    "backward": "Using place-value clues to fix each digit of a four-digit code, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d11-A",
        "description": "Chose \\(8463\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It breaks these notes: the digit in the tens place is \\(3\\) less than the digit in the ones place; the code is an even number.",
        "remediation": "Every note must be true."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d11-B",
        "description": "Chose \\(4836\\)",
        "rootCause": "Place Value Confused (Digit Value) — It breaks these notes: the digit in the thousands place is \\(8\\); the digit in the hundreds place is half of the digit in the thousands place.",
        "remediation": "Every note must be true."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d11-C",
        "description": "Chose \\(8346\\)",
        "rootCause": "Place Value Confused (Digit Value) — It breaks these notes: the digit in the hundreds place is half of the digit in the thousands place; the digit in the tens place is \\(3\\) less than the digit in the ones place.",
        "remediation": "Every note must be true."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "tier": "C",
    "question": "What is the smallest six-digit number with all different digits and an even last digit?",
    "options": [
      {
        "text": "\\(12\\,346\\)",
        "correct": false,
        "feedback": "Chose \\(12\\,346\\). It puts \\(0\\) first, so it is only a \\(5\\)-digit number; the first digit of a six-digit number cannot be \\(0\\).",
        "misconceptionId": "G4-PLACEVALUE:d12-A"
      },
      {
        "text": "\\(1\\,02\\,346\\)",
        "correct": true,
        "feedback": "Correct. Build from the left with the smallest digits that are not yet used, and keep a digit that is even for the end: \\(1\\,02\\,346\\)."
      },
      {
        "text": "\\(1\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,00\\,000\\). It uses a digit more than once; all the digits must be different.",
        "misconceptionId": "G4-CLUE:d12-C"
      },
      {
        "text": "\\(1\\,02\\,345\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,02\\,345\\). It ends in \\(5\\), which is not even; the last digit must be even.",
        "misconceptionId": "G4-CLUE:d12-D"
      }
    ],
    "backward": "Building the smallest number from the smallest unused digits keeping zero out of the first place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d12-A",
        "description": "Chose \\(12\\,346\\)",
        "rootCause": "Place Value Confused (Digit Value) — It puts \\(0\\) first, so it is only a \\(5\\)-digit number; the first digit of a six-digit number cannot be \\(0\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-CLUE:d12-C",
        "description": "Chose \\(1\\,00\\,000\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It uses a digit more than once; all the digits must be different.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:d12-D",
        "description": "Chose \\(1\\,02\\,345\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It ends in \\(5\\), which is not even; the last digit must be even.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "tier": "T",
    "question": "The number line shows the temperatures at four hill stations, W, X, Y, Z, in degrees Celsius. Which statement is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: W at -8, X at 4, Y at -4, Z at -6\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: W at -8, X at 4, Y at -4, Z at -6</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-9\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"116.00\" y1=\"57\" x2=\"116.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-7\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-6\" x1=\"182.00\" y1=\"57\" x2=\"182.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-5\" x1=\"215.00\" y1=\"53\" x2=\"215.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-4\" x1=\"248.00\" y1=\"57\" x2=\"248.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-3\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-2\" x1=\"314.00\" y1=\"57\" x2=\"314.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-1\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"1\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2\" x1=\"446.00\" y1=\"57\" x2=\"446.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"512.00\" y1=\"57\" x2=\"512.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5\" x1=\"545.00\" y1=\"53\" x2=\"545.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"6\" x1=\"578.00\" y1=\"57\" x2=\"578.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"644.00\" y1=\"57\" x2=\"644.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"9\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−10</text>\n<text class=\"tick-label\" data-value=\"-5\" x=\"215.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−5</text>\n<text class=\"tick-label\" data-value=\"0\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"5\" x=\"545.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">5</text>\n<text class=\"tick-label\" data-value=\"10\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">10</text>\n<line class=\"zero\" x1=\"380.00\" y1=\"48\" x2=\"380.00\" y2=\"76\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" data-letter=\"W\" cx=\"116.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"116.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">W</text>\n<circle class=\"pt\" data-letter=\"X\" cx=\"512.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"512.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">X</text>\n<circle class=\"pt\" data-letter=\"Y\" cx=\"248.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"248.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">Y</text>\n<circle class=\"pt\" data-letter=\"Z\" cx=\"182.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"182.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">Z</text>\n</svg></div>",
    "options": [
      {
        "text": "Z is colder than W",
        "correct": false,
        "feedback": "Chose Z is colder than W. The line is read the wrong way round; colder means further left on the line, and W is further left than Z.",
        "misconceptionId": "G4-ROUND:d13-A"
      },
      {
        "text": "Z is warmer than W and colder than Y",
        "correct": true,
        "feedback": "Correct. The points read W is at \\(−8\\), X is at \\(4\\), Y is at \\(−4\\), Z is at \\(−6\\); so Z is to the right of W and to the left of Y."
      },
      {
        "text": "Y is colder than Z",
        "correct": false,
        "feedback": "Chose Y is colder than Z. It compares \\(4\\) and \\(6\\) and ignores the signs; on the line Y is to the right of Z, so Y is warmer.",
        "misconceptionId": "G4-NEGATIVE:d13-C"
      },
      {
        "text": "X and Y show the same temperature",
        "correct": false,
        "feedback": "Chose X and Y show the same temperature. Both points are \\(4\\) away from zero, but X is above zero and Y is below zero, so they are different temperatures.",
        "misconceptionId": "G4-NEGATIVE:d13-D"
      }
    ],
    "backward": "Reading temperatures above and below zero from a number line, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d13-A",
        "description": "Chose Z is colder than W",
        "rootCause": "Rounding or Significant Figures Error — The line is read the wrong way round; colder means further left on the line, and W is further left than Z.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d13-C",
        "description": "Chose Y is colder than Z",
        "rootCause": "Negative Number Error (Temperature) — It compares \\(4\\) and \\(6\\) and ignores the signs; on the line Y is to the right of Z, so Y is warmer.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d13-D",
        "description": "Chose X and Y show the same temperature",
        "rootCause": "Negative Number Error (Temperature) — Both points are \\(4\\) away from zero, but X is above zero and Y is below zero, so they are different temperatures.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "tier": "H",
    "question": "A frog makes \\(3\\) hops of \\(750\\) to the right, then \\(2\\) hops of \\(750\\) to the left, beginning from the point A marked on the line. Which number does it reach?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 4500, labelled every 1250, marks every 250, labelled every 5 marks; points: A at 2000\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 4500, labelled every 1250, marks every 250, labelled every 5 marks; points: A at 2000</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"250\" x1=\"86.67\" y1=\"57\" x2=\"86.67\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"123.33\" y1=\"57\" x2=\"123.33\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"750\" x1=\"160.00\" y1=\"57\" x2=\"160.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1000\" x1=\"196.67\" y1=\"57\" x2=\"196.67\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1250\" x1=\"233.33\" y1=\"53\" x2=\"233.33\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"1500\" x1=\"270.00\" y1=\"57\" x2=\"270.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1750\" x1=\"306.67\" y1=\"57\" x2=\"306.67\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2000\" x1=\"343.33\" y1=\"57\" x2=\"343.33\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2250\" x1=\"380.00\" y1=\"57\" x2=\"380.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2500\" x1=\"416.67\" y1=\"53\" x2=\"416.67\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"2750\" x1=\"453.33\" y1=\"57\" x2=\"453.33\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3000\" x1=\"490.00\" y1=\"57\" x2=\"490.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3250\" x1=\"526.67\" y1=\"57\" x2=\"526.67\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3500\" x1=\"563.33\" y1=\"57\" x2=\"563.33\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3750\" x1=\"600.00\" y1=\"53\" x2=\"600.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"4000\" x1=\"636.67\" y1=\"57\" x2=\"636.67\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4250\" x1=\"673.33\" y1=\"57\" x2=\"673.33\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4500\" x1=\"710.00\" y1=\"57\" x2=\"710.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"1250\" x=\"233.33\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1250</text>\n<text class=\"tick-label\" data-value=\"2500\" x=\"416.67\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">2500</text>\n<text class=\"tick-label\" data-value=\"3750\" x=\"600.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">3750</text>\n<circle class=\"pt\" data-letter=\"A\" cx=\"343.33\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"343.33\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(2750\\)",
        "correct": true,
        "feedback": "Correct. A is at \\(2000\\). \\(3\\) hops of \\(750\\) on and \\(2\\) back is \\(1\\) net hop: \\(2000 + 750 = 2750\\)."
      },
      {
        "text": "\\(2075\\)",
        "correct": false,
        "feedback": "Chose \\(2075\\). It uses hops of \\(75\\), one place to the right of \\(750\\).",
        "misconceptionId": "G4-PLACEVALUE:d14-B"
      },
      {
        "text": "\\(3000\\)",
        "correct": false,
        "feedback": "Chose \\(3000\\). The start is misread by one mark; the marks are \\(250\\) apart.",
        "misconceptionId": "G4-NUMLINE:d14-C"
      },
      {
        "text": "\\(3500\\)",
        "correct": false,
        "feedback": "Chose \\(3500\\). One extra hop of \\(750\\) has been counted, which carries the answer \\(750\\) past the right one.",
        "misconceptionId": "G4-CARRY:d14-D"
      }
    ],
    "backward": "Counting in equal jumps along a number line moving right and then back left from a marked point, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d14-B",
        "description": "Chose \\(2075\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses hops of \\(75\\), one place to the right of \\(750\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-NUMLINE:d14-C",
        "description": "Chose \\(3000\\)",
        "rootCause": "Number Line Reading Error — The start is misread by one mark; the marks are \\(250\\) apart.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-CARRY:d14-D",
        "description": "Chose \\(3500\\)",
        "rootCause": "Carry Missed or Doubled When Adding — One extra hop of \\(750\\) has been counted, which carries the answer \\(750\\) past the right one.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "tier": "C",
    "question": "A ticket machine has digit blocks \\(3\\), \\(8\\), \\(5\\), \\(4\\) and \\(7\\). Using each block once, it prints a five-digit number. Tickets with an even number win a prize. What is the greatest winning ticket number?",
    "options": [
      {
        "text": "\\(35\\,784\\)",
        "correct": false,
        "feedback": "Chose \\(35\\,784\\). The even digit \\(4\\) is at the end, but the other digits are written smallest first, which makes a small number.",
        "misconceptionId": "G4-CLUE:d15-A"
      },
      {
        "text": "\\(75\\,438\\)",
        "correct": false,
        "feedback": "Chose \\(75\\,438\\). It puts the greatest even digit \\(8\\) last, which takes \\(8\\) away from the front; the smallest even digit \\(4\\) should go last.",
        "misconceptionId": "G4-CLUE:d15-B"
      },
      {
        "text": "\\(87\\,534\\)",
        "correct": true,
        "feedback": "Correct. The last digit must be even. The best choice is the smaller even digit \\(4\\) last, with the others largest first: \\(87\\,534\\)."
      },
      {
        "text": "\\(87\\,354\\)",
        "correct": false,
        "feedback": "Chose \\(87\\,354\\). The even digit is at the end, but \\(3\\) and \\(5\\) are the wrong way round, so the other digits are not in order from largest to smallest.",
        "misconceptionId": "G4-CLUE:d15-D"
      }
    ],
    "backward": "Building the greatest number from digit cards when the last digit is restricted, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d15-A",
        "description": "Chose \\(35\\,784\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — The even digit \\(4\\) is at the end, but the other digits are written smallest first, which makes a small number.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:d15-B",
        "description": "Chose \\(75\\,438\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It puts the greatest even digit \\(8\\) last, which takes \\(8\\) away from the front; the smallest even digit \\(4\\) should go last.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:d15-D",
        "description": "Chose \\(87\\,354\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — The even digit is at the end, but \\(3\\) and \\(5\\) are the wrong way round, so the other digits are not in order from largest to smallest.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "tier": "S",
    "question": "P sits on an unlabelled mark of this number line, where only the hundreds are named. What is its value?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 1000, labelled every 100, marks every 20, only the hundreds are labelled; points: P at 360\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 1000, labelled every 100, marks every 20, only the hundreds are labelled; points: P at 360</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"63.20\" y1=\"57\" x2=\"63.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"40\" x1=\"76.40\" y1=\"57\" x2=\"76.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"60\" x1=\"89.60\" y1=\"57\" x2=\"89.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"80\" x1=\"102.80\" y1=\"57\" x2=\"102.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"100\" x1=\"116.00\" y1=\"53\" x2=\"116.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"120\" x1=\"129.20\" y1=\"57\" x2=\"129.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"140\" x1=\"142.40\" y1=\"57\" x2=\"142.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"160\" x1=\"155.60\" y1=\"57\" x2=\"155.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"180\" x1=\"168.80\" y1=\"57\" x2=\"168.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"182.00\" y1=\"53\" x2=\"182.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"220\" x1=\"195.20\" y1=\"57\" x2=\"195.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"240\" x1=\"208.40\" y1=\"57\" x2=\"208.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"260\" x1=\"221.60\" y1=\"57\" x2=\"221.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"280\" x1=\"234.80\" y1=\"57\" x2=\"234.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"248.00\" y1=\"53\" x2=\"248.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"320\" x1=\"261.20\" y1=\"57\" x2=\"261.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"340\" x1=\"274.40\" y1=\"57\" x2=\"274.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"360\" x1=\"287.60\" y1=\"57\" x2=\"287.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"380\" x1=\"300.80\" y1=\"57\" x2=\"300.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"314.00\" y1=\"53\" x2=\"314.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"420\" x1=\"327.20\" y1=\"57\" x2=\"327.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"440\" x1=\"340.40\" y1=\"57\" x2=\"340.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"460\" x1=\"353.60\" y1=\"57\" x2=\"353.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"480\" x1=\"366.80\" y1=\"57\" x2=\"366.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"520\" x1=\"393.20\" y1=\"57\" x2=\"393.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"540\" x1=\"406.40\" y1=\"57\" x2=\"406.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"560\" x1=\"419.60\" y1=\"57\" x2=\"419.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"580\" x1=\"432.80\" y1=\"57\" x2=\"432.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"446.00\" y1=\"53\" x2=\"446.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"620\" x1=\"459.20\" y1=\"57\" x2=\"459.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"640\" x1=\"472.40\" y1=\"57\" x2=\"472.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"660\" x1=\"485.60\" y1=\"57\" x2=\"485.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"680\" x1=\"498.80\" y1=\"57\" x2=\"498.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"700\" x1=\"512.00\" y1=\"53\" x2=\"512.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"720\" x1=\"525.20\" y1=\"57\" x2=\"525.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"740\" x1=\"538.40\" y1=\"57\" x2=\"538.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"760\" x1=\"551.60\" y1=\"57\" x2=\"551.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"780\" x1=\"564.80\" y1=\"57\" x2=\"564.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"578.00\" y1=\"53\" x2=\"578.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"820\" x1=\"591.20\" y1=\"57\" x2=\"591.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"840\" x1=\"604.40\" y1=\"57\" x2=\"604.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"860\" x1=\"617.60\" y1=\"57\" x2=\"617.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"880\" x1=\"630.80\" y1=\"57\" x2=\"630.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"900\" x1=\"644.00\" y1=\"53\" x2=\"644.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"920\" x1=\"657.20\" y1=\"57\" x2=\"657.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"940\" x1=\"670.40\" y1=\"57\" x2=\"670.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"960\" x1=\"683.60\" y1=\"57\" x2=\"683.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"980\" x1=\"696.80\" y1=\"57\" x2=\"696.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1000\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"100\" x=\"116.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">100</text>\n<text class=\"tick-label\" data-value=\"200\" x=\"182.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">200</text>\n<text class=\"tick-label\" data-value=\"300\" x=\"248.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">300</text>\n<text class=\"tick-label\" data-value=\"400\" x=\"314.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">400</text>\n<text class=\"tick-label\" data-value=\"500\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">500</text>\n<text class=\"tick-label\" data-value=\"600\" x=\"446.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">600</text>\n<text class=\"tick-label\" data-value=\"700\" x=\"512.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">700</text>\n<text class=\"tick-label\" data-value=\"800\" x=\"578.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">800</text>\n<text class=\"tick-label\" data-value=\"900\" x=\"644.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">900</text>\n<text class=\"tick-label\" data-value=\"1000\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1000</text>\n<circle class=\"pt\" data-letter=\"P\" cx=\"287.60\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"287.60\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). That is the nearest labelled number; P is on an unlabelled mark.",
        "misconceptionId": "G4-NUMLINE:d16-A"
      },
      {
        "text": "\\(380\\)",
        "correct": false,
        "feedback": "Chose \\(380\\). That is the mark after P; P is one mark before it.",
        "misconceptionId": "G4-NUMLINE:d16-B"
      },
      {
        "text": "\\(340\\)",
        "correct": false,
        "feedback": "Chose \\(340\\). That is the mark before P; P is one mark after it.",
        "misconceptionId": "G4-NUMLINE:d16-C"
      },
      {
        "text": "\\(360\\)",
        "correct": true,
        "feedback": "Correct. The marks are \\(20\\) apart, and P is \\(18\\) marks from \\(0\\), so P shows \\(360\\)."
      }
    ],
    "backward": "Finding the gap between unlabelled marks in twenties and counting marks from zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d16-A",
        "description": "Chose \\(400\\)",
        "rootCause": "Number Line Reading Error — That is the nearest labelled number; P is on an unlabelled mark.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d16-B",
        "description": "Chose \\(380\\)",
        "rootCause": "Number Line Reading Error — That is the mark after P; P is one mark before it.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d16-C",
        "description": "Chose \\(340\\)",
        "rootCause": "Number Line Reading Error — That is the mark before P; P is one mark after it.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "H",
    "question": "Four learners were asked for the greatest whole number that rounds to \\(3000\\) to the nearest \\(1000\\). Uma says \\(3999\\), Tara says \\(3499\\), Vir says \\(3500\\) and Wasim says \\(3000\\). Whose answer is correct?",
    "options": [
      {
        "text": "Uma",
        "correct": false,
        "feedback": "Chose Uma. \\(3999\\) is the greatest number below \\(4000\\), but it rounds up to \\(4000\\), not to \\(3000\\).",
        "misconceptionId": "G4-ROUND:d17-A"
      },
      {
        "text": "Tara",
        "correct": true,
        "feedback": "Correct. Numbers from \\(2500\\) up to \\(3499\\) round to \\(3000\\); the greatest is \\(3499\\)."
      },
      {
        "text": "Vir",
        "correct": false,
        "feedback": "Chose Vir. \\(3500\\) is exactly halfway between \\(3000\\) and \\(4000\\), so it rounds up to \\(4000\\), not to \\(3000\\).",
        "misconceptionId": "G4-ROUND:d17-C"
      },
      {
        "text": "Wasim",
        "correct": false,
        "feedback": "Chose Wasim. \\(3000\\) does round to \\(3000\\), but \\(3499\\) also rounds to \\(3000\\) and is greater, so \\(3000\\) is not the greatest.",
        "misconceptionId": "G4-ROUND:d17-D"
      }
    ],
    "backward": "Rounding a four-digit number to the nearest \\(1000\\) and knowing that a half rounds up, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d17-A",
        "description": "Chose Uma",
        "rootCause": "Rounding or Significant Figures Error — \\(3999\\) is the greatest number below \\(4000\\), but it rounds up to \\(4000\\), not to \\(3000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d17-C",
        "description": "Chose Vir",
        "rootCause": "Rounding or Significant Figures Error — \\(3500\\) is exactly halfway between \\(3000\\) and \\(4000\\), so it rounds up to \\(4000\\), not to \\(3000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d17-D",
        "description": "Chose Wasim",
        "rootCause": "Rounding or Significant Figures Error — \\(3000\\) does round to \\(3000\\), but \\(3499\\) also rounds to \\(3000\\) and is greater, so \\(3000\\) is not the greatest.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "tier": "H",
    "question": "Look at the five numbers \\(7706\\), \\(1978\\), \\(3550\\), \\(3076\\), \\(5929\\). Find the third greatest and round it to the nearest \\(100\\).",
    "options": [
      {
        "text": "\\(3600\\)",
        "correct": true,
        "feedback": "Correct. The third greatest is \\(3550\\), which rounds to \\(3600\\)."
      },
      {
        "text": "\\(3500\\)",
        "correct": false,
        "feedback": "Chose \\(3500\\). It rounds the wrong way; look at the tens digit.",
        "misconceptionId": "G4-ROUND:d18-B"
      },
      {
        "text": "\\(3550\\)",
        "correct": false,
        "feedback": "Chose \\(3550\\). That is the correct number from the list, but it has not been rounded.",
        "misconceptionId": "G4-ROUND:d18-C"
      },
      {
        "text": "\\(3100\\)",
        "correct": false,
        "feedback": "Chose \\(3100\\). That rounds the next number down the ranking, not the one asked about.",
        "misconceptionId": "G4-WRONGQ:d18-D"
      }
    ],
    "backward": "Ordering five four-digit numbers from greatest to least before rounding the third one to the nearest hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d18-B",
        "description": "Chose \\(3500\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the wrong way; look at the tens digit.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d18-C",
        "description": "Chose \\(3550\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the correct number from the list, but it has not been rounded.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-WRONGQ:d18-D",
        "description": "Chose \\(3100\\)",
        "rootCause": "Wrong Value Reported — That rounds the next number down the ranking, not the one asked about.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "tier": "H",
    "question": "Five children each hold one digit card and stand in a row to make a five-digit number. The ten thousands place is at the left end and the ones place is at the right end. Clue \\(1\\): the child at the right end holds \\(5\\). Clue \\(2\\): the card in the tens place is \\(4\\) more than the card in the ones place. Clue \\(3\\): the card in the thousands place is \\(2\\) less than the card in the tens place. Clue \\(4\\): the card in the ten thousands place is \\(5\\) less than the card in the thousands place. Clue \\(5\\): the card in the hundreds place is \\(9\\) less than the card in the tens place. Which number do the cards make, from left to right?",
    "options": [
      {
        "text": "\\(59\\,072\\)",
        "correct": false,
        "feedback": "Chose \\(59\\,072\\). The digits are written starting from the ones place, so the order is reversed; the number must be read from the ten thousands place down to the ones place.",
        "misconceptionId": "G4-DIGITORDER:d19-A"
      },
      {
        "text": "\\(27\\,905\\)",
        "correct": false,
        "feedback": "Chose \\(27\\,905\\). The digits in the hundreds place and the tens place are the wrong way round, so some clues are not true.",
        "misconceptionId": "G4-CLUE:d19-B"
      },
      {
        "text": "\\(47\\,095\\)",
        "correct": false,
        "feedback": "Chose \\(47\\,095\\). The card in the ten thousands place is found from the card in the tens place instead of the card in the thousands place, which is not what the clue says.",
        "misconceptionId": "G4-CLUE:d19-C"
      },
      {
        "text": "\\(27\\,095\\)",
        "correct": true,
        "feedback": "Correct. Check each clue place by place: the digits are \\(2\\), \\(7\\), \\(0\\), \\(9\\), \\(5\\), so the number is \\(27\\,095\\)."
      }
    ],
    "backward": "Writing the value of each digit of a five-digit number in its place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:d19-A",
        "description": "Chose \\(59\\,072\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The digits are written starting from the ones place, so the order is reversed; the number must be read from the ten thousands place down to the ones place.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-CLUE:d19-B",
        "description": "Chose \\(27\\,905\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — The digits in the hundreds place and the tens place are the wrong way round, so some clues are not true.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:d19-C",
        "description": "Chose \\(47\\,095\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — The card in the ten thousands place is found from the card in the tens place instead of the card in the thousands place, which is not what the clue says.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "tier": "H",
    "question": "Which is the first number above \\(1722\\) when you count on from \\(250\\) in steps of \\(250\\)?",
    "options": [
      {
        "text": "\\(1722\\)",
        "correct": false,
        "feedback": "Chose \\(1722\\). That is the limit itself, which is not in the counting pattern.",
        "misconceptionId": "G4-COUNT:d20-A"
      },
      {
        "text": "\\(1725\\)",
        "correct": false,
        "feedback": "Chose \\(1725\\). It counts in steps of \\(25\\) (\\(250\\), \\(275\\), \\(300\\), …) instead of \\(250\\); those steps first pass \\(1722\\) at \\(1725\\).",
        "misconceptionId": "G4-STEPCOUNT:d20-B"
      },
      {
        "text": "\\(1500\\)",
        "correct": false,
        "feedback": "Chose \\(1500\\). That is the last number before \\(1722\\); the question asks for the first number above it.",
        "misconceptionId": "G4-WRONGQ:d20-C"
      },
      {
        "text": "\\(1750\\)",
        "correct": true,
        "feedback": "Correct. The pattern goes \\(250\\), \\(500\\), \\(750\\), … and the first term above \\(1722\\) is \\(1750\\)."
      }
    ],
    "backward": "Counting on in steps of two hundred and fifty past a four-digit target, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d20-A",
        "description": "Chose \\(1722\\)",
        "rootCause": "Counting Off-By-One — That is the limit itself, which is not in the counting pattern.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d20-B",
        "description": "Chose \\(1725\\)",
        "rootCause": "Counting Pattern Step Misapplied — It counts in steps of \\(25\\) (\\(250\\), \\(275\\), \\(300\\), …) instead of \\(250\\); those steps first pass \\(1722\\) at \\(1725\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-WRONGQ:d20-C",
        "description": "Chose \\(1500\\)",
        "rootCause": "Wrong Value Reported — That is the last number before \\(1722\\); the question asks for the first number above it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A newspaper says \\(8000\\) people came to a fair, to the nearest \\(1000\\). What is the greatest whole number of people it could really have been?",
    "options": [
      {
        "text": "\\(8999\\)",
        "correct": false,
        "feedback": "Chose \\(8999\\). That is the greatest number below \\(9000\\), but it rounds up to \\(9000\\) to the nearest \\(1000\\), not to \\(8000\\).",
        "misconceptionId": "G4-ROUND:r1-A"
      },
      {
        "text": "\\(7500\\)",
        "correct": false,
        "feedback": "Chose \\(7500\\). That is the lowest number that rounds to \\(8000\\), not the greatest; the greatest is at the top of the range.",
        "misconceptionId": "G4-ROUND:r1-B"
      },
      {
        "text": "\\(8499\\)",
        "correct": true,
        "feedback": "Correct. Numbers from \\(7500\\) up to \\(8499\\) round to \\(8000\\); the greatest is \\(8499\\)."
      },
      {
        "text": "\\(8049\\)",
        "correct": false,
        "feedback": "Chose \\(8049\\). That works to the nearest \\(100\\) instead of the nearest \\(1000\\); numbers up to \\(8499\\) round to \\(8000\\) to the nearest \\(1000\\).",
        "misconceptionId": "G4-ROUND:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding a four-digit number to the nearest \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r1-A",
        "description": "Chose \\(8999\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the greatest number below \\(9000\\), but it rounds up to \\(9000\\) to the nearest \\(1000\\), not to \\(8000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:r1-B",
        "description": "Chose \\(7500\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the lowest number that rounds to \\(8000\\), not the greatest; the greatest is at the top of the range.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:r1-D",
        "description": "Chose \\(8049\\)",
        "rootCause": "Rounding or Significant Figures Error — That works to the nearest \\(100\\) instead of the nearest \\(1000\\); numbers up to \\(8499\\) round to \\(8000\\) to the nearest \\(1000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "A beetle makes \\(3\\) hops of \\(800\\) to the right, then \\(2\\) hops of \\(800\\) to the left, beginning from the point A marked on the line. Which number does it reach?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 8000, labelled every 2000, marks every 400, labelled every 5 marks; points: A at 2400\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 8000, labelled every 2000, marks every 400, labelled every 5 marks; points: A at 2400</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"116.00\" y1=\"57\" x2=\"116.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1200\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1600\" x1=\"182.00\" y1=\"57\" x2=\"182.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2000\" x1=\"215.00\" y1=\"53\" x2=\"215.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"2400\" x1=\"248.00\" y1=\"57\" x2=\"248.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2800\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3200\" x1=\"314.00\" y1=\"57\" x2=\"314.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3600\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4000\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"4400\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4800\" x1=\"446.00\" y1=\"57\" x2=\"446.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5200\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5600\" x1=\"512.00\" y1=\"57\" x2=\"512.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"6000\" x1=\"545.00\" y1=\"53\" x2=\"545.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"6400\" x1=\"578.00\" y1=\"57\" x2=\"578.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"6800\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7200\" x1=\"644.00\" y1=\"57\" x2=\"644.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7600\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8000\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"2000\" x=\"215.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">2000</text>\n<text class=\"tick-label\" data-value=\"4000\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">4000</text>\n<text class=\"tick-label\" data-value=\"6000\" x=\"545.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">6000</text>\n<text class=\"tick-label\" data-value=\"8000\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">8000</text>\n<circle class=\"pt\" data-letter=\"A\" cx=\"248.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"248.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(3200\\)",
        "correct": true,
        "feedback": "Correct. A is at \\(2400\\). \\(3\\) hops of \\(800\\) on and \\(2\\) back is \\(1\\) net hop: \\(2400 + 800 = 3200\\)."
      },
      {
        "text": "\\(6400\\)",
        "correct": false,
        "feedback": "Chose \\(6400\\). All \\(5\\) hops are taken to the right; the \\(2\\) hops to the left must be taken back.",
        "misconceptionId": "G4-NUMLINE:r2-B"
      },
      {
        "text": "\\(800\\)",
        "correct": false,
        "feedback": "Chose \\(800\\). That is only the net distance moved; the journey begins at A, not at \\(0\\).",
        "misconceptionId": "G4-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(3600\\)",
        "correct": false,
        "feedback": "Chose \\(3600\\). The start is misread by one mark; the marks are \\(400\\) apart.",
        "misconceptionId": "G4-NUMLINE:r2-D"
      }
    ],
    "backward": "Counting in equal jumps of eight hundred along a number line moving right and then back left, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:r2-B",
        "description": "Chose \\(6400\\)",
        "rootCause": "Number Line Reading Error — All \\(5\\) hops are taken to the right; the \\(2\\) hops to the left must be taken back.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r2-C",
        "description": "Chose \\(800\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is only the net distance moved; the journey begins at A, not at \\(0\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-NUMLINE:r2-D",
        "description": "Chose \\(3600\\)",
        "rootCause": "Number Line Reading Error — The start is misread by one mark; the marks are \\(400\\) apart.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "A chart marks the temperatures of four towns, G, H, J, K, on a number line, in degrees Celsius. Which statement is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: G at -9, H at -2, J at 0, K at 6\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: G at -9, H at -2, J at 0, K at 6</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-9\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"116.00\" y1=\"57\" x2=\"116.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-7\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-6\" x1=\"182.00\" y1=\"57\" x2=\"182.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-5\" x1=\"215.00\" y1=\"53\" x2=\"215.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-4\" x1=\"248.00\" y1=\"57\" x2=\"248.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-3\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-2\" x1=\"314.00\" y1=\"57\" x2=\"314.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-1\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"1\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2\" x1=\"446.00\" y1=\"57\" x2=\"446.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"512.00\" y1=\"57\" x2=\"512.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5\" x1=\"545.00\" y1=\"53\" x2=\"545.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"6\" x1=\"578.00\" y1=\"57\" x2=\"578.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"644.00\" y1=\"57\" x2=\"644.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"9\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−10</text>\n<text class=\"tick-label\" data-value=\"-5\" x=\"215.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−5</text>\n<text class=\"tick-label\" data-value=\"0\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"5\" x=\"545.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">5</text>\n<text class=\"tick-label\" data-value=\"10\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">10</text>\n<line class=\"zero\" x1=\"380.00\" y1=\"48\" x2=\"380.00\" y2=\"76\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" data-letter=\"G\" cx=\"83.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"83.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">G</text>\n<circle class=\"pt\" data-letter=\"H\" cx=\"314.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"314.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">H</text>\n<circle class=\"pt\" data-letter=\"J\" cx=\"380.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"380.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">J</text>\n<circle class=\"pt\" data-letter=\"K\" cx=\"578.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"578.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">K</text>\n</svg></div>",
    "options": [
      {
        "text": "H is warmer than G, and J is warmer than H",
        "correct": true,
        "feedback": "Correct. The points read G is at \\(−9\\), H is at \\(−2\\), J is at \\(0\\), K is at \\(6\\); so G is furthest left, then H, then J, and each is warmer than the one before."
      },
      {
        "text": "J is colder than H",
        "correct": false,
        "feedback": "Chose J is colder than H. It treats \\(0\\) as the coldest point; every point to the left of zero is colder than \\(0\\), so J is warmer than H.",
        "misconceptionId": "G4-NEGATIVE:r3-B"
      },
      {
        "text": "G and H show the same temperature",
        "correct": false,
        "feedback": "Chose G and H show the same temperature. Both points are below zero, but being below zero does not make them equal; G is much further left than H, so G is colder.",
        "misconceptionId": "G4-NEGATIVE:r3-C"
      },
      {
        "text": "K is colder than G",
        "correct": false,
        "feedback": "Chose K is colder than G. The line is read the wrong way round; colder means further left on the line, and G is further left than K.",
        "misconceptionId": "G4-ROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading points on a number line below and above zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:r3-B",
        "description": "Chose J is colder than H",
        "rootCause": "Negative Number Error (Temperature) — It treats \\(0\\) as the coldest point; every point to the left of zero is colder than \\(0\\), so J is warmer than H.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:r3-C",
        "description": "Chose G and H show the same temperature",
        "rootCause": "Negative Number Error (Temperature) — Both points are below zero, but being below zero does not make them equal; G is much further left than H, so G is colder.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-ROUND:r3-D",
        "description": "Chose K is colder than G",
        "rootCause": "Rounding or Significant Figures Error — The line is read the wrong way round; colder means further left on the line, and G is further left than K.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "Meena has number cards \\(9\\), \\(2\\), \\(7\\), \\(6\\) and \\(1\\). She uses each card once to make a five-digit house number. Houses on the left side of her lane have even numbers. What is the greatest even house number she can make?",
    "options": [
      {
        "text": "\\(97\\,621\\)",
        "correct": false,
        "feedback": "Chose \\(97\\,621\\). That is the greatest number from the cards, but it ends in \\(1\\), an odd digit; the house number must be even.",
        "misconceptionId": "G4-CLUE:r4-A"
      },
      {
        "text": "\\(97\\,216\\)",
        "correct": false,
        "feedback": "Chose \\(97\\,216\\). It puts the greater even digit \\(6\\) last, which takes \\(6\\) away from the front; the smaller even digit \\(2\\) should go last.",
        "misconceptionId": "G4-CLUE:r4-B"
      },
      {
        "text": "\\(97\\,612\\)",
        "correct": true,
        "feedback": "Correct. The last digit must be even. The best choice is the smaller even digit \\(2\\) last, with the others largest first: \\(97\\,612\\)."
      },
      {
        "text": "\\(12\\,796\\)",
        "correct": false,
        "feedback": "Chose \\(12\\,796\\). That is the smallest even number from the cards; the question asks for the greatest.",
        "misconceptionId": "G4-WRONGQ:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building the greatest even number from digit cards.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:r4-A",
        "description": "Chose \\(97\\,621\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — That is the greatest number from the cards, but it ends in \\(1\\), an odd digit; the house number must be even.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:r4-B",
        "description": "Chose \\(97\\,216\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It puts the greater even digit \\(6\\) last, which takes \\(6\\) away from the front; the smaller even digit \\(2\\) should go last.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-WRONGQ:r4-D",
        "description": "Chose \\(12\\,796\\)",
        "rootCause": "Wrong Value Reported — That is the smallest even number from the cards; the question asks for the greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "How is six lakh four thousand written in digits?",
    "options": [
      {
        "text": "\\(6\\,40\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,40\\,000\\). It puts the thousand part one place too far to the left; the places between the lakh digit and it are zeros.",
        "misconceptionId": "G4-PLACEVALUE:r5-A"
      },
      {
        "text": "\\(6\\,04\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) lakh is \\(6\\,00\\,000\\), and the \\(4\\) thousand is \\(4000\\), so the number is \\(6\\,04\\,000\\)."
      },
      {
        "text": "\\(60\\,40\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(60\\,40\\,000\\). That has one digit too many: a lakh is \\(1\\),\\(00\\),\\(000\\), a six-digit number.",
        "misconceptionId": "G4-PLACEVALUE:r5-C"
      },
      {
        "text": "\\(4\\,06\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,06\\,000\\). It swaps the two parts: the \\(6\\) is for the lakh and the \\(4\\) for the thousand, so the number is \\(6\\,04\\,000\\).",
        "misconceptionId": "G4-SWAP:r5-D"
      }
    ],
    "backward": "Writing a number from words such as lakh and thousand with zeros in the empty places, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r5-A",
        "description": "Chose \\(6\\,40\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — It puts the thousand part one place too far to the left; the places between the lakh digit and it are zeros.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r5-C",
        "description": "Chose \\(60\\,40\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one digit too many: a lakh is \\(1\\),\\(00\\),\\(000\\), a six-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-SWAP:r5-D",
        "description": "Chose \\(4\\,06\\,000\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the two parts: the \\(6\\) is for the lakh and the \\(4\\) for the thousand, so the number is \\(6\\,04\\,000\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "Look at the five numbers \\(4673\\), \\(4382\\), \\(4960\\), \\(8174\\), \\(2905\\). Find the third greatest and round it to the nearest \\(100\\).",
    "options": [
      {
        "text": "\\(4700\\)",
        "correct": true,
        "feedback": "Correct. The third greatest is \\(4673\\), which rounds to \\(4700\\)."
      },
      {
        "text": "\\(4400\\)",
        "correct": false,
        "feedback": "Chose \\(4400\\). It ranks by the first digit only, so numbers that start with the same digit stay in the order listed; compare the next digits too.",
        "misconceptionId": "G4-ORDER:r6-B"
      },
      {
        "text": "\\(5000\\)",
        "correct": false,
        "feedback": "Chose \\(5000\\). It rounds to the nearest \\(1000\\); the question asks for the nearest \\(100\\).",
        "misconceptionId": "G4-WRONGQ:r6-C"
      },
      {
        "text": "\\(4600\\)",
        "correct": false,
        "feedback": "Chose \\(4600\\). It rounds the wrong way; look at the tens digit.",
        "misconceptionId": "G4-ROUND:r6-D"
      }
    ],
    "backward": "Ordering five four-digit numbers from greatest to least before rounding the third one to the nearest hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:r6-B",
        "description": "Chose \\(4400\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It ranks by the first digit only, so numbers that start with the same digit stay in the order listed; compare the next digits too.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-WRONGQ:r6-C",
        "description": "Chose \\(5000\\)",
        "rootCause": "Wrong Value Reported — It rounds to the nearest \\(1000\\); the question asks for the nearest \\(100\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ROUND:r6-D",
        "description": "Chose \\(4600\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the wrong way; look at the tens digit.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Look at the table of five daily temperatures in degrees Celsius: day \\(0\\): \\(6\\); day \\(1\\): \\(−1\\); day \\(2\\): \\(1\\); day \\(3\\): \\(5\\); day \\(4\\): \\(3\\). By how much does it rise most from one day to the next?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That is the biggest change, but it is a fall; a rise is a change upwards.",
        "misconceptionId": "G4-OTHER:r7-A"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is a temperature reading from the table, not a change between two days; the question asks how much the temperature rises.",
        "misconceptionId": "G4-WRONGQ:r7-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That adds the two rises, \\(2\\) and \\(4\\); the question asks for the single greatest rise from one day to the next.",
        "misconceptionId": "G4-WRONGQ:r7-C"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. The changes are \\(−7\\), \\(2\\), \\(4\\), \\(−2\\); the greatest rise is \\(4\\)."
      }
    ],
    "backward": "Finding the rise in temperature from one day to the next on a table that crosses zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r7-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That is the biggest change, but it is a fall; a rise is a change upwards.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGQ:r7-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Value Reported — That is a temperature reading from the table, not a change between two days; the question asks how much the temperature rises.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGQ:r7-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Value Reported — That adds the two rises, \\(2\\) and \\(4\\); the question asks for the single greatest rise from one day to the next.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "A cycle lock opens with a five-digit code. The wheels run from the ten thousands wheel at the left end to the ones wheel at the right end. Clue \\(1\\): the ones wheel shows \\(2\\). Clue \\(2\\): the tens wheel shows \\(3\\) more than the ones wheel. Clue \\(3\\): the thousands wheel shows \\(2\\) less than the tens wheel. Clue \\(4\\): the hundreds wheel shows \\(4\\) less than the tens wheel. Clue \\(5\\): the ten thousands wheel shows \\(6\\) more than the hundreds wheel. Which code opens the lock?",
    "options": [
      {
        "text": "\\(73\\,152\\)",
        "correct": true,
        "feedback": "Correct. Check each clue place by place: the digits are \\(7\\), \\(3\\), \\(1\\), \\(5\\), \\(2\\), so the code is \\(73\\,152\\)."
      },
      {
        "text": "\\(73\\,512\\)",
        "correct": false,
        "feedback": "Chose \\(73\\,512\\). The digits in the hundreds place and the tens place are the wrong way round, so some clues are not true.",
        "misconceptionId": "G4-CLUE:r8-B"
      },
      {
        "text": "\\(77\\,152\\)",
        "correct": false,
        "feedback": "Chose \\(77\\,152\\). It adds \\(2\\) to the tens digit for the thousands place where the clue says \\(2\\) less; \"less than\" means subtract.",
        "misconceptionId": "G4-CLUE:r8-C"
      },
      {
        "text": "\\(25\\,317\\)",
        "correct": false,
        "feedback": "Chose \\(25\\,317\\). The digits are written in the order the clues name the wheels, not from the ten thousands wheel down to the ones wheel.",
        "misconceptionId": "G4-CLUE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding digits from clues about their places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:r8-B",
        "description": "Chose \\(73\\,512\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — The digits in the hundreds place and the tens place are the wrong way round, so some clues are not true.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:r8-C",
        "description": "Chose \\(77\\,152\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It adds \\(2\\) to the tens digit for the thousands place where the clue says \\(2\\) less; \"less than\" means subtract.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:r8-D",
        "description": "Chose \\(25\\,317\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — The digits are written in the order the clues name the wheels, not from the ten thousands wheel down to the ones wheel.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "Four digits are underlined, one in each number: the digit \\(7\\) in \\(2\\,67\\,134\\), the digit \\(9\\) in \\(1\\,09\\,356\\), the digit \\(8\\) in \\(4\\,80\\,317\\) and the digit \\(5\\) in \\(7\\,51\\,208\\). Which underlined digit is worth the most?",
    "options": [
      {
        "text": "\\(9000\\)",
        "correct": false,
        "feedback": "Chose \\(9000\\). That is the value of the digit that is largest by itself, but the greatest value depends on the place the digit is in, not on the digit alone.",
        "misconceptionId": "G4-PLACEVALUE:r9-A"
      },
      {
        "text": "\\(8\\,00\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,00\\,000\\). That is ten times too large; the \\(8\\) in \\(4\\,80\\,317\\) is in the ten thousands place, so the value has four zeros.",
        "misconceptionId": "G4-PLACEVALUE:r9-B"
      },
      {
        "text": "\\(7000\\)",
        "correct": false,
        "feedback": "Chose \\(7000\\). That is the smallest of the values; the question asks for the greatest.",
        "misconceptionId": "G4-WRONGQ:r9-C"
      },
      {
        "text": "\\(80\\,000\\)",
        "correct": true,
        "feedback": "Correct. The values are \\(7000\\), \\(9000\\), \\(80\\,000\\), \\(50\\,000\\); the greatest is \\(80\\,000\\)."
      }
    ],
    "backward": "Finding what an underlined digit is worth in a six-digit number and picking the largest value, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r9-A",
        "description": "Chose \\(9000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the value of the digit that is largest by itself, but the greatest value depends on the place the digit is in, not on the digit alone.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r9-B",
        "description": "Chose \\(8\\,00\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large; the \\(8\\) in \\(4\\,80\\,317\\) is in the ten thousands place, so the value has four zeros.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-WRONGQ:r9-C",
        "description": "Chose \\(7000\\)",
        "rootCause": "Wrong Value Reported — That is the smallest of the values; the question asks for the greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "Which is the first number above \\(2630\\) when you count on from \\(400\\) in steps of \\(400\\)?",
    "options": [
      {
        "text": "\\(3200\\)",
        "correct": false,
        "feedback": "Chose \\(3200\\). That is one step further than needed; the number before it is already above \\(2630\\).",
        "misconceptionId": "G4-STEPCOUNT:r10-A"
      },
      {
        "text": "\\(2700\\)",
        "correct": false,
        "feedback": "Chose \\(2700\\). It rounds the limit up to the next hundred instead of counting in the pattern; \\(2700\\) is not in the pattern.",
        "misconceptionId": "G4-ROUND:r10-B"
      },
      {
        "text": "\\(2800\\)",
        "correct": true,
        "feedback": "Correct. The pattern goes \\(400\\), \\(800\\), \\(1200\\), … and the first term above \\(2630\\) is \\(2800\\)."
      },
      {
        "text": "\\(2640\\)",
        "correct": false,
        "feedback": "Chose \\(2640\\). It counts in steps of \\(40\\) (\\(400\\), \\(440\\), \\(480\\), …) instead of \\(400\\); those steps first pass \\(2630\\) at \\(2640\\).",
        "misconceptionId": "G4-STEPCOUNT:r10-D"
      }
    ],
    "backward": "Counting on in steps of four hundred past a four-digit target, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r10-A",
        "description": "Chose \\(3200\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is one step further than needed; the number before it is already above \\(2630\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-ROUND:r10-B",
        "description": "Chose \\(2700\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the limit up to the next hundred instead of counting in the pattern; \\(2700\\) is not in the pattern.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r10-D",
        "description": "Chose \\(2640\\)",
        "rootCause": "Counting Pattern Step Misapplied — It counts in steps of \\(40\\) (\\(400\\), \\(440\\), \\(480\\), …) instead of \\(400\\); those steps first pass \\(2630\\) at \\(2640\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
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
  title: "Numbers and Place Value — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every numbers and place value cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick one-step questions that should take well under a minute; others are longer problems that can take two or three minutes, so plan your time. Some of the timed questions are traps: they look routine but hide a common pitfall. Read each one carefully before you answer. The last four diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
