// Fractions — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch05-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch5FractionsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-5-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 1;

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
    "question": "A roti is cut in half and each half is cut into \\(3\\) equal pieces, making \\(6\\) equal pieces. Asha eats \\(1\\) piece and leaves the other \\(5\\) pieces on the plate. What fraction of the roti did Asha eat?",
    "options": [
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Named the half that the roti was cut into first, instead of the piece Asha ate, treating a single piece as a half of the roti. The roti ended up as \\(6\\) equal pieces and Asha ate \\(1\\) of them: \\(\\frac{1}{6}\\).",
        "misconceptionId": "G4-WRONGOP:w1-A"
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Wrote the \\(1\\) eaten piece over the \\(5\\) pieces still on the plate, using the pieces that remain as the total. The total is all \\(6\\) pieces of the roti, so the answer is \\(\\frac{1}{6}\\).",
        "misconceptionId": "G4-FRACWHOLE:w1-B"
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": true,
        "feedback": "Correct. The roti is \\(6\\) equal pieces and Asha ate \\(1\\) of them, so she ate \\(\\frac{1}{6}\\) of it."
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Counted the \\(5\\) pieces left on the plate, which is the part Asha did not eat. The question asks for what she ate: \\(1\\) piece out of \\(6\\), or \\(\\frac{1}{6}\\).",
        "misconceptionId": "G4-COUNT:w1-D"
      }
    ],
    "retryHint": "Count how many equal pieces the whole roti was cut into, then count how many of those pieces Asha ate.",
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w1-A",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — Named the half that the roti was cut into first, instead of the piece Asha ate, treating a single piece as a half of the roti.",
        "remediation": "The roti ended up as \\(6\\) equal pieces and Asha ate \\(1\\) of them: \\(\\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:w1-B",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(1\\) eaten piece over the \\(5\\) pieces still on the plate, using the pieces that remain as the total.",
        "remediation": "The total is all \\(6\\) pieces of the roti, so the answer is \\(\\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G4-COUNT:w1-D",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(5\\) pieces left on the plate, which is the part Asha did not eat.",
        "remediation": "The question asks for what she ate: \\(1\\) piece out of \\(6\\), or \\(\\frac{1}{6}\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "The strips shown are two copies of the same cake. Strip A shows the share Raju eats, and strip B shows the same cake cut into more equal pieces. How much of strip B would be shaded to match Raju's share?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 168\" width=\"550\" height=\"168\" role=\"img\" aria-label=\"Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 2 equal parts, with the first part from the left shaded teal, and the other part white; strip B is divided into equal parts, with none of the parts shaded\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 2 equal parts, with the first part from the left shaded teal, and the other part white; strip B is divided into equal parts, with none of the parts shaded</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"168\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"A\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"240\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"16\" width=\"240\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"240\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-bar\" data-fig=\"B\">\n<rect class=\"part t0\" x=\"50\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"110\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"170\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"230\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"350\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"470\" y=\"96\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"label\" x=\"26\" y=\"131\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\). Multiplied the bottom number \\(2\\) by \\(4\\) to reach \\(8\\) but left the \\(1\\) on top as it was, so only the bottom number grew. Both numbers are multiplied by \\(4\\), so \\(1 × 4 = 4\\) and \\(2 × 4 = 8\\), giving \\(\\frac{4}{8}\\).",
        "misconceptionId": "G4-EQUIV:w2-A"
      },
      {
        "text": "\\(\\frac{4}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(8 ÷ 2 = 4\\), so multiply both the top and the bottom of \\(\\frac{1}{2}\\) by \\(4\\), giving \\(1 × 4 = 4\\) and \\(2 × 4 = 8\\), which is \\(\\frac{4}{8}\\)."
      },
      {
        "text": "\\(\\frac{6}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{8}\\). Took the difference between the two bottom numbers, \\(8\\) - \\(2 = 6\\), and wrote it on top. A difference does not belong on top; multiplying both numbers of \\(\\frac{1}{2}\\) by \\(4\\) gives \\(\\frac{4}{8}\\).",
        "misconceptionId": "G4-EQUIV:w2-C"
      },
      {
        "text": "\\(\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\). Added \\(6\\) above and below the line, because \\(2 + 6 = 8\\) and \\(1 + 6 = 7\\). Adding the same number to both numbers makes a different share, while multiplying both by \\(4\\) keeps it, so \\(\\frac{4}{8}\\).",
        "misconceptionId": "G4-EQUIV:w2-D"
      }
    ],
    "retryHint": "Work out what the \\(2\\) was multiplied by to become \\(8\\), then do that same thing to the \\(1\\).",
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:w2-A",
        "description": "Chose \\(\\frac{1}{8}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied the bottom number \\(2\\) by \\(4\\) to reach \\(8\\) but left the \\(1\\) on top as it was, so only the bottom number grew.",
        "remediation": "Both numbers are multiplied by \\(4\\), so \\(1 × 4 = 4\\) and \\(2 × 4 = 8\\), giving \\(\\frac{4}{8}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:w2-C",
        "description": "Chose \\(\\frac{6}{8}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Took the difference between the two bottom numbers, \\(8\\) - \\(2 = 6\\), and wrote it on top.",
        "remediation": "A difference does not belong on top; multiplying both numbers of \\(\\frac{1}{2}\\) by \\(4\\) gives \\(\\frac{4}{8}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:w2-D",
        "description": "Chose \\(\\frac{7}{8}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(6\\) above and below the line, because \\(2 + 6 = 8\\) and \\(1 + 6 = 7\\).",
        "remediation": "Adding the same number to both numbers makes a different share, while multiplying both by \\(4\\) keeps it, so \\(\\frac{4}{8}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "The number line shown is a ribbon with \\(0\\) marked at one end and \\(1\\) marked at the other. The marks between the ends are labelled P, Q, R and S in order from the \\(0\\) end. Which mark is at \\(\\frac{2}{5}\\) of the ribbon?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 1 with equally spaced marks; point P is marked on the line; point Q is marked on the line; point R is marked on the line; point S is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 1 with equally spaced marks; point P is marked on the line; point Q is marked on the line; point R is marked on the line; point S is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"136.00\" y1=\"57\" x2=\"136.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.00\" y1=\"57\" x2=\"232.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"328.00\" y1=\"57\" x2=\"328.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"424.00\" y1=\"57\" x2=\"424.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<circle class=\"point\" cx=\"136.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"136.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">P</text>\n<circle class=\"point\" cx=\"232.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"232.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">Q</text>\n<circle class=\"point\" cx=\"328.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"328.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">R</text>\n<circle class=\"point\" cx=\"424.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"424.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">S</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "Mark Q",
        "correct": true,
        "feedback": "Correct. Each step is \\(\\frac{1}{5}\\) of the ribbon, so \\(\\frac{2}{5}\\) is \\(2\\) steps from \\(0\\), and the mark \\(2\\) steps from \\(0\\) is Q."
      },
      {
        "text": "Mark P",
        "correct": false,
        "feedback": "Chose Mark P. Counted the \\(0\\) end itself as the first mark, so the mark counted as the second was P, which stands only \\(1\\) step from \\(0\\). Two steps from \\(0\\) reach Q.",
        "misconceptionId": "G4-FRACLINE:w3-B"
      },
      {
        "text": "Mark R",
        "correct": false,
        "feedback": "Chose Mark R. Counted two marks in from the \\(1\\) end, reaching S and then R, instead of counting steps from the \\(0\\) end. A fraction on this ribbon is measured from \\(0\\).",
        "misconceptionId": "G4-FRACLINE:w3-C"
      },
      {
        "text": "The \\(1\\) mark at the far end",
        "correct": false,
        "feedback": "Chose the \\(1\\) mark at the far end. Counted \\(5\\) steps from the \\(0\\) end, taking the bottom number \\(5\\) of \\(\\frac{2}{5}\\) as the number of steps to walk along, which uses up the whole ribbon. The bottom number \\(5\\) counts the steps in the whole ribbon and the top number \\(2\\) counts the steps to walk, so the answer is Q.",
        "misconceptionId": "G4-FRACLINE:w3-D"
      }
    ],
    "retryHint": "Count the equal steps from the \\(0\\) end one at a time, and stop when you have counted as many steps as the top number of the fraction.",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:w3-B",
        "description": "Chose Mark P",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(0\\) end itself as the first mark, so the mark counted as the second was P, which stands only \\(1\\) step from \\(0\\).",
        "remediation": "Two steps from \\(0\\) reach Q."
      },
      {
        "misconceptionId": "G4-FRACLINE:w3-C",
        "description": "Chose Mark R",
        "rootCause": "Number Line Steps Miscounted — Counted two marks in from the \\(1\\) end, reaching S and then R, instead of counting steps from the \\(0\\) end.",
        "remediation": "A fraction on this ribbon is measured from \\(0\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:w3-D",
        "description": "Chose The \\(1\\) mark at the far end",
        "rootCause": "Number Line Steps Miscounted — Counted \\(5\\) steps from the \\(0\\) end, taking the bottom number \\(5\\) of \\(\\frac{2}{5}\\) as the number of steps to walk along, which uses up the whole ribbon.",
        "remediation": "The bottom number \\(5\\) counts the steps in the whole ribbon and the top number \\(2\\) counts the steps to walk, so the answer is Q."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A bag holds \\(24\\) ladoos. \\(\\frac{1}{2}\\) of them have a cashew on top. How many ladoos have a cashew?",
    "options": [
      {
        "text": "\\(6\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(6\\) ladoos. Halved the bag twice over, \\(24 ÷ 2 = 12\\) and then \\(12 ÷ 2 = 6\\), which is a quarter of it. One halving is the whole job, so \\(24 ÷ 2 = 12\\) ladoos.",
        "misconceptionId": "G4-DOUBLE:w4-A"
      },
      {
        "text": "\\(8\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(8\\) ladoos. Added the \\(1\\) and the \\(2\\) in \\(\\frac{1}{2}\\) and shared the bag into \\(3\\) equal groups, \\(24 ÷ 3 = 8\\). The \\(2\\) underneath says how many groups, so \\(24 ÷ 2 = 12\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:w4-B"
      },
      {
        "text": "\\(22\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(22\\) ladoos. Subtracted the \\(2\\) as if the fraction said take two away, \\(24\\) - \\(2 = 22\\). A fraction shares instead, so \\(24 ÷ 2 = 12\\) ladoos.",
        "misconceptionId": "G4-WRONGOP:w4-C"
      },
      {
        "text": "\\(12\\) ladoos",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{2}\\) means \\(2\\) equal groups, so \\(24 ÷ 2 = 12\\) ladoos."
      }
    ],
    "retryHint": "\\(\\frac{1}{2}\\) means two equal groups. Share all \\(24\\) ladoos into two groups and count what is in one group.",
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:w4-A",
        "description": "Chose \\(6\\) ladoos",
        "rootCause": "Number Counted Twice or Left Out — Halved the bag twice over, \\(24 ÷ 2 = 12\\) and then \\(12 ÷ 2 = 6\\), which is a quarter of it.",
        "remediation": "One halving is the whole job, so \\(24 ÷ 2 = 12\\) ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:w4-B",
        "description": "Chose \\(8\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the \\(1\\) and the \\(2\\) in \\(\\frac{1}{2}\\) and shared the bag into \\(3\\) equal groups, \\(24 ÷ 3 = 8\\).",
        "remediation": "The \\(2\\) underneath says how many groups, so \\(24 ÷ 2 = 12\\) ladoos."
      },
      {
        "misconceptionId": "G4-WRONGOP:w4-C",
        "description": "Chose \\(22\\) ladoos",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(2\\) as if the fraction said take two away, \\(24\\) - \\(2 = 22\\).",
        "remediation": "A fraction shares instead, so \\(24 ÷ 2 = 12\\) ladoos."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "The strip shown is a small bar of chocolate. Mira eats the parts shaded in the first step in the morning and the parts shaded in the second step after lunch. What fraction of the bar has she eaten in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red and some shaded light orange, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red and some shaded light orange, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"-\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"80\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"130\" y=\"16\" width=\"80\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"210\" y=\"16\" width=\"80\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"290\" y=\"16\" width=\"80\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"370\" y=\"16\" width=\"80\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"450\" y=\"16\" width=\"80\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"80\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h2\" x=\"130\" y=\"16\" width=\"80\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"210\" y=\"16\" width=\"80\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"290\" y=\"16\" width=\"80\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"370\" y=\"16\" width=\"80\" height=\"56\" fill=\"url(#h2)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{5}{12}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\) of the bar. Added the denominators as well as the numerators (\\(1 + 4 = 5\\) and \\(6 + 6 = 12\\)), but the squares stay the same size however many are eaten, so the denominator stays \\(6\\): \\(\\frac{1}{6} + \\frac{4}{6} = \\frac{5}{6}\\) of the bar.",
        "misconceptionId": "G4-FRACADD:w5-A"
      },
      {
        "text": "\\(\\frac{5}{6}\\) of the bar",
        "correct": true,
        "feedback": "Correct. Both helpings are sixths, so add the numerators and keep sixths: \\(1 + 4 = 5\\), giving \\(\\frac{5}{6}\\) of the bar."
      },
      {
        "text": "\\(\\frac{3}{6}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\) of the bar. Subtracted the morning helping from the afternoon helping (\\(4\\) - \\(1 = 3\\)) instead of putting the two helpings together; \"in all\" means add, so \\(\\frac{1}{6} + \\frac{4}{6} = \\frac{5}{6}\\) of the bar.",
        "misconceptionId": "G4-WRONGOP:w5-C"
      },
      {
        "text": "\\(\\frac{1}{4}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\) of the bar. Wrote the morning helping over the afternoon helping (\\(1\\) out of \\(4\\)) instead of over the \\(6\\) squares of the whole bar; both helpings are sixths, so \\(\\frac{1}{6} + \\frac{4}{6} = \\frac{5}{6}\\) of the bar.",
        "misconceptionId": "G4-FRACWHOLE:w5-D"
      }
    ],
    "retryHint": "Both helpings are counted in sixths; count how many sixths there are altogether and keep the answer in sixths.",
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACADD:w5-A",
        "description": "Chose \\(\\frac{5}{12}\\) of the bar",
        "rootCause": "Denominators Added as Well as Numerators — Added the denominators as well as the numerators (\\(1 + 4 = 5\\) and \\(6 + 6 = 12\\)), but the squares stay the same size however many are eaten, so the denominator stays \\(6\\): \\(\\frac{1}{6} + \\frac{4}{6} = \\frac{5}{6}\\) of the bar.",
        "remediation": "When the pieces are the same size, add or subtract the numerators and keep the denominator: 3/8 + 4/8 = 7/8."
      },
      {
        "misconceptionId": "G4-WRONGOP:w5-C",
        "description": "Chose \\(\\frac{3}{6}\\) of the bar",
        "rootCause": "Wrong Operation Substituted — Subtracted the morning helping from the afternoon helping (\\(4\\) - \\(1 = 3\\)) instead of putting the two helpings together; \"in all\" means add, so \\(\\frac{1}{6} + \\frac{4}{6} = \\frac{5}{6}\\) of the bar.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:w5-D",
        "description": "Chose \\(\\frac{1}{4}\\) of the bar",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the morning helping over the afternoon helping (\\(1\\) out of \\(4\\)) instead of over the \\(6\\) squares of the whole bar; both helpings are sixths, so \\(\\frac{1}{6} + \\frac{4}{6} = \\frac{5}{6}\\) of the bar.",
        "remediation": "The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "Amma measures pickle in jars. Each jar holds \\(3\\) equal bowls. Her leftover pickle comes to \\(\\frac{5}{3}\\) jars. Which mixed number is equal to \\(\\frac{5}{3}\\)?",
    "options": [
      {
        "text": "\\(1\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{2}{5}\\). Wrote the \\(2\\) leftover thirds over the numerator \\(5\\) rather than over the denominator \\(3\\), which changes the size of every part. Leftover parts keep the denominator \\(3\\), giving \\(1\\frac{2}{3}\\).",
        "misconceptionId": "G4-MIXED:w6-A"
      },
      {
        "text": "\\(2\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{3}\\). Swapped the two answers of \\(5 ÷ 3\\), so the \\(2\\) leftover thirds became whole jars and the single whole jar became thirds. The quotient \\(1\\) counts whole jars and the remainder \\(2\\) counts the thirds over, giving \\(1\\frac{2}{3}\\).",
        "misconceptionId": "G4-MIXED:w6-B"
      },
      {
        "text": "\\(1\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(5 ÷ 3 = 1\\) remainder \\(2\\), so \\(5\\) thirds fill \\(1\\) whole jar with \\(2\\) thirds over: \\(\\frac{5}{3} = 1\\frac{2}{3}\\)."
      },
      {
        "text": "\\(2\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{2}{3}\\). Rounded the \\(1\\) whole jar up to \\(2\\) and then kept the \\(2\\) leftover thirds as well, so the same pickle is counted twice. There is \\(1\\) full jar and \\(2\\) thirds over, giving \\(1\\frac{2}{3}\\).",
        "misconceptionId": "G4-MIXED:w6-D"
      }
    ],
    "retryHint": "Divide the numerator by the denominator; the quotient counts the whole jars and whatever is left over goes over the same denominator.",
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:w6-A",
        "description": "Chose \\(1\\frac{2}{5}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Wrote the \\(2\\) leftover thirds over the numerator \\(5\\) rather than over the denominator \\(3\\), which changes the size of every part.",
        "remediation": "Leftover parts keep the denominator \\(3\\), giving \\(1\\frac{2}{3}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:w6-B",
        "description": "Chose \\(2\\frac{1}{3}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Swapped the two answers of \\(5 ÷ 3\\), so the \\(2\\) leftover thirds became whole jars and the single whole jar became thirds.",
        "remediation": "The quotient \\(1\\) counts whole jars and the remainder \\(2\\) counts the thirds over, giving \\(1\\frac{2}{3}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:w6-D",
        "description": "Chose \\(2\\frac{2}{3}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Rounded the \\(1\\) whole jar up to \\(2\\) and then kept the \\(2\\) leftover thirds as well, so the same pickle is counted twice.",
        "remediation": "There is \\(1\\) full jar and \\(2\\) thirds over, giving \\(1\\frac{2}{3}\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "Four paper strips are folded and opened out: Strip P has \\(3\\) parts, two of them small and one large; Strip Q has \\(4\\) parts, all the same size; Strip R has \\(2\\) parts, one of them twice as long as the other; Strip S has \\(6\\) parts of three different sizes. Which strip is folded into equal parts?",
    "options": [
      {
        "text": "Strip P",
        "correct": false,
        "feedback": "Chose Strip P. Counted the \\(3\\) folded parts and took a strip with folds in it to be in equal parts without comparing the sizes; two of those parts are small and one is large. Equal parts are parts all of one size, which only Strip Q has.",
        "misconceptionId": "G4-UNEQUAL:w7-A"
      },
      {
        "text": "Strip S",
        "correct": false,
        "feedback": "Chose Strip S. Picked the strip with the most parts, reading more parts as more equal; those \\(6\\) parts come in three different sizes. The number of parts says nothing about their size: check the sizes.",
        "misconceptionId": "G4-UNEQUAL:w7-B"
      },
      {
        "text": "Strip R",
        "correct": false,
        "feedback": "Chose Strip R. Took the strip with \\(2\\) parts to be halves because two parts look like halves; one of its parts is twice as long as the other. Halves must match in size, and Strip R's parts do not.",
        "misconceptionId": "G4-UNEQUAL:w7-C"
      },
      {
        "text": "Strip Q",
        "correct": true,
        "feedback": "Correct. Strip Q's \\(4\\) parts are all the same size, so Strip Q is the strip folded into equal parts."
      }
    ],
    "retryHint": "Look at the size of the parts in each strip, not at how many parts the strip has.",
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNEQUAL:w7-A",
        "description": "Chose Strip P",
        "rootCause": "Parts Not Checked for Equal Size — Counted the \\(3\\) folded parts and took a strip with folds in it to be in equal parts without comparing the sizes; two of those parts are small and one is large.",
        "remediation": "Equal parts are parts all of one size, which only Strip Q has."
      },
      {
        "misconceptionId": "G4-UNEQUAL:w7-B",
        "description": "Chose Strip S",
        "rootCause": "Parts Not Checked for Equal Size — Picked the strip with the most parts, reading more parts as more equal; those \\(6\\) parts come in three different sizes.",
        "remediation": "The number of parts says nothing about their size: check the sizes."
      },
      {
        "misconceptionId": "G4-UNEQUAL:w7-C",
        "description": "Chose Strip R",
        "rootCause": "Parts Not Checked for Equal Size — Took the strip with \\(2\\) parts to be halves because two parts look like halves; one of its parts is twice as long as the other.",
        "remediation": "Halves must match in size, and Strip R's parts do not."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "In one of these pairs the two fractions name the same amount. Which pair is it?",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\) and \\(\\frac{2}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(1 × 2 = 2\\) and \\(4 × 2 = 8\\), so \\(\\frac{1}{4}\\) and \\(\\frac{2}{8}\\) name the same amount."
      },
      {
        "text": "\\(\\frac{1}{3}\\) and \\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\) and \\(\\frac{1}{6}\\). Doubled the bottom number only, reading \\(\\frac{1}{3}\\) as \\(\\frac{1}{6}\\) because \\(3 × 2 = 6\\) while the \\(1\\) on top stayed still. The top number doubles too, so \\(\\frac{1}{3}\\) names the same amount as \\(\\frac{2}{6}\\).",
        "misconceptionId": "G4-EQUIV:w8-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\) and \\(\\frac{2}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\) and \\(\\frac{2}{10}\\). Matched the two equal top numbers and let the bottom numbers go unchecked. When the top numbers are equal, the bigger bottom number means a smaller fraction, so \\(\\frac{2}{10}\\) is half of \\(\\frac{2}{5}\\).",
        "misconceptionId": "G4-COMPAREFRAC:w8-C"
      },
      {
        "text": "\\(\\frac{3}{4}\\) and \\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\) and \\(\\frac{4}{5}\\). Counted each fraction as one part short of a whole and called those two shortages a match. The missing part is a quarter in one and a fifth in the other, and a quarter is bigger, so \\(\\frac{3}{4}\\) is less than \\(\\frac{4}{5}\\).",
        "misconceptionId": "G4-COMPAREFRAC:w8-D"
      }
    ],
    "retryHint": "Take the first fraction of a pair, multiply its top and its bottom by the same number, and see whether you land on the second fraction.",
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:w8-B",
        "description": "Chose \\(\\frac{1}{3}\\) and \\(\\frac{1}{6}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Doubled the bottom number only, reading \\(\\frac{1}{3}\\) as \\(\\frac{1}{6}\\) because \\(3 × 2 = 6\\) while the \\(1\\) on top stayed still.",
        "remediation": "The top number doubles too, so \\(\\frac{1}{3}\\) names the same amount as \\(\\frac{2}{6}\\)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:w8-C",
        "description": "Chose \\(\\frac{2}{5}\\) and \\(\\frac{2}{10}\\)",
        "rootCause": "Fractions Compared by One Number Only — Matched the two equal top numbers and let the bottom numbers go unchecked.",
        "remediation": "When the top numbers are equal, the bigger bottom number means a smaller fraction, so \\(\\frac{2}{10}\\) is half of \\(\\frac{2}{5}\\)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:w8-D",
        "description": "Chose \\(\\frac{3}{4}\\) and \\(\\frac{4}{5}\\)",
        "rootCause": "Fractions Compared by One Number Only — Counted each fraction as one part short of a whole and called those two shortages a match.",
        "remediation": "The missing part is a quarter in one and a fifth in the other, and a quarter is bigger, so \\(\\frac{3}{4}\\) is less than \\(\\frac{4}{5}\\)."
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
    "question": "The circle shown is a rangoli. Ravi fills some of its sections with powder, and those sections are shaded. What fraction of the rangoli is shaded?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"200\" height=\"200\" role=\"img\" aria-label=\"A circle; it is divided into equal parts, with some of the parts shaded teal, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; it is divided into equal parts, with some of the parts shaded teal, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"200\" height=\"200\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-pie\" data-fig=\"-\">\n<path class=\"part t1\" d=\"M 100.00 100.00 L 100.00 20.00 A 80 80 0 0 1 169.28 60.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 169.28 60.00 A 80 80 0 0 1 169.28 140.00 Z\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 169.28 140.00 A 80 80 0 0 1 100.00 180.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 100.00 180.00 A 80 80 0 0 1 30.72 140.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 30.72 140.00 A 80 80 0 0 1 30.72 60.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 30.72 60.00 A 80 80 0 0 1 100.00 20.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 100.00 20.00 A 80 80 0 0 1 169.28 60.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 169.28 60.00 A 80 80 0 0 1 169.28 140.00 Z\" fill=\"url(#h1)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{2}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{4}\\). Wrote the \\(2\\) shaded sections over the \\(4\\) unshaded sections, using the unshaded sections as the total. The total is every section of the rangoli, so the shaded part is \\(\\frac{2}{6}\\).",
        "misconceptionId": "G4-FRACWHOLE:d1-A"
      },
      {
        "text": "\\(\\frac{2}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\) of the rangoli's \\(6\\) equal sections are shaded, so \\(\\frac{2}{6}\\) of the rangoli is shaded."
      },
      {
        "text": "\\(\\frac{2}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{8}\\). Added the \\(2\\) shaded sections onto the \\(6\\) sections of the rangoli and used \\(8\\) as the total. The \\(6\\) sections already include the shaded ones, so the answer is \\(\\frac{2}{6}\\).",
        "misconceptionId": "G4-FRACWHOLE:d1-C"
      },
      {
        "text": "\\(\\frac{4}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\). Counted the \\(4\\) unshaded sections, which is the part the question does not ask about. Shaded is what is wanted: \\(2\\) sections out of \\(6\\), or \\(\\frac{2}{6}\\).",
        "misconceptionId": "G4-COUNT:d1-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACWHOLE:d1-A",
        "description": "Chose \\(\\frac{2}{4}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(2\\) shaded sections over the \\(4\\) unshaded sections, using the unshaded sections as the total.",
        "remediation": "The total is every section of the rangoli, so the shaded part is \\(\\frac{2}{6}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d1-C",
        "description": "Chose \\(\\frac{2}{8}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Added the \\(2\\) shaded sections onto the \\(6\\) sections of the rangoli and used \\(8\\) as the total.",
        "remediation": "The \\(6\\) sections already include the shaded ones, so the answer is \\(\\frac{2}{6}\\)."
      },
      {
        "misconceptionId": "G4-COUNT:d1-D",
        "description": "Chose \\(\\frac{4}{6}\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(4\\) unshaded sections, which is the part the question does not ask about.",
        "remediation": "Shaded is what is wanted: \\(2\\) sections out of \\(6\\), or \\(\\frac{2}{6}\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "The pizza at the first table is cut into \\(4\\) equal slices, and Anu takes \\(\\frac{1}{4}\\) of it. At the second table a pizza of the same size is cut into \\(8\\) equal slices. How much of the second pizza matches Anu's share?",
    "options": [
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Added \\(4\\) to the top and \\(4\\) to the bottom, since the bottom needed \\(4\\) more to become \\(8\\). Equivalence is built by multiplying, not by adding, so \\(1 × 2 = 2\\) over \\(4 × 2 = 8\\) gives \\(\\frac{2}{8}\\).",
        "misconceptionId": "G4-EQUIV:d2-A"
      },
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\). Counted the \\(3\\) slices Anu does not take, because \\(4\\) - \\(1 = 3\\), and wrote that count over \\(8\\). The slice she does take is wanted, and \\(1 × 2 = 2\\), so the answer is \\(\\frac{2}{8}\\).",
        "misconceptionId": "G4-FRACWHOLE:d2-B"
      },
      {
        "text": "\\(\\frac{4}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{8}\\). Subtracted \\(4\\) from \\(8\\) and used the answer as the top number, because the bottom number grew by \\(4\\). A fraction keeps its value when both numbers are multiplied by \\(2\\), so \\(1 × 2 = 2\\) over \\(4 × 2 = 8\\).",
        "misconceptionId": "G4-EQUIV:d2-C"
      },
      {
        "text": "\\(\\frac{2}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(8 ÷ 4 = 2\\), so multiply both numbers of \\(\\frac{1}{4}\\) by \\(2\\), giving \\(1 × 2 = 2\\) and \\(4 × 2 = 8\\), which is \\(\\frac{2}{8}\\)."
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d2-A",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(4\\) to the top and \\(4\\) to the bottom, since the bottom needed \\(4\\) more to become \\(8\\).",
        "remediation": "Equivalence is built by multiplying, not by adding, so \\(1 × 2 = 2\\) over \\(4 × 2 = 8\\) gives \\(\\frac{2}{8}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d2-B",
        "description": "Chose \\(\\frac{3}{8}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the \\(3\\) slices Anu does not take, because \\(4\\) - \\(1 = 3\\), and wrote that count over \\(8\\).",
        "remediation": "The slice she does take is wanted, and \\(1 × 2 = 2\\), so the answer is \\(\\frac{2}{8}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d2-C",
        "description": "Chose \\(\\frac{4}{8}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Subtracted \\(4\\) from \\(8\\) and used the answer as the top number, because the bottom number grew by \\(4\\).",
        "remediation": "A fraction keeps its value when both numbers are multiplied by \\(2\\), so \\(1 × 2 = 2\\) over \\(4 × 2 = 8\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A measuring jug is marked \\(0\\) at the bottom and \\(1\\) at the top, with equal marks dividing it into \\(12\\) equal steps. The mark \\(5\\) steps above \\(0\\) is labelled K. What fraction of the jug does K show?",
    "options": [
      {
        "text": "\\(\\frac{4}{12}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{12}\\) of the jug. Counted only the marks standing between \\(0\\) and K and left K's own mark out, which gives \\(4\\) instead of \\(5\\). K stands \\(5\\) steps above \\(0\\).",
        "misconceptionId": "G4-FRACLINE:d3-A"
      },
      {
        "text": "\\(\\frac{6}{12}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{12}\\) of the jug. Counted the \\(0\\) line as the first line and K as the sixth line, counting lines instead of the steps between them. There are \\(5\\) steps from \\(0\\) up to K.",
        "misconceptionId": "G4-FRACLINE:d3-B"
      },
      {
        "text": "\\(\\frac{5}{12}\\) of the jug",
        "correct": true,
        "feedback": "Correct. The jug has \\(12\\) equal steps and K is \\(5\\) steps above \\(0\\), so K shows \\(\\frac{5}{12}\\) of the jug."
      },
      {
        "text": "\\(\\frac{7}{12}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\) of the jug. Counted the steps downwards from the \\(1\\) mark to K, \\(12 − 5 = 7\\), instead of upwards from \\(0\\). The fraction at a mark counts the steps up from \\(0\\).",
        "misconceptionId": "G4-FRACLINE:d3-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d3-A",
        "description": "Chose \\(\\frac{4}{12}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted only the marks standing between \\(0\\) and K and left K's own mark out, which gives \\(4\\) instead of \\(5\\).",
        "remediation": "K stands \\(5\\) steps above \\(0\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:d3-B",
        "description": "Chose \\(\\frac{6}{12}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(0\\) line as the first line and K as the sixth line, counting lines instead of the steps between them.",
        "remediation": "There are \\(5\\) steps from \\(0\\) up to K."
      },
      {
        "misconceptionId": "G4-FRACLINE:d3-D",
        "description": "Chose \\(\\frac{7}{12}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted the steps downwards from the \\(1\\) mark to K, \\(12 − 5 = 7\\), instead of upwards from \\(0\\).",
        "remediation": "The fraction at a mark counts the steps up from \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "There are \\(20\\) marbles in a jar. Nikhil takes \\(\\frac{1}{4}\\) of them. How many marbles does Nikhil take?",
    "options": [
      {
        "text": "\\(5\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{4}\\) means \\(4\\) equal groups, so \\(20 ÷ 4 = 5\\) marbles."
      },
      {
        "text": "\\(10\\) marbles",
        "correct": false,
        "feedback": "Chose \\(10\\) marbles. Took two of the four equal groups when \\(\\frac{1}{4}\\) points to just one of them, \\(20 ÷ 4 = 5\\) and then \\(5 + 5 = 10\\). Nikhil takes a single group of \\(5\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d4-B"
      },
      {
        "text": "\\(15\\) marbles",
        "correct": false,
        "feedback": "Chose \\(15\\) marbles. Counted the marbles still in the jar once Nikhil's group was out, \\(20\\) - \\(5 = 15\\). His group is the answer, \\(20 ÷ 4 = 5\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d4-C"
      },
      {
        "text": "\\(16\\) marbles",
        "correct": false,
        "feedback": "Chose \\(16\\) marbles. Lifted \\(4\\) marbles out of the jar instead of making \\(4\\) equal groups, \\(20\\) - \\(4 = 16\\). Making the groups gives \\(20 ÷ 4 = 5\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d4-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d4-B",
        "description": "Chose \\(10\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took two of the four equal groups when \\(\\frac{1}{4}\\) points to just one of them, \\(20 ÷ 4 = 5\\) and then \\(5 + 5 = 10\\).",
        "remediation": "Nikhil takes a single group of \\(5\\) marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:d4-C",
        "description": "Chose \\(15\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted the marbles still in the jar once Nikhil's group was out, \\(20\\) - \\(5 = 15\\).",
        "remediation": "His group is the answer, \\(20 ÷ 4 = 5\\) marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:d4-D",
        "description": "Chose \\(16\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Lifted \\(4\\) marbles out of the jar instead of making \\(4\\) equal groups, \\(20\\) - \\(4 = 16\\).",
        "remediation": "Making the groups gives \\(20 ÷ 4 = 5\\) marbles."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "The counters shown are the idlis on a plate, all the same size. Nithya eats the idlis shaded in the first step and her brother eats the idlis shaded in the second step. What fraction of the idlis on the plate have the two of them eaten in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 92\" width=\"190\" height=\"92\" role=\"img\" aria-label=\"A grid of round counters; it has counters arranged in rows, with some of the counters coloured brick red and some coloured light orange, and any remaining counters plain\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A grid of round counters; it has counters arranged in rows, with some of the counters coloured brick red and some coloured light orange, and any remaining counters plain</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"92\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-set\" data-fig=\"-\">\n<circle class=\"counter t1\" cx=\"65\" cy=\"31\" r=\"12\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<circle class=\"counter t1\" cx=\"95\" cy=\"31\" r=\"12\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<circle class=\"counter t1\" cx=\"125\" cy=\"31\" r=\"12\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<circle class=\"counter t2\" cx=\"155\" cy=\"31\" r=\"12\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<circle class=\"counter t2\" cx=\"65\" cy=\"61\" r=\"12\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<circle class=\"counter t2\" cx=\"95\" cy=\"61\" r=\"12\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<circle class=\"counter t2\" cx=\"125\" cy=\"61\" r=\"12\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<circle class=\"counter t0\" cx=\"155\" cy=\"61\" r=\"12\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<circle class=\"hatch h1\" cx=\"65\" cy=\"31\" r=\"12\" fill=\"url(#h1)\"/>\n<circle class=\"hatch h1\" cx=\"95\" cy=\"31\" r=\"12\" fill=\"url(#h1)\"/>\n<circle class=\"hatch h1\" cx=\"125\" cy=\"31\" r=\"12\" fill=\"url(#h1)\"/>\n<circle class=\"hatch h2\" cx=\"155\" cy=\"31\" r=\"12\" fill=\"url(#h2)\"/>\n<circle class=\"hatch h2\" cx=\"65\" cy=\"61\" r=\"12\" fill=\"url(#h2)\"/>\n<circle class=\"hatch h2\" cx=\"95\" cy=\"61\" r=\"12\" fill=\"url(#h2)\"/>\n<circle class=\"hatch h2\" cx=\"125\" cy=\"61\" r=\"12\" fill=\"url(#h2)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{1}{8}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\) of the idlis on the plate. Subtracted Nithya's share from her brother's share (\\(4\\) - \\(3 = 1\\)) instead of adding the two shares; both shares are eighths, so \\(\\frac{3}{8} + \\frac{4}{8} = \\frac{7}{8}\\) of the idlis on the plate.",
        "misconceptionId": "G4-OPSWAP:d5-A"
      },
      {
        "text": "\\(\\frac{2}{8}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{8}\\) of the idlis on the plate. Counted the two eaters and wrote \\(2\\) over the \\(8\\) idlis on the plate instead of counting how many eighths were eaten; \\(\\frac{3}{8} + \\frac{4}{8} = \\frac{7}{8}\\) of the idlis on the plate.",
        "misconceptionId": "G4-FRACWHOLE:d5-B"
      },
      {
        "text": "\\(\\frac{3}{4}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\) of the idlis on the plate. Wrote Nithya's \\(3\\) eighths over her brother's \\(4\\) eighths instead of over the \\(8\\) idlis on the plate; the denominator counts the idlis on the whole plate, so \\(\\frac{3}{8} + \\frac{4}{8} = \\frac{7}{8}\\) of the idlis on the plate.",
        "misconceptionId": "G4-FRACWHOLE:d5-C"
      },
      {
        "text": "\\(\\frac{7}{8}\\) of the idlis on the plate",
        "correct": true,
        "feedback": "Correct. Both shares are eighths, so add the numerators and keep eighths: \\(3 + 4 = 7\\), giving \\(\\frac{7}{8}\\) of the idlis on the plate."
      }
    ],
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d5-A",
        "description": "Chose \\(\\frac{1}{8}\\) of the idlis on the plate",
        "rootCause": "Wrong Operation Substituted — Subtracted Nithya's share from her brother's share (\\(4\\) - \\(3 = 1\\)) instead of adding the two shares; both shares are eighths, so \\(\\frac{3}{8} + \\frac{4}{8} = \\frac{7}{8}\\) of the idlis on the plate.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d5-B",
        "description": "Chose \\(\\frac{2}{8}\\) of the idlis on the plate",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the two eaters and wrote \\(2\\) over the \\(8\\) idlis on the plate instead of counting how many eighths were eaten; \\(\\frac{3}{8} + \\frac{4}{8} = \\frac{7}{8}\\) of the idlis on the plate.",
        "remediation": "The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d5-C",
        "description": "Chose \\(\\frac{3}{4}\\) of the idlis on the plate",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote Nithya's \\(3\\) eighths over her brother's \\(4\\) eighths instead of over the \\(8\\) idlis on the plate; the denominator counts the idlis on the whole plate, so \\(\\frac{3}{8} + \\frac{4}{8} = \\frac{7}{8}\\) of the idlis on the plate.",
        "remediation": "The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "The strips shown are two small water bottles of the same size, each marked in equal parts. The shaded parts are the water Ravi pours out. Written as a mixed number, how many bottles of water does he pour out?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 168\" width=\"550\" height=\"168\" role=\"img\" aria-label=\"Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 4 equal parts, with some of the parts shaded teal, and any remaining parts white; strip B is divided into 4 equal parts, with some of the parts shaded teal, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 4 equal parts, with some of the parts shaded teal, and any remaining parts white; strip B is divided into 4 equal parts, with some of the parts shaded teal, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"168\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"A\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"16\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"290\" y=\"16\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"410\" y=\"16\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"290\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"410\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-bar\" data-fig=\"B\">\n<rect class=\"part t1\" x=\"50\" y=\"96\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"96\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"290\" y=\"96\" width=\"120\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"96\" width=\"120\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"96\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"96\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"290\" y=\"96\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"131\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{4}\\). Counted \\(7\\) quarters and put the remainder of \\(7 ÷ 4\\) where the quotient belongs, so \\(3\\) leftover quarters were read as full bottles and \\(1\\) full bottle as quarters. Dividing gives \\(1\\) full bottle with \\(3\\) quarters over, so the answer is \\(1\\frac{3}{4}\\).",
        "misconceptionId": "G4-MIXED:d6-A"
      },
      {
        "text": "\\(1\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. One strip is full and the other has \\(3\\) parts shaded, so \\(7\\) quarters fill \\(1\\) whole bottle with \\(3\\) quarters over: \\(7 ÷ 4 = 1\\) remainder \\(3\\), so \\(\\frac{7}{4} = 1\\frac{3}{4}\\)."
      },
      {
        "text": "\\(1\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{8}\\). Added the \\(4\\) quarters of the full bottle to the \\(4\\) parts of the next bottle and wrote the \\(3\\) leftover parts out of \\(8\\). Each part is still one quarter of a single bottle, so the answer is \\(1\\frac{3}{4}\\).",
        "misconceptionId": "G4-MIXED:d6-C"
      },
      {
        "text": "\\(4\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{3}{4}\\). Read the denominator \\(4\\) as the number of full bottles and left the \\(3\\) leftover quarters beside it. The \\(4\\) gives the size of the parts, not a count of bottles, so the answer is \\(1\\frac{3}{4}\\).",
        "misconceptionId": "G4-MIXED:d6-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d6-A",
        "description": "Chose \\(3\\frac{1}{4}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Counted \\(7\\) quarters and put the remainder of \\(7 ÷ 4\\) where the quotient belongs, so \\(3\\) leftover quarters were read as full bottles and \\(1\\) full bottle as quarters.",
        "remediation": "Dividing gives \\(1\\) full bottle with \\(3\\) quarters over, so the answer is \\(1\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d6-C",
        "description": "Chose \\(1\\frac{3}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Added the \\(4\\) quarters of the full bottle to the \\(4\\) parts of the next bottle and wrote the \\(3\\) leftover parts out of \\(8\\).",
        "remediation": "Each part is still one quarter of a single bottle, so the answer is \\(1\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d6-D",
        "description": "Chose \\(4\\frac{3}{4}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Read the denominator \\(4\\) as the number of full bottles and left the \\(3\\) leftover quarters beside it.",
        "remediation": "The \\(4\\) gives the size of the parts, not a count of bottles, so the answer is \\(1\\frac{3}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "Four rotis are each cut into \\(4\\) pieces: Roti A has \\(4\\) pieces of the same size; Roti B has \\(2\\) big pieces and \\(2\\) small pieces; Roti C has \\(1\\) big piece and \\(3\\) small pieces of the same size; Roti D has \\(4\\) wedge-shaped pieces, no two of them the same size. Which roti is cut into quarters?",
    "options": [
      {
        "text": "Roti A",
        "correct": true,
        "feedback": "Correct. All \\(4\\) of Roti A's pieces are the same size, so each piece is a quarter of that roti."
      },
      {
        "text": "Roti B",
        "correct": false,
        "feedback": "Chose Roti B. Paired the \\(2\\) big pieces with the \\(2\\) small pieces and read two matching pairs as quarters, because there are \\(4\\) pieces in all. Quarters are \\(4\\) pieces of one size, as on Roti A.",
        "misconceptionId": "G4-UNEQUAL:d7-B"
      },
      {
        "text": "Roti C",
        "correct": false,
        "feedback": "Chose Roti C. Looked at the \\(3\\) small pieces that match and read three matching pieces as quarters, leaving the big piece out of the check. Every one of the \\(4\\) pieces has to match.",
        "misconceptionId": "G4-UNEQUAL:d7-C"
      },
      {
        "text": "Roti D",
        "correct": false,
        "feedback": "Chose Roti D. Matched the \\(4\\) pieces by their wedge shape and read one shape as one size, leaving the widths unchecked; no two of its pieces are the same size. Quarters must match in size and not only in shape.",
        "misconceptionId": "G4-UNEQUAL:d7-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNEQUAL:d7-B",
        "description": "Chose Roti B",
        "rootCause": "Parts Not Checked for Equal Size — Paired the \\(2\\) big pieces with the \\(2\\) small pieces and read two matching pairs as quarters, because there are \\(4\\) pieces in all.",
        "remediation": "Quarters are \\(4\\) pieces of one size, as on Roti A."
      },
      {
        "misconceptionId": "G4-UNEQUAL:d7-C",
        "description": "Chose Roti C",
        "rootCause": "Parts Not Checked for Equal Size — Looked at the \\(3\\) small pieces that match and read three matching pieces as quarters, leaving the big piece out of the check.",
        "remediation": "Every one of the \\(4\\) pieces has to match."
      },
      {
        "misconceptionId": "G4-UNEQUAL:d7-D",
        "description": "Chose Roti D",
        "rootCause": "Parts Not Checked for Equal Size — Matched the \\(4\\) pieces by their wedge shape and read one shape as one size, leaving the widths unchecked; no two of its pieces are the same size.",
        "remediation": "Quarters must match in size and not only in shape."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "The strips shown are the same hall floor in two patterns. Strip A shows how much of the floor is shaded in the first pattern, and strip B lays the same floor in more equal strips. How much of strip B must be shaded to match strip A?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 168\" width=\"550\" height=\"168\" role=\"img\" aria-label=\"Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 5 equal parts, with the first 2 parts from the left shaded teal, and the other 3 parts white; strip B is divided into equal parts, with none of the parts shaded\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 5 equal parts, with the first 2 parts from the left shaded teal, and the other 3 parts white; strip B is divided into equal parts, with none of the parts shaded</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"168\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"A\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"96\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"146\" y=\"16\" width=\"96\" height=\"56\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"242\" y=\"16\" width=\"96\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"338\" y=\"16\" width=\"96\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"434\" y=\"16\" width=\"96\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"96\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"146\" y=\"16\" width=\"96\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-bar\" data-fig=\"B\">\n<rect class=\"part t0\" x=\"50\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"98\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"146\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"194\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"242\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"338\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"386\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"434\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"482\" y=\"96\" width=\"48\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"label\" x=\"26\" y=\"131\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{2}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{10}\\). Multiplied the bottom number \\(5\\) by \\(2\\) and copied the \\(2\\) on top straight down, so the top number never changed. Both numbers double: \\(2 × 2 = 4\\) and \\(5 × 2 = 10\\), so \\(\\frac{4}{10}\\) of the floor is shaded.",
        "misconceptionId": "G4-EQUIV:d8-A"
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Counted the strips which are not shaded, because \\(5\\) - \\(2 = 3\\), and put that count over \\(10\\). The shaded part is asked for, and doubling both numbers of \\(\\frac{2}{5}\\) gives \\(\\frac{4}{10}\\).",
        "misconceptionId": "G4-FRACWHOLE:d8-B"
      },
      {
        "text": "\\(\\frac{4}{10}\\)",
        "correct": true,
        "feedback": "Correct. \\(10 ÷ 5 = 2\\), so multiply both numbers of \\(\\frac{2}{5}\\) by \\(2\\), giving \\(2 × 2 = 4\\) and \\(5 × 2 = 10\\), which is \\(\\frac{4}{10}\\)."
      },
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\). Added \\(5\\) to each number, because \\(5 + 5 = 10\\) and \\(2 + 5 = 7\\). Equal additions give a different share; equal multiplications keep it, so the shaded part is \\(\\frac{4}{10}\\).",
        "misconceptionId": "G4-EQUIV:d8-D"
      }
    ],
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d8-A",
        "description": "Chose \\(\\frac{2}{10}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied the bottom number \\(5\\) by \\(2\\) and copied the \\(2\\) on top straight down, so the top number never changed.",
        "remediation": "Both numbers double: \\(2 × 2 = 4\\) and \\(5 × 2 = 10\\), so \\(\\frac{4}{10}\\) of the floor is shaded."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d8-B",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the strips which are not shaded, because \\(5\\) - \\(2 = 3\\), and put that count over \\(10\\).",
        "remediation": "The shaded part is asked for, and doubling both numbers of \\(\\frac{2}{5}\\) gives \\(\\frac{4}{10}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d8-D",
        "description": "Chose \\(\\frac{7}{10}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(5\\) to each number, because \\(5 + 5 = 10\\) and \\(2 + 5 = 7\\).",
        "remediation": "Equal additions give a different share; equal multiplications keep it, so the shaded part is \\(\\frac{4}{10}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "The number line shown is a ribbon with \\(0\\) marked at one end and \\(1\\) marked at the other. Four marks on it are labelled E, F, G and H in order from the \\(0\\) end. Which labelled mark is at \\(\\frac{1}{2}\\) of the ribbon?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 1 with equally spaced marks; point E is marked on the line; point F is marked on the line; point G is marked on the line; point H is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 1 with equally spaced marks; point E is marked on the line; point F is marked on the line; point G is marked on the line; point H is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"88.00\" y1=\"57\" x2=\"88.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"136.00\" y1=\"57\" x2=\"136.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"184.00\" y1=\"57\" x2=\"184.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.00\" y1=\"57\" x2=\"232.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"280.00\" y1=\"57\" x2=\"280.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"328.00\" y1=\"57\" x2=\"328.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"376.00\" y1=\"57\" x2=\"376.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"424.00\" y1=\"57\" x2=\"424.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"472.00\" y1=\"57\" x2=\"472.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<circle class=\"point\" cx=\"136.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"136.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">E</text>\n<circle class=\"point\" cx=\"232.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"232.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">F</text>\n<circle class=\"point\" cx=\"280.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"280.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">G</text>\n<circle class=\"point\" cx=\"472.00\" cy=\"62\" r=\"7\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"472.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">H</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "Mark E",
        "correct": false,
        "feedback": "Chose Mark E. Used the bottom number \\(2\\) of \\(\\frac{1}{2}\\) as a number of steps and took the mark \\(2\\) steps along. Half of \\(10\\) equal steps is \\(5\\) steps, not \\(2\\) steps.",
        "misconceptionId": "G4-FRACLINE:d9-A"
      },
      {
        "text": "Mark F",
        "correct": false,
        "feedback": "Chose Mark F. Counted the \\(0\\) line as the first of the five lines needed for a half, so stopped at the mark \\(4\\) steps along. A half stands \\(5\\) steps from the \\(0\\) end.",
        "misconceptionId": "G4-FRACLINE:d9-B"
      },
      {
        "text": "Mark G",
        "correct": true,
        "feedback": "Correct. Half of \\(10\\) equal steps is \\(5\\) steps, and the mark \\(5\\) steps from the \\(0\\) end is G."
      },
      {
        "text": "Mark H",
        "correct": false,
        "feedback": "Chose Mark H. Subtracted the \\(1\\) on top of \\(\\frac{1}{2}\\) from the \\(10\\) steps of the ribbon, reading that \\(1\\) as the number of steps still left above the mark, which lands \\(9\\) steps along. The top number counts the steps up from \\(0\\), and half of \\(10\\) steps is \\(5\\) steps.",
        "misconceptionId": "G4-FRACLINE:d9-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d9-A",
        "description": "Chose Mark E",
        "rootCause": "Number Line Steps Miscounted — Used the bottom number \\(2\\) of \\(\\frac{1}{2}\\) as a number of steps and took the mark \\(2\\) steps along.",
        "remediation": "Half of \\(10\\) equal steps is \\(5\\) steps, not \\(2\\) steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:d9-B",
        "description": "Chose Mark F",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(0\\) line as the first of the five lines needed for a half, so stopped at the mark \\(4\\) steps along.",
        "remediation": "A half stands \\(5\\) steps from the \\(0\\) end."
      },
      {
        "misconceptionId": "G4-FRACLINE:d9-D",
        "description": "Chose Mark H",
        "rootCause": "Number Line Steps Miscounted — Subtracted the \\(1\\) on top of \\(\\frac{1}{2}\\) from the \\(10\\) steps of the ribbon, reading that \\(1\\) as the number of steps still left above the mark, which lands \\(9\\) steps along.",
        "remediation": "The top number counts the steps up from \\(0\\), and half of \\(10\\) steps is \\(5\\) steps."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "Ravi has \\(70\\) marbles in his collection. \\(\\frac{1}{10}\\) of them are green. How many of Ravi's marbles are green?",
    "options": [
      {
        "text": "\\(63\\) marbles",
        "correct": false,
        "feedback": "Chose \\(63\\) marbles. Gave the marbles of all the other colours, \\(70\\) - \\(7 = 63\\). The green ones make up one group of ten, which is \\(70 ÷ 10 = 7\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d10-A"
      },
      {
        "text": "\\(14\\) marbles",
        "correct": false,
        "feedback": "Chose \\(14\\) marbles. Doubled one group, counting two tenths of the collection rather than one, \\(70 ÷ 10 = 7\\) and then \\(7 + 7 = 14\\). A single tenth is \\(7\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d10-B"
      },
      {
        "text": "\\(60\\) marbles",
        "correct": false,
        "feedback": "Chose \\(60\\) marbles. Crossed off \\(10\\) marbles rather than splitting the \\(70\\) into \\(10\\) equal groups, \\(70\\) - \\(10 = 60\\). Splitting gives \\(70 ÷ 10 = 7\\) green marbles.",
        "misconceptionId": "G4-FRACQTY:d10-C"
      },
      {
        "text": "\\(7\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{10}\\) means \\(10\\) equal groups, so \\(70 ÷ 10 = 7\\) marbles."
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d10-A",
        "description": "Chose \\(63\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Gave the marbles of all the other colours, \\(70\\) - \\(7 = 63\\).",
        "remediation": "The green ones make up one group of ten, which is \\(70 ÷ 10 = 7\\) marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:d10-B",
        "description": "Chose \\(14\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Doubled one group, counting two tenths of the collection rather than one, \\(70 ÷ 10 = 7\\) and then \\(7 + 7 = 14\\).",
        "remediation": "A single tenth is \\(7\\) marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:d10-C",
        "description": "Chose \\(60\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Crossed off \\(10\\) marbles rather than splitting the \\(70\\) into \\(10\\) equal groups, \\(70\\) - \\(10 = 60\\).",
        "remediation": "Splitting gives \\(70 ÷ 10 = 7\\) green marbles."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "The circles shown are two watermelons of the same size, each cut into equal slices. Circle A is Nina's watermelon and circle B is Omar's, and the shaded slices are the ones each of them ate. Who ate more watermelon?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 230\" width=\"420\" height=\"230\" role=\"img\" aria-label=\"Two circles of the same size, side by side, labelled A and B; circle A is divided into 12 equal parts, with some of the parts shaded violet, and any remaining parts white; circle B is divided into 12 equal parts, with some of the parts shaded violet, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two circles of the same size, side by side, labelled A and B; circle A is divided into 12 equal parts, with some of the parts shaded violet, and any remaining parts white; circle B is divided into 12 equal parts, with some of the parts shaded violet, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"420\" height=\"230\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-pie\" data-fig=\"A\">\n<path class=\"part t1\" d=\"M 100.00 130.00 L 100.00 50.00 A 80 80 0 0 1 140.00 60.72 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 140.00 60.72 A 80 80 0 0 1 169.28 90.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 169.28 90.00 A 80 80 0 0 1 180.00 130.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 180.00 130.00 A 80 80 0 0 1 169.28 170.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 169.28 170.00 A 80 80 0 0 1 140.00 199.28 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 140.00 199.28 A 80 80 0 0 1 100.00 210.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 100.00 210.00 A 80 80 0 0 1 60.00 199.28 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 60.00 199.28 A 80 80 0 0 1 30.72 170.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 30.72 170.00 A 80 80 0 0 1 20.00 130.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 20.00 130.00 A 80 80 0 0 1 30.72 90.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 30.72 90.00 A 80 80 0 0 1 60.00 60.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 60.00 60.72 A 80 80 0 0 1 100.00 50.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 100.00 50.00 A 80 80 0 0 1 140.00 60.72 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 140.00 60.72 A 80 80 0 0 1 169.28 90.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 169.28 90.00 A 80 80 0 0 1 180.00 130.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 180.00 130.00 A 80 80 0 0 1 169.28 170.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 169.28 170.00 A 80 80 0 0 1 140.00 199.28 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 140.00 199.28 A 80 80 0 0 1 100.00 210.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 100.00 210.00 A 80 80 0 0 1 60.00 199.28 Z\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"100.00\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-pie\" data-fig=\"B\">\n<path class=\"part t1\" d=\"M 320.00 130.00 L 320.00 50.00 A 80 80 0 0 1 360.00 60.72 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 320.00 130.00 L 360.00 60.72 A 80 80 0 0 1 389.28 90.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 320.00 130.00 L 389.28 90.00 A 80 80 0 0 1 400.00 130.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 320.00 130.00 L 400.00 130.00 A 80 80 0 0 1 389.28 170.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 320.00 130.00 L 389.28 170.00 A 80 80 0 0 1 360.00 199.28 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 360.00 199.28 A 80 80 0 0 1 320.00 210.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 320.00 210.00 A 80 80 0 0 1 280.00 199.28 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 280.00 199.28 A 80 80 0 0 1 250.72 170.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 250.72 170.00 A 80 80 0 0 1 240.00 130.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 240.00 130.00 A 80 80 0 0 1 250.72 90.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 250.72 90.00 A 80 80 0 0 1 280.00 60.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 280.00 60.72 A 80 80 0 0 1 320.00 50.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 320.00 130.00 L 320.00 50.00 A 80 80 0 0 1 360.00 60.72 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 320.00 130.00 L 360.00 60.72 A 80 80 0 0 1 389.28 90.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 320.00 130.00 L 389.28 90.00 A 80 80 0 0 1 400.00 130.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 320.00 130.00 L 400.00 130.00 A 80 80 0 0 1 389.28 170.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 320.00 130.00 L 389.28 170.00 A 80 80 0 0 1 360.00 199.28 Z\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"320.00\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "Omar ate more watermelon.",
        "correct": false,
        "feedback": "Chose Omar. Compared the slices left instead of the slices eaten (\\(12\\) - \\(7 = 5\\) for Nina and \\(12\\) - \\(5 = 7\\) for Omar), which makes Omar's share look bigger; the question asks who ate more, so compare \\(\\frac{7}{12}\\) with \\(\\frac{5}{12}\\).",
        "misconceptionId": "G4-COMPAREFRAC:d11-A"
      },
      {
        "text": "Nina ate more watermelon.",
        "correct": true,
        "feedback": "Correct. Both watermelons are cut into \\(12\\) equal slices, so compare the numerators: \\(\\frac{7}{12}\\) is more than \\(\\frac{5}{12}\\), so Nina ate more."
      },
      {
        "text": "They ate the same amount of watermelon.",
        "correct": false,
        "feedback": "Chose \"the same amount\". Compared only the denominators, found \\(12\\) slices in each watermelon and called the two shares equal; the denominator gives the size of a slice, and the numerators \\(7\\) and \\(5\\) give how many slices were eaten.",
        "misconceptionId": "G4-COMPAREFRAC:d11-C"
      },
      {
        "text": "There is not enough information to decide.",
        "correct": false,
        "feedback": "Chose \"not enough information\". Looked for the weight of each watermelon and passed over the words \"the same size\" and the equal slices in the circles, which already fix every slice as one twelfth of the same amount.",
        "misconceptionId": "G4-COMPAREFRAC:d11-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPAREFRAC:d11-A",
        "description": "Chose Omar ate more watermelon.",
        "rootCause": "Fractions Compared by One Number Only — Compared the slices left instead of the slices eaten (\\(12\\) - \\(7 = 5\\) for Nina and \\(12\\) - \\(5 = 7\\) for Omar), which makes Omar's share look bigger; the question asks who ate more, so compare \\(\\frac{7}{12}\\) with \\(\\frac{5}{12}\\).",
        "remediation": "Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d11-C",
        "description": "Chose They ate the same amount of watermelon.",
        "rootCause": "Fractions Compared by One Number Only — Compared only the denominators, found \\(12\\) slices in each watermelon and called the two shares equal; the denominator gives the size of a slice, and the numerators \\(7\\) and \\(5\\) give how many slices were eaten.",
        "remediation": "Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d11-D",
        "description": "Chose There is not enough information to decide.",
        "rootCause": "Fractions Compared by One Number Only — Looked for the weight of each watermelon and passed over the words \"the same size\" and the equal slices in the circles, which already fix every slice as one twelfth of the same amount.",
        "remediation": "Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "A full over is \\(6\\) balls. In the nets Imran bowled \\(\\frac{15}{6}\\) overs. How many overs is this, written as a mixed number?",
    "options": [
      {
        "text": "\\(2\\frac{3}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(15 ÷ 6 = 2\\) remainder \\(3\\), so \\(15\\) sixths make \\(2\\) full overs with \\(3\\) balls over: \\(\\frac{15}{6} = 2\\frac{3}{6}\\)."
      },
      {
        "text": "\\(2\\frac{3}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{3}{12}\\). Counted the \\(12\\) balls inside the \\(2\\) full overs as the new denominator and wrote the \\(3\\) balls over as \\(\\frac{3}{12}\\). A full over is \\(6\\) balls however many overs are bowled, so the answer is \\(2\\frac{3}{6}\\).",
        "misconceptionId": "G4-MIXED:d12-B"
      },
      {
        "text": "\\(3\\frac{2}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{2}{6}\\). Exchanged the quotient of \\(15 ÷ 6\\) for its remainder, writing \\(3\\) as the count of whole overs and \\(2\\) as the balls over. Whole overs come from the quotient \\(2\\) and the balls over from the remainder \\(3\\), so the answer is \\(2\\frac{3}{6}\\).",
        "misconceptionId": "G4-MIXED:d12-C"
      },
      {
        "text": "\\(3\\frac{3}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{6}\\). Counted \\(3\\) full overs where only \\(2\\) are complete and still added the \\(3\\) balls over, which claims balls Imran never bowled. \\(15\\) balls make \\(2\\) full overs and \\(3\\) balls, so the answer is \\(2\\frac{3}{6}\\).",
        "misconceptionId": "G4-MIXED:d12-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d12-B",
        "description": "Chose \\(2\\frac{3}{12}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Counted the \\(12\\) balls inside the \\(2\\) full overs as the new denominator and wrote the \\(3\\) balls over as \\(\\frac{3}{12}\\).",
        "remediation": "A full over is \\(6\\) balls however many overs are bowled, so the answer is \\(2\\frac{3}{6}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d12-C",
        "description": "Chose \\(3\\frac{2}{6}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Exchanged the quotient of \\(15 ÷ 6\\) for its remainder, writing \\(3\\) as the count of whole overs and \\(2\\) as the balls over.",
        "remediation": "Whole overs come from the quotient \\(2\\) and the balls over from the remainder \\(3\\), so the answer is \\(2\\frac{3}{6}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d12-D",
        "description": "Chose \\(3\\frac{3}{6}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Counted \\(3\\) full overs where only \\(2\\) are complete and still added the \\(3\\) balls over, which claims balls Imran never bowled.",
        "remediation": "\\(15\\) balls make \\(2\\) full overs and \\(3\\) balls, so the answer is \\(2\\frac{3}{6}\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "The strip shown is a long paper strip folded into equal parts. Some of the parts are shaded. What fraction of the strip is shaded?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"-\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"40\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"90\" y=\"16\" width=\"40\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"130\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"170\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"210\" y=\"16\" width=\"40\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"250\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"330\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"370\" y=\"16\" width=\"40\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"450\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"490\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"90\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"210\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"370\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{12}\\) of the strip",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\) of the strip. Counted the shaded stretches instead of the shaded parts: the two shaded parts at the left end touch, and together they were counted as one stretch, giving \\(3\\). Four separate parts are shaded, so it is \\(\\frac{4}{12}\\) of the strip.",
        "misconceptionId": "G4-WRONGOP:d13-A"
      },
      {
        "text": "\\(\\frac{4}{8}\\) of the strip",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{8}\\) of the strip. Wrote the \\(4\\) shaded parts over the \\(8\\) unshaded parts, using the unshaded parts as the total. The whole strip is \\(12\\) equal parts, so the answer is \\(\\frac{4}{12}\\) of the strip.",
        "misconceptionId": "G4-FRACWHOLE:d13-B"
      },
      {
        "text": "\\(\\frac{8}{12}\\) of the strip",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{12}\\) of the strip. Counted the \\(8\\) unshaded parts, naming the part of the strip that has no shading on it. The shaded parts were asked for: \\(4\\) out of \\(12\\), or \\(\\frac{4}{12}\\) of the strip.",
        "misconceptionId": "G4-COUNT:d13-C"
      },
      {
        "text": "\\(\\frac{4}{12}\\) of the strip",
        "correct": true,
        "feedback": "Correct. Four of the strip's \\(12\\) equal parts are shaded, so \\(\\frac{4}{12}\\) of the strip is shaded."
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d13-A",
        "description": "Chose \\(\\frac{3}{12}\\) of the strip",
        "rootCause": "Wrong Operation Substituted — Counted the shaded stretches instead of the shaded parts: the two shaded parts at the left end touch, and together they were counted as one stretch, giving \\(3\\).",
        "remediation": "Four separate parts are shaded, so it is \\(\\frac{4}{12}\\) of the strip."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d13-B",
        "description": "Chose \\(\\frac{4}{8}\\) of the strip",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(4\\) shaded parts over the \\(8\\) unshaded parts, using the unshaded parts as the total.",
        "remediation": "The whole strip is \\(12\\) equal parts, so the answer is \\(\\frac{4}{12}\\) of the strip."
      },
      {
        "misconceptionId": "G4-COUNT:d13-C",
        "description": "Chose \\(\\frac{8}{12}\\) of the strip",
        "rootCause": "Counting Off-By-One — Counted the \\(8\\) unshaded parts, naming the part of the strip that has no shading on it.",
        "remediation": "The shaded parts were asked for: \\(4\\) out of \\(12\\), or \\(\\frac{4}{12}\\) of the strip."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Four pairs of fractions are listed below. In exactly one of the pairs the two fractions are the same amount as each other. Which pair is it?",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\) and \\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\) and \\(\\frac{2}{5}\\). Added the two numbers inside each fraction, found \\(3 + 4 = 7\\) and \\(2 + 5 = 7\\), and read the matching totals as a match in size. Adding across the line says nothing about size, and \\(3 × 2 = 6\\) over \\(4 × 2 = 8\\), so \\(\\frac{3}{4}\\) goes with \\(\\frac{6}{8}\\).",
        "misconceptionId": "G4-EQUIV:d14-A"
      },
      {
        "text": "\\(\\frac{1}{2}\\) and \\(\\frac{3}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(1 × 3 = 3\\) and \\(2 × 3 = 6\\), so \\(\\frac{1}{2}\\) and \\(\\frac{3}{6}\\) are the same amount."
      },
      {
        "text": "\\(\\frac{1}{5}\\) and \\(\\frac{2}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\) and \\(\\frac{2}{6}\\). Added \\(1\\) above the line and \\(1\\) below it, turning \\(\\frac{1}{5}\\) into \\(\\frac{2}{6}\\). Adding one to each number makes a larger fraction, and \\(\\frac{1}{5}\\) goes with \\(\\frac{2}{10}\\) instead.",
        "misconceptionId": "G4-EQUIV:d14-C"
      },
      {
        "text": "\\(\\frac{2}{6}\\) and \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{6}\\) and \\(\\frac{2}{3}\\). Paired the two fractions with the same number on top and treated the bottom numbers as unimportant. With equal top numbers the larger bottom number gives a smaller fraction, so \\(\\frac{2}{6}\\) is half of \\(\\frac{2}{3}\\).",
        "misconceptionId": "G4-COMPAREFRAC:d14-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d14-A",
        "description": "Chose \\(\\frac{3}{4}\\) and \\(\\frac{2}{5}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added the two numbers inside each fraction, found \\(3 + 4 = 7\\) and \\(2 + 5 = 7\\), and read the matching totals as a match in size.",
        "remediation": "Adding across the line says nothing about size, and \\(3 × 2 = 6\\) over \\(4 × 2 = 8\\), so \\(\\frac{3}{4}\\) goes with \\(\\frac{6}{8}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d14-C",
        "description": "Chose \\(\\frac{1}{5}\\) and \\(\\frac{2}{6}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(1\\) above the line and \\(1\\) below it, turning \\(\\frac{1}{5}\\) into \\(\\frac{2}{6}\\).",
        "remediation": "Adding one to each number makes a larger fraction, and \\(\\frac{1}{5}\\) goes with \\(\\frac{2}{10}\\) instead."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d14-D",
        "description": "Chose \\(\\frac{2}{6}\\) and \\(\\frac{2}{3}\\)",
        "rootCause": "Fractions Compared by One Number Only — Paired the two fractions with the same number on top and treated the bottom numbers as unimportant.",
        "remediation": "With equal top numbers the larger bottom number gives a smaller fraction, so \\(\\frac{2}{6}\\) is half of \\(\\frac{2}{3}\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "The number line shown is a long-jump sandpit marked from \\(0\\) m to \\(1\\) m. One mark is labelled T, and T stands \\(3\\) steps below the \\(1\\) m mark. What fraction of a metre is T?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 1 with equally spaced marks; point T is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 1 with equally spaced marks; point T is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"88.00\" y1=\"57\" x2=\"88.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"136.00\" y1=\"57\" x2=\"136.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"184.00\" y1=\"57\" x2=\"184.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.00\" y1=\"57\" x2=\"232.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"280.00\" y1=\"57\" x2=\"280.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"328.00\" y1=\"57\" x2=\"328.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"376.00\" y1=\"57\" x2=\"376.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"424.00\" y1=\"57\" x2=\"424.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"472.00\" y1=\"57\" x2=\"472.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<circle class=\"point\" cx=\"376.00\" cy=\"62\" r=\"7\" fill=\"#00908a\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"376.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">T</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": true,
        "feedback": "Correct. T is \\(3\\) steps below the \\(1\\) m mark, so T is \\(10 − 3 = 7\\) steps above \\(0\\) m, which is \\(\\frac{7}{10}\\)."
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Wrote the \\(3\\) given steps as the top number, although those \\(3\\) steps were counted down from the \\(1\\) m mark and not up from \\(0\\) m. Counting up from \\(0\\) m, T stands at \\(10 − 3 = 7\\) steps.",
        "misconceptionId": "G4-FRACLINE:d15-B"
      },
      {
        "text": "\\(\\frac{8}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{10}\\). Counted the \\(1\\) m mark itself as the first of the three steps down, so stopped one mark too high. The three steps down land on the mark \\(7\\) steps above \\(0\\) m.",
        "misconceptionId": "G4-FRACLINE:d15-C"
      },
      {
        "text": "\\(\\frac{9}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{10}\\). Took the mark just inside the \\(1\\) m mark, using one step down instead of the three steps the question gives. Three steps down from \\(1\\) m is \\(7\\) steps up from \\(0\\) m.",
        "misconceptionId": "G4-FRACLINE:d15-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d15-B",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Wrote the \\(3\\) given steps as the top number, although those \\(3\\) steps were counted down from the \\(1\\) m mark and not up from \\(0\\) m.",
        "remediation": "Counting up from \\(0\\) m, T stands at \\(10 − 3 = 7\\) steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:d15-C",
        "description": "Chose \\(\\frac{8}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(1\\) m mark itself as the first of the three steps down, so stopped one mark too high.",
        "remediation": "The three steps down land on the mark \\(7\\) steps above \\(0\\) m."
      },
      {
        "misconceptionId": "G4-FRACLINE:d15-D",
        "description": "Chose \\(\\frac{9}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Took the mark just inside the \\(1\\) m mark, using one step down instead of the three steps the question gives.",
        "remediation": "Three steps down from \\(1\\) m is \\(7\\) steps up from \\(0\\) m."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "Meera has \\(18\\) marbles. She gives \\(\\frac{1}{3}\\) of them to her brother. How many marbles does she give him?",
    "options": [
      {
        "text": "\\(12\\) marbles",
        "correct": false,
        "feedback": "Chose \\(12\\) marbles. Handed over two of the three equal groups when the fraction names only one, \\(18 ÷ 3 = 6\\), doubled to \\(12\\). Her brother gets one group of \\(6\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d16-A"
      },
      {
        "text": "\\(9\\) marbles",
        "correct": false,
        "feedback": "Chose \\(9\\) marbles. Halved the marbles because the fraction looked like a half, \\(18 ÷ 2 = 9\\). The \\(3\\) underneath asks for three equal groups, so \\(18 ÷ 3 = 6\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d16-B"
      },
      {
        "text": "\\(6\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3}\\) means \\(3\\) equal groups, so \\(18 ÷ 3 = 6\\) marbles."
      },
      {
        "text": "\\(15\\) marbles",
        "correct": false,
        "feedback": "Chose \\(15\\) marbles. Took away \\(3\\) marbles when the \\(3\\) was asking for three equal groups, \\(18\\) - \\(3 = 15\\). Her brother gets \\(18 ÷ 3 = 6\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d16-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d16-A",
        "description": "Chose \\(12\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Handed over two of the three equal groups when the fraction names only one, \\(18 ÷ 3 = 6\\), doubled to \\(12\\).",
        "remediation": "Her brother gets one group of \\(6\\) marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:d16-B",
        "description": "Chose \\(9\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Halved the marbles because the fraction looked like a half, \\(18 ÷ 2 = 9\\).",
        "remediation": "The \\(3\\) underneath asks for three equal groups, so \\(18 ÷ 3 = 6\\) marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:d16-D",
        "description": "Chose \\(15\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took away \\(3\\) marbles when the \\(3\\) was asking for three equal groups, \\(18\\) - \\(3 = 15\\).",
        "remediation": "Her brother gets \\(18 ÷ 3 = 6\\) marbles."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "A bar of milk chocolate has \\(10\\) equal squares. Dev gives four squares to his sister and keeps six squares. Which fraction tells the larger of the two shares of the bar?",
    "options": [
      {
        "text": "\\(\\frac{4}{10}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{10}\\) of the bar. Counted the squares given away (\\(4\\) out of the \\(10\\) squares of the bar) instead of comparing the two shares; \\(6\\) squares is more than \\(4\\) squares, so \\(\\frac{6}{10}\\) of the bar is the larger share.",
        "misconceptionId": "G4-WRONGOP:d17-A"
      },
      {
        "text": "\\(\\frac{5}{10}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{10}\\) of the bar. Halved the \\(10\\) squares (\\(10\\) divided by \\(2 = 5\\)), treating the two shares as equal; the shares here are four squares and six squares, so \\(\\frac{6}{10}\\) of the bar is the larger.",
        "misconceptionId": "G4-COMPARE:d17-B"
      },
      {
        "text": "\\(\\frac{4}{6}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\) of the bar. Wrote the four squares given away over the six squares kept instead of over the \\(10\\) squares of the whole bar; each share is counted in tenths, so \\(\\frac{6}{10}\\) of the bar is the larger.",
        "misconceptionId": "G4-FRACWHOLE:d17-C"
      },
      {
        "text": "\\(\\frac{6}{10}\\) of the bar",
        "correct": true,
        "feedback": "Correct. The two shares are \\(\\frac{4}{10}\\) and \\(\\frac{6}{10}\\) of the same bar, and \\(6\\) tenths is more than \\(4\\) tenths, so \\(\\frac{6}{10}\\) of the bar is the larger share."
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d17-A",
        "description": "Chose \\(\\frac{4}{10}\\) of the bar",
        "rootCause": "Wrong Operation Substituted — Counted the squares given away (\\(4\\) out of the \\(10\\) squares of the bar) instead of comparing the two shares; \\(6\\) squares is more than \\(4\\) squares, so \\(\\frac{6}{10}\\) of the bar is the larger share.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-COMPARE:d17-B",
        "description": "Chose \\(\\frac{5}{10}\\) of the bar",
        "rootCause": "Values Not Actually Compared — Halved the \\(10\\) squares (\\(10\\) divided by \\(2 = 5\\)), treating the two shares as equal; the shares here are four squares and six squares, so \\(\\frac{6}{10}\\) of the bar is the larger.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d17-C",
        "description": "Chose \\(\\frac{4}{6}\\) of the bar",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the four squares given away over the six squares kept instead of over the \\(10\\) squares of the whole bar; each share is counted in tenths, so \\(\\frac{6}{10}\\) of the bar is the larger.",
        "remediation": "The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "Pickle is sold in jars of \\(2\\) equal bowls. Ravi's family has \\(\\frac{3}{2}\\) jars of pickle left. Which mixed number shows the same amount as \\(\\frac{3}{2}\\)?",
    "options": [
      {
        "text": "\\(1\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{4}\\). Joined the \\(2\\) bowls of the full jar to the \\(2\\) bowls of the next jar and put the single leftover bowl over \\(4\\). One jar is \\(2\\) bowls, so the leftover bowl is \\(\\frac{1}{2}\\) of a jar and the answer is \\(1\\frac{1}{2}\\).",
        "misconceptionId": "G4-MIXED:d18-A"
      },
      {
        "text": "\\(2\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{2}\\). Moved the whole-number part up by one before writing the leftover bowl, so half a jar of pickle is counted twice over. \\(3\\) halves make \\(1\\) full jar with \\(1\\) half over, so the answer is \\(1\\frac{1}{2}\\).",
        "misconceptionId": "G4-MIXED:d18-B"
      },
      {
        "text": "\\(1\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(3 ÷ 2 = 1\\) remainder \\(1\\), so \\(3\\) halves fill \\(1\\) whole jar with \\(1\\) half over: \\(\\frac{3}{2} = 1\\frac{1}{2}\\)."
      },
      {
        "text": "\\(1\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{3}\\). Wrote the \\(1\\) leftover bowl over the numerator \\(3\\) rather than over the denominator \\(2\\). The denominator tells how many bowls fill one jar, so the answer is \\(1\\frac{1}{2}\\).",
        "misconceptionId": "G4-MIXED:d18-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d18-A",
        "description": "Chose \\(1\\frac{1}{4}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Joined the \\(2\\) bowls of the full jar to the \\(2\\) bowls of the next jar and put the single leftover bowl over \\(4\\).",
        "remediation": "One jar is \\(2\\) bowls, so the leftover bowl is \\(\\frac{1}{2}\\) of a jar and the answer is \\(1\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d18-B",
        "description": "Chose \\(2\\frac{1}{2}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Moved the whole-number part up by one before writing the leftover bowl, so half a jar of pickle is counted twice over.",
        "remediation": "\\(3\\) halves make \\(1\\) full jar with \\(1\\) half over, so the answer is \\(1\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:d18-D",
        "description": "Chose \\(1\\frac{1}{3}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Wrote the \\(1\\) leftover bowl over the numerator \\(3\\) rather than over the denominator \\(2\\).",
        "remediation": "The denominator tells how many bowls fill one jar, so the answer is \\(1\\frac{1}{2}\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "Four rangolis are each divided into \\(6\\) sections: Design J has \\(6\\) sections of the same size; Design K has \\(3\\) big sections and \\(3\\) small sections; Design L has \\(6\\) sections that get smaller towards the middle; Design M is drawn as two halves, with one of the halves left whole and the other split into \\(5\\) sections of the same size. Which design is divided into \\(6\\) equal parts?",
    "options": [
      {
        "text": "Design K",
        "correct": false,
        "feedback": "Chose Design K. Matched the \\(3\\) big sections against the \\(3\\) small ones and read two matching sets as equal parts; each big section covers more than a small one. Equal parts means all \\(6\\) sections are one size.",
        "misconceptionId": "G4-UNEQUAL:d19-A"
      },
      {
        "text": "Design J",
        "correct": true,
        "feedback": "Correct. All \\(6\\) of Design J's sections are the same size, so Design J is divided into \\(6\\) equal parts."
      },
      {
        "text": "Design L",
        "correct": false,
        "feedback": "Chose Design L. Followed the neat run of sections and read a steady pattern as equal parts, although each section is smaller than the one outside it. A pattern of sizes is not a set of equal parts.",
        "misconceptionId": "G4-COMPARE:d19-C"
      },
      {
        "text": "Design M",
        "correct": false,
        "feedback": "Chose Design M. Counted \\(6\\) sections and stopped at the count; one of those sections is a whole half of the rangoli and the other five are much smaller. Check the sizes as well as the number: Design J is the equal one.",
        "misconceptionId": "G4-COMPARE:d19-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNEQUAL:d19-A",
        "description": "Chose Design K",
        "rootCause": "Parts Not Checked for Equal Size — Matched the \\(3\\) big sections against the \\(3\\) small ones and read two matching sets as equal parts; each big section covers more than a small one.",
        "remediation": "Equal parts means all \\(6\\) sections are one size."
      },
      {
        "misconceptionId": "G4-COMPARE:d19-C",
        "description": "Chose Design L",
        "rootCause": "Values Not Actually Compared — Followed the neat run of sections and read a steady pattern as equal parts, although each section is smaller than the one outside it.",
        "remediation": "A pattern of sizes is not a set of equal parts."
      },
      {
        "misconceptionId": "G4-COMPARE:d19-D",
        "description": "Chose Design M",
        "rootCause": "Values Not Actually Compared — Counted \\(6\\) sections and stopped at the count; one of those sections is a whole half of the rangoli and the other five are much smaller.",
        "remediation": "Check the sizes as well as the number: Design J is the equal one."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "The circles shown are two cakes of the same size. Circle A is Nina's cake, with the part she gives away shaded. Circle B is her brother's cake, cut into more equal pieces. How much of his cake must he give away to match Nina?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 230\" width=\"420\" height=\"230\" role=\"img\" aria-label=\"Two circles of the same size, side by side, labelled A and B; circle A is divided into 3 equal parts, with the first 2 parts, going clockwise from the top, shaded violet, and the other part white; circle B is divided into equal parts, with none of the parts shaded\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two circles of the same size, side by side, labelled A and B; circle A is divided into 3 equal parts, with the first 2 parts, going clockwise from the top, shaded violet, and the other part white; circle B is divided into equal parts, with none of the parts shaded</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"420\" height=\"230\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-pie\" data-fig=\"A\">\n<path class=\"part t1\" d=\"M 100.00 130.00 L 100.00 50.00 A 80 80 0 0 1 169.28 170.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 169.28 170.00 A 80 80 0 0 1 30.72 170.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 30.72 170.00 A 80 80 0 0 1 100.00 50.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 100.00 50.00 A 80 80 0 0 1 169.28 170.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 169.28 170.00 A 80 80 0 0 1 30.72 170.00 Z\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"100.00\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-pie\" data-fig=\"B\">\n<path class=\"part t0\" d=\"M 320.00 130.00 L 320.00 50.00 A 80 80 0 0 1 389.28 90.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 389.28 90.00 A 80 80 0 0 1 389.28 170.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 389.28 170.00 A 80 80 0 0 1 320.00 210.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 320.00 210.00 A 80 80 0 0 1 250.72 170.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 250.72 170.00 A 80 80 0 0 1 250.72 90.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 250.72 90.00 A 80 80 0 0 1 320.00 50.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" x=\"320.00\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{4}{6}\\) of the cake",
        "correct": true,
        "feedback": "Correct. \\(6 ÷ 3 = 2\\), so multiply both numbers of \\(\\frac{2}{3}\\) by \\(2\\), giving \\(2 × 2 = 4\\) and \\(3 × 2 = 6\\), which is \\(\\frac{4}{6}\\) of the cake."
      },
      {
        "text": "\\(\\frac{3}{6}\\) of the cake",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\) of the cake. Subtracted the \\(3\\) pieces from the \\(6\\) pieces and put the answer on top, treating the growth of the bottom number as a new top number. The top number comes from multiplying: \\(2 × 2 = 4\\), so the answer is \\(\\frac{4}{6}\\).",
        "misconceptionId": "G4-EQUIV:d20-B"
      },
      {
        "text": "\\(\\frac{1}{6}\\) of the cake",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\) of the cake. Counted the single piece Nina keeps, because \\(3\\) - \\(2 = 1\\), and wrote it over \\(6\\). The piece given away is asked for, and \\(2 × 2 = 4\\) over \\(3 × 2 = 6\\), so he gives away \\(\\frac{4}{6}\\).",
        "misconceptionId": "G4-FRACWHOLE:d20-C"
      },
      {
        "text": "\\(\\frac{5}{6}\\) of the cake",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\) of the cake. Added \\(3\\) to each of the two numbers, because \\(3 + 3 = 6\\) and \\(2 + 3 = 5\\). A share changes when the same number is added to both; doubling both numbers keeps it, giving \\(\\frac{4}{6}\\).",
        "misconceptionId": "G4-EQUIV:d20-D"
      }
    ],
    "backward": "Factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d20-B",
        "description": "Chose \\(\\frac{3}{6}\\) of the cake",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Subtracted the \\(3\\) pieces from the \\(6\\) pieces and put the answer on top, treating the growth of the bottom number as a new top number.",
        "remediation": "The top number comes from multiplying: \\(2 × 2 = 4\\), so the answer is \\(\\frac{4}{6}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d20-C",
        "description": "Chose \\(\\frac{1}{6}\\) of the cake",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the single piece Nina keeps, because \\(3\\) - \\(2 = 1\\), and wrote it over \\(6\\).",
        "remediation": "The piece given away is asked for, and \\(2 × 2 = 4\\) over \\(3 × 2 = 6\\), so he gives away \\(\\frac{4}{6}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d20-D",
        "description": "Chose \\(\\frac{5}{6}\\) of the cake",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(3\\) to each of the two numbers, because \\(3 + 3 = 6\\) and \\(2 + 3 = 5\\).",
        "remediation": "A share changes when the same number is added to both; doubling both numbers keeps it, giving \\(\\frac{4}{6}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "Riya fills a measuring jug. The jug shows \\(0\\) at the bottom and \\(1\\) at the top, and \\(4\\) marks inside it make \\(5\\) equal steps. Riya fills the jug to the mark \\(2\\) steps above \\(0\\). What fraction of the jug has she filled?",
    "options": [
      {
        "text": "\\(\\frac{2}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{4}\\). Counted the \\(4\\) marks inside the jug as the number of equal parts, instead of the \\(5\\) steps those marks make. The jug holds \\(5\\) equal steps.",
        "misconceptionId": "G4-FRACLINE:d21-A"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Wrote the \\(2\\) filled steps over the \\(3\\) empty steps above the water, \\(5 − 2 = 3\\), using the empty steps as the whole jug. The whole jug is all \\(5\\) equal steps, so the filled part is \\(\\frac{2}{5}\\).",
        "misconceptionId": "G4-FRACLINE:d21-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. The jug has \\(5\\) equal steps and the water stands \\(2\\) steps above \\(0\\), so Riya has filled \\(\\frac{2}{5}\\) of the jug."
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Read the water level as the one mark it has risen past, the mark a single step above \\(0\\), and wrote that one mark over the jug's \\(5\\) steps. The water stands \\(2\\) steps above \\(0\\), so \\(2\\) of the \\(5\\) equal steps are full, which is \\(\\frac{2}{5}\\).",
        "misconceptionId": "G4-FRACLINE:d21-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d21-A",
        "description": "Chose \\(\\frac{2}{4}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(4\\) marks inside the jug as the number of equal parts, instead of the \\(5\\) steps those marks make.",
        "remediation": "The jug holds \\(5\\) equal steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:d21-B",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Number Line Steps Miscounted — Wrote the \\(2\\) filled steps over the \\(3\\) empty steps above the water, \\(5 − 2 = 3\\), using the empty steps as the whole jug.",
        "remediation": "The whole jug is all \\(5\\) equal steps, so the filled part is \\(\\frac{2}{5}\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:d21-D",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Read the water level as the one mark it has risen past, the mark a single step above \\(0\\), and wrote that one mark over the jug's \\(5\\) steps.",
        "remediation": "The water stands \\(2\\) steps above \\(0\\), so \\(2\\) of the \\(5\\) equal steps are full, which is \\(\\frac{2}{5}\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A sweet shop puts \\(60\\) ladoos into one big bag for a wedding. \\(\\frac{1}{12}\\) of the ladoos in the bag are burnt. How many of the ladoos in the bag are burnt?",
    "options": [
      {
        "text": "\\(55\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(55\\) ladoos. Counted the good ladoos and not the burnt ones, \\(60\\) - \\(5 = 55\\). The burnt ones are one group of twelve, which is \\(60 ÷ 12 = 5\\) ladoos.",
        "misconceptionId": "G4-COUNT:d22-A"
      },
      {
        "text": "\\(10\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(10\\) ladoos. Counted two twelfths of the bag rather than the one the fraction names, \\(60 ÷ 12 = 5\\), doubled to \\(10\\). One twelfth of the bag is \\(5\\) ladoos.",
        "misconceptionId": "G4-WRONGQ:d22-B"
      },
      {
        "text": "\\(48\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(48\\) ladoos. Removed \\(12\\) ladoos from the bag instead of splitting the bag \\(12\\) ways, \\(60\\) - \\(12 = 48\\). Splitting it gives \\(60 ÷ 12 = 5\\) burnt ladoos.",
        "misconceptionId": "G4-FRACQTY:d22-C"
      },
      {
        "text": "\\(5\\) ladoos",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{12}\\) means \\(12\\) equal groups, so \\(60 ÷ 12 = 5\\) ladoos."
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d22-A",
        "description": "Chose \\(55\\) ladoos",
        "rootCause": "Counting Off-By-One — Counted the good ladoos and not the burnt ones, \\(60\\) - \\(5 = 55\\).",
        "remediation": "The burnt ones are one group of twelve, which is \\(60 ÷ 12 = 5\\) ladoos."
      },
      {
        "misconceptionId": "G4-WRONGQ:d22-B",
        "description": "Chose \\(10\\) ladoos",
        "rootCause": "Wrong Value Reported — Counted two twelfths of the bag rather than the one the fraction names, \\(60 ÷ 12 = 5\\), doubled to \\(10\\).",
        "remediation": "One twelfth of the bag is \\(5\\) ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:d22-C",
        "description": "Chose \\(48\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Removed \\(12\\) ladoos from the bag instead of splitting the bag \\(12\\) ways, \\(60\\) - \\(12 = 48\\).",
        "remediation": "Splitting it gives \\(60 ÷ 12 = 5\\) burnt ladoos."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "A watermelon is cut into \\(4\\) equal slices. Ria eats one slice and her brother eats two slices. What fraction of the watermelon did they eat altogether?",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\) of the watermelon",
        "correct": true,
        "feedback": "Correct. One slice is \\(\\frac{1}{4}\\) and two slices are \\(\\frac{2}{4}\\), so add the numerators and keep quarters: \\(1 + 2 = 3\\), giving \\(\\frac{3}{4}\\) of the watermelon."
      },
      {
        "text": "\\(\\frac{1}{4}\\) of the watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\) of the watermelon. Subtracted Ria's slice from her brother's two slices (\\(2\\) - \\(1 = 1\\)) instead of adding the two shares; altogether means add, so \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\) of the watermelon.",
        "misconceptionId": "G4-OPSWAP:d23-B"
      },
      {
        "text": "\\(\\frac{2}{4}\\) of the watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{4}\\) of the watermelon. Took the larger share by itself and left Ria's slice out of the total; the two shares must be put together: \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\) of the watermelon.",
        "misconceptionId": "G4-COMPARE:d23-C"
      },
      {
        "text": "\\(\\frac{3}{8}\\) of the watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\) of the watermelon. Added the denominators as well as the numerators (\\(1 + 2 = 3\\) and \\(4 + 4 = 8\\)), but the slices do not get smaller when two people eat them, so the denominator stays \\(4\\): \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\) of the watermelon.",
        "misconceptionId": "G4-FRACADD:d23-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d23-B",
        "description": "Chose \\(\\frac{1}{4}\\) of the watermelon",
        "rootCause": "Wrong Operation Substituted — Subtracted Ria's slice from her brother's two slices (\\(2\\) - \\(1 = 1\\)) instead of adding the two shares; altogether means add, so \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\) of the watermelon.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-COMPARE:d23-C",
        "description": "Chose \\(\\frac{2}{4}\\) of the watermelon",
        "rootCause": "Values Not Actually Compared — Took the larger share by itself and left Ria's slice out of the total; the two shares must be put together: \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\) of the watermelon.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-FRACADD:d23-D",
        "description": "Chose \\(\\frac{3}{8}\\) of the watermelon",
        "rootCause": "Denominators Added as Well as Numerators — Added the denominators as well as the numerators (\\(1 + 2 = 3\\) and \\(4 + 4 = 8\\)), but the slices do not get smaller when two people eat them, so the denominator stays \\(4\\): \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\) of the watermelon.",
        "remediation": "When the pieces are the same size, add or subtract the numerators and keep the denominator: 3/8 + 4/8 = 7/8."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "Each large water bottle on a shelf is marked in \\(12\\) equal steps up the side. The water left on the shelf comes to \\(\\frac{22}{12}\\) bottles. Written as a mixed number, how much water is this?",
    "options": [
      {
        "text": "\\(10\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(10\\frac{1}{12}\\). Read the remainder of \\(22 ÷ 12\\) as the number of full bottles and the quotient as the steps over, which turns the answer upside down. One bottle is full with \\(10\\) steps over, giving \\(1\\frac{10}{12}\\).",
        "misconceptionId": "G4-FRACLINE:d24-A"
      },
      {
        "text": "\\(1\\frac{10}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(22 ÷ 12 = 1\\) remainder \\(10\\), so \\(22\\) twelfths fill \\(1\\) whole bottle with \\(10\\) steps over: \\(\\frac{22}{12} = 1\\frac{10}{12}\\)."
      },
      {
        "text": "\\(2\\frac{10}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{10}{12}\\). Treated the second bottle as if it were already full, writing \\(2\\) bottles and keeping the \\(10\\) steps over as well. Only one bottle is full, so the answer is \\(1\\frac{10}{12}\\).",
        "misconceptionId": "G4-FRACLINE:d24-C"
      },
      {
        "text": "\\(12\\frac{10}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(12\\frac{10}{12}\\). Used the \\(12\\) below the line as a count of full bottles and kept the \\(10\\) steps over beside it. The \\(12\\) says how many equal steps one bottle holds, so the answer is \\(1\\frac{10}{12}\\).",
        "misconceptionId": "G4-FRACLINE:d24-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d24-A",
        "description": "Chose \\(10\\frac{1}{12}\\)",
        "rootCause": "Number Line Steps Miscounted — Read the remainder of \\(22 ÷ 12\\) as the number of full bottles and the quotient as the steps over, which turns the answer upside down.",
        "remediation": "One bottle is full with \\(10\\) steps over, giving \\(1\\frac{10}{12}\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:d24-C",
        "description": "Chose \\(2\\frac{10}{12}\\)",
        "rootCause": "Number Line Steps Miscounted — Treated the second bottle as if it were already full, writing \\(2\\) bottles and keeping the \\(10\\) steps over as well.",
        "remediation": "Only one bottle is full, so the answer is \\(1\\frac{10}{12}\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:d24-D",
        "description": "Chose \\(12\\frac{10}{12}\\)",
        "rootCause": "Number Line Steps Miscounted — Used the \\(12\\) below the line as a count of full bottles and kept the \\(10\\) steps over beside it.",
        "remediation": "The \\(12\\) says how many equal steps one bottle holds, so the answer is \\(1\\frac{10}{12}\\)."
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
    "question": "The strip shown is a slab of barfi cut into equal pieces. Arjun presses pistachios on some of the pieces, and those pieces are shaded. What fraction of the slab has pistachios on it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"-\">\n<rect class=\"part t0\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"350\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"410\" y=\"16\" width=\"60\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"470\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"410\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{5}\\) of the barfi",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) of the barfi. Wrote the \\(3\\) shaded pieces over the \\(5\\) unshaded pieces, using the unshaded pieces as the total. The total is every piece of the slab, so the pistachio part is \\(\\frac{3}{8}\\) of the barfi.",
        "misconceptionId": "G4-FRACWHOLE:r1-A"
      },
      {
        "text": "\\(\\frac{3}{6}\\) of the barfi",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\) of the barfi. Counted the pieces only from the first shaded piece to the last shaded piece and used those \\(6\\) as the total. The pieces outside that stretch belong to the slab too, so the total is \\(8\\) and the answer is \\(\\frac{3}{8}\\) of the barfi.",
        "misconceptionId": "G4-FRACWHOLE:r1-B"
      },
      {
        "text": "\\(\\frac{2}{8}\\) of the barfi",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{8}\\) of the barfi. Counted the two shaded pieces that touch as one block and the lone shaded piece as another block, so \\(2\\) blocks over \\(8\\) pieces. Every shaded piece is counted on its own: \\(3\\) pieces out of \\(8\\) is \\(\\frac{3}{8}\\) of the barfi.",
        "misconceptionId": "G4-COUNT:r1-C"
      },
      {
        "text": "\\(\\frac{3}{8}\\) of the barfi",
        "correct": true,
        "feedback": "Correct. \\(3\\) of the slab's \\(8\\) equal pieces are shaded, so \\(\\frac{3}{8}\\) of the barfi has pistachios."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the shaded fraction of a rangoli.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACWHOLE:r1-A",
        "description": "Chose \\(\\frac{3}{5}\\) of the barfi",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(3\\) shaded pieces over the \\(5\\) unshaded pieces, using the unshaded pieces as the total.",
        "remediation": "The total is every piece of the slab, so the pistachio part is \\(\\frac{3}{8}\\) of the barfi."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r1-B",
        "description": "Chose \\(\\frac{3}{6}\\) of the barfi",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the pieces only from the first shaded piece to the last shaded piece and used those \\(6\\) as the total.",
        "remediation": "The pieces outside that stretch belong to the slab too, so the total is \\(8\\) and the answer is \\(\\frac{3}{8}\\) of the barfi."
      },
      {
        "misconceptionId": "G4-COUNT:r1-C",
        "description": "Chose \\(\\frac{2}{8}\\) of the barfi",
        "rootCause": "Counting Off-By-One — Counted the two shaded pieces that touch as one block and the lone shaded piece as another block, so \\(2\\) blocks over \\(8\\) pieces.",
        "remediation": "Every shaded piece is counted on its own: \\(3\\) pieces out of \\(8\\) is \\(\\frac{3}{8}\\) of the barfi."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "The strips shown are two copies of the same cake. Strip A shows how much of the cake has icing, and strip B shows the same cake cut into more equal strips. How much of strip B needs icing to match strip A?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 168\" width=\"550\" height=\"168\" role=\"img\" aria-label=\"Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 4 equal parts, with the first 3 parts from the left shaded brick red, and the other part white; strip B is divided into equal parts, with none of the parts shaded\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two strips of the same length, one above the other and lined up at the left, labelled A and B; strip A is divided into 4 equal parts, with the first 3 parts from the left shaded brick red, and the other part white; strip B is divided into equal parts, with none of the parts shaded</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"168\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"A\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"120\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"170\" y=\"16\" width=\"120\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"290\" y=\"16\" width=\"120\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"16\" width=\"120\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"170\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"290\" y=\"16\" width=\"120\" height=\"56\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"26\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-bar\" data-fig=\"B\">\n<rect class=\"part t0\" x=\"50\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"90\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"130\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"170\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"210\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"250\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"290\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"330\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"370\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"450\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"490\" y=\"96\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"label\" x=\"26\" y=\"131\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{12}\\) of the cake",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\) of the cake. Multiplied the bottom number \\(4\\) by \\(3\\) and copied the \\(3\\) on top straight down, so the top number never changed. Both numbers are tripled: \\(3 × 3 = 9\\) and \\(4 × 3 = 12\\), so \\(\\frac{9}{12}\\) of the cake has icing.",
        "misconceptionId": "G4-EQUIV:r2-A"
      },
      {
        "text": "\\(\\frac{9}{12}\\) of the cake",
        "correct": true,
        "feedback": "Correct. \\(12 ÷ 4 = 3\\), so multiply both numbers of \\(\\frac{3}{4}\\) by \\(3\\), giving \\(3 × 3 = 9\\) and \\(4 × 3 = 12\\), which is \\(\\frac{9}{12}\\) of the cake."
      },
      {
        "text": "\\(\\frac{8}{12}\\) of the cake",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{12}\\) of the cake. Subtracted the old bottom number from the new one, because \\(12\\) - \\(4 = 8\\), and used the answer as the top number. A difference does not belong on top; tripling both numbers of \\(\\frac{3}{4}\\) gives \\(\\frac{9}{12}\\).",
        "misconceptionId": "G4-EQUIV:r2-C"
      },
      {
        "text": "\\(\\frac{4}{12}\\) of the cake",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{12}\\) of the cake. Counted the \\(4\\) equal strips of strip A and put that count over \\(12\\), using the whole count of strips in place of the iced ones. The iced part is \\(3\\) of the \\(4\\) strips, and tripling both numbers of \\(\\frac{3}{4}\\) gives \\(\\frac{9}{12}\\).",
        "misconceptionId": "G4-FRACWHOLE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the shaded part of a hall floor in tenths.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:r2-A",
        "description": "Chose \\(\\frac{3}{12}\\) of the cake",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied the bottom number \\(4\\) by \\(3\\) and copied the \\(3\\) on top straight down, so the top number never changed.",
        "remediation": "Both numbers are tripled: \\(3 × 3 = 9\\) and \\(4 × 3 = 12\\), so \\(\\frac{9}{12}\\) of the cake has icing."
      },
      {
        "misconceptionId": "G4-EQUIV:r2-C",
        "description": "Chose \\(\\frac{8}{12}\\) of the cake",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Subtracted the old bottom number from the new one, because \\(12\\) - \\(4 = 8\\), and used the answer as the top number.",
        "remediation": "A difference does not belong on top; tripling both numbers of \\(\\frac{3}{4}\\) gives \\(\\frac{9}{12}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r2-D",
        "description": "Chose \\(\\frac{4}{12}\\) of the cake",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the \\(4\\) equal strips of strip A and put that count over \\(12\\), using the whole count of strips in place of the iced ones.",
        "remediation": "The iced part is \\(3\\) of the \\(4\\) strips, and tripling both numbers of \\(\\frac{3}{4}\\) gives \\(\\frac{9}{12}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A ribbon runs from \\(0\\) at one end to \\(1\\) at the other, with \\(8\\) equal steps between the two ends. The mark \\(3\\) steps from the \\(0\\) end is labelled W. What fraction of the ribbon is W at?",
    "options": [
      {
        "text": "\\(\\frac{3}{8}\\) of the ribbon",
        "correct": true,
        "feedback": "Correct. The ribbon has \\(8\\) equal steps and W is \\(3\\) steps from the \\(0\\) end, so W is at \\(\\frac{3}{8}\\) of the ribbon."
      },
      {
        "text": "\\(\\frac{3}{4}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\) of the ribbon. Halved the \\(8\\) steps to \\(4\\) and kept \\(3\\) as the top number, naming quarters the ribbon is not cut into. The ribbon has \\(8\\) equal steps and W stands at \\(3\\) of them.",
        "misconceptionId": "G4-FRACLINE:r3-B"
      },
      {
        "text": "\\(\\frac{5}{8}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\) of the ribbon. Counted the steps back from the \\(1\\) end, \\(8 − 3 = 5\\), instead of forward from the \\(0\\) end. W stands \\(3\\) steps from the \\(0\\) end.",
        "misconceptionId": "G4-FRACLINE:r3-C"
      },
      {
        "text": "\\(\\frac{1}{8}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\) of the ribbon. Wrote the size of one step as the answer and stopped there, although W stands \\(3\\) of those steps from the \\(0\\) end. Three steps of \\(\\frac{1}{8}\\) make \\(\\frac{3}{8}\\).",
        "misconceptionId": "G4-FRACLINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the fraction at a labelled mark on a measuring jug.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:r3-B",
        "description": "Chose \\(\\frac{3}{4}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Halved the \\(8\\) steps to \\(4\\) and kept \\(3\\) as the top number, naming quarters the ribbon is not cut into.",
        "remediation": "The ribbon has \\(8\\) equal steps and W stands at \\(3\\) of them."
      },
      {
        "misconceptionId": "G4-FRACLINE:r3-C",
        "description": "Chose \\(\\frac{5}{8}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Counted the steps back from the \\(1\\) end, \\(8 − 3 = 5\\), instead of forward from the \\(0\\) end.",
        "remediation": "W stands \\(3\\) steps from the \\(0\\) end."
      },
      {
        "misconceptionId": "G4-FRACLINE:r3-D",
        "description": "Chose \\(\\frac{1}{8}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Wrote the size of one step as the answer and stopped there, although W stands \\(3\\) of those steps from the \\(0\\) end.",
        "remediation": "Three steps of \\(\\frac{1}{8}\\) make \\(\\frac{3}{8}\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A bag of \\(90\\) ladoos is made for a wedding. \\(\\frac{1}{10}\\) of the ladoos in the bag are made with jaggery instead of sugar. How many of them are made with jaggery?",
    "options": [
      {
        "text": "\\(45\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(45\\) ladoos. Split the bag into two halves rather than the ten groups the fraction names, \\(90 ÷ 2 = 45\\). Ten groups give \\(90 ÷ 10 = 9\\) jaggery ladoos.",
        "misconceptionId": "G4-FRACQTY:r4-A"
      },
      {
        "text": "\\(19\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(19\\) ladoos. Added the \\(10\\) back on once the sharing was already done, \\(90 ÷ 10 = 9\\) and then \\(9 + 10 = 19\\). Nothing is added after sharing, so the answer is \\(9\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:r4-B"
      },
      {
        "text": "\\(9\\) ladoos",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{10}\\) means \\(10\\) equal groups, so \\(90 ÷ 10 = 9\\) ladoos."
      },
      {
        "text": "\\(80\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(80\\) ladoos. Counted \\(10\\) ladoos out of the bag instead of dividing the bag into \\(10\\) equal parts, \\(90\\) - \\(10 = 80\\). Dividing gives \\(90 ÷ 10 = 9\\) ladoos.",
        "misconceptionId": "G4-FRACQTY:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a tenth of a collection of marbles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:r4-A",
        "description": "Chose \\(45\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Split the bag into two halves rather than the ten groups the fraction names, \\(90 ÷ 2 = 45\\).",
        "remediation": "Ten groups give \\(90 ÷ 10 = 9\\) jaggery ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:r4-B",
        "description": "Chose \\(19\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the \\(10\\) back on once the sharing was already done, \\(90 ÷ 10 = 9\\) and then \\(9 + 10 = 19\\).",
        "remediation": "Nothing is added after sharing, so the answer is \\(9\\) ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:r4-D",
        "description": "Chose \\(80\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted \\(10\\) ladoos out of the bag instead of dividing the bag into \\(10\\) equal parts, \\(90\\) - \\(10 = 80\\).",
        "remediation": "Dividing gives \\(90 ÷ 10 = 9\\) ladoos."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "The strip shown is a large bar of chocolate made of equal squares. Jai eats the squares shaded in the first step on Monday and the squares shaded in the second step on Tuesday. What fraction of the bar has he eaten in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red and some shaded light orange, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red and some shaded light orange, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"-\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"40\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"90\" y=\"16\" width=\"40\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"130\" y=\"16\" width=\"40\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"170\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"210\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"250\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"290\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"330\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"370\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"410\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"450\" y=\"16\" width=\"40\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"490\" y=\"16\" width=\"40\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"90\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"130\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h2\" x=\"170\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"210\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"250\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"290\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"330\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"370\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"410\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"450\" y=\"16\" width=\"40\" height=\"56\" fill=\"url(#h2)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{1}{12}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{12}\\) of the bar. Counted the unshaded squares still left on the bar after both helpings instead of the squares eaten; the question asks how much was eaten, so \\(\\frac{3}{12} + \\frac{8}{12} = \\frac{11}{12}\\) of the bar.",
        "misconceptionId": "G4-WRONGQ:r5-A"
      },
      {
        "text": "\\(\\frac{11}{12}\\) of the bar",
        "correct": true,
        "feedback": "Correct. Count \\(12\\) equal squares, \\(3\\) eaten on Monday and \\(8\\) on Tuesday, so add the numerators and keep twelfths: \\(3 + 8 = 11\\), giving \\(\\frac{11}{12}\\) of the bar."
      },
      {
        "text": "\\(\\frac{3}{8}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\) of the bar. Wrote Monday's \\(3\\) squares over Tuesday's \\(8\\) squares instead of over the \\(12\\) squares of the whole bar; both helpings are twelfths, so \\(\\frac{3}{12} + \\frac{8}{12} = \\frac{11}{12}\\) of the bar.",
        "misconceptionId": "G4-FRACWHOLE:r5-C"
      },
      {
        "text": "\\(\\frac{9}{12}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\) of the bar. Counted the squares not shaded in the first step (\\(12\\) - \\(3 = 9\\)), answering how much was left after Monday instead of how much was eaten in all: \\(\\frac{3}{12} + \\frac{8}{12} = \\frac{11}{12}\\) of the bar.",
        "misconceptionId": "G4-FRACLINE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding two shares of the idlis on one plate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r5-A",
        "description": "Chose \\(\\frac{1}{12}\\) of the bar",
        "rootCause": "Wrong Value Reported — Counted the unshaded squares still left on the bar after both helpings instead of the squares eaten; the question asks how much was eaten, so \\(\\frac{3}{12} + \\frac{8}{12} = \\frac{11}{12}\\) of the bar.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r5-C",
        "description": "Chose \\(\\frac{3}{8}\\) of the bar",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote Monday's \\(3\\) squares over Tuesday's \\(8\\) squares instead of over the \\(12\\) squares of the whole bar; both helpings are twelfths, so \\(\\frac{3}{12} + \\frac{8}{12} = \\frac{11}{12}\\) of the bar.",
        "remediation": "The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about."
      },
      {
        "misconceptionId": "G4-FRACLINE:r5-D",
        "description": "Chose \\(\\frac{9}{12}\\) of the bar",
        "rootCause": "Number Line Steps Miscounted — Counted the squares not shaded in the first step (\\(12\\) - \\(3 = 9\\)), answering how much was left after Monday instead of how much was eaten in all: \\(\\frac{3}{12} + \\frac{8}{12} = \\frac{11}{12}\\) of the bar.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "Amma pours pickle into jars of \\(4\\) equal bowls. Her kitchen holds \\(\\frac{14}{4}\\) jars of pickle. Write \\(\\frac{14}{4}\\) as a mixed number of jars.",
    "options": [
      {
        "text": "\\(12\\frac{2}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(12\\frac{2}{4}\\). Multiplied the \\(3\\) full jars by \\(4\\) and wrote those \\(12\\) bowls in the place where the number of jars belongs. The whole-number part counts jars, not bowls, so the answer is \\(3\\frac{2}{4}\\).",
        "misconceptionId": "G4-MIXED:r6-A"
      },
      {
        "text": "\\(2\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{3}{4}\\). Reversed the two numbers \\(14 ÷ 4\\) gives, using the \\(2\\) leftover bowls as a count of jars and \\(3\\) of the jars as quarters. The quotient \\(3\\) counts the full jars, so the answer is \\(3\\frac{2}{4}\\).",
        "misconceptionId": "G4-MIXED:r6-B"
      },
      {
        "text": "\\(4\\frac{2}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{2}{4}\\). Took the number under the line, \\(4\\), to be how many jars are full and left the \\(2\\) bowls over as they were. The \\(4\\) sets the size of each part, so the answer is \\(3\\frac{2}{4}\\).",
        "misconceptionId": "G4-MIXED:r6-C"
      },
      {
        "text": "\\(3\\frac{2}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(14 ÷ 4 = 3\\) remainder \\(2\\), so \\(14\\) quarters fill \\(3\\) whole jars with \\(2\\) quarters over: \\(\\frac{14}{4} = 3\\frac{2}{4}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing \\(\\frac{15}{6}\\) overs into a mixed number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:r6-A",
        "description": "Chose \\(12\\frac{2}{4}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Multiplied the \\(3\\) full jars by \\(4\\) and wrote those \\(12\\) bowls in the place where the number of jars belongs.",
        "remediation": "The whole-number part counts jars, not bowls, so the answer is \\(3\\frac{2}{4}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:r6-B",
        "description": "Chose \\(2\\frac{3}{4}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Reversed the two numbers \\(14 ÷ 4\\) gives, using the \\(2\\) leftover bowls as a count of jars and \\(3\\) of the jars as quarters.",
        "remediation": "The quotient \\(3\\) counts the full jars, so the answer is \\(3\\frac{2}{4}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:r6-C",
        "description": "Chose \\(4\\frac{2}{4}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Took the number under the line, \\(4\\), to be how many jars are full and left the \\(2\\) bowls over as they were.",
        "remediation": "The \\(4\\) sets the size of each part, so the answer is \\(3\\frac{2}{4}\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "The circle shown is a rangoli made of \\(6\\) pairs of matching sections. Some of the sections are filled with powder, and those sections are shaded. What fraction of the rangoli is shaded?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" width=\"200\" height=\"200\" role=\"img\" aria-label=\"A circle; it is divided into equal parts, with some of the parts shaded violet, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; it is divided into equal parts, with some of the parts shaded violet, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"200\" height=\"200\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-pie\" data-fig=\"-\">\n<path class=\"part t0\" d=\"M 100.00 100.00 L 100.00 20.00 A 80 80 0 0 1 140.00 30.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 140.00 30.72 A 80 80 0 0 1 169.28 60.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 169.28 60.00 A 80 80 0 0 1 180.00 100.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 180.00 100.00 A 80 80 0 0 1 169.28 140.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 169.28 140.00 A 80 80 0 0 1 140.00 169.28 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 140.00 169.28 A 80 80 0 0 1 100.00 180.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 100.00 180.00 A 80 80 0 0 1 60.00 169.28 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 60.00 169.28 A 80 80 0 0 1 30.72 140.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 30.72 140.00 A 80 80 0 0 1 20.00 100.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 20.00 100.00 A 80 80 0 0 1 30.72 60.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 100.00 L 30.72 60.00 A 80 80 0 0 1 60.00 30.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 100.00 L 60.00 30.72 A 80 80 0 0 1 100.00 20.00 Z\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 140.00 30.72 A 80 80 0 0 1 169.28 60.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 169.28 60.00 A 80 80 0 0 1 180.00 100.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 100.00 180.00 A 80 80 0 0 1 60.00 169.28 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 20.00 100.00 A 80 80 0 0 1 30.72 60.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 100.00 L 60.00 30.72 A 80 80 0 0 1 100.00 20.00 Z\" fill=\"url(#h1)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{12}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\) of the rangoli. Counted only the shaded sections that stand on their own and passed over the two shaded sections that touch. All the shaded sections count: there are \\(5\\) of them, so it is \\(\\frac{5}{12}\\) of the rangoli.",
        "misconceptionId": "G4-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(\\frac{5}{6}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\) of the rangoli. Counted the \\(6\\) pairs as the sections of the rangoli and wrote the \\(5\\) shaded sections over \\(6\\). A pair holds two sections, so the rangoli is \\(12\\) sections and the answer is \\(\\frac{5}{12}\\) of the rangoli.",
        "misconceptionId": "G4-FRACWHOLE:r7-B"
      },
      {
        "text": "\\(\\frac{5}{12}\\) of the rangoli",
        "correct": true,
        "feedback": "Correct. Five of the rangoli's \\(12\\) equal sections are shaded, so \\(\\frac{5}{12}\\) of the rangoli is shaded."
      },
      {
        "text": "\\(\\frac{4}{12}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{12}\\) of the rangoli. Counted the shaded stretches instead of the shaded sections: the two shaded sections that touch were counted as one stretch, giving \\(4\\). Five separate sections are shaded, so it is \\(\\frac{5}{12}\\) of the rangoli.",
        "misconceptionId": "G4-WRONGOP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the shaded fraction of a paper strip.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r7-A",
        "description": "Chose \\(\\frac{3}{12}\\) of the rangoli",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the shaded sections that stand on their own and passed over the two shaded sections that touch.",
        "remediation": "All the shaded sections count: there are \\(5\\) of them, so it is \\(\\frac{5}{12}\\) of the rangoli."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r7-B",
        "description": "Chose \\(\\frac{5}{6}\\) of the rangoli",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the \\(6\\) pairs as the sections of the rangoli and wrote the \\(5\\) shaded sections over \\(6\\).",
        "remediation": "A pair holds two sections, so the rangoli is \\(12\\) sections and the answer is \\(\\frac{5}{12}\\) of the rangoli."
      },
      {
        "misconceptionId": "G4-WRONGOP:r7-D",
        "description": "Chose \\(\\frac{4}{12}\\) of the rangoli",
        "rootCause": "Wrong Operation Substituted — Counted the shaded stretches instead of the shaded sections: the two shaded sections that touch were counted as one stretch, giving \\(4\\).",
        "remediation": "Five separate sections are shaded, so it is \\(\\frac{5}{12}\\) of the rangoli."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "The circles shown are two pizzas of the same size. Circle A is cut into many equal pieces and shows how much of that pizza has corn on it. Circle B is a pizza cut into fewer equal pieces. How much of pizza B needs corn to match pizza A?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 230\" width=\"420\" height=\"230\" role=\"img\" aria-label=\"Two circles of the same size, side by side, labelled A and B; circle A is divided into 10 equal parts, with the first 6 parts, going clockwise from the top, shaded brick red, and the other 4 parts white; circle B is divided into equal parts, with none of the parts shaded\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two circles of the same size, side by side, labelled A and B; circle A is divided into 10 equal parts, with the first 6 parts, going clockwise from the top, shaded brick red, and the other 4 parts white; circle B is divided into equal parts, with none of the parts shaded</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"420\" height=\"230\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-pie\" data-fig=\"A\">\n<path class=\"part t1\" d=\"M 100.00 130.00 L 100.00 50.00 A 80 80 0 0 1 147.02 65.28 Z\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 147.02 65.28 A 80 80 0 0 1 176.08 105.28 Z\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 176.08 105.28 A 80 80 0 0 1 176.08 154.72 Z\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 176.08 154.72 A 80 80 0 0 1 147.02 194.72 Z\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 147.02 194.72 A 80 80 0 0 1 100.00 210.00 Z\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t1\" d=\"M 100.00 130.00 L 100.00 210.00 A 80 80 0 0 1 52.98 194.72 Z\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 52.98 194.72 A 80 80 0 0 1 23.92 154.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 23.92 154.72 A 80 80 0 0 1 23.92 105.28 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 23.92 105.28 A 80 80 0 0 1 52.98 65.28 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 100.00 130.00 L 52.98 65.28 A 80 80 0 0 1 100.00 50.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 100.00 50.00 A 80 80 0 0 1 147.02 65.28 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 147.02 65.28 A 80 80 0 0 1 176.08 105.28 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 176.08 105.28 A 80 80 0 0 1 176.08 154.72 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 176.08 154.72 A 80 80 0 0 1 147.02 194.72 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 147.02 194.72 A 80 80 0 0 1 100.00 210.00 Z\" fill=\"url(#h1)\"/>\n<path class=\"hatch h1\" d=\"M 100.00 130.00 L 100.00 210.00 A 80 80 0 0 1 52.98 194.72 Z\" fill=\"url(#h1)\"/>\n<text class=\"label\" x=\"100.00\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-pie\" data-fig=\"B\">\n<path class=\"part t0\" d=\"M 320.00 130.00 L 320.00 50.00 A 80 80 0 0 1 396.08 105.28 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 396.08 105.28 A 80 80 0 0 1 367.02 194.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 367.02 194.72 A 80 80 0 0 1 272.98 194.72 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 272.98 194.72 A 80 80 0 0 1 243.92 105.28 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path class=\"part t0\" d=\"M 320.00 130.00 L 243.92 105.28 A 80 80 0 0 1 320.00 50.00 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text class=\"label\" x=\"320.00\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{5}\\) of the pizza",
        "correct": true,
        "feedback": "Correct. \\(10 ÷ 2 = 5\\), so divide both numbers of \\(\\frac{6}{10}\\) by \\(2\\), giving \\(6 ÷ 2 = 3\\) and \\(10 ÷ 2 = 5\\), which is \\(\\frac{3}{5}\\) of the pizza."
      },
      {
        "text": "\\(\\frac{1}{5}\\) of the pizza",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\) of the pizza. Took \\(5\\) away from both numbers, because the bottom number had to fall from \\(10\\) to \\(5\\), and so \\(6\\) - \\(5 = 1\\) and \\(10\\) - \\(5 = 5\\). Equal subtractions change the share; halving both numbers keeps it, so \\(6 ÷ 2 = 3\\) over \\(10 ÷ 2 = 5\\).",
        "misconceptionId": "G4-EQUIV:r8-B"
      },
      {
        "text": "\\(\\frac{3}{10}\\) of the pizza",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\) of the pizza. Halved the \\(6\\) on top and left the \\(10\\) underneath as it was, so only the top number shrank. Both numbers are halved: \\(6 ÷ 2 = 3\\) and \\(10 ÷ 2 = 5\\), giving \\(\\frac{3}{5}\\).",
        "misconceptionId": "G4-EQUIV:r8-C"
      },
      {
        "text": "\\(\\frac{4}{5}\\) of the pizza",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\) of the pizza. Counted the \\(4\\) pieces without corn and put that count over \\(5\\), so the part left plain was named instead. The part with corn is asked for, and halving both numbers of \\(\\frac{6}{10}\\) gives \\(\\frac{3}{5}\\).",
        "misconceptionId": "G4-FRACWHOLE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a cake marked in thirds with one marked in sixths.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:r8-B",
        "description": "Chose \\(\\frac{1}{5}\\) of the pizza",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Took \\(5\\) away from both numbers, because the bottom number had to fall from \\(10\\) to \\(5\\), and so \\(6\\) - \\(5 = 1\\) and \\(10\\) - \\(5 = 5\\).",
        "remediation": "Equal subtractions change the share; halving both numbers keeps it, so \\(6 ÷ 2 = 3\\) over \\(10 ÷ 2 = 5\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:r8-C",
        "description": "Chose \\(\\frac{3}{10}\\) of the pizza",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Halved the \\(6\\) on top and left the \\(10\\) underneath as it was, so only the top number shrank.",
        "remediation": "Both numbers are halved: \\(6 ÷ 2 = 3\\) and \\(10 ÷ 2 = 5\\), giving \\(\\frac{3}{5}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r8-D",
        "description": "Chose \\(\\frac{4}{5}\\) of the pizza",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the \\(4\\) pieces without corn and put that count over \\(5\\), so the part left plain was named instead.",
        "remediation": "The part with corn is asked for, and halving both numbers of \\(\\frac{6}{10}\\) gives \\(\\frac{3}{5}\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "The number line shown is the scale of a measuring jug, with \\(0\\) at the bottom and \\(1\\) at the top. The mark labelled N is the level of the water. What fraction of the jug is still empty above N?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 100\" width=\"560\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 1 with equally spaced marks; point N is marked on the line\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 1 with equally spaced marks; point N is marked on the line</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"560\" height=\"100\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-line\" data-fig=\"-\">\n<line class=\"axis\" x1=\"40\" y1=\"62\" x2=\"520\" y2=\"62\" stroke=\"#111314\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<line class=\"tick-whole\" x1=\"40.00\" y1=\"53\" x2=\"40.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick\" x1=\"120.00\" y1=\"57\" x2=\"120.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"200.00\" y1=\"57\" x2=\"200.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"280.00\" y1=\"57\" x2=\"280.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"360.00\" y1=\"57\" x2=\"360.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"440.00\" y1=\"57\" x2=\"440.00\" y2=\"67\" stroke=\"#111314\" stroke-width=\"2\"/>\n<line class=\"tick-whole\" x1=\"520.00\" y1=\"53\" x2=\"520.00\" y2=\"71\" stroke=\"#111314\" stroke-width=\"3\"/>\n<text class=\"whole\" x=\"40.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"whole\" x=\"520.00\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#111314\">1</text>\n<circle class=\"point\" cx=\"360.00\" cy=\"62\" r=\"7\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"plabel\" x=\"360.00\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#111314\">N</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{6}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\) of the jug. Counted the mark N itself as the first step of the empty part, so one extra step went in. The empty part starts at N and holds only \\(2\\) steps up to the \\(1\\) mark.",
        "misconceptionId": "G4-FRACLINE:r9-A"
      },
      {
        "text": "\\(\\frac{4}{6}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\) of the jug. Read the level of the water, counted up from \\(0\\), instead of the empty part above it. The \\(4\\) steps below N are full, and the empty steps above N are \\(6 − 4 = 2\\).",
        "misconceptionId": "G4-WRONGOP:r9-B"
      },
      {
        "text": "\\(\\frac{2}{6}\\) of the jug",
        "correct": true,
        "feedback": "Correct. The empty part runs from N up to the \\(1\\) mark at the top, which is \\(2\\) of the jug's \\(6\\) equal steps, so \\(\\frac{2}{6}\\) of the jug is empty."
      },
      {
        "text": "\\(\\frac{2}{5}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\) of the jug. Used the \\(5\\) marks drawn between \\(0\\) and the top as the bottom number, although \\(5\\) such marks cut the jug into \\(6\\) equal steps. With \\(6\\) steps the bottom number is \\(6\\).",
        "misconceptionId": "G4-FRACLINE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the fraction at a mark given as a number of steps below the top of the scale.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:r9-A",
        "description": "Chose \\(\\frac{3}{6}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted the mark N itself as the first step of the empty part, so one extra step went in.",
        "remediation": "The empty part starts at N and holds only \\(2\\) steps up to the \\(1\\) mark."
      },
      {
        "misconceptionId": "G4-WRONGOP:r9-B",
        "description": "Chose \\(\\frac{4}{6}\\) of the jug",
        "rootCause": "Wrong Operation Substituted — Read the level of the water, counted up from \\(0\\), instead of the empty part above it.",
        "remediation": "The \\(4\\) steps below N are full, and the empty steps above N are \\(6 − 4 = 2\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:r9-D",
        "description": "Chose \\(\\frac{2}{5}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Used the \\(5\\) marks drawn between \\(0\\) and the top as the bottom number, although \\(5\\) such marks cut the jug into \\(6\\) equal steps.",
        "remediation": "With \\(6\\) steps the bottom number is \\(6\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A book has \\(96\\) pages. Asha has read \\(\\frac{1}{12}\\) of the book. How many pages has she read?",
    "options": [
      {
        "text": "\\(16\\) pages",
        "correct": false,
        "feedback": "Chose \\(16\\) pages. Counted two of the twelve equal groups of pages when \\(\\frac{1}{12}\\) names a single group, \\(96 ÷ 12 = 8\\) and then \\(8 + 8 = 16\\). One group is the whole of what she read, so \\(96 ÷ 12 = 8\\) pages.",
        "misconceptionId": "G4-FRACQTY:r10-A"
      },
      {
        "text": "\\(8\\) pages",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{12}\\) means \\(12\\) equal groups of pages, so \\(96 ÷ 12 = 8\\) pages."
      },
      {
        "text": "\\(20\\) pages",
        "correct": false,
        "feedback": "Chose \\(20\\) pages. Tacked the \\(12\\) on to the end of the share, \\(96 ÷ 12 = 8\\) and then \\(8 + 12 = 20\\). The share is finished at \\(8\\) pages.",
        "misconceptionId": "G4-FRACQTY:r10-C"
      },
      {
        "text": "\\(84\\) pages",
        "correct": false,
        "feedback": "Chose \\(84\\) pages. Treated the \\(12\\) as pages to take away rather than as the number of equal groups, \\(96\\) - \\(12 = 84\\). Twelve groups give \\(96 ÷ 12 = 8\\) pages.",
        "misconceptionId": "G4-FRACQTY:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a twelfth of a bag of ladoos.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:r10-A",
        "description": "Chose \\(16\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted two of the twelve equal groups of pages when \\(\\frac{1}{12}\\) names a single group, \\(96 ÷ 12 = 8\\) and then \\(8 + 8 = 16\\).",
        "remediation": "One group is the whole of what she read, so \\(96 ÷ 12 = 8\\) pages."
      },
      {
        "misconceptionId": "G4-FRACQTY:r10-C",
        "description": "Chose \\(20\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Tacked the \\(12\\) on to the end of the share, \\(96 ÷ 12 = 8\\) and then \\(8 + 12 = 20\\).",
        "remediation": "The share is finished at \\(8\\) pages."
      },
      {
        "misconceptionId": "G4-FRACQTY:r10-D",
        "description": "Chose \\(84\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Treated the \\(12\\) as pages to take away rather than as the number of equal groups, \\(96\\) - \\(12 = 84\\).",
        "remediation": "Twelve groups give \\(96 ÷ 12 = 8\\) pages."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Amma puts \\(12\\) idlis on a plate, all the same size. Ravi eats three of the idlis and Sita eats nine of them. Which fraction tells the larger of the two shares of the idlis on the plate?",
    "options": [
      {
        "text": "\\(\\frac{12}{12}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{12}\\) of the idlis on the plate. Added the two shares \\((3 + 9 = 12)\\) instead of comparing them; the question asks for the larger share, and \\(9\\) twelfths is more than \\(3\\) twelfths.",
        "misconceptionId": "G4-WRONGQ:r11-A"
      },
      {
        "text": "\\(\\frac{3}{12}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\) of the idlis on the plate. Picked the smaller of the two shares, reading \"larger\" as the share of the person named first; \\(9\\) twelfths is more than \\(3\\) twelfths, so \\(\\frac{9}{12}\\) is the larger share.",
        "misconceptionId": "G4-COMPARE:r11-B"
      },
      {
        "text": "\\(\\frac{6}{12}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{12}\\) of the idlis on the plate. Subtracted the smaller share from the larger (\\(9\\) - \\(3 = 6\\)) and gave the difference between the shares instead of the larger share itself, which is \\(\\frac{9}{12}\\).",
        "misconceptionId": "G4-WRONGOP:r11-C"
      },
      {
        "text": "\\(\\frac{9}{12}\\) of the idlis on the plate",
        "correct": true,
        "feedback": "Correct. Both shares are counted in twelfths of the same plate, and \\(9\\) twelfths is more than \\(3\\) twelfths, so \\(\\frac{9}{12}\\) of the idlis on the plate is the larger share."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two shares of a bar of \\(10\\) squares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r11-A",
        "description": "Chose \\(\\frac{12}{12}\\) of the idlis on the plate",
        "rootCause": "Wrong Value Reported — Added the two shares \\((3 + 9 = 12)\\) instead of comparing them; the question asks for the larger share, and \\(9\\) twelfths is more than \\(3\\) twelfths.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-COMPARE:r11-B",
        "description": "Chose \\(\\frac{3}{12}\\) of the idlis on the plate",
        "rootCause": "Values Not Actually Compared — Picked the smaller of the two shares, reading \"larger\" as the share of the person named first; \\(9\\) twelfths is more than \\(3\\) twelfths, so \\(\\frac{9}{12}\\) is the larger share.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-WRONGOP:r11-C",
        "description": "Chose \\(\\frac{6}{12}\\) of the idlis on the plate",
        "rootCause": "Wrong Operation Substituted — Subtracted the smaller share from the larger (\\(9\\) - \\(3 = 6\\)) and gave the difference between the shares instead of the larger share itself, which is \\(\\frac{9}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "A jar of pickle is full at \\(12\\) spoons. Amma has made \\(\\frac{29}{12}\\) jars. Which mixed number is the same amount as \\(\\frac{29}{12}\\)?",
    "options": [
      {
        "text": "\\(2\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(29 ÷ 12 = 2\\) remainder \\(5\\), so \\(29\\) twelfths fill \\(2\\) whole jars with \\(5\\) spoons over: \\(\\frac{29}{12} = 2\\frac{5}{12}\\)."
      },
      {
        "text": "\\(24\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(24\\frac{5}{12}\\). Counted the \\(24\\) spoons inside the \\(2\\) full jars and used that count of spoons where the number of jars belongs. Jars, not spoons, go in front of the fraction, so the answer is \\(2\\frac{5}{12}\\).",
        "misconceptionId": "G4-MIXED:r12-B"
      },
      {
        "text": "\\(5\\frac{2}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{2}{12}\\). Took the remainder of \\(29 ÷ 12\\) as the count of full jars and the quotient as the spoons over. Full jars come from the quotient \\(2\\) and the spoons over from the remainder \\(5\\), giving \\(2\\frac{5}{12}\\).",
        "misconceptionId": "G4-MIXED:r12-C"
      },
      {
        "text": "\\(2\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{5}{6}\\). Halved the denominator, counting the \\(12\\) spoons of a jar in pairs as \\(6\\), while leaving the \\(5\\) spoons over unchanged. A jar is \\(12\\) spoons, so the part over is \\(\\frac{5}{12}\\) and the answer is \\(2\\frac{5}{12}\\).",
        "misconceptionId": "G4-COUNT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing \\(\\frac{22}{12}\\) bottles into a mixed number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:r12-B",
        "description": "Chose \\(24\\frac{5}{12}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Counted the \\(24\\) spoons inside the \\(2\\) full jars and used that count of spoons where the number of jars belongs.",
        "remediation": "Jars, not spoons, go in front of the fraction, so the answer is \\(2\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G4-MIXED:r12-C",
        "description": "Chose \\(5\\frac{2}{12}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Took the remainder of \\(29 ÷ 12\\) as the count of full jars and the quotient as the spoons over.",
        "remediation": "Full jars come from the quotient \\(2\\) and the spoons over from the remainder \\(5\\), giving \\(2\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G4-COUNT:r12-D",
        "description": "Chose \\(2\\frac{5}{6}\\)",
        "rootCause": "Counting Off-By-One — Halved the denominator, counting the \\(12\\) spoons of a jar in pairs as \\(6\\), while leaving the \\(5\\) spoons over unchanged.",
        "remediation": "A jar is \\(12\\) spoons, so the part over is \\(\\frac{5}{12}\\) and the answer is \\(2\\frac{5}{12}\\)."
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
  title: "Fractions — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Equal parts and naming a fraction, fractions on a number line, comparing, adding and subtracting with the same denominator, equivalence, fractions of a quantity, and mixed numbers and proportion — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: equal parts and naming a fraction, fractions on a number line, comparing and adding fractions with the same denominator, equivalent fractions, fractions of a quantity, and mixed numbers. Write your working on paper before you choose. A fraction is written like 3/4. A mixed number is written like 1 3/4, meaning one whole and three quarters. An improper fraction like 7/4 is more than one whole. Some questions show a picture: look at the picture before you choose.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
