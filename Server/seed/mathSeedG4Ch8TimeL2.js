// Time — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch08-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch8TimeL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-8-time";
const CHAPTER_NAME = "Time";
const LEVEL = 2;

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
    "question": "The kitchen clock says quarter to \\(9\\) in the morning. Which digital time shows the same moment?",
    "options": [
      {
        "text": "\\(9{:}15\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}15\\) a.m. Read quarter to \\(9\\) as quarter past \\(9\\). Quarter past adds \\(15\\) minutes to \\(9\\), but quarter to takes \\(15\\) minutes away from \\(9\\).",
        "misconceptionId": "G4-CLOCKREAD:w1-A"
      },
      {
        "text": "\\(9{:}45\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}45\\) a.m. Joined the hour \\(9\\) from the words to \\(45\\) minutes. Quarter to \\(9\\) is before \\(9\\) has arrived, so the hour is \\(8\\).",
        "misconceptionId": "G4-TIME:w1-B"
      },
      {
        "text": "\\(8{:}45\\) a.m.",
        "correct": true,
        "feedback": "Correct. Quarter to \\(9\\) is \\(15\\) minutes before \\(9\\), which is \\(45\\) minutes past \\(8\\), and it is morning, so \\(8{:}45\\) a.m."
      },
      {
        "text": "\\(8{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}45\\) p.m. Wrote p.m. after the right digits, but the stem says it is the morning. Morning times take a.m.",
        "misconceptionId": "G4-24HOUR:w1-D"
      }
    ],
    "retryHint": "Quarter to means \\(15\\) minutes before the next hour, so the hour on the clock is the one before.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:w1-A",
        "description": "Chose \\(9{:}15\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read quarter to \\(9\\) as quarter past \\(9\\).",
        "remediation": "Quarter past adds \\(15\\) minutes to \\(9\\), but quarter to takes \\(15\\) minutes away from \\(9\\)."
      },
      {
        "misconceptionId": "G4-TIME:w1-B",
        "description": "Chose \\(9{:}45\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Joined the hour \\(9\\) from the words to \\(45\\) minutes.",
        "remediation": "Quarter to \\(9\\) is before \\(9\\) has arrived, so the hour is \\(8\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:w1-D",
        "description": "Chose \\(8{:}45\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Wrote p.m. after the right digits, but the stem says it is the morning.",
        "remediation": "Morning times take a.m."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "The school trip bus leaves school at \\(08{:}40\\) and reaches the fort at \\(10{:}05\\). How many minutes does the journey take?",
    "options": [
      {
        "text": "\\(85\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(08{:}40\\) to \\(09{:}00\\) is \\(20\\) minutes, \\(09{:}00\\) to \\(10{:}00\\) is \\(60\\), and \\(10{:}00\\) to \\(10{:}05\\) is \\(5\\), so \\(20 + 60 + 5 = 85\\) minutes."
      },
      {
        "text": "\\(155\\) minutes",
        "correct": false,
        "feedback": "Chose \\(155\\) minutes. Subtracted the hours first, \\(10 − 8 = 2\\) hours, then took \\(5\\) away from \\(40\\) the wrong way round to get \\(35\\) minutes. The right working is \\(20\\) minutes to \\(09{:}00\\) plus \\(65\\) more, \\(85\\) minutes.",
        "misconceptionId": "G4-TIME:w2-B"
      },
      {
        "text": "\\(105\\) minutes",
        "correct": false,
        "feedback": "Chose \\(105\\) minutes. Counted \\(40\\) minutes to reach the next hour, but the minutes in \\(08{:}40\\) are already past, so only \\(20\\) minutes remain to \\(09{:}00\\). The right working is \\(20 + 65 = 85\\) minutes.",
        "misconceptionId": "G4-24HOUR:w2-C"
      },
      {
        "text": "\\(125\\) minutes",
        "correct": false,
        "feedback": "Chose \\(125\\) minutes. Counted the time from \\(08{:}40\\) to \\(10{:}00\\) as \\(2\\) hours, then added \\(5\\) minutes. From \\(08{:}40\\) to \\(10{:}00\\) is only \\(80\\) minutes, so the right working is \\(80 + 5 = 85\\) minutes.",
        "misconceptionId": "G4-24HOUR:w2-D"
      }
    ],
    "retryHint": "Count on from \\(08{:}40\\) to the next whole hour, then to \\(10{:}00\\), then to \\(10{:}05\\), and add the three parts.",
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w2-B",
        "description": "Chose \\(155\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted the hours first, \\(10 − 8 = 2\\) hours, then took \\(5\\) away from \\(40\\) the wrong way round to get \\(35\\) minutes.",
        "remediation": "The right working is \\(20\\) minutes to \\(09{:}00\\) plus \\(65\\) more, \\(85\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:w2-C",
        "description": "Chose \\(105\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted \\(40\\) minutes to reach the next hour, but the minutes in \\(08{:}40\\) are already past, so only \\(20\\) minutes remain to \\(09{:}00\\).",
        "remediation": "The right working is \\(20 + 65 = 85\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:w2-D",
        "description": "Chose \\(125\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted the time from \\(08{:}40\\) to \\(10{:}00\\) as \\(2\\) hours, then added \\(5\\) minutes.",
        "remediation": "From \\(08{:}40\\) to \\(10{:}00\\) is only \\(80\\) minutes, so the right working is \\(80 + 5 = 85\\) minutes."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A train and bus board shows a night bus at \\(00{:}20\\) and a day bus at \\(12{:}20\\) p.m. Which sentence says both times correctly?",
    "options": [
      {
        "text": "Both buses are \\(20\\) minutes after midnight.",
        "correct": false,
        "feedback": "Chose both buses after midnight. Treated \\(12{:}20\\) p.m. as a night time because it starts with \\(12\\), but \\(12\\) with p.m. is just after noon.",
        "misconceptionId": "G4-24HOUR:w3-A"
      },
      {
        "text": "The night bus is \\(20\\) minutes after noon and the day bus is \\(20\\) minutes after midnight.",
        "correct": false,
        "feedback": "Chose the sentence with noon and midnight swapped. Matched \\(00\\) with noon and \\(12\\) with midnight, but \\(00{:}00\\) is midnight and \\(12{:}00\\) is noon.",
        "misconceptionId": "G4-24HOUR:w3-B"
      },
      {
        "text": "Both buses are \\(20\\) minutes after noon.",
        "correct": false,
        "feedback": "Chose both buses after noon. Read the hour \\(00\\) as \\(12\\), so both times looked like the middle of the day. The hour \\(00\\) is the start of the day.",
        "misconceptionId": "G4-CALENDAR:w3-C"
      },
      {
        "text": "The night bus is \\(20\\) minutes after midnight and the day bus is \\(20\\) minutes after noon.",
        "correct": true,
        "feedback": "Correct. The hour \\(00\\) starts the day at midnight, so \\(00{:}20\\) is \\(20\\) minutes after midnight, and \\(12{:}20\\) p.m. is \\(20\\) minutes after noon."
      }
    ],
    "retryHint": "The hour \\(00\\) means the day has just begun. The hour \\(12\\) with p.m. means the middle of the day.",
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:w3-A",
        "description": "Chose Both buses are \\(20\\) minutes after midnight.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Treated \\(12{:}20\\) p.m. as a night time because it starts with \\(12\\), but \\(12\\) with p.m. is just after noon.",
        "remediation": "For p.m. times after 12 noon add 12 to the hour; 12 midnight is 00:00. Write a.m. or p.m. with every 12-hour time."
      },
      {
        "misconceptionId": "G4-24HOUR:w3-B",
        "description": "Chose The night bus is \\(20\\) minutes after noon and the day bus is \\(20\\) minutes after midnight.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Matched \\(00\\) with noon and \\(12\\) with midnight, but \\(00{:}00\\) is midnight and \\(12{:}00\\) is noon.",
        "remediation": "For p.m. times after 12 noon add 12 to the hour; 12 midnight is 00:00. Write a.m. or p.m. with every 12-hour time."
      },
      {
        "misconceptionId": "G4-CALENDAR:w3-C",
        "description": "Chose Both buses are \\(20\\) minutes after noon.",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Read the hour \\(00\\) as \\(12\\), so both times looked like the middle of the day.",
        "remediation": "The hour \\(00\\) is the start of the day."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "A holiday art camp lasts \\(17\\) days. How many weeks and days is that?",
    "options": [
      {
        "text": "\\(2\\) weeks \\(5\\) days",
        "correct": false,
        "feedback": "Chose \\(2\\) weeks \\(5\\) days. Counted \\(6\\) days in each week instead of \\(7\\), so \\(2\\) weeks used \\(12\\) days and left \\(5\\). A week has \\(7\\) days.",
        "misconceptionId": "G4-CALENDAR:w4-A"
      },
      {
        "text": "\\(2\\) weeks \\(3\\) days",
        "correct": true,
        "feedback": "Correct. Two weeks is \\(14\\) days, and \\(17 − 14 = 3\\) days are left, so it is \\(2\\) weeks \\(3\\) days."
      },
      {
        "text": "\\(3\\) weeks \\(4\\) days",
        "correct": false,
        "feedback": "Chose \\(3\\) weeks \\(4\\) days. Rounded up to \\(3\\) full weeks, which is \\(21\\) days, and wrote the \\(4\\) days it overshoots as extra. Seventeen days is less than \\(3\\) weeks.",
        "misconceptionId": "G4-CALENDAR:w4-C"
      },
      {
        "text": "\\(1\\) week \\(10\\) days",
        "correct": false,
        "feedback": "Chose \\(1\\) week \\(10\\) days. Took away only one week of \\(7\\) days and left \\(10\\) days uncounted. The \\(10\\) days hold another whole week.",
        "misconceptionId": "G4-CALENDAR:w4-D"
      }
    ],
    "retryHint": "Take away \\(7\\) days again and again, counting each take-away as one week, and keep the days that are left.",
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:w4-A",
        "description": "Chose \\(2\\) weeks \\(5\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted \\(6\\) days in each week instead of \\(7\\), so \\(2\\) weeks used \\(12\\) days and left \\(5\\).",
        "remediation": "A week has \\(7\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:w4-C",
        "description": "Chose \\(3\\) weeks \\(4\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Rounded up to \\(3\\) full weeks, which is \\(21\\) days, and wrote the \\(4\\) days it overshoots as extra.",
        "remediation": "Seventeen days is less than \\(3\\) weeks."
      },
      {
        "misconceptionId": "G4-CALENDAR:w4-D",
        "description": "Chose \\(1\\) week \\(10\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took away only one week of \\(7\\) days and left \\(10\\) days uncounted.",
        "remediation": "The \\(10\\) days hold another whole week."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "Meena spent \\(85\\) minutes cooking a festival lunch. How long is that in hours and minutes?",
    "options": [
      {
        "text": "\\(1\\) hour \\(45\\) minutes",
        "correct": false,
        "feedback": "Chose \\(1\\) hour \\(45\\) minutes. Took away \\(40\\) minutes to make the hour, as if an hour had \\(40\\) minutes. An hour has \\(60\\) minutes, so \\(85 − 60 = 25\\) minutes remain.",
        "misconceptionId": "G4-TIME:w5-A"
      },
      {
        "text": "\\(1\\) hour \\(85\\) minutes",
        "correct": false,
        "feedback": "Chose \\(1\\) hour \\(85\\) minutes. Wrote \\(1\\) hour but kept all \\(85\\) minutes as well. Taking out the hour uses up \\(60\\) minutes, so \\(85 − 60 = 25\\) minutes remain.",
        "misconceptionId": "G4-TIME:w5-B"
      },
      {
        "text": "\\(8\\) hours \\(5\\) minutes",
        "correct": false,
        "feedback": "Chose \\(8\\) hours \\(5\\) minutes. Read the digits of \\(85\\) as \\(8\\) hours and \\(5\\) minutes. The \\(85\\) counts minutes, and \\(60\\) of them make \\(1\\) hour, leaving \\(25\\) minutes.",
        "misconceptionId": "G4-TIME:w5-C"
      },
      {
        "text": "\\(1\\) hour \\(25\\) minutes",
        "correct": true,
        "feedback": "Correct. One hour is \\(60\\) minutes, and \\(85 − 60 = 25\\) minutes are left, so \\(85\\) minutes is \\(1\\) hour \\(25\\) minutes."
      }
    ],
    "retryHint": "Take \\(60\\) minutes away to make \\(1\\) hour, then see how many minutes are left.",
    "backward": "Converting larger to smaller units, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w5-A",
        "description": "Chose \\(1\\) hour \\(45\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took away \\(40\\) minutes to make the hour, as if an hour had \\(40\\) minutes.",
        "remediation": "An hour has \\(60\\) minutes, so \\(85 − 60 = 25\\) minutes remain."
      },
      {
        "misconceptionId": "G4-TIME:w5-B",
        "description": "Chose \\(1\\) hour \\(85\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote \\(1\\) hour but kept all \\(85\\) minutes as well.",
        "remediation": "Taking out the hour uses up \\(60\\) minutes, so \\(85 − 60 = 25\\) minutes remain."
      },
      {
        "misconceptionId": "G4-TIME:w5-C",
        "description": "Chose \\(8\\) hours \\(5\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Read the digits of \\(85\\) as \\(8\\) hours and \\(5\\) minutes.",
        "remediation": "The \\(85\\) counts minutes, and \\(60\\) of them make \\(1\\) hour, leaving \\(25\\) minutes."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "The mid-year exams start on \\(14\\) November \\(2027\\) and the final exams start on \\(14\\) April \\(2028\\). How many months are there from \\(14\\) November \\(2027\\) to \\(14\\) April \\(2028\\)?",
    "options": [
      {
        "text": "\\(7\\) months",
        "correct": false,
        "feedback": "Chose \\(7\\) months. Subtracted the month numbers the small way round, \\(11 − 4 = 7\\), without moving across the end of the year. Count on instead: \\(1\\) month to December and \\(4\\) more to April is \\(5\\) months.",
        "misconceptionId": "G4-CALENDAR:w6-A"
      },
      {
        "text": "\\(6\\) months",
        "correct": false,
        "feedback": "Chose \\(6\\) months. Counted the names November, December, January, February, March, April, including November itself. The start month is not a step, so it is \\(5\\) months.",
        "misconceptionId": "G4-CALENDAR:w6-B"
      },
      {
        "text": "\\(5\\) months",
        "correct": true,
        "feedback": "Correct. From November to December is \\(1\\) month and from December to April is \\(4\\) more months, so \\(1 + 4 = 5\\) months."
      },
      {
        "text": "\\(4\\) months",
        "correct": false,
        "feedback": "Chose \\(4\\) months. Counted only the months between, December, January, February and March, and left out the step into April. The answer is \\(1 + 4 = 5\\) months.",
        "misconceptionId": "G4-CALENDAR:w6-D"
      }
    ],
    "retryHint": "First count the months up to the end of the year, then count on the months from January to the second month.",
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:w6-A",
        "description": "Chose \\(7\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Subtracted the month numbers the small way round, \\(11 − 4 = 7\\), without moving across the end of the year.",
        "remediation": "Count on instead: \\(1\\) month to December and \\(4\\) more to April is \\(5\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:w6-B",
        "description": "Chose \\(6\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted the names November, December, January, February, March, April, including November itself.",
        "remediation": "The start month is not a step, so it is \\(5\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:w6-D",
        "description": "Chose \\(4\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted only the months between, December, January, February and March, and left out the step into April.",
        "remediation": "The answer is \\(1 + 4 = 5\\) months."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A cinema list shows Show A at \\(12{:}50\\) p.m. and Show B at \\(13{:}05\\). Which show starts later, and why?",
    "options": [
      {
        "text": "Show B, because \\(13{:}05\\) is \\(1{:}05\\) p.m., which is after \\(12{:}50\\) p.m.",
        "correct": true,
        "feedback": "Correct. Write both times the same way: \\(13{:}05\\) is \\(1{:}05\\) p.m., and \\(1{:}05\\) p.m. comes after \\(12{:}50\\) p.m., so Show B starts later."
      },
      {
        "text": "Show A, because \\(12\\) is more than \\(1\\).",
        "correct": false,
        "feedback": "Chose Show A, because \\(12\\) is more than \\(1\\). Read \\(13{:}05\\) as \\(1{:}05\\) and compared the \\(1\\) with the \\(12\\), forgetting that \\(13{:}05\\) is already after noon. Show B starts at \\(13{:}05\\), which is later than \\(12{:}50\\) p.m.",
        "misconceptionId": "G4-24HOUR:w7-B"
      },
      {
        "text": "Show A, because \\(50\\) minutes is more than \\(5\\) minutes.",
        "correct": false,
        "feedback": "Chose Show A, because \\(50\\) minutes is more than \\(5\\) minutes. Compared only the minutes, \\(50\\) against \\(5\\), and ignored the hours. The hours differ first: \\(12\\) comes before \\(13\\).",
        "misconceptionId": "G4-TIME:w7-C"
      },
      {
        "text": "Show B, because \\(12{:}50\\) p.m. is a morning time.",
        "correct": false,
        "feedback": "Chose Show B, because \\(12{:}50\\) p.m. is a morning time. Counted the hour just after noon as a morning hour, although p.m. means after noon. Show B is later because \\(13\\) hours is after \\(12\\) hours.",
        "misconceptionId": "G4-24HOUR:w7-D"
      }
    ],
    "retryHint": "Change one time into the other form first, then compare the hours before the minutes.",
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:w7-B",
        "description": "Chose Show A, because \\(12\\) is more than \\(1\\).",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Read \\(13{:}05\\) as \\(1{:}05\\) and compared the \\(1\\) with the \\(12\\), forgetting that \\(13{:}05\\) is already after noon.",
        "remediation": "Show B starts at \\(13{:}05\\), which is later than \\(12{:}50\\) p.m."
      },
      {
        "misconceptionId": "G4-TIME:w7-C",
        "description": "Chose Show A, because \\(50\\) minutes is more than \\(5\\) minutes.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared only the minutes, \\(50\\) against \\(5\\), and ignored the hours.",
        "remediation": "The hours differ first: \\(12\\) comes before \\(13\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:w7-D",
        "description": "Chose Show B, because \\(12{:}50\\) p.m. is a morning time.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted the hour just after noon as a morning hour, although p.m. means after noon.",
        "remediation": "Show B is later because \\(13\\) hours is after \\(12\\) hours."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The school calendar says \\(1\\) June \\(2027\\) is a Tuesday. June has \\(30\\) days. How many Sundays are in June \\(2027\\)?",
    "options": [
      {
        "text": "\\(3\\) Sundays",
        "correct": false,
        "feedback": "Chose \\(3\\) Sundays. Started at \\(13\\) June and so missed the first Sunday. The Sundays are \\(6\\), \\(13\\), \\(20\\) and \\(27\\).",
        "misconceptionId": "G4-CALENDAR:w8-A"
      },
      {
        "text": "\\(4\\) Sundays",
        "correct": true,
        "feedback": "Correct. The first Sunday is \\(6\\) June, and adding \\(7\\) each time gives \\(13\\), \\(20\\) and \\(27\\), while \\(34\\) is past the end. That is \\(4\\) Sundays."
      },
      {
        "text": "\\(6\\) Sundays",
        "correct": false,
        "feedback": "Chose \\(6\\) Sundays. Used \\(6\\), the date of the first Sunday, as the number of Sundays. The \\(6\\) is a date, and there are only four Sundays in the month.",
        "misconceptionId": "G4-CALENDAR:w8-C"
      },
      {
        "text": "\\(5\\) Sundays",
        "correct": false,
        "feedback": "Chose \\(5\\) Sundays. Divided \\(30\\) by \\(7\\) to get \\(4\\) with \\(2\\) left over, then rounded up to \\(5\\). The \\(2\\) left-over days are \\(29\\) and \\(30\\) June, a Tuesday and a Wednesday, which are not Sundays.",
        "misconceptionId": "G4-CALENDAR:w8-D"
      }
    ],
    "retryHint": "Find the date of the first Sunday, then keep adding \\(7\\) while the date is still inside the month.",
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:w8-A",
        "description": "Chose \\(3\\) Sundays",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Started at \\(13\\) June and so missed the first Sunday.",
        "remediation": "The Sundays are \\(6\\), \\(13\\), \\(20\\) and \\(27\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:w8-C",
        "description": "Chose \\(6\\) Sundays",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Used \\(6\\), the date of the first Sunday, as the number of Sundays.",
        "remediation": "The \\(6\\) is a date, and there are only four Sundays in the month."
      },
      {
        "misconceptionId": "G4-CALENDAR:w8-D",
        "description": "Chose \\(5\\) Sundays",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Divided \\(30\\) by \\(7\\) to get \\(4\\) with \\(2\\) left over, then rounded up to \\(5\\).",
        "remediation": "The \\(2\\) left-over days are \\(29\\) and \\(30\\) June, a Tuesday and a Wednesday, which are not Sundays."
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
    "question": "The clock shown is the school bell clock and it shows a morning time. What time does it show on a digital clock?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"84.52\" y2=\"101.53\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"87.50\" y2=\"63.71\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(10{:}05\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(10{:}05\\) a.m. Read the time as \\(5\\) minutes after \\(10\\). The minute hand has not yet reached the \\(12\\), so the time is earlier than \\(10\\) o'clock.",
        "misconceptionId": "G4-TIME:d1-A"
      },
      {
        "text": "\\(10{:}55\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(10{:}55\\) a.m. Took the hour from the number the hour hand is heading towards, \\(10\\), and kept the \\(55\\) minutes. The hour hand has not reached \\(10\\), so the hour is \\(9\\).",
        "misconceptionId": "G4-CLOCKREAD:d1-B"
      },
      {
        "text": "\\(9{:}55\\) a.m.",
        "correct": true,
        "feedback": "Correct. The hour hand is just before \\(10\\), so the hour is \\(9\\), and the minute hand on \\(11\\) is \\(11 × 5 = 55\\) minutes past \\(9\\), so \\(9{:}55\\) a.m."
      },
      {
        "text": "\\(9{:}05\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}05\\) a.m. Took the hour before \\(10\\) correctly but gave the \\(5\\) minutes still to go as the minutes past. The minute hand on \\(11\\) shows \\(11 × 5 = 55\\) minutes have passed since \\(9\\).",
        "misconceptionId": "G4-TIME:d1-D"
      }
    ],
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d1-A",
        "description": "Chose \\(10{:}05\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Read the time as \\(5\\) minutes after \\(10\\).",
        "remediation": "The minute hand has not yet reached the \\(12\\), so the time is earlier than \\(10\\) o'clock."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d1-B",
        "description": "Chose \\(10{:}55\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Took the hour from the number the hour hand is heading towards, \\(10\\), and kept the \\(55\\) minutes.",
        "remediation": "The hour hand has not reached \\(10\\), so the hour is \\(9\\)."
      },
      {
        "misconceptionId": "G4-TIME:d1-D",
        "description": "Chose \\(9{:}05\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the hour before \\(10\\) correctly but gave the \\(5\\) minutes still to go as the minutes past.",
        "remediation": "The minute hand on \\(11\\) shows \\(11 × 5 = 55\\) minutes have passed since \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Train \\(17\\) reaches Vijayawada at \\(11{:}48\\). The next train to Chennai leaves Vijayawada at \\(14{:}21\\). How many minutes does a passenger wait at Vijayawada?",
    "options": [
      {
        "text": "\\(207\\) minutes",
        "correct": false,
        "feedback": "Chose \\(207\\) minutes. Subtracted the hours, \\(14 − 11 = 3\\) hours, then took \\(21\\) away from \\(48\\) to get \\(27\\) minutes. That takes the minutes the wrong way round; counting on gives \\(12 + 120 + 21 = 153\\) minutes.",
        "misconceptionId": "G4-TIME:d2-A"
      },
      {
        "text": "\\(153\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(11{:}48\\) to \\(12{:}00\\) is \\(12\\) minutes, \\(12{:}00\\) to \\(14{:}00\\) is \\(120\\) minutes, and \\(14{:}00\\) to \\(14{:}21\\) is \\(21\\) minutes, so \\(12 + 120 + 21 = 153\\) minutes."
      },
      {
        "text": "\\(132\\) minutes",
        "correct": false,
        "feedback": "Chose \\(132\\) minutes. Counted on to \\(14{:}00\\) only, \\(12\\) minutes to \\(12{:}00\\) and \\(2\\) hours more, and left out the last \\(21\\) minutes. The full wait is \\(12 + 120 + 21 = 153\\) minutes.",
        "misconceptionId": "G4-CLOCKREAD:d2-C"
      },
      {
        "text": "\\(273\\) minutes",
        "correct": false,
        "feedback": "Chose \\(273\\) minutes. Worked out \\(1421 − 1148\\) as if the times were ordinary numbers, but an hour has \\(60\\) minutes, not \\(100\\). Counting on gives \\(12 + 120 + 21 = 153\\) minutes.",
        "misconceptionId": "G4-TIME:d2-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d2-A",
        "description": "Chose \\(207\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted the hours, \\(14 − 11 = 3\\) hours, then took \\(21\\) away from \\(48\\) to get \\(27\\) minutes.",
        "remediation": "That takes the minutes the wrong way round; counting on gives \\(12 + 120 + 21 = 153\\) minutes."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d2-C",
        "description": "Chose \\(132\\) minutes",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Counted on to \\(14{:}00\\) only, \\(12\\) minutes to \\(12{:}00\\) and \\(2\\) hours more, and left out the last \\(21\\) minutes.",
        "remediation": "The full wait is \\(12 + 120 + 21 = 153\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d2-D",
        "description": "Chose \\(273\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Worked out \\(1421 − 1148\\) as if the times were ordinary numbers, but an hour has \\(60\\) minutes, not \\(100\\).",
        "remediation": "Counting on gives \\(12 + 120 + 21 = 153\\) minutes."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "The clock shown tells when afternoon visiting begins at a hospital, a little after noon. Which \\(24\\)-hour time is this?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"128.66\" y2=\"80.95\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"152.50\" y2=\"176.29\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(12{:}52\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}52\\). Wrote the minute digits of \\(25\\) the wrong way round. The hand on \\(5\\) gives \\(25\\) minutes, in that order.",
        "misconceptionId": "G4-TIME:d3-A"
      },
      {
        "text": "\\(00{:}25\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}25\\). Wrote noon as \\(00\\) instead of \\(12\\), so the time came out just after midnight. Noon is \\(12{:}00\\), and midnight is \\(00{:}00\\).",
        "misconceptionId": "G4-24HOUR:d3-B"
      },
      {
        "text": "\\(12{:}05\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}05\\). Read the numeral the minute hand points to, \\(5\\), as the number of minutes. Each numeral stands for \\(5\\) minutes, so the hand on \\(5\\) means \\(5 × 5 = 25\\) minutes.",
        "misconceptionId": "G4-CLOCKREAD:d3-C"
      },
      {
        "text": "\\(12{:}25\\)",
        "correct": true,
        "feedback": "Correct. The hour hand is just past the \\(12\\), so the hour is \\(12\\), as noon is \\(12{:}00\\). The minute hand is on \\(5\\) and \\(5 × 5 = 25\\), so the time is \\(12{:}25\\)."
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d3-A",
        "description": "Chose \\(12{:}52\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Wrote the minute digits of \\(25\\) the wrong way round.",
        "remediation": "The hand on \\(5\\) gives \\(25\\) minutes, in that order."
      },
      {
        "misconceptionId": "G4-24HOUR:d3-B",
        "description": "Chose \\(00{:}25\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Wrote noon as \\(00\\) instead of \\(12\\), so the time came out just after midnight.",
        "remediation": "Noon is \\(12{:}00\\), and midnight is \\(00{:}00\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d3-C",
        "description": "Chose \\(12{:}05\\)",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read the numeral the minute hand points to, \\(5\\), as the number of minutes.",
        "remediation": "Each numeral stands for \\(5\\) minutes, so the hand on \\(5\\) means \\(5 × 5 = 25\\) minutes."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The holiday art camp starts on Tuesday, \\(5\\) October \\(2027\\). Its exhibition is on \\(25\\) October \\(2027\\). On which day and date is the exhibition?",
    "options": [
      {
        "text": "Monday, \\(25\\) October \\(2027\\)",
        "correct": true,
        "feedback": "Correct. The gap is \\(25 − 5 = 20\\) days, which is \\(2\\) weeks \\(6\\) days. Two weeks keep Tuesday, and \\(6\\) days later is Monday."
      },
      {
        "text": "Wednesday, \\(25\\) October \\(2027\\)",
        "correct": false,
        "feedback": "Chose Wednesday, \\(25\\) October \\(2027\\). Counted back \\(6\\) days from Tuesday instead of forward \\(6\\). After \\(2\\) whole weeks the day is still Tuesday, and \\(6\\) days later is Monday.",
        "misconceptionId": "G4-CALENDAR:d4-B"
      },
      {
        "text": "Tuesday, \\(25\\) October \\(2027\\)",
        "correct": false,
        "feedback": "Chose Tuesday, \\(25\\) October \\(2027\\). Counted both \\(5\\) October and \\(25\\) October, which gave \\(21\\) days, exactly \\(3\\) weeks. The gap is \\(25 − 5 = 20\\) days, not \\(21\\).",
        "misconceptionId": "G4-CALENDAR:d4-C"
      },
      {
        "text": "Thursday, \\(25\\) October \\(2027\\)",
        "correct": false,
        "feedback": "Chose Thursday, \\(25\\) October \\(2027\\). Moved on \\(2\\) days, the number of whole weeks, instead of the \\(6\\) days left over. The \\(2\\) weeks bring the same weekday, and the left-over \\(6\\) days decide it.",
        "misconceptionId": "G4-CALENDAR:d4-D"
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d4-B",
        "description": "Chose Wednesday, \\(25\\) October \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted back \\(6\\) days from Tuesday instead of forward \\(6\\).",
        "remediation": "After \\(2\\) whole weeks the day is still Tuesday, and \\(6\\) days later is Monday."
      },
      {
        "misconceptionId": "G4-CALENDAR:d4-C",
        "description": "Chose Tuesday, \\(25\\) October \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted both \\(5\\) October and \\(25\\) October, which gave \\(21\\) days, exactly \\(3\\) weeks.",
        "remediation": "The gap is \\(25 − 5 = 20\\) days, not \\(21\\)."
      },
      {
        "misconceptionId": "G4-CALENDAR:d4-D",
        "description": "Chose Thursday, \\(25\\) October \\(2027\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Moved on \\(2\\) days, the number of whole weeks, instead of the \\(6\\) days left over.",
        "remediation": "The \\(2\\) weeks bring the same weekday, and the left-over \\(6\\) days decide it."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A school sports day starts at \\(8{:}48\\) a.m. and ends at \\(11{:}22\\) a.m. How long does it last?",
    "options": [
      {
        "text": "\\(3\\) hours \\(26\\) minutes",
        "correct": false,
        "feedback": "Chose \\(3\\) hours \\(26\\) minutes. Subtracted the hours, \\(11 − 8 = 3\\), and took the smaller minutes from the larger, \\(48 − 22 = 26\\). The gap from \\(8{:}48\\) a.m. to \\(9{:}00\\) a.m. is only \\(12\\) minutes, so the time is \\(2\\) hours \\(34\\) minutes.",
        "misconceptionId": "G4-TIME:d5-A"
      },
      {
        "text": "\\(3\\) hours \\(34\\) minutes",
        "correct": false,
        "feedback": "Chose \\(3\\) hours \\(34\\) minutes. Counted \\(11 − 8 = 3\\) hours and kept the \\(34\\) minutes, without giving back the hour that those minutes pass through. Only \\(2\\) whole hours remain, so the answer is \\(2\\) hours \\(34\\) minutes.",
        "misconceptionId": "G4-TIME:d5-B"
      },
      {
        "text": "\\(2\\) hours \\(34\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(8{:}48\\) a.m. to \\(9{:}00\\) a.m. is \\(12\\) minutes, then \\(2\\) hours to \\(11{:}00\\) a.m., then \\(22\\) more, so \\(12 + 22 = 34\\) minutes and the total is \\(2\\) hours \\(34\\) minutes."
      },
      {
        "text": "\\(2\\) hours \\(26\\) minutes",
        "correct": false,
        "feedback": "Chose \\(2\\) hours \\(26\\) minutes. Gave back the hour correctly but then took \\(22\\) away from \\(48\\) for the minutes. The minutes run from \\(48\\) up to the next hour and on to \\(22\\), so the answer is \\(2\\) hours \\(34\\) minutes.",
        "misconceptionId": "G4-TIME:d5-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d5-A",
        "description": "Chose \\(3\\) hours \\(26\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted the hours, \\(11 − 8 = 3\\), and took the smaller minutes from the larger, \\(48 − 22 = 26\\).",
        "remediation": "The gap from \\(8{:}48\\) a.m. to \\(9{:}00\\) a.m. is only \\(12\\) minutes, so the time is \\(2\\) hours \\(34\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d5-B",
        "description": "Chose \\(3\\) hours \\(34\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(11 − 8 = 3\\) hours and kept the \\(34\\) minutes, without giving back the hour that those minutes pass through.",
        "remediation": "Only \\(2\\) whole hours remain, so the answer is \\(2\\) hours \\(34\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d5-D",
        "description": "Chose \\(2\\) hours \\(26\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Gave back the hour correctly but then took \\(22\\) away from \\(48\\) for the minutes.",
        "remediation": "The minutes run from \\(48\\) up to the next hour and on to \\(22\\), so the answer is \\(2\\) hours \\(34\\) minutes."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Work on a new school building began on \\(14\\) October \\(2026\\) and finished on \\(14\\) May \\(2029\\). How long did the work take?",
    "options": [
      {
        "text": "\\(3\\) years \\(5\\) months",
        "correct": false,
        "feedback": "Chose \\(3\\) years \\(5\\) months. Subtracted the years, \\(2029 − 2026 = 3\\), and the month numbers the smaller from the larger, \\(10 − 5 = 5\\), ignoring that May comes before October in the year. October to May is \\(7\\) months, so it is \\(2\\) years \\(7\\) months.",
        "misconceptionId": "G4-CALENDAR:d6-A"
      },
      {
        "text": "\\(3\\) years \\(7\\) months",
        "correct": false,
        "feedback": "Chose \\(3\\) years \\(7\\) months. Found the \\(7\\) months correctly but left the \\(3\\) years from \\(2029 − 2026\\) without taking away the year borrowed. The years are \\(2\\), so it is \\(2\\) years \\(7\\) months.",
        "misconceptionId": "G4-CALENDAR:d6-B"
      },
      {
        "text": "\\(2\\) years \\(5\\) months",
        "correct": false,
        "feedback": "Chose \\(2\\) years \\(5\\) months. Took one year off \\(3\\) years to get \\(2\\) years, but then still used \\(10 − 5 = 5\\) as the months. October to May is really \\(2 + 5 = 7\\) months.",
        "misconceptionId": "G4-CALENDAR:d6-C"
      },
      {
        "text": "\\(2\\) years \\(7\\) months",
        "correct": true,
        "feedback": "Correct. From October \\(2026\\) to October \\(2028\\) is \\(2\\) years. From October to December is \\(2\\) months and December to May is \\(5\\) more months, so \\(2 + 5 = 7\\) months, and the time is \\(2\\) years \\(7\\) months."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d6-A",
        "description": "Chose \\(3\\) years \\(5\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Subtracted the years, \\(2029 − 2026 = 3\\), and the month numbers the smaller from the larger, \\(10 − 5 = 5\\), ignoring that May comes before October in the year.",
        "remediation": "October to May is \\(7\\) months, so it is \\(2\\) years \\(7\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:d6-B",
        "description": "Chose \\(3\\) years \\(7\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Found the \\(7\\) months correctly but left the \\(3\\) years from \\(2029 − 2026\\) without taking away the year borrowed.",
        "remediation": "The years are \\(2\\), so it is \\(2\\) years \\(7\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:d6-C",
        "description": "Chose \\(2\\) years \\(5\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took one year off \\(3\\) years to get \\(2\\) years, but then still used \\(10 − 5 = 5\\) as the months.",
        "remediation": "October to May is really \\(2 + 5 = 7\\) months."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "Four friends reach cricket practice in the same evening. Arun reaches at \\(6{:}10\\) p.m., Bela at quarter to \\(6\\) p.m., Chitra at \\(20\\) minutes past \\(5\\) p.m. and Deepak at \\(5\\) minutes to \\(6\\) p.m. Who reaches first?",
    "options": [
      {
        "text": "Chitra",
        "correct": true,
        "feedback": "Correct. The times are \\(6{:}10\\) p.m., \\(5{:}45\\) p.m., \\(5{:}20\\) p.m. and \\(5{:}55\\) p.m., and the smallest is \\(5{:}20\\) p.m., so Chitra."
      },
      {
        "text": "Bela",
        "correct": false,
        "feedback": "Chose Bela. Turned quarter to \\(6\\) into \\(5{:}15\\) by using quarter past, which looks earliest. Quarter to \\(6\\) is \\(15\\) minutes before \\(6\\), which is \\(5{:}45\\).",
        "misconceptionId": "G4-CLOCKREAD:d7-B"
      },
      {
        "text": "Arun",
        "correct": false,
        "feedback": "Chose Arun. Compared only the minute numbers \\(10\\), \\(45\\), \\(20\\) and \\(55\\), and picked the smallest, \\(10\\). The hours differ, and Arun's \\(6\\) o'clock hour is the latest.",
        "misconceptionId": "G4-TIME:d7-C"
      },
      {
        "text": "Deepak",
        "correct": false,
        "feedback": "Chose Deepak. Read \\(5\\) minutes to \\(6\\) as \\(5\\) minutes past \\(5\\), which gives \\(5{:}05\\) and looks earliest. It is \\(5\\) minutes before \\(6\\), which is \\(5{:}55\\).",
        "misconceptionId": "G4-CLOCKREAD:d7-D"
      }
    ],
    "backward": "Telling the time to the nearest minute, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:d7-B",
        "description": "Chose Bela",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Turned quarter to \\(6\\) into \\(5{:}15\\) by using quarter past, which looks earliest.",
        "remediation": "Quarter to \\(6\\) is \\(15\\) minutes before \\(6\\), which is \\(5{:}45\\)."
      },
      {
        "misconceptionId": "G4-TIME:d7-C",
        "description": "Chose Arun",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared only the minute numbers \\(10\\), \\(45\\), \\(20\\) and \\(55\\), and picked the smallest, \\(10\\).",
        "remediation": "The hours differ, and Arun's \\(6\\) o'clock hour is the latest."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d7-D",
        "description": "Chose Deepak",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read \\(5\\) minutes to \\(6\\) as \\(5\\) minutes past \\(5\\), which gives \\(5{:}05\\) and looks earliest.",
        "remediation": "It is \\(5\\) minutes before \\(6\\), which is \\(5{:}55\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Buses to Siddipet leave the bus stand at \\(08{:}41\\); \\(09{:}14\\); \\(09{:}36\\); \\(10{:}09\\); \\(10{:}44\\). Ravi reaches the bus stand at \\(09{:}20\\) and needs \\(25\\) minutes to buy a ticket and find the bus. At what time does the first bus he can catch leave?",
    "options": [
      {
        "text": "\\(09{:}36\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}36\\). Took the first bus after \\(09{:}20\\) and left out the \\(25\\) minutes Ravi needs. He is ready at \\(09{:}45\\), after the \\(09{:}36\\) bus has gone, so the first bus he can catch is \\(10{:}09\\).",
        "misconceptionId": "G4-24HOUR:d8-A"
      },
      {
        "text": "\\(10{:}09\\)",
        "correct": true,
        "feedback": "Correct. Ravi is ready \\(25\\) minutes after \\(09{:}20\\), at \\(09{:}45\\), and the first bus after that leaves at \\(10{:}09\\)."
      },
      {
        "text": "\\(09{:}45\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}45\\). Added \\(25\\) minutes to \\(09{:}20\\) and gave the answer \\(09{:}45\\), which is the time Ravi is ready, not a bus time. The first bus after \\(09{:}45\\) leaves at \\(10{:}09\\).",
        "misconceptionId": "G4-CLOCKREAD:d8-C"
      },
      {
        "text": "\\(10{:}14\\)",
        "correct": false,
        "feedback": "Chose \\(10{:}14\\). Joined the hour \\(10\\) of the \\(10{:}09\\) bus with the minutes \\(14\\) of the \\(09{:}14\\) bus. No bus leaves at that time; the first bus Ravi can catch leaves at \\(10{:}09\\).",
        "misconceptionId": "G4-24HOUR:d8-D"
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d8-A",
        "description": "Chose \\(09{:}36\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took the first bus after \\(09{:}20\\) and left out the \\(25\\) minutes Ravi needs.",
        "remediation": "He is ready at \\(09{:}45\\), after the \\(09{:}36\\) bus has gone, so the first bus he can catch is \\(10{:}09\\)."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d8-C",
        "description": "Chose \\(09{:}45\\)",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Added \\(25\\) minutes to \\(09{:}20\\) and gave the answer \\(09{:}45\\), which is the time Ravi is ready, not a bus time.",
        "remediation": "The first bus after \\(09{:}45\\) leaves at \\(10{:}09\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d8-D",
        "description": "Chose \\(10{:}14\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Joined the hour \\(10\\) of the \\(10{:}09\\) bus with the minutes \\(14\\) of the \\(09{:}14\\) bus.",
        "remediation": "No bus leaves at that time; the first bus Ravi can catch leaves at \\(10{:}09\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "An airport notice lists three flights: Flight Q leaves at \\(1{:}10\\) p.m., Flight R at \\(11{:}55\\) a.m. and Flight S at \\(12{:}40\\) p.m. Which list puts them in order, earliest first?",
    "options": [
      {
        "text": "Flight R, Flight S, Flight Q",
        "correct": true,
        "feedback": "Correct. Write all three on the \\(24\\)-hour clock: \\(1{:}10\\) p.m. is \\(13{:}10\\), \\(12{:}40\\) p.m. is \\(12{:}40\\), and \\(11{:}55\\) stays as it is. Comparing the four-digit times gives \\(11{:}55\\), then \\(12{:}40\\), then \\(13{:}10\\), so R, S, Q."
      },
      {
        "text": "Flight S, Flight Q, Flight R",
        "correct": false,
        "feedback": "Chose Flight S, Flight Q, Flight R. Added \\(12\\) to \\(11{:}55\\), which is already a \\(24\\)-hour time, so it became \\(23{:}55\\) and looked last. Flight R at \\(11{:}55\\) is a morning time and is the earliest.",
        "misconceptionId": "G4-24HOUR:d9-B"
      },
      {
        "text": "Flight Q, Flight R, Flight S",
        "correct": false,
        "feedback": "Chose Flight Q, Flight R, Flight S. Compared the hour numbers \\(1\\), \\(11\\) and \\(12\\) and ignored the p.m. on Flight Q, so it looked earliest. Flight Q at \\(1{:}10\\) p.m. is \\(13{:}10\\), the latest of the three.",
        "misconceptionId": "G4-24HOUR:d9-C"
      },
      {
        "text": "Flight Q, Flight S, Flight R",
        "correct": false,
        "feedback": "Chose Flight Q, Flight S, Flight R. Ordered the flights by their minutes only, \\(10\\), \\(40\\) and \\(55\\), and ignored the hours. The hours decide the order first.",
        "misconceptionId": "G4-TIME:d9-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1, applied to the four-digit times.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d9-B",
        "description": "Chose Flight S, Flight Q, Flight R",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added \\(12\\) to \\(11{:}55\\), which is already a \\(24\\)-hour time, so it became \\(23{:}55\\) and looked last.",
        "remediation": "Flight R at \\(11{:}55\\) is a morning time and is the earliest."
      },
      {
        "misconceptionId": "G4-24HOUR:d9-C",
        "description": "Chose Flight Q, Flight R, Flight S",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Compared the hour numbers \\(1\\), \\(11\\) and \\(12\\) and ignored the p.m. on Flight Q, so it looked earliest.",
        "remediation": "Flight Q at \\(1{:}10\\) p.m. is \\(13{:}10\\), the latest of the three."
      },
      {
        "misconceptionId": "G4-TIME:d9-D",
        "description": "Chose Flight Q, Flight S, Flight R",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Ordered the flights by their minutes only, \\(10\\), \\(40\\) and \\(55\\), and ignored the hours.",
        "remediation": "The hours decide the order first."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Sports-day practice is held every day from \\(6\\) September \\(2027\\) to \\(27\\) September \\(2027\\), counting both of those days. How many days of practice is that?",
    "options": [
      {
        "text": "\\(33\\) days",
        "correct": false,
        "feedback": "Chose \\(33\\) days. Added the two dates, \\(6 + 27\\), instead of subtracting them. The practice lasts from the 6th to the 27th, a span of \\(21\\) days.",
        "misconceptionId": "G4-OPSWAP:d10-A"
      },
      {
        "text": "\\(22\\) days",
        "correct": true,
        "feedback": "Correct. From \\(6\\) to \\(27\\) is \\(27 − 6 = 21\\) days, and the first day counts too, so \\(21 + 1 = 22\\) days."
      },
      {
        "text": "\\(20\\) days",
        "correct": false,
        "feedback": "Chose \\(20\\) days. Subtracted \\(27 − 6 = 21\\) and then took away \\(1\\) more day. Both the first and the last day count, so \\(1\\) must be added, not taken away.",
        "misconceptionId": "G4-CALENDAR:d10-C"
      },
      {
        "text": "\\(21\\) days",
        "correct": false,
        "feedback": "Chose \\(21\\) days. Subtracted \\(27 − 6\\) and stopped, so the first day of practice was left out. Both end days count, so one more day is needed.",
        "misconceptionId": "G4-CALENDAR:d10-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d10-A",
        "description": "Chose \\(33\\) days",
        "rootCause": "Wrong Operation Substituted — Added the two dates, \\(6 + 27\\), instead of subtracting them.",
        "remediation": "The practice lasts from the 6th to the 27th, a span of \\(21\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:d10-C",
        "description": "Chose \\(20\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Subtracted \\(27 − 6 = 21\\) and then took away \\(1\\) more day.",
        "remediation": "Both the first and the last day count, so \\(1\\) must be added, not taken away."
      },
      {
        "misconceptionId": "G4-CALENDAR:d10-D",
        "description": "Chose \\(21\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Subtracted \\(27 − 6\\) and stopped, so the first day of practice was left out.",
        "remediation": "Both end days count, so one more day is needed."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A bus leaves in the morning at the time clock A shows and reaches the city in the afternoon at the time clock B shows, as the clocks shown tell. How long is the journey?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 270\" width=\"500\" height=\"270\" role=\"img\" aria-label=\"Two analogue clock faces side by side, A on the left and B on the right, each with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time on clock A is to be read from the clock; the time on clock B is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two analogue clock faces side by side, A on the left and B on the right, each with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time on clock A is to be read from the clock; the time on clock B is to be read from the clock</title>\n<rect width=\"500\" height=\"270\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"A\">\n<circle class=\"face\" cx=\"120.00\" cy=\"150.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"94.00\" x2=\"120.00\" y2=\"82.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"88.34\" x2=\"127.11\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"89.35\" x2=\"134.14\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"91.03\" x2=\"141.01\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"93.36\" x2=\"147.66\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"101.50\" x2=\"154.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"99.84\" x2=\"159.97\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"103.93\" x2=\"165.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"108.51\" x2=\"170.53\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"113.56\" x2=\"175.01\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"122.00\" x2=\"178.89\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"124.78\" x2=\"182.12\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"130.84\" x2=\"184.67\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"137.11\" x2=\"186.51\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"143.52\" x2=\"187.63\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"150.00\" x2=\"188.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"156.48\" x2=\"187.63\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"162.89\" x2=\"186.51\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"169.16\" x2=\"184.67\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"175.22\" x2=\"182.12\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"178.00\" x2=\"178.89\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"186.44\" x2=\"175.01\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"191.49\" x2=\"170.53\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"196.07\" x2=\"165.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"200.16\" x2=\"159.97\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"198.50\" x2=\"154.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"206.64\" x2=\"147.66\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"208.97\" x2=\"141.01\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"210.65\" x2=\"134.14\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"211.66\" x2=\"127.11\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"206.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"211.66\" x2=\"112.89\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"210.65\" x2=\"105.86\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"208.97\" x2=\"98.99\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"206.64\" x2=\"92.34\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"198.50\" x2=\"86.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"200.16\" x2=\"80.03\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"196.07\" x2=\"74.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"191.49\" x2=\"69.47\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"186.44\" x2=\"64.99\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"178.00\" x2=\"61.11\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"175.22\" x2=\"57.88\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"169.16\" x2=\"55.33\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"162.89\" x2=\"53.49\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"156.48\" x2=\"52.37\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"150.00\" x2=\"52.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"143.52\" x2=\"52.37\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"137.11\" x2=\"53.49\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"130.84\" x2=\"55.33\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"124.78\" x2=\"57.88\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"122.00\" x2=\"61.11\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"113.56\" x2=\"64.99\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"108.51\" x2=\"69.47\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"103.93\" x2=\"74.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"99.84\" x2=\"80.03\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"101.50\" x2=\"86.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"93.36\" x2=\"92.34\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"91.03\" x2=\"98.99\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"89.35\" x2=\"105.86\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"88.34\" x2=\"112.89\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"239.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"71.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"150.00\" x2=\"96.49\" y2=\"117.64\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"150.00\" x2=\"58.18\" y2=\"129.91\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"150.00\" r=\"5\" fill=\"#1d2a3a\"/>\n<text class=\"label\" x=\"120.00\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">A</text>\n</g>\n<g class=\"clock\" data-clock=\"B\">\n<circle class=\"face\" cx=\"380.00\" cy=\"150.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"380.00\" y1=\"94.00\" x2=\"380.00\" y2=\"82.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"386.48\" y1=\"88.34\" x2=\"387.11\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"392.89\" y1=\"89.35\" x2=\"394.14\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"399.16\" y1=\"91.03\" x2=\"401.01\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"405.22\" y1=\"93.36\" x2=\"407.66\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"408.00\" y1=\"101.50\" x2=\"414.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"416.44\" y1=\"99.84\" x2=\"419.97\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"421.49\" y1=\"103.93\" x2=\"425.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"426.07\" y1=\"108.51\" x2=\"430.53\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"430.16\" y1=\"113.56\" x2=\"435.01\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"428.50\" y1=\"122.00\" x2=\"438.89\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"436.64\" y1=\"124.78\" x2=\"442.12\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"438.97\" y1=\"130.84\" x2=\"444.67\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"440.65\" y1=\"137.11\" x2=\"446.51\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"441.66\" y1=\"143.52\" x2=\"447.63\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"436.00\" y1=\"150.00\" x2=\"448.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"441.66\" y1=\"156.48\" x2=\"447.63\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"440.65\" y1=\"162.89\" x2=\"446.51\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"438.97\" y1=\"169.16\" x2=\"444.67\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"436.64\" y1=\"175.22\" x2=\"442.12\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"428.50\" y1=\"178.00\" x2=\"438.89\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"430.16\" y1=\"186.44\" x2=\"435.01\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"426.07\" y1=\"191.49\" x2=\"430.53\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"421.49\" y1=\"196.07\" x2=\"425.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"416.44\" y1=\"200.16\" x2=\"419.97\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"408.00\" y1=\"198.50\" x2=\"414.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"405.22\" y1=\"206.64\" x2=\"407.66\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"399.16\" y1=\"208.97\" x2=\"401.01\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"392.89\" y1=\"210.65\" x2=\"394.14\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"386.48\" y1=\"211.66\" x2=\"387.11\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"380.00\" y1=\"206.00\" x2=\"380.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"373.52\" y1=\"211.66\" x2=\"372.89\" y2=\"217.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"367.11\" y1=\"210.65\" x2=\"365.86\" y2=\"216.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"360.84\" y1=\"208.97\" x2=\"358.99\" y2=\"214.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"354.78\" y1=\"206.64\" x2=\"352.34\" y2=\"212.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"352.00\" y1=\"198.50\" x2=\"346.00\" y2=\"208.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"343.56\" y1=\"200.16\" x2=\"340.03\" y2=\"205.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"338.51\" y1=\"196.07\" x2=\"334.50\" y2=\"200.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"333.93\" y1=\"191.49\" x2=\"329.47\" y2=\"195.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"329.84\" y1=\"186.44\" x2=\"324.99\" y2=\"189.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"331.50\" y1=\"178.00\" x2=\"321.11\" y2=\"184.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"323.36\" y1=\"175.22\" x2=\"317.88\" y2=\"177.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"321.03\" y1=\"169.16\" x2=\"315.33\" y2=\"171.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"319.35\" y1=\"162.89\" x2=\"313.49\" y2=\"164.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"318.34\" y1=\"156.48\" x2=\"312.37\" y2=\"157.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"324.00\" y1=\"150.00\" x2=\"312.00\" y2=\"150.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"318.34\" y1=\"143.52\" x2=\"312.37\" y2=\"142.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"319.35\" y1=\"137.11\" x2=\"313.49\" y2=\"135.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"321.03\" y1=\"130.84\" x2=\"315.33\" y2=\"128.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"323.36\" y1=\"124.78\" x2=\"317.88\" y2=\"122.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"331.50\" y1=\"122.00\" x2=\"321.11\" y2=\"116.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"329.84\" y1=\"113.56\" x2=\"324.99\" y2=\"110.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"333.93\" y1=\"108.51\" x2=\"329.47\" y2=\"104.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"338.51\" y1=\"103.93\" x2=\"334.50\" y2=\"99.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"343.56\" y1=\"99.84\" x2=\"340.03\" y2=\"94.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"352.00\" y1=\"101.50\" x2=\"346.00\" y2=\"91.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"354.78\" y1=\"93.36\" x2=\"352.34\" y2=\"87.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"360.84\" y1=\"91.03\" x2=\"358.99\" y2=\"85.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"367.11\" y1=\"89.35\" x2=\"365.86\" y2=\"83.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"373.52\" y1=\"88.34\" x2=\"372.89\" y2=\"82.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"422.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"452.75\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"464.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"452.75\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"422.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"380.00\" y=\"239.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"338.00\" y=\"228.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"307.25\" y=\"197.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"296.00\" y=\"155.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"307.25\" y=\"113.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"338.00\" y=\"83.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"380.00\" y=\"71.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"380.00\" y1=\"150.00\" x2=\"417.22\" y2=\"135.34\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"380.00\" y1=\"150.00\" x2=\"443.58\" y2=\"163.51\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"380.00\" cy=\"150.00\" r=\"5\" fill=\"#1d2a3a\"/>\n<text class=\"label\" x=\"380.00\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d2a3a\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) hours \\(31\\) minutes",
        "correct": false,
        "feedback": "Chose \\(4\\) hours \\(31\\) minutes. Took \\(10\\) from \\(14\\) for the hours and \\(17\\) from \\(48\\) for the minutes, so the minutes were taken the wrong way round. Counting on from \\(48\\) to the next hour is \\(12\\) minutes, then \\(17\\) more, so the minutes are \\(12 + 17 = 29\\) and the hours are \\(3\\).",
        "misconceptionId": "G4-TIME:d11-A"
      },
      {
        "text": "\\(3\\) hours \\(31\\) minutes",
        "correct": false,
        "feedback": "Chose \\(3\\) hours \\(31\\) minutes. Counted \\(3\\) hours correctly and then took \\(17\\) from \\(48\\) to get \\(31\\) minutes. Counting on from \\(48\\) to the next hour and then \\(17\\) more gives \\(12 + 17 = 29\\) minutes.",
        "misconceptionId": "G4-TIME:d11-B"
      },
      {
        "text": "\\(4\\) hours \\(29\\) minutes",
        "correct": false,
        "feedback": "Chose \\(4\\) hours \\(29\\) minutes. Counted on to find \\(29\\) minutes but kept the \\(4\\) hours from \\(14 − 10\\). Counting on to the next hour used up one of those hours, so the journey is \\(3\\) hours \\(29\\) minutes.",
        "misconceptionId": "G4-TIME:d11-C"
      },
      {
        "text": "\\(3\\) hours \\(29\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(10{:}48\\) a.m. to noon is \\(1\\) hour \\(12\\) minutes, and noon to \\(2{:}17\\) p.m. is \\(2\\) hours \\(17\\) minutes, so the total is \\(3\\) hours \\(29\\) minutes."
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d11-A",
        "description": "Chose \\(4\\) hours \\(31\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(10\\) from \\(14\\) for the hours and \\(17\\) from \\(48\\) for the minutes, so the minutes were taken the wrong way round.",
        "remediation": "Counting on from \\(48\\) to the next hour is \\(12\\) minutes, then \\(17\\) more, so the minutes are \\(12 + 17 = 29\\) and the hours are \\(3\\)."
      },
      {
        "misconceptionId": "G4-TIME:d11-B",
        "description": "Chose \\(3\\) hours \\(31\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(3\\) hours correctly and then took \\(17\\) from \\(48\\) to get \\(31\\) minutes.",
        "remediation": "Counting on from \\(48\\) to the next hour and then \\(17\\) more gives \\(12 + 17 = 29\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d11-C",
        "description": "Chose \\(4\\) hours \\(29\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted on to find \\(29\\) minutes but kept the \\(4\\) hours from \\(14 − 10\\).",
        "remediation": "Counting on to the next hour used up one of those hours, so the journey is \\(3\\) hours \\(29\\) minutes."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Sana was born in \\(2022\\). Her grandfather was \\(52\\) years old in the year Sana was born. How old will her grandfather be in \\(2034\\)?",
    "options": [
      {
        "text": "\\(65\\) years",
        "correct": false,
        "feedback": "Chose \\(65\\) years. Counted \\(2022\\) and \\(2034\\) both as extra years, so Sana's gain is \\(13\\) years instead of \\(12\\), and added \\(13\\) to \\(52\\). \\(2034 − 2022 = 12\\) and \\(52 + 12 = 64\\) years.",
        "misconceptionId": "G4-YEARS:d12-A"
      },
      {
        "text": "\\(76\\) years",
        "correct": false,
        "feedback": "Chose \\(76\\) years. Added the \\(12\\) years that pass to \\(52\\) and then added the \\(12\\) years again, as if both of them had aged twice. The \\(12\\) years are added once: \\(52 + 12 = 64\\) years.",
        "misconceptionId": "G4-YEARS:d12-B"
      },
      {
        "text": "\\(64\\) years",
        "correct": true,
        "feedback": "Correct. The years that pass are \\(2034 − 2022 = 12\\), and he was \\(52\\) at the start, so \\(52 + 12 = 64\\) years."
      },
      {
        "text": "\\(40\\) years",
        "correct": false,
        "feedback": "Chose \\(40\\) years. Took the \\(12\\) years that pass away from \\(52\\) instead of adding them. A grandfather gets older each year, so \\(52 + 12 = 64\\) years.",
        "misconceptionId": "G4-OPSWAP:d12-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-YEARS:d12-A",
        "description": "Chose \\(65\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted \\(2022\\) and \\(2034\\) both as extra years, so Sana's gain is \\(13\\) years instead of \\(12\\), and added \\(13\\) to \\(52\\).",
        "remediation": "\\(2034 − 2022 = 12\\) and \\(52 + 12 = 64\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:d12-B",
        "description": "Chose \\(76\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Added the \\(12\\) years that pass to \\(52\\) and then added the \\(12\\) years again, as if both of them had aged twice.",
        "remediation": "The \\(12\\) years are added once: \\(52 + 12 = 64\\) years."
      },
      {
        "misconceptionId": "G4-OPSWAP:d12-D",
        "description": "Chose \\(40\\) years",
        "rootCause": "Wrong Operation Substituted — Took the \\(12\\) years that pass away from \\(52\\) instead of adding them.",
        "remediation": "A grandfather gets older each year, so \\(52 + 12 = 64\\) years."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The clock shown is the kitchen clock and it shows a morning time. Which says the same time in words?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"90.51\" y2=\"147.02\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"87.50\" y2=\"176.29\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(35\\) minutes to \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(35\\) minutes to \\(8\\). Used the \\(35\\) minutes already gone as the minutes still to go. The minutes still to go are \\(60 − 35 = 25\\).",
        "misconceptionId": "G4-TIME:d13-A"
      },
      {
        "text": "\\(35\\) minutes past \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(35\\) minutes past \\(8\\). Took the hour from the next hour, \\(8\\), and kept the \\(35\\) minutes. The hour hand has not reached \\(8\\), so the hour is still \\(7\\).",
        "misconceptionId": "G4-TIME:d13-B"
      },
      {
        "text": "\\(25\\) minutes past \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(25\\) minutes past \\(7\\). Found \\(60 − 35 = 25\\) but then said past instead of to. The \\(25\\) minutes are the ones still to go before \\(8\\).",
        "misconceptionId": "G4-WRONGOP:d13-C"
      },
      {
        "text": "\\(25\\) minutes to \\(8\\)",
        "correct": true,
        "feedback": "Correct. The minute hand on \\(7\\) is \\(7 × 5 = 35\\) minutes past \\(7\\), so the minutes still to go before \\(8\\) o'clock are \\(60 − 35 = 25\\), so it is \\(25\\) minutes to \\(8\\)."
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d13-A",
        "description": "Chose \\(35\\) minutes to \\(8\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used the \\(35\\) minutes already gone as the minutes still to go.",
        "remediation": "The minutes still to go are \\(60 − 35 = 25\\)."
      },
      {
        "misconceptionId": "G4-TIME:d13-B",
        "description": "Chose \\(35\\) minutes past \\(8\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the hour from the next hour, \\(8\\), and kept the \\(35\\) minutes.",
        "remediation": "The hour hand has not reached \\(8\\), so the hour is still \\(7\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d13-C",
        "description": "Chose \\(25\\) minutes past \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(60 − 35 = 25\\) but then said past instead of to.",
        "remediation": "The \\(25\\) minutes are the ones still to go before \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "The film starts at \\(14{:}52\\) and ends at \\(17{:}21\\). During the show there is an interval of \\(15\\) minutes. For how many minutes is the film itself shown?",
    "options": [
      {
        "text": "\\(149\\) minutes",
        "correct": false,
        "feedback": "Chose \\(149\\) minutes. Counted on from \\(14{:}52\\) to \\(17{:}21\\) to get \\(149\\) minutes, but did not take away the \\(15\\) minutes of the interval. The film itself is \\(149 − 15 = 134\\) minutes.",
        "misconceptionId": "G4-TIME:d14-A"
      },
      {
        "text": "\\(164\\) minutes",
        "correct": false,
        "feedback": "Chose \\(164\\) minutes. Added the interval of \\(15\\) minutes to the \\(149\\) minutes from start to end. The interval is not part of the film, so take it away: \\(149 − 15 = 134\\) minutes.",
        "misconceptionId": "G4-TIME:d14-B"
      },
      {
        "text": "\\(134\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(14{:}52\\) to \\(15{:}00\\) is \\(8\\) minutes, \\(15{:}00\\) to \\(17{:}00\\) is \\(120\\), and \\(17{:}00\\) to \\(17{:}21\\) is \\(21\\), which is \\(149\\) minutes; then \\(149 − 15 = 134\\) minutes."
      },
      {
        "text": "\\(178\\) minutes",
        "correct": false,
        "feedback": "Chose \\(178\\) minutes. Counted \\(52\\) minutes from \\(14{:}52\\) to reach the next hour, when only \\(8\\) minutes remain to \\(15{:}00\\). The right working is \\(8 + 120 + 21 = 149\\) minutes, then \\(149 − 15 = 134\\) minutes.",
        "misconceptionId": "G4-TIME:d14-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d14-A",
        "description": "Chose \\(149\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted on from \\(14{:}52\\) to \\(17{:}21\\) to get \\(149\\) minutes, but did not take away the \\(15\\) minutes of the interval.",
        "remediation": "The film itself is \\(149 − 15 = 134\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d14-B",
        "description": "Chose \\(164\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the interval of \\(15\\) minutes to the \\(149\\) minutes from start to end.",
        "remediation": "The interval is not part of the film, so take it away: \\(149 − 15 = 134\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d14-D",
        "description": "Chose \\(178\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(52\\) minutes from \\(14{:}52\\) to reach the next hour, when only \\(8\\) minutes remain to \\(15{:}00\\).",
        "remediation": "The right working is \\(8 + 120 + 21 = 149\\) minutes, then \\(149 − 15 = 134\\) minutes."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A train and bus board shows the night mail at \\(00{:}15\\). Which sentence says the same time?",
    "options": [
      {
        "text": "quarter past midnight",
        "correct": true,
        "feedback": "Correct. The hour \\(00\\) is midnight, and \\(15\\) minutes after the hour is quarter past, so \\(00{:}15\\) is quarter past midnight."
      },
      {
        "text": "quarter to midnight",
        "correct": false,
        "feedback": "Chose quarter to midnight. Counted \\(15\\) minutes back from midnight instead of on, which gives \\(23{:}45\\). The time \\(00{:}15\\) is \\(15\\) minutes after midnight.",
        "misconceptionId": "G4-24HOUR:d15-B"
      },
      {
        "text": "quarter past noon",
        "correct": false,
        "feedback": "Chose quarter past noon. Read the hour \\(00\\) as \\(12\\), so the time moved to the middle of the day. The hour \\(00\\) is midnight, not noon.",
        "misconceptionId": "G4-CALENDAR:d15-C"
      },
      {
        "text": "quarter to noon",
        "correct": false,
        "feedback": "Chose quarter to noon. Read \\(00\\) as noon and then counted back \\(15\\) minutes, which gives \\(11{:}45\\). Both steps are wrong: \\(00{:}15\\) is after midnight.",
        "misconceptionId": "G4-24HOUR:d15-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d15-B",
        "description": "Chose quarter to midnight",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted \\(15\\) minutes back from midnight instead of on, which gives \\(23{:}45\\).",
        "remediation": "The time \\(00{:}15\\) is \\(15\\) minutes after midnight."
      },
      {
        "misconceptionId": "G4-CALENDAR:d15-C",
        "description": "Chose quarter past noon",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Read the hour \\(00\\) as \\(12\\), so the time moved to the middle of the day.",
        "remediation": "The hour \\(00\\) is midnight, not noon."
      },
      {
        "misconceptionId": "G4-24HOUR:d15-D",
        "description": "Chose quarter to noon",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Read \\(00\\) as noon and then counted back \\(15\\) minutes, which gives \\(11{:}45\\).",
        "remediation": "Both steps are wrong: \\(00{:}15\\) is after midnight."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The town library is shut on every Thursday. \\(1\\) December \\(2027\\) is a Wednesday, and December has \\(31\\) days. How many Thursdays are in December \\(2027\\)?",
    "options": [
      {
        "text": "\\(7\\) Thursdays",
        "correct": false,
        "feedback": "Chose \\(7\\) Thursdays. Added the \\(4\\) whole weeks to the \\(3\\) days left over, \\(4 + 3 = 7\\). Left-over days are dates, and only one of them, \\(30\\) December, is a Thursday.",
        "misconceptionId": "G4-CALENDAR:d16-A"
      },
      {
        "text": "\\(5\\) Thursdays",
        "correct": true,
        "feedback": "Correct. The first Thursday is \\(2\\) December, and adding \\(7\\) gives \\(9\\), \\(16\\), \\(23\\) and \\(30\\), while \\(37\\) is past the end. That is \\(5\\) Thursdays."
      },
      {
        "text": "\\(3\\) Thursdays",
        "correct": false,
        "feedback": "Chose \\(3\\) Thursdays. Gave the \\(3\\) remaining days after \\(28\\) as the number of Thursdays. Those days only show how far the dates run on, and they do not count Thursdays.",
        "misconceptionId": "G4-CALENDAR:d16-C"
      },
      {
        "text": "\\(4\\) Thursdays",
        "correct": false,
        "feedback": "Chose \\(4\\) Thursdays. Divided \\(31\\) by \\(7\\) and ignored the \\(3\\) days that remain after \\(28\\). Those \\(3\\) days are \\(29\\), \\(30\\) and \\(31\\) December, and \\(30\\) December is a Thursday.",
        "misconceptionId": "G4-CALENDAR:d16-D"
      }
    ],
    "backward": "Reading simple timetables and a calendar, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d16-A",
        "description": "Chose \\(7\\) Thursdays",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added the \\(4\\) whole weeks to the \\(3\\) days left over, \\(4 + 3 = 7\\).",
        "remediation": "Left-over days are dates, and only one of them, \\(30\\) December, is a Thursday."
      },
      {
        "misconceptionId": "G4-CALENDAR:d16-C",
        "description": "Chose \\(3\\) Thursdays",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Gave the \\(3\\) remaining days after \\(28\\) as the number of Thursdays.",
        "remediation": "Those days only show how far the dates run on, and they do not count Thursdays."
      },
      {
        "misconceptionId": "G4-CALENDAR:d16-D",
        "description": "Chose \\(4\\) Thursdays",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Divided \\(31\\) by \\(7\\) and ignored the \\(3\\) days that remain after \\(28\\).",
        "remediation": "Those \\(3\\) days are \\(29\\), \\(30\\) and \\(31\\) December, and \\(30\\) December is a Thursday."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "Rice goes on the stove at \\(12{:}48\\) p.m. and cooks for \\(25\\) minutes. At what time is it ready?",
    "options": [
      {
        "text": "\\(1{:}25\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}25\\) p.m. Counted \\(12\\) minutes on to reach \\(1{:}00\\) p.m. and then added the whole \\(25\\) minutes again. Only \\(13\\) of the \\(25\\) minutes are left after \\(1{:}00\\) p.m., so the rice is ready at \\(1{:}13\\) p.m.",
        "misconceptionId": "G4-24HOUR:d17-A"
      },
      {
        "text": "\\(1{:}23\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}23\\) p.m. Added \\(48\\) and \\(25\\) to get \\(73\\) and then took \\(50\\) away for the hour, as if an hour had \\(50\\) minutes. An hour has \\(60\\) minutes, so \\(73 − 60 = 13\\) and the time is \\(1{:}13\\) p.m.",
        "misconceptionId": "G4-TIME:d17-B"
      },
      {
        "text": "\\(12{:}23\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(12{:}23\\) p.m. Took \\(25\\) away from \\(48\\) to get \\(23\\) minutes past \\(12\\). The rice finishes after it goes on, so \\(48 + 25 = 73\\) minutes, which is \\(1{:}13\\) p.m.",
        "misconceptionId": "G4-CLOCKREAD:d17-C"
      },
      {
        "text": "\\(1{:}13\\) p.m.",
        "correct": true,
        "feedback": "Correct. From \\(12{:}48\\) p.m. to \\(1{:}00\\) p.m. is \\(12\\) minutes and \\(25 − 12 = 13\\) minutes more, so the rice is ready at \\(1{:}13\\) p.m."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d17-A",
        "description": "Chose \\(1{:}25\\) p.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted \\(12\\) minutes on to reach \\(1{:}00\\) p.m. and then added the whole \\(25\\) minutes again.",
        "remediation": "Only \\(13\\) of the \\(25\\) minutes are left after \\(1{:}00\\) p.m., so the rice is ready at \\(1{:}13\\) p.m."
      },
      {
        "misconceptionId": "G4-TIME:d17-B",
        "description": "Chose \\(1{:}23\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(48\\) and \\(25\\) to get \\(73\\) and then took \\(50\\) away for the hour, as if an hour had \\(50\\) minutes.",
        "remediation": "An hour has \\(60\\) minutes, so \\(73 − 60 = 13\\) and the time is \\(1{:}13\\) p.m."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d17-C",
        "description": "Chose \\(12{:}23\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Took \\(25\\) away from \\(48\\) to get \\(23\\) minutes past \\(12\\).",
        "remediation": "The rice finishes after it goes on, so \\(48 + 25 = 73\\) minutes, which is \\(1{:}13\\) p.m."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Foundations for a new library were laid on \\(20\\) November \\(2029\\), and the building was handed over on \\(20\\) July \\(2031\\). How many months did the project take?",
    "options": [
      {
        "text": "\\(8\\) months",
        "correct": false,
        "feedback": "Chose \\(8\\) months. Counted from November to July once, \\(1 + 7 = 8\\), and left out the whole year in between. The full year adds \\(12\\) months, so it is \\(20\\) months.",
        "misconceptionId": "G4-YEARS:d18-A"
      },
      {
        "text": "\\(20\\) months",
        "correct": true,
        "feedback": "Correct. From \\(20\\) November \\(2029\\) to \\(20\\) November \\(2030\\) is \\(12\\) months, and from November to July is \\(8\\) more months, so \\(12 + 8 = 20\\) months."
      },
      {
        "text": "\\(21\\) months",
        "correct": false,
        "feedback": "Chose \\(21\\) months. Counted the starting month November as well as the hand-over month July, which adds one month. The answer is \\(12 + 8 = 20\\) months.",
        "misconceptionId": "G4-CALENDAR:d18-C"
      },
      {
        "text": "\\(28\\) months",
        "correct": false,
        "feedback": "Chose \\(28\\) months. Changed \\(2\\) years into \\(24\\) months and then added the month gap \\(4\\) from \\(11 − 7\\) instead of taking it away. \\(24 − 4 = 20\\) months.",
        "misconceptionId": "G4-OPSWAP:d18-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-YEARS:d18-A",
        "description": "Chose \\(8\\) months",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted from November to July once, \\(1 + 7 = 8\\), and left out the whole year in between.",
        "remediation": "The full year adds \\(12\\) months, so it is \\(20\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:d18-C",
        "description": "Chose \\(21\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted the starting month November as well as the hand-over month July, which adds one month.",
        "remediation": "The answer is \\(12 + 8 = 20\\) months."
      },
      {
        "misconceptionId": "G4-OPSWAP:d18-D",
        "description": "Chose \\(28\\) months",
        "rootCause": "Wrong Operation Substituted — Changed \\(2\\) years into \\(24\\) months and then added the month gap \\(4\\) from \\(11 − 7\\) instead of taking it away.",
        "remediation": "\\(24 − 4 = 20\\) months."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The clock shown is the station clock and it shows the time as the night train leaves in the late evening. What time does it show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"82.41\" y2=\"106.32\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"63.71\" y2=\"152.50\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(9{:}40\\) p.m.",
        "correct": true,
        "feedback": "Correct. The hour is \\(9\\), the minute hand on \\(8\\) is \\(8 × 5 = 40\\) minutes, and the evening takes p.m., so \\(9{:}40\\) p.m."
      },
      {
        "text": "\\(9{:}49\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}49\\) p.m. Added the hour hand's \\(9\\) to the \\(40\\) minutes, so \\(40 + 9 = 49\\). The hour hand gives only the hour, so the minutes stay \\(40\\).",
        "misconceptionId": "G4-CLOCKREAD:d19-B"
      },
      {
        "text": "\\(9{:}40\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}40\\) a.m. Read the hands correctly but wrote a.m. for a late evening time. A time in the evening takes p.m.",
        "misconceptionId": "G4-24HOUR:d19-C"
      },
      {
        "text": "\\(9{:}52\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}52\\) p.m. Read the hand on \\(8\\) as \\(8\\) minutes still to go before \\(10\\) o'clock, so \\(60 − 8 = 52\\) minutes past \\(9\\). The hand on \\(8\\) is \\(8 × 5 = 40\\) minutes past \\(9\\).",
        "misconceptionId": "G4-CLOCKREAD:d19-D"
      }
    ],
    "backward": "A.m. and p.m., from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:d19-B",
        "description": "Chose \\(9{:}49\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Added the hour hand's \\(9\\) to the \\(40\\) minutes, so \\(40 + 9 = 49\\).",
        "remediation": "The hour hand gives only the hour, so the minutes stay \\(40\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d19-C",
        "description": "Chose \\(9{:}40\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Read the hands correctly but wrote a.m. for a late evening time.",
        "remediation": "A time in the evening takes p.m."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:d19-D",
        "description": "Chose \\(9{:}52\\) p.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read the hand on \\(8\\) as \\(8\\) minutes still to go before \\(10\\) o'clock, so \\(60 − 8 = 52\\) minutes past \\(9\\).",
        "remediation": "The hand on \\(8\\) is \\(8 × 5 = 40\\) minutes past \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Train \\(22\\) leaves Warangal at \\(09{:}37\\) and reaches Vijayawada at \\(12{:}08\\); Train \\(24\\) leaves at \\(10{:}16\\) and reaches at \\(13{:}02\\). How many minutes does Train \\(22\\) take for the journey?",
    "options": [
      {
        "text": "\\(165\\) minutes",
        "correct": false,
        "feedback": "Chose \\(165\\) minutes. Counted \\(37\\) minutes to reach \\(10{:}00\\), but the minutes in \\(09{:}37\\) are already past, so only \\(23\\) minutes remain. The right working is \\(23 + 120 + 8 = 151\\) minutes.",
        "misconceptionId": "G4-24HOUR:d20-A"
      },
      {
        "text": "\\(143\\) minutes",
        "correct": false,
        "feedback": "Chose \\(143\\) minutes. Stopped counting at \\(12{:}00\\) and left out the final \\(8\\) minutes after it. The full journey is \\(23 + 120 + 8 = 151\\) minutes.",
        "misconceptionId": "G4-TIME:d20-B"
      },
      {
        "text": "\\(151\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(09{:}37\\) to \\(10{:}00\\) is \\(23\\) minutes, \\(10{:}00\\) to \\(12{:}00\\) is \\(120\\), and \\(12{:}00\\) to \\(12{:}08\\) is \\(8\\), so \\(23 + 120 + 8 = 151\\) minutes."
      },
      {
        "text": "\\(188\\) minutes",
        "correct": false,
        "feedback": "Chose \\(188\\) minutes. Took \\(3\\) whole hours for \\(09{:}00\\) to \\(12{:}00\\), added the last \\(8\\) minutes, and ignored the \\(37\\) minutes already past in \\(09{:}37\\). The right working is \\(23 + 120 + 8 = 151\\) minutes.",
        "misconceptionId": "G4-24HOUR:d20-D"
      }
    ],
    "backward": "Counting on to find a difference, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d20-A",
        "description": "Chose \\(165\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted \\(37\\) minutes to reach \\(10{:}00\\), but the minutes in \\(09{:}37\\) are already past, so only \\(23\\) minutes remain.",
        "remediation": "The right working is \\(23 + 120 + 8 = 151\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:d20-B",
        "description": "Chose \\(143\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Stopped counting at \\(12{:}00\\) and left out the final \\(8\\) minutes after it.",
        "remediation": "The full journey is \\(23 + 120 + 8 = 151\\) minutes."
      },
      {
        "misconceptionId": "G4-24HOUR:d20-D",
        "description": "Chose \\(188\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Took \\(3\\) whole hours for \\(09{:}00\\) to \\(12{:}00\\), added the last \\(8\\) minutes, and ignored the \\(37\\) minutes already past in \\(09{:}37\\).",
        "remediation": "The right working is \\(23 + 120 + 8 = 151\\) minutes."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "An airport notice lists four flights on one day: Flight \\(301\\) leaves at \\(17{:}10\\), Flight \\(302\\) at \\(10{:}55\\) p.m., Flight \\(303\\) at \\(11{:}05\\) a.m. and Flight \\(304\\) at \\(00{:}50\\). Which flight leaves last that day?",
    "options": [
      {
        "text": "Flight \\(301\\)",
        "correct": false,
        "feedback": "Chose Flight \\(301\\). Compared the numbers \\(17\\), \\(10\\), \\(11\\) and \\(00\\) as they stand and took \\(17\\) as the biggest, ignoring that \\(10{:}55\\) p.m. is \\(22{:}55\\). Flight \\(302\\) at \\(22{:}55\\) leaves after \\(17{:}10\\).",
        "misconceptionId": "G4-24HOUR:d21-A"
      },
      {
        "text": "Flight \\(304\\)",
        "correct": false,
        "feedback": "Chose Flight \\(304\\). Thought \\(00{:}50\\) comes at the end of the day because midnight finishes the day. The hour \\(00\\) starts the day, so \\(00{:}50\\) is the earliest time of all.",
        "misconceptionId": "G4-24HOUR:d21-B"
      },
      {
        "text": "Flight \\(303\\)",
        "correct": false,
        "feedback": "Chose Flight \\(303\\). Turned \\(17{:}10\\) into \\(5{:}10\\) p.m. and then compared only the hour numbers, so \\(11\\) beat \\(5\\), \\(10\\) and \\(0\\). The a.m. and p.m. must be used: \\(11{:}05\\) a.m. is in the morning.",
        "misconceptionId": "G4-24HOUR:d21-C"
      },
      {
        "text": "Flight \\(302\\)",
        "correct": true,
        "feedback": "Correct. Write every time on the \\(24\\)-hour clock: \\(10{:}55\\) p.m. is \\(22{:}55\\) and \\(11{:}05\\) a.m. is \\(11{:}05\\). The times are \\(17{:}10\\), \\(22{:}55\\), \\(11{:}05\\) and \\(00{:}50\\), and \\(22{:}55\\) is the largest, so Flight \\(302\\) leaves last."
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1, applied to the four-digit times.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:d21-A",
        "description": "Chose Flight \\(301\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Compared the numbers \\(17\\), \\(10\\), \\(11\\) and \\(00\\) as they stand and took \\(17\\) as the biggest, ignoring that \\(10{:}55\\) p.m. is \\(22{:}55\\).",
        "remediation": "Flight \\(302\\) at \\(22{:}55\\) leaves after \\(17{:}10\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:d21-B",
        "description": "Chose Flight \\(304\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Thought \\(00{:}50\\) comes at the end of the day because midnight finishes the day.",
        "remediation": "The hour \\(00\\) starts the day, so \\(00{:}50\\) is the earliest time of all."
      },
      {
        "misconceptionId": "G4-24HOUR:d21-C",
        "description": "Chose Flight \\(303\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Turned \\(17{:}10\\) into \\(5{:}10\\) p.m. and then compared only the hour numbers, so \\(11\\) beat \\(5\\), \\(10\\) and \\(0\\).",
        "remediation": "The a.m. and p.m. must be used: \\(11{:}05\\) a.m. is in the morning."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "The school's summer holiday lasts \\(38\\) days. How many weeks and days is that?",
    "options": [
      {
        "text": "\\(3\\) weeks \\(5\\) days",
        "correct": false,
        "feedback": "Chose \\(3\\) weeks \\(5\\) days. Swapped the numbers, writing the left-over days as the weeks. The \\(5\\) whole weeks come first, and \\(3\\) days are left.",
        "misconceptionId": "G4-CALENDAR:d22-A"
      },
      {
        "text": "\\(4\\) weeks \\(6\\) days",
        "correct": false,
        "feedback": "Chose \\(4\\) weeks \\(6\\) days. Counted \\(8\\) days in each week, so \\(4\\) weeks used \\(32\\) days and left \\(6\\). A week has \\(7\\) days.",
        "misconceptionId": "G4-CALENDAR:d22-B"
      },
      {
        "text": "\\(5\\) weeks \\(3\\) days",
        "correct": true,
        "feedback": "Correct. Five weeks is \\(5 × 7 = 35\\) days, and \\(38 − 35 = 3\\) days are left, so it is \\(5\\) weeks \\(3\\) days."
      },
      {
        "text": "\\(5\\) weeks \\(2\\) days",
        "correct": false,
        "feedback": "Chose \\(5\\) weeks \\(2\\) days. Counted on from day \\(35\\) but left out the last day, so reached only \\(37\\). Days \\(36\\), \\(37\\) and \\(38\\) are \\(3\\) days.",
        "misconceptionId": "G4-CALENDAR:d22-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:d22-A",
        "description": "Chose \\(3\\) weeks \\(5\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Swapped the numbers, writing the left-over days as the weeks.",
        "remediation": "The \\(5\\) whole weeks come first, and \\(3\\) days are left."
      },
      {
        "misconceptionId": "G4-CALENDAR:d22-B",
        "description": "Chose \\(4\\) weeks \\(6\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted \\(8\\) days in each week, so \\(4\\) weeks used \\(32\\) days and left \\(6\\).",
        "remediation": "A week has \\(7\\) days."
      },
      {
        "misconceptionId": "G4-CALENDAR:d22-D",
        "description": "Chose \\(5\\) weeks \\(2\\) days",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted on from day \\(35\\) but left out the last day, so reached only \\(37\\).",
        "remediation": "Days \\(36\\), \\(37\\) and \\(38\\) are \\(3\\) days."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A cricket match starts in the morning at the time the clock shown tells and lasts \\(3\\) hours \\(40\\) minutes. At what time does it end?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"95.10\" y2=\"88.70\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"56.42\" y2=\"133.51\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(2{:}23\\) p.m.",
        "correct": true,
        "feedback": "Correct. \\(10{:}43\\) a.m. plus \\(3\\) hours is \\(1{:}43\\) p.m., and \\(40\\) more minutes is \\(17\\) to reach \\(2{:}00\\) p.m. and \\(23\\) after it, so the match ends at \\(2{:}23\\) p.m."
      },
      {
        "text": "\\(1{:}23\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}23\\) p.m. Added \\(43\\) and \\(40\\) to get \\(83\\) minutes, wrote \\(23\\) and forgot to move the hour on for the \\(60\\). The \\(60\\) minutes make \\(1\\) more hour, so \\(10 + 3 + 1 = 14\\), which is \\(2{:}23\\) p.m.",
        "misconceptionId": "G4-TIME:d23-B"
      },
      {
        "text": "\\(2{:}23\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(2{:}23\\) a.m. Added correctly to reach \\(14{:}23\\) but then wrote the afternoon time as a.m. Past noon the clock reads p.m., so the match ends at \\(2{:}23\\) p.m.",
        "misconceptionId": "G4-24HOUR:d23-C"
      },
      {
        "text": "\\(3{:}23\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}23\\) p.m. Carried the extra hour twice when the minutes went past \\(60\\). The \\(83\\) minutes carry only one hour, so the end time is \\(2{:}23\\) p.m.",
        "misconceptionId": "G4-TIME:d23-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:d23-B",
        "description": "Chose \\(1{:}23\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(43\\) and \\(40\\) to get \\(83\\) minutes, wrote \\(23\\) and forgot to move the hour on for the \\(60\\).",
        "remediation": "The \\(60\\) minutes make \\(1\\) more hour, so \\(10 + 3 + 1 = 14\\), which is \\(2{:}23\\) p.m."
      },
      {
        "misconceptionId": "G4-24HOUR:d23-C",
        "description": "Chose \\(2{:}23\\) a.m.",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Added correctly to reach \\(14{:}23\\) but then wrote the afternoon time as a.m.",
        "remediation": "Past noon the clock reads p.m., so the match ends at \\(2{:}23\\) p.m."
      },
      {
        "misconceptionId": "G4-TIME:d23-D",
        "description": "Chose \\(3{:}23\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Carried the extra hour twice when the minutes went past \\(60\\).",
        "remediation": "The \\(83\\) minutes carry only one hour, so the end time is \\(2{:}23\\) p.m."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Neel was \\(7\\) years old in \\(2026\\). His cousin Rhea is \\(3\\) years older than Neel. How old will Rhea be in \\(2030\\)?",
    "options": [
      {
        "text": "\\(15\\) years",
        "correct": false,
        "feedback": "Chose \\(15\\) years. Counted \\(2026\\) and \\(2030\\) both as years passing, which gives \\(5\\) years instead of \\(4\\), and then added \\(7\\) and \\(3\\). The years that pass are \\(2030 − 2026 = 4\\), so \\(7 + 3 + 4 = 14\\) years.",
        "misconceptionId": "G4-YEARS:d24-A"
      },
      {
        "text": "\\(14\\) years",
        "correct": true,
        "feedback": "Correct. Neel's age in \\(2030\\) is \\(7 + 4 = 11\\), and Rhea is \\(3\\) years older, so \\(11 + 3 = 14\\) years."
      },
      {
        "text": "\\(11\\) years",
        "correct": false,
        "feedback": "Chose \\(11\\) years. Added the \\(4\\) years that pass to Neel's age \\(7\\) and stopped there, so the answer is Neel's age, not Rhea's. Rhea is \\(3\\) years older: \\(11 + 3 = 14\\) years.",
        "misconceptionId": "G4-YEARS:d24-C"
      },
      {
        "text": "\\(18\\) years",
        "correct": false,
        "feedback": "Chose \\(18\\) years. Added the \\(4\\) years that pass twice, once for Neel and once more for Rhea, on top of \\(7\\) and \\(3\\). The \\(4\\) years pass once for both cousins, so the sum is \\(7 + 3 + 4 = 14\\) years.",
        "misconceptionId": "G4-YEARS:d24-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-YEARS:d24-A",
        "description": "Chose \\(15\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Counted \\(2026\\) and \\(2030\\) both as years passing, which gives \\(5\\) years instead of \\(4\\), and then added \\(7\\) and \\(3\\).",
        "remediation": "The years that pass are \\(2030 − 2026 = 4\\), so \\(7 + 3 + 4 = 14\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:d24-C",
        "description": "Chose \\(11\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Added the \\(4\\) years that pass to Neel's age \\(7\\) and stopped there, so the answer is Neel's age, not Rhea's.",
        "remediation": "Rhea is \\(3\\) years older: \\(11 + 3 = 14\\) years."
      },
      {
        "misconceptionId": "G4-YEARS:d24-D",
        "description": "Chose \\(18\\) years",
        "rootCause": "Year Count Error (Ages and Calendar Years) — Added the \\(4\\) years that pass twice, once for Neel and once more for Rhea, on top of \\(7\\) and \\(3\\).",
        "remediation": "The \\(4\\) years pass once for both cousins, so the sum is \\(7 + 3 + 4 = 14\\) years."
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
    "question": "Four bells ring in the same morning at school. Which bell time is the earliest?",
    "options": [
      {
        "text": "quarter to \\(8\\)",
        "correct": false,
        "feedback": "Chose quarter to \\(8\\). Read \\(20\\) minutes to \\(8\\) as \\(20\\) minutes past \\(8\\), which makes it look late. Quarter to \\(8\\) is \\(7{:}45\\), but \\(20\\) minutes to \\(8\\) is \\(7{:}40\\), which is earlier.",
        "misconceptionId": "G4-CLOCKREAD:r1-A"
      },
      {
        "text": "\\(20\\) minutes to \\(8\\)",
        "correct": true,
        "feedback": "Correct. The times are \\(7{:}45\\), \\(8{:}30\\), \\(7{:}40\\) and \\(7{:}55\\), and the smallest is \\(7{:}40\\), so \\(20\\) minutes to \\(8\\)."
      },
      {
        "text": "half past \\(8\\)",
        "correct": false,
        "feedback": "Chose half past \\(8\\). Took half past as half an hour before \\(8\\), which is \\(7{:}30\\). Half past \\(8\\) is \\(8{:}30\\), the latest bell.",
        "misconceptionId": "G4-CLOCKREAD:r1-C"
      },
      {
        "text": "\\(5\\) minutes to \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) minutes to \\(8\\). Read it as \\(5\\) minutes past \\(7\\), which is \\(7{:}05\\) and looks earliest. It is \\(5\\) minutes before \\(8\\), which is \\(7{:}55\\).",
        "misconceptionId": "G4-CLOCKREAD:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning said times into clock times and choosing the earliest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:r1-A",
        "description": "Chose quarter to \\(8\\)",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read \\(20\\) minutes to \\(8\\) as \\(20\\) minutes past \\(8\\), which makes it look late.",
        "remediation": "Quarter to \\(8\\) is \\(7{:}45\\), but \\(20\\) minutes to \\(8\\) is \\(7{:}40\\), which is earlier."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:r1-C",
        "description": "Chose half past \\(8\\)",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Took half past as half an hour before \\(8\\), which is \\(7{:}30\\).",
        "remediation": "Half past \\(8\\) is \\(8{:}30\\), the latest bell."
      },
      {
        "misconceptionId": "G4-CLOCKREAD:r1-D",
        "description": "Chose \\(5\\) minutes to \\(8\\)",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read it as \\(5\\) minutes past \\(7\\), which is \\(7{:}05\\) and looks earliest.",
        "remediation": "It is \\(5\\) minutes before \\(8\\), which is \\(7{:}55\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "The class reaches the zoo at \\(10{:}49\\). The next animal show starts at \\(13{:}16\\). How many minutes can the class spend before the show begins?",
    "options": [
      {
        "text": "\\(185\\) minutes",
        "correct": false,
        "feedback": "Chose \\(185\\) minutes. Counted \\(49\\) minutes to reach \\(11{:}00\\), but only \\(11\\) minutes remain after \\(10{:}49\\). The right working is \\(11 + 120 + 16 = 147\\) minutes.",
        "misconceptionId": "G4-TIME:r2-A"
      },
      {
        "text": "\\(180\\) minutes",
        "correct": false,
        "feedback": "Chose \\(180\\) minutes. Subtracted only the hours, \\(13 − 10 = 3\\) hours, and ignored the minutes. Counting on gives \\(11 + 120 + 16 = 147\\) minutes.",
        "misconceptionId": "G4-TIME:r2-B"
      },
      {
        "text": "\\(213\\) minutes",
        "correct": false,
        "feedback": "Chose \\(213\\) minutes. Subtracted the hours, \\(3\\) hours, then took \\(16\\) away from \\(49\\) to get \\(33\\) minutes. That takes the minutes the wrong way round; the right working is \\(11 + 120 + 16 = 147\\) minutes.",
        "misconceptionId": "G4-TIME:r2-C"
      },
      {
        "text": "\\(147\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(10{:}49\\) to \\(11{:}00\\) is \\(11\\) minutes, \\(11{:}00\\) to \\(13{:}00\\) is \\(120\\), and \\(13{:}00\\) to \\(13{:}16\\) is \\(16\\), so \\(11 + 120 + 16 = 147\\) minutes."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the wait between an arrival and the next departure.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:r2-A",
        "description": "Chose \\(185\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Counted \\(49\\) minutes to reach \\(11{:}00\\), but only \\(11\\) minutes remain after \\(10{:}49\\).",
        "remediation": "The right working is \\(11 + 120 + 16 = 147\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r2-B",
        "description": "Chose \\(180\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted only the hours, \\(13 − 10 = 3\\) hours, and ignored the minutes.",
        "remediation": "Counting on gives \\(11 + 120 + 16 = 147\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r2-C",
        "description": "Chose \\(213\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted the hours, \\(3\\) hours, then took \\(16\\) away from \\(49\\) to get \\(33\\) minutes.",
        "remediation": "That takes the minutes the wrong way round; the right working is \\(11 + 120 + 16 = 147\\) minutes."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "A school fair programme lists three events: the magic show at \\(2{:}05\\) p.m., the quiz at \\(10{:}40\\) a.m. and the dance at \\(12{:}55\\) p.m. Which list puts them in order, earliest first?",
    "options": [
      {
        "text": "Magic, Dance, Quiz",
        "correct": false,
        "feedback": "Chose Magic, Dance, Quiz. Listed the events with the latest first and the earliest last. The question asks for the earliest event first, and the quiz at \\(10{:}40\\) is the earliest.",
        "misconceptionId": "G4-WRONGQ:r3-A"
      },
      {
        "text": "Quiz, Magic, Dance",
        "correct": false,
        "feedback": "Chose Quiz, Magic, Dance. Put the quiz first correctly, then ordered the two afternoon events by their minutes, \\(05\\) before \\(55\\), and ignored their hours. The hour decides first: \\(12{:}55\\) p.m. is \\(12{:}55\\), before \\(2{:}05\\) p.m. at \\(14{:}05\\).",
        "misconceptionId": "G4-24HOUR:r3-B"
      },
      {
        "text": "Quiz, Dance, Magic",
        "correct": true,
        "feedback": "Correct. Write all three on the \\(24\\)-hour clock: \\(2{:}05\\) p.m. is \\(14{:}05\\), \\(12{:}55\\) p.m. is \\(12{:}55\\), and \\(10{:}40\\) stays as it is. Comparing the four-digit times gives \\(10{:}40\\), then \\(12{:}55\\), then \\(14{:}05\\), so quiz, dance, magic."
      },
      {
        "text": "Magic, Quiz, Dance",
        "correct": false,
        "feedback": "Chose Magic, Quiz, Dance. Sorted by the hour numbers as they are written, \\(2\\), \\(10\\) and \\(12\\), and ignored the p.m. on two of the events. The quiz at \\(10{:}40\\) is a morning time, so it comes before both afternoon events.",
        "misconceptionId": "G4-24HOUR:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering three times given in mixed \\(12\\)-hour and \\(24\\)-hour forms, earliest first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r3-A",
        "description": "Chose Magic, Dance, Quiz",
        "rootCause": "Wrong Value Reported — Listed the events with the latest first and the earliest last.",
        "remediation": "The question asks for the earliest event first, and the quiz at \\(10{:}40\\) is the earliest."
      },
      {
        "misconceptionId": "G4-24HOUR:r3-B",
        "description": "Chose Quiz, Magic, Dance",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Put the quiz first correctly, then ordered the two afternoon events by their minutes, \\(05\\) before \\(55\\), and ignored their hours.",
        "remediation": "The hour decides first: \\(12{:}55\\) p.m. is \\(12{:}55\\), before \\(2{:}05\\) p.m. at \\(14{:}05\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r3-D",
        "description": "Chose Magic, Quiz, Dance",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Sorted by the hour numbers as they are written, \\(2\\), \\(10\\) and \\(12\\), and ignored the p.m. on two of the events.",
        "remediation": "The quiz at \\(10{:}40\\) is a morning time, so it comes before both afternoon events."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "Priya's train booking page says \\(4\\) February \\(2028\\) is a Friday. Her train leaves on \\(21\\) February \\(2028\\). On which day and date does her train leave?",
    "options": [
      {
        "text": "Monday, \\(21\\) February \\(2028\\)",
        "correct": true,
        "feedback": "Correct. The gap is \\(21 − 4 = 17\\) days, which is \\(2\\) weeks \\(3\\) days. Two weeks keep Friday, and \\(3\\) days later is Monday."
      },
      {
        "text": "Sunday, \\(21\\) February \\(2028\\)",
        "correct": false,
        "feedback": "Chose Sunday, \\(21\\) February \\(2028\\). Counted Friday as day one of the count, so only \\(16\\) days were moved on. The gap \\(21 − 4 = 17\\) days needs all \\(17\\) counted.",
        "misconceptionId": "G4-CALENDAR:r4-B"
      },
      {
        "text": "Friday, \\(21\\) February \\(2028\\)",
        "correct": false,
        "feedback": "Chose Friday, \\(21\\) February \\(2028\\). Kept only the \\(2\\) whole weeks and dropped the days left over. The gap \\(21 − 4 = 17\\) days has \\(3\\) days beyond the weeks, and those move the weekday.",
        "misconceptionId": "G4-CALENDAR:r4-C"
      },
      {
        "text": "Tuesday, \\(21\\) February \\(2028\\)",
        "correct": false,
        "feedback": "Chose Tuesday, \\(21\\) February \\(2028\\). Counted back \\(3\\) days from Friday instead of forward \\(3\\). Two whole weeks keep Friday, and the \\(3\\) extra days go on towards Monday.",
        "misconceptionId": "G4-CALENDAR:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the weekday of a later date in the same month.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r4-B",
        "description": "Chose Sunday, \\(21\\) February \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted Friday as day one of the count, so only \\(16\\) days were moved on.",
        "remediation": "The gap \\(21 − 4 = 17\\) days needs all \\(17\\) counted."
      },
      {
        "misconceptionId": "G4-CALENDAR:r4-C",
        "description": "Chose Friday, \\(21\\) February \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Kept only the \\(2\\) whole weeks and dropped the days left over.",
        "remediation": "The gap \\(21 − 4 = 17\\) days has \\(3\\) days beyond the weeks, and those move the weekday."
      },
      {
        "misconceptionId": "G4-CALENDAR:r4-D",
        "description": "Chose Tuesday, \\(21\\) February \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted back \\(3\\) days from Friday instead of forward \\(3\\).",
        "remediation": "Two whole weeks keep Friday, and the \\(3\\) extra days go on towards Monday."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "An exam begins at \\(10{:}36\\) a.m. and ends in the afternoon at the time the clock shown tells. How long does the exam last?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"36.00\" x2=\"120.00\" y2=\"22.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"27.51\" x2=\"130.24\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"29.03\" x2=\"140.38\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"31.55\" x2=\"150.28\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"35.04\" x2=\"159.86\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"47.25\" x2=\"169.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"44.76\" x2=\"177.60\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"50.89\" x2=\"185.57\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"57.77\" x2=\"192.83\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"65.34\" x2=\"199.28\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"78.00\" x2=\"204.87\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"82.17\" x2=\"209.53\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"91.26\" x2=\"213.20\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"100.66\" x2=\"215.86\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"110.28\" x2=\"217.46\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"204.00\" y1=\"120.00\" x2=\"218.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"129.72\" x2=\"217.46\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"139.34\" x2=\"215.86\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"148.74\" x2=\"213.20\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"157.83\" x2=\"209.53\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"162.00\" x2=\"204.87\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"174.66\" x2=\"199.28\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"182.23\" x2=\"192.83\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"189.11\" x2=\"185.57\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"195.24\" x2=\"177.60\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"192.75\" x2=\"169.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"204.96\" x2=\"159.86\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"208.45\" x2=\"150.28\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"210.97\" x2=\"140.38\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"212.49\" x2=\"130.24\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"204.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"212.49\" x2=\"109.76\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"210.97\" x2=\"99.62\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"208.45\" x2=\"89.72\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"204.96\" x2=\"80.14\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"192.75\" x2=\"71.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"195.24\" x2=\"62.40\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"189.11\" x2=\"54.43\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"182.23\" x2=\"47.17\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"174.66\" x2=\"40.72\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"162.00\" x2=\"35.13\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"157.83\" x2=\"30.47\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"148.74\" x2=\"26.80\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"139.34\" x2=\"24.14\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"129.72\" x2=\"22.54\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"36.00\" y1=\"120.00\" x2=\"22.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"110.28\" x2=\"22.54\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"100.66\" x2=\"24.14\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"91.26\" x2=\"26.80\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"82.17\" x2=\"30.47\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"78.00\" x2=\"35.13\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"65.34\" x2=\"40.72\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"57.77\" x2=\"47.17\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"50.89\" x2=\"54.43\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"44.76\" x2=\"62.40\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"47.25\" x2=\"71.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"35.04\" x2=\"80.14\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"31.55\" x2=\"89.72\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"29.03\" x2=\"99.62\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"27.51\" x2=\"109.76\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"147.96\" y2=\"78.55\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"188.37\" y2=\"58.44\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) hours \\(32\\) minutes",
        "correct": false,
        "feedback": "Chose \\(3\\) hours \\(32\\) minutes. Read the hour hand as if it pointed at the \\(2\\) and so took the end as \\(2{:}08\\) p.m., which adds one hour too many. The hour hand has only just passed the \\(1\\), so the clock shows \\(1{:}08\\) p.m. and the gap is \\(2\\) hours \\(32\\) minutes.",
        "misconceptionId": "G4-CLOCKREAD:r5-A"
      },
      {
        "text": "\\(2\\) hours \\(32\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(10{:}36\\) to \\(12{:}00\\) is \\(1\\) hour \\(24\\) minutes, and \\(12{:}00\\) to \\(13{:}08\\) is \\(1\\) hour \\(8\\) minutes, so \\(24 + 8 = 32\\) minutes and the total is \\(2\\) hours \\(32\\) minutes."
      },
      {
        "text": "\\(3\\) hours \\(44\\) minutes",
        "correct": false,
        "feedback": "Chose \\(3\\) hours \\(44\\) minutes. Subtracted \\(10\\) from \\(13\\) for the hours and added \\(36\\) and \\(8\\) for the minutes. The minutes are a gap, not a total, so the answer is \\(2\\) hours \\(32\\) minutes.",
        "misconceptionId": "G4-TIME:r5-C"
      },
      {
        "text": "\\(2\\) hours \\(28\\) minutes",
        "correct": false,
        "feedback": "Chose \\(2\\) hours \\(28\\) minutes. Gave back one hour correctly but then took \\(8\\) away from \\(36\\) for the minutes. The gap goes from \\(36\\) up to \\(60\\) and on to \\(8\\), so it is \\(24 + 8 = 32\\) minutes.",
        "misconceptionId": "G4-TIME:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long a journey takes between two times that cross noon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:r5-A",
        "description": "Chose \\(3\\) hours \\(32\\) minutes",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Read the hour hand as if it pointed at the \\(2\\) and so took the end as \\(2{:}08\\) p.m., which adds one hour too many.",
        "remediation": "The hour hand has only just passed the \\(1\\), so the clock shows \\(1{:}08\\) p.m. and the gap is \\(2\\) hours \\(32\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r5-C",
        "description": "Chose \\(3\\) hours \\(44\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted \\(10\\) from \\(13\\) for the hours and added \\(36\\) and \\(8\\) for the minutes.",
        "remediation": "The minutes are a gap, not a total, so the answer is \\(2\\) hours \\(32\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r5-D",
        "description": "Chose \\(2\\) hours \\(28\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Gave back one hour correctly but then took \\(8\\) away from \\(36\\) for the minutes.",
        "remediation": "The gap goes from \\(36\\) up to \\(60\\) and on to \\(8\\), so it is \\(24 + 8 = 32\\) minutes."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "Aman joined a chess club on \\(12\\) November \\(2025\\) and left it on \\(12\\) April \\(2029\\). How long was he a member?",
    "options": [
      {
        "text": "\\(3\\) years \\(5\\) months",
        "correct": true,
        "feedback": "Correct. From November \\(2025\\) to November \\(2028\\) is \\(3\\) years. From November to December is \\(1\\) month and December to April is \\(4\\) more months, so \\(1 + 4 = 5\\) months, and the time is \\(3\\) years \\(5\\) months."
      },
      {
        "text": "\\(4\\) years \\(7\\) months",
        "correct": false,
        "feedback": "Chose \\(4\\) years \\(7\\) months. Subtracted the years, \\(2029 − 2025 = 4\\), and the month numbers the larger minus the smaller, \\(11 − 4 = 7\\), without allowing for April coming before November. The years should be \\(3\\), with \\(1 + 4 = 5\\) months.",
        "misconceptionId": "G4-CALENDAR:r6-B"
      },
      {
        "text": "\\(3\\) years \\(6\\) months",
        "correct": false,
        "feedback": "Chose \\(3\\) years \\(6\\) months. Counted the months by name, November, December, January, February, March, April, including November itself. The start month is not a step, so it is \\(5\\) months.",
        "misconceptionId": "G4-CALENDAR:r6-C"
      },
      {
        "text": "\\(3\\) years \\(4\\) months",
        "correct": false,
        "feedback": "Chose \\(3\\) years \\(4\\) months. Counted only the months between, December to March, and left out the step into April. The months are \\(1 + 4 = 5\\).",
        "misconceptionId": "G4-CALENDAR:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long something lasted in years and months between two dates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r6-B",
        "description": "Chose \\(4\\) years \\(7\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Subtracted the years, \\(2029 − 2025 = 4\\), and the month numbers the larger minus the smaller, \\(11 − 4 = 7\\), without allowing for April coming before November.",
        "remediation": "The years should be \\(3\\), with \\(1 + 4 = 5\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:r6-C",
        "description": "Chose \\(3\\) years \\(6\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted the months by name, November, December, January, February, March, April, including November itself.",
        "remediation": "The start month is not a step, so it is \\(5\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:r6-D",
        "description": "Chose \\(3\\) years \\(4\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted only the months between, December to March, and left out the step into April.",
        "remediation": "The months are \\(1 + 4 = 5\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Units of time and reading clocks",
    "question": "The clock shown is the school hall clock and it shows a time in the morning before the first lesson. Which digital clock shows the same time?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with the numbers 1 to 12, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"64.00\" x2=\"120.00\" y2=\"52.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"58.34\" x2=\"127.11\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"59.35\" x2=\"134.14\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"61.03\" x2=\"141.01\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"63.36\" x2=\"147.66\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"71.50\" x2=\"154.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"69.84\" x2=\"159.97\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"73.93\" x2=\"165.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"78.51\" x2=\"170.53\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"83.56\" x2=\"175.01\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"92.00\" x2=\"178.89\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"94.78\" x2=\"182.12\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"100.84\" x2=\"184.67\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"107.11\" x2=\"186.51\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"113.52\" x2=\"187.63\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"176.00\" y1=\"120.00\" x2=\"188.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"181.66\" y1=\"126.48\" x2=\"187.63\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"180.65\" y1=\"132.89\" x2=\"186.51\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"178.97\" y1=\"139.16\" x2=\"184.67\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"176.64\" y1=\"145.22\" x2=\"182.12\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"168.50\" y1=\"148.00\" x2=\"178.89\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"170.16\" y1=\"156.44\" x2=\"175.01\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"166.07\" y1=\"161.49\" x2=\"170.53\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"161.49\" y1=\"166.07\" x2=\"165.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"156.44\" y1=\"170.16\" x2=\"159.97\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"148.00\" y1=\"168.50\" x2=\"154.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"145.22\" y1=\"176.64\" x2=\"147.66\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.16\" y1=\"178.97\" x2=\"141.01\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"132.89\" y1=\"180.65\" x2=\"134.14\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"126.48\" y1=\"181.66\" x2=\"127.11\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"176.00\" x2=\"120.00\" y2=\"188.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"181.66\" x2=\"112.89\" y2=\"187.63\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"180.65\" x2=\"105.86\" y2=\"186.51\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"178.97\" x2=\"98.99\" y2=\"184.67\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"176.64\" x2=\"92.34\" y2=\"182.12\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"168.50\" x2=\"86.00\" y2=\"178.89\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"170.16\" x2=\"80.03\" y2=\"175.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"166.07\" x2=\"74.50\" y2=\"170.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"161.49\" x2=\"69.47\" y2=\"165.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"156.44\" x2=\"64.99\" y2=\"159.97\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"148.00\" x2=\"61.11\" y2=\"154.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"145.22\" x2=\"57.88\" y2=\"147.66\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"139.16\" x2=\"55.33\" y2=\"141.01\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"132.89\" x2=\"53.49\" y2=\"134.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"126.48\" x2=\"52.37\" y2=\"127.11\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"64.00\" y1=\"120.00\" x2=\"52.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"58.34\" y1=\"113.52\" x2=\"52.37\" y2=\"112.89\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"59.35\" y1=\"107.11\" x2=\"53.49\" y2=\"105.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"61.03\" y1=\"100.84\" x2=\"55.33\" y2=\"98.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"63.36\" y1=\"94.78\" x2=\"57.88\" y2=\"92.34\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"71.50\" y1=\"92.00\" x2=\"61.11\" y2=\"86.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"69.84\" y1=\"83.56\" x2=\"64.99\" y2=\"80.03\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"73.93\" y1=\"78.51\" x2=\"69.47\" y2=\"74.50\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"78.51\" y1=\"73.93\" x2=\"74.50\" y2=\"69.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"83.56\" y1=\"69.84\" x2=\"80.03\" y2=\"64.99\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"92.00\" y1=\"71.50\" x2=\"86.00\" y2=\"61.11\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"94.78\" y1=\"63.36\" x2=\"92.34\" y2=\"57.88\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.84\" y1=\"61.03\" x2=\"98.99\" y2=\"55.33\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"107.11\" y1=\"59.35\" x2=\"105.86\" y2=\"53.49\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"113.52\" y1=\"58.34\" x2=\"112.89\" y2=\"52.37\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text class=\"numeral\" x=\"162.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">1</text>\n<text class=\"numeral\" x=\"192.75\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">2</text>\n<text class=\"numeral\" x=\"204.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">3</text>\n<text class=\"numeral\" x=\"192.75\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">4</text>\n<text class=\"numeral\" x=\"162.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">5</text>\n<text class=\"numeral\" x=\"120.00\" y=\"209.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">6</text>\n<text class=\"numeral\" x=\"78.00\" y=\"198.70\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">7</text>\n<text class=\"numeral\" x=\"47.25\" y=\"167.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">8</text>\n<text class=\"numeral\" x=\"36.00\" y=\"125.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">9</text>\n<text class=\"numeral\" x=\"47.25\" y=\"83.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">10</text>\n<text class=\"numeral\" x=\"78.00\" y=\"53.20\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">11</text>\n<text class=\"numeral\" x=\"120.00\" y=\"41.95\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1d2a3a\">12</text>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"80.15\" y2=\"123.49\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"63.71\" y2=\"87.50\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(7{:}50\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}50\\) a.m. Said \\(50\\) minutes past as \\(10\\) minutes to \\(8\\), using the lower hour numeral for the to. The hand on \\(10\\) is \\(10\\) minutes to \\(9\\), so the hour is \\(8\\).",
        "misconceptionId": "G4-CLOCKREAD:r7-A"
      },
      {
        "text": "\\(9{:}00\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(9{:}00\\) a.m. Rounded the time up to the next whole hour because the hand is near the \\(12\\). The hand on \\(10\\) shows \\(50\\) minutes past \\(8\\), which is not yet a whole hour.",
        "misconceptionId": "G4-TIME:r7-B"
      },
      {
        "text": "\\(8{:}55\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}55\\) a.m. Counted the \\(12\\) as the first numeral, so the \\(10\\) became the 11th and \\(11 × 5 = 55\\). The count starts after \\(12\\), so \\(10 × 5 = 50\\).",
        "misconceptionId": "G4-COUNT:r7-C"
      },
      {
        "text": "\\(8{:}50\\) a.m.",
        "correct": true,
        "feedback": "Correct. The hour is \\(8\\), the minute hand on \\(10\\) is \\(10 × 5 = 50\\) minutes, and it is morning, so \\(8{:}50\\) a.m."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the hour, the minutes and the part of the day from a clock shown in a picture.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLOCKREAD:r7-A",
        "description": "Chose \\(7{:}50\\) a.m.",
        "rootCause": "Clock Face Misread (Past and To, Hour Hand) — Said \\(50\\) minutes past as \\(10\\) minutes to \\(8\\), using the lower hour numeral for the to.",
        "remediation": "The hand on \\(10\\) is \\(10\\) minutes to \\(9\\), so the hour is \\(8\\)."
      },
      {
        "misconceptionId": "G4-TIME:r7-B",
        "description": "Chose \\(9{:}00\\) a.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Rounded the time up to the next whole hour because the hand is near the \\(12\\).",
        "remediation": "The hand on \\(10\\) shows \\(50\\) minutes past \\(8\\), which is not yet a whole hour."
      },
      {
        "misconceptionId": "G4-COUNT:r7-C",
        "description": "Chose \\(8{:}55\\) a.m.",
        "rootCause": "Counting Off-By-One — Counted the \\(12\\) as the first numeral, so the \\(10\\) became the 11th and \\(11 × 5 = 55\\).",
        "remediation": "The count starts after \\(12\\), so \\(10 × 5 = 50\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Timetables",
    "question": "Bus \\(61\\) leaves Siddipet at \\(07{:}34\\) and reaches Hyderabad at \\(10{:}05\\). The journey includes a rest stop of \\(20\\) minutes. For how many minutes is the bus actually driving?",
    "options": [
      {
        "text": "\\(151\\) minutes",
        "correct": false,
        "feedback": "Chose \\(151\\) minutes. Counted on from \\(07{:}34\\) to \\(10{:}05\\) to get \\(151\\) minutes, but did not take away the rest stop. The driving time is \\(151 − 20 = 131\\) minutes.",
        "misconceptionId": "G4-24HOUR:r8-A"
      },
      {
        "text": "\\(111\\) minutes",
        "correct": false,
        "feedback": "Chose \\(111\\) minutes. Took the rest stop of \\(20\\) minutes away twice from the \\(151\\) minutes. It must be taken away once: \\(151 − 20 = 131\\) minutes.",
        "misconceptionId": "G4-TIME:r8-B"
      },
      {
        "text": "\\(131\\) minutes",
        "correct": true,
        "feedback": "Correct. From \\(07{:}34\\) to \\(08{:}00\\) is \\(26\\) minutes, \\(08{:}00\\) to \\(10{:}00\\) is \\(120\\), and \\(10{:}00\\) to \\(10{:}05\\) is \\(5\\), which is \\(151\\) minutes; then \\(151 − 20 = 131\\) minutes."
      },
      {
        "text": "\\(189\\) minutes",
        "correct": false,
        "feedback": "Chose \\(189\\) minutes. Subtracted the hours, \\(3\\) hours, and took \\(5\\) away from \\(34\\) to get \\(29\\) minutes, then took off the stop. The right working is \\(26 + 120 + 5 = 151\\) minutes, then \\(151 − 20 = 131\\) minutes.",
        "misconceptionId": "G4-TIME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long a film is shown once an interval is taken away.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r8-A",
        "description": "Chose \\(151\\) minutes",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Counted on from \\(07{:}34\\) to \\(10{:}05\\) to get \\(151\\) minutes, but did not take away the rest stop.",
        "remediation": "The driving time is \\(151 − 20 = 131\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r8-B",
        "description": "Chose \\(111\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the rest stop of \\(20\\) minutes away twice from the \\(151\\) minutes.",
        "remediation": "It must be taken away once: \\(151 − 20 = 131\\) minutes."
      },
      {
        "misconceptionId": "G4-TIME:r8-D",
        "description": "Chose \\(189\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Subtracted the hours, \\(3\\) hours, and took \\(5\\) away from \\(34\\) to get \\(29\\) minutes, then took off the stop.",
        "remediation": "The right working is \\(26 + 120 + 5 = 151\\) minutes, then \\(151 − 20 = 131\\) minutes."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The 24-hour clock",
    "question": "Four trains leave a station on one day: Train \\(12\\) at \\(19{:}50\\), Train \\(14\\) at \\(8{:}20\\) p.m., Train \\(16\\) at \\(6{:}55\\) a.m. and Train \\(18\\) at \\(00{:}35\\). Which train leaves last that day?",
    "options": [
      {
        "text": "Train \\(12\\)",
        "correct": false,
        "feedback": "Chose Train \\(12\\). Read \\(8{:}20\\) p.m. as \\(08{:}20\\) and compared \\(19\\) with \\(8\\), so \\(19{:}50\\) looked later. Train \\(14\\) at \\(8{:}20\\) p.m. is \\(20{:}20\\), which is after \\(19{:}50\\).",
        "misconceptionId": "G4-24HOUR:r9-A"
      },
      {
        "text": "Train \\(18\\)",
        "correct": false,
        "feedback": "Chose Train \\(18\\). Looked for the smallest time, \\(00{:}35\\), instead of the largest, so it found the earliest train. The question asks for the train that leaves last.",
        "misconceptionId": "G4-24HOUR:r9-B"
      },
      {
        "text": "Train \\(16\\)",
        "correct": false,
        "feedback": "Chose Train \\(16\\). Compared the minutes first, \\(50\\), \\(20\\), \\(55\\) and \\(35\\), and took the largest, \\(55\\), as the latest. The hours decide first, and \\(6{:}55\\) a.m. is an early morning time.",
        "misconceptionId": "G4-TIME:r9-C"
      },
      {
        "text": "Train \\(14\\)",
        "correct": true,
        "feedback": "Correct. Write every time on the \\(24\\)-hour clock: \\(8{:}20\\) p.m. is \\(20{:}20\\) and \\(6{:}55\\) a.m. is \\(06{:}55\\). The times are \\(19{:}50\\), \\(20{:}20\\), \\(06{:}55\\) and \\(00{:}35\\), and \\(20{:}20\\) is the largest, so Train \\(14\\) leaves last."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the latest of four times written in mixed \\(12\\)-hour and \\(24\\)-hour forms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r9-A",
        "description": "Chose Train \\(12\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Read \\(8{:}20\\) p.m. as \\(08{:}20\\) and compared \\(19\\) with \\(8\\), so \\(19{:}50\\) looked later.",
        "remediation": "Train \\(14\\) at \\(8{:}20\\) p.m. is \\(20{:}20\\), which is after \\(19{:}50\\)."
      },
      {
        "misconceptionId": "G4-24HOUR:r9-B",
        "description": "Chose Train \\(18\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Looked for the smallest time, \\(00{:}35\\), instead of the largest, so it found the earliest train.",
        "remediation": "The question asks for the train that leaves last."
      },
      {
        "misconceptionId": "G4-TIME:r9-C",
        "description": "Chose Train \\(16\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Compared the minutes first, \\(50\\), \\(20\\), \\(55\\) and \\(35\\), and took the largest, \\(55\\), as the latest.",
        "remediation": "The hours decide first, and \\(6{:}55\\) a.m. is an early morning time."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The calendar: days and weeks",
    "question": "A dance class meets on every Saturday. \\(1\\) April \\(2028\\) is a Saturday. What is the date of the last Saturday in April \\(2028\\)?",
    "options": [
      {
        "text": "\\(22\\) April \\(2028\\)",
        "correct": false,
        "feedback": "Chose \\(22\\) April \\(2028\\). Added \\(7\\) three times from \\(1\\) April and stopped there, so the fifth Saturday was missed. One more \\(7\\) gives \\(29\\), which is still inside April.",
        "misconceptionId": "G4-CALENDAR:r10-A"
      },
      {
        "text": "\\(30\\) April \\(2028\\)",
        "correct": false,
        "feedback": "Chose \\(30\\) April \\(2028\\). Gave the last date of the month without checking its weekday. The 29th is a Saturday, so \\(30\\) April is the Sunday after it.",
        "misconceptionId": "G4-CALENDAR:r10-B"
      },
      {
        "text": "\\(29\\) April \\(2028\\)",
        "correct": true,
        "feedback": "Correct. Adding \\(7\\) each time from \\(1\\) April gives \\(8\\), \\(15\\), \\(22\\) and \\(29\\), and the next, \\(36\\), is past the end of April. The last Saturday is \\(29\\) April \\(2028\\)."
      },
      {
        "text": "\\(28\\) April \\(2028\\)",
        "correct": false,
        "feedback": "Chose \\(28\\) April \\(2028\\). Worked out \\(4 × 7 = 28\\) and used it as a Saturday date. Saturdays start on the 1st, so they fall on \\(1\\), \\(8\\), \\(15\\), \\(22\\) and \\(29\\), and \\(28\\) April is a Friday.",
        "misconceptionId": "G4-CALENDAR:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting how many Thursdays fall in a month.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r10-A",
        "description": "Chose \\(22\\) April \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Added \\(7\\) three times from \\(1\\) April and stopped there, so the fifth Saturday was missed.",
        "remediation": "One more \\(7\\) gives \\(29\\), which is still inside April."
      },
      {
        "misconceptionId": "G4-CALENDAR:r10-B",
        "description": "Chose \\(30\\) April \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Gave the last date of the month without checking its weekday.",
        "remediation": "The 29th is a Saturday, so \\(30\\) April is the Sunday after it."
      },
      {
        "misconceptionId": "G4-CALENDAR:r10-D",
        "description": "Chose \\(28\\) April \\(2028\\)",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Worked out \\(4 × 7 = 28\\) and used it as a Saturday date.",
        "remediation": "Saturdays start on the 1st, so they fall on \\(1\\), \\(8\\), \\(15\\), \\(22\\) and \\(29\\), and \\(28\\) April is a Friday."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Time intervals in a day",
    "question": "A film starts late in the morning at the time the clock shown tells and runs for \\(2\\) hours \\(28\\) minutes. Give the time it ends on the \\(24\\)-hour clock.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" role=\"img\" aria-label=\"An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An analogue clock face with 60 tick marks and no numbers, a short thick hour hand and a long thin minute hand; the time it shows is to be read from the clock</title>\n<rect width=\"240\" height=\"240\" rx=\"10\" fill=\"#fff4d6\"/>\n<g class=\"clock\" data-clock=\"-\">\n<circle class=\"face\" cx=\"120.00\" cy=\"120.00\" r=\"100\" fill=\"#ffffff\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"36.00\" x2=\"120.00\" y2=\"22.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"27.51\" x2=\"130.24\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"29.03\" x2=\"140.38\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"31.55\" x2=\"150.28\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"35.04\" x2=\"159.86\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"47.25\" x2=\"169.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"44.76\" x2=\"177.60\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"50.89\" x2=\"185.57\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"57.77\" x2=\"192.83\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"65.34\" x2=\"199.28\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"78.00\" x2=\"204.87\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"82.17\" x2=\"209.53\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"91.26\" x2=\"213.20\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"100.66\" x2=\"215.86\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"110.28\" x2=\"217.46\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"204.00\" y1=\"120.00\" x2=\"218.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"212.49\" y1=\"129.72\" x2=\"217.46\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"210.97\" y1=\"139.34\" x2=\"215.86\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"208.45\" y1=\"148.74\" x2=\"213.20\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"204.96\" y1=\"157.83\" x2=\"209.53\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"192.75\" y1=\"162.00\" x2=\"204.87\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"195.24\" y1=\"174.66\" x2=\"199.28\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"189.11\" y1=\"182.23\" x2=\"192.83\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"182.23\" y1=\"189.11\" x2=\"185.57\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"174.66\" y1=\"195.24\" x2=\"177.60\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"162.00\" y1=\"192.75\" x2=\"169.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"157.83\" y1=\"204.96\" x2=\"159.86\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"148.74\" y1=\"208.45\" x2=\"150.28\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"139.34\" y1=\"210.97\" x2=\"140.38\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"129.72\" y1=\"212.49\" x2=\"130.24\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"120.00\" y1=\"204.00\" x2=\"120.00\" y2=\"218.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"212.49\" x2=\"109.76\" y2=\"217.46\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"210.97\" x2=\"99.62\" y2=\"215.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"208.45\" x2=\"89.72\" y2=\"213.20\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"204.96\" x2=\"80.14\" y2=\"209.53\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"192.75\" x2=\"71.00\" y2=\"204.87\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"195.24\" x2=\"62.40\" y2=\"199.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"189.11\" x2=\"54.43\" y2=\"192.83\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"182.23\" x2=\"47.17\" y2=\"185.57\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"174.66\" x2=\"40.72\" y2=\"177.60\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"162.00\" x2=\"35.13\" y2=\"169.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"157.83\" x2=\"30.47\" y2=\"159.86\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"148.74\" x2=\"26.80\" y2=\"150.28\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"139.34\" x2=\"24.14\" y2=\"140.38\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"129.72\" x2=\"22.54\" y2=\"130.24\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"36.00\" y1=\"120.00\" x2=\"22.00\" y2=\"120.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"27.51\" y1=\"110.28\" x2=\"22.54\" y2=\"109.76\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"29.03\" y1=\"100.66\" x2=\"24.14\" y2=\"99.62\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"31.55\" y1=\"91.26\" x2=\"26.80\" y2=\"89.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"35.04\" y1=\"82.17\" x2=\"30.47\" y2=\"80.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"47.25\" y1=\"78.00\" x2=\"35.13\" y2=\"71.00\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"44.76\" y1=\"65.34\" x2=\"40.72\" y2=\"62.40\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"50.89\" y1=\"57.77\" x2=\"47.17\" y2=\"54.43\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"57.77\" y1=\"50.89\" x2=\"54.43\" y2=\"47.17\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"65.34\" y1=\"44.76\" x2=\"62.40\" y2=\"40.72\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-hour\" x1=\"78.00\" y1=\"47.25\" x2=\"71.00\" y2=\"35.13\" stroke=\"#1d2a3a\" stroke-width=\"3\"/>\n<line class=\"tick-min\" x1=\"82.17\" y1=\"35.04\" x2=\"80.14\" y2=\"30.47\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"91.26\" y1=\"31.55\" x2=\"89.72\" y2=\"26.80\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"100.66\" y1=\"29.03\" x2=\"99.62\" y2=\"24.14\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick-min\" x1=\"110.28\" y1=\"27.51\" x2=\"109.76\" y2=\"22.54\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"hand-hour\" x1=\"120.00\" y1=\"120.00\" x2=\"117.38\" y2=\"70.07\" stroke=\"#1d2a3a\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"hand-minute\" x1=\"120.00\" y1=\"120.00\" x2=\"65.92\" y2=\"45.57\" stroke=\"#e03a24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"120.00\" cy=\"120.00\" r=\"5\" fill=\"#1d2a3a\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(02{:}22\\)",
        "correct": false,
        "feedback": "Chose \\(02{:}22\\). Worked out \\(2{:}22\\) p.m. and wrote it as \\(02{:}22\\). After noon the \\(24\\)-hour clock adds \\(12\\) to the hour, so the end time is \\(14{:}22\\).",
        "misconceptionId": "G4-24HOUR:r11-A"
      },
      {
        "text": "\\(14{:}22\\)",
        "correct": true,
        "feedback": "Correct. \\(11{:}54\\) plus \\(2\\) hours is \\(13{:}54\\), and \\(28\\) minutes more is \\(6\\) to reach \\(14{:}00\\) and \\(22\\) after, so the film ends at \\(14{:}22\\)."
      },
      {
        "text": "\\(15{:}22\\)",
        "correct": false,
        "feedback": "Chose \\(15{:}22\\). Carried the hour from the \\(82\\) minutes twice, once when adding and once more when writing the time. The \\(82\\) minutes carry only \\(1\\) hour, so \\(11 + 2 + 1 = 14\\) and the end is \\(14{:}22\\).",
        "misconceptionId": "G4-TIME:r11-C"
      },
      {
        "text": "\\(13{:}22\\)",
        "correct": false,
        "feedback": "Chose \\(13{:}22\\). Added \\(82\\) minutes as \\(1\\) hour \\(22\\) minutes but forgot to add the \\(1\\) hour. The \\(82\\) minutes carry \\(1\\) more hour, so \\(11 + 2 + 1 = 14\\) and the end is \\(14{:}22\\).",
        "misconceptionId": "G4-TIME:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an end time across noon where the minutes pass the hour.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-24HOUR:r11-A",
        "description": "Chose \\(02{:}22\\)",
        "rootCause": "24-Hour Clock and a.m./p.m. Confused — Worked out \\(2{:}22\\) p.m. and wrote it as \\(02{:}22\\).",
        "remediation": "After noon the \\(24\\)-hour clock adds \\(12\\) to the hour, so the end time is \\(14{:}22\\)."
      },
      {
        "misconceptionId": "G4-TIME:r11-C",
        "description": "Chose \\(15{:}22\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Carried the hour from the \\(82\\) minutes twice, once when adding and once more when writing the time.",
        "remediation": "The \\(82\\) minutes carry only \\(1\\) hour, so \\(11 + 2 + 1 = 14\\) and the end is \\(14{:}22\\)."
      },
      {
        "misconceptionId": "G4-TIME:r11-D",
        "description": "Chose \\(13{:}22\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(82\\) minutes as \\(1\\) hour \\(22\\) minutes but forgot to add the \\(1\\) hour.",
        "remediation": "The \\(82\\) minutes carry \\(1\\) more hour, so \\(11 + 2 + 1 = 14\\) and the end is \\(14{:}22\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Months, years and time problems",
    "question": "A sports hall opened on \\(8\\) March \\(2032\\). Its building work had started on \\(8\\) August \\(2030\\). How many months before the opening did the building work start?",
    "options": [
      {
        "text": "\\(19\\) months",
        "correct": true,
        "feedback": "Correct. From \\(8\\) August \\(2030\\) to \\(8\\) August \\(2031\\) is \\(12\\) months, and from August to March is \\(7\\) more months, so \\(12 + 7 = 19\\) months."
      },
      {
        "text": "\\(17\\) months",
        "correct": false,
        "feedback": "Chose \\(17\\) months. Took the smaller month number from the larger, \\(8 − 3 = 5\\), and added the \\(12\\) months of the year. March comes \\(7\\) months after August, so it is \\(12 + 7 = 19\\) months.",
        "misconceptionId": "G4-CALENDAR:r12-B"
      },
      {
        "text": "\\(31\\) months",
        "correct": false,
        "feedback": "Chose \\(31\\) months. Changed the \\(2\\) years from \\(2030\\) to \\(2032\\) into \\(24\\) months and added the \\(7\\) months from August to March. The \\(2\\) year labels are not \\(2\\) full years, so it is \\(12 + 7 = 19\\) months.",
        "misconceptionId": "G4-CALENDAR:r12-C"
      },
      {
        "text": "\\(20\\) months",
        "correct": false,
        "feedback": "Chose \\(20\\) months. Counted the starting month August as well as the opening month March, which adds one month. The gap is \\(12 + 7 = 19\\) months.",
        "misconceptionId": "G4-CALENDAR:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many months a project lasted when it ran across two year ends.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CALENDAR:r12-B",
        "description": "Chose \\(17\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Took the smaller month number from the larger, \\(8 − 3 = 5\\), and added the \\(12\\) months of the year.",
        "remediation": "March comes \\(7\\) months after August, so it is \\(12 + 7 = 19\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:r12-C",
        "description": "Chose \\(31\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Changed the \\(2\\) years from \\(2030\\) to \\(2032\\) into \\(24\\) months and added the \\(7\\) months from August to March.",
        "remediation": "The \\(2\\) year labels are not \\(2\\) full years, so it is \\(12 + 7 = 19\\) months."
      },
      {
        "misconceptionId": "G4-CALENDAR:r12-D",
        "description": "Chose \\(20\\) months",
        "rootCause": "Calendar Days Miscounted (Days, Weeks and Dates) — Counted the starting month August as well as the opening month March, which adds one month.",
        "remediation": "The gap is \\(12 + 7 = 19\\) months."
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
  title: "Time — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Units of time and reading clocks, the 24-hour clock, time intervals in a day, timetables, the calendar, and months, years and time problems — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with questions that take two steps instead of one. It is untimed. Write your working on paper before you choose. Times are written like 7:45 a.m. or, on the 24-hour clock, 15:20. A clock is shown in a picture or described by where its hands point, and a month by one known date and its weekday.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
