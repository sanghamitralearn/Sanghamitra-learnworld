// Fractions — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch05-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch5FractionsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-5-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 2;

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
    "question": "The circle shown is a rangoli. Meera fills some of its sections with powder, and those sections are shaded. The rest of the rangoli is unshaded. What fraction of the rangoli is NOT shaded?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"200\" height=\"200\" role=\"img\" aria-label=\"A circle; it is divided into equal parts, with some of the parts shaded teal, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; it is divided into equal parts, with some of the parts shaded teal, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"200\" height=\"200\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-pie\" data-fig=\"-\">\n<path class=\"part t1\" d=\"M 100.00 100.00 L 100.00 20.00 A 80 80 0 0 1 147.02 35.28 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 147.02 35.28 A 80 80 0 0 1 176.08 75.28 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 176.08 75.28 A 80 80 0 0 1 176.08 124.72 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 176.08 124.72 A 80 80 0 0 1 147.02 164.72 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 147.02 164.72 A 80 80 0 0 1 100.00 180.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 100.00 180.00 A 80 80 0 0 1 52.98 164.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 52.98 164.72 A 80 80 0 0 1 23.92 124.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 23.92 124.72 A 80 80 0 0 1 23.92 75.28 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 23.92 75.28 A 80 80 0 0 1 52.98 35.28 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 52.98 35.28 A 80 80 0 0 1 100.00 20.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 100.00 20.00 A 80 80 0 0 1 147.02 35.28 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 147.02 35.28 A 80 80 0 0 1 176.08 75.28 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 176.08 75.28 A 80 80 0 0 1 176.08 124.72 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 176.08 124.72 A 80 80 0 0 1 147.02 164.72 Z\" fill=\"url(#h1)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{4}{6}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\) of the rangoli. Wrote the \\(4\\) shaded sections over the \\(6\\) unshaded sections, using the unshaded sections as the total. The unshaded sections belong on top and the whole rangoli underneath: \\(\\frac{6}{10}\\) of the rangoli.",
        "misconceptionId": "G4-FRACWHOLE:w1-A"
      },
      {
        "text": "\\(\\frac{4}{10}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{10}\\) of the rangoli. Counted the \\(4\\) shaded sections, naming the shaded fraction when the question asks for the fraction that is not shaded. \\(10\\) - \\(4 = 6\\) sections are unshaded, so it is \\(\\frac{6}{10}\\) of the rangoli.",
        "misconceptionId": "G4-WRONGQ:w1-B"
      },
      {
        "text": "\\(\\frac{6}{10}\\) of the rangoli",
        "correct": true,
        "feedback": "Correct. The rangoli has \\(10\\) equal sections and \\(4\\) are shaded, so \\(10\\) - \\(4 = 6\\) sections are not shaded, and \\(\\frac{6}{10}\\) of the rangoli is not shaded."
      },
      {
        "text": "\\(\\frac{7}{10}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\) of the rangoli. Counted on from the 4th section round to the 10th and reached \\(7\\), taking the 4th section, which is shaded, as an unshaded one. Start at the 5th section: \\(6\\) are unshaded, or \\(\\frac{6}{10}\\) of the rangoli.",
        "misconceptionId": "G4-COUNT:w1-D"
      }
    ],
    "retryHint": "Work out how many sections are not shaded, then write that count over the number of equal sections in the whole rangoli.",
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACWHOLE:w1-A",
        "description": "Chose \\(\\frac{4}{6}\\) of the rangoli",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(4\\) shaded sections over the \\(6\\) unshaded sections, using the unshaded sections as the total.",
        "remediation": "The unshaded sections belong on top and the whole rangoli underneath: \\(\\frac{6}{10}\\) of the rangoli."
      },
      {
        "misconceptionId": "G4-WRONGQ:w1-B",
        "description": "Chose \\(\\frac{4}{10}\\) of the rangoli",
        "rootCause": "Wrong Value Reported — Counted the \\(4\\) shaded sections, naming the shaded fraction when the question asks for the fraction that is not shaded.",
        "remediation": "\\(10\\) - \\(4 = 6\\) sections are unshaded, so it is \\(\\frac{6}{10}\\) of the rangoli."
      },
      {
        "misconceptionId": "G4-COUNT:w1-D",
        "description": "Chose \\(\\frac{7}{10}\\) of the rangoli",
        "rootCause": "Counting Off-By-One — Counted on from the 4th section round to the 10th and reached \\(7\\), taking the 4th section, which is shaded, as an unshaded one.",
        "remediation": "Start at the 5th section: \\(6\\) are unshaded, or \\(\\frac{6}{10}\\) of the rangoli."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Four children shade part of the same floor plan. Three of them shade the same amount of the floor. Whose shading is different from the other three?",
    "options": [
      {
        "text": "Dev, who shades \\(\\frac{5}{8}\\) of the floor",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{4}\\) with both numbers multiplied by \\(2\\) is \\(\\frac{2}{8}\\), and with both multiplied by \\(3\\) is \\(\\frac{3}{12}\\), so Nina, Ravi and Sana shade one amount; \\(\\frac{5}{8}\\) is more than \\(\\frac{2}{8}\\) by three eighths, so Dev is the odd one."
      },
      {
        "text": "Ravi, who shades \\(\\frac{2}{8}\\) of the floor",
        "correct": false,
        "feedback": "Chose Ravi. Halved the \\(2\\) above the line in \\(\\frac{2}{8}\\) but left the \\(8\\) below it, which gives \\(\\frac{1}{8}\\) and makes Ravi's share look unlike Nina's. Halving both numbers gives \\(\\frac{1}{4}\\), so Ravi matches Nina.",
        "misconceptionId": "G4-EQUIV:w2-B"
      },
      {
        "text": "Sana, who shades \\(\\frac{3}{12}\\) of the floor",
        "correct": false,
        "feedback": "Chose Sana. Compared the bottom numbers only and singled out \\(12\\) for being the largest of them. A larger bottom number can still name the same amount: \\(1 × 3 = 3\\) and \\(4 × 3 = 12\\).",
        "misconceptionId": "G4-COMPAREFRAC:w2-C"
      },
      {
        "text": "Nina, who shades \\(\\frac{1}{4}\\) of the floor",
        "correct": false,
        "feedback": "Chose Nina. Added \\(1\\) above the line and \\(1\\) below it to Nina's \\(\\frac{1}{4}\\) to reach \\(\\frac{2}{5}\\), then ruled Nina out because nobody else shaded \\(\\frac{2}{5}\\). Equal shadings come from multiplying both numbers, not adding to them: \\(1 × 2 = 2\\) over \\(4 × 2 = 8\\) is Ravi's \\(\\frac{2}{8}\\).",
        "misconceptionId": "G4-EQUIV:w2-D"
      }
    ],
    "retryHint": "Take the shading with the smallest numbers and try to reach each of the others by multiplying its top and its bottom by the same number.",
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:w2-B",
        "description": "Chose Ravi, who shades \\(\\frac{2}{8}\\) of the floor",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Halved the \\(2\\) above the line in \\(\\frac{2}{8}\\) but left the \\(8\\) below it, which gives \\(\\frac{1}{8}\\) and makes Ravi's share look unlike Nina's.",
        "remediation": "Halving both numbers gives \\(\\frac{1}{4}\\), so Ravi matches Nina."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:w2-C",
        "description": "Chose Sana, who shades \\(\\frac{3}{12}\\) of the floor",
        "rootCause": "Fractions Compared by One Number Only — Compared the bottom numbers only and singled out \\(12\\) for being the largest of them.",
        "remediation": "A larger bottom number can still name the same amount: \\(1 × 3 = 3\\) and \\(4 × 3 = 12\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:w2-D",
        "description": "Chose Nina, who shades \\(\\frac{1}{4}\\) of the floor",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(1\\) above the line and \\(1\\) below it to Nina's \\(\\frac{1}{4}\\) to reach \\(\\frac{2}{5}\\), then ruled Nina out because nobody else shaded \\(\\frac{2}{5}\\).",
        "remediation": "Equal shadings come from multiplying both numbers, not adding to them: \\(1 × 2 = 2\\) over \\(4 × 2 = 8\\) is Ravi's \\(\\frac{2}{8}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "The number line shown is a ribbon with \\(0\\) marked at one end and \\(1\\) marked at the other, and equal marks are drawn between the ends. A bead sits on the mark labelled B. What fraction of the ribbon is the bead at?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 1 with equally spaced marks; point B is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 1 with equally spaced marks; point B is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"136.00\" y1=\"57\" x2=\"136.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.00\" y1=\"57\" x2=\"232.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"328.00\" y1=\"57\" x2=\"328.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"424.00\" y1=\"57\" x2=\"424.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<circle class=\"point\" cx=\"328.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"328.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{6}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\) of the ribbon. Counted all \\(6\\) lines on the ribbon, the four marks and the two ends together, as the number of equal parts. Those \\(6\\) lines make \\(5\\) equal steps.",
        "misconceptionId": "G4-FRACLINE:w3-A"
      },
      {
        "text": "\\(\\frac{2}{5}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\) of the ribbon. Counted the \\(0\\) end as the first mark, so the mark counted as the third stands only \\(2\\) steps from \\(0\\). The third of the four drawn marks stands \\(3\\) steps along.",
        "misconceptionId": "G4-FRACLINE:w3-B"
      },
      {
        "text": "\\(\\frac{3}{4}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\) of the ribbon. Used the four drawn marks as the number of equal parts, but four marks between the ends cut the ribbon into \\(5\\) equal steps.",
        "misconceptionId": "G4-FRACLINE:w3-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\) of the ribbon",
        "correct": true,
        "feedback": "Correct. Four marks between the ends make \\(5\\) equal steps, and the third mark stands \\(3\\) steps from \\(0\\), so the bead is at \\(\\frac{3}{5}\\) of the ribbon."
      }
    ],
    "retryHint": "Count the equal steps the marks cut the ribbon into, not the marks themselves, then count how many of those steps the bead stands from the \\(0\\) end.",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:w3-A",
        "description": "Chose \\(\\frac{3}{6}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Counted all \\(6\\) lines on the ribbon, the four marks and the two ends together, as the number of equal parts.",
        "remediation": "Those \\(6\\) lines make \\(5\\) equal steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:w3-B",
        "description": "Chose \\(\\frac{2}{5}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(0\\) end as the first mark, so the mark counted as the third stands only \\(2\\) steps from \\(0\\).",
        "remediation": "The third of the four drawn marks stands \\(3\\) steps along."
      },
      {
        "misconceptionId": "G4-FRACLINE:w3-C",
        "description": "Chose \\(\\frac{3}{4}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Used the four drawn marks as the number of equal parts, but four marks between the ends cut the ribbon into \\(5\\) equal steps.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A jar holds \\(12\\) marbles. \\(\\frac{2}{3}\\) of them are blue. How many blue marbles are in the jar?",
    "options": [
      {
        "text": "\\(4\\) marbles",
        "correct": false,
        "feedback": "Chose \\(4\\) marbles. Gave one of the three equal groups when \\(\\frac{2}{3}\\) asks for two of them, \\(12 ÷ 3 = 4\\). Two groups are \\(4 + 4 = 8\\) marbles.",
        "misconceptionId": "G4-FRACQTY:w4-A"
      },
      {
        "text": "\\(8\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(12 ÷ 3 = 4\\) marbles in one group, and \\(\\frac{2}{3}\\) is two of those groups, \\(4 + 4 = 8\\) marbles."
      },
      {
        "text": "\\(6\\) marbles",
        "correct": false,
        "feedback": "Chose \\(6\\) marbles. Shared the marbles by the \\(2\\) on top instead of the \\(3\\) underneath, \\(12 ÷ 2 = 6\\). The bottom number builds the groups, so \\(12 ÷ 3 = 4\\) and two groups are \\(8\\).",
        "misconceptionId": "G4-FRACQTY:w4-C"
      },
      {
        "text": "\\(9\\) marbles",
        "correct": false,
        "feedback": "Chose \\(9\\) marbles. Took \\(3\\) marbles off the \\(12\\) instead of building \\(3\\) equal groups, \\(12\\) - \\(3 = 9\\). Each group holds \\(4\\), and two groups hold \\(8\\) blue marbles.",
        "misconceptionId": "G4-FRACQTY:w4-D"
      }
    ],
    "retryHint": "The bottom number tells you how many equal groups to make. The top number tells you how many of those groups to count.",
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:w4-A",
        "description": "Chose \\(4\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Gave one of the three equal groups when \\(\\frac{2}{3}\\) asks for two of them, \\(12 ÷ 3 = 4\\).",
        "remediation": "Two groups are \\(4 + 4 = 8\\) marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:w4-C",
        "description": "Chose \\(6\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Shared the marbles by the \\(2\\) on top instead of the \\(3\\) underneath, \\(12 ÷ 2 = 6\\).",
        "remediation": "The bottom number builds the groups, so \\(12 ÷ 3 = 4\\) and two groups are \\(8\\)."
      },
      {
        "misconceptionId": "G4-FRACQTY:w4-D",
        "description": "Chose \\(9\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took \\(3\\) marbles off the \\(12\\) instead of building \\(3\\) equal groups, \\(12\\) - \\(3 = 9\\).",
        "remediation": "Each group holds \\(4\\), and two groups hold \\(8\\) blue marbles."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "A watermelon is cut into \\(12\\) equal slices. The guests eat \\(\\frac{7}{12}\\) of the watermelon and the children eat \\(\\frac{2}{12}\\) of it. What fraction of the watermelon is left?",
    "options": [
      {
        "text": "\\(\\frac{9}{12}\\) of the watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\) of the watermelon. Added the two shares \\((7 + 2 = 9)\\) and stopped, giving the part that was eaten instead of the part left; take that total from the whole watermelon: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "misconceptionId": "G4-WRONGOP:w5-A"
      },
      {
        "text": "\\(\\frac{10}{12}\\) of the watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{12}\\) of the watermelon. Took only the children's share away from the whole watermelon (\\(12\\) - \\(2 = 10\\)) and left out the \\(\\frac{7}{12}\\) the guests ate: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "misconceptionId": "G4-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(\\frac{5}{12}\\) of the watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\) of the watermelon. Subtracted the children's share from the guests' share (\\(7\\) - \\(2 = 5\\)) and stopped, never taking anything away from the whole watermelon: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "misconceptionId": "G4-OTHER:w5-C"
      },
      {
        "text": "\\(\\frac{3}{12}\\) of the watermelon",
        "correct": true,
        "feedback": "Correct. The two shares make \\(\\frac{7}{12} + \\frac{2}{12} = \\frac{9}{12}\\), and the whole watermelon is \\(\\frac{12}{12}\\), so \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\) of the watermelon is left."
      }
    ],
    "retryHint": "Find how much of the watermelon has been eaten in all first, then count that total up to twelve twelfths.",
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w5-A",
        "description": "Chose \\(\\frac{9}{12}\\) of the watermelon",
        "rootCause": "Wrong Operation Substituted — Added the two shares \\((7 + 2 = 9)\\) and stopped, giving the part that was eaten instead of the part left; take that total from the whole watermelon: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w5-B",
        "description": "Chose \\(\\frac{10}{12}\\) of the watermelon",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the children's share away from the whole watermelon (\\(12\\) - \\(2 = 10\\)) and left out the \\(\\frac{7}{12}\\) the guests ate: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:w5-C",
        "description": "Chose \\(\\frac{5}{12}\\) of the watermelon",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the children's share from the guests' share (\\(7\\) - \\(2 = 5\\)) and stopped, never taking anything away from the whole watermelon: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "The number line shown measures water in bottles, from \\(0\\) to \\(2\\) bottles, and each bottle is marked in \\(8\\) equal steps. The water in the tank stands at the mark labelled T. Written as an improper fraction, how many bottles of water is that?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 2 with each whole number split into 8 equal steps; point T is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 2 with each whole number split into 8 equal steps; point T is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"70.00\" y1=\"57\" x2=\"70.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"100.00\" y1=\"57\" x2=\"100.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"130.00\" y1=\"57\" x2=\"130.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"160.00\" y1=\"57\" x2=\"160.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"190.00\" y1=\"57\" x2=\"190.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"220.00\" y1=\"57\" x2=\"220.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"250.00\" y1=\"57\" x2=\"250.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"280.00\" y1=\"53\" x2=\"280.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"310.00\" y1=\"57\" x2=\"310.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"340.00\" y1=\"57\" x2=\"340.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"370.00\" y1=\"57\" x2=\"370.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"400.00\" y1=\"57\" x2=\"400.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"430.00\" y1=\"57\" x2=\"430.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"460.00\" y1=\"57\" x2=\"460.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"490.00\" y1=\"57\" x2=\"490.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"280.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">2</text>\n<circle class=\"point\" cx=\"370.00\" cy=\"62\" r=\"7\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"370.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">T</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{4}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{8}\\). Read T as \\(1\\) whole bottle and \\(3\\) eighths, then added the whole number \\(1\\) to the numerator \\(3\\) instead of multiplying, so the \\(8\\) parts inside the full bottle were never counted. One full bottle is \\(8\\) eighths, and \\(8 + 3 = 11\\), giving \\(\\frac{11}{8}\\).",
        "misconceptionId": "G4-MIXED:w6-A"
      },
      {
        "text": "\\(\\frac{19}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{19}{8}\\). Counted the \\(8\\) parts of the full bottle twice, adding \\(8 + 8 + 3 = 19\\), although only one bottle is full. A single full bottle gives \\(8\\) eighths, so \\(8 + 3 = 11\\) and the answer is \\(\\frac{11}{8}\\).",
        "misconceptionId": "G4-MIXED:w6-B"
      },
      {
        "text": "\\(\\frac{11}{8}\\)",
        "correct": true,
        "feedback": "Correct. T is \\(1\\) whole bottle and \\(3\\) more steps, and \\(1\\) full bottle is \\(8\\) eighths, so \\(8 + 3 = 11\\) eighths: \\(1\\frac{3}{8} = \\frac{11}{8}\\)."
      },
      {
        "text": "\\(\\frac{12}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{8}\\). Totalled the whole number, the numerator and the denominator together, \\(1 + 3 + 8 = 12\\), as if all three counted eighths. Only the whole bottle turns into eighths, so the answer is \\(\\frac{11}{8}\\).",
        "misconceptionId": "G4-COUNT:w6-D"
      }
    ],
    "retryHint": "Work out how many eighths are in \\(1\\) whole bottle, add the \\(3\\) extra eighths to them, and keep \\(8\\) as the denominator.",
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:w6-A",
        "description": "Chose \\(\\frac{4}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Read T as \\(1\\) whole bottle and \\(3\\) eighths, then added the whole number \\(1\\) to the numerator \\(3\\) instead of multiplying, so the \\(8\\) parts inside the full bottle were never counted.",
        "remediation": "One full bottle is \\(8\\) eighths, and \\(8 + 3 = 11\\), giving \\(\\frac{11}{8}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:w6-B",
        "description": "Chose \\(\\frac{19}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Counted the \\(8\\) parts of the full bottle twice, adding \\(8 + 8 + 3 = 19\\), although only one bottle is full.",
        "remediation": "A single full bottle gives \\(8\\) eighths, so \\(8 + 3 = 11\\) and the answer is \\(\\frac{11}{8}\\)."
      },
      {
        "misconceptionId": "G4-COUNT:w6-D",
        "description": "Chose \\(\\frac{12}{8}\\)",
        "rootCause": "Counting Off-By-One — Totalled the whole number, the numerator and the denominator together, \\(1 + 3 + 8 = 12\\), as if all three counted eighths.",
        "remediation": "Only the whole bottle turns into eighths, so the answer is \\(\\frac{11}{8}\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A measuring jug has \\(0\\) at the bottom and \\(1\\) at the top. Three lines are drawn on it: line T at \\(\\frac{5}{6}\\) of the jug, line U at \\(\\frac{3}{10}\\) of the jug and line \\(V\\) at \\(\\frac{1}{2}\\) of the jug. Reading from the bottom of the jug upwards, in what order do the three lines come?",
    "options": [
      {
        "text": "U, then \\(V\\), then T",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{10}\\) is below \\(\\frac{5}{10}\\), which is a half, and \\(\\frac{5}{6}\\) is above \\(\\frac{3}{6}\\), which is a half, so from the bottom upwards the lines come U, \\(V\\), T."
      },
      {
        "text": "\\(V\\), then U, then T",
        "correct": false,
        "feedback": "Chose \\(V\\), then U, then T. Ordered the lines by their top numbers alone, \\(1\\), then \\(3\\), then \\(5\\), so \\(V\\) came lowest. A top number alone does not fix the size: \\(\\frac{3}{10}\\) is below a half and \\(\\frac{1}{2}\\) is a half.",
        "misconceptionId": "G4-COMPAREFRAC:w7-B"
      },
      {
        "text": "\\(V\\), then T, then U",
        "correct": false,
        "feedback": "Chose \\(V\\), then T, then U. Ordered the lines by their bottom numbers, \\(2\\), then \\(6\\), then \\(10\\), treating a bigger bottom number as a bigger fraction. A bigger bottom number means smaller pieces, so U is the lowest line.",
        "misconceptionId": "G4-COMPAREFRAC:w7-C"
      },
      {
        "text": "T, then \\(V\\), then U",
        "correct": false,
        "feedback": "Chose T, then \\(V\\), then U. Read the jug from the top downwards, listing the highest line first. Reading from the bottom upwards gives U, \\(V\\), T.",
        "misconceptionId": "G4-FRACLINE:w7-D"
      }
    ],
    "retryHint": "Compare each fraction with a half first, then place the lines below a half before the lines above it.",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPAREFRAC:w7-B",
        "description": "Chose \\(V\\), then U, then T",
        "rootCause": "Fractions Compared by One Number Only — Ordered the lines by their top numbers alone, \\(1\\), then \\(3\\), then \\(5\\), so \\(V\\) came lowest.",
        "remediation": "A top number alone does not fix the size: \\(\\frac{3}{10}\\) is below a half and \\(\\frac{1}{2}\\) is a half."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:w7-C",
        "description": "Chose \\(V\\), then T, then U",
        "rootCause": "Fractions Compared by One Number Only — Ordered the lines by their bottom numbers, \\(2\\), then \\(6\\), then \\(10\\), treating a bigger bottom number as a bigger fraction.",
        "remediation": "A bigger bottom number means smaller pieces, so U is the lowest line."
      },
      {
        "misconceptionId": "G4-FRACLINE:w7-D",
        "description": "Chose T, then \\(V\\), then U",
        "rootCause": "Number Line Steps Miscounted — Read the jug from the top downwards, listing the highest line first.",
        "remediation": "Reading from the bottom upwards gives U, \\(V\\), T."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A bunch holds a dozen bananas. \\(\\frac{3}{4}\\) of the bananas in the bunch are ripe. How many ripe bananas are in the bunch?",
    "options": [
      {
        "text": "\\(7\\) bananas",
        "correct": false,
        "feedback": "Chose \\(7\\) bananas. Added the two numbers of \\(\\frac{3}{4}\\) together, \\(3 + 4 = 7\\), and gave that total as the count of ripe bananas without using the dozen at all. The \\(4\\) builds \\(4\\) groups of \\(3\\) bananas, and \\(\\frac{3}{4}\\) is three of those groups, \\(9\\) bananas.",
        "misconceptionId": "G4-INCOMPLETE:w8-A"
      },
      {
        "text": "\\(9\\) bananas",
        "correct": true,
        "feedback": "Correct. A dozen is \\(12\\) bananas, \\(12 ÷ 4 = 3\\) bananas in each group, and \\(\\frac{3}{4}\\) is three groups, \\(3 + 3 + 3 = 9\\) bananas."
      },
      {
        "text": "\\(8\\) bananas",
        "correct": false,
        "feedback": "Chose \\(8\\) bananas. Took the \\(4\\) off the \\(12\\) bananas in a dozen rather than making \\(4\\) equal groups of \\(3\\), \\(12\\) - \\(4 = 8\\). Three of those groups are \\(9\\) ripe bananas.",
        "misconceptionId": "G4-FRACQTY:w8-C"
      },
      {
        "text": "\\(6\\) bananas",
        "correct": false,
        "feedback": "Chose \\(6\\) bananas. Cut the dozen in two because a fraction can look like a half, \\(12 ÷ 2 = 6\\). A dozen in \\(4\\) groups is \\(3\\), and three of those groups are \\(9\\) ripe bananas.",
        "misconceptionId": "G4-FRACQTY:w8-D"
      }
    ],
    "retryHint": "Write down how many bananas are in a dozen before you start, then make four equal groups.",
    "backward": "The dozen, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w8-A",
        "description": "Chose \\(7\\) bananas",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the two numbers of \\(\\frac{3}{4}\\) together, \\(3 + 4 = 7\\), and gave that total as the count of ripe bananas without using the dozen at all.",
        "remediation": "The \\(4\\) builds \\(4\\) groups of \\(3\\) bananas, and \\(\\frac{3}{4}\\) is three of those groups, \\(9\\) bananas."
      },
      {
        "misconceptionId": "G4-FRACQTY:w8-C",
        "description": "Chose \\(8\\) bananas",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took the \\(4\\) off the \\(12\\) bananas in a dozen rather than making \\(4\\) equal groups of \\(3\\), \\(12\\) - \\(4 = 8\\).",
        "remediation": "Three of those groups are \\(9\\) ripe bananas."
      },
      {
        "misconceptionId": "G4-FRACQTY:w8-D",
        "description": "Chose \\(6\\) bananas",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Cut the dozen in two because a fraction can look like a half, \\(12 ÷ 2 = 6\\).",
        "remediation": "A dozen in \\(4\\) groups is \\(3\\), and three of those groups are \\(9\\) ripe bananas."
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
    "question": "A rangoli is divided into \\(3\\) sections. The middle section covers as much of the rangoli as the other two sections put together. Deepa says the middle section is \\(\\frac{1}{3}\\) of the rangoli. Is Deepa right, and why?",
    "options": [
      {
        "text": "No. The sections are not the same size, so no section of this rangoli can be given a fraction name.",
        "correct": false,
        "feedback": "Chose \"no section can be given a fraction name\". Ruled every fraction out because the sections differ in size; the middle section still covers half of the rangoli, and a half can be named. It is \\(\\frac{1}{2}\\).",
        "misconceptionId": "G4-UNEQUAL:d1-A"
      },
      {
        "text": "No. The middle section is \\(\\frac{2}{3}\\) of the rangoli, because it covers as much as the other two sections.",
        "correct": false,
        "feedback": "Chose \"the middle section is \\(\\frac{2}{3}\\)\". Counted the two outer sections as \\(2\\) of the \\(3\\) sections and handed that total to the middle section as its size. Those two sections together are half the rangoli, so the middle one is \\(\\frac{1}{2}\\).",
        "misconceptionId": "G4-UNEQUAL:d1-B"
      },
      {
        "text": "No. The three sections are not the same size: the middle section covers half the rangoli, so it is \\(\\frac{1}{2}\\) of it.",
        "correct": true,
        "feedback": "Correct. The two outer sections together match the middle one, so the rangoli is two equal halves and the middle section is \\(\\frac{1}{2}\\) of it."
      },
      {
        "text": "Yes. The rangoli has \\(3\\) sections, so each section is \\(\\frac{1}{3}\\) of the rangoli.",
        "correct": false,
        "feedback": "Chose \"each section is \\(\\frac{1}{3}\\)\". Counted the \\(3\\) sections and named each one a third without checking their sizes. Thirds are the same size, and here the middle section is as big as the other two together, so it is \\(\\frac{1}{2}\\).",
        "misconceptionId": "G4-UNEQUAL:d1-D"
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNEQUAL:d1-A",
        "description": "Chose No. The sections are not the same size, so no section of this rangoli can be given a fraction name.",
        "rootCause": "Parts Not Checked for Equal Size — Ruled every fraction out because the sections differ in size; the middle section still covers half of the rangoli, and a half can be named.",
        "remediation": "It is \\(\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G4-UNEQUAL:d1-B",
        "description": "Chose No. The middle section is \\(\\frac{2}{3}\\) of the rangoli, because it covers as much as the other two sections.",
        "rootCause": "Parts Not Checked for Equal Size — Counted the two outer sections as \\(2\\) of the \\(3\\) sections and handed that total to the middle section as its size.",
        "remediation": "Those two sections together are half the rangoli, so the middle one is \\(\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G4-UNEQUAL:d1-D",
        "description": "Chose Yes. The rangoli has \\(3\\) sections, so each section is \\(\\frac{1}{3}\\) of the rangoli.",
        "rootCause": "Parts Not Checked for Equal Size — Counted the \\(3\\) sections and named each one a third without checking their sizes.",
        "remediation": "Thirds are the same size, and here the middle section is as big as the other two together, so it is \\(\\frac{1}{2}\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "In the first pattern the hall floor is laid in \\(4\\) equal bands, and \\(\\frac{3}{4}\\) of the floor is grey. In the second pattern the grey part is \\(6\\) bands, all of one size. How many equal bands is the whole floor laid in for the second pattern?",
    "options": [
      {
        "text": "\\(2\\) equal bands",
        "correct": false,
        "feedback": "Chose \\(2\\) equal bands. Divided \\(6\\) by \\(3\\) to find the multiplier \\(2\\) and then wrote the multiplier down as the answer. The multiplier still has work to do on the bottom number: \\(4 × 2 = 8\\) equal bands.",
        "misconceptionId": "G4-EQUIV:d2-A"
      },
      {
        "text": "\\(8\\) equal bands",
        "correct": true,
        "feedback": "Correct. \\(6 ÷ 3 = 2\\), so both numbers of \\(\\frac{3}{4}\\) were multiplied by \\(2\\), and \\(4 × 2 = 8\\) equal bands."
      },
      {
        "text": "\\(10\\) equal bands",
        "correct": false,
        "feedback": "Chose \\(10\\) equal bands. Added the \\(4\\) bands of the first pattern to the \\(6\\) grey bands of the second and read the total as the answer. Bands from two different patterns are not added together; \\(4 × 2 = 8\\) equal bands.",
        "misconceptionId": "G4-EQUIV:d2-C"
      },
      {
        "text": "\\(12\\) equal bands",
        "correct": false,
        "feedback": "Chose \\(12\\) equal bands. Multiplied the two numbers of \\(\\frac{3}{4}\\) together, because \\(3 × 4 = 12\\), and used that product as the number of bands. The multiplier comes from \\(6 ÷ 3 = 2\\), so the floor has \\(4 × 2 = 8\\) equal bands.",
        "misconceptionId": "G4-EQUIV:d2-D"
      }
    ],
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d2-A",
        "description": "Chose \\(2\\) equal bands",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided \\(6\\) by \\(3\\) to find the multiplier \\(2\\) and then wrote the multiplier down as the answer.",
        "remediation": "The multiplier still has work to do on the bottom number: \\(4 × 2 = 8\\) equal bands."
      },
      {
        "misconceptionId": "G4-EQUIV:d2-C",
        "description": "Chose \\(10\\) equal bands",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added the \\(4\\) bands of the first pattern to the \\(6\\) grey bands of the second and read the total as the answer.",
        "remediation": "Bands from two different patterns are not added together; \\(4 × 2 = 8\\) equal bands."
      },
      {
        "misconceptionId": "G4-EQUIV:d2-D",
        "description": "Chose \\(12\\) equal bands",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied the two numbers of \\(\\frac{3}{4}\\) together, because \\(3 × 4 = 12\\), and used that product as the number of bands.",
        "remediation": "The multiplier comes from \\(6 ÷ 3 = 2\\), so the floor has \\(4 × 2 = 8\\) equal bands."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "The number line shown is a measuring jug scale with \\(0\\) at the bottom and \\(1\\) at the top. The mark labelled H is the halfway mark. Water is poured in to the mark \\(3\\) steps above H. What fraction of the jug is filled?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 1 with equally spaced marks; point H is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 1 with equally spaced marks; point H is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"88.00\" y1=\"57\" x2=\"88.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"136.00\" y1=\"57\" x2=\"136.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"184.00\" y1=\"57\" x2=\"184.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.00\" y1=\"57\" x2=\"232.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"280.00\" y1=\"57\" x2=\"280.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"328.00\" y1=\"57\" x2=\"328.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"376.00\" y1=\"57\" x2=\"376.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"424.00\" y1=\"57\" x2=\"424.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"472.00\" y1=\"57\" x2=\"472.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<circle class=\"point\" cx=\"280.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"280.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">H</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{2}{10}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{10}\\) of the jug. Counted the \\(3\\) steps downwards from the halfway mark, \\(5 − 3 = 2\\), instead of upwards. The water is poured above the halfway mark.",
        "misconceptionId": "G4-FRACLINE:d3-A"
      },
      {
        "text": "\\(\\frac{7}{10}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\) of the jug. Counted the halfway mark itself as the first of the three steps up, so stopped at \\(7\\) steps. Three steps above the mark at \\(5\\) steps is the mark at \\(8\\) steps.",
        "misconceptionId": "G4-FRACLINE:d3-B"
      },
      {
        "text": "\\(\\frac{3}{10}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\) of the jug. Counted only the \\(3\\) steps above the halfway mark and left out the \\(5\\) steps below it. The water stands \\(5 + 3 = 8\\) steps above \\(0\\).",
        "misconceptionId": "G4-FRACLINE:d3-C"
      },
      {
        "text": "\\(\\frac{8}{10}\\) of the jug",
        "correct": true,
        "feedback": "Correct. The halfway mark stands \\(5\\) steps up, and \\(3\\) steps more make \\(8\\) steps, so \\(\\frac{8}{10}\\) of the jug is filled."
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d3-A",
        "description": "Chose \\(\\frac{2}{10}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(3\\) steps downwards from the halfway mark, \\(5 − 3 = 2\\), instead of upwards.",
        "remediation": "The water is poured above the halfway mark."
      },
      {
        "misconceptionId": "G4-FRACLINE:d3-B",
        "description": "Chose \\(\\frac{7}{10}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted the halfway mark itself as the first of the three steps up, so stopped at \\(7\\) steps.",
        "remediation": "Three steps above the mark at \\(5\\) steps is the mark at \\(8\\) steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:d3-C",
        "description": "Chose \\(\\frac{3}{10}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted only the \\(3\\) steps above the halfway mark and left out the \\(5\\) steps below it.",
        "remediation": "The water stands \\(5 + 3 = 8\\) steps above \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A story book has \\(36\\) pages. Ravi has read \\(\\frac{3}{4}\\) of the pages. How many pages has Ravi read?",
    "options": [
      {
        "text": "\\(27\\) pages",
        "correct": true,
        "feedback": "Correct. \\(36 ÷ 4 = 9\\) pages in one group, and \\(\\frac{3}{4}\\) is three of those groups, \\(9 × 3 = 27\\) pages."
      },
      {
        "text": "\\(12\\) pages",
        "correct": false,
        "feedback": "Chose \\(12\\) pages. Divided the pages by the top number \\(3\\) rather than the bottom number \\(4\\), \\(36 ÷ 3 = 12\\). Four groups of \\(9\\) make three groups worth \\(27\\) pages.",
        "misconceptionId": "G4-FRACQTY:d4-B"
      },
      {
        "text": "\\(9\\) pages",
        "correct": false,
        "feedback": "Chose \\(9\\) pages. Stopped at one of the four equal groups of pages, though \\(\\frac{3}{4}\\) wants three of them, \\(36 ÷ 4 = 9\\). Three groups are \\(9 + 9 + 9 = 27\\) pages.",
        "misconceptionId": "G4-FRACQTY:d4-C"
      },
      {
        "text": "\\(32\\) pages",
        "correct": false,
        "feedback": "Chose \\(32\\) pages. Subtracted the \\(4\\) as though it were a number of pages, \\(36\\) - \\(4 = 32\\). The \\(4\\) sets the groups, so \\(36 ÷ 4 = 9\\) and three groups are \\(27\\) pages.",
        "misconceptionId": "G4-FRACQTY:d4-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d4-B",
        "description": "Chose \\(12\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided the pages by the top number \\(3\\) rather than the bottom number \\(4\\), \\(36 ÷ 3 = 12\\).",
        "remediation": "Four groups of \\(9\\) make three groups worth \\(27\\) pages."
      },
      {
        "misconceptionId": "G4-FRACQTY:d4-C",
        "description": "Chose \\(9\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Stopped at one of the four equal groups of pages, though \\(\\frac{3}{4}\\) wants three of them, \\(36 ÷ 4 = 9\\).",
        "remediation": "Three groups are \\(9 + 9 + 9 = 27\\) pages."
      },
      {
        "misconceptionId": "G4-FRACQTY:d4-D",
        "description": "Chose \\(32\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Subtracted the \\(4\\) as though it were a number of pages, \\(36\\) - \\(4 = 32\\).",
        "remediation": "The \\(4\\) sets the groups, so \\(36 ÷ 4 = 9\\) and three groups are \\(27\\) pages."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "A plate holds \\(10\\) idlis, all the same size. At breakfast \\(\\frac{7}{10}\\) of the idlis on the plate are eaten, and later in the morning \\(\\frac{1}{10}\\) of them is eaten. What fraction of the idlis on the plate is left?",
    "options": [
      {
        "text": "\\(\\frac{8}{10}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{10}\\) of the idlis on the plate. Added the two shares \\((7 + 1 = 8)\\) and gave the amount eaten, but the question asks for the amount left: \\(\\frac{10}{10}\\) - \\(\\frac{8}{10} = \\frac{2}{10}\\).",
        "misconceptionId": "G4-WRONGQ:d5-A"
      },
      {
        "text": "\\(\\frac{6}{10}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{10}\\) of the idlis on the plate. Subtracted the later share from the breakfast share (\\(7\\) - \\(1 = 6\\)) and stopped, instead of taking both shares away from the whole plate: \\(\\frac{10}{10}\\) - \\(\\frac{8}{10} = \\frac{2}{10}\\).",
        "misconceptionId": "G4-WRONGOP:d5-B"
      },
      {
        "text": "\\(\\frac{2}{10}\\) of the idlis on the plate",
        "correct": true,
        "feedback": "Correct. The two shares make \\(\\frac{7}{10} + \\frac{1}{10} = \\frac{8}{10}\\), and the whole plate is \\(\\frac{10}{10}\\), so \\(\\frac{10}{10}\\) - \\(\\frac{8}{10} = \\frac{2}{10}\\) of the idlis on the plate is left."
      },
      {
        "text": "\\(\\frac{3}{10}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\) of the idlis on the plate. Took only the breakfast share away from the whole plate (\\(10\\) - \\(7 = 3\\)) and forgot the idli eaten later in the morning: \\(\\frac{10}{10}\\) - \\(\\frac{8}{10} = \\frac{2}{10}\\).",
        "misconceptionId": "G4-INCOMPLETE:d5-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d5-A",
        "description": "Chose \\(\\frac{8}{10}\\) of the idlis on the plate",
        "rootCause": "Wrong Value Reported — Added the two shares \\((7 + 1 = 8)\\) and gave the amount eaten, but the question asks for the amount left: \\(\\frac{10}{10}\\) - \\(\\frac{8}{10} = \\frac{2}{10}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGOP:d5-B",
        "description": "Chose \\(\\frac{6}{10}\\) of the idlis on the plate",
        "rootCause": "Wrong Operation Substituted — Subtracted the later share from the breakfast share (\\(7\\) - \\(1 = 6\\)) and stopped, instead of taking both shares away from the whole plate: \\(\\frac{10}{10}\\) - \\(\\frac{8}{10} = \\frac{2}{10}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-D",
        "description": "Chose \\(\\frac{3}{10}\\) of the idlis on the plate",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the breakfast share away from the whole plate (\\(10\\) - \\(7 = 3\\)) and forgot the idli eaten later in the morning: \\(\\frac{10}{10}\\) - \\(\\frac{8}{10} = \\frac{2}{10}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "The strips shown are two strings of the same length, each part of a strip is one bead, and a string is full when every part is shaded. Each shaded part is one bead Nila has. Written as an improper fraction, how many strings of beads does she have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 168\" width=\"550\" height=\"168\" role=\"img\" aria-label=\"Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 8 equal parts, with some of the parts shaded teal, and any remaining parts white; strip B is divided into 8 equal parts, with some of the parts shaded teal, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 8 equal parts, with some of the parts shaded teal, and any remaining parts white; strip B is divided into 8 equal parts, with some of the parts shaded teal, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"168\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"A\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"350\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"410\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"470\" y=\"16\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"350\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"410\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"470\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-bar\" data-fig=\"B\">\n<rect class=\"part t1\" x=\"50\" y=\"96\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"110\" y=\"96\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"96\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"230\" y=\"96\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"290\" y=\"96\" width=\"60\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"350\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"470\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"96\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"110\" y=\"96\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"96\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"230\" y=\"96\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"290\" y=\"96\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"131\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{6}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{8}\\). Added the \\(1\\) full string to the \\(5\\) loose beads, \\(1 + 5 = 6\\), as if a whole string were a single bead. A full string is \\(8\\) beads, so \\(8 + 5 = 13\\) and the answer is \\(\\frac{13}{8}\\).",
        "misconceptionId": "G4-MIXED:d6-A"
      },
      {
        "text": "\\(\\frac{21}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{21}{8}\\). Changed the full string into \\(8\\) beads and then added \\(8\\) again for the string itself, \\(8 + 8 + 5 = 21\\). The string and its \\(8\\) beads are the same beads, so \\(8 + 5 = 13\\) and the answer is \\(\\frac{13}{8}\\).",
        "misconceptionId": "G4-MIXED:d6-B"
      },
      {
        "text": "\\(\\frac{13}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{5}\\). Wrote the \\(13\\) beads over the \\(5\\) loose beads rather than over the \\(8\\) beads needed for one full string. The denominator must be the \\(8\\) beads of a full string, so the answer is \\(\\frac{13}{8}\\).",
        "misconceptionId": "G4-MIXED:d6-C"
      },
      {
        "text": "\\(\\frac{13}{8}\\)",
        "correct": true,
        "feedback": "Correct. The full string is \\(8\\) beads, \\(8 + 5 = 13\\) beads in all, and \\(8\\) beads make one string, so this is \\(\\frac{13}{8}\\)."
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d6-A",
        "description": "Chose \\(\\frac{6}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Added the \\(1\\) full string to the \\(5\\) loose beads, \\(1 + 5 = 6\\), as if a whole string were a single bead.",
        "remediation": "A full string is \\(8\\) beads, so \\(8 + 5 = 13\\) and the answer is \\(\\frac{13}{8}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d6-B",
        "description": "Chose \\(\\frac{21}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Changed the full string into \\(8\\) beads and then added \\(8\\) again for the string itself, \\(8 + 8 + 5 = 21\\).",
        "remediation": "The string and its \\(8\\) beads are the same beads, so \\(8 + 5 = 13\\) and the answer is \\(\\frac{13}{8}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d6-C",
        "description": "Chose \\(\\frac{13}{5}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Wrote the \\(13\\) beads over the \\(5\\) loose beads rather than over the \\(8\\) beads needed for one full string.",
        "remediation": "The denominator must be the \\(8\\) beads of a full string, so the answer is \\(\\frac{13}{8}\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "The strip shown is a long paper strip. Meera paints some parts in the first step, and the strip shows these with one shading. She paints more parts in the second step, shown with the other shading, and leaves the rest of the strip plain. What fraction of the strip is plain?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip; it is divided into equal parts, with some of the parts shaded teal and some shaded pale yellow, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip; it is divided into equal parts, with some of the parts shaded teal and some shaded pale yellow, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"-\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"40\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"90\" y=\"16\" width=\"40\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"130\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"170\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"210\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"250\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"330\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"370\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"450\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"490\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"90\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h2\" x=\"130\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"170\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"210\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(2 + 3 = 5\\) parts are painted and \\(12\\) - \\(5 = 7\\) parts are plain, so \\(\\frac{7}{12}\\) of the strip is plain."
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Added the \\(2\\) parts of the first shading and the \\(3\\) parts of the second shading and named the painted fraction instead of the plain one. Take those \\(5\\) painted parts off the \\(12\\) and \\(7\\) parts are plain, or \\(\\frac{7}{12}\\).",
        "misconceptionId": "G4-WRONGOP:d7-B"
      },
      {
        "text": "\\(\\frac{3}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\). Counted the \\(3\\) parts of the second shading and gave them as the plain parts, taking the last step in the question as the answer. The plain parts are the unshaded ones: \\(12\\) - \\(2\\) - \\(3 = 7\\), so \\(\\frac{7}{12}\\).",
        "misconceptionId": "G4-FRACLINE:d7-C"
      },
      {
        "text": "\\(\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\). Took only the \\(3\\) parts of the second shading off the \\(12\\) parts and counted the \\(2\\) parts of the first shading as plain ones. Both shadings come off the total: \\(12\\) - \\(5 = 7\\) plain parts, or \\(\\frac{7}{12}\\).",
        "misconceptionId": "G4-INCOMPLETE:d7-D"
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d7-B",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) parts of the first shading and the \\(3\\) parts of the second shading and named the painted fraction instead of the plain one.",
        "remediation": "Take those \\(5\\) painted parts off the \\(12\\) and \\(7\\) parts are plain, or \\(\\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:d7-C",
        "description": "Chose \\(\\frac{3}{12}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(3\\) parts of the second shading and gave them as the plain parts, taking the last step in the question as the answer.",
        "remediation": "The plain parts are the unshaded ones: \\(12\\) - \\(2\\) - \\(3 = 7\\), so \\(\\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d7-D",
        "description": "Chose \\(\\frac{9}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the \\(3\\) parts of the second shading off the \\(12\\) parts and counted the \\(2\\) parts of the first shading as plain ones.",
        "remediation": "Both shadings come off the total: \\(12\\) - \\(5 = 7\\) plain parts, or \\(\\frac{7}{12}\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Dev writes four fractions of a cake on the board. Three of them name the same amount of cake. Which fraction is not one of those three?",
    "options": [
      {
        "text": "the fraction \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Ruled out the fraction with no multiplying done to it, reading an unchanged fraction as the stranger among the four. The other two are built from it: \\(1 × 2 = 2\\) over \\(2 × 2 = 4\\), and \\(1 × 4 = 4\\) over \\(2 × 4 = 8\\).",
        "misconceptionId": "G4-EQUIV:d8-A"
      },
      {
        "text": "the fraction \\(\\frac{3}{8}\\)",
        "correct": true,
        "feedback": "Correct. Both numbers of \\(\\frac{1}{2}\\) multiplied by \\(2\\) give \\(\\frac{2}{4}\\), and multiplied by \\(4\\) give \\(\\frac{4}{8}\\), so those three name one amount; \\(\\frac{3}{8}\\) is one eighth less than \\(\\frac{4}{8}\\)."
      },
      {
        "text": "the fraction \\(\\frac{2}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{4}\\). Read \\(\\frac{2}{4}\\) as \\(\\frac{1}{2}\\) with \\(1\\) added above the line and \\(2\\) added below it, then ruled it out because adding changes an amount. \\(\\frac{2}{4}\\) comes from multiplying both numbers by \\(2\\), which leaves the amount alone.",
        "misconceptionId": "G4-EQUIV:d8-C"
      },
      {
        "text": "the fraction \\(\\frac{4}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{8}\\). Compared the top numbers by themselves and singled out \\(4\\) for being the largest of the four. A top number does not decide on its own: \\(1 × 4 = 4\\) and \\(2 × 4 = 8\\), so \\(\\frac{4}{8}\\) names the same amount as \\(\\frac{1}{2}\\).",
        "misconceptionId": "G4-COMPAREFRAC:d8-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d8-A",
        "description": "Chose the fraction \\(\\frac{1}{2}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Ruled out the fraction with no multiplying done to it, reading an unchanged fraction as the stranger among the four.",
        "remediation": "The other two are built from it: \\(1 × 2 = 2\\) over \\(2 × 2 = 4\\), and \\(1 × 4 = 4\\) over \\(2 × 4 = 8\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d8-C",
        "description": "Chose the fraction \\(\\frac{2}{4}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Read \\(\\frac{2}{4}\\) as \\(\\frac{1}{2}\\) with \\(1\\) added above the line and \\(2\\) added below it, then ruled it out because adding changes an amount.",
        "remediation": "\\(\\frac{2}{4}\\) comes from multiplying both numbers by \\(2\\), which leaves the amount alone."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d8-D",
        "description": "Chose the fraction \\(\\frac{4}{8}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared the top numbers by themselves and singled out \\(4\\) for being the largest of the four.",
        "remediation": "A top number does not decide on its own: \\(1 × 4 = 4\\) and \\(2 × 4 = 8\\), so \\(\\frac{4}{8}\\) names the same amount as \\(\\frac{1}{2}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "Three beads are threaded on a ribbon with \\(0\\) at one end and \\(1\\) at the other. The green bead sits at \\(\\frac{1}{2}\\) of the ribbon, the red bead at \\(\\frac{3}{8}\\) of the ribbon and the blue bead at \\(\\frac{5}{6}\\) of the ribbon. Which order do the beads come in, reading from the \\(0\\) end?",
    "options": [
      {
        "text": "red, then green, then blue",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{8}\\) is below \\(\\frac{4}{8}\\) and \\(\\frac{5}{6}\\) is above \\(\\frac{3}{6}\\), so reading from the \\(0\\) end the beads come red, green, blue."
      },
      {
        "text": "green, then blue, then red",
        "correct": false,
        "feedback": "Chose green, then blue, then red. Ordered the beads by their bottom numbers, \\(2\\), then \\(6\\), then \\(8\\), treating a bigger bottom number as a bigger fraction. Eighths are smaller pieces than sixths, so red is not the bead furthest along.",
        "misconceptionId": "G4-COMPAREFRAC:d9-B"
      },
      {
        "text": "green, then red, then blue",
        "correct": false,
        "feedback": "Chose green, then red, then blue. Ordered the beads by their top numbers alone, \\(1\\), then \\(3\\), then \\(5\\), putting green first. Written in eighths, \\(\\frac{3}{8}\\) is below \\(\\frac{4}{8}\\), so red is the bead nearest the \\(0\\) end.",
        "misconceptionId": "G4-COMPAREFRAC:d9-C"
      },
      {
        "text": "blue, then green, then red",
        "correct": false,
        "feedback": "Chose blue, then green, then red. Read the ribbon from the \\(1\\) end back towards \\(0\\), listing the bead nearest the \\(1\\) end first. Reading from the \\(0\\) end puts red first.",
        "misconceptionId": "G4-FRACLINE:d9-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPAREFRAC:d9-B",
        "description": "Chose green, then blue, then red",
        "rootCause": "Fractions Compared by One Number Only — Ordered the beads by their bottom numbers, \\(2\\), then \\(6\\), then \\(8\\), treating a bigger bottom number as a bigger fraction.",
        "remediation": "Eighths are smaller pieces than sixths, so red is not the bead furthest along."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d9-C",
        "description": "Chose green, then red, then blue",
        "rootCause": "Fractions Compared by One Number Only — Ordered the beads by their top numbers alone, \\(1\\), then \\(3\\), then \\(5\\), putting green first.",
        "remediation": "Written in eighths, \\(\\frac{3}{8}\\) is below \\(\\frac{4}{8}\\), so red is the bead nearest the \\(0\\) end."
      },
      {
        "misconceptionId": "G4-FRACLINE:d9-D",
        "description": "Chose blue, then green, then red",
        "rootCause": "Number Line Steps Miscounted — Read the ribbon from the \\(1\\) end back towards \\(0\\), listing the bead nearest the \\(1\\) end first.",
        "remediation": "Reading from the \\(0\\) end puts red first."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "Four bananas are shared equally among \\(10\\) children. Every child gets the same part of one banana. What part of a banana does each child get?",
    "options": [
      {
        "text": "\\(\\frac{1}{10}\\) of a banana",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{10}\\) of a banana. Shared one banana among the \\(10\\) children and left the other three out of the sharing, \\(1 ÷ 10\\). All four go round, so \\(4 ÷ 10\\) is \\(\\frac{4}{10}\\) of a banana each.",
        "misconceptionId": "G4-FRACQTY:d10-A"
      },
      {
        "text": "\\(\\frac{4}{10}\\) of a banana",
        "correct": true,
        "feedback": "Correct. Sharing \\(4\\) bananas among \\(10\\) children is \\(4 ÷ 10\\), and that division is written as the fraction \\(\\frac{4}{10}\\) of a banana."
      },
      {
        "text": "\\(\\frac{2}{10}\\) of a banana",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{10}\\) of a banana. Halved the bananas before sharing, so only \\(2\\) of them went round the \\(10\\) children, \\(2 ÷ 10\\). All four are shared, giving \\(\\frac{4}{10}\\) of a banana each.",
        "misconceptionId": "G4-INCOMPLETE:d10-C"
      },
      {
        "text": "\\(\\frac{6}{10}\\) of a banana",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{10}\\) of a banana. Subtracted the four bananas from the \\(10\\) children and wrote the \\(6\\) above the \\(10\\). Sharing is the job here, so each child gets \\(\\frac{4}{10}\\) of a banana.",
        "misconceptionId": "G4-OTHER:d10-D"
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d10-A",
        "description": "Chose \\(\\frac{1}{10}\\) of a banana",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Shared one banana among the \\(10\\) children and left the other three out of the sharing, \\(1 ÷ 10\\).",
        "remediation": "All four go round, so \\(4 ÷ 10\\) is \\(\\frac{4}{10}\\) of a banana each."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d10-C",
        "description": "Chose \\(\\frac{2}{10}\\) of a banana",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved the bananas before sharing, so only \\(2\\) of them went round the \\(10\\) children, \\(2 ÷ 10\\).",
        "remediation": "All four are shared, giving \\(\\frac{4}{10}\\) of a banana each."
      },
      {
        "misconceptionId": "G4-OTHER:d10-D",
        "description": "Chose \\(\\frac{6}{10}\\) of a banana",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the four bananas from the \\(10\\) children and wrote the \\(6\\) above the \\(10\\).",
        "remediation": "Sharing is the job here, so each child gets \\(\\frac{4}{10}\\) of a banana."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Bars of chocolate of one kind each have \\(12\\) equal squares. Ishan eats eight squares of one bar and then \\(\\frac{7}{12}\\) of a second bar of the same kind. How much chocolate has he eaten in all? Give your answer as a fraction of one bar.",
    "options": [
      {
        "text": "\\(\\frac{12}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{12}\\). Stopped at one whole bar, treating one bar as the most a fraction can show; he ate \\(\\frac{8}{12}\\) and \\(\\frac{7}{12}\\), and \\(8 + 7 = 15\\) twelfths, so the total is \\(\\frac{15}{12}\\).",
        "misconceptionId": "G4-WHOLECAP:d11-A"
      },
      {
        "text": "\\(\\frac{3}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\). Counted only the squares past one whole bar (\\(15\\) - \\(12 = 3\\)) and gave that extra instead of everything he ate, which is \\(\\frac{8}{12} + \\frac{7}{12} = \\frac{15}{12}\\).",
        "misconceptionId": "G4-WHOLECAP:d11-B"
      },
      {
        "text": "\\(\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{12}\\). Subtracted the second helping from the first (\\(8\\) - \\(7 = 1\\)) instead of adding the two helpings: \\(\\frac{8}{12} + \\frac{7}{12} = \\frac{15}{12}\\).",
        "misconceptionId": "G4-OPSWAP:d11-C"
      },
      {
        "text": "\\(\\frac{15}{12}\\)",
        "correct": true,
        "feedback": "Correct. Eight squares are \\(\\frac{8}{12}\\) of a bar, so add the numerators and keep twelfths: \\(8 + 7 = 15\\), giving \\(\\frac{15}{12}\\)."
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WHOLECAP:d11-A",
        "description": "Chose \\(\\frac{12}{12}\\)",
        "rootCause": "Fraction Total Capped at One Whole — Stopped at one whole bar, treating one bar as the most a fraction can show; he ate \\(\\frac{8}{12}\\) and \\(\\frac{7}{12}\\), and \\(8 + 7 = 15\\) twelfths, so the total is \\(\\frac{15}{12}\\).",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      },
      {
        "misconceptionId": "G4-WHOLECAP:d11-B",
        "description": "Chose \\(\\frac{3}{12}\\)",
        "rootCause": "Fraction Total Capped at One Whole — Counted only the squares past one whole bar (\\(15\\) - \\(12 = 3\\)) and gave that extra instead of everything he ate, which is \\(\\frac{8}{12} + \\frac{7}{12} = \\frac{15}{12}\\).",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      },
      {
        "misconceptionId": "G4-OPSWAP:d11-C",
        "description": "Chose \\(\\frac{1}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the second helping from the first (\\(8\\) - \\(7 = 1\\)) instead of adding the two helpings: \\(\\frac{8}{12} + \\frac{7}{12} = \\frac{15}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "A jar of lime pickle holds \\(8\\) equal spoons. The lime pickle in Amma’s store comes to \\(\\frac{29}{8}\\) jars. How much lime pickle is this, written as a mixed number?",
    "options": [
      {
        "text": "\\(5\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{3}{8}\\). Wrote the remainder first and the quotient second: \\(29 ÷ 8\\) gives \\(3\\) and \\(5\\), and the \\(5\\) was used as the count of jars. Jars come from the quotient \\(3\\), so the answer is \\(3\\frac{5}{8}\\).",
        "misconceptionId": "G4-MIXED:d12-A"
      },
      {
        "text": "\\(4\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{5}{8}\\). Pushed the count of full jars from \\(3\\) up to \\(4\\) while keeping the \\(5\\) spoons over, which adds \\(8\\) spoons the store does not hold. \\(3\\) jars take \\(24\\) spoons and \\(5\\) remain, so the answer is \\(3\\frac{5}{8}\\).",
        "misconceptionId": "G4-MIXED:d12-B"
      },
      {
        "text": "\\(3\\frac{5}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(29 ÷ 8 = 3\\) remainder \\(5\\), so \\(29\\) eighths fill \\(3\\) whole jars with \\(5\\) spoons over: \\(\\frac{29}{8} = 3\\frac{5}{8}\\)."
      },
      {
        "text": "\\(8\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(8\\frac{5}{8}\\). Copied the \\(8\\) from under the line into the whole-number place and wrote the \\(5\\) spoons over after it. The \\(8\\) says how many spoons fill a jar, so the answer is \\(3\\frac{5}{8}\\).",
        "misconceptionId": "G4-FRACWHOLE:d12-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d12-A",
        "description": "Chose \\(5\\frac{3}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Wrote the remainder first and the quotient second: \\(29 ÷ 8\\) gives \\(3\\) and \\(5\\), and the \\(5\\) was used as the count of jars.",
        "remediation": "Jars come from the quotient \\(3\\), so the answer is \\(3\\frac{5}{8}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d12-B",
        "description": "Chose \\(4\\frac{5}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Pushed the count of full jars from \\(3\\) up to \\(4\\) while keeping the \\(5\\) spoons over, which adds \\(8\\) spoons the store does not hold.",
        "remediation": "\\(3\\) jars take \\(24\\) spoons and \\(5\\) remain, so the answer is \\(3\\frac{5}{8}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d12-D",
        "description": "Chose \\(8\\frac{5}{8}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Copied the \\(8\\) from under the line into the whole-number place and wrote the \\(5\\) spoons over after it.",
        "remediation": "The \\(8\\) says how many spoons fill a jar, so the answer is \\(3\\frac{5}{8}\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "The circle shown is a roti cut into equal pieces. Arjun eats the shaded pieces and leaves the rest on the plate. What fraction of the roti is left on the plate?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"200\" height=\"200\" role=\"img\" aria-label=\"A circle; it is divided into equal parts, with some of the parts shaded teal, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; it is divided into equal parts, with some of the parts shaded teal, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"200\" height=\"200\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-pie\" data-fig=\"-\">\n<path class=\"part t1\" d=\"M 100.00 100.00 L 100.00 20.00 A 80 80 0 0 1 156.57 43.43 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 156.57 43.43 A 80 80 0 0 1 180.00 100.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 180.00 100.00 A 80 80 0 0 1 156.57 156.57 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 156.57 156.57 A 80 80 0 0 1 100.00 180.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 100.00 180.00 A 80 80 0 0 1 43.43 156.57 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 43.43 156.57 A 80 80 0 0 1 20.00 100.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 20.00 100.00 A 80 80 0 0 1 43.43 43.43 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 43.43 43.43 A 80 80 0 0 1 100.00 20.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 100.00 20.00 A 80 80 0 0 1 156.57 43.43 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 156.57 43.43 A 80 80 0 0 1 180.00 100.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 180.00 100.00 A 80 80 0 0 1 156.57 156.57 Z\" fill=\"url(#h1)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{5}\\) of the roti",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) of the roti. Wrote the \\(3\\) eaten pieces over the \\(5\\) pieces left, using the pieces left as the total. The pieces left go on top and all \\(8\\) pieces underneath: \\(\\frac{5}{8}\\) of the roti.",
        "misconceptionId": "G4-FRACWHOLE:d13-A"
      },
      {
        "text": "\\(\\frac{3}{8}\\) of the roti",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\) of the roti. Counted the \\(3\\) shaded pieces Arjun ate, naming the part he ate rather than the part on the plate. \\(8\\) - \\(3 = 5\\) pieces are left, so \\(\\frac{5}{8}\\) of the roti is left.",
        "misconceptionId": "G4-WRONGQ:d13-B"
      },
      {
        "text": "\\(\\frac{4}{8}\\) of the roti",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{8}\\) of the roti. Split the \\(8\\) pieces evenly between \"eaten\" and \"left\", as if the two groups had to match, giving \\(4\\) pieces each. Count them: \\(3\\) are shaded and eaten and \\(5\\) are left, so \\(\\frac{5}{8}\\) of the roti.",
        "misconceptionId": "G4-FRACQTY:d13-C"
      },
      {
        "text": "\\(\\frac{5}{8}\\) of the roti",
        "correct": true,
        "feedback": "Correct. \\(8\\) - \\(3 = 5\\) pieces are left and the roti has \\(8\\) equal pieces, so \\(\\frac{5}{8}\\) of the roti is left on the plate."
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACWHOLE:d13-A",
        "description": "Chose \\(\\frac{3}{5}\\) of the roti",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(3\\) eaten pieces over the \\(5\\) pieces left, using the pieces left as the total.",
        "remediation": "The pieces left go on top and all \\(8\\) pieces underneath: \\(\\frac{5}{8}\\) of the roti."
      },
      {
        "misconceptionId": "G4-WRONGQ:d13-B",
        "description": "Chose \\(\\frac{3}{8}\\) of the roti",
        "rootCause": "Wrong Value Reported — Counted the \\(3\\) shaded pieces Arjun ate, naming the part he ate rather than the part on the plate.",
        "remediation": "\\(8\\) - \\(3 = 5\\) pieces are left, so \\(\\frac{5}{8}\\) of the roti is left."
      },
      {
        "misconceptionId": "G4-FRACQTY:d13-C",
        "description": "Chose \\(\\frac{4}{8}\\) of the roti",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Split the \\(8\\) pieces evenly between \"eaten\" and \"left\", as if the two groups had to match, giving \\(4\\) pieces each.",
        "remediation": "Count them: \\(3\\) are shaded and eaten and \\(5\\) are left, so \\(\\frac{5}{8}\\) of the roti."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "At the first table a pizza is cut into \\(5\\) equal slices and \\(\\frac{3}{5}\\) of it is eaten. At the second table the same amount of a pizza of the same size comes to \\(6\\) slices. How many equal slices was the second pizza cut into?",
    "options": [
      {
        "text": "\\(2\\) equal slices",
        "correct": false,
        "feedback": "Chose \\(2\\) equal slices. Divided \\(6\\) by \\(3\\) to get the multiplier \\(2\\) and stopped there, writing the multiplier as the number of slices. The multiplier is then used on the \\(5\\), so \\(5 × 2 = 10\\) equal slices.",
        "misconceptionId": "G4-EQUIV:d14-A"
      },
      {
        "text": "\\(8\\) equal slices",
        "correct": false,
        "feedback": "Chose \\(8\\) equal slices. Added \\(3\\) to the \\(5\\), because the top number rose by \\(3\\) from \\(3\\) to \\(6\\), and raised the bottom number by the same amount. The bottom number is multiplied, not raised: \\(5 × 2 = 10\\) equal slices.",
        "misconceptionId": "G4-EQUIV:d14-B"
      },
      {
        "text": "\\(10\\) equal slices",
        "correct": true,
        "feedback": "Correct. \\(6 ÷ 3 = 2\\), so both numbers of \\(\\frac{3}{5}\\) were multiplied by \\(2\\), and \\(5 × 2 = 10\\) equal slices."
      },
      {
        "text": "\\(12\\) equal slices",
        "correct": false,
        "feedback": "Chose \\(12\\) equal slices. Doubled the \\(6\\) slices of the second pizza instead of doubling the \\(5\\) slices of the first, so the wrong number was multiplied. The first pizza's \\(5\\) slices become \\(5 × 2 = 10\\) equal slices.",
        "misconceptionId": "G4-OPSWAP:d14-D"
      }
    ],
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d14-A",
        "description": "Chose \\(2\\) equal slices",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided \\(6\\) by \\(3\\) to get the multiplier \\(2\\) and stopped there, writing the multiplier as the number of slices.",
        "remediation": "The multiplier is then used on the \\(5\\), so \\(5 × 2 = 10\\) equal slices."
      },
      {
        "misconceptionId": "G4-EQUIV:d14-B",
        "description": "Chose \\(8\\) equal slices",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(3\\) to the \\(5\\), because the top number rose by \\(3\\) from \\(3\\) to \\(6\\), and raised the bottom number by the same amount.",
        "remediation": "The bottom number is multiplied, not raised: \\(5 × 2 = 10\\) equal slices."
      },
      {
        "misconceptionId": "G4-OPSWAP:d14-D",
        "description": "Chose \\(12\\) equal slices",
        "rootCause": "Wrong Operation Substituted — Doubled the \\(6\\) slices of the second pizza instead of doubling the \\(5\\) slices of the first, so the wrong number was multiplied.",
        "remediation": "The first pizza's \\(5\\) slices become \\(5 × 2 = 10\\) equal slices."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A ribbon has \\(0\\) marked at one end and \\(1\\) marked at the other. Equal marks divide it into \\(12\\) equal steps, and the mark at \\(\\frac{3}{4}\\) of the ribbon is one of them. A bead is clipped one step before the \\(\\frac{3}{4}\\) mark, on the side nearer \\(0\\). What fraction of the ribbon is the bead at?",
    "options": [
      {
        "text": "\\(\\frac{8}{12}\\) of the ribbon",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4}\\) of \\(12\\) equal steps is \\(9\\) steps, and one step back from there is \\(8\\) steps, so the bead is at \\(\\frac{8}{12}\\) of the ribbon."
      },
      {
        "text": "\\(\\frac{11}{12}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{12}\\) of the ribbon. Stepped back one step from the \\(1\\) end instead of from the \\(\\frac{3}{4}\\) mark. The \\(\\frac{3}{4}\\) mark stands at \\(9\\) steps, so one step before it is \\(8\\) steps.",
        "misconceptionId": "G4-FRACLINE:d15-B"
      },
      {
        "text": "\\(\\frac{10}{12}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{12}\\) of the ribbon. Added one step past the \\(\\frac{3}{4}\\) mark instead of taking one step back towards \\(0\\). One step back from \\(9\\) steps is \\(8\\) steps.",
        "misconceptionId": "G4-FRACLINE:d15-C"
      },
      {
        "text": "\\(\\frac{2}{12}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{12}\\) of the ribbon. Read the \\(3\\) in \\(\\frac{3}{4}\\) as \\(3\\) steps along the ribbon and stepped back one from there. \\(\\frac{3}{4}\\) of \\(12\\) steps is \\(9\\) steps, not \\(3\\) steps.",
        "misconceptionId": "G4-FRACLINE:d15-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d15-B",
        "description": "Chose \\(\\frac{11}{12}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Stepped back one step from the \\(1\\) end instead of from the \\(\\frac{3}{4}\\) mark.",
        "remediation": "The \\(\\frac{3}{4}\\) mark stands at \\(9\\) steps, so one step before it is \\(8\\) steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:d15-C",
        "description": "Chose \\(\\frac{10}{12}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Added one step past the \\(\\frac{3}{4}\\) mark instead of taking one step back towards \\(0\\).",
        "remediation": "One step back from \\(9\\) steps is \\(8\\) steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:d15-D",
        "description": "Chose \\(\\frac{2}{12}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Read the \\(3\\) in \\(\\frac{3}{4}\\) as \\(3\\) steps along the ribbon and stepped back one from there.",
        "remediation": "\\(\\frac{3}{4}\\) of \\(12\\) steps is \\(9\\) steps, not \\(3\\) steps."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "Of the \\(32\\) marbles in a jar, \\(\\frac{5}{8}\\) are red. How many of the marbles are red?",
    "options": [
      {
        "text": "\\(4\\) marbles",
        "correct": false,
        "feedback": "Chose \\(4\\) marbles. Gave one of the eight equal groups when five of them are red, \\(32 ÷ 8 = 4\\). Five groups come to \\(4 × 5 = 20\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d16-A"
      },
      {
        "text": "\\(20\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(32 ÷ 8 = 4\\) marbles in one group, and \\(\\frac{5}{8}\\) is five of those groups, \\(4 × 5 = 20\\) marbles."
      },
      {
        "text": "\\(12\\) marbles",
        "correct": false,
        "feedback": "Chose \\(12\\) marbles. Counted the three groups that are not red and left out the five that are, \\(32\\) - \\(20 = 12\\). Five groups of \\(4\\) make \\(20\\) red marbles.",
        "misconceptionId": "G4-FRACQTY:d16-C"
      },
      {
        "text": "\\(24\\) marbles",
        "correct": false,
        "feedback": "Chose \\(24\\) marbles. Deducted \\(8\\) marbles from the jar instead of splitting it into \\(8\\) equal groups, \\(32\\) - \\(8 = 24\\). Five of the groups of \\(4\\) hold \\(20\\) red marbles.",
        "misconceptionId": "G4-FRACQTY:d16-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d16-A",
        "description": "Chose \\(4\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Gave one of the eight equal groups when five of them are red, \\(32 ÷ 8 = 4\\).",
        "remediation": "Five groups come to \\(4 × 5 = 20\\) marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:d16-C",
        "description": "Chose \\(12\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted the three groups that are not red and left out the five that are, \\(32\\) - \\(20 = 12\\).",
        "remediation": "Five groups of \\(4\\) make \\(20\\) red marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:d16-D",
        "description": "Chose \\(24\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Deducted \\(8\\) marbles from the jar instead of splitting it into \\(8\\) equal groups, \\(32\\) - \\(8 = 24\\).",
        "remediation": "Five of the groups of \\(4\\) hold \\(20\\) red marbles."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Two watermelons are the same size and each is cut into \\(12\\) equal slices. Nina eats \\(\\frac{5}{12}\\) of her watermelon and then \\(\\frac{4}{12}\\) more of it. Omar eats \\(\\frac{3}{12}\\) of his watermelon. How much more of a watermelon did Nina eat than Omar?",
    "options": [
      {
        "text": "\\(\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\). Added Nina's two helpings \\((5 + 4 = 9)\\) and stopped, answering how much Nina ate rather than how much more than Omar she ate: \\(\\frac{9}{12}\\) - \\(\\frac{3}{12} = \\frac{6}{12}\\).",
        "misconceptionId": "G4-WRONGQ:d17-A"
      },
      {
        "text": "\\(\\frac{2}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{12}\\). Subtracted Omar's share from Nina's first helping only (\\(5\\) - \\(3 = 2\\)) and left her second helping of \\(\\frac{4}{12}\\) out of the working: \\(\\frac{9}{12}\\) - \\(\\frac{3}{12} = \\frac{6}{12}\\).",
        "misconceptionId": "G4-INCOMPLETE:d17-B"
      },
      {
        "text": "\\(\\frac{12}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{12}\\). Added all three helpings \\((5 + 4 + 3 = 12)\\) instead of taking Omar's share away from Nina's total: \\(\\frac{9}{12}\\) - \\(\\frac{3}{12} = \\frac{6}{12}\\).",
        "misconceptionId": "G4-WRONGOP:d17-C"
      },
      {
        "text": "\\(\\frac{6}{12}\\)",
        "correct": true,
        "feedback": "Correct. Nina ate \\(\\frac{5}{12} + \\frac{4}{12} = \\frac{9}{12}\\), and taking Omar's share away gives \\(\\frac{9}{12}\\) - \\(\\frac{3}{12} = \\frac{6}{12}\\)."
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d17-A",
        "description": "Chose \\(\\frac{9}{12}\\)",
        "rootCause": "Wrong Value Reported — Added Nina's two helpings \\((5 + 4 = 9)\\) and stopped, answering how much Nina ate rather than how much more than Omar she ate: \\(\\frac{9}{12}\\) - \\(\\frac{3}{12} = \\frac{6}{12}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-B",
        "description": "Chose \\(\\frac{2}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted Omar's share from Nina's first helping only (\\(5\\) - \\(3 = 2\\)) and left her second helping of \\(\\frac{4}{12}\\) out of the working: \\(\\frac{9}{12}\\) - \\(\\frac{3}{12} = \\frac{6}{12}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:d17-C",
        "description": "Chose \\(\\frac{12}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Added all three helpings \\((5 + 4 + 3 = 12)\\) instead of taking Omar's share away from Nina's total: \\(\\frac{9}{12}\\) - \\(\\frac{3}{12} = \\frac{6}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "A full over is \\(6\\) balls. Vikram bowled \\(23\\) balls in all. How many overs did he bowl? Write it as a mixed number.",
    "options": [
      {
        "text": "\\(3\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{6}\\). Counted the unfinished over as one single sixth, writing \\(\\frac{1}{6}\\) for the part left after \\(23 ÷ 6 = 3\\) remainder \\(5\\). The \\(5\\) balls left are \\(5\\) of the \\(6\\) balls in an over, so the answer is \\(3\\frac{5}{6}\\).",
        "misconceptionId": "G4-MIXED:d18-A"
      },
      {
        "text": "\\(3\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(23\\) balls at \\(6\\) balls an over is \\(\\frac{23}{6}\\) overs, and \\(23 ÷ 6 = 3\\) remainder \\(5\\), so Vikram bowled \\(3\\frac{5}{6}\\) overs."
      },
      {
        "text": "\\(5\\frac{3}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{3}{6}\\). Used the \\(5\\) balls over as the count of overs and the \\(3\\) overs as the balls over, which reverses the two parts of \\(23 ÷ 6\\). Overs come from the quotient \\(3\\), so the answer is \\(3\\frac{5}{6}\\).",
        "misconceptionId": "G4-MIXED:d18-C"
      },
      {
        "text": "\\(3\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{5}{12}\\). Doubled the \\(6\\) balls of an over when writing the leftover, putting the \\(5\\) balls out of \\(12\\) rather than out of \\(6\\). An over stays \\(6\\) balls however many overs are bowled, so the answer is \\(3\\frac{5}{6}\\).",
        "misconceptionId": "G4-WRONGQ:d18-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d18-A",
        "description": "Chose \\(3\\frac{1}{6}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Counted the unfinished over as one single sixth, writing \\(\\frac{1}{6}\\) for the part left after \\(23 ÷ 6 = 3\\) remainder \\(5\\).",
        "remediation": "The \\(5\\) balls left are \\(5\\) of the \\(6\\) balls in an over, so the answer is \\(3\\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d18-C",
        "description": "Chose \\(5\\frac{3}{6}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Used the \\(5\\) balls over as the count of overs and the \\(3\\) overs as the balls over, which reverses the two parts of \\(23 ÷ 6\\).",
        "remediation": "Overs come from the quotient \\(3\\), so the answer is \\(3\\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d18-D",
        "description": "Chose \\(3\\frac{5}{12}\\)",
        "rootCause": "Wrong Value Reported — Doubled the \\(6\\) balls of an over when writing the leftover, putting the \\(5\\) balls out of \\(12\\) rather than out of \\(6\\).",
        "remediation": "An over stays \\(6\\) balls however many overs are bowled, so the answer is \\(3\\frac{5}{6}\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "A rangoli is divided into \\(4\\) sections. The big section covers as much as the other three sections put together, and those three sections are the same size as each other. Meera says each small section is \\(\\frac{1}{4}\\) of the rangoli. Is Meera right, and why?",
    "options": [
      {
        "text": "No. The big section matches three small ones, so the rangoli is \\(6\\) small sections in all and each small section is \\(\\frac{1}{6}\\).",
        "correct": true,
        "feedback": "Correct. The big section covers the same as three small sections, so the rangoli is \\(3 + 3 = 6\\) small sections and each small section is \\(\\frac{1}{6}\\)."
      },
      {
        "text": "No. Each small section is \\(\\frac{1}{2}\\) of the rangoli, because the three small sections together match the big section.",
        "correct": false,
        "feedback": "Chose \"each small section is \\(\\frac{1}{2}\\)\". Handed each small section the half of the rangoli that all three of them cover together. That half is shared by three sections, so each small section is \\(\\frac{1}{6}\\) of the rangoli.",
        "misconceptionId": "G4-OTHER:d19-B"
      },
      {
        "text": "No. Each small section is \\(\\frac{1}{3}\\) of the rangoli, because the three small sections are the same size as each other.",
        "correct": false,
        "feedback": "Chose \"each small section is \\(\\frac{1}{3}\\)\". Treated the three small sections as the whole rangoli and named each one a third of them. The big section is part of the rangoli too: measured in small sections the rangoli is \\(6\\), so each small one is \\(\\frac{1}{6}\\).",
        "misconceptionId": "G4-FRACWHOLE:d19-C"
      },
      {
        "text": "Yes. The rangoli has \\(4\\) sections, so each section is \\(\\frac{1}{4}\\) of the rangoli.",
        "correct": false,
        "feedback": "Chose \"each section is \\(\\frac{1}{4}\\)\". Counted the \\(4\\) sections and named each one a quarter without checking that the sections match in size. Swap the big section for three small ones: the rangoli is \\(6\\) small sections, so a small one is \\(\\frac{1}{6}\\).",
        "misconceptionId": "G4-UNEQUAL:d19-D"
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d19-B",
        "description": "Chose No. Each small section is \\(\\frac{1}{2}\\) of the rangoli, because the three small sections together match the big section.",
        "rootCause": "Not Yet Grouped (Grade 4) — Handed each small section the half of the rangoli that all three of them cover together.",
        "remediation": "That half is shared by three sections, so each small section is \\(\\frac{1}{6}\\) of the rangoli."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d19-C",
        "description": "Chose No. Each small section is \\(\\frac{1}{3}\\) of the rangoli, because the three small sections are the same size as each other.",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Treated the three small sections as the whole rangoli and named each one a third of them.",
        "remediation": "The big section is part of the rangoli too: measured in small sections the rangoli is \\(6\\), so each small one is \\(\\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G4-UNEQUAL:d19-D",
        "description": "Chose Yes. The rangoli has \\(4\\) sections, so each section is \\(\\frac{1}{4}\\) of the rangoli.",
        "rootCause": "Parts Not Checked for Equal Size — Counted the \\(4\\) sections and named each one a quarter without checking that the sections match in size.",
        "remediation": "Swap the big section for three small ones: the rangoli is \\(6\\) small sections, so a small one is \\(\\frac{1}{6}\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Four pizzas of the same size sit on the counter, each with some left over. Three of them have the same amount left. Which pizza is the odd one?",
    "options": [
      {
        "text": "the pizza with \\(\\frac{2}{3}\\) left",
        "correct": false,
        "feedback": "Chose the pizza with \\(\\frac{2}{3}\\) left. Compared the bottom numbers and chose \\(3\\) for being the smallest of them, treating the smallest bottom number as a different amount. Doubling both numbers of \\(\\frac{2}{3}\\) gives \\(\\frac{4}{6}\\), so this pizza matches the second one.",
        "misconceptionId": "G4-COMPAREFRAC:d20-A"
      },
      {
        "text": "the pizza with \\(\\frac{4}{6}\\) left",
        "correct": false,
        "feedback": "Chose the pizza with \\(\\frac{4}{6}\\) left. Doubled only the bottom number of \\(\\frac{2}{3}\\), reached \\(\\frac{2}{6}\\), and set \\(\\frac{4}{6}\\) aside when it did not match. The top number doubles as well: \\(2 × 2 = 4\\) over \\(3 × 2 = 6\\).",
        "misconceptionId": "G4-EQUIV:d20-B"
      },
      {
        "text": "the pizza with \\(\\frac{11}{12}\\) left",
        "correct": true,
        "feedback": "Correct. \\(\\frac{2}{3}\\) with both numbers multiplied by \\(2\\) is \\(\\frac{4}{6}\\), and with both multiplied by \\(4\\) is \\(\\frac{8}{12}\\), so three pizzas have the same amount left; \\(\\frac{11}{12}\\) is \\(3\\) twelfths more than \\(\\frac{8}{12}\\)."
      },
      {
        "text": "the pizza with \\(\\frac{8}{12}\\) left",
        "correct": false,
        "feedback": "Chose the pizza with \\(\\frac{8}{12}\\) left. Doubled both numbers of \\(\\frac{4}{6}\\) to reach \\(\\frac{8}{12}\\) and read that doubling as twice as much pizza, which made \\(\\frac{8}{12}\\) look unlike the first two. Doubling both numbers leaves the amount alone: \\(2 × 4 = 8\\) and \\(3 × 4 = 12\\).",
        "misconceptionId": "G4-EQUIV:d20-D"
      }
    ],
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPAREFRAC:d20-A",
        "description": "Chose the pizza with \\(\\frac{2}{3}\\) left",
        "rootCause": "Fractions Compared by One Number Only — Compared the bottom numbers and chose \\(3\\) for being the smallest of them, treating the smallest bottom number as a different amount.",
        "remediation": "Doubling both numbers of \\(\\frac{2}{3}\\) gives \\(\\frac{4}{6}\\), so this pizza matches the second one."
      },
      {
        "misconceptionId": "G4-EQUIV:d20-B",
        "description": "Chose the pizza with \\(\\frac{4}{6}\\) left",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Doubled only the bottom number of \\(\\frac{2}{3}\\), reached \\(\\frac{2}{6}\\), and set \\(\\frac{4}{6}\\) aside when it did not match.",
        "remediation": "The top number doubles as well: \\(2 × 2 = 4\\) over \\(3 × 2 = 6\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d20-D",
        "description": "Chose the pizza with \\(\\frac{8}{12}\\) left",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Doubled both numbers of \\(\\frac{4}{6}\\) to reach \\(\\frac{8}{12}\\) and read that doubling as twice as much pizza, which made \\(\\frac{8}{12}\\) look unlike the first two.",
        "remediation": "Doubling both numbers leaves the amount alone: \\(2 × 4 = 8\\) and \\(3 × 4 = 12\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A measuring jug is divided into \\(10\\) equal steps from \\(0\\) at the bottom to \\(1\\) at the top. Pour X reaches \\(\\frac{2}{5}\\) of the jug, pour Y reaches the mark \\(3\\) steps above \\(0\\), and pour Z reaches \\(\\frac{1}{2}\\) of the jug. In what order do the three pours come, from the lowest level to the highest?",
    "options": [
      {
        "text": "X, then Y, then Z",
        "correct": false,
        "feedback": "Chose X, then Y, then Z. Read the top number of \\(\\frac{2}{5}\\) as a number of steps and placed pour X at \\(2\\) steps, below pour Y. \\(\\frac{2}{5}\\) of \\(10\\) steps is \\(4\\) steps, which stands above Y.",
        "misconceptionId": "G4-FRACLINE:d21-A"
      },
      {
        "text": "Z, then X, then Y",
        "correct": false,
        "feedback": "Chose Z, then X, then Y. Listed the pours from the highest level downwards. From the lowest level upwards the first pour is Y.",
        "misconceptionId": "G4-FRACLINE:d21-B"
      },
      {
        "text": "Y, then Z, then X",
        "correct": false,
        "feedback": "Chose Y, then Z, then X. Compared the bottom numbers of \\(\\frac{2}{5}\\) and \\(\\frac{1}{2}\\) and put X highest because \\(5\\) is bigger than \\(2\\). Fifths are smaller pieces than halves, and \\(\\frac{2}{5}\\) is \\(4\\) steps while \\(\\frac{1}{2}\\) is \\(5\\) steps.",
        "misconceptionId": "G4-COMPAREFRAC:d21-C"
      },
      {
        "text": "Y, then X, then Z",
        "correct": true,
        "feedback": "Correct. \\(\\frac{2}{5}\\) of \\(10\\) steps is \\(4\\) steps and \\(\\frac{1}{2}\\) of \\(10\\) steps is \\(5\\) steps, so from the lowest level the pours come Y at \\(3\\) steps, X at \\(4\\) steps, Z at \\(5\\) steps."
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d21-A",
        "description": "Chose X, then Y, then Z",
        "rootCause": "Number Line Steps Miscounted — Read the top number of \\(\\frac{2}{5}\\) as a number of steps and placed pour X at \\(2\\) steps, below pour Y.",
        "remediation": "\\(\\frac{2}{5}\\) of \\(10\\) steps is \\(4\\) steps, which stands above Y."
      },
      {
        "misconceptionId": "G4-FRACLINE:d21-B",
        "description": "Chose Z, then X, then Y",
        "rootCause": "Number Line Steps Miscounted — Listed the pours from the highest level downwards.",
        "remediation": "From the lowest level upwards the first pour is Y."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d21-C",
        "description": "Chose Y, then Z, then X",
        "rootCause": "Fractions Compared by One Number Only — Compared the bottom numbers of \\(\\frac{2}{5}\\) and \\(\\frac{1}{2}\\) and put X highest because \\(5\\) is bigger than \\(2\\).",
        "remediation": "Fifths are smaller pieces than halves, and \\(\\frac{2}{5}\\) is \\(4\\) steps while \\(\\frac{1}{2}\\) is \\(5\\) steps."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "Six ladoos are shared equally among \\(8\\) children. Each ladoo is first cut into \\(8\\) equal pieces. How many pieces does one child get?",
    "options": [
      {
        "text": "\\(2\\) pieces of ladoo",
        "correct": false,
        "feedback": "Chose \\(2\\) pieces of ladoo. Subtracted the six ladoos from the \\(8\\) children and gave that many pieces, \\(8\\) - \\(6 = 2\\). Counting pieces instead, \\(48\\) of them among \\(8\\) children is \\(6\\) each.",
        "misconceptionId": "G4-WRONGOP:d22-A"
      },
      {
        "text": "\\(3\\) pieces of ladoo",
        "correct": false,
        "feedback": "Chose \\(3\\) pieces of ladoo. Halved the ladoos before cutting them, so only \\(24\\) pieces were shared, \\(24 ÷ 8 = 3\\). All six ladoos are cut up, so \\(48 ÷ 8 = 6\\) pieces each.",
        "misconceptionId": "G4-INCOMPLETE:d22-B"
      },
      {
        "text": "\\(6\\) pieces of ladoo",
        "correct": true,
        "feedback": "Correct. Six ladoos cut into \\(8\\) pieces each make \\(48\\) pieces, and \\(48 ÷ 8 = 6\\) pieces for one child, which is \\(\\frac{6}{8}\\) of a ladoo."
      },
      {
        "text": "\\(48\\) pieces of ladoo",
        "correct": false,
        "feedback": "Chose \\(48\\) pieces of ladoo. Multiplied the six ladoos by the \\(8\\) pieces and gave every piece on the plate instead of one child's share, \\(6 × 8 = 48\\). One child gets \\(48 ÷ 8 = 6\\).",
        "misconceptionId": "G4-WRONGOP:d22-D"
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d22-A",
        "description": "Chose \\(2\\) pieces of ladoo",
        "rootCause": "Wrong Operation Substituted — Subtracted the six ladoos from the \\(8\\) children and gave that many pieces, \\(8\\) - \\(6 = 2\\).",
        "remediation": "Counting pieces instead, \\(48\\) of them among \\(8\\) children is \\(6\\) each."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d22-B",
        "description": "Chose \\(3\\) pieces of ladoo",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved the ladoos before cutting them, so only \\(24\\) pieces were shared, \\(24 ÷ 8 = 3\\).",
        "remediation": "All six ladoos are cut up, so \\(48 ÷ 8 = 6\\) pieces each."
      },
      {
        "misconceptionId": "G4-WRONGOP:d22-D",
        "description": "Chose \\(48\\) pieces of ladoo",
        "rootCause": "Wrong Operation Substituted — Multiplied the six ladoos by the \\(8\\) pieces and gave every piece on the plate instead of one child's share, \\(6 × 8 = 48\\).",
        "remediation": "One child gets \\(48 ÷ 8 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "The strips shown are two watermelons of the same size, each cut into equal slices. Strip A is the first watermelon, eaten from at lunch, and strip B is the second, eaten from in the evening. The shaded slices are the ones eaten. How much watermelon has been eaten in all? Give your answer as a fraction of one watermelon.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 168\" width=\"550\" height=\"168\" role=\"img\" aria-label=\"Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into equal parts, with some of the parts shaded teal, and any remaining parts white; strip B is divided into equal parts, with some of the parts shaded teal, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into equal parts, with some of the parts shaded teal, and any remaining parts white; strip B is divided into equal parts, with some of the parts shaded teal, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"168\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"A\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"16\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"290\" y=\"16\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"16\" width=\"120\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"290\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-bar\" data-fig=\"B\">\n<rect class=\"part t1\" x=\"50\" y=\"96\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"96\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"96\" width=\"120\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"96\" width=\"120\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"96\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"96\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"131\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{5}{4}\\)",
        "correct": true,
        "feedback": "Correct. Three slices are \\(\\frac{3}{4}\\) of a watermelon, so add the numerators and keep quarters: \\(3 + 2 = 5\\), giving \\(\\frac{5}{4}\\)."
      },
      {
        "text": "\\(\\frac{6}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{4}\\). Counted the first watermelon as finished \\((\\frac{4}{4})\\) and added the evening share to that, but only three of its four slices were eaten: \\(\\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}\\).",
        "misconceptionId": "G4-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Added the denominators as well as the numerators (\\(3 + 2 = 5\\) and \\(4 + 4 = 8\\)), but the slices stay quarters however many watermelons are cut, so \\(\\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}\\).",
        "misconceptionId": "G4-FRACADD:d23-C"
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Subtracted the evening share from the lunch share (\\(3\\) - \\(2 = 1\\)) instead of adding the two shares: \\(\\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}\\).",
        "misconceptionId": "G4-OPSWAP:d23-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d23-B",
        "description": "Chose \\(\\frac{6}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the first watermelon as finished \\((\\frac{4}{4})\\) and added the evening share to that, but only three of its four slices were eaten: \\(\\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-FRACADD:d23-C",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Denominators Added as Well as Numerators — Added the denominators as well as the numerators (\\(3 + 2 = 5\\) and \\(4 + 4 = 8\\)), but the slices stay quarters however many watermelons are cut, so \\(\\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}\\).",
        "remediation": "When the pieces are the same size, add or subtract the numerators and keep the denominator: 3/8 + 4/8 = 7/8."
      },
      {
        "misconceptionId": "G4-OPSWAP:d23-D",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the evening share from the lunch share (\\(3\\) - \\(2 = 1\\)) instead of adding the two shares: \\(\\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "A full over is \\(6\\) balls. Imran bowled \\(1\\frac{4}{6}\\) overs. Write \\(1\\frac{4}{6}\\) as an improper fraction.",
    "options": [
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Added the whole number \\(1\\) to the numerator \\(4\\) instead of multiplying it by the denominator, which leaves the \\(6\\) balls of the full over out of the count. One full over is \\(6\\) sixths, so \\(6 + 4 = 10\\) and the answer is \\(\\frac{10}{6}\\).",
        "misconceptionId": "G4-MIXED:d24-A"
      },
      {
        "text": "\\(\\frac{10}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) full over is \\(6\\) sixths, and \\(6 + 4 = 10\\) sixths, so \\(1\\frac{4}{6} = \\frac{10}{6}\\)."
      },
      {
        "text": "\\(\\frac{8}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{6}\\). Multiplied the \\(1\\) whole over by the numerator \\(4\\) rather than by the denominator \\(6\\), then added the \\(4\\) balls over: \\(4 + 4 = 8\\). The whole over must be multiplied by \\(6\\), so the answer is \\(\\frac{10}{6}\\).",
        "misconceptionId": "G4-MIXED:d24-C"
      },
      {
        "text": "\\(\\frac{16}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{16}{6}\\). Counted the \\(6\\) balls of the full over a second time, adding \\(6 + 6 + 4 = 16\\), although Imran bowled only one full over. One full over is \\(6\\) sixths, so the answer is \\(\\frac{10}{6}\\).",
        "misconceptionId": "G4-MIXED:d24-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d24-A",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Added the whole number \\(1\\) to the numerator \\(4\\) instead of multiplying it by the denominator, which leaves the \\(6\\) balls of the full over out of the count.",
        "remediation": "One full over is \\(6\\) sixths, so \\(6 + 4 = 10\\) and the answer is \\(\\frac{10}{6}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d24-C",
        "description": "Chose \\(\\frac{8}{6}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Multiplied the \\(1\\) whole over by the numerator \\(4\\) rather than by the denominator \\(6\\), then added the \\(4\\) balls over: \\(4 + 4 = 8\\).",
        "remediation": "The whole over must be multiplied by \\(6\\), so the answer is \\(\\frac{10}{6}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d24-D",
        "description": "Chose \\(\\frac{16}{6}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Counted the \\(6\\) balls of the full over a second time, adding \\(6 + 6 + 4 = 16\\), although Imran bowled only one full over.",
        "remediation": "One full over is \\(6\\) sixths, so the answer is \\(\\frac{10}{6}\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "The circle shown is a round chapati. Ravi puts ghee on some sections in the first step, and the circle shows these with one shading. He puts jaggery on more sections in the second step, shown with the other shading, and leaves the rest plain. What fraction of the chapati is plain?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"200\" height=\"200\" role=\"img\" aria-label=\"A circle; it is divided into equal parts, with some of the parts shaded teal and some shaded pale yellow, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; it is divided into equal parts, with some of the parts shaded teal and some shaded pale yellow, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"200\" height=\"200\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-pie\" data-fig=\"-\">\n<path class=\"part t1\" d=\"M 100.00 100.00 L 100.00 20.00 A 80 80 0 0 1 140.00 30.72 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 140.00 30.72 A 80 80 0 0 1 169.28 60.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 169.28 60.00 A 80 80 0 0 1 180.00 100.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t2\" d=\"M 100.00 100.00 L 180.00 100.00 A 80 80 0 0 1 169.28 140.00 Z\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t2\" d=\"M 100.00 100.00 L 169.28 140.00 A 80 80 0 0 1 140.00 169.28 Z\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t2\" d=\"M 100.00 100.00 L 140.00 169.28 A 80 80 0 0 1 100.00 180.00 Z\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t2\" d=\"M 100.00 100.00 L 100.00 180.00 A 80 80 0 0 1 60.00 169.28 Z\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 60.00 169.28 A 80 80 0 0 1 30.72 140.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 30.72 140.00 A 80 80 0 0 1 20.00 100.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 20.00 100.00 A 80 80 0 0 1 30.72 60.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 30.72 60.00 A 80 80 0 0 1 60.00 30.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 60.00 30.72 A 80 80 0 0 1 100.00 20.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 100.00 20.00 A 80 80 0 0 1 140.00 30.72 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 140.00 30.72 A 80 80 0 0 1 169.28 60.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 169.28 60.00 A 80 80 0 0 1 180.00 100.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h2\" d=\"M 100.00 100.00 L 180.00 100.00 A 80 80 0 0 1 169.28 140.00 Z\" fill=\"url(#h2)\"/>\n<path class=\"hatch h2\" d=\"M 100.00 100.00 L 169.28 140.00 A 80 80 0 0 1 140.00 169.28 Z\" fill=\"url(#h2)\"/>\n<path class=\"hatch h2\" d=\"M 100.00 100.00 L 140.00 169.28 A 80 80 0 0 1 100.00 180.00 Z\" fill=\"url(#h2)\"/>\n<path class=\"hatch h2\" d=\"M 100.00 100.00 L 100.00 180.00 A 80 80 0 0 1 60.00 169.28 Z\" fill=\"url(#h2)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Took the sections with jaggery off the total first and then wrote the plain sections over the \\(8\\) sections that were left, using those \\(8\\) as the total. The total stays at \\(12\\) sections: \\(\\frac{5}{12}\\).",
        "misconceptionId": "G4-FRACWHOLE:r1-A"
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 4 = 7\\) sections have a topping and \\(12\\) - \\(7 = 5\\) sections are plain, so \\(\\frac{5}{12}\\) of the chapati is plain."
      },
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7}\\). Wrote the \\(5\\) plain sections over the \\(7\\) sections that have a topping, comparing plain with topped instead of with the whole chapati. The total is every section of the chapati, so the plain part is \\(\\frac{5}{12}\\).",
        "misconceptionId": "G4-FRACWHOLE:r1-C"
      },
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\). Added the \\(3\\) ghee sections to the \\(4\\) jaggery sections and named the sections that have a topping instead of the plain ones. Take those \\(7\\) off the \\(12\\) and \\(5\\) sections are plain, or \\(\\frac{5}{12}\\).",
        "misconceptionId": "G4-WRONGOP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the plain fraction of a painted paper strip.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACWHOLE:r1-A",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Took the sections with jaggery off the total first and then wrote the plain sections over the \\(8\\) sections that were left, using those \\(8\\) as the total.",
        "remediation": "The total stays at \\(12\\) sections: \\(\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r1-C",
        "description": "Chose \\(\\frac{5}{7}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(5\\) plain sections over the \\(7\\) sections that have a topping, comparing plain with topped instead of with the whole chapati.",
        "remediation": "The total is every section of the chapati, so the plain part is \\(\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r1-D",
        "description": "Chose \\(\\frac{7}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) ghee sections to the \\(4\\) jaggery sections and named the sections that have a topping instead of the plain ones.",
        "remediation": "Take those \\(7\\) off the \\(12\\) and \\(5\\) sections are plain, or \\(\\frac{5}{12}\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "A cake is cut into \\(6\\) equal pieces, and \\(\\frac{5}{6}\\) of the cake is served. A cake of the same size is cut into smaller equal pieces, and the same amount served comes to \\(10\\) of them. How many equal pieces was the second cake cut into?",
    "options": [
      {
        "text": "\\(3\\) equal pieces of cake",
        "correct": false,
        "feedback": "Chose \\(3\\) equal pieces of cake. Halved the \\(6\\) because the top number had gone up, moving the bottom number down while the top number rose. Both numbers move the same way: \\(5 × 2 = 10\\), so \\(6 × 2 = 12\\) equal pieces of cake.",
        "misconceptionId": "G4-EQUIV:r2-A"
      },
      {
        "text": "\\(4\\) equal pieces of cake",
        "correct": false,
        "feedback": "Chose \\(4\\) equal pieces of cake. Subtracted the \\(6\\) pieces of the first cake from the \\(10\\) served pieces of the second and read the gap as the answer. A gap is not a bottom number; \\(6 × 2 = 12\\) equal pieces of cake.",
        "misconceptionId": "G4-OTHER:r2-B"
      },
      {
        "text": "\\(8\\) equal pieces of cake",
        "correct": false,
        "feedback": "Chose \\(8\\) equal pieces of cake. Added the multiplier to the \\(6\\) instead of multiplying by it, having found \\(10 ÷ 5 = 2\\). Multiplying is what keeps the amount the same: \\(6 × 2 = 12\\) equal pieces of cake.",
        "misconceptionId": "G4-EQUIV:r2-C"
      },
      {
        "text": "\\(12\\) equal pieces of cake",
        "correct": true,
        "feedback": "Correct. \\(10 ÷ 5 = 2\\), so both numbers of \\(\\frac{5}{6}\\) were multiplied by \\(2\\), and \\(6 × 2 = 12\\) equal pieces of cake."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the bands in a grey floor pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:r2-A",
        "description": "Chose \\(3\\) equal pieces of cake",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Halved the \\(6\\) because the top number had gone up, moving the bottom number down while the top number rose.",
        "remediation": "Both numbers move the same way: \\(5 × 2 = 10\\), so \\(6 × 2 = 12\\) equal pieces of cake."
      },
      {
        "misconceptionId": "G4-OTHER:r2-B",
        "description": "Chose \\(4\\) equal pieces of cake",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the \\(6\\) pieces of the first cake from the \\(10\\) served pieces of the second and read the gap as the answer.",
        "remediation": "A gap is not a bottom number; \\(6 × 2 = 12\\) equal pieces of cake."
      },
      {
        "misconceptionId": "G4-EQUIV:r2-C",
        "description": "Chose \\(8\\) equal pieces of cake",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added the multiplier to the \\(6\\) instead of multiplying by it, having found \\(10 ÷ 5 = 2\\).",
        "remediation": "Multiplying is what keeps the amount the same: \\(6 × 2 = 12\\) equal pieces of cake."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "Jump J lands at \\(\\frac{3}{4}\\) of a metre, jump K lands at \\(\\frac{5}{6}\\) of a metre and jump L lands at \\(\\frac{7}{12}\\) of a metre, in a long-jump sandpit marked from \\(0\\) m to \\(1\\) m. Starting at the \\(0\\) m end, in what order do the three landing marks come?",
    "options": [
      {
        "text": "J, then K, then L",
        "correct": false,
        "feedback": "Chose J, then K, then L. Wrote all three jumps over \\(12\\) but left the top numbers unchanged, comparing \\(\\frac{3}{12}\\), \\(\\frac{5}{12}\\) and \\(\\frac{7}{12}\\). Over \\(12\\) the jumps are J \\(\\frac{9}{12}\\), K \\(\\frac{10}{12}\\) and L \\(\\frac{7}{12}\\).",
        "misconceptionId": "G4-EQUIV:r3-A"
      },
      {
        "text": "K, then J, then L",
        "correct": false,
        "feedback": "Chose K, then J, then L. Measured how much each jump falls short of a metre, K short by \\(\\frac{1}{6}\\), J short by \\(\\frac{1}{4}\\) and L short by \\(\\frac{5}{12}\\), and took the jump short of the smallest piece to be the shortest jump. Falling short of less makes a jump longer, so K is the longest.",
        "misconceptionId": "G4-COMPAREFRAC:r3-B"
      },
      {
        "text": "L, then J, then K",
        "correct": true,
        "feedback": "Correct. Over \\(12\\) the jumps are L \\(\\frac{7}{12}\\), J \\(\\frac{9}{12}\\) and K \\(\\frac{10}{12}\\), so from the \\(0\\) m end they come L, J, K."
      },
      {
        "text": "L, then K, then J",
        "correct": false,
        "feedback": "Chose L, then K, then J. Ordered the jumps by their bottom numbers, \\(12\\), then \\(6\\), then \\(4\\), treating twelfths as the smallest fraction and quarters as the biggest whatever the top numbers are. Over \\(12\\) the jumps are \\(\\frac{7}{12}\\), \\(\\frac{10}{12}\\) and \\(\\frac{9}{12}\\).",
        "misconceptionId": "G4-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering three beads on a ribbon by their positions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:r3-A",
        "description": "Chose J, then K, then L",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Wrote all three jumps over \\(12\\) but left the top numbers unchanged, comparing \\(\\frac{3}{12}\\), \\(\\frac{5}{12}\\) and \\(\\frac{7}{12}\\).",
        "remediation": "Over \\(12\\) the jumps are J \\(\\frac{9}{12}\\), K \\(\\frac{10}{12}\\) and L \\(\\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:r3-B",
        "description": "Chose K, then J, then L",
        "rootCause": "Fractions Compared by One Number Only — Measured how much each jump falls short of a metre, K short by \\(\\frac{1}{6}\\), J short by \\(\\frac{1}{4}\\) and L short by \\(\\frac{5}{12}\\), and took the jump short of the smallest piece to be the shortest jump.",
        "remediation": "Falling short of less makes a jump longer, so K is the longest."
      },
      {
        "misconceptionId": "G4-OTHER:r3-D",
        "description": "Chose L, then K, then J",
        "rootCause": "Not Yet Grouped (Grade 4) — Ordered the jumps by their bottom numbers, \\(12\\), then \\(6\\), then \\(4\\), treating twelfths as the smallest fraction and quarters as the biggest whatever the top numbers are.",
        "remediation": "Over \\(12\\) the jumps are \\(\\frac{7}{12}\\), \\(\\frac{10}{12}\\) and \\(\\frac{9}{12}\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "\\(\\frac{3}{4}\\) of the \\(60\\) ladoos on a temple tray are made with ghee. How many of the ladoos on the tray are made with ghee?",
    "options": [
      {
        "text": "\\(45\\) ladoos",
        "correct": true,
        "feedback": "Correct. \\(60 ÷ 4 = 15\\) ladoos in one group, and \\(\\frac{3}{4}\\) is three of those groups, \\(15 × 3 = 45\\) ladoos."
      },
      {
        "text": "\\(15\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(15\\) ladoos. Counted the single group left over rather than the three groups the fraction asks for, \\(60\\) - \\(45 = 15\\). Three groups of \\(15\\) come to \\(45\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:r4-B"
      },
      {
        "text": "\\(5\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(5\\) ladoos. Turned the \\(3\\) and the \\(4\\) into \\(12\\) and cut the tray into \\(12\\) groups, \\(60 ÷ 12 = 5\\). Only the \\(4\\) makes groups, so \\(60 ÷ 4 = 15\\) and three groups are \\(45\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:r4-C"
      },
      {
        "text": "\\(56\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(56\\) ladoos. Read the \\(4\\) as ladoos to remove rather than the number of groups to make, \\(60\\) - \\(4 = 56\\). Four groups of \\(15\\) make three groups worth \\(45\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(\\frac{3}{4}\\) of the pages of a book.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:r4-B",
        "description": "Chose \\(15\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted the single group left over rather than the three groups the fraction asks for, \\(60\\) - \\(45 = 15\\).",
        "remediation": "Three groups of \\(15\\) come to \\(45\\) ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:r4-C",
        "description": "Chose \\(5\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Turned the \\(3\\) and the \\(4\\) into \\(12\\) and cut the tray into \\(12\\) groups, \\(60 ÷ 12 = 5\\).",
        "remediation": "Only the \\(4\\) makes groups, so \\(60 ÷ 4 = 15\\) and three groups are \\(45\\) ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:r4-D",
        "description": "Chose \\(56\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Read the \\(4\\) as ladoos to remove rather than the number of groups to make, \\(60\\) - \\(4 = 56\\).",
        "remediation": "Four groups of \\(15\\) make three groups worth \\(45\\) ladoos."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Plates of idlis each hold \\(8\\) idlis of the same size. Vikram eats \\(\\frac{5}{8}\\) of the idlis on one plate and then four idlis from a second plate. How much has he eaten in all? Give your answer as a fraction of one plate.",
    "options": [
      {
        "text": "\\(\\frac{7}{8}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\) of a plate. Counted the idlis still on the two plates ((\\(8\\) - \\(5\\)) + (\\(8\\) - \\(4\\)) = \\(7\\)) instead of the idlis eaten; he ate \\(\\frac{5}{8}\\) and \\(\\frac{4}{8}\\), so \\(5 + 4 = 9\\) eighths, giving \\(\\frac{9}{8}\\) of a plate.",
        "misconceptionId": "G4-WRONGOP:r5-A"
      },
      {
        "text": "\\(\\frac{9}{8}\\) of a plate",
        "correct": true,
        "feedback": "Correct. Four idlis are \\(\\frac{4}{8}\\) of a plate, so add the numerators and keep eighths: \\(5 + 4 = 9\\), giving \\(\\frac{9}{8}\\) of a plate."
      },
      {
        "text": "\\(\\frac{5}{4}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{4}\\) of a plate. Wrote the first helping of \\(5\\) idlis over the four idlis taken from the second plate instead of over the \\(8\\) idlis on one plate; both helpings are eighths, so \\(\\frac{5}{8} + \\frac{4}{8} = \\frac{9}{8}\\) of a plate.",
        "misconceptionId": "G4-FRACWHOLE:r5-C"
      },
      {
        "text": "\\(\\frac{1}{8}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\) of a plate. Subtracted the second helping from the first (\\(5\\) - \\(4 = 1\\)) instead of adding the two helpings: \\(\\frac{5}{8} + \\frac{4}{8} = \\frac{9}{8}\\) of a plate.",
        "misconceptionId": "G4-OPSWAP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding eight squares of chocolate to \\(\\frac{7}{12}\\) of a second bar.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r5-A",
        "description": "Chose \\(\\frac{7}{8}\\) of a plate",
        "rootCause": "Wrong Operation Substituted — Counted the idlis still on the two plates ((\\(8\\) - \\(5\\)) + (\\(8\\) - \\(4\\)) = \\(7\\)) instead of the idlis eaten; he ate \\(\\frac{5}{8}\\) and \\(\\frac{4}{8}\\), so \\(5 + 4 = 9\\) eighths, giving \\(\\frac{9}{8}\\) of a plate.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r5-C",
        "description": "Chose \\(\\frac{5}{4}\\) of a plate",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the first helping of \\(5\\) idlis over the four idlis taken from the second plate instead of over the \\(8\\) idlis on one plate; both helpings are eighths, so \\(\\frac{5}{8} + \\frac{4}{8} = \\frac{9}{8}\\) of a plate.",
        "remediation": "The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about."
      },
      {
        "misconceptionId": "G4-OPSWAP:r5-D",
        "description": "Chose \\(\\frac{1}{8}\\) of a plate",
        "rootCause": "Wrong Operation Substituted — Subtracted the second helping from the first (\\(5\\) - \\(4 = 1\\)) instead of adding the two helpings: \\(\\frac{5}{8} + \\frac{4}{8} = \\frac{9}{8}\\) of a plate.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "The strips shown are three tall water bottles of the same size, each marked in equal parts, and each shaded part is water Ravi has. Bottle A is full. Written as an improper fraction, how many bottles of water does he have in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 248\" width=\"550\" height=\"248\" role=\"img\" aria-label=\"Three strips of the same length, one above the other and lined up at the left, labelled A, B and C; strip A is divided into 10 equal parts, with some of the parts shaded teal, and any remaining parts white; strip B is divided into 10 equal parts, with some of the parts shaded teal, and any remaining parts white; strip C is divided into 10 equal parts, with some of the parts shaded teal, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Three strips of the same length, one above the other and lined up at the left, labelled A, B and C; strip A is divided into 10 equal parts, with some of the parts shaded teal, and any remaining parts white; strip B is divided into 10 equal parts, with some of the parts shaded teal, and any remaining parts white; strip C is divided into 10 equal parts, with some of the parts shaded teal, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"248\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"A\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"98\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"146\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"194\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"242\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"290\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"338\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"386\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"434\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"482\" y=\"16\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"98\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"146\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"194\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"242\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"290\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"338\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"386\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"434\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"482\" y=\"16\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-bar\" data-fig=\"B\">\n<rect class=\"part t1\" x=\"50\" y=\"96\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"98\" y=\"96\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"146\" y=\"96\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"194\" y=\"96\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"242\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"338\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"386\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"434\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"482\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"96\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"98\" y=\"96\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"146\" y=\"96\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"194\" y=\"96\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"131\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n<g class=\"fig fig-bar\" data-fig=\"C\">\n<rect class=\"part t1\" x=\"50\" y=\"176\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"98\" y=\"176\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"146\" y=\"176\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"194\" y=\"176\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"242\" y=\"176\" width=\"48\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"176\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"338\" y=\"176\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"386\" y=\"176\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"434\" y=\"176\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"482\" y=\"176\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"176\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"98\" y=\"176\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"146\" y=\"176\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"194\" y=\"176\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"242\" y=\"176\" width=\"48\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"211\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">C</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{19}{10}\\)",
        "correct": true,
        "feedback": "Correct. The full bottle is \\(10\\) tenths, \\(10 + 4 + 5 = 19\\) tenths in all, so this is \\(\\frac{19}{10}\\)."
      },
      {
        "text": "\\(\\frac{9}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{10}\\). Added only the \\(4\\) parts of bottle B and the \\(5\\) parts of bottle C, \\(4 + 5 = 9\\), and left the full bottle A out altogether. The full bottle is \\(10\\) tenths, so \\(10 + 4 + 5 = 19\\) and the answer is \\(\\frac{19}{10}\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-B"
      },
      {
        "text": "\\(\\frac{14}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{10}\\). Added the full bottle's \\(10\\) parts and the \\(4\\) parts of bottle B, but forgot the \\(5\\) parts of bottle C. All three bottles count, so \\(10 + 4 + 5 = 19\\) and the answer is \\(\\frac{19}{10}\\).",
        "misconceptionId": "G4-OTHER:r6-C"
      },
      {
        "text": "\\(\\frac{19}{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{19}{30}\\). Put the \\(19\\) water parts over all \\(30\\) parts of the three bottles, as if the water were part of one big bottle. Each bottle is \\(10\\) parts and the answer counts bottles, so it is \\(\\frac{19}{10}\\).",
        "misconceptionId": "G4-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing \\(1\\) full string and \\(5\\) loose beads as an improper fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r6-B",
        "description": "Chose \\(\\frac{9}{10}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the \\(4\\) parts of bottle B and the \\(5\\) parts of bottle C, \\(4 + 5 = 9\\), and left the full bottle A out altogether.",
        "remediation": "The full bottle is \\(10\\) tenths, so \\(10 + 4 + 5 = 19\\) and the answer is \\(\\frac{19}{10}\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r6-C",
        "description": "Chose \\(\\frac{14}{10}\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the full bottle's \\(10\\) parts and the \\(4\\) parts of bottle B, but forgot the \\(5\\) parts of bottle C.",
        "remediation": "All three bottles count, so \\(10 + 4 + 5 = 19\\) and the answer is \\(\\frac{19}{10}\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r6-D",
        "description": "Chose \\(\\frac{19}{30}\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Put the \\(19\\) water parts over all \\(30\\) parts of the three bottles, as if the water were part of one big bottle.",
        "remediation": "Each bottle is \\(10\\) parts and the answer counts bottles, so it is \\(\\frac{19}{10}\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "A roti is cut into \\(4\\) pieces. Three of the pieces are the same size, and the fourth piece covers as much as two of those small pieces. Ravi says each small piece is \\(\\frac{1}{4}\\) of the roti. Is Ravi right, and why?",
    "options": [
      {
        "text": "Yes. The roti is cut into \\(4\\) pieces, so each piece is \\(\\frac{1}{4}\\) of the roti.",
        "correct": false,
        "feedback": "Chose \"each piece is \\(\\frac{1}{4}\\)\". Counted the \\(4\\) pieces and named each one a quarter without weighing up that one piece is bigger than the rest. Quarters have to match: here the roti is \\(5\\) small pieces, so a small piece is \\(\\frac{1}{5}\\).",
        "misconceptionId": "G4-UNEQUAL:r7-A"
      },
      {
        "text": "No. Each small piece is \\(\\frac{1}{6}\\) of the roti, because the roti has \\(3\\) small pieces and the big piece counts as \\(3\\) more.",
        "correct": false,
        "feedback": "Chose \"each small piece is \\(\\frac{1}{6}\\)\". Counted the big piece as three small pieces rather than two, which makes \\(3 + 3 = 6\\) small pieces in all. The big piece matches two small ones, so the roti is \\(5\\) small pieces and each one is \\(\\frac{1}{5}\\).",
        "misconceptionId": "G4-UNEQUAL:r7-B"
      },
      {
        "text": "No. Each small piece is \\(\\frac{1}{8}\\) of the roti, because each of the \\(4\\) pieces can be cut in two, making \\(8\\) pieces.",
        "correct": false,
        "feedback": "Chose \"each small piece is \\(\\frac{1}{8}\\)\". Cut every one of the \\(4\\) pieces in two to reach \\(8\\) pieces, as a way of making the pieces match; cutting the big piece in two leaves two halves that are each still bigger than a small piece. The roti is \\(5\\) small pieces, so a small piece is \\(\\frac{1}{5}\\).",
        "misconceptionId": "G4-UNEQUAL:r7-C"
      },
      {
        "text": "No. The big piece matches two small ones, so the roti is \\(5\\) small pieces in all and each small piece is \\(\\frac{1}{5}\\).",
        "correct": true,
        "feedback": "Correct. The big piece covers as much as two small pieces, so measured in small pieces the roti is \\(3 + 2 = 5\\) and each small piece is \\(\\frac{1}{5}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the small sections of an unequally divided rangoli.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNEQUAL:r7-A",
        "description": "Chose Yes. The roti is cut into \\(4\\) pieces, so each piece is \\(\\frac{1}{4}\\) of the roti.",
        "rootCause": "Parts Not Checked for Equal Size — Counted the \\(4\\) pieces and named each one a quarter without weighing up that one piece is bigger than the rest.",
        "remediation": "Quarters have to match: here the roti is \\(5\\) small pieces, so a small piece is \\(\\frac{1}{5}\\)."
      },
      {
        "misconceptionId": "G4-UNEQUAL:r7-B",
        "description": "Chose No. Each small piece is \\(\\frac{1}{6}\\) of the roti, because the roti has \\(3\\) small pieces and the big piece counts as \\(3\\) more.",
        "rootCause": "Parts Not Checked for Equal Size — Counted the big piece as three small pieces rather than two, which makes \\(3 + 3 = 6\\) small pieces in all.",
        "remediation": "The big piece matches two small ones, so the roti is \\(5\\) small pieces and each one is \\(\\frac{1}{5}\\)."
      },
      {
        "misconceptionId": "G4-UNEQUAL:r7-C",
        "description": "Chose No. Each small piece is \\(\\frac{1}{8}\\) of the roti, because each of the \\(4\\) pieces can be cut in two, making \\(8\\) pieces.",
        "rootCause": "Parts Not Checked for Equal Size — Cut every one of the \\(4\\) pieces in two to reach \\(8\\) pieces, as a way of making the pieces match; cutting the big piece in two leaves two halves that are each still bigger than a small piece.",
        "remediation": "The roti is \\(5\\) small pieces, so a small piece is \\(\\frac{1}{5}\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "A verandah floor is laid in \\(3\\) equal bands, and \\(\\frac{2}{3}\\) of it is tiled in blue. The floor next door is the same size, and its blue part is \\(8\\) equal tiles of a smaller size. How many of those tiles cover the whole floor next door?",
    "options": [
      {
        "text": "\\(4\\) equal tiles",
        "correct": false,
        "feedback": "Chose \\(4\\) equal tiles. Divided the \\(8\\) blue tiles by the \\(2\\) on top of \\(\\frac{2}{3}\\), found the multiplier \\(4\\), and offered that as the number of tiles. The multiplier is for the bottom number: \\(3 × 4 = 12\\) equal tiles.",
        "misconceptionId": "G4-EQUIV:r8-A"
      },
      {
        "text": "\\(5\\) equal tiles",
        "correct": false,
        "feedback": "Chose \\(5\\) equal tiles. Took the \\(3\\) bands away from the \\(8\\) blue tiles and gave the difference as the answer. Taking away does not build an equivalent fraction; \\(2 × 4 = 8\\) means \\(3 × 4 = 12\\) equal tiles.",
        "misconceptionId": "G4-EQUIV:r8-B"
      },
      {
        "text": "\\(12\\) equal tiles",
        "correct": true,
        "feedback": "Correct. \\(8 ÷ 2 = 4\\), so both numbers of \\(\\frac{2}{3}\\) were multiplied by \\(4\\), and \\(3 × 4 = 12\\) equal tiles."
      },
      {
        "text": "\\(6\\) equal tiles",
        "correct": false,
        "feedback": "Chose \\(6\\) equal tiles. Multiplied the \\(3\\) bands by the \\(2\\) on top of \\(\\frac{2}{3}\\), using a number from the fraction itself in place of the multiplier. The multiplier is \\(8 ÷ 2 = 4\\), so the floor has \\(3 × 4 = 12\\) equal tiles.",
        "misconceptionId": "G4-EQUIV:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the slices of a pizza at a second table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:r8-A",
        "description": "Chose \\(4\\) equal tiles",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided the \\(8\\) blue tiles by the \\(2\\) on top of \\(\\frac{2}{3}\\), found the multiplier \\(4\\), and offered that as the number of tiles.",
        "remediation": "The multiplier is for the bottom number: \\(3 × 4 = 12\\) equal tiles."
      },
      {
        "misconceptionId": "G4-EQUIV:r8-B",
        "description": "Chose \\(5\\) equal tiles",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Took the \\(3\\) bands away from the \\(8\\) blue tiles and gave the difference as the answer.",
        "remediation": "Taking away does not build an equivalent fraction; \\(2 × 4 = 8\\) means \\(3 × 4 = 12\\) equal tiles."
      },
      {
        "misconceptionId": "G4-EQUIV:r8-D",
        "description": "Chose \\(6\\) equal tiles",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied the \\(3\\) bands by the \\(2\\) on top of \\(\\frac{2}{3}\\), using a number from the fraction itself in place of the multiplier.",
        "remediation": "The multiplier is \\(8 ÷ 2 = 4\\), so the floor has \\(3 × 4 = 12\\) equal tiles."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A ribbon from \\(0\\) at one end to \\(1\\) at the other is divided into \\(12\\) equal steps. Knot P is tied at \\(\\frac{5}{6}\\) of the ribbon, knot Q at the mark \\(7\\) steps from the \\(0\\) end, and knot R at \\(\\frac{3}{4}\\) of the ribbon. Starting from the \\(0\\) end, in what order do the three knots come?",
    "options": [
      {
        "text": "P, then R, then Q",
        "correct": false,
        "feedback": "Chose P, then R, then Q. Divided the \\(12\\) steps by each bottom number but never multiplied by the top number, placing P at \\(2\\) steps and R at \\(3\\) steps. \\(\\frac{5}{6}\\) of \\(12\\) steps is \\(10\\) steps and \\(\\frac{3}{4}\\) of \\(12\\) steps is \\(9\\) steps.",
        "misconceptionId": "G4-FRACLINE:r9-A"
      },
      {
        "text": "Q, then P, then R",
        "correct": false,
        "feedback": "Chose Q, then P, then R. Weighed how much each knot falls short of the whole ribbon, \\(\\frac{5}{6}\\) short by \\(\\frac{1}{6}\\) and \\(\\frac{3}{4}\\) short by \\(\\frac{1}{4}\\), and took the knot short of the smaller piece to be the lower knot. Falling short of less puts \\(\\frac{5}{6}\\) above \\(\\frac{3}{4}\\).",
        "misconceptionId": "G4-COMPAREFRAC:r9-B"
      },
      {
        "text": "R, then P, then Q",
        "correct": false,
        "feedback": "Chose R, then P, then Q. Read the top numbers of \\(\\frac{5}{6}\\) and \\(\\frac{3}{4}\\) as step counts, placing P at \\(5\\) steps and R at \\(3\\) steps. A top number counts sixths and quarters of the whole ribbon, not single steps.",
        "misconceptionId": "G4-FRACLINE:r9-C"
      },
      {
        "text": "Q, then R, then P",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{6}\\) of \\(12\\) steps is \\(10\\) steps and \\(\\frac{3}{4}\\) of \\(12\\) steps is \\(9\\) steps, so from the \\(0\\) end the knots come Q at \\(7\\) steps, R at \\(9\\) steps, P at \\(10\\) steps."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering three pours in a measuring jug by their levels.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:r9-A",
        "description": "Chose P, then R, then Q",
        "rootCause": "Number Line Steps Miscounted — Divided the \\(12\\) steps by each bottom number but never multiplied by the top number, placing P at \\(2\\) steps and R at \\(3\\) steps.",
        "remediation": "\\(\\frac{5}{6}\\) of \\(12\\) steps is \\(10\\) steps and \\(\\frac{3}{4}\\) of \\(12\\) steps is \\(9\\) steps."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:r9-B",
        "description": "Chose Q, then P, then R",
        "rootCause": "Fractions Compared by One Number Only — Weighed how much each knot falls short of the whole ribbon, \\(\\frac{5}{6}\\) short by \\(\\frac{1}{6}\\) and \\(\\frac{3}{4}\\) short by \\(\\frac{1}{4}\\), and took the knot short of the smaller piece to be the lower knot.",
        "remediation": "Falling short of less puts \\(\\frac{5}{6}\\) above \\(\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:r9-C",
        "description": "Chose R, then P, then Q",
        "rootCause": "Number Line Steps Miscounted — Read the top numbers of \\(\\frac{5}{6}\\) and \\(\\frac{3}{4}\\) as step counts, placing P at \\(5\\) steps and R at \\(3\\) steps.",
        "remediation": "A top number counts sixths and quarters of the whole ribbon, not single steps."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A book has \\(60\\) pages. \\(\\frac{5}{6}\\) of the pages have a picture on them. How many pages have a picture?",
    "options": [
      {
        "text": "\\(10\\) pages",
        "correct": false,
        "feedback": "Chose \\(10\\) pages. Divided the book into the \\(6\\) equal groups the bottom number asks for and handed over just one of them, \\(60 ÷ 6 = 10\\), when \\(\\frac{5}{6}\\) wants five. Five of those groups are \\(10 × 5 = 50\\) pages.",
        "misconceptionId": "G4-FRACQTY:r10-A"
      },
      {
        "text": "\\(12\\) pages",
        "correct": false,
        "feedback": "Chose \\(12\\) pages. Used the \\(5\\) above the line as the number of groups instead of the \\(6\\) below it, \\(60 ÷ 5 = 12\\). Six groups of \\(10\\) make five groups worth \\(50\\) pages.",
        "misconceptionId": "G4-FRACQTY:r10-B"
      },
      {
        "text": "\\(50\\) pages",
        "correct": true,
        "feedback": "Correct. \\(60 ÷ 6 = 10\\) pages in one group, and \\(\\frac{5}{6}\\) is five of those groups, \\(10 × 5 = 50\\) pages."
      },
      {
        "text": "\\(54\\) pages",
        "correct": false,
        "feedback": "Chose \\(54\\) pages. Knocked \\(6\\) pages off the book instead of cutting it into \\(6\\) equal groups, \\(60\\) - \\(6 = 54\\). Five groups of \\(10\\) pages hold \\(50\\) pictures.",
        "misconceptionId": "G4-FRACQTY:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(\\frac{5}{8}\\) of a jar of marbles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:r10-A",
        "description": "Chose \\(10\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided the book into the \\(6\\) equal groups the bottom number asks for and handed over just one of them, \\(60 ÷ 6 = 10\\), when \\(\\frac{5}{6}\\) wants five.",
        "remediation": "Five of those groups are \\(10 × 5 = 50\\) pages."
      },
      {
        "misconceptionId": "G4-FRACQTY:r10-B",
        "description": "Chose \\(12\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Used the \\(5\\) above the line as the number of groups instead of the \\(6\\) below it, \\(60 ÷ 5 = 12\\).",
        "remediation": "Six groups of \\(10\\) make five groups worth \\(50\\) pages."
      },
      {
        "misconceptionId": "G4-FRACQTY:r10-D",
        "description": "Chose \\(54\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Knocked \\(6\\) pages off the book instead of cutting it into \\(6\\) equal groups, \\(60\\) - \\(6 = 54\\).",
        "remediation": "Five groups of \\(10\\) pages hold \\(50\\) pictures."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "The circles shown are two chocolate tarts of the same size, each cut into equal slices. Circle A is the first tart, eaten from by Rehan at lunch, and circle B is the second tart, eaten from by him in the evening. The shaded slices are the ones he ate. How much tart has he eaten in all? Give your answer as a fraction of one tart.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 230\" width=\"420\" height=\"230\" role=\"img\" aria-label=\"Two circles of the same size, side by side, labelled A and B; circle A is divided into equal parts, with some of the parts shaded teal, and any remaining parts white; circle B is divided into equal parts, with some of the parts shaded teal, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two circles of the same size, side by side, labelled A and B; circle A is divided into equal parts, with some of the parts shaded teal, and any remaining parts white; circle B is divided into equal parts, with some of the parts shaded teal, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"420\" height=\"230\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-pie\" data-fig=\"A\">\n<path class=\"part t1\" d=\"M 100.00 130.00 L 100.00 50.00 A 80 80 0 0 1 169.28 90.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 169.28 90.00 A 80 80 0 0 1 169.28 170.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 169.28 170.00 A 80 80 0 0 1 100.00 210.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 100.00 210.00 A 80 80 0 0 1 30.72 170.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 30.72 170.00 A 80 80 0 0 1 30.72 90.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 30.72 90.00 A 80 80 0 0 1 100.00 50.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 100.00 50.00 A 80 80 0 0 1 169.28 90.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 169.28 90.00 A 80 80 0 0 1 169.28 170.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 169.28 170.00 A 80 80 0 0 1 100.00 210.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 100.00 210.00 A 80 80 0 0 1 30.72 170.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 30.72 170.00 A 80 80 0 0 1 30.72 90.00 Z\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"100.00\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-pie\" data-fig=\"B\">\n<path class=\"part t1\" d=\"M 320.00 130.00 L 320.00 50.00 A 80 80 0 0 1 389.28 90.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 320.00 130.00 L 389.28 90.00 A 80 80 0 0 1 389.28 170.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 320.00 130.00 L 389.28 170.00 A 80 80 0 0 1 320.00 210.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 320.00 130.00 L 320.00 210.00 A 80 80 0 0 1 250.72 170.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 250.72 170.00 A 80 80 0 0 1 250.72 90.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 250.72 90.00 A 80 80 0 0 1 320.00 50.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 320.00 130.00 L 320.00 50.00 A 80 80 0 0 1 389.28 90.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 320.00 130.00 L 389.28 90.00 A 80 80 0 0 1 389.28 170.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 320.00 130.00 L 389.28 170.00 A 80 80 0 0 1 320.00 210.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 320.00 130.00 L 320.00 210.00 A 80 80 0 0 1 250.72 170.00 Z\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"320.00\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{9}{12}\\) of a tart",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\) of a tart. Added the denominators as well as the numerators (\\(5 + 4 = 9\\) and \\(6 + 6 = 12\\)), but both helpings are counted in sixths of one tart, so \\(\\frac{5}{6} + \\frac{4}{6} = \\frac{9}{6}\\) of a tart.",
        "misconceptionId": "G4-FRACADD:r11-A"
      },
      {
        "text": "\\(\\frac{9}{6}\\) of a tart",
        "correct": true,
        "feedback": "Correct. Count \\(6\\) equal slices in each tart, \\(5\\) eaten from the first and \\(4\\) from the second, so add the numerators and keep sixths: \\(5 + 4 = 9\\), giving \\(\\frac{9}{6}\\) of a tart."
      },
      {
        "text": "\\(\\frac{3}{6}\\) of a tart",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\) of a tart. Counted the unshaded slices left on the two tarts \\((1 + 2 = 3)\\) instead of the shaded slices he ate; the slices eaten are \\(\\frac{5}{6} + \\frac{4}{6} = \\frac{9}{6}\\) of a tart.",
        "misconceptionId": "G4-WRONGOP:r11-C"
      },
      {
        "text": "\\(\\frac{6}{6}\\) of a tart",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{6}\\) of a tart. Stopped at one whole tart, treating one tart as the most a fraction can show, but slices from a second tart were eaten as well: \\(\\frac{5}{6} + \\frac{4}{6} = \\frac{9}{6}\\) of a tart.",
        "misconceptionId": "G4-WHOLECAP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding the shaded slices of one watermelon to those of a second watermelon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACADD:r11-A",
        "description": "Chose \\(\\frac{9}{12}\\) of a tart",
        "rootCause": "Denominators Added as Well as Numerators — Added the denominators as well as the numerators (\\(5 + 4 = 9\\) and \\(6 + 6 = 12\\)), but both helpings are counted in sixths of one tart, so \\(\\frac{5}{6} + \\frac{4}{6} = \\frac{9}{6}\\) of a tart.",
        "remediation": "When the pieces are the same size, add or subtract the numerators and keep the denominator: 3/8 + 4/8 = 7/8."
      },
      {
        "misconceptionId": "G4-WRONGOP:r11-C",
        "description": "Chose \\(\\frac{3}{6}\\) of a tart",
        "rootCause": "Wrong Operation Substituted — Counted the unshaded slices left on the two tarts \\((1 + 2 = 3)\\) instead of the shaded slices he ate; the slices eaten are \\(\\frac{5}{6} + \\frac{4}{6} = \\frac{9}{6}\\) of a tart.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WHOLECAP:r11-D",
        "description": "Chose \\(\\frac{6}{6}\\) of a tart",
        "rootCause": "Fraction Total Capped at One Whole — Stopped at one whole tart, treating one tart as the most a fraction can show, but slices from a second tart were eaten as well: \\(\\frac{5}{6} + \\frac{4}{6} = \\frac{9}{6}\\) of a tart.",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "It takes \\(12\\) spoons to fill a jar of mango pickle. Amma has \\(44\\) spoons of mango pickle. How many jars is this? Write it as a mixed number.",
    "options": [
      {
        "text": "\\(3\\frac{8}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(44\\) spoons at \\(12\\) spoons a jar is \\(\\frac{44}{12}\\) jars, and \\(44 ÷ 12 = 3\\) remainder \\(8\\), so Amma has \\(3\\frac{8}{12}\\) jars."
      },
      {
        "text": "\\(4\\frac{8}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{8}{12}\\). Raised the number of full jars by one and still wrote the \\(8\\) spoons over, counting \\(12\\) spoons Amma does not have. \\(3\\) jars take \\(36\\) spoons and \\(8\\) remain, so the answer is \\(3\\frac{8}{12}\\).",
        "misconceptionId": "G4-MIXED:r12-B"
      },
      {
        "text": "\\(8\\frac{3}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(8\\frac{3}{12}\\). Turned round the two numbers \\(44 ÷ 12\\) gives, putting the \\(8\\) spoons over in the place of the \\(3\\) full jars. Dividing \\(44\\) spoons into jars of \\(12\\) gives \\(3\\) jars and \\(8\\) spoons, so the answer is \\(3\\frac{8}{12}\\).",
        "misconceptionId": "G4-MIXED:r12-C"
      },
      {
        "text": "\\(12\\frac{8}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(12\\frac{8}{12}\\). Treated the \\(12\\) spoons needed to fill one jar as the number of jars, then wrote the \\(8\\) spoons over beside it. The \\(12\\) is the size of a jar, so the answer is \\(3\\frac{8}{12}\\).",
        "misconceptionId": "G4-MIXED:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing \\(23\\) balls as a mixed number of overs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:r12-B",
        "description": "Chose \\(4\\frac{8}{12}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Raised the number of full jars by one and still wrote the \\(8\\) spoons over, counting \\(12\\) spoons Amma does not have.",
        "remediation": "\\(3\\) jars take \\(36\\) spoons and \\(8\\) remain, so the answer is \\(3\\frac{8}{12}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:r12-C",
        "description": "Chose \\(8\\frac{3}{12}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Turned round the two numbers \\(44 ÷ 12\\) gives, putting the \\(8\\) spoons over in the place of the \\(3\\) full jars.",
        "remediation": "Dividing \\(44\\) spoons into jars of \\(12\\) gives \\(3\\) jars and \\(8\\) spoons, so the answer is \\(3\\frac{8}{12}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:r12-D",
        "description": "Chose \\(12\\frac{8}{12}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Treated the \\(12\\) spoons needed to fill one jar as the number of jars, then wrote the \\(8\\) spoons over beside it.",
        "remediation": "The \\(12\\) is the size of a jar, so the answer is \\(3\\frac{8}{12}\\)."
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
  title: "Fractions — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Equal parts and naming a fraction, fractions on a number line, comparing, adding and subtracting with the same denominator, equivalence, fractions of a quantity, and mixed numbers and proportion — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with questions that take two steps or use larger denominators. It is untimed. Write your working on paper before you choose. A fraction is written like 3/4. A mixed number is written like 1 3/4, meaning one whole and three quarters. An improper fraction like 7/4 is more than one whole. Some questions show a picture: look at the picture before you choose.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
