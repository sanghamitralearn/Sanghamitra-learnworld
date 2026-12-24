// Time — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch08-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch8TimeL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-8-time";
const CHAPTER_NAME = "Time";
const LEVEL = 4;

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
    "tier": "S",
    "question": "The temple clock shows \\(3{:}15\\) p.m. The station clock shows a time \\(10\\) minutes later. What time does the station clock show?",
    "options": [
      {
        "text": "\\(3{:}25\\) p.m.",
        "correct": true,
        "feedback": "Correct. Later means adding, and \\(15 + 10 = 25\\) minutes past \\(3\\), so \\(3{:}25\\) p.m."
      },
      {
        "text": "\\(3{:}05\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}05\\) p.m. Took \\(10\\) minutes away from \\(3{:}15\\) instead of adding them. The station clock shows a later time, so the \\(10\\) minutes are added.",
        "misconceptionId": "G4-OPSWAP:w1-B"
      },
      {
        "text": "\\(3{:}10\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}10\\) p.m. Used the \\(10\\) as the new minutes and dropped the \\(15\\). The \\(10\\) minutes are added to the \\(15\\) minutes already there.",
        "misconceptionId": "G4-TIME:w1-C"
      },
      {
        "text": "\\(4{:}15\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(4{:}15\\) p.m. Added \\(1\\) to the hour because the \\(10\\) begins with a \\(1\\). The \\(10\\) is minutes, so the hour stays \\(3\\).",
        "misconceptionId": "G4-TIME:w1-D"
      }
    ],
    "retryHint": "Later means the clock has moved on, so add the minutes to the minutes already showing.",
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w1-B",
        "description": "Chose \\(3{:}05\\) p.m.",
        "rootCause": "Wrong Operation Substituted — Took \\(10\\) minutes away from \\(3{:}15\\) instead of adding them.",
        "remediation": "The station clock shows a later time, so the \\(10\\) minutes are added."
      },
      {
        "misconceptionId": "G4-TIME:w1-C",
        "description": "Chose \\(3{:}10\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used the \\(10\\) as the new minutes and dropped the \\(15\\).",
        "remediation": "The \\(10\\) minutes are added to the \\(15\\) minutes already there."
      },
      {
        "misconceptionId": "G4-TIME:w1-D",
        "description": "Chose \\(4{:}15\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(1\\) to the hour because the \\(10\\) begins with a \\(1\\).",
        "remediation": "The \\(10\\) is minutes, so the hour stays \\(3\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "tier": "S",
    "question": "The first bus to Warangal leaves the bus stand at \\(14{:}21\\). The next bus leaves \\(25\\) minutes after the first bus. At what time does the next bus leave?",
    "options": [
      {
        "text": "\\(13{:}56\\)",
        "correct": false,
        "feedback": "Chose \\(13{:}56\\). Took \\(25\\) minutes away from \\(14{:}21\\). The next bus leaves after the first bus, so add \\(25\\) minutes: \\(14{:}21\\) plus \\(25\\) minutes is \\(14{:}46\\).",
        "misconceptionId": "G4-TIME:w2-A"
      },
      {
        "text": "\\(14{:}46\\)",
        "correct": true,
        "feedback": "Correct. The next bus is \\(25\\) minutes after \\(14{:}21\\), and \\(21 + 25 = 46\\), so it leaves at \\(14{:}46\\)."
      },
      {
        "text": "\\(14{:}25\\)",
        "correct": false,
        "feedback": "Chose \\(14{:}25\\). Wrote the \\(25\\) minutes in place of the minutes of the first bus, keeping the hour \\(14\\). The \\(25\\) minutes must be added to \\(21\\), which makes \\(46\\) minutes past \\(14\\), \\(14{:}46\\).",
        "misconceptionId": "G4-TIME:w2-C"
      },
      {
        "text": "\\(14{:}21\\)",
        "correct": false,
        "feedback": "Chose \\(14{:}21\\). Gave the leaving time of the first bus and did not add the \\(25\\) minutes. The next bus is \\(25\\) minutes later, so \\(21 + 25 = 46\\) minutes past \\(14\\), \\(14{:}46\\).",
        "misconceptionId": "G4-TIME:w2-D"
      }
    ],
    "retryHint": "The next bus is later, so add the \\(25\\) minutes to the minutes of \\(14{:}21\\) and keep the hour.",
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w2-A",
        "description": "Chose \\(13{:}56\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(25\\) minutes away from \\(14{:}21\\).",
        "remediation": "The next bus leaves after the first bus, so add \\(25\\) minutes: \\(14{:}21\\) plus \\(25\\) minutes is \\(14{:}46\\)."
      },
      {
        "misconceptionId": "G4-TIME:w2-C",
        "description": "Chose \\(14{:}25\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the \\(25\\) minutes in place of the minutes of the first bus, keeping the hour \\(14\\).",
        "remediation": "The \\(25\\) minutes must be added to \\(21\\), which makes \\(46\\) minutes past \\(14\\), \\(14{:}46\\)."
      },
      {
        "misconceptionId": "G4-TIME:w2-D",
        "description": "Chose \\(14{:}21\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Gave the leaving time of the first bus and did not add the \\(25\\) minutes.",
        "remediation": "The next bus is \\(25\\) minutes later, so \\(21 + 25 = 46\\) minutes past \\(14\\), \\(14{:}46\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "tier": "S",
    "question": "A train and bus board shows a morning bus at \\(09{:}35\\). The night bus leaves exactly \\(12\\) hours after it. Write the night bus time with a.m. or p.m.",
    "options": [
      {
        "text": "\\(9{:}35\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}35\\) a.m. Kept a.m. after moving on \\(12\\) hours, which does not change the label. Twelve hours after a morning time is an evening time, so it takes p.m.",
        "misconceptionId": "G4-24HOUR:w3-A"
      },
      {
        "text": "\\(9{:}47\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}47\\) p.m. Added \\(12\\) to the minutes, so \\(35 + 12\\) gave \\(47\\). Twelve hours change the hour and leave the minutes at \\(35\\).",
        "misconceptionId": "G4-TIME:w3-B"
      },
      {
        "text": "\\(9{:}35\\) p.m.",
        "correct": true,
        "feedback": "Correct. Add \\(12\\) to the hour: \\(9 + 12 = 21\\). That is \\(9\\) in the evening, so the night bus leaves at \\(9{:}35\\) p.m."
      },
      {
        "text": "\\(3{:}35\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}35\\) p.m. Added \\(6\\) hours instead of \\(12\\), so \\(9 + 6\\) gave \\(15\\), which is \\(3\\) in the afternoon. The night bus leaves \\(12\\) hours later, so the hour is \\(9 + 12\\), which gives \\(21\\).",
        "misconceptionId": "G4-24HOUR:w3-D"
      }
    ],
    "retryHint": "Twelve hours later is the same hour on the other half of the day, so only a.m. and p.m. swap.",
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:w3-A",
        "description": "Chose \\(9{:}35\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Kept a.m. after moving on \\(12\\) hours, which does not change the label.",
        "remediation": "Twelve hours after a morning time is an evening time, so it takes p.m."
      },
      {
        "misconceptionId": "G4-TIME:w3-B",
        "description": "Chose \\(9{:}47\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(12\\) to the minutes, so \\(35 + 12\\) gave \\(47\\).",
        "remediation": "Twelve hours change the hour and leave the minutes at \\(35\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:w3-D",
        "description": "Chose \\(3{:}35\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added \\(6\\) hours instead of \\(12\\), so \\(9 + 6\\) gave \\(15\\), which is \\(3\\) in the afternoon.",
        "remediation": "The night bus leaves \\(12\\) hours later, so the hour is \\(9 + 12\\), which gives \\(21\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "tier": "S",
    "question": "The Diwali break is \\(3\\) days. The Pongal break is \\(2\\) days longer than the Diwali break. How many days is the Pongal break?",
    "options": [
      {
        "text": "\\(1\\) day",
        "correct": false,
        "feedback": "Chose \\(1\\) day. Subtracted \\(3 − 2\\) instead of adding. The Pongal break is longer, so its length is more than \\(3\\) days.",
        "misconceptionId": "G4-OPSWAP:w4-A"
      },
      {
        "text": "\\(3\\) days",
        "correct": false,
        "feedback": "Chose \\(3\\) days. Gave the length of the Diwali break and ignored the \\(2\\) extra days. The Pongal break is \\(2\\) days longer.",
        "misconceptionId": "G4-CALENDAR:w4-B"
      },
      {
        "text": "\\(6\\) days",
        "correct": false,
        "feedback": "Chose \\(6\\) days. Multiplied \\(3 × 2\\) instead of adding \\(2\\) days. Longer by \\(2\\) days means \\(2\\) more days, not twice as many.",
        "misconceptionId": "G4-OPSWAP:w4-C"
      },
      {
        "text": "\\(5\\) days",
        "correct": true,
        "feedback": "Correct. Two days longer than \\(3\\) days is \\(3 + 2 = 5\\) days."
      }
    ],
    "retryHint": "Longer means more, so decide whether to add or take away, then use the two numbers in the stem.",
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w4-A",
        "description": "Chose \\(1\\) day",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(3 − 2\\) instead of adding.",
        "remediation": "The Pongal break is longer, so its length is more than \\(3\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:w4-B",
        "description": "Chose \\(3\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Gave the length of the Diwali break and ignored the \\(2\\) extra days.",
        "remediation": "The Pongal break is \\(2\\) days longer."
      },
      {
        "misconceptionId": "G4-OPSWAP:w4-C",
        "description": "Chose \\(6\\) days",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(3 × 2\\) instead of adding \\(2\\) days.",
        "remediation": "Longer by \\(2\\) days means \\(2\\) more days, not twice as many."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "tier": "S",
    "question": "Ria's reading period at school lasts \\(38\\) minutes. Dev's reading period lasts \\(14\\) minutes longer than Ria's. How long is Dev's reading period?",
    "options": [
      {
        "text": "\\(24\\) minutes",
        "correct": false,
        "feedback": "Chose \\(24\\) minutes. Took \\(14\\) away from \\(38\\) when Dev's period is longer. Longer means more time, so \\(38 + 14 = 52\\) minutes.",
        "misconceptionId": "G4-TIME:w5-A"
      },
      {
        "text": "\\(66\\) minutes",
        "correct": false,
        "feedback": "Chose \\(66\\) minutes. Added the \\(14\\) extra minutes twice, \\(38 + 14 + 14\\). The extra time is added only once, so \\(38 + 14 = 52\\) minutes.",
        "misconceptionId": "G4-TIME:w5-B"
      },
      {
        "text": "\\(42\\) minutes",
        "correct": false,
        "feedback": "Chose \\(42\\) minutes. Added \\(8\\) and \\(4\\) to get \\(12\\) but forgot to carry the ten into the tens column. Carrying it gives \\(3 + 1 + 1 = 5\\) tens, so \\(38 + 14 = 52\\) minutes.",
        "misconceptionId": "G4-CARRY:w5-C"
      },
      {
        "text": "\\(52\\) minutes",
        "correct": true,
        "feedback": "Correct. Dev's period is \\(14\\) minutes more than Ria's, so \\(38 + 14 = 52\\) minutes."
      }
    ],
    "retryHint": "Longer means more, so add the extra minutes to Ria's time.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w5-A",
        "description": "Chose \\(24\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(14\\) away from \\(38\\) when Dev's period is longer.",
        "remediation": "Longer means more time, so \\(38 + 14 = 52\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:w5-B",
        "description": "Chose \\(66\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the \\(14\\) extra minutes twice, \\(38 + 14 + 14\\).",
        "remediation": "The extra time is added only once, so \\(38 + 14 = 52\\) minutes."
      },
      {
        "misconceptionId": "G4-CARRY:w5-C",
        "description": "Chose \\(42\\) minutes",
        "rootCause": "Carry Missed or Doubled When Adding — Added \\(8\\) and \\(4\\) to get \\(12\\) but forgot to carry the ten into the tens column.",
        "remediation": "Carrying it gives \\(3 + 1 + 1 = 5\\) tens, so \\(38 + 14 = 52\\) minutes."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "tier": "S",
    "question": "A bridge took \\(3\\) years to build. A new hospital building took \\(5\\) years longer than the bridge. How many years did the hospital building take?",
    "options": [
      {
        "text": "\\(7\\) years",
        "correct": false,
        "feedback": "Chose \\(7\\) years. Counted on \\(5\\) numbers starting at \\(3\\), saying \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), so the start was counted as a step. Counting on from \\(3\\) means the next number is \\(4\\), and the fifth is \\(8\\).",
        "misconceptionId": "G4-COUNT:w6-A"
      },
      {
        "text": "\\(8\\) years",
        "correct": true,
        "feedback": "Correct. The hospital took \\(5\\) years longer than the bridge, so \\(3 + 5 = 8\\) years."
      },
      {
        "text": "\\(15\\) years",
        "correct": false,
        "feedback": "Chose \\(15\\) years. Multiplied \\(3 × 5\\) as if the building took \\(5\\) times as long. Five years longer means adding: \\(3 + 5 = 8\\) years.",
        "misconceptionId": "G4-WRONGOP:w6-C"
      },
      {
        "text": "\\(5\\) years",
        "correct": false,
        "feedback": "Chose \\(5\\) years. Gave the extra years only and left out the bridge's \\(3\\) years. The building took the bridge's time and then \\(5\\) more, so \\(3 + 5 = 8\\) years.",
        "misconceptionId": "G4-YEARS:w6-D"
      }
    ],
    "retryHint": "Start from the time the bridge took and add on the extra years.",
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:w6-A",
        "description": "Chose \\(7\\) years",
        "rootCause": "Counting Off-By-One — Counted on \\(5\\) numbers starting at \\(3\\), saying \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), so the start was counted as a step.",
        "remediation": "Counting on from \\(3\\) means the next number is \\(4\\), and the fifth is \\(8\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w6-C",
        "description": "Chose \\(15\\) years",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(3 × 5\\) as if the building took \\(5\\) times as long.",
        "remediation": "Five years longer means adding: \\(3 + 5 = 8\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:w6-D",
        "description": "Chose \\(5\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Gave the extra years only and left out the bridge's \\(3\\) years.",
        "remediation": "The building took the bridge's time and then \\(5\\) more, so \\(3 + 5 = 8\\) years."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "tier": "S",
    "question": "The break bell rings halfway between the \\(9{:}00\\) a.m. bell and the \\(10{:}00\\) a.m. bell. At what time does the break bell ring?",
    "options": [
      {
        "text": "\\(9{:}30\\) a.m.",
        "correct": true,
        "feedback": "Correct. Halfway through an hour is half of \\(60\\) minutes, which is \\(30\\) minutes, so \\(9{:}30\\) a.m."
      },
      {
        "text": "\\(9{:}15\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}15\\) a.m. Took a quarter of the hour instead of a half. A quarter of \\(60\\) minutes is \\(15\\) minutes, and a half is \\(30\\) minutes.",
        "misconceptionId": "G4-TIME:w7-B"
      },
      {
        "text": "\\(9{:}50\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}50\\) a.m. Treated the hour as \\(100\\) and halved it to \\(50\\). An hour has \\(60\\) minutes, so half of it is \\(30\\) minutes.",
        "misconceptionId": "G4-TIME:w7-C"
      },
      {
        "text": "\\(10{:}30\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(10{:}30\\) a.m. Added the half hour to the later bell instead of the earlier one. Halfway is between the two bells, so it starts from \\(9{:}00\\) a.m.",
        "misconceptionId": "G4-TIME:w7-D"
      }
    ],
    "retryHint": "Halfway between two bells an hour apart is half an hour after the first bell.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w7-B",
        "description": "Chose \\(9{:}15\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took a quarter of the hour instead of a half.",
        "remediation": "A quarter of \\(60\\) minutes is \\(15\\) minutes, and a half is \\(30\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:w7-C",
        "description": "Chose \\(9{:}50\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Treated the hour as \\(100\\) and halved it to \\(50\\).",
        "remediation": "An hour has \\(60\\) minutes, so half of it is \\(30\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:w7-D",
        "description": "Chose \\(10{:}30\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the half hour to the later bell instead of the earlier one.",
        "remediation": "Halfway is between the two bells, so it starts from \\(9{:}00\\) a.m."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "tier": "S",
    "question": "A calendar year has \\(12\\) months. A summer school is open for \\(10\\) of them. For how many months is it closed?",
    "options": [
      {
        "text": "\\(3\\) months",
        "correct": false,
        "feedback": "Chose \\(3\\) months. Counted the months \\(10\\), \\(11\\) and \\(12\\), including month \\(10\\) itself, which is a month the school is open. The closed months are \\(11\\) and \\(12\\), so \\(12 − 10 = 2\\) months.",
        "misconceptionId": "G4-CALENDAR:w8-A"
      },
      {
        "text": "\\(1\\) month",
        "correct": false,
        "feedback": "Chose \\(1\\) month. Counted only the month between \\(10\\) and \\(12\\), which is month \\(11\\), and left out month \\(12\\). Subtracting gives \\(12 − 10 = 2\\) months.",
        "misconceptionId": "G4-CALENDAR:w8-B"
      },
      {
        "text": "\\(2\\) months",
        "correct": true,
        "feedback": "Correct. The year has \\(12\\) months and the school is open for \\(10\\), so it is closed for \\(12 − 10 = 2\\) months."
      },
      {
        "text": "\\(10\\) months",
        "correct": false,
        "feedback": "Chose \\(10\\) months. Gave the number of months the school is open instead of the months it is closed. The closed months are what is left: \\(12 − 10 = 2\\) months.",
        "misconceptionId": "G4-CALENDAR:w8-D"
      }
    ],
    "retryHint": "Take the months the school is open away from the months in the whole year.",
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:w8-A",
        "description": "Chose \\(3\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted the months \\(10\\), \\(11\\) and \\(12\\), including month \\(10\\) itself, which is a month the school is open.",
        "remediation": "The closed months are \\(11\\) and \\(12\\), so \\(12 − 10 = 2\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:w8-B",
        "description": "Chose \\(1\\) month",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted only the month between \\(10\\) and \\(12\\), which is month \\(11\\), and left out month \\(12\\).",
        "remediation": "Subtracting gives \\(12 − 10 = 2\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:w8-D",
        "description": "Chose \\(10\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Gave the number of months the school is open instead of the months it is closed.",
        "remediation": "The closed months are what is left: \\(12 − 10 = 2\\) months."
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
    "tier": "S",
    "question": "Cricket practice starts at half past \\(7\\) in the morning. Which of these arrival times is earlier than the start?",
    "options": [
      {
        "text": "\\(7{:}40\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}40\\) a.m. Read half past \\(7\\) as \\(7{:}45\\), so \\(7{:}40\\) looked earlier. Half past \\(7\\) is \\(7{:}30\\), and \\(7{:}40\\) is \\(10\\) minutes after it.",
        "misconceptionId": "G4-CLOCKREAD:d1-A"
      },
      {
        "text": "\\(8{:}15\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}15\\) a.m. Compared only the minutes, \\(15\\) and \\(30\\), and picked the smaller. The hours matter first, and \\(8\\) is later than \\(7\\).",
        "misconceptionId": "G4-TIME:d1-B"
      },
      {
        "text": "\\(7{:}20\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}20\\) p.m. Compared \\(20\\) with \\(30\\) and ignored the p.m. \\(7{:}20\\) p.m. is in the evening, long after a morning start.",
        "misconceptionId": "G4-24HOUR:d1-C"
      },
      {
        "text": "\\(7{:}25\\) a.m.",
        "correct": true,
        "feedback": "Correct. Half past \\(7\\) is \\(30\\) minutes past \\(7\\), so the start is \\(7{:}30\\) a.m., and \\(7{:}25\\) a.m. is \\(5\\) minutes before it."
      }
    ],
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:d1-A",
        "description": "Chose \\(7{:}40\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read half past \\(7\\) as \\(7{:}45\\), so \\(7{:}40\\) looked earlier.",
        "remediation": "Half past \\(7\\) is \\(7{:}30\\), and \\(7{:}40\\) is \\(10\\) minutes after it."
      },
      {
        "misconceptionId": "G4-TIME:d1-B",
        "description": "Chose \\(8{:}15\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared only the minutes, \\(15\\) and \\(30\\), and picked the smaller.",
        "remediation": "The hours matter first, and \\(8\\) is later than \\(7\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d1-C",
        "description": "Chose \\(7{:}20\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Compared \\(20\\) with \\(30\\) and ignored the p.m.",
        "remediation": "\\(7{:}20\\) p.m. is in the evening, long after a morning start."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "tier": "C",
    "question": "Train \\(14\\) reaches Warangal at \\(16{:}14\\) and Train \\(16\\) reaches Warangal at \\(17{:}51\\). Which statement is true?",
    "options": [
      {
        "text": "Train \\(16\\) reaches \\(97\\) minutes after Train \\(14\\).",
        "correct": true,
        "feedback": "Correct. The hours are \\(1\\) apart, \\(60\\) minutes, and the minutes are \\(51 − 14 = 37\\) apart, so \\(60 + 37 = 97\\) minutes."
      },
      {
        "text": "Train \\(16\\) reaches \\(111\\) minutes after Train \\(14\\).",
        "correct": false,
        "feedback": "Chose \\(111\\) minutes. Added the \\(51\\) minutes of the later time to the \\(60\\) minutes of the hour. After \\(17{:}14\\) only \\(37\\) minutes remain to \\(17{:}51\\), so the gap is \\(60 + 37 = 97\\) minutes.",
        "misconceptionId": "G4-TIME:d2-B"
      },
      {
        "text": "Train \\(16\\) reaches \\(137\\) minutes after Train \\(14\\).",
        "correct": false,
        "feedback": "Chose \\(137\\) minutes. Worked out \\(1751 − 1614\\) as if the times were ordinary numbers, but an hour has \\(60\\) minutes, not \\(100\\). The gap is \\(60 + 37 = 97\\) minutes.",
        "misconceptionId": "G4-TIME:d2-C"
      },
      {
        "text": "Train \\(16\\) reaches \\(37\\) minutes after Train \\(14\\).",
        "correct": false,
        "feedback": "Chose \\(37\\) minutes. Subtracted \\(14\\) from \\(51\\) and ignored the hour between them. From \\(16{:}14\\) to \\(17{:}14\\) is \\(60\\) minutes, and \\(37\\) more makes \\(97\\) minutes.",
        "misconceptionId": "G4-TIME:d2-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d2-B",
        "description": "Chose Train \\(16\\) reaches \\(111\\) minutes after Train \\(14\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the \\(51\\) minutes of the later time to the \\(60\\) minutes of the hour.",
        "remediation": "After \\(17{:}14\\) only \\(37\\) minutes remain to \\(17{:}51\\), so the gap is \\(60 + 37 = 97\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d2-C",
        "description": "Chose Train \\(16\\) reaches \\(137\\) minutes after Train \\(14\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Worked out \\(1751 − 1614\\) as if the times were ordinary numbers, but an hour has \\(60\\) minutes, not \\(100\\).",
        "remediation": "The gap is \\(60 + 37 = 97\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d2-D",
        "description": "Chose Train \\(16\\) reaches \\(37\\) minutes after Train \\(14\\).",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted \\(14\\) from \\(51\\) and ignored the hour between them.",
        "remediation": "From \\(16{:}14\\) to \\(17{:}14\\) is \\(60\\) minutes, and \\(37\\) more makes \\(97\\) minutes."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "tier": "T",
    "question": "An airport check-in screen shows only \\(24\\)-hour times. The clock shown tells when check-in opens, a little after noon. What will the screen show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"133.68\" y2=\"82.41\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"63.71\" y2=\"152.50\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(00{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}40\\). Took \\(12\\) away from the hour instead of adding \\(12\\), so \\(12 − 12\\) gave \\(00\\). Noon is \\(12{:}00\\), and \\(00{:}40\\) is \\(40\\) minutes after midnight.",
        "misconceptionId": "G4-OPSWAP:d3-A"
      },
      {
        "text": "\\(12{:}40\\)",
        "correct": true,
        "feedback": "Correct. The hour hand is just past the \\(12\\) and noon is \\(12{:}00\\), so the hour stays \\(12\\) and no \\(12\\) hours are added. The minute hand is on \\(8\\) and \\(8 × 5 = 40\\), so the time is \\(12{:}40\\)."
      },
      {
        "text": "\\(22{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(22{:}40\\). Added \\(10\\) to the hour as for an evening time, so \\(12 + 10\\) gave \\(22\\). The hour just after noon is the one afternoon hour that is not changed.",
        "misconceptionId": "G4-24HOUR:d3-C"
      },
      {
        "text": "\\(12{:}04\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}04\\). Turned the \\(40\\) minutes into \\(04\\), reversing the two digits. The hand on \\(8\\) gives \\(8 × 5 = 40\\) minutes, so the minutes are written \\(40\\).",
        "misconceptionId": "G4-TIME:d3-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d3-A",
        "description": "Chose \\(00{:}40\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(12\\) away from the hour instead of adding \\(12\\), so \\(12 − 12\\) gave \\(00\\).",
        "remediation": "Noon is \\(12{:}00\\), and \\(00{:}40\\) is \\(40\\) minutes after midnight."
      },
      {
        "misconceptionId": "G4-24HOUR:d3-C",
        "description": "Chose \\(22{:}40\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added \\(10\\) to the hour as for an evening time, so \\(12 + 10\\) gave \\(22\\).",
        "remediation": "The hour just after noon is the one afternoon hour that is not changed."
      },
      {
        "misconceptionId": "G4-TIME:d3-D",
        "description": "Chose \\(12{:}04\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Turned the \\(40\\) minutes into \\(04\\), reversing the two digits.",
        "remediation": "The hand on \\(8\\) gives \\(8 × 5 = 40\\) minutes, so the minutes are written \\(40\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "tier": "H",
    "question": "Red team starts practice on \\(20\\) February \\(2028\\) and practises for \\(3\\) weeks. Blue team starts \\(5\\) days after Red and practises for \\(2\\) weeks. How many days earlier does Blue's practice end than Red's?",
    "options": [
      {
        "text": "\\(7\\) days",
        "correct": false,
        "feedback": "Chose \\(7\\) days. Subtracted the lengths, \\(21 − 14\\), and ignored that Blue starts later. Blue's later start moves its end day on.",
        "misconceptionId": "G4-INCOMPLETE:d4-A"
      },
      {
        "text": "\\(12\\) days",
        "correct": false,
        "feedback": "Chose \\(12\\) days. Added the length difference \\(7\\) and the later start \\(5\\). The later start brings Blue's end closer to Red's, so it must be taken away.",
        "misconceptionId": "G4-CALENDAR:d4-B"
      },
      {
        "text": "\\(2\\) days",
        "correct": true,
        "feedback": "Correct. Red lasts \\(21\\) days. Blue ends \\(5 + 14 = 19\\) days after Red starts, so Blue ends \\(21 − 19 = 2\\) days earlier."
      },
      {
        "text": "\\(5\\) days",
        "correct": false,
        "feedback": "Chose \\(5\\) days. Gave the number of days Blue starts after Red. That only moves Blue's start, and the lengths still have to be used.",
        "misconceptionId": "G4-CALENDAR:d4-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d4-A",
        "description": "Chose \\(7\\) days",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the lengths, \\(21 − 14\\), and ignored that Blue starts later.",
        "remediation": "Blue's later start moves its end day on."
      },
      {
        "misconceptionId": "G4-CALENDAR:d4-B",
        "description": "Chose \\(12\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the length difference \\(7\\) and the later start \\(5\\).",
        "remediation": "The later start brings Blue's end closer to Red's, so it must be taken away."
      },
      {
        "misconceptionId": "G4-CALENDAR:d4-D",
        "description": "Chose \\(5\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Gave the number of days Blue starts after Red.",
        "remediation": "That only moves Blue's start, and the lengths still have to be used."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "tier": "C",
    "question": "Asha says a film that starts at \\(8{:}52\\) p.m. and lasts \\(3\\) hours \\(15\\) minutes will end before midnight. Is Asha right, and why?",
    "options": [
      {
        "text": "Yes, because it ends at \\(11{:}07\\) p.m.",
        "correct": false,
        "feedback": "Chose Yes, because it ends at \\(11{:}07\\) p.m. Added \\(8 + 3 = 11\\) hours and \\(52 + 15 = 67\\) minutes, then wrote only the \\(7\\) and dropped the hour from the \\(60\\). Those \\(67\\) minutes make \\(1\\) hour \\(7\\) minutes, so the film ends \\(7\\) minutes after midnight.",
        "misconceptionId": "G4-TIME:d5-A"
      },
      {
        "text": "No, because it ends \\(7\\) minutes after midnight",
        "correct": true,
        "feedback": "Correct. \\(8{:}52\\) p.m. plus \\(3\\) hours is \\(11{:}52\\) p.m., and \\(15\\) more minutes is \\(8\\) to reach midnight and \\(7\\) after, so the film ends \\(7\\) minutes after midnight."
      },
      {
        "text": "Yes, because it ends at \\(11{:}52\\) p.m.",
        "correct": false,
        "feedback": "Chose Yes, because it ends at \\(11{:}52\\) p.m. Added the \\(3\\) hours and left out the \\(15\\) minutes. Both parts count, and \\(8{:}52\\) p.m. plus \\(3\\) hours \\(15\\) minutes is \\(7\\) minutes after midnight.",
        "misconceptionId": "G4-TIME:d5-C"
      },
      {
        "text": "No, because it ends at \\(1{:}07\\) a.m.",
        "correct": false,
        "feedback": "Chose No, because it ends at \\(1{:}07\\) a.m. Carried the extra hour twice, adding \\(8 + 3 + 1 + 1 = 13\\) hours. The \\(67\\) minutes carry only one hour, so the film ends \\(7\\) minutes after midnight.",
        "misconceptionId": "G4-TIME:d5-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d5-A",
        "description": "Chose Yes, because it ends at \\(11{:}07\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(8 + 3 = 11\\) hours and \\(52 + 15 = 67\\) minutes, then wrote only the \\(7\\) and dropped the hour from the \\(60\\).",
        "remediation": "Those \\(67\\) minutes make \\(1\\) hour \\(7\\) minutes, so the film ends \\(7\\) minutes after midnight."
      },
      {
        "misconceptionId": "G4-TIME:d5-C",
        "description": "Chose Yes, because it ends at \\(11{:}52\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the \\(3\\) hours and left out the \\(15\\) minutes.",
        "remediation": "Both parts count, and \\(8{:}52\\) p.m. plus \\(3\\) hours \\(15\\) minutes is \\(7\\) minutes after midnight."
      },
      {
        "misconceptionId": "G4-TIME:d5-D",
        "description": "Chose No, because it ends at \\(1{:}07\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Carried the extra hour twice, adding \\(8 + 3 + 1 + 1 = 13\\) hours.",
        "remediation": "The \\(67\\) minutes carry only one hour, so the film ends \\(7\\) minutes after midnight."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "tier": "T",
    "question": "Digging for a school wall began on \\(12\\) January \\(2028\\), and the wall was finished on \\(12\\) April \\(2028\\). How many days did the work take?",
    "options": [
      {
        "text": "\\(90\\) days",
        "correct": false,
        "feedback": "Chose \\(90\\) days. Added \\(31 + 28 + 31\\) with \\(28\\) days for February. \\(2028\\) is a leap year, so February has \\(29\\) days and the total is \\(91\\) days.",
        "misconceptionId": "G4-CALENDAR:d6-A"
      },
      {
        "text": "\\(93\\) days",
        "correct": false,
        "feedback": "Chose \\(93\\) days. Took every month as \\(31\\) days, so \\(31 + 31 + 31 = 93\\). February in a leap year has \\(29\\) days, giving \\(31 + 29 + 31 = 91\\) days.",
        "misconceptionId": "G4-CALENDAR:d6-B"
      },
      {
        "text": "\\(92\\) days",
        "correct": false,
        "feedback": "Chose \\(92\\) days. Added one more day for counting the starting day, \\(12\\) January, as a day of work. The days from one date to the other are counted by their difference, so it is \\(91\\) days.",
        "misconceptionId": "G4-CALENDAR:d6-C"
      },
      {
        "text": "\\(91\\) days",
        "correct": true,
        "feedback": "Correct. \\(2028\\) is a leap year, so February has \\(29\\) days. From \\(12\\) January to \\(12\\) February is \\(31\\) days, to \\(12\\) March is \\(29\\) more, and to \\(12\\) April is \\(31\\) more, so \\(31 + 29 + 31 = 91\\) days."
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d6-A",
        "description": "Chose \\(90\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added \\(31 + 28 + 31\\) with \\(28\\) days for February.",
        "remediation": "\\(2028\\) is a leap year, so February has \\(29\\) days and the total is \\(91\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:d6-B",
        "description": "Chose \\(93\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took every month as \\(31\\) days, so \\(31 + 31 + 31 = 93\\).",
        "remediation": "February in a leap year has \\(29\\) days, giving \\(31 + 29 + 31 = 91\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:d6-C",
        "description": "Chose \\(92\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added one more day for counting the starting day, \\(12\\) January, as a day of work.",
        "remediation": "The days from one date to the other are counted by their difference, so it is \\(91\\) days."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "tier": "S",
    "question": "Which time is exactly \\(1\\) hour later than \\(8{:}25\\) a.m. on the kitchen clock?",
    "options": [
      {
        "text": "\\(9{:}25\\) a.m.",
        "correct": true,
        "feedback": "Correct. One hour later changes the hour from \\(8\\) to \\(9\\) and keeps the \\(25\\) minutes, so \\(9{:}25\\) a.m."
      },
      {
        "text": "\\(8{:}26\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}26\\) a.m. Added \\(1\\) to the minutes instead of the hours. An hour is \\(60\\) minutes, so the hour goes up by \\(1\\).",
        "misconceptionId": "G4-TIME:d7-B"
      },
      {
        "text": "\\(8{:}25\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}25\\) p.m. Changed a.m. to p.m., which moves the time on by \\(12\\) hours. One hour later is still in the morning.",
        "misconceptionId": "G4-24HOUR:d7-C"
      },
      {
        "text": "\\(8{:}35\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}35\\) a.m. Added \\(10\\) minutes because the \\(1\\) in \\(1\\) hour was read as a ten. One hour is \\(60\\) minutes, so the hour goes up by \\(1\\).",
        "misconceptionId": "G4-TIME:d7-D"
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d7-B",
        "description": "Chose \\(8{:}26\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(1\\) to the minutes instead of the hours.",
        "remediation": "An hour is \\(60\\) minutes, so the hour goes up by \\(1\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d7-C",
        "description": "Chose \\(8{:}25\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Changed a.m. to p.m., which moves the time on by \\(12\\) hours.",
        "remediation": "One hour later is still in the morning."
      },
      {
        "misconceptionId": "G4-TIME:d7-D",
        "description": "Chose \\(8{:}35\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(10\\) minutes because the \\(1\\) in \\(1\\) hour was read as a ten.",
        "remediation": "One hour is \\(60\\) minutes, so the hour goes up by \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Timetables",
    "tier": "C",
    "question": "The cinema's timetable shows a film starting at \\(17{:}30\\). The ticket says the film ends at \\(8{:}09\\) p.m. How many minutes long is the film?",
    "options": [
      {
        "text": "\\(561\\) minutes",
        "correct": false,
        "feedback": "Chose \\(561\\) minutes. Subtracted \\(08{:}09\\) from \\(17{:}30\\), taking \\(8{:}09\\) p.m. as a morning time. In the evening the time is \\(20{:}09\\), so the film is \\(30 + 120 + 9 = 159\\) minutes.",
        "misconceptionId": "G4-24HOUR:d8-A"
      },
      {
        "text": "\\(201\\) minutes",
        "correct": false,
        "feedback": "Chose \\(201\\) minutes. Changed \\(8{:}09\\) p.m. to \\(20{:}09\\), then took \\(9\\) away from \\(30\\) and added \\(3\\) hours. Counting on from \\(17{:}30\\) gives \\(30 + 120 + 9 = 159\\) minutes.",
        "misconceptionId": "G4-24HOUR:d8-B"
      },
      {
        "text": "\\(159\\) minutes",
        "correct": true,
        "feedback": "Correct. \\(8{:}09\\) p.m. is \\(20{:}09\\); from \\(17{:}30\\) to \\(18{:}00\\) is \\(30\\) minutes, \\(18{:}00\\) to \\(20{:}00\\) is \\(120\\), and \\(20{:}00\\) to \\(20{:}09\\) is \\(9\\), so \\(30 + 120 + 9 = 159\\) minutes."
      },
      {
        "text": "\\(150\\) minutes",
        "correct": false,
        "feedback": "Chose \\(150\\) minutes. Changed \\(8{:}09\\) p.m. to \\(20{:}09\\), then counted only from \\(17{:}30\\) to \\(20{:}00\\) and left out the last \\(9\\) minutes. The film is \\(30 + 120 + 9 = 159\\) minutes.",
        "misconceptionId": "G4-24HOUR:d8-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d8-A",
        "description": "Chose \\(561\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Subtracted \\(08{:}09\\) from \\(17{:}30\\), taking \\(8{:}09\\) p.m. as a morning time.",
        "remediation": "In the evening the time is \\(20{:}09\\), so the film is \\(30 + 120 + 9 = 159\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:d8-B",
        "description": "Chose \\(201\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Changed \\(8{:}09\\) p.m. to \\(20{:}09\\), then took \\(9\\) away from \\(30\\) and added \\(3\\) hours.",
        "remediation": "Counting on from \\(17{:}30\\) gives \\(30 + 120 + 9 = 159\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:d8-D",
        "description": "Chose \\(150\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Changed \\(8{:}09\\) p.m. to \\(20{:}09\\), then counted only from \\(17{:}30\\) to \\(20{:}00\\) and left out the last \\(9\\) minutes.",
        "remediation": "The film is \\(30 + 120 + 9 = 159\\) minutes."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "tier": "S",
    "question": "An airport gate opens at the later of two times on a notice, \\(1{:}25\\) p.m. and \\(14{:}10\\). Write the opening time on the \\(12\\)-hour clock with a.m. or p.m.",
    "options": [
      {
        "text": "\\(1{:}25\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}25\\) p.m. Compared the minutes only, \\(25\\) against \\(10\\), and let the bigger minutes win. The hours decide first: \\(1{:}25\\) p.m. is \\(13{:}25\\), which is earlier than \\(14{:}10\\).",
        "misconceptionId": "G4-TIME:d9-A"
      },
      {
        "text": "\\(2{:}10\\) p.m.",
        "correct": true,
        "feedback": "Correct. Write both on the \\(24\\)-hour clock: \\(1{:}25\\) p.m. is \\(13{:}25\\), and \\(14{:}10\\) is already a \\(24\\)-hour time. The later is \\(14{:}10\\), and \\(14 − 12 = 2\\), so the gate opens at \\(2{:}10\\) p.m."
      },
      {
        "text": "\\(2{:}10\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(2{:}10\\) a.m. Found the later time and took \\(12\\) away from the hour correctly, then wrote a.m. An hour of \\(14\\) is after noon, so it takes p.m.",
        "misconceptionId": "G4-24HOUR:d9-C"
      },
      {
        "text": "\\(1{:}10\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}10\\) p.m. Took the hour from the first time, \\(1\\), and the minutes from the second, \\(10\\), and joined them. The later time is one whole time, \\(14{:}10\\), so the hour is \\(2\\).",
        "misconceptionId": "G4-TIME:d9-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1, applied to the four-digit times.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d9-A",
        "description": "Chose \\(1{:}25\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared the minutes only, \\(25\\) against \\(10\\), and let the bigger minutes win.",
        "remediation": "The hours decide first: \\(1{:}25\\) p.m. is \\(13{:}25\\), which is earlier than \\(14{:}10\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d9-C",
        "description": "Chose \\(2{:}10\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Found the later time and took \\(12\\) away from the hour correctly, then wrote a.m.",
        "remediation": "An hour of \\(14\\) is after noon, so it takes p.m."
      },
      {
        "misconceptionId": "G4-TIME:d9-D",
        "description": "Chose \\(1{:}10\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the hour from the first time, \\(1\\), and the minutes from the second, \\(10\\), and joined them.",
        "remediation": "The later time is one whole time, \\(14{:}10\\), so the hour is \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "tier": "T",
    "question": "A holiday camp has two parts. Part \\(1\\) runs from \\(3\\) March to \\(9\\) March, and part \\(2\\) runs from \\(9\\) March to \\(14\\) March. Both parts include \\(9\\) March. How many different days does the camp last?",
    "options": [
      {
        "text": "\\(12\\) days",
        "correct": true,
        "feedback": "Correct. Part \\(1\\) has \\(7\\) days and part \\(2\\) has \\(6\\), which is \\(13\\), but \\(9\\) March is in both, so \\(13 − 1 = 12\\) days."
      },
      {
        "text": "\\(11\\) days",
        "correct": false,
        "feedback": "Chose \\(11\\) days. Subtracted \\(14 − 3\\) and stopped, so \\(3\\) March was left out. The first day also counts.",
        "misconceptionId": "G4-STOPPED:d10-B"
      },
      {
        "text": "\\(14\\) days",
        "correct": false,
        "feedback": "Chose \\(14\\) days. Used the last date, \\(14\\), as the number of days. The camp starts on the 3rd, so the days before it are not part of the camp.",
        "misconceptionId": "G4-CALENDAR:d10-C"
      },
      {
        "text": "\\(13\\) days",
        "correct": false,
        "feedback": "Chose \\(13\\) days. Added the \\(7\\) days of part \\(1\\) and the \\(6\\) days of part \\(2\\), so \\(9\\) March was counted twice. It is one day, so \\(1\\) must be taken away.",
        "misconceptionId": "G4-CALENDAR:d10-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d10-B",
        "description": "Chose \\(11\\) days",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Subtracted \\(14 − 3\\) and stopped, so \\(3\\) March was left out.",
        "remediation": "The first day also counts."
      },
      {
        "misconceptionId": "G4-CALENDAR:d10-C",
        "description": "Chose \\(14\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Used the last date, \\(14\\), as the number of days.",
        "remediation": "The camp starts on the 3rd, so the days before it are not part of the camp."
      },
      {
        "misconceptionId": "G4-CALENDAR:d10-D",
        "description": "Chose \\(13\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the \\(7\\) days of part \\(1\\) and the \\(6\\) days of part \\(2\\), so \\(9\\) March was counted twice.",
        "remediation": "It is one day, so \\(1\\) must be taken away."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "tier": "C",
    "question": "Rice takes \\(22\\) minutes to cook. Dal takes \\(21\\) minutes longer than the rice. The dal goes on the stove at \\(7{:}49\\) a.m. At what time is it ready?",
    "options": [
      {
        "text": "\\(8{:}11\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}11\\) a.m. Added only the rice time, \\(22\\) minutes, to \\(7{:}49\\) a.m. The dal takes \\(21\\) minutes more, so it needs \\(43\\) minutes and is ready at \\(8{:}32\\) a.m.",
        "misconceptionId": "G4-24HOUR:d11-A"
      },
      {
        "text": "\\(7{:}32\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}32\\) a.m. Added \\(49\\) and \\(43\\) to get \\(92\\), then took \\(60\\) off for the hour but never moved the hour hand on. The taken-off hour must go onto the \\(7\\), so the dal is ready at \\(8{:}32\\) a.m.",
        "misconceptionId": "G4-CLOCKREAD:d11-B"
      },
      {
        "text": "\\(8{:}10\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}10\\) a.m. Used only the \\(21\\) extra minutes and left out the rice time. The dal takes \\(22 + 21 = 43\\) minutes, so it is ready at \\(8{:}32\\) a.m.",
        "misconceptionId": "G4-TIME:d11-C"
      },
      {
        "text": "\\(8{:}32\\) a.m.",
        "correct": true,
        "feedback": "Correct. The dal needs \\(22 + 21 = 43\\) minutes, and \\(7{:}49\\) a.m. plus \\(11\\) minutes is \\(8{:}00\\) a.m. and \\(32\\) more reaches \\(8{:}32\\) a.m."
      }
    ],
    "backward": "Adding and taking away measures in one unit, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d11-A",
        "description": "Chose \\(8{:}11\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added only the rice time, \\(22\\) minutes, to \\(7{:}49\\) a.m.",
        "remediation": "The dal takes \\(21\\) minutes more, so it needs \\(43\\) minutes and is ready at \\(8{:}32\\) a.m."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d11-B",
        "description": "Chose \\(7{:}32\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Added \\(49\\) and \\(43\\) to get \\(92\\), then took \\(60\\) off for the hour but never moved the hour hand on.",
        "remediation": "The taken-off hour must go onto the \\(7\\), so the dal is ready at \\(8{:}32\\) a.m."
      },
      {
        "misconceptionId": "G4-TIME:d11-C",
        "description": "Chose \\(8{:}10\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used only the \\(21\\) extra minutes and left out the rice time.",
        "remediation": "The dal takes \\(22 + 21 = 43\\) minutes, so it is ready at \\(8{:}32\\) a.m."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "tier": "H",
    "question": "A school diary covers every day of \\(2032\\). A leap year comes once every \\(4\\) years, and \\(2028\\) was a leap year. How many days does the diary cover?",
    "options": [
      {
        "text": "\\(365\\) days",
        "correct": false,
        "feedback": "Chose \\(365\\) days. Took \\(2032\\) to be an ordinary year, forgetting that \\(2028 + 4 = 2032\\) is also a leap year. A leap year has one extra day, so it is \\(366\\) days.",
        "misconceptionId": "G4-CALENDAR:d12-A"
      },
      {
        "text": "\\(372\\) days",
        "correct": false,
        "feedback": "Chose \\(372\\) days. Multiplied \\(12 × 31\\) as if every month had \\(31\\) days. Months have \\(30\\) or \\(31\\) days and February has \\(28\\) or \\(29\\), so the year is \\(366\\) days.",
        "misconceptionId": "G4-CALENDAR:d12-B"
      },
      {
        "text": "\\(366\\) days",
        "correct": true,
        "feedback": "Correct. \\(2028 + 4 = 2032\\), so \\(2032\\) is a leap year and has \\(366\\) days."
      },
      {
        "text": "\\(360\\) days",
        "correct": false,
        "feedback": "Chose \\(360\\) days. Multiplied \\(12 × 30\\) as if every month had \\(30\\) days. The real months add up to \\(365\\) days, and one more in a leap year makes \\(366\\) days.",
        "misconceptionId": "G4-CALENDAR:d12-D"
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d12-A",
        "description": "Chose \\(365\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took \\(2032\\) to be an ordinary year, forgetting that \\(2028 + 4 = 2032\\) is also a leap year.",
        "remediation": "A leap year has one extra day, so it is \\(366\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:d12-B",
        "description": "Chose \\(372\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Multiplied \\(12 × 31\\) as if every month had \\(31\\) days.",
        "remediation": "Months have \\(30\\) or \\(31\\) days and February has \\(28\\) or \\(29\\), so the year is \\(366\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:d12-D",
        "description": "Chose \\(360\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Multiplied \\(12 × 30\\) as if every month had \\(30\\) days.",
        "remediation": "The real months add up to \\(365\\) days, and one more in a leap year makes \\(366\\) days."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "tier": "H",
    "question": "The temple clock shows \\(25\\) minutes to \\(7\\) in the evening. In the same evening the station clock shows a time \\(25\\) minutes later than the temple clock. What time does the station clock show?",
    "options": [
      {
        "text": "\\(6{:}50\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}50\\) p.m. Read \\(25\\) minutes to \\(7\\) as \\(25\\) minutes past \\(6\\) and added \\(25\\). To means minutes still to go, so the temple clock shows \\(60 − 25 = 35\\) minutes past \\(6\\).",
        "misconceptionId": "G4-CLOCKREAD:d13-A"
      },
      {
        "text": "\\(6{:}35\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}35\\) p.m. Read the temple clock correctly and gave that as the answer. The station clock is \\(25\\) minutes later, so \\(25\\) minutes must be added.",
        "misconceptionId": "G4-24HOUR:d13-B"
      },
      {
        "text": "\\(7{:}00\\) p.m.",
        "correct": true,
        "feedback": "Correct. The temple clock shows \\(6{:}35\\) p.m., since \\(60 − 25 = 35\\) minutes past \\(6\\). Adding \\(25\\) minutes gives \\(35 + 25 = 60\\) minutes, which is a whole hour, so \\(7{:}00\\) p.m."
      },
      {
        "text": "\\(7{:}50\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}50\\) p.m. Joined the hour \\(7\\) to the \\(25\\) minutes and added \\(25\\) more. The temple clock has not reached \\(7\\), so its hour is \\(6\\).",
        "misconceptionId": "G4-TIME:d13-D"
      }
    ],
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:d13-A",
        "description": "Chose \\(6{:}50\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read \\(25\\) minutes to \\(7\\) as \\(25\\) minutes past \\(6\\) and added \\(25\\).",
        "remediation": "To means minutes still to go, so the temple clock shows \\(60 − 25 = 35\\) minutes past \\(6\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d13-B",
        "description": "Chose \\(6{:}35\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Read the temple clock correctly and gave that as the answer.",
        "remediation": "The station clock is \\(25\\) minutes later, so \\(25\\) minutes must be added."
      },
      {
        "misconceptionId": "G4-TIME:d13-D",
        "description": "Chose \\(7{:}50\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(7\\) to the \\(25\\) minutes and added \\(25\\) more.",
        "remediation": "The temple clock has not reached \\(7\\), so its hour is \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Timetables",
    "tier": "T",
    "question": "The night train leaves Vijayawada at \\(23{:}54\\) and reaches Rajahmundry at \\(04{:}09\\) the next day. How many minutes does the journey take?",
    "options": [
      {
        "text": "\\(255\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(23{:}54\\) to midnight is \\(6\\) minutes, and midnight to \\(04{:}09\\) is \\(4 × 60 + 9 = 249\\) minutes, so \\(6 + 249 = 255\\) minutes."
      },
      {
        "text": "\\(249\\) minutes",
        "correct": false,
        "feedback": "Chose \\(249\\) minutes. Counted only the time after midnight, \\(4\\) hours \\(9\\) minutes, and left out the \\(6\\) minutes before midnight. The journey is \\(6 + 249 = 255\\) minutes.",
        "misconceptionId": "G4-24HOUR:d14-B"
      },
      {
        "text": "\\(1185\\) minutes",
        "correct": false,
        "feedback": "Chose \\(1185\\) minutes. Took the later clock time, \\(23{:}54\\), minus the earlier one, \\(04{:}09\\), but the train reaches \\(04{:}09\\) on the next day. Count \\(6\\) minutes to midnight plus \\(249\\) after it: \\(255\\) minutes.",
        "misconceptionId": "G4-24HOUR:d14-C"
      },
      {
        "text": "\\(455\\) minutes",
        "correct": false,
        "feedback": "Chose \\(455\\) minutes. Worked out the time to midnight as \\(2400 − 2354 = 46\\) and the time after as \\(409\\), treating hours as \\(100\\) minutes. Midnight is only \\(6\\) minutes after \\(23{:}54\\), and \\(4\\) hours \\(9\\) minutes is \\(249\\), so \\(6 + 249 = 255\\) minutes.",
        "misconceptionId": "G4-24HOUR:d14-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d14-B",
        "description": "Chose \\(249\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted only the time after midnight, \\(4\\) hours \\(9\\) minutes, and left out the \\(6\\) minutes before midnight.",
        "remediation": "The journey is \\(6 + 249 = 255\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:d14-C",
        "description": "Chose \\(1185\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took the later clock time, \\(23{:}54\\), minus the earlier one, \\(04{:}09\\), but the train reaches \\(04{:}09\\) on the next day.",
        "remediation": "Count \\(6\\) minutes to midnight plus \\(249\\) after it: \\(255\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:d14-D",
        "description": "Chose \\(455\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Worked out the time to midnight as \\(2400 − 2354 = 46\\) and the time after as \\(409\\), treating hours as \\(100\\) minutes.",
        "remediation": "Midnight is only \\(6\\) minutes after \\(23{:}54\\), and \\(4\\) hours \\(9\\) minutes is \\(249\\), so \\(6 + 249 = 255\\) minutes."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "tier": "C",
    "question": "A cinema list shows Show X at \\(6{:}50\\) p.m. and Show Y at \\(18{:}35\\). Write the start time of the later show on the \\(24\\)-hour clock.",
    "options": [
      {
        "text": "\\(18{:}35\\)",
        "correct": false,
        "feedback": "Chose \\(18{:}35\\). Compared \\(18\\) with \\(6\\) and ignored the p.m. on Show X, so Show Y looked later. Show X is \\(18{:}50\\), which is after \\(18{:}35\\).",
        "misconceptionId": "G4-24HOUR:d15-A"
      },
      {
        "text": "\\(06{:}50\\)",
        "correct": false,
        "feedback": "Chose \\(06{:}50\\). Found that Show X is later but wrote its \\(12\\)-hour time with no \\(12\\) hours added. The hour needs \\(6 + 12\\), which gives \\(18\\).",
        "misconceptionId": "G4-24HOUR:d15-B"
      },
      {
        "text": "\\(16{:}50\\)",
        "correct": false,
        "feedback": "Chose \\(16{:}50\\). Found that Show X is later but added \\(10\\) to the hour instead of \\(12\\), so \\(6 + 10\\) gave \\(16\\). The right addition is \\(6 + 12\\), which gives \\(18\\).",
        "misconceptionId": "G4-24HOUR:d15-C"
      },
      {
        "text": "\\(18{:}50\\)",
        "correct": true,
        "feedback": "Correct. Show X at \\(6{:}50\\) p.m. is \\(18{:}50\\), and \\(18{:}50\\) is after \\(18{:}35\\), so Show X is later. Its \\(24\\)-hour time is \\(18{:}50\\)."
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1, applied to the four-digit times.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d15-A",
        "description": "Chose \\(18{:}35\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Compared \\(18\\) with \\(6\\) and ignored the p.m. on Show X, so Show Y looked later.",
        "remediation": "Show X is \\(18{:}50\\), which is after \\(18{:}35\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d15-B",
        "description": "Chose \\(06{:}50\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Found that Show X is later but wrote its \\(12\\)-hour time with no \\(12\\) hours added.",
        "remediation": "The hour needs \\(6 + 12\\), which gives \\(18\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d15-C",
        "description": "Chose \\(16{:}50\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Found that Show X is later but added \\(10\\) to the hour instead of \\(12\\), so \\(6 + 10\\) gave \\(16\\).",
        "remediation": "The right addition is \\(6 + 12\\), which gives \\(18\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "tier": "S",
    "question": "The school Christmas concert is \\(9\\) days before Christmas Day, \\(25\\) December \\(2027\\). On which date is the concert?",
    "options": [
      {
        "text": "\\(3\\) January \\(2028\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) January \\(2028\\). Counted forward \\(9\\) days from \\(25\\) December instead of back, so \\(25 + 9 = 34\\) and \\(34 − 31 = 3\\). Before means earlier in the month.",
        "misconceptionId": "G4-CALENDAR:d16-A"
      },
      {
        "text": "\\(16\\) December \\(2027\\)",
        "correct": true,
        "feedback": "Correct. Nine days before \\(25\\) December is \\(25 − 9 = 16\\), so \\(16\\) December \\(2027\\)."
      },
      {
        "text": "\\(15\\) December \\(2027\\)",
        "correct": false,
        "feedback": "Chose \\(15\\) December \\(2027\\). Counted back \\(10\\) days, one more than asked. The concert is exactly \\(9\\) days before.",
        "misconceptionId": "G4-CALENDAR:d16-C"
      },
      {
        "text": "\\(17\\) December \\(2027\\)",
        "correct": false,
        "feedback": "Chose \\(17\\) December \\(2027\\). Counted Christmas Day itself as the first of the \\(9\\) days, so moved back only \\(8\\). The concert is \\(9\\) whole days before.",
        "misconceptionId": "G4-CALENDAR:d16-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d16-A",
        "description": "Chose \\(3\\) January \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted forward \\(9\\) days from \\(25\\) December instead of back, so \\(25 + 9 = 34\\) and \\(34 − 31 = 3\\).",
        "remediation": "Before means earlier in the month."
      },
      {
        "misconceptionId": "G4-CALENDAR:d16-C",
        "description": "Chose \\(15\\) December \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted back \\(10\\) days, one more than asked.",
        "remediation": "The concert is exactly \\(9\\) days before."
      },
      {
        "misconceptionId": "G4-CALENDAR:d16-D",
        "description": "Chose \\(17\\) December \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted Christmas Day itself as the first of the \\(9\\) days, so moved back only \\(8\\).",
        "remediation": "The concert is \\(9\\) whole days before."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "tier": "H",
    "question": "A bus leaves at \\(17{:}40\\) and reaches its stop at \\(23{:}15\\). A night train leaves at \\(21{:}50\\) and reaches its stop at \\(04{:}27\\) the next morning. How many minutes longer is the train journey than the bus journey?",
    "options": [
      {
        "text": "\\(62\\) minutes",
        "correct": true,
        "feedback": "Correct. The bus takes \\(335\\) minutes. The train takes \\(130 + 267 = 397\\) minutes through midnight, so \\(397 − 335 = 62\\) minutes."
      },
      {
        "text": "\\(732\\) minutes",
        "correct": false,
        "feedback": "Chose \\(732\\) minutes. Added the bus journey of \\(335\\) minutes to the train journey of \\(397\\) minutes. A comparison needs the difference, so \\(397 − 335 = 62\\) minutes.",
        "misconceptionId": "G4-TIME:d17-B"
      },
      {
        "text": "\\(12\\) minutes",
        "correct": false,
        "feedback": "Chose \\(12\\) minutes. Took the bus minutes the wrong way round, \\(40 − 15 = 25\\), so the bus journey came to \\(6\\) hours \\(25\\) minutes. It is \\(5\\) hours \\(35\\) minutes, and \\(397 − 335 = 62\\) minutes.",
        "misconceptionId": "G4-TIME:d17-C"
      },
      {
        "text": "\\(397\\) minutes",
        "correct": false,
        "feedback": "Chose \\(397\\) minutes. Found only the length of the train journey, \\(2\\) hours \\(10\\) minutes to midnight plus \\(4\\) hours \\(27\\) minutes. The question asks for a difference, so \\(397 − 335 = 62\\) minutes.",
        "misconceptionId": "G4-24HOUR:d17-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d17-B",
        "description": "Chose \\(732\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the bus journey of \\(335\\) minutes to the train journey of \\(397\\) minutes.",
        "remediation": "A comparison needs the difference, so \\(397 − 335 = 62\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d17-C",
        "description": "Chose \\(12\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the bus minutes the wrong way round, \\(40 − 15 = 25\\), so the bus journey came to \\(6\\) hours \\(25\\) minutes.",
        "remediation": "It is \\(5\\) hours \\(35\\) minutes, and \\(397 − 335 = 62\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:d17-D",
        "description": "Chose \\(397\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Found only the length of the train journey, \\(2\\) hours \\(10\\) minutes to midnight plus \\(4\\) hours \\(27\\) minutes.",
        "remediation": "The question asks for a difference, so \\(397 − 335 = 62\\) minutes."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "tier": "H",
    "question": "Kabir was born in \\(2028\\). His sister Anika is \\(4\\) years older than Kabir. Their cousin Veda is \\(3\\) years younger than Anika. Veda's mother is \\(25\\) years older than Veda. How old is Veda's mother in \\(2037\\)?",
    "options": [
      {
        "text": "\\(36\\) years",
        "correct": false,
        "feedback": "Chose \\(36\\) years. Counted \\(2028\\) and \\(2037\\) both, which made Kabir \\(10\\) and every age one more. Kabir is \\(2037 − 2028 = 9\\), so the mother is \\(35\\) years.",
        "misconceptionId": "G4-YEARS:d18-A"
      },
      {
        "text": "\\(41\\) years",
        "correct": false,
        "feedback": "Chose \\(41\\) years. Added \\(3\\) to Anika's age instead of taking it away, so Veda came out as \\(16\\) and her mother as \\(16 + 25 = 41\\). Veda is younger than Anika, so Veda is \\(13 − 3 = 10\\) and her mother is \\(35\\) years.",
        "misconceptionId": "G4-OPSWAP:d18-B"
      },
      {
        "text": "\\(35\\) years",
        "correct": true,
        "feedback": "Correct. Kabir is \\(2037 − 2028 = 9\\), Anika is \\(9 + 4 = 13\\), Veda is \\(13 − 3 = 10\\), and her mother is \\(10 + 25 = 35\\) years."
      },
      {
        "text": "\\(31\\) years",
        "correct": false,
        "feedback": "Chose \\(31\\) years. Took Veda to be \\(3\\) years younger than Kabir, so \\(9 − 3 = 6\\) and \\(6 + 25 = 31\\). Veda is \\(3\\) years younger than Anika, who is \\(13\\), so Veda is \\(10\\) and her mother is \\(35\\) years.",
        "misconceptionId": "G4-YEARS:d18-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-YEARS:d18-A",
        "description": "Chose \\(36\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted \\(2028\\) and \\(2037\\) both, which made Kabir \\(10\\) and every age one more.",
        "remediation": "Kabir is \\(2037 − 2028 = 9\\), so the mother is \\(35\\) years."
      },
      {
        "misconceptionId": "G4-OPSWAP:d18-B",
        "description": "Chose \\(41\\) years",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to Anika's age instead of taking it away, so Veda came out as \\(16\\) and her mother as \\(16 + 25 = 41\\).",
        "remediation": "Veda is younger than Anika, so Veda is \\(13 − 3 = 10\\) and her mother is \\(35\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:d18-D",
        "description": "Chose \\(31\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Took Veda to be \\(3\\) years younger than Kabir, so \\(9 − 3 = 6\\) and \\(6 + 25 = 31\\).",
        "remediation": "Veda is \\(3\\) years younger than Anika, who is \\(13\\), so Veda is \\(10\\) and her mother is \\(35\\) years."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "tier": "S",
    "question": "A hospital's day ward opens at \\(12{:}10\\) p.m. The night ward opens exactly \\(12\\) hours after the day ward. Write the time the night ward opens on the \\(24\\)-hour clock.",
    "options": [
      {
        "text": "\\(12{:}10\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}10\\). Wrote the day ward's time again and left out the \\(12\\) hours. The night ward opens \\(12\\) hours later, which carries the time on to midnight.",
        "misconceptionId": "G4-CALENDAR:d19-A"
      },
      {
        "text": "\\(01{:}10\\)",
        "correct": false,
        "feedback": "Chose \\(01{:}10\\). Counted the \\(12\\) hours on from noon starting at \\(1\\) instead of \\(0\\), so the count went one hour past midnight. Twelve hours after noon is midnight exactly.",
        "misconceptionId": "G4-24HOUR:d19-B"
      },
      {
        "text": "\\(12{:}22\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}22\\). Added \\(12\\) to the minutes, so \\(10 + 12\\) gave \\(22\\), instead of adding \\(12\\) hours. Twelve hours go on the hour, and the hour passes midnight.",
        "misconceptionId": "G4-OPSWAP:d19-C"
      },
      {
        "text": "\\(00{:}10\\)",
        "correct": true,
        "feedback": "Correct. The day ward opens at \\(12{:}10\\), just after noon. Twelve hours after noon is midnight, and midnight is written \\(00{:}00\\) on the \\(24\\)-hour clock, so the night ward opens at \\(00{:}10\\)."
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d19-A",
        "description": "Chose \\(12{:}10\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Wrote the day ward's time again and left out the \\(12\\) hours.",
        "remediation": "The night ward opens \\(12\\) hours later, which carries the time on to midnight."
      },
      {
        "misconceptionId": "G4-24HOUR:d19-B",
        "description": "Chose \\(01{:}10\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted the \\(12\\) hours on from noon starting at \\(1\\) instead of \\(0\\), so the count went one hour past midnight.",
        "remediation": "Twelve hours after noon is midnight exactly."
      },
      {
        "misconceptionId": "G4-OPSWAP:d19-C",
        "description": "Chose \\(12{:}22\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(12\\) to the minutes, so \\(10 + 12\\) gave \\(22\\), instead of adding \\(12\\) hours.",
        "remediation": "Twelve hours go on the hour, and the hour passes midnight."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "tier": "H",
    "question": "A holiday art camp lasts \\(12\\) days and begins on Friday, \\(25\\) February \\(2028\\). Both the first day and the last day count in the \\(12\\) days. On which day and date is the last day of the camp?",
    "options": [
      {
        "text": "Wednesday, \\(8\\) March \\(2028\\)",
        "correct": false,
        "feedback": "Chose Wednesday, \\(8\\) March \\(2028\\). Counted on \\(12\\) days from \\(25\\) February instead of \\(11\\). The first day is already day one, so the last day is \\(11\\) days later.",
        "misconceptionId": "G4-CALENDAR:d20-A"
      },
      {
        "text": "Tuesday, \\(7\\) March \\(2028\\)",
        "correct": true,
        "feedback": "Correct. The last day is \\(11\\) days after \\(25\\) February. February \\(2028\\) has \\(29\\) days, so \\(25 + 11 = 36\\) and \\(36 − 29 = 7\\) March. Eleven days is \\(1\\) week \\(4\\) days, so Friday becomes Tuesday."
      },
      {
        "text": "Wednesday, \\(7\\) March \\(2028\\)",
        "correct": false,
        "feedback": "Chose Wednesday, \\(7\\) March \\(2028\\). Found the date \\(7\\) March, then moved the weekday on \\(12\\) days from Friday. The last day is \\(11\\) days after the start, and \\(11\\) days after Friday is Tuesday.",
        "misconceptionId": "G4-CALENDAR:d20-C"
      },
      {
        "text": "Monday, \\(6\\) March \\(2028\\)",
        "correct": false,
        "feedback": "Chose Monday, \\(6\\) March \\(2028\\). Took February \\(2028\\) as \\(30\\) days, so \\(25 + 11 = 36\\) gave \\(6\\) March. February \\(2028\\) has \\(29\\) days, so the date is \\(7\\) March.",
        "misconceptionId": "G4-CALENDAR:d20-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d20-A",
        "description": "Chose Wednesday, \\(8\\) March \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted on \\(12\\) days from \\(25\\) February instead of \\(11\\).",
        "remediation": "The first day is already day one, so the last day is \\(11\\) days later."
      },
      {
        "misconceptionId": "G4-CALENDAR:d20-C",
        "description": "Chose Wednesday, \\(7\\) March \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Found the date \\(7\\) March, then moved the weekday on \\(12\\) days from Friday.",
        "remediation": "The last day is \\(11\\) days after the start, and \\(11\\) days after Friday is Tuesday."
      },
      {
        "misconceptionId": "G4-CALENDAR:d20-D",
        "description": "Chose Monday, \\(6\\) March \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took February \\(2028\\) as \\(30\\) days, so \\(25 + 11 = 36\\) gave \\(6\\) March.",
        "remediation": "February \\(2028\\) has \\(29\\) days, so the date is \\(7\\) March."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "Late show A runs from \\(18{:}46\\) to \\(21{:}12\\). Late show B runs from \\(22{:}58\\) to \\(02{:}23\\) the next morning. How many minutes longer is show B than show A?",
    "options": [
      {
        "text": "\\(205\\) minutes",
        "correct": false,
        "feedback": "Chose \\(205\\) minutes. Found only the length of show B, \\(62\\) minutes to midnight plus \\(2\\) hours \\(23\\) minutes. The question asks for a difference, so \\(205 − 146 = 59\\) minutes.",
        "misconceptionId": "G4-24HOUR:r1-A"
      },
      {
        "text": "\\(99\\) minutes",
        "correct": false,
        "feedback": "Chose \\(99\\) minutes. Took the gap from \\(22{:}58\\) to midnight as \\(1\\) hour \\(42\\) minutes, using \\(100 − 58\\) as if an hour had \\(100\\) minutes. The gap is \\(62\\) minutes, so show B is \\(205\\) minutes and \\(205 − 146 = 59\\) minutes.",
        "misconceptionId": "G4-24HOUR:r1-B"
      },
      {
        "text": "\\(59\\) minutes",
        "correct": true,
        "feedback": "Correct. Show A is \\(146\\) minutes. Show B is \\(62 + 143 = 205\\) minutes through midnight, so \\(205 − 146 = 59\\) minutes."
      },
      {
        "text": "\\(57\\) minutes",
        "correct": false,
        "feedback": "Chose \\(57\\) minutes. Counted only \\(1\\) hour from \\(22{:}58\\) to midnight and left out the \\(2\\) minutes of the second hour. The gap is \\(62\\) minutes, so show B is \\(205\\) minutes and \\(205 − 146 = 59\\) minutes.",
        "misconceptionId": "G4-24HOUR:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two journeys when one of them passes midnight.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r1-A",
        "description": "Chose \\(205\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Found only the length of show B, \\(62\\) minutes to midnight plus \\(2\\) hours \\(23\\) minutes.",
        "remediation": "The question asks for a difference, so \\(205 − 146 = 59\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:r1-B",
        "description": "Chose \\(99\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took the gap from \\(22{:}58\\) to midnight as \\(1\\) hour \\(42\\) minutes, using \\(100 − 58\\) as if an hour had \\(100\\) minutes.",
        "remediation": "The gap is \\(62\\) minutes, so show B is \\(205\\) minutes and \\(205 − 146 = 59\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:r1-D",
        "description": "Chose \\(57\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted only \\(1\\) hour from \\(22{:}58\\) to midnight and left out the \\(2\\) minutes of the second hour.",
        "remediation": "The gap is \\(62\\) minutes, so show B is \\(205\\) minutes and \\(205 − 146 = 59\\) minutes."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "A school opened in \\(2024\\). The library opened \\(5\\) years after the school, the new hall opened \\(3\\) years after the library, and the gym opened \\(4\\) years after the hall. How many years old is the gym in \\(2040\\)?",
    "options": [
      {
        "text": "\\(8\\) years",
        "correct": false,
        "feedback": "Chose \\(8\\) years. Stopped the chain at the hall in \\(2032\\) and took \\(2040 − 2032 = 8\\), leaving out the \\(4\\) years before the gym opened. The gym opened in \\(2036\\), so it is \\(4\\) years old.",
        "misconceptionId": "G4-YEARS:r2-A"
      },
      {
        "text": "\\(12\\) years",
        "correct": false,
        "feedback": "Chose \\(12\\) years. Added the three gaps, \\(5 + 3 + 4\\), and gave that sum as the gym's age. The gaps only show when the gym opened, in \\(2036\\), and its age is \\(2040 − 2036 = 4\\) years.",
        "misconceptionId": "G4-YEARS:r2-B"
      },
      {
        "text": "\\(16\\) years",
        "correct": false,
        "feedback": "Chose \\(16\\) years. Took \\(2040\\) away from the school's opening year, \\(2040 − 2024 = 16\\), which is the age of the school. The gym is \\(4\\) years old, from \\(2036\\).",
        "misconceptionId": "G4-YEARS:r2-C"
      },
      {
        "text": "\\(4\\) years",
        "correct": true,
        "feedback": "Correct. The library opened in \\(2029\\), the hall in \\(2032\\) and the gym in \\(2036\\), so the gym is \\(2040 − 2036 = 4\\) years old."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an age from a chain of comparisons that start from one year.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-YEARS:r2-A",
        "description": "Chose \\(8\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Stopped the chain at the hall in \\(2032\\) and took \\(2040 − 2032 = 8\\), leaving out the \\(4\\) years before the gym opened.",
        "remediation": "The gym opened in \\(2036\\), so it is \\(4\\) years old."
      },
      {
        "misconceptionId": "G4-YEARS:r2-B",
        "description": "Chose \\(12\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Added the three gaps, \\(5 + 3 + 4\\), and gave that sum as the gym's age.",
        "remediation": "The gaps only show when the gym opened, in \\(2036\\), and its age is \\(2040 − 2036 = 4\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:r2-C",
        "description": "Chose \\(16\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Took \\(2040\\) away from the school's opening year, \\(2040 − 2024 = 16\\), which is the age of the school.",
        "remediation": "The gym is \\(4\\) years old, from \\(2036\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A night train leaves at \\(00{:}35\\), exactly \\(12\\) hours after the day train. Write the time the day train leaves on the \\(24\\)-hour clock.",
    "options": [
      {
        "text": "\\(12{:}35\\)",
        "correct": true,
        "feedback": "Correct. The night train leaves at \\(00{:}35\\), just after midnight. Twelve hours before midnight is noon, which is \\(12{:}00\\), so the day train leaves at \\(12{:}35\\)."
      },
      {
        "text": "\\(23{:}35\\)",
        "correct": false,
        "feedback": "Chose \\(23{:}35\\). Went back \\(1\\) hour from \\(00{:}35\\) instead of \\(12\\) hours, so the time crossed midnight and stopped. Going back \\(12\\) hours from just after midnight reaches just after noon.",
        "misconceptionId": "G4-24HOUR:r3-B"
      },
      {
        "text": "\\(00{:}35\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}35\\). Wrote the night train's time again and left out the \\(12\\) hours between the two trains. The day train leaves \\(12\\) hours before the night train, not at the same time.",
        "misconceptionId": "G4-TIME:r3-C"
      },
      {
        "text": "\\(00{:}23\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}23\\). Took \\(12\\) away from the minutes instead of the hours, so \\(35 − 12\\) gave \\(23\\). Twelve hours come off the hour, and the hour \\(00\\) goes back to \\(12\\).",
        "misconceptionId": "G4-TIME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for moving \\(12\\) hours between a time just after noon and a time just after midnight on the \\(24\\)-hour clock.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r3-B",
        "description": "Chose \\(23{:}35\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Went back \\(1\\) hour from \\(00{:}35\\) instead of \\(12\\) hours, so the time crossed midnight and stopped.",
        "remediation": "Going back \\(12\\) hours from just after midnight reaches just after noon."
      },
      {
        "misconceptionId": "G4-TIME:r3-C",
        "description": "Chose \\(00{:}35\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the night train's time again and left out the \\(12\\) hours between the two trains.",
        "remediation": "The day train leaves \\(12\\) hours before the night train, not at the same time."
      },
      {
        "misconceptionId": "G4-TIME:r3-D",
        "description": "Chose \\(00{:}23\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(12\\) away from the minutes instead of the hours, so \\(35 − 12\\) gave \\(23\\).",
        "remediation": "Twelve hours come off the hour, and the hour \\(00\\) goes back to \\(12\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A school lunch break lasts \\(25\\) minutes and ends at the time the clock shown tells, in the afternoon. The timetable board accepts only \\(24\\)-hour times. Which time must be typed in for the start of lunch?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"36.00\" x2=\"120.00\" y2=\"22.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"27.51\" x2=\"130.24\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"29.03\" x2=\"140.38\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"31.55\" x2=\"150.28\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"35.04\" x2=\"159.86\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"47.25\" x2=\"169.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"44.76\" x2=\"177.60\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"50.89\" x2=\"185.57\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"57.77\" x2=\"192.83\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"65.34\" x2=\"199.28\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"78.00\" x2=\"204.87\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"82.17\" x2=\"209.53\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"91.26\" x2=\"213.20\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"100.66\" x2=\"215.86\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"110.28\" x2=\"217.46\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"204.00\" y1=\"120.00\" x2=\"218.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"129.72\" x2=\"217.46\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"139.34\" x2=\"215.86\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"148.74\" x2=\"213.20\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"157.83\" x2=\"209.53\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"162.00\" x2=\"204.87\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"174.66\" x2=\"199.28\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"182.23\" x2=\"192.83\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"189.11\" x2=\"185.57\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"195.24\" x2=\"177.60\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"192.75\" x2=\"169.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"204.96\" x2=\"159.86\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"208.45\" x2=\"150.28\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"210.97\" x2=\"140.38\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"212.49\" x2=\"130.24\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"204.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"212.49\" x2=\"109.76\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"210.97\" x2=\"99.62\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"208.45\" x2=\"89.72\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"204.96\" x2=\"80.14\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"192.75\" x2=\"71.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"195.24\" x2=\"62.40\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"189.11\" x2=\"54.43\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"182.23\" x2=\"47.17\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"174.66\" x2=\"40.72\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"162.00\" x2=\"35.13\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"157.83\" x2=\"30.47\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"148.74\" x2=\"26.80\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"139.34\" x2=\"24.14\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"129.72\" x2=\"22.54\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"36.00\" y1=\"120.00\" x2=\"22.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"110.28\" x2=\"22.54\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"100.66\" x2=\"24.14\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"91.26\" x2=\"26.80\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"82.17\" x2=\"30.47\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"78.00\" x2=\"35.13\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"65.34\" x2=\"40.72\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"57.77\" x2=\"47.17\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"50.89\" x2=\"54.43\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"44.76\" x2=\"62.40\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"47.25\" x2=\"71.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"35.04\" x2=\"80.14\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"31.55\" x2=\"89.72\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"29.03\" x2=\"99.62\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"27.51\" x2=\"109.76\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"148.68\" y2=\"79.04\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"199.67\" y2=\"74.00\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(13{:}15\\)",
        "correct": false,
        "feedback": "Chose \\(13{:}15\\). Took the smaller minutes from the larger, \\(25 − 10\\) giving \\(15\\), and left the hour at \\(1\\) p.m. Only \\(10\\) minutes fit before \\(1\\) o'clock, so the other \\(15\\) minutes carry back into the hour before.",
        "misconceptionId": "G4-24HOUR:r4-A"
      },
      {
        "text": "\\(12{:}45\\)",
        "correct": true,
        "feedback": "Correct. The clock shows \\(1{:}10\\) in the afternoon, which is \\(13{:}10\\). Going back \\(10\\) minutes reaches \\(13{:}00\\) and going back \\(15\\) more reaches \\(12{:}45\\), because \\(10 + 15 = 25\\). The hour just after noon stays \\(12\\), so lunch starts at \\(12{:}45\\)."
      },
      {
        "text": "\\(13{:}35\\)",
        "correct": false,
        "feedback": "Chose \\(13{:}35\\). Added the \\(25\\) minutes to the time on the clock instead of taking them away, so the time moved on to \\(13{:}35\\). The break ends at the clock time, so it started earlier.",
        "misconceptionId": "G4-TIME:r4-C"
      },
      {
        "text": "\\(00{:}45\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}45\\). Worked out \\(12{:}45\\) and then took \\(12\\) from the hour as if it needed a p.m. change, leaving \\(00\\). In the noon hour nothing is added or taken away, and the hour is written \\(12\\).",
        "misconceptionId": "G4-24HOUR:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a time in the noon hour on the \\(24\\)-hour clock.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r4-A",
        "description": "Chose \\(13{:}15\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took the smaller minutes from the larger, \\(25 − 10\\) giving \\(15\\), and left the hour at \\(1\\) p.m.",
        "remediation": "Only \\(10\\) minutes fit before \\(1\\) o'clock, so the other \\(15\\) minutes carry back into the hour before."
      },
      {
        "misconceptionId": "G4-TIME:r4-C",
        "description": "Chose \\(13{:}35\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the \\(25\\) minutes to the time on the clock instead of taking them away, so the time moved on to \\(13{:}35\\).",
        "remediation": "The break ends at the clock time, so it started earlier."
      },
      {
        "misconceptionId": "G4-24HOUR:r4-D",
        "description": "Chose \\(00{:}45\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Worked out \\(12{:}45\\) and then took \\(12\\) from the hour as if it needed a p.m. change, leaving \\(00\\).",
        "remediation": "In the noon hour nothing is added or taken away, and the hour is written \\(12\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Stall P at the Holi fair opens on \\(3\\) March \\(2027\\) and stays open for \\(4\\) weeks. Stall Q opens \\(3\\) days after P and stays open for \\(2\\) weeks. How many days after Q closes does P close?",
    "options": [
      {
        "text": "\\(14\\) days",
        "correct": false,
        "feedback": "Chose \\(14\\) days. Subtracted the lengths, \\(28 − 14\\), and ignored that Q opens later. Q closes later because it opens \\(3\\) days after P.",
        "misconceptionId": "G4-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(25\\) days",
        "correct": false,
        "feedback": "Chose \\(25\\) days. Took the \\(3\\)-day gap away from P's \\(28\\) days and ignored the length of Q's stay. Q stays open \\(14\\) days.",
        "misconceptionId": "G4-CALENDAR:r5-B"
      },
      {
        "text": "\\(42\\) days",
        "correct": false,
        "feedback": "Chose \\(42\\) days. Added the two lengths, \\(28 + 14\\). A gap between two closing days is found by subtracting, not adding.",
        "misconceptionId": "G4-CALENDAR:r5-C"
      },
      {
        "text": "\\(11\\) days",
        "correct": true,
        "feedback": "Correct. P stays open \\(28\\) days. Q closes \\(3 + 14 = 17\\) days after P opens, so P closes \\(28 − 17 = 11\\) days after Q."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many days apart two end dates are when each is set by a start and a length.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r5-A",
        "description": "Chose \\(14\\) days",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the lengths, \\(28 − 14\\), and ignored that Q opens later.",
        "remediation": "Q closes later because it opens \\(3\\) days after P."
      },
      {
        "misconceptionId": "G4-CALENDAR:r5-B",
        "description": "Chose \\(25\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took the \\(3\\)-day gap away from P's \\(28\\) days and ignored the length of Q's stay.",
        "remediation": "Q stays open \\(14\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:r5-C",
        "description": "Chose \\(42\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the two lengths, \\(28 + 14\\).",
        "remediation": "A gap between two closing days is found by subtracting, not adding."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "The first fee instalment is due on \\(10\\) February \\(2032\\) and the second on \\(10\\) May \\(2032\\). How many days are there between the two instalments?",
    "options": [
      {
        "text": "\\(89\\) days",
        "correct": false,
        "feedback": "Chose \\(89\\) days. Added the days of February, March and April as \\(28 + 31 + 30\\), using \\(28\\) for February. \\(2032\\) is a leap year, so February has \\(29\\) days and the total is \\(90\\) days.",
        "misconceptionId": "G4-CALENDAR:r6-A"
      },
      {
        "text": "\\(90\\) days",
        "correct": true,
        "feedback": "Correct. \\(2032\\) is a leap year, so February has \\(29\\) days. From \\(10\\) February to \\(10\\) March is \\(29\\) days, to \\(10\\) April is \\(31\\) more, and to \\(10\\) May is \\(30\\) more, so \\(29 + 31 + 30 = 90\\) days."
      },
      {
        "text": "\\(84\\) days",
        "correct": false,
        "feedback": "Chose \\(84\\) days. Took every month as \\(4\\) weeks of \\(28\\) days, so \\(3 × 28 = 84\\). Months have \\(29\\), \\(30\\) or \\(31\\) days, so the three months add up to \\(29 + 31 + 30 = 90\\) days.",
        "misconceptionId": "G4-CALENDAR:r6-C"
      },
      {
        "text": "\\(121\\) days",
        "correct": false,
        "feedback": "Chose \\(121\\) days. Added the days of all four months named, \\(29 + 31 + 30 + 31 = 121\\), though only three months lie between the dates. The days in May are not counted, so it is \\(90\\) days.",
        "misconceptionId": "G4-CALENDAR:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the days between two dates when February was in a leap year.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r6-A",
        "description": "Chose \\(89\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the days of February, March and April as \\(28 + 31 + 30\\), using \\(28\\) for February.",
        "remediation": "\\(2032\\) is a leap year, so February has \\(29\\) days and the total is \\(90\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:r6-C",
        "description": "Chose \\(84\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took every month as \\(4\\) weeks of \\(28\\) days, so \\(3 × 28 = 84\\).",
        "remediation": "Months have \\(29\\), \\(30\\) or \\(31\\) days, so the three months add up to \\(29 + 31 + 30 = 90\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:r6-D",
        "description": "Chose \\(121\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the days of all four months named, \\(29 + 31 + 30 + 31 = 121\\), though only three months lie between the dates.",
        "remediation": "The days in May are not counted, so it is \\(90\\) days."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A hospital's visiting ends when the evening round finishes. Round \\(1\\) finishes at \\(5{:}45\\) p.m. and Round \\(2\\) finishes at \\(18{:}10\\). Visiting ends at the later of the two. Write that time on the \\(12\\)-hour clock with a.m. or p.m.",
    "options": [
      {
        "text": "\\(6{:}10\\) p.m.",
        "correct": true,
        "feedback": "Correct. Write both on the \\(24\\)-hour clock: \\(5{:}45\\) p.m. is \\(17{:}45\\), and \\(18{:}10\\) is already a \\(24\\)-hour time. The later is \\(18{:}10\\), and \\(18 − 12 = 6\\), so visiting ends at \\(6{:}10\\) p.m."
      },
      {
        "text": "\\(5{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}45\\) p.m. Picked the earlier of the two times instead of the later one. Round \\(1\\) is \\(17{:}45\\), which is before \\(18{:}10\\).",
        "misconceptionId": "G4-WRONGOP:r7-B"
      },
      {
        "text": "\\(8{:}10\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}10\\) p.m. Took \\(10\\) away from the hour \\(18\\) instead of \\(12\\), so \\(18 − 10\\) gave \\(8\\). The change to the \\(12\\)-hour clock takes away \\(12\\).",
        "misconceptionId": "G4-TIME:r7-C"
      },
      {
        "text": "\\(6{:}10\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}10\\) a.m. Wrote a.m. after changing \\(18\\) into \\(6\\), as if \\(6\\) were a morning hour. The hour \\(18\\) is in the evening, so the time is \\(6{:}10\\) p.m., not \\(6{:}10\\) a.m.",
        "misconceptionId": "G4-24HOUR:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking the later of two mixed-form times and writing it on the \\(12\\)-hour clock.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r7-B",
        "description": "Chose \\(5{:}45\\) p.m.",
        "rootCause": "Wrong Operation Substituted — Picked the earlier of the two times instead of the later one.",
        "remediation": "Round \\(1\\) is \\(17{:}45\\), which is before \\(18{:}10\\)."
      },
      {
        "misconceptionId": "G4-TIME:r7-C",
        "description": "Chose \\(8{:}10\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(10\\) away from the hour \\(18\\) instead of \\(12\\), so \\(18 − 10\\) gave \\(8\\).",
        "remediation": "The change to the \\(12\\)-hour clock takes away \\(12\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r7-D",
        "description": "Chose \\(6{:}10\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Wrote a.m. after changing \\(18\\) into \\(6\\), as if \\(6\\) were a morning hour.",
        "remediation": "The hour \\(18\\) is in the evening, so the time is \\(6{:}10\\) p.m., not \\(6{:}10\\) a.m."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Batch A of the cricket camp runs from \\(3\\) June to \\(9\\) June. Batch B runs from \\(7\\) June to \\(12\\) June. How many different days have at least one batch?",
    "options": [
      {
        "text": "\\(13\\) days",
        "correct": false,
        "feedback": "Chose \\(13\\) days. Added the \\(7\\) days of batch A and the \\(6\\) days of batch B, so the shared days were counted twice. Days that belong to both batches must be taken away once.",
        "misconceptionId": "G4-CALENDAR:r8-A"
      },
      {
        "text": "\\(11\\) days",
        "correct": false,
        "feedback": "Chose \\(11\\) days. Found \\(13\\) and then took away only \\(2\\) shared days, \\(9 − 7\\), instead of \\(3\\). The shared days are \\(7\\), \\(8\\) and \\(9\\) June.",
        "misconceptionId": "G4-CALENDAR:r8-B"
      },
      {
        "text": "\\(10\\) days",
        "correct": true,
        "feedback": "Correct. The camp runs from \\(3\\) June to \\(12\\) June, so \\(12 − 3 = 9\\) and \\(1\\) more makes \\(10\\) days."
      },
      {
        "text": "\\(7\\) days",
        "correct": false,
        "feedback": "Chose \\(7\\) days. Counted only the days of batch A. Batch B adds days after the 9th.",
        "misconceptionId": "G4-CALENDAR:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting days that belong to two parts only once.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r8-A",
        "description": "Chose \\(13\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the \\(7\\) days of batch A and the \\(6\\) days of batch B, so the shared days were counted twice.",
        "remediation": "Days that belong to both batches must be taken away once."
      },
      {
        "misconceptionId": "G4-CALENDAR:r8-B",
        "description": "Chose \\(11\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Found \\(13\\) and then took away only \\(2\\) shared days, \\(9 − 7\\), instead of \\(3\\).",
        "remediation": "The shared days are \\(7\\), \\(8\\) and \\(9\\) June."
      },
      {
        "misconceptionId": "G4-CALENDAR:r8-D",
        "description": "Chose \\(7\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted only the days of batch A.",
        "remediation": "Batch B adds days after the 9th."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "A clock's hour hand is between \\(6\\) and \\(7\\). Its minute hand points to \\(10\\). Meera starts her homework at the time the study-room clock shows in the evening, and works for \\(40\\) minutes. At what time does she finish?",
    "options": [
      {
        "text": "\\(7{:}40\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}40\\) p.m. Added \\(50 + 40 = 90\\) minutes, moved the hour on by \\(1\\), and then wrote the \\(40\\) homework minutes instead of the \\(30\\) left over. After \\(60\\) minutes are used for the hour, \\(90 − 60 = 30\\) remain.",
        "misconceptionId": "G4-TIME:r9-A"
      },
      {
        "text": "\\(7{:}30\\) p.m.",
        "correct": true,
        "feedback": "Correct. The clock shows \\(6{:}50\\) p.m., since \\(10 × 5 = 50\\) minutes past \\(6\\). Adding \\(40\\) minutes gives \\(50 + 40 = 90\\) minutes, which is \\(1\\) hour \\(30\\) minutes, so she finishes at \\(7{:}30\\) p.m."
      },
      {
        "text": "\\(6{:}30\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}30\\) p.m. Added \\(50 + 40 = 90\\) minutes and kept the \\(30\\) left over, but left the hour unchanged. The \\(60\\) minutes taken out of \\(90\\) make one more hour, so the hour goes up by \\(1\\).",
        "misconceptionId": "G4-TIME:r9-C"
      },
      {
        "text": "\\(8{:}30\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}30\\) p.m. Took the hour from the number the hour hand is heading towards, \\(7\\), and added \\(40\\) minutes to \\(7{:}50\\). The hour hand has not reached \\(7\\), so the start hour is \\(6\\).",
        "misconceptionId": "G4-CLOCKREAD:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a later time by adding minutes to a time read from a clock.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:r9-A",
        "description": "Chose \\(7{:}40\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(50 + 40 = 90\\) minutes, moved the hour on by \\(1\\), and then wrote the \\(40\\) homework minutes instead of the \\(30\\) left over.",
        "remediation": "After \\(60\\) minutes are used for the hour, \\(90 − 60 = 30\\) remain."
      },
      {
        "misconceptionId": "G4-TIME:r9-C",
        "description": "Chose \\(6{:}30\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(50 + 40 = 90\\) minutes and kept the \\(30\\) left over, but left the hour unchanged.",
        "remediation": "The \\(60\\) minutes taken out of \\(90\\) make one more hour, so the hour goes up by \\(1\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:r9-D",
        "description": "Chose \\(8{:}30\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Took the hour from the number the hour hand is heading towards, \\(7\\), and added \\(40\\) minutes to \\(7{:}50\\).",
        "remediation": "The hour hand has not reached \\(7\\), so the start hour is \\(6\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "The night bus leaves Nellore at \\(10{:}40\\) p.m. and the journey takes \\(5\\) hours \\(35\\) minutes. At what time does it reach its stop?",
    "options": [
      {
        "text": "\\(5{:}35\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}35\\) a.m. Counted the whole journey of \\(5\\) hours \\(35\\) minutes from midnight and left out the \\(80\\) minutes before midnight. Only \\(255\\) minutes of the journey are after midnight, so it is \\(4{:}15\\) a.m.",
        "misconceptionId": "G4-24HOUR:r10-A"
      },
      {
        "text": "\\(3{:}15\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}15\\) a.m. Added \\(5\\) hours to reach \\(3{:}40\\) a.m. and then \\(35\\) minutes more, but dropped the extra hour when the minutes passed \\(60\\). The \\(40\\) minutes and \\(35\\) minutes make \\(75\\) minutes, which is \\(1\\) hour \\(15\\) minutes, so the bus reaches its stop at \\(4{:}15\\) a.m.",
        "misconceptionId": "G4-24HOUR:r10-B"
      },
      {
        "text": "\\(4{:}15\\) a.m.",
        "correct": true,
        "feedback": "Correct. From \\(10{:}40\\) p.m. to midnight is \\(80\\) minutes, and \\(5\\) hours \\(35\\) minutes is \\(335\\) minutes, so \\(335 − 80 = 255\\) minutes remain after midnight, which is \\(4\\) hours \\(15\\) minutes, so the bus reaches its stop at \\(4{:}15\\) a.m."
      },
      {
        "text": "\\(5{:}05\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}05\\) p.m. Took \\(5\\) hours \\(35\\) minutes away from \\(10{:}40\\) p.m. instead of adding it on. A bus that leaves at night reaches its stop later, after midnight, at \\(4{:}15\\) a.m.",
        "misconceptionId": "G4-24HOUR:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long a night train journey lasts when it crosses midnight.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r10-A",
        "description": "Chose \\(5{:}35\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted the whole journey of \\(5\\) hours \\(35\\) minutes from midnight and left out the \\(80\\) minutes before midnight.",
        "remediation": "Only \\(255\\) minutes of the journey are after midnight, so it is \\(4{:}15\\) a.m."
      },
      {
        "misconceptionId": "G4-24HOUR:r10-B",
        "description": "Chose \\(3{:}15\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added \\(5\\) hours to reach \\(3{:}40\\) a.m. and then \\(35\\) minutes more, but dropped the extra hour when the minutes passed \\(60\\).",
        "remediation": "The \\(40\\) minutes and \\(35\\) minutes make \\(75\\) minutes, which is \\(1\\) hour \\(15\\) minutes, so the bus reaches its stop at \\(4{:}15\\) a.m."
      },
      {
        "misconceptionId": "G4-24HOUR:r10-D",
        "description": "Chose \\(5{:}05\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took \\(5\\) hours \\(35\\) minutes away from \\(10{:}40\\) p.m. instead of adding it on.",
        "remediation": "A bus that leaves at night reaches its stop later, after midnight, at \\(4{:}15\\) a.m."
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
  title: "Time — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every time cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
