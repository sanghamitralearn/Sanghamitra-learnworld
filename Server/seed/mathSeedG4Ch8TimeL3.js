// Time — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch08-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch8TimeL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-8-time";
const CHAPTER_NAME = "Time";
const LEVEL = 3;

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
    "question": "The school bell clock shows \\(20\\) minutes to \\(9\\) in the morning, and the next bell rings \\(15\\) minutes later. At what time does the next bell ring?",
    "options": [
      {
        "text": "\\(8{:}35\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}35\\) a.m. Read \\(20\\) minutes to \\(9\\) as \\(20\\) minutes past \\(8\\) and then added \\(15\\). To means minutes still to go, so the clock shows \\(60 − 20 = 40\\) minutes past \\(8\\).",
        "misconceptionId": "G4-CLOCKREAD:w1-A"
      },
      {
        "text": "\\(9{:}35\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}35\\) a.m. Joined the hour \\(9\\) to the \\(20\\) minutes and then added \\(15\\). The clock has not reached \\(9\\), so the hour is \\(8\\) and the minutes are \\(60 − 20 = 40\\).",
        "misconceptionId": "G4-TIME:w1-B"
      },
      {
        "text": "\\(8{:}55\\) a.m.",
        "correct": true,
        "feedback": "Correct. The clock shows \\(8{:}40\\) a.m., since \\(60 − 20 = 40\\) minutes past \\(8\\). Then \\(40 + 15 = 55\\) minutes past \\(8\\), so \\(8{:}55\\) a.m."
      },
      {
        "text": "\\(8{:}40\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}40\\) a.m. Worked out the time on the clock and stopped. The next bell rings \\(15\\) minutes later, so \\(15\\) minutes must be added.",
        "misconceptionId": "G4-STOPPED:w1-D"
      }
    ],
    "retryHint": "First write the clock time as minutes past the hour, and then add the minutes to those minutes.",
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:w1-A",
        "description": "Chose \\(8{:}35\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read \\(20\\) minutes to \\(9\\) as \\(20\\) minutes past \\(8\\) and then added \\(15\\).",
        "remediation": "To means minutes still to go, so the clock shows \\(60 − 20 = 40\\) minutes past \\(8\\)."
      },
      {
        "misconceptionId": "G4-TIME:w1-B",
        "description": "Chose \\(9{:}35\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(9\\) to the \\(20\\) minutes and then added \\(15\\).",
        "remediation": "The clock has not reached \\(9\\), so the hour is \\(8\\) and the minutes are \\(60 − 20 = 40\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:w1-D",
        "description": "Chose \\(8{:}40\\) a.m.",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Worked out the time on the clock and stopped.",
        "remediation": "The next bell rings \\(15\\) minutes later, so \\(15\\) minutes must be added."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Bus \\(24\\) leaves at \\(09{:}20\\) and is due at \\(11{:}49\\); Bus \\(26\\) leaves at \\(10{:}05\\) and is due at \\(12{:}30\\). Bus \\(24\\) runs \\(35\\) minutes late. At what time does Bus \\(24\\) reach?",
    "options": [
      {
        "text": "\\(12{:}34\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}34\\). Added \\(49 + 35\\) to get \\(84\\) minutes, then counted the extra hour as \\(50\\) minutes and left \\(34\\). An hour is \\(60\\) minutes, so \\(84 − 60 = 24\\) and the time is \\(12{:}24\\).",
        "misconceptionId": "G4-TIME:w2-A"
      },
      {
        "text": "\\(12{:}30\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}30\\). Read the due time of Bus \\(26\\) instead of working with Bus \\(24\\). Bus \\(24\\) is due at \\(11{:}49\\), and \\(35\\) minutes late makes it \\(12{:}24\\).",
        "misconceptionId": "G4-WRONGOP:w2-B"
      },
      {
        "text": "\\(11{:}14\\)",
        "correct": false,
        "feedback": "Chose \\(11{:}14\\). Took the \\(35\\) minutes away from the due time. A late bus arrives after the due time, so add: \\(11{:}49\\) and \\(35\\) more minutes is \\(12{:}24\\).",
        "misconceptionId": "G4-TIME:w2-C"
      },
      {
        "text": "\\(12{:}24\\)",
        "correct": true,
        "feedback": "Correct. From \\(11{:}49\\) to \\(12{:}00\\) is \\(11\\) minutes and \\(35 − 11 = 24\\) minutes are left, so the bus reaches at \\(12{:}24\\)."
      }
    ],
    "retryHint": "Add the late minutes to the due time of Bus \\(24\\); when the minutes go past \\(60\\), move on one hour.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w2-A",
        "description": "Chose \\(12{:}34\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(49 + 35\\) to get \\(84\\) minutes, then counted the extra hour as \\(50\\) minutes and left \\(34\\).",
        "remediation": "An hour is \\(60\\) minutes, so \\(84 − 60 = 24\\) and the time is \\(12{:}24\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w2-B",
        "description": "Chose \\(12{:}30\\)",
        "rootCause": "Wrong Operation Substituted — Read the due time of Bus \\(26\\) instead of working with Bus \\(24\\).",
        "remediation": "Bus \\(24\\) is due at \\(11{:}49\\), and \\(35\\) minutes late makes it \\(12{:}24\\)."
      },
      {
        "misconceptionId": "G4-TIME:w2-C",
        "description": "Chose \\(11{:}14\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the \\(35\\) minutes away from the due time.",
        "remediation": "A late bus arrives after the due time, so add: \\(11{:}49\\) and \\(35\\) more minutes is \\(12{:}24\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A hospital notice says visiting starts at the time the clock shown tells, in the evening. Sana writes this time on the \\(24\\)-hour clock as \\(15{:}40\\). Which time should she have written?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"36.00\" x2=\"120.00\" y2=\"22.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"27.51\" x2=\"130.24\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"29.03\" x2=\"140.38\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"31.55\" x2=\"150.28\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"35.04\" x2=\"159.86\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"47.25\" x2=\"169.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"44.76\" x2=\"177.60\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"50.89\" x2=\"185.57\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"57.77\" x2=\"192.83\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"65.34\" x2=\"199.28\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"78.00\" x2=\"204.87\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"82.17\" x2=\"209.53\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"91.26\" x2=\"213.20\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"100.66\" x2=\"215.86\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"110.28\" x2=\"217.46\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"204.00\" y1=\"120.00\" x2=\"218.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"129.72\" x2=\"217.46\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"139.34\" x2=\"215.86\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"148.74\" x2=\"213.20\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"157.83\" x2=\"209.53\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"162.00\" x2=\"204.87\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"174.66\" x2=\"199.28\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"182.23\" x2=\"192.83\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"189.11\" x2=\"185.57\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"195.24\" x2=\"177.60\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"192.75\" x2=\"169.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"204.96\" x2=\"159.86\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"208.45\" x2=\"150.28\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"210.97\" x2=\"140.38\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"212.49\" x2=\"130.24\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"204.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"212.49\" x2=\"109.76\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"210.97\" x2=\"99.62\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"208.45\" x2=\"89.72\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"204.96\" x2=\"80.14\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"192.75\" x2=\"71.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"195.24\" x2=\"62.40\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"189.11\" x2=\"54.43\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"182.23\" x2=\"47.17\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"174.66\" x2=\"40.72\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"162.00\" x2=\"35.13\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"157.83\" x2=\"30.47\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"148.74\" x2=\"26.80\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"139.34\" x2=\"24.14\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"129.72\" x2=\"22.54\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"36.00\" y1=\"120.00\" x2=\"22.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"110.28\" x2=\"22.54\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"100.66\" x2=\"24.14\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"91.26\" x2=\"26.80\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"82.17\" x2=\"30.47\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"78.00\" x2=\"35.13\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"65.34\" x2=\"40.72\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"57.77\" x2=\"47.17\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"50.89\" x2=\"54.43\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"44.76\" x2=\"62.40\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"47.25\" x2=\"71.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"35.04\" x2=\"80.14\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"31.55\" x2=\"89.72\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"29.03\" x2=\"99.62\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"27.51\" x2=\"109.76\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"128.68\" y2=\"169.24\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"40.33\" y2=\"166.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(17{:}40\\)",
        "correct": true,
        "feedback": "Correct. The clock shows \\(5{:}40\\) in the evening, so \\(12\\) must be added to the hour: \\(5 + 12\\) gives \\(17\\), and the minutes stay \\(40\\), so she should write \\(17{:}40\\). Sana added only \\(10\\)."
      },
      {
        "text": "\\(15{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(15{:}40\\). Agreed with Sana, who added \\(10\\) to the hour instead of \\(12\\), so \\(5 + 10\\) gave \\(15\\). The correct addition is \\(5 + 12\\), which gives \\(17\\).",
        "misconceptionId": "G4-24HOUR:w3-B"
      },
      {
        "text": "\\(05{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(05{:}40\\). Wrote the hour as the clock gives it, without adding the \\(12\\) hours that an evening time needs. An evening hour must be \\(5 + 12\\), which gives \\(17\\).",
        "misconceptionId": "G4-TIME:w3-C"
      },
      {
        "text": "\\(07{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(07{:}40\\). Added \\(2\\) to the hour, using only the \\(2\\) of the number \\(12\\). The addition is \\(5 + 12\\), which gives \\(17\\).",
        "misconceptionId": "G4-TIME:w3-D"
      }
    ],
    "retryHint": "Read the clock first, then give an evening time on the \\(24\\)-hour clock the full \\(12\\) added to its hour.",
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:w3-B",
        "description": "Chose \\(15{:}40\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Agreed with Sana, who added \\(10\\) to the hour instead of \\(12\\), so \\(5 + 10\\) gave \\(15\\).",
        "remediation": "The correct addition is \\(5 + 12\\), which gives \\(17\\)."
      },
      {
        "misconceptionId": "G4-TIME:w3-C",
        "description": "Chose \\(05{:}40\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the hour as the clock gives it, without adding the \\(12\\) hours that an evening time needs.",
        "remediation": "An evening hour must be \\(5 + 12\\), which gives \\(17\\)."
      },
      {
        "misconceptionId": "G4-TIME:w3-D",
        "description": "Chose \\(07{:}40\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(2\\) to the hour, using only the \\(2\\) of the number \\(12\\).",
        "remediation": "The addition is \\(5 + 12\\), which gives \\(17\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The school calendar for \\(2028\\), a leap year, lists every day of the year. How many weeks and days are in the year \\(2028\\)?",
    "options": [
      {
        "text": "\\(52\\) weeks \\(1\\) day",
        "correct": false,
        "feedback": "Chose \\(52\\) weeks \\(1\\) day. Used \\(365\\) days, the length of an ordinary year, and divided by \\(7\\). A leap year has \\(366\\) days, which leaves \\(2\\) days after \\(52\\) weeks.",
        "misconceptionId": "G4-CALENDAR:w4-A"
      },
      {
        "text": "\\(52\\) weeks \\(2\\) days",
        "correct": true,
        "feedback": "Correct. A leap year has \\(366\\) days, and \\(52 × 7 = 364\\), so \\(366 − 364 = 2\\) days are left over. That is \\(52\\) weeks \\(2\\) days."
      },
      {
        "text": "\\(51\\) weeks \\(3\\) days",
        "correct": false,
        "feedback": "Chose \\(51\\) weeks \\(3\\) days. Took every month as \\(30\\) days, so used \\(360\\) days, which is \\(51\\) weeks \\(3\\) days. The year has \\(366\\) days, which is more than \\(52\\) weeks.",
        "misconceptionId": "G4-CALENDAR:w4-C"
      },
      {
        "text": "\\(52\\) weeks \\(3\\) days",
        "correct": false,
        "feedback": "Chose \\(52\\) weeks \\(3\\) days. Counted the extra leap day twice, using \\(367\\) days. The leap year has \\(366\\) days in all, which is \\(52\\) weeks and \\(2\\) days.",
        "misconceptionId": "G4-CALENDAR:w4-D"
      }
    ],
    "retryHint": "Start from the number of days in a leap year, then take away \\(7\\) as many times as you can.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:w4-A",
        "description": "Chose \\(52\\) weeks \\(1\\) day",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Used \\(365\\) days, the length of an ordinary year, and divided by \\(7\\).",
        "remediation": "A leap year has \\(366\\) days, which leaves \\(2\\) days after \\(52\\) weeks."
      },
      {
        "misconceptionId": "G4-CALENDAR:w4-C",
        "description": "Chose \\(51\\) weeks \\(3\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took every month as \\(30\\) days, so used \\(360\\) days, which is \\(51\\) weeks \\(3\\) days.",
        "remediation": "The year has \\(366\\) days, which is more than \\(52\\) weeks."
      },
      {
        "misconceptionId": "G4-CALENDAR:w4-D",
        "description": "Chose \\(52\\) weeks \\(3\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted the extra leap day twice, using \\(367\\) days.",
        "remediation": "The leap year has \\(366\\) days in all, which is \\(52\\) weeks and \\(2\\) days."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "Rice cooked for \\(25\\) minutes and then rested for \\(10\\) minutes. It was served at \\(1{:}12\\) p.m., straight after resting. At what time was it put on the stove?",
    "options": [
      {
        "text": "\\(12{:}47\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(12{:}47\\) p.m. Took away only the \\(25\\) minutes of cooking and left out the \\(10\\) minutes of resting. Together they are \\(35\\) minutes, and \\(35\\) minutes before \\(1{:}12\\) p.m. is \\(12{:}37\\) p.m.",
        "misconceptionId": "G4-TIME:w5-A"
      },
      {
        "text": "\\(1{:}02\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}02\\) p.m. Took away only the \\(10\\) minutes of resting and left out the cooking. The two parts make \\(35\\) minutes, so the rice went on at \\(12{:}37\\) p.m.",
        "misconceptionId": "G4-TIME:w5-B"
      },
      {
        "text": "\\(12{:}37\\) p.m.",
        "correct": true,
        "feedback": "Correct. Cooking and resting take \\(25 + 10 = 35\\) minutes. Back \\(12\\) minutes from \\(1{:}12\\) p.m. gives \\(1{:}00\\) p.m. and \\(23\\) minutes more gives \\(12{:}37\\) p.m."
      },
      {
        "text": "\\(1{:}47\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}47\\) p.m. Added the \\(35\\) minutes to \\(1{:}12\\) p.m. instead of taking them away. The rice was put on before it was served, so the time is \\(12{:}37\\) p.m.",
        "misconceptionId": "G4-CLOCKREAD:w5-D"
      }
    ],
    "retryHint": "Add the two times first, then take that total back from the serving time, passing back through the hour.",
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w5-A",
        "description": "Chose \\(12{:}47\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took away only the \\(25\\) minutes of cooking and left out the \\(10\\) minutes of resting.",
        "remediation": "Together they are \\(35\\) minutes, and \\(35\\) minutes before \\(1{:}12\\) p.m. is \\(12{:}37\\) p.m."
      },
      {
        "misconceptionId": "G4-TIME:w5-B",
        "description": "Chose \\(1{:}02\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took away only the \\(10\\) minutes of resting and left out the cooking.",
        "remediation": "The two parts make \\(35\\) minutes, so the rice went on at \\(12{:}37\\) p.m."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:w5-D",
        "description": "Chose \\(1{:}47\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Added the \\(35\\) minutes to \\(1{:}12\\) p.m. instead of taking them away.",
        "remediation": "The rice was put on before it was served, so the time is \\(12{:}37\\) p.m."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "School closes for the Diwali holidays on Friday, \\(24\\) October \\(2031\\) and reopens exactly \\(3\\) weeks later. On which day and date does school reopen?",
    "options": [
      {
        "text": "Saturday, \\(15\\) November \\(2031\\)",
        "correct": false,
        "feedback": "Chose Saturday, \\(15\\) November \\(2031\\). Added \\(3\\) weeks as \\(21\\) days to \\(24\\) and then took October as \\(30\\) days, so \\(24 + 21 = 45\\) and \\(45 − 30 = 15\\). October has \\(31\\) days, so \\(45 − 31 = 14\\) and the day is Friday, \\(14\\) November \\(2031\\).",
        "misconceptionId": "G4-CALENDAR:w6-A"
      },
      {
        "text": "Monday, \\(27\\) October \\(2031\\)",
        "correct": false,
        "feedback": "Chose Monday, \\(27\\) October \\(2031\\). Added \\(3\\) days instead of \\(3\\) weeks to the date \\(24\\). Three weeks is \\(3 × 7 = 21\\) days, which gives Friday, \\(14\\) November \\(2031\\).",
        "misconceptionId": "G4-CALENDAR:w6-B"
      },
      {
        "text": "Thursday, \\(13\\) November \\(2031\\)",
        "correct": false,
        "feedback": "Chose Thursday, \\(13\\) November \\(2031\\). Counted Friday \\(24\\) October as the first of the \\(21\\) days, so only \\(20\\) days were added: \\(24 + 20 = 44\\) and \\(44 − 31 = 13\\). The \\(21\\) days start the next day, giving Friday, \\(14\\) November \\(2031\\).",
        "misconceptionId": "G4-CALENDAR:w6-C"
      },
      {
        "text": "Friday, \\(14\\) November \\(2031\\)",
        "correct": true,
        "feedback": "Correct. Three weeks is \\(3 × 7 = 21\\) days, and \\(24 + 21 = 45\\). October has \\(31\\) days, so \\(45 − 31 = 14\\) and the date is \\(14\\) November, which is also a Friday, because \\(3\\) weeks is a whole number of weeks."
      }
    ],
    "retryHint": "Change the weeks into days first, then move into the next month when the date goes past the last day of October.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:w6-A",
        "description": "Chose Saturday, \\(15\\) November \\(2031\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added \\(3\\) weeks as \\(21\\) days to \\(24\\) and then took October as \\(30\\) days, so \\(24 + 21 = 45\\) and \\(45 − 30 = 15\\).",
        "remediation": "October has \\(31\\) days, so \\(45 − 31 = 14\\) and the day is Friday, \\(14\\) November \\(2031\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:w6-B",
        "description": "Chose Monday, \\(27\\) October \\(2031\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added \\(3\\) days instead of \\(3\\) weeks to the date \\(24\\).",
        "remediation": "Three weeks is \\(3 × 7 = 21\\) days, which gives Friday, \\(14\\) November \\(2031\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:w6-C",
        "description": "Chose Thursday, \\(13\\) November \\(2031\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted Friday \\(24\\) October as the first of the \\(21\\) days, so only \\(20\\) days were added: \\(24 + 20 = 44\\) and \\(44 − 31 = 13\\).",
        "remediation": "The \\(21\\) days start the next day, giving Friday, \\(14\\) November \\(2031\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "Asha's homework took \\(88\\) minutes. Dev's homework took \\(1\\) hour \\(25\\) minutes. How many minutes longer did Asha's homework take than Dev's?",
    "options": [
      {
        "text": "\\(3\\) minutes",
        "correct": true,
        "feedback": "Correct. Dev's \\(1\\) hour \\(25\\) minutes is \\(60 + 25 = 85\\) minutes, and \\(88 − 85 = 3\\), so Asha worked \\(3\\) minutes longer."
      },
      {
        "text": "\\(37\\) minutes",
        "correct": false,
        "feedback": "Chose \\(37\\) minutes. Wrote \\(1\\) hour \\(25\\) minutes as \\(125\\) minutes by putting \\(1\\) and \\(25\\) side by side and took \\(88\\) from it. One hour is \\(60\\) minutes, so Dev worked \\(85\\) minutes and \\(88 − 85 = 3\\) minutes.",
        "misconceptionId": "G4-TIME:w7-B"
      },
      {
        "text": "\\(63\\) minutes",
        "correct": false,
        "feedback": "Chose \\(63\\) minutes. Compared \\(88\\) with only the \\(25\\) minutes and dropped Dev's whole hour. Dev worked \\(85\\) minutes in all, so the gap is \\(88 − 85 = 3\\) minutes.",
        "misconceptionId": "G4-TIME:w7-C"
      },
      {
        "text": "\\(13\\) minutes",
        "correct": false,
        "feedback": "Chose \\(13\\) minutes. Counted Dev's hour as \\(50\\) minutes and so took \\(75\\) minutes from \\(88\\). An hour is \\(60\\) minutes, so Dev worked \\(85\\) minutes and the gap is \\(3\\) minutes.",
        "misconceptionId": "G4-TIME:w7-D"
      }
    ],
    "retryHint": "Change \\(1\\) hour \\(25\\) minutes into minutes first, then compare it with \\(88\\) minutes.",
    "backward": "Converting larger to smaller units, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w7-B",
        "description": "Chose \\(37\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote \\(1\\) hour \\(25\\) minutes as \\(125\\) minutes by putting \\(1\\) and \\(25\\) side by side and took \\(88\\) from it.",
        "remediation": "One hour is \\(60\\) minutes, so Dev worked \\(85\\) minutes and \\(88 − 85 = 3\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:w7-C",
        "description": "Chose \\(63\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared \\(88\\) with only the \\(25\\) minutes and dropped Dev's whole hour.",
        "remediation": "Dev worked \\(85\\) minutes in all, so the gap is \\(88 − 85 = 3\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:w7-D",
        "description": "Chose \\(13\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted Dev's hour as \\(50\\) minutes and so took \\(75\\) minutes from \\(88\\).",
        "remediation": "An hour is \\(60\\) minutes, so Dev worked \\(85\\) minutes and the gap is \\(3\\) minutes."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "A school fee is ₹ \\(350\\) for each month. Meena's family pays ₹ \\(3150\\) at one time to cover whole months, starting with June \\(2031\\). On which date does the last month covered end?",
    "options": [
      {
        "text": "\\(28\\) February \\(2032\\)",
        "correct": false,
        "feedback": "Chose \\(28\\) February \\(2032\\). Found the ninth month correctly but used \\(28\\) days for February. \\(2032\\) is a leap year, so February has \\(29\\) days.",
        "misconceptionId": "G4-CALENDAR:w8-A"
      },
      {
        "text": "\\(29\\) February \\(2032\\)",
        "correct": true,
        "feedback": "Correct. The number of months paid is \\(3150 ÷ 350 = 9\\). Counting June \\(2031\\) as the first month, the ninth is February \\(2032\\), and \\(2032\\) is a leap year, so it ends on \\(29\\) February \\(2032\\)."
      },
      {
        "text": "\\(31\\) March \\(2032\\)",
        "correct": false,
        "feedback": "Chose \\(31\\) March \\(2032\\). Added \\(9\\) months to June, so June itself was left out and the count ended a month late. June counts as the first month, so the ninth is February.",
        "misconceptionId": "G4-CALENDAR:w8-C"
      },
      {
        "text": "\\(30\\) September \\(2031\\)",
        "correct": false,
        "feedback": "Chose \\(30\\) September \\(2031\\). Read the \\(9\\) months as month number \\(9\\) of the year, September. The nine months run from June \\(2031\\) and end in February \\(2032\\).",
        "misconceptionId": "G4-CALENDAR:w8-D"
      }
    ],
    "retryHint": "Share the whole payment into months first, then count the months on from June, counting June as the first.",
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "In Chapter 12 several measures, including time, are combined in one problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:w8-A",
        "description": "Chose \\(28\\) February \\(2032\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Found the ninth month correctly but used \\(28\\) days for February.",
        "remediation": "\\(2032\\) is a leap year, so February has \\(29\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:w8-C",
        "description": "Chose \\(31\\) March \\(2032\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added \\(9\\) months to June, so June itself was left out and the count ended a month late.",
        "remediation": "June counts as the first month, so the ninth is February."
      },
      {
        "misconceptionId": "G4-CALENDAR:w8-D",
        "description": "Chose \\(30\\) September \\(2031\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Read the \\(9\\) months as month number \\(9\\) of the year, September.",
        "remediation": "The nine months run from June \\(2031\\) and end in February \\(2032\\)."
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
    "question": "The temple clock shows \\(20\\) minutes to \\(8\\) in the evening. Priya says it shows \\(8{:}20\\) p.m., but she made two mistakes in reading the time. What time does the clock really show?",
    "options": [
      {
        "text": "\\(7{:}20\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}20\\) p.m. Corrected the hour to \\(7\\) but kept the \\(20\\) as minutes past. To means minutes still to go, so that mistake is still there.",
        "misconceptionId": "G4-TIME:d1-A"
      },
      {
        "text": "\\(7{:}40\\) p.m.",
        "correct": true,
        "feedback": "Correct. Twenty minutes to \\(8\\) is \\(20\\) minutes before \\(8\\), which is \\(60 − 20 = 40\\) minutes past \\(7\\), so Priya's two mistakes are the hour and the minutes, and the time is \\(7{:}40\\) p.m."
      },
      {
        "text": "\\(8{:}40\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}40\\) p.m. Corrected the minutes to \\(40\\) but kept the hour as \\(8\\). The clock has not reached \\(8\\), so the hour is \\(7\\).",
        "misconceptionId": "G4-CLOCKREAD:d1-C"
      },
      {
        "text": "\\(6{:}40\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}40\\) p.m. Corrected the minutes to \\(40\\) and then took the hour back twice, from \\(8\\) to \\(6\\). The hour goes back only once, to \\(7\\), because \\(40\\) minutes past \\(7\\) is just before \\(8\\).",
        "misconceptionId": "G4-CLOCKREAD:d1-D"
      }
    ],
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d1-A",
        "description": "Chose \\(7{:}20\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Corrected the hour to \\(7\\) but kept the \\(20\\) as minutes past.",
        "remediation": "To means minutes still to go, so that mistake is still there."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d1-C",
        "description": "Chose \\(8{:}40\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Corrected the minutes to \\(40\\) but kept the hour as \\(8\\).",
        "remediation": "The clock has not reached \\(8\\), so the hour is \\(7\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d1-D",
        "description": "Chose \\(6{:}40\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Corrected the minutes to \\(40\\) and then took the hour back twice, from \\(8\\) to \\(6\\).",
        "remediation": "The hour goes back only once, to \\(7\\), because \\(40\\) minutes past \\(7\\) is just before \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "A school trip goes by bus and then by train. Bus: leaves school at \\(06{:}14\\), reaches the station at \\(08{:}09\\), ticket ₹ \\(35\\); train: leaves the station at \\(08{:}41\\), reaches the town at \\(10{:}54\\), ticket ₹ \\(60\\). What are the total time from leaving school to reaching the town and the total cost of the two tickets?",
    "options": [
      {
        "text": "\\(280\\) minutes and ₹ \\(95\\)",
        "correct": true,
        "feedback": "Correct. The bus ride is \\(115\\) minutes, the wait is \\(32\\), and the train ride is \\(133\\), so \\(115 + 32 + 133 = 280\\) minutes; the tickets cost \\(35 + 60\\) = ₹ \\(95\\)."
      },
      {
        "text": "\\(280\\) minutes and ₹ \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(280\\) minutes and ₹ \\(25\\). Found the time correctly, but took the smaller ticket away from the larger one, \\(60 − 35\\), to get ₹ \\(25\\). The cost of both tickets is added: \\(35 + 60\\) = ₹ \\(95\\).",
        "misconceptionId": "G4-COMPARE:d2-B"
      },
      {
        "text": "\\(248\\) minutes and ₹ \\(95\\)",
        "correct": false,
        "feedback": "Chose \\(248\\) minutes and ₹ \\(95\\). Added the bus ride, \\(115\\) minutes, and the train ride, \\(133\\) minutes, and left out the \\(32\\) minutes of waiting at the station. The whole journey is \\(115 + 32 + 133 = 280\\) minutes.",
        "misconceptionId": "G4-TIME:d2-C"
      },
      {
        "text": "\\(440\\) minutes and ₹ \\(95\\)",
        "correct": false,
        "feedback": "Chose \\(440\\) minutes and ₹ \\(95\\). Worked out \\(1054 − 614\\) as if the times were ordinary numbers, but an hour has \\(60\\) minutes, not \\(100\\). The journey is \\(115 + 32 + 133 = 280\\) minutes.",
        "misconceptionId": "G4-TIME:d2-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "In Chapter 12 several measures, including time, are combined in one problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d2-B",
        "description": "Chose \\(280\\) minutes and ₹ \\(25\\)",
        "rootCause": "Values Not Actually Compared — Found the time correctly, but took the smaller ticket away from the larger one, \\(60 − 35\\), to get ₹ \\(25\\).",
        "remediation": "The cost of both tickets is added: \\(35 + 60\\) = ₹ \\(95\\)."
      },
      {
        "misconceptionId": "G4-TIME:d2-C",
        "description": "Chose \\(248\\) minutes and ₹ \\(95\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the bus ride, \\(115\\) minutes, and the train ride, \\(133\\) minutes, and left out the \\(32\\) minutes of waiting at the station.",
        "remediation": "The whole journey is \\(115 + 32 + 133 = 280\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d2-D",
        "description": "Chose \\(440\\) minutes and ₹ \\(95\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Worked out \\(1054 − 614\\) as if the times were ordinary numbers, but an hour has \\(60\\) minutes, not \\(100\\).",
        "remediation": "The journey is \\(115 + 32 + 133 = 280\\) minutes."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A night train is due to leave at \\(1{:}25\\) a.m. A notice says it will now leave \\(3\\) hours earlier, which is the evening before. What new time does the notice show on the \\(24\\)-hour clock?",
    "options": [
      {
        "text": "\\(10{:}25\\)",
        "correct": false,
        "feedback": "Chose \\(10{:}25\\). Counted back \\(3\\) hours to \\(10{:}25\\) in the evening but wrote it without adding the \\(12\\) hours that p.m. needs. The evening hour \\(10\\) becomes \\(10 + 12\\), which gives \\(22\\).",
        "misconceptionId": "G4-24HOUR:d3-A"
      },
      {
        "text": "\\(04{:}25\\)",
        "correct": false,
        "feedback": "Chose \\(04{:}25\\). Added \\(3\\) hours instead of taking them away, so \\(1 + 3\\) gave \\(4\\). A notice that leaves earlier needs the time to go back.",
        "misconceptionId": "G4-TIME:d3-B"
      },
      {
        "text": "\\(21{:}25\\)",
        "correct": false,
        "feedback": "Chose \\(21{:}25\\). Took \\(3\\) away from \\(24\\) as if the time were \\(00{:}25\\), so \\(24 − 3\\) gave \\(21\\) and the \\(1\\) hour of \\(01{:}25\\) was dropped. The hour \\(1\\) counts as the first step back, and \\(3\\) hours back from \\(01{:}25\\) is \\(22{:}25\\).",
        "misconceptionId": "G4-24HOUR:d3-C"
      },
      {
        "text": "\\(22{:}25\\)",
        "correct": true,
        "feedback": "Correct. Write \\(1{:}25\\) a.m. as \\(01{:}25\\) and go back \\(3\\) hours: \\(1\\) hour back is \\(00{:}25\\), \\(2\\) hours back is \\(23{:}25\\) and \\(3\\) hours back is \\(22{:}25\\). The notice shows \\(22{:}25\\)."
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d3-A",
        "description": "Chose \\(10{:}25\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted back \\(3\\) hours to \\(10{:}25\\) in the evening but wrote it without adding the \\(12\\) hours that p.m. needs.",
        "remediation": "The evening hour \\(10\\) becomes \\(10 + 12\\), which gives \\(22\\)."
      },
      {
        "misconceptionId": "G4-TIME:d3-B",
        "description": "Chose \\(04{:}25\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(3\\) hours instead of taking them away, so \\(1 + 3\\) gave \\(4\\).",
        "remediation": "A notice that leaves earlier needs the time to go back."
      },
      {
        "misconceptionId": "G4-24HOUR:d3-C",
        "description": "Chose \\(21{:}25\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took \\(3\\) away from \\(24\\) as if the time were \\(00{:}25\\), so \\(24 − 3\\) gave \\(21\\) and the \\(1\\) hour of \\(01{:}25\\) was dropped.",
        "remediation": "The hour \\(1\\) counts as the first step back, and \\(3\\) hours back from \\(01{:}25\\) is \\(22{:}25\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Isha's library book was due on \\(24\\) February \\(2028\\). She returned it on \\(6\\) March \\(2028\\). The library charges ₹ \\(2\\) for each day a book is late. What fee does Isha pay?",
    "options": [
      {
        "text": "₹ \\(20\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(20\\). Took February \\(2028\\) as \\(28\\) days, so counted \\(4 + 6 = 10\\) days late. February \\(2028\\) has \\(29\\) days, which gives \\(5 + 6 = 11\\) days late.",
        "misconceptionId": "G4-CALENDAR:d4-A"
      },
      {
        "text": "₹ \\(24\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(24\\). Counted both the due date and the return date, so used \\(12\\) days late instead of \\(11\\). The day the book was due is not a late day.",
        "misconceptionId": "G4-CALENDAR:d4-B"
      },
      {
        "text": "₹ \\(22\\)",
        "correct": true,
        "feedback": "Correct. February \\(2028\\) has \\(29\\) days, so \\(24\\) to \\(29\\) February is \\(5\\) days, and \\(6\\) more in March gives \\(11\\) days late. Then \\(11 × 2\\) = ₹ \\(22\\)."
      },
      {
        "text": "₹ \\(11\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(11\\). Found the \\(11\\) days late but stopped without multiplying by the fee. Each late day costs ₹ \\(2\\), so the fee is larger than the number of days.",
        "misconceptionId": "G4-CALENDAR:d4-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "In Chapter 12 several measures, including time, are combined in one problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d4-A",
        "description": "Chose ₹ \\(20\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took February \\(2028\\) as \\(28\\) days, so counted \\(4 + 6 = 10\\) days late.",
        "remediation": "February \\(2028\\) has \\(29\\) days, which gives \\(5 + 6 = 11\\) days late."
      },
      {
        "misconceptionId": "G4-CALENDAR:d4-B",
        "description": "Chose ₹ \\(24\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted both the due date and the return date, so used \\(12\\) days late instead of \\(11\\).",
        "remediation": "The day the book was due is not a late day."
      },
      {
        "misconceptionId": "G4-CALENDAR:d4-D",
        "description": "Chose ₹ \\(11\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Found the \\(11\\) days late but stopped without multiplying by the fee.",
        "remediation": "Each late day costs ₹ \\(2\\), so the fee is larger than the number of days."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A bus reaches Karimnagar in the afternoon at the time the clock shown tells, after a journey of \\(3\\) hours \\(45\\) minutes. At what time did it leave? Give it on the \\(24\\)-hour clock.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"155.95\" y2=\"102.47\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"168.30\" y2=\"76.51\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(10{:}37\\)",
        "correct": false,
        "feedback": "Chose \\(10{:}37\\). Took \\(3\\) hours off to reach \\(11{:}08\\) and then took \\(8\\) from \\(45\\) to get \\(37\\) minutes, which turns the minutes round. Going back \\(45\\) minutes from \\(11{:}08\\) is \\(8\\) minutes to \\(11{:}00\\) and \\(37\\) more, which reaches \\(10{:}23\\), so the bus left at \\(10{:}23\\).",
        "misconceptionId": "G4-TIME:d5-A"
      },
      {
        "text": "\\(17{:}53\\)",
        "correct": false,
        "feedback": "Chose \\(17{:}53\\). Added \\(3\\) hours \\(45\\) minutes to \\(14{:}08\\) instead of taking them away. The bus left before it arrived, so \\(14{:}08\\) back \\(3\\) hours \\(45\\) minutes is \\(10{:}23\\).",
        "misconceptionId": "G4-CLOCKREAD:d5-B"
      },
      {
        "text": "\\(10{:}23\\)",
        "correct": true,
        "feedback": "Correct. Back \\(3\\) hours from \\(14{:}08\\) is \\(11{:}08\\), and back \\(45\\) minutes is \\(8\\) to reach \\(11{:}00\\) and \\(37\\) more to reach \\(10{:}23\\), so the bus left at \\(10{:}23\\)."
      },
      {
        "text": "\\(11{:}23\\)",
        "correct": false,
        "feedback": "Chose \\(11{:}23\\). Borrowed \\(60\\) minutes to get \\(68 − 45 = 23\\) but did not take \\(1\\) hour off the \\(11\\). The borrowed hour comes from the hours, so the answer is \\(10{:}23\\).",
        "misconceptionId": "G4-TIME:d5-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d5-A",
        "description": "Chose \\(10{:}37\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(3\\) hours off to reach \\(11{:}08\\) and then took \\(8\\) from \\(45\\) to get \\(37\\) minutes, which turns the minutes round.",
        "remediation": "Going back \\(45\\) minutes from \\(11{:}08\\) is \\(8\\) minutes to \\(11{:}00\\) and \\(37\\) more, which reaches \\(10{:}23\\), so the bus left at \\(10{:}23\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d5-B",
        "description": "Chose \\(17{:}53\\)",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Added \\(3\\) hours \\(45\\) minutes to \\(14{:}08\\) instead of taking them away.",
        "remediation": "The bus left before it arrived, so \\(14{:}08\\) back \\(3\\) hours \\(45\\) minutes is \\(10{:}23\\)."
      },
      {
        "misconceptionId": "G4-TIME:d5-D",
        "description": "Chose \\(11{:}23\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Borrowed \\(60\\) minutes to get \\(68 − 45 = 23\\) but did not take \\(1\\) hour off the \\(11\\).",
        "remediation": "The borrowed hour comes from the hours, so the answer is \\(10{:}23\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Lorry \\(1\\) leaves a cement plant at \\(21{:}00\\) on Friday, \\(7\\) March \\(2031\\), and the journey takes \\(8\\) hours. Lorry \\(2\\) leaves at \\(07{:}00\\) on Monday, \\(10\\) March \\(2031\\), and the journey takes \\(9\\) hours. How many hours after Lorry \\(1\\) arrives does Lorry \\(2\\) arrive?",
    "options": [
      {
        "text": "\\(59\\) hours",
        "correct": true,
        "feedback": "Correct. Lorry \\(1\\) arrives at \\(05{:}00\\) on Saturday and Lorry \\(2\\) arrives at \\(16{:}00\\) on Monday. Saturday to Monday is \\(2\\) days, which is \\(2 × 24 = 48\\) hours, and then there are \\(11\\) more hours, so \\(48 + 11 = 59\\) hours."
      },
      {
        "text": "\\(83\\) hours",
        "correct": false,
        "feedback": "Chose \\(83\\) hours. Treated Lorry \\(1\\)'s arrival as \\(05{:}00\\) on Friday, forgetting that it passes midnight and arrives on Saturday. That makes \\(3\\) days, so \\(72 + 11 = 83\\), but the days are \\(2\\), so \\(48 + 11 = 59\\) hours.",
        "misconceptionId": "G4-24HOUR:d6-B"
      },
      {
        "text": "\\(58\\) hours",
        "correct": false,
        "feedback": "Chose \\(58\\) hours. Compared the two leaving times, from \\(21{:}00\\) on Friday to \\(07{:}00\\) on Monday, instead of the two arrival times. The arrivals are \\(05{:}00\\) on Saturday and \\(16{:}00\\) on Monday, which are \\(59\\) hours apart.",
        "misconceptionId": "G4-24HOUR:d6-C"
      },
      {
        "text": "\\(35\\) hours",
        "correct": false,
        "feedback": "Chose \\(35\\) hours. Counted only \\(1\\) day between Saturday and Monday, since only Sunday lies between, so \\(24 + 11 = 35\\). Saturday to Monday is \\(2\\) whole days, so \\(48 + 11 = 59\\) hours.",
        "misconceptionId": "G4-CALENDAR:d6-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d6-B",
        "description": "Chose \\(83\\) hours",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Treated Lorry \\(1\\)'s arrival as \\(05{:}00\\) on Friday, forgetting that it passes midnight and arrives on Saturday.",
        "remediation": "That makes \\(3\\) days, so \\(72 + 11 = 83\\), but the days are \\(2\\), so \\(48 + 11 = 59\\) hours."
      },
      {
        "misconceptionId": "G4-24HOUR:d6-C",
        "description": "Chose \\(58\\) hours",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Compared the two leaving times, from \\(21{:}00\\) on Friday to \\(07{:}00\\) on Monday, instead of the two arrival times.",
        "remediation": "The arrivals are \\(05{:}00\\) on Saturday and \\(16{:}00\\) on Monday, which are \\(59\\) hours apart."
      },
      {
        "misconceptionId": "G4-CALENDAR:d6-D",
        "description": "Chose \\(35\\) hours",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted only \\(1\\) day between Saturday and Monday, since only Sunday lies between, so \\(24 + 11 = 35\\).",
        "remediation": "Saturday to Monday is \\(2\\) whole days, so \\(48 + 11 = 59\\) hours."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "A coach says, \"At half past \\(3\\), the hour hand points exactly at \\(3\\).\" Is the coach right, and why?",
    "options": [
      {
        "text": "Yes, because the hour hand always points at the number named in the time.",
        "correct": false,
        "feedback": "Chose Yes, because the hour hand always points at the number named in the time. Assumed the hour hand stays on the hour number until the next hour. It moves steadily, so after half an hour it has gone half the way to \\(4\\).",
        "misconceptionId": "G4-CLOCKREAD:d7-A"
      },
      {
        "text": "No, because at half past \\(3\\) the hour hand is halfway between \\(3\\) and \\(4\\).",
        "correct": true,
        "feedback": "Correct. In \\(60\\) minutes the hour hand moves from \\(3\\) to \\(4\\), so in half an hour, \\(30\\) minutes, it moves half the way and is halfway between \\(3\\) and \\(4\\)."
      },
      {
        "text": "No, because at half past \\(3\\) the hour hand has already reached \\(4\\).",
        "correct": false,
        "feedback": "Chose No, because at half past \\(3\\) the hour hand has already reached \\(4\\). Rounded the hand up to the next number after the half hour. Half an hour is only half of the way from \\(3\\) to \\(4\\), so it has not reached \\(4\\).",
        "misconceptionId": "G4-TIME:d7-C"
      },
      {
        "text": "Yes, because the hour hand moves only when the minute hand gets back to \\(12\\).",
        "correct": false,
        "feedback": "Chose Yes, because the hour hand moves only when the minute hand gets back to \\(12\\). Pictured the hour hand jumping once an hour. It moves a little all the time, so it has moved halfway after \\(30\\) minutes.",
        "misconceptionId": "G4-CLOCKREAD:d7-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:d7-A",
        "description": "Chose Yes, because the hour hand always points at the number named in the time.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Assumed the hour hand stays on the hour number until the next hour.",
        "remediation": "It moves steadily, so after half an hour it has gone half the way to \\(4\\)."
      },
      {
        "misconceptionId": "G4-TIME:d7-C",
        "description": "Chose No, because at half past \\(3\\) the hour hand has already reached \\(4\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Rounded the hand up to the next number after the half hour.",
        "remediation": "Half an hour is only half of the way from \\(3\\) to \\(4\\), so it has not reached \\(4\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d7-D",
        "description": "Chose Yes, because the hour hand moves only when the minute hand gets back to \\(12\\).",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Pictured the hour hand jumping once an hour.",
        "remediation": "It moves a little all the time, so it has moved halfway after \\(30\\) minutes."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Train \\(41\\) leaves Nagpur at \\(14{:}06\\) and is due at Hyderabad at \\(20{:}16\\); Train \\(43\\) leaves at \\(15{:}21\\) and is due at \\(21{:}09\\). Meera is on Train \\(41\\), which leaves \\(48\\) minutes late, and the journey takes as long as usual. She then needs \\(25\\) minutes to get home from the station. At what time does she reach home?",
    "options": [
      {
        "text": "\\(20{:}41\\)",
        "correct": false,
        "feedback": "Chose \\(20{:}41\\). Left out the \\(48\\) minutes of lateness and added only the \\(25\\) minutes to the due time. The late train reaches the station at \\(21{:}04\\), and \\(25\\) minutes later is \\(21{:}29\\).",
        "misconceptionId": "G4-TIME:d8-A"
      },
      {
        "text": "\\(15{:}19\\)",
        "correct": false,
        "feedback": "Chose \\(15{:}19\\). Added the \\(48\\) minutes late and the \\(25\\) minutes to the leaving time, and skipped the \\(6\\) hours \\(10\\) minutes of the journey. The train leaves at \\(14{:}54\\) and arrives \\(370\\) minutes later, at \\(21{:}04\\).",
        "misconceptionId": "G4-TIME:d8-B"
      },
      {
        "text": "\\(21{:}04\\)",
        "correct": false,
        "feedback": "Chose \\(21{:}04\\). Found when the late train reaches Hyderabad and stopped there. Meera still needs \\(25\\) minutes to get home, so the time is \\(21{:}04\\) plus \\(25\\) minutes, \\(21{:}29\\).",
        "misconceptionId": "G4-STOPPED:d8-C"
      },
      {
        "text": "\\(21{:}29\\)",
        "correct": true,
        "feedback": "Correct. The usual journey is \\(370\\) minutes; the train leaves at \\(14{:}54\\) and arrives \\(370\\) minutes later, at \\(21{:}04\\); then \\(25\\) more minutes is \\(21{:}29\\)."
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d8-A",
        "description": "Chose \\(20{:}41\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Left out the \\(48\\) minutes of lateness and added only the \\(25\\) minutes to the due time.",
        "remediation": "The late train reaches the station at \\(21{:}04\\), and \\(25\\) minutes later is \\(21{:}29\\)."
      },
      {
        "misconceptionId": "G4-TIME:d8-B",
        "description": "Chose \\(15{:}19\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the \\(48\\) minutes late and the \\(25\\) minutes to the leaving time, and skipped the \\(6\\) hours \\(10\\) minutes of the journey.",
        "remediation": "The train leaves at \\(14{:}54\\) and arrives \\(370\\) minutes later, at \\(21{:}04\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:d8-C",
        "description": "Chose \\(21{:}04\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found when the late train reaches Hyderabad and stopped there.",
        "remediation": "Meera still needs \\(25\\) minutes to get home, so the time is \\(21{:}04\\) plus \\(25\\) minutes, \\(21{:}29\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "Ali changes \\(20{:}40\\) on a cinema list to the \\(12\\)-hour clock. He takes \\(10\\) away from \\(20\\) and writes \\(10{:}40\\) p.m. Is Ali right, and what is the correct time?",
    "options": [
      {
        "text": "Yes, because \\(20 − 10\\) is \\(10\\) and the time is after noon.",
        "correct": false,
        "feedback": "Chose Yes. Subtracted \\(10\\) from \\(20\\) as Ali did and trusted the answer. A \\(24\\)-hour hour is changed by taking away \\(12\\), and \\(20 − 12 = 8\\), not \\(10\\).",
        "misconceptionId": "G4-24HOUR:d9-A"
      },
      {
        "text": "No, he should take away \\(12\\), and counting from \\(12\\) to \\(20\\) gives \\(9\\), so the time is \\(9{:}40\\) p.m.",
        "correct": false,
        "feedback": "Chose No, \\(9{:}40\\) p.m. Counted the hours from \\(12\\) up to \\(20\\) including both ends, which gave \\(9\\) numbers. The gap between \\(12\\) and \\(20\\) is \\(20 − 12 = 8\\), so the time is \\(8{:}40\\) p.m.",
        "misconceptionId": "G4-24HOUR:d9-B"
      },
      {
        "text": "No, \\(20{:}40\\) is a morning time, so it is \\(8{:}40\\) a.m.",
        "correct": false,
        "feedback": "Chose No, \\(8{:}40\\) a.m. Took the \\(12\\) away correctly but then read \\(20\\) as a morning hour. An hour of \\(20\\) is after noon, so it takes p.m.",
        "misconceptionId": "G4-24HOUR:d9-C"
      },
      {
        "text": "No, he should take away \\(12\\), so the time is \\(8{:}40\\) p.m.",
        "correct": true,
        "feedback": "Correct. The change from the \\(24\\)-hour clock to the \\(12\\)-hour clock takes away \\(12\\) hours: \\(20 − 12 = 8\\). The time is after noon, so the right time is \\(8{:}40\\) p.m., and Ali took away \\(10\\) by mistake."
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d9-A",
        "description": "Chose Yes, because \\(20 − 10\\) is \\(10\\) and the time is after noon.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Subtracted \\(10\\) from \\(20\\) as Ali did and trusted the answer.",
        "remediation": "A \\(24\\)-hour hour is changed by taking away \\(12\\), and \\(20 − 12 = 8\\), not \\(10\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d9-B",
        "description": "Chose No, he should take away \\(12\\), and counting from \\(12\\) to \\(20\\) gives \\(9\\), so the time is \\(9{:}40\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — \\(9{:}40\\) p.m.",
        "remediation": "Counted the hours from \\(12\\) up to \\(20\\) including both ends, which gave \\(9\\) numbers. The gap between \\(12\\) and \\(20\\) is \\(20 − 12 = 8\\), so the time is \\(8{:}40\\) p.m."
      },
      {
        "misconceptionId": "G4-24HOUR:d9-C",
        "description": "Chose No, \\(20{:}40\\) is a morning time, so it is \\(8{:}40\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — \\(8{:}40\\) a.m.",
        "remediation": "Took the \\(12\\) away correctly but then read \\(20\\) as a morning hour. An hour of \\(20\\) is after noon, so it takes p.m."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Zara says a month can have six Mondays. Is she right, and why?",
    "options": [
      {
        "text": "Yes, because a month of \\(31\\) days has \\(4\\) weeks and \\(3\\) extra days, and each extra day can be a Monday.",
        "correct": false,
        "feedback": "Chose Yes, because of \\(3\\) extra days. Counted each of the \\(3\\) extra days as a Monday. The \\(3\\) extra days are three different weekdays, so at most one is a Monday, which makes \\(5\\) Mondays at most.",
        "misconceptionId": "G4-CALENDAR:d10-A"
      },
      {
        "text": "Yes, because Mondays can fall on the 1st, 6th, 11th, 16th, 21st and 26th.",
        "correct": false,
        "feedback": "Chose Yes, because of the 1st, 6th and so on. Counted Mondays \\(5\\) days apart, as if the week ran from Monday to Friday. Mondays are \\(7\\) days apart, so they fall on \\(1\\), \\(8\\), \\(15\\), \\(22\\) and \\(29\\).",
        "misconceptionId": "G4-CALENDAR:d10-B"
      },
      {
        "text": "No, because six Mondays need at least \\(36\\) days, and no month has more than \\(31\\) days.",
        "correct": true,
        "feedback": "Correct. Six Mondays are \\(5\\) weeks apart in total, so \\(5 × 7 = 35\\) days from the first to the last, which needs at least \\(36\\) days, and a month has at most \\(31\\)."
      },
      {
        "text": "No, because every month has exactly \\(4\\) weeks, so every month has only \\(4\\) Mondays.",
        "correct": false,
        "feedback": "Chose No, because every month has exactly \\(4\\) weeks. Took every month as exactly \\(28\\) days. Months have \\(28\\) to \\(31\\) days, and \\(5\\) Mondays are possible, but six are not.",
        "misconceptionId": "G4-CALENDAR:d10-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d10-A",
        "description": "Chose Yes, because a month of \\(31\\) days has \\(4\\) weeks and \\(3\\) extra days, and each extra day can be a Monday.",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Because of \\(3\\) extra days.",
        "remediation": "Counted each of the \\(3\\) extra days as a Monday. The \\(3\\) extra days are three different weekdays, so at most one is a Monday, which makes \\(5\\) Mondays at most."
      },
      {
        "misconceptionId": "G4-CALENDAR:d10-B",
        "description": "Chose Yes, because Mondays can fall on the 1st, 6th, 11th, 16th, 21st and 26th.",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Because of the 1st, 6th and so on.",
        "remediation": "Counted Mondays \\(5\\) days apart, as if the week ran from Monday to Friday. Mondays are \\(7\\) days apart, so they fall on \\(1\\), \\(8\\), \\(15\\), \\(22\\) and \\(29\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:d10-D",
        "description": "Chose No, because every month has exactly \\(4\\) weeks, so every month has only \\(4\\) Mondays.",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Because every month has exactly \\(4\\) weeks.",
        "remediation": "Took every month as exactly \\(28\\) days. Months have \\(28\\) to \\(31\\) days, and \\(5\\) Mondays are possible, but six are not."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A cricket match starts at \\(11{:}02\\) a.m. The first innings lasts \\(1\\) hour \\(25\\) minutes, then there is a \\(40\\) minute lunch break, then the second innings lasts \\(1\\) hour \\(20\\) minutes. At what time does the match end?",
    "options": [
      {
        "text": "\\(2{:}27\\) p.m.",
        "correct": true,
        "feedback": "Correct. The parts add up to \\(85 + 40 + 80 = 205\\) minutes, which is \\(3\\) hours \\(25\\) minutes, and \\(11{:}02\\) a.m. plus \\(3\\) hours \\(25\\) minutes is \\(2{:}27\\) p.m."
      },
      {
        "text": "\\(1{:}47\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}47\\) p.m. Added the two innings, \\(85 + 80 = 165\\) minutes, and left out the lunch break. The break is part of the time before the match ends, so the total is \\(205\\) minutes and the end is \\(2{:}27\\) p.m.",
        "misconceptionId": "G4-TIME:d11-B"
      },
      {
        "text": "\\(3{:}07\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}07\\) p.m. Added the \\(40\\) minute break twice, getting \\(245\\) minutes in all. The break comes once, so the total is \\(205\\) minutes and the match ends at \\(2{:}27\\) p.m.",
        "misconceptionId": "G4-TIME:d11-C"
      },
      {
        "text": "\\(1{:}07\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}07\\) p.m. Changed \\(205\\) minutes into \\(2\\) hours \\(5\\) minutes by treating \\(100\\) minutes as an hour. An hour has \\(60\\) minutes, so \\(205\\) minutes is \\(3\\) hours \\(25\\) minutes and the end is \\(2{:}27\\) p.m.",
        "misconceptionId": "G4-TIME:d11-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d11-B",
        "description": "Chose \\(1{:}47\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the two innings, \\(85 + 80 = 165\\) minutes, and left out the lunch break.",
        "remediation": "The break is part of the time before the match ends, so the total is \\(205\\) minutes and the end is \\(2{:}27\\) p.m."
      },
      {
        "misconceptionId": "G4-TIME:d11-C",
        "description": "Chose \\(3{:}07\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the \\(40\\) minute break twice, getting \\(245\\) minutes in all.",
        "remediation": "The break comes once, so the total is \\(205\\) minutes and the match ends at \\(2{:}27\\) p.m."
      },
      {
        "misconceptionId": "G4-TIME:d11-D",
        "description": "Chose \\(1{:}07\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Changed \\(205\\) minutes into \\(2\\) hours \\(5\\) minutes by treating \\(100\\) minutes as an hour.",
        "remediation": "An hour has \\(60\\) minutes, so \\(205\\) minutes is \\(3\\) hours \\(25\\) minutes and the end is \\(2{:}27\\) p.m."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "A library book is borrowed on \\(22\\) February \\(2028\\) and must be returned \\(14\\) days later. Sunil says it is due back on \\(8\\) March \\(2028\\). Is Sunil right, and why?",
    "options": [
      {
        "text": "Yes, because February has \\(28\\) days, so \\(22 + 14 = 36\\) and \\(36 − 28 = 8\\), which is \\(8\\) March.",
        "correct": false,
        "feedback": "Chose Yes, with a \\(28\\)-day February. Took \\(28\\) days for February and left out the leap day, because \\(2028\\) is a leap year. With \\(29\\) days, \\(36 − 29 = 7\\), so the date is \\(7\\) March.",
        "misconceptionId": "G4-CALENDAR:d12-A"
      },
      {
        "text": "No, because \\(2028\\) is a leap year, so February has \\(29\\) days and \\(22 + 14 = 36\\) and \\(36 − 29 = 7\\), which is \\(7\\) March.",
        "correct": true,
        "feedback": "Correct. \\(2028\\) is a leap year, so February has \\(29\\) days. From \\(22\\) February, \\(7\\) days reach \\(29\\) February and \\(7\\) more reach \\(7\\) March, so \\(7 + 7 = 14\\) and the due date is \\(7\\) March."
      },
      {
        "text": "Yes, because February has \\(29\\) days, so \\(22 + 14 = 36\\) and \\(36 − 29 = 7\\), and the borrowing day counts too, which makes \\(8\\) March.",
        "correct": false,
        "feedback": "Chose Yes, with the borrowing day counted. Added one more day for the day of borrowing after already reaching \\(7\\) March. The \\(14\\) days start the day after borrowing, so the due date is \\(7\\) March.",
        "misconceptionId": "G4-CALENDAR:d12-C"
      },
      {
        "text": "No, because every month has \\(30\\) days, so \\(22 + 14 = 36\\) and \\(36 − 30 = 6\\), which is \\(6\\) March.",
        "correct": false,
        "feedback": "Chose No, with \\(30\\) days in every month. Used \\(30\\) for the length of February, so \\(36 − 30 = 6\\). February in \\(2028\\) has \\(29\\) days, which gives \\(7\\) March.",
        "misconceptionId": "G4-CALENDAR:d12-D"
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d12-A",
        "description": "Chose Yes, because February has \\(28\\) days, so \\(22 + 14 = 36\\) and \\(36 − 28 = 8\\), which is \\(8\\) March.",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — With a \\(28\\)-day February.",
        "remediation": "Took \\(28\\) days for February and left out the leap day, because \\(2028\\) is a leap year. With \\(29\\) days, \\(36 − 29 = 7\\), so the date is \\(7\\) March."
      },
      {
        "misconceptionId": "G4-CALENDAR:d12-C",
        "description": "Chose Yes, because February has \\(29\\) days, so \\(22 + 14 = 36\\) and \\(36 − 29 = 7\\), and the borrowing day counts too, which makes \\(8\\) March.",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — With the borrowing day counted.",
        "remediation": "Added one more day for the day of borrowing after already reaching \\(7\\) March. The \\(14\\) days start the day after borrowing, so the due date is \\(7\\) March."
      },
      {
        "misconceptionId": "G4-CALENDAR:d12-D",
        "description": "Chose No, because every month has \\(30\\) days, so \\(22 + 14 = 36\\) and \\(36 − 30 = 6\\), which is \\(6\\) March.",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — With \\(30\\) days in every month.",
        "remediation": "Used \\(30\\) for the length of February, so \\(36 − 30 = 6\\). February in \\(2028\\) has \\(29\\) days, which gives \\(7\\) March."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The cricket practice clock shows \\(20\\) minutes to \\(5\\) in the afternoon, and practice starts then. Two sessions follow one after the other with no break, each of \\(25\\) minutes. At what time does practice end?",
    "options": [
      {
        "text": "\\(5{:}10\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}10\\) p.m. Read \\(20\\) minutes to \\(5\\) as \\(20\\) minutes past \\(4\\) and added the \\(50\\) minutes of two sessions. To means minutes still to go, so the start is \\(60 − 20 = 40\\) minutes past \\(4\\).",
        "misconceptionId": "G4-CLOCKREAD:d13-A"
      },
      {
        "text": "\\(6{:}10\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}10\\) p.m. Joined the hour \\(5\\) to the \\(20\\) minutes and added the \\(50\\) minutes. The clock has not reached \\(5\\), so the start is in the hour \\(4\\).",
        "misconceptionId": "G4-TIME:d13-B"
      },
      {
        "text": "\\(5{:}30\\) p.m.",
        "correct": true,
        "feedback": "Correct. The clock shows \\(4{:}40\\) p.m., since \\(60 − 20 = 40\\) minutes past \\(4\\). Two sessions take \\(25 + 25 = 50\\) minutes, and \\(40 + 50 = 90\\) minutes is \\(1\\) hour \\(30\\) minutes, so it ends at \\(5{:}30\\) p.m."
      },
      {
        "text": "\\(5{:}05\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}05\\) p.m. Added only one \\(25\\)-minute session to \\(4{:}40\\), so \\(40 + 25 = 65\\) minutes. There are two sessions, \\(25 + 25 = 50\\) minutes, and \\(40 + 50 = 90\\) minutes.",
        "misconceptionId": "G4-TIME:d13-D"
      }
    ],
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:d13-A",
        "description": "Chose \\(5{:}10\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read \\(20\\) minutes to \\(5\\) as \\(20\\) minutes past \\(4\\) and added the \\(50\\) minutes of two sessions.",
        "remediation": "To means minutes still to go, so the start is \\(60 − 20 = 40\\) minutes past \\(4\\)."
      },
      {
        "misconceptionId": "G4-TIME:d13-B",
        "description": "Chose \\(6{:}10\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(5\\) to the \\(20\\) minutes and added the \\(50\\) minutes.",
        "remediation": "The clock has not reached \\(5\\), so the start is in the hour \\(4\\)."
      },
      {
        "misconceptionId": "G4-TIME:d13-D",
        "description": "Chose \\(5{:}05\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added only one \\(25\\)-minute session to \\(4{:}40\\), so \\(40 + 25 = 65\\) minutes.",
        "remediation": "There are two sessions, \\(25 + 25 = 50\\) minutes, and \\(40 + 50 = 90\\) minutes."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Two ways to travel from Nizamabad to Hyderabad. Route A: Bus \\(52\\) leaves Nizamabad at \\(08{:}19\\) and reaches Hyderabad at \\(12{:}04\\). Route B: a train leaves Nizamabad at \\(08{:}31\\) and reaches Kamareddy at \\(10{:}14\\), then Bus \\(8\\) leaves Kamareddy at \\(10{:}35\\) and reaches Hyderabad at \\(12{:}11\\). Divya says Route B takes less time from leaving to arriving. Is she right, and why?",
    "options": [
      {
        "text": "Yes, because Route B takes \\(178\\) minutes in all, which is less than the \\(225\\) minutes of Route A.",
        "correct": false,
        "feedback": "Chose Yes, because of the \\(178\\) minutes. Subtracted the \\(21\\) minutes of waiting at Kamareddy from the two rides, \\(103 + 96 − 21\\), instead of adding them. The wait is part of the journey, so Route B takes \\(103 + 21 + 96 = 220\\) minutes, which is less than \\(225\\), and the \\(178\\) is wrong.",
        "misconceptionId": "G4-TIME:d14-A"
      },
      {
        "text": "Yes, because Route B takes \\(220\\) minutes in all and Route A takes \\(225\\) minutes.",
        "correct": true,
        "feedback": "Correct. Route A takes \\(225\\) minutes; Route B takes \\(103 + 21 + 96 = 220\\) minutes, which is less."
      },
      {
        "text": "No, because Route B has a change, so it must take longer than the direct Route A.",
        "correct": false,
        "feedback": "Chose No, because of the change. Counted the buses and trains instead of finding each total time. Route B takes \\(220\\) minutes in all and Route A takes \\(225\\) minutes, so Route B is quicker.",
        "misconceptionId": "G4-TIME:d14-C"
      },
      {
        "text": "No, because Route B leaves at a later time than Route A.",
        "correct": false,
        "feedback": "Chose No, because of the later leaving time. Compared the two leaving times instead of the two journey times. Route A takes \\(225\\) minutes and Route B takes \\(220\\) minutes, so Route B is quicker.",
        "misconceptionId": "G4-TIME:d14-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d14-A",
        "description": "Chose Yes, because Route B takes \\(178\\) minutes in all, which is less than the \\(225\\) minutes of Route A.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Because of the \\(178\\) minutes.",
        "remediation": "Subtracted the \\(21\\) minutes of waiting at Kamareddy from the two rides, \\(103 + 96 − 21\\), instead of adding them. The wait is part of the journey, so Route B takes \\(103 + 21 + 96 = 220\\) minutes, which is less than \\(225\\), and the \\(178\\) is wrong."
      },
      {
        "misconceptionId": "G4-TIME:d14-C",
        "description": "Chose No, because Route B has a change, so it must take longer than the direct Route A.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Because of the change.",
        "remediation": "Counted the buses and trains instead of finding each total time. Route B takes \\(220\\) minutes in all and Route A takes \\(225\\) minutes, so Route B is quicker."
      },
      {
        "misconceptionId": "G4-TIME:d14-D",
        "description": "Chose No, because Route B leaves at a later time than Route A.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Because of the later leaving time.",
        "remediation": "Compared the two leaving times instead of the two journey times. Route A takes \\(225\\) minutes and Route B takes \\(220\\) minutes, so Route B is quicker."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A cinema list shows the morning show at \\(11{:}25\\) and the last show at \\(9{:}40\\) p.m. Dev says that \\(11{:}25\\) is later in the day than \\(9{:}40\\) p.m. Is Dev right, and why?",
    "options": [
      {
        "text": "No, because \\(9{:}40\\) p.m. is \\(21{:}40\\) and \\(11{:}25\\) is before noon.",
        "correct": true,
        "feedback": "Correct. Write \\(9{:}40\\) p.m. as \\(21{:}40\\) by adding \\(12\\) to \\(9\\). Then \\(11{:}25\\) is a morning time and \\(21{:}40\\) is in the evening, so \\(11{:}25\\) is earlier and Dev is wrong."
      },
      {
        "text": "Yes, because \\(11\\) is greater than \\(9\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(11\\) is greater than \\(9\\). Compared the hour numbers \\(11\\) and \\(9\\) and ignored the p.m. on \\(9{:}40\\). With p.m. the time is \\(21{:}40\\), which is after \\(11{:}25\\).",
        "misconceptionId": "G4-24HOUR:d15-B"
      },
      {
        "text": "Yes, because a \\(24\\)-hour time is always later than a \\(12\\)-hour time.",
        "correct": false,
        "feedback": "Chose Yes, because a \\(24\\)-hour time is always later. Assumed the form of a time decides how late it is. Any time can be written either way, and \\(11{:}25\\) is before noon whatever the form.",
        "misconceptionId": "G4-24HOUR:d15-C"
      },
      {
        "text": "No, because \\(9{:}40\\) p.m. is \\(19{:}40\\), which is after \\(11{:}25\\).",
        "correct": false,
        "feedback": "Chose No with \\(19{:}40\\). Added \\(10\\) to the \\(9\\) instead of \\(12\\) to change \\(9{:}40\\) p.m. into \\(24\\)-hour form. The right addition is \\(9 + 12\\), which gives \\(21\\), so \\(9{:}40\\) p.m. is \\(21{:}40\\).",
        "misconceptionId": "G4-24HOUR:d15-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1, applied to the four-digit times.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d15-B",
        "description": "Chose Yes, because \\(11\\) is greater than \\(9\\).",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Compared the hour numbers \\(11\\) and \\(9\\) and ignored the p.m. on \\(9{:}40\\).",
        "remediation": "With p.m. the time is \\(21{:}40\\), which is after \\(11{:}25\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d15-C",
        "description": "Chose Yes, because a \\(24\\)-hour time is always later than a \\(12\\)-hour time.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Because a \\(24\\)-hour time is always later.",
        "remediation": "Assumed the form of a time decides how late it is. Any time can be written either way, and \\(11{:}25\\) is before noon whatever the form."
      },
      {
        "misconceptionId": "G4-24HOUR:d15-D",
        "description": "Chose No, because \\(9{:}40\\) p.m. is \\(19{:}40\\), which is after \\(11{:}25\\).",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added \\(10\\) to the \\(9\\) instead of \\(12\\) to change \\(9{:}40\\) p.m. into \\(24\\)-hour form.",
        "remediation": "The right addition is \\(9 + 12\\), which gives \\(21\\), so \\(9{:}40\\) p.m. is \\(21{:}40\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The sports-day training plan starts on \\(18\\) March \\(2027\\) and sports day is on \\(9\\) May \\(2027\\). How many weeks and days is it from the start of training to sports day?",
    "options": [
      {
        "text": "\\(7\\) weeks \\(4\\) days",
        "correct": false,
        "feedback": "Chose \\(7\\) weeks \\(4\\) days. Counted both \\(18\\) March and \\(9\\) May, so used \\(53\\) days instead of \\(52\\). The sports day itself is not an extra day when counting the gap.",
        "misconceptionId": "G4-CALENDAR:d16-A"
      },
      {
        "text": "\\(3\\) weeks \\(1\\) day",
        "correct": false,
        "feedback": "Chose \\(3\\) weeks \\(1\\) day. Left out April completely, adding only \\(13 + 9 = 22\\) days. April lies between the two dates and its \\(30\\) days must be counted.",
        "misconceptionId": "G4-CALENDAR:d16-B"
      },
      {
        "text": "\\(7\\) weeks \\(2\\) days",
        "correct": false,
        "feedback": "Chose \\(7\\) weeks \\(2\\) days. Took March as \\(30\\) days, so used \\(12 + 30 + 9 = 51\\) days. March has \\(31\\) days, which leaves \\(13\\) days after the 18th.",
        "misconceptionId": "G4-CALENDAR:d16-C"
      },
      {
        "text": "\\(7\\) weeks \\(3\\) days",
        "correct": true,
        "feedback": "Correct. From \\(18\\) to \\(31\\) March is \\(13\\) days, April has \\(30\\), and May adds \\(9\\), so \\(13 + 30 + 9 = 52\\) days. Then \\(52 = 7 × 7 + 3\\), which is \\(7\\) weeks \\(3\\) days."
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d16-A",
        "description": "Chose \\(7\\) weeks \\(4\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted both \\(18\\) March and \\(9\\) May, so used \\(53\\) days instead of \\(52\\).",
        "remediation": "The sports day itself is not an extra day when counting the gap."
      },
      {
        "misconceptionId": "G4-CALENDAR:d16-B",
        "description": "Chose \\(3\\) weeks \\(1\\) day",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Left out April completely, adding only \\(13 + 9 = 22\\) days.",
        "remediation": "April lies between the two dates and its \\(30\\) days must be counted."
      },
      {
        "misconceptionId": "G4-CALENDAR:d16-C",
        "description": "Chose \\(7\\) weeks \\(2\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took March as \\(30\\) days, so used \\(12 + 30 + 9 = 51\\) days.",
        "remediation": "March has \\(31\\) days, which leaves \\(13\\) days after the 18th."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A night bus leaves in the evening at the time clock A shows and reaches its stop the next morning at the time clock B shows, as the clocks shown tell. How long is the journey?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 270\" width=\"500\" height=\"270\" role=\"img\" aria-label=\"Two analogue clock faces side by side, A on the left and B on the right, each with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time on clock A is to be read from the clock; the time on clock B is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two analogue clock faces side by side, A on the left and B on the right, each with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time on clock A is to be read from the clock; the time on clock B is to be read from the clock</title>\n<rect width=\"500\" height=\"270\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"A\">\n<circle class=\"face\" cx=\"120.00\" cy=\"150.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"94.00\" x2=\"120.00\" y2=\"82.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"88.34\" x2=\"127.11\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"89.35\" x2=\"134.14\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"91.03\" x2=\"141.01\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"93.36\" x2=\"147.66\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"101.50\" x2=\"154.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"99.84\" x2=\"159.97\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"103.93\" x2=\"165.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"108.51\" x2=\"170.53\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"113.56\" x2=\"175.01\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"122.00\" x2=\"178.89\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"124.78\" x2=\"182.12\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"130.84\" x2=\"184.67\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"137.11\" x2=\"186.51\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"143.52\" x2=\"187.63\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"150.00\" x2=\"188.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"156.48\" x2=\"187.63\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"162.89\" x2=\"186.51\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"169.16\" x2=\"184.67\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"175.22\" x2=\"182.12\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"178.00\" x2=\"178.89\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"186.44\" x2=\"175.01\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"191.49\" x2=\"170.53\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"196.07\" x2=\"165.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"200.16\" x2=\"159.97\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"198.50\" x2=\"154.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"206.64\" x2=\"147.66\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"208.97\" x2=\"141.01\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"210.65\" x2=\"134.14\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"211.66\" x2=\"127.11\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"206.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"211.66\" x2=\"112.89\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"210.65\" x2=\"105.86\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"208.97\" x2=\"98.99\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"206.64\" x2=\"92.34\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"198.50\" x2=\"86.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"200.16\" x2=\"80.03\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"196.07\" x2=\"74.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"191.49\" x2=\"69.47\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"186.44\" x2=\"64.99\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"178.00\" x2=\"61.11\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"175.22\" x2=\"57.88\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"169.16\" x2=\"55.33\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"162.89\" x2=\"53.49\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"156.48\" x2=\"52.37\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"150.00\" x2=\"52.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"143.52\" x2=\"52.37\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"137.11\" x2=\"53.49\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"130.84\" x2=\"55.33\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"124.78\" x2=\"57.88\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"122.00\" x2=\"61.11\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"113.56\" x2=\"64.99\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"108.51\" x2=\"69.47\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"103.93\" x2=\"74.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"99.84\" x2=\"80.03\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"101.50\" x2=\"86.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"93.36\" x2=\"92.34\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"91.03\" x2=\"98.99\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"89.35\" x2=\"105.86\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"88.34\" x2=\"112.89\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"239.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"71.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"150.00\" x2=\"83.46\" y2=\"133.73\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"150.00\" x2=\"58.18\" y2=\"129.91\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"150.00\" r=\"5\" fill=\"#1d2a3a\"/>\n<text class=\"label\" x=\"120.00\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">A</text>\n</g>\n<g class=\"clock\" data-clock=\"B\">\n<circle class=\"face\" cx=\"380.00\" cy=\"150.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"380.00\" y1=\"94.00\" x2=\"380.00\" y2=\"82.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"386.48\" y1=\"88.34\" x2=\"387.11\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"392.89\" y1=\"89.35\" x2=\"394.14\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"399.16\" y1=\"91.03\" x2=\"401.01\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"405.22\" y1=\"93.36\" x2=\"407.66\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"408.00\" y1=\"101.50\" x2=\"414.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"416.44\" y1=\"99.84\" x2=\"419.97\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"421.49\" y1=\"103.93\" x2=\"425.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"426.07\" y1=\"108.51\" x2=\"430.53\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"430.16\" y1=\"113.56\" x2=\"435.01\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"428.50\" y1=\"122.00\" x2=\"438.89\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"436.64\" y1=\"124.78\" x2=\"442.12\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"438.97\" y1=\"130.84\" x2=\"444.67\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"440.65\" y1=\"137.11\" x2=\"446.51\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"441.66\" y1=\"143.52\" x2=\"447.63\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"436.00\" y1=\"150.00\" x2=\"448.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"441.66\" y1=\"156.48\" x2=\"447.63\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"440.65\" y1=\"162.89\" x2=\"446.51\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"438.97\" y1=\"169.16\" x2=\"444.67\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"436.64\" y1=\"175.22\" x2=\"442.12\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"428.50\" y1=\"178.00\" x2=\"438.89\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"430.16\" y1=\"186.44\" x2=\"435.01\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"426.07\" y1=\"191.49\" x2=\"430.53\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"421.49\" y1=\"196.07\" x2=\"425.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"416.44\" y1=\"200.16\" x2=\"419.97\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"408.00\" y1=\"198.50\" x2=\"414.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"405.22\" y1=\"206.64\" x2=\"407.66\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"399.16\" y1=\"208.97\" x2=\"401.01\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"392.89\" y1=\"210.65\" x2=\"394.14\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"386.48\" y1=\"211.66\" x2=\"387.11\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"380.00\" y1=\"206.00\" x2=\"380.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"373.52\" y1=\"211.66\" x2=\"372.89\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"367.11\" y1=\"210.65\" x2=\"365.86\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"360.84\" y1=\"208.97\" x2=\"358.99\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"354.78\" y1=\"206.64\" x2=\"352.34\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"352.00\" y1=\"198.50\" x2=\"346.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"343.56\" y1=\"200.16\" x2=\"340.03\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"338.51\" y1=\"196.07\" x2=\"334.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"333.93\" y1=\"191.49\" x2=\"329.47\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"329.84\" y1=\"186.44\" x2=\"324.99\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"331.50\" y1=\"178.00\" x2=\"321.11\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"323.36\" y1=\"175.22\" x2=\"317.88\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"321.03\" y1=\"169.16\" x2=\"315.33\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"319.35\" y1=\"162.89\" x2=\"313.49\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"318.34\" y1=\"156.48\" x2=\"312.37\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"324.00\" y1=\"150.00\" x2=\"312.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"318.34\" y1=\"143.52\" x2=\"312.37\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"319.35\" y1=\"137.11\" x2=\"313.49\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"321.03\" y1=\"130.84\" x2=\"315.33\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"323.36\" y1=\"124.78\" x2=\"317.88\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"331.50\" y1=\"122.00\" x2=\"321.11\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"329.84\" y1=\"113.56\" x2=\"324.99\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"333.93\" y1=\"108.51\" x2=\"329.47\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"338.51\" y1=\"103.93\" x2=\"334.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"343.56\" y1=\"99.84\" x2=\"340.03\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"352.00\" y1=\"101.50\" x2=\"346.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"354.78\" y1=\"93.36\" x2=\"352.34\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"360.84\" y1=\"91.03\" x2=\"358.99\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"367.11\" y1=\"89.35\" x2=\"365.86\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"373.52\" y1=\"88.34\" x2=\"372.89\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"422.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"452.75\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"464.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"452.75\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"422.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"380.00\" y=\"239.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"338.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"307.25\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"296.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"307.25\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"338.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"380.00\" y=\"71.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"380.00\" y1=\"150.00\" x2=\"394.66\" y2=\"187.22\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"380.00\" y1=\"150.00\" x2=\"443.58\" y2=\"163.51\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"380.00\" cy=\"150.00\" r=\"5\" fill=\"#1d2a3a\"/>\n<text class=\"label\" x=\"380.00\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(7\\) hours \\(29\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(21{:}48\\) to midnight is \\(2\\) hours \\(12\\) minutes, and midnight to \\(05{:}17\\) is \\(5\\) hours \\(17\\) minutes, so \\(12 + 17 = 29\\) minutes and \\(2 + 5 = 7\\) hours."
      },
      {
        "text": "\\(7\\) hours \\(17\\) minutes",
        "correct": false,
        "feedback": "Chose \\(7\\) hours \\(17\\) minutes. Counted only \\(2\\) hours from \\(21{:}48\\) to midnight and left out the last \\(12\\) minutes. The time to midnight is \\(2\\) hours \\(12\\) minutes, so the total is \\(7\\) hours \\(29\\) minutes.",
        "misconceptionId": "G4-24HOUR:d17-B"
      },
      {
        "text": "\\(16\\) hours \\(31\\) minutes",
        "correct": false,
        "feedback": "Chose \\(16\\) hours \\(31\\) minutes. Took \\(05{:}17\\) away from \\(21{:}48\\) as if both times were on the same day. The bus passes midnight, so the journey is \\(2\\) hours \\(12\\) minutes to midnight plus \\(5\\) hours \\(17\\) minutes, which is \\(7\\) hours \\(29\\) minutes.",
        "misconceptionId": "G4-24HOUR:d17-C"
      },
      {
        "text": "\\(7\\) hours \\(31\\) minutes",
        "correct": false,
        "feedback": "Chose \\(7\\) hours \\(31\\) minutes. Added the hours \\(2\\) and \\(5\\) and took \\(17\\) from \\(48\\) for the minutes. The minutes are \\(12\\) before midnight and \\(17\\) after, so \\(12 + 17 = 29\\) minutes.",
        "misconceptionId": "G4-TIME:d17-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d17-B",
        "description": "Chose \\(7\\) hours \\(17\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted only \\(2\\) hours from \\(21{:}48\\) to midnight and left out the last \\(12\\) minutes.",
        "remediation": "The time to midnight is \\(2\\) hours \\(12\\) minutes, so the total is \\(7\\) hours \\(29\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:d17-C",
        "description": "Chose \\(16\\) hours \\(31\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took \\(05{:}17\\) away from \\(21{:}48\\) as if both times were on the same day.",
        "remediation": "The bus passes midnight, so the journey is \\(2\\) hours \\(12\\) minutes to midnight plus \\(5\\) hours \\(17\\) minutes, which is \\(7\\) hours \\(29\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d17-D",
        "description": "Chose \\(7\\) hours \\(31\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the hours \\(2\\) and \\(5\\) and took \\(17\\) from \\(48\\) for the minutes.",
        "remediation": "The minutes are \\(12\\) before midnight and \\(17\\) after, so \\(12 + 17 = 29\\) minutes."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "The school's Annual Day fair is on \\(15\\) November \\(2031\\). The planning committee starts work exactly \\(12\\) weeks before the fair. On what date does the planning start?",
    "options": [
      {
        "text": "\\(24\\) August \\(2031\\)",
        "correct": false,
        "feedback": "Chose \\(24\\) August \\(2031\\). Counted \\(15\\) November itself as the first of the \\(84\\) days, so only \\(83\\) days were taken back. The count starts with the day before the fair, which gives \\(23\\) August \\(2031\\).",
        "misconceptionId": "G4-CALENDAR:d18-A"
      },
      {
        "text": "\\(15\\) August \\(2031\\)",
        "correct": false,
        "feedback": "Chose \\(15\\) August \\(2031\\). Changed \\(12\\) weeks into \\(3\\) months and went back \\(3\\) months from \\(15\\) November. Months have different lengths, so \\(12\\) weeks is \\(84\\) days, which ends on \\(23\\) August \\(2031\\).",
        "misconceptionId": "G4-CALENDAR:d18-B"
      },
      {
        "text": "\\(3\\) November \\(2031\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) November \\(2031\\). Took \\(12\\) weeks as \\(12\\) days, so \\(15 − 12 = 3\\) and stayed in November. Each week is \\(7\\) days, so \\(12\\) weeks is \\(84\\) days, and the date is \\(23\\) August \\(2031\\).",
        "misconceptionId": "G4-CALENDAR:d18-C"
      },
      {
        "text": "\\(23\\) August \\(2031\\)",
        "correct": true,
        "feedback": "Correct. \\(12\\) weeks is \\(12 × 7 = 84\\) days. Going back \\(15\\) days reaches \\(31\\) October, \\(31\\) more reach \\(30\\) September, and \\(30\\) more reach \\(31\\) August, which is \\(15 + 31 + 30 = 76\\) days. That leaves \\(84 − 76 = 8\\) days, and \\(8\\) days before \\(31\\) August is \\(23\\) August \\(2031\\)."
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d18-A",
        "description": "Chose \\(24\\) August \\(2031\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted \\(15\\) November itself as the first of the \\(84\\) days, so only \\(83\\) days were taken back.",
        "remediation": "The count starts with the day before the fair, which gives \\(23\\) August \\(2031\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:d18-B",
        "description": "Chose \\(15\\) August \\(2031\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Changed \\(12\\) weeks into \\(3\\) months and went back \\(3\\) months from \\(15\\) November.",
        "remediation": "Months have different lengths, so \\(12\\) weeks is \\(84\\) days, which ends on \\(23\\) August \\(2031\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:d18-C",
        "description": "Chose \\(3\\) November \\(2031\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took \\(12\\) weeks as \\(12\\) days, so \\(15 − 12 = 3\\) and stayed in November.",
        "remediation": "Each week is \\(7\\) days, so \\(12\\) weeks is \\(84\\) days, and the date is \\(23\\) August \\(2031\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The clock shown is the station clock and it shows an early morning time, and the train arrived \\(50\\) minutes earlier. At what time did the train arrive?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"114.78\" y2=\"159.66\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"185.00\" y2=\"120.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(6{:}35\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}35\\) a.m. Subtracted the minutes the wrong way round, \\(50 − 15 = 35\\), and kept the hour \\(6\\). The \\(15\\) minutes cannot be taken from \\(50\\) that way, so the hour must go back by \\(1\\).",
        "misconceptionId": "G4-TIME:d19-A"
      },
      {
        "text": "\\(5{:}25\\) a.m.",
        "correct": true,
        "feedback": "Correct. The clock shows \\(6{:}15\\) a.m. Going back \\(15\\) minutes reaches \\(6\\) o'clock, and \\(50 − 15 = 35\\) more minutes reaches \\(5{:}25\\) a.m."
      },
      {
        "text": "\\(6{:}25\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}25\\) a.m. Took the hour from the number the hour hand is heading towards, \\(7\\), and then went back \\(50\\) minutes. The hour hand has not reached \\(7\\), so the hour is \\(6\\).",
        "misconceptionId": "G4-CLOCKREAD:d19-C"
      },
      {
        "text": "\\(5{:}13\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}13\\) a.m. Read the \\(3\\) as \\(3\\) minutes, so the clock became \\(6{:}03\\), and then went back \\(50\\) minutes. The \\(3\\) is \\(3 × 5 = 15\\) minutes.",
        "misconceptionId": "G4-TIME:d19-D"
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d19-A",
        "description": "Chose \\(6{:}35\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted the minutes the wrong way round, \\(50 − 15 = 35\\), and kept the hour \\(6\\).",
        "remediation": "The \\(15\\) minutes cannot be taken from \\(50\\) that way, so the hour must go back by \\(1\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d19-C",
        "description": "Chose \\(6{:}25\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Took the hour from the number the hour hand is heading towards, \\(7\\), and then went back \\(50\\) minutes.",
        "remediation": "The hour hand has not reached \\(7\\), so the hour is \\(6\\)."
      },
      {
        "misconceptionId": "G4-TIME:d19-D",
        "description": "Chose \\(5{:}13\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Read the \\(3\\) as \\(3\\) minutes, so the clock became \\(6{:}03\\), and then went back \\(50\\) minutes.",
        "remediation": "The \\(3\\) is \\(3 × 5 = 15\\) minutes."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Bus \\(31\\) leaves the bus stand at \\(08{:}26\\) and reaches Nalgonda at \\(11{:}09\\); Bus \\(33\\) leaves at \\(09{:}04\\) and reaches at \\(11{:}21\\). Sunita says Bus \\(33\\) has the shorter journey. Is she right, and why?",
    "options": [
      {
        "text": "Yes, because Bus \\(33\\) leaves later than Bus \\(31\\).",
        "correct": false,
        "feedback": "Chose Yes, because of the later leaving time. Compared the leaving times instead of the journey times. Bus \\(33\\) does have the shorter journey, but because it takes \\(137\\) minutes and Bus \\(31\\) takes \\(163\\) minutes.",
        "misconceptionId": "G4-TIME:d20-A"
      },
      {
        "text": "No, because Bus \\(31\\) takes \\(137\\) minutes and Bus \\(33\\) takes \\(163\\) minutes.",
        "correct": false,
        "feedback": "Chose No, with the two journey times given to the wrong buses. Bus \\(31\\) takes \\(34 + 120 + 9 = 163\\) minutes, and Bus \\(33\\) takes \\(56 + 60 + 21 = 137\\) minutes, so Bus \\(33\\) is shorter.",
        "misconceptionId": "G4-WRONGOP:d20-B"
      },
      {
        "text": "Yes, because Bus \\(33\\) takes \\(137\\) minutes and Bus \\(31\\) takes \\(163\\) minutes.",
        "correct": true,
        "feedback": "Correct. Bus \\(31\\) takes \\(34 + 120 + 9 = 163\\) minutes and Bus \\(33\\) takes \\(56 + 60 + 21 = 137\\) minutes, so Bus \\(33\\) is shorter."
      },
      {
        "text": "No, because Bus \\(33\\) reaches later than Bus \\(31\\).",
        "correct": false,
        "feedback": "Chose No, because of the later arrival. Compared the two arrival times instead of the journey times. Bus \\(33\\) takes \\(137\\) minutes and Bus \\(31\\) takes \\(163\\) minutes, so Bus \\(33\\) has the shorter journey.",
        "misconceptionId": "G4-TIME:d20-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d20-A",
        "description": "Chose Yes, because Bus \\(33\\) leaves later than Bus \\(31\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Because of the later leaving time.",
        "remediation": "Compared the leaving times instead of the journey times. Bus \\(33\\) does have the shorter journey, but because it takes \\(137\\) minutes and Bus \\(31\\) takes \\(163\\) minutes."
      },
      {
        "misconceptionId": "G4-WRONGOP:d20-B",
        "description": "Chose No, because Bus \\(31\\) takes \\(137\\) minutes and Bus \\(33\\) takes \\(163\\) minutes.",
        "rootCause": "Wrong Operation Substituted — With the two journey times given to the wrong buses.",
        "remediation": "Bus \\(31\\) takes \\(34 + 120 + 9 = 163\\) minutes, and Bus \\(33\\) takes \\(56 + 60 + 21 = 137\\) minutes, so Bus \\(33\\) is shorter."
      },
      {
        "misconceptionId": "G4-TIME:d20-D",
        "description": "Chose No, because Bus \\(33\\) reaches later than Bus \\(31\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Because of the later arrival.",
        "remediation": "Compared the two arrival times instead of the journey times. Bus \\(33\\) takes \\(137\\) minutes and Bus \\(31\\) takes \\(163\\) minutes, so Bus \\(33\\) has the shorter journey."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A night flight is due at \\(11{:}50\\) p.m. A notice says it is delayed by \\(3\\) hours. What new time does the notice show on the \\(24\\)-hour clock?",
    "options": [
      {
        "text": "\\(14{:}50\\)",
        "correct": false,
        "feedback": "Chose \\(14{:}50\\). Added \\(3\\) to the hour \\(11\\) before changing p.m. into \\(24\\)-hour form, so \\(11 + 3\\) gave \\(14\\). The p.m. hour should be \\(11 + 12\\), which gives \\(23\\), before the \\(3\\) hours are counted on.",
        "misconceptionId": "G4-24HOUR:d21-A"
      },
      {
        "text": "\\(02{:}50\\)",
        "correct": true,
        "feedback": "Correct. Write \\(11{:}50\\) p.m. as \\(23{:}50\\) and count on \\(3\\) hours: \\(1\\) hour on is \\(00{:}50\\), \\(2\\) hours on is \\(01{:}50\\) and \\(3\\) hours on is \\(02{:}50\\). The notice shows \\(02{:}50\\)."
      },
      {
        "text": "\\(23{:}53\\)",
        "correct": false,
        "feedback": "Chose \\(23{:}53\\). Changed \\(11{:}50\\) p.m. into \\(23{:}50\\) but then added the \\(3\\) to the minutes, so \\(50 + 3\\) gave \\(53\\). Hours of delay go on the hour, and the hour passes midnight.",
        "misconceptionId": "G4-24HOUR:d21-C"
      },
      {
        "text": "\\(03{:}50\\)",
        "correct": false,
        "feedback": "Chose \\(03{:}50\\). Counted on past midnight but counted midnight as an extra hour, so it took \\(4\\) hours, not \\(3\\). Counting on \\(3\\) hours from \\(23{:}50\\) stops at \\(02{:}50\\).",
        "misconceptionId": "G4-24HOUR:d21-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d21-A",
        "description": "Chose \\(14{:}50\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added \\(3\\) to the hour \\(11\\) before changing p.m. into \\(24\\)-hour form, so \\(11 + 3\\) gave \\(14\\).",
        "remediation": "The p.m. hour should be \\(11 + 12\\), which gives \\(23\\), before the \\(3\\) hours are counted on."
      },
      {
        "misconceptionId": "G4-24HOUR:d21-C",
        "description": "Chose \\(23{:}53\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Changed \\(11{:}50\\) p.m. into \\(23{:}50\\) but then added the \\(3\\) to the minutes, so \\(50 + 3\\) gave \\(53\\).",
        "remediation": "Hours of delay go on the hour, and the hour passes midnight."
      },
      {
        "misconceptionId": "G4-24HOUR:d21-D",
        "description": "Chose \\(03{:}50\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted on past midnight but counted midnight as an extra hour, so it took \\(4\\) hours, not \\(3\\).",
        "remediation": "Counting on \\(3\\) hours from \\(23{:}50\\) stops at \\(02{:}50\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Term \\(2\\) opens on \\(18\\) January \\(2028\\). The school exams begin \\(50\\) days after the term opens. On which date do the exams begin?",
    "options": [
      {
        "text": "\\(8\\) March \\(2028\\)",
        "correct": true,
        "feedback": "Correct. From \\(18\\) to \\(31\\) January is \\(13\\) days, leaving \\(50 − 13 = 37\\). February \\(2028\\) has \\(29\\) days, leaving \\(37 − 29 = 8\\), so \\(8\\) March \\(2028\\)."
      },
      {
        "text": "\\(9\\) March \\(2028\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) March \\(2028\\). Took February as \\(28\\) days, forgetting that \\(2028\\) is a leap year. That leaves \\(37 − 28 = 9\\), but February \\(2028\\) has \\(29\\) days.",
        "misconceptionId": "G4-CALENDAR:d22-B"
      },
      {
        "text": "\\(7\\) March \\(2028\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) March \\(2028\\). Counted \\(18\\) January as the first of the \\(50\\) days, so used only \\(49\\) days on. The exams begin \\(50\\) days after the 18th.",
        "misconceptionId": "G4-CALENDAR:d22-C"
      },
      {
        "text": "\\(19\\) February \\(2028\\)",
        "correct": false,
        "feedback": "Chose \\(19\\) February \\(2028\\). Took away all \\(31\\) days of January, \\(50 − 31 = 19\\). Only the \\(13\\) days left after the 18th are in January.",
        "misconceptionId": "G4-CALENDAR:d22-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d22-B",
        "description": "Chose \\(9\\) March \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took February as \\(28\\) days, forgetting that \\(2028\\) is a leap year.",
        "remediation": "That leaves \\(37 − 28 = 9\\), but February \\(2028\\) has \\(29\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:d22-C",
        "description": "Chose \\(7\\) March \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted \\(18\\) January as the first of the \\(50\\) days, so used only \\(49\\) days on.",
        "remediation": "The exams begin \\(50\\) days after the 18th."
      },
      {
        "misconceptionId": "G4-CALENDAR:d22-D",
        "description": "Chose \\(19\\) February \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took away all \\(31\\) days of January, \\(50 − 31 = 19\\).",
        "remediation": "Only the \\(13\\) days left after the 18th are in January."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "Ravi slept for \\(548\\) minutes last night. His sleep goal is \\(9\\) hours. By how many minutes was his sleep different from the goal?",
    "options": [
      {
        "text": "\\(98\\) minutes",
        "correct": false,
        "feedback": "Chose \\(98\\) minutes. Counted \\(9\\) hours as \\(9 × 50 = 450\\) minutes and took that from \\(548\\). An hour has \\(60\\) minutes, so \\(9\\) hours is \\(540\\) minutes and \\(548 − 540 = 8\\) minutes.",
        "misconceptionId": "G4-TIME:d23-A"
      },
      {
        "text": "\\(192\\) minutes",
        "correct": false,
        "feedback": "Chose \\(192\\) minutes. Read \\(548\\) minutes as \\(5\\) hours \\(48\\) minutes and compared that with \\(9\\) hours. \\(548\\) minutes is \\(9\\) hours \\(8\\) minutes, so the difference is \\(8\\) minutes.",
        "misconceptionId": "G4-TIME:d23-B"
      },
      {
        "text": "\\(8\\) minutes",
        "correct": true,
        "feedback": "Correct. \\(548\\) minutes is \\(9 × 60 = 540\\) plus \\(8\\), so \\(9\\) hours \\(8\\) minutes, and that is \\(8\\) minutes more than \\(9\\) hours."
      },
      {
        "text": "\\(52\\) minutes",
        "correct": false,
        "feedback": "Chose \\(52\\) minutes. Rounded the goal of \\(9\\) hours up to \\(10\\) hours and took \\(548\\) from \\(600\\). The goal is \\(9\\) hours, which is \\(540\\) minutes, so \\(548 − 540 = 8\\) minutes.",
        "misconceptionId": "G4-TIME:d23-D"
      }
    ],
    "backward": "Converting larger to smaller units, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d23-A",
        "description": "Chose \\(98\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(9\\) hours as \\(9 × 50 = 450\\) minutes and took that from \\(548\\).",
        "remediation": "An hour has \\(60\\) minutes, so \\(9\\) hours is \\(540\\) minutes and \\(548 − 540 = 8\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d23-B",
        "description": "Chose \\(192\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Read \\(548\\) minutes as \\(5\\) hours \\(48\\) minutes and compared that with \\(9\\) hours.",
        "remediation": "\\(548\\) minutes is \\(9\\) hours \\(8\\) minutes, so the difference is \\(8\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d23-D",
        "description": "Chose \\(52\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Rounded the goal of \\(9\\) hours up to \\(10\\) hours and took \\(548\\) from \\(600\\).",
        "remediation": "The goal is \\(9\\) hours, which is \\(540\\) minutes, so \\(548 − 540 = 8\\) minutes."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "A library book is borrowed on \\(24\\) March \\(2031\\) for \\(14\\) days. It must be back by \\(10{:}30\\) on the day it is due. Anil returns it at \\(15{:}30\\) on \\(9\\) April \\(2031\\). How many hours late is the book?",
    "options": [
      {
        "text": "\\(48\\) hours",
        "correct": false,
        "feedback": "Chose \\(48\\) hours. Counted the \\(2\\) days from \\(7\\) April to \\(9\\) April as \\(2 × 24 = 48\\) hours and left out the extra hours of the clock times. From \\(10{:}30\\) to \\(15{:}30\\) is \\(5\\) more hours, so \\(48 + 5 = 53\\) hours.",
        "misconceptionId": "G4-CALENDAR:d24-A"
      },
      {
        "text": "\\(29\\) hours",
        "correct": false,
        "feedback": "Chose \\(29\\) hours. Took March as \\(30\\) days, so \\(24 + 14 = 38\\) and \\(38 − 30 = 8\\) April for the due date. March has \\(31\\) days, so \\(38 − 31 = 7\\) April and the lateness is \\(48 + 5 = 53\\) hours.",
        "misconceptionId": "G4-CALENDAR:d24-B"
      },
      {
        "text": "\\(77\\) hours",
        "correct": false,
        "feedback": "Chose \\(77\\) hours. Counted \\(7\\), \\(8\\) and \\(9\\) April as \\(3\\) days, so \\(72 + 5 = 77\\). From \\(7\\) April to \\(9\\) April is \\(2\\) days, so \\(48 + 5 = 53\\) hours.",
        "misconceptionId": "G4-CALENDAR:d24-C"
      },
      {
        "text": "\\(53\\) hours",
        "correct": true,
        "feedback": "Correct. The due date is \\(24 + 14 = 38\\), and \\(38 − 31 = 7\\), so \\(7\\) April at \\(10{:}30\\). From \\(7\\) April to \\(9\\) April is \\(2\\) days, which is \\(48\\) hours, and from \\(10{:}30\\) to \\(15{:}30\\) is \\(5\\) hours more, so \\(48 + 5 = 53\\) hours."
      }
    ],
    "backward": "Converting larger to smaller units, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d24-A",
        "description": "Chose \\(48\\) hours",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted the \\(2\\) days from \\(7\\) April to \\(9\\) April as \\(2 × 24 = 48\\) hours and left out the extra hours of the clock times.",
        "remediation": "From \\(10{:}30\\) to \\(15{:}30\\) is \\(5\\) more hours, so \\(48 + 5 = 53\\) hours."
      },
      {
        "misconceptionId": "G4-CALENDAR:d24-B",
        "description": "Chose \\(29\\) hours",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took March as \\(30\\) days, so \\(24 + 14 = 38\\) and \\(38 − 30 = 8\\) April for the due date.",
        "remediation": "March has \\(31\\) days, so \\(38 − 31 = 7\\) April and the lateness is \\(48 + 5 = 53\\) hours."
      },
      {
        "misconceptionId": "G4-CALENDAR:d24-C",
        "description": "Chose \\(77\\) hours",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted \\(7\\), \\(8\\) and \\(9\\) April as \\(3\\) days, so \\(72 + 5 = 77\\).",
        "remediation": "From \\(7\\) April to \\(9\\) April is \\(2\\) days, so \\(48 + 5 = 53\\) hours."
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
    "question": "It is quarter to \\(8\\) in the morning on the kitchen clock, when Amma puts the idli on to steam. She sets a phone alarm for \\(45\\) minutes after that. At what time does the alarm ring?",
    "options": [
      {
        "text": "\\(8{:}15\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}15\\) a.m. Added \\(30\\) minutes to \\(7{:}45\\) by taking \\(45\\) minutes as half an hour. Half an hour is \\(30\\) minutes, so all \\(45\\) minutes must be added.",
        "misconceptionId": "G4-CLOCKREAD:r1-A"
      },
      {
        "text": "\\(7{:}00\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}00\\) a.m. Took the \\(45\\) minutes away instead of adding them. The alarm rings after the idli go on, so the \\(45\\) minutes are added.",
        "misconceptionId": "G4-OPSWAP:r1-B"
      },
      {
        "text": "\\(9{:}00\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}00\\) a.m. Read quarter to \\(8\\) as quarter past \\(8\\) and added \\(45\\) minutes to \\(8{:}15\\). Quarter to \\(8\\) is \\(15\\) minutes before \\(8\\), which is \\(7{:}45\\).",
        "misconceptionId": "G4-CLOCKREAD:r1-C"
      },
      {
        "text": "\\(8{:}30\\) a.m.",
        "correct": true,
        "feedback": "Correct. Quarter to \\(8\\) is \\(7{:}45\\) a.m., since \\(60 − 15 = 45\\) minutes past \\(7\\). Adding \\(45\\) minutes gives \\(90\\) minutes, which is \\(1\\) hour \\(30\\) minutes, so the alarm rings at \\(8{:}30\\) a.m."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the time on a clock and adding minutes that carry over the hour.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:r1-A",
        "description": "Chose \\(8{:}15\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Added \\(30\\) minutes to \\(7{:}45\\) by taking \\(45\\) minutes as half an hour.",
        "remediation": "Half an hour is \\(30\\) minutes, so all \\(45\\) minutes must be added."
      },
      {
        "misconceptionId": "G4-OPSWAP:r1-B",
        "description": "Chose \\(7{:}00\\) a.m.",
        "rootCause": "Wrong Operation Substituted — Took the \\(45\\) minutes away instead of adding them.",
        "remediation": "The alarm rings after the idli go on, so the \\(45\\) minutes are added."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:r1-C",
        "description": "Chose \\(9{:}00\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read quarter to \\(8\\) as quarter past \\(8\\) and added \\(45\\) minutes to \\(8{:}15\\).",
        "remediation": "Quarter to \\(8\\) is \\(15\\) minutes before \\(8\\), which is \\(7{:}45\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "A film is due to start at \\(14{:}56\\) but starts \\(29\\) minutes late. It has \\(2\\) hours \\(21\\) minutes of film and an interval of \\(15\\) minutes. Teja then needs \\(20\\) minutes to walk from the hall to the bus stand. At what time does he reach the bus stand?",
    "options": [
      {
        "text": "\\(18{:}06\\)",
        "correct": false,
        "feedback": "Chose \\(18{:}06\\). Left out the interval of \\(15\\) minutes. The film starts at \\(15{:}25\\), the film ends at \\(17{:}46\\), the interval makes it \\(18{:}01\\), and the walk makes it \\(18{:}21\\).",
        "misconceptionId": "G4-TIME:r2-A"
      },
      {
        "text": "\\(18{:}21\\)",
        "correct": true,
        "feedback": "Correct. The late start is \\(15{:}25\\); \\(141\\) minutes of film makes \\(17{:}46\\), the interval makes \\(18{:}01\\), and the walk makes \\(18{:}21\\)."
      },
      {
        "text": "\\(19{:}41\\)",
        "correct": false,
        "feedback": "Chose \\(19{:}41\\). Wrote \\(2\\) hours \\(21\\) minutes as \\(221\\) minutes, but \\(2\\) hours is \\(120\\) minutes, so it is \\(141\\) minutes. From \\(15{:}25\\) the film ends at \\(17{:}46\\), and the interval and the walk give \\(18{:}21\\).",
        "misconceptionId": "G4-TIME:r2-C"
      },
      {
        "text": "\\(17{:}52\\)",
        "correct": false,
        "feedback": "Chose \\(17{:}52\\). Left out the \\(29\\) minutes of lateness and started from the due time. The late start is \\(15{:}25\\), and \\(141\\) minutes of film, \\(15\\) of interval and \\(20\\) of walking take it to \\(18{:}21\\).",
        "misconceptionId": "G4-TIME:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the new time when a service runs late and a further wait follows.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:r2-A",
        "description": "Chose \\(18{:}06\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Left out the interval of \\(15\\) minutes.",
        "remediation": "The film starts at \\(15{:}25\\), the film ends at \\(17{:}46\\), the interval makes it \\(18{:}01\\), and the walk makes it \\(18{:}21\\)."
      },
      {
        "misconceptionId": "G4-TIME:r2-C",
        "description": "Chose \\(19{:}41\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote \\(2\\) hours \\(21\\) minutes as \\(221\\) minutes, but \\(2\\) hours is \\(120\\) minutes, so it is \\(141\\) minutes.",
        "remediation": "From \\(15{:}25\\) the film ends at \\(17{:}46\\), and the interval and the walk give \\(18{:}21\\)."
      },
      {
        "misconceptionId": "G4-TIME:r2-D",
        "description": "Chose \\(17{:}52\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Left out the \\(29\\) minutes of lateness and started from the due time.",
        "remediation": "The late start is \\(15{:}25\\), and \\(141\\) minutes of film, \\(15\\) of interval and \\(20\\) of walking take it to \\(18{:}21\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A bus to Chennai is delayed by \\(4\\) hours and now leaves at \\(2{:}40\\) a.m. At what time was it first due to leave, on the \\(24\\)-hour clock?",
    "options": [
      {
        "text": "\\(06{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(06{:}40\\). Added the \\(4\\) hours to \\(02{:}40\\) instead of taking them away, so \\(2 + 4\\) gave \\(6\\). A delay moves the bus later, so the first time is earlier than \\(02{:}40\\).",
        "misconceptionId": "G4-24HOUR:r3-A"
      },
      {
        "text": "\\(00{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}40\\). Went back only \\(2\\) hours, as far as midnight, and stopped there. The other \\(2\\) hours carry on into the evening before, and \\(4\\) hours back from \\(02{:}40\\) is \\(22{:}40\\).",
        "misconceptionId": "G4-24HOUR:r3-B"
      },
      {
        "text": "\\(22{:}40\\)",
        "correct": true,
        "feedback": "Correct. Write \\(2{:}40\\) a.m. as \\(02{:}40\\) and go back \\(4\\) hours: \\(1\\) hour back is \\(01{:}40\\), \\(2\\) hours back is \\(00{:}40\\), \\(3\\) hours back is \\(23{:}40\\) and \\(4\\) hours back is \\(22{:}40\\). The bus was first due at \\(22{:}40\\)."
      },
      {
        "text": "\\(21{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(21{:}40\\). Counted the midnight hour as two hours, so the count of \\(4\\) hours went one hour too far back. Midnight is passed once, and \\(4\\) hours back from \\(02{:}40\\) is \\(22{:}40\\).",
        "misconceptionId": "G4-24HOUR:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for going back hours across midnight from an early morning time on the \\(24\\)-hour clock.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r3-A",
        "description": "Chose \\(06{:}40\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added the \\(4\\) hours to \\(02{:}40\\) instead of taking them away, so \\(2 + 4\\) gave \\(6\\).",
        "remediation": "A delay moves the bus later, so the first time is earlier than \\(02{:}40\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r3-B",
        "description": "Chose \\(00{:}40\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Went back only \\(2\\) hours, as far as midnight, and stopped there.",
        "remediation": "The other \\(2\\) hours carry on into the evening before, and \\(4\\) hours back from \\(02{:}40\\) is \\(22{:}40\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r3-D",
        "description": "Chose \\(21{:}40\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted the midnight hour as two hours, so the count of \\(4\\) hours went one hour too far back.",
        "remediation": "Midnight is passed once, and \\(4\\) hours back from \\(02{:}40\\) is \\(22{:}40\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The school fair is on \\(15\\) September \\(2027\\) and sports day is on \\(5\\) November \\(2027\\). How many weeks and days are there from the school fair to sports day?",
    "options": [
      {
        "text": "\\(7\\) weeks \\(2\\) days",
        "correct": true,
        "feedback": "Correct. From \\(15\\) to \\(30\\) September is \\(15\\) days, October has \\(31\\), and November adds \\(5\\), so \\(15 + 31 + 5 = 51\\) days. Then \\(51 = 7 × 7 + 2\\), which is \\(7\\) weeks \\(2\\) days."
      },
      {
        "text": "\\(7\\) weeks \\(3\\) days",
        "correct": false,
        "feedback": "Chose \\(7\\) weeks \\(3\\) days. Counted both the school fair and sports day, so used \\(52\\) days instead of \\(51\\). The gap between two dates counts from one of them and not both.",
        "misconceptionId": "G4-CALENDAR:r4-B"
      },
      {
        "text": "\\(7\\) weeks \\(1\\) day",
        "correct": false,
        "feedback": "Chose \\(7\\) weeks \\(1\\) day. Took October as \\(30\\) days, so used \\(15 + 30 + 5 = 50\\) days. October has \\(31\\) days.",
        "misconceptionId": "G4-CALENDAR:r4-C"
      },
      {
        "text": "\\(5\\) weeks \\(6\\) days",
        "correct": false,
        "feedback": "Chose \\(5\\) weeks \\(6\\) days. Subtracted the dates \\(15 − 5 = 10\\) and then added October's \\(31\\) days, giving \\(41\\). The days left in September are \\(30 − 15 = 15\\), and November adds \\(5\\) days.",
        "misconceptionId": "G4-CALENDAR:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the weeks and days between two dates in different months.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r4-B",
        "description": "Chose \\(7\\) weeks \\(3\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted both the school fair and sports day, so used \\(52\\) days instead of \\(51\\).",
        "remediation": "The gap between two dates counts from one of them and not both."
      },
      {
        "misconceptionId": "G4-CALENDAR:r4-C",
        "description": "Chose \\(7\\) weeks \\(1\\) day",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took October as \\(30\\) days, so used \\(15 + 30 + 5 = 50\\) days.",
        "remediation": "October has \\(31\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:r4-D",
        "description": "Chose \\(5\\) weeks \\(6\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Subtracted the dates \\(15 − 5 = 10\\) and then added October's \\(31\\) days, giving \\(41\\).",
        "remediation": "The days left in September are \\(30 − 15 = 15\\), and November adds \\(5\\) days."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A film starts at \\(15{:}04\\). The first half runs for \\(1\\) hour \\(36\\) minutes, then there is a \\(15\\) minute interval, then the second half runs for \\(1\\) hour \\(27\\) minutes. At what time does the film end? Give it on the \\(24\\)-hour clock.",
    "options": [
      {
        "text": "\\(18{:}22\\)",
        "correct": true,
        "feedback": "Correct. The first half, the interval and the second half total \\(96 + 15 + 87 = 198\\) minutes, which is \\(3\\) hours \\(18\\) minutes, and \\(15{:}04\\) plus \\(3\\) hours \\(18\\) minutes is \\(18{:}22\\)."
      },
      {
        "text": "\\(18{:}07\\)",
        "correct": false,
        "feedback": "Chose \\(18{:}07\\). Added the two halves, \\(96 + 87 = 183\\) minutes, and left out the interval. The interval is part of the film show, so the total is \\(198\\) minutes and the end is \\(18{:}22\\).",
        "misconceptionId": "G4-TIME:r5-B"
      },
      {
        "text": "\\(17{:}22\\)",
        "correct": false,
        "feedback": "Chose \\(17{:}22\\). Added the minutes \\(36 + 15 + 27 = 78\\) and wrote \\(18\\) but forgot the \\(1\\) hour they carry. The \\(78\\) minutes make \\(1\\) hour \\(18\\) minutes, so the total is \\(3\\) hours \\(18\\) minutes and the end is \\(18{:}22\\).",
        "misconceptionId": "G4-TIME:r5-C"
      },
      {
        "text": "\\(06{:}22\\)",
        "correct": false,
        "feedback": "Chose \\(06{:}22\\). Worked out \\(6{:}22\\) p.m. correctly but wrote it as \\(06{:}22\\) on the \\(24\\)-hour clock. After noon \\(12\\) is added to the hour, so \\(6{:}22\\) p.m. is \\(18{:}22\\).",
        "misconceptionId": "G4-24HOUR:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding two timed activities with a gap between them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:r5-B",
        "description": "Chose \\(18{:}07\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the two halves, \\(96 + 87 = 183\\) minutes, and left out the interval.",
        "remediation": "The interval is part of the film show, so the total is \\(198\\) minutes and the end is \\(18{:}22\\)."
      },
      {
        "misconceptionId": "G4-TIME:r5-C",
        "description": "Chose \\(17{:}22\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the minutes \\(36 + 15 + 27 = 78\\) and wrote \\(18\\) but forgot the \\(1\\) hour they carry.",
        "remediation": "The \\(78\\) minutes make \\(1\\) hour \\(18\\) minutes, so the total is \\(3\\) hours \\(18\\) minutes and the end is \\(18{:}22\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r5-D",
        "description": "Chose \\(06{:}22\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Worked out \\(6{:}22\\) p.m. correctly but wrote it as \\(06{:}22\\) on the \\(24\\)-hour clock.",
        "remediation": "After noon \\(12\\) is added to the hour, so \\(6{:}22\\) p.m. is \\(18{:}22\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "An exhibition hall stays open day and night from \\(9{:}00\\) p.m. on Wednesday, \\(10\\) September \\(2031\\) until \\(6{:}00\\) a.m. on Saturday, \\(13\\) September \\(2031\\). For how many hours is the hall open?",
    "options": [
      {
        "text": "\\(87\\) hours",
        "correct": false,
        "feedback": "Chose \\(87\\) hours. Added the \\(15\\) hours of the clock gap to the \\(72\\) hours of the whole days instead of taking them away. The end time is earlier in the day than the start time, so \\(72 − 15 = 57\\) hours.",
        "misconceptionId": "G4-CALENDAR:r6-A"
      },
      {
        "text": "\\(57\\) hours",
        "correct": true,
        "feedback": "Correct. \\(9{:}00\\) p.m. is \\(21{:}00\\) and \\(6{:}00\\) a.m. is \\(06{:}00\\). From \\(21{:}00\\) on Wednesday to \\(21{:}00\\) on Saturday is \\(3\\) days, which is \\(3 × 24 = 72\\) hours, and the end is \\(15\\) hours earlier in the day, so \\(72 − 15 = 57\\) hours."
      },
      {
        "text": "\\(69\\) hours",
        "correct": false,
        "feedback": "Chose \\(69\\) hours. Read \\(9{:}00\\) p.m. as \\(09{:}00\\) in the morning, so the clock gap was \\(3\\) hours. The start is \\(21{:}00\\), which makes the gap \\(15\\) hours and the answer \\(72 − 15 = 57\\) hours.",
        "misconceptionId": "G4-24HOUR:r6-C"
      },
      {
        "text": "\\(81\\) hours",
        "correct": false,
        "feedback": "Chose \\(81\\) hours. Counted \\(10\\), \\(11\\), \\(12\\) and \\(13\\) September as \\(4\\) days, so \\(96\\) hours less \\(15\\) is \\(81\\). From Wednesday to Saturday is \\(3\\) days, so \\(72 − 15 = 57\\) hours.",
        "misconceptionId": "G4-CALENDAR:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the hours between two arrivals when each journey crosses midnight and a day count lies between.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r6-A",
        "description": "Chose \\(87\\) hours",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the \\(15\\) hours of the clock gap to the \\(72\\) hours of the whole days instead of taking them away.",
        "remediation": "The end time is earlier in the day than the start time, so \\(72 − 15 = 57\\) hours."
      },
      {
        "misconceptionId": "G4-24HOUR:r6-C",
        "description": "Chose \\(69\\) hours",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Read \\(9{:}00\\) p.m. as \\(09{:}00\\) in the morning, so the clock gap was \\(3\\) hours.",
        "remediation": "The start is \\(21{:}00\\), which makes the gap \\(15\\) hours and the answer \\(72 − 15 = 57\\) hours."
      },
      {
        "misconceptionId": "G4-CALENDAR:r6-D",
        "description": "Chose \\(81\\) hours",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted \\(10\\), \\(11\\), \\(12\\) and \\(13\\) September as \\(4\\) days, so \\(96\\) hours less \\(15\\) is \\(81\\).",
        "remediation": "From Wednesday to Saturday is \\(3\\) days, so \\(72 − 15 = 57\\) hours."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The clock shown is the cricket clock and it shows the moment a \\(20\\)-over innings ends in the afternoon. The innings lasted \\(80\\) minutes. At what time did it start?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"136.90\" y2=\"156.25\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"176.29\" y2=\"87.50\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(3{:}42\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}42\\) p.m. Took the minute numeral \\(2\\) as \\(2\\) minutes, which makes the clock \\(5{:}02\\), and then counted back \\(80\\) minutes from there. The \\(2\\) is \\(2 × 5 = 10\\) minutes.",
        "misconceptionId": "G4-TIME:r7-A"
      },
      {
        "text": "\\(4{:}02\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(4{:}02\\) p.m. Split \\(80\\) minutes into \\(1\\) hour \\(8\\) minutes and went back that much. \\(80\\) minutes is \\(1\\) hour \\(20\\) minutes.",
        "misconceptionId": "G4-TIME:r7-B"
      },
      {
        "text": "\\(3{:}50\\) p.m.",
        "correct": true,
        "feedback": "Correct. The clock shows \\(5{:}10\\) p.m. Going back \\(1\\) hour reaches \\(4{:}10\\) p.m., and going back \\(20\\) more minutes reaches \\(3{:}50\\) p.m."
      },
      {
        "text": "\\(4{:}10\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(4{:}10\\) p.m. Went back only \\(60\\) minutes, one hour, and stopped. \\(80\\) minutes is \\(1\\) hour \\(20\\) minutes, so \\(20\\) more minutes must go back.",
        "misconceptionId": "G4-TIME:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a clock and going back a number of minutes across the hour.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:r7-A",
        "description": "Chose \\(3{:}42\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the minute numeral \\(2\\) as \\(2\\) minutes, which makes the clock \\(5{:}02\\), and then counted back \\(80\\) minutes from there.",
        "remediation": "The \\(2\\) is \\(2 × 5 = 10\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r7-B",
        "description": "Chose \\(4{:}02\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Split \\(80\\) minutes into \\(1\\) hour \\(8\\) minutes and went back that much.",
        "remediation": "\\(80\\) minutes is \\(1\\) hour \\(20\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r7-D",
        "description": "Chose \\(4{:}10\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Went back only \\(60\\) minutes, one hour, and stopped.",
        "remediation": "\\(80\\) minutes is \\(1\\) hour \\(20\\) minutes, so \\(20\\) more minutes must go back."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Class \\(4\\) can reach the science centre in Warangal in two ways. Plan \\(1\\): a direct bus leaves Karimnagar at \\(07{:}42\\) and reaches Warangal at \\(09{:}52\\). Plan \\(2\\): a train leaves Karimnagar at \\(07{:}51\\) and reaches Kazipet at \\(09{:}02\\), then a bus leaves Kazipet at \\(09{:}20\\) and reaches Warangal at \\(09{:}57\\). Meena says Plan \\(2\\) takes less time from leaving to arriving. Is she right, and why?",
    "options": [
      {
        "text": "No, because Plan \\(2\\) takes \\(206\\) minutes in all, which is more than the \\(130\\) minutes of Plan \\(1\\).",
        "correct": false,
        "feedback": "Chose No, because of the \\(206\\) minutes. Worked out \\(957 − 751\\) on the digits alone, which treats each hour as \\(100\\) minutes. From \\(07{:}51\\) to \\(09{:}57\\) is \\(9\\) minutes to \\(08{:}00\\), then \\(60\\), then \\(57\\) more, so Plan \\(2\\) takes \\(126\\) minutes and is quicker.",
        "misconceptionId": "G4-TIME:r8-A"
      },
      {
        "text": "Yes, because Plan \\(2\\) takes \\(71\\) minutes in all, which is less than Plan \\(1\\).",
        "correct": false,
        "feedback": "Chose Yes, because of the \\(71\\) minutes. Found only the train ride from Karimnagar to Kazipet and stopped there, leaving out the wait and the bus ride. Plan \\(2\\) takes \\(71 + 18 + 37 = 126\\) minutes in all, so Meena is right for a different reason.",
        "misconceptionId": "G4-TIME:r8-B"
      },
      {
        "text": "No, because Plan \\(2\\) takes \\(144\\) minutes in all, which is more than the \\(130\\) minutes of Plan \\(1\\).",
        "correct": false,
        "feedback": "Chose No, because of the \\(144\\) minutes. Added the \\(18\\) minutes of waiting at Kazipet two times, \\(71 + 18 + 37 + 18\\). The wait counts once, so Plan \\(2\\) takes \\(126\\) minutes, which is less than \\(130\\), and Meena is right.",
        "misconceptionId": "G4-TIME:r8-C"
      },
      {
        "text": "Yes, because Plan \\(2\\) takes \\(126\\) minutes in all and Plan \\(1\\) takes \\(130\\) minutes.",
        "correct": true,
        "feedback": "Correct. Plan \\(1\\) takes \\(130\\) minutes; Plan \\(2\\) takes \\(71 + 18 + 37 = 126\\) minutes, which is less."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing a direct journey with a journey that has a change, by finding each total time.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:r8-A",
        "description": "Chose No, because Plan \\(2\\) takes \\(206\\) minutes in all, which is more than the \\(130\\) minutes of Plan \\(1\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Because of the \\(206\\) minutes.",
        "remediation": "Worked out \\(957 − 751\\) on the digits alone, which treats each hour as \\(100\\) minutes. From \\(07{:}51\\) to \\(09{:}57\\) is \\(9\\) minutes to \\(08{:}00\\), then \\(60\\), then \\(57\\) more, so Plan \\(2\\) takes \\(126\\) minutes and is quicker."
      },
      {
        "misconceptionId": "G4-TIME:r8-B",
        "description": "Chose Yes, because Plan \\(2\\) takes \\(71\\) minutes in all, which is less than Plan \\(1\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Because of the \\(71\\) minutes.",
        "remediation": "Found only the train ride from Karimnagar to Kazipet and stopped there, leaving out the wait and the bus ride. Plan \\(2\\) takes \\(71 + 18 + 37 = 126\\) minutes in all, so Meena is right for a different reason."
      },
      {
        "misconceptionId": "G4-TIME:r8-C",
        "description": "Chose No, because Plan \\(2\\) takes \\(144\\) minutes in all, which is more than the \\(130\\) minutes of Plan \\(1\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Because of the \\(144\\) minutes.",
        "remediation": "Added the \\(18\\) minutes of waiting at Kazipet two times, \\(71 + 18 + 37 + 18\\). The wait counts once, so Plan \\(2\\) takes \\(126\\) minutes, which is less than \\(130\\), and Meena is right."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "At the school fair the magic show starts at \\(16{:}40\\) and the quiz starts at \\(5{:}15\\) p.m. Kavya says the quiz starts earlier than the magic show. Is Kavya right, and why?",
    "options": [
      {
        "text": "No, because \\(5{:}15\\) p.m. is \\(17{:}15\\), which is after \\(16{:}40\\).",
        "correct": true,
        "feedback": "Correct. Write \\(5{:}15\\) p.m. as \\(17{:}15\\) by adding \\(12\\) to \\(5\\). Then \\(17{:}15\\) is after \\(16{:}40\\), so the quiz starts later and Kavya is wrong."
      },
      {
        "text": "Yes, because \\(5\\) is less than \\(16\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(5\\) is less than \\(16\\). Compared the hour numbers \\(5\\) and \\(16\\) and ignored the p.m. on the quiz. With p.m. the quiz is at \\(17{:}15\\), which is after \\(16{:}40\\).",
        "misconceptionId": "G4-24HOUR:r9-B"
      },
      {
        "text": "Yes, because \\(15\\) minutes is less than \\(40\\) minutes.",
        "correct": false,
        "feedback": "Chose Yes, because \\(15\\) minutes is less than \\(40\\) minutes. Compared only the minutes of the two times and ignored the hours. The hours decide first, and \\(17\\) is more than \\(16\\).",
        "misconceptionId": "G4-TIME:r9-C"
      },
      {
        "text": "No, because \\(16{:}40\\) is \\(6{:}40\\) p.m., which is after \\(5{:}15\\) p.m.",
        "correct": false,
        "feedback": "Chose No with \\(6{:}40\\) p.m. Took \\(10\\) away from the hour \\(16\\) instead of \\(12\\) to change it to \\(12\\)-hour form, so \\(16 − 10\\) gave \\(6\\). The right working is \\(16 − 12 = 4\\), so \\(16{:}40\\) is \\(4{:}40\\) p.m., which is before \\(5{:}15\\) p.m.",
        "misconceptionId": "G4-24HOUR:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about which of two times, one in \\(12\\)-hour form and one in \\(24\\)-hour form, is later.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r9-B",
        "description": "Chose Yes, because \\(5\\) is less than \\(16\\).",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Compared the hour numbers \\(5\\) and \\(16\\) and ignored the p.m. on the quiz.",
        "remediation": "With p.m. the quiz is at \\(17{:}15\\), which is after \\(16{:}40\\)."
      },
      {
        "misconceptionId": "G4-TIME:r9-C",
        "description": "Chose Yes, because \\(15\\) minutes is less than \\(40\\) minutes.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared only the minutes of the two times and ignored the hours.",
        "remediation": "The hours decide first, and \\(17\\) is more than \\(16\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r9-D",
        "description": "Chose No, because \\(16{:}40\\) is \\(6{:}40\\) p.m., which is after \\(5{:}15\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took \\(10\\) away from the hour \\(16\\) instead of \\(12\\) to change it to \\(12\\)-hour form, so \\(16 − 10\\) gave \\(6\\).",
        "remediation": "The right working is \\(16 − 12 = 4\\), so \\(16{:}40\\) is \\(4{:}40\\) p.m., which is before \\(5{:}15\\) p.m."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Rohan starts his science project on \\(15\\) November \\(2027\\). The science fair is \\(52\\) days after he starts. On which date is the science fair?",
    "options": [
      {
        "text": "\\(7\\) January \\(2028\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) January \\(2028\\). Took December as \\(30\\) days, so \\(37 − 30 = 7\\). December has \\(31\\) days.",
        "misconceptionId": "G4-CALENDAR:r10-A"
      },
      {
        "text": "\\(6\\) December \\(2027\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) December \\(2027\\). Found the \\(6\\) correctly but named December, the month just used up, instead of the month after it. The \\(31\\) days of December are all counted, so the date is in January \\(2028\\).",
        "misconceptionId": "G4-CALENDAR:r10-B"
      },
      {
        "text": "\\(6\\) January \\(2028\\)",
        "correct": true,
        "feedback": "Correct. From \\(15\\) to \\(30\\) November is \\(15\\) days, leaving \\(52 − 15 = 37\\). December has \\(31\\) days, leaving \\(37 − 31 = 6\\), so \\(6\\) January \\(2028\\)."
      },
      {
        "text": "\\(5\\) January \\(2028\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) January \\(2028\\). Took November as \\(31\\) days, so \\(16\\) days were left and \\(52 − 16 = 36\\), then \\(36 − 31 = 5\\). November has \\(30\\) days.",
        "misconceptionId": "G4-CALENDAR:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the date a stated number of days later across two month ends.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r10-A",
        "description": "Chose \\(7\\) January \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took December as \\(30\\) days, so \\(37 − 30 = 7\\).",
        "remediation": "December has \\(31\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:r10-B",
        "description": "Chose \\(6\\) December \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Found the \\(6\\) correctly but named December, the month just used up, instead of the month after it.",
        "remediation": "The \\(31\\) days of December are all counted, so the date is in January \\(2028\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:r10-D",
        "description": "Chose \\(5\\) January \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took November as \\(31\\) days, so \\(16\\) days were left and \\(52 − 16 = 36\\), then \\(36 − 31 = 5\\).",
        "remediation": "November has \\(30\\) days."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A family leaves for a night drive in the evening at the time the clock shown tells and arrives at \\(4{:}11\\) a.m. the next morning. How long is the drive?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"36.00\" x2=\"120.00\" y2=\"22.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"27.51\" x2=\"130.24\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"29.03\" x2=\"140.38\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"31.55\" x2=\"150.28\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"35.04\" x2=\"159.86\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"47.25\" x2=\"169.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"44.76\" x2=\"177.60\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"50.89\" x2=\"185.57\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"57.77\" x2=\"192.83\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"65.34\" x2=\"199.28\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"78.00\" x2=\"204.87\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"82.17\" x2=\"209.53\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"91.26\" x2=\"213.20\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"100.66\" x2=\"215.86\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"110.28\" x2=\"217.46\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"204.00\" y1=\"120.00\" x2=\"218.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"129.72\" x2=\"217.46\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"139.34\" x2=\"215.86\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"148.74\" x2=\"213.20\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"157.83\" x2=\"209.53\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"162.00\" x2=\"204.87\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"174.66\" x2=\"199.28\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"182.23\" x2=\"192.83\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"189.11\" x2=\"185.57\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"195.24\" x2=\"177.60\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"192.75\" x2=\"169.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"204.96\" x2=\"159.86\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"208.45\" x2=\"150.28\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"210.97\" x2=\"140.38\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"212.49\" x2=\"130.24\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"204.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"212.49\" x2=\"109.76\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"210.97\" x2=\"99.62\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"208.45\" x2=\"89.72\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"204.96\" x2=\"80.14\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"192.75\" x2=\"71.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"195.24\" x2=\"62.40\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"189.11\" x2=\"54.43\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"182.23\" x2=\"47.17\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"174.66\" x2=\"40.72\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"162.00\" x2=\"35.13\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"157.83\" x2=\"30.47\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"148.74\" x2=\"26.80\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"139.34\" x2=\"24.14\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"129.72\" x2=\"22.54\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"36.00\" y1=\"120.00\" x2=\"22.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"110.28\" x2=\"22.54\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"100.66\" x2=\"24.14\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"91.26\" x2=\"26.80\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"82.17\" x2=\"30.47\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"78.00\" x2=\"35.13\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"65.34\" x2=\"40.72\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"57.77\" x2=\"47.17\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"50.89\" x2=\"54.43\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"44.76\" x2=\"62.40\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"47.25\" x2=\"71.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"35.04\" x2=\"80.14\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"31.55\" x2=\"89.72\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"29.03\" x2=\"99.62\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"27.51\" x2=\"109.76\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"86.54\" y2=\"82.84\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"65.92\" y2=\"194.43\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) hours \\(25\\) minutes",
        "correct": false,
        "feedback": "Chose \\(6\\) hours \\(25\\) minutes. Took \\(4{:}11\\) away from \\(10{:}36\\) as if both times fell on the same day. The drive passes midnight, so it is \\(1\\) hour \\(24\\) minutes to midnight plus \\(4\\) hours \\(11\\) minutes, which is \\(5\\) hours \\(35\\) minutes.",
        "misconceptionId": "G4-CALENDAR:r11-A"
      },
      {
        "text": "\\(5\\) hours \\(35\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(10{:}36\\) p.m. to midnight is \\(1\\) hour \\(24\\) minutes, and midnight to \\(4{:}11\\) a.m. is \\(4\\) hours \\(11\\) minutes, so \\(24 + 11 = 35\\) minutes and \\(1 + 4 = 5\\) hours."
      },
      {
        "text": "\\(5\\) hours \\(47\\) minutes",
        "correct": false,
        "feedback": "Chose \\(5\\) hours \\(47\\) minutes. Added the minutes \\(36\\) and \\(11\\) to get \\(47\\) instead of using the minutes left before midnight. Those are \\(60 − 36 = 24\\), so \\(24 + 11 = 35\\) minutes and the drive is \\(5\\) hours \\(35\\) minutes.",
        "misconceptionId": "G4-24HOUR:r11-C"
      },
      {
        "text": "\\(6\\) hours \\(35\\) minutes",
        "correct": false,
        "feedback": "Chose \\(6\\) hours \\(35\\) minutes. Counted \\(10\\) to \\(12\\) as \\(2\\) hours and then added the \\(24\\) minutes to midnight on top of that. Only \\(1\\) hour \\(24\\) minutes lie before midnight, so the drive is \\(5\\) hours \\(35\\) minutes.",
        "misconceptionId": "G4-24HOUR:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long a night bus journey lasts between two \\(24\\)-hour times across midnight.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r11-A",
        "description": "Chose \\(6\\) hours \\(25\\) minutes",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took \\(4{:}11\\) away from \\(10{:}36\\) as if both times fell on the same day.",
        "remediation": "The drive passes midnight, so it is \\(1\\) hour \\(24\\) minutes to midnight plus \\(4\\) hours \\(11\\) minutes, which is \\(5\\) hours \\(35\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:r11-C",
        "description": "Chose \\(5\\) hours \\(47\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added the minutes \\(36\\) and \\(11\\) to get \\(47\\) instead of using the minutes left before midnight.",
        "remediation": "Those are \\(60 − 36 = 24\\), so \\(24 + 11 = 35\\) minutes and the drive is \\(5\\) hours \\(35\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:r11-D",
        "description": "Chose \\(6\\) hours \\(35\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted \\(10\\) to \\(12\\) as \\(2\\) hours and then added the \\(24\\) minutes to midnight on top of that.",
        "remediation": "Only \\(1\\) hour \\(24\\) minutes lie before midnight, so the drive is \\(5\\) hours \\(35\\) minutes."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "A notice is put up on a school board at \\(09{:}00\\) on \\(26\\) February \\(2032\\) and stays up for \\(100\\) hours. On what date and at what time does it come down?",
    "options": [
      {
        "text": "\\(2\\) March \\(2032\\) at \\(13{:}00\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) March \\(2032\\) at \\(13{:}00\\). Used \\(28\\) days for February, so the \\(4\\) days ran from \\(26\\) February to \\(2\\) March. \\(2032\\) is a leap year, so February has \\(29\\) days and the \\(4\\) days end on \\(1\\) March at \\(13{:}00\\).",
        "misconceptionId": "G4-CALENDAR:r12-A"
      },
      {
        "text": "\\(1\\) March \\(2032\\) at \\(05{:}00\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) March \\(2032\\) at \\(05{:}00\\). Took the \\(4\\) extra hours away from \\(09{:}00\\) instead of adding them on. The extra hours go forward, which gives \\(13{:}00\\) on \\(1\\) March \\(2032\\).",
        "misconceptionId": "G4-24HOUR:r12-B"
      },
      {
        "text": "\\(29\\) February \\(2032\\) at \\(13{:}00\\)",
        "correct": false,
        "feedback": "Chose \\(29\\) February \\(2032\\) at \\(13{:}00\\). Counted \\(26\\) February itself as the first of the \\(4\\) days, so only \\(3\\) days were added. Four whole days from \\(26\\) February reach \\(1\\) March, and then \\(4\\) hours more give \\(13{:}00\\).",
        "misconceptionId": "G4-CALENDAR:r12-C"
      },
      {
        "text": "\\(1\\) March \\(2032\\) at \\(13{:}00\\)",
        "correct": true,
        "feedback": "Correct. \\(100\\) hours is \\(4\\) days and \\(4\\) hours, because \\(4 × 24 = 96\\) and \\(100 − 96 = 4\\). February \\(2032\\) has \\(29\\) days, so \\(4\\) days after \\(26\\) February is \\(1\\) March, and \\(4\\) hours after \\(09{:}00\\) is \\(13{:}00\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for moving a date on across a month end and then adding clock hours to the due time.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r12-A",
        "description": "Chose \\(2\\) March \\(2032\\) at \\(13{:}00\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Used \\(28\\) days for February, so the \\(4\\) days ran from \\(26\\) February to \\(2\\) March.",
        "remediation": "\\(2032\\) is a leap year, so February has \\(29\\) days and the \\(4\\) days end on \\(1\\) March at \\(13{:}00\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r12-B",
        "description": "Chose \\(1\\) March \\(2032\\) at \\(05{:}00\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took the \\(4\\) extra hours away from \\(09{:}00\\) instead of adding them on.",
        "remediation": "The extra hours go forward, which gives \\(13{:}00\\) on \\(1\\) March \\(2032\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:r12-C",
        "description": "Chose \\(29\\) February \\(2032\\) at \\(13{:}00\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted \\(26\\) February itself as the first of the \\(4\\) days, so only \\(3\\) days were added.",
        "remediation": "Four whole days from \\(26\\) February reach \\(1\\) March, and then \\(4\\) hours more give \\(13{:}00\\)."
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
  title: "Time — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Units of time and reading clocks, the 24-hour clock, time intervals in a day, timetables, the calendar, and months, years and time problems — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working backwards from an end time to a start, comparing times written in different ways, and testing whether a statement is true. Many questions join two ideas, so write your working before you choose. It is untimed. Times are written like 7:45 a.m. or, on the 24-hour clock, 15:20. A clock is shown in a picture or described by where its hands point, and a month by one known date and its weekday.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
