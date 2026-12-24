// Grade 6 misconception catalog: named misconceptions that the Grade 6 question bank's wrong
// options are tagged with (by convertG6Json.js). Matching works as in g9Misconceptions.js: the
// author's feedback is matched against `match` (first entry wins, error clause first, then the
// whole feedback). `family` is the consolidated family in
// Front/client/src/shared/misconceptionTaxonomy.js that `label` must map to;
// Server/test/g6Misconceptions.test.js checks it.
//
// Each chapter's own entries come first (after error location). After them come the Grade 4
// whole-number entries (which already include the general Grade 9 ones), renamed to G6 ids.
const G4 = require('./g4Misconceptions');

const g6 = (e) => ({ ...e, id: e.id.replace(/^G4-/, 'G6-') });

// Ch1 Large Numbers.
const CH1_ENTRIES = [
  { id: 'G6-SYSTEMS', label: 'Comma Grouping Mixed Up (Indian and International Systems)', family: 'place-value',
    fix: 'Indian commas: three digits at the right, then pairs (lakh, crore). International commas: threes (thousand, million). A lakh is 100 thousand, a million is 10 lakh, a crore is 10 million.',
    match: [/\blakhs?\b|\bcrores?\b|\bmillions?\b/i, /\bIndian\b|\binternational\b|\bcommas?\b|in pairs|in threes|three digits, then pairs/i] },
  { id: 'G6-POW10', label: 'Power-of-Ten Shift Miscounted (Zeros Added or Removed)', family: 'place-value',
    fix: 'Count the zeros of 10, 100, 1000 …: × moves every digit that many places left, ÷ that many places right; keep zeros inside the number.',
    match: [/\b(one|two|three|four|five|six) zeros?\b|zeros? (too many|off|gone|stay)|struck off|\bplaces? (to the )?(left|right)|moved each digit|moves? (two|three|four) places/i, /(multiplied|divided) (only )?(the )?\d[\d\\, ]* by \\\(1\d*/i] },
  { id: 'G6-PROPERTY', label: 'Property Rule Misapplied (Whole Numbers)', family: 'rule-misapplied',
    fix: 'Name the property by what the line does: swapping order (commutative), regrouping (associative), splitting a number (distributive), adding 0 or multiplying by 1 (identity).',
    match: [/commutative|associative|distributive|closure|identity|successor|predecessor|natural numbers|whole numbers|divid(e|ing) by \\\(0|no answer/i] }
];

// Ch2 Integers.
const CH2_ENTRIES = [
  { id: 'G6-SIGNRULE', label: 'Sign Rule for Products and Quotients Confused', family: 'negatives-signs',
    fix: 'Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0.',
    match: [/two negatives|negative (factors?|numbers? (make|multiply))|minus signs?|sign from|kept a minus|negatives (cancel|pair|outnumber)|odd number|even number|positive (product|quotient)|negative (product|quotient)|one negative/i] },
  { id: 'G6-SUBNEG', label: 'Subtracting a Negative Not Turned Into Adding', family: 'negatives-signs',
    fix: 'Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it.',
    match: [/subtract(ing|s|ed)? \\\(\(−|subtracting a negative|subtracted negative|where the stem subtracts|cancel(l)?(ing|ed|s)?|undo(ing|ne|es)?|taking away \\\(−/i] },
  { id: 'G6-ACROSS', label: 'Gap Across Negative and Positive Found Wrongly', family: 'negatives-signs',
    fix: 'When two values lie on opposite sides of zero, add their distances from zero to find the gap.',
    match: [/opposite sides|same side|one side of|distances add|as if both|above zero|below zero|passes? zero|past zero|dropp(ed|ing) the (minus|sign)|left (off )?the (minus|sign)|without its sign/i] },
  { id: 'G6-ORIGIN', label: 'Count Through the Origin Miscounted', family: 'counting-off-by-one',
    fix: 'Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other.',
    match: [/skipp?(ed|ing)? \\\(0|skipped (floor|zero)|as the first (step|of|mark|stop|count)|counted the \\\(0|one past|first step|steps? (instead of|and forgot)/i] }
];

// Ch3 Factors, Primes, Indices and Roots.
const CH3_ENTRIES = [
  { id: 'G6-HCFLCM', label: 'HCF and LCM Confused', family: 'factors-multiples',
    fix: 'The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers.',
    match: [/\bHCF\b|\bLCM\b|lowest common multiple|highest common factor|common multiples?|common factors?|coincide/i] },
  { id: 'G6-DIVRULE', label: 'Divisibility Test Chosen Wrongly', family: 'factors-multiples',
    fix: '2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor.',
    match: [/digit sum|added the digits|adds? the digits|alternat|last (two|three) digits|last digit|test for \\\(\d|tests for/i] },
  { id: 'G6-PRIME', label: 'Prime Number Misidentified (1, Odd Numbers)', family: 'factors-multiples',
    fix: 'A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite.',
    match: [/\bprimes?\b|composite/i] },
  { id: 'G6-INDEX', label: 'Power Worked as Base Times Index', family: 'powers-roots',
    fix: 'The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4.',
    match: [/\bindex\b|\bindices\b|\bbase\b|\bpowers?\b/i] },
  { id: 'G6-ROOT', label: 'Square and Cube Roots Confused', family: 'powers-roots',
    fix: 'A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third.',
    match: [/\broots?\b|\bsquares?\b|\bcubes?\b|times itself|rooting|squared|cubing/i] },
  { id: 'G6-OPORDER', label: 'Bracket Order Broken (Wrong Part Worked First)', family: 'order-brackets',
    fix: 'Brackets first, then powers, then × and ÷, then + and −.',
    match: [/comes first|before (multiplying|subtracting|squaring|adding)|bracket|order of operations|left to right|belonged to the/i] }
];

// Ch4 Fractions. The Grade 6 feedback says "top" and "bottom" for numerator and denominator.
const CH4_ENTRIES = [
  { id: 'G6-FRACBOTTOMS', label: 'Denominators Added Like Numerators', family: 'fractions',
    fix: 'Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator.',
    match: [/the bottoms\b|added the bottoms|subtracted the bottoms|multiplied the bottoms|bottoms? (stays?|are never)/i] },
  { id: 'G6-FRACNAME', label: 'Numerator and Denominator Mixed Up (Naming a Fraction)', family: 'fractions',
    fix: 'The bottom number counts all the equal parts of the whole; the top number counts the parts taken.',
    match: [/shaded parts|unshaded|parts taken|parts in the whole|number of (equal )?parts on top|bottom (number )?(must )?counts?|counts? (all|every) (the )?(equal )?parts?|swapped the two numbers|wrong way round, since|on the bottom/i] },
  { id: 'G6-FRACCMP', label: 'Fractions Compared by Tops or Bottoms Alone', family: 'fractions',
    fix: 'Same bottoms: compare the tops. Different bottoms: rewrite both over a common denominator first, then compare.',
    match: [/called the fractions equal|matched the bottoms|same bottoms?|same top|(bigger|smaller|larger) (top|bottom)|picked the fraction with|compared (only )?the (tops|bottoms|numerators)|ordered by the (tops|bottoms)|instead of comparing|largest first|smallest first|turned the sign|read the sign|wrote them from largest|cannot be compared|parts missing from a whole|outside the range|lies between|between \\\(\d|below the range|above the range/i] },
  { id: 'G6-FRACFLIP', label: 'Wrong Fraction Turned Over When Dividing (Reciprocal)', family: 'fractions',
    fix: 'To divide by a fraction, keep the first fraction and multiply by the reciprocal of the divisor: 3/4 ÷ 2/3 = 3/4 × 3/2.',
    match: [/upside down|turned over|flipp?(ed|ing)?\b|\bflip\b|reciprocal|divisor|dividing by \\\(\\frac/i] },
  { id: 'G6-FRACMIX', label: 'Mixed Number and Improper Fraction Converted Wrongly', family: 'fractions',
    fix: 'Mixed to improper: wholes × denominator + numerator, over the same denominator. Improper to mixed: the quotient is the wholes, the remainder goes over the denominator.',
    match: [/for the wholes|joined the (digits|\\\(\d)|mixes up the roles|whole number (to|by) the top|remainder|quotient|rounded the (quotient|wholes)|swapped the whole number|wholes up|whole (number )?in front|in front of|took out \\\(1\\\) whole|counting a whole twice|lost the extra whole|carried the extra whole|kept only the|first top|the extra whole|one whole|each whole/i] },
  { id: 'G6-FRACLOWEST', label: 'Fraction Not Fully Simplified (Lowest Form)', family: 'fractions',
    fix: 'Divide the top and the bottom by their highest common factor; check that the only number dividing both is 1.',
    match: [/stopped before (simplifying|reducing|writing)|did not reduce|not reduce|can still be|still (share|has the factor)|lowest form|cut down|divided only the (top|bottom)|only the (top|bottom)|tried only|common factor|shares? only|no number above|stopped; but|different numbers and stopped|close together|both are even|factors? \\\(1\\\) and|square numbers/i] },
  { id: 'G6-FRACMULT', label: 'Fraction Multiplying Rule Misapplied (Cancelling and Size)', family: 'fractions',
    fix: 'Multiply top by top and bottom by bottom, cancelling a top with a bottom first. Multiplying by a proper fraction makes a number smaller.',
    match: [/multipl(y|ying|ied)[^.]*(always|bigger|average)|as if it were multiplying|cancel|whole number into|into the bottom|into both|multiplied the denominator|leaves the value unchanged|not a product|is a product|smaller than both|larger than both|lots of/i] },
  { id: 'G6-FRACOPS', label: 'Wrong Operation on the Numerators', family: 'reversed-operation',
    fix: 'Read the sign before working: + joins the parts, − takes some away, × makes groups of, ÷ shares out.',
    match: [/sign says|the sign is|instead of (adding|subtracting|multiplying|dividing|doubling|halving)|(added|subtracted|multiplied) the (tops|two numbers)|step(ping|ped)? back|cannot make more|takes marbles away|makes a bigger pile|but like fractions add/i] },
  { id: 'G6-FRACPART', label: 'Fraction of an Amount Found Wrongly (One Share First)', family: 'fractions',
    fix: 'To find 3/5 of 30, divide by the bottom (30 ÷ 5 = 6) and multiply by the top (6 × 3 = 18). To find the whole from a part, find one share first.',
    match: [/by the (numerator|denominator)|one (fifth|eighth|tenth|third|share)|\bshares?\b|known part|the whole is|tenths? (are|is) \\\(|is \\\(\d+\\\) rupees/i] }
];

// Shared by Ch5 and Ch6: work-back, unit conversion and unfinished multi-step working.
const WORKING_ENTRIES = [
  { id: 'G6-COMPENSATE', label: 'Rounded Then Compensated Wrongly (Near Whole Numbers)', family: 'rounding-estimation',
    fix: 'Round to the near whole number, work it out, then correct once by the gap times how often it was used, in the opposite direction.',
    match: [/removes \\\(\d|too much|correction|route|shortcut|exact product|is \\\(0\.\d+\\\) less than|halv(e|ing) the other|doubl(e|ed|ing) (one|both|the second)|halved (only|both)|only one number|the factors|\\\(5\\\) is half|half of ten|moved by \\\(0/i] },
  { id: 'G6-WORKBACK', label: 'Inverse Operation Not Used When Working Back', family: 'reversed-operation',
    fix: 'To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing.',
    match: [/\bback\b|undo|undid|forward|again,|again\b|was removed|was lost|before (sharing|cutting|dividing|halving)|came off|comes off|reading the second step|both amounts|repeating the operation|does not undo|undoes|the (start|starting number)/i] },
  { id: 'G6-UNITCONV', label: 'Units Converted Wrongly (Rupees, Paise, Metres, Litres)', family: 'units-measures',
    fix: '1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating.',
    match: [/paise|centimetres|\bcm\b|\bml\b|millilitres|grams?\b|changed the label|ran the \\\(\d|in metres|in rupees|a (litre|kilogram|metre|rupee) is|mixing|minutes|as \\\(0\.15\\\) hour|half an hour/i] },
  { id: 'G6-MULTISTEP', label: 'Multi-Step Problem Stopped Early', family: 'missing-step',
    fix: 'List what each step finds, and check the last line answers the question: the change, the share, or the amount left.',
    match: [/and stopped|stopped (there|at|before)|never (divided|shared|multiplied|took|did)|skipped the|left out|forgot to|before multiplying|is the cost of|that is the (whole|cost|length)|multiplied nothing|gave back the|without (dividing|taking|sharing|rounding)|one sweet|one bag|one tin|one jug|one piece|one container|one share|one (wall|price)/i] },
  { id: 'G6-SCALESTEP', label: 'Number Line Steps Misread (Reading Error)', family: 'coordinates-graphs',
    fix: 'Work out what one step is worth (the gap ÷ the number of steps), then count the steps from the start, not the marks.',
    match: [/each step|steps? of|one step|equal steps|starting mark|\d+\\\) steps|counting the marks|seven steps|three steps/i] }
];

// Ch6 Percentages, Ratio and Proportion.
const CH6_ENTRIES = [
  { id: 'G6-RATIOORDER', label: 'Ratio Written in the Wrong Order', family: 'percent-ratio',
    fix: 'Write the terms in the order the question names them: cats to dogs puts the cats first.',
    match: [/wrote the \w+ first|comes? first|named first|is first|swapped|turned (the pair|the result|it) (round|upside down)|order the (stem|sentence)|sentence order|then turned/i] },
  { id: 'G6-RATIOPARTS', label: 'Ratio Parts Miscounted (Terms and Shares Mixed Up)', family: 'percent-ratio',
    fix: 'Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares.',
    match: [/\bterms?\b|\bparts?\b|\bshar(e|es|ed|ing)\b|split|as if two|as if the (shares|ropes)|treating the shares|equal amounts|counts?\b/i] },
  { id: 'G6-UNITARY', label: 'Unitary Method Not Used (Rate Scaled by Adding)', family: 'percent-ratio',
    fix: 'Find the amount for one (one kg, one litre, one hour) by dividing, then multiply by how many you need.',
    match: [/per (litre|kg|hour)|one (litre|kg|hour|jug)|\\\(1\\\) (litre|kg|hour)|as if the table|additive|extra (kg|people|hours|litres|jugs)|people|\bcups?\b|pages|\bkm\b|rates?\b|averaged|price per|the (distance|weight)s?\b/i] }
];

// Ch7 Algebraic Expressions and Equations: wording the Grade 9 entries do not cover.
// Grade 7 Ch5 and Ch6 reuse ALG_ENTRIES and SEQ_ENTRIES, renamed to G7 ids.
const ALG_ENTRIES = [
  { id: 'G6-NOTATION', label: 'Letter Term Misread (3n Read as 3 + n)', family: 'equations',
    fix: '3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting.',
    match: [/reading \S+ as|read(ing)? \S+ as \S+ [+×]|read \S+\^\{\d\} as|side by side|as if \S+ meant|treating twice|writing the \d+ as a power|means \d+ × \S+|is a product, \(|read \S+ as \S+ \+ \S+/i] },
  { id: 'G6-WORDEXPR', label: 'Words Turned Into the Wrong Expression (Wording)', family: 'equations',
    fix: '"5 less than 3v" starts from 3v: 3v − 5. "More" adds, "less" subtracts, "double" and "twice" multiply by 2, "a third of" divides by 3.',
    match: [/'less'|'double'|'more'|less than|spoken|named first|as if she|as if pencils|joining the|as a target|target to reach|wrote \d+ first|read the (plus|minus)|as a discount|where more means|three quarters|more than a whole|took older|as a number of|as if the rope|reading \S+ as|cut into/i] },
  { id: 'G6-LIKETERMS', label: 'Unlike Terms Combined (Letter and Number Merged)', family: 'equations',
    fix: 'Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k.',
    match: [/unlike terms|attached the letter|like terms?|belonged to the letter|as if all four|every number and every letter|a term such as|printed numbers|the whole term|another order|no number in front|dropped the letter|letter part|lone term|counts as \S+1/i] },
  { id: 'G6-PERIMEXPR', label: 'Perimeter Built From the Wrong Number of Sides', family: 'shape-geometry',
    fix: 'Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base.',
    match: [/way round|perimeter|both lengths|one width|a side out|other equal side|the base|four sides|all four sides|as a square\b|as in a rectangle|counting a side/i] },
  { id: 'G6-SQUAREBR', label: 'Square of a Product Confused (3x Squared and (3x) Squared)', family: 'powers-roots',
    fix: 'In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it.',
    match: [/(squared|cubed) the \d+ as well|(square|cube) belongs|squared only|squaring \d+ means|unsquared|by doubling it|instead of squaring|instead of cubing|doubled the \d+ instead|squared \S+ instead|cubed only|cubed the \d+|as if cubing|cubing the \d+|squared \d+k|squared \S+ correctly/i] },
  { id: 'G6-SOLVEORDER', label: 'Equation Undone in the Wrong Order (Inverse Operation)', family: 'reversed-operation',
    fix: 'Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in.',
    match: [/afterwards|halved only|before dividing|shared only the|so the \d+ (was|were) (divided|multiplied|split|doubled|quartered|halved)|undo it by|undone by|repeating the|copied the|unused|as if .* (were|was) a (product|sum)|treating \S+ as a (sum|product)|is a product|moved across|crosses|cancelled by/i] },
  { id: 'G6-SOLVEEND', label: 'Equation Solving Stopped Early (Last Step Skipped)', family: 'missing-step',
    fix: 'Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check.',
    match: [/stopped with|and stopped|stopped there|stopped before|stopped at|one more step|still needs|never divided|gave the boundary|before adding/i] },
  { id: 'G6-ALWAYSTRUE', label: 'Statement Judged True or False From Too Few Cases (Not Checked)', family: 'guess-no-check',
    fix: 'Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true.',
    match: [/look(s)? different|looks do not|how the expressions look|both of which worked|generalised|one match|tested only|by their first terms|skipped the check|accepted|trusted|as never equal/i] },
  { id: 'G6-SCOPE', label: 'Bracket Scope Misjudged (What the Bracket Covers)', family: 'order-brackets',
    fix: 'A number outside a bracket multiplies every term inside; something added after the bracket is not multiplied. Decide what belongs inside before writing it.',
    match: [/before sharing|split three ways|inside the bracket|then doubled the total|multiplied the sum|together with the sum|added the ticket|before taking a third|the \d+ was (divided|doubled|multiplied) (too|as well)|took the \d+ off every|off every/i] }
];
// Ch8 Sequences, Functions and Graphs.
const SEQ_ENTRIES = [
  { id: 'G6-SEQSTEP', label: 'Sequence Step Found From the Wrong Gap (Sequence Rule)', family: 'patterns-sequences',
    fix: 'The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time.',
    match: [/gap between (every second|alternate)|two places apart|as if they were neighbours|first gap|last gap|second gap|whole (drop|rise)|as one step|number of terms shown|size of the first term|gaps? (are not equal|keep growing)|less each time|bigger amount each time|although the terms|built a first term|as an adding rule|as the rule|as adding/i] },
  { id: 'G6-NTHRULE', label: 'Nth Rule Built Wrongly (Starting Value Missed)', family: 'patterns-sequences',
    fix: 'The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms.',
    match: [/as the whole rule|with no constant|as the constant|as a constant|adding the difference|added the difference|positive coefficient|accepted \d+ − \d+ = \d+ as|took the first term|used the first term|took the second pair|as the multiplier|swapped the coefficient/i] },
  { id: 'G6-POSITION', label: 'Position and Value Mixed Up (Nth Rule)', family: 'patterns-sequences',
    fix: 'The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting.',
    match: [/as the position|as the (row|pattern number|term)\b|gave \d+ as|skipping the divide|read \d+ as the|the number \d+ as|one (figure|term|step) (too far|short)|went on to|stopped at the (\d+th|last|5th)|first term above|added one step to|read the step|skipped the reading|rounded down|after the list/i] },
  { id: 'G6-COORDORDER', label: 'Coordinates Written in the Wrong Order (x and y)', family: 'coordinates-graphs',
    fix: 'A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right.',
    match: [/wrote the y|y value first|y before x|vertical (position|one) first|first number as the vertical|swapped the coordinates|clockwise|lower left|lower right|horizontal position|the (first|second) coordinate|coordinate with x|end point|as the move|changed places/i] },
  { id: 'G6-GRAPHSTORY', label: 'Graph Story Misread (Flat, Rising and Falling Sections)', family: 'coordinates-graphs',
    fix: 'Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one.',
    match: [/flat section|flat height|as a fall|as a (gentler )?rise|wrong order|order backwards|as empty|last row|first rate|last rate|rate (changed|drops)|started again|the rate is not|in proportion|as if the fee|starting amount|total of both|pools together|meeting point|where a line starts|top end/i] },
  { id: 'G6-MACHINE', label: 'Function Machine Undone in the Wrong Order (Inverse Operation)', family: 'reversed-operation',
    fix: 'Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply).',
    match: [/machine|in reverse|own order|first and then multiplied|before multiplying|took \d+ off the \d+ first|off separately|first: \d+ \+ \d+ = \d+ and/i] },
  { id: 'G6-AXISLINE', label: 'Vertical and Horizontal Lines Confused (Axis Lines)', family: 'coordinates-graphs',
    fix: 'x = a is a vertical line (parallel to the y axis) through (a, 0); y = b is a horizontal line (parallel to the x axis) through (0, b).',
    match: [/vertical line|horizontal line|flat line|line to be flat|has no \S+ term|parallel to the (x|y) axis/i] }
];
// Ch7 only: Grade 6 wording that ALG_ENTRIES (shared with Grade 7) does not match.
const ALG6_ENTRIES = [
  { id: 'G6-LINEJUDGE', label: 'Correct Line Judged Wrong (Worked Solution Checked)', family: 'guess-no-check',
    fix: 'Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong.',
    match: [/blamed|rejected|doubted|judged the|is sound|follows (correctly )?from|starting point|lines? earlier|line \\\(\d\\\) (is|holds)/i] },
  { id: 'G6-MULTALL', label: 'Added Term Multiplied Too (Coefficient Only Multiplies Its Letter)', family: 'equations',
    fix: 'In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant.',
    match: [/multiplied all three|first and then multiplied|subtracted inside first|added inside first|multiplied (all|the) .* together|is added, not multiplied|added the (coefficient|multiplier)|instead of multiplying/i] },
  { id: 'G6-CONSTDROP', label: 'Constant Term Left Out of the Answer', family: 'equations',
    fix: 'A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3.',
    match: [/left the .* out|left out|dropped the \\\(\d|constant belongs|term with no letter|both constants|out of the answer|left .* alone|never took the|and then stopped/i] },
  { id: 'G6-DIVLINE', label: 'Division Expression Written the Wrong Way Up', family: 'equations',
    fix: 'n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies.',
    match: [/divided|numeral on top|above the line|upside down|\bshar(e|es|ing)\b/i] },
  { id: 'G6-TESTVALUE', label: 'Expressions Called Equal Without Testing a Value', family: 'equations',
    fix: 'Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal.',
    match: [/claimed|\bagree\b|testing (it )?gives|as the root|value of the whole side|never put|the letter takes|letter as the word|as the word/i] }
];

// Ch9 Lines and Angles. The specific entries come first; G6-ANGLESUM catches the rest of the
// angle-total wording.
const ANGLE_ENTRIES = [
  { id: 'G6-CONSTRUCT', label: 'Construction Step Misused (Compass Arcs on an Angle)', family: 'shape-geometry',
    fix: 'The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector.',
    match: [/compass|\barcs?\b|setting|protractor|\blegs?\b|construction|set square|ruler|by eye|crossing point|equal sides|three equal/i] },
  { id: 'G6-RAYLINE', label: 'Ray, Line and Segment Confused (End Points of a Shape)', family: 'shape-geometry',
    fix: 'A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends.',
    match: [/\bray\b|\ba line\b.*(forever|both ways)|a point has|end points?|stops at|closed curve|curve with|segments?/i] },
  { id: 'G6-ANGLENAME', label: 'Angle Named With the Wrong Vertex (Middle Letter)', family: 'shape-geometry',
    fix: 'In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle.',
    match: [/vertex|middle letter|first letter|last letter|end letter|letters|\barms?\b|alphabetical|reversed|new angle/i] },
  { id: 'G6-PARPERP', label: 'Parallel and Perpendicular Lines Confused', family: 'shape-geometry',
    fix: 'Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross.',
    match: [/\bparallel\b|perpendicular lines|never meet|crossing at right|square mark|every corner/i] },
  { id: 'G6-RIGHTASSUME', label: 'Right Angle Taken Where None Is Given (Angle Total)', family: 'shape-geometry',
    fix: 'Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one.',
    match: [/right angle|\\\(90\\\)° (as|−)|upright|nothing says|need not be perpendicular|as a right/i] },
  { id: 'G6-BISECT', label: 'Bisected Angle Halved or Doubled Wrongly (Angle Bisector)', family: 'shape-geometry',
    fix: 'A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for.',
    match: [/bisect|\bhalf\b|halv|halves|doubl|\bfold|crease|thirds|equal parts|equal halves|parts/i] },
  { id: 'G6-TURNS', label: 'Turn Given the Wrong Number of Degrees (Angle of a Turn)', family: 'shape-geometry',
    fix: 'A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise.',
    match: [/quarter|half turn|full turn|complete turn|\bturn(ed|s)?\b|clockwise|\bhand\b|minutes?|hours?/i] },
  { id: 'G6-ANGLETYPE', label: 'Angle Type Misjudged (Acute, Obtuse, Reflex)', family: 'shape-geometry',
    fix: 'Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°.',
    match: [/acute|obtuse|reflex|straight angle|complete angle|nearest|picked the angle|reading|scale/i] },
  { id: 'G6-OPPOSITE', label: 'Opposite and Neighbouring Angles Confused (Crossing Lines)', family: 'shape-geometry',
    fix: 'Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°.',
    match: [/opposite|neighbour|share(s|d)? (an|the) arm|side by side|crossing|\bcross(es)?\b|as equal|equal to it|the given angle|copied|repeated/i] }
];
const ANGLESUM = { id: 'G6-ANGLESUM', label: 'Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral)', family: 'shape-geometry',
  fix: 'Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total.',
  match: [/straight line|line's|\\\(360\\\)°|\\\(180\\\)°|around|round a point|triangle|quadrilateral|four angles|three angles|full turn/i] };

// Ch10 Shapes, Symmetry and Transformations.
const SHAPE_ENTRIES = [
  { id: 'G6-ENLARGE', label: 'Enlargement Done Wrongly (Every Length Multiplied, Angles Kept)', family: 'shape-geometry',
    fix: 'An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent.',
    match: [/enlarg|scale factor|times as (long|big)|added the (scale )?factor|added \\\(\d\\\) to (each|every)|multipl(y|ied|ies) (each|every|the angle)|kept (the|every) (length|side)/i] },
  { id: 'G6-MAPSCALE', label: 'Map or Plan Scale Used the Wrong Way (Scale Ratio)', family: 'percent-ratio',
    fix: 'On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end.',
    match: [/\bscale\b|\bmap\b|\bplan\b|\bmodel\b|represents|\bkm\b|zeros|centimetres|kilometres|\bm\b as|as \\\(\d+\\\) cm/i] },
  { id: 'G6-CONGRUENT', label: 'Congruent and Similar Shapes Confused (Same Size or Only Same Shape)', family: 'shape-geometry',
    fix: 'Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written.',
    match: [/congruent|similar|same (shape|size)|order (as )?written|in the order|first letter|another (angle|side) of|matched|matching|pieces|cut/i] },
  { id: 'G6-ORDERROT', label: 'Order of Rotational Symmetry Miscounted (Fits in a Full Turn)', family: 'shape-geometry',
    fix: 'The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1.',
    match: [/\border\b|fits? (onto )?itself|smallest (fitting )?turn|in a full turn/i] },
  { id: 'G6-LINESYM', label: 'Lines of Symmetry Miscounted (Folds That Match)', family: 'shape-geometry',
    fix: 'A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none.',
    match: [/\bfold|mirror line|lines? of symmetry|upright|halves|curl|curve of the/i] },
  { id: 'G6-REFLECT', label: 'Reflection Rule Misapplied (Mirror Axis and Image Distance)', family: 'shape-geometry',
    fix: 'In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it.',
    match: [/reflect|mirror|the image|as far (again|beyond|below|above)|onto the mirror|on the mirror|x-axis|y-axis/i] },
  { id: 'G6-ROTATE', label: 'Rotation Turned the Wrong Way or About the Wrong Centre', family: 'shape-geometry',
    fix: 'Clockwise follows a clock\'s hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex.',
    match: [/rotat|\bturn(ed|s)?\b|clockwise|about the origin|about [A-Z]\b|half turn|quarter turn/i] },
  { id: 'G6-TRANSLATE', label: 'Translation Moved the Wrong Coordinate or Way', family: 'shape-geometry',
    fix: 'Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way.',
    match: [/translat|squares? (right|left|up|down)|\bmoved?\b|the move|undo|undid|forwards|went \\\(\d|the across|across part|up part/i] },
  { id: 'G6-GRIDDIST', label: 'Distance Across an Axis Found by Subtracting (Coordinate Distance)', family: 'coordinates-graphs',
    fix: 'When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines.',
    match: [/same side|opposite sides|above it|below it|\bgaps?\b|grid (lines|points)|the sizes|across zero|stopped there|\bdistance/i] },
  { id: 'G6-CIRCLE', label: 'Circle Parts Confused (Radius, Diameter, Chord)', family: 'shape-geometry',
    fix: 'A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point.',
    match: [/radius|radii|diameter|chord|tangent|circle|centre|width of the/i] },
  { id: 'G6-POLYNAME', label: 'Polygon Named by the Wrong Number of Sides', family: 'shape-geometry',
    fix: 'Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles.',
    match: [/hepta|hexa|octa|penta|nona|deca|polygon|regular|straight sides|curved side|sides? (short|too many)|vertices|corners?\b/i] },
  { id: 'G6-QUADNAME', label: 'Quadrilateral Named From the Wrong Property (Parallel and Equal Sides)', family: 'shape-geometry',
    fix: 'Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other.',
    match: [/rhombus|rectangle|trapezium|\bkite\b|parallelogram|quadrilateral|diamond|parallel sides|right angles/i] }
];

// Ch11 Perimeter, Area and Volume.
const MEAS_ENTRIES = [
  { id: 'G6-HALFSQ', label: 'Half Cells Counted Wrongly (Area by Counting)', family: 'shape-geometry',
    fix: 'Two half squares make one whole square: halve only the count of half squares, then add the whole squares, then use the area of one square.',
    match: [/half squares?|half-filled|half square|whole squares|whole ones|whole squares as well|the halves/i] },
  { id: 'G6-SLANT', label: 'Slant Side Used as the Height (Triangle Area)', family: 'shape-geometry',
    fix: 'The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2.',
    match: [/slant|perpendicular height|meets the base at a right angle|stands on it|as the height|triangle's height|the full \d+ m as/i] },
  { id: 'G6-TRIHALF', label: 'Triangle Area Not Halved, or Halved Twice', family: 'shape-geometry',
    fix: 'A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once.',
    match: [/the half|halv(e|ed|ing)|unhalved|half of (it|that|the|)|without halving|twice the area|doubled .*(product|rectangle)|halved twice|second halving|as if the triangle|is half of|triangle is half|half of one|whole rectangle|four triangles|two equal triangles/i] },
  { id: 'G6-AREAPERIM', label: 'Area and Perimeter Confused', family: 'shape-geometry',
    fix: 'Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m².',
    match: [/perimeter|round the edge|round the outside|went round|length round|distance round|border|fence round|edge of the (floor|card|tray)|wire frame|length of the twelve|twelve edges|edges?, |a length, not|which is a length|which measures no area|measures the edges|added the two sides|added the number of squares|as if that were the area|as the area|written as a length|as one side|two sides together|same fence always|three sides|fourth side/i] },
  { id: 'G6-AREAUNIT', label: 'Area Unit Converted With a Length Conversion (cm², m², ha)', family: 'units-measures',
    fix: '1 cm² = 100 mm², 1 m² = 10 000 cm², 1 ha = 10 000 m²: an area has two lengths, so the length change is applied twice.',
    match: [/hectares?|\bha\b|single length|one length|for a length|length factor|from (cm|m|mm) to (mm|cm|m)|as 1\\,000|1\\,000 (cm|m)|factors?, \d+ \+ \d+|two length|wrote (cm|mm|m|ha)|only the unit|the number \d+|kept the number|decimal point|cm² with|mm² beside|as plain numbers|mixing cm|without changing them|one unit|picked (the|a) unit|smallest unit|unit for|suits a|after the point|1\\,000 for each/i] },
  { id: 'G6-VOLSA', label: 'Volume and Surface Area Confused', family: 'shape-geometry',
    fix: 'Volume counts the cubes inside (length × width × height, in cm³). Surface area adds the areas of the faces (in cm²).',
    match: [/surface area|the space inside|the inside|the volume|'s volume|water it holds|which is the volume|\(cm³|space inside|as the volume|instead of the area of the faces|area of the six faces|six faces, /i] },
  { id: 'G6-SOLIDPARTS', label: 'Faces, Edges and Vertices Confused (3D Shapes)', family: 'shape-geometry',
    fix: 'A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices.',
    match: [/instead of the (corners|edges|faces|vertices)|vertices|vertex|\bcorners?\b|cylinder|\bcone\b|pyramid|prism|sphere|tetrahedron|curved|cubes apart|upright edges|sloping edges|edges (seen|round|and faces)|\bedges\b(?! of)|the faces instead|a box's count/i] },
  { id: 'G6-VIEWNET', label: 'View or Net Misread (3D Shapes)', family: 'shape-geometry',
    fix: 'A top view looks straight down and shows only what faces up; a front view shows length and height. A cube\'s net has exactly 6 squares that fold onto 6 different faces.',
    match: [/view|from above|from the front|from the end|\bnet\b|fold|squares? (of side|in a row)|rolled up/i] },
  { id: 'G6-COMPOUND', label: 'Compound Shape Part Added or Taken Away Wrongly (Area)', family: 'shape-geometry',
    fix: 'Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part\'s area before adding or subtracting.',
    match: [/cut (away|out)|cut off|took (the|it) away|took away|taken away|adds to|takes? grass|sits on|is cut|is removed|corner|notch|filled in|whole shape|as one triangle|added the (triangle|cut|bed|corner)|on instead of|triangles? away|stand outside|on the \d+ cm side|smallest face|added the cubes|did not take away|four lengths and four widths/i] },
  { id: 'G6-FACECOUNT', label: 'Faces of a Cuboid Miscounted (Surface Area)', family: 'shape-geometry',
    fix: 'A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing.',
    match: [/(two|three|four|five|\d) faces|one (face )?of each pair|each pair|two larger faces|top and (the )?bottom|\blid\b|the ends|square ends|four (side|long)|walls?|hidden|glued|pressed together|joined faces|touch|six faces|one face|side faces|cm² pair|all six|\d of the faces/i] },
  { id: 'G6-VOLLAYER', label: 'Volume Found From Too Few Dimensions (Layers)', family: 'shape-geometry',
    fix: 'Volume = the base area × the height: one layer of cubes, then as many layers as the height.',
    match: [/layers?|only two (edges|sides)|multiplied only|the height|the depth|the length|thickness|third|3 × side|one row|rows? of|end face|end's|edges of one solid/i] }
];

// Ch12 Statistics and Probability.
const DATA_ENTRIES = [
  { id: 'G6-DATATYPE', label: 'Data Type Misclassified (Categorical, Discrete, Continuous)', family: 'rule-misapplied',
    fix: 'Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length).',
    match: [/categorical|discrete|continuous|names a|is a label|label|measured|counted in whole|steps,/i] },
  { id: 'G6-SAMPLE', label: 'Biased or Too-Small Sample Trusted', family: 'guess-no-check',
    fix: 'A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way.',
    match: [/sample|too few|bus stop|one class|one basket|biggest mangoes|from every|swing|unusual|leans/i] },
  { id: 'G6-REPCHOICE', label: 'Wrong Chart Chosen for the Data (Representation)', family: 'coordinates-graphs',
    fix: 'Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph.',
    match: [/picked a (chart|graph|diagram)|scatter|venn diagram\.|dual bar chart\. Picked|for sorting/i] },
  { id: 'G6-TALLY', label: 'Tally Bundle Miscounted (Groups of Five)', family: 'counting-off-by-one',
    fix: 'Each 卌 is five marks, four upright and one across. Count the bundles in fives, then add the single marks.',
    match: [/卌|bundles?|strokes?|tally/i] },
  { id: 'G6-PICTKEY', label: 'Pictogram Key Not Used, or Half Symbol Misread', family: 'coordinates-graphs',
    fix: 'Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key.',
    match: [/\bkey\b|symbols?|half (a )?square stands|half symbol/i] },
  { id: 'G6-PIEANGLE', label: 'Pie Chart Sector Read as a Count (Degrees per Item)', family: 'coordinates-graphs',
    fix: 'The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector\'s angle by that to get its count.',
    match: [/degrees?|360|°|sectors?|angles?|pie chart|100 among|over 100|in percentages/i] },
  { id: 'G6-BARREAD', label: 'Bar Height Misread (What One Grid Step Is Worth)', family: 'coordinates-graphs',
    fix: 'Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square.',
    match: [/\bbar\b|grid lines?|squares? (tall|long|up)|one square|the scale|axis|line numbered|\d+ squares|half square|rounded .* up/i] },
  { id: 'G6-MEDIANORDER', label: 'Median Taken Without Ordering the Data', family: 'coordinates-graphs',
    fix: 'Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair.',
    match: [/without (putting|ordering)|as (it is )?written|in the middle of the (list|table)|middle (number|day|mark|pair)|middle pair|middle of the list|position of the middle|middle one|halving|half-way between|halfway between|ordered/i] },
  { id: 'G6-AVGTYPE', label: 'Mean, Median, Mode and Range Confused', family: 'coordinates-graphs',
    fix: 'Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names.',
    match: [/\bmean\b|median|\bmode\b|\brange\b|most common|the spread|largest score|biggest value/i] },
  { id: 'G6-MEANCOUNT', label: 'Mean Shared by the Wrong Count', family: 'coordinates-graphs',
    fix: 'The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count.',
    match: [/divided (the total )?by|shared|dry day|gaps between|count(s|ed)? of|the count|multiplied the mean/i] },
  { id: 'G6-LINEREAD', label: 'Line Graph Point or Change Misread', family: 'coordinates-graphs',
    fix: 'Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings.',
    match: [/line graph|the point|readings?|\bhour\b|\bweek\b|\bday\b|rise|fall|grew|dropped|highest point|steepest|the line|the entry|the next entry/i] },
  { id: 'G6-TWOWAY', label: 'Two-Way Table Read Along the Wrong Line', family: 'coordinates-graphs',
    fix: 'A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet.',
    match: [/\brow\b|column|cells?|wrong row|down the|along the/i] },
  { id: 'G6-CLASSES', label: 'Grouped Class Boundary Misread', family: 'misreads-question',
    fix: 'The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only.',
    match: [/class |classes|modal class|\d+-\d+/i] },
  { id: 'G6-EXPPROB', label: 'Small Experiment Trusted Over a Larger One (Experimental Probability)', family: 'rule-misapplied',
    fix: 'The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability.',
    match: [/trusted|small(er)? sample|rolls|spins|drops|throws|trials|experiment|fair (dice|coin|spinner)|certain|settle it/i] },
  { id: 'G6-PROBTOTAL', label: 'Probability Not Put Over All the Outcomes', family: 'rule-misapplied',
    fix: 'Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest.',
    match: [/over the \d+ (that|beads|cards|other|pupils|not)|are not|that are not|with the rest|instead of over all|over all|the total|missed a colour|not over|the other (rolls|throws)|over the/i] },
  { id: 'G6-EQUALLIKELY', label: 'Outcomes Given the Same Chance Without Checking (Probability)', family: 'guess-no-check',
    fix: 'Colours or numbers are equally likely only if they cover the same number of equal sections. Count the sections or items for each.',
    match: [/equally likely|even chance|same chance|each colour|three colours|two results|one of three|gave each|two sides/i] },
  { id: 'G6-PROBEVENT', label: 'Event and Its Opposite Mixed Up (Probability)', family: 'rule-misapplied',
    fix: 'Read whether the question asks for the event or for "not" the event. P(not A) = 1 − P(A).',
    match: [/probability of (not|red|blue|green|grey|getting|chess|mango|landing|a)|answered for|not green|not grey|not a|instead of not|counted the|answers "not|which is the (chance|probability)/i] },
  { id: 'G6-LIKELIHOOD', label: 'Likelihood Judged Without Checking the Numbers', family: 'guess-no-check',
    fix: 'Impossible: cannot happen. Unlikely: fewer than half. Even chance: exactly half. Likely: more than half. Certain: must happen.',
    match: [/likely|impossible|certain|even chance/i] }
];

// Ch13 Counting and Logic, and the Venn and overlap wording Ch12 shares.
const COUNT_ENTRIES = [
  { id: 'G6-CONDITION', label: 'Constraint Overlooked (Restricted Choices)', family: 'guess-no-check',
    fix: 'Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones.',
    match: [/condition (was )?ignored|ignored (the|that|clue)|letting any of|let any of|never used the rule|no clue used|with no clue|was ignored|without the (rule|condition)|letting the (monitor|first digit)|as if nobody|giving team A|first digit cannot/i] },
  { id: 'G6-ORDERMATTERS', label: 'Pairs Counted in Both Orders (or Order Lost When It Matters)', family: 'counting-off-by-one',
    fix: 'Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both.',
    match: [/both orders|in (one|either|another|a different) order|same pair|same committee|counted twice|as two pairs|order (matters|does not)|wrote every pair|both friends|swap places|in order|order is|names in order/i] },
  { id: 'G6-REPEATRULE', label: 'Repetition Rule Misapplied (Choices Used Twice)', family: 'rule-misapplied',
    fix: 'If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices.',
    match: [/repeat|same digit|same letter|used again|let (a|the) (digit|letter|second)|allowed|must be different|are different|one fewer|already used|is already|cannot stand again|stand again|same colour/i] },
  { id: 'G6-PRODRULE', label: 'Choices Added Instead of Multiplied (Rule of Product)', family: 'rule-misapplied',
    fix: 'When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices.',
    match: [/added the (choices|counts|three counts|stage|five group|\d)|instead of multiplying|multiply\b|they multiply|stages? (multiply|of a case)|each choice opens|goes with every|combine by multiplying|never .* together|multiplied all five group|added all the curries|then multiplied, /i] },
  { id: 'G6-CASEWORK', label: 'Case Analysis Error (Cases Missed, Multiplied or Overlapping)', family: 'rule-misapplied',
    fix: 'Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap.',
    match: [/case|was missed|treating the two|stages that happen together|never both|one size only|one kind|kinds? (are|is)|separately|its own|stopped before Aihole|gave each of the/i] },
  { id: 'G6-COMPLEMENT', label: 'Complement Count Given Instead of the Answer (All Minus None)', family: 'counting-off-by-one',
    fix: '"At least one" = all − none. Count the ones to leave out, then take them from the total; do not give the left-out count as the answer.',
    match: [/complement|part to leave out|leave out|forbids|all minus none|as exactly one|exactly one|no vada|none|without (taking|subtracting)|not take|gave them as the answer|from all|the ones to|gave the number of cyclists|sport activities/i] },
  { id: 'G6-BOUNDS', label: 'Overlap Bound Misjudged (Least and Greatest)', family: 'guess-no-check',
    fix: 'Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it.',
    match: [/least possible|greatest possible|gives the greatest|least overlap|greatest overlap|smaller group|middle (of the range|overlap)|largest (quiz|doubles|single)|smallest (quiz|doubles)|whole quiz group|as the (greatest|least)|set the overlap|can avoid each other|the least that|the greatest the overlap|not the least|not the greatest/i] },
  { id: 'G6-OVERLAP', label: 'Overlap Counted Twice or Taken Off Twice (Two Sets)', family: 'counting-off-by-one',
    fix: 'Adding two set totals counts the overlap twice: take it off once for "at least one", twice for "exactly one". Neither = total − at least one.',
    match: [/both|neither|overlap|off twice|counts? the .* twice|counted twice|at least one|exactly one|in a (club|game|group)|outside|regions?|circles?|only (art|chess|music|drawing|badminton|tea|band|choir)/i] },
  { id: 'G6-MUSTMAY', label: 'Possible Case Taken as Certain, Without Checking (Must Be True)', family: 'guess-no-check',
    fix: 'A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true.',
    match: [/may be true|must be true|says nothing|added (the|an) (extra )?assumption|one bag only|treated that as always|could be|may or may not|need not|fits the (facts|clues)/i] },
  { id: 'G6-ATLEAST', label: 'Boundary Direction Flipped (At Least, At Most, Exactly)', family: 'reversed-operation',
    fix: 'At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other.',
    match: [/at least|at most|exactly |direction/i] },
  { id: 'G6-CLUEREV', label: 'Clue Reversed or Left Out (Deduction)', family: 'reversed-operation',
    fix: 'Use every clue, and read each comparison the right way round: "A before B" puts A first. Check the final answer against each clue.',
    match: [/turned clue|clue \d|clues?|read "|before" as|as "after|backwards|upside down|reversed/i] },
  { id: 'G6-PATHS', label: 'Routes or Paths Miscounted (Grid and Network)', family: 'counting-off-by-one',
    fix: 'List paths systematically: count every path, subtract those through a blocked point, and add back any path removed twice. For shortest routes, total every route.',
    match: [/paths?|routes?|legs?|links?|blocked|shortest|fewest/i] }
];

// Ch14 Number Puzzles.
const PUZZLE_ENTRIES = [
  { id: 'G6-CYCLE', label: 'Units-Digit Cycle Position Misread (Remainder of the Exponent)', family: 'place-value',
    fix: 'List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last.',
    match: [/cycle|exponent|from 0|odd and (the )?even|as if (it|the cycle) had|whole cycles|last digit of the exponent|counted (each|the) cycle|\d+\^|power/i] },
  { id: 'G6-UNITSDIGIT', label: 'Units Digit Found From the Wrong Digits', family: 'place-value',
    fix: 'Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result.',
    match: [/units digits?|tens digit|last digit|read the \d \(the tens|the tens of|ends in/i] },
  { id: 'G6-DEFOP', label: 'Defined Rule Substituted Wrongly (a and b Order)', family: 'equations',
    fix: 'Put the first number in place of a and the second in place of b, then follow the rule exactly, step by step.',
    match: [/in place of|swapped a|read a × a|the rule|\bb\b, so|left out the last part|stopped, leaving|added before multiplying|bracket|left input|in both places|replacements/i] },
  { id: 'G6-EUCLID', label: 'Repeated Division Stopped Early or Quotient Taken (HCF)', family: 'missing-step',
    fix: 'Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF.',
    match: [/quotient|one step early|first remainder|last nonzero|stopped after the first division|common factor|the greatest|smaller total|shorter rope|subtracted the lengths|took the difference as the piece/i] },
  { id: 'G6-DIVCOUNT', label: 'Divisor Count Built Wrongly (Add One to Each Exponent)', family: 'factors-multiples',
    fix: 'For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself.',
    match: [/divisors?|exponents?|pairs with itself|left out 1|divides itself|\d+ itself|the number itself|each pair holds|counted the pairs/i] },
  { id: 'G6-FENCEPOST', label: 'Fence-Post Miscount (Steps and Items)', family: 'counting-off-by-one',
    fix: 'There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends.',
    match: [/gaps|steps|one more|\+ 1|added 1 at each end|first term|first one|counts the (steps|gaps)|fence|both ends/i] },
  { id: 'G6-PAIRSUM', label: 'Pairing Sum Built Wrongly (Number of Pairs or Pair Total)', family: 'counting-off-by-one',
    fix: 'Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total.',
    match: [/pairs?\b|first and (the )?last|middle (number|value)|halve it|forgot to halve|twice too big|left out the last (number|card)|added only the numbers|added \d+ \+ \d+ \+|as if every (book|stair|row)|the whole numbers from|stopped after one pair|count of numbers by the last|left the highest|as if the numbers ran/i] },
  { id: 'G6-CRYPTO', label: 'Letter Puzzle Condition Broken (Different Letters, No Leading 0)', family: 'guess-no-check',
    fix: 'In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition.',
    match: [/different letters|leading zero|starts? with 0|same digit|letters? (fail|repeat)|the digit of [A-Z]\b|so different letters|repeats? (a )?digit|repeat a digit|C = B|C the same|D and B are both|A and C are both|has to work/i] },
  { id: 'G6-PALIN', label: 'Palindrome Not Checked From Both Ends', family: 'guess-no-check',
    fix: 'A palindrome reads the same from the right as from the left: match the first and last digits, then the next pair inwards.',
    match: [/palindrome|from the right|reads? the same|mirror|reversed, /i] },
  { id: 'G6-REVERSAL', label: 'Number and Its Reversal Mixed Up', family: 'reversed-operation',
    fix: 'A two-digit number minus its reversal is 9 × the gap between its digits; the larger number has the larger tens digit.',
    match: [/reversal|other way round|the larger one|the gap between the end digits|gap of|differ by/i] }
];

const base = G4.forChapter('ch03-');
const step = g6(base[0]);
const rest = base.slice(1).map(g6);
const FALLBACK = { ...G4.FALLBACK, id: 'G6-OTHER', label: 'Not Yet Grouped (Grade 6)' };

const build = (own) => Object.assign([step, ...own, ...rest], { FALLBACK });
const CH1 = build(CH1_ENTRIES);
const CH2 = build(CH2_ENTRIES);
const CH3 = build(CH3_ENTRIES);

// Ch4 Fractions reuses the Grade 4 fractions catalog; Ch5 Decimals and Ch6 Percentages, Ratio and
// Proportion reuse the Grade 4 decimals, percentages and ratio catalog. All renamed to G6 ids.
// The Grade 6 entries come after the reused ones, so they only pick up feedback the Grade 4
// wording does not match.
const byId = (id) => rest.find((e) => e.id === id);
const oporder = CH3_ENTRIES.find((e) => e.id === 'G6-OPORDER');
const withOwn = (list, own) => Object.assign([...list, ...own], { FALLBACK });
const CH4 = withOwn(G4.forChapter('ch05-').map(g6), [...CH4_ENTRIES, oporder, byId('G6-ROUND')]);
const CH5 = withOwn(G4.forChapter('ch06-').map(g6), WORKING_ENTRIES);
const CH6 = withOwn(G4.forChapter('ch06-').map(g6), [...CH6_ENTRIES, ...WORKING_ENTRIES]);

// Ch7 to Ch10 <- the general Grade 9 entries (renamed to G6 ids; an id the Grade 6 chain already
// has keeps its Grade 6 version), with each chapter's own entries in between.
const G9 = require('./g9Misconceptions');
const fromG9 = (ids) => ids.map((id) => {
  const e = G9.find((x) => x.id === id);
  if (!e) throw new Error(`g6Misconceptions: no Grade 9 entry ${id}`);
  const gid = id.replace(/^G9-/, 'G6-');
  const known = [step, ...rest].find((x) => x.id === gid);
  if (known) return known;
  const { late, ...rest9 } = e;
  return { ...rest9, id: gid };
});
// Last of all, the general Grade 6 whole-number entries pick up what the chapter wording does not.
const GENERAL = rest;
const TAIL = ['G9-SIGN', 'G9-SWAP', 'G9-COUNT', 'G9-COMPARE', 'G9-INCOMPLETE', 'G9-WRONGOP', 'G9-ARITH'];
const CH7 = Object.assign([
  ...fromG9(['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP', 'G9-MIDDLE', 'G9-PARTIAL', 'G9-REARRANGE', 'G9-INEQUALITY']),
  ...ALG_ENTRIES, ...ALG6_ENTRIES,
  ...fromG9(['G9-SIGN', 'G9-DEGREE', 'G9-SWAP', 'G9-COMPARE', 'G9-INCOMPLETE', 'G9-WRONGOP', 'G9-ARITH']), ...GENERAL
], { FALLBACK });
const CH8 = Object.assign([
  ...fromG9(['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP', 'G9-GRAPHREAD', 'G9-REARRANGE']),
  ...SEQ_ENTRIES, ALG_ENTRIES.find((e) => e.id === 'G6-SOLVEEND'), ALG_ENTRIES.find((e) => e.id === 'G6-ALWAYSTRUE'),
  ...fromG9(TAIL), ...GENERAL
], { FALLBACK });
const CH9 = Object.assign([
  ...fromG9(['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP']), ...ANGLE_ENTRIES, ...fromG9(['G9-INCOMPLETE']), ANGLESUM,
  ALG_ENTRIES.find((e) => e.id === 'G6-SOLVEORDER'), ALG_ENTRIES.find((e) => e.id === 'G6-ALWAYSTRUE'),
  ...fromG9(TAIL), ...GENERAL
], { FALLBACK });
const CH10 = Object.assign([
  ...fromG9(['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP']), ...SHAPE_ENTRIES,
  SEQ_ENTRIES.find((e) => e.id === 'G6-COORDORDER'), ALG_ENTRIES.find((e) => e.id === 'G6-ALWAYSTRUE'),
  ...fromG9(TAIL), ...GENERAL
], { FALLBACK });

// Ch11 to Ch14: error location first, then the chapter's own entries, then shared Grade 6 ones.
const ag = (id) => [...ALG_ENTRIES, ...ALG6_ENTRIES].find((e) => e.id === id);
const shared = (id) => [...CH3_ENTRIES, ...WORKING_ENTRIES].find((e) => e.id === id);
// The Ch11 to Ch14 worked-solution items also say a correct line "looked wrong".
const HEAD = () => [...fromG9(['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP']),
  { ...ag('G6-LINEJUDGE'), match: [/looked (wrong|unnecessary)|so (this|the) (line|halving|subtraction|doubling) looked|expected (this|the units) column/i] }];
const polyname = SHAPE_ENTRIES.find((e) => e.id === 'G6-POLYNAME');
const CH11 = Object.assign([
  ...HEAD(), ag('G6-LINEJUDGE'), ag('G6-ALWAYSTRUE'), ...MEAS_ENTRIES, ag('G6-PERIMEXPR'), polyname, shared('G6-WORKBACK'),
  // "Square Number Confused" would catch the many square units and square faces in this chapter.
  ...fromG9(TAIL), ...GENERAL.filter((e) => e.id !== 'G6-SQUARE')
], { FALLBACK });
const CH12 = Object.assign([
  ...HEAD(), ag('G6-LINEJUDGE'), ag('G6-ALWAYSTRUE'), ...DATA_ENTRIES, shared('G6-HCFLCM'),
  COUNT_ENTRIES.find((e) => e.id === 'G6-OVERLAP'), shared('G6-WORKBACK'), ...fromG9(TAIL), ...GENERAL
], { FALLBACK });
const CH13 = Object.assign([
  ...HEAD(), ag('G6-LINEJUDGE'), ag('G6-ALWAYSTRUE'), ...COUNT_ENTRIES,
  DATA_ENTRIES.find((e) => e.id === 'G6-PROBTOTAL'), shared('G6-WORKBACK'), ...fromG9(TAIL), ...GENERAL
], { FALLBACK });
const CH14 = Object.assign([
  ...HEAD(), ag('G6-LINEJUDGE'), ag('G6-ALWAYSTRUE'), ...PUZZLE_ENTRIES, shared('G6-DIVRULE'), shared('G6-HCFLCM'),
  shared('G6-WORKBACK'), ...fromG9(TAIL), ...GENERAL
], { FALLBACK });

// The full catalog: every entry once.
const all = [step, ...CH1_ENTRIES, ...CH2_ENTRIES, ...CH3_ENTRIES, ...rest, ...CH4, ...CH5, ...CH6,
  ...CH7, ...CH8, ...CH9, ...CH10, ...CH11, ...CH12, ...CH13, ...CH14];
module.exports = all.filter((e, i) => all.findIndex((x) => x.id === e.id) === i);
module.exports.FALLBACK = FALLBACK;
// Building blocks for later grades (Grade 7 reuses them with its own ids).
module.exports.PARTS = { step, rest, CH2_ENTRIES, CH3_ENTRIES, WORKING_ENTRIES, ALG_ENTRIES, SEQ_ENTRIES };
module.exports.forChapter = (chapterKey) => {
  if (/^ch01-/.test(chapterKey)) return CH1;
  if (/^ch02-/.test(chapterKey)) return CH2;
  if (/^ch04-/.test(chapterKey)) return CH4;
  if (/^ch05-/.test(chapterKey)) return CH5;
  if (/^ch06-/.test(chapterKey)) return CH6;
  if (/^ch07-/.test(chapterKey)) return CH7;
  if (/^ch08-/.test(chapterKey)) return CH8;
  if (/^ch09-/.test(chapterKey)) return CH9;
  if (/^ch10-/.test(chapterKey)) return CH10;
  if (/^ch11-/.test(chapterKey)) return CH11;
  if (/^ch12-/.test(chapterKey)) return CH12;
  if (/^ch13-/.test(chapterKey)) return CH13;
  if (/^ch14-/.test(chapterKey)) return CH14;
  return CH3;
};
