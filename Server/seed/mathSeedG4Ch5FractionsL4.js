// Fractions — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch05-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch5FractionsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-5-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Equal parts and naming a fraction",
  "C2": "Fractions on a number line",
  "C3": "Comparing, adding and subtracting with the same denominator",
  "C4": "Equivalence",
  "C5": "Fractions of a quantity, and a fraction as a division",
  "C6": "Mixed numbers and proportion"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "tier": "S",
    "question": "The strip shown is a narrow paper strip. Rekha puts a star on some of its parts, and the parts with a star are shaded. What fraction of the strip has no star on it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip; it is divided into equal parts, with some of the parts shaded violet, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip; it is divided into equal parts, with some of the parts shaded violet, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"-\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"350\" y=\"16\" width=\"60\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"470\" y=\"16\" width=\"60\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"350\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"470\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{8}\\) of the strip",
        "correct": true,
        "feedback": "Correct. A star sits on \\(5\\) of the strip's \\(8\\) equal parts, so \\(8\\) - \\(5 = 3\\) parts have none, which is \\(\\frac{3}{8}\\) of the strip."
      },
      {
        "text": "\\(\\frac{5}{8}\\) of the strip",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\) of the strip. Named the \\(5\\) starred parts, when the question asked for the parts with no star on them. Those \\(5\\) parts come off the whole strip: \\(8\\) - \\(5 = 3\\) parts have none, or \\(\\frac{3}{8}\\) of the strip.",
        "misconceptionId": "G4-OTHER:w1-B"
      },
      {
        "text": "\\(\\frac{3}{5}\\) of the strip",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) of the strip. Wrote the \\(3\\) unshaded parts over the \\(5\\) shaded parts, setting one group of parts against the other instead of against the whole strip. The strip holds \\(8\\) equal parts, and \\(3\\) of them carry no star: \\(\\frac{3}{8}\\) of the strip.",
        "misconceptionId": "G4-FRACWHOLE:w1-C"
      },
      {
        "text": "\\(\\frac{4}{8}\\) of the strip",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{8}\\) of the strip. Split the strip's \\(8\\) equal parts into two equal groups, \\(8 ÷ 2 = 4\\), reading a strip with some parts starred and some not as half and half. A star sits on \\(5\\) of the parts, so \\(8\\) - \\(5 = 3\\) parts have none, or \\(\\frac{3}{8}\\) of the strip.",
        "misconceptionId": "G4-FRACQTY:w1-D"
      }
    ],
    "retryHint": "Count the parts with no star on them, which are the unshaded ones, then write that count over the number of equal parts in the whole strip.",
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:w1-B",
        "description": "Chose \\(\\frac{5}{8}\\) of the strip",
        "rootCause": "Not Yet Grouped (Grade 4) — Named the \\(5\\) starred parts, when the question asked for the parts with no star on them.",
        "remediation": "Those \\(5\\) parts come off the whole strip: \\(8\\) - \\(5 = 3\\) parts have none, or \\(\\frac{3}{8}\\) of the strip."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:w1-C",
        "description": "Chose \\(\\frac{3}{5}\\) of the strip",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(3\\) unshaded parts over the \\(5\\) shaded parts, setting one group of parts against the other instead of against the whole strip.",
        "remediation": "The strip holds \\(8\\) equal parts, and \\(3\\) of them carry no star: \\(\\frac{3}{8}\\) of the strip."
      },
      {
        "misconceptionId": "G4-FRACQTY:w1-D",
        "description": "Chose \\(\\frac{4}{8}\\) of the strip",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Split the strip's \\(8\\) equal parts into two equal groups, \\(8 ÷ 2 = 4\\), reading a strip with some parts starred and some not as half and half.",
        "remediation": "A star sits on \\(5\\) of the parts, so \\(8\\) - \\(5 = 3\\) parts have none, or \\(\\frac{3}{8}\\) of the strip."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "tier": "S",
    "question": "A number line from \\(0\\) to \\(1\\) is marked in \\(12\\) equal steps. Sana wants to mark \\(\\frac{1}{2}\\) on it. How far along is her mark?",
    "options": [
      {
        "text": "\\(2\\) steps from \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) steps from \\(0\\). Read the bottom number of \\(\\frac{1}{2}\\) as a number of steps and counted \\(2\\) along the line. A bottom number says how many equal parts the whole holds, and half of \\(12\\) steps is \\(6\\) steps.",
        "misconceptionId": "G4-FRACLINE:w2-A"
      },
      {
        "text": "\\(6\\) steps from \\(0\\)",
        "correct": true,
        "feedback": "Correct. \\(12 ÷ 2 = 6\\), so \\(1 × 6 = 6\\) over \\(2 × 6 = 12\\) means \\(\\frac{1}{2}\\) is \\(\\frac{6}{12}\\), which is \\(6\\) steps from \\(0\\)."
      },
      {
        "text": "\\(3\\) steps from \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) steps from \\(0\\). Halved the \\(12\\) steps to get \\(6\\) and then halved that as well, which lands on a quarter of the line. One halving is enough, so the mark sits \\(6\\) steps from \\(0\\).",
        "misconceptionId": "G4-FRACLINE:w2-C"
      },
      {
        "text": "\\(11\\) steps from \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(11\\) steps from \\(0\\). Counted \\(1\\) step back from the twelfth step, using the \\(1\\) on top of \\(\\frac{1}{2}\\) as the step to come back. Steps are counted forward from \\(0\\), and \\(1 × 6 = 6\\) over \\(2 × 6 = 12\\).",
        "misconceptionId": "G4-FRACLINE:w2-D"
      }
    ],
    "retryHint": "Split the \\(12\\) steps into as many equal parts as the bottom number names, then count the steps in one of those parts.",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:w2-A",
        "description": "Chose \\(2\\) steps from \\(0\\)",
        "rootCause": "Number Line Steps Miscounted — Read the bottom number of \\(\\frac{1}{2}\\) as a number of steps and counted \\(2\\) along the line.",
        "remediation": "A bottom number says how many equal parts the whole holds, and half of \\(12\\) steps is \\(6\\) steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:w2-C",
        "description": "Chose \\(3\\) steps from \\(0\\)",
        "rootCause": "Number Line Steps Miscounted — Halved the \\(12\\) steps to get \\(6\\) and then halved that as well, which lands on a quarter of the line.",
        "remediation": "One halving is enough, so the mark sits \\(6\\) steps from \\(0\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:w2-D",
        "description": "Chose \\(11\\) steps from \\(0\\)",
        "rootCause": "Number Line Steps Miscounted — Counted \\(1\\) step back from the twelfth step, using the \\(1\\) on top of \\(\\frac{1}{2}\\) as the step to come back.",
        "remediation": "Steps are counted forward from \\(0\\), and \\(1 × 6 = 6\\) over \\(2 × 6 = 12\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "tier": "C",
    "question": "A long-jump sandpit is marked only at \\(0\\) m at one end and \\(2\\) m at the other. Five marks between them split the length into \\(6\\) equal steps, and those five marks are labelled T, U, \\(V\\), W and X in order from the \\(0\\) m end. Which mark stands at \\(1\\) m?",
    "options": [
      {
        "text": "Mark T",
        "correct": false,
        "feedback": "Chose Mark T. Counted one mark for each whole metre and so took the first mark as the \\(1\\) m point. The marks stand \\(\\frac{1}{3}\\) m apart, so the first mark is at \\(\\frac{1}{3}\\) m.",
        "misconceptionId": "G4-FRACLINE:w3-A"
      },
      {
        "text": "Mark U",
        "correct": false,
        "feedback": "Chose Mark U. Counted the \\(0\\) m line as the first mark, so the mark counted as the third was U. The third of the five marks is \\(V\\).",
        "misconceptionId": "G4-FRACLINE:w3-B"
      },
      {
        "text": "Mark \\(V\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) m is halfway along the \\(2\\) m pit, and the middle one of the five marks, \\(V\\), stands halfway."
      },
      {
        "text": "Mark X",
        "correct": false,
        "feedback": "Chose Mark X. Read \\(1\\) m as one mark short of the \\(2\\) m end and chose the mark nearest \\(2\\) m. That mark stands at \\(1\\frac{2}{3}\\) m.",
        "misconceptionId": "G4-FRACLINE:w3-D"
      }
    ],
    "retryHint": "Share the \\(2\\) m between the \\(6\\) equal steps to find how long one step is, then count steps from the \\(0\\) m end until the lengths add to \\(1\\) m.",
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:w3-A",
        "description": "Chose Mark T",
        "rootCause": "Number Line Steps Miscounted — Counted one mark for each whole metre and so took the first mark as the \\(1\\) m point.",
        "remediation": "The marks stand \\(\\frac{1}{3}\\) m apart, so the first mark is at \\(\\frac{1}{3}\\) m."
      },
      {
        "misconceptionId": "G4-FRACLINE:w3-B",
        "description": "Chose Mark U",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(0\\) m line as the first mark, so the mark counted as the third was U.",
        "remediation": "The third of the five marks is \\(V\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:w3-D",
        "description": "Chose Mark X",
        "rootCause": "Number Line Steps Miscounted — Read \\(1\\) m as one mark short of the \\(2\\) m end and chose the mark nearest \\(2\\) m.",
        "remediation": "That mark stands at \\(1\\frac{2}{3}\\) m."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "tier": "S",
    "question": "A jar holds \\(30\\) marbles. \\(\\frac{1}{3}\\) of them are red and \\(\\frac{1}{2}\\) of them are green. How many red marbles are in the jar?",
    "options": [
      {
        "text": "\\(5\\) marbles",
        "correct": false,
        "feedback": "Chose \\(5\\) marbles. Shared the jar by the \\(3\\) and then shared that answer by the \\(2\\) as well, \\(30 ÷ 3 = 10\\) and \\(10 ÷ 2 = 5\\). Only the \\(3\\) in \\(\\frac{1}{3}\\) is wanted here, so \\(30 ÷ 3 = 10\\).",
        "misconceptionId": "G4-FRACQTY:w4-A"
      },
      {
        "text": "\\(27\\) marbles",
        "correct": false,
        "feedback": "Chose \\(27\\) marbles. Took \\(3\\) marbles away when the \\(3\\) underneath is counting the groups, \\(30\\) - \\(3 = 27\\). Three equal groups give \\(30 ÷ 3 = 10\\) red marbles.",
        "misconceptionId": "G4-FRACQTY:w4-B"
      },
      {
        "text": "\\(15\\) marbles",
        "correct": false,
        "feedback": "Chose \\(15\\) marbles. Shared the marbles by the \\(2\\) in \\(\\frac{1}{2}\\), which counts the green ones and not the red, \\(30 ÷ 2 = 15\\). Red comes from the \\(3\\) underneath, so \\(30 ÷ 3 = 10\\).",
        "misconceptionId": "G4-FRACQTY:w4-C"
      },
      {
        "text": "\\(10\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3}\\) of the jar means \\(3\\) equal groups, so the red marbles number \\(30 ÷ 3 = 10\\) marbles."
      }
    ],
    "retryHint": "Two fractions are given but only one of them is asked about. Use the bottom number of the fraction for the red marbles.",
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:w4-A",
        "description": "Chose \\(5\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Shared the jar by the \\(3\\) and then shared that answer by the \\(2\\) as well, \\(30 ÷ 3 = 10\\) and \\(10 ÷ 2 = 5\\).",
        "remediation": "Only the \\(3\\) in \\(\\frac{1}{3}\\) is wanted here, so \\(30 ÷ 3 = 10\\)."
      },
      {
        "misconceptionId": "G4-FRACQTY:w4-B",
        "description": "Chose \\(27\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took \\(3\\) marbles away when the \\(3\\) underneath is counting the groups, \\(30\\) - \\(3 = 27\\).",
        "remediation": "Three equal groups give \\(30 ÷ 3 = 10\\) red marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:w4-C",
        "description": "Chose \\(15\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Shared the marbles by the \\(2\\) in \\(\\frac{1}{2}\\), which counts the green ones and not the red, \\(30 ÷ 2 = 15\\).",
        "remediation": "Red comes from the \\(3\\) underneath, so \\(30 ÷ 3 = 10\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "tier": "C",
    "question": "Three friends each buy a watermelon of the same size, and each watermelon is cut into \\(4\\) equal slices. Anju eats \\(\\frac{2}{4}\\) of a watermelon, Bhanu eats \\(\\frac{3}{4}\\) of a watermelon and Charu eats \\(\\frac{1}{4}\\) of a watermelon. How much watermelon do the three friends eat in all?",
    "options": [
      {
        "text": "\\(\\frac{6}{12}\\) of a watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{12}\\) of a watermelon. Added the three denominators as well as the numerators (\\(2 + 3 + 1 = 6\\) and \\(4 + 4 + 4 = 12\\)), but every slice is a quarter, so \\(\\frac{2}{4} + \\frac{3}{4} + \\frac{1}{4} = \\frac{6}{4}\\) of a watermelon.",
        "misconceptionId": "G4-FRACADD:w5-A"
      },
      {
        "text": "\\(\\frac{4}{4}\\) of a watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{4}\\) of a watermelon. Stopped at one whole watermelon, treating one whole as the most a fraction can show, but the three friends ate from three watermelons: \\(\\frac{2}{4} + \\frac{3}{4} + \\frac{1}{4} = \\frac{6}{4}\\) of a watermelon.",
        "misconceptionId": "G4-WHOLECAP:w5-B"
      },
      {
        "text": "\\(\\frac{5}{4}\\) of a watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{4}\\) of a watermelon. Added only the first two shares \\((2 + 3 = 5)\\) and left Charu's quarter out of the total: \\(\\frac{2}{4} + \\frac{3}{4} + \\frac{1}{4} = \\frac{6}{4}\\) of a watermelon.",
        "misconceptionId": "G4-INCOMPLETE:w5-C"
      },
      {
        "text": "\\(\\frac{6}{4}\\) of a watermelon",
        "correct": true,
        "feedback": "Correct. All three shares are quarters, so add the numerators and keep quarters: \\(2 + 3 + 1 = 6\\), giving \\(\\frac{6}{4}\\) of a watermelon."
      }
    ],
    "retryHint": "Every share is counted in quarters; count how many quarters there are altogether and keep the answer in quarters, even when the total passes one whole.",
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACADD:w5-A",
        "description": "Chose \\(\\frac{6}{12}\\) of a watermelon",
        "rootCause": "Denominators Added as Well as Numerators — Added the three denominators as well as the numerators (\\(2 + 3 + 1 = 6\\) and \\(4 + 4 + 4 = 12\\)), but every slice is a quarter, so \\(\\frac{2}{4} + \\frac{3}{4} + \\frac{1}{4} = \\frac{6}{4}\\) of a watermelon.",
        "remediation": "When the pieces are the same size, add or subtract the numerators and keep the denominator: 3/8 + 4/8 = 7/8."
      },
      {
        "misconceptionId": "G4-WHOLECAP:w5-B",
        "description": "Chose \\(\\frac{4}{4}\\) of a watermelon",
        "rootCause": "Fraction Total Capped at One Whole — Stopped at one whole watermelon, treating one whole as the most a fraction can show, but the three friends ate from three watermelons: \\(\\frac{2}{4} + \\frac{3}{4} + \\frac{1}{4} = \\frac{6}{4}\\) of a watermelon.",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w5-C",
        "description": "Chose \\(\\frac{5}{4}\\) of a watermelon",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the first two shares \\((2 + 3 = 5)\\) and left Charu's quarter out of the total: \\(\\frac{2}{4} + \\frac{3}{4} + \\frac{1}{4} = \\frac{6}{4}\\) of a watermelon.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "tier": "S",
    "question": "A full over is \\(6\\) balls. Imran bowled \\(2\\frac{5}{6}\\) overs. Between which two whole numbers of overs does \\(2\\frac{5}{6}\\) lie?",
    "options": [
      {
        "text": "between \\(1\\) and \\(2\\)",
        "correct": false,
        "feedback": "Chose between \\(1\\) and \\(2\\). Read the \\(2\\) in \\(2\\frac{5}{6}\\) as the over still being bowled rather than as \\(2\\) overs already finished, which puts the amount below \\(2\\). Two whole overs are complete and \\(5\\) balls more are bowled, so \\(2\\frac{5}{6}\\) lies between \\(2\\) and \\(3\\).",
        "misconceptionId": "G4-WRONGQ:w6-A"
      },
      {
        "text": "between \\(2\\) and \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\frac{5}{6}\\) is \\(2\\) whole overs and \\(5\\) balls more, and \\(\\frac{5}{6}\\) of an over is less than a whole over, so it lies between \\(2\\) and \\(3\\)."
      },
      {
        "text": "between \\(3\\) and \\(4\\)",
        "correct": false,
        "feedback": "Chose between \\(3\\) and \\(4\\). Rounded \\(2\\frac{5}{6}\\) up to \\(3\\) because \\(\\frac{5}{6}\\) is nearly a whole over, then placed the amount above that \\(3\\). Rounding makes a new number; \\(2\\frac{5}{6}\\) itself is still under \\(3\\), so it lies between \\(2\\) and \\(3\\).",
        "misconceptionId": "G4-OTHER:w6-C"
      },
      {
        "text": "between \\(5\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose between \\(5\\) and \\(6\\). Read the \\(5\\) and the \\(6\\) of the fraction part as the two whole numbers and dropped the \\(2\\) whole overs. The fraction part says how far past \\(2\\) the amount goes, so \\(2\\frac{5}{6}\\) lies between \\(2\\) and \\(3\\).",
        "misconceptionId": "G4-MIXED:w6-D"
      }
    ],
    "retryHint": "Split the mixed number into its whole-number part and its fraction part, then ask which whole number comes just after the whole-number part.",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:w6-A",
        "description": "Chose between \\(1\\) and \\(2\\)",
        "rootCause": "Wrong Value Reported — Read the \\(2\\) in \\(2\\frac{5}{6}\\) as the over still being bowled rather than as \\(2\\) overs already finished, which puts the amount below \\(2\\).",
        "remediation": "Two whole overs are complete and \\(5\\) balls more are bowled, so \\(2\\frac{5}{6}\\) lies between \\(2\\) and \\(3\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w6-C",
        "description": "Chose between \\(3\\) and \\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Rounded \\(2\\frac{5}{6}\\) up to \\(3\\) because \\(\\frac{5}{6}\\) is nearly a whole over, then placed the amount above that \\(3\\).",
        "remediation": "Rounding makes a new number; \\(2\\frac{5}{6}\\) itself is still under \\(3\\), so it lies between \\(2\\) and \\(3\\)."
      },
      {
        "misconceptionId": "G4-MIXED:w6-D",
        "description": "Chose between \\(5\\) and \\(6\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Read the \\(5\\) and the \\(6\\) of the fraction part as the two whole numbers and dropped the \\(2\\) whole overs.",
        "remediation": "The fraction part says how far past \\(2\\) the amount goes, so \\(2\\frac{5}{6}\\) lies between \\(2\\) and \\(3\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "tier": "S",
    "question": "A chapati is folded in half. It is folded in half once more and then opened out flat. How many equal parts do the fold lines make?",
    "options": [
      {
        "text": "\\(4\\) equal parts",
        "correct": true,
        "feedback": "Correct. The first fold makes \\(2\\) equal parts and the second fold cuts each of those in two, so there are \\(2 × 2 = 4\\) equal parts."
      },
      {
        "text": "\\(3\\) equal parts",
        "correct": false,
        "feedback": "Chose \\(3\\) equal parts. Added one to the two fold lines, using the strip rule that there is one more part than there are lines; on a round chapati the two lines cross, so they make \\(4\\) equal parts, not \\(3\\).",
        "misconceptionId": "G4-UNEQUAL:w7-B"
      },
      {
        "text": "\\(2\\) equal parts",
        "correct": false,
        "feedback": "Chose \\(2\\) equal parts. Counted the two fold lines on the opened chapati and gave the number of lines as the number of parts. The two lines cross in the middle and cut the chapati into \\(4\\) equal parts.",
        "misconceptionId": "G4-FRACWHOLE:w7-C"
      },
      {
        "text": "\\(6\\) equal parts",
        "correct": false,
        "feedback": "Chose \\(6\\) equal parts. Added the parts the two folds make: \\(2\\) parts after the first fold and \\(4\\) parts after the second, giving \\(6\\). The second fold splits the parts already there, so the chapati ends with \\(4\\) equal parts.",
        "misconceptionId": "G4-UNEQUAL:w7-D"
      }
    ],
    "retryHint": "Fold a piece of paper the same way, open it out and count the parts the creases make.",
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNEQUAL:w7-B",
        "description": "Chose \\(3\\) equal parts",
        "rootCause": "Parts Not Checked for Equal Size — Added one to the two fold lines, using the strip rule that there is one more part than there are lines; on a round chapati the two lines cross, so they make \\(4\\) equal parts, not \\(3\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:w7-C",
        "description": "Chose \\(2\\) equal parts",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the two fold lines on the opened chapati and gave the number of lines as the number of parts.",
        "remediation": "The two lines cross in the middle and cut the chapati into \\(4\\) equal parts."
      },
      {
        "misconceptionId": "G4-UNEQUAL:w7-D",
        "description": "Chose \\(6\\) equal parts",
        "rootCause": "Parts Not Checked for Equal Size — Added the parts the two folds make: \\(2\\) parts after the first fold and \\(4\\) parts after the second, giving \\(6\\).",
        "remediation": "The second fold splits the parts already there, so the chapati ends with \\(4\\) equal parts."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "tier": "S",
    "question": "The strip shown is Ravi's water bottle laid on its side, and the shaded part is the water in it. How much more water will fill the bottle to the top?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip labelled A; it is divided into equal parts, with some of the parts shaded teal, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip labelled A; it is divided into equal parts, with some of the parts shaded teal, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"A\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"350\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"470\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\) of the bottle",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\) of the bottle. Halved the number of parts, counting the \\(8\\) parts in pairs as \\(4\\), while leaving the \\(3\\) empty parts as they were. The bottle is cut into \\(8\\) parts, so the empty amount is \\(\\frac{3}{8}\\) of the bottle.",
        "misconceptionId": "G4-COUNT:w8-A"
      },
      {
        "text": "\\(\\frac{4}{8}\\) of the bottle",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{8}\\) of the bottle. Counted the parts numbered \\(5\\), \\(6\\), \\(7\\) and \\(8\\) as four empty parts, although the 5th part holds water and only \\(3\\) parts are empty. \\(8 − 5 = 3\\) parts are empty, so the answer is \\(\\frac{3}{8}\\) of the bottle.",
        "misconceptionId": "G4-INCOMPLETE:w8-B"
      },
      {
        "text": "\\(\\frac{3}{8}\\) of the bottle",
        "correct": true,
        "feedback": "Correct. The bottle is \\(8\\) parts and \\(5\\) of them hold water, so \\(8 − 5 = 3\\) parts are empty: \\(\\frac{3}{8}\\) of the bottle."
      },
      {
        "text": "\\(\\frac{3}{5}\\) of the bottle",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) of the bottle. Wrote the \\(3\\) empty parts over the \\(5\\) parts holding water rather than over the \\(8\\) parts of the whole bottle. The denominator counts the parts of the whole bottle, so the answer is \\(\\frac{3}{8}\\) of the bottle.",
        "misconceptionId": "G4-FRACWHOLE:w8-D"
      }
    ],
    "retryHint": "Count how many of the \\(8\\) equal parts are still empty, then write that count over the number of parts in the whole bottle.",
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:w8-A",
        "description": "Chose \\(\\frac{3}{4}\\) of the bottle",
        "rootCause": "Counting Off-By-One — Halved the number of parts, counting the \\(8\\) parts in pairs as \\(4\\), while leaving the \\(3\\) empty parts as they were.",
        "remediation": "The bottle is cut into \\(8\\) parts, so the empty amount is \\(\\frac{3}{8}\\) of the bottle."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w8-B",
        "description": "Chose \\(\\frac{4}{8}\\) of the bottle",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the parts numbered \\(5\\), \\(6\\), \\(7\\) and \\(8\\) as four empty parts, although the 5th part holds water and only \\(3\\) parts are empty.",
        "remediation": "\\(8 − 5 = 3\\) parts are empty, so the answer is \\(\\frac{3}{8}\\) of the bottle."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:w8-D",
        "description": "Chose \\(\\frac{3}{5}\\) of the bottle",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(3\\) empty parts over the \\(5\\) parts holding water rather than over the \\(8\\) parts of the whole bottle.",
        "remediation": "The denominator counts the parts of the whole bottle, so the answer is \\(\\frac{3}{8}\\) of the bottle."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "tier": "S",
    "question": "The strip shown is the border of a rangoli, made of equal squares. Ravi fills some squares with powder in a first step, and then fills more squares in a second step. The two shadings show the two steps. What fraction of the border has Ravi filled?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip; it is divided into equal parts, with some of the parts shaded violet and some shaded light orange, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip; it is divided into equal parts, with some of the parts shaded violet and some shaded light orange, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"-\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"40\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"90\" y=\"16\" width=\"40\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"130\" y=\"16\" width=\"40\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"16\" width=\"40\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"210\" y=\"16\" width=\"40\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"250\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"290\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"330\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"370\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"450\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"490\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"90\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"130\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"210\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h2\" x=\"250\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"290\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"330\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{2}{12}\\) of the border",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{12}\\) of the border. Subtracted the \\(3\\) squares of the second step from the \\(5\\) squares of the first, \\(5\\) - \\(3 = 2\\), rather than putting the two steps together. Both steps fill squares: \\(5 + 3 = 8\\) squares, or \\(\\frac{8}{12}\\) of the border.",
        "misconceptionId": "G4-FRACLINE:d1-A"
      },
      {
        "text": "\\(\\frac{5}{12}\\) of the border",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\) of the border. Named the \\(5\\) squares of the first step and stopped before the second step was counted in as well. The squares of the second step are filled too: \\(5 + 3 = 8\\) squares, or \\(\\frac{8}{12}\\) of the border.",
        "misconceptionId": "G4-FRACLINE:d1-B"
      },
      {
        "text": "\\(\\frac{5}{8}\\) of the border",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\) of the border. Wrote the \\(5\\) squares of the first step over the \\(5 + 3 = 8\\) squares that are now filled, using the filled part as the whole border. The whole border is \\(12\\) squares, and \\(8\\) of them are filled, so it is \\(\\frac{8}{12}\\) of the border.",
        "misconceptionId": "G4-FRACLINE:d1-C"
      },
      {
        "text": "\\(\\frac{8}{12}\\) of the border",
        "correct": true,
        "feedback": "Correct. \\(5 + 3 = 8\\) of the border's \\(12\\) equal squares are filled, so Ravi has filled \\(\\frac{8}{12}\\) of the border."
      }
    ],
    "backward": "The dozen, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d1-A",
        "description": "Chose \\(\\frac{2}{12}\\) of the border",
        "rootCause": "Number Line Steps Miscounted — Subtracted the \\(3\\) squares of the second step from the \\(5\\) squares of the first, \\(5\\) - \\(3 = 2\\), rather than putting the two steps together.",
        "remediation": "Both steps fill squares: \\(5 + 3 = 8\\) squares, or \\(\\frac{8}{12}\\) of the border."
      },
      {
        "misconceptionId": "G4-FRACLINE:d1-B",
        "description": "Chose \\(\\frac{5}{12}\\) of the border",
        "rootCause": "Number Line Steps Miscounted — Named the \\(5\\) squares of the first step and stopped before the second step was counted in as well.",
        "remediation": "The squares of the second step are filled too: \\(5 + 3 = 8\\) squares, or \\(\\frac{8}{12}\\) of the border."
      },
      {
        "misconceptionId": "G4-FRACLINE:d1-C",
        "description": "Chose \\(\\frac{5}{8}\\) of the border",
        "rootCause": "Number Line Steps Miscounted — Wrote the \\(5\\) squares of the first step over the \\(5 + 3 = 8\\) squares that are now filled, using the filled part as the whole border.",
        "remediation": "The whole border is \\(12\\) squares, and \\(8\\) of them are filled, so it is \\(\\frac{8}{12}\\) of the border."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "tier": "S",
    "question": "On a floor laid in two patterns, \\(\\frac{3}{4}\\) of the floor is written as \\(\\frac{9}{12}\\) of the floor. Both numbers of \\(\\frac{3}{4}\\) were multiplied by the same number. Which statement is right?",
    "options": [
      {
        "text": "Both numbers were multiplied by \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(9 ÷ 3 = 3\\) and \\(12 ÷ 4 = 3\\), so both numbers of \\(\\frac{3}{4}\\) were multiplied by \\(3\\)."
      },
      {
        "text": "Both numbers were multiplied by \\(5\\)",
        "correct": false,
        "feedback": "Chose multiplied by \\(5\\). Subtracted the old bottom number \\(4\\) from the new top number \\(9\\) and read \\(5\\) as the multiplier. The multiplier is found by matching the numbers in pairs: \\(9 ÷ 3 = 3\\) and \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G4-EQUIV:d2-B"
      },
      {
        "text": "Both numbers were multiplied by \\(6\\)",
        "correct": false,
        "feedback": "Chose multiplied by \\(6\\). Halved the new bottom number \\(12\\) to look for the multiplier, using \\(12 ÷ 2\\) where \\(12 ÷ 4\\) was needed. Dividing by the old bottom number gives the multiplier \\(3\\).",
        "misconceptionId": "G4-EQUIV:d2-C"
      },
      {
        "text": "Both numbers were multiplied by \\(8\\)",
        "correct": false,
        "feedback": "Chose multiplied by \\(8\\). Took the old bottom number away from the new one, because \\(12\\) - \\(4 = 8\\), and read the difference as the multiplier. A multiplier comes from dividing: \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G4-EQUIV:d2-D"
      }
    ],
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d2-B",
        "description": "Chose Both numbers were multiplied by \\(5\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Subtracted the old bottom number \\(4\\) from the new top number \\(9\\) and read \\(5\\) as the multiplier.",
        "remediation": "The multiplier is found by matching the numbers in pairs: \\(9 ÷ 3 = 3\\) and \\(12 ÷ 4 = 3\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d2-C",
        "description": "Chose Both numbers were multiplied by \\(6\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Halved the new bottom number \\(12\\) to look for the multiplier, using \\(12 ÷ 2\\) where \\(12 ÷ 4\\) was needed.",
        "remediation": "Dividing by the old bottom number gives the multiplier \\(3\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d2-D",
        "description": "Chose Both numbers were multiplied by \\(8\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Took the old bottom number away from the new one, because \\(12\\) - \\(4 = 8\\), and read the difference as the multiplier.",
        "remediation": "A multiplier comes from dividing: \\(12 ÷ 4 = 3\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "tier": "T",
    "question": "The number line shown is a ribbon \\(2\\) m long, marked with \\(0\\) m at one end and \\(2\\) m at the other, and cut into equal steps. A bead sits on the mark labelled B. How far from \\(0\\) m is the bead, in metres?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 2 with equally spaced marks; point B is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 2 with equally spaced marks; point B is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"88.00\" y1=\"57\" x2=\"88.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"136.00\" y1=\"57\" x2=\"136.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"184.00\" y1=\"57\" x2=\"184.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.00\" y1=\"57\" x2=\"232.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"280.00\" y1=\"53\" x2=\"280.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"328.00\" y1=\"57\" x2=\"328.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"376.00\" y1=\"57\" x2=\"376.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"424.00\" y1=\"57\" x2=\"424.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"472.00\" y1=\"57\" x2=\"472.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"280.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">2</text>\n<circle class=\"point\" cx=\"232.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"232.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{4}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{10}\\). Counted the bead's \\(4\\) steps out of the ribbon's \\(10\\) steps and gave that as a length in metres, but the \\(10\\) steps cover \\(2\\) m, so \\(4\\) steps are not \\(\\frac{4}{10}\\) of a metre. Each step is \\(\\frac{1}{5}\\) m.",
        "misconceptionId": "G4-FRACLINE:d3-A"
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\) equal steps cover \\(2\\) m, so one step is \\(\\frac{1}{5}\\) m, and \\(4\\) steps are \\(\\frac{4}{5}\\) m."
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Wrote the length of one step instead of the distance from \\(0\\) m to the bead. One step is \\(\\frac{1}{5}\\) m and the bead stands \\(4\\) steps along.",
        "misconceptionId": "G4-FRACLINE:d3-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Counted only the marks between the \\(0\\) m end and the bead, leaving the bead's own mark out, which gives \\(3\\) steps of \\(\\frac{1}{5}\\) m. The bead stands on the 4th mark, \\(4\\) steps along.",
        "misconceptionId": "G4-FRACLINE:d3-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d3-A",
        "description": "Chose \\(\\frac{4}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the bead's \\(4\\) steps out of the ribbon's \\(10\\) steps and gave that as a length in metres, but the \\(10\\) steps cover \\(2\\) m, so \\(4\\) steps are not \\(\\frac{4}{10}\\) of a metre.",
        "remediation": "Each step is \\(\\frac{1}{5}\\) m."
      },
      {
        "misconceptionId": "G4-FRACLINE:d3-C",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Wrote the length of one step instead of the distance from \\(0\\) m to the bead.",
        "remediation": "One step is \\(\\frac{1}{5}\\) m and the bead stands \\(4\\) steps along."
      },
      {
        "misconceptionId": "G4-FRACLINE:d3-D",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted only the marks between the \\(0\\) m end and the bead, leaving the bead's own mark out, which gives \\(3\\) steps of \\(\\frac{1}{5}\\) m.",
        "remediation": "The bead stands on the 4th mark, \\(4\\) steps along."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "tier": "H",
    "question": "A bag holds \\(24\\) ladoos. \\(\\frac{1}{4}\\) of them are coconut ladoos and \\(\\frac{1}{3}\\) of them are besan ladoos. The rest are rava ladoos. How many rava ladoos are in the bag?",
    "options": [
      {
        "text": "\\(17\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(17\\) ladoos. Subtracted the \\(4\\) and the \\(3\\) themselves instead of the shares they stand for, \\(24\\) - \\(4\\) - \\(3 = 17\\). The shares are \\(6\\) and \\(8\\), so the rava are \\(10\\) ladoos.",
        "misconceptionId": "G4-WRONGOP:d4-A"
      },
      {
        "text": "\\(14\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(14\\) ladoos. Added the coconut and besan shares together instead of taking them off the bag, \\(6 + 8 = 14\\). The rest of the bag is \\(24\\) - \\(14 = 10\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:d4-B"
      },
      {
        "text": "\\(10\\) ladoos",
        "correct": true,
        "feedback": "Correct. The coconut are \\(24 ÷ 4 = 6\\) and the besan are \\(24 ÷ 3 = 8\\), so the rava are \\(24\\) - \\(6\\) - \\(8 = 10\\) ladoos."
      },
      {
        "text": "\\(18\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(18\\) ladoos. Took away only the coconut share and left the besan ladoos in the count, \\(24\\) - \\(6 = 18\\). Both shares come out, giving \\(24\\) - \\(6\\) - \\(8 = 10\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:d4-D"
      }
    ],
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d4-A",
        "description": "Chose \\(17\\) ladoos",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(4\\) and the \\(3\\) themselves instead of the shares they stand for, \\(24\\) - \\(4\\) - \\(3 = 17\\).",
        "remediation": "The shares are \\(6\\) and \\(8\\), so the rava are \\(10\\) ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:d4-B",
        "description": "Chose \\(14\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the coconut and besan shares together instead of taking them off the bag, \\(6 + 8 = 14\\).",
        "remediation": "The rest of the bag is \\(24\\) - \\(14 = 10\\) ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:d4-D",
        "description": "Chose \\(18\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took away only the coconut share and left the besan ladoos in the count, \\(24\\) - \\(6 = 18\\).",
        "remediation": "Both shares come out, giving \\(24\\) - \\(6\\) - \\(8 = 10\\) ladoos."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "tier": "C",
    "question": "Bars of chocolate of one kind each have \\(12\\) equal squares. Dia eats \\(\\frac{7}{12}\\) of a bar, Esha eats \\(\\frac{4}{12}\\) of a bar and Farid eats \\(\\frac{10}{12}\\) of a bar. How much chocolate do the three of them eat in all? Give your answer as a fraction of one bar.",
    "options": [
      {
        "text": "\\(\\frac{12}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{12}\\). Stopped at one whole bar, treating one bar as the most a fraction can show; the three shares are all twelfths, so \\(7 + 4 + 10 = 21\\) twelfths, giving \\(\\frac{21}{12}\\).",
        "misconceptionId": "G4-WHOLECAP:d5-A"
      },
      {
        "text": "\\(\\frac{21}{12}\\)",
        "correct": true,
        "feedback": "Correct. All three shares are twelfths, so add the numerators and keep twelfths: \\(7 + 4 + 10 = 21\\), giving \\(\\frac{21}{12}\\)."
      },
      {
        "text": "\\(\\frac{17}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{12}\\). Added only two of the three shares \\((7 + 10 = 17)\\) and left Esha's \\(\\frac{4}{12}\\) out of the total: \\(\\frac{7}{12} + \\frac{4}{12} + \\frac{10}{12} = \\frac{21}{12}\\).",
        "misconceptionId": "G4-INCOMPLETE:d5-C"
      },
      {
        "text": "\\(\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\). Counted only the squares past one whole bar (\\(21\\) - \\(12 = 9\\)) and gave that extra instead of everything the three of them ate, which is \\(\\frac{21}{12}\\).",
        "misconceptionId": "G4-WHOLECAP:d5-D"
      }
    ],
    "backward": "The dozen, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WHOLECAP:d5-A",
        "description": "Chose \\(\\frac{12}{12}\\)",
        "rootCause": "Fraction Total Capped at One Whole — Stopped at one whole bar, treating one bar as the most a fraction can show; the three shares are all twelfths, so \\(7 + 4 + 10 = 21\\) twelfths, giving \\(\\frac{21}{12}\\).",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-C",
        "description": "Chose \\(\\frac{17}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only two of the three shares \\((7 + 10 = 17)\\) and left Esha's \\(\\frac{4}{12}\\) out of the total: \\(\\frac{7}{12} + \\frac{4}{12} + \\frac{10}{12} = \\frac{21}{12}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WHOLECAP:d5-D",
        "description": "Chose \\(\\frac{9}{12}\\)",
        "rootCause": "Fraction Total Capped at One Whole — Counted only the squares past one whole bar (\\(21\\) - \\(12 = 9\\)) and gave that extra instead of everything the three of them ate, which is \\(\\frac{21}{12}\\).",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "tier": "T",
    "question": "Amma is filling jars of chilli pickle from a big pot. \\(46\\) spoons of chilli pickle are left in the pot, and each jar takes \\(6\\) spoons. How many jars can she fill right to the top?",
    "options": [
      {
        "text": "\\(4\\) jars",
        "correct": false,
        "feedback": "Chose \\(4\\) jars. Gave the \\(4\\) spoons left in the pot as the number of jars, but those \\(4\\) spoons are what remains after the jars are filled. \\(46 ÷ 6 = 7\\) remainder \\(4\\), so \\(7\\) jars are filled to the top.",
        "misconceptionId": "G4-MIXED:d6-A"
      },
      {
        "text": "\\(9\\) jars",
        "correct": false,
        "feedback": "Chose \\(9\\) jars. Shared the \\(46\\) spoons out in fives instead of in the sixes one jar takes, \\(46 ÷ 5 = 9\\) remainder \\(1\\). Each jar takes \\(6\\) spoons, so \\(46 ÷ 6 = 7\\) remainder \\(4\\) and \\(7\\) jars are filled.",
        "misconceptionId": "G4-MIXED:d6-B"
      },
      {
        "text": "\\(8\\) jars",
        "correct": false,
        "feedback": "Chose \\(8\\) jars. Counted the \\(4\\) spoons left in the pot as one more full jar, although a jar needs \\(6\\) spoons and \\(2\\) more are missing. Only \\(7\\) jars reach the top, and \\(4\\) spoons stay in the pot.",
        "misconceptionId": "G4-COUNT:d6-C"
      },
      {
        "text": "\\(7\\) jars",
        "correct": true,
        "feedback": "Correct. \\(46 ÷ 6 = 7\\) remainder \\(4\\), and \\(4\\) spoons do not fill a jar, so Amma fills \\(7\\) jars right to the top."
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d6-A",
        "description": "Chose \\(4\\) jars",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Gave the \\(4\\) spoons left in the pot as the number of jars, but those \\(4\\) spoons are what remains after the jars are filled.",
        "remediation": "\\(46 ÷ 6 = 7\\) remainder \\(4\\), so \\(7\\) jars are filled to the top."
      },
      {
        "misconceptionId": "G4-MIXED:d6-B",
        "description": "Chose \\(9\\) jars",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Shared the \\(46\\) spoons out in fives instead of in the sixes one jar takes, \\(46 ÷ 5 = 9\\) remainder \\(1\\).",
        "remediation": "Each jar takes \\(6\\) spoons, so \\(46 ÷ 6 = 7\\) remainder \\(4\\) and \\(7\\) jars are filled."
      },
      {
        "misconceptionId": "G4-COUNT:d6-C",
        "description": "Chose \\(8\\) jars",
        "rootCause": "Counting Off-By-One — Counted the \\(4\\) spoons left in the pot as one more full jar, although a jar needs \\(6\\) spoons and \\(2\\) more are missing.",
        "remediation": "Only \\(7\\) jars reach the top, and \\(4\\) spoons stay in the pot."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "tier": "S",
    "question": "The strip shown is a chapati rolled out as a square and cut into equal strips. Meera takes the strips along one edge and Ravi takes the strips along the opposite edge. The two shadings show what each of them took. What fraction of the chapati has been taken?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip; it is divided into equal parts, with some of the parts shaded violet and some shaded light orange, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip; it is divided into equal parts, with some of the parts shaded violet and some shaded light orange, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"-\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"350\" y=\"16\" width=\"60\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"410\" y=\"16\" width=\"60\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"470\" y=\"16\" width=\"60\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h2\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"350\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"410\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"470\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h2)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{6}{8}\\) of the chapati",
        "correct": true,
        "feedback": "Correct. \\(2 + 4 = 6\\) of the chapati's \\(8\\) equal strips have been taken, so \\(\\frac{6}{8}\\) of the chapati has been taken."
      },
      {
        "text": "\\(\\frac{2}{8}\\) of the chapati",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{8}\\) of the chapati. Counted the \\(2\\) unshaded strips still on the board, which name the part of the chapati nobody took. The strips taken were asked for: \\(6\\) out of \\(8\\), or \\(\\frac{6}{8}\\) of the chapati.",
        "misconceptionId": "G4-COUNT:d7-B"
      },
      {
        "text": "\\(\\frac{4}{8}\\) of the chapati",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{8}\\) of the chapati. Named Ravi's \\(4\\) strips, the larger of the two helpings, as the whole amount taken. Meera's \\(2\\) strips have gone as well: \\(6\\) strips out of \\(8\\), or \\(\\frac{6}{8}\\) of the chapati.",
        "misconceptionId": "G4-FRACWHOLE:d7-C"
      },
      {
        "text": "\\(\\frac{2}{6}\\) of the chapati",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{6}\\) of the chapati. Wrote Meera's \\(2\\) strips over the \\(6\\) strips that were taken, using the strips taken as the whole chapati. The whole chapati is \\(8\\) strips, and \\(6\\) of them have gone: \\(\\frac{6}{8}\\) of the chapati.",
        "misconceptionId": "G4-FRACWHOLE:d7-D"
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d7-B",
        "description": "Chose \\(\\frac{2}{8}\\) of the chapati",
        "rootCause": "Counting Off-By-One — Counted the \\(2\\) unshaded strips still on the board, which name the part of the chapati nobody took.",
        "remediation": "The strips taken were asked for: \\(6\\) out of \\(8\\), or \\(\\frac{6}{8}\\) of the chapati."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d7-C",
        "description": "Chose \\(\\frac{4}{8}\\) of the chapati",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Named Ravi's \\(4\\) strips, the larger of the two helpings, as the whole amount taken.",
        "remediation": "Meera's \\(2\\) strips have gone as well: \\(6\\) strips out of \\(8\\), or \\(\\frac{6}{8}\\) of the chapati."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d7-D",
        "description": "Chose \\(\\frac{2}{6}\\) of the chapati",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote Meera's \\(2\\) strips over the \\(6\\) strips that were taken, using the strips taken as the whole chapati.",
        "remediation": "The whole chapati is \\(8\\) strips, and \\(6\\) of them have gone: \\(\\frac{6}{8}\\) of the chapati."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "tier": "C",
    "question": "Nina writes a chain of fractions for \\(\\frac{1}{3}\\) of the cake, each one the same amount as the last: first in sixths, then in twelfths. Which two fractions complete her chain?",
    "options": [
      {
        "text": "\\(\\frac{1}{6}\\) and \\(\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\) and \\(\\frac{1}{12}\\). Multiplied the bottom number at each step and carried the \\(1\\) on top down unchanged both times. The top number is multiplied too: \\(1 × 2 = 2\\) over \\(3 × 2 = 6\\), then \\(1 × 4 = 4\\) over \\(3 × 4 = 12\\).",
        "misconceptionId": "G4-FRACLINE:d8-A"
      },
      {
        "text": "\\(\\frac{2}{6}\\) and \\(\\frac{3}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{6}\\) and \\(\\frac{3}{12}\\). Reached \\(\\frac{2}{6}\\) correctly, then added \\(1\\) above the line and \\(6\\) below it to make \\(\\frac{3}{12}\\) instead of multiplying both numbers by \\(2\\). Doubling \\(\\frac{2}{6}\\) gives \\(\\frac{4}{12}\\).",
        "misconceptionId": "G4-EQUIV:d8-B"
      },
      {
        "text": "\\(\\frac{2}{6}\\) and \\(\\frac{4}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(1 × 2 = 2\\) over \\(3 × 2 = 6\\) gives \\(\\frac{2}{6}\\), and \\(1 × 4 = 4\\) over \\(3 × 4 = 12\\) gives \\(\\frac{4}{12}\\)."
      },
      {
        "text": "\\(\\frac{4}{6}\\) and \\(\\frac{8}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\) and \\(\\frac{8}{12}\\). Multiplied the top of \\(\\frac{1}{3}\\) by \\(4\\) while multiplying its bottom by \\(2\\), so the first link grew too big above the line, and then doubled both numbers. One multiplier serves both numbers: \\(1 × 2 = 2\\) over \\(3 × 2 = 6\\).",
        "misconceptionId": "G4-EQUIV:d8-D"
      }
    ],
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d8-A",
        "description": "Chose \\(\\frac{1}{6}\\) and \\(\\frac{1}{12}\\)",
        "rootCause": "Number Line Steps Miscounted — Multiplied the bottom number at each step and carried the \\(1\\) on top down unchanged both times.",
        "remediation": "The top number is multiplied too: \\(1 × 2 = 2\\) over \\(3 × 2 = 6\\), then \\(1 × 4 = 4\\) over \\(3 × 4 = 12\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d8-B",
        "description": "Chose \\(\\frac{2}{6}\\) and \\(\\frac{3}{12}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Reached \\(\\frac{2}{6}\\) correctly, then added \\(1\\) above the line and \\(6\\) below it to make \\(\\frac{3}{12}\\) instead of multiplying both numbers by \\(2\\).",
        "remediation": "Doubling \\(\\frac{2}{6}\\) gives \\(\\frac{4}{12}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d8-D",
        "description": "Chose \\(\\frac{4}{6}\\) and \\(\\frac{8}{12}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied the top of \\(\\frac{1}{3}\\) by \\(4\\) while multiplying its bottom by \\(2\\), so the first link grew too big above the line, and then doubled both numbers.",
        "remediation": "One multiplier serves both numbers: \\(1 × 2 = 2\\) over \\(3 × 2 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "tier": "H",
    "question": "The number line shown is the scale of a measuring jug, with \\(0\\) litres at the bottom and \\(2\\) litres at the top, and equal steps between. Water is poured to the mark labelled W. How much water is in the jug?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 2 with equally spaced marks; point W is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 2 with equally spaced marks; point W is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"88.00\" y1=\"57\" x2=\"88.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"136.00\" y1=\"57\" x2=\"136.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"184.00\" y1=\"57\" x2=\"184.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.00\" y1=\"57\" x2=\"232.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"280.00\" y1=\"53\" x2=\"280.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"328.00\" y1=\"57\" x2=\"328.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"376.00\" y1=\"57\" x2=\"376.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"424.00\" y1=\"57\" x2=\"424.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"472.00\" y1=\"57\" x2=\"472.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"280.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">2</text>\n<circle class=\"point\" cx=\"376.00\" cy=\"62\" r=\"7\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"376.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">W</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(1\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{5}\\). Started the count at the \\(0\\) line, which makes the water's mark the sixth step and not the seventh, so \\(6\\) steps of \\(\\frac{1}{5}\\) litre were added. Above \\(0\\), the water's mark is step \\(7\\).",
        "misconceptionId": "G4-FRACLINE:d9-A"
      },
      {
        "text": "\\(1\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\) equal steps hold \\(2\\) litres, so one step is \\(\\frac{1}{5}\\) litre, and \\(7\\) steps are \\(7\\) fifths, which is \\(1\\frac{2}{5}\\) litres."
      },
      {
        "text": "\\(1\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{7}{10}\\). Wrote all \\(7\\) steps over the jug's \\(10\\) steps and put the \\(1\\) whole litre in front as well, counting the first \\(5\\) steps twice. The steps past the \\(1\\) litre level are \\(7 − 5 = 2\\).",
        "misconceptionId": "G4-FRACLINE:d9-C"
      },
      {
        "text": "\\(1\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{5}\\). Counted the \\(3\\) steps above the water instead of the \\(2\\) steps past the \\(1\\) litre level, then wrote the \\(1\\) whole litre in front. The water stands \\(2\\) steps past the \\(1\\) litre level.",
        "misconceptionId": "G4-FRACLINE:d9-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d9-A",
        "description": "Chose \\(1\\frac{1}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Started the count at the \\(0\\) line, which makes the water's mark the sixth step and not the seventh, so \\(6\\) steps of \\(\\frac{1}{5}\\) litre were added.",
        "remediation": "Above \\(0\\), the water's mark is step \\(7\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:d9-C",
        "description": "Chose \\(1\\frac{7}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Wrote all \\(7\\) steps over the jug's \\(10\\) steps and put the \\(1\\) whole litre in front as well, counting the first \\(5\\) steps twice.",
        "remediation": "The steps past the \\(1\\) litre level are \\(7 − 5 = 2\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:d9-D",
        "description": "Chose \\(1\\frac{3}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(3\\) steps above the water instead of the \\(2\\) steps past the \\(1\\) litre level, then wrote the \\(1\\) whole litre in front.",
        "remediation": "The water stands \\(2\\) steps past the \\(1\\) litre level."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "tier": "T",
    "question": "A bag holds \\(24\\) ladoos. Ravi eats \\(\\frac{1}{3}\\) of them. Meera then eats \\(\\frac{1}{4}\\) of the ladoos that are left. How many ladoos does Meera eat?",
    "options": [
      {
        "text": "\\(4\\) ladoos",
        "correct": true,
        "feedback": "Correct. Ravi eats \\(24 ÷ 3 = 8\\) ladoos, which leaves \\(16\\), and Meera eats \\(16 ÷ 4 = 4\\) ladoos."
      },
      {
        "text": "\\(6\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(6\\) ladoos. Took a quarter of all \\(24\\) ladoos instead of a quarter of the \\(16\\) that were left, \\(24 ÷ 4 = 6\\). Meera shares what is left, so \\(16 ÷ 4 = 4\\) ladoos.",
        "misconceptionId": "G4-WRONGOP:d10-B"
      },
      {
        "text": "\\(8\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(8\\) ladoos. Shared the bag by the \\(3\\) in \\(\\frac{1}{3}\\), which is what Ravi eats and not what Meera eats, \\(24 ÷ 3 = 8\\). Meera eats \\(16 ÷ 4 = 4\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:d10-C"
      },
      {
        "text": "\\(16\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(16\\) ladoos. Counted the ladoos still in the bag after Ravi had eaten and stopped there, \\(24\\) - \\(8 = 16\\). Those \\(16\\) are then shared into \\(4\\) groups, \\(16 ÷ 4 = 4\\) ladoos.",
        "misconceptionId": "G4-COUNT:d10-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d10-B",
        "description": "Chose \\(6\\) ladoos",
        "rootCause": "Wrong Operation Substituted — Took a quarter of all \\(24\\) ladoos instead of a quarter of the \\(16\\) that were left, \\(24 ÷ 4 = 6\\).",
        "remediation": "Meera shares what is left, so \\(16 ÷ 4 = 4\\) ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:d10-C",
        "description": "Chose \\(8\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Shared the bag by the \\(3\\) in \\(\\frac{1}{3}\\), which is what Ravi eats and not what Meera eats, \\(24 ÷ 3 = 8\\).",
        "remediation": "Meera eats \\(16 ÷ 4 = 4\\) ladoos."
      },
      {
        "misconceptionId": "G4-COUNT:d10-D",
        "description": "Chose \\(16\\) ladoos",
        "rootCause": "Counting Off-By-One — Counted the ladoos still in the bag after Ravi had eaten and stopped there, \\(24\\) - \\(8 = 16\\).",
        "remediation": "Those \\(16\\) are then shared into \\(4\\) groups, \\(16 ÷ 4 = 4\\) ladoos."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "tier": "C",
    "question": "Plates of idlis each hold \\(8\\) idlis of the same size. At a tiffin stall one customer eats \\(\\frac{5}{8}\\) of a plate, a second customer eats \\(\\frac{6}{8}\\) of a plate and a third customer eats \\(\\frac{7}{8}\\) of a plate. How much do the three customers eat in all? Give your answer as a fraction of one plate.",
    "options": [
      {
        "text": "\\(\\frac{8}{8}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{8}\\) of a plate. Stopped at one whole plate, treating one plate as the most a fraction can show, but the three customers ate from three plates: \\(5 + 6 + 7 = 18\\) eighths, giving \\(\\frac{18}{8}\\) of a plate.",
        "misconceptionId": "G4-WHOLECAP:d11-A"
      },
      {
        "text": "\\(\\frac{2}{8}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{8}\\) of a plate. Counted only the idlis past two whole plates (\\(18\\) - \\(16 = 2\\)) and gave that extra instead of everything the three customers ate, which is \\(\\frac{18}{8}\\) of a plate.",
        "misconceptionId": "G4-WHOLECAP:d11-B"
      },
      {
        "text": "\\(\\frac{11}{8}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{8}\\) of a plate. Added only the first two amounts \\((5 + 6 = 11)\\) and left the third customer's \\(\\frac{7}{8}\\) out of the total: \\(\\frac{5}{8} + \\frac{6}{8} + \\frac{7}{8} = \\frac{18}{8}\\) of a plate.",
        "misconceptionId": "G4-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(\\frac{18}{8}\\) of a plate",
        "correct": true,
        "feedback": "Correct. All three amounts are eighths, so add the numerators and keep eighths: \\(5 + 6 + 7 = 18\\), giving \\(\\frac{18}{8}\\) of a plate."
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WHOLECAP:d11-A",
        "description": "Chose \\(\\frac{8}{8}\\) of a plate",
        "rootCause": "Fraction Total Capped at One Whole — Stopped at one whole plate, treating one plate as the most a fraction can show, but the three customers ate from three plates: \\(5 + 6 + 7 = 18\\) eighths, giving \\(\\frac{18}{8}\\) of a plate.",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      },
      {
        "misconceptionId": "G4-WHOLECAP:d11-B",
        "description": "Chose \\(\\frac{2}{8}\\) of a plate",
        "rootCause": "Fraction Total Capped at One Whole — Counted only the idlis past two whole plates (\\(18\\) - \\(16 = 2\\)) and gave that extra instead of everything the three customers ate, which is \\(\\frac{18}{8}\\) of a plate.",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d11-C",
        "description": "Chose \\(\\frac{11}{8}\\) of a plate",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the first two amounts \\((5 + 6 = 11)\\) and left the third customer's \\(\\frac{7}{8}\\) out of the total: \\(\\frac{5}{8} + \\frac{6}{8} + \\frac{7}{8} = \\frac{18}{8}\\) of a plate.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "tier": "S",
    "question": "A full over is \\(6\\) balls. Imran has bowled \\(4\\) balls of his over so far. What fraction of the over has he bowled?",
    "options": [
      {
        "text": "\\(\\frac{2}{6}\\) of the over",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{6}\\) of the over. Counted the \\(2\\) balls still to come, \\(6 − 4 = 2\\), in place of the balls already bowled. The question asks for the balls bowled, so the answer is \\(\\frac{4}{6}\\) of the over.",
        "misconceptionId": "G4-COUNT:d12-A"
      },
      {
        "text": "\\(\\frac{1}{6}\\) of the over",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\) of the over. Wrote the share of a single ball, \\(1\\) out of the over's \\(6\\) balls, in place of the share for every ball bowled so far. Imran has bowled \\(4\\) of those \\(6\\) balls, so the answer is \\(\\frac{4}{6}\\) of the over.",
        "misconceptionId": "G4-FRACWHOLE:d12-B"
      },
      {
        "text": "\\(\\frac{4}{6}\\) of the over",
        "correct": true,
        "feedback": "Correct. The over is \\(6\\) balls and \\(4\\) of them are bowled, so Imran has bowled \\(\\frac{4}{6}\\) of the over."
      },
      {
        "text": "\\(\\frac{4}{10}\\) of the over",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{10}\\) of the over. Added the \\(4\\) balls bowled to the \\(6\\) balls of the over and wrote the whole over as \\(10\\) balls. An over is \\(6\\) balls in all, so the answer is \\(\\frac{4}{6}\\) of the over.",
        "misconceptionId": "G4-FRACWHOLE:d12-D"
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d12-A",
        "description": "Chose \\(\\frac{2}{6}\\) of the over",
        "rootCause": "Counting Off-By-One — Counted the \\(2\\) balls still to come, \\(6 − 4 = 2\\), in place of the balls already bowled.",
        "remediation": "The question asks for the balls bowled, so the answer is \\(\\frac{4}{6}\\) of the over."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d12-B",
        "description": "Chose \\(\\frac{1}{6}\\) of the over",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the share of a single ball, \\(1\\) out of the over's \\(6\\) balls, in place of the share for every ball bowled so far.",
        "remediation": "Imran has bowled \\(4\\) of those \\(6\\) balls, so the answer is \\(\\frac{4}{6}\\) of the over."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d12-D",
        "description": "Chose \\(\\frac{4}{10}\\) of the over",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Added the \\(4\\) balls bowled to the \\(6\\) balls of the over and wrote the whole over as \\(10\\) balls.",
        "remediation": "An over is \\(6\\) balls in all, so the answer is \\(\\frac{4}{6}\\) of the over."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "tier": "H",
    "question": "A rangoli has \\(12\\) equal sections: \\(8\\) sections in the outer ring and \\(4\\) sections in the middle. Deepa fills \\(3\\) of the outer sections and \\(2\\) of the middle sections with colour. What fraction of the rangoli is still plain?",
    "options": [
      {
        "text": "\\(\\frac{5}{12}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\) of the rangoli. Added the \\(3\\) outer and \\(2\\) middle sections and named the filled fraction when the plain one was asked for. Take those \\(5\\) off the \\(12\\) and \\(7\\) sections are plain, or \\(\\frac{7}{12}\\) of the rangoli.",
        "misconceptionId": "G4-OTHER:d13-A"
      },
      {
        "text": "\\(\\frac{7}{8}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\) of the rangoli. Wrote the \\(7\\) plain sections over the \\(8\\) sections of the outer ring, using the outer ring as the whole rangoli. The whole rangoli is \\(12\\) sections: \\(\\frac{7}{12}\\) of the rangoli.",
        "misconceptionId": "G4-FRACWHOLE:d13-B"
      },
      {
        "text": "\\(\\frac{7}{12}\\) of the rangoli",
        "correct": true,
        "feedback": "Correct. \\(3 + 2 = 5\\) sections are filled and \\(12\\) - \\(5 = 7\\) sections are still plain, so \\(\\frac{7}{12}\\) of the rangoli is plain."
      },
      {
        "text": "\\(\\frac{9}{12}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\) of the rangoli. Took only the \\(3\\) outer sections off the \\(12\\) and counted the \\(2\\) filled middle sections as plain ones. Both lots of filling come off: \\(12\\) - \\(5 = 7\\) plain sections, or \\(\\frac{7}{12}\\) of the rangoli.",
        "misconceptionId": "G4-INCOMPLETE:d13-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d13-A",
        "description": "Chose \\(\\frac{5}{12}\\) of the rangoli",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the \\(3\\) outer and \\(2\\) middle sections and named the filled fraction when the plain one was asked for.",
        "remediation": "Take those \\(5\\) off the \\(12\\) and \\(7\\) sections are plain, or \\(\\frac{7}{12}\\) of the rangoli."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d13-B",
        "description": "Chose \\(\\frac{7}{8}\\) of the rangoli",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(7\\) plain sections over the \\(8\\) sections of the outer ring, using the outer ring as the whole rangoli.",
        "remediation": "The whole rangoli is \\(12\\) sections: \\(\\frac{7}{12}\\) of the rangoli."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d13-D",
        "description": "Chose \\(\\frac{9}{12}\\) of the rangoli",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the \\(3\\) outer sections off the \\(12\\) and counted the \\(2\\) filled middle sections as plain ones.",
        "remediation": "Both lots of filling come off: \\(12\\) - \\(5 = 7\\) plain sections, or \\(\\frac{7}{12}\\) of the rangoli."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "tier": "T",
    "question": "A large pizza and a small pizza are each cut into \\(8\\) equal slices. Ravi eats \\(3\\) slices of the large pizza, and Mina eats \\(3\\) slices of the small pizza. Which statement is true?",
    "options": [
      {
        "text": "Both ate \\(\\frac{3}{8}\\) of their own pizza, and Ravi ate more pizza because his pizza is larger",
        "correct": true,
        "feedback": "Correct. Each pizza was cut into \\(8\\) equal slices and \\(3\\) slices were eaten, so each share is \\(\\frac{3}{8}\\) of its own pizza, and \\(\\frac{3}{8}\\) of a larger pizza is more pizza."
      },
      {
        "text": "Both ate \\(\\frac{3}{8}\\), so they ate exactly the same amount of pizza",
        "correct": false,
        "feedback": "Chose that they ate the same amount. Read two equal fractions as two equal amounts without weighing the wholes, but \\(\\frac{3}{8}\\) of a large pizza and \\(\\frac{3}{8}\\) of a small one are the same fraction of different wholes.",
        "misconceptionId": "G4-UNEQUAL:d14-B"
      },
      {
        "text": "Mina ate less than \\(\\frac{3}{8}\\) of her pizza, because her pizza is smaller",
        "correct": false,
        "feedback": "Chose that Mina ate less than \\(\\frac{3}{8}\\). Shrank the fraction to allow for the smaller pizza, but the fraction counts slices out of \\(8\\), so Mina's share is \\(\\frac{3}{8}\\) of her own pizza.",
        "misconceptionId": "G4-UNEQUAL:d14-C"
      },
      {
        "text": "Neither share can be written as a fraction, because the two pizzas are different sizes",
        "correct": false,
        "feedback": "Chose that no fraction can be written. Refused a fraction because the two wholes differ in size, but each pizza is a whole of its own, cut into \\(8\\) equal slices, so each share is \\(\\frac{3}{8}\\) of that pizza.",
        "misconceptionId": "G4-UNEQUAL:d14-D"
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNEQUAL:d14-B",
        "description": "Chose Both ate \\(\\frac{3}{8}\\), so they ate exactly the same amount of pizza",
        "rootCause": "Parts Not Checked for Equal Size — Read two equal fractions as two equal amounts without weighing the wholes, but \\(\\frac{3}{8}\\) of a large pizza and \\(\\frac{3}{8}\\) of a small one are the same fraction of different wholes.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G4-UNEQUAL:d14-C",
        "description": "Chose Mina ate less than \\(\\frac{3}{8}\\) of her pizza, because her pizza is smaller",
        "rootCause": "Parts Not Checked for Equal Size — Shrank the fraction to allow for the smaller pizza, but the fraction counts slices out of \\(8\\), so Mina's share is \\(\\frac{3}{8}\\) of her own pizza.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G4-UNEQUAL:d14-D",
        "description": "Chose Neither share can be written as a fraction, because the two pizzas are different sizes",
        "rootCause": "Parts Not Checked for Equal Size — Refused a fraction because the two wholes differ in size, but each pizza is a whole of its own, cut into \\(8\\) equal slices, so each share is \\(\\frac{3}{8}\\) of that pizza.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "tier": "C",
    "question": "Marks are drawn every \\(\\frac{1}{10}\\) of the way along a ribbon running from \\(0\\) to \\(1\\), and no mark is drawn at the \\(0\\) end or at the \\(1\\) end. The mark at \\(\\frac{2}{10}\\) is the first long mark, the long marks are two steps apart, and all the other marks are drawn short. A bead sits on the third long mark from the \\(0\\) end. What fraction of the ribbon is the bead at?",
    "options": [
      {
        "text": "\\(\\frac{3}{10}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\) of the ribbon. Counted the bead as the 3rd long mark and wrote \\(3\\) tenths, but each long mark stands \\(2\\) tenths further on than the one before it. The third long mark stands \\(6\\) tenths from the \\(0\\) end.",
        "misconceptionId": "G4-FRACLINE:d15-A"
      },
      {
        "text": "\\(\\frac{5}{10}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{10}\\) of the ribbon. Counted the marks of both kinds from the \\(0\\) end up to the bead and left the bead's own mark out, giving \\(5\\) marks. The bead's own mark is the 6th tenth.",
        "misconceptionId": "G4-FRACLINE:d15-B"
      },
      {
        "text": "\\(\\frac{3}{4}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\) of the ribbon. Counted the long marks only, taking the bead as the 3rd of the \\(4\\) long marks, so the ribbon looked as if it were cut into quarters. The ribbon is cut into tenths and the bead stands at \\(6\\) of them.",
        "misconceptionId": "G4-FRACLINE:d15-C"
      },
      {
        "text": "\\(\\frac{6}{10}\\) of the ribbon",
        "correct": true,
        "feedback": "Correct. The long marks stand at \\(\\frac{2}{10}\\), \\(\\frac{4}{10}\\), \\(\\frac{6}{10}\\) and \\(\\frac{8}{10}\\), so the third long mark is at \\(\\frac{6}{10}\\) of the ribbon."
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d15-A",
        "description": "Chose \\(\\frac{3}{10}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Counted the bead as the 3rd long mark and wrote \\(3\\) tenths, but each long mark stands \\(2\\) tenths further on than the one before it.",
        "remediation": "The third long mark stands \\(6\\) tenths from the \\(0\\) end."
      },
      {
        "misconceptionId": "G4-FRACLINE:d15-B",
        "description": "Chose \\(\\frac{5}{10}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Counted the marks of both kinds from the \\(0\\) end up to the bead and left the bead's own mark out, giving \\(5\\) marks.",
        "remediation": "The bead's own mark is the 6th tenth."
      },
      {
        "misconceptionId": "G4-FRACLINE:d15-C",
        "description": "Chose \\(\\frac{3}{4}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Counted the long marks only, taking the bead as the 3rd of the \\(4\\) long marks, so the ribbon looked as if it were cut into quarters.",
        "remediation": "The ribbon is cut into tenths and the bead stands at \\(6\\) of them."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "tier": "S",
    "question": "Of the \\(40\\) bananas in a crate, \\(\\frac{1}{5}\\) are still green and \\(\\frac{1}{4}\\) are ripe. How many of the bananas in the crate are green?",
    "options": [
      {
        "text": "\\(10\\) bananas",
        "correct": false,
        "feedback": "Chose \\(10\\) bananas. Divided by the \\(4\\) from \\(\\frac{1}{4}\\), so this is the ripe pile and not the green one, \\(40 ÷ 4 = 10\\). Green comes from the \\(5\\), so \\(40 ÷ 5 = 8\\) bananas.",
        "misconceptionId": "G4-FRACQTY:d16-A"
      },
      {
        "text": "\\(8\\) bananas",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{5}\\) of the crate means \\(5\\) equal groups, so the green bananas number \\(40 ÷ 5 = 8\\) bananas."
      },
      {
        "text": "\\(32\\) bananas",
        "correct": false,
        "feedback": "Chose \\(32\\) bananas. Gave every banana except the green ones, \\(40\\) - \\(8 = 32\\). The green ones are one group of five, which is \\(40 ÷ 5 = 8\\) bananas.",
        "misconceptionId": "G4-FRACQTY:d16-C"
      },
      {
        "text": "\\(35\\) bananas",
        "correct": false,
        "feedback": "Chose \\(35\\) bananas. Took \\(5\\) bananas out of the crate rather than arranging the crate in \\(5\\) equal groups, \\(40\\) - \\(5 = 35\\). One group is \\(40 ÷ 5 = 8\\) green bananas.",
        "misconceptionId": "G4-FRACQTY:d16-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d16-A",
        "description": "Chose \\(10\\) bananas",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided by the \\(4\\) from \\(\\frac{1}{4}\\), so this is the ripe pile and not the green one, \\(40 ÷ 4 = 10\\).",
        "remediation": "Green comes from the \\(5\\), so \\(40 ÷ 5 = 8\\) bananas."
      },
      {
        "misconceptionId": "G4-FRACQTY:d16-C",
        "description": "Chose \\(32\\) bananas",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Gave every banana except the green ones, \\(40\\) - \\(8 = 32\\).",
        "remediation": "The green ones are one group of five, which is \\(40 ÷ 5 = 8\\) bananas."
      },
      {
        "misconceptionId": "G4-FRACQTY:d16-D",
        "description": "Chose \\(35\\) bananas",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took \\(5\\) bananas out of the crate rather than arranging the crate in \\(5\\) equal groups, \\(40\\) - \\(5 = 35\\).",
        "remediation": "One group is \\(40 ÷ 5 = 8\\) green bananas."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "tier": "H",
    "question": "Watermelons of one size are each cut into \\(12\\) equal slices. Asha eats \\(\\frac{5}{12}\\) of a watermelon and Bina eats eight slices. With Chetan's share added, the three of them eat \\(\\frac{20}{12}\\) of a watermelon in all. How much watermelon did Chetan eat?",
    "options": [
      {
        "text": "\\(\\frac{7}{12}\\) of a watermelon",
        "correct": true,
        "feedback": "Correct. Eight slices are \\(\\frac{8}{12}\\), so Asha and Bina ate \\(\\frac{5}{12} + \\frac{8}{12} = \\frac{13}{12}\\), and \\(\\frac{20}{12}\\) - \\(\\frac{13}{12} = \\frac{7}{12}\\) of a watermelon is Chetan's share."
      },
      {
        "text": "\\(\\frac{11}{12}\\) of a watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{12}\\) of a watermelon. Counted on from the first two shares to two whole watermelons (\\(\\frac{24}{12}\\) - \\(\\frac{13}{12} = \\frac{11}{12}\\)) instead of to the \\(\\frac{20}{12}\\) the three of them ate: \\(\\frac{20}{12}\\) - \\(\\frac{13}{12} = \\frac{7}{12}\\) of a watermelon.",
        "misconceptionId": "G4-WRONGOP:d17-B"
      },
      {
        "text": "\\(\\frac{13}{12}\\) of a watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{12}\\) of a watermelon. Added Asha's share to Bina's eight slices \\((5 + 8 = 13)\\) and stopped, giving what those two ate instead of Chetan's share: \\(\\frac{20}{12}\\) - \\(\\frac{13}{12} = \\frac{7}{12}\\) of a watermelon.",
        "misconceptionId": "G4-WRONGOP:d17-C"
      },
      {
        "text": "\\(\\frac{15}{12}\\) of a watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{12}\\) of a watermelon. Subtracted only Asha's \\(\\frac{5}{12}\\) from the total (\\(20\\) - \\(5 = 15\\)) and left Bina's eight slices out of the working: \\(\\frac{20}{12}\\) - \\(\\frac{13}{12} = \\frac{7}{12}\\) of a watermelon.",
        "misconceptionId": "G4-INCOMPLETE:d17-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d17-B",
        "description": "Chose \\(\\frac{11}{12}\\) of a watermelon",
        "rootCause": "Wrong Operation Substituted — Counted on from the first two shares to two whole watermelons (\\(\\frac{24}{12}\\) - \\(\\frac{13}{12} = \\frac{11}{12}\\)) instead of to the \\(\\frac{20}{12}\\) the three of them ate: \\(\\frac{20}{12}\\) - \\(\\frac{13}{12} = \\frac{7}{12}\\) of a watermelon.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:d17-C",
        "description": "Chose \\(\\frac{13}{12}\\) of a watermelon",
        "rootCause": "Wrong Operation Substituted — Added Asha's share to Bina's eight slices \\((5 + 8 = 13)\\) and stopped, giving what those two ate instead of Chetan's share: \\(\\frac{20}{12}\\) - \\(\\frac{13}{12} = \\frac{7}{12}\\) of a watermelon.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-D",
        "description": "Chose \\(\\frac{15}{12}\\) of a watermelon",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only Asha's \\(\\frac{5}{12}\\) from the total (\\(20\\) - \\(5 = 15\\)) and left Bina's eight slices out of the working: \\(\\frac{20}{12}\\) - \\(\\frac{13}{12} = \\frac{7}{12}\\) of a watermelon.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "tier": "H",
    "question": "A jar of mango pickle holds \\(12\\) equal spoons, and so does a jar of lemon pickle. Amma has \\(2\\frac{7}{12}\\) jars of mango pickle and \\(1\\frac{8}{12}\\) jars of lemon pickle. How many spoons of pickle does she have altogether?",
    "options": [
      {
        "text": "\\(36\\) spoons",
        "correct": false,
        "feedback": "Chose \\(36\\) spoons. Changed the \\(3\\) whole jars into spoons, \\(3 × 12 = 36\\), and left the \\(\\frac{7}{12}\\) and the \\(\\frac{8}{12}\\) out of the total. Those parts come to \\(15\\) twelfths, one more jar and \\(3\\) spoons, so the total is \\(51\\) spoons.",
        "misconceptionId": "G4-MIXED:d18-A"
      },
      {
        "text": "\\(48\\) spoons",
        "correct": false,
        "feedback": "Chose \\(48\\) spoons. Made the \\(15\\) twelfths into one more whole jar, giving \\(4\\) jars, and then dropped the \\(3\\) twelfths still over: \\(4 × 12 = 48\\). The \\(3\\) spoons over count too, so the total is \\(51\\) spoons.",
        "misconceptionId": "G4-MIXED:d18-B"
      },
      {
        "text": "\\(51\\) spoons",
        "correct": true,
        "feedback": "Correct. \\(2 + 1 = 3\\) jars and \\(\\frac{7}{12} + \\frac{8}{12} = \\frac{15}{12}\\), which is \\(1\\) jar and \\(3\\) spoons, so \\(4\\) jars and \\(3\\) spoons, and \\(4 × 12 + 3 = 51\\) spoons."
      },
      {
        "text": "\\(63\\) spoons",
        "correct": false,
        "feedback": "Chose \\(63\\) spoons. Used the \\(15\\) twelfths twice over, once inside the \\(4\\) jars of \\(4 × 12 = 48\\) and again as \\(15\\) loose spoons: \\(48 + 15 = 63\\). Apart from \\(3\\) spoons the \\(15\\) twelfths are already in those \\(4\\) jars, so the total is \\(51\\) spoons.",
        "misconceptionId": "G4-DOUBLE:d18-D"
      }
    ],
    "backward": "The dozen, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d18-A",
        "description": "Chose \\(36\\) spoons",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Changed the \\(3\\) whole jars into spoons, \\(3 × 12 = 36\\), and left the \\(\\frac{7}{12}\\) and the \\(\\frac{8}{12}\\) out of the total.",
        "remediation": "Those parts come to \\(15\\) twelfths, one more jar and \\(3\\) spoons, so the total is \\(51\\) spoons."
      },
      {
        "misconceptionId": "G4-MIXED:d18-B",
        "description": "Chose \\(48\\) spoons",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Made the \\(15\\) twelfths into one more whole jar, giving \\(4\\) jars, and then dropped the \\(3\\) twelfths still over: \\(4 × 12 = 48\\).",
        "remediation": "The \\(3\\) spoons over count too, so the total is \\(51\\) spoons."
      },
      {
        "misconceptionId": "G4-DOUBLE:d18-D",
        "description": "Chose \\(63\\) spoons",
        "rootCause": "Number Counted Twice or Left Out — Used the \\(15\\) twelfths twice over, once inside the \\(4\\) jars of \\(4 × 12 = 48\\) and again as \\(15\\) loose spoons: \\(48 + 15 = 63\\).",
        "remediation": "Apart from \\(3\\) spoons the \\(15\\) twelfths are already in those \\(4\\) jars, so the total is \\(51\\) spoons."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "tier": "H",
    "question": "A long-jump sandpit has \\(0\\) m printed at one end and \\(3\\) m at the other, with equal marks between them, all the same distance apart. The mark \\(8\\) steps from \\(0\\) m stands at \\(1\\frac{3}{5}\\) m. How far from \\(0\\) m is the mark \\(13\\) steps from \\(0\\) m?",
    "options": [
      {
        "text": "\\(1\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{5}{8}\\). Read the \\(8\\) steps as \\(8\\) steps to one metre, making each step \\(\\frac{1}{8}\\) m, and counted \\(13\\) of them as \\(\\frac{13}{8}\\) m. The \\(8\\) steps reach \\(1\\frac{3}{5}\\) m, so one step is \\(\\frac{1}{5}\\) m.",
        "misconceptionId": "G4-FRACLINE:d19-A"
      },
      {
        "text": "\\(2\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{2}{5}\\). Let the \\(0\\) m mark use up one of the \\(13\\) steps, leaving \\(12\\) steps of \\(\\frac{1}{5}\\) m, which is \\(12\\) fifths. The mark \\(13\\) steps from \\(0\\) m is \\(13\\) fifths.",
        "misconceptionId": "G4-FRACLINE:d19-B"
      },
      {
        "text": "\\(1\\frac{8}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{8}{10}\\). Added the \\(5\\) extra steps to both the top and the bottom of the \\(\\frac{3}{5}\\) in \\(1\\frac{3}{5}\\). Five more steps of \\(\\frac{1}{5}\\) m make one whole metre more, giving \\(2\\frac{3}{5}\\) m.",
        "misconceptionId": "G4-FRACLINE:d19-C"
      },
      {
        "text": "\\(2\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\) steps reach \\(1\\frac{3}{5}\\) m, which is \\(8\\) fifths, so one step is \\(\\frac{1}{5}\\) m, and \\(13\\) steps are \\(13\\) fifths, which is \\(2\\frac{3}{5}\\) m."
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d19-A",
        "description": "Chose \\(1\\frac{5}{8}\\)",
        "rootCause": "Number Line Steps Miscounted — Read the \\(8\\) steps as \\(8\\) steps to one metre, making each step \\(\\frac{1}{8}\\) m, and counted \\(13\\) of them as \\(\\frac{13}{8}\\) m.",
        "remediation": "The \\(8\\) steps reach \\(1\\frac{3}{5}\\) m, so one step is \\(\\frac{1}{5}\\) m."
      },
      {
        "misconceptionId": "G4-FRACLINE:d19-B",
        "description": "Chose \\(2\\frac{2}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Let the \\(0\\) m mark use up one of the \\(13\\) steps, leaving \\(12\\) steps of \\(\\frac{1}{5}\\) m, which is \\(12\\) fifths.",
        "remediation": "The mark \\(13\\) steps from \\(0\\) m is \\(13\\) fifths."
      },
      {
        "misconceptionId": "G4-FRACLINE:d19-C",
        "description": "Chose \\(1\\frac{8}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Added the \\(5\\) extra steps to both the top and the bottom of the \\(\\frac{3}{5}\\) in \\(1\\frac{3}{5}\\).",
        "remediation": "Five more steps of \\(\\frac{1}{5}\\) m make one whole metre more, giving \\(2\\frac{3}{5}\\) m."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "tier": "H",
    "question": "On a tray of \\(36\\) ladoos, \\(\\frac{1}{4}\\) are coconut and \\(\\frac{1}{3}\\) are besan. Every ladoo that is neither of those is a rava ladoo. How many more rava ladoos than coconut ladoos are on the tray?",
    "options": [
      {
        "text": "\\(15\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(15\\) ladoos. Counted the rava ladoos and stopped there instead of comparing them with the coconut ones, \\(36\\) - \\(9\\) - \\(12 = 15\\). Comparing gives \\(15\\) - \\(9 = 6\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:d20-A"
      },
      {
        "text": "\\(6\\) ladoos",
        "correct": true,
        "feedback": "Correct. The coconut are \\(36 ÷ 4 = 9\\) and the besan are \\(36 ÷ 3 = 12\\), so the rava are \\(36\\) - \\(9\\) - \\(12 = 15\\), and \\(15\\) - \\(9 = 6\\) more rava than coconut."
      },
      {
        "text": "\\(21\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(21\\) ladoos. Totalled the coconut and besan shares, which counts the ladoos that are not rava, \\(9 + 12 = 21\\). Rava number \\(15\\), so \\(15\\) - \\(9 = 6\\) more than coconut.",
        "misconceptionId": "G4-FRACQTY:d20-C"
      },
      {
        "text": "\\(27\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(27\\) ladoos. Removed just the coconut ladoos and called all the rest rava, \\(36\\) - \\(9 = 27\\). The besan leave too, giving \\(15\\) rava and \\(15\\) - \\(9 = 6\\) more than coconut.",
        "misconceptionId": "G4-FRACQTY:d20-D"
      }
    ],
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d20-A",
        "description": "Chose \\(15\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted the rava ladoos and stopped there instead of comparing them with the coconut ones, \\(36\\) - \\(9\\) - \\(12 = 15\\).",
        "remediation": "Comparing gives \\(15\\) - \\(9 = 6\\) ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:d20-C",
        "description": "Chose \\(21\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Totalled the coconut and besan shares, which counts the ladoos that are not rava, \\(9 + 12 = 21\\).",
        "remediation": "Rava number \\(15\\), so \\(15\\) - \\(9 = 6\\) more than coconut."
      },
      {
        "misconceptionId": "G4-FRACQTY:d20-D",
        "description": "Chose \\(27\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Removed just the coconut ladoos and called all the rest rava, \\(36\\) - \\(9 = 27\\).",
        "remediation": "The besan leave too, giving \\(15\\) rava and \\(15\\) - \\(9 = 6\\) more than coconut."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Bars of chocolate of one kind each have \\(8\\) equal squares. In one week Nita eats \\(\\frac{7}{8}\\) of a bar, Ravi eats four squares and Sam eats some of the same chocolate too. The three of them eat \\(\\frac{17}{8}\\) of a bar in all. How much chocolate did Sam eat?",
    "options": [
      {
        "text": "\\(\\frac{11}{8}\\) of a bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{8}\\) of a bar. Added Nita's share to Ravi's four squares \\((7 + 4 = 11)\\) and stopped, giving what those two ate instead of Sam's share: \\(\\frac{17}{8}\\) - \\(\\frac{11}{8} = \\frac{6}{8}\\) of a bar.",
        "misconceptionId": "G4-WRONGOP:r1-A"
      },
      {
        "text": "\\(\\frac{28}{8}\\) of a bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{28}{8}\\) of a bar. Added the \\(\\frac{17}{8}\\) total to the two known shares \\((7 + 4 + 17 = 28)\\) instead of taking those two shares away from the total: \\(\\frac{17}{8}\\) - \\(\\frac{11}{8} = \\frac{6}{8}\\) of a bar.",
        "misconceptionId": "G4-WRONGOP:r1-B"
      },
      {
        "text": "\\(\\frac{6}{8}\\) of a bar",
        "correct": true,
        "feedback": "Correct. Four squares are \\(\\frac{4}{8}\\) of a bar, so Nita and Ravi ate \\(\\frac{7}{8} + \\frac{4}{8} = \\frac{11}{8}\\), and \\(\\frac{17}{8}\\) - \\(\\frac{11}{8} = \\frac{6}{8}\\) of a bar is Sam's share."
      },
      {
        "text": "\\(\\frac{5}{8}\\) of a bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\) of a bar. Capped the total at two whole bars \\((\\frac{16}{8})\\) because \\(\\frac{17}{8}\\) looked impossible, then took the \\(\\frac{11}{8}\\) away from that: \\(\\frac{17}{8}\\) - \\(\\frac{11}{8} = \\frac{6}{8}\\) of a bar.",
        "misconceptionId": "G4-WHOLECAP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the third friend's share of \\(\\frac{20}{12}\\) of a watermelon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r1-A",
        "description": "Chose \\(\\frac{11}{8}\\) of a bar",
        "rootCause": "Wrong Operation Substituted — Added Nita's share to Ravi's four squares \\((7 + 4 = 11)\\) and stopped, giving what those two ate instead of Sam's share: \\(\\frac{17}{8}\\) - \\(\\frac{11}{8} = \\frac{6}{8}\\) of a bar.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:r1-B",
        "description": "Chose \\(\\frac{28}{8}\\) of a bar",
        "rootCause": "Wrong Operation Substituted — Added the \\(\\frac{17}{8}\\) total to the two known shares \\((7 + 4 + 17 = 28)\\) instead of taking those two shares away from the total: \\(\\frac{17}{8}\\) - \\(\\frac{11}{8} = \\frac{6}{8}\\) of a bar.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WHOLECAP:r1-D",
        "description": "Chose \\(\\frac{5}{8}\\) of a bar",
        "rootCause": "Fraction Total Capped at One Whole — Capped the total at two whole bars \\((\\frac{16}{8})\\) because \\(\\frac{17}{8}\\) looked impossible, then took the \\(\\frac{11}{8}\\) away from that: \\(\\frac{17}{8}\\) - \\(\\frac{11}{8} = \\frac{6}{8}\\) of a bar.",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "A full over is \\(6\\) balls. Imran bowled \\(2\\frac{5}{6}\\) overs and Vikram bowled \\(1\\frac{4}{6}\\) overs. How many balls did the two of them bowl altogether?",
    "options": [
      {
        "text": "\\(21\\) balls",
        "correct": false,
        "feedback": "Chose \\(21\\) balls. Changed the \\(3\\) whole overs into \\(18\\) balls and added the \\(3\\) balls over, \\(18 + 3 = 21\\), which loses the whole over the \\(9\\) sixths make. The \\(9\\) sixths are \\(1\\) over and \\(3\\) balls, so there are \\(4\\) overs and \\(3\\) balls, or \\(27\\) balls.",
        "misconceptionId": "G4-MIXED:r2-A"
      },
      {
        "text": "\\(24\\) balls",
        "correct": false,
        "feedback": "Chose \\(24\\) balls. Built the \\(9\\) sixths into one more over, giving \\(4\\) overs, and then left out the \\(3\\) balls still over: \\(4 × 6 = 24\\). Those \\(3\\) balls were bowled as well, so the total is \\(27\\) balls.",
        "misconceptionId": "G4-INCOMPLETE:r2-B"
      },
      {
        "text": "\\(30\\) balls",
        "correct": false,
        "feedback": "Chose \\(30\\) balls. Filled the \\(3\\) balls over up to a whole over, making \\(5\\) overs, and counted \\(5 × 6 = 30\\) balls. Only \\(3\\) balls of that fifth over were bowled, so the total is \\(27\\) balls.",
        "misconceptionId": "G4-COUNT:r2-C"
      },
      {
        "text": "\\(27\\) balls",
        "correct": true,
        "feedback": "Correct. \\(2 + 1 = 3\\) overs and \\(\\frac{5}{6} + \\frac{4}{6} = \\frac{9}{6}\\), which is \\(1\\) over and \\(3\\) balls, so \\(4\\) overs and \\(3\\) balls, and \\(4 × 6 + 3 = 27\\) balls."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding two mixed numbers of pickle and changing the total into spoons.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:r2-A",
        "description": "Chose \\(21\\) balls",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Changed the \\(3\\) whole overs into \\(18\\) balls and added the \\(3\\) balls over, \\(18 + 3 = 21\\), which loses the whole over the \\(9\\) sixths make.",
        "remediation": "The \\(9\\) sixths are \\(1\\) over and \\(3\\) balls, so there are \\(4\\) overs and \\(3\\) balls, or \\(27\\) balls."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r2-B",
        "description": "Chose \\(24\\) balls",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Built the \\(9\\) sixths into one more over, giving \\(4\\) overs, and then left out the \\(3\\) balls still over: \\(4 × 6 = 24\\).",
        "remediation": "Those \\(3\\) balls were bowled as well, so the total is \\(27\\) balls."
      },
      {
        "misconceptionId": "G4-COUNT:r2-C",
        "description": "Chose \\(30\\) balls",
        "rootCause": "Counting Off-By-One — Filled the \\(3\\) balls over up to a whole over, making \\(5\\) overs, and counted \\(5 × 6 = 30\\) balls.",
        "remediation": "Only \\(3\\) balls of that fifth over were bowled, so the total is \\(27\\) balls."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "A tall measuring jug shows \\(0\\) litres at the bottom and \\(4\\) litres at the top, with equal marks between them, all the same distance apart. The mark \\(6\\) steps above \\(0\\) stands at \\(1\\frac{1}{5}\\) litres. How much is in the jug when the water reaches the mark \\(16\\) steps above \\(0\\)?",
    "options": [
      {
        "text": "\\(3\\frac{1}{5}\\) litres",
        "correct": true,
        "feedback": "Correct. \\(6\\) steps reach \\(1\\frac{1}{5}\\) litres, which is \\(6\\) fifths, so one step is \\(\\frac{1}{5}\\) litre, and \\(16\\) steps are \\(16\\) fifths, which is \\(3\\frac{1}{5}\\) litres."
      },
      {
        "text": "\\(2\\frac{4}{6}\\) litres",
        "correct": false,
        "feedback": "Chose \\(2\\frac{4}{6}\\) litres. Read the \\(6\\) steps as \\(6\\) steps to one litre, making each step \\(\\frac{1}{6}\\) litre, and counted \\(16\\) of them as \\(\\frac{16}{6}\\) litres. The \\(6\\) steps reach \\(1\\frac{1}{5}\\) litres, so one step is \\(\\frac{1}{5}\\) litre.",
        "misconceptionId": "G4-FRACLINE:r3-B"
      },
      {
        "text": "\\(3\\frac{2}{5}\\) litres",
        "correct": false,
        "feedback": "Chose \\(3\\frac{2}{5}\\) litres. Counted on from the \\(1\\frac{1}{5}\\) litre mark but took that mark itself as the first of the extra steps, so \\(11\\) steps of \\(\\frac{1}{5}\\) litre went on where \\(16\\) - \\(6 = 10\\) extra steps were needed. Ten extra steps above the \\(1\\frac{1}{5}\\) litre mark reach \\(3\\frac{1}{5}\\) litres.",
        "misconceptionId": "G4-FRACLINE:r3-C"
      },
      {
        "text": "\\(3\\frac{3}{5}\\) litres",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{5}\\) litres. Trebled the \\(1\\frac{1}{5}\\) litres, reading the \\(16\\) steps as three lots of the \\(6\\) steps. Three lots of \\(6\\) steps is \\(18\\) steps, and \\(16\\) steps are \\(16\\) fifths.",
        "misconceptionId": "G4-FRACLINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one step's size from a marked position and then reading another mark.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:r3-B",
        "description": "Chose \\(2\\frac{4}{6}\\) litres",
        "rootCause": "Number Line Steps Miscounted — Read the \\(6\\) steps as \\(6\\) steps to one litre, making each step \\(\\frac{1}{6}\\) litre, and counted \\(16\\) of them as \\(\\frac{16}{6}\\) litres.",
        "remediation": "The \\(6\\) steps reach \\(1\\frac{1}{5}\\) litres, so one step is \\(\\frac{1}{5}\\) litre."
      },
      {
        "misconceptionId": "G4-FRACLINE:r3-C",
        "description": "Chose \\(3\\frac{2}{5}\\) litres",
        "rootCause": "Number Line Steps Miscounted — Counted on from the \\(1\\frac{1}{5}\\) litre mark but took that mark itself as the first of the extra steps, so \\(11\\) steps of \\(\\frac{1}{5}\\) litre went on where \\(16\\) - \\(6 = 10\\) extra steps were needed.",
        "remediation": "Ten extra steps above the \\(1\\frac{1}{5}\\) litre mark reach \\(3\\frac{1}{5}\\) litres."
      },
      {
        "misconceptionId": "G4-FRACLINE:r3-D",
        "description": "Chose \\(3\\frac{3}{5}\\) litres",
        "rootCause": "Number Line Steps Miscounted — Trebled the \\(1\\frac{1}{5}\\) litres, reading the \\(16\\) steps as three lots of the \\(6\\) steps.",
        "remediation": "Three lots of \\(6\\) steps is \\(18\\) steps, and \\(16\\) steps are \\(16\\) fifths."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "The number line shown is a long-jump sandpit measuring \\(2\\) m from its \\(0\\) m line to its \\(2\\) m line, cut into equal steps. A jump lands on the mark labelled J. How far from the \\(0\\) m line did the jump land, in metres?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 2 with equally spaced marks; point J is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 2 with equally spaced marks; point J is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"64.00\" y1=\"57\" x2=\"64.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"88.00\" y1=\"57\" x2=\"88.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"112.00\" y1=\"57\" x2=\"112.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"136.00\" y1=\"57\" x2=\"136.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"160.00\" y1=\"57\" x2=\"160.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"184.00\" y1=\"57\" x2=\"184.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"208.00\" y1=\"57\" x2=\"208.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.00\" y1=\"57\" x2=\"232.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"256.00\" y1=\"57\" x2=\"256.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"280.00\" y1=\"53\" x2=\"280.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"304.00\" y1=\"57\" x2=\"304.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"328.00\" y1=\"57\" x2=\"328.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"352.00\" y1=\"57\" x2=\"352.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"376.00\" y1=\"57\" x2=\"376.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"400.00\" y1=\"57\" x2=\"400.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"424.00\" y1=\"57\" x2=\"424.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"448.00\" y1=\"57\" x2=\"448.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"472.00\" y1=\"57\" x2=\"472.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"496.00\" y1=\"57\" x2=\"496.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"280.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">2</text>\n<circle class=\"point\" cx=\"256.00\" cy=\"62\" r=\"7\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"256.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">J</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{11}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{10}\\). Counted the \\(9\\) steps from the \\(2\\) m line instead of from the \\(0\\) m line, so the jump seemed to land \\(20 − 9 = 11\\) steps from \\(0\\) m. J is \\(9\\) steps from the \\(0\\) m line, so the jump is \\(\\frac{9}{10}\\) m.",
        "misconceptionId": "G4-FRACLINE:r4-A"
      },
      {
        "text": "\\(\\frac{9}{10}\\)",
        "correct": true,
        "feedback": "Correct. \\(20\\) equal steps cover \\(2\\) m, so one step is \\(\\frac{1}{10}\\) m, and \\(9\\) steps are \\(\\frac{9}{10}\\) m."
      },
      {
        "text": "\\(\\frac{8}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{10}\\). Began counting at the \\(0\\) m line itself, which shifts every mark down by one and leaves the jump at \\(8\\) steps of \\(\\frac{1}{10}\\) m. The 9th mark stands \\(9\\) steps from the \\(0\\) m line.",
        "misconceptionId": "G4-FRACLINE:r4-C"
      },
      {
        "text": "\\(\\frac{1}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{10}\\). Wrote one step's length as the answer and stopped there, although the jump lands \\(9\\) of those steps along. Nine steps of \\(\\frac{1}{10}\\) m make \\(\\frac{9}{10}\\) m.",
        "misconceptionId": "G4-FRACLINE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a bead's distance along a \\(2\\) m ribbon cut into \\(10\\) equal steps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:r4-A",
        "description": "Chose \\(\\frac{11}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(9\\) steps from the \\(2\\) m line instead of from the \\(0\\) m line, so the jump seemed to land \\(20 − 9 = 11\\) steps from \\(0\\) m.",
        "remediation": "J is \\(9\\) steps from the \\(0\\) m line, so the jump is \\(\\frac{9}{10}\\) m."
      },
      {
        "misconceptionId": "G4-FRACLINE:r4-C",
        "description": "Chose \\(\\frac{8}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Began counting at the \\(0\\) m line itself, which shifts every mark down by one and leaves the jump at \\(8\\) steps of \\(\\frac{1}{10}\\) m.",
        "remediation": "The 9th mark stands \\(9\\) steps from the \\(0\\) m line."
      },
      {
        "misconceptionId": "G4-FRACLINE:r4-D",
        "description": "Chose \\(\\frac{1}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Wrote one step's length as the answer and stopped there, although the jump lands \\(9\\) of those steps along.",
        "remediation": "Nine steps of \\(\\frac{1}{10}\\) m make \\(\\frac{9}{10}\\) m."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "Of the \\(30\\) bananas in a crate, \\(\\frac{1}{5}\\) are green and \\(\\frac{1}{3}\\) are ripe. All the other bananas in the crate are overripe ones. How many overripe bananas does the crate hold?",
    "options": [
      {
        "text": "\\(2\\) bananas",
        "correct": false,
        "feedback": "Chose \\(2\\) bananas. Divided by the \\(5\\) and then divided that answer by the \\(3\\), \\(30 ÷ 5 = 6\\) and \\(6 ÷ 3 = 2\\). Each fraction comes off the \\(30\\), so \\(6\\) green and \\(10\\) ripe leave \\(14\\).",
        "misconceptionId": "G4-OTHER:r5-A"
      },
      {
        "text": "\\(24\\) bananas",
        "correct": false,
        "feedback": "Chose \\(24\\) bananas. Subtracted the green bananas only, leaving the ripe ones among the overripe, \\(30\\) - \\(6 = 24\\). Taking both away gives \\(30\\) - \\(6\\) - \\(10 = 14\\) bananas.",
        "misconceptionId": "G4-INCOMPLETE:r5-B"
      },
      {
        "text": "\\(15\\) bananas",
        "correct": false,
        "feedback": "Chose \\(15\\) bananas. Multiplied the two bottom numbers together and read the product as a count of bananas, \\(5 × 3 = 15\\). Those bottom numbers only say how many equal groups to make, so \\(30\\) - \\(6\\) - \\(10 = 14\\) bananas are overripe.",
        "misconceptionId": "G4-FRACQTY:r5-C"
      },
      {
        "text": "\\(14\\) bananas",
        "correct": true,
        "feedback": "Correct. The green are \\(30 ÷ 5 = 6\\) and the ripe are \\(30 ÷ 3 = 10\\), so the overripe ones are \\(30\\) - \\(6\\) - \\(10 = 14\\) bananas."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the rava ladoos in a bag.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r5-A",
        "description": "Chose \\(2\\) bananas",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided by the \\(5\\) and then divided that answer by the \\(3\\), \\(30 ÷ 5 = 6\\) and \\(6 ÷ 3 = 2\\).",
        "remediation": "Each fraction comes off the \\(30\\), so \\(6\\) green and \\(10\\) ripe leave \\(14\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r5-B",
        "description": "Chose \\(24\\) bananas",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the green bananas only, leaving the ripe ones among the overripe, \\(30\\) - \\(6 = 24\\).",
        "remediation": "Taking both away gives \\(30\\) - \\(6\\) - \\(10 = 14\\) bananas."
      },
      {
        "misconceptionId": "G4-FRACQTY:r5-C",
        "description": "Chose \\(15\\) bananas",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the two bottom numbers together and read the product as a count of bananas, \\(5 × 3 = 15\\).",
        "remediation": "Those bottom numbers only say how many equal groups to make, so \\(30\\) - \\(6\\) - \\(10 = 14\\) bananas are overripe."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "Nila is threading beads onto strings. She has \\(75\\) beads, and each string holds \\(8\\) beads. How many strings can she fill completely?",
    "options": [
      {
        "text": "\\(10\\) strings",
        "correct": false,
        "feedback": "Chose \\(10\\) strings. Counted the \\(3\\) beads left in her hand as a tenth complete string, although a string holds \\(8\\) beads and \\(5\\) more are needed. Only \\(9\\) strings are complete, and \\(3\\) beads stay loose.",
        "misconceptionId": "G4-COUNT:r6-A"
      },
      {
        "text": "\\(9\\) strings",
        "correct": true,
        "feedback": "Correct. \\(75 ÷ 8 = 9\\) remainder \\(3\\), and \\(3\\) beads do not fill a string, so Nila fills \\(9\\) strings completely."
      },
      {
        "text": "\\(7\\) strings",
        "correct": false,
        "feedback": "Chose \\(7\\) strings. Divided the \\(75\\) beads by ten rather than by the \\(8\\) beads a string holds, \\(75 ÷ 10 = 7\\) remainder \\(5\\), because counting beads in tens is easier than counting them in eights. Dividing by the \\(8\\) a string holds gives \\(9\\) remainder \\(3\\), so \\(9\\) strings are full.",
        "misconceptionId": "G4-MIXED:r6-C"
      },
      {
        "text": "\\(6\\) strings",
        "correct": false,
        "feedback": "Chose \\(6\\) strings. Counted up in eights only as far as \\(8 × 6 = 48\\) beads and stopped there, which leaves \\(27\\) of the \\(75\\) beads off the strings altogether. Going on in eights, \\(8 × 9 = 72\\) beads fill \\(9\\) strings and \\(3\\) beads stay loose.",
        "misconceptionId": "G4-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for filling jars of chilli pickle from a pot.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r6-A",
        "description": "Chose \\(10\\) strings",
        "rootCause": "Counting Off-By-One — Counted the \\(3\\) beads left in her hand as a tenth complete string, although a string holds \\(8\\) beads and \\(5\\) more are needed.",
        "remediation": "Only \\(9\\) strings are complete, and \\(3\\) beads stay loose."
      },
      {
        "misconceptionId": "G4-MIXED:r6-C",
        "description": "Chose \\(7\\) strings",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided the \\(75\\) beads by ten rather than by the \\(8\\) beads a string holds, \\(75 ÷ 10 = 7\\) remainder \\(5\\), because counting beads in tens is easier than counting them in eights.",
        "remediation": "Dividing by the \\(8\\) a string holds gives \\(9\\) remainder \\(3\\), so \\(9\\) strings are full."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-D",
        "description": "Chose \\(6\\) strings",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted up in eights only as far as \\(8 × 6 = 48\\) beads and stopped there, which leaves \\(27\\) of the \\(75\\) beads off the strings altogether.",
        "remediation": "Going on in eights, \\(8 × 9 = 72\\) beads fill \\(9\\) strings and \\(3\\) beads stay loose."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "The number line shown is a ribbon hung up the wall, with \\(0\\) m at the floor end and \\(2\\) m at the top end, and equal steps between. A bead is clipped on the mark labelled \\(V\\), which stands \\(2\\) steps below the \\(2\\) m mark. How far up the ribbon is the bead, in metres?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 2 with equally spaced marks; point V is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 2 with equally spaced marks; point V is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"88.00\" y1=\"57\" x2=\"88.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"136.00\" y1=\"57\" x2=\"136.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"184.00\" y1=\"57\" x2=\"184.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.00\" y1=\"57\" x2=\"232.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"280.00\" y1=\"53\" x2=\"280.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"328.00\" y1=\"57\" x2=\"328.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"376.00\" y1=\"57\" x2=\"376.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"424.00\" y1=\"57\" x2=\"424.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"472.00\" y1=\"57\" x2=\"472.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"280.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">2</text>\n<circle class=\"point\" cx=\"424.00\" cy=\"62\" r=\"7\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"424.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">V</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(1\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) equal steps make \\(1\\) m, so the ribbon has \\(10\\) steps, and \\(V\\) is \\(10 − 2 = 8\\) steps up, which is \\(8\\) fifths, or \\(1\\frac{3}{5}\\) m."
      },
      {
        "text": "\\(1\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{4}\\). Counted the \\(4\\) marks inside each metre as the number of equal steps, reading quarters, although \\(4\\) marks cut a metre into \\(5\\) equal steps. With fifths, \\(3\\) steps past the \\(1\\) m mark make \\(\\frac{3}{5}\\).",
        "misconceptionId": "G4-FRACLINE:r7-B"
      },
      {
        "text": "\\(1\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{2}{5}\\). Wrote the \\(2\\) given steps as the fraction part and put the \\(1\\) whole metre in front, although those \\(2\\) steps were counted down from the \\(2\\) m mark. Counting up from the \\(0\\) m end, \\(V\\) is \\(10 − 2 = 8\\) steps along.",
        "misconceptionId": "G4-FRACLINE:r7-C"
      },
      {
        "text": "\\(1\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{4}{5}\\). Counted the \\(2\\) m mark itself as the first of the steps below it, so only \\(1\\) step came off the \\(10\\) and \\(V\\) landed at \\(9\\) steps. Two steps below the \\(2\\) m mark leave \\(V\\) at \\(8\\) steps.",
        "misconceptionId": "G4-FRACLINE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a jug's level from the step mark the water reached.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:r7-B",
        "description": "Chose \\(1\\frac{3}{4}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(4\\) marks inside each metre as the number of equal steps, reading quarters, although \\(4\\) marks cut a metre into \\(5\\) equal steps.",
        "remediation": "With fifths, \\(3\\) steps past the \\(1\\) m mark make \\(\\frac{3}{5}\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:r7-C",
        "description": "Chose \\(1\\frac{2}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Wrote the \\(2\\) given steps as the fraction part and put the \\(1\\) whole metre in front, although those \\(2\\) steps were counted down from the \\(2\\) m mark.",
        "remediation": "Counting up from the \\(0\\) m end, \\(V\\) is \\(10 − 2 = 8\\) steps along."
      },
      {
        "misconceptionId": "G4-FRACLINE:r7-D",
        "description": "Chose \\(1\\frac{4}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(2\\) m mark itself as the first of the steps below it, so only \\(1\\) step came off the \\(10\\) and \\(V\\) landed at \\(9\\) steps.",
        "remediation": "Two steps below the \\(2\\) m mark leave \\(V\\) at \\(8\\) steps."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A book has \\(36\\) pages. Asha reads \\(\\frac{1}{6}\\) of the book on Monday. On Tuesday she reads \\(\\frac{1}{3}\\) of the pages that are still unread. How many pages does Asha read on Tuesday?",
    "options": [
      {
        "text": "\\(20\\) pages",
        "correct": false,
        "feedback": "Chose \\(20\\) pages. Counted what is still unread once Tuesday is over, \\(30\\) - \\(10 = 20\\). The question asks what she read on Tuesday, which is \\(30 ÷ 3 = 10\\) pages.",
        "misconceptionId": "G4-COUNT:r8-A"
      },
      {
        "text": "\\(12\\) pages",
        "correct": false,
        "feedback": "Chose \\(12\\) pages. Divided the whole \\(36\\) pages by \\(3\\) instead of the \\(30\\) that were still unread, \\(36 ÷ 3 = 12\\). Tuesday works on the \\(30\\) left, so \\(30 ÷ 3 = 10\\) pages.",
        "misconceptionId": "G4-WRONGOP:r8-B"
      },
      {
        "text": "\\(10\\) pages",
        "correct": true,
        "feedback": "Correct. Monday is \\(36 ÷ 6 = 6\\) pages, which leaves \\(30\\) unread, and Tuesday is \\(30 ÷ 3 = 10\\) pages."
      },
      {
        "text": "\\(33\\) pages",
        "correct": false,
        "feedback": "Chose \\(33\\) pages. Took \\(3\\) pages off the whole book instead of splitting the \\(30\\) unread pages three ways, \\(36\\) - \\(3 = 33\\). That sharing gives \\(30 ÷ 3 = 10\\) pages.",
        "misconceptionId": "G4-FRACQTY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a fraction of the ladoos left in a bag.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r8-A",
        "description": "Chose \\(20\\) pages",
        "rootCause": "Counting Off-By-One — Counted what is still unread once Tuesday is over, \\(30\\) - \\(10 = 20\\).",
        "remediation": "The question asks what she read on Tuesday, which is \\(30 ÷ 3 = 10\\) pages."
      },
      {
        "misconceptionId": "G4-WRONGOP:r8-B",
        "description": "Chose \\(12\\) pages",
        "rootCause": "Wrong Operation Substituted — Divided the whole \\(36\\) pages by \\(3\\) instead of the \\(30\\) that were still unread, \\(36 ÷ 3 = 12\\).",
        "remediation": "Tuesday works on the \\(30\\) left, so \\(30 ÷ 3 = 10\\) pages."
      },
      {
        "misconceptionId": "G4-FRACQTY:r8-D",
        "description": "Chose \\(33\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took \\(3\\) pages off the whole book instead of splitting the \\(30\\) unread pages three ways, \\(36\\) - \\(3 = 33\\).",
        "remediation": "That sharing gives \\(30 ÷ 3 = 10\\) pages."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "A roti is cut into \\(10\\) equal pieces and put on two plates: \\(6\\) pieces on the big plate and \\(4\\) pieces on the small plate. Arjun eats \\(3\\) pieces from the big plate and \\(1\\) piece from the small plate. What fraction of the roti is left?",
    "options": [
      {
        "text": "\\(\\frac{3}{10}\\) of the roti",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\) of the roti. Counted what is left on the big plate alone, \\(6\\) - \\(3 = 3\\) pieces, and left the small plate out of the answer. Both plates hold part of the roti: \\(10\\) - \\(4 = 6\\) pieces are left, or \\(\\frac{6}{10}\\) of the roti.",
        "misconceptionId": "G4-COUNT:r9-A"
      },
      {
        "text": "\\(\\frac{6}{10}\\) of the roti",
        "correct": true,
        "feedback": "Correct. \\(3 + 1 = 4\\) pieces have been eaten and \\(10\\) - \\(4 = 6\\) pieces are left, so \\(\\frac{6}{10}\\) of the roti is left."
      },
      {
        "text": "\\(\\frac{4}{10}\\) of the roti",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{10}\\) of the roti. Added the \\(3\\) pieces and the \\(1\\) piece Arjun ate and named the eaten fraction rather than the fraction left. \\(10\\) - \\(4 = 6\\) pieces are left, so it is \\(\\frac{6}{10}\\) of the roti.",
        "misconceptionId": "G4-WRONGQ:r9-C"
      },
      {
        "text": "\\(\\frac{8}{10}\\) of the roti",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{10}\\) of the roti. Read each helping as a single piece, taking \\(1\\) piece from each plate to make \\(2\\) eaten, and gave \\(10\\) - \\(2 = 8\\) as the pieces left. Arjun ate \\(3 + 1 = 4\\) pieces, so \\(\\frac{6}{10}\\) of the roti is left.",
        "misconceptionId": "G4-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the plain sections of a part-filled rangoli.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r9-A",
        "description": "Chose \\(\\frac{3}{10}\\) of the roti",
        "rootCause": "Counting Off-By-One — Counted what is left on the big plate alone, \\(6\\) - \\(3 = 3\\) pieces, and left the small plate out of the answer.",
        "remediation": "Both plates hold part of the roti: \\(10\\) - \\(4 = 6\\) pieces are left, or \\(\\frac{6}{10}\\) of the roti."
      },
      {
        "misconceptionId": "G4-WRONGQ:r9-C",
        "description": "Chose \\(\\frac{4}{10}\\) of the roti",
        "rootCause": "Wrong Value Reported — Added the \\(3\\) pieces and the \\(1\\) piece Arjun ate and named the eaten fraction rather than the fraction left.",
        "remediation": "\\(10\\) - \\(4 = 6\\) pieces are left, so it is \\(\\frac{6}{10}\\) of the roti."
      },
      {
        "misconceptionId": "G4-OTHER:r9-D",
        "description": "Chose \\(\\frac{8}{10}\\) of the roti",
        "rootCause": "Not Yet Grouped (Grade 4) — Read each helping as a single piece, taking \\(1\\) piece from each plate to make \\(2\\) eaten, and gave \\(10\\) - \\(2 = 8\\) as the pieces left.",
        "remediation": "Arjun ate \\(3 + 1 = 4\\) pieces, so \\(\\frac{6}{10}\\) of the roti is left."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "Two cakes sit on the table, a big one and a small one, and each is cut into \\(6\\) equal pieces. Tara takes \\(4\\) pieces from the big cake; Ravi takes \\(4\\) pieces from the small one. Which statement is true?",
    "options": [
      {
        "text": "Ravi took more, because \\(6\\) pieces of a small cake are bigger shares than \\(6\\) pieces of a big cake",
        "correct": false,
        "feedback": "Chose Ravi. Turned the two sizes around, treating the smaller cake as the one with bigger pieces, but a smaller cake cut into \\(6\\) gives smaller pieces, so Ravi's \\(\\frac{4}{6}\\) is less cake than Tara's.",
        "misconceptionId": "G4-UNEQUAL:r10-A"
      },
      {
        "text": "Tara took \\(\\frac{4}{6}\\) and Ravi took \\(\\frac{2}{6}\\), because pieces of the small cake count for half as much",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\) and \\(\\frac{2}{6}\\). Halved Ravi's top number to make up for his smaller cake, because \\(4 ÷ 2 = 2\\), but his fraction counts pieces out of \\(6\\), so his share is \\(\\frac{4}{6}\\) of his own cake.",
        "misconceptionId": "G4-UNEQUAL:r10-B"
      },
      {
        "text": "Each took \\(\\frac{4}{6}\\) of their own cake, and Tara took more cake because her cake is larger",
        "correct": true,
        "feedback": "Correct. Each cake was cut into \\(6\\) equal pieces and \\(4\\) pieces were taken, so each share is \\(\\frac{4}{6}\\) of its own cake, and \\(\\frac{4}{6}\\) of a bigger cake is more cake."
      },
      {
        "text": "Each took \\(\\frac{4}{6}\\), so the two of them took the same amount of cake",
        "correct": false,
        "feedback": "Chose that the two of them took the same amount. Matched the two equal fractions and asked nothing about the size of each cake, but equal fractions of different wholes are different amounts of cake.",
        "misconceptionId": "G4-UNEQUAL:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for \\(3\\) slices from two pizzas of different sizes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNEQUAL:r10-A",
        "description": "Chose Ravi took more, because \\(6\\) pieces of a small cake are bigger shares than \\(6\\) pieces of a big cake",
        "rootCause": "Parts Not Checked for Equal Size — Turned the two sizes around, treating the smaller cake as the one with bigger pieces, but a smaller cake cut into \\(6\\) gives smaller pieces, so Ravi's \\(\\frac{4}{6}\\) is less cake than Tara's.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G4-UNEQUAL:r10-B",
        "description": "Chose Tara took \\(\\frac{4}{6}\\) and Ravi took \\(\\frac{2}{6}\\), because pieces of the small cake count for half as much",
        "rootCause": "Parts Not Checked for Equal Size — Halved Ravi's top number to make up for his smaller cake, because \\(4 ÷ 2 = 2\\), but his fraction counts pieces out of \\(6\\), so his share is \\(\\frac{4}{6}\\) of his own cake.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G4-UNEQUAL:r10-D",
        "description": "Chose Each took \\(\\frac{4}{6}\\), so the two of them took the same amount of cake",
        "rootCause": "Parts Not Checked for Equal Size — Matched the two equal fractions and asked nothing about the size of each cake, but equal fractions of different wholes are different amounts of cake.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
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
  title: "Fractions — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 40-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every fractions cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 40 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 2400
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
