// Time — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch08-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch8TimeL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-8-time";
const CHAPTER_NAME = "Time";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Units of time and reading clocks",
  "C2": "The 24-hour clock",
  "C3": "Time intervals in a day",
  "C4": "Timetables",
  "C5": "The calendar: days and weeks",
  "C6": "Months, years and time problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The school bell rings to start the break. Which unit is best for measuring how long the bell rings?",
    "options": [
      {
        "text": "minutes",
        "correct": false,
        "feedback": "Chose minutes. Picked the unit used for a lesson or a break, but a bell rings only for a few moments. A few moments are counted in seconds.",
        "misconceptionId": "G4-INCOMPLETE:w1-A"
      },
      {
        "text": "hours",
        "correct": false,
        "feedback": "Chose hours. Picked the unit used for a whole school day, but the bell is over almost at once. The right unit is seconds.",
        "misconceptionId": "G4-CALENDAR:w1-B"
      },
      {
        "text": "seconds",
        "correct": true,
        "feedback": "Correct. A bell rings for a few moments, and a few moments are measured in seconds."
      },
      {
        "text": "days",
        "correct": false,
        "feedback": "Chose days. Picked the unit used for holidays and terms, which is far too long for a bell. The right unit is seconds.",
        "misconceptionId": "G4-CALENDAR:w1-D"
      }
    ],
    "retryHint": "Picture the bell and ask whether it is over in a moment, a lesson, a day or longer.",
    "backward": "Choosing units of time, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w1-A",
        "description": "Chose minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the unit used for a lesson or a break, but a bell rings only for a few moments.",
        "remediation": "A few moments are counted in seconds."
      },
      {
        "misconceptionId": "G4-CALENDAR:w1-B",
        "description": "Chose hours",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Picked the unit used for a whole school day, but the bell is over almost at once.",
        "remediation": "The right unit is seconds."
      },
      {
        "misconceptionId": "G4-CALENDAR:w1-D",
        "description": "Chose days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Picked the unit used for holidays and terms, which is far too long for a bell.",
        "remediation": "The right unit is seconds."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Train \\(12\\) leaves Nizamabad at \\(06{:}41\\) and reaches Hyderabad at \\(09{:}09\\); Train \\(15\\) leaves at \\(07{:}16\\) and reaches at \\(09{:}54\\). At what time does Train \\(12\\) leave Nizamabad?",
    "options": [
      {
        "text": "\\(09{:}09\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}09\\). Read the time after the word reaches instead of the time after the word leaves. The question asks when Train \\(12\\) leaves, and its line says it leaves at \\(06{:}41\\).",
        "misconceptionId": "G4-WRONGOP:w2-A"
      },
      {
        "text": "\\(06{:}41\\)",
        "correct": true,
        "feedback": "Correct. The Train \\(12\\) line says it leaves Nizamabad at \\(06{:}41\\), the time after the word leaves."
      },
      {
        "text": "\\(07{:}41\\)",
        "correct": false,
        "feedback": "Chose \\(07{:}41\\). Took the hour \\(07\\) from the Train \\(15\\) line and the minutes \\(41\\) from the Train \\(12\\) line. Both parts must come from the Train \\(12\\) line, which gives \\(06{:}41\\).",
        "misconceptionId": "G4-TIME:w2-C"
      },
      {
        "text": "\\(06{:}14\\)",
        "correct": false,
        "feedback": "Chose \\(06{:}14\\). Wrote the two digits of the minutes the wrong way round, \\(41\\) as \\(14\\). The Train \\(12\\) line says \\(41\\) minutes, so the time is \\(06{:}41\\).",
        "misconceptionId": "G4-TIME:w2-D"
      }
    ],
    "retryHint": "Find the line that begins with Train \\(12\\), then read the time that comes right after the word leaves.",
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w2-A",
        "description": "Chose \\(09{:}09\\)",
        "rootCause": "Wrong Operation Substituted — Read the time after the word reaches instead of the time after the word leaves.",
        "remediation": "The question asks when Train \\(12\\) leaves, and its line says it leaves at \\(06{:}41\\)."
      },
      {
        "misconceptionId": "G4-TIME:w2-C",
        "description": "Chose \\(07{:}41\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the hour \\(07\\) from the Train \\(15\\) line and the minutes \\(41\\) from the Train \\(12\\) line.",
        "remediation": "Both parts must come from the Train \\(12\\) line, which gives \\(06{:}41\\)."
      },
      {
        "misconceptionId": "G4-TIME:w2-D",
        "description": "Chose \\(06{:}14\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the two digits of the minutes the wrong way round, \\(41\\) as \\(14\\).",
        "remediation": "The Train \\(12\\) line says \\(41\\) minutes, so the time is \\(06{:}41\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "The clock shown tells when boarding opens at an airport, in the afternoon. What is this time on the \\(24\\)-hour clock?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"152.77\" y2=\"142.94\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"176.29\" y2=\"87.50\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(16{:}10\\)",
        "correct": true,
        "feedback": "Correct. The clock shows \\(4{:}10\\) and the time is in the afternoon, so add \\(12\\) to the hour: \\(4 + 12\\) gives \\(16\\), and the \\(10\\) minutes stay the same, so the time is \\(16{:}10\\)."
      },
      {
        "text": "\\(04{:}10\\)",
        "correct": false,
        "feedback": "Chose \\(04{:}10\\). Copied the hour from the clock as it stands and left out the \\(12\\) hours that an afternoon time needs, so the time reads as early morning. A p.m. hour needs \\(12\\) added, and \\(4 + 12\\) gives \\(16\\).",
        "misconceptionId": "G4-24HOUR:w3-B"
      },
      {
        "text": "\\(14{:}10\\)",
        "correct": false,
        "feedback": "Chose \\(14{:}10\\). Added \\(10\\) to the hour instead of \\(12\\), because \\(4 + 10\\) gives \\(14\\). The afternoon rule is to add \\(12\\), and \\(4 + 12\\) gives \\(16\\).",
        "misconceptionId": "G4-24HOUR:w3-C"
      },
      {
        "text": "\\(04{:}22\\)",
        "correct": false,
        "feedback": "Chose \\(04{:}22\\). Added \\(12\\) to the minutes instead of to the hour, so \\(10 + 12\\) gave \\(22\\). The \\(12\\) goes on the hour: \\(4 + 12\\) gives \\(16\\) and the minutes stay \\(10\\).",
        "misconceptionId": "G4-TIME:w3-D"
      }
    ],
    "retryHint": "Add \\(12\\) to the hour only, and copy the minutes across unchanged.",
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:w3-B",
        "description": "Chose \\(04{:}10\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Copied the hour from the clock as it stands and left out the \\(12\\) hours that an afternoon time needs, so the time reads as early morning.",
        "remediation": "A p.m. hour needs \\(12\\) added, and \\(4 + 12\\) gives \\(16\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:w3-C",
        "description": "Chose \\(14{:}10\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added \\(10\\) to the hour instead of \\(12\\), because \\(4 + 10\\) gives \\(14\\).",
        "remediation": "The afternoon rule is to add \\(12\\), and \\(4 + 12\\) gives \\(16\\)."
      },
      {
        "misconceptionId": "G4-TIME:w3-D",
        "description": "Chose \\(04{:}22\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(12\\) to the minutes instead of to the hour, so \\(10 + 12\\) gave \\(22\\).",
        "remediation": "The \\(12\\) goes on the hour: \\(4 + 12\\) gives \\(16\\) and the minutes stay \\(10\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The sports-day team practises every day in November. How many days are in November?",
    "options": [
      {
        "text": "\\(28\\) days",
        "correct": false,
        "feedback": "Chose \\(28\\) days. Used the length of February, the shortest month, for November. February has \\(28\\) or \\(29\\) days, but November is one of the \\(30\\)-day months.",
        "misconceptionId": "G4-CALENDAR:w4-A"
      },
      {
        "text": "\\(31\\) days",
        "correct": false,
        "feedback": "Chose \\(31\\) days. Took October's \\(31\\) days as the length of November. October has \\(31\\) days, and November comes next with one day fewer, \\(30\\) days.",
        "misconceptionId": "G4-CALENDAR:w4-B"
      },
      {
        "text": "\\(12\\) days",
        "correct": false,
        "feedback": "Chose \\(12\\) days. Gave the number of months in a year instead of the days in one month. A year has \\(12\\) months, and November alone has \\(30\\) days.",
        "misconceptionId": "G4-CALENDAR:w4-C"
      },
      {
        "text": "\\(30\\) days",
        "correct": true,
        "feedback": "Correct. November is one of the four months with \\(30\\) days, with April, June and September, so it has \\(30\\) days."
      }
    ],
    "retryHint": "Say which months have \\(30\\) days and which have \\(31\\), then find November in your list.",
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:w4-A",
        "description": "Chose \\(28\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Used the length of February, the shortest month, for November.",
        "remediation": "February has \\(28\\) or \\(29\\) days, but November is one of the \\(30\\)-day months."
      },
      {
        "misconceptionId": "G4-CALENDAR:w4-B",
        "description": "Chose \\(31\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took October's \\(31\\) days as the length of November.",
        "remediation": "October has \\(31\\) days, and November comes next with one day fewer, \\(30\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:w4-C",
        "description": "Chose \\(12\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Gave the number of months in a year instead of the days in one month.",
        "remediation": "A year has \\(12\\) months, and November alone has \\(30\\) days."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A cook sets a timer for \\(3\\) minutes to let the steamed idli cool. How many seconds is that?",
    "options": [
      {
        "text": "\\(18\\) seconds",
        "correct": false,
        "feedback": "Chose \\(18\\) seconds. Multiplied \\(3\\) by \\(6\\), using \\(6\\) instead of \\(60\\) for the seconds in one minute. One minute is \\(60\\) seconds, so \\(3 × 60 = 180\\) seconds.",
        "misconceptionId": "G4-TIME:w5-A"
      },
      {
        "text": "\\(180\\) seconds",
        "correct": true,
        "feedback": "Correct. One minute has \\(60\\) seconds, so \\(3\\) minutes is \\(3 × 60 = 180\\) seconds."
      },
      {
        "text": "\\(63\\) seconds",
        "correct": false,
        "feedback": "Chose \\(63\\) seconds. Added \\(3\\) to \\(60\\) instead of multiplying, as if only one minute had \\(60\\) seconds. Three minutes are three lots of \\(60\\) seconds, so \\(3 × 60 = 180\\) seconds.",
        "misconceptionId": "G4-OPSWAP:w5-C"
      },
      {
        "text": "\\(90\\) seconds",
        "correct": false,
        "feedback": "Chose \\(90\\) seconds. Multiplied \\(3\\) by \\(30\\), using the seconds in half a minute instead of a whole minute. Each minute has \\(60\\) seconds, so \\(3 × 60 = 180\\) seconds.",
        "misconceptionId": "G4-TIME:w5-D"
      }
    ],
    "retryHint": "Each minute has \\(60\\) seconds, so multiply the number of minutes by \\(60\\).",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w5-A",
        "description": "Chose \\(18\\) seconds",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Multiplied \\(3\\) by \\(6\\), using \\(6\\) instead of \\(60\\) for the seconds in one minute.",
        "remediation": "One minute is \\(60\\) seconds, so \\(3 × 60 = 180\\) seconds."
      },
      {
        "misconceptionId": "G4-OPSWAP:w5-C",
        "description": "Chose \\(63\\) seconds",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to \\(60\\) instead of multiplying, as if only one minute had \\(60\\) seconds.",
        "remediation": "Three minutes are three lots of \\(60\\) seconds, so \\(3 × 60 = 180\\) seconds."
      },
      {
        "misconceptionId": "G4-TIME:w5-D",
        "description": "Chose \\(90\\) seconds",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Multiplied \\(3\\) by \\(30\\), using the seconds in half a minute instead of a whole minute.",
        "remediation": "Each minute has \\(60\\) seconds, so \\(3 × 60 = 180\\) seconds."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Aarav's school year starts on \\(12\\) June and his first test is on \\(12\\) October of the same year. How many months is it from \\(12\\) June to \\(12\\) October?",
    "options": [
      {
        "text": "\\(5\\) months",
        "correct": false,
        "feedback": "Chose \\(5\\) months. Counted every month name from June to October, including June itself, which makes one month too many. Counting on from June gives July, August, September, October, which is \\(4\\) months.",
        "misconceptionId": "G4-CALENDAR:w6-A"
      },
      {
        "text": "\\(3\\) months",
        "correct": false,
        "feedback": "Chose \\(3\\) months. Counted only the months between, July, August and September, and left out the step into October. The test month is the last step, so the answer is \\(4\\) months.",
        "misconceptionId": "G4-CALENDAR:w6-B"
      },
      {
        "text": "\\(4\\) months",
        "correct": true,
        "feedback": "Correct. Count on from June: July is \\(1\\), August is \\(2\\), September is \\(3\\), October is \\(4\\), and October is month \\(10\\) while June is month \\(6\\), so \\(10 − 6 = 4\\) months."
      },
      {
        "text": "\\(16\\) months",
        "correct": false,
        "feedback": "Chose \\(16\\) months. Added the month numbers \\(6\\) and \\(10\\) instead of finding the gap between them. The gap is \\(10 − 6 = 4\\) months.",
        "misconceptionId": "G4-CALENDAR:w6-D"
      }
    ],
    "retryHint": "Count on one month at a time from the first month, and stop when you reach the second month.",
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:w6-A",
        "description": "Chose \\(5\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted every month name from June to October, including June itself, which makes one month too many.",
        "remediation": "Counting on from June gives July, August, September, October, which is \\(4\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:w6-B",
        "description": "Chose \\(3\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted only the months between, July, August and September, and left out the step into October.",
        "remediation": "The test month is the last step, so the answer is \\(4\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:w6-D",
        "description": "Chose \\(16\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the month numbers \\(6\\) and \\(10\\) instead of finding the gap between them.",
        "remediation": "The gap is \\(10 − 6 = 4\\) months."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "Cricket practice starts at half past \\(6\\) in the morning, before school. Which is that time on a digital clock?",
    "options": [
      {
        "text": "\\(7{:}30\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}30\\) a.m. Used the next hour, \\(7\\), for half past \\(6\\). Half past \\(6\\) is \\(30\\) minutes after \\(6\\), so the hour stays \\(6\\).",
        "misconceptionId": "G4-CLOCKREAD:w7-A"
      },
      {
        "text": "\\(6{:}30\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}30\\) p.m. Wrote p.m. after the time, but the practice is in the morning before school. Morning times take a.m.",
        "misconceptionId": "G4-24HOUR:w7-B"
      },
      {
        "text": "\\(6{:}15\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}15\\) a.m. Wrote half past as \\(15\\) minutes, which is a quarter of an hour. Half of \\(60\\) minutes is \\(30\\) minutes.",
        "misconceptionId": "G4-CLOCKREAD:w7-C"
      },
      {
        "text": "\\(6{:}30\\) a.m.",
        "correct": true,
        "feedback": "Correct. Half past \\(6\\) is \\(30\\) minutes after \\(6\\), and a time in the morning takes a.m., so it is \\(6{:}30\\) a.m."
      }
    ],
    "retryHint": "Half an hour is \\(30\\) minutes, and the hour is the one named after the word past.",
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:w7-A",
        "description": "Chose \\(7{:}30\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Used the next hour, \\(7\\), for half past \\(6\\).",
        "remediation": "Half past \\(6\\) is \\(30\\) minutes after \\(6\\), so the hour stays \\(6\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:w7-B",
        "description": "Chose \\(6{:}30\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Wrote p.m. after the time, but the practice is in the morning before school.",
        "remediation": "Morning times take a.m."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:w7-C",
        "description": "Chose \\(6{:}15\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Wrote half past as \\(15\\) minutes, which is a quarter of an hour.",
        "remediation": "Half of \\(60\\) minutes is \\(30\\) minutes."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Bus \\(21\\) leaves Karimnagar bus stand at \\(08{:}36\\) and reaches Warangal at \\(10{:}04\\); Bus \\(23\\) leaves at \\(07{:}59\\) and reaches at \\(10{:}21\\). At what time does the first of these two buses leave?",
    "options": [
      {
        "text": "\\(07{:}59\\)",
        "correct": true,
        "feedback": "Correct. The two leaving times are \\(08{:}36\\) and \\(07{:}59\\), and \\(07\\) is an earlier hour than \\(08\\), so \\(07{:}59\\) is first."
      },
      {
        "text": "\\(07{:}36\\)",
        "correct": false,
        "feedback": "Chose \\(07{:}36\\). Picked the smaller hour, \\(07\\), and the smaller minutes, \\(36\\), from the two leaving times separately. Each part comes from a different bus, so that time is on neither line; the first bus is the one whose whole time is earlier, \\(07{:}59\\).",
        "misconceptionId": "G4-TIME:w8-B"
      },
      {
        "text": "\\(08{:}36\\)",
        "correct": false,
        "feedback": "Chose \\(08{:}36\\). Compared only the minutes of the two leaving times, and \\(36\\) is smaller than \\(59\\). The hour must be compared first, and \\(07\\) is earlier than \\(08\\), so Bus \\(23\\) at \\(07{:}59\\) leaves first.",
        "misconceptionId": "G4-TIME:w8-C"
      },
      {
        "text": "\\(08{:}59\\)",
        "correct": false,
        "feedback": "Chose \\(08{:}59\\). Picked the larger hour, \\(08\\), and the larger minutes, \\(59\\), from the two leaving times separately. Each part comes from a different bus, so that time is on neither line; Bus \\(23\\) at \\(07{:}59\\) is earlier than Bus \\(21\\) at \\(08{:}36\\).",
        "misconceptionId": "G4-TIME:w8-D"
      }
    ],
    "retryHint": "Compare the two leaving times by their hours first; only if the hours match do you compare the minutes.",
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w8-B",
        "description": "Chose \\(07{:}36\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Picked the smaller hour, \\(07\\), and the smaller minutes, \\(36\\), from the two leaving times separately.",
        "remediation": "Each part comes from a different bus, so that time is on neither line; the first bus is the one whose whole time is earlier, \\(07{:}59\\)."
      },
      {
        "misconceptionId": "G4-TIME:w8-C",
        "description": "Chose \\(08{:}36\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared only the minutes of the two leaving times, and \\(36\\) is smaller than \\(59\\).",
        "remediation": "The hour must be compared first, and \\(07\\) is earlier than \\(08\\), so Bus \\(23\\) at \\(07{:}59\\) leaves first."
      },
      {
        "misconceptionId": "G4-TIME:w8-D",
        "description": "Chose \\(08{:}59\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Picked the larger hour, \\(08\\), and the larger minutes, \\(59\\), from the two leaving times separately.",
        "remediation": "Each part comes from a different bus, so that time is on neither line; Bus \\(23\\) at \\(07{:}59\\) is earlier than Bus \\(21\\) at \\(08{:}36\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The clock shown is the station clock on the morning of a train. What time does it show on a digital clock?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"82.41\" y2=\"133.68\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"176.29\" y2=\"152.50\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(7{:}40\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}40\\) a.m. Read the time as twenty minutes to \\(8\\), so \\(60 − 20 = 40\\) minutes past \\(7\\). The minute hand has already passed the \\(12\\) and is on \\(4\\), so the minutes come after \\(8\\) and the hour stays \\(8\\).",
        "misconceptionId": "G4-CLOCKREAD:d1-A"
      },
      {
        "text": "\\(8{:}20\\) a.m.",
        "correct": true,
        "feedback": "Correct. The hour hand is just past \\(8\\), so the hour is \\(8\\), and the minute hand on \\(4\\) is \\(4 × 5 = 20\\) minutes, and the morning takes a.m., so \\(8{:}20\\) a.m."
      },
      {
        "text": "\\(9{:}20\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}20\\) a.m. Moved to the next hour, \\(9\\), and kept the \\(20\\) minutes. The hour hand has not reached \\(9\\), so the hour is \\(8\\).",
        "misconceptionId": "G4-TIME:d1-C"
      },
      {
        "text": "\\(8{:}04\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}04\\) a.m. Read the minute hand's numeral \\(4\\) as \\(4\\) minutes. Each numeral is \\(5\\) minutes, so \\(4 × 5 = 20\\) minutes.",
        "misconceptionId": "G4-CLOCKREAD:d1-D"
      }
    ],
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:d1-A",
        "description": "Chose \\(7{:}40\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read the time as twenty minutes to \\(8\\), so \\(60 − 20 = 40\\) minutes past \\(7\\).",
        "remediation": "The minute hand has already passed the \\(12\\) and is on \\(4\\), so the minutes come after \\(8\\) and the hour stays \\(8\\)."
      },
      {
        "misconceptionId": "G4-TIME:d1-C",
        "description": "Chose \\(9{:}20\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Moved to the next hour, \\(9\\), and kept the \\(20\\) minutes.",
        "remediation": "The hour hand has not reached \\(9\\), so the hour is \\(8\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d1-D",
        "description": "Chose \\(8{:}04\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read the minute hand's numeral \\(4\\) as \\(4\\) minutes.",
        "remediation": "Each numeral is \\(5\\) minutes, so \\(4 × 5 = 20\\) minutes."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "The school trip timetable reads: leave school \\(08{:}49\\); reach the museum \\(09{:}51\\); leave the museum \\(12{:}34\\); reach school \\(14{:}06\\). At what time does the class reach the museum?",
    "options": [
      {
        "text": "\\(09{:}15\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}15\\). Wrote the two digits of the minutes the wrong way round, \\(51\\) as \\(15\\). The museum line says \\(51\\) minutes, so the time is \\(09{:}51\\).",
        "misconceptionId": "G4-TIME:d2-A"
      },
      {
        "text": "\\(08{:}49\\)",
        "correct": false,
        "feedback": "Chose \\(08{:}49\\). Read the first line, which is the time the class leaves school, instead of the line that says reach the museum. The museum line says \\(09{:}51\\).",
        "misconceptionId": "G4-WRONGOP:d2-B"
      },
      {
        "text": "\\(09{:}49\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}49\\). Joined the hour \\(09\\) of the museum line with the minutes \\(49\\) of the leave school line. The whole time must come from the museum line, \\(09{:}51\\).",
        "misconceptionId": "G4-TIME:d2-C"
      },
      {
        "text": "\\(09{:}51\\)",
        "correct": true,
        "feedback": "Correct. The line that says reach the museum gives \\(09{:}51\\)."
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d2-A",
        "description": "Chose \\(09{:}15\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the two digits of the minutes the wrong way round, \\(51\\) as \\(15\\).",
        "remediation": "The museum line says \\(51\\) minutes, so the time is \\(09{:}51\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d2-B",
        "description": "Chose \\(08{:}49\\)",
        "rootCause": "Wrong Operation Substituted — Read the first line, which is the time the class leaves school, instead of the line that says reach the museum.",
        "remediation": "The museum line says \\(09{:}51\\)."
      },
      {
        "misconceptionId": "G4-TIME:d2-C",
        "description": "Chose \\(09{:}49\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(09\\) of the museum line with the minutes \\(49\\) of the leave school line.",
        "remediation": "The whole time must come from the museum line, \\(09{:}51\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A cinema list shows the last show at \\(21{:}45\\). Which time on a \\(12\\)-hour clock is the same?",
    "options": [
      {
        "text": "\\(9{:}45\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}45\\) a.m. Took \\(12\\) away from the hour correctly but then wrote a.m., although an hour of \\(21\\) is after noon. Times after noon take p.m.",
        "misconceptionId": "G4-24HOUR:d3-A"
      },
      {
        "text": "\\(11{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(11{:}45\\) p.m. Subtracted the smaller digit from the larger in each column, so \\(21 − 12\\) turned into \\(11\\). Column subtraction goes top minus bottom, and \\(21 − 12 = 9\\).",
        "misconceptionId": "G4-COMPARE:d3-B"
      },
      {
        "text": "\\(9{:}45\\) p.m.",
        "correct": true,
        "feedback": "Correct. Take \\(12\\) from the hour: \\(21 − 12 = 9\\). The time is after noon, so it is \\(9{:}45\\) p.m."
      },
      {
        "text": "\\(3{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}45\\) p.m. Added the digits of \\(21\\), with \\(2 + 1\\) giving \\(3\\), instead of taking \\(12\\) away. The right working is \\(21 − 12 = 9\\).",
        "misconceptionId": "G4-WRONGOP:d3-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d3-A",
        "description": "Chose \\(9{:}45\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took \\(12\\) away from the hour correctly but then wrote a.m., although an hour of \\(21\\) is after noon.",
        "remediation": "Times after noon take p.m."
      },
      {
        "misconceptionId": "G4-COMPARE:d3-B",
        "description": "Chose \\(11{:}45\\) p.m.",
        "rootCause": "Values Not Actually Compared — Subtracted the smaller digit from the larger in each column, so \\(21 − 12\\) turned into \\(11\\).",
        "remediation": "Column subtraction goes top minus bottom, and \\(21 − 12 = 9\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d3-D",
        "description": "Chose \\(3{:}45\\) p.m.",
        "rootCause": "Wrong Operation Substituted — Added the digits of \\(21\\), with \\(2 + 1\\) giving \\(3\\), instead of taking \\(12\\) away.",
        "remediation": "The right working is \\(21 − 12 = 9\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The school calendar shows the Holi concert on Friday, \\(12\\) March \\(2027\\). The prize-giving is on the next day. On which day and date is the prize-giving?",
    "options": [
      {
        "text": "Saturday, \\(13\\) March \\(2027\\)",
        "correct": true,
        "feedback": "Correct. The day after Friday is Saturday, and the date moves from \\(12\\) to \\(13\\), since \\(12 + 1 = 13\\)."
      },
      {
        "text": "Sunday, \\(14\\) March \\(2027\\)",
        "correct": false,
        "feedback": "Chose Sunday, \\(14\\) March \\(2027\\). Counted on two days from Friday instead of one. The next day after Friday is Saturday, and \\(12 + 1 = 13\\).",
        "misconceptionId": "G4-CALENDAR:d4-B"
      },
      {
        "text": "Monday, \\(15\\) March \\(2027\\)",
        "correct": false,
        "feedback": "Chose Monday, \\(15\\) March \\(2027\\). Skipped Saturday and Sunday by taking the next school day. The question asks for the next day, which is Saturday.",
        "misconceptionId": "G4-CALENDAR:d4-C"
      },
      {
        "text": "Thursday, \\(11\\) March \\(2027\\)",
        "correct": false,
        "feedback": "Chose Thursday, \\(11\\) March \\(2027\\). Counted back one day instead of forward. The day before Friday is Thursday, but the day after is Saturday.",
        "misconceptionId": "G4-CALENDAR:d4-D"
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d4-B",
        "description": "Chose Sunday, \\(14\\) March \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted on two days from Friday instead of one.",
        "remediation": "The next day after Friday is Saturday, and \\(12 + 1 = 13\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:d4-C",
        "description": "Chose Monday, \\(15\\) March \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Skipped Saturday and Sunday by taking the next school day.",
        "remediation": "The question asks for the next day, which is Saturday."
      },
      {
        "misconceptionId": "G4-CALENDAR:d4-D",
        "description": "Chose Thursday, \\(11\\) March \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted back one day instead of forward.",
        "remediation": "The day before Friday is Thursday, but the day after is Saturday."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A film starts in the afternoon at the time the clock shown tells, and it runs for \\(2\\) hours \\(30\\) minutes. At what time does it end?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"153.36\" y2=\"142.08\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"163.49\" y2=\"71.70\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(6{:}07\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}07\\) p.m. Added only the \\(2\\) hours and left out the extra half hour. Half an hour is \\(30\\) minutes, so \\(4{:}07\\) p.m. plus \\(2\\) hours \\(30\\) minutes is \\(6{:}37\\) p.m.",
        "misconceptionId": "G4-TIME:d5-A"
      },
      {
        "text": "\\(6{:}57\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}57\\) p.m. Wrote the half hour as \\(50\\) minutes and added \\(2\\) hours \\(50\\) minutes. Half an hour is \\(30\\) minutes, not \\(50\\), so the film ends at \\(6{:}37\\) p.m.",
        "misconceptionId": "G4-TIME:d5-B"
      },
      {
        "text": "\\(7{:}07\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}07\\) p.m. Added \\(3\\) hours by treating the half hour as a whole hour. Half an hour is only \\(30\\) minutes, so the film ends at \\(6{:}37\\) p.m.",
        "misconceptionId": "G4-TIME:d5-C"
      },
      {
        "text": "\\(6{:}37\\) p.m.",
        "correct": true,
        "feedback": "Correct. From \\(4{:}07\\) p.m., \\(2\\) hours takes us to \\(6{:}07\\) p.m. and the half hour adds \\(30\\) minutes, so the film ends at \\(6{:}37\\) p.m."
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d5-A",
        "description": "Chose \\(6{:}07\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added only the \\(2\\) hours and left out the extra half hour.",
        "remediation": "Half an hour is \\(30\\) minutes, so \\(4{:}07\\) p.m. plus \\(2\\) hours \\(30\\) minutes is \\(6{:}37\\) p.m."
      },
      {
        "misconceptionId": "G4-TIME:d5-B",
        "description": "Chose \\(6{:}57\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the half hour as \\(50\\) minutes and added \\(2\\) hours \\(50\\) minutes.",
        "remediation": "Half an hour is \\(30\\) minutes, not \\(50\\), so the film ends at \\(6{:}37\\) p.m."
      },
      {
        "misconceptionId": "G4-TIME:d5-C",
        "description": "Chose \\(7{:}07\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(3\\) hours by treating the half hour as a whole hour.",
        "remediation": "Half an hour is only \\(30\\) minutes, so the film ends at \\(6{:}37\\) p.m."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Work on a new bridge began in \\(2023\\) and finished in \\(2029\\). How many years did the work take?",
    "options": [
      {
        "text": "\\(7\\) years",
        "correct": false,
        "feedback": "Chose \\(7\\) years. Counted both \\(2023\\) and \\(2029\\) as whole years of work, so the count has one year too many. The gap is \\(2029 − 2023 = 6\\) years.",
        "misconceptionId": "G4-YEARS:d6-A"
      },
      {
        "text": "\\(6\\) years",
        "correct": true,
        "feedback": "Correct. Subtract the earlier year from the later year: \\(2029 − 2023 = 6\\) years."
      },
      {
        "text": "\\(5\\) years",
        "correct": false,
        "feedback": "Chose \\(5\\) years. Counted only the years between, \\(2024\\) to \\(2028\\), and left out the last year of work. Subtracting gives \\(2029 − 2023 = 6\\) years.",
        "misconceptionId": "G4-YEARS:d6-C"
      },
      {
        "text": "\\(12\\) years",
        "correct": false,
        "feedback": "Chose \\(12\\) years. Added the ones digits \\(3\\) and \\(9\\) instead of subtracting the years. The work took \\(2029 − 2023 = 6\\) years.",
        "misconceptionId": "G4-OPSWAP:d6-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-YEARS:d6-A",
        "description": "Chose \\(7\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted both \\(2023\\) and \\(2029\\) as whole years of work, so the count has one year too many.",
        "remediation": "The gap is \\(2029 − 2023 = 6\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:d6-C",
        "description": "Chose \\(5\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted only the years between, \\(2024\\) to \\(2028\\), and left out the last year of work.",
        "remediation": "Subtracting gives \\(2029 − 2023 = 6\\) years."
      },
      {
        "misconceptionId": "G4-OPSWAP:d6-D",
        "description": "Chose \\(12\\) years",
        "rootCause": "Wrong Operation Substituted — Added the ones digits \\(3\\) and \\(9\\) instead of subtracting the years.",
        "remediation": "The work took \\(2029 − 2023 = 6\\) years."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "Amma steams idli on the kitchen stove. Which is the most sensible time for one batch of idli to steam?",
    "options": [
      {
        "text": "\\(15\\) minutes",
        "correct": true,
        "feedback": "Correct. Idli steams for a few minutes, so \\(15\\) minutes is the sensible time."
      },
      {
        "text": "\\(15\\) hours",
        "correct": false,
        "feedback": "Chose \\(15\\) hours. Picked the unit for a long journey or a night's sleep. Idli would be burnt long before that.",
        "misconceptionId": "G4-TIME:d7-B"
      },
      {
        "text": "\\(15\\) days",
        "correct": false,
        "feedback": "Chose \\(15\\) days. Picked the unit used for a holiday. Nobody steams idli for days.",
        "misconceptionId": "G4-CALENDAR:d7-C"
      },
      {
        "text": "\\(15\\) seconds",
        "correct": false,
        "feedback": "Chose \\(15\\) seconds. Picked the unit for something over in a blink, such as a clap. A batch of idli needs far longer than that.",
        "misconceptionId": "G4-OTHER:d7-D"
      }
    ],
    "backward": "Choosing units of time, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d7-B",
        "description": "Chose \\(15\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Picked the unit for a long journey or a night's sleep.",
        "remediation": "Idli would be burnt long before that."
      },
      {
        "misconceptionId": "G4-CALENDAR:d7-C",
        "description": "Chose \\(15\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Picked the unit used for a holiday.",
        "remediation": "Nobody steams idli for days."
      },
      {
        "misconceptionId": "G4-OTHER:d7-D",
        "description": "Chose \\(15\\) seconds",
        "rootCause": "Not Yet Grouped (Grade 4) — Picked the unit for something over in a blink, such as a clap.",
        "remediation": "A batch of idli needs far longer than that."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "The cinema lists the start times of three films today: Film A at \\(10{:}41\\); Film B at \\(09{:}56\\); Film C at \\(10{:}06\\). At what time does the first film of the day start?",
    "options": [
      {
        "text": "\\(10{:}06\\)",
        "correct": false,
        "feedback": "Chose \\(10{:}06\\). Compared only the minutes and chose the smallest, \\(06\\), without looking at the hours. Hour \\(09\\) is earlier than hour \\(10\\), so Film B at \\(09{:}56\\) starts first.",
        "misconceptionId": "G4-TIME:d8-A"
      },
      {
        "text": "\\(09{:}06\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}06\\). Joined the hour \\(09\\) of Film B with the minutes \\(06\\) of Film C. That time is not on the list; the first film starts at \\(09{:}56\\).",
        "misconceptionId": "G4-TIME:d8-B"
      },
      {
        "text": "\\(09{:}56\\)",
        "correct": true,
        "feedback": "Correct. The hours are \\(10\\), \\(09\\) and \\(10\\), so \\(09\\) is the earliest hour and only Film B has it, at \\(09{:}56\\)."
      },
      {
        "text": "\\(10{:}56\\)",
        "correct": false,
        "feedback": "Chose \\(10{:}56\\). Joined the hour \\(10\\) of Film C with the minutes \\(56\\) of Film B. That time is not on the list; the first film starts at \\(09{:}56\\).",
        "misconceptionId": "G4-TIME:d8-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d8-A",
        "description": "Chose \\(10{:}06\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared only the minutes and chose the smallest, \\(06\\), without looking at the hours.",
        "remediation": "Hour \\(09\\) is earlier than hour \\(10\\), so Film B at \\(09{:}56\\) starts first."
      },
      {
        "misconceptionId": "G4-TIME:d8-B",
        "description": "Chose \\(09{:}06\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(09\\) of Film B with the minutes \\(06\\) of Film C.",
        "remediation": "That time is not on the list; the first film starts at \\(09{:}56\\)."
      },
      {
        "misconceptionId": "G4-TIME:d8-D",
        "description": "Chose \\(10{:}56\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(10\\) of Film C with the minutes \\(56\\) of Film B.",
        "remediation": "That time is not on the list; the first film starts at \\(09{:}56\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A bus board shows two buses for Warangal, one at \\(09{:}40\\) and one at \\(10{:}05\\). Which bus time is earlier?",
    "options": [
      {
        "text": "\\(10{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(10{:}40\\). Wrote the later bus's hour, \\(10\\), with the earlier bus's minutes, \\(40\\), which makes a time that is on neither bus. The earlier bus is the one with the smaller hour, \\(09{:}40\\).",
        "misconceptionId": "G4-TIME:d9-A"
      },
      {
        "text": "\\(10{:}05\\)",
        "correct": false,
        "feedback": "Chose \\(10{:}05\\). Looked at the minutes first and picked the smaller minutes, \\(05\\) against \\(40\\), so the later hour won. The hours decide first: \\(09\\) comes before \\(10\\).",
        "misconceptionId": "G4-TIME:d9-B"
      },
      {
        "text": "\\(09{:}40\\)",
        "correct": true,
        "feedback": "Correct. Compare the hours first: \\(09\\) is less than \\(10\\), so the bus at \\(09{:}40\\) is earlier whatever the minutes are."
      },
      {
        "text": "\\(09{:}05\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}05\\). Wrote the earlier bus's hour, \\(09\\), with the later bus's minutes, \\(05\\), which makes a time that is on neither bus. The earlier bus is \\(09{:}40\\) as it is printed.",
        "misconceptionId": "G4-TIME:d9-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d9-A",
        "description": "Chose \\(10{:}40\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the later bus's hour, \\(10\\), with the earlier bus's minutes, \\(40\\), which makes a time that is on neither bus.",
        "remediation": "The earlier bus is the one with the smaller hour, \\(09{:}40\\)."
      },
      {
        "misconceptionId": "G4-TIME:d9-B",
        "description": "Chose \\(10{:}05\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Looked at the minutes first and picked the smaller minutes, \\(05\\) against \\(40\\), so the later hour won.",
        "remediation": "The hours decide first: \\(09\\) comes before \\(10\\)."
      },
      {
        "misconceptionId": "G4-TIME:d9-D",
        "description": "Chose \\(09{:}05\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the earlier bus's hour, \\(09\\), with the later bus's minutes, \\(05\\), which makes a time that is on neither bus.",
        "remediation": "The earlier bus is \\(09{:}40\\) as it is printed."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Meera's school library holds a Reading Month in February \\(2028\\). How many days are in February \\(2028\\)?",
    "options": [
      {
        "text": "\\(28\\) days",
        "correct": false,
        "feedback": "Chose \\(28\\) days. Used the usual length of February and forgot that \\(2028\\) is a leap year. Leap years come once in four years, so February \\(2028\\) has \\(29\\) days.",
        "misconceptionId": "G4-CALENDAR:d10-A"
      },
      {
        "text": "\\(31\\) days",
        "correct": false,
        "feedback": "Chose \\(31\\) days. Used the \\(31\\) days of January, the month before. February never has more than \\(29\\) days, even in a leap year.",
        "misconceptionId": "G4-CALENDAR:d10-B"
      },
      {
        "text": "\\(30\\) days",
        "correct": false,
        "feedback": "Chose \\(30\\) days. Took \\(30\\) days, the length of the shorter months, for February. February is shorter than every other month: \\(28\\) days, or \\(29\\) in a leap year.",
        "misconceptionId": "G4-CALENDAR:d10-C"
      },
      {
        "text": "\\(29\\) days",
        "correct": true,
        "feedback": "Correct. A leap year comes once in four years, and \\(2024 + 4 = 2028\\), so \\(2028\\) is a leap year and February has \\(29\\) days."
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d10-A",
        "description": "Chose \\(28\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Used the usual length of February and forgot that \\(2028\\) is a leap year.",
        "remediation": "Leap years come once in four years, so February \\(2028\\) has \\(29\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:d10-B",
        "description": "Chose \\(31\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Used the \\(31\\) days of January, the month before.",
        "remediation": "February never has more than \\(29\\) days, even in a leap year."
      },
      {
        "misconceptionId": "G4-CALENDAR:d10-C",
        "description": "Chose \\(30\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took \\(30\\) days, the length of the shorter months, for February.",
        "remediation": "February is shorter than every other month: \\(28\\) days, or \\(29\\) in a leap year."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A school exam starts at \\(09{:}00\\) and ends at \\(12{:}00\\). How long does the exam last?",
    "options": [
      {
        "text": "\\(4\\) hours",
        "correct": false,
        "feedback": "Chose \\(4\\) hours. Counted \\(9\\), \\(10\\), \\(11\\) and \\(12\\) as four hours, which counts both the start and the end. The hours are the steps between them, so \\(12 − 9 = 3\\) hours.",
        "misconceptionId": "G4-TIME:d11-A"
      },
      {
        "text": "\\(3\\) hours",
        "correct": true,
        "feedback": "Correct. Count on from \\(09{:}00\\) to \\(12{:}00\\): \\(10{:}00\\), \\(11{:}00\\), \\(12{:}00\\) makes \\(3\\) hours, and \\(12 − 9 = 3\\)."
      },
      {
        "text": "\\(2\\) hours",
        "correct": false,
        "feedback": "Chose \\(2\\) hours. Counted only the hours \\(10\\) and \\(11\\) between the two times and left out the last step. The exam goes on to \\(12{:}00\\), so \\(12 − 9 = 3\\) hours.",
        "misconceptionId": "G4-TIME:d11-C"
      },
      {
        "text": "\\(21\\) hours",
        "correct": false,
        "feedback": "Chose \\(21\\) hours. Added \\(9\\) and \\(12\\) instead of finding the difference. A length of time is the difference, so \\(12 − 9 = 3\\) hours.",
        "misconceptionId": "G4-WRONGOP:d11-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d11-A",
        "description": "Chose \\(4\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(9\\), \\(10\\), \\(11\\) and \\(12\\) as four hours, which counts both the start and the end.",
        "remediation": "The hours are the steps between them, so \\(12 − 9 = 3\\) hours."
      },
      {
        "misconceptionId": "G4-TIME:d11-C",
        "description": "Chose \\(2\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted only the hours \\(10\\) and \\(11\\) between the two times and left out the last step.",
        "remediation": "The exam goes on to \\(12{:}00\\), so \\(12 − 9 = 3\\) hours."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-D",
        "description": "Chose \\(21\\) hours",
        "rootCause": "Wrong Operation Substituted — Added \\(9\\) and \\(12\\) instead of finding the difference.",
        "remediation": "A length of time is the difference, so \\(12 − 9 = 3\\) hours."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Nikhil joined the library on \\(18\\) January, and his yearly fee is due on \\(18\\) December of the same year. How many months is it from \\(18\\) January to \\(18\\) December?",
    "options": [
      {
        "text": "\\(11\\) months",
        "correct": true,
        "feedback": "Correct. December is month \\(12\\) and January is month \\(1\\), so \\(12 − 1 = 11\\) months."
      },
      {
        "text": "\\(12\\) months",
        "correct": false,
        "feedback": "Chose \\(12\\) months. Counted the names January, February and on up to December, including January, which gives a whole year. The start month is not a step, so it is \\(11\\) months.",
        "misconceptionId": "G4-CALENDAR:d12-B"
      },
      {
        "text": "\\(10\\) months",
        "correct": false,
        "feedback": "Chose \\(10\\) months. Counted only the months between, February to November, and left out the step into December. The fee month is the last step, so it is \\(11\\) months.",
        "misconceptionId": "G4-CALENDAR:d12-C"
      },
      {
        "text": "\\(13\\) months",
        "correct": false,
        "feedback": "Chose \\(13\\) months. Added the month numbers \\(1\\) and \\(12\\) instead of subtracting them. The gap is \\(12 − 1 = 11\\) months.",
        "misconceptionId": "G4-OPSWAP:d12-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d12-B",
        "description": "Chose \\(12\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted the names January, February and on up to December, including January, which gives a whole year.",
        "remediation": "The start month is not a step, so it is \\(11\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:d12-C",
        "description": "Chose \\(10\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted only the months between, February to November, and left out the step into December.",
        "remediation": "The fee month is the last step, so it is \\(11\\) months."
      },
      {
        "misconceptionId": "G4-OPSWAP:d12-D",
        "description": "Chose \\(13\\) months",
        "rootCause": "Wrong Operation Substituted — Added the month numbers \\(1\\) and \\(12\\) instead of subtracting them.",
        "remediation": "The gap is \\(12 − 1 = 11\\) months."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The clock shown is the cricket practice clock and it shows an afternoon time. What time does it show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"159.66\" y2=\"114.78\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"55.00\" y2=\"120.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(9{:}10\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}10\\) p.m. Swapped the hands, so the minute hand's \\(9\\) became the hour and the hour hand's \\(2\\) became \\(2 × 5 = 10\\) minutes. The hour hand gives the hour, \\(2\\), and the minute hand gives \\(9 × 5 = 45\\) minutes.",
        "misconceptionId": "G4-CLOCKREAD:d13-A"
      },
      {
        "text": "\\(2{:}54\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(2{:}54\\) p.m. Multiplied the numeral by \\(6\\), so \\(9 × 6 = 54\\). Each numeral is \\(5\\) minutes, so \\(9 × 5 = 45\\).",
        "misconceptionId": "G4-24HOUR:d13-B"
      },
      {
        "text": "\\(2{:}15\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(2{:}15\\) p.m. Took the hand on \\(9\\) for quarter past, which is the hand on \\(3\\). The hand on \\(9\\) is \\(9 × 5 = 45\\) minutes, which is quarter to the next hour.",
        "misconceptionId": "G4-CLOCKREAD:d13-C"
      },
      {
        "text": "\\(2{:}45\\) p.m.",
        "correct": true,
        "feedback": "Correct. The hour hand is past \\(2\\), so the hour is \\(2\\), and the minute hand on \\(9\\) is \\(9 × 5 = 45\\) minutes, so \\(2{:}45\\) p.m."
      }
    ],
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:d13-A",
        "description": "Chose \\(9{:}10\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Swapped the hands, so the minute hand's \\(9\\) became the hour and the hour hand's \\(2\\) became \\(2 × 5 = 10\\) minutes.",
        "remediation": "The hour hand gives the hour, \\(2\\), and the minute hand gives \\(9 × 5 = 45\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:d13-B",
        "description": "Chose \\(2{:}54\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Multiplied the numeral by \\(6\\), so \\(9 × 6 = 54\\).",
        "remediation": "Each numeral is \\(5\\) minutes, so \\(9 × 5 = 45\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d13-C",
        "description": "Chose \\(2{:}15\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Took the hand on \\(9\\) for quarter past, which is the hand on \\(3\\).",
        "remediation": "The hand on \\(9\\) is \\(9 × 5 = 45\\) minutes, which is quarter to the next hour."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Train \\(18\\) leaves Vijayawada from Platform \\(4\\) at \\(13{:}24\\) and reaches Hyderabad at \\(19{:}36\\); Train \\(20\\) leaves from Platform \\(6\\) at \\(14{:}09\\) and reaches at \\(18{:}51\\). Which of the two arrival times is the earlier one?",
    "options": [
      {
        "text": "\\(19{:}36\\)",
        "correct": false,
        "feedback": "Chose \\(19{:}36\\). Picked the arrival of Train \\(18\\) because it left first, without comparing the two arrival times. The arrivals are \\(19{:}36\\) and \\(18{:}51\\), and \\(18\\) is the earlier hour.",
        "misconceptionId": "G4-TIME:d14-A"
      },
      {
        "text": "\\(18{:}51\\)",
        "correct": true,
        "feedback": "Correct. The arrival times are \\(19{:}36\\) and \\(18{:}51\\), and hour \\(18\\) is earlier than hour \\(19\\), so \\(18{:}51\\)."
      },
      {
        "text": "\\(18{:}36\\)",
        "correct": false,
        "feedback": "Chose \\(18{:}36\\). Joined the hour \\(18\\) of Train \\(20\\) with the minutes \\(36\\) of Train \\(18\\). The whole time must come from one line, and Train \\(20\\) arrives at \\(18{:}51\\).",
        "misconceptionId": "G4-TIME:d14-C"
      },
      {
        "text": "\\(18{:}15\\)",
        "correct": false,
        "feedback": "Chose \\(18{:}15\\). Wrote the two digits of the minutes the wrong way round, \\(51\\) as \\(15\\). The Train \\(20\\) line says \\(51\\) minutes, so the earlier arrival is \\(18{:}51\\).",
        "misconceptionId": "G4-TIME:d14-D"
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d14-A",
        "description": "Chose \\(19{:}36\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Picked the arrival of Train \\(18\\) because it left first, without comparing the two arrival times.",
        "remediation": "The arrivals are \\(19{:}36\\) and \\(18{:}51\\), and \\(18\\) is the earlier hour."
      },
      {
        "misconceptionId": "G4-TIME:d14-C",
        "description": "Chose \\(18{:}36\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(18\\) of Train \\(20\\) with the minutes \\(36\\) of Train \\(18\\).",
        "remediation": "The whole time must come from one line, and Train \\(20\\) arrives at \\(18{:}51\\)."
      },
      {
        "misconceptionId": "G4-TIME:d14-D",
        "description": "Chose \\(18{:}15\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the two digits of the minutes the wrong way round, \\(51\\) as \\(15\\).",
        "remediation": "The Train \\(20\\) line says \\(51\\) minutes, so the earlier arrival is \\(18{:}51\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "The clock shown tells when the last flight lands, late at night before midnight. Write this time on the \\(24\\)-hour clock.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"113.05\" y2=\"80.61\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"63.71\" y2=\"152.50\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(23{:}40\\)",
        "correct": true,
        "feedback": "Correct. The clock shows \\(11{:}40\\) late at night, so \\(12\\) is added to the hour: \\(11 + 12\\) gives \\(23\\), and the minutes stay \\(40\\), so the time is \\(23{:}40\\)."
      },
      {
        "text": "\\(21{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(21{:}40\\). Added \\(10\\) to the hour instead of \\(12\\), because \\(11 + 10\\) gives \\(21\\). The night rule adds \\(12\\), and \\(11 + 12\\) gives \\(23\\).",
        "misconceptionId": "G4-24HOUR:d15-B"
      },
      {
        "text": "\\(22{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(22{:}40\\). Added the hour to itself, so \\(11 + 11\\) gave \\(22\\), instead of adding \\(12\\). The night rule adds \\(12\\), and \\(11 + 12\\) gives \\(23\\).",
        "misconceptionId": "G4-OPSWAP:d15-C"
      },
      {
        "text": "\\(11{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(11{:}40\\). Copied the hour from the clock without adding the \\(12\\) hours that a night time needs, so it reads as a morning time. The hour needs \\(11 + 12\\), which gives \\(23\\).",
        "misconceptionId": "G4-TIME:d15-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d15-B",
        "description": "Chose \\(21{:}40\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added \\(10\\) to the hour instead of \\(12\\), because \\(11 + 10\\) gives \\(21\\).",
        "remediation": "The night rule adds \\(12\\), and \\(11 + 12\\) gives \\(23\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d15-C",
        "description": "Chose \\(22{:}40\\)",
        "rootCause": "Wrong Operation Substituted — Added the hour to itself, so \\(11 + 11\\) gave \\(22\\), instead of adding \\(12\\).",
        "remediation": "The night rule adds \\(12\\), and \\(11 + 12\\) gives \\(23\\)."
      },
      {
        "misconceptionId": "G4-TIME:d15-D",
        "description": "Chose \\(11{:}40\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Copied the hour from the clock without adding the \\(12\\) hours that a night time needs, so it reads as a morning time.",
        "remediation": "The hour needs \\(11 + 12\\), which gives \\(23\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The library's Holi story week is in March \\(2027\\). Its book sale is in the month after. In which month and year is the book sale?",
    "options": [
      {
        "text": "May \\(2027\\)",
        "correct": false,
        "feedback": "Chose May \\(2027\\). Counted on two months from March instead of one. The month straight after March is April, and May comes after that.",
        "misconceptionId": "G4-CALENDAR:d16-A"
      },
      {
        "text": "February \\(2027\\)",
        "correct": false,
        "feedback": "Chose February \\(2027\\). Counted back one month instead of forward. February comes before March, but the book sale is in the month after.",
        "misconceptionId": "G4-CALENDAR:d16-B"
      },
      {
        "text": "April \\(2027\\)",
        "correct": true,
        "feedback": "Correct. The months run January, February, March, April, so the month after March is April, in the same year, \\(2027\\)."
      },
      {
        "text": "March \\(2027\\)",
        "correct": false,
        "feedback": "Chose March \\(2027\\). Gave the month of the story week instead of the month after it. The sale is one month later than March.",
        "misconceptionId": "G4-CALENDAR:d16-D"
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d16-A",
        "description": "Chose May \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted on two months from March instead of one.",
        "remediation": "The month straight after March is April, and May comes after that."
      },
      {
        "misconceptionId": "G4-CALENDAR:d16-B",
        "description": "Chose February \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted back one month instead of forward.",
        "remediation": "February comes before March, but the book sale is in the month after."
      },
      {
        "misconceptionId": "G4-CALENDAR:d16-D",
        "description": "Chose March \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Gave the month of the story week instead of the month after it.",
        "remediation": "The sale is one month later than March."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A cricket match starts in the morning at the time clock A shows and ends in the afternoon at the time clock B shows, as the clocks shown tell. How long does the match last?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 270\" width=\"500\" height=\"270\" role=\"img\" aria-label=\"Two analogue clock faces side by side, A on the left and B on the right, each with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time on clock A is to be read from the clock; the time on clock B is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two analogue clock faces side by side, A on the left and B on the right, each with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time on clock A is to be read from the clock; the time on clock B is to be read from the clock</title>\n<rect width=\"500\" height=\"270\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"A\">\n<circle class=\"face\" cx=\"120.00\" cy=\"150.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"94.00\" x2=\"120.00\" y2=\"82.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"88.34\" x2=\"127.11\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"89.35\" x2=\"134.14\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"91.03\" x2=\"141.01\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"93.36\" x2=\"147.66\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"101.50\" x2=\"154.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"99.84\" x2=\"159.97\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"103.93\" x2=\"165.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"108.51\" x2=\"170.53\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"113.56\" x2=\"175.01\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"122.00\" x2=\"178.89\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"124.78\" x2=\"182.12\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"130.84\" x2=\"184.67\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"137.11\" x2=\"186.51\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"143.52\" x2=\"187.63\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"150.00\" x2=\"188.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"156.48\" x2=\"187.63\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"162.89\" x2=\"186.51\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"169.16\" x2=\"184.67\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"175.22\" x2=\"182.12\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"178.00\" x2=\"178.89\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"186.44\" x2=\"175.01\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"191.49\" x2=\"170.53\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"196.07\" x2=\"165.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"200.16\" x2=\"159.97\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"198.50\" x2=\"154.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"206.64\" x2=\"147.66\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"208.97\" x2=\"141.01\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"210.65\" x2=\"134.14\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"211.66\" x2=\"127.11\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"206.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"211.66\" x2=\"112.89\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"210.65\" x2=\"105.86\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"208.97\" x2=\"98.99\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"206.64\" x2=\"92.34\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"198.50\" x2=\"86.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"200.16\" x2=\"80.03\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"196.07\" x2=\"74.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"191.49\" x2=\"69.47\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"186.44\" x2=\"64.99\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"178.00\" x2=\"61.11\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"175.22\" x2=\"57.88\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"169.16\" x2=\"55.33\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"162.89\" x2=\"53.49\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"156.48\" x2=\"52.37\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"150.00\" x2=\"52.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"143.52\" x2=\"52.37\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"137.11\" x2=\"53.49\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"130.84\" x2=\"55.33\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"124.78\" x2=\"57.88\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"122.00\" x2=\"61.11\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"113.56\" x2=\"64.99\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"108.51\" x2=\"69.47\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"103.93\" x2=\"74.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"99.84\" x2=\"80.03\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"101.50\" x2=\"86.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"93.36\" x2=\"92.34\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"91.03\" x2=\"98.99\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"89.35\" x2=\"105.86\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"88.34\" x2=\"112.89\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"239.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"71.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"150.00\" x2=\"85.36\" y2=\"130.00\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"150.00\" x2=\"120.00\" y2=\"85.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"150.00\" r=\"5\" fill=\"#1d2a3a\"/>\n<text class=\"label\" x=\"120.00\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">A</text>\n</g>\n<g class=\"clock\" data-clock=\"B\">\n<circle class=\"face\" cx=\"380.00\" cy=\"150.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"380.00\" y1=\"94.00\" x2=\"380.00\" y2=\"82.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"386.48\" y1=\"88.34\" x2=\"387.11\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"392.89\" y1=\"89.35\" x2=\"394.14\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"399.16\" y1=\"91.03\" x2=\"401.01\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"405.22\" y1=\"93.36\" x2=\"407.66\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"408.00\" y1=\"101.50\" x2=\"414.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"416.44\" y1=\"99.84\" x2=\"419.97\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"421.49\" y1=\"103.93\" x2=\"425.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"426.07\" y1=\"108.51\" x2=\"430.53\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"430.16\" y1=\"113.56\" x2=\"435.01\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"428.50\" y1=\"122.00\" x2=\"438.89\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"436.64\" y1=\"124.78\" x2=\"442.12\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"438.97\" y1=\"130.84\" x2=\"444.67\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"440.65\" y1=\"137.11\" x2=\"446.51\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"441.66\" y1=\"143.52\" x2=\"447.63\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"436.00\" y1=\"150.00\" x2=\"448.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"441.66\" y1=\"156.48\" x2=\"447.63\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"440.65\" y1=\"162.89\" x2=\"446.51\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"438.97\" y1=\"169.16\" x2=\"444.67\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"436.64\" y1=\"175.22\" x2=\"442.12\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"428.50\" y1=\"178.00\" x2=\"438.89\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"430.16\" y1=\"186.44\" x2=\"435.01\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"426.07\" y1=\"191.49\" x2=\"430.53\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"421.49\" y1=\"196.07\" x2=\"425.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"416.44\" y1=\"200.16\" x2=\"419.97\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"408.00\" y1=\"198.50\" x2=\"414.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"405.22\" y1=\"206.64\" x2=\"407.66\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"399.16\" y1=\"208.97\" x2=\"401.01\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"392.89\" y1=\"210.65\" x2=\"394.14\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"386.48\" y1=\"211.66\" x2=\"387.11\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"380.00\" y1=\"206.00\" x2=\"380.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"373.52\" y1=\"211.66\" x2=\"372.89\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"367.11\" y1=\"210.65\" x2=\"365.86\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"360.84\" y1=\"208.97\" x2=\"358.99\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"354.78\" y1=\"206.64\" x2=\"352.34\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"352.00\" y1=\"198.50\" x2=\"346.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"343.56\" y1=\"200.16\" x2=\"340.03\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"338.51\" y1=\"196.07\" x2=\"334.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"333.93\" y1=\"191.49\" x2=\"329.47\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"329.84\" y1=\"186.44\" x2=\"324.99\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"331.50\" y1=\"178.00\" x2=\"321.11\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"323.36\" y1=\"175.22\" x2=\"317.88\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"321.03\" y1=\"169.16\" x2=\"315.33\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"319.35\" y1=\"162.89\" x2=\"313.49\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"318.34\" y1=\"156.48\" x2=\"312.37\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"324.00\" y1=\"150.00\" x2=\"312.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"318.34\" y1=\"143.52\" x2=\"312.37\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"319.35\" y1=\"137.11\" x2=\"313.49\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"321.03\" y1=\"130.84\" x2=\"315.33\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"323.36\" y1=\"124.78\" x2=\"317.88\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"331.50\" y1=\"122.00\" x2=\"321.11\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"329.84\" y1=\"113.56\" x2=\"324.99\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"333.93\" y1=\"108.51\" x2=\"329.47\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"338.51\" y1=\"103.93\" x2=\"334.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"343.56\" y1=\"99.84\" x2=\"340.03\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"352.00\" y1=\"101.50\" x2=\"346.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"354.78\" y1=\"93.36\" x2=\"352.34\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"360.84\" y1=\"91.03\" x2=\"358.99\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"367.11\" y1=\"89.35\" x2=\"365.86\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"373.52\" y1=\"88.34\" x2=\"372.89\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"422.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"452.75\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"464.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"452.75\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"422.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"380.00\" y=\"239.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"338.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"307.25\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"296.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"307.25\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"338.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"380.00\" y=\"71.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"380.00\" y1=\"150.00\" x2=\"420.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"380.00\" y1=\"150.00\" x2=\"380.00\" y2=\"85.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"380.00\" cy=\"150.00\" r=\"5\" fill=\"#1d2a3a\"/>\n<text class=\"label\" x=\"380.00\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) hours",
        "correct": false,
        "feedback": "Chose \\(4\\) hours. Counted \\(11\\), \\(12\\), \\(1\\) and \\(2\\) and left out the end hour. The match runs on to \\(3{:}00\\) p.m., so it lasts \\(5\\) hours.",
        "misconceptionId": "G4-TIME:d17-A"
      },
      {
        "text": "\\(7\\) hours",
        "correct": false,
        "feedback": "Chose \\(7\\) hours. Took \\(3\\) away from \\(10\\) as if both times were in the morning. Afternoon \\(3{:}00\\) p.m. is \\(15{:}00\\), and \\(15 − 10 = 5\\) hours.",
        "misconceptionId": "G4-WRONGOP:d17-B"
      },
      {
        "text": "\\(13\\) hours",
        "correct": false,
        "feedback": "Chose \\(13\\) hours. Added \\(10\\) and \\(3\\) instead of finding the gap between them. Count on from \\(10{:}00\\) a.m. to noon, \\(2\\) hours, then to \\(3{:}00\\) p.m., \\(3\\) more, which is \\(5\\) hours.",
        "misconceptionId": "G4-WRONGOP:d17-C"
      },
      {
        "text": "\\(5\\) hours",
        "correct": true,
        "feedback": "Correct. From \\(10{:}00\\) a.m. to noon is \\(2\\) hours and noon to \\(3{:}00\\) p.m. is \\(3\\) hours, so \\(2 + 3 = 5\\) hours."
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d17-A",
        "description": "Chose \\(4\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(11\\), \\(12\\), \\(1\\) and \\(2\\) and left out the end hour.",
        "remediation": "The match runs on to \\(3{:}00\\) p.m., so it lasts \\(5\\) hours."
      },
      {
        "misconceptionId": "G4-WRONGOP:d17-B",
        "description": "Chose \\(7\\) hours",
        "rootCause": "Wrong Operation Substituted — Took \\(3\\) away from \\(10\\) as if both times were in the morning.",
        "remediation": "Afternoon \\(3{:}00\\) p.m. is \\(15{:}00\\), and \\(15 − 10 = 5\\) hours."
      },
      {
        "misconceptionId": "G4-WRONGOP:d17-C",
        "description": "Chose \\(13\\) hours",
        "rootCause": "Wrong Operation Substituted — Added \\(10\\) and \\(3\\) instead of finding the gap between them.",
        "remediation": "Count on from \\(10{:}00\\) a.m. to noon, \\(2\\) hours, then to \\(3{:}00\\) p.m., \\(3\\) more, which is \\(5\\) hours."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "A mango tree was planted in the school garden in \\(2025\\) and gave its first fruit in \\(2032\\). How many years after planting did it give fruit?",
    "options": [
      {
        "text": "\\(8\\) years",
        "correct": false,
        "feedback": "Chose \\(8\\) years. Counted the planting year \\(2025\\) and the fruit year \\(2032\\) as two extra whole years, so the answer is one too big. \\(2032 − 2025 = 7\\) years.",
        "misconceptionId": "G4-YEARS:d18-A"
      },
      {
        "text": "\\(6\\) years",
        "correct": false,
        "feedback": "Chose \\(6\\) years. Counted the years between, \\(2026\\) to \\(2031\\), and forgot the year in which the fruit came. \\(2032 − 2025 = 7\\) years.",
        "misconceptionId": "G4-YEARS:d18-B"
      },
      {
        "text": "\\(7\\) years",
        "correct": true,
        "feedback": "Correct. Subtract the planting year from the fruit year: \\(2032 − 2025 = 7\\) years."
      },
      {
        "text": "\\(3\\) years",
        "correct": false,
        "feedback": "Chose \\(3\\) years. Subtracted only the ones digits, \\(5\\) from \\(2\\) the smaller way round, and ignored the tens digits. \\(2032 − 2025 = 7\\) years.",
        "misconceptionId": "G4-INCOMPLETE:d18-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-YEARS:d18-A",
        "description": "Chose \\(8\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted the planting year \\(2025\\) and the fruit year \\(2032\\) as two extra whole years, so the answer is one too big.",
        "remediation": "\\(2032 − 2025 = 7\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:d18-B",
        "description": "Chose \\(6\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted the years between, \\(2026\\) to \\(2031\\), and forgot the year in which the fruit came.",
        "remediation": "\\(2032 − 2025 = 7\\) years."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d18-D",
        "description": "Chose \\(3\\) years",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the ones digits, \\(5\\) from \\(2\\) the smaller way round, and ignored the tens digits.",
        "remediation": "\\(2032 − 2025 = 7\\) years."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The last school bell of the day rings when lessons end. Which time is the most likely?",
    "options": [
      {
        "text": "\\(3{:}30\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}30\\) a.m. Wrote a.m. after an afternoon time. \\(3{:}30\\) a.m. is in the middle of the night, when school is closed.",
        "misconceptionId": "G4-24HOUR:d19-A"
      },
      {
        "text": "\\(3{:}30\\) p.m.",
        "correct": true,
        "feedback": "Correct. Lessons end in the afternoon, and an afternoon time takes p.m., so \\(3{:}30\\) p.m."
      },
      {
        "text": "\\(8{:}30\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}30\\) a.m. Picked the time the bell rings at the start of the day. This item asks about the bell that ends the day.",
        "misconceptionId": "G4-CALENDAR:d19-C"
      },
      {
        "text": "\\(9{:}30\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}30\\) p.m. Read the end of the day as bedtime instead of the end of lessons. Lessons end in the afternoon.",
        "misconceptionId": "G4-CALENDAR:d19-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d19-A",
        "description": "Chose \\(3{:}30\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Wrote a.m. after an afternoon time.",
        "remediation": "\\(3{:}30\\) a.m. is in the middle of the night, when school is closed."
      },
      {
        "misconceptionId": "G4-CALENDAR:d19-C",
        "description": "Chose \\(8{:}30\\) a.m.",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Picked the time the bell rings at the start of the day.",
        "remediation": "This item asks about the bell that ends the day."
      },
      {
        "misconceptionId": "G4-CALENDAR:d19-D",
        "description": "Chose \\(9{:}30\\) p.m.",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Read the end of the day as bedtime instead of the end of lessons.",
        "remediation": "Lessons end in the afternoon."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Four buses reach Adilabad bus stand today: Bus \\(3\\) at \\(11{:}46\\); Bus \\(5\\) at \\(12{:}09\\); Bus \\(6\\) at \\(11{:}59\\); Bus \\(9\\) at \\(12{:}31\\). At what time does the last of these buses reach?",
    "options": [
      {
        "text": "\\(12{:}31\\)",
        "correct": true,
        "feedback": "Correct. Hour \\(12\\) is the latest hour, on Bus \\(5\\) and Bus \\(9\\), and \\(31\\) minutes is later than \\(09\\) minutes, so \\(12{:}31\\)."
      },
      {
        "text": "\\(11{:}59\\)",
        "correct": false,
        "feedback": "Chose \\(11{:}59\\). Compared only the minutes and chose the largest, \\(59\\), without looking at the hours. The latest hour is \\(12\\), and of the \\(12\\) times \\(31\\) is later than \\(09\\), so \\(12{:}31\\).",
        "misconceptionId": "G4-TIME:d20-B"
      },
      {
        "text": "\\(12{:}13\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}13\\). Wrote the two digits of the minutes the wrong way round, \\(31\\) as \\(13\\). The Bus \\(9\\) line says \\(31\\) minutes, so the time is \\(12{:}31\\).",
        "misconceptionId": "G4-TIME:d20-C"
      },
      {
        "text": "\\(11{:}31\\)",
        "correct": false,
        "feedback": "Chose \\(11{:}31\\). Joined the hour \\(11\\) of Bus \\(3\\), the first line, with the minutes \\(31\\) of Bus \\(9\\). The whole time must come from one line, and the last bus is \\(12{:}31\\).",
        "misconceptionId": "G4-TIME:d20-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d20-B",
        "description": "Chose \\(11{:}59\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared only the minutes and chose the largest, \\(59\\), without looking at the hours.",
        "remediation": "The latest hour is \\(12\\), and of the \\(12\\) times \\(31\\) is later than \\(09\\), so \\(12{:}31\\)."
      },
      {
        "misconceptionId": "G4-TIME:d20-C",
        "description": "Chose \\(12{:}13\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the two digits of the minutes the wrong way round, \\(31\\) as \\(13\\).",
        "remediation": "The Bus \\(9\\) line says \\(31\\) minutes, so the time is \\(12{:}31\\)."
      },
      {
        "misconceptionId": "G4-TIME:d20-D",
        "description": "Chose \\(11{:}31\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(11\\) of Bus \\(3\\), the first line, with the minutes \\(31\\) of Bus \\(9\\).",
        "remediation": "The whole time must come from one line, and the last bus is \\(12{:}31\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A railway notice says the night mail leaves at midnight. Write this time on the \\(24\\)-hour clock.",
    "options": [
      {
        "text": "\\(23{:}59\\)",
        "correct": false,
        "feedback": "Chose \\(23{:}59\\). Counted back one minute from the start of the next day, as if midnight were the last minute of the day. Midnight is the moment the new day begins, written \\(00{:}00\\).",
        "misconceptionId": "G4-24HOUR:d21-A"
      },
      {
        "text": "\\(12{:}00\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}00\\). Took the \\(12\\) at the top of a clock face as the hour for midnight, so noon and midnight got mixed up. The time \\(12{:}00\\) is noon, and midnight is \\(00{:}00\\).",
        "misconceptionId": "G4-24HOUR:d21-B"
      },
      {
        "text": "\\(00{:}00\\)",
        "correct": true,
        "feedback": "Correct. Midnight is the start of a new day, when the hour is \\(00\\) and the minutes are \\(00\\), so the time is \\(00{:}00\\)."
      },
      {
        "text": "\\(00{:}12\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}12\\). Put the \\(12\\) of twelve o'clock into the minutes and left \\(00\\) as the hour. Midnight has no minutes past the hour, so both parts are \\(00\\).",
        "misconceptionId": "G4-CLOCKREAD:d21-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d21-A",
        "description": "Chose \\(23{:}59\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted back one minute from the start of the next day, as if midnight were the last minute of the day.",
        "remediation": "Midnight is the moment the new day begins, written \\(00{:}00\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d21-B",
        "description": "Chose \\(12{:}00\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took the \\(12\\) at the top of a clock face as the hour for midnight, so noon and midnight got mixed up.",
        "remediation": "The time \\(12{:}00\\) is noon, and midnight is \\(00{:}00\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d21-D",
        "description": "Chose \\(00{:}12\\)",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Put the \\(12\\) of twelve o'clock into the minutes and left \\(00\\) as the hour.",
        "remediation": "Midnight has no minutes past the hour, so both parts are \\(00\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The Pongal holiday begins on Thursday, \\(13\\) January \\(2028\\). School reopens \\(4\\) days later. On which day and date does school reopen?",
    "options": [
      {
        "text": "Sunday, \\(16\\) January \\(2028\\)",
        "correct": false,
        "feedback": "Chose Sunday, \\(16\\) January \\(2028\\). Counted Thursday itself as the first of the \\(4\\) days, so stopped one day early. The \\(4\\) days after Thursday are Friday, Saturday, Sunday and Monday.",
        "misconceptionId": "G4-CALENDAR:d22-A"
      },
      {
        "text": "Tuesday, \\(18\\) January \\(2028\\)",
        "correct": false,
        "feedback": "Chose Tuesday, \\(18\\) January \\(2028\\). Counted on \\(5\\) days, one more than asked. The fourth day after Thursday is Monday, and Tuesday is the fifth.",
        "misconceptionId": "G4-CALENDAR:d22-B"
      },
      {
        "text": "Sunday, \\(9\\) January \\(2028\\)",
        "correct": false,
        "feedback": "Chose Sunday, \\(9\\) January \\(2028\\). Counted back \\(4\\) days instead of forward. Going back from Thursday, \\(13\\) gives Sunday, \\(9\\), but school reopens after the holiday begins.",
        "misconceptionId": "G4-CALENDAR:d22-C"
      },
      {
        "text": "Monday, \\(17\\) January \\(2028\\)",
        "correct": true,
        "feedback": "Correct. Counting on \\(4\\) days from Thursday gives Friday, Saturday, Sunday, Monday, and the date goes \\(13 + 4 = 17\\)."
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d22-A",
        "description": "Chose Sunday, \\(16\\) January \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted Thursday itself as the first of the \\(4\\) days, so stopped one day early.",
        "remediation": "The \\(4\\) days after Thursday are Friday, Saturday, Sunday and Monday."
      },
      {
        "misconceptionId": "G4-CALENDAR:d22-B",
        "description": "Chose Tuesday, \\(18\\) January \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted on \\(5\\) days, one more than asked.",
        "remediation": "The fourth day after Thursday is Monday, and Tuesday is the fifth."
      },
      {
        "misconceptionId": "G4-CALENDAR:d22-C",
        "description": "Chose Sunday, \\(9\\) January \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted back \\(4\\) days instead of forward.",
        "remediation": "Going back from Thursday, \\(13\\) gives Sunday, \\(9\\), but school reopens after the holiday begins."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A cricket practice starts at \\(15{:}08\\) and lasts \\(2\\) hours. At what time does it end?",
    "options": [
      {
        "text": "\\(17{:}08\\)",
        "correct": true,
        "feedback": "Correct. Adding \\(2\\) hours moves \\(15\\) to \\(17\\) and the minutes stay as \\(08\\), so the practice ends at \\(17{:}08\\)."
      },
      {
        "text": "\\(13{:}08\\)",
        "correct": false,
        "feedback": "Chose \\(13{:}08\\). Took \\(2\\) hours away instead of adding them. The practice ends after it starts, so \\(15 + 2\\) gives \\(17{:}08\\).",
        "misconceptionId": "G4-OPSWAP:d23-B"
      },
      {
        "text": "\\(15{:}10\\)",
        "correct": false,
        "feedback": "Chose \\(15{:}10\\). Added the \\(2\\) to the minutes and left the hour alone. The \\(2\\) hours go on the hour part, so the end time is \\(17{:}08\\).",
        "misconceptionId": "G4-TIME:d23-C"
      },
      {
        "text": "\\(18{:}08\\)",
        "correct": false,
        "feedback": "Chose \\(18{:}08\\). Counted the start hour as the first hour and added \\(3\\) hours. Two hours later than \\(15{:}08\\) is \\(17{:}08\\).",
        "misconceptionId": "G4-TIME:d23-D"
      }
    ],
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d23-B",
        "description": "Chose \\(13{:}08\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(2\\) hours away instead of adding them.",
        "remediation": "The practice ends after it starts, so \\(15 + 2\\) gives \\(17{:}08\\)."
      },
      {
        "misconceptionId": "G4-TIME:d23-C",
        "description": "Chose \\(15{:}10\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the \\(2\\) to the minutes and left the hour alone.",
        "remediation": "The \\(2\\) hours go on the hour part, so the end time is \\(17{:}08\\)."
      },
      {
        "misconceptionId": "G4-TIME:d23-D",
        "description": "Chose \\(18{:}08\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted the start hour as the first hour and added \\(3\\) hours.",
        "remediation": "Two hours later than \\(15{:}08\\) is \\(17{:}08\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "The old school hall opened in \\(2028\\) and the new hall will open in \\(2037\\). How many years are there between the two openings?",
    "options": [
      {
        "text": "\\(10\\) years",
        "correct": false,
        "feedback": "Chose \\(10\\) years. Counted \\(2028\\) and \\(2037\\) both as years in the list, so the total is one more than the gap. \\(2037 − 2028 = 9\\) years.",
        "misconceptionId": "G4-YEARS:d24-A"
      },
      {
        "text": "\\(9\\) years",
        "correct": true,
        "feedback": "Correct. Count on from \\(2028\\) to \\(2030\\), which is \\(2\\) years, then from \\(2030\\) to \\(2037\\), which is \\(7\\) more, so \\(2 + 7 = 9\\) years."
      },
      {
        "text": "\\(8\\) years",
        "correct": false,
        "feedback": "Chose \\(8\\) years. Counted only the years strictly between, \\(2029\\) to \\(2036\\), and left out one year of the gap. \\(2037 − 2028 = 9\\) years.",
        "misconceptionId": "G4-YEARS:d24-C"
      },
      {
        "text": "\\(11\\) years",
        "correct": false,
        "feedback": "Chose \\(11\\) years. Subtracted each pair of digits the smaller from the larger, \\(8 − 7 = 1\\) in the ones place and \\(3 − 2 = 1\\) in the tens place, and joined them as \\(11\\). \\(2037 − 2028 = 9\\) years.",
        "misconceptionId": "G4-COMPARE:d24-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-YEARS:d24-A",
        "description": "Chose \\(10\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted \\(2028\\) and \\(2037\\) both as years in the list, so the total is one more than the gap.",
        "remediation": "\\(2037 − 2028 = 9\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:d24-C",
        "description": "Chose \\(8\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted only the years strictly between, \\(2029\\) to \\(2036\\), and left out one year of the gap.",
        "remediation": "\\(2037 − 2028 = 9\\) years."
      },
      {
        "misconceptionId": "G4-COMPARE:d24-D",
        "description": "Chose \\(11\\) years",
        "rootCause": "Values Not Actually Compared — Subtracted each pair of digits the smaller from the larger, \\(8 − 7 = 1\\) in the ones place and \\(3 − 2 = 1\\) in the tens place, and joined them as \\(11\\).",
        "remediation": "\\(2037 − 2028 = 9\\) years."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "It is tea time in the evening, and the clock shown is the kitchen clock, which has no numbers on it. Which digital clock shows the same time?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"36.00\" x2=\"120.00\" y2=\"22.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"27.51\" x2=\"130.24\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"29.03\" x2=\"140.38\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"31.55\" x2=\"150.28\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"35.04\" x2=\"159.86\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"47.25\" x2=\"169.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"44.76\" x2=\"177.60\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"50.89\" x2=\"185.57\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"57.77\" x2=\"192.83\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"65.34\" x2=\"199.28\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"78.00\" x2=\"204.87\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"82.17\" x2=\"209.53\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"91.26\" x2=\"213.20\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"100.66\" x2=\"215.86\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"110.28\" x2=\"217.46\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"204.00\" y1=\"120.00\" x2=\"218.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"129.72\" x2=\"217.46\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"139.34\" x2=\"215.86\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"148.74\" x2=\"213.20\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"157.83\" x2=\"209.53\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"162.00\" x2=\"204.87\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"174.66\" x2=\"199.28\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"182.23\" x2=\"192.83\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"189.11\" x2=\"185.57\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"195.24\" x2=\"177.60\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"192.75\" x2=\"169.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"204.96\" x2=\"159.86\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"208.45\" x2=\"150.28\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"210.97\" x2=\"140.38\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"212.49\" x2=\"130.24\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"204.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"212.49\" x2=\"109.76\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"210.97\" x2=\"99.62\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"208.45\" x2=\"89.72\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"204.96\" x2=\"80.14\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"192.75\" x2=\"71.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"195.24\" x2=\"62.40\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"189.11\" x2=\"54.43\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"182.23\" x2=\"47.17\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"174.66\" x2=\"40.72\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"162.00\" x2=\"35.13\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"157.83\" x2=\"30.47\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"148.74\" x2=\"26.80\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"139.34\" x2=\"24.14\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"129.72\" x2=\"22.54\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"36.00\" y1=\"120.00\" x2=\"22.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"110.28\" x2=\"22.54\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"100.66\" x2=\"24.14\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"91.26\" x2=\"26.80\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"82.17\" x2=\"30.47\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"78.00\" x2=\"35.13\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"65.34\" x2=\"40.72\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"57.77\" x2=\"47.17\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"50.89\" x2=\"54.43\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"44.76\" x2=\"62.40\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"47.25\" x2=\"71.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"35.04\" x2=\"80.14\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"31.55\" x2=\"89.72\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"29.03\" x2=\"99.62\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"27.51\" x2=\"109.76\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"139.13\" y2=\"166.19\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"212.00\" y2=\"120.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(5{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}45\\) p.m. Mixed up quarter past with quarter to, and read the minute hand a quarter of the way round as \\(45\\). A quarter of the way round is \\(15\\) minutes after \\(5\\) o'clock, so the minutes are \\(15\\).",
        "misconceptionId": "G4-CLOCKREAD:r1-A"
      },
      {
        "text": "\\(5{:}15\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}15\\) a.m. Wrote a.m. after the right digits, but tea time is in the evening. Evening times take p.m.",
        "misconceptionId": "G4-24HOUR:r1-B"
      },
      {
        "text": "\\(6{:}15\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}15\\) p.m. Used the next hour, \\(6\\), and kept the \\(15\\) minutes. The hour hand has not reached \\(6\\), so the hour stays \\(5\\).",
        "misconceptionId": "G4-TIME:r1-C"
      },
      {
        "text": "\\(5{:}15\\) p.m.",
        "correct": true,
        "feedback": "Correct. The hour hand is just past \\(5\\), so the hour is \\(5\\), the minute hand a quarter of the way round is \\(15\\) minutes, and the evening takes p.m., so \\(5{:}15\\) p.m."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a time from the hands of a clock shown in a picture and writing it on a digital clock.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:r1-A",
        "description": "Chose \\(5{:}45\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Mixed up quarter past with quarter to, and read the minute hand a quarter of the way round as \\(45\\).",
        "remediation": "A quarter of the way round is \\(15\\) minutes after \\(5\\) o'clock, so the minutes are \\(15\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r1-B",
        "description": "Chose \\(5{:}15\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Wrote a.m. after the right digits, but tea time is in the evening.",
        "remediation": "Evening times take p.m."
      },
      {
        "misconceptionId": "G4-TIME:r1-C",
        "description": "Chose \\(6{:}15\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used the next hour, \\(6\\), and kept the \\(15\\) minutes.",
        "remediation": "The hour hand has not reached \\(6\\), so the hour stays \\(5\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Three groups of Class \\(4\\) leave the school gate for the trip: the Red group at \\(09{:}14\\); the Blue group at \\(08{:}51\\); the Green group at \\(09{:}06\\). At what time does the first group leave?",
    "options": [
      {
        "text": "\\(09{:}06\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}06\\). Picked the last group in the list, Green, instead of comparing all three times. The earliest hour is \\(08\\), which only the Blue group has, at \\(08{:}51\\).",
        "misconceptionId": "G4-WRONGOP:r2-A"
      },
      {
        "text": "\\(08{:}51\\)",
        "correct": true,
        "feedback": "Correct. The hours are \\(09\\), \\(08\\) and \\(09\\), so only the Blue group has the earliest hour, \\(08\\), at \\(08{:}51\\)."
      },
      {
        "text": "\\(09{:}51\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}51\\). Joined the hour \\(09\\) of the Red group, the first one listed, with the minutes \\(51\\) of the Blue group. The first time to leave is \\(08{:}51\\).",
        "misconceptionId": "G4-TIME:r2-C"
      },
      {
        "text": "\\(08{:}15\\)",
        "correct": false,
        "feedback": "Chose \\(08{:}15\\). Wrote the two digits of the minutes the wrong way round, \\(51\\) as \\(15\\). The Blue group leaves at \\(51\\) minutes past \\(08\\), which is \\(08{:}51\\).",
        "misconceptionId": "G4-TIME:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking the earliest time from three timetable lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r2-A",
        "description": "Chose \\(09{:}06\\)",
        "rootCause": "Wrong Operation Substituted — Picked the last group in the list, Green, instead of comparing all three times.",
        "remediation": "The earliest hour is \\(08\\), which only the Blue group has, at \\(08{:}51\\)."
      },
      {
        "misconceptionId": "G4-TIME:r2-C",
        "description": "Chose \\(09{:}51\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(09\\) of the Red group, the first one listed, with the minutes \\(51\\) of the Blue group.",
        "remediation": "The first time to leave is \\(08{:}51\\)."
      },
      {
        "misconceptionId": "G4-TIME:r2-D",
        "description": "Chose \\(08{:}15\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the two digits of the minutes the wrong way round, \\(51\\) as \\(15\\).",
        "remediation": "The Blue group leaves at \\(51\\) minutes past \\(08\\), which is \\(08{:}51\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A hospital notice board says visitors must leave by \\(19{:}25\\). A sign painter must paint the same time with a.m. or p.m. Which sign is correct?",
    "options": [
      {
        "text": "\\(7{:}25\\) p.m.",
        "correct": true,
        "feedback": "Correct. Take \\(12\\) from the hour: \\(19 − 12 = 7\\). The time is after noon, so the sign says \\(7{:}25\\) p.m."
      },
      {
        "text": "\\(7{:}25\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}25\\) a.m. Took \\(12\\) away from \\(19\\) correctly but then wrote a.m., although an hour of \\(19\\) is after noon. After noon the sign must say p.m.",
        "misconceptionId": "G4-24HOUR:r3-B"
      },
      {
        "text": "\\(9{:}25\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}25\\) p.m. Took \\(10\\) away from the hour instead of \\(12\\), so \\(19 − 10\\) gave \\(9\\). The right working is \\(19 − 12 = 7\\).",
        "misconceptionId": "G4-TIME:r3-C"
      },
      {
        "text": "\\(7{:}13\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}13\\) p.m. Took \\(12\\) away from the minutes as well as the hour, so \\(25 − 12\\) gave \\(13\\). Only the hour changes, and the minutes stay \\(25\\).",
        "misconceptionId": "G4-TIME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a \\(24\\)-hour evening time to a \\(12\\)-hour time with p.m.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r3-B",
        "description": "Chose \\(7{:}25\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took \\(12\\) away from \\(19\\) correctly but then wrote a.m., although an hour of \\(19\\) is after noon.",
        "remediation": "After noon the sign must say p.m."
      },
      {
        "misconceptionId": "G4-TIME:r3-C",
        "description": "Chose \\(9{:}25\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(10\\) away from the hour instead of \\(12\\), so \\(19 − 10\\) gave \\(9\\).",
        "remediation": "The right working is \\(19 − 12 = 7\\)."
      },
      {
        "misconceptionId": "G4-TIME:r3-D",
        "description": "Chose \\(7{:}13\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(12\\) away from the minutes as well as the hour, so \\(25 − 12\\) gave \\(13\\).",
        "remediation": "Only the hour changes, and the minutes stay \\(25\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Anaya's reading club meets every day of February \\(2031\\). How many days does the club meet?",
    "options": [
      {
        "text": "\\(29\\) days",
        "correct": false,
        "feedback": "Chose \\(29\\) days. Took \\(2031\\) as a leap year because \\(2032\\) comes straight after it. A leap year comes once in four years, and \\(2028 + 4 = 2032\\), so February \\(2031\\) has \\(28\\) days.",
        "misconceptionId": "G4-CALENDAR:r4-A"
      },
      {
        "text": "\\(30\\) days",
        "correct": false,
        "feedback": "Chose \\(30\\) days. Gave February the \\(30\\) days of the shorter months. February is shorter than all of them, with \\(28\\) days in an ordinary year.",
        "misconceptionId": "G4-CALENDAR:r4-B"
      },
      {
        "text": "\\(28\\) days",
        "correct": true,
        "feedback": "Correct. Leap years come once in four years, \\(2028 + 4 = 2032\\), so \\(2031\\) is not a leap year and February has \\(28\\) days."
      },
      {
        "text": "\\(32\\) days",
        "correct": false,
        "feedback": "Chose \\(32\\) days. Added the \\(4\\) years of the leap cycle to \\(28\\) days. The \\(4\\) tells how often a leap day comes and is not part of the count of days.",
        "misconceptionId": "G4-CALENDAR:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for knowing the number of days in a February.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r4-A",
        "description": "Chose \\(29\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took \\(2031\\) as a leap year because \\(2032\\) comes straight after it.",
        "remediation": "A leap year comes once in four years, and \\(2028 + 4 = 2032\\), so February \\(2031\\) has \\(28\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:r4-B",
        "description": "Chose \\(30\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Gave February the \\(30\\) days of the shorter months.",
        "remediation": "February is shorter than all of them, with \\(28\\) days in an ordinary year."
      },
      {
        "misconceptionId": "G4-CALENDAR:r4-D",
        "description": "Chose \\(32\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the \\(4\\) years of the leap cycle to \\(28\\) days.",
        "remediation": "The \\(4\\) tells how often a leap day comes and is not part of the count of days."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "The school fair ended in the evening at the time the clock shown tells, after running for \\(2\\) hours \\(30\\) minutes. At what time did it begin?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"124.87\" y2=\"159.70\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"55.36\" y2=\"113.21\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(8{:}16\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}16\\) p.m. Added \\(2\\) hours \\(30\\) minutes to the closing time instead of going back from it. The fair began before it ended, so the start is \\(3{:}16\\) p.m.",
        "misconceptionId": "G4-TIME:r5-A"
      },
      {
        "text": "\\(3{:}16\\) p.m.",
        "correct": true,
        "feedback": "Correct. Back \\(2\\) hours from \\(5{:}46\\) p.m. is \\(3{:}46\\) p.m., and back a half hour of \\(30\\) minutes more is \\(3{:}16\\) p.m."
      },
      {
        "text": "\\(3{:}46\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}46\\) p.m. Went back \\(2\\) hours and left out the extra half hour. Half an hour is \\(30\\) minutes more, so the fair began at \\(3{:}16\\) p.m.",
        "misconceptionId": "G4-TIME:r5-C"
      },
      {
        "text": "\\(4{:}16\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(4{:}16\\) p.m. Went back \\(2\\) hours to \\(3{:}46\\) p.m. and then put the half hour on instead of taking it off. Going back means taking the \\(30\\) minutes away, so the start is \\(3{:}16\\) p.m.",
        "misconceptionId": "G4-24HOUR:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding hours and a half hour to a start time.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:r5-A",
        "description": "Chose \\(8{:}16\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(2\\) hours \\(30\\) minutes to the closing time instead of going back from it.",
        "remediation": "The fair began before it ended, so the start is \\(3{:}16\\) p.m."
      },
      {
        "misconceptionId": "G4-TIME:r5-C",
        "description": "Chose \\(3{:}46\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Went back \\(2\\) hours and left out the extra half hour.",
        "remediation": "Half an hour is \\(30\\) minutes more, so the fair began at \\(3{:}16\\) p.m."
      },
      {
        "misconceptionId": "G4-24HOUR:r5-D",
        "description": "Chose \\(4{:}16\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Went back \\(2\\) hours to \\(3{:}46\\) p.m. and then put the half hour on instead of taking it off.",
        "remediation": "Going back means taking the \\(30\\) minutes away, so the start is \\(3{:}16\\) p.m."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Vikram's swimming exam was on \\(14\\) September. His coaching had started on \\(14\\) January of the same year. How many months before the exam did the coaching start?",
    "options": [
      {
        "text": "\\(7\\) months",
        "correct": false,
        "feedback": "Chose \\(7\\) months. Counted the months standing between January and September and did not count the last step into September. The gap is \\(9 − 1 = 8\\) months.",
        "misconceptionId": "G4-CALENDAR:r6-A"
      },
      {
        "text": "\\(9\\) months",
        "correct": false,
        "feedback": "Chose \\(9\\) months. Read September as month \\(9\\) and stopped there, without taking January away from it. The gap is \\(9 − 1 = 8\\) months.",
        "misconceptionId": "G4-CALENDAR:r6-B"
      },
      {
        "text": "\\(5\\) months",
        "correct": false,
        "feedback": "Chose \\(5\\) months. Took the month number \\(9\\) away from the day number \\(14\\), which mixes the day with the months. Only the month numbers are compared, so \\(9 − 1 = 8\\) months.",
        "misconceptionId": "G4-CALENDAR:r6-C"
      },
      {
        "text": "\\(8\\) months",
        "correct": true,
        "feedback": "Correct. September is month \\(9\\) and January is month \\(1\\), so \\(9 − 1 = 8\\) months."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many months it is from one date to the same date in a later month of the same year.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r6-A",
        "description": "Chose \\(7\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted the months standing between January and September and did not count the last step into September.",
        "remediation": "The gap is \\(9 − 1 = 8\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:r6-B",
        "description": "Chose \\(9\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Read September as month \\(9\\) and stopped there, without taking January away from it.",
        "remediation": "The gap is \\(9 − 1 = 8\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:r6-C",
        "description": "Chose \\(5\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took the month number \\(9\\) away from the day number \\(14\\), which mixes the day with the months.",
        "remediation": "Only the month numbers are compared, so \\(9 − 1 = 8\\) months."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The clock shown is the temple clock and it shows the time in the morning. Which is the same time said in words?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"95.65\" y2=\"88.27\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"55.00\" y2=\"120.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "quarter past \\(10\\)",
        "correct": false,
        "feedback": "Chose quarter past \\(10\\). Took the minute hand on \\(9\\) to be the quarter-past place. Quarter past is the hand on \\(3\\), and the hand on \\(9\\) is \\(45\\) minutes.",
        "misconceptionId": "G4-CLOCKREAD:r7-A"
      },
      {
        "text": "\\(9\\) minutes past \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) minutes past \\(10\\). Read the \\(9\\) as \\(9\\) minutes. Each numeral is \\(5\\) minutes, so \\(9 × 5 = 45\\) minutes.",
        "misconceptionId": "G4-TIME:r7-B"
      },
      {
        "text": "quarter to \\(11\\)",
        "correct": true,
        "feedback": "Correct. The minute hand on \\(9\\) is \\(9 × 5 = 45\\) minutes past \\(10\\), which is \\(15\\) minutes to \\(11\\), so quarter to \\(11\\)."
      },
      {
        "text": "\\(9\\) minutes to \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) minutes to \\(11\\). Read the \\(9\\) as \\(9\\) minutes and counted them back from \\(11\\). The hand on \\(9\\) is \\(45\\) minutes past \\(10\\), which is \\(15\\) minutes to \\(11\\).",
        "misconceptionId": "G4-TIME:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the hour from the hour hand and the minutes from the minute hand on a clock shown in a picture.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:r7-A",
        "description": "Chose quarter past \\(10\\)",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Took the minute hand on \\(9\\) to be the quarter-past place.",
        "remediation": "Quarter past is the hand on \\(3\\), and the hand on \\(9\\) is \\(45\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r7-B",
        "description": "Chose \\(9\\) minutes past \\(10\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Read the \\(9\\) as \\(9\\) minutes.",
        "remediation": "Each numeral is \\(5\\) minutes, so \\(9 × 5 = 45\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r7-D",
        "description": "Chose \\(9\\) minutes to \\(11\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Read the \\(9\\) as \\(9\\) minutes and counted them back from \\(11\\).",
        "remediation": "The hand on \\(9\\) is \\(45\\) minutes past \\(10\\), which is \\(15\\) minutes to \\(11\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Four films end at the cinema this evening: Film \\(1\\) at \\(20{:}36\\); Film \\(2\\) at \\(21{:}34\\); Film \\(3\\) at \\(20{:}59\\); Film \\(4\\) at \\(21{:}09\\). At what time is the last film over?",
    "options": [
      {
        "text": "\\(21{:}34\\)",
        "correct": true,
        "feedback": "Correct. Hour \\(21\\) is the latest hour, on Film \\(2\\) and Film \\(4\\), and \\(34\\) minutes is later than \\(09\\) minutes, so \\(21{:}34\\)."
      },
      {
        "text": "\\(20{:}36\\)",
        "correct": false,
        "feedback": "Chose the first film to end instead of the last. The question asks for the latest time, and the latest hour is \\(21\\), so the last film ends at \\(21{:}34\\).",
        "misconceptionId": "G4-TIME:r8-B"
      },
      {
        "text": "\\(21{:}43\\)",
        "correct": false,
        "feedback": "Chose \\(21{:}43\\). Wrote the two digits of the minutes the wrong way round, \\(34\\) as \\(43\\). The Film \\(2\\) line says \\(34\\) minutes, so the time is \\(21{:}34\\).",
        "misconceptionId": "G4-TIME:r8-C"
      },
      {
        "text": "\\(21{:}59\\)",
        "correct": false,
        "feedback": "Chose \\(21{:}59\\). Joined the hour \\(21\\) of Film \\(2\\) with the minutes \\(59\\) of Film \\(3\\), the biggest minutes. That time is on no line; of the \\(21\\) times, \\(34\\) is later than \\(09\\), so \\(21{:}34\\).",
        "misconceptionId": "G4-TIME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking the latest arrival from four timetable lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:r8-B",
        "description": "Chose \\(20{:}36\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — The question asks for the latest time, and the latest hour is \\(21\\), so the last film ends at \\(21{:}34\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G4-TIME:r8-C",
        "description": "Chose \\(21{:}43\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the two digits of the minutes the wrong way round, \\(34\\) as \\(43\\).",
        "remediation": "The Film \\(2\\) line says \\(34\\) minutes, so the time is \\(21{:}34\\)."
      },
      {
        "misconceptionId": "G4-TIME:r8-D",
        "description": "Chose \\(21{:}59\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(21\\) of Film \\(2\\) with the minutes \\(59\\) of Film \\(3\\), the biggest minutes.",
        "remediation": "That time is on no line; of the \\(21\\) times, \\(34\\) is later than \\(09\\), so \\(21{:}34\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "The clock shown tells when a school fair closes, in the evening. Which statement about this time is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"36.00\" x2=\"120.00\" y2=\"22.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"27.51\" x2=\"130.24\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"29.03\" x2=\"140.38\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"31.55\" x2=\"150.28\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"35.04\" x2=\"159.86\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"47.25\" x2=\"169.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"44.76\" x2=\"177.60\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"50.89\" x2=\"185.57\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"57.77\" x2=\"192.83\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"65.34\" x2=\"199.28\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"78.00\" x2=\"204.87\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"82.17\" x2=\"209.53\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"91.26\" x2=\"213.20\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"100.66\" x2=\"215.86\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"110.28\" x2=\"217.46\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"204.00\" y1=\"120.00\" x2=\"218.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"129.72\" x2=\"217.46\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"139.34\" x2=\"215.86\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"148.74\" x2=\"213.20\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"157.83\" x2=\"209.53\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"162.00\" x2=\"204.87\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"174.66\" x2=\"199.28\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"182.23\" x2=\"192.83\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"189.11\" x2=\"185.57\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"195.24\" x2=\"177.60\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"192.75\" x2=\"169.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"204.96\" x2=\"159.86\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"208.45\" x2=\"150.28\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"210.97\" x2=\"140.38\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"212.49\" x2=\"130.24\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"204.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"212.49\" x2=\"109.76\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"210.97\" x2=\"99.62\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"208.45\" x2=\"89.72\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"204.96\" x2=\"80.14\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"192.75\" x2=\"71.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"195.24\" x2=\"62.40\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"189.11\" x2=\"54.43\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"182.23\" x2=\"47.17\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"174.66\" x2=\"40.72\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"162.00\" x2=\"35.13\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"157.83\" x2=\"30.47\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"148.74\" x2=\"26.80\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"139.34\" x2=\"24.14\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"129.72\" x2=\"22.54\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"36.00\" y1=\"120.00\" x2=\"22.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"110.28\" x2=\"22.54\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"100.66\" x2=\"24.14\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"91.26\" x2=\"26.80\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"82.17\" x2=\"30.47\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"78.00\" x2=\"35.13\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"65.34\" x2=\"40.72\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"57.77\" x2=\"47.17\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"50.89\" x2=\"54.43\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"44.76\" x2=\"62.40\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"47.25\" x2=\"71.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"35.04\" x2=\"80.14\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"31.55\" x2=\"89.72\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"29.03\" x2=\"99.62\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"27.51\" x2=\"109.76\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"87.86\" y2=\"158.30\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"199.67\" y2=\"166.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "The clock shows the same time as \\(07{:}20\\).",
        "correct": false,
        "feedback": "Chose \\(07{:}20\\). Kept the hour \\(7\\) unchanged, which makes the time seven in the morning, not the evening. Seven in the evening is \\(7 + 12\\), which gives \\(19\\).",
        "misconceptionId": "G4-TIME:r9-A"
      },
      {
        "text": "The clock shows the same time as \\(05{:}20\\).",
        "correct": false,
        "feedback": "Chose \\(05{:}20\\). Took the hour away from \\(12\\) instead of adding \\(12\\) to it, so \\(12 − 7\\) gave \\(5\\). An evening hour has \\(12\\) added, and \\(7 + 12\\) gives \\(19\\).",
        "misconceptionId": "G4-24HOUR:r9-B"
      },
      {
        "text": "The clock shows the same time as \\(19{:}20\\).",
        "correct": true,
        "feedback": "Correct. The clock shows \\(7{:}20\\) in the evening, so \\(12\\) is added to the hour: \\(7 + 12\\) gives \\(19\\), and the minutes stay \\(20\\), so the time is \\(19{:}20\\)."
      },
      {
        "text": "The clock shows the same time as \\(18{:}20\\).",
        "correct": false,
        "feedback": "Chose \\(18{:}20\\). Counted \\(12\\) steps along the hours but began the count on \\(7\\) itself, so the count ended at \\(18\\). Adding all \\(12\\) hours gives \\(7 + 12\\), which is \\(19\\).",
        "misconceptionId": "G4-TIME:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a late evening \\(12\\)-hour time to the \\(24\\)-hour clock.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:r9-A",
        "description": "Chose The clock shows the same time as \\(07{:}20\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Kept the hour \\(7\\) unchanged, which makes the time seven in the morning, not the evening.",
        "remediation": "Seven in the evening is \\(7 + 12\\), which gives \\(19\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r9-B",
        "description": "Chose The clock shows the same time as \\(05{:}20\\).",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took the hour away from \\(12\\) instead of adding \\(12\\) to it, so \\(12 − 7\\) gave \\(5\\).",
        "remediation": "An evening hour has \\(12\\) added, and \\(7 + 12\\) gives \\(19\\)."
      },
      {
        "misconceptionId": "G4-TIME:r9-D",
        "description": "Chose The clock shows the same time as \\(18{:}20\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(12\\) steps along the hours but began the count on \\(7\\) itself, so the count ended at \\(18\\).",
        "remediation": "Adding all \\(12\\) hours gives \\(7 + 12\\), which is \\(19\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Kabir's science fair stall is set up on Tuesday, \\(8\\) June \\(2027\\). The fair opens \\(6\\) days later. On which day and date does the fair open?",
    "options": [
      {
        "text": "Sunday, \\(13\\) June \\(2027\\)",
        "correct": false,
        "feedback": "Chose Sunday, \\(13\\) June \\(2027\\). Started the count on the Tuesday itself, so stopped after \\(5\\) moves. Six days after Tuesday are Wednesday to Monday.",
        "misconceptionId": "G4-CALENDAR:r10-A"
      },
      {
        "text": "Monday, \\(14\\) June \\(2027\\)",
        "correct": true,
        "feedback": "Correct. Six days after Tuesday are Wednesday, Thursday, Friday, Saturday, Sunday and Monday, and \\(8 + 6 = 14\\)."
      },
      {
        "text": "Tuesday, \\(15\\) June \\(2027\\)",
        "correct": false,
        "feedback": "Chose Tuesday, \\(15\\) June \\(2027\\). Added \\(7\\) days, a whole week, when only \\(6\\) were asked. A week later is the same weekday, and \\(6\\) days is one day short of that.",
        "misconceptionId": "G4-CALENDAR:r10-C"
      },
      {
        "text": "Wednesday, \\(16\\) June \\(2027\\)",
        "correct": false,
        "feedback": "Chose Wednesday, \\(16\\) June \\(2027\\). Added \\(8\\) days by counting both the setting-up day and the opening day as well as the \\(6\\). The fair opens exactly \\(6\\) days later.",
        "misconceptionId": "G4-CALENDAR:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the weekday and date a few days after a given day.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r10-A",
        "description": "Chose Sunday, \\(13\\) June \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Started the count on the Tuesday itself, so stopped after \\(5\\) moves.",
        "remediation": "Six days after Tuesday are Wednesday to Monday."
      },
      {
        "misconceptionId": "G4-CALENDAR:r10-C",
        "description": "Chose Tuesday, \\(15\\) June \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added \\(7\\) days, a whole week, when only \\(6\\) were asked.",
        "remediation": "A week later is the same weekday, and \\(6\\) days is one day short of that."
      },
      {
        "misconceptionId": "G4-CALENDAR:r10-D",
        "description": "Chose Wednesday, \\(16\\) June \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added \\(8\\) days by counting both the setting-up day and the opening day as well as the \\(6\\).",
        "remediation": "The fair opens exactly \\(6\\) days later."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A fruit stall opens at \\(9{:}00\\) a.m. and closes in the evening at the time the clock shown tells. How long is the stall open?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"140.00\" y2=\"154.64\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"120.00\" y2=\"55.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) hours",
        "correct": false,
        "feedback": "Chose \\(4\\) hours. Took the smaller number from the larger, \\(9 − 5\\), without seeing that the closing time is after noon. Closing at \\(5{:}00\\) p.m. is \\(17{:}00\\), and \\(17 − 9 = 8\\) hours.",
        "misconceptionId": "G4-24HOUR:r11-A"
      },
      {
        "text": "\\(9\\) hours",
        "correct": false,
        "feedback": "Chose \\(9\\) hours. Counted \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\) as nine hours, which counts both the opening hour and the closing hour. The hours are the steps between, so \\(3 + 5 = 8\\) hours.",
        "misconceptionId": "G4-TIME:r11-B"
      },
      {
        "text": "\\(26\\) hours",
        "correct": false,
        "feedback": "Chose \\(26\\) hours. Changed \\(5{:}00\\) p.m. to \\(17{:}00\\) correctly but then added \\(9\\) and \\(17\\) instead of finding the gap. A length of time is a difference, so \\(17 − 9 = 8\\) hours.",
        "misconceptionId": "G4-24HOUR:r11-C"
      },
      {
        "text": "\\(8\\) hours",
        "correct": true,
        "feedback": "Correct. From \\(9{:}00\\) a.m. to noon is \\(3\\) hours and noon to \\(5{:}00\\) p.m. is \\(5\\) hours, so \\(3 + 5 = 8\\) hours."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long a match lasts between two on-the-hour times that cross noon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r11-A",
        "description": "Chose \\(4\\) hours",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took the smaller number from the larger, \\(9 − 5\\), without seeing that the closing time is after noon.",
        "remediation": "Closing at \\(5{:}00\\) p.m. is \\(17{:}00\\), and \\(17 − 9 = 8\\) hours."
      },
      {
        "misconceptionId": "G4-TIME:r11-B",
        "description": "Chose \\(9\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(9\\), \\(10\\), \\(11\\), \\(12\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\) as nine hours, which counts both the opening hour and the closing hour.",
        "remediation": "The hours are the steps between, so \\(3 + 5 = 8\\) hours."
      },
      {
        "misconceptionId": "G4-24HOUR:r11-C",
        "description": "Chose \\(26\\) hours",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Changed \\(5{:}00\\) p.m. to \\(17{:}00\\) correctly but then added \\(9\\) and \\(17\\) instead of finding the gap.",
        "remediation": "A length of time is a difference, so \\(17 − 9 = 8\\) hours."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "A family photo was taken in \\(2027\\), and the next one is planned for \\(2040\\). How many years are there between the two photos?",
    "options": [
      {
        "text": "\\(13\\) years",
        "correct": true,
        "feedback": "Correct. Count on from \\(2027\\) to \\(2030\\), which is \\(3\\) years, then from \\(2030\\) to \\(2040\\), which is \\(10\\) more, so \\(3 + 10 = 13\\) years."
      },
      {
        "text": "\\(14\\) years",
        "correct": false,
        "feedback": "Chose \\(14\\) years. Counted the year of each photo as a whole year on top of the gap, so one year is added. \\(2040 − 2027 = 13\\) years.",
        "misconceptionId": "G4-YEARS:r12-B"
      },
      {
        "text": "\\(20\\) years",
        "correct": false,
        "feedback": "Chose \\(20\\) years. Subtracted only the tens digits, \\(4\\) tens take away \\(2\\) tens is \\(2\\) tens, and ignored the ones. \\(2040 − 2027 = 13\\) years.",
        "misconceptionId": "G4-INCOMPLETE:r12-C"
      },
      {
        "text": "\\(10\\) years",
        "correct": false,
        "feedback": "Chose \\(10\\) years. Rounded \\(2027\\) up to \\(2030\\) first and then took \\(2030\\) from \\(2040\\). \\(2040 − 2027 = 13\\) years.",
        "misconceptionId": "G4-YEARS:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many years there are from one year to another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-YEARS:r12-B",
        "description": "Chose \\(14\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted the year of each photo as a whole year on top of the gap, so one year is added.",
        "remediation": "\\(2040 − 2027 = 13\\) years."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r12-C",
        "description": "Chose \\(20\\) years",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the tens digits, \\(4\\) tens take away \\(2\\) tens is \\(2\\) tens, and ignored the ones.",
        "remediation": "\\(2040 − 2027 = 13\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:r12-D",
        "description": "Chose \\(10\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Rounded \\(2027\\) up to \\(2030\\) first and then took \\(2030\\) from \\(2040\\).",
        "remediation": "\\(2040 − 2027 = 13\\) years."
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
  title: "Time — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Units of time and reading clocks, the 24-hour clock, time intervals in a day, timetables, the calendar, and months, years and time problems — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: units of time and reading clocks, the 24-hour clock, time intervals in a day, timetables, the calendar (days and weeks), and months, years and time problems. Write your working on paper before you choose. Times are written like 7:45 a.m. or, on the 24-hour clock, 15:20. A clock is shown in a picture or described by where its hands point, and a month by one known date and its weekday.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
