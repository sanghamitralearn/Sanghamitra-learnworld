// Numbers and Place Value — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch01-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch1NumbersPlaceValueL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-1-numbers-place-value";
const CHAPTER_NAME = "Numbers and Place Value";
const LEVEL = 2;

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
    "question": "Which numeral is three thousand thirteen?",
    "options": [
      {
        "text": "\\(3013\\)",
        "correct": true,
        "feedback": "Correct. Three thousand thirteen has no hundreds, so a \\(0\\) goes in the hundreds place: \\(3013\\)."
      },
      {
        "text": "\\(313\\)",
        "correct": false,
        "feedback": "Chose \\(313\\). It leaves out the zero in the hundreds place; with no hundreds in the words, that place still needs a \\(0\\), which keeps the other digits in their places.",
        "misconceptionId": "G4-PLACEVALUE:w1-B"
      },
      {
        "text": "\\(30\\,130\\)",
        "correct": false,
        "feedback": "Chose \\(30\\,130\\). That has one digit too many: three thousand thirteen is a \\(4\\)-digit number.",
        "misconceptionId": "G4-PLACEVALUE:w1-C"
      },
      {
        "text": "\\(3103\\)",
        "correct": false,
        "feedback": "Chose \\(3103\\). The zero is in the wrong place: the hundreds place is the one with no part in the words.",
        "misconceptionId": "G4-PLACEVALUE:w1-D"
      }
    ],
    "retryHint": "Write each part in its place; a part that is not said, such as no tens, is a zero in that place.",
    "backward": "Writing a four-digit number from words when the hundreds place needs a zero, from earlier years.",
    "forward": "In a later chapter place value is used to add and subtract larger numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w1-B",
        "description": "Chose \\(313\\)",
        "rootCause": "Place Value Confused (Digit Value) — It leaves out the zero in the hundreds place; with no hundreds in the words, that place still needs a \\(0\\), which keeps the other digits in their places.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w1-C",
        "description": "Chose \\(30\\,130\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one digit too many: three thousand thirteen is a \\(4\\)-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w1-D",
        "description": "Chose \\(3103\\)",
        "rootCause": "Place Value Confused (Digit Value) — The zero is in the wrong place: the hundreds place is the one with no part in the words.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "\\(128\\) lies between which two hundreds?",
    "options": [
      {
        "text": "\\(200\\) and \\(300\\)",
        "correct": false,
        "feedback": "Chose \\(200\\) and \\(300\\). Both numbers are greater than \\(128\\), but \\(128\\) must lie between the two numbers, with one below it and one above it.",
        "misconceptionId": "G4-ORDER:w2-A"
      },
      {
        "text": "\\(100\\) and \\(200\\)",
        "correct": true,
        "feedback": "Correct. \\(128\\) is more than \\(100\\) and less than \\(200\\)."
      },
      {
        "text": "\\(0\\) and \\(100\\)",
        "correct": false,
        "feedback": "Chose \\(0\\) and \\(100\\). Both numbers are less than \\(128\\), but \\(128\\) must lie between the two numbers, with one below it and one above it.",
        "misconceptionId": "G4-ORDER:w2-C"
      },
      {
        "text": "\\(120\\) and \\(130\\)",
        "correct": false,
        "feedback": "Chose \\(120\\) and \\(130\\). Those are neighbouring tens; the question asks for hundreds.",
        "misconceptionId": "G4-WRONGQ:w2-D"
      }
    ],
    "retryHint": "The lower number is the number with every place after the named place turned to zero; the upper number is the next one.",
    "backward": "Finding the hundreds just below and just above a number by counting in hundreds from zero, from earlier years.",
    "forward": "In a later chapter counting in steps continues across zero in number sequences.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:w2-A",
        "description": "Chose \\(200\\) and \\(300\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Both numbers are greater than \\(128\\), but \\(128\\) must lie between the two numbers, with one below it and one above it.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:w2-C",
        "description": "Chose \\(0\\) and \\(100\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Both numbers are less than \\(128\\), but \\(128\\) must lie between the two numbers, with one below it and one above it.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-WRONGQ:w2-D",
        "description": "Chose \\(120\\) and \\(130\\)",
        "rootCause": "Wrong Value Reported — Those are neighbouring tens; the question asks for hundreds.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "Which sum shows \\(479\\) in expanded form?",
    "options": [
      {
        "text": "\\(700 + 40 + 9\\)",
        "correct": false,
        "feedback": "Chose \\(700 + 40 + 9\\). The first two digits are swapped in this sum; \\(479\\) starts with \\(4\\).",
        "misconceptionId": "G4-DIGITORDER:w3-A"
      },
      {
        "text": "\\(4000 + 700 + 90\\)",
        "correct": false,
        "feedback": "Chose \\(4000 + 700 + 90\\). Every part is one place too high; this is the expanded form of \\(4790\\).",
        "misconceptionId": "G4-PLACEVALUE:w3-B"
      },
      {
        "text": "\\(400 + 70 + 9\\)",
        "correct": true,
        "feedback": "Correct. \\(479 = 400 + 70 + 9\\); a zero place gives no part."
      },
      {
        "text": "\\(4 + 7 + 9\\)",
        "correct": false,
        "feedback": "Chose \\(4 + 7 + 9\\). Those are the digits, not their values; each digit is multiplied by its place value.",
        "misconceptionId": "G4-PLACEVALUE:w3-D"
      }
    ],
    "retryHint": "Say the value of each digit: hundreds, tens and ones, then join them with plus signs.",
    "backward": "Writing a three-digit number as hundreds plus tens plus ones in expanded form, from earlier years.",
    "forward": "In a later chapter place value is used to add and subtract larger numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:w3-A",
        "description": "Chose \\(700 + 40 + 9\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The first two digits are swapped in this sum; \\(479\\) starts with \\(4\\).",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w3-B",
        "description": "Chose \\(4000 + 700 + 90\\)",
        "rootCause": "Place Value Confused (Digit Value) — Every part is one place too high; this is the expanded form of \\(4790\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w3-D",
        "description": "Chose \\(4 + 7 + 9\\)",
        "rootCause": "Place Value Confused (Digit Value) — Those are the digits, not their values; each digit is multiplied by its place value.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "A weather report gives \\(3\\), \\(−15\\), \\(−8\\) and \\(−2\\) degrees Celsius for four cities. Which temperature is the coldest?",
    "options": [
      {
        "text": "\\(−15\\)",
        "correct": true,
        "feedback": "Correct. On a number line the numbers go \\(−15\\), \\(−8\\), \\(−2\\), \\(3\\) from left to right, so the coldest is \\(−15\\)."
      },
      {
        "text": "\\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−8\\). That is the second coldest of the four, not the coldest; compare it with the number that is colder still.",
        "misconceptionId": "G4-NEGATIVE:w4-B"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). A negative number with a smaller digit is closer to zero, so it is warmer, not colder.",
        "misconceptionId": "G4-NEGATIVE:w4-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the warmest of the four; the question asks for the coldest.",
        "misconceptionId": "G4-WRONGQ:w4-D"
      }
    ],
    "retryHint": "Every negative number is less than zero and a negative number with a bigger digit is smaller.",
    "backward": "Comparing negative temperatures with a positive one on a number line to find the coldest, from earlier years.",
    "forward": "In a later chapter temperatures are drawn on graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:w4-B",
        "description": "Chose \\(−8\\)",
        "rootCause": "Negative Number Error (Temperature) — That is the second coldest of the four, not the coldest; compare it with the number that is colder still.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:w4-C",
        "description": "Chose \\(−2\\)",
        "rootCause": "Negative Number Error (Temperature) — A negative number with a smaller digit is closer to zero, so it is warmer, not colder.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-WRONGQ:w4-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Value Reported — That is the warmest of the four; the question asks for the coldest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Four shops sold these numbers of pens: \\(6718\\), \\(7068\\), \\(7274\\) and \\(6257\\). Which number is the greatest?",
    "options": [
      {
        "text": "\\(7068\\)",
        "correct": false,
        "feedback": "Chose \\(7068\\). It has the same first digit as the greatest, so the next digits must be compared; the greatest is \\(7274\\).",
        "misconceptionId": "G4-ORDER:w5-A"
      },
      {
        "text": "\\(7274\\)",
        "correct": true,
        "feedback": "Correct. Compare digit counts, then digits from the left: \\(7274\\) is the greatest."
      },
      {
        "text": "\\(6718\\)",
        "correct": false,
        "feedback": "Chose \\(6718\\). It has the largest digit sum, but the digit sum does not decide which number is greater.",
        "misconceptionId": "G4-ORDER:w5-C"
      },
      {
        "text": "\\(6257\\)",
        "correct": false,
        "feedback": "Chose \\(6257\\). That is the smallest of the four; the question asks for the greatest.",
        "misconceptionId": "G4-WRONGQ:w5-D"
      }
    ],
    "retryHint": "Compare the hundreds first; only compare the tens if the hundreds match.",
    "backward": "Comparing four-digit numbers by looking at the thousands digit first and then the hundreds digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:w5-A",
        "description": "Chose \\(7068\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It has the same first digit as the greatest, so the next digits must be compared; the greatest is \\(7274\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:w5-C",
        "description": "Chose \\(6718\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It has the largest digit sum, but the digit sum does not decide which number is greater.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-WRONGQ:w5-D",
        "description": "Chose \\(6257\\)",
        "rootCause": "Wrong Value Reported — That is the smallest of the four; the question asks for the greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "The table shows the tickets sold at a railway station on five days. Monday: \\(7575\\); Tuesday: \\(4412\\); Wednesday: \\(7787\\); Thursday: \\(7901\\); Friday: \\(5894\\). Which day had the most tickets sold?",
    "options": [
      {
        "text": "Thursday",
        "correct": true,
        "feedback": "Correct. Comparing from the left, the greatest number is \\(7901\\), which is Thursday."
      },
      {
        "text": "Tuesday",
        "correct": false,
        "feedback": "Chose Tuesday. That is the smallest number in the table; the question asks for the greatest.",
        "misconceptionId": "G4-WRONGQ:w6-B"
      },
      {
        "text": "Wednesday",
        "correct": false,
        "feedback": "Chose Wednesday. That is the second greatest, not the greatest.",
        "misconceptionId": "G4-ORDER:w6-C"
      },
      {
        "text": "Monday",
        "correct": false,
        "feedback": "Chose Monday. Its first digit is the same as the best one, but the next digits decide.",
        "misconceptionId": "G4-ORDER:w6-D"
      }
    ],
    "retryHint": "Compare the numbers from the left; then read the name of the row.",
    "backward": "Reading four-digit numbers from a table and comparing them from the left to find the largest, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:w6-B",
        "description": "Chose Tuesday",
        "rootCause": "Wrong Value Reported — That is the smallest number in the table; the question asks for the greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ORDER:w6-C",
        "description": "Chose Wednesday",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the second greatest, not the greatest.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:w6-D",
        "description": "Chose Monday",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Its first digit is the same as the best one, but the next digits decide.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "Count on \\(4\\) steps of \\(10\\) from \\(328\\). Which number do you reach?",
    "options": [
      {
        "text": "\\(378\\)",
        "correct": false,
        "feedback": "Chose \\(378\\). That is \\(5\\) steps; only \\(4\\) are needed.",
        "misconceptionId": "G4-STEPCOUNT:w7-A"
      },
      {
        "text": "\\(368\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) steps of \\(10\\) is \\(40\\); \\(328 + 40 = 368\\)."
      },
      {
        "text": "\\(358\\)",
        "correct": false,
        "feedback": "Chose \\(358\\). That is only \\(3\\) steps; \\(4\\) steps are needed.",
        "misconceptionId": "G4-STEPCOUNT:w7-C"
      },
      {
        "text": "\\(332\\)",
        "correct": false,
        "feedback": "Chose \\(332\\). It uses steps of \\(1\\), one place to the right of \\(10\\).",
        "misconceptionId": "G4-PLACEVALUE:w7-D"
      }
    ],
    "retryHint": "Add one step at a time, or multiply the step by the number of steps and add.",
    "backward": "Counting on in tens from a three-digit number by adding to the tens digit, from earlier years.",
    "forward": "In a later chapter counting in steps continues across zero in number sequences.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w7-A",
        "description": "Chose \\(378\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is \\(5\\) steps; only \\(4\\) are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w7-C",
        "description": "Chose \\(358\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is only \\(3\\) steps; \\(4\\) steps are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w7-D",
        "description": "Chose \\(332\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses steps of \\(1\\), one place to the right of \\(10\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Which letter shows \\(−16\\)? The line has marks \\(2\\) apart.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from -20 to 20, labelled every 10, marks every 2, zero marked; points: A at -20, B at -16, C at -14, D at -4, E at 16\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from -20 to 20, labelled every 10, marks every 2, zero marked; points: A at -20, B at -16, C at -14, D at -4, E at 16</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"-20\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-18\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-16\" x1=\"116.00\" y1=\"57\" x2=\"116.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-14\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-12\" x1=\"182.00\" y1=\"57\" x2=\"182.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"215.00\" y1=\"53\" x2=\"215.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"248.00\" y1=\"57\" x2=\"248.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-6\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-4\" x1=\"314.00\" y1=\"57\" x2=\"314.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-2\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"2\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"446.00\" y1=\"57\" x2=\"446.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"6\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"512.00\" y1=\"57\" x2=\"512.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"545.00\" y1=\"53\" x2=\"545.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"12\" x1=\"578.00\" y1=\"57\" x2=\"578.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"14\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"16\" x1=\"644.00\" y1=\"57\" x2=\"644.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"18\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-20\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−20</text>\n<text class=\"tick-label\" data-value=\"-10\" x=\"215.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−10</text>\n<text class=\"tick-label\" data-value=\"0\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"10\" x=\"545.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">10</text>\n<text class=\"tick-label\" data-value=\"20\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">20</text>\n<line class=\"zero\" x1=\"380.00\" y1=\"48\" x2=\"380.00\" y2=\"76\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" data-letter=\"A\" cx=\"50.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"50.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">A</text>\n<circle class=\"pt\" data-letter=\"B\" cx=\"116.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"116.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">B</text>\n<circle class=\"pt\" data-letter=\"C\" cx=\"149.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"149.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">C</text>\n<circle class=\"pt\" data-letter=\"D\" cx=\"314.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"314.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">D</text>\n<circle class=\"pt\" data-letter=\"E\" cx=\"644.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"644.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. D marks \\(−4\\), which counts the marks from the left end instead of from \\(0\\).",
        "misconceptionId": "G4-NUMLINE:w8-A"
      },
      {
        "text": "E",
        "correct": false,
        "feedback": "Chose E. E marks \\(16\\), the number on the other side of \\(0\\); \\(−16\\) is to the left of \\(0\\).",
        "misconceptionId": "G4-NUMLINE:w8-B"
      },
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. A marks \\(−20\\), the nearest labelled number; \\(−16\\) is on an unlabelled mark.",
        "misconceptionId": "G4-NUMLINE:w8-C"
      },
      {
        "text": "B",
        "correct": true,
        "feedback": "Correct. \\(−16\\) is \\(8\\) marks to the left of \\(0\\), which is where B is."
      }
    ],
    "retryHint": "Go left of zero, counting marks, to place a negative number.",
    "backward": "Counting in twos on a number line to the left of zero to reach a negative number, from earlier years.",
    "forward": "In a later chapter temperatures are drawn on graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:w8-A",
        "description": "Chose D",
        "rootCause": "Number Line Reading Error — D marks \\(−4\\), which counts the marks from the left end instead of from \\(0\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:w8-B",
        "description": "Chose E",
        "rootCause": "Number Line Reading Error — E marks \\(16\\), the number on the other side of \\(0\\); \\(−16\\) is to the left of \\(0\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:w8-C",
        "description": "Chose A",
        "rootCause": "Number Line Reading Error — A marks \\(−20\\), the nearest labelled number; \\(−16\\) is on an unlabelled mark.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "The picture shows a river level at P on an empty line from \\(0\\) to \\(1000\\) centimetres. Which number is the best estimate for P?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 1000, labelled every 1000, marks every 100, only the two ends labelled; points: P at 850\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 1000, labelled every 1000, marks every 100, only the two ends labelled; points: P at 850</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"100\" x1=\"116.00\" y1=\"57\" x2=\"116.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"182.00\" y1=\"57\" x2=\"182.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"248.00\" y1=\"57\" x2=\"248.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"314.00\" y1=\"57\" x2=\"314.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"380.00\" y1=\"57\" x2=\"380.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"446.00\" y1=\"57\" x2=\"446.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"700\" x1=\"512.00\" y1=\"57\" x2=\"512.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"578.00\" y1=\"57\" x2=\"578.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"900\" x1=\"644.00\" y1=\"57\" x2=\"644.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1000\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"1000\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1000</text>\n<circle class=\"pt\" data-letter=\"P\" cx=\"611.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"611.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(850\\)",
        "correct": true,
        "feedback": "Correct. P is about \\(85\\) out of every \\(100\\) parts of the way along the line, so it is closest to \\(850\\)."
      },
      {
        "text": "\\(500\\)",
        "correct": false,
        "feedback": "Chose \\(500\\). That is the number in the middle of the line; P is not at the middle.",
        "misconceptionId": "G4-NUMLINE:d1-B"
      },
      {
        "text": "\\(1000\\)",
        "correct": false,
        "feedback": "Chose \\(1000\\). That is the end of the line; P is not at the end.",
        "misconceptionId": "G4-NUMLINE:d1-C"
      },
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). That is P measured from the other end; P is closer to \\(1000\\).",
        "misconceptionId": "G4-NUMLINE:d1-D"
      }
    ],
    "backward": "Estimating the place of a point on a line with only two ends labelled by judging how far along it sits, from earlier years.",
    "forward": "In a later chapter counting in steps continues across zero in number sequences.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d1-B",
        "description": "Chose \\(500\\)",
        "rootCause": "Number Line Reading Error — That is the number in the middle of the line; P is not at the middle.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d1-C",
        "description": "Chose \\(1000\\)",
        "rootCause": "Number Line Reading Error — That is the end of the line; P is not at the end.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d1-D",
        "description": "Chose \\(150\\)",
        "rootCause": "Number Line Reading Error — That is P measured from the other end; P is closer to \\(1000\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "In the number \\(19\\,219\\), the digit \\(9\\) appears in the thousands place and in the ones place. The value of the \\(9\\) in the thousands place is how many times the value of the \\(9\\) in the ones place?",
    "options": [
      {
        "text": "\\(8991\\)",
        "correct": false,
        "feedback": "Chose \\(8991\\). That is the difference of the two values; the question asks how many times as great one value is as the other, which needs a division.",
        "misconceptionId": "G4-WRONGQ:d2-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). \\(3\\) is the number of places between the two digits; each place is ten times the one before, so the ratio is \\(10\\) for each place.",
        "misconceptionId": "G4-PLACEVALUE:d2-B"
      },
      {
        "text": "\\(1000\\)",
        "correct": true,
        "feedback": "Correct. The value of the \\(9\\) is \\(9000\\) in the thousands place and \\(9\\) in the ones place; \\(9000 ÷ 9 = 1000\\)."
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). That is one factor of ten too small: moving from the ones place to the thousands place is \\(3\\) places.",
        "misconceptionId": "G4-PLACEVALUE:d2-D"
      }
    ],
    "backward": "Comparing the values of the same digit in different places of a five-digit number, from earlier years.",
    "forward": "In a later chapter place value is used to add and subtract larger numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d2-A",
        "description": "Chose \\(8991\\)",
        "rootCause": "Wrong Value Reported — That is the difference of the two values; the question asks how many times as great one value is as the other, which needs a division.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d2-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(3\\) is the number of places between the two digits; each place is ten times the one before, so the ratio is \\(10\\) for each place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d2-D",
        "description": "Chose \\(100\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is one factor of ten too small: moving from the ones place to the thousands place is \\(3\\) places.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "Use all of these clues to find a five-digit number. The digit in the ten thousands place is \\(8\\). The digit in the thousands place is \\(1\\). The digit in the hundreds place is \\(3\\). The digits add up to \\(20\\). The digit in the tens place is \\(2\\) less than the digit in the ones place. The number is odd. Which number is it?",
    "options": [
      {
        "text": "\\(81\\,336\\)",
        "correct": false,
        "feedback": "Chose \\(81\\,336\\). It breaks these clues: the digits add up to \\(20\\); the digit in the tens place is \\(2\\) less than the digit in the ones place; the number is odd. Every clue must be true.",
        "misconceptionId": "G4-CLUE:d3-A"
      },
      {
        "text": "\\(81\\,335\\)",
        "correct": true,
        "feedback": "Correct. The clues fit \\(81\\,335\\): its digits add up to \\(20\\) and every other clue is true."
      },
      {
        "text": "\\(81\\,435\\)",
        "correct": false,
        "feedback": "Chose \\(81\\,435\\). It breaks these clues: the digit in the hundreds place is \\(3\\); the digits add up to \\(20\\). Every clue must be true.",
        "misconceptionId": "G4-CLUE:d3-C"
      },
      {
        "text": "\\(81\\,337\\)",
        "correct": false,
        "feedback": "Chose \\(81\\,337\\). It breaks these clues: the digits add up to \\(20\\); the digit in the tens place is \\(2\\) less than the digit in the ones place. Every clue must be true.",
        "misconceptionId": "G4-CLUE:d3-D"
      }
    ],
    "backward": "Using the place of each digit in a five-digit number to match clues about hundreds and thousands, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d3-A",
        "description": "Chose \\(81\\,336\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It breaks these clues: the digits add up to \\(20\\); the digit in the tens place is \\(2\\) less than the digit in the ones place; the number is odd.",
        "remediation": "Every clue must be true."
      },
      {
        "misconceptionId": "G4-CLUE:d3-C",
        "description": "Chose \\(81\\,435\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It breaks these clues: the digit in the hundreds place is \\(3\\); the digits add up to \\(20\\).",
        "remediation": "Every clue must be true."
      },
      {
        "misconceptionId": "G4-CLUE:d3-D",
        "description": "Chose \\(81\\,337\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It breaks these clues: the digits add up to \\(20\\); the digit in the tens place is \\(2\\) less than the digit in the ones place.",
        "remediation": "Every clue must be true."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "The temperature in a town is \\(−7\\) degrees Celsius early in the morning. It rises by \\(12\\) degrees. What is the new temperature, in degrees Celsius?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. From \\(−7\\) the temperature rises \\(7\\) degrees to \\(0\\), then \\(5\\) more degrees, so it is \\(5\\)."
      },
      {
        "text": "\\(−19\\)",
        "correct": false,
        "feedback": "Chose \\(−19\\). It moves down instead of up; a rise moves the temperature up the scale.",
        "misconceptionId": "G4-NEGATIVE:d4-B"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). The rise takes the temperature to zero, but it carries on past zero for the rest of the \\(12\\) degrees.",
        "misconceptionId": "G4-CARRY:d4-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It counts zero as a degree of the rise; zero is a point on the scale, not a step.",
        "misconceptionId": "G4-NEGATIVE:d4-D"
      }
    ],
    "backward": "Adding to a negative temperature by counting up to zero and then on past zero, from earlier years.",
    "forward": "In a later chapter temperatures are drawn on graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:d4-B",
        "description": "Chose \\(−19\\)",
        "rootCause": "Negative Number Error (Temperature) — It moves down instead of up; a rise moves the temperature up the scale.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-CARRY:d4-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Carry Missed or Doubled When Adding — The rise takes the temperature to zero, but it carries on past zero for the rest of the \\(12\\) degrees.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d4-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Negative Number Error (Temperature) — It counts zero as a degree of the rise; zero is a point on the scale, not a step.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "How many hundreds make up \\(8056\\)?",
    "options": [
      {
        "text": "\\(80\\)",
        "correct": true,
        "feedback": "Correct. Remove the last \\(2\\) digits of \\(8056\\): there are \\(80\\) hundreds."
      },
      {
        "text": "\\(805\\)",
        "correct": false,
        "feedback": "Chose \\(805\\). That counts tens, the next place down; the question asks for hundreds.",
        "misconceptionId": "G4-WRONGQ:d5-B"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). That is the digit in the hundreds place; the number of hundreds in the whole number includes the larger places too.",
        "misconceptionId": "G4-PLACEVALUE:d5-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That counts only the groups made by the higher places; the hundreds digit gives more groups.",
        "misconceptionId": "G4-INCOMPLETE:d5-D"
      }
    ],
    "backward": "Finding how many hundreds are in a four-digit number using the thousands and hundreds places, from earlier years.",
    "forward": "In a later chapter place value is used to add and subtract larger numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d5-B",
        "description": "Chose \\(805\\)",
        "rootCause": "Wrong Value Reported — That counts tens, the next place down; the question asks for hundreds.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d5-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the digit in the hundreds place; the number of hundreds in the whole number includes the larger places too.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That counts only the groups made by the higher places; the hundreds digit gives more groups.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which number rounds to \\(5000\\) when rounded to the nearest \\(1000\\)?",
    "options": [
      {
        "text": "\\(7500\\)",
        "correct": false,
        "feedback": "Chose \\(7500\\). \\(7500\\) rounds to \\(8000\\) to the nearest \\(1000\\), not \\(5000\\); check which multiple of \\(1000\\) it is closest to.",
        "misconceptionId": "G4-ROUND:d6-A"
      },
      {
        "text": "\\(5500\\)",
        "correct": false,
        "feedback": "Chose \\(5500\\). \\(5500\\) is exactly halfway, so it rounds up to \\(6000\\), not \\(5000\\).",
        "misconceptionId": "G4-ROUND:d6-B"
      },
      {
        "text": "\\(5300\\)",
        "correct": true,
        "feedback": "Correct. \\(5300\\) rounds to \\(5000\\) to the nearest \\(1000\\)."
      },
      {
        "text": "\\(5600\\)",
        "correct": false,
        "feedback": "Chose \\(5600\\). \\(5600\\) rounds to \\(6000\\) to the nearest \\(1000\\), not \\(5000\\); check which multiple of \\(1000\\) it is closest to.",
        "misconceptionId": "G4-ROUND:d6-D"
      }
    ],
    "backward": "Rounding a four-digit number to the nearest \\(1000\\) by looking at the hundreds digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d6-A",
        "description": "Chose \\(7500\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(7500\\) rounds to \\(8000\\) to the nearest \\(1000\\), not \\(5000\\); check which multiple of \\(1000\\) it is closest to.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d6-B",
        "description": "Chose \\(5500\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(5500\\) is exactly halfway, so it rounds up to \\(6000\\), not \\(5000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d6-D",
        "description": "Chose \\(5600\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(5600\\) rounds to \\(6000\\) to the nearest \\(1000\\), not \\(5000\\); check which multiple of \\(1000\\) it is closest to.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "From the digits \\(5\\), \\(8\\), \\(6\\), \\(9\\) and \\(7\\), make the largest number that ends in an even digit, using each once.",
    "options": [
      {
        "text": "\\(98\\,765\\)",
        "correct": false,
        "feedback": "Chose \\(98\\,765\\). That is the largest number, but it ends in \\(5\\), an odd digit; the number must be even.",
        "misconceptionId": "G4-CLUE:d7-A"
      },
      {
        "text": "\\(56\\,789\\)",
        "correct": false,
        "feedback": "Chose \\(56\\,789\\). The digits are written smallest first, which makes a small number.",
        "misconceptionId": "G4-DIGITORDER:d7-B"
      },
      {
        "text": "\\(56\\,798\\)",
        "correct": false,
        "feedback": "Chose \\(56\\,798\\). That is the smallest even number; the question asks for the largest.",
        "misconceptionId": "G4-WRONGQ:d7-C"
      },
      {
        "text": "\\(98\\,756\\)",
        "correct": true,
        "feedback": "Correct. The last digit must be even. The best choice is the even digit \\(6\\) last, with the others largest first: \\(98\\,756\\)."
      }
    ],
    "backward": "Making the largest five-digit number from given digits when the last digit must be even, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d7-A",
        "description": "Chose \\(98\\,765\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — That is the largest number, but it ends in \\(5\\), an odd digit; the number must be even.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-DIGITORDER:d7-B",
        "description": "Chose \\(56\\,789\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The digits are written smallest first, which makes a small number.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-WRONGQ:d7-C",
        "description": "Chose \\(56\\,798\\)",
        "rootCause": "Wrong Value Reported — That is the smallest even number; the question asks for the largest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "In a counting pattern with equal steps, the first term is \\(5000\\) and the fourth is \\(14\\,000\\). What is the size of one step?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the step written without its place value; the step is \\(3000\\).",
        "misconceptionId": "G4-PLACEVALUE:d8-A"
      },
      {
        "text": "\\(2250\\)",
        "correct": false,
        "feedback": "Chose \\(2250\\). It divides the total change by \\(4\\); there are \\(3\\) steps between the 1st and 4th terms.",
        "misconceptionId": "G4-STEPCOUNT:d8-B"
      },
      {
        "text": "\\(9000\\)",
        "correct": false,
        "feedback": "Chose \\(9000\\). That is the total change from the 1st to the 4th term; it covers \\(3\\) steps, so divide it by \\(3\\).",
        "misconceptionId": "G4-STEPCOUNT:d8-C"
      },
      {
        "text": "\\(3000\\)",
        "correct": true,
        "feedback": "Correct. From the 1st to the 4th term there are \\(3\\) steps and the total change is \\(9000\\), so each step is \\(9000 ÷ 3 = 3000\\)."
      }
    ],
    "backward": "Finding the size of a step in a counting pattern in thousands from two known terms, from earlier years.",
    "forward": "In a later chapter counting in steps continues across zero in number sequences.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d8-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the step written without its place value; the step is \\(3000\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d8-B",
        "description": "Chose \\(2250\\)",
        "rootCause": "Counting Pattern Step Misapplied — It divides the total change by \\(4\\); there are \\(3\\) steps between the 1st and 4th terms.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d8-C",
        "description": "Chose \\(9000\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the total change from the 1st to the 4th term; it covers \\(3\\) steps, so divide it by \\(3\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "In \\(4985\\), what is the difference between the value of the digit \\(9\\) and the value of the digit \\(5\\)?",
    "options": [
      {
        "text": "\\(8950\\)",
        "correct": false,
        "feedback": "Chose \\(8950\\). It has one zero too many; the values are \\(900\\) and \\(5\\).",
        "misconceptionId": "G4-PLACEVALUE:d9-A"
      },
      {
        "text": "\\(491\\)",
        "correct": false,
        "feedback": "Chose \\(491\\). It gives each digit the other digit's place value.",
        "misconceptionId": "G4-PLACEVALUE:d9-B"
      },
      {
        "text": "\\(895\\)",
        "correct": true,
        "feedback": "Correct. The value of \\(9\\) is \\(900\\) and the value of \\(5\\) is \\(5\\); the difference is \\(895\\)."
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\). That is only the value of \\(9\\); the value of \\(5\\) must be taken away.",
        "misconceptionId": "G4-INCOMPLETE:d9-D"
      }
    ],
    "backward": "Finding the values of two different digits in a four-digit number from their places, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d9-A",
        "description": "Chose \\(8950\\)",
        "rootCause": "Place Value Confused (Digit Value) — It has one zero too many; the values are \\(900\\) and \\(5\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d9-B",
        "description": "Chose \\(491\\)",
        "rootCause": "Place Value Confused (Digit Value) — It gives each digit the other digit's place value.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d9-D",
        "description": "Chose \\(900\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is only the value of \\(9\\); the value of \\(5\\) must be taken away.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Find the second greatest number among \\(58\\,735\\), \\(58\\,024\\), \\(58\\,463\\), \\(58\\,489\\) and \\(58\\,702\\).",
    "options": [
      {
        "text": "\\(58\\,024\\)",
        "correct": false,
        "feedback": "Chose \\(58\\,024\\). It looks at the first digit only: every number starts with \\(5\\), so the numbers stay in the order they were listed, which wrongly makes \\(58\\,024\\) the second greatest. Compare the next digits too.",
        "misconceptionId": "G4-ORDER:d10-A"
      },
      {
        "text": "\\(58\\,702\\)",
        "correct": true,
        "feedback": "Correct. From greatest to least: \\(58\\,735\\), \\(58\\,702\\), \\(58\\,489\\), \\(58\\,463\\), \\(58\\,024\\). The second greatest is \\(58\\,702\\)."
      },
      {
        "text": "\\(58\\,489\\)",
        "correct": false,
        "feedback": "Chose \\(58\\,489\\). That is the neighbour of the second greatest number in the order; count the places again.",
        "misconceptionId": "G4-ORDER:d10-C"
      },
      {
        "text": "\\(58\\,463\\)",
        "correct": false,
        "feedback": "Chose \\(58\\,463\\). It counts from the wrong end; the second greatest is counted from the greatest number.",
        "misconceptionId": "G4-ORDER:d10-D"
      }
    ],
    "backward": "Ordering five-digit numbers that share their first two digits by comparing the hundreds then tens digits, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:d10-A",
        "description": "Chose \\(58\\,024\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It looks at the first digit only: every number starts with \\(5\\), so the numbers stay in the order they were listed, which wrongly makes \\(58\\,024\\) the second greatest.",
        "remediation": "Compare the next digits too."
      },
      {
        "misconceptionId": "G4-ORDER:d10-C",
        "description": "Chose \\(58\\,489\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the neighbour of the second greatest number in the order; count the places again.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:d10-D",
        "description": "Chose \\(58\\,463\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It counts from the wrong end; the second greatest is counted from the greatest number.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "At dusk a hill town is at \\(11\\) degrees Celsius and the temperature drops \\(15\\) degrees by midnight. What is it at midnight, in degrees Celsius?",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). It adds \\(11\\) and \\(15\\); a fall is subtracted from the starting temperature.",
        "misconceptionId": "G4-NEGATIVE:d11-A"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). The fall takes the temperature to zero, but it carries on below zero for the rest of the \\(15\\) degrees.",
        "misconceptionId": "G4-CARRY:d11-B"
      },
      {
        "text": "\\(−4\\)",
        "correct": true,
        "feedback": "Correct. From \\(11\\) a fall of \\(11\\) degrees reaches \\(0\\), and \\(4\\) more degrees give \\(−4\\)."
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). It counts zero as a degree of the fall; zero is a point on the scale, not a step.",
        "misconceptionId": "G4-NEGATIVE:d11-D"
      }
    ],
    "backward": "Counting down from a positive temperature past zero into negative numbers, from earlier years.",
    "forward": "In a later chapter temperatures are drawn on graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:d11-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Negative Number Error (Temperature) — It adds \\(11\\) and \\(15\\); a fall is subtracted from the starting temperature.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-CARRY:d11-B",
        "description": "Chose \\(0\\)",
        "rootCause": "Carry Missed or Doubled When Adding — The fall takes the temperature to zero, but it carries on below zero for the rest of the \\(15\\) degrees.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d11-D",
        "description": "Chose \\(−3\\)",
        "rootCause": "Negative Number Error (Temperature) — It counts zero as a degree of the fall; zero is a point on the scale, not a step.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "Karthik’s box holds \\(12\\) notes of ₹\\(100\\), \\(9\\) notes of ₹\\(10\\) and \\(8\\) coins of ₹\\(1\\). What is the total in rupees?",
    "options": [
      {
        "text": "\\(1217\\)",
        "correct": false,
        "feedback": "Chose \\(1217\\). It counts each ₹\\(10\\) note as ₹\\(1\\); \\(9\\) notes of ₹\\(10\\) are ₹\\(90\\).",
        "misconceptionId": "G4-MONEY:d12-A"
      },
      {
        "text": "\\(218\\)",
        "correct": false,
        "feedback": "Chose \\(218\\). It counts each ₹\\(100\\) note as ₹\\(10\\); \\(12\\) notes of ₹\\(100\\) are ₹\\(1200\\).",
        "misconceptionId": "G4-MONEY:d12-B"
      },
      {
        "text": "\\(1298\\)",
        "correct": true,
        "feedback": "Correct. \\(12\\) notes of ₹\\(100\\) are ₹\\(1200\\), \\(9\\) notes of ₹\\(10\\) are ₹\\(90\\), and the \\(8\\) coins are ₹\\(8\\): ₹\\(1298\\) in all."
      },
      {
        "text": "\\(1290\\)",
        "correct": false,
        "feedback": "Chose \\(1290\\). It leaves out the \\(8\\) coins of ₹\\(1\\).",
        "misconceptionId": "G4-MONEY:d12-D"
      }
    ],
    "backward": "Adding notes of hundred and ten and coins of one when there are more than nine hundreds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MONEY:d12-A",
        "description": "Chose \\(1217\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — It counts each ₹\\(10\\) note as ₹\\(1\\); \\(9\\) notes of ₹\\(10\\) are ₹\\(90\\).",
        "remediation": "Multiply the number of notes or coins by the value of each one, then add the amounts."
      },
      {
        "misconceptionId": "G4-MONEY:d12-B",
        "description": "Chose \\(218\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — It counts each ₹\\(100\\) note as ₹\\(10\\); \\(12\\) notes of ₹\\(100\\) are ₹\\(1200\\).",
        "remediation": "Multiply the number of notes or coins by the value of each one, then add the amounts."
      },
      {
        "misconceptionId": "G4-MONEY:d12-D",
        "description": "Chose \\(1290\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — It leaves out the \\(8\\) coins of ₹\\(1\\).",
        "remediation": "Multiply the number of notes or coins by the value of each one, then add the amounts."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "One of these numbers lies between \\(6771\\) and \\(8445\\) and has \\(4\\) in the hundreds place. Which one?",
    "options": [
      {
        "text": "\\(7408\\)",
        "correct": true,
        "feedback": "Correct. \\(7408\\) is greater than \\(6771\\), less than \\(8445\\), and has \\(4\\) in the hundreds place."
      },
      {
        "text": "\\(8207\\)",
        "correct": false,
        "feedback": "Chose \\(8207\\). It is between the two numbers, but it does not meet the other condition.",
        "misconceptionId": "G4-CLUE:d13-B"
      },
      {
        "text": "\\(9003\\)",
        "correct": false,
        "feedback": "Chose \\(9003\\). It is above both given numbers; between means greater than \\(6771\\) and less than \\(8445\\).",
        "misconceptionId": "G4-ORDER:d13-C"
      },
      {
        "text": "\\(6770\\)",
        "correct": false,
        "feedback": "Chose \\(6770\\). It is just below \\(6771\\), so it is outside the two numbers.",
        "misconceptionId": "G4-ORDER:d13-D"
      }
    ],
    "backward": "Finding a number inside a range that has a given digit in the hundreds place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d13-B",
        "description": "Chose \\(8207\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It is between the two numbers, but it does not meet the other condition.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-ORDER:d13-C",
        "description": "Chose \\(9003\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It is above both given numbers; between means greater than \\(6771\\) and less than \\(8445\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:d13-D",
        "description": "Chose \\(6770\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It is just below \\(6771\\), so it is outside the two numbers.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "What is the number halfway between \\(1190\\) and \\(1510\\)?",
    "options": [
      {
        "text": "\\(1510\\)",
        "correct": false,
        "feedback": "Chose \\(1510\\). That is the upper number, not the number halfway.",
        "misconceptionId": "G4-WRONGQ:d14-A"
      },
      {
        "text": "\\(1350\\)",
        "correct": true,
        "feedback": "Correct. \\((1190 + 1510) ÷ 2 = 1350\\)."
      },
      {
        "text": "\\(1190\\)",
        "correct": false,
        "feedback": "Chose \\(1190\\). That is the lower number, not the number halfway.",
        "misconceptionId": "G4-WRONGQ:d14-C"
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). That is half the distance between the numbers; halfway is that far from the lower number.",
        "misconceptionId": "G4-NUMLINE:d14-D"
      }
    ],
    "backward": "Finding a number halfway between two numbers by counting up in equal steps along a number line, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d14-A",
        "description": "Chose \\(1510\\)",
        "rootCause": "Wrong Value Reported — That is the upper number, not the number halfway.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGQ:d14-C",
        "description": "Chose \\(1190\\)",
        "rootCause": "Wrong Value Reported — That is the lower number, not the number halfway.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-NUMLINE:d14-D",
        "description": "Chose \\(160\\)",
        "rootCause": "Number Line Reading Error — That is half the distance between the numbers; halfway is that far from the lower number.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "The crowds at five matches were: \\(3740\\), \\(1325\\), \\(5410\\), \\(1215\\), \\(7176\\). What is the digit in the thousands place of the second greatest crowd?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That is the digit of the greatest number, not the second greatest.",
        "misconceptionId": "G4-ORDER:d15-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That is one place to the right of the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:d15-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the digit of the third greatest number.",
        "misconceptionId": "G4-ORDER:d15-C"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The second greatest is \\(5410\\), and its thousands digit is \\(5\\)."
      }
    ],
    "backward": "Ordering five numbers to pick the second greatest and then reading its thousands digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:d15-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the digit of the greatest number, not the second greatest.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d15-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is one place to the right of the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-ORDER:d15-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the digit of the third greatest number.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "Which five-digit number is the smallest one that uses every one of the digits \\(5\\), \\(6\\), \\(1\\), \\(8\\) and \\(0\\) exactly once?",
    "options": [
      {
        "text": "\\(10\\,568\\)",
        "correct": true,
        "feedback": "Correct. The first digit is the smallest digit that is not \\(0\\), then the rest go smallest first: \\(10\\,568\\)."
      },
      {
        "text": "\\(86\\,510\\)",
        "correct": false,
        "feedback": "Chose \\(86\\,510\\). The digits are written largest first, which makes the largest number.",
        "misconceptionId": "G4-DIGITORDER:d16-B"
      },
      {
        "text": "\\(15\\,068\\)",
        "correct": false,
        "feedback": "Chose \\(15\\,068\\). The second and third digits are the wrong way round: the smaller digit comes first.",
        "misconceptionId": "G4-ROUND:d16-C"
      },
      {
        "text": "\\(15\\,680\\)",
        "correct": false,
        "feedback": "Chose \\(15\\,680\\). The zero is put at the end; a zero is better placed just after the first digit, where it makes the number smaller.",
        "misconceptionId": "G4-PLACEVALUE:d16-D"
      }
    ],
    "backward": "Making the smallest five-digit number from given digits when zero cannot come first, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:d16-B",
        "description": "Chose \\(86\\,510\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The digits are written largest first, which makes the largest number.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-ROUND:d16-C",
        "description": "Chose \\(15\\,068\\)",
        "rootCause": "Rounding or Significant Figures Error — The second and third digits are the wrong way round: the smaller digit comes first.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d16-D",
        "description": "Chose \\(15\\,680\\)",
        "rootCause": "Place Value Confused (Digit Value) — The zero is put at the end; a zero is better placed just after the first digit, where it makes the number smaller.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "The two thermometers read \\(−15\\) degrees Celsius and \\(1\\) degree Celsius. How many degrees apart are the readings?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 330\" width=\"360\" height=\"330\" role=\"img\" aria-label=\"two thermometers from -20 to 20 degrees Celsius, marks every 5; levels at -15 and 1\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>two thermometers from -20 to 20 degrees Celsius, marks every 5; levels at -15 and 1</title>\n<rect class=\"tube\" x=\"59.0\" y=\"14\" width=\"22\" height=\"270\" rx=\"11\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"bulb\" cx=\"70\" cy=\"296\" r=\"16\" fill=\"#dc2626\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<rect class=\"fluid\" data-level=\"-15\" x=\"65\" y=\"242.75\" width=\"10\" height=\"53.25\" fill=\"#dc2626\"/>\n<line class=\"tick\" data-value=\"-20\" x1=\"81.0\" y1=\"274.00\" x2=\"93.0\" y2=\"274.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-20\" x=\"97.0\" y=\"279.00\" font-size=\"15\" fill=\"#1f2937\">−20</text>\n<line class=\"tick\" data-value=\"-15\" x1=\"81.0\" y1=\"242.75\" x2=\"88.0\" y2=\"242.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"81.0\" y1=\"211.50\" x2=\"93.0\" y2=\"211.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"97.0\" y=\"216.50\" font-size=\"15\" fill=\"#1f2937\">−10</text>\n<line class=\"tick\" data-value=\"-5\" x1=\"81.0\" y1=\"180.25\" x2=\"88.0\" y2=\"180.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"81.0\" y1=\"149.00\" x2=\"93.0\" y2=\"149.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"97.0\" y=\"154.00\" font-size=\"15\" fill=\"#1f2937\">0</text>\n<line class=\"tick\" data-value=\"5\" x1=\"81.0\" y1=\"117.75\" x2=\"88.0\" y2=\"117.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"81.0\" y1=\"86.50\" x2=\"93.0\" y2=\"86.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"10\" x=\"97.0\" y=\"91.50\" font-size=\"15\" fill=\"#1f2937\">10</text>\n<line class=\"tick\" data-value=\"15\" x1=\"81.0\" y1=\"55.25\" x2=\"88.0\" y2=\"55.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"81.0\" y1=\"24.00\" x2=\"93.0\" y2=\"24.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"20\" x=\"97.0\" y=\"29.00\" font-size=\"15\" fill=\"#1f2937\">20</text>\n<rect class=\"tube\" x=\"219.0\" y=\"14\" width=\"22\" height=\"270\" rx=\"11\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"bulb\" cx=\"230\" cy=\"296\" r=\"16\" fill=\"#dc2626\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<rect class=\"fluid\" data-level=\"1\" x=\"225\" y=\"142.75\" width=\"10\" height=\"153.25\" fill=\"#dc2626\"/>\n<line class=\"tick\" data-value=\"-20\" x1=\"241.0\" y1=\"274.00\" x2=\"253.0\" y2=\"274.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-20\" x=\"257.0\" y=\"279.00\" font-size=\"15\" fill=\"#1f2937\">−20</text>\n<line class=\"tick\" data-value=\"-15\" x1=\"241.0\" y1=\"242.75\" x2=\"248.0\" y2=\"242.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"241.0\" y1=\"211.50\" x2=\"253.0\" y2=\"211.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"257.0\" y=\"216.50\" font-size=\"15\" fill=\"#1f2937\">−10</text>\n<line class=\"tick\" data-value=\"-5\" x1=\"241.0\" y1=\"180.25\" x2=\"248.0\" y2=\"180.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"241.0\" y1=\"149.00\" x2=\"253.0\" y2=\"149.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"257.0\" y=\"154.00\" font-size=\"15\" fill=\"#1f2937\">0</text>\n<line class=\"tick\" data-value=\"5\" x1=\"241.0\" y1=\"117.75\" x2=\"248.0\" y2=\"117.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"241.0\" y1=\"86.50\" x2=\"253.0\" y2=\"86.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"10\" x=\"257.0\" y=\"91.50\" font-size=\"15\" fill=\"#1f2937\">10</text>\n<line class=\"tick\" data-value=\"15\" x1=\"241.0\" y1=\"55.25\" x2=\"248.0\" y2=\"55.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"241.0\" y1=\"24.00\" x2=\"253.0\" y2=\"24.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"20\" x=\"257.0\" y=\"29.00\" font-size=\"15\" fill=\"#1f2937\">20</text>\n<text class=\"unit\" x=\"352\" y=\"18\" text-anchor=\"end\" font-size=\"15\" fill=\"#1f2937\">°C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(−16\\)",
        "correct": false,
        "feedback": "Chose \\(−16\\). A difference in degrees is a distance, so it is not negative.",
        "misconceptionId": "G4-NEGATIVE:d17-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). It subtracts the digits as if both temperatures were above zero; the gap crosses zero, so the two distances are added.",
        "misconceptionId": "G4-NEGATIVE:d17-B"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. From \\(−15\\) up to \\(0\\) is \\(15\\) degrees, and from \\(0\\) up to \\(1\\) is \\(1\\) degree: \\(16\\) degrees in all."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). That is only the distance from the lower temperature to zero; the distance from zero to the higher one must be added.",
        "misconceptionId": "G4-NEGATIVE:d17-D"
      }
    ],
    "backward": "Finding the gap between a negative and a positive temperature by counting up through zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:d17-A",
        "description": "Chose \\(−16\\)",
        "rootCause": "Negative Number Error (Temperature) — A difference in degrees is a distance, so it is not negative.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d17-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Negative Number Error (Temperature) — It subtracts the digits as if both temperatures were above zero; the gap crosses zero, so the two distances are added.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d17-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Negative Number Error (Temperature) — That is only the distance from the lower temperature to zero; the distance from zero to the higher one must be added.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "Write five thousand four hundred six in digits.",
    "options": [
      {
        "text": "\\(546\\)",
        "correct": false,
        "feedback": "Chose \\(546\\). It leaves out the zero in the tens place; with no tens in the words, that place still needs a \\(0\\), which keeps the other digits in their places.",
        "misconceptionId": "G4-PLACEVALUE:d18-A"
      },
      {
        "text": "\\(5406\\)",
        "correct": true,
        "feedback": "Correct. Five thousand four hundred six has no tens, so a \\(0\\) goes in the tens place: \\(5406\\)."
      },
      {
        "text": "\\(5460\\)",
        "correct": false,
        "feedback": "Chose \\(5460\\). The zero is in the wrong place: the tens place is the one with no part in the words.",
        "misconceptionId": "G4-PLACEVALUE:d18-C"
      },
      {
        "text": "\\(54\\,060\\)",
        "correct": false,
        "feedback": "Chose \\(54\\,060\\). That has one digit too many: five thousand four hundred six is a \\(4\\)-digit number.",
        "misconceptionId": "G4-PLACEVALUE:d18-D"
      }
    ],
    "backward": "Writing a four-digit number from words when the tens place needs a zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d18-A",
        "description": "Chose \\(546\\)",
        "rootCause": "Place Value Confused (Digit Value) — It leaves out the zero in the tens place; with no tens in the words, that place still needs a \\(0\\), which keeps the other digits in their places.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d18-C",
        "description": "Chose \\(5460\\)",
        "rootCause": "Place Value Confused (Digit Value) — The zero is in the wrong place: the tens place is the one with no part in the words.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d18-D",
        "description": "Chose \\(54\\,060\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one digit too many: five thousand four hundred six is a \\(4\\)-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Find the difference between \\(1517\\) rounded to the nearest \\(100\\) and \\(1517\\) rounded to the nearest \\(1000\\).",
    "options": [
      {
        "text": "\\(2000\\)",
        "correct": false,
        "feedback": "Chose \\(2000\\). That is \\(1517\\) rounded to the nearest \\(1000\\); the question asks for the difference of the two rounded numbers.",
        "misconceptionId": "G4-WRONGQ:d19-A"
      },
      {
        "text": "\\(1500\\)",
        "correct": false,
        "feedback": "Chose \\(1500\\). That is \\(1517\\) rounded to the nearest \\(100\\); the question asks for the difference of the two rounded numbers.",
        "misconceptionId": "G4-WRONGQ:d19-B"
      },
      {
        "text": "\\(3500\\)",
        "correct": false,
        "feedback": "Chose \\(3500\\). That adds the two rounded numbers; the question asks how much greater one is than the other.",
        "misconceptionId": "G4-WRONGQ:d19-C"
      },
      {
        "text": "\\(500\\)",
        "correct": true,
        "feedback": "Correct. To the nearest \\(100\\), \\(1517\\) is \\(1500\\); to the nearest \\(1000\\) it is \\(2000\\); the difference is \\(500\\)."
      }
    ],
    "backward": "Rounding a four-digit number to the nearest \\(100\\) and to the nearest \\(1000\\) by looking at the next digit on the right, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d19-A",
        "description": "Chose \\(2000\\)",
        "rootCause": "Wrong Value Reported — That is \\(1517\\) rounded to the nearest \\(1000\\); the question asks for the difference of the two rounded numbers.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGQ:d19-B",
        "description": "Chose \\(1500\\)",
        "rootCause": "Wrong Value Reported — That is \\(1517\\) rounded to the nearest \\(100\\); the question asks for the difference of the two rounded numbers.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGQ:d19-C",
        "description": "Chose \\(3500\\)",
        "rootCause": "Wrong Value Reported — That adds the two rounded numbers; the question asks how much greater one is than the other.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "The seats in a stadium are counted as \\(20\\,947\\). The digit \\(4\\) is changed to \\(6\\). By how much does the count increase?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. The digit is in the tens place, so the change is \\(2\\) tens, which is \\(20\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). That is the value of the new digit \\(6\\) alone; the number increases by the difference between the new and old values, not by the new value.",
        "misconceptionId": "G4-PLACEVALUE:d20-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It puts the change of \\(2\\) in the ones place, one place too low; the \\(4\\) is in the tens place.",
        "misconceptionId": "G4-PLACEVALUE:d20-C"
      },
      {
        "text": "\\(200\\)",
        "correct": false,
        "feedback": "Chose \\(200\\). That has one zero too many: the \\(4\\) is in the tens place, which has \\(1\\) zero.",
        "misconceptionId": "G4-PLACEVALUE:d20-D"
      }
    ],
    "backward": "Finding how much a number grows when one digit in the tens place is increased, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d20-B",
        "description": "Chose \\(60\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the value of the new digit \\(6\\) alone; the number increases by the difference between the new and old values, not by the new value.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d20-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Place Value Confused (Digit Value) — It puts the change of \\(2\\) in the ones place, one place too low; the \\(4\\) is in the tens place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d20-D",
        "description": "Chose \\(200\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many: the \\(4\\) is in the tens place, which has \\(1\\) zero.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "\\(4537\\) is rounded to the nearest \\(100\\). Which digit is in the hundreds place of the rounded number?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That is the thousands digit of the rounded number.",
        "misconceptionId": "G4-ROUND:d21-A"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It rounds the wrong way; look at the tens digit, \\(3\\).",
        "misconceptionId": "G4-ROUND:d21-B"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(4537\\) rounds to \\(4500\\), and its hundreds digit is \\(5\\)."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). It rounds to the nearest \\(1000\\) instead of the nearest \\(100\\).",
        "misconceptionId": "G4-ROUND:d21-D"
      }
    ],
    "backward": "Rounding a four-digit number to the nearest \\(100\\) and then reading the hundreds digit of the result, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d21-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the thousands digit of the rounded number.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d21-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the wrong way; look at the tens digit, \\(3\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d21-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds to the nearest \\(1000\\) instead of the nearest \\(100\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "A temperature chart, in degrees Celsius: town \\(1\\): \\(−1\\); town \\(2\\): \\(12\\); town \\(3\\): \\(−6\\); town \\(4\\): \\(13\\). How many degrees warmer is the warmest town than the coldest town?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. The warmest is \\(13\\) and the coldest is \\(−6\\); the difference is \\(19\\) degrees."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It uses the second warmest, not the warmest.",
        "misconceptionId": "G4-NEGATIVE:d22-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That is how far the coldest is below zero; the warmest is \\(13\\), so its distance above zero must be added.",
        "misconceptionId": "G4-NEGATIVE:d22-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is the gap among the temperatures below zero only; the warmest is above zero.",
        "misconceptionId": "G4-NEGATIVE:d22-D"
      }
    ],
    "backward": "Finding the difference between the warmest and coldest temperatures when one is below zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:d22-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Negative Number Error (Temperature) — It uses the second warmest, not the warmest.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d22-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Negative Number Error (Temperature) — That is how far the coldest is below zero; the warmest is \\(13\\), so its distance above zero must be added.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d22-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Negative Number Error (Temperature) — That is the gap among the temperatures below zero only; the warmest is above zero.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "What is the value of \\(70 + 5 + 2000\\)?",
    "options": [
      {
        "text": "\\(752\\)",
        "correct": false,
        "feedback": "Chose \\(752\\). The digits are written in the order the parts are given; each part goes in its own place, greatest place first.",
        "misconceptionId": "G4-DIGITORDER:d23-A"
      },
      {
        "text": "\\(275\\)",
        "correct": false,
        "feedback": "Chose \\(275\\). It leaves out the places with no part, so the digits move to the wrong places.",
        "misconceptionId": "G4-PLACEVALUE:d23-B"
      },
      {
        "text": "\\(2070\\)",
        "correct": false,
        "feedback": "Chose \\(2070\\). The smallest part is left out; every part must be added.",
        "misconceptionId": "G4-INCOMPLETE:d23-C"
      },
      {
        "text": "\\(2075\\)",
        "correct": true,
        "feedback": "Correct. Put the parts in order, greatest first: \\(2000 + 70 + 5 = 2075\\), with \\(0\\) in a place that has no part."
      }
    ],
    "backward": "Putting parts of a number in place order to write a four-digit number with a zero in the hundreds place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:d23-A",
        "description": "Chose \\(752\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The digits are written in the order the parts are given; each part goes in its own place, greatest place first.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d23-B",
        "description": "Chose \\(275\\)",
        "rootCause": "Place Value Confused (Digit Value) — It leaves out the places with no part, so the digits move to the wrong places.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-C",
        "description": "Chose \\(2070\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The smallest part is left out; every part must be added.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "At a village mela, tokens are numbered in steps of \\(10\\), starting at \\(1970\\). What is the number on the token \\(7\\) places later?",
    "options": [
      {
        "text": "\\(1977\\)",
        "correct": false,
        "feedback": "Chose \\(1977\\). It uses steps of \\(1\\), one place to the right of \\(10\\).",
        "misconceptionId": "G4-PLACEVALUE:d24-A"
      },
      {
        "text": "\\(2940\\)",
        "correct": false,
        "feedback": "Chose \\(2940\\). The carry goes to the wrong place: ten hundreds make one thousand.",
        "misconceptionId": "G4-CARRY:d24-B"
      },
      {
        "text": "\\(2040\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\) steps of \\(10\\) is \\(70\\); \\(1970 + 70 = 2040\\), which is past a thousand."
      },
      {
        "text": "\\(2050\\)",
        "correct": false,
        "feedback": "Chose \\(2050\\). One extra step of the pattern has been counted; the question asks for only \\(7\\) steps.",
        "misconceptionId": "G4-WRONGQ:d24-D"
      }
    ],
    "backward": "Counting on in tens from a four-digit number across a thousand boundary, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d24-A",
        "description": "Chose \\(1977\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses steps of \\(1\\), one place to the right of \\(10\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-CARRY:d24-B",
        "description": "Chose \\(2940\\)",
        "rootCause": "Carry Missed or Doubled When Adding — The carry goes to the wrong place: ten hundreds make one thousand.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-WRONGQ:d24-D",
        "description": "Chose \\(2050\\)",
        "rootCause": "Wrong Value Reported — One extra step of the pattern has been counted; the question asks for only \\(7\\) steps.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "The parts \\(60\\), \\(4\\) and \\(5000\\) are put together. What number do they make?",
    "options": [
      {
        "text": "\\(5604\\)",
        "correct": false,
        "feedback": "Chose \\(5604\\). The \\(60\\) has been written as \\(600\\); the \\(6\\) is in the tens place, so that part is \\(60\\).",
        "misconceptionId": "G4-PLACEVALUE:r1-A"
      },
      {
        "text": "\\(50\\,064\\)",
        "correct": false,
        "feedback": "Chose \\(50\\,064\\). That has one zero too many: the parts make a \\(4\\)-digit number.",
        "misconceptionId": "G4-PLACEVALUE:r1-B"
      },
      {
        "text": "\\(5060\\)",
        "correct": false,
        "feedback": "Chose \\(5060\\). The smallest part is left out; every part must be added.",
        "misconceptionId": "G4-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(5064\\)",
        "correct": true,
        "feedback": "Correct. Put the parts in order, greatest first: \\(5000 + 60 + 4 = 5064\\), with \\(0\\) in a place that has no part."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a number from parts given in a mixed order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r1-A",
        "description": "Chose \\(5604\\)",
        "rootCause": "Place Value Confused (Digit Value) — The \\(60\\) has been written as \\(600\\); the \\(6\\) is in the tens place, so that part is \\(60\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r1-B",
        "description": "Chose \\(50\\,064\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many: the parts make a \\(4\\)-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r1-C",
        "description": "Chose \\(5060\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The smallest part is left out; every part must be added.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Five trains covered these distances in a year, in km: \\(6842\\), \\(31\\,507\\), \\(9015\\), \\(31\\,094\\) and \\(27\\,860\\). Which distance is the second greatest?",
    "options": [
      {
        "text": "\\(31\\,507\\)",
        "correct": false,
        "feedback": "Chose \\(31\\,507\\). That is the greatest; the second greatest comes after it.",
        "misconceptionId": "G4-ORDER:r2-A"
      },
      {
        "text": "\\(6842\\)",
        "correct": false,
        "feedback": "Chose \\(6842\\). It ranks by the first digit alone and ignores the number of digits; every \\(5\\)-digit number is greater than every \\(4\\)-digit number, so compare the number of digits first.",
        "misconceptionId": "G4-PLACEVALUE:r2-B"
      },
      {
        "text": "\\(27\\,860\\)",
        "correct": false,
        "feedback": "Chose \\(27\\,860\\). That is the neighbour of the second greatest number in the order; count the places again.",
        "misconceptionId": "G4-ORDER:r2-C"
      },
      {
        "text": "\\(31\\,094\\)",
        "correct": true,
        "feedback": "Correct. From greatest to least: \\(31\\,507\\), \\(31\\,094\\), \\(27\\,860\\), \\(9015\\), \\(6842\\). The second greatest is \\(31\\,094\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number by its rank.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:r2-A",
        "description": "Chose \\(31\\,507\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the greatest; the second greatest comes after it.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r2-B",
        "description": "Chose \\(6842\\)",
        "rootCause": "Place Value Confused (Digit Value) — It ranks by the first digit alone and ignores the number of digits; every \\(5\\)-digit number is greater than every \\(4\\)-digit number, so compare the number of digits first.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-ORDER:r2-C",
        "description": "Chose \\(27\\,860\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the neighbour of the second greatest number in the order; count the places again.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "A bus company recorded \\(41\\,263\\) tickets sold in a month. The digit \\(2\\) is changed to \\(7\\). By how much does the number increase?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is \\(7 − 2\\), the difference of the digits; the digit \\(2\\) is in the hundreds place, so the number changes by \\(5\\) hundreds.",
        "misconceptionId": "G4-PLACEVALUE:r3-A"
      },
      {
        "text": "\\(500\\)",
        "correct": true,
        "feedback": "Correct. The digit is in the hundreds place, so the change is \\(5\\) hundreds, which is \\(500\\)."
      },
      {
        "text": "\\(200\\)",
        "correct": false,
        "feedback": "Chose \\(200\\). That is the value of the old digit \\(2\\) alone; the number increases by the difference between the new and old values.",
        "misconceptionId": "G4-ORDER:r3-C"
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\). That adds the old and new values \\((200 + 700)\\); the increase is the difference between them, not the sum.",
        "misconceptionId": "G4-ORDER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how much a number changes when one digit changes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r3-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is \\(7 − 2\\), the difference of the digits; the digit \\(2\\) is in the hundreds place, so the number changes by \\(5\\) hundreds.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-ORDER:r3-C",
        "description": "Chose \\(200\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the value of the old digit \\(2\\) alone; the number increases by the difference between the new and old values.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:r3-D",
        "description": "Chose \\(900\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That adds the old and new values \\((200 + 700)\\); the increase is the difference between them, not the sum.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "The population of a village is \\(7268\\). It is rounded to the nearest \\(100\\). Which digit is in the hundreds place of the rounded number?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That is the hundreds digit of \\(7268\\) before rounding; the \\(6\\) in the tens place makes it round up.",
        "misconceptionId": "G4-ROUND:r4-A"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(7268\\) rounds to \\(7300\\), and its hundreds digit is \\(3\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That is the tens digit of \\(7268\\), which only decides the rounding; it is not a digit of the rounded number.",
        "misconceptionId": "G4-ROUND:r4-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That is the ones digit of \\(7268\\); the rounded number has \\(0\\) in the ones place.",
        "misconceptionId": "G4-ROUND:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding and then reading a digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r4-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the hundreds digit of \\(7268\\) before rounding; the \\(6\\) in the tens place makes it round up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:r4-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the tens digit of \\(7268\\), which only decides the rounding; it is not a digit of the rounded number.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:r4-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the ones digit of \\(7268\\); the rounded number has \\(0\\) in the ones place.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Temperatures at four places on a winter morning, in degrees Celsius: P: \\(14\\); Q: \\(−3\\); R: \\(8\\); S: \\(−9\\). How many degrees warmer is the warmest place than the coldest?",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": true,
        "feedback": "Correct. The warmest is \\(14\\) and the coldest is \\(−9\\); the difference is \\(23\\) degrees."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It subtracts \\(14 − 9\\) as if both temperatures were above zero; the gap crosses zero, so the two distances are added.",
        "misconceptionId": "G4-NEGATIVE:r5-B"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It uses \\(−3\\) as the coldest; the coldest place is the lowest one, \\(−9\\).",
        "misconceptionId": "G4-NEGATIVE:r5-C"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It subtracts the largest and the smallest sizes of the numbers \\((14 − 3)\\) and ignores the signs; the gap needs the coldest and the warmest temperatures.",
        "misconceptionId": "G4-NEGATIVE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how much colder one place is than another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:r5-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Negative Number Error (Temperature) — It subtracts \\(14 − 9\\) as if both temperatures were above zero; the gap crosses zero, so the two distances are added.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:r5-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Negative Number Error (Temperature) — It uses \\(−3\\) as the coldest; the coldest place is the lowest one, \\(−9\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:r5-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Negative Number Error (Temperature) — It subtracts the largest and the smallest sizes of the numbers \\((14 − 3)\\) and ignores the signs; the gap needs the coldest and the warmest temperatures.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "Using each of the digits \\(7\\), \\(3\\), \\(0\\), \\(9\\) and \\(2\\) exactly once, make the smallest five-digit number. What is it?",
    "options": [
      {
        "text": "\\(02\\,379\\)",
        "correct": false,
        "feedback": "Chose \\(02\\,379\\). It starts with \\(0\\), so it is not a full \\(5\\)-digit number; the smallest digit that is not \\(0\\) goes first.",
        "misconceptionId": "G4-PLACEVALUE:r6-A"
      },
      {
        "text": "\\(73\\,092\\)",
        "correct": false,
        "feedback": "Chose \\(73\\,092\\). The digits are written in the order they are given; the smallest number needs them in order from smallest to largest, with the zero placed carefully.",
        "misconceptionId": "G4-DIGITORDER:r6-B"
      },
      {
        "text": "\\(20\\,379\\)",
        "correct": true,
        "feedback": "Correct. The first digit is the smallest digit that is not \\(0\\), then the rest go smallest first: \\(20\\,379\\)."
      },
      {
        "text": "\\(23\\,079\\)",
        "correct": false,
        "feedback": "Chose \\(23\\,079\\). The zero is put in the third place; a zero is better placed just after the first digit, where it makes the number smaller.",
        "misconceptionId": "G4-PLACEVALUE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for making the smallest number from digits with a zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r6-A",
        "description": "Chose \\(02\\,379\\)",
        "rootCause": "Place Value Confused (Digit Value) — It starts with \\(0\\), so it is not a full \\(5\\)-digit number; the smallest digit that is not \\(0\\) goes first.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-DIGITORDER:r6-B",
        "description": "Chose \\(73\\,092\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The digits are written in the order they are given; the smallest number needs them in order from smallest to largest, with the zero placed carefully.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r6-D",
        "description": "Chose \\(23\\,079\\)",
        "rootCause": "Place Value Confused (Digit Value) — The zero is put in the third place; a zero is better placed just after the first digit, where it makes the number smaller.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "The sales of five shops, in rupees, were \\(6208\\), \\(3945\\), \\(8130\\), \\(7592\\) and \\(4817\\). What is the digit in the hundreds place of the second greatest sale?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). That is the digit of the greatest number, not the second greatest.",
        "misconceptionId": "G4-ORDER:r7-A"
      },
      {
        "text": "\\(500\\)",
        "correct": false,
        "feedback": "Chose \\(500\\). That is the value of the digit; the question asks for the digit itself.",
        "misconceptionId": "G4-WRONGQ:r7-B"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That is the digit of the second number listed, not the second greatest.",
        "misconceptionId": "G4-ORDER:r7-C"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The second greatest is \\(7592\\), and its hundreds digit is \\(5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a digit of the second greatest number in a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:r7-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the digit of the greatest number, not the second greatest.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-WRONGQ:r7-B",
        "description": "Chose \\(500\\)",
        "rootCause": "Wrong Value Reported — That is the value of the digit; the question asks for the digit itself.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ORDER:r7-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the digit of the second number listed, not the second greatest.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A shop's yearly sale is ₹\\(6482\\). One report rounds it to the nearest \\(100\\) and another to the nearest \\(1000\\). What is the difference between the two rounded amounts?",
    "options": [
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). One number is rounded the wrong way: \\(6482\\) has \\(8\\) in the tens place, so it rounds up to \\(6500\\), not down to \\(6400\\).",
        "misconceptionId": "G4-ROUND:r8-A"
      },
      {
        "text": "\\(482\\)",
        "correct": false,
        "feedback": "Chose \\(482\\). That is \\(6482\\) minus its number rounded to the nearest \\(1000\\); the question asks for the difference of the two rounded numbers.",
        "misconceptionId": "G4-WRONGQ:r8-B"
      },
      {
        "text": "\\(500\\)",
        "correct": true,
        "feedback": "Correct. To the nearest \\(100\\), \\(6482\\) is \\(6500\\); to the nearest \\(1000\\) it is \\(6000\\); the difference is \\(500\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). That is how far \\(6482\\) is from its number rounded to the nearest \\(100\\); the question asks for the difference of the two rounded numbers.",
        "misconceptionId": "G4-WRONGQ:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding to two different places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r8-A",
        "description": "Chose \\(400\\)",
        "rootCause": "Rounding or Significant Figures Error — One number is rounded the wrong way: \\(6482\\) has \\(8\\) in the tens place, so it rounds up to \\(6500\\), not down to \\(6400\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-WRONGQ:r8-B",
        "description": "Chose \\(482\\)",
        "rootCause": "Wrong Value Reported — That is \\(6482\\) minus its number rounded to the nearest \\(1000\\); the question asks for the difference of the two rounded numbers.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGQ:r8-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Value Reported — That is how far \\(6482\\) is from its number rounded to the nearest \\(100\\); the question asks for the difference of the two rounded numbers.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "In \\(48\\,184\\) there are two eights. The value of the \\(8\\) in the thousands place is how many times the value of the \\(8\\) in the tens place?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). The digits are the same, but their values are not: the \\(8\\) in the thousands place stands for \\(8000\\), and in the tens place for \\(80\\).",
        "misconceptionId": "G4-PLACEVALUE:r9-A"
      },
      {
        "text": "\\(100\\)",
        "correct": true,
        "feedback": "Correct. The value of the \\(8\\) is \\(8000\\) in the thousands place and \\(80\\) in the tens place; \\(8000 ÷ 80 = 100\\)."
      },
      {
        "text": "\\(1000\\)",
        "correct": false,
        "feedback": "Chose \\(1000\\). That is one factor of ten too big: moving from the tens place to the thousands place is \\(2\\) places.",
        "misconceptionId": "G4-PLACEVALUE:r9-C"
      },
      {
        "text": "\\(8000\\)",
        "correct": false,
        "feedback": "Chose \\(8000\\). That is the value of the \\(8\\) in the thousands place; the question asks how many times as great it is as the other value, which needs a division.",
        "misconceptionId": "G4-WRONGQ:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the values of the same digit in two places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r9-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Place Value Confused (Digit Value) — The digits are the same, but their values are not: the \\(8\\) in the thousands place stands for \\(8000\\), and in the tens place for \\(80\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r9-C",
        "description": "Chose \\(1000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is one factor of ten too big: moving from the tens place to the thousands place is \\(2\\) places.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-WRONGQ:r9-D",
        "description": "Chose \\(8000\\)",
        "rootCause": "Wrong Value Reported — That is the value of the \\(8\\) in the thousands place; the question asks how many times as great it is as the other value, which needs a division.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "A numbering machine prints tickets in steps of \\(10\\), starting at \\(3960\\). What number is printed on the ticket \\(6\\) places later?",
    "options": [
      {
        "text": "\\(4560\\)",
        "correct": false,
        "feedback": "Chose \\(4560\\). It uses steps of \\(100\\), one place to the left of \\(10\\).",
        "misconceptionId": "G4-PLACEVALUE:r10-A"
      },
      {
        "text": "\\(4020\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) steps of \\(10\\) is \\(60\\); \\(3960 + 60 = 4020\\), which is past a thousand."
      },
      {
        "text": "\\(4010\\)",
        "correct": false,
        "feedback": "Chose \\(4010\\). That is only \\(5\\) steps; \\(6\\) are needed.",
        "misconceptionId": "G4-STEPCOUNT:r10-C"
      },
      {
        "text": "\\(3020\\)",
        "correct": false,
        "feedback": "Chose \\(3020\\). The carry from the hundreds to the thousands has been left out; ten hundreds make one thousand, so the thousands digit goes up by one.",
        "misconceptionId": "G4-CARRY:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting on across a thousand.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r10-A",
        "description": "Chose \\(4560\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses steps of \\(100\\), one place to the left of \\(10\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r10-C",
        "description": "Chose \\(4010\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is only \\(5\\) steps; \\(6\\) are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-CARRY:r10-D",
        "description": "Chose \\(3020\\)",
        "rootCause": "Carry Missed or Doubled When Adding — The carry from the hundreds to the thousands has been left out; ten hundreds make one thousand, so the thousands digit goes up by one.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "The thermometers in a cold store and a kitchen read \\(−12\\) degrees Celsius and \\(5\\) degrees Celsius. How many degrees warmer is the kitchen than the cold store?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 330\" width=\"360\" height=\"330\" role=\"img\" aria-label=\"two thermometers from -20 to 20 degrees Celsius, marks every 1; levels at -12 and 5\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>two thermometers from -20 to 20 degrees Celsius, marks every 1; levels at -12 and 5</title>\n<rect class=\"tube\" x=\"59.0\" y=\"14\" width=\"22\" height=\"270\" rx=\"11\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"bulb\" cx=\"70\" cy=\"296\" r=\"16\" fill=\"#dc2626\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<rect class=\"fluid\" data-level=\"-12\" x=\"65\" y=\"224.00\" width=\"10\" height=\"72.00\" fill=\"#dc2626\"/>\n<line class=\"tick\" data-value=\"-20\" x1=\"81.0\" y1=\"274.00\" x2=\"93.0\" y2=\"274.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-20\" x=\"97.0\" y=\"279.00\" font-size=\"15\" fill=\"#1f2937\">−20</text>\n<line class=\"tick\" data-value=\"-19\" x1=\"81.0\" y1=\"267.75\" x2=\"88.0\" y2=\"267.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-18\" x1=\"81.0\" y1=\"261.50\" x2=\"88.0\" y2=\"261.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-17\" x1=\"81.0\" y1=\"255.25\" x2=\"88.0\" y2=\"255.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-16\" x1=\"81.0\" y1=\"249.00\" x2=\"88.0\" y2=\"249.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-15\" x1=\"81.0\" y1=\"242.75\" x2=\"93.0\" y2=\"242.75\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-15\" x=\"97.0\" y=\"247.75\" font-size=\"15\" fill=\"#1f2937\">−15</text>\n<line class=\"tick\" data-value=\"-14\" x1=\"81.0\" y1=\"236.50\" x2=\"88.0\" y2=\"236.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-13\" x1=\"81.0\" y1=\"230.25\" x2=\"88.0\" y2=\"230.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-12\" x1=\"81.0\" y1=\"224.00\" x2=\"88.0\" y2=\"224.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-11\" x1=\"81.0\" y1=\"217.75\" x2=\"88.0\" y2=\"217.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"81.0\" y1=\"211.50\" x2=\"93.0\" y2=\"211.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"97.0\" y=\"216.50\" font-size=\"15\" fill=\"#1f2937\">−10</text>\n<line class=\"tick\" data-value=\"-9\" x1=\"81.0\" y1=\"205.25\" x2=\"88.0\" y2=\"205.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"81.0\" y1=\"199.00\" x2=\"88.0\" y2=\"199.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-7\" x1=\"81.0\" y1=\"192.75\" x2=\"88.0\" y2=\"192.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-6\" x1=\"81.0\" y1=\"186.50\" x2=\"88.0\" y2=\"186.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-5\" x1=\"81.0\" y1=\"180.25\" x2=\"93.0\" y2=\"180.25\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-5\" x=\"97.0\" y=\"185.25\" font-size=\"15\" fill=\"#1f2937\">−5</text>\n<line class=\"tick\" data-value=\"-4\" x1=\"81.0\" y1=\"174.00\" x2=\"88.0\" y2=\"174.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-3\" x1=\"81.0\" y1=\"167.75\" x2=\"88.0\" y2=\"167.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-2\" x1=\"81.0\" y1=\"161.50\" x2=\"88.0\" y2=\"161.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-1\" x1=\"81.0\" y1=\"155.25\" x2=\"88.0\" y2=\"155.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"81.0\" y1=\"149.00\" x2=\"93.0\" y2=\"149.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"97.0\" y=\"154.00\" font-size=\"15\" fill=\"#1f2937\">0</text>\n<line class=\"tick\" data-value=\"1\" x1=\"81.0\" y1=\"142.75\" x2=\"88.0\" y2=\"142.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2\" x1=\"81.0\" y1=\"136.50\" x2=\"88.0\" y2=\"136.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3\" x1=\"81.0\" y1=\"130.25\" x2=\"88.0\" y2=\"130.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"81.0\" y1=\"124.00\" x2=\"88.0\" y2=\"124.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5\" x1=\"81.0\" y1=\"117.75\" x2=\"93.0\" y2=\"117.75\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"5\" x=\"97.0\" y=\"122.75\" font-size=\"15\" fill=\"#1f2937\">5</text>\n<line class=\"tick\" data-value=\"6\" x1=\"81.0\" y1=\"111.50\" x2=\"88.0\" y2=\"111.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7\" x1=\"81.0\" y1=\"105.25\" x2=\"88.0\" y2=\"105.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"81.0\" y1=\"99.00\" x2=\"88.0\" y2=\"99.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"9\" x1=\"81.0\" y1=\"92.75\" x2=\"88.0\" y2=\"92.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"81.0\" y1=\"86.50\" x2=\"93.0\" y2=\"86.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"10\" x=\"97.0\" y=\"91.50\" font-size=\"15\" fill=\"#1f2937\">10</text>\n<line class=\"tick\" data-value=\"11\" x1=\"81.0\" y1=\"80.25\" x2=\"88.0\" y2=\"80.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"12\" x1=\"81.0\" y1=\"74.00\" x2=\"88.0\" y2=\"74.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"13\" x1=\"81.0\" y1=\"67.75\" x2=\"88.0\" y2=\"67.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"14\" x1=\"81.0\" y1=\"61.50\" x2=\"88.0\" y2=\"61.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"15\" x1=\"81.0\" y1=\"55.25\" x2=\"93.0\" y2=\"55.25\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"15\" x=\"97.0\" y=\"60.25\" font-size=\"15\" fill=\"#1f2937\">15</text>\n<line class=\"tick\" data-value=\"16\" x1=\"81.0\" y1=\"49.00\" x2=\"88.0\" y2=\"49.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"17\" x1=\"81.0\" y1=\"42.75\" x2=\"88.0\" y2=\"42.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"18\" x1=\"81.0\" y1=\"36.50\" x2=\"88.0\" y2=\"36.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"19\" x1=\"81.0\" y1=\"30.25\" x2=\"88.0\" y2=\"30.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"81.0\" y1=\"24.00\" x2=\"93.0\" y2=\"24.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"20\" x=\"97.0\" y=\"29.00\" font-size=\"15\" fill=\"#1f2937\">20</text>\n<rect class=\"tube\" x=\"219.0\" y=\"14\" width=\"22\" height=\"270\" rx=\"11\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"bulb\" cx=\"230\" cy=\"296\" r=\"16\" fill=\"#dc2626\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<rect class=\"fluid\" data-level=\"5\" x=\"225\" y=\"117.75\" width=\"10\" height=\"178.25\" fill=\"#dc2626\"/>\n<line class=\"tick\" data-value=\"-20\" x1=\"241.0\" y1=\"274.00\" x2=\"253.0\" y2=\"274.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-20\" x=\"257.0\" y=\"279.00\" font-size=\"15\" fill=\"#1f2937\">−20</text>\n<line class=\"tick\" data-value=\"-19\" x1=\"241.0\" y1=\"267.75\" x2=\"248.0\" y2=\"267.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-18\" x1=\"241.0\" y1=\"261.50\" x2=\"248.0\" y2=\"261.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-17\" x1=\"241.0\" y1=\"255.25\" x2=\"248.0\" y2=\"255.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-16\" x1=\"241.0\" y1=\"249.00\" x2=\"248.0\" y2=\"249.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-15\" x1=\"241.0\" y1=\"242.75\" x2=\"253.0\" y2=\"242.75\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-15\" x=\"257.0\" y=\"247.75\" font-size=\"15\" fill=\"#1f2937\">−15</text>\n<line class=\"tick\" data-value=\"-14\" x1=\"241.0\" y1=\"236.50\" x2=\"248.0\" y2=\"236.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-13\" x1=\"241.0\" y1=\"230.25\" x2=\"248.0\" y2=\"230.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-12\" x1=\"241.0\" y1=\"224.00\" x2=\"248.0\" y2=\"224.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-11\" x1=\"241.0\" y1=\"217.75\" x2=\"248.0\" y2=\"217.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"241.0\" y1=\"211.50\" x2=\"253.0\" y2=\"211.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"257.0\" y=\"216.50\" font-size=\"15\" fill=\"#1f2937\">−10</text>\n<line class=\"tick\" data-value=\"-9\" x1=\"241.0\" y1=\"205.25\" x2=\"248.0\" y2=\"205.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"241.0\" y1=\"199.00\" x2=\"248.0\" y2=\"199.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-7\" x1=\"241.0\" y1=\"192.75\" x2=\"248.0\" y2=\"192.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-6\" x1=\"241.0\" y1=\"186.50\" x2=\"248.0\" y2=\"186.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-5\" x1=\"241.0\" y1=\"180.25\" x2=\"253.0\" y2=\"180.25\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-5\" x=\"257.0\" y=\"185.25\" font-size=\"15\" fill=\"#1f2937\">−5</text>\n<line class=\"tick\" data-value=\"-4\" x1=\"241.0\" y1=\"174.00\" x2=\"248.0\" y2=\"174.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-3\" x1=\"241.0\" y1=\"167.75\" x2=\"248.0\" y2=\"167.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-2\" x1=\"241.0\" y1=\"161.50\" x2=\"248.0\" y2=\"161.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-1\" x1=\"241.0\" y1=\"155.25\" x2=\"248.0\" y2=\"155.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"241.0\" y1=\"149.00\" x2=\"253.0\" y2=\"149.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"257.0\" y=\"154.00\" font-size=\"15\" fill=\"#1f2937\">0</text>\n<line class=\"tick\" data-value=\"1\" x1=\"241.0\" y1=\"142.75\" x2=\"248.0\" y2=\"142.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2\" x1=\"241.0\" y1=\"136.50\" x2=\"248.0\" y2=\"136.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3\" x1=\"241.0\" y1=\"130.25\" x2=\"248.0\" y2=\"130.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"241.0\" y1=\"124.00\" x2=\"248.0\" y2=\"124.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5\" x1=\"241.0\" y1=\"117.75\" x2=\"253.0\" y2=\"117.75\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"5\" x=\"257.0\" y=\"122.75\" font-size=\"15\" fill=\"#1f2937\">5</text>\n<line class=\"tick\" data-value=\"6\" x1=\"241.0\" y1=\"111.50\" x2=\"248.0\" y2=\"111.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7\" x1=\"241.0\" y1=\"105.25\" x2=\"248.0\" y2=\"105.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"241.0\" y1=\"99.00\" x2=\"248.0\" y2=\"99.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"9\" x1=\"241.0\" y1=\"92.75\" x2=\"248.0\" y2=\"92.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"241.0\" y1=\"86.50\" x2=\"253.0\" y2=\"86.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"10\" x=\"257.0\" y=\"91.50\" font-size=\"15\" fill=\"#1f2937\">10</text>\n<line class=\"tick\" data-value=\"11\" x1=\"241.0\" y1=\"80.25\" x2=\"248.0\" y2=\"80.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"12\" x1=\"241.0\" y1=\"74.00\" x2=\"248.0\" y2=\"74.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"13\" x1=\"241.0\" y1=\"67.75\" x2=\"248.0\" y2=\"67.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"14\" x1=\"241.0\" y1=\"61.50\" x2=\"248.0\" y2=\"61.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"15\" x1=\"241.0\" y1=\"55.25\" x2=\"253.0\" y2=\"55.25\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"15\" x=\"257.0\" y=\"60.25\" font-size=\"15\" fill=\"#1f2937\">15</text>\n<line class=\"tick\" data-value=\"16\" x1=\"241.0\" y1=\"49.00\" x2=\"248.0\" y2=\"49.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"17\" x1=\"241.0\" y1=\"42.75\" x2=\"248.0\" y2=\"42.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"18\" x1=\"241.0\" y1=\"36.50\" x2=\"248.0\" y2=\"36.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"19\" x1=\"241.0\" y1=\"30.25\" x2=\"248.0\" y2=\"30.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"241.0\" y1=\"24.00\" x2=\"253.0\" y2=\"24.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"20\" x=\"257.0\" y=\"29.00\" font-size=\"15\" fill=\"#1f2937\">20</text>\n<text class=\"unit\" x=\"352\" y=\"18\" text-anchor=\"end\" font-size=\"15\" fill=\"#1f2937\">°C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). That is only the distance from the lower temperature to zero; the distance from zero to the higher one must be added.",
        "misconceptionId": "G4-NEGATIVE:r11-A"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). That is twice the distance below zero; the gap is the distance below zero plus the distance above zero.",
        "misconceptionId": "G4-NEGATIVE:r11-B"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). That is twice the distance above zero; the gap is the distance below zero plus the distance above zero.",
        "misconceptionId": "G4-NEGATIVE:r11-C"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. From \\(−12\\) up to \\(0\\) is \\(12\\) degrees, and from \\(0\\) up to \\(5\\) is \\(5\\) degrees: \\(17\\) degrees in all."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the difference between two temperatures.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:r11-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Negative Number Error (Temperature) — That is only the distance from the lower temperature to zero; the distance from zero to the higher one must be added.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:r11-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Negative Number Error (Temperature) — That is twice the distance below zero; the gap is the distance below zero plus the distance above zero.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:r11-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Negative Number Error (Temperature) — That is twice the distance above zero; the gap is the distance below zero plus the distance above zero.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "A tea stall is exactly halfway between two milestones that are \\(2340\\) m and \\(2780\\) m from the depot. How many metres from the depot is the stall?",
    "options": [
      {
        "text": "\\(440\\)",
        "correct": false,
        "feedback": "Chose \\(440\\). That is the whole distance between the numbers; halfway is half of that distance from the lower number.",
        "misconceptionId": "G4-NUMLINE:r12-A"
      },
      {
        "text": "\\(5120\\)",
        "correct": false,
        "feedback": "Chose \\(5120\\). That is the sum of the two numbers; halfway is half of the sum.",
        "misconceptionId": "G4-NUMLINE:r12-B"
      },
      {
        "text": "\\(3000\\)",
        "correct": false,
        "feedback": "Chose \\(3000\\). It adds half the distance to the upper number instead of the lower one, which goes past the upper number.",
        "misconceptionId": "G4-NUMLINE:r12-C"
      },
      {
        "text": "\\(2560\\)",
        "correct": true,
        "feedback": "Correct. \\((2340 + 2780) ÷ 2 = 2560\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number halfway between two numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:r12-A",
        "description": "Chose \\(440\\)",
        "rootCause": "Number Line Reading Error — That is the whole distance between the numbers; halfway is half of that distance from the lower number.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:r12-B",
        "description": "Chose \\(5120\\)",
        "rootCause": "Number Line Reading Error — That is the sum of the two numbers; halfway is half of the sum.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:r12-C",
        "description": "Chose \\(3000\\)",
        "rootCause": "Number Line Reading Error — It adds half the distance to the upper number instead of the lower one, which goes past the upper number.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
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
  title: "Numbers and Place Value — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Reading, writing and place value, partitioning and building numbers, comparing, ordering and rounding, the number line and counting in steps, and negative numbers and temperature — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, find the value of a digit and then use it, or round a number and then compare. Write each step on paper before you choose. Most wrong options come from a common slip, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
