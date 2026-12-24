// Fractions — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch05-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch5FractionsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-5-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 3;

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
    "question": "A paper strip is folded into equal parts, all the same size. Meera colours \\(2\\) parts in the morning, and those \\(2\\) parts are \\(\\frac{1}{3}\\) of the strip. In the evening she colours one more part. What fraction of the strip is coloured altogether?",
    "options": [
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\). Counted the single part coloured in the evening over the strip's \\(6\\) parts and left the morning's \\(2\\) parts out of the count. Both colourings count: \\(2 + 1 = 3\\) parts of the \\(6\\), or \\(\\frac{3}{6}\\).",
        "misconceptionId": "G4-FRACQTY:w1-A"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Added the \\(3\\) of \\(\\frac{1}{3}\\) on to the \\(2\\) morning parts to work out how many parts the strip has, \\(2 + 3 = 5\\), and wrote the \\(3\\) coloured parts over that \\(5\\). One third means the strip holds \\(3\\) of those \\(2\\)-part shares, so it has \\(3 × 2 = 6\\) parts: \\(\\frac{3}{6}\\).",
        "misconceptionId": "G4-FRACWHOLE:w1-B"
      },
      {
        "text": "\\(\\frac{3}{6}\\)",
        "correct": true,
        "feedback": "Correct. The \\(2\\) morning parts are one third, so the strip has \\(3 × 2 = 6\\) equal parts, and \\(2 + 1 = 3\\) of them are coloured: \\(\\frac{3}{6}\\)."
      },
      {
        "text": "\\(\\frac{3}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{3}\\). Read the \\(3\\) underneath in \\(\\frac{1}{3}\\) as the number of parts in the whole strip and wrote the \\(3\\) coloured parts over it. That \\(3\\) says how many of those \\(2\\)-part shares make the strip, so the strip has \\(6\\) parts and the answer is \\(\\frac{3}{6}\\).",
        "misconceptionId": "G4-FRACWHOLE:w1-D"
      }
    ],
    "retryHint": "The \\(2\\) parts you are told about make one of three equal shares of the strip, so work out how many parts the whole strip has before you count the coloured ones.",
    "backward": "Naming a fraction, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:w1-A",
        "description": "Chose \\(\\frac{1}{6}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted the single part coloured in the evening over the strip's \\(6\\) parts and left the morning's \\(2\\) parts out of the count.",
        "remediation": "Both colourings count: \\(2 + 1 = 3\\) parts of the \\(6\\), or \\(\\frac{3}{6}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:w1-B",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Added the \\(3\\) of \\(\\frac{1}{3}\\) on to the \\(2\\) morning parts to work out how many parts the strip has, \\(2 + 3 = 5\\), and wrote the \\(3\\) coloured parts over that \\(5\\).",
        "remediation": "One third means the strip holds \\(3\\) of those \\(2\\)-part shares, so it has \\(3 × 2 = 6\\) parts: \\(\\frac{3}{6}\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:w1-D",
        "description": "Chose \\(\\frac{3}{3}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Read the \\(3\\) underneath in \\(\\frac{1}{3}\\) as the number of parts in the whole strip and wrote the \\(3\\) coloured parts over it.",
        "remediation": "That \\(3\\) says how many of those \\(2\\)-part shares make the strip, so the strip has \\(6\\) parts and the answer is \\(\\frac{3}{6}\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Riya eats \\(\\frac{2}{5}\\) of a pizza at one table. Sam eats \\(\\frac{3}{10}\\) of a pizza of the same size at the other table. Who eats more, and how do you know?",
    "options": [
      {
        "text": "They eat the same, because both of them eat less than half a pizza",
        "correct": false,
        "feedback": "Chose that they eat the same. Checked each share against half a pizza, found both of them below it, and went no further. Two shares on the same side of a half need not be equal: \\(\\frac{4}{10}\\) is more than \\(\\frac{3}{10}\\).",
        "misconceptionId": "G4-COMPAREFRAC:w2-A"
      },
      {
        "text": "Sam, because \\(3\\) is more than \\(2\\), so \\(\\frac{3}{10}\\) beats \\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose Sam, because \\(3\\) beats \\(2\\). Compared the top numbers alone, although fifths and tenths are pieces of different sizes. Putting both shares in tenths gives \\(\\frac{4}{10}\\) against \\(\\frac{3}{10}\\), so Riya eats more.",
        "misconceptionId": "G4-COMPAREFRAC:w2-B"
      },
      {
        "text": "Sam, because a pizza cut into \\(10\\) slices has bigger slices than one cut into \\(5\\)",
        "correct": false,
        "feedback": "Chose Sam, because \\(10\\) slices means bigger slices. Read the bigger bottom number as the bigger slice, but cutting one pizza into more slices makes every slice smaller, and \\(\\frac{2}{5}\\) is \\(\\frac{4}{10}\\).",
        "misconceptionId": "G4-COMPARE:w2-C"
      },
      {
        "text": "Riya, because \\(\\frac{2}{5}\\) is \\(\\frac{4}{10}\\) and \\(\\frac{4}{10}\\) is more than \\(\\frac{3}{10}\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 2 = 10\\) and \\(2 × 2 = 4\\), so Riya's \\(\\frac{2}{5}\\) is \\(\\frac{4}{10}\\), and \\(4\\) tenths is more than \\(3\\) tenths."
      }
    ],
    "retryHint": "Write both shares in tenths before you compare them.",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPAREFRAC:w2-A",
        "description": "Chose They eat the same, because both of them eat less than half a pizza",
        "rootCause": "Fractions Compared by One Number Only — Checked each share against half a pizza, found both of them below it, and went no further.",
        "remediation": "Two shares on the same side of a half need not be equal: \\(\\frac{4}{10}\\) is more than \\(\\frac{3}{10}\\)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:w2-B",
        "description": "Chose Sam, because \\(3\\) is more than \\(2\\), so \\(\\frac{3}{10}\\) beats \\(\\frac{2}{5}\\)",
        "rootCause": "Fractions Compared by One Number Only — Because \\(3\\) beats \\(2\\).",
        "remediation": "Compared the top numbers alone, although fifths and tenths are pieces of different sizes. Putting both shares in tenths gives \\(\\frac{4}{10}\\) against \\(\\frac{3}{10}\\), so Riya eats more."
      },
      {
        "misconceptionId": "G4-COMPARE:w2-C",
        "description": "Chose Sam, because a pizza cut into \\(10\\) slices has bigger slices than one cut into \\(5\\)",
        "rootCause": "Values Not Actually Compared — Because \\(10\\) slices means bigger slices.",
        "remediation": "Read the bigger bottom number as the bigger slice, but cutting one pizza into more slices makes every slice smaller, and \\(\\frac{2}{5}\\) is \\(\\frac{4}{10}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A long-jump sandpit has whole-metre marks at \\(0\\) m, \\(1\\) m, \\(2\\) m, \\(3\\) m, \\(4\\) m and \\(5\\) m, and each metre is divided into \\(5\\) equal steps. A jump lands on the mark \\(14\\) steps from \\(0\\) m. How far did the jump reach?",
    "options": [
      {
        "text": "\\(2\\frac{4}{5}\\)",
        "correct": true,
        "feedback": "Correct. Each metre is \\(5\\) steps, and \\(14 ÷ 5 = 2\\) remainder \\(4\\), so the jump reached \\(2\\frac{4}{5}\\) m."
      },
      {
        "text": "\\(4\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{2}{5}\\). Wrote the \\(4\\) left-over steps as the whole metres and the \\(2\\) whole metres as the fraction, swapping the two parts of the answer round. The jump passed \\(2\\) whole metres and \\(4\\) steps more.",
        "misconceptionId": "G4-FRACLINE:w3-B"
      },
      {
        "text": "\\(2\\frac{2}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{2}{6}\\). Counted \\(6\\) lines in each metre, both whole-metre marks included, as the steps in a metre, and divided \\(14\\) by \\(6\\) to get \\(2\\) remainder \\(2\\). Each metre holds \\(5\\) equal steps, so the division is \\(14 ÷ 5\\).",
        "misconceptionId": "G4-FRACLINE:w3-C"
      },
      {
        "text": "\\(3\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{4}{5}\\). Took the \\(3\\) m mark as the whole-number part because the jump landed past the \\(2\\) m mark, counting a metre the jump had not finished. The whole metres fully passed are \\(2\\).",
        "misconceptionId": "G4-FRACLINE:w3-D"
      }
    ],
    "retryHint": "Work out how many equal steps make one whole metre, divide the \\(14\\) steps by that number, and write the steps left over as a fraction of a metre.",
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:w3-B",
        "description": "Chose \\(4\\frac{2}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Wrote the \\(4\\) left-over steps as the whole metres and the \\(2\\) whole metres as the fraction, swapping the two parts of the answer round.",
        "remediation": "The jump passed \\(2\\) whole metres and \\(4\\) steps more."
      },
      {
        "misconceptionId": "G4-FRACLINE:w3-C",
        "description": "Chose \\(2\\frac{2}{6}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted \\(6\\) lines in each metre, both whole-metre marks included, as the steps in a metre, and divided \\(14\\) by \\(6\\) to get \\(2\\) remainder \\(2\\).",
        "remediation": "Each metre holds \\(5\\) equal steps, so the division is \\(14 ÷ 5\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:w3-D",
        "description": "Chose \\(3\\frac{4}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Took the \\(3\\) m mark as the whole-number part because the jump landed past the \\(2\\) m mark, counting a metre the jump had not finished.",
        "remediation": "The whole metres fully passed are \\(2\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "\\(\\frac{1}{4}\\) of a number is \\(7\\). What is the number?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Added the \\(4\\) to the \\(7\\) instead of multiplying by it, \\(7 + 4 = 11\\). The \\(4\\) means \\(4\\) equal parts, so the number is \\(7 × 4 = 28\\).",
        "misconceptionId": "G4-FRACQTY:w4-A"
      },
      {
        "text": "\\(28\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\) is one of \\(4\\) equal parts, so the number is \\(7 × 4 = 28\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Multiplied the \\(7\\) by the \\(3\\) parts outside the quarter and left the quarter itself out, \\(7 × 3 = 21\\). All \\(4\\) parts make the number, \\(7 × 4 = 28\\).",
        "misconceptionId": "G4-FRACQTY:w4-C"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Doubled the \\(7\\) because the fraction looked like a half, \\(7 × 2 = 14\\). The \\(4\\) underneath means \\(4\\) equal parts, so the number is \\(7 × 4 = 28\\).",
        "misconceptionId": "G4-OTHER:w4-D"
      }
    ],
    "retryHint": "Draw \\(4\\) equal boxes and write \\(7\\) in one of them. The number you want is all four boxes together.",
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:w4-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the \\(4\\) to the \\(7\\) instead of multiplying by it, \\(7 + 4 = 11\\).",
        "remediation": "The \\(4\\) means \\(4\\) equal parts, so the number is \\(7 × 4 = 28\\)."
      },
      {
        "misconceptionId": "G4-FRACQTY:w4-C",
        "description": "Chose \\(21\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the \\(7\\) by the \\(3\\) parts outside the quarter and left the quarter itself out, \\(7 × 3 = 21\\).",
        "remediation": "All \\(4\\) parts make the number, \\(7 × 4 = 28\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w4-D",
        "description": "Chose \\(14\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Doubled the \\(7\\) because the fraction looked like a half, \\(7 × 2 = 14\\).",
        "remediation": "The \\(4\\) underneath means \\(4\\) equal parts, so the number is \\(7 × 4 = 28\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "A large bar of chocolate has \\(12\\) equal squares. Arun eats \\(\\frac{3}{12}\\) of the bar and then \\(\\frac{4}{12}\\) of the bar. How much more of the bar must he eat to finish the whole bar?",
    "options": [
      {
        "text": "\\(\\frac{7}{12}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\) of the bar. Added the two helpings \\((3 + 4 = 7)\\) and stopped, giving the part he has already eaten instead of the part still to eat: \\(\\frac{12}{12}\\) - \\(\\frac{7}{12} = \\frac{5}{12}\\) of the bar.",
        "misconceptionId": "G4-WRONGOP:w5-A"
      },
      {
        "text": "\\(\\frac{9}{12}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\) of the bar. Took only the first helping away from the whole bar (\\(12\\) - \\(3 = 9\\)) and left out the \\(\\frac{4}{12}\\) he ate next: \\(\\frac{12}{12}\\) - \\(\\frac{7}{12} = \\frac{5}{12}\\) of the bar.",
        "misconceptionId": "G4-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(\\frac{5}{12}\\) of the bar",
        "correct": true,
        "feedback": "Correct. He has eaten \\(\\frac{3}{12} + \\frac{4}{12} = \\frac{7}{12}\\), and the whole bar is \\(\\frac{12}{12}\\), so \\(\\frac{12}{12}\\) - \\(\\frac{7}{12} = \\frac{5}{12}\\) of the bar is still to eat."
      },
      {
        "text": "\\(\\frac{1}{12}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{12}\\) of the bar. Subtracted the first helping from the second (\\(4\\) - \\(3 = 1\\)) and called that the part still to eat, never starting from the whole bar: \\(\\frac{12}{12}\\) - \\(\\frac{7}{12} = \\frac{5}{12}\\) of the bar.",
        "misconceptionId": "G4-OTHER:w5-D"
      }
    ],
    "retryHint": "Count how many twelfths he has eaten so far, then count on from that total to twelve twelfths.",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w5-A",
        "description": "Chose \\(\\frac{7}{12}\\) of the bar",
        "rootCause": "Wrong Operation Substituted — Added the two helpings \\((3 + 4 = 7)\\) and stopped, giving the part he has already eaten instead of the part still to eat: \\(\\frac{12}{12}\\) - \\(\\frac{7}{12} = \\frac{5}{12}\\) of the bar.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w5-B",
        "description": "Chose \\(\\frac{9}{12}\\) of the bar",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the first helping away from the whole bar (\\(12\\) - \\(3 = 9\\)) and left out the \\(\\frac{4}{12}\\) he ate next: \\(\\frac{12}{12}\\) - \\(\\frac{7}{12} = \\frac{5}{12}\\) of the bar.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:w5-D",
        "description": "Chose \\(\\frac{1}{12}\\) of the bar",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the first helping from the second (\\(4\\) - \\(3 = 1\\)) and called that the part still to eat, never starting from the whole bar: \\(\\frac{12}{12}\\) - \\(\\frac{7}{12} = \\frac{5}{12}\\) of the bar.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "Imran bowls the same number of overs at every practice. So far today he has bowled \\(\\frac{2}{6}\\) of his overs, and that is \\(8\\) overs. How many overs must he bowl today altogether?",
    "options": [
      {
        "text": "\\(4\\) overs",
        "correct": false,
        "feedback": "Chose \\(4\\) overs. Divided the \\(8\\) overs by \\(2\\) to find one sixth and then stopped, giving a single part in place of the whole practice. One sixth is \\(4\\) overs, and \\(4 × 6 = 24\\) overs.",
        "misconceptionId": "G4-FRACQTY:w6-A"
      },
      {
        "text": "\\(16\\) overs",
        "correct": false,
        "feedback": "Chose \\(16\\) overs. Multiplied the \\(8\\) overs by the \\(2\\) in \\(\\frac{2}{6}\\), using the number of parts he has bowled as the number of parts in the whole. One sixth is \\(8 ÷ 2 = 4\\) overs, and six sixths are \\(4 × 6 = 24\\) overs.",
        "misconceptionId": "G4-FRACWHOLE:w6-B"
      },
      {
        "text": "\\(48\\) overs",
        "correct": false,
        "feedback": "Chose \\(48\\) overs. Multiplied the \\(8\\) overs by \\(6\\), treating the \\(8\\) overs as one sixth of the practice when they are two sixths. Two sixths are \\(8\\) overs, so one sixth is \\(4\\) overs and the whole is \\(24\\) overs.",
        "misconceptionId": "G4-FRACQTY:w6-C"
      },
      {
        "text": "\\(24\\) overs",
        "correct": true,
        "feedback": "Correct. \\(8\\) overs is \\(2\\) sixths, so one sixth is \\(8 ÷ 2 = 4\\) overs, and six sixths are \\(4 × 6 = 24\\) overs."
      }
    ],
    "retryHint": "Find how many overs make one sixth before you do anything else, then think how many sixths make the whole practice.",
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:w6-A",
        "description": "Chose \\(4\\) overs",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided the \\(8\\) overs by \\(2\\) to find one sixth and then stopped, giving a single part in place of the whole practice.",
        "remediation": "One sixth is \\(4\\) overs, and \\(4 × 6 = 24\\) overs."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:w6-B",
        "description": "Chose \\(16\\) overs",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Multiplied the \\(8\\) overs by the \\(2\\) in \\(\\frac{2}{6}\\), using the number of parts he has bowled as the number of parts in the whole.",
        "remediation": "One sixth is \\(8 ÷ 2 = 4\\) overs, and six sixths are \\(4 × 6 = 24\\) overs."
      },
      {
        "misconceptionId": "G4-FRACQTY:w6-C",
        "description": "Chose \\(48\\) overs",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the \\(8\\) overs by \\(6\\), treating the \\(8\\) overs as one sixth of the practice when they are two sixths.",
        "remediation": "Two sixths are \\(8\\) overs, so one sixth is \\(4\\) overs and the whole is \\(24\\) overs."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "A plate holds \\(12\\) idlis, all the same size. At breakfast \\(\\frac{5}{12}\\) of the idlis on the plate are eaten. At lunch four more idlis from the plate are eaten. What fraction of the idlis on the plate is left?",
    "options": [
      {
        "text": "\\(\\frac{3}{12}\\) of the idlis on the plate",
        "correct": true,
        "feedback": "Correct. Four idlis are \\(\\frac{4}{12}\\) of the plate, so \\(\\frac{5}{12} + \\frac{4}{12} = \\frac{9}{12}\\) is eaten, and \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\) of the idlis on the plate is left."
      },
      {
        "text": "\\(\\frac{9}{12}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\) of the idlis on the plate. Added the breakfast share to the four lunch idlis \\((5 + 4 = 9)\\) and stopped, giving the part eaten instead of the part left: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "misconceptionId": "G4-WRONGOP:w7-B"
      },
      {
        "text": "\\(\\frac{7}{12}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\) of the idlis on the plate. Took only the breakfast share away from the whole plate (\\(12\\) - \\(5 = 7\\)) and forgot the four idlis eaten at lunch: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "misconceptionId": "G4-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(\\frac{3}{9}\\) of the idlis on the plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{9}\\) of the idlis on the plate. Counted the \\(3\\) idlis left and wrote them over the \\(9\\) idlis eaten, \\(5 + 4 = 9\\), rather than over the \\(12\\) idlis the plate held. The plate is the whole here, so the \\(3\\) idlis left are \\(3\\) of its \\(12\\), or \\(\\frac{3}{12}\\).",
        "misconceptionId": "G4-FRACWHOLE:w7-D"
      }
    ],
    "retryHint": "Write the four lunch idlis as twelfths first, add them to the breakfast share, then count that total up to twelve twelfths.",
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w7-B",
        "description": "Chose \\(\\frac{9}{12}\\) of the idlis on the plate",
        "rootCause": "Wrong Operation Substituted — Added the breakfast share to the four lunch idlis \\((5 + 4 = 9)\\) and stopped, giving the part eaten instead of the part left: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w7-C",
        "description": "Chose \\(\\frac{7}{12}\\) of the idlis on the plate",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the breakfast share away from the whole plate (\\(12\\) - \\(5 = 7\\)) and forgot the four idlis eaten at lunch: \\(\\frac{12}{12}\\) - \\(\\frac{9}{12} = \\frac{3}{12}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:w7-D",
        "description": "Chose \\(\\frac{3}{9}\\) of the idlis on the plate",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the \\(3\\) idlis left and wrote them over the \\(9\\) idlis eaten, \\(5 + 4 = 9\\), rather than over the \\(12\\) idlis the plate held.",
        "remediation": "The plate is the whole here, so the \\(3\\) idlis left are \\(3\\) of its \\(12\\), or \\(\\frac{3}{12}\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "\\(\\frac{1}{5}\\) of the water bottles on the rack are empty. \\(23\\) bottles are empty. How many water bottles are on the rack?",
    "options": [
      {
        "text": "\\(28\\) bottles",
        "correct": false,
        "feedback": "Chose \\(28\\) bottles. Added \\(23\\) and \\(5\\), joining the empty bottles to the number of equal parts instead of multiplying by it. Five parts of \\(23\\) bottles each are \\(23 × 5 = 115\\) bottles.",
        "misconceptionId": "G4-OPSWAP:w8-A"
      },
      {
        "text": "\\(115\\) bottles",
        "correct": true,
        "feedback": "Correct. The rack is \\(5\\) equal parts and one part is \\(23\\) bottles, so the rack holds \\(23 × 5 = 115\\) bottles."
      },
      {
        "text": "\\(92\\) bottles",
        "correct": false,
        "feedback": "Chose \\(92\\) bottles. Multiplied the \\(23\\) empty bottles by \\(4\\), counting only the \\(4\\) parts of the rack which are not empty. All \\(5\\) parts belong to the rack, so \\(23 × 5 = 115\\) bottles.",
        "misconceptionId": "G4-INCOMPLETE:w8-C"
      },
      {
        "text": "\\(138\\) bottles",
        "correct": false,
        "feedback": "Chose \\(138\\) bottles. Multiplied \\(23\\) by \\(6\\), reading \\(\\frac{1}{5}\\) as one empty part with \\(5\\) full parts standing beside it, \\(23 × 6 = 138\\). Those \\(5\\) parts are the whole rack and the empty one is among them, so \\(23 × 5 = 115\\) bottles.",
        "misconceptionId": "G4-OTHER:w8-D"
      }
    ],
    "retryHint": "You are given one fifth of the rack; count how many fifths make the whole rack and use that number.",
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "In Chapter 6 this fraction is also written as a decimal and a percentage.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w8-A",
        "description": "Chose \\(28\\) bottles",
        "rootCause": "Wrong Operation Substituted — Added \\(23\\) and \\(5\\), joining the empty bottles to the number of equal parts instead of multiplying by it.",
        "remediation": "Five parts of \\(23\\) bottles each are \\(23 × 5 = 115\\) bottles."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w8-C",
        "description": "Chose \\(92\\) bottles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(23\\) empty bottles by \\(4\\), counting only the \\(4\\) parts of the rack which are not empty.",
        "remediation": "All \\(5\\) parts belong to the rack, so \\(23 × 5 = 115\\) bottles."
      },
      {
        "misconceptionId": "G4-OTHER:w8-D",
        "description": "Chose \\(138\\) bottles",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied \\(23\\) by \\(6\\), reading \\(\\frac{1}{5}\\) as one empty part with \\(5\\) full parts standing beside it, \\(23 × 6 = 138\\).",
        "remediation": "Those \\(5\\) parts are the whole rack and the empty one is among them, so \\(23 × 5 = 115\\) bottles."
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
    "question": "A rangoli is divided into \\(6\\) equal sections. Meera fills \\(3\\) of the sections with colour and leaves the other \\(3\\) sections plain. Which statement about this rangoli is true?",
    "options": [
      {
        "text": "Each coloured section is \\(\\frac{1}{3}\\) of the rangoli, because the rangoli counts as the \\(3\\) coloured sections.",
        "correct": false,
        "feedback": "Chose \"each coloured section is \\(\\frac{1}{3}\\)\". Wrote the number of coloured sections, \\(3\\), underneath as the total, which turns one section into a third. A section is \\(1\\) of the rangoli's \\(6\\) equal sections: \\(\\frac{1}{6}\\).",
        "misconceptionId": "G4-FRACWHOLE:d1-A"
      },
      {
        "text": "The coloured sections cover as much of the rangoli as the plain sections.",
        "correct": true,
        "feedback": "Correct. \\(3\\) sections are coloured and \\(3\\) are plain, and all \\(6\\) sections are the same size, so each group covers \\(\\frac{3}{6}\\) of the rangoli."
      },
      {
        "text": "Less than half of the rangoli is coloured, because \\(3\\) is smaller than \\(6\\).",
        "correct": false,
        "feedback": "Chose \"less than half is coloured\". Compared the \\(3\\) on top with the \\(6\\) underneath and read every fraction with a smaller top number as less than half. Half of \\(6\\) sections is \\(3\\) sections, so \\(\\frac{3}{6}\\) is exactly half.",
        "misconceptionId": "G4-COMPAREFRAC:d1-C"
      },
      {
        "text": "The \\(3\\) plain sections make \\(\\frac{3}{18}\\) of the rangoli, because each of them is one of the \\(6\\) sections and \\(3 × 6 = 18\\).",
        "correct": false,
        "feedback": "Chose \"the \\(3\\) plain sections make \\(\\frac{3}{18}\\)\". Multiplied the \\(6\\) underneath by the \\(3\\) plain sections as well as the \\(1\\) on top, \\(3 × 6 = 18\\), while putting three sixths together. Joining three sixths leaves the bottom number alone, so \\(\\frac{1}{6} + \\frac{1}{6} + \\frac{1}{6} = \\frac{3}{6}\\) of the rangoli.",
        "misconceptionId": "G4-FRACQTY:d1-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "In Chapter 6 this fraction is also written as a decimal and a percentage.",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACWHOLE:d1-A",
        "description": "Chose Each coloured section is \\(\\frac{1}{3}\\) of the rangoli, because the rangoli counts as the \\(3\\) coloured sections.",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the number of coloured sections, \\(3\\), underneath as the total, which turns one section into a third.",
        "remediation": "A section is \\(1\\) of the rangoli's \\(6\\) equal sections: \\(\\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d1-C",
        "description": "Chose Less than half of the rangoli is coloured, because \\(3\\) is smaller than \\(6\\).",
        "rootCause": "Fractions Compared by One Number Only — Compared the \\(3\\) on top with the \\(6\\) underneath and read every fraction with a smaller top number as less than half.",
        "remediation": "Half of \\(6\\) sections is \\(3\\) sections, so \\(\\frac{3}{6}\\) is exactly half."
      },
      {
        "misconceptionId": "G4-FRACQTY:d1-D",
        "description": "Chose The \\(3\\) plain sections make \\(\\frac{3}{18}\\) of the rangoli, because each of them is one of the \\(6\\) sections and \\(3 × 6 = 18\\).",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the \\(6\\) underneath by the \\(3\\) plain sections as well as the \\(1\\) on top, \\(3 × 6 = 18\\), while putting three sixths together.",
        "remediation": "Joining three sixths leaves the bottom number alone, so \\(\\frac{1}{6} + \\frac{1}{6} + \\frac{1}{6} = \\frac{3}{6}\\) of the rangoli."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "A cake is cut into \\(3\\) equal pieces and Meena takes \\(1\\) piece. A cake of the same size is cut into \\(6\\) equal pieces and Dev takes \\(2\\) pieces. Who takes more cake, and how do you know?",
    "options": [
      {
        "text": "They take the same, because \\(1 × 2 = 2\\) and \\(3 × 2 = 6\\), so \\(\\frac{1}{3}\\) is \\(\\frac{2}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(6 ÷ 3 = 2\\), so multiply both numbers of \\(\\frac{1}{3}\\) by \\(2\\) to get \\(\\frac{2}{6}\\), which is exactly Dev's \\(2\\) pieces."
      },
      {
        "text": "Meena, because pieces of a cake cut into \\(3\\) are bigger, and bigger pieces always win",
        "correct": false,
        "feedback": "Chose Meena, because her pieces are bigger. Weighed up the size of one piece only and ignored how many pieces each child took. One piece out of \\(3\\) equals two pieces out of \\(6\\), since \\(1 × 2 = 2\\) over \\(3 × 2 = 6\\).",
        "misconceptionId": "G4-COMPARE:d2-B"
      },
      {
        "text": "Dev, because \\(2\\) pieces are more than \\(1\\) piece",
        "correct": false,
        "feedback": "Chose Dev, because \\(2\\) pieces beat \\(1\\) piece. Counted the pieces and left their sizes out of it, but Dev's pieces are half the size of Meena's, and \\(\\frac{1}{3}\\) is \\(\\frac{2}{6}\\).",
        "misconceptionId": "G4-UNEQUAL:d2-C"
      },
      {
        "text": "Dev, because \\(6\\) is double \\(3\\), so Dev's share is double Meena's",
        "correct": false,
        "feedback": "Chose Dev, because \\(6\\) is double \\(3\\). Doubled the whole share once the number of pieces doubled, but doubling the bottom number halves each piece, so \\(2\\) of Dev's pieces match \\(1\\) of Meena's.",
        "misconceptionId": "G4-COMPAREFRAC:d2-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d2-B",
        "description": "Chose Meena, because pieces of a cake cut into \\(3\\) are bigger, and bigger pieces always win",
        "rootCause": "Values Not Actually Compared — Because her pieces are bigger.",
        "remediation": "Weighed up the size of one piece only and ignored how many pieces each child took. One piece out of \\(3\\) equals two pieces out of \\(6\\), since \\(1 × 2 = 2\\) over \\(3 × 2 = 6\\)."
      },
      {
        "misconceptionId": "G4-UNEQUAL:d2-C",
        "description": "Chose Dev, because \\(2\\) pieces are more than \\(1\\) piece",
        "rootCause": "Parts Not Checked for Equal Size — Because \\(2\\) pieces beat \\(1\\) piece.",
        "remediation": "Counted the pieces and left their sizes out of it, but Dev's pieces are half the size of Meena's, and \\(\\frac{1}{3}\\) is \\(\\frac{2}{6}\\)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d2-D",
        "description": "Chose Dev, because \\(6\\) is double \\(3\\), so Dev's share is double Meena's",
        "rootCause": "Fractions Compared by One Number Only — Because \\(6\\) is double \\(3\\).",
        "remediation": "Doubled the whole share once the number of pieces doubled, but doubling the bottom number halves each piece, so \\(2\\) of Dev's pieces match \\(1\\) of Meena's."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A measuring jug has \\(0\\) at the bottom and \\(1\\) at the top, with equal marks dividing it into equal steps, all the same size. A first pour reaches the 2nd mark above \\(0\\) and fills exactly \\(\\frac{1}{5}\\) of the jug. A second pour reaches the 7th mark above \\(0\\). What fraction of the jug does the second pour fill?",
    "options": [
      {
        "text": "\\(\\frac{3}{10}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\) of the jug. Counted the \\(3\\) steps left above the second pour instead of the \\(7\\) steps below it. The fraction filled counts the steps from \\(0\\) up to the water.",
        "misconceptionId": "G4-FRACLINE:d3-A"
      },
      {
        "text": "\\(\\frac{5}{10}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{10}\\) of the jug. Counted the second pour's steps from the first pour's mark, \\(7 − 2 = 5\\), instead of from \\(0\\). The second pour stands \\(7\\) steps above \\(0\\).",
        "misconceptionId": "G4-FRACLINE:d3-B"
      },
      {
        "text": "\\(\\frac{6}{10}\\) of the jug",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{10}\\) of the jug. Counted the \\(0\\) line as the first mark, so the mark counted as the seventh stands only \\(6\\) steps above \\(0\\). The 7th mark above \\(0\\) stands \\(7\\) steps up.",
        "misconceptionId": "G4-FRACLINE:d3-C"
      },
      {
        "text": "\\(\\frac{7}{10}\\) of the jug",
        "correct": true,
        "feedback": "Correct. \\(2\\) steps make \\(\\frac{1}{5}\\) of the jug, so the jug is \\(5 × 2 = 10\\) steps, and the second pour fills \\(\\frac{7}{10}\\) of the jug."
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d3-A",
        "description": "Chose \\(\\frac{3}{10}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(3\\) steps left above the second pour instead of the \\(7\\) steps below it.",
        "remediation": "The fraction filled counts the steps from \\(0\\) up to the water."
      },
      {
        "misconceptionId": "G4-FRACLINE:d3-B",
        "description": "Chose \\(\\frac{5}{10}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted the second pour's steps from the first pour's mark, \\(7 − 2 = 5\\), instead of from \\(0\\).",
        "remediation": "The second pour stands \\(7\\) steps above \\(0\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:d3-C",
        "description": "Chose \\(\\frac{6}{10}\\) of the jug",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(0\\) line as the first mark, so the mark counted as the seventh stands only \\(6\\) steps above \\(0\\).",
        "remediation": "The 7th mark above \\(0\\) stands \\(7\\) steps up."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A bag holds \\(23\\) ladoos. Four children share them equally, and the ladoos left over are cut into equal parts and shared as well. As well as some whole ladoos, what part of a ladoo does each child get?",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\) of a ladoo",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\) of a ladoo. Cut up one of the three leftover ladoos for the \\(4\\) children and left the other two whole, \\(1 ÷ 4\\). All three go under the knife, so \\(3 ÷ 4\\) is \\(\\frac{3}{4}\\) of a ladoo.",
        "misconceptionId": "G4-FRACQTY:d4-A"
      },
      {
        "text": "\\(\\frac{1}{3}\\) of a ladoo",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\) of a ladoo. Shared one ladoo among the \\(3\\) leftover ladoos instead of among the \\(4\\) children, \\(1 ÷ 3\\). The children do the sharing, so \\(3 ÷ 4\\) is \\(\\frac{3}{4}\\) of a ladoo.",
        "misconceptionId": "G4-FRACQTY:d4-B"
      },
      {
        "text": "\\(\\frac{3}{4}\\) of a ladoo",
        "correct": true,
        "feedback": "Correct. \\(23 ÷ 4\\) gives each child \\(5\\) whole ladoos with \\(3\\) left over, and \\(3\\) shared among \\(4\\) children is \\(3 ÷ 4\\), which is \\(\\frac{3}{4}\\) of a ladoo."
      },
      {
        "text": "\\(\\frac{3}{5}\\) of a ladoo",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) of a ladoo. Wrote the \\(3\\) leftover ladoos over the \\(5\\) whole ladoos each child already has instead of over the \\(4\\) children. The \\(4\\) children share the \\(3\\), so \\(3 ÷ 4\\) is \\(\\frac{3}{4}\\) of a ladoo.",
        "misconceptionId": "G4-FRACWHOLE:d4-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "In Chapter 6 this fraction is also written as a decimal and a percentage.",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d4-A",
        "description": "Chose \\(\\frac{1}{4}\\) of a ladoo",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Cut up one of the three leftover ladoos for the \\(4\\) children and left the other two whole, \\(1 ÷ 4\\).",
        "remediation": "All three go under the knife, so \\(3 ÷ 4\\) is \\(\\frac{3}{4}\\) of a ladoo."
      },
      {
        "misconceptionId": "G4-FRACQTY:d4-B",
        "description": "Chose \\(\\frac{1}{3}\\) of a ladoo",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Shared one ladoo among the \\(3\\) leftover ladoos instead of among the \\(4\\) children, \\(1 ÷ 3\\).",
        "remediation": "The children do the sharing, so \\(3 ÷ 4\\) is \\(\\frac{3}{4}\\) of a ladoo."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d4-D",
        "description": "Chose \\(\\frac{3}{5}\\) of a ladoo",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(3\\) leftover ladoos over the \\(5\\) whole ladoos each child already has instead of over the \\(4\\) children.",
        "remediation": "The \\(4\\) children share the \\(3\\), so \\(3 ÷ 4\\) is \\(\\frac{3}{4}\\) of a ladoo."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "The strip shown is a bar of dark chocolate. Dev eats the parts shaded in the first step on Monday and the parts shaded in the second step on Tuesday. He wants to finish the bar on Wednesday. What fraction of the bar must he eat on Wednesday?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 550 88\" width=\"550\" height=\"88\" role=\"img\" aria-label=\"A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red and some shaded light orange, and any remaining parts white\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal strip; it is divided into equal parts, with some of the parts shaded brick red and some shaded light orange, and any remaining parts white</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n<pattern id=\"h2\" patternUnits=\"userSpaceOnUse\" width=\"10\" height=\"10\"><line x1=\"0\" y1=\"10\" x2=\"10\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1\"/><line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#111314\" stroke-width=\"1\"/></pattern>\n</defs>\n<rect width=\"550\" height=\"88\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-bar\" data-fig=\"-\">\n<rect class=\"part t1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t2\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"350\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"410\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"part t0\" x=\"470\" y=\"16\" width=\"60\" height=\"56\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch h1\" x=\"50\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h1\" x=\"110\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h1)\"/>\n<rect class=\"hatch h2\" x=\"170\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"230\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h2)\"/>\n<rect class=\"hatch h2\" x=\"290\" y=\"16\" width=\"60\" height=\"56\" fill=\"url(#h2)\"/>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{5}{8}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\) of the bar. Added Monday's share to the three Tuesday squares \\((2 + 3 = 5)\\) and stopped, giving the part already eaten instead of the part left for Wednesday: \\(\\frac{8}{8}\\) - \\(\\frac{5}{8} = \\frac{3}{8}\\) of the bar.",
        "misconceptionId": "G4-WRONGOP:d5-A"
      },
      {
        "text": "\\(\\frac{6}{8}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{8}\\) of the bar. Took only Monday's share away from the whole bar (\\(8\\) - \\(2 = 6\\)) and left out the three squares eaten on Tuesday: \\(\\frac{8}{8}\\) - \\(\\frac{5}{8} = \\frac{3}{8}\\) of the bar.",
        "misconceptionId": "G4-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(\\frac{3}{8}\\) of the bar",
        "correct": true,
        "feedback": "Correct. Three squares are \\(\\frac{3}{8}\\) of the bar, so \\(\\frac{2}{8} + \\frac{3}{8} = \\frac{5}{8}\\) is eaten, and \\(\\frac{8}{8}\\) - \\(\\frac{5}{8} = \\frac{3}{8}\\) of the bar is left for Wednesday."
      },
      {
        "text": "\\(\\frac{1}{8}\\) of the bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\) of the bar. Subtracted Monday's two eighths from Tuesday's three squares (\\(3\\) - \\(2 = 1\\)) and called that the part left, never starting from the whole bar: \\(\\frac{8}{8}\\) - \\(\\frac{5}{8} = \\frac{3}{8}\\) of the bar.",
        "misconceptionId": "G4-OTHER:d5-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "In Chapter 6 this fraction is also written as a decimal and a percentage.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d5-A",
        "description": "Chose \\(\\frac{5}{8}\\) of the bar",
        "rootCause": "Wrong Operation Substituted — Added Monday's share to the three Tuesday squares \\((2 + 3 = 5)\\) and stopped, giving the part already eaten instead of the part left for Wednesday: \\(\\frac{8}{8}\\) - \\(\\frac{5}{8} = \\frac{3}{8}\\) of the bar.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-B",
        "description": "Chose \\(\\frac{6}{8}\\) of the bar",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only Monday's share away from the whole bar (\\(8\\) - \\(2 = 6\\)) and left out the three squares eaten on Tuesday: \\(\\frac{8}{8}\\) - \\(\\frac{5}{8} = \\frac{3}{8}\\) of the bar.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d5-D",
        "description": "Chose \\(\\frac{1}{8}\\) of the bar",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted Monday's two eighths from Tuesday's three squares (\\(3\\) - \\(2 = 1\\)) and called that the part left, never starting from the whole bar: \\(\\frac{8}{8}\\) - \\(\\frac{5}{8} = \\frac{3}{8}\\) of the bar.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "Coach Rao shares \\(15\\) overs equally among \\(6\\) bowlers. Coach Devi shares \\(8\\) overs equally among \\(3\\) bowlers. A full over is \\(6\\) balls. Does a bowler of Rao's or a bowler of Devi's bowl more, and why?",
    "options": [
      {
        "text": "Devi's bowler, because each of Devi's bowlers bowls \\(2\\frac{2}{3}\\) overs, which is \\(2\\) overs and \\(4\\) balls, while each of Rao's bowls \\(2\\frac{3}{6}\\) overs, which is \\(2\\) overs and \\(3\\) balls.",
        "correct": true,
        "feedback": "Correct. \\(15 ÷ 6 = 2\\frac{3}{6}\\) overs each, which is \\(2\\) overs and \\(3\\) balls; \\(8 ÷ 3 = 2\\frac{2}{3}\\) overs each, which is \\(2\\) overs and \\(4\\) balls; \\(4\\) balls beat \\(3\\) balls."
      },
      {
        "text": "Rao's bowler, because \\(15\\) overs is more than \\(8\\) overs, so each of Rao's bowlers must bowl more.",
        "correct": false,
        "feedback": "Chose Rao's bowler, because each of Rao's bowlers must bowl more. Compared \\(15\\) overs with \\(8\\) overs and passed over the \\(6\\) bowlers sharing the \\(15\\) against only \\(3\\) sharing the \\(8\\). Share first: \\(15 ÷ 6 = 2\\frac{3}{6}\\) overs each and \\(8 ÷ 3 = 2\\frac{2}{3}\\) overs each, so Devi's bowler bowls more.",
        "misconceptionId": "G4-INCOMPLETE:d6-B"
      },
      {
        "text": "Devi's bowler, because only \\(3\\) bowlers share Devi's overs while \\(6\\) bowlers share Rao's, and the fewer the bowlers the more each one bowls.",
        "correct": false,
        "feedback": "Chose Devi's bowler, because fewer bowlers must mean more overs each. Counted the bowlers on each side, \\(3\\) against \\(6\\), and settled the question on that count alone, as though \\(15\\) overs and \\(8\\) overs were the same heap, a rule which would also rank \\(8\\) overs among \\(3\\) bowlers above \\(30\\) overs among \\(6\\). Both numbers belong in the working: \\(15 ÷ 6\\) gives \\(2\\frac{3}{6}\\) overs each and \\(8 ÷ 3\\) gives \\(2\\frac{2}{3}\\) overs each, which is \\(3\\) balls against \\(4\\) balls.",
        "misconceptionId": "G4-COMPAREFRAC:d6-C"
      },
      {
        "text": "Both bowl the same, because each share is \\(2\\) whole overs and a part over, so the parts \\(\\frac{3}{6}\\) and \\(\\frac{2}{3}\\) can be left out of the comparison.",
        "correct": false,
        "feedback": "Chose both bowl the same. Compared the whole-number parts \\(2\\) and \\(2\\) only, and treated the two leftover parts as equal without measuring them. The leftovers differ: \\(\\frac{3}{6}\\) of an over is \\(3\\) balls and \\(\\frac{2}{3}\\) of an over is \\(4\\) balls, so Devi's bowler bowls more.",
        "misconceptionId": "G4-MIXED:d6-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d6-B",
        "description": "Chose Rao's bowler, because \\(15\\) overs is more than \\(8\\) overs, so each of Rao's bowlers must bowl more.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because each of Rao's bowlers must bowl more.",
        "remediation": "Compared \\(15\\) overs with \\(8\\) overs and passed over the \\(6\\) bowlers sharing the \\(15\\) against only \\(3\\) sharing the \\(8\\). Share first: \\(15 ÷ 6 = 2\\frac{3}{6}\\) overs each and \\(8 ÷ 3 = 2\\frac{2}{3}\\) overs each, so Devi's bowler bowls more."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d6-C",
        "description": "Chose Devi's bowler, because only \\(3\\) bowlers share Devi's overs while \\(6\\) bowlers share Rao's, and the fewer the bowlers the more each one bowls.",
        "rootCause": "Fractions Compared by One Number Only — Because fewer bowlers must mean more overs each.",
        "remediation": "Counted the bowlers on each side, \\(3\\) against \\(6\\), and settled the question on that count alone, as though \\(15\\) overs and \\(8\\) overs were the same heap, a rule which would also rank \\(8\\) overs among \\(3\\) bowlers above \\(30\\) overs among \\(6\\). Both numbers belong in the working: \\(15 ÷ 6\\) gives \\(2\\frac{3}{6}\\) overs each and \\(8 ÷ 3\\) gives \\(2\\frac{2}{3}\\) overs each, which is \\(3\\) balls against \\(4\\) balls."
      },
      {
        "misconceptionId": "G4-MIXED:d6-D",
        "description": "Chose Both bowl the same, because each share is \\(2\\) whole overs and a part over, so the parts \\(\\frac{3}{6}\\) and \\(\\frac{2}{3}\\) can be left out of the comparison.",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Compared the whole-number parts \\(2\\) and \\(2\\) only, and treated the two leftover parts as equal without measuring them.",
        "remediation": "The leftovers differ: \\(\\frac{3}{6}\\) of an over is \\(3\\) balls and \\(\\frac{2}{3}\\) of an over is \\(4\\) balls, so Devi's bowler bowls more."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "A roti is cut into \\(6\\) equal pieces. Ravi eats \\(2\\) pieces at lunch. At night he eats half of the pieces still on the plate. What fraction of the roti has Ravi eaten altogether?",
    "options": [
      {
        "text": "\\(\\frac{2}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{6}\\). Counted the \\(2\\) pieces eaten at lunch and offered those as the whole answer, with the night helping left out. The plate still held \\(6\\) - \\(2 = 4\\) pieces after lunch and half of those is \\(2\\) pieces, so \\(2 + 2 = 4\\) pieces have gone: \\(\\frac{4}{6}\\).",
        "misconceptionId": "G4-FRACWHOLE:d7-A"
      },
      {
        "text": "\\(\\frac{4}{6}\\)",
        "correct": true,
        "feedback": "Correct. After lunch \\(6\\) - \\(2 = 4\\) pieces are on the plate, half of those \\(4\\) is \\(2\\) pieces at night, so \\(2 + 2 = 4\\) of the roti's \\(6\\) pieces have been eaten: \\(\\frac{4}{6}\\)."
      },
      {
        "text": "\\(\\frac{3}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\). Took half of the \\(2\\) pieces eaten at lunch instead of half of the pieces still on the plate, \\(2 ÷ 2 = 1\\) piece at night, and so counted \\(2 + 1 = 3\\) pieces. The \\(4\\) pieces on the plate are the ones halved, which gives \\(2\\) at night and \\(4\\) pieces in all: \\(\\frac{4}{6}\\).",
        "misconceptionId": "G4-WRONGOP:d7-C"
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Halved the roti's own \\(6\\) pieces for the night helping, \\(6 ÷ 2 = 3\\), and put that with the lunch pieces, \\(2 + 3 = 5\\). Only the pieces left on the plate are halved: half of \\(4\\) is \\(2\\), so \\(2 + 2 = 4\\) pieces have been eaten: \\(\\frac{4}{6}\\).",
        "misconceptionId": "G4-INCOMPLETE:d7-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACWHOLE:d7-A",
        "description": "Chose \\(\\frac{2}{6}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the \\(2\\) pieces eaten at lunch and offered those as the whole answer, with the night helping left out.",
        "remediation": "The plate still held \\(6\\) - \\(2 = 4\\) pieces after lunch and half of those is \\(2\\) pieces, so \\(2 + 2 = 4\\) pieces have gone: \\(\\frac{4}{6}\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d7-C",
        "description": "Chose \\(\\frac{3}{6}\\)",
        "rootCause": "Wrong Operation Substituted — Took half of the \\(2\\) pieces eaten at lunch instead of half of the pieces still on the plate, \\(2 ÷ 2 = 1\\) piece at night, and so counted \\(2 + 1 = 3\\) pieces.",
        "remediation": "The \\(4\\) pieces on the plate are the ones halved, which gives \\(2\\) at night and \\(4\\) pieces in all: \\(\\frac{4}{6}\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d7-D",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved the roti's own \\(6\\) pieces for the night helping, \\(6 ÷ 2 = 3\\), and put that with the lunch pieces, \\(2 + 3 = 5\\).",
        "remediation": "Only the pieces left on the plate are halved: half of \\(4\\) is \\(2\\), so \\(2 + 2 = 4\\) pieces have been eaten: \\(\\frac{4}{6}\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Dev wants to know whether \\(\\frac{3}{4}\\) of the floor or \\(\\frac{5}{8}\\) of the floor is more. Which equivalence helps him, and why?",
    "options": [
      {
        "text": "Change \\(\\frac{5}{8}\\) into fourths by dividing both of its numbers by \\(2\\), because \\(8 ÷ 2 = 4\\) gives fourths",
        "correct": false,
        "feedback": "Chose dividing \\(\\frac{5}{8}\\) by \\(2\\). Divided both numbers of \\(\\frac{5}{8}\\) by \\(2\\), but \\(5 ÷ 2\\) is not a whole number, so \\(\\frac{5}{8}\\) has no form in fourths. The other direction works, and \\(\\frac{3}{4}\\) is \\(\\frac{6}{8}\\).",
        "misconceptionId": "G4-EQUIV:d8-A"
      },
      {
        "text": "Change both fractions into twelfths, because \\(12\\) is the biggest bottom number in this chapter",
        "correct": false,
        "feedback": "Chose twelfths for both fractions. Reached for the largest bottom number available without testing whether \\(8\\) divides into \\(12\\), and it does not, so \\(\\frac{5}{8}\\) has no form in twelfths. Eighths suit both, since \\(4 × 2 = 8\\).",
        "misconceptionId": "G4-EQUIV:d8-B"
      },
      {
        "text": "Change \\(\\frac{3}{4}\\) into \\(\\frac{3}{8}\\), because only the bottom numbers have to be made to match",
        "correct": false,
        "feedback": "Chose changing \\(\\frac{3}{4}\\) into \\(\\frac{3}{8}\\). Multiplied the bottom number by \\(2\\) and left the top number standing, which makes a smaller amount instead of an equal one. The top number is multiplied by \\(2\\) as well, giving \\(\\frac{6}{8}\\).",
        "misconceptionId": "G4-EQUIV:d8-C"
      },
      {
        "text": "Change \\(\\frac{3}{4}\\) into \\(\\frac{6}{8}\\), because \\(4 × 2 = 8\\) and \\(3 × 2 = 6\\), so both fractions then count eighths",
        "correct": true,
        "feedback": "Correct. \\(8 ÷ 4 = 2\\), so \\(3 × 2 = 6\\) over \\(4 × 2 = 8\\) gives \\(\\frac{6}{8}\\), and \\(\\frac{6}{8}\\) against \\(\\frac{5}{8}\\) is settled by counting eighths."
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d8-A",
        "description": "Chose Change \\(\\frac{5}{8}\\) into fourths by dividing both of its numbers by \\(2\\), because \\(8 ÷ 2 = 4\\) gives fourths",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided both numbers of \\(\\frac{5}{8}\\) by \\(2\\), but \\(5 ÷ 2\\) is not a whole number, so \\(\\frac{5}{8}\\) has no form in fourths.",
        "remediation": "The other direction works, and \\(\\frac{3}{4}\\) is \\(\\frac{6}{8}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d8-B",
        "description": "Chose Change both fractions into twelfths, because \\(12\\) is the biggest bottom number in this chapter",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Reached for the largest bottom number available without testing whether \\(8\\) divides into \\(12\\), and it does not, so \\(\\frac{5}{8}\\) has no form in twelfths.",
        "remediation": "Eighths suit both, since \\(4 × 2 = 8\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d8-C",
        "description": "Chose Change \\(\\frac{3}{4}\\) into \\(\\frac{3}{8}\\), because only the bottom numbers have to be made to match",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied the bottom number by \\(2\\) and left the top number standing, which makes a smaller amount instead of an equal one.",
        "remediation": "The top number is multiplied by \\(2\\) as well, giving \\(\\frac{6}{8}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "Each metre of a long-jump sandpit is divided into \\(10\\) equal steps, and the whole-metre marks \\(0\\) m, \\(1\\) m, \\(2\\) m, \\(3\\) m and \\(4\\) m are drawn as well. A jump lands on the mark \\(27\\) equal steps from \\(0\\) m. How far did the jump reach?",
    "options": [
      {
        "text": "\\(2\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{3}{10}\\). Counted the \\(3\\) steps left between the landing point and the \\(3\\) m mark, \\(30 − 27 = 3\\), instead of the \\(7\\) steps past the \\(2\\) m mark. The fraction part counts the steps past the last whole metre.",
        "misconceptionId": "G4-FRACLINE:d9-A"
      },
      {
        "text": "\\(2\\frac{6}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{6}{10}\\). Counted the \\(0\\) m mark as the first of the \\(27\\) steps, so only \\(26\\) steps were left past it, giving \\(2\\) remainder \\(6\\). Every one of the \\(27\\) steps is counted after the \\(0\\) m mark.",
        "misconceptionId": "G4-FRACLINE:d9-B"
      },
      {
        "text": "\\(3\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{7}{10}\\). Took the \\(3\\) m mark as the whole-number part because the landing point lies between \\(2\\) m and \\(3\\) m. The whole metres fully passed are \\(2\\), so the whole-number part is \\(2\\).",
        "misconceptionId": "G4-FRACLINE:d9-C"
      },
      {
        "text": "\\(2\\frac{7}{10}\\)",
        "correct": true,
        "feedback": "Correct. Each metre is \\(10\\) steps, and \\(27 ÷ 10 = 2\\) remainder \\(7\\), so the jump reached \\(2\\frac{7}{10}\\) m."
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "In Chapter 6 this fraction is also written as a decimal and a percentage.",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d9-A",
        "description": "Chose \\(2\\frac{3}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(3\\) steps left between the landing point and the \\(3\\) m mark, \\(30 − 27 = 3\\), instead of the \\(7\\) steps past the \\(2\\) m mark.",
        "remediation": "The fraction part counts the steps past the last whole metre."
      },
      {
        "misconceptionId": "G4-FRACLINE:d9-B",
        "description": "Chose \\(2\\frac{6}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the \\(0\\) m mark as the first of the \\(27\\) steps, so only \\(26\\) steps were left past it, giving \\(2\\) remainder \\(6\\).",
        "remediation": "Every one of the \\(27\\) steps is counted after the \\(0\\) m mark."
      },
      {
        "misconceptionId": "G4-FRACLINE:d9-C",
        "description": "Chose \\(3\\frac{7}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Took the \\(3\\) m mark as the whole-number part because the landing point lies between \\(2\\) m and \\(3\\) m.",
        "remediation": "The whole metres fully passed are \\(2\\), so the whole-number part is \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "\\(\\frac{3}{8}\\) of the pages in a book have a drawing on them. The book has \\(9\\) pages with a drawing. How many pages does the book have altogether?",
    "options": [
      {
        "text": "\\(45\\) pages",
        "correct": false,
        "feedback": "Chose \\(45\\) pages. Multiplied by the \\(5\\) parts that have no drawing, \\(9 × 5 = 45\\), which leaves out the three parts that do have one. One part is \\(3\\) pages, so the book is \\(24\\) pages.",
        "misconceptionId": "G4-INCOMPLETE:d10-A"
      },
      {
        "text": "\\(27\\) pages",
        "correct": false,
        "feedback": "Chose \\(27\\) pages. Multiplied the \\(9\\) by the \\(3\\) on top instead of sharing the \\(9\\) by it, \\(9 × 3 = 27\\). Share first for \\(3\\) pages in a part, then \\(3 × 8 = 24\\) pages.",
        "misconceptionId": "G4-FRACQTY:d10-B"
      },
      {
        "text": "\\(24\\) pages",
        "correct": true,
        "feedback": "Correct. \\(3\\) of the \\(8\\) equal parts are \\(9\\) pages, so one part is \\(9 ÷ 3 = 3\\) pages and the book is \\(3 × 8 = 24\\) pages."
      },
      {
        "text": "\\(72\\) pages",
        "correct": false,
        "feedback": "Chose \\(72\\) pages. Multiplied the \\(9\\) straight by the \\(8\\) underneath with no first step, \\(9 × 8 = 72\\). One part is \\(9 ÷ 3 = 3\\) pages, so the book has \\(3 × 8 = 24\\) pages.",
        "misconceptionId": "G4-FRACLINE:d10-D"
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d10-A",
        "description": "Chose \\(45\\) pages",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied by the \\(5\\) parts that have no drawing, \\(9 × 5 = 45\\), which leaves out the three parts that do have one.",
        "remediation": "One part is \\(3\\) pages, so the book is \\(24\\) pages."
      },
      {
        "misconceptionId": "G4-FRACQTY:d10-B",
        "description": "Chose \\(27\\) pages",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the \\(9\\) by the \\(3\\) on top instead of sharing the \\(9\\) by it, \\(9 × 3 = 27\\).",
        "remediation": "Share first for \\(3\\) pages in a part, then \\(3 × 8 = 24\\) pages."
      },
      {
        "misconceptionId": "G4-FRACLINE:d10-D",
        "description": "Chose \\(72\\) pages",
        "rootCause": "Number Line Steps Miscounted — Multiplied the \\(9\\) straight by the \\(8\\) underneath with no first step, \\(9 × 8 = 72\\).",
        "remediation": "One part is \\(9 ÷ 3 = 3\\) pages, so the book has \\(3 × 8 = 24\\) pages."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Bars of chocolate of one kind each have \\(12\\) equal squares. A recipe needs two whole bars. The cook has \\(\\frac{5}{12}\\) of one bar and \\(\\frac{9}{12}\\) of another bar of the same kind. How much more chocolate does the cook need? Give your answer as a fraction of one bar.",
    "options": [
      {
        "text": "\\(\\frac{10}{12}\\)",
        "correct": true,
        "feedback": "Correct. The cook has \\(\\frac{5}{12} + \\frac{9}{12} = \\frac{14}{12}\\), and two whole bars are \\(\\frac{24}{12}\\), so \\(\\frac{24}{12}\\) - \\(\\frac{14}{12} = \\frac{10}{12}\\) more is needed."
      },
      {
        "text": "\\(\\frac{4}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{12}\\). Subtracted the smaller part-bar from the larger (\\(9\\) - \\(5 = 4\\)) and gave the difference between the two pieces instead of the amount still needed: \\(\\frac{24}{12}\\) - \\(\\frac{14}{12} = \\frac{10}{12}\\).",
        "misconceptionId": "G4-WRONGOP:d11-B"
      },
      {
        "text": "\\(\\frac{2}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{12}\\). Took the \\(\\frac{14}{12}\\) the cook has away from one whole bar instead of two (\\(14\\) - \\(12 = 2\\)), giving the chocolate past one bar; two whole bars are \\(\\frac{24}{12}\\), so \\(\\frac{24}{12}\\) - \\(\\frac{14}{12} = \\frac{10}{12}\\).",
        "misconceptionId": "G4-WRONGOP:d11-C"
      },
      {
        "text": "\\(\\frac{14}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{12}\\). Added the two part-bars \\((5 + 9 = 14)\\) and stopped, giving the chocolate the cook already has instead of the chocolate still needed: \\(\\frac{24}{12}\\) - \\(\\frac{14}{12} = \\frac{10}{12}\\).",
        "misconceptionId": "G4-WRONGOP:d11-D"
      }
    ],
    "backward": "The dozen, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d11-B",
        "description": "Chose \\(\\frac{4}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the smaller part-bar from the larger (\\(9\\) - \\(5 = 4\\)) and gave the difference between the two pieces instead of the amount still needed: \\(\\frac{24}{12}\\) - \\(\\frac{14}{12} = \\frac{10}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-C",
        "description": "Chose \\(\\frac{2}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Took the \\(\\frac{14}{12}\\) the cook has away from one whole bar instead of two (\\(14\\) - \\(12 = 2\\)), giving the chocolate past one bar; two whole bars are \\(\\frac{24}{12}\\), so \\(\\frac{24}{12}\\) - \\(\\frac{14}{12} = \\frac{10}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-D",
        "description": "Chose \\(\\frac{14}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Added the two part-bars \\((5 + 9 = 14)\\) and stopped, giving the chocolate the cook already has instead of the chocolate still needed: \\(\\frac{24}{12}\\) - \\(\\frac{14}{12} = \\frac{10}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "In one match Imran bowled \\(\\frac{16}{6}\\) overs, Vikram bowled \\(2\\frac{1}{6}\\) overs and Suresh bowled \\(3\\frac{2}{6}\\) overs. Which list puts the three bowlers in order from the fewest overs to the most?",
    "options": [
      {
        "text": "Vikram, Suresh, Imran",
        "correct": false,
        "feedback": "Chose Vikram, Suresh, Imran. Ranked the three by their fraction parts alone, \\(\\frac{1}{6}\\) then \\(\\frac{2}{6}\\) then \\(\\frac{4}{6}\\), which pushes Suresh below Imran even though Suresh has \\(3\\) whole overs. Whole overs are compared first, so the order is Vikram, Imran, Suresh.",
        "misconceptionId": "G4-MIXED:d12-A"
      },
      {
        "text": "Vikram, Imran, Suresh",
        "correct": true,
        "feedback": "Correct. \\(16 ÷ 6 = 2\\) remainder \\(4\\), so Imran bowled \\(2\\frac{4}{6}\\) overs; Vikram's \\(2\\frac{1}{6}\\) is below that, and Suresh has \\(3\\) whole overs, so the order is Vikram, Imran, Suresh."
      },
      {
        "text": "Imran, Vikram, Suresh",
        "correct": false,
        "feedback": "Chose Imran, Vikram, Suresh. Took \\(6\\) away from \\(16\\) once only and read \\(\\frac{16}{6}\\) as one over and a bit, which placed Imran at the bottom. \\(16\\) sixths are \\(2\\) whole overs and \\(4\\) sixths, so Imran sits between Vikram and Suresh.",
        "misconceptionId": "G4-MIXED:d12-C"
      },
      {
        "text": "Suresh, Imran, Vikram",
        "correct": false,
        "feedback": "Chose Suresh, Imran, Vikram. Listed the bowlers from the most overs down to the fewest, the opposite of the order asked for. From the fewest to the most the order is Vikram, Imran, Suresh.",
        "misconceptionId": "G4-WRONGOP:d12-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:d12-A",
        "description": "Chose Vikram, Suresh, Imran",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Ranked the three by their fraction parts alone, \\(\\frac{1}{6}\\) then \\(\\frac{2}{6}\\) then \\(\\frac{4}{6}\\), which pushes Suresh below Imran even though Suresh has \\(3\\) whole overs.",
        "remediation": "Whole overs are compared first, so the order is Vikram, Imran, Suresh."
      },
      {
        "misconceptionId": "G4-MIXED:d12-C",
        "description": "Chose Imran, Vikram, Suresh",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Took \\(6\\) away from \\(16\\) once only and read \\(\\frac{16}{6}\\) as one over and a bit, which placed Imran at the bottom.",
        "remediation": "\\(16\\) sixths are \\(2\\) whole overs and \\(4\\) sixths, so Imran sits between Vikram and Suresh."
      },
      {
        "misconceptionId": "G4-WRONGOP:d12-D",
        "description": "Chose Suresh, Imran, Vikram",
        "rootCause": "Wrong Operation Substituted — Listed the bowlers from the most overs down to the fewest, the opposite of the order asked for.",
        "remediation": "From the fewest to the most the order is Vikram, Imran, Suresh."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "A long paper strip is folded into \\(12\\) equal parts. Meera colours one part in the morning. In the evening she colours more parts, stopping once half the strip is coloured. What fraction of the strip does Meera colour in the evening?",
    "options": [
      {
        "text": "\\(\\frac{6}{12}\\) of the strip",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{12}\\) of the strip. Halved the \\(12\\) parts to find how much of the strip ends up coloured, \\(12 ÷ 2 = 6\\), and gave that whole half as the evening's colouring. The morning part lies inside that half, so the evening colouring is \\(6\\) - \\(1 = 5\\) parts: \\(\\frac{5}{12}\\) of the strip.",
        "misconceptionId": "G4-OTHER:d13-A"
      },
      {
        "text": "\\(\\frac{7}{12}\\) of the strip",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\) of the strip. Added the morning part on to the \\(6\\) parts that make half the strip, \\(6 + 1 = 7\\), when that morning part is already one of the \\(6\\). Half the strip is \\(6\\) parts, so the evening colouring is \\(6\\) - \\(1 = 5\\) parts: \\(\\frac{5}{12}\\) of the strip.",
        "misconceptionId": "G4-OTHER:d13-B"
      },
      {
        "text": "\\(\\frac{5}{12}\\) of the strip",
        "correct": true,
        "feedback": "Correct. Half the strip is \\(12 ÷ 2 = 6\\) parts, and one part is coloured already, so Meera colours \\(6\\) - \\(1 = 5\\) more parts in the evening: \\(\\frac{5}{12}\\) of the strip."
      },
      {
        "text": "\\(\\frac{11}{12}\\) of the strip",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{12}\\) of the strip. Counted every part left plain after the morning, \\(12\\) - \\(1 = 11\\), and coloured all of them in the evening, which carries the colour well past half the strip. The colouring stops at \\(6\\) parts, so \\(6\\) - \\(1 = 5\\) parts are done in the evening: \\(\\frac{5}{12}\\) of the strip.",
        "misconceptionId": "G4-COUNT:d13-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d13-A",
        "description": "Chose \\(\\frac{6}{12}\\) of the strip",
        "rootCause": "Not Yet Grouped (Grade 4) — Halved the \\(12\\) parts to find how much of the strip ends up coloured, \\(12 ÷ 2 = 6\\), and gave that whole half as the evening's colouring.",
        "remediation": "The morning part lies inside that half, so the evening colouring is \\(6\\) - \\(1 = 5\\) parts: \\(\\frac{5}{12}\\) of the strip."
      },
      {
        "misconceptionId": "G4-OTHER:d13-B",
        "description": "Chose \\(\\frac{7}{12}\\) of the strip",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the morning part on to the \\(6\\) parts that make half the strip, \\(6 + 1 = 7\\), when that morning part is already one of the \\(6\\).",
        "remediation": "Half the strip is \\(6\\) parts, so the evening colouring is \\(6\\) - \\(1 = 5\\) parts: \\(\\frac{5}{12}\\) of the strip."
      },
      {
        "misconceptionId": "G4-COUNT:d13-D",
        "description": "Chose \\(\\frac{11}{12}\\) of the strip",
        "rootCause": "Counting Off-By-One — Counted every part left plain after the morning, \\(12\\) - \\(1 = 11\\), and coloured all of them in the evening, which carries the colour well past half the strip.",
        "remediation": "The colouring stops at \\(6\\) parts, so \\(6\\) - \\(1 = 5\\) parts are done in the evening: \\(\\frac{5}{12}\\) of the strip."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Riya must put \\(\\frac{2}{3}\\) and \\(\\frac{7}{12}\\) in order from smaller to larger. Which equivalence should she use, and why?",
    "options": [
      {
        "text": "Change \\(\\frac{7}{12}\\) into thirds by dividing both of its numbers by \\(4\\), because \\(12 ÷ 4 = 3\\) gives thirds",
        "correct": false,
        "feedback": "Chose dividing \\(\\frac{7}{12}\\) by \\(4\\). Divided both numbers of \\(\\frac{7}{12}\\) by \\(4\\), but \\(7 ÷ 4\\) is not a whole number, so \\(\\frac{7}{12}\\) has no form in thirds. \\(\\frac{2}{3}\\) becomes \\(\\frac{8}{12}\\) instead.",
        "misconceptionId": "G4-EQUIV:d14-A"
      },
      {
        "text": "Change \\(\\frac{2}{3}\\) into \\(\\frac{8}{12}\\), because \\(3 × 4 = 12\\) and \\(2 × 4 = 8\\), so both fractions then count twelfths",
        "correct": true,
        "feedback": "Correct. \\(12 ÷ 3 = 4\\), so \\(2 × 4 = 8\\) over \\(3 × 4 = 12\\) gives \\(\\frac{8}{12}\\), and \\(8\\) twelfths is more than \\(7\\) twelfths."
      },
      {
        "text": "Change \\(\\frac{2}{3}\\) into \\(\\frac{5}{6}\\) by adding \\(3\\) above the line and \\(3\\) below it, because adding the same number to both keeps the amount",
        "correct": false,
        "feedback": "Chose adding \\(3\\) to both numbers. Added \\(3\\) above the line and \\(3\\) below it, which turns \\(\\frac{2}{3}\\) into a different amount rather than an equal one. Equivalence comes from multiplying both numbers, and \\(2 × 4 = 8\\) over \\(3 × 4 = 12\\).",
        "misconceptionId": "G4-EQUIV:d14-C"
      },
      {
        "text": "Change both fractions into sixths, because \\(6\\) sits between \\(3\\) and \\(12\\)",
        "correct": false,
        "feedback": "Chose sixths for both fractions. Picked a bottom number lying between the two without testing whether twelfths can be written as sixths, and they cannot. Twelfths suit both, since \\(3 × 4 = 12\\).",
        "misconceptionId": "G4-EQUIV:d14-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUIV:d14-A",
        "description": "Chose Change \\(\\frac{7}{12}\\) into thirds by dividing both of its numbers by \\(4\\), because \\(12 ÷ 4 = 3\\) gives thirds",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided both numbers of \\(\\frac{7}{12}\\) by \\(4\\), but \\(7 ÷ 4\\) is not a whole number, so \\(\\frac{7}{12}\\) has no form in thirds.",
        "remediation": "\\(\\frac{2}{3}\\) becomes \\(\\frac{8}{12}\\) instead."
      },
      {
        "misconceptionId": "G4-EQUIV:d14-C",
        "description": "Chose Change \\(\\frac{2}{3}\\) into \\(\\frac{5}{6}\\) by adding \\(3\\) above the line and \\(3\\) below it, because adding the same number to both keeps the amount",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(3\\) above the line and \\(3\\) below it, which turns \\(\\frac{2}{3}\\) into a different amount rather than an equal one.",
        "remediation": "Equivalence comes from multiplying both numbers, and \\(2 × 4 = 8\\) over \\(3 × 4 = 12\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:d14-D",
        "description": "Chose Change both fractions into sixths, because \\(6\\) sits between \\(3\\) and \\(12\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Picked a bottom number lying between the two without testing whether twelfths can be written as sixths, and they cannot.",
        "remediation": "Twelfths suit both, since \\(3 × 4 = 12\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A bead on a ribbon sits exactly at \\(\\frac{1}{2}\\) of the ribbon, on the 4th mark from the \\(0\\) end. The ribbon runs from \\(0\\) at one end to \\(1\\) at the other, and equal marks divide it into equal steps, all the same length. How many equal steps is the ribbon divided into?",
    "options": [
      {
        "text": "\\(8\\) equal steps",
        "correct": true,
        "feedback": "Correct. \\(4\\) steps make half the ribbon, so the whole ribbon is \\(2 × 4 = 8\\) equal steps."
      },
      {
        "text": "\\(5\\) equal steps",
        "correct": false,
        "feedback": "Chose \\(5\\) equal steps. Counted the lines from the \\(0\\) line up to the bead, \\(5\\) of them, as the number of steps. Those \\(5\\) lines make only \\(4\\) steps, and \\(4\\) steps is half the ribbon.",
        "misconceptionId": "G4-FRACLINE:d15-B"
      },
      {
        "text": "\\(12\\) equal steps",
        "correct": false,
        "feedback": "Chose \\(12\\) equal steps. Multiplied the \\(4\\) steps up to the bead by \\(3\\), the top \\(1\\) and the bottom \\(2\\) of \\(\\frac{1}{2}\\) added together, rather than by the \\(2\\) halves the ribbon holds, \\(4 × 3 = 12\\). The \\(2\\) under the line counts the halves, so the ribbon is \\(2 × 4 = 8\\) equal steps.",
        "misconceptionId": "G4-FRACLINE:d15-C"
      },
      {
        "text": "\\(6\\) equal steps",
        "correct": false,
        "feedback": "Chose \\(6\\) equal steps. Added the \\(2\\) of the half on to the \\(4\\) steps that reach the bead, \\(4 + 2 = 6\\), instead of taking those \\(4\\) steps twice over. The \\(2\\) says how many halves make the ribbon, so the ribbon holds twice \\(4\\) steps, which is \\(8\\) equal steps.",
        "misconceptionId": "G4-FRACLINE:d15-D"
      }
    ],
    "backward": "Halves and quarters, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d15-B",
        "description": "Chose \\(5\\) equal steps",
        "rootCause": "Number Line Steps Miscounted — Counted the lines from the \\(0\\) line up to the bead, \\(5\\) of them, as the number of steps.",
        "remediation": "Those \\(5\\) lines make only \\(4\\) steps, and \\(4\\) steps is half the ribbon."
      },
      {
        "misconceptionId": "G4-FRACLINE:d15-C",
        "description": "Chose \\(12\\) equal steps",
        "rootCause": "Number Line Steps Miscounted — Multiplied the \\(4\\) steps up to the bead by \\(3\\), the top \\(1\\) and the bottom \\(2\\) of \\(\\frac{1}{2}\\) added together, rather than by the \\(2\\) halves the ribbon holds, \\(4 × 3 = 12\\).",
        "remediation": "The \\(2\\) under the line counts the halves, so the ribbon is \\(2 × 4 = 8\\) equal steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:d15-D",
        "description": "Chose \\(6\\) equal steps",
        "rootCause": "Number Line Steps Miscounted — Added the \\(2\\) of the half on to the \\(4\\) steps that reach the bead, \\(4 + 2 = 6\\), instead of taking those \\(4\\) steps twice over.",
        "remediation": "The \\(2\\) says how many halves make the ribbon, so the ribbon holds twice \\(4\\) steps, which is \\(8\\) equal steps."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "\\(\\frac{2}{5}\\) of the marbles in a jar are blue. There are \\(12\\) blue marbles. How many marbles in the jar are not blue?",
    "options": [
      {
        "text": "\\(36\\) marbles",
        "correct": false,
        "feedback": "Chose \\(36\\) marbles. Multiplied the \\(12\\) by the \\(3\\) parts that are not blue without first finding one part, \\(12 × 3 = 36\\). One part is \\(6\\), so the answer is \\(6 × 3 = 18\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d16-A"
      },
      {
        "text": "\\(24\\) marbles",
        "correct": false,
        "feedback": "Chose \\(24\\) marbles. Multiplied the \\(12\\) blue marbles by the \\(2\\) above the line rather than dividing by it, \\(12 × 2 = 24\\). Dividing gives \\(6\\) in a part, and \\(6 × 3 = 18\\) are not blue.",
        "misconceptionId": "G4-FRACQTY:d16-B"
      },
      {
        "text": "\\(30\\) marbles",
        "correct": false,
        "feedback": "Chose \\(30\\) marbles. Counted the whole jar, since one part is \\(6\\) and all \\(5\\) parts give \\(6 × 5 = 30\\), which still includes the \\(12\\) blue marbles. Taking them out leaves \\(18\\) marbles.",
        "misconceptionId": "G4-FRACQTY:d16-C"
      },
      {
        "text": "\\(18\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(2\\) parts are \\(12\\) marbles, so one part is \\(12 ÷ 2 = 6\\), and the \\(3\\) parts that are not blue hold \\(6 × 3 = 18\\) marbles."
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d16-A",
        "description": "Chose \\(36\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the \\(12\\) by the \\(3\\) parts that are not blue without first finding one part, \\(12 × 3 = 36\\).",
        "remediation": "One part is \\(6\\), so the answer is \\(6 × 3 = 18\\) marbles."
      },
      {
        "misconceptionId": "G4-FRACQTY:d16-B",
        "description": "Chose \\(24\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the \\(12\\) blue marbles by the \\(2\\) above the line rather than dividing by it, \\(12 × 2 = 24\\).",
        "remediation": "Dividing gives \\(6\\) in a part, and \\(6 × 3 = 18\\) are not blue."
      },
      {
        "misconceptionId": "G4-FRACQTY:d16-C",
        "description": "Chose \\(30\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted the whole jar, since one part is \\(6\\) and all \\(5\\) parts give \\(6 × 5 = 30\\), which still includes the \\(12\\) blue marbles.",
        "remediation": "Taking them out leaves \\(18\\) marbles."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Plates of idlis each hold \\(8\\) idlis of the same size. Meera eats \\(\\frac{7}{8}\\) of the idlis on one plate. Her brother eats five idlis from a second plate. How much more than one whole plate of idlis have the two of them eaten together? Give your answer as a fraction of one plate.",
    "options": [
      {
        "text": "\\(\\frac{4}{8}\\) of a plate",
        "correct": true,
        "feedback": "Correct. Five idlis are \\(\\frac{5}{8}\\) of a plate, so together they ate \\(\\frac{7}{8} + \\frac{5}{8} = \\frac{12}{8}\\), and \\(\\frac{12}{8}\\) - \\(\\frac{8}{8} = \\frac{4}{8}\\) of a plate is past one whole plate."
      },
      {
        "text": "\\(\\frac{2}{8}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{8}\\) of a plate. Subtracted her brother's five idlis from Meera's seven eighths (\\(7\\) - \\(5 = 2\\)) and gave the difference between the two amounts: \\(\\frac{12}{8}\\) - \\(\\frac{8}{8} = \\frac{4}{8}\\) of a plate.",
        "misconceptionId": "G4-OTHER:d17-B"
      },
      {
        "text": "\\(\\frac{12}{8}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{8}\\) of a plate. Added the two amounts \\((7 + 5 = 12)\\) and stopped, giving everything they ate instead of the part past one whole plate: \\(\\frac{12}{8}\\) - \\(\\frac{8}{8} = \\frac{4}{8}\\) of a plate.",
        "misconceptionId": "G4-WRONGOP:d17-C"
      },
      {
        "text": "\\(\\frac{1}{8}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\) of a plate. Took Meera's \\(\\frac{7}{8}\\) away from one whole plate (\\(8\\) - \\(7 = 1\\)) and left her brother's five idlis out of the working: \\(\\frac{12}{8}\\) - \\(\\frac{8}{8} = \\frac{4}{8}\\) of a plate.",
        "misconceptionId": "G4-OTHER:d17-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d17-B",
        "description": "Chose \\(\\frac{2}{8}\\) of a plate",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted her brother's five idlis from Meera's seven eighths (\\(7\\) - \\(5 = 2\\)) and gave the difference between the two amounts: \\(\\frac{12}{8}\\) - \\(\\frac{8}{8} = \\frac{4}{8}\\) of a plate.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGOP:d17-C",
        "description": "Chose \\(\\frac{12}{8}\\) of a plate",
        "rootCause": "Wrong Operation Substituted — Added the two amounts \\((7 + 5 = 12)\\) and stopped, giving everything they ate instead of the part past one whole plate: \\(\\frac{12}{8}\\) - \\(\\frac{8}{8} = \\frac{4}{8}\\) of a plate.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:d17-D",
        "description": "Chose \\(\\frac{1}{8}\\) of a plate",
        "rootCause": "Not Yet Grouped (Grade 4) — Took Meera's \\(\\frac{7}{8}\\) away from one whole plate (\\(8\\) - \\(7 = 1\\)) and left her brother's five idlis out of the working: \\(\\frac{12}{8}\\) - \\(\\frac{8}{8} = \\frac{4}{8}\\) of a plate.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "Nila is threading beads on a string. She has threaded \\(\\frac{3}{8}\\) of the beads she needs, and those are \\(45\\) beads. How many beads does she need altogether?",
    "options": [
      {
        "text": "\\(15\\) beads",
        "correct": false,
        "feedback": "Chose \\(15\\) beads. Divided the \\(45\\) beads by \\(3\\) to find the size of one eighth and gave that one part as the answer, leaving seven eighths of the string out. One eighth is \\(15\\) beads, so the string needs \\(15 × 8 = 120\\) beads.",
        "misconceptionId": "G4-FRACQTY:d18-A"
      },
      {
        "text": "\\(360\\) beads",
        "correct": false,
        "feedback": "Chose \\(360\\) beads. Multiplied the \\(45\\) beads by \\(8\\) as if those beads were one eighth of the string, but \\(45\\) beads is three eighths. Three eighths are \\(45\\), one eighth is \\(15\\), so the whole string is \\(120\\) beads.",
        "misconceptionId": "G4-FRACQTY:d18-B"
      },
      {
        "text": "\\(135\\) beads",
        "correct": false,
        "feedback": "Chose \\(135\\) beads. Multiplied the \\(45\\) beads by \\(3\\) where the \\(3\\) parts had to be divided out, which makes the threaded piece larger rather than finding one part. One eighth is \\(45 ÷ 3 = 15\\) beads, so the whole string is \\(15 × 8 = 120\\) beads.",
        "misconceptionId": "G4-FRACQTY:d18-C"
      },
      {
        "text": "\\(120\\) beads",
        "correct": true,
        "feedback": "Correct. \\(45\\) beads is \\(3\\) eighths, so one eighth is \\(45 ÷ 3 = 15\\) beads, and eight eighths are \\(15 × 8 = 120\\) beads."
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d18-A",
        "description": "Chose \\(15\\) beads",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided the \\(45\\) beads by \\(3\\) to find the size of one eighth and gave that one part as the answer, leaving seven eighths of the string out.",
        "remediation": "One eighth is \\(15\\) beads, so the string needs \\(15 × 8 = 120\\) beads."
      },
      {
        "misconceptionId": "G4-FRACQTY:d18-B",
        "description": "Chose \\(360\\) beads",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the \\(45\\) beads by \\(8\\) as if those beads were one eighth of the string, but \\(45\\) beads is three eighths.",
        "remediation": "Three eighths are \\(45\\), one eighth is \\(15\\), so the whole string is \\(120\\) beads."
      },
      {
        "misconceptionId": "G4-FRACQTY:d18-C",
        "description": "Chose \\(135\\) beads",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the \\(45\\) beads by \\(3\\) where the \\(3\\) parts had to be divided out, which makes the threaded piece larger rather than finding one part.",
        "remediation": "One eighth is \\(45 ÷ 3 = 15\\) beads, so the whole string is \\(15 × 8 = 120\\) beads."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "A roti is cut into \\(12\\) equal pieces. Arjun eats \\(2\\) pieces and Meera eats \\(3\\) pieces. Which statement about this roti is true?",
    "options": [
      {
        "text": "Half the roti has been eaten, because two children have each had a share of it.",
        "correct": false,
        "feedback": "Chose \"half the roti has been eaten\". Split the roti into two shares because two children ate from it, reading two eaters as half the roti gone. Count the pieces: \\(5\\) of the \\(12\\) have been eaten, and half of \\(12\\) pieces is \\(6\\).",
        "misconceptionId": "G4-COUNT:d19-A"
      },
      {
        "text": "More of the roti is left than has been eaten: \\(7\\) pieces are left and \\(5\\) have been eaten.",
        "correct": true,
        "feedback": "Correct. \\(2 + 3 = 5\\) pieces have been eaten and \\(12\\) - \\(5 = 7\\) pieces are left, and \\(7\\) pieces is more than \\(5\\) pieces."
      },
      {
        "text": "Meera ate \\(\\frac{3}{5}\\) of the roti, because she ate \\(3\\) of the \\(5\\) pieces that were eaten.",
        "correct": false,
        "feedback": "Chose \"Meera ate \\(\\frac{3}{5}\\) of the roti\". Wrote Meera's \\(3\\) pieces over the \\(5\\) eaten pieces, using the eaten pieces as the whole roti. The whole roti is \\(12\\) pieces, so Meera ate \\(\\frac{3}{12}\\) of it.",
        "misconceptionId": "G4-FRACWHOLE:d19-C"
      },
      {
        "text": "The part left is \\(\\frac{5}{12}\\) of the roti and the part eaten is \\(\\frac{7}{12}\\) of it.",
        "correct": false,
        "feedback": "Chose \"\\(\\frac{5}{12}\\) is left and \\(\\frac{7}{12}\\) has been eaten\". Swapped the two counts over, naming the \\(5\\) eaten pieces as the pieces left. \\(5\\) pieces were eaten and \\(7\\) are left, so \\(\\frac{7}{12}\\) is left and \\(\\frac{5}{12}\\) has been eaten.",
        "misconceptionId": "G4-OTHER:d19-D"
      }
    ],
    "backward": "The dozen, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d19-A",
        "description": "Chose Half the roti has been eaten, because two children have each had a share of it.",
        "rootCause": "Counting Off-By-One — Split the roti into two shares because two children ate from it, reading two eaters as half the roti gone.",
        "remediation": "Count the pieces: \\(5\\) of the \\(12\\) have been eaten, and half of \\(12\\) pieces is \\(6\\)."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:d19-C",
        "description": "Chose Meera ate \\(\\frac{3}{5}\\) of the roti, because she ate \\(3\\) of the \\(5\\) pieces that were eaten.",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote Meera's \\(3\\) pieces over the \\(5\\) eaten pieces, using the eaten pieces as the whole roti.",
        "remediation": "The whole roti is \\(12\\) pieces, so Meera ate \\(\\frac{3}{12}\\) of it."
      },
      {
        "misconceptionId": "G4-OTHER:d19-D",
        "description": "Chose The part left is \\(\\frac{5}{12}\\) of the roti and the part eaten is \\(\\frac{7}{12}\\) of it.",
        "rootCause": "Not Yet Grouped (Grade 4) — Swapped the two counts over, naming the \\(5\\) eaten pieces as the pieces left.",
        "remediation": "\\(5\\) pieces were eaten and \\(7\\) are left, so \\(\\frac{7}{12}\\) is left and \\(\\frac{5}{12}\\) has been eaten."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Nina's pizza is cut into \\(8\\) equal slices and she eats \\(5\\) of them. Ravi has a pizza of the same size cut into \\(4\\) equal slices, and he eats \\(3\\) of them. Who eats more, and how can you tell?",
    "options": [
      {
        "text": "Nina, because \\(5\\) slices are more than \\(3\\) slices",
        "correct": false,
        "feedback": "Chose Nina, because \\(5\\) slices beat \\(3\\) slices. Counted slices without testing how big they are, but a pizza cut into \\(4\\) has slices twice the size, and Ravi's \\(\\frac{3}{4}\\) is \\(\\frac{6}{8}\\).",
        "misconceptionId": "G4-COMPAREFRAC:d20-A"
      },
      {
        "text": "They eat the same, because each of them eats more than half of their own pizza",
        "correct": false,
        "feedback": "Chose that they eat the same. Measured each share against half a pizza, found both of them above it, and stopped at that. Two shares above a half need not match: \\(\\frac{6}{8}\\) is one eighth more than \\(\\frac{5}{8}\\).",
        "misconceptionId": "G4-COMPAREFRAC:d20-B"
      },
      {
        "text": "Ravi, because \\(\\frac{3}{4}\\) is \\(\\frac{6}{8}\\) and \\(\\frac{6}{8}\\) is more than \\(\\frac{5}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(8 ÷ 4 = 2\\), so \\(3 × 2 = 6\\) over \\(4 × 2 = 8\\) makes Ravi's share \\(\\frac{6}{8}\\), and \\(6\\) eighths beats Nina's \\(5\\) eighths."
      },
      {
        "text": "Nina, because \\(8\\) is more than \\(4\\), so her slices are the bigger ones",
        "correct": false,
        "feedback": "Chose Nina, because \\(8\\) beats \\(4\\). Read the larger bottom number as the larger slice, but cutting a pizza into \\(8\\) rather than \\(4\\) makes every slice smaller, and Ravi's \\(\\frac{3}{4}\\) is \\(\\frac{6}{8}\\).",
        "misconceptionId": "G4-COMPAREFRAC:d20-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "In Chapter 6 this fraction is also written as a decimal and a percentage.",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPAREFRAC:d20-A",
        "description": "Chose Nina, because \\(5\\) slices are more than \\(3\\) slices",
        "rootCause": "Fractions Compared by One Number Only — Because \\(5\\) slices beat \\(3\\) slices.",
        "remediation": "Counted slices without testing how big they are, but a pizza cut into \\(4\\) has slices twice the size, and Ravi's \\(\\frac{3}{4}\\) is \\(\\frac{6}{8}\\)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d20-B",
        "description": "Chose They eat the same, because each of them eats more than half of their own pizza",
        "rootCause": "Fractions Compared by One Number Only — Measured each share against half a pizza, found both of them above it, and stopped at that.",
        "remediation": "Two shares above a half need not match: \\(\\frac{6}{8}\\) is one eighth more than \\(\\frac{5}{8}\\)."
      },
      {
        "misconceptionId": "G4-COMPAREFRAC:d20-D",
        "description": "Chose Nina, because \\(8\\) is more than \\(4\\), so her slices are the bigger ones",
        "rootCause": "Fractions Compared by One Number Only — Because \\(8\\) beats \\(4\\).",
        "remediation": "Read the larger bottom number as the larger slice, but cutting a pizza into \\(8\\) rather than \\(4\\) makes every slice smaller, and Ravi's \\(\\frac{3}{4}\\) is \\(\\frac{6}{8}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A measuring jug has whole-litre marks at \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\) litres. Between each pair of whole-litre marks there are \\(4\\) marks, splitting the litre into equal steps. Water is poured in to the mark \\(17\\) equal steps above \\(0\\). How much water is in the jug?",
    "options": [
      {
        "text": "\\(2\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{5}{6}\\). Counted \\(6\\) lines in each litre, both whole-litre marks included, as the steps in a litre, and divided \\(17\\) by \\(6\\) to get \\(2\\) remainder \\(5\\). The \\(4\\) marks inside a litre make \\(5\\) equal steps.",
        "misconceptionId": "G4-FRACLINE:d21-A"
      },
      {
        "text": "\\(3\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) marks inside a litre make \\(5\\) equal steps, and \\(17 ÷ 5 = 3\\) remainder \\(2\\), so the jug holds \\(3\\frac{2}{5}\\) litres."
      },
      {
        "text": "\\(4\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{1}{4}\\). Used the \\(4\\) marks inside a litre as the number of steps in a litre, dividing \\(17\\) by \\(4\\) to get \\(4\\) remainder \\(1\\). Four marks cut a litre into \\(5\\) equal steps, not \\(4\\).",
        "misconceptionId": "G4-FRACLINE:d21-C"
      },
      {
        "text": "\\(3\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{5}\\). Included the \\(0\\) litre mark as one of the \\(17\\) steps, which leaves the water \\(16\\) steps up, and \\(16 ÷ 5 = 3\\) remainder \\(1\\). The \\(17\\) steps are all counted above the \\(0\\) litre mark.",
        "misconceptionId": "G4-FRACLINE:d21-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:d21-A",
        "description": "Chose \\(2\\frac{5}{6}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted \\(6\\) lines in each litre, both whole-litre marks included, as the steps in a litre, and divided \\(17\\) by \\(6\\) to get \\(2\\) remainder \\(5\\).",
        "remediation": "The \\(4\\) marks inside a litre make \\(5\\) equal steps."
      },
      {
        "misconceptionId": "G4-FRACLINE:d21-C",
        "description": "Chose \\(4\\frac{1}{4}\\)",
        "rootCause": "Number Line Steps Miscounted — Used the \\(4\\) marks inside a litre as the number of steps in a litre, dividing \\(17\\) by \\(4\\) to get \\(4\\) remainder \\(1\\).",
        "remediation": "Four marks cut a litre into \\(5\\) equal steps, not \\(4\\)."
      },
      {
        "misconceptionId": "G4-FRACLINE:d21-D",
        "description": "Chose \\(3\\frac{1}{5}\\)",
        "rootCause": "Number Line Steps Miscounted — Included the \\(0\\) litre mark as one of the \\(17\\) steps, which leaves the water \\(16\\) steps up, and \\(16 ÷ 5 = 3\\) remainder \\(1\\).",
        "remediation": "The \\(17\\) steps are all counted above the \\(0\\) litre mark."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "Some ladoos are shared equally among \\(6\\) children. Each child gets \\(4\\) whole ladoos and \\(\\frac{5}{6}\\) of a ladoo more. How many ladoos were shared?",
    "options": [
      {
        "text": "\\(29\\) ladoos",
        "correct": true,
        "feedback": "Correct. The whole ladoos are \\(4 × 6 = 24\\), and \\(\\frac{5}{6}\\) for each of the \\(6\\) children comes from \\(5\\) more ladoos cut into sixths, so \\(24 + 5 = 29\\) ladoos."
      },
      {
        "text": "\\(24\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(24\\) ladoos. Multiplied the \\(4\\) whole ladoos by the \\(6\\) children and left the parts out of the count, \\(4 × 6 = 24\\). The parts come from \\(5\\) more ladoos, so \\(24 + 5 = 29\\).",
        "misconceptionId": "G4-OTHER:d22-B"
      },
      {
        "text": "\\(30\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(30\\) ladoos. Counted each child's \\(\\frac{5}{6}\\) of a ladoo as one whole ladoo, \\(24 + 6 = 30\\). Six helpings of \\(\\frac{5}{6}\\) make \\(5\\) ladoos and not \\(6\\), so the bag held \\(29\\) ladoos.",
        "misconceptionId": "G4-COUNT:d22-C"
      },
      {
        "text": "\\(35\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(35\\) ladoos. Added both numbers of the fraction on to the whole ladoos, \\(24 + 5 + 6 = 35\\). Only the \\(5\\) ladoos that were cut up are added, giving \\(24 + 5 = 29\\) ladoos.",
        "misconceptionId": "G4-EQUIV:d22-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d22-B",
        "description": "Chose \\(24\\) ladoos",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the \\(4\\) whole ladoos by the \\(6\\) children and left the parts out of the count, \\(4 × 6 = 24\\).",
        "remediation": "The parts come from \\(5\\) more ladoos, so \\(24 + 5 = 29\\)."
      },
      {
        "misconceptionId": "G4-COUNT:d22-C",
        "description": "Chose \\(30\\) ladoos",
        "rootCause": "Counting Off-By-One — Counted each child's \\(\\frac{5}{6}\\) of a ladoo as one whole ladoo, \\(24 + 6 = 30\\).",
        "remediation": "Six helpings of \\(\\frac{5}{6}\\) make \\(5\\) ladoos and not \\(6\\), so the bag held \\(29\\) ladoos."
      },
      {
        "misconceptionId": "G4-EQUIV:d22-D",
        "description": "Chose \\(35\\) ladoos",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added both numbers of the fraction on to the whole ladoos, \\(24 + 5 + 6 = 35\\).",
        "remediation": "Only the \\(5\\) ladoos that were cut up are added, giving \\(24 + 5 = 29\\) ladoos."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Two watermelons of the same size are each cut into \\(8\\) equal slices, so there are sixteen slices in all. At a party eleven of those slices are eaten. How much watermelon is left? Give your answer as a fraction of one watermelon.",
    "options": [
      {
        "text": "\\(\\frac{11}{8}\\) of a watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{8}\\) of a watermelon. Wrote the eleven eaten slices as eighths and gave the amount eaten instead of the amount left: \\(\\frac{16}{8}\\) - \\(\\frac{11}{8} = \\frac{5}{8}\\) of a watermelon.",
        "misconceptionId": "G4-WRONGOP:d23-A"
      },
      {
        "text": "\\(\\frac{8}{8}\\) of a watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{8}\\) of a watermelon. Counted the eleven slices as one whole watermelon and three slices more, then gave the second watermelon as still whole, forgetting that three of its slices were eaten: \\(\\frac{16}{8}\\) - \\(\\frac{11}{8} = \\frac{5}{8}\\) of a watermelon.",
        "misconceptionId": "G4-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(\\frac{5}{8}\\) of a watermelon",
        "correct": true,
        "feedback": "Correct. Two watermelons are \\(\\frac{16}{8}\\) and the eleven slices eaten are \\(\\frac{11}{8}\\), so \\(\\frac{16}{8}\\) - \\(\\frac{11}{8} = \\frac{5}{8}\\) of a watermelon is left."
      },
      {
        "text": "\\(\\frac{3}{8}\\) of a watermelon",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\) of a watermelon. Subtracted the eight slices of one watermelon from the eleven slices eaten (\\(11\\) - \\(8 = 3\\)) and gave the slices eaten past the first watermelon: \\(\\frac{16}{8}\\) - \\(\\frac{11}{8} = \\frac{5}{8}\\) of a watermelon.",
        "misconceptionId": "G4-OTHER:d23-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d23-A",
        "description": "Chose \\(\\frac{11}{8}\\) of a watermelon",
        "rootCause": "Wrong Operation Substituted — Wrote the eleven eaten slices as eighths and gave the amount eaten instead of the amount left: \\(\\frac{16}{8}\\) - \\(\\frac{11}{8} = \\frac{5}{8}\\) of a watermelon.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-B",
        "description": "Chose \\(\\frac{8}{8}\\) of a watermelon",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the eleven slices as one whole watermelon and three slices more, then gave the second watermelon as still whole, forgetting that three of its slices were eaten: \\(\\frac{16}{8}\\) - \\(\\frac{11}{8} = \\frac{5}{8}\\) of a watermelon.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d23-D",
        "description": "Chose \\(\\frac{3}{8}\\) of a watermelon",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the eight slices of one watermelon from the eleven slices eaten (\\(11\\) - \\(8 = 3\\)) and gave the slices eaten past the first watermelon: \\(\\frac{16}{8}\\) - \\(\\frac{11}{8} = \\frac{5}{8}\\) of a watermelon.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "Amma filled jars of pickle. \\(\\frac{1}{6}\\) of the jars are lemon pickle, and there are \\(21\\) lemon jars. Of the jars which are not lemon, \\(\\frac{1}{3}\\) are mango pickle. How many jars of mango pickle are there?",
    "options": [
      {
        "text": "\\(7\\) jars",
        "correct": false,
        "feedback": "Chose \\(7\\) jars. Divided the \\(21\\) lemon jars by \\(3\\), taking a third of the lemon pickle where a third of the jars which are not lemon was wanted. All the jars number \\(21 × 6 = 126\\), so \\(126 − 21 = 105\\) are not lemon and \\(105 ÷ 3 = 35\\) are mango.",
        "misconceptionId": "G4-FRACQTY:d24-A"
      },
      {
        "text": "\\(105\\) jars",
        "correct": false,
        "feedback": "Chose \\(105\\) jars. Stopped after removing the lemon jars and gave all the jars which are not lemon in place of a third of them. A third of \\(105\\) is \\(105 ÷ 3 = 35\\) jars.",
        "misconceptionId": "G4-FRACQTY:d24-B"
      },
      {
        "text": "\\(42\\) jars",
        "correct": false,
        "feedback": "Chose \\(42\\) jars. Took one third of every jar Amma filled rather than one third of the jars left after the lemon ones. The lemon jars come out first: \\(126 − 21 = 105\\), and \\(105 ÷ 3 = 35\\) jars.",
        "misconceptionId": "G4-FRACQTY:d24-C"
      },
      {
        "text": "\\(35\\) jars",
        "correct": true,
        "feedback": "Correct. \\(21\\) jars is one sixth, so all the jars are \\(21 × 6 = 126\\); \\(126 − 21 = 105\\) are not lemon, and \\(105 ÷ 3 = 35\\) jars are mango."
      }
    ],
    "backward": "Equal groups and sharing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:d24-A",
        "description": "Chose \\(7\\) jars",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided the \\(21\\) lemon jars by \\(3\\), taking a third of the lemon pickle where a third of the jars which are not lemon was wanted.",
        "remediation": "All the jars number \\(21 × 6 = 126\\), so \\(126 − 21 = 105\\) are not lemon and \\(105 ÷ 3 = 35\\) are mango."
      },
      {
        "misconceptionId": "G4-FRACQTY:d24-B",
        "description": "Chose \\(105\\) jars",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Stopped after removing the lemon jars and gave all the jars which are not lemon in place of a third of them.",
        "remediation": "A third of \\(105\\) is \\(105 ÷ 3 = 35\\) jars."
      },
      {
        "misconceptionId": "G4-FRACQTY:d24-C",
        "description": "Chose \\(42\\) jars",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took one third of every jar Amma filled rather than one third of the jars left after the lemon ones.",
        "remediation": "The lemon jars come out first: \\(126 − 21 = 105\\), and \\(105 ÷ 3 = 35\\) jars."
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
    "question": "A rangoli is divided into \\(12\\) equal sections. Deepa fills \\(2\\) sections with red powder. She then fills three times as many sections with yellow powder. What fraction of the rangoli has powder in it altogether?",
    "options": [
      {
        "text": "\\(\\frac{4}{12}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{12}\\) of the rangoli. Counted the \\(4\\) sections that have no powder in them and named those instead of the filled ones. The filled sections were asked for: \\(2 + 6 = 8\\) out of \\(12\\), or \\(\\frac{8}{12}\\) of the rangoli.",
        "misconceptionId": "G4-WRONGOP:r1-A"
      },
      {
        "text": "\\(\\frac{6}{12}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{12}\\) of the rangoli. Counted the \\(6\\) yellow sections on their own and left the \\(2\\) red sections out of the total. Both powders fill sections: \\(2 + 6 = 8\\), so it is \\(\\frac{8}{12}\\) of the rangoli.",
        "misconceptionId": "G4-COUNT:r1-B"
      },
      {
        "text": "\\(\\frac{8}{10}\\) of the rangoli",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{10}\\) of the rangoli. Took the \\(2\\) red sections off the \\(12\\) sections and used the \\(10\\) that were left as the total, writing the \\(8\\) filled sections over \\(10\\). The rangoli is \\(12\\) sections throughout: \\(\\frac{8}{12}\\) of the rangoli.",
        "misconceptionId": "G4-FRACWHOLE:r1-C"
      },
      {
        "text": "\\(\\frac{8}{12}\\) of the rangoli",
        "correct": true,
        "feedback": "Correct. The yellow sections are \\(3 × 2 = 6\\), so \\(2 + 6 = 8\\) of the rangoli's \\(12\\) sections have powder in them: \\(\\frac{8}{12}\\) of the rangoli."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a paper strip coloured in two goes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r1-A",
        "description": "Chose \\(\\frac{4}{12}\\) of the rangoli",
        "rootCause": "Wrong Operation Substituted — Counted the \\(4\\) sections that have no powder in them and named those instead of the filled ones.",
        "remediation": "The filled sections were asked for: \\(2 + 6 = 8\\) out of \\(12\\), or \\(\\frac{8}{12}\\) of the rangoli."
      },
      {
        "misconceptionId": "G4-COUNT:r1-B",
        "description": "Chose \\(\\frac{6}{12}\\) of the rangoli",
        "rootCause": "Counting Off-By-One — Counted the \\(6\\) yellow sections on their own and left the \\(2\\) red sections out of the total.",
        "remediation": "Both powders fill sections: \\(2 + 6 = 8\\), so it is \\(\\frac{8}{12}\\) of the rangoli."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r1-C",
        "description": "Chose \\(\\frac{8}{10}\\) of the rangoli",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Took the \\(2\\) red sections off the \\(12\\) sections and used the \\(10\\) that were left as the total, writing the \\(8\\) filled sections over \\(10\\).",
        "remediation": "The rangoli is \\(12\\) sections throughout: \\(\\frac{8}{12}\\) of the rangoli."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Meena must say whether \\(\\frac{2}{5}\\) or \\(\\frac{1}{2}\\) of the pizza is more. Which equivalence settles it, and why?",
    "options": [
      {
        "text": "Change \\(\\frac{2}{5}\\) into \\(\\frac{4}{10}\\) and then compare the \\(4\\) with the \\(1\\) in \\(\\frac{1}{2}\\), because the bigger top number wins",
        "correct": false,
        "feedback": "Chose comparing the \\(4\\) with the \\(1\\). Compared the top number of a fraction in tenths with the top number of a fraction in halves, so pieces of two sizes were set against each other. Both fractions belong in tenths: \\(\\frac{4}{10}\\) against \\(\\frac{5}{10}\\).",
        "misconceptionId": "G4-COMPAREFRAC:r2-A"
      },
      {
        "text": "Change both fractions into tenths, because \\(5 × 2 = 10\\) and \\(2 × 5 = 10\\), so \\(\\frac{2}{5}\\) becomes \\(\\frac{4}{10}\\) and \\(\\frac{1}{2}\\) becomes \\(\\frac{5}{10}\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 2 = 10\\) and \\(2 × 5 = 10\\), so \\(2 × 2 = 4\\) gives \\(\\frac{4}{10}\\) and \\(1 × 5 = 5\\) gives \\(\\frac{5}{10}\\), and \\(5\\) tenths beats \\(4\\) tenths."
      },
      {
        "text": "Change both fractions into thirds, because \\(5\\) - \\(2 = 3\\)",
        "correct": false,
        "feedback": "Chose thirds. Subtracted one bottom number from the other, \\(5\\) - \\(2 = 3\\), and offered the answer as the new bottom number. Neither fifths nor halves can be written in thirds, while tenths suit both.",
        "misconceptionId": "G4-EQUIV:r2-C"
      },
      {
        "text": "Change both fractions into sixths, because both bottom numbers have to grow and \\(6\\) is bigger than \\(5\\) and \\(2\\)",
        "correct": false,
        "feedback": "Chose sixths. Reached for a bottom number above both of them without testing whether \\(5\\) divides into \\(6\\), and it does not, so \\(\\frac{2}{5}\\) has no form in sixths. Tenths fit both fractions.",
        "misconceptionId": "G4-EQUIV:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing eighths to weigh \\(\\frac{3}{4}\\) against \\(\\frac{5}{8}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPAREFRAC:r2-A",
        "description": "Chose Change \\(\\frac{2}{5}\\) into \\(\\frac{4}{10}\\) and then compare the \\(4\\) with the \\(1\\) in \\(\\frac{1}{2}\\), because the bigger top number wins",
        "rootCause": "Fractions Compared by One Number Only — Compared the top number of a fraction in tenths with the top number of a fraction in halves, so pieces of two sizes were set against each other.",
        "remediation": "Both fractions belong in tenths: \\(\\frac{4}{10}\\) against \\(\\frac{5}{10}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:r2-C",
        "description": "Chose Change both fractions into thirds, because \\(5\\) - \\(2 = 3\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Subtracted one bottom number from the other, \\(5\\) - \\(2 = 3\\), and offered the answer as the new bottom number.",
        "remediation": "Neither fifths nor halves can be written in thirds, while tenths suit both."
      },
      {
        "misconceptionId": "G4-EQUIV:r2-D",
        "description": "Chose Change both fractions into sixths, because both bottom numbers have to grow and \\(6\\) is bigger than \\(5\\) and \\(2\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Reached for a bottom number above both of them without testing whether \\(5\\) divides into \\(6\\), and it does not, so \\(\\frac{2}{5}\\) has no form in sixths.",
        "remediation": "Tenths fit both fractions."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "Equal marks divide a ribbon into equal steps, all the same length, from \\(0\\) at one end to \\(1\\) at the other. A knot tied on the 4th mark from the \\(0\\) end sits exactly at \\(\\frac{1}{3}\\) of the ribbon. A second knot is tied on the 7th mark from the \\(0\\) end. What fraction of the ribbon does the second knot show?",
    "options": [
      {
        "text": "\\(\\frac{11}{12}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{12}\\) of the ribbon. Added the two knots' step counts, \\(4 + 7 = 11\\), although the second knot's own \\(7\\) steps are already counted from the \\(0\\) end.",
        "misconceptionId": "G4-FRACLINE:r3-A"
      },
      {
        "text": "\\(\\frac{3}{12}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\) of the ribbon. Counted the second knot's steps from the first knot's mark, \\(7 − 4 = 3\\), instead of from the \\(0\\) end. The second knot stands \\(7\\) steps from the \\(0\\) end.",
        "misconceptionId": "G4-FRACLINE:r3-B"
      },
      {
        "text": "\\(\\frac{7}{12}\\) of the ribbon",
        "correct": true,
        "feedback": "Correct. \\(4\\) steps make \\(\\frac{1}{3}\\) of the ribbon, so the ribbon is \\(3 × 4 = 12\\) steps, and the second knot shows \\(\\frac{7}{12}\\) of the ribbon."
      },
      {
        "text": "\\(\\frac{7}{8}\\) of the ribbon",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\) of the ribbon. Doubled the \\(4\\) steps to get the ribbon's steps, as if the first knot sat at a half, giving \\(8\\) steps. A knot at \\(\\frac{1}{3}\\) of the ribbon means the ribbon is \\(3 × 4 = 12\\) steps.",
        "misconceptionId": "G4-FRACLINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out a jug's steps from one pour and then naming a second pour.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACLINE:r3-A",
        "description": "Chose \\(\\frac{11}{12}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Added the two knots' step counts, \\(4 + 7 = 11\\), although the second knot's own \\(7\\) steps are already counted from the \\(0\\) end.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      },
      {
        "misconceptionId": "G4-FRACLINE:r3-B",
        "description": "Chose \\(\\frac{3}{12}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Counted the second knot's steps from the first knot's mark, \\(7 − 4 = 3\\), instead of from the \\(0\\) end.",
        "remediation": "The second knot stands \\(7\\) steps from the \\(0\\) end."
      },
      {
        "misconceptionId": "G4-FRACLINE:r3-D",
        "description": "Chose \\(\\frac{7}{8}\\) of the ribbon",
        "rootCause": "Number Line Steps Miscounted — Doubled the \\(4\\) steps to get the ribbon's steps, as if the first knot sat at a half, giving \\(8\\) steps.",
        "remediation": "A knot at \\(\\frac{1}{3}\\) of the ribbon means the ribbon is \\(3 × 4 = 12\\) steps."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A bag of ladoos holds \\(18\\) coconut ladoos, and those are \\(\\frac{3}{8}\\) of the bag. All the other ladoos in the bag are besan ladoos. How many besan ladoos are in the bag?",
    "options": [
      {
        "text": "\\(30\\) ladoos",
        "correct": true,
        "feedback": "Correct. \\(3\\) parts are \\(18\\) ladoos, so one part is \\(18 ÷ 3 = 6\\), and the \\(5\\) besan parts hold \\(6 × 5 = 30\\) ladoos."
      },
      {
        "text": "\\(23\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(23\\) ladoos. Added the \\(5\\) besan parts on to the \\(18\\) coconut ladoos rather than multiplying one part by \\(5\\), so \\(18 + 5 = 23\\). One part is \\(6\\) ladoos, and \\(6 × 5 = 30\\).",
        "misconceptionId": "G4-FRACQTY:r4-B"
      },
      {
        "text": "\\(6\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(6\\) ladoos. Gave a single part when five parts of the bag are besan, \\(18 ÷ 3 = 6\\). Five parts hold \\(6 × 5 = 30\\) besan ladoos.",
        "misconceptionId": "G4-FRACQTY:r4-C"
      },
      {
        "text": "\\(48\\) ladoos",
        "correct": false,
        "feedback": "Chose \\(48\\) ladoos. Counted the whole bag, since one part is \\(6\\) ladoos and all \\(8\\) parts give \\(6 × 8 = 48\\), which still includes the \\(18\\) coconut ones. Removing them leaves \\(30\\).",
        "misconceptionId": "G4-FRACQTY:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the marbles in a jar that are not blue.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:r4-B",
        "description": "Chose \\(23\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the \\(5\\) besan parts on to the \\(18\\) coconut ladoos rather than multiplying one part by \\(5\\), so \\(18 + 5 = 23\\).",
        "remediation": "One part is \\(6\\) ladoos, and \\(6 × 5 = 30\\)."
      },
      {
        "misconceptionId": "G4-FRACQTY:r4-C",
        "description": "Chose \\(6\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Gave a single part when five parts of the bag are besan, \\(18 ÷ 3 = 6\\).",
        "remediation": "Five parts hold \\(6 × 5 = 30\\) besan ladoos."
      },
      {
        "misconceptionId": "G4-FRACQTY:r4-D",
        "description": "Chose \\(48\\) ladoos",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted the whole bag, since one part is \\(6\\) ladoos and all \\(8\\) parts give \\(6 × 8 = 48\\), which still includes the \\(18\\) coconut ones.",
        "remediation": "Removing them leaves \\(30\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Plates of idlis each hold \\(6\\) idlis of the same size. A family needs two full plates of idlis. The cook has \\(\\frac{2}{6}\\) of a plate ready and three idlis on a second plate. How much more must the cook still make? Give your answer as a fraction of one plate.",
    "options": [
      {
        "text": "\\(\\frac{7}{6}\\) of a plate",
        "correct": true,
        "feedback": "Correct. Three idlis are \\(\\frac{3}{6}\\) of a plate, so the cook has \\(\\frac{2}{6} + \\frac{3}{6} = \\frac{5}{6}\\), and two full plates are \\(\\frac{12}{6}\\), so \\(\\frac{12}{6}\\) - \\(\\frac{5}{6} = \\frac{7}{6}\\) of a plate more is needed."
      },
      {
        "text": "\\(\\frac{5}{12}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\) of a plate. Added the denominators as well as the numerators (\\(2 + 3 = 5\\) and \\(6 + 6 = 12\\)), but both amounts are counted in sixths of one plate: the cook has \\(\\frac{2}{6} + \\frac{3}{6} = \\frac{5}{6}\\), so \\(\\frac{12}{6}\\) - \\(\\frac{5}{6} = \\frac{7}{6}\\) of a plate is still to make.",
        "misconceptionId": "G4-FRACADD:r5-B"
      },
      {
        "text": "\\(\\frac{4}{6}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\) of a plate. Took the \\(\\frac{2}{6}\\) away from one whole plate (\\(6\\) - \\(2 = 4\\)) and left out both the three idlis already made and the second plate that is needed: \\(\\frac{12}{6}\\) - \\(\\frac{5}{6} = \\frac{7}{6}\\) of a plate.",
        "misconceptionId": "G4-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(\\frac{5}{6}\\) of a plate",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\) of a plate. Added the two amounts the cook already has \\((2 + 3 = 5)\\) and stopped, giving what is ready instead of what is still to make: \\(\\frac{12}{6}\\) - \\(\\frac{5}{6} = \\frac{7}{6}\\) of a plate.",
        "misconceptionId": "G4-WRONGOP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how much more chocolate a recipe of two whole bars needs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACADD:r5-B",
        "description": "Chose \\(\\frac{5}{12}\\) of a plate",
        "rootCause": "Denominators Added as Well as Numerators — Added the denominators as well as the numerators (\\(2 + 3 = 5\\) and \\(6 + 6 = 12\\)), but both amounts are counted in sixths of one plate: the cook has \\(\\frac{2}{6} + \\frac{3}{6} = \\frac{5}{6}\\), so \\(\\frac{12}{6}\\) - \\(\\frac{5}{6} = \\frac{7}{6}\\) of a plate is still to make.",
        "remediation": "When the pieces are the same size, add or subtract the numerators and keep the denominator: 3/8 + 4/8 = 7/8."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r5-C",
        "description": "Chose \\(\\frac{4}{6}\\) of a plate",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(\\frac{2}{6}\\) away from one whole plate (\\(6\\) - \\(2 = 4\\)) and left out both the three idlis already made and the second plate that is needed: \\(\\frac{12}{6}\\) - \\(\\frac{5}{6} = \\frac{7}{6}\\) of a plate.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:r5-D",
        "description": "Chose \\(\\frac{5}{6}\\) of a plate",
        "rootCause": "Wrong Operation Substituted — Added the two amounts the cook already has \\((2 + 3 = 5)\\) and stopped, giving what is ready instead of what is still to make: \\(\\frac{12}{6}\\) - \\(\\frac{5}{6} = \\frac{7}{6}\\) of a plate.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "A jar of garlic pickle holds \\(10\\) equal spoons. Amma shares \\(23\\) jars equally among \\(10\\) neighbours. Hema shares \\(12\\) jars equally among \\(5\\) neighbours. Does a neighbour of Amma's or a neighbour of Hema's get more, and why?",
    "options": [
      {
        "text": "Amma's neighbour, because \\(23\\) jars is more than \\(12\\) jars, so each of Amma's neighbours gets more.",
        "correct": false,
        "feedback": "Chose Amma's neighbour, because each of Amma's neighbours gets more. Weighed \\(23\\) jars against \\(12\\) jars with no account of the \\(10\\) neighbours sharing the \\(23\\) and the \\(5\\) sharing the \\(12\\). Shares come first: \\(23 ÷ 10 = 2\\frac{3}{10}\\) jars each and \\(12 ÷ 5 = 2\\frac{2}{5}\\) jars each, so Hema's neighbour gets more.",
        "misconceptionId": "G4-OTHER:r6-A"
      },
      {
        "text": "Hema's neighbour, because each of Hema's neighbours gets \\(2\\frac{2}{5}\\) jars, which is \\(2\\) jars and \\(4\\) spoons, while each of Amma's gets \\(2\\frac{3}{10}\\) jars, which is \\(2\\) jars and \\(3\\) spoons.",
        "correct": true,
        "feedback": "Correct. \\(23 ÷ 10 = 2\\frac{3}{10}\\) jars each, which is \\(2\\) jars and \\(3\\) spoons; \\(12 ÷ 5 = 2\\frac{2}{5}\\) jars each, which is \\(2\\) jars and \\(4\\) spoons; \\(4\\) spoons beat \\(3\\) spoons."
      },
      {
        "text": "Amma's neighbour, because \\(10\\) neighbours share her jars and only \\(5\\) share Hema's, and more neighbours sharing gives each one a bigger share.",
        "correct": false,
        "feedback": "Chose Amma's neighbour, because more neighbours sharing gives a bigger share. Read more sharers as a bigger share each, which runs the wrong way whenever the number of jars is different too. Working the shares out gives \\(2\\frac{3}{10}\\) jars and \\(2\\frac{2}{5}\\) jars, so Hema's neighbour gets more.",
        "misconceptionId": "G4-COMPARE:r6-C"
      },
      {
        "text": "Hema's neighbour, because one fifth of a jar is \\(2\\) spoons while one tenth of a jar is only \\(1\\) spoon, so the share counted in fifths must be the bigger one.",
        "correct": false,
        "feedback": "Chose Hema's neighbour, because the share counted in fifths must be the bigger one. Sized a single piece of each share, \\(10 ÷ 5 = 2\\) spoons against \\(10 ÷ 10 = 1\\) spoon, and stopped there, never counting the \\(2\\) fifths and the \\(3\\) tenths the neighbours really receive, a rule which would also rank \\(1\\) fifth of a jar above \\(7\\) tenths. One piece is not the whole share: \\(2\\) fifths of a jar is \\(4\\) spoons and \\(3\\) tenths of a jar is \\(3\\) spoons.",
        "misconceptionId": "G4-COMPARE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing overs among bowlers and comparing one bowler's share with another's.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r6-A",
        "description": "Chose Amma's neighbour, because \\(23\\) jars is more than \\(12\\) jars, so each of Amma's neighbours gets more.",
        "rootCause": "Not Yet Grouped (Grade 4) — Because each of Amma's neighbours gets more.",
        "remediation": "Weighed \\(23\\) jars against \\(12\\) jars with no account of the \\(10\\) neighbours sharing the \\(23\\) and the \\(5\\) sharing the \\(12\\). Shares come first: \\(23 ÷ 10 = 2\\frac{3}{10}\\) jars each and \\(12 ÷ 5 = 2\\frac{2}{5}\\) jars each, so Hema's neighbour gets more."
      },
      {
        "misconceptionId": "G4-COMPARE:r6-C",
        "description": "Chose Amma's neighbour, because \\(10\\) neighbours share her jars and only \\(5\\) share Hema's, and more neighbours sharing gives each one a bigger share.",
        "rootCause": "Values Not Actually Compared — Because more neighbours sharing gives a bigger share.",
        "remediation": "Read more sharers as a bigger share each, which runs the wrong way whenever the number of jars is different too. Working the shares out gives \\(2\\frac{3}{10}\\) jars and \\(2\\frac{2}{5}\\) jars, so Hema's neighbour gets more."
      },
      {
        "misconceptionId": "G4-COMPARE:r6-D",
        "description": "Chose Hema's neighbour, because one fifth of a jar is \\(2\\) spoons while one tenth of a jar is only \\(1\\) spoon, so the share counted in fifths must be the bigger one.",
        "rootCause": "Values Not Actually Compared — Because the share counted in fifths must be the bigger one.",
        "remediation": "Sized a single piece of each share, \\(10 ÷ 5 = 2\\) spoons against \\(10 ÷ 10 = 1\\) spoon, and stopped there, never counting the \\(2\\) fifths and the \\(3\\) tenths the neighbours really receive, a rule which would also rank \\(1\\) fifth of a jar above \\(7\\) tenths. One piece is not the whole share: \\(2\\) fifths of a jar is \\(4\\) spoons and \\(3\\) tenths of a jar is \\(3\\) spoons."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equal parts and naming a fraction",
    "question": "A short paper strip is folded into \\(10\\) equal parts. Meera colours \\(2\\) parts red and then colours \\(4\\) parts green. Which statement about this strip is true?",
    "options": [
      {
        "text": "The plain parts cover as much of the strip as the coloured parts, because \\(4\\) parts are plain and \\(4\\) parts are green.",
        "correct": false,
        "feedback": "Chose \"the plain parts cover as much of the strip as the coloured parts\". Measured the \\(4\\) plain parts against the \\(4\\) green parts alone and kept the \\(2\\) red parts out of the comparison. All \\(6\\) coloured parts count: \\(6\\) parts of colour against \\(4\\) plain parts.",
        "misconceptionId": "G4-OTHER:r7-A"
      },
      {
        "text": "The green parts are \\(\\frac{4}{6}\\) of the strip, because \\(4\\) of the \\(6\\) coloured parts are green.",
        "correct": false,
        "feedback": "Chose \"the green parts are \\(\\frac{4}{6}\\) of the strip\". Wrote the \\(4\\) green parts over the \\(6\\) coloured parts, using the coloured parts as the whole strip. The strip is \\(10\\) equal parts, so the green parts are \\(\\frac{4}{10}\\) of it.",
        "misconceptionId": "G4-FRACWHOLE:r7-B"
      },
      {
        "text": "More of the strip is coloured than plain: \\(6\\) parts have colour and \\(4\\) parts are plain.",
        "correct": true,
        "feedback": "Correct. \\(2 + 4 = 6\\) parts have colour and \\(10\\) - \\(6 = 4\\) parts are plain, and \\(6\\) parts is more than \\(4\\) parts."
      },
      {
        "text": "The strip is \\(\\frac{8}{10}\\) plain, because \\(8\\) parts were still plain after the red parts were coloured.",
        "correct": false,
        "feedback": "Chose \"the strip is \\(\\frac{8}{10}\\) plain\". Stopped after the red colouring, when \\(10\\) - \\(2 = 8\\) parts were still plain, and named that as the plain fraction. Once the green parts have colour only \\(4\\) parts are plain: \\(\\frac{4}{10}\\) of the strip.",
        "misconceptionId": "G4-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging statements about a roti eaten by two children.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r7-A",
        "description": "Chose The plain parts cover as much of the strip as the coloured parts, because \\(4\\) parts are plain and \\(4\\) parts are green.",
        "rootCause": "Not Yet Grouped (Grade 4) — Measured the \\(4\\) plain parts against the \\(4\\) green parts alone and kept the \\(2\\) red parts out of the comparison.",
        "remediation": "All \\(6\\) coloured parts count: \\(6\\) parts of colour against \\(4\\) plain parts."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r7-B",
        "description": "Chose The green parts are \\(\\frac{4}{6}\\) of the strip, because \\(4\\) of the \\(6\\) coloured parts are green.",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(4\\) green parts over the \\(6\\) coloured parts, using the coloured parts as the whole strip.",
        "remediation": "The strip is \\(10\\) equal parts, so the green parts are \\(\\frac{4}{10}\\) of it."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r7-D",
        "description": "Chose The strip is \\(\\frac{8}{10}\\) plain, because \\(8\\) parts were still plain after the red parts were coloured.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped after the red colouring, when \\(10\\) - \\(2 = 8\\) parts were still plain, and named that as the plain fraction.",
        "remediation": "Once the green parts have colour only \\(4\\) parts are plain: \\(\\frac{4}{10}\\) of the strip."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Equivalence",
    "question": "Ravi must put \\(\\frac{3}{5}\\) of the floor and \\(\\frac{7}{10}\\) of the floor in order from smaller to larger. Which equivalence does the job, and why?",
    "options": [
      {
        "text": "No equivalence is needed, because \\(5\\) is less than \\(10\\), so \\(\\frac{3}{5}\\) must be the larger fraction",
        "correct": false,
        "feedback": "Chose that no equivalence is needed. Compared the bottom numbers by themselves and took the smaller bottom number to mean the larger fraction, which only holds when the top numbers match. In tenths, \\(\\frac{3}{5}\\) is \\(\\frac{6}{10}\\), which is less than \\(\\frac{7}{10}\\).",
        "misconceptionId": "G4-COMPAREFRAC:r8-A"
      },
      {
        "text": "Change both fractions into twelfths, because twelfths are the smallest pieces in this chapter",
        "correct": false,
        "feedback": "Chose making both of these fractions twelfths. Reached for twelfths because their pieces are the smallest, without testing whether \\(5\\) and \\(10\\) divide into \\(12\\), and neither does. Tenths work, because \\(5 × 2 = 10\\).",
        "misconceptionId": "G4-EQUIV:r8-B"
      },
      {
        "text": "Change \\(\\frac{7}{10}\\) into \\(\\frac{7}{5}\\) by dividing its bottom number by \\(2\\), because \\(10 ÷ 2 = 5\\) makes both fractions count fifths, so \\(\\frac{7}{5}\\) is the larger",
        "correct": false,
        "feedback": "Chose changing \\(\\frac{7}{10}\\) into \\(\\frac{7}{5}\\). Divided the bottom number by \\(2\\) and left the \\(7\\) on top standing, which makes every piece bigger while just as many are counted, so \\(\\frac{7}{5}\\) is past one whole floor. Both numbers move together in an equivalence, and \\(\\frac{3}{5}\\) is \\(\\frac{6}{10}\\), which is less than \\(\\frac{7}{10}\\).",
        "misconceptionId": "G4-EQUIV:r8-C"
      },
      {
        "text": "Change \\(\\frac{3}{5}\\) into \\(\\frac{6}{10}\\), because \\(5 × 2 = 10\\) and \\(3 × 2 = 6\\), so both fractions then count tenths",
        "correct": true,
        "feedback": "Correct. \\(10 ÷ 5 = 2\\), so \\(3 × 2 = 6\\) over \\(5 × 2 = 10\\) gives \\(\\frac{6}{10}\\), and \\(6\\) tenths is less than \\(7\\) tenths."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing twelfths to order \\(\\frac{2}{3}\\) and \\(\\frac{7}{12}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPAREFRAC:r8-A",
        "description": "Chose No equivalence is needed, because \\(5\\) is less than \\(10\\), so \\(\\frac{3}{5}\\) must be the larger fraction",
        "rootCause": "Fractions Compared by One Number Only — Compared the bottom numbers by themselves and took the smaller bottom number to mean the larger fraction, which only holds when the top numbers match.",
        "remediation": "In tenths, \\(\\frac{3}{5}\\) is \\(\\frac{6}{10}\\), which is less than \\(\\frac{7}{10}\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:r8-B",
        "description": "Chose Change both fractions into twelfths, because twelfths are the smallest pieces in this chapter",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Reached for twelfths because their pieces are the smallest, without testing whether \\(5\\) and \\(10\\) divide into \\(12\\), and neither does.",
        "remediation": "Tenths work, because \\(5 × 2 = 10\\)."
      },
      {
        "misconceptionId": "G4-EQUIV:r8-C",
        "description": "Chose Change \\(\\frac{7}{10}\\) into \\(\\frac{7}{5}\\) by dividing its bottom number by \\(2\\), because \\(10 ÷ 2 = 5\\) makes both fractions count fifths, so \\(\\frac{7}{5}\\) is the larger",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided the bottom number by \\(2\\) and left the \\(7\\) on top standing, which makes every piece bigger while just as many are counted, so \\(\\frac{7}{5}\\) is past one whole floor.",
        "remediation": "Both numbers move together in an equivalence, and \\(\\frac{3}{5}\\) is \\(\\frac{6}{10}\\), which is less than \\(\\frac{7}{10}\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Fractions on a number line",
    "question": "A ribbon is laid along a table and marked at every whole metre from \\(0\\) m to \\(4\\) m. Between each pair of whole-metre marks there are \\(9\\) smaller marks, splitting the metre into equal steps. A bead is clipped on the mark \\(23\\) equal steps from \\(0\\) m. How far along the ribbon is the bead?",
    "options": [
      {
        "text": "\\(2\\frac{3}{10}\\)",
        "correct": true,
        "feedback": "Correct. \\(9\\) marks inside a metre make \\(10\\) equal steps, and \\(23 ÷ 10 = 2\\) remainder \\(3\\), so the bead is at \\(2\\frac{3}{10}\\) m."
      },
      {
        "text": "\\(3\\frac{2}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{2}{10}\\). Put the remainder \\(3\\) in front as the whole metres and the \\(2\\) whole metres behind as the fraction, after dividing \\(23\\) by \\(10\\) correctly. The bead lies \\(2\\) whole metres and \\(3\\) steps along.",
        "misconceptionId": "G4-MIXED:r9-B"
      },
      {
        "text": "\\(2\\frac{2}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{2}{10}\\). Treated the \\(0\\) m mark as a step of its own, dropping the bead back to \\(22\\) steps, and \\(22 ÷ 10 = 2\\) remainder \\(2\\). The bead stands a full \\(23\\) steps past \\(0\\) m.",
        "misconceptionId": "G4-FRACLINE:r9-C"
      },
      {
        "text": "\\(3\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{10}\\). Took the \\(3\\) m mark as the whole-number part because the bead lies past the \\(2\\) m mark. The whole metres the bead has fully passed are \\(2\\).",
        "misconceptionId": "G4-FRACLINE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a jug's level from a step mark and the marks inside each litre.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MIXED:r9-B",
        "description": "Chose \\(3\\frac{2}{10}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Put the remainder \\(3\\) in front as the whole metres and the \\(2\\) whole metres behind as the fraction, after dividing \\(23\\) by \\(10\\) correctly.",
        "remediation": "The bead lies \\(2\\) whole metres and \\(3\\) steps along."
      },
      {
        "misconceptionId": "G4-FRACLINE:r9-C",
        "description": "Chose \\(2\\frac{2}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Treated the \\(0\\) m mark as a step of its own, dropping the bead back to \\(22\\) steps, and \\(22 ÷ 10 = 2\\) remainder \\(2\\).",
        "remediation": "The bead stands a full \\(23\\) steps past \\(0\\) m."
      },
      {
        "misconceptionId": "G4-FRACLINE:r9-D",
        "description": "Chose \\(3\\frac{3}{10}\\)",
        "rootCause": "Number Line Steps Miscounted — Took the \\(3\\) m mark as the whole-number part because the bead lies past the \\(2\\) m mark.",
        "remediation": "The whole metres the bead has fully passed are \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Fractions of a quantity, and a fraction as a division",
    "question": "A crate of bananas is shared equally among \\(8\\) children. Each child ends up with \\(3\\) whole bananas, and the bananas left over are cut into eighths so that each child gets \\(\\frac{7}{8}\\) of a banana as well. How many bananas were in the crate?",
    "options": [
      {
        "text": "\\(25\\) bananas",
        "correct": false,
        "feedback": "Chose \\(25\\) bananas. Added one single banana to cover all the parts, \\(3 × 8 = 24\\) and then \\(24 + 1 = 25\\). The eighths use up \\(7\\) whole bananas between them, so \\(24 + 7 = 31\\).",
        "misconceptionId": "G4-OTHER:r10-A"
      },
      {
        "text": "\\(32\\) bananas",
        "correct": false,
        "feedback": "Chose \\(32\\) bananas. Counted each child's \\(\\frac{7}{8}\\) of a banana as a whole banana, \\(24 + 8 = 32\\). Eight helpings of \\(\\frac{7}{8}\\) make \\(7\\) bananas and not \\(8\\), so the crate held \\(31\\) bananas.",
        "misconceptionId": "G4-COUNT:r10-B"
      },
      {
        "text": "\\(31\\) bananas",
        "correct": true,
        "feedback": "Correct. The whole bananas are \\(3 × 8 = 24\\), and \\(\\frac{7}{8}\\) for each of the \\(8\\) children comes from \\(7\\) more bananas, so the crate held \\(24 + 7 = 31\\) bananas."
      },
      {
        "text": "\\(80\\) bananas",
        "correct": false,
        "feedback": "Chose \\(80\\) bananas. Gave each child \\(7\\) whole bananas in place of \\(\\frac{7}{8}\\) of one, \\(3 + 7 = 10\\) bananas each and \\(10 × 8 = 80\\). The eighths add only \\(7\\) bananas, so \\(24 + 7 = 31\\).",
        "misconceptionId": "G4-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many ladoos were shared among \\(6\\) children.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r10-A",
        "description": "Chose \\(25\\) bananas",
        "rootCause": "Not Yet Grouped (Grade 4) — Added one single banana to cover all the parts, \\(3 × 8 = 24\\) and then \\(24 + 1 = 25\\).",
        "remediation": "The eighths use up \\(7\\) whole bananas between them, so \\(24 + 7 = 31\\)."
      },
      {
        "misconceptionId": "G4-COUNT:r10-B",
        "description": "Chose \\(32\\) bananas",
        "rootCause": "Counting Off-By-One — Counted each child's \\(\\frac{7}{8}\\) of a banana as a whole banana, \\(24 + 8 = 32\\).",
        "remediation": "Eight helpings of \\(\\frac{7}{8}\\) make \\(7\\) bananas and not \\(8\\), so the crate held \\(31\\) bananas."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r10-D",
        "description": "Chose \\(80\\) bananas",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave each child \\(7\\) whole bananas in place of \\(\\frac{7}{8}\\) of one, \\(3 + 7 = 10\\) bananas each and \\(10 × 8 = 80\\).",
        "remediation": "The eighths add only \\(7\\) bananas, so \\(24 + 7 = 31\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, adding and subtracting with the same denominator",
    "question": "Bars of chocolate of one kind each have \\(10\\) equal squares. Zara eats \\(\\frac{8}{10}\\) of one bar and five squares of a second bar of the same kind. How much more than one whole bar has she eaten? Give your answer as a fraction of one bar.",
    "options": [
      {
        "text": "\\(\\frac{13}{10}\\) of a bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{10}\\) of a bar. Added the two amounts \\((8 + 5 = 13)\\) and stopped, giving all the chocolate she ate instead of the part past one whole bar: \\(\\frac{13}{10}\\) - \\(\\frac{10}{10} = \\frac{3}{10}\\) of a bar.",
        "misconceptionId": "G4-WRONGOP:r11-A"
      },
      {
        "text": "\\(\\frac{3}{10}\\) of a bar",
        "correct": true,
        "feedback": "Correct. Five squares are \\(\\frac{5}{10}\\) of a bar, so she ate \\(\\frac{8}{10} + \\frac{5}{10} = \\frac{13}{10}\\), and \\(\\frac{13}{10}\\) - \\(\\frac{10}{10} = \\frac{3}{10}\\) of a bar is past one whole bar."
      },
      {
        "text": "\\(\\frac{7}{10}\\) of a bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\) of a bar. Counted the squares still uneaten on the two bars ((\\(10\\) - \\(8\\)) + (\\(10\\) - \\(5\\)) = \\(7\\)) instead of the squares past one whole bar: \\(\\frac{13}{10}\\) - \\(\\frac{10}{10} = \\frac{3}{10}\\) of a bar.",
        "misconceptionId": "G4-WHOLECAP:r11-C"
      },
      {
        "text": "\\(\\frac{8}{5}\\) of a bar",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{5}\\) of a bar. Wrote the \\(8\\) squares of the first helping over the five squares of the second helping instead of over the \\(10\\) squares of one bar: \\(\\frac{13}{10}\\) - \\(\\frac{10}{10} = \\frac{3}{10}\\) of a bar.",
        "misconceptionId": "G4-FRACWHOLE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how much more than one whole plate of idlis two people ate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r11-A",
        "description": "Chose \\(\\frac{13}{10}\\) of a bar",
        "rootCause": "Wrong Operation Substituted — Added the two amounts \\((8 + 5 = 13)\\) and stopped, giving all the chocolate she ate instead of the part past one whole bar: \\(\\frac{13}{10}\\) - \\(\\frac{10}{10} = \\frac{3}{10}\\) of a bar.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WHOLECAP:r11-C",
        "description": "Chose \\(\\frac{7}{10}\\) of a bar",
        "rootCause": "Fraction Total Capped at One Whole — Counted the squares still uneaten on the two bars ((\\(10\\) - \\(8\\)) + (\\(10\\) - \\(5\\)) = \\(7\\)) instead of the squares past one whole bar: \\(\\frac{13}{10}\\) - \\(\\frac{10}{10} = \\frac{3}{10}\\) of a bar.",
        "remediation": "A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more."
      },
      {
        "misconceptionId": "G4-FRACWHOLE:r11-D",
        "description": "Chose \\(\\frac{8}{5}\\) of a bar",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(8\\) squares of the first helping over the five squares of the second helping instead of over the \\(10\\) squares of one bar: \\(\\frac{13}{10}\\) - \\(\\frac{10}{10} = \\frac{3}{10}\\) of a bar.",
        "remediation": "The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed numbers and proportion",
    "question": "In the school store \\(\\frac{1}{4}\\) of the water bottles are green, and there are \\(30\\) green bottles. Of the bottles which are not green, \\(\\frac{1}{5}\\) have a blue cap. How many water bottles have a blue cap?",
    "options": [
      {
        "text": "\\(150\\) bottles",
        "correct": false,
        "feedback": "Chose \\(150\\) bottles. Multiplied the \\(30\\) green bottles by \\(5\\) where the \\(90\\) bottles which are not green had to be divided by \\(5\\). Dividing gives \\(90 ÷ 5 = 18\\) bottles with a blue cap.",
        "misconceptionId": "G4-FRACQTY:r12-A"
      },
      {
        "text": "\\(24\\) bottles",
        "correct": false,
        "feedback": "Chose \\(24\\) bottles. Took one fifth of every bottle in the store where one fifth of the bottles which are not green was wanted. The green bottles come out first: \\(120 − 30 = 90\\), and \\(90 ÷ 5 = 18\\) bottles.",
        "misconceptionId": "G4-FRACQTY:r12-B"
      },
      {
        "text": "\\(120\\) bottles",
        "correct": false,
        "feedback": "Chose \\(120\\) bottles. Stopped at the number of bottles in the whole store and offered that total in place of the blue-capped ones. From \\(120\\) take the \\(30\\) green bottles, leaving \\(90\\), and \\(90 ÷ 5 = 18\\) bottles.",
        "misconceptionId": "G4-OTHER:r12-C"
      },
      {
        "text": "\\(18\\) bottles",
        "correct": true,
        "feedback": "Correct. \\(30\\) bottles is one quarter, so the store holds \\(30 × 4 = 120\\) bottles; \\(120 − 30 = 90\\) are not green, and \\(90 ÷ 5 = 18\\) have a blue cap."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding Amma's jars of mango pickle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FRACQTY:r12-A",
        "description": "Chose \\(150\\) bottles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the \\(30\\) green bottles by \\(5\\) where the \\(90\\) bottles which are not green had to be divided by \\(5\\).",
        "remediation": "Dividing gives \\(90 ÷ 5 = 18\\) bottles with a blue cap."
      },
      {
        "misconceptionId": "G4-FRACQTY:r12-B",
        "description": "Chose \\(24\\) bottles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took one fifth of every bottle in the store where one fifth of the bottles which are not green was wanted.",
        "remediation": "The green bottles come out first: \\(120 − 30 = 90\\), and \\(90 ÷ 5 = 18\\) bottles."
      },
      {
        "misconceptionId": "G4-OTHER:r12-C",
        "description": "Chose \\(120\\) bottles",
        "rootCause": "Not Yet Grouped (Grade 4) — Stopped at the number of bottles in the whole store and offered that total in place of the blue-capped ones.",
        "remediation": "From \\(120\\) take the \\(30\\) green bottles, leaving \\(90\\), and \\(90 ÷ 5 = 18\\) bottles."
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
  title: "Fractions — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Equal parts and naming a fraction, fractions on a number line, comparing, adding and subtracting with the same denominator, equivalence, fractions of a quantity, and mixed numbers and proportion — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working backwards from a part to the whole, using an equivalent fraction to compare two fractions, and testing whether a statement is true. Many questions join two ideas, so write your working before you choose. It is untimed. A fraction is written like 3/4. A mixed number is written like 1 3/4, meaning one whole and three quarters. An improper fraction like 7/4 is more than one whole. Some questions show a picture: look at the picture before you choose.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
